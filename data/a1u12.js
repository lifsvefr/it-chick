/* Articulation · Unit 12 · Stories, impromptu speaking and nerves */
ICA.addUnit({
  id:"a1u12", track:"a1", n:12, title:"Stories, impromptu speaking and nerves", icon:"🎙️",
  blurb:"Three skills that help in almost every speaking situation. You learn why stories hold attention and how to shape one, with details, dialogue and pace; how to add kind humor; and simple frameworks for answering when you have no time to prepare. You give a toast, a thank-you and a short tribute. Then you look at nerves: what your body does under stress, which methods have real evidence, how to rehearse well, and what to do when your mind goes blank. You record one short impromptu story at the start and again at the end.",
  goals:[
    "Explain what research does and doesn’t show about stories, and choose a story that carries a clear point",
    "Shape a short spoken story with a clear setting, a turn and an ending, using details, a line of dialogue and changes of pace",
    "Use kind humor that laughs with people, not at them, and drop a joke that falls flat",
    "Answer an unexpected question with a simple framework instead of starting at random",
    "Give a short toast, thank-you or tribute that fits the occasion and the customs of the people there",
    "Describe what the stress response does in your body, and use methods with evidence to manage speaking nerves",
    "Rehearse in a way that builds memory and confidence, and recover calmly when your mind goes blank"
  ],
  read:[
    {book:"commprac", where:"Chapter 11 “Storytelling”, Sections 11.2 to 11.6", note:"Why stories work, their downsides, the parts of a good story, a model story and five common mistakes."},
    {book:"commprac", where:"Chapter 14 “Public Speaking II”, Sections 14.2 “Managing Anxiety” and 14.3 “Anxiety-Reducing Techniques”", note:"What nerves do in the body and practical ways to handle them."},
    {book:"eps", where:"Chapter 1 “The Basics of Public Speaking”, Section 1.2 “Anxiety and Public Speaking”", note:"Where speaking anxiety comes from, and mental, physical and practical preparation."}
  ],
  checkpoint:["a1u12-q02","a1u12-q08","a1u12-q14","a1u12-q20","a1u12-q26","a1u12-q32","a1u12-q38","a1u12-q44","a1u12-q50","a1u12-q56","a1u12-q62","a1u12-q65"],
  lessons:[
  /* ===================== LESSON 1 · Why stories work ===================== */
  {id:"a1u12-l1", title:"Why stories work", minutes:65,
   hook:{q:"Many talks and blog posts say that “stories are 22 times more memorable than facts.” Where does the number 22 come from?", options:["A 2010 brain-scan study at Princeton","A memory test with 1,000 students at several universities","Nobody has found a study that gives this number","A survey of business leaders by a consulting firm"], answer:2,
     reveal:"**Nobody has found a study that gives it.** The number is often credited to the psychologist Jerome Bruner, but people who searched his work could not find it. Stories do help listeners, and this lesson shows what the research really says. It also shows how to use that help honestly."},
   goals:[
     "Record a short impromptu story to compare with at the end of the unit",
     "Tell a story apart from a list of facts or a general example",
     "Say what two well-known studies show about stories, and what they don’t show",
     "Choose a story that carries one clear point"
   ],
   learn:[
    {h:"Your starting recording", body:[
      {lead:"This unit is about three things that often come together: stories, speaking without preparation, and nerves."},
      "Before you learn anything new, record how you answer an unexpected question today. You will do the same task in lesson 11 and compare the two takes. Read the card, think for up to 30 seconds, then record once.",
      {lab:"speak", task:"a1u12-l1-s0", t:"Starting recording: a plan that changed", prompt:"Answer the question on the card in about 60 seconds. Think for up to 30 seconds first. Tell what happened, include one specific detail, and end clearly with what you took from it. Do it once, without practicing.", seconds:60, textLabel:"Your card", text:"**The question:** “Tell us about a time a plan didn’t go the way you expected. What happened, and what did you take from it?”\n\nAny plan works: a trip, a recipe, a work task, a party, a move, a game.\n\nYou can change names and places, and you don’t need to share anything private.\n\n**Your task:** think for up to 30 seconds, then speak for about 60 seconds.", rubric:["I started speaking after no more than 30 seconds of thinking","I told what happened in order, with a time or a place","I included at least one specific detail","I ended with what I took from it","I stopped on purpose, not by trailing off","The answer took about 60 seconds (45 to 75)"]},
      "Play your take once. Check off only the points you can really hear. Notice, too, how nervous you felt, from 0 to 10. Keep the take: you will need it in lesson 11."
    ]},
    {h:"What counts as a story", body:[
      {lead:"People often call any example a story. In this unit, a story is something more specific."},
      "A **story** tells what happened to someone, in time order, and something changes. There is a person, a place, a problem or surprise, and an ending. A general example (“Customers often get lost on our website”) is useful, but it is not a story yet.",
      {table:[["Kind","Example"],["A fact","“Our bus is late about one day in four.”"],["A general example","“People often miss the start of meetings because of the bus.”"],["A story","“Last Tuesday, Mariam ran from the bus stop in the rain and still missed the vote she had prepared for all week.”"]]},
      "The story names one person, one time and one thing that went wrong. Listeners can picture it. That is what the rest of this lesson is about."
    ]},
    {h:"Research: carried away by a story", body:[
      "Melanie Green and Timothy Brock (2000) asked people to read a story. Then they measured how far readers had been **transported** into it: how much they pictured the scenes, felt emotions and stopped noticing the world around them.",
      "People who were more transported held beliefs that matched the story more strongly. They also judged the main characters more kindly. When the researchers made reading less absorbing, beliefs matched the story less. Calling the story “fact” or “fiction” made little difference.",
      "This idea, [[narrative-transportation|narrative transportation]], helps explain why a good story can move listeners more than a list of reasons. It also explains a risk: an absorbed listener may question the story less. Unit 10 (“Persuasion and rhetoric”) showed the same risk with [[narrative-evidence]]."
    ]},
    {h:"Research: brains in step", body:[
      "Greg Stephens, Lauren Silbert and Uri Hasson (2010) recorded the brain activity of one speaker who told a real story from her school days for about 15 minutes. Then 11 listeners heard the recording while their brains were scanned.",
      "In many brain areas, the listeners’ activity followed the speaker’s, a second or two behind. In some areas, it even came slightly before hers, as if listeners were predicting what came next. The closer the match, the better the listeners understood the story. When people heard a story in a language they didn’t know, the match disappeared.",
      "The authors called this [[speaker-listener-coupling|speaker–listener coupling]]. It suggests that good communication means two brains working in step.",
      {warn:"Be careful with what this shows. It was one speaker and a small group of listeners. It shows that understanding goes with coupling; it doesn’t prove that stories beat every other kind of talk."}
    ]},
    {h:"A popular number with no source", body:[
      "You may hear that stories are “22 times more memorable than facts.” Writers who tried to trace the number back to Jerome Bruner, the psychologist it is usually credited to, could not find it in his work. No study is known to give this exact figure.",
      "What can you safely say? Stories can hold attention, help listeners picture an idea and help them understand it. That is enough. You don’t need an invented number.",
      {tip:"When a talk quotes an exact number about communication, ask: who measured it, and how? You met this habit as [[critical-listening|critical listening]] in Unit 2."}
    ]},
    {h:"Stories can mislead", body:[
      "A story shows that something happened once. It doesn’t show how often it happens. Jeremy Rose’s textbook *Communication in Practice* lists this as one of the downsides of stories: a vivid case can push out the numbers that matter.",
      "Use a story honestly:",
      {list:["**Make it true, or say that it isn’t.** “Imagine a nurse at the end of a night shift…” is fine. An invented story presented as real is not.","**Make it typical, or say that it isn’t.** “This was unusual, but it shows the risk.”","**Pair it with the bigger picture when it matters.** One customer’s story, then: “And she is one of about forty who wrote to us.”"]},
      "Unit 10, lesson 6 (“Stories, examples and numbers”) covers how to combine a story with numbers in a persuasive talk."
    ]},
    {h:"Every story needs a point", body:[
      "In everyday speaking, a story is usually a tool. It supports a point: an answer in an interview, a reason in a meeting, a lesson in a class. Without a point, listeners enjoy it and then wonder why you told it.",
      "The [[story-point|point of a story]] is one sentence that the story shows. You can say it before the story, after it, or both:",
      {list:["Before: “Small checks save big problems. Last spring…”","After: “…and that’s why I always check the date twice now.”"]},
      {key:"If you can’t say the point in one sentence, the story isn’t ready yet."}
    ]},
    {h:"Worked example: Ana’s point, two ways", body:[
      "Ana works in a city library. She wants her manager to add a “Help” sign at the self-checkout machines. Here is her first version.",
      {ex:"“Users find the machines confusing. The screens have too many steps. Many people give up and wait in line. Older users struggle the most. A sign would help.”", label:"Version 1: a list of claims"},
      "Every sentence may be true, but nothing happens in it. Here is her second version.",
      {ex:"“Yesterday a man of about eighty stood at machine two for five minutes. He scanned his book three times, and each time the screen asked for a PIN he didn’t know he had. In the end he put the book back on the shelf and left. A sign with the three steps would have saved him. I’d like to put one up this week.”", label:"Version 2: a short story with a point"},
      "Version 2 has one person, one time, a problem, an ending and a point. The manager can picture it, and the request is clear."
    ]},
    {h:"Your turn 1: from list to story", body:[
      {h:"Your turn 1"},
      "Below is a list of facts about a sports club. In your notes, turn it into a short story of four or five sentences. Use one person, one time and one thing that happened. End with the point.",
      {ex:"Facts: the club’s youth team trains on Saturday mornings. The locker room has no lights that work. Parents have complained. Last month a child slipped on the wet floor in the dark. She wasn’t badly hurt. Point: the club should fix the lights before winter.", label:"The facts"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“Two Saturdays ago, Leila, who is nine, came out of training soaked and went into the locker room. It was so dark that she couldn’t see the wet patch by the showers. She slipped and hit her elbow on the bench. She was fine after a few minutes, but she cried all the way home. Let’s fix the lights before winter, when it’s darker still.”", label:"Model answer to Your turn 1"},
      "Check yours: one person, one time, a clear moment when something happened, and the point at the end. Notice that the model doesn’t use every fact. Stories choose."
    ]},
    {h:"Your turn 2: find the point", body:[
      {h:"Your turn 2"},
      "Read each short story. In your notes, write its point in one sentence.",
      {ol:["“On my first day in the new job, I nodded through a whole meeting. I understood about half. Afterward, my colleague Oscar said, ‘Next time just ask. Everyone was new once.’ The next week I asked two questions, and the meeting made sense.”","“My grandmother cooked for twelve people every Sunday. She never measured anything. When I asked for her recipe, she wrote ‘some flour, enough water’. I’ve been learning it by cooking with her ever since.”","“Our team spent three weeks on a report. When we presented it, the director asked one question that we hadn’t thought of: who would actually read it? Nobody had asked the readers.”"]},
      "Possible points are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Possible points for Your turn 2.** Your wording can be different, if it says one clear idea.",
      {ol:["Asking questions early helps you learn faster, and people expect it from someone new.","Some skills can’t be written down; you learn them by doing them with someone.","Ask the people who will use your work before you start, not after."]},
      "If you wrote two points for one story, choose the one you would want listeners to remember."
    ]},
    {h:"Your turn 3: a story for a point", body:[
      {h:"Your turn 3"},
      "Choose one point from the card. Tell a short story, real or clearly imagined, that shows it.",
      {lab:"speak", task:"a1u12-l1-s1", t:"Your turn 3: a story that carries a point", prompt:"Choose one point from the card and tell a short story that shows it, in about 45 seconds. Use one person, one time and one thing that happened. Say the point clearly, at the start, at the end or both.", seconds:45, textLabel:"Your card", text:"**Choose one point:**\n\n1. Small checks save big problems.\n\n2. Asking for help early saves time.\n\n3. People remember how you made them feel.\n\n**Your story (about 45 seconds):** one person, one time, one thing that happened, and the point said clearly. If you imagine the story, start with “Imagine…”.", rubric:["I said one point from the card clearly","My story had one person, one time and one thing that happened","Something changed or went wrong in the story","The story really showed the point","The story took about 45 seconds (35 to 55)"], model:"Small checks save big problems. Last spring my cousin Dario sent a wedding invitation to two hundred people with the wrong date on it."},
      "Play it back and check off the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Small checks save big problems. Last spring, my cousin Dario printed two hundred wedding invitations. He was in a hurry, so he didn’t ask anyone to read them first. The invitations went out on a Monday. On Wednesday, his aunt called: ‘Dario, the fourteenth is a Thursday. Is that right?’ It wasn’t. The wedding was on the sixteenth. He had to call or message every guest. Now, before he sends anything important, he asks one person to check it. It takes two minutes.”", label:"Model answer (about 45 seconds)"},
      "Your story will be different. Check the rubric. If your story ran long, the usual cause is too much background before anything happens. Lesson 2 shows how to start closer to the action."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Calling a general example a story","Name one person, one time and what happened"],["A story with no point","Say the point in one sentence, before or after"],["Quoting “22 times more memorable”","Say what stories do: hold attention and help people picture and understand an idea"],["Presenting an invented story as real","Say “Imagine…” or “This is a made-up case”"],["Using one story as proof of a general rule","Add the bigger picture: how often it happens"]]}
    ]},
    {h:"Key words", body:[
      {terms:["narrative-transportation","speaker-listener-coupling","story-point"]}
    ]}
   ],
   try:[
    {id:"a1u12-l1-x1", after:1, type:"sort", q:"Is each one a story (in this unit’s sense) or not yet a story?", buckets:["A story","Not yet a story"], items:[
      {t:"“Many students find the library hard to use.”", b:1, why:"It is a general claim: there is no one person, no time, and nothing happens."},
      {t:"“On Monday, Kofi spent an hour looking for one book, then found it on the returns cart.”", b:0, why:"It has one person, one time, a problem and an ending."},
      {t:"“Prices have gone up 8% this year.”", b:1, why:"It is a fact, not a story."},
      {t:"“When my sister landed in Lima, her bag went to Quito instead. She wore the same shirt for three days.”", b:0, why:"It has a person, a place, a problem and what happened next."},
      {t:"“Customers often prefer to pay by phone.”", b:1, why:"It is a general example with no one person or moment."}]},
    {id:"a1u12-l1-x2", after:2, type:"mcq", q:"In Green and Brock’s studies, what went with being strongly “transported” into a story?", options:[
      {t:"Readers remembered more numbers from it", why:"The studies measured beliefs and views of characters, not memory for numbers."},
      {t:"Readers held beliefs that matched the story more strongly", ok:true, why:"More transportation went with more story-consistent beliefs and kinder views of the main characters."},
      {t:"Readers were more critical of the story and spotted every weak point in it", why:"The opposite: absorbed readers tend to question a story less."},
      {t:"Readers trusted only stories that were labeled as true events", why:"Labeling the story fact or fiction made little difference."}]},
    {id:"a1u12-l1-x3", after:3, type:"mcq", q:"What is a fair summary of the 2010 study by Stephens, Silbert and Hasson?", options:[
      {t:"Stories are always better than lists of facts", why:"The study didn’t compare stories with other kinds of talk."},
      {t:"Listeners’ brain activity followed the speaker’s, and closer matching went with better understanding", ok:true, why:"That is what it found, with one speaker and a small group of listeners."},
      {t:"Stories work in any language, even one the listener doesn’t speak at all, because brains follow the rhythm", why:"The coupling disappeared when listeners didn’t know the language."},
      {t:"Speakers’ brains copy their listeners", why:"The listeners’ activity mostly followed the speaker’s."}]},
    {id:"a1u12-l1-x4", after:4, type:"mcq", q:"A colleague’s slide says, “Stories are 22 times more memorable than facts (Bruner).” What is the best response?", options:[
      {t:"Use the number too, because so many books and talks quote it", why:"Being widely quoted doesn’t make it true."},
      {t:"Suggest dropping the number: no known study gives it", ok:true, why:"People who searched Bruner’s work couldn’t find it. The plain point that stories help listeners picture and understand an idea is enough."},
      {t:"Change it to “20 times”, since that is safer", why:"Any exact number without a source has the same problem."},
      {t:"Say that stories don’t help memory at all, so the whole slide is wrong and should be deleted", why:"It is too far the other way. Stories can help; the exact number is the problem."}]},
    {id:"a1u12-l1-x5", after:5, type:"spot", q:"A speaker is arguing for a new crossing near a school. Tap the lines that use a story dishonestly or too strongly.", ask:"dishonest or too strong", parts:[
      {t:"“Last week I watched a boy wait four minutes to cross here.”", flag:false, why:"This is a true, specific observation, so it is fine."},
      " ",{t:"“This proves that every child in town is in danger every day.”", flag:true, why:"One case can’t prove a general rule."},
      " ",{t:"“Imagine a parent with a stroller at rush hour.”", flag:false, why:"It is clearly marked as imagined, so it is fine."},
      " ",{t:"“The city counted 31 near misses here last year.”", flag:false, why:"It gives the bigger picture, with a source, so it is fine."},
      " ",{t:"“My neighbor’s daughter was hit here last month.” (The speaker made this up.)", flag:true, why:"This is an invented story presented as real."}]},
    {id:"a1u12-l1-x6", after:6, type:"mcq", q:"Which sentence is the clearest point for a story about a delivery driver who got lost because the street sign was missing?", options:[
      {t:"“Things happen.”", why:"It is too vague to be a point."},
      {t:"“We should replace the sign on Oak Street this month.”", ok:true, why:"It is one clear idea the story can show, with a request."},
      {t:"“Drivers, signs, maps, phones, the city and the weather all matter in different ways.”", why:"It is a list of topics, not one point."},
      {t:"“The driver was called Jun, and it was his first week on the job.”", why:"It is a detail from the story, not its point."}]},
    {id:"a1u12-l1-x7", after:7, type:"mcq", q:"Why is Ana’s second version stronger than her first?", options:[
      {t:"It uses more exact numbers, such as how long the man stood at the machine", why:"The numbers help a little, but the person, the moment and the ending do the work."},
      {t:"It shows one person, one moment and an ending, then makes the request", ok:true, why:"Listeners can picture the man at machine two, and the point follows from it."},
      {t:"It is longer", why:"Length alone doesn’t help."},
      {t:"It avoids saying what she wants, so that the manager can decide freely and alone", why:"She says what she wants: a sign this week."}]},
    {id:"a1u12-l1-x8", after:13, type:"order", q:"Put the steps for preparing a short story with a point in a sensible order.", items:[
      {t:"Decide the one-sentence point", why:"The point tells you which story to choose."},
      {t:"Choose one moment that shows it", why:"Choose one person, one time and one thing that happened."},
      {t:"Cut the facts the story doesn’t need", why:"Stories choose; not every fact belongs."},
      {t:"Say the point before or after the story", why:"Listeners should know why you told it."}]}
   ],
   apply:{intro:"Use a story once this week to support a point: in a meeting, a class, a message to a friend or a conversation. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One point, one story", how:[
       "Notice a moment this week when you want to make a point: a request, a suggestion, some advice.",
       "Write the point in one sentence.",
       "Choose one short moment that shows it, with one person and one time. Keep it true, or say that it is imagined.",
       "Tell it, then say the point. Afterward, note how people reacted. Don’t write names or private details."],
      write:"My point in one sentence… The moment I chose… How people reacted… What I would change…"}],
    proof:"A starting recording, and one real moment when you used a short story to make a point."},
   read:[{book:"commprac", where:"Chapter 11 “Storytelling”, Sections 11.2 “Advantages of Stories” and 11.4 “The Downsides of Stories”", note:"Why stories hold attention, and how they can mislead."}]
  },
  /* ===================== LESSON 2 · Story shape ===================== */
  {id:"a1u12-l2", title:"The shape of a spoken story", minutes:60,
   hook:{q:"In the 1960s, the linguists William Labov and Joshua Waletzky recorded ordinary people, of different ages and backgrounds, telling stories about their own lives. What did they find?", options:["Only practiced storytellers, such as teachers and actors, gave their stories a clear shape","Most of the stories had no ending","The stories shared the same basic parts, even though nobody had been taught them","People told the same events in a different order each time they retold the story"], answer:2,
     reveal:"**The stories shared the same basic parts.** Labov and Waletzky (1967), and Labov’s later work, described them: a short summary, the setting, the events, why it mattered, what finally happened, and a return to the present. This lesson teaches those six parts, so you can use on purpose what good storytellers do by habit."},
   goals:[
     "Name the six parts of a spoken story and the question each one answers",
     "Find the turning point of a story and build toward it",
     "Keep the setting short and start close to the action",
     "Tell a 60-second story that uses all six parts"
   ],
   learn:[
    {h:"Six parts of a spoken story", body:[
      {lead:"William Labov studied how people tell stories in everyday talk. Most of his examples were stories about real events in the speaker’s life."},
      "Labov and Waletzky (1967), and Labov’s later work, describe six parts. Each one answers a question that a listener might ask:",
      {table:[["Part","The listener’s question"],["[[story-abstract|Abstract]]","What is this about?"],["[[story-orientation|Orientation]]","Who, when, where?"],["[[complicating-action|Complicating action]]","And then what happened?"],["[[story-evaluation|Evaluation]]","So what? Why does it matter?"],["[[story-resolution|Resolution]]","What finally happened?"],["[[story-coda|Coda]]","How does it connect to now?"]]},
      "Not every story has all six. The abstract and the coda are often missing in casual talk. But stories that listeners enjoy usually have the middle four."
    ]},
    {h:"The shape on a line", body:[
      "Many people picture a story as a hill. The events climb to the turning point, then come down to the ending.",
      {fig:'<svg viewBox="0 0 340 252"><text class="s" x="336" y="100" text-anchor="end">Evaluation (so what?):</text><text class="s" x="336" y="116" text-anchor="end">spread along the way</text><path class="d-ink" d="M24 200 L84 188 L170 74 L250 170 L316 190" stroke-width="3" fill="none"/><circle class="d-soft" cx="24" cy="200" r="6" stroke-width="2"/><circle class="d-soft" cx="84" cy="188" r="6" stroke-width="2"/><circle class="d-rose" cx="170" cy="74" r="9" stroke-width="2"/><circle class="d-soft" cx="250" cy="170" r="6" stroke-width="2"/><circle class="d-soft" cx="316" cy="190" r="6" stroke-width="2"/><text x="170" y="44" text-anchor="middle">Turning point</text><text class="s" x="170" y="60" text-anchor="middle">most reportable event</text><text class="s" x="118" y="120" text-anchor="end">Complicating</text><text class="s" x="118" y="136" text-anchor="end">action</text><text class="s" x="24" y="224">Abstract</text><text class="s" x="84" y="244" text-anchor="middle">Orientation</text><text class="s" x="250" y="224" text-anchor="middle">Resolution</text><text class="s" x="332" y="244" text-anchor="end">Coda</text></svg>', alt:"A line climbs from the abstract and the orientation, through the complicating action, to a peak marked turning point, the most reportable event, then falls to the resolution and the coda. A note says evaluation is spread along the way.", cap:"A spoken story climbs to one turning point. Evaluation appears all along the way."}
    ]},
    {h:"The turning point", body:[
      "Labov noticed that each story is built around one event: the most unusual moment, the one with the biggest effect on the people in it. He called it the [[most-reportable-event|most reportable event]]. It is the reason the story is worth telling.",
      "Everything before it builds toward it. Everything after it shows what it led to. When you plan a story, find this moment first. Then ask: what does the listener need to know to feel it?",
      {ex:"Story: a lost passport on a trip.\nMost reportable event: the moment you see the empty pocket at the airport.\nWhat the listener needs before it: where you are, and that the flight leaves in an hour.\nWhat they don’t need: what you had for breakfast.", label:"Example"},
      {tip:"If a story feels flat, check whether its turning point is clear. Sometimes the speaker rushes past it in one short sentence."}
    ]},
    {h:"Evaluation: the “so what?”", body:[
      "Labov found that good storytellers keep showing why the events matter. He called this evaluation. It answers the listener’s silent question: “So what?”",
      "Evaluation is often spread through the story rather than placed in one spot. It can be:",
      {list:["A feeling: “I was shaking.”","A thought at the time: “I thought, that’s it, I’ve lost the job.”","What could have happened: “If the bus had been on time, I’d have missed her.”","Someone else’s reaction: “My boss just stared at me.”"]},
      "Without evaluation, a story is only a list of events. With it, listeners know how to feel and why you are telling it."
    ]},
    {h:"Worked example: Kwame’s train", body:[
      "Kwame tells a story at a team lunch. Here it is with the six parts marked.",
      {ex:"[Abstract] “Did I ever tell you about the time I ended up in the wrong country?\n[Orientation] It was my first work trip. I was in Brussels, with a meeting in Antwerp at ten.\n[Complicating action] I got on a train at eight and sat down. I was so tired that I fell asleep. I woke up to an announcement: ‘Next stop, Rotterdam.’\n[Evaluation] I remember thinking: my first meeting, and I’m in the Netherlands.\n[Resolution] I called the client from the platform. She laughed and moved the meeting to the afternoon.\n[Coda] Since then, I set an alarm on every train, even for twenty minutes.”", label:"Kwame’s story, with its parts"},
      "The most reportable event is the announcement. The orientation is two sentences. The evaluation is one thought, and it makes the moment funny and real. The coda brings the story back to today."
    ]},
    {h:"Your turn 1: label the parts", body:[
      {h:"Your turn 1"},
      "Sione tells this story. In your notes, write which part each line is: abstract, orientation, complicating action, evaluation, resolution or coda.",
      {ol:["“You won’t believe what happened at my sister’s wedding.”","“It was in June, in a big garden outside the city, with about a hundred guests.”","“Just before the speeches, the sky went black and it started to pour.”","“I thought, that’s it, the whole day is ruined.”","“Then the cooks opened their big kitchen tent, we all squeezed inside, and my uncle gave his speech standing on a crate.”","“Now, whenever it rains at a family party, someone shouts, ‘Get the crate!’”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["Abstract: it tells listeners what the story is about.","Orientation: when, where, who.","Complicating action: the turning point, the rain.","Evaluation: a thought that shows what was at stake.","Resolution: what finally happened.","Coda: it brings the story back to now."]}
    ]},
    {h:"Start close to the action", body:[
      "The most common problem in spoken stories is a long orientation. The speaker explains the weather, the day of the week and three people who never appear again. Listeners start to drift before anything happens.",
      "A useful test: can you give the orientation in one or two sentences? Who, when, where, and only what the listener needs for the turning point.",
      {table:[["Too much","Enough"],["“So it was a Thursday, or maybe a Wednesday, and I’d had a long week, and my friend Teo, who I know from school, he’s an engineer now, had said…”","“Last spring, I was driving my friend Teo to the airport.”"]]},
      "You can add a detail later, at the moment it matters. Lesson 3 shows how."
    ]},
    {h:"Another shape: “Once upon a time…”", body:[
      "Rose’s textbook also gives a simple pattern from Emma Coats, a storyboard artist at Pixar Animation Studios:",
      {ex:"Once upon a time there was ___.\nEvery day, ___.\nOne day ___.\nBecause of that, ___.\nBecause of that, ___.\nUntil finally ___.", label:"The Pixar pattern"},
      "It matches Labov’s parts closely. “Every day” is the orientation: what was normal. “One day” is the turning point. “Because of that” is the chain of events, and “Until finally” is the resolution.",
      "Use whichever pattern helps you plan. Both start with what was normal and build to the moment that changed it. In Unit 13 you will meet a version for job interviews."
    ]},
    {h:"Your turn 2: fix a rambling story", body:[
      {h:"Your turn 2"},
      "Mei tells this story at work. In your notes: (a) say which sentences you would cut, (b) write a one-line abstract to start it, and (c) write a coda to end it.",
      {ol:["“So this was in March, I think, or April, anyway it was cold.”","“I was working on the front desk at the hotel.”","“The coffee machine was broken that week, which was annoying.”","“A guest came in and said he had booked a room, but we had no booking in his name.”","“The hotel was full.”","“I felt terrible, because he had a sick child with him.”","“I called our sister hotel across the road, and they had one room left.”","“I walked them over myself.”"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answer to Your turn 2.**",
      {list:["(a) Cut sentence 3: the coffee machine has nothing to do with the story. Shorten sentence 1 to “One cold night last spring”.","(b) Abstract: “Let me tell you about the night we had no room for a family who needed one.”","(c) Coda: “Since then, I always know which hotels nearby have rooms.” Or: “That’s why I think we should keep a list of nearby hotels at the desk.”"]},
      "Notice that the coda can also carry the point, as in lesson 1."
    ]},
    {h:"Your turn 3: a story with all six parts", body:[
      {h:"Your turn 3"},
      "Tell a short story with all six parts. Use a real story, or the facts on the card.",
      {lab:"speak", task:"a1u12-l2-s1", t:"Your turn 3: a story in six parts", prompt:"Tell a story in about 60 seconds, using all six parts: an abstract, a short orientation, the events up to a turning point, at least one line of evaluation, what finally happened, and a coda. Use a real story, or the facts on the card.", seconds:60, textLabel:"Your card", text:"**Use a real story, or these facts (an invented case):**\n\n- Rina, a teacher, takes 25 children to a science museum.\n\n- At lunch she counts them: 24.\n\n- A guard finds the missing boy in the planet room. He had followed a tour group.\n\n- Now Rina gives every child a colored sticker on school trips.\n\n**Your story (about 60 seconds):** abstract, a short orientation, events to the turning point, at least one line of evaluation, what finally happened, and a coda. You can tell it as Rina or about her.", rubric:["I started with a line that said what the story was about","My orientation was one or two sentences","I built up to one clear turning point","I said at least once how it felt or why it mattered","I said what finally happened and brought it back to now","The story took about 60 seconds (45 to 75)"], model:"This is the story of the day I lost a child at the science museum. I had taken twenty-five children there for the day."},
      "Play it back and check off the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“This is the story of the day I lost a child at the science museum. I had taken twenty-five nine-year-olds there for the day. At lunch, I counted them. Twenty-four. I counted again. Twenty-four. My heart was pounding, and all I could think was: how do I tell his parents? I ran to the front desk, and they called every guard in the building. Ten minutes later, a guard walked in holding the hand of a very happy boy. He had followed a tour group into the planet room and stayed for the whole show. Now every child on my trips wears a bright sticker, and I count them every hour.”", label:"Model answer (about 60 seconds)"},
      "Your story will be different. Check the rubric. The evaluation here is the pounding heart and the thought about the parents. Without them, the story would be a list of events."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A long orientation with people who never appear again","One or two sentences: who, when, where"],["Rushing past the turning point","Slow down and give it its own sentence"],["No evaluation: only events","Add a feeling, a thought or a reaction"],["Stopping with “…so, yeah.”","End with a coda that connects to now, or the point"],["Telling the ending first by accident","Use the abstract to raise interest, not to give away the ending"]]}
    ]},
    {h:"Key words", body:[
      {terms:["story-abstract","story-orientation","complicating-action","most-reportable-event","story-evaluation","story-resolution","story-coda"]}
    ]}
   ],
   try:[
    {id:"a1u12-l2-x1", after:0, type:"match", q:"Match each part of a story with the listener’s question it answers.", pairs:[
      ["Orientation","Who, when, where?","It sets the scene."],
      ["Complicating action","And then what happened?","These are the events that build to the turning point."],
      ["Evaluation","So what? Why does it matter?","It uses feelings, thoughts and reactions to show why the story matters."],
      ["Coda","How does it connect to now?","It brings the story back to the present."]]},
    {id:"a1u12-l2-x2", after:2, type:"mcq", q:"In a story about a power cut during a job interview on video, which is most likely the most reportable event?", options:[
      {t:"The candidate made a cup of coffee just before the call started", why:"This is ordinary background."},
      {t:"The screen went black in the middle of an answer", ok:true, why:"This is the most unusual moment, with the biggest effect on the speaker."},
      {t:"The interview was on a Tuesday", why:"This is orientation, and only useful if it matters to the story."},
      {t:"The candidate had prepared for a week and had practiced every answer twice with a friend", why:"This is background that may help, but it isn’t the turning point."}]},
    {id:"a1u12-l2-x3", after:3, type:"sort", q:"Is each line evaluation, or only an event?", buckets:["Evaluation","Event only"], items:[
      {t:"“I was so embarrassed I couldn’t speak.”", b:0, why:"It is a feeling: it shows why the moment mattered."},
      {t:"“I opened the door.”", b:1, why:"It is an event, with no sign of why it matters."},
      {t:"“If I’d left five minutes later, I’d have missed her.”", b:0, why:"It says what could have happened, which is a strong kind of evaluation."},
      {t:"“My boss just stared at me.”", b:0, why:"Someone else’s reaction shows how big the moment was."},
      {t:"“Then we drove to the station.”", b:1, why:"It is one event in the chain."}]},
    {id:"a1u12-l2-x4", after:4, type:"mcq", q:"In Kwame’s story, what does “I remember thinking: my first meeting, and I’m in the Netherlands” add?", options:[
      {t:"The orientation: it tells listeners where and when the story happens", why:"The orientation was the trip and the meeting time."},
      {t:"Evaluation: it shows what was at stake and makes the moment real", ok:true, why:"It answers “so what?”"},
      {t:"The resolution", why:"The resolution is the phone call and the new time."},
      {t:"Nothing important; it could be cut without changing how the story feels to the people listening", why:"Without it, the turning point would feel flat."}]},
    {id:"a1u12-l2-x5", after:7, type:"spot", q:"Tap the orientation details that this story doesn’t need. The story is about a dog that saved a picnic from a storm.", ask:"not needed", parts:[
      {t:"“Last August,", flag:false, why:"It says when, and it is useful and short."},
      " ",{t:"we took our dog Biscuit to the lake.", flag:false, why:"It says who and where, and the dog matters later."},
      " ",{t:"My cousin, who works in a bank in another city, had sent me a new phone that week.", flag:true, why:"It has nothing to do with the dog or the storm."},
      " ",{t:"It was hot and very still.", flag:false, why:"It describes the calm before the storm, so it sets up the turning point."},
      " ",{t:"I think it was a Saturday, or maybe Sunday.", flag:true, why:"The day of the week doesn’t matter here, and the doubt slows the start."}]},
    {id:"a1u12-l2-x6", after:8, type:"match", q:"Match each line of the Pixar pattern with the closest of Labov’s parts.", pairs:[
      ["Every day, ___","Orientation","It shows what was normal."],
      ["One day ___","Complicating action","This is where the turning point begins."],
      ["Until finally ___","Resolution","It says what finally happened."]]},
    {id:"a1u12-l2-x7", after:10, type:"mcq", q:"Which is the best first line (abstract) for a story about missing a flight and meeting a future business partner in the airport café?", options:[
      {t:"“So, it was 2019, and I was living in a small apartment near the river with two roommates.”", why:"That is orientation, and too much of it."},
      {t:"“Missing a flight was the best thing that ever happened to my business.”", ok:true, why:"It says what the story is about and makes listeners curious, without giving away how."},
      {t:"“And then I met Laila, and we started the company.”", why:"That gives away the ending."},
      {t:"“Flights.”", why:"It is too short to tell listeners anything."}]},
    {id:"a1u12-l2-x8", after:10, type:"order", q:"Put the parts of this short story in a natural order.", items:[
      {t:"“Want to hear how I nearly ruined my first dinner party?”", why:"This is the abstract: it says what the story is about."},
      {t:"“I’d invited my new neighbors for dinner on a Friday.”", why:"This is the orientation: who and when."},
      {t:"“Ten minutes before they arrived, I tasted the soup. It was pure salt.”", why:"This is the complicating action, with the turning point."},
      {t:"“I nearly cried.”", why:"This is the evaluation: how it felt."},
      {t:"“We ordered noodles, and they still talk about my ‘famous soup’.”", why:"This is the resolution, with a little of a coda."}]}
   ],
   apply:{intro:"Listen for the six parts in real stories this week: a friend’s story, a podcast, a colleague at lunch. Then tell one of your own. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Hear the shape, then use it", how:[
       "Listen to one story someone tells you. Notice the turning point and any evaluation.",
       "Choose a short story of your own that you tell often.",
       "Plan it on a card: a one-line abstract, a one-sentence orientation, the turning point, one line of evaluation and a coda.",
       "Tell it to someone. Afterward, note what changed. Don’t write names or private details."],
      write:"The turning point in someone else’s story… My abstract… My orientation (one sentence)… My evaluation line… My coda… How it went…"}],
    proof:"A recorded six-part story, and one story told in real life with a short orientation and a coda."},
   read:[{book:"commprac", where:"Chapter 11 “Storytelling”, Section 11.5 “How To Tell A Good Story”", note:"The basic elements of a story, the Pixar pattern and a model story."}]
  },
  /* ===================== LESSON 3 · Detail, dialogue and pace ===================== */
  {id:"a1u12-l3", title:"Detail, dialogue and pace", minutes:60,
   hook:{q:"In his textbook *Communication in Practice*, Jeremy Rose writes about tributes to people who have died. He says the weak ones have one thing in common. What is it?", options:["They are far too long, and people stop listening after a few minutes","They are mostly adjectives, such as “loving, hard-working, loyal”","They tell too many stories about the speaker instead of the person","They use humor"], answer:1,
     reveal:"**They are mostly adjectives.** Rose points out that almost everyone uses the same words, so they don’t bring a person to life. They are “all claim, no evidence”. The strong tributes tell stories with specific details, so listeners can see the person for themselves. This lesson shows how to choose those details, add a line of dialogue and control the pace."},
   goals:[
     "Replace general words with one or two specific details",
     "Use a short line of direct speech to bring a moment to life",
     "Speed up the background and slow down at the turning point",
     "Retell a story with details, dialogue and a pause before the turn"
   ],
   learn:[
    {h:"Show, don’t list", body:[
      {lead:"“My grandfather was kind and generous.” Listeners nod, and forget it."},
      "Adjectives such as *kind*, *funny* or *hard-working* are claims. A specific detail is evidence. It lets listeners decide for themselves.",
      {table:[["A claim","A detail that shows it"],["“He was generous.”","“He kept a jar of coins by the door for anyone who needed bus fare.”"],["“She was hard-working.”","“She was at the bakery at four every morning for thirty years.”"],["“The hotel was awful.”","“There was a mushroom growing out of the bathroom wall.”"]]},
      "You don’t need to drop adjectives completely. Say the claim once, then show it."
    ]},
    {h:"Choosing a detail", body:[
      "Most stories need only one or two good details. Too many slow the story down. Choose details that are:",
      {list:["**Specific:** a name, a number, a color, a brand of shoe, the exact words on a sign.","**Sensory:** something listeners can see, hear, smell, touch or taste. This is a [[sensory-detail|sensory detail]].","**Surprising or typical of the person:** the coin jar, not “he helped people”.","**Useful later:** a detail that matters at the turning point."]},
      {tip:"Ask yourself: “What would a camera have recorded?” A camera records the coin jar. It can’t record “generous”."}
    ]},
    {h:"Worked example: the two beds", body:[
      "Rose tells a story he heard from a man named Jack, a long-time member of Alcoholics Anonymous. Here is a short summary.",
      {ex:"Jack visited his friend Tom again and again in a tiny one-room apartment with two beds, trying to help him stop drinking. Tom never listened, and Jack finally gave up.\n\nYears later, a stranger came up to Jack at a meeting and said, “My name is Bruce, and you’re the reason I’m alive.” Bruce had slept in the other bed. He had heard every word that Jack said to Tom.", label:"Jack’s story, summarized from Rose (Chapter 11)"},
      "Rose points out that the detail of the room with two beds is what makes the ending work. It seems like background at first. At the turning point, listeners remember it, and the surprise makes sense.",
      "Notice the line of dialogue too. Rose could have written “a stranger thanked him”. Bruce’s own words carry the moment."
    ]},
    {h:"Your turn 1: details instead of claims", body:[
      {h:"Your turn 1"},
      "In your notes, replace each claim with one specific detail that shows it. Invent details if you need to.",
      {ol:["“Our new manager is very organized.”","“The old car was in terrible condition.”","“My neighbor loves her garden.”","“The wedding was huge.”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answers to Your turn 1.** Yours will be different. Check that a camera could record each one.",
      {ol:["“On her first day, she gave each of us a one-page plan with our names in different colors.”","“The passenger door only opened from the inside, and you could see the road through a hole in the floor.”","“She talks to her tomatoes every morning, by name.”","“They needed two buses just for the cousins.”"]}
    ]},
    {h:"Dialogue: let people speak", body:[
      "A short line of [[direct-speech|direct speech]] (the person’s own words) brings a moment back to life. Reported speech (“she said that…”) is shorter but flatter.",
      {table:[["Reported speech","Direct speech"],["“My boss told me that I should go home.”","“My boss looked at me and said, ‘Go home. Now.’”"],["“The driver asked if we were lost.”","“The driver leaned out and said, ‘You’re lost, aren’t you?’”"]]},
      {list:["Use one or two lines, at the important moments, not a whole conversation.","Keep each line short, so listeners can follow who is speaking.","Use “said” or “asked”. A small change in your voice is enough. You don’t need to act.","In casual English you will also hear “she goes, ‘…’” and “he was like, ‘…’”. They are normal in relaxed talk. Use “said” at work or on stage."]}
    ]},
    {h:"Your turn 2: make them speak", body:[
      {h:"Your turn 2"},
      "In your notes, rewrite each line with direct speech. Keep it short.",
      {ol:["“The nurse told me not to worry because it was a small cut.”","“My daughter asked me why the moon follows our car.”","“The customer said that he had never been so happy with a repair.”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answers to Your turn 2.** Your words can differ.",
      {ol:["“The nurse smiled and said, ‘Don’t worry. It’s a small cut.’”","“My daughter looked out of the window and asked, ‘Why is the moon following us?’”","“The customer held up the phone and said, ‘This is the happiest I’ve ever been with a repair.’”"]},
      "Notice the small action before each line: smiled, looked out, held up. It helps listeners see the speaker."
    ]},
    {h:"Pace: summary and scene", body:[
      "Writers talk about two speeds. A **summary** covers a lot of time quickly: “For the next three years, I worked nights.” A **scene** slows down and shows one moment in detail: who said what, what you saw, what you felt.",
      "Good spoken stories use both. They move fast through the background and slow down at the turning point. This is [[scene-and-summary|scene and summary]].",
      {table:[["Part of the story","Speed"],["Orientation and background","Fast: summary"],["The turning point","Slow: a scene, with detail and maybe a line of dialogue"],["Resolution and coda","Fast again"]]},
      "Many speakers do the opposite when nervous. They spend a long time on the background and then rush the moment that matters."
    ]},
    {h:"Slowing down out loud", body:[
      "In speech, you slow a scene down with your voice as well as your words:",
      {list:["**Shorter sentences:** “I opened the door. The room was empty. Her bag was gone.”","**A pause just before the turn:** an [[emphatic-pause]] of a second or two lets listeners lean in.","**Slower pace and a lower voice** on the key line. Unit 3 covered this as [[vocal-variety]]."]},
      "Some English speakers also switch to the present tense at the exciting moment: “So I’m standing at the gate, and the doors close.” This is called the [[historical-present|historical present]]. It is common in casual stories. You can use it or not; just don’t switch back and forth in every sentence."
    ]},
    {h:"Worked example: one moment, two speeds", body:[
      "Here is the turning point of a story about a job interview on video, told two ways.",
      {ex:"“And then the power went out in the middle of my answer, but I called back on my phone and it was fine.”", label:"Version 1: rushed"},
      {ex:"“I was halfway through my best answer. The one I’d practiced all week. And then… the screen went black. The fan stopped. Silence. [pause] I grabbed my phone, called the number in the email, and said, ‘Hi, it’s Hana. My power just went out. Can I finish my answer?’ The interviewer laughed and said, ‘Go ahead.’”", label:"Version 2: slowed down"},
      "Version 2 uses short sentences, a sensory detail (the fan), a pause and two lines of dialogue. The background before it can stay fast."
    ]},
    {h:"Your turn 3: retell with detail and pace", body:[
      {h:"Your turn 3"},
      "Read the short summary on the card. Then retell it as a story, using the tools from this lesson.",
      {lab:"speak", task:"a1u12-l3-s1", t:"Your turn 3: details, dialogue and pace", prompt:"Retell the story on the card in about 60 seconds. Add at least two specific details and at least one line of direct speech. Go quickly through the background, then slow down at the turning point with a short pause just before it.", seconds:60, textLabel:"Your card", text:"**The summary (an invented case):** Tomás, a baker, made a large birthday cake for a customer. When the customer came to collect it, Tomás saw that he had written the wrong name on it. He had ten minutes. He fixed it, and the customer never knew until Tomás told her years later.\n\n**Your story (about 60 seconds):** add at least two specific details and at least one line of direct speech. Move fast through the background. Pause just before the turning point, then slow down.", rubric:["I added at least two specific details","I used at least one line of direct speech","I moved quickly through the background","I paused just before the turning point","I slowed down at the turning point","The story took about 60 seconds (45 to 75)"], model:"I looked down at the cake, and my stomach dropped. In bright blue icing, it said: Happy Birthday, Ramona."},
      "Play it back and check off the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Ten years ago, I had a small bakery on the corner of Mill Street. One Saturday, a woman ordered a big chocolate cake for her daughter’s sixth birthday. ‘Her name is Romana,’ she said. ‘With an O.’ At ten to four, I took the cake out of the fridge for her. And I looked down at it. [pause] In bright blue icing, it said: Happy Birthday, Ramona. With an A. The bell on the door rang. She was early. I said, ‘Just two minutes, I’m adding the candles!’ I scraped off one letter with a hot knife and piped a new one. She never noticed. Last year, I finally told her. She laughed so hard she had to sit down.”", label:"Model answer (about 60 seconds)"},
      "Your story will be different. Check the rubric. The model is fast at the start and the end, and slow only at the moment the baker sees the name."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A list of adjectives","One or two details a camera could record"],["Ten details","One or two that matter, especially one that pays off later"],["A whole conversation in direct speech","One or two short lines at key moments"],["Acting every voice","A small change of voice is enough"],["Rushing the turning point","Short sentences, a pause, a slower pace"]]}
    ]},
    {h:"Key words", body:[
      {terms:["sensory-detail","direct-speech","scene-and-summary","historical-present"]}
    ]}
   ],
   try:[
    {id:"a1u12-l3-x1", after:0, type:"sort", q:"Is each line a claim or a detail that shows it?", buckets:["A claim","A detail"], items:[
      {t:"“She was very brave.”", b:0, why:"It is an adjective, so listeners have to take your word for it."},
      {t:"“She walked into the smoke and came out with the cat under her coat.”", b:1, why:"A camera could record it."},
      {t:"“The trip was exhausting.”", b:0, why:"It is a claim about how it felt."},
      {t:"“We slept four hours in three days, mostly on the bus.”", b:1, why:"It gives specific numbers and a place."},
      {t:"“He’s a great cook.”", b:0, why:"It is a claim, with nothing that shows it."}]},
    {id:"a1u12-l3-x2", after:1, type:"mcq", q:"Which detail is most likely to help a story about a nervous first day at a new job?", options:[
      {t:"“The office was on the fourth floor of a building that was built in 1974 and renovated in 2011.”", why:"It is specific, but it doesn’t show nerves, and it is too long."},
      {t:"“I checked my badge in the elevator mirror three times.”", ok:true, why:"It is specific and visual, and it shows the feeling."},
      {t:"“I was very nervous.”", why:"It is a claim, not a detail."},
      {t:"“It was a weekday.”", why:"That is not specific enough to help."}]},
    {id:"a1u12-l3-x3", after:2, type:"mcq", q:"In Jack’s story, why does the detail of the two beds matter?", options:[
      {t:"It shows how poor Tom was, and why he couldn’t stop drinking alone in that room", why:"Money and Tom’s drinking aren’t what the detail is for."},
      {t:"It explains the surprise ending: someone else was in the room, listening", ok:true, why:"It seems like background, then pays off at the turning point."},
      {t:"It makes the story longer and more detailed, which listeners always enjoy and expect", why:"Length alone doesn’t help."},
      {t:"It is the main point of the story", why:"The point is that help can reach people you don’t expect."}]},
    {id:"a1u12-l3-x4", after:5, type:"match", q:"Match each reported line with its best direct-speech version.", pairs:[
      ["The guide warned us that the bridge was closed.","The guide held up a hand: “Stop. The bridge is closed.”","It is short, with a small action."],
      ["My son asked if he could keep the puppy.","My son looked up: “Can we keep him? Please?”","His own words carry the feeling."],
      ["The teacher said that I had passed.","The teacher smiled: “You passed.”","Two words are enough here."]]},
    {id:"a1u12-l3-x5", after:5, type:"mcq", q:"You are telling a story in a job interview. Which line of dialogue is best?", options:[
      {t:"“And she goes, ‘No way!’ and I’m like, ‘Way!’”", why:"It is fine with friends, but too casual for an interview."},
      {t:"“The client said, ‘This is exactly what we needed.’”", ok:true, why:"It is short and clear, and it uses “said”."},
      {t:"A full conversation of ten lines between you and the client, with all their questions and every one of your answers", why:"It is too long; listeners lose track."},
      {t:"Avoid dialogue, because interviewers want only facts and numbers", why:"A short line can help, if it is clear."}]},
    {id:"a1u12-l3-x6", after:8, type:"sort", q:"In a story, should each part usually go fast (summary) or slow (scene)?", buckets:["Fast (summary)","Slow (scene)"], items:[
      {t:"“For two years I worked in the warehouse.”", b:0, why:"This is background: a summary covers a long time quickly."},
      {t:"The moment you see the fire alarm light flashing", b:1, why:"This is the turning point, so slow down."},
      {t:"How you got to the airport", b:0, why:"This is background, unless the trip is the story."},
      {t:"What the doctor said when she opened the results", b:1, why:"This is a key moment, with dialogue."}]},
    {id:"a1u12-l3-x7", after:9, type:"spot", q:"Tap the parts of this turning point that slow the moment down well.", ask:"slows it down well", parts:[
      {t:"“I opened the envelope.", flag:true, why:"This is a short sentence for a key action."},
      " ",{t:"[pause]", flag:true, why:"This is a pause just before the result."},
      " ",{t:"And anyway, the post office near us is closing soon, which is a shame.", flag:false, why:"An aside at the key moment breaks the tension."},
      " ",{t:"It said: ‘Accepted.’”", flag:true, why:"These are the exact words, short and clear."}]},
    {id:"a1u12-l3-x8", after:10, type:"mcq", q:"What does Version 2 of Hana’s interview story do that Version 1 doesn’t?", options:[
      {t:"It gives more background about her career and why the job mattered so much to her", why:"No, the background stays short."},
      {t:"It slows the turning point: short sentences, a detail, a pause, dialogue", ok:true, why:"That is how a scene works out loud."},
      {t:"It moves the turning point to the start, so listeners know the ending first", why:"The order is the same; the turning point is told more slowly."},
      {t:"It uses only adjectives", why:"It uses details: the black screen, the fan."}]}
   ],
   apply:{intro:"Retell a story you often tell, this week, with one new detail, one line of dialogue and a slower turning point. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Upgrade a story you already tell", how:[
       "Choose a story you have told before: a trip, a mistake, a funny moment.",
       "Find its turning point. Add one specific detail and one short line of dialogue there.",
       "Plan where to go fast and where to slow down. Mark the pause.",
       "Tell it to someone. Afterward, note what they reacted to. Don’t write names or private details."],
      write:"The story (a short label)… The detail I added… The line of dialogue… Where I paused… How people reacted…"}],
    proof:"A recorded retelling with details, dialogue and a pause, and one story you told in real life with a slower turning point."},
   read:[{book:"commprac", where:"Chapter 11 “Storytelling”, Sections 11.5 “How To Tell A Good Story” and 11.6 “Five Common Storytelling Mistakes”", note:"Jack’s story, the box on eulogies, and the mistakes that weaken a story."}]
  },
  /* ===================== LESSON 4 · Kind humor ===================== */
  {id:"a1u12-l4", title:"Humor that brings people together", minutes:60,
   hook:{q:"Peter McGraw and Caleb Warren (2010) proposed a theory of why things are funny. According to their “benign violation” idea, when do people laugh?", options:["When something surprises them, whether it is pleasant or not","When something seems wrong and, at the same time, seems OK","When someone else is hurt or embarrassed in front of other people","When a joke is about a group they don’t belong to"], answer:1,
     reveal:"**When something seems wrong and OK at the same time.** McGraw and Warren argue that humor needs a violation (something breaks a rule or an expectation) that also feels harmless. If it feels only wrong, people wince. If it feels only OK, nobody notices. This lesson uses that idea to find humor that is kind and fits a talk."},
   goals:[
     "Say what humor can do in a talk, and what can go wrong",
     "Use the benign violation idea and four humor styles to judge a joke before you tell it",
     "Choose humor that laughs with people, not at them, and works across languages",
     "Open a short talk with one light line, then move on"
   ],
   learn:[
    {h:"What humor can do, and what can go wrong", body:[
      {lead:"You don’t need to be a comedian. A smile in the first minute is often enough."},
      "*Exploring Public Speaking* (Appendix D) collects what speaking textbooks say about humor. It can win attention, keep it, break a dull stretch, help people feel good about the speaker and ease tension. It can also help people remember, but only if it is connected to the point.",
      "The same appendix lists the risks. Humor can offend or make a serious topic seem trivial. It can be hard to understand for people with another first language. It can be off the topic, or simply fall flat.",
      {table:[["Humor can…","Humor can also…"],["Win and keep attention","Offend someone"],["Make listeners like you","Make a serious topic seem small"],["Ease tension","Confuse listeners from other languages"],["Help a point stick, if connected","Fall flat, or distract from the point"]]}
    ]},
    {h:"Why things are funny: wrong, but OK", body:[
      "Psychologists have many theories of humor. One recent idea is the [[benign-violation|benign violation]] theory of Peter McGraw and Caleb Warren (2010). Something is funny when three things are true: it breaks a rule or an expectation, it still feels harmless, and both happen at the same time.",
      {list:["A dog in a tie at a business meeting: a broken rule, but harmless. Most people smile.","A colleague who trips and is badly hurt: a violation, but not harmless. Nobody laughs.","A normal meeting that starts on time: harmless, but no violation. Nothing funny."]},
      "This explains why the same joke can work in one room and hurt in another. For the person it is about, the “harmless” part may be missing."
    ]},
    {h:"Four styles of humor", body:[
      "Rod Martin and colleagues (2003) described four styles of everyday humor:",
      {table:[["Style","What it looks like"],["[[affiliative-humor|Affiliative]]","Joking to bring people together and ease tension"],["Self-enhancing","Finding the funny side of a hard situation to cope"],["[[aggressive-humor|Aggressive]]","Sarcasm, put-downs and teasing at others’ expense"],["Self-defeating","Putting yourself down heavily to win approval"]]},
      "In studies that use their questionnaire, affiliative and self-enhancing humor tend to go with better well-being and relationships. Aggressive and self-defeating humor tend to go with worse. These are links in survey data, not proof of cause, but they point the same way as speaking textbooks: bring people together.",
      "A light, [[self-deprecating-humor|self-deprecating]] line (“I practiced this in front of my cat; she left halfway through”) is usually fine. A speech full of heavy put-downs of yourself is not."
    ]},
    {h:"Laugh with people, not at them", body:[
      {lead:"A simple test: would the person or group you mention laugh too, if they were in the room?"},
      "Good targets for kind humor:",
      {list:["A situation everyone shares: printers, traffic, long forms, the weather","Your own small mistakes, lightly","A surprising true detail or number","Something funny that happened earlier in the same event"]},
      "Leave these out, even as a “joke”:",
      {list:["Groups: nationality, religion, gender, age, body, disability, accent or job","A real person who can’t answer, or who would be embarrassed","Private information","Party-political jokes, unless you are happy to lose half the room (*Exploring Public Speaking* gives the same warning)"]},
      {warn:"“Just joking” doesn’t make a stereotype harmless. It still tells listeners how you see a group."}
    ]},
    {h:"Humor across languages and cultures", body:[
      "Wordplay and idioms rarely survive translation, and jokes about local TV or sports can leave half the room outside. In mixed groups, situational humor usually travels best: something everyone in the room has just seen or lived through.",
      "Expectations also differ between situations and workplaces. In some workplaces and ceremonies, a joke in a serious speech is welcome; in others it may seem disrespectful. If you’re not sure, watch how others speak first, or ask the organizer.",
      "Some light techniques that need no wordplay:",
      {list:["**Observation:** “Raise your hand if your phone has told you today that your storage is full.”","**The twist in a list of three:** two normal items, then a surprise. Unit 10 called this a [[tricolon]].","**A [[callback-humor|callback]]:** a short return to something funny that happened earlier in the event."]}
    ]},
    {h:"Worked example: the expense training", body:[
      "Olga is opening a short training on a new expense system for her colleagues. Here is her first opening line.",
      {ex:"“I know what you’re thinking: accountants are boring people who love forms. Well, today you’ll all become one!”", label:"Version 1: a joke at a group’s expense"},
      "It aims at a job and its people, some of whom are in the room. It is a stereotype, and the “harmless” part is missing for them. Here is her second version.",
      {ex:"“Raise your hand if you have a receipt in your wallet that is so old the ink has faded away. [pause] Me too. Today, that ends. In ten minutes you’ll be able to send a receipt with your phone.”", label:"Version 2: a shared situation"},
      "The violation is small and familiar (the faded receipt), it is harmless, and it leads straight into her point."
    ]},
    {h:"Your turn 1: kind or not?", body:[
      {h:"Your turn 1"},
      "In your notes, mark each opening line **K** (kind: fine to use) or **U** (unkind or risky). For each U, write a better line or say “leave it out”.",
      {ol:["“As you can tell from my accent, I’m not from here, so if you don’t understand me, blame my country!”","“Our printer has jammed so often this month that I’ve started saying good morning to it.”","“Daniel from IT is here, so if the projector fails, we all know whose fault it is.”","“Old people and phones, right?”","“I practiced this talk in front of my cat. She left halfway through.”","“We have three goals today: save time, cut errors, and find out who keeps taking the last coffee.”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["U: it puts down the speaker’s accent and country. Accents are part of how people speak; they are nothing to apologize for. Better: “If I speak too fast, wave at me.”","K: a shared situation, and harmless.","U: it puts a real person on the spot. Leave it out, or check with Daniel first and make it about the projector, not him.","U: a stereotype about age. Leave it out.","K: light self-deprecation.","K: a list of three with a gentle twist."]}
    ]},
    {h:"Delivering a light line", body:[
      {list:["**Don’t announce it.** “Here’s a funny one…” raises expectations. Just say it.","**Put the surprise at the end.** “…and find out who keeps taking the last coffee.” The twist is the last few words.","**Pause after it.** Give people a second to smile or laugh.","**If it falls flat, move on.** *Exploring Public Speaking* advises not to repeat or explain the joke. Go straight to your next sentence.","**One or two lines is enough.** Humor in a talk is a side dish, not the main course."]},
      {tip:"A smile is a good result. Many audiences, especially in formal settings or in a second language, smile rather than laugh out loud."}
    ]},
    {h:"Your turn 2: a light line for the situation", body:[
      {h:"Your turn 2"},
      "In your notes, write one kind, light opening line for each situation. It should lead into the topic.",
      {ol:["A talk to parents about a new rule: no phones at the school sports day.","A team meeting about moving to a new office floor.","A neighborhood meeting about a broken streetlight."]},
      "Model lines are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model lines for Your turn 2.** Check that yours is about a shared situation and leads to the topic.",
      {ol:["“Last year, I saw more of sports day through my phone screen than with my own eyes. This year, let’s try the eyes.”","“Good news: the new floor has windows. Bad news: we have to carry our plants up three flights of stairs.”","“For three weeks, the corner of Pine Street has been the darkest place in town. Even the cats carry flashlights.”"]},
      "Line 3 uses a gentle exaggeration. Nobody believes the cats part, so it stays harmless."
    ]},
    {h:"Your turn 3: open with a light line", body:[
      {h:"Your turn 3"},
      "Read the card. Open the talk with one kind, light line, pause, and then move to the point.",
      {lab:"speak", task:"a1u12-l4-s1", t:"Your turn 3: a light opening", prompt:"Give the opening of the talk on the card in about 30 seconds. Start with one kind, light line about a shared situation, pause briefly, then move on and say the main point of the talk clearly, without explaining the joke.", seconds:30, textLabel:"Your card", text:"**The situation:** you are opening a short talk to your neighbors about the new recycling schedule. From next month, paper is collected on Tuesdays and plastic on Fridays, instead of everything on Monday.\n\n**Your opening (about 30 seconds):** one kind, light line about something everyone has lived through (for example, overflowing recycling bins), a short pause, then the main point.", rubric:["I opened with one light line about a shared situation","The line didn’t make fun of any person or group","I paused briefly after the light line","I moved on to the main point without explaining the joke","I said the main point clearly (paper on Tuesdays, plastic on Fridays)","The opening took about 30 seconds (20 to 40)"], model:"Raise your hand if you’ve ever jumped on a recycling bin to close the lid. Me too."},
      "Play it back and check off the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Raise your hand if you’ve ever had to jump on a recycling bin to close the lid. [pause] Me too. Good news: from next month, that should stop. Paper will be collected on Tuesdays, and plastic on Fridays, instead of everything on Monday. So the recycling bins fill up more slowly. Let me show you the new calendar.”", label:"Model answer (about 30 seconds)"},
      "Your line will be different. Check the rubric. If nobody smiles when you use a line like this in real life, that is fine: go on to the point, as the model does."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A joke about a group or an accent","Humor about a shared situation"],["Announcing “Here’s a funny one”","Just say the line, with the twist at the end"],["Explaining a joke that fell flat","Move on to the next sentence"],["A string of jokes with no point","One or two light lines that lead to the point"],["Wordplay in a mixed-language group","Observation of something everyone saw"]]}
    ]},
    {h:"Key words", body:[
      {terms:["benign-violation","affiliative-humor","aggressive-humor","self-deprecating-humor","callback-humor"]}
    ]}
   ],
   try:[
    {id:"a1u12-l4-x1", after:0, type:"sort", q:"Is each one something humor can do for a talk, or a risk of using it?", buckets:["What it can do","A risk"], items:[
      {t:"Win attention in the first minute", b:0, why:"This is one of the main uses that textbooks list."},
      {t:"Make a serious topic seem small", b:1, why:"Too much humor can trivialize a topic."},
      {t:"Ease tension in a hard meeting", b:0, why:"A light line can relax a room."},
      {t:"Confuse people listening in a second language", b:1, why:"Wordplay and idioms often don’t translate."},
      {t:"Help a point stick, when it is connected to the point", b:0, why:"It helps only when it is connected to the point."}]},
    {id:"a1u12-l4-x2", after:1, type:"mcq", q:"Using the benign violation idea, why might a joke about a colleague’s mistake make the room laugh but hurt the colleague?", options:[
      {t:"Because the colleague has no sense of humor", why:"That blames the person, not the joke."},
      {t:"For the colleague, the “harmless” part is missing", ok:true, why:"A violation is funny only if it also feels harmless to the listener."},
      {t:"Because there is no violation in it, only a harmless fact", why:"There is a violation: the mistake."},
      {t:"Because jokes are only funny when the speaker tells them slowly and with a serious face", why:"Delivery matters, but it doesn’t explain the hurt."}]},
    {id:"a1u12-l4-x3", after:2, type:"match", q:"Match each line with its humor style (Martin and colleagues, 2003).", pairs:[
      ["“We’ve all fought with this printer. Let’s call a truce.”","Affiliative","It brings the group together."],
      ["“Nice tie. Did you lose a bet?”","Aggressive","It is a put-down at someone’s expense."],
      ["“I’m useless at everything, as usual, so don’t expect much.”","Self-defeating","It is a heavy self-put-down to win approval."],
      ["“Well, the flight was canceled, so I got to see the airport very thoroughly.”","Self-enhancing","It finds the funny side of a bad situation."]]},
    {id:"a1u12-l4-x4", after:3, type:"spot", q:"Tap the lines a kind speaker would leave out.", ask:"leave out", parts:[
      {t:"“Who else got stuck in that traffic this morning?”", flag:false, why:"This is a shared situation, so it is fine."},
      " ",{t:"“Typical engineers, they can’t talk to people.”", flag:true, why:"This is a stereotype about a job."},
      " ",{t:"“My slides are simpler than my cooking, and that’s saying something.”", flag:false, why:"This is light self-deprecation, so it is fine."},
      " ",{t:"“Ask Wen, she knows all about losing things, right, Wen?”", flag:true, why:"It puts a real person on the spot."},
      " ",{t:"“Some of you look like you need coffee. So do I.”", flag:false, why:"It is about something shared, and the speaker includes herself."}]},
    {id:"a1u12-l4-x5", after:4, type:"mcq", q:"You will speak to an international group, many in their second or third language. Which humor is most likely to work?", options:[
      {t:"A pun on two English words that sound alike", why:"Wordplay rarely survives translation."},
      {t:"A reference to a TV show from your country", why:"Many listeners won’t know it."},
      {t:"A short observation about the long coffee line everyone just stood in", ok:true, why:"Everyone shared it, and it needs no wordplay."},
      {t:"A long joke with a surprise in the very last word, told quickly and with several idioms", why:"Speed and idioms make it hard to follow."}]},
    {id:"a1u12-l4-x6", after:5, type:"mcq", q:"Why does Olga’s second opening work better than her first?", options:[
      {t:"It is longer", why:"Length isn’t the reason."},
      {t:"It laughs at a shared situation, not a group, and leads to her point", ok:true, why:"The faded receipt is familiar and harmless, and it sets up the topic."},
      {t:"It has no humor at all, so nobody in the room can possibly be offended", why:"It does: the faded receipt."},
      {t:"It makes the accounting team look silly, which the audience will enjoy", why:"That was the problem with her first version."}]},
    {id:"a1u12-l4-x7", after:8, type:"order", q:"Put these steps for delivering a light line in order.", items:[
      {t:"Say the line without announcing it", why:"Don’t say “Here’s a funny one”."},
      {t:"Put the surprise in the last few words", why:"The twist comes at the end."},
      {t:"Pause for a second", why:"Give people time to smile."},
      {t:"Move on to your point, whatever happened", why:"If it fell flat, don’t explain it."}]},
    {id:"a1u12-l4-x8", after:8, type:"mcq", q:"You tell a light line and nobody laughs. What should you do?", options:[
      {t:"Explain why it was funny", why:"Explaining makes it worse and wastes time."},
      {t:"Tell it again, a little louder and more slowly", why:"Repeating it draws more attention to it."},
      {t:"Go straight on to your next sentence", ok:true, why:"Textbooks advise moving on; most people won’t remember it."},
      {t:"Apologize and say you’re not a funny person, then explain that you were nervous", why:"This draws attention to it and puts yourself down."}]}
   ],
   apply:{intro:"Use one kind, light line this week: at the start of a meeting, in a message, or in a short talk. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One light line, then the point", how:[
       "Choose a moment when you will speak to a group: a meeting, a class, a family event.",
       "Find something everyone shares: the weather, a long week, a slow elevator.",
       "Write one light line about it that leads to your point. Test it: would everyone in the room smile, including anyone it mentions?",
       "Say it without announcing it, pause, then move on. Note how it went. Don’t write names or private details."],
      write:"The situation… My light line… Who it could have hurt (check)… What happened… What I’d change…"}],
    proof:"A recorded opening with one light line, and one real moment when you used kind humor and moved on."},
   read:[{book:"eps", where:"Appendix D “Funny Talk: The Art and Craft of Using Humor in Public Address”", note:"What humor can do in a speech, its risks, and practical tips."}]
  },
  /* ===================== LESSON 5 · Impromptu frameworks ===================== */
  {id:"a1u12-l5", title:"Speaking without preparation: simple frameworks", minutes:60,
   hook:{q:"In a meeting, your manager turns to you: “What do you think of the new schedule?” You had no warning. Which first move helps most?", options:["Start talking at once, so there is no silence","Take a breath and choose a simple shape for your answer","Say, “Sorry, I’m not prepared,” and pass","Tell everything you know about the schedule, in the order you remember it"], answer:1,
     reveal:"**Take a breath and choose a simple shape.** A one-second pause looks thoughtful, not lost. A ready-made shape, such as Point–Reason–Example–Point, tells you what to say first, next and last. This lesson gives you three shapes and shows when to use each."},
   goals:[
     "Use the first few seconds of an unexpected question well",
     "Answer with PREP, past–present–future, or what–so what–now what",
     "Choose the framework that fits the question",
     "Give a 45-second impromptu answer with a clear shape"
   ],
   learn:[
    {h:"What impromptu speaking is", body:[
      {lead:"Most speaking in life isn’t planned: a question in a meeting, “Tell us about yourself”, a toast you didn’t expect to give."},
      "[[impromptu-speaking|Impromptu speaking]] means speaking with little or no time to prepare. It is different from the planned talk from notes that Unit 8 called [[extemporaneous-delivery|extemporaneous speaking]]. There, you plan the shape days ahead. Here, you choose it in a few seconds.",
      "Impromptu answers are usually short: thirty seconds to two minutes. Listeners don’t expect a perfect speech. They expect a clear answer."
    ]},
    {h:"Why a framework helps", body:[
      "When a question surprises you, your mind has to do two jobs at once: decide what to say and decide in what order. Unit 8 explained that [[working-memory|working memory]] holds only a few things at a time. Stress makes this harder, as lesson 10 will show.",
      "A framework you already know takes away the second job. You don’t have to invent a structure; you only fill in the boxes. That leaves more attention for the content and for the listener.",
      {tip:"No study shows that one framework is the best. What matters is having one or two you know so well that you can use them under pressure."}
    ]},
    {h:"The first three seconds", body:[
      "Before you start, you can:",
      {list:["**Pause and breathe.** One or two seconds of silence look like thinking.","**Repeat or rephrase the question.** “What do I think of the new schedule?” This checks that you understood and gives you time.","**Use a short [[holding-phrase|holding phrase]].** It buys a few seconds honestly."]},
      {table:[["Holding phrase","Use it when…"],["“Good question. Let me think for a second.”","You need a moment"],["“There are two sides to that.”","You will compare"],["“I can tell you what happened, and what I’d do next.”","You will report"],["“Short answer: yes. Here’s why.”","You know your view"]]},
      {warn:"One holding phrase is enough. Three in a row (“That’s a great question, really interesting, thanks for asking…”) sounds like stalling."}
    ]},
    {h:"Framework 1: PREP", body:[
      "You learned [[prep-pattern|PREP]] in Unit 8, lesson 5: **Point, Reason, Example, Point.** It is a good general shape for an opinion.",
      {ex:"Point: “I think the new schedule is better for most of us.”\nReason: “Starting at eight means we finish before the traffic.”\nExample: “Last week I was home forty minutes earlier every day.”\nPoint: “So overall, I’d keep it.”", label:"PREP in four sentences"},
      "If you need to review it, go back to Unit 8, lesson 5. Here we add two more shapes for questions that PREP fits less well."
    ]},
    {h:"Framework 2: past, present, future", body:[
      "The [[past-present-future|past–present–future]] framework uses time. It fits questions about change, progress or plans: “How is the project going?”, “Tell us about yourself”, “How has the town changed?”",
      {ex:"Past: “When I started here three years ago, I answered the phones.”\nPresent: “Now I lead the customer team of six people.”\nFuture: “Next, I’d like to train new team leaders.”", label:"Past, present, future: “Tell us about yourself”"},
      "Keep each part to one or two sentences. Use clear time words, such as *when I started*, *now* and *next*, so listeners can follow the shape."
    ]},
    {h:"Framework 3: what, so what, now what", body:[
      "The [[what-so-what-now-what|what–so what–now what]] framework comes from teaching people to reflect on experience. It is based on three questions from the educator Terry Borton (1970), later used in nursing and teacher training. It fits reports, updates and reactions to news.",
      {list:["**What?** What happened, or what is the situation? The facts.","**So what?** Why does it matter? What does it mean for us?","**Now what?** What should we do next?"]},
      {ex:"What: “The supplier says the new chairs will be three weeks late.”\nSo what: “That means the training room won’t be ready for the June course.”\nNow what: “I suggest we book the library room for June. I can call them today.”", label:"What, so what, now what: an update"}
    ]},
    {h:"Choosing a framework", body:[
      "Listen for the kind of question:",
      {table:[["The question asks for…","Try"],["Your opinion or a decision","PREP"],["Change over time, or about you","Past, present, future"],["An update, a problem or news","What, so what, now what"]]},
      "Many questions fit more than one. That is fine. Choose quickly and commit. A clear shape matters more than the perfect choice.",
      {tip:"If you can’t decide in two seconds, use PREP. It works for almost anything."}
    ]},
    {h:"Worked example: one question, three answers", body:[
      "Kaveh is asked at a staff meeting: “What do you think about the four-day week trial?” Here are three short answers.",
      {ex:"“I’d keep it. Fridays off mean people come back rested. In my team, sick days went down in the trial. So yes, let’s keep it.”", label:"PREP"},
      {ex:"“Before the trial, we were always behind by Thursday. Now, with longer days, we finish most tasks by Wednesday. Next, I’d like to see whether that holds in our busy season.”", label:"Past, present, future"},
      {ex:"“In the trial, our output stayed about the same. That matters, because it means we lose nothing by keeping it. So I’d suggest we continue and check again in six months.”", label:"What, so what, now what"},
      "All three are clear. The best one depends on what Kaveh wants to stress: his view, the change, or the evidence and next step."
    ]},
    {h:"Your turn 1: which framework?", body:[
      {h:"Your turn 1"},
      "In your notes, choose a framework for each question: PREP, past–present–future (PPF), or what–so what–now what (WSN).",
      {ol:["“Should we move the team lunch to Fridays?”","“How has your English changed since you started learning?”","“The client just canceled. What happened?”","“Tell us a little about yourself.”","“Is a phone ban in class a good idea?”","“The server was down this morning. Can you update us?”"]},
      "Suggested answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Suggested answers to Your turn 1.** Other choices can work if you can explain them.",
      {ol:["PREP: it asks for a decision.","PPF: it asks about change over time.","WSN: news, why it matters, next step.","PPF: a common choice for talking about yourself.","PREP: an opinion.","WSN: an update."]}
    ]},
    {h:"Your turn 2: plan in thirty seconds", body:[
      {h:"Your turn 2"},
      "Time yourself. For each question, take up to 30 seconds to write a plan of a few words per part. Don’t write full sentences.",
      {ol:["“What’s the best way to learn a new skill?” (PREP)","“How has the way you shop changed?” (past, present, future)","“The bus company is cutting the late-night service. What do you make of it?” (what, so what, now what)"]},
      "Model plans are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model plans for Your turn 2.** Notes like these are enough to speak from.",
      {ol:["P: practice a little every day. R: memory builds with repetition. E: guitar, ten minutes a day. P: little and often.","Past: markets, cash. Present: phone, delivery. Future: back to local stores?","What: last bus at 11, not 1. So what: night workers stuck. Now what: write to the council, share rides."]},
      "If you took longer than 30 seconds, practice the shapes until they come quickly. Speed comes from repetition."
    ]},
    {h:"Your turn 3: a 45-second impromptu answer", body:[
      {h:"Your turn 3"},
      "The card in the Speaking Lab shows all four questions. Don’t spend time looking for the easiest one: take the first question your eyes land on, or ask someone to call out a number from 1 to 4. Think for up to 20 seconds, then answer.",
      {lab:"speak", task:"a1u12-l5-s1", t:"Your turn 3: an impromptu answer with a framework", prompt:"Choose one question from the card, think for up to 20 seconds, then answer it in about 45 seconds using PREP, past–present–future, or what–so what–now what. Make the shape easy to hear, and end with a clear last line.", seconds:45, textLabel:"Your card", text:"**Choose one question:**\n\n1. “Should people work from home more often?”\n\n2. “How has the way people listen to music changed?”\n\n3. “The town has closed the main park for repairs for two months. What do you make of it?”\n\n4. “What makes a good neighbor?”\n\n**Your answer (about 45 seconds):** think for up to 20 seconds, choose a framework, then speak.", rubric:["I started speaking after no more than 20 seconds of thinking","I used one framework from this lesson","Each part of the framework was easy to hear","I ended with a clear last line, not by trailing off","The answer took about 45 seconds (35 to 55)"], model:"Should people work from home more often? I think yes, for two or three days a week."},
      "Play it back and check off the rubric. There is a model for each of the four questions at the start of the next part."
    ]},
    {h:"Check Your turn 3: questions 1 and 2", body:[
      {ex:"“Should people work from home more often? I think yes, for two or three days a week. The main reason is focus. At home, many people get more deep work done, because nobody stops by their desk every ten minutes. My friend Yuki, a designer, does her drawings at home on Mondays and Thursdays, and saves meetings for the office. She says she finishes in two days what used to take three. So my answer is yes, but not every day. Some things, like training new people, still work better face to face.”", label:"Model answer to question 1 (PREP, about 45 seconds)"},
      {ex:"“How has the way people listen to music changed? When I was a teenager, we bought CDs. My brother and I shared a box of about forty, and we knew every song by heart. Now almost everyone streams music on their phone. You can play nearly any song in the world, but many of us skip to the next one after ten seconds. Next, I think more people will want to support artists directly, at concerts or online. So: we went from owning a little music to borrowing all of it.”", label:"Model answer to question 2 (past, present, future, about 45 seconds)"}
    ]},
    {h:"Check Your turn 3: questions 3 and 4", body:[
      {ex:"“The town has closed the main park for repairs for two months. That matters, because it’s where the kids play after school and where the Saturday market is. Without it, families have nowhere close to go, and the market sellers lose two months of business. So I’d ask the town for two things: open the small field on River Road for the kids, and move the market to the school parking lot until the park opens again. The repairs are needed, but these two steps would make the wait much easier.”", label:"Model answer to question 3 (what, so what, now what, about 45 seconds)"},
      {ex:"“What makes a good neighbor? For me, it’s someone who notices, but doesn’t get in your way. The reason is simple: you don’t need a best friend next door, but you do need someone who sees when something is wrong. When I had the flu last winter, my neighbor Mrs. Okafor saw that my curtains were closed all day. She knocked, asked if I was OK, and left soup on the step. She didn’t stay or ask questions. So that’s my answer: a good neighbor notices, helps a little, and then gives you your space.”", label:"Model answer to question 4 (PREP, about 45 seconds)"},
      "Each model takes about 45 seconds at a calm pace. If yours was much shorter, add a reason or an example next time."
    ]},
    {h:"More practice: random topics", body:[
      "The Speaking Lab has an “Impromptu topic” card. It gives you a random everyday topic. You plan for 30 seconds, then speak for one or two minutes. Use it a few times a week with the three frameworks.",
      {lab:"speak"}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting to talk before you know your first point","Pause, breathe, choose a shape"],["Three holding phrases in a row","One short phrase, then the answer"],["Answering a different question","Repeat or rephrase the question first"],["Trailing off: “…so, yeah, anyway”","Finish with the point again, or the next step"],["Changing frameworks halfway","Choose one and commit"]]}
    ]},
    {h:"Key words", body:[
      {terms:["impromptu-speaking","holding-phrase","past-present-future","what-so-what-now-what"]}
    ]}
   ],
   try:[
    {id:"a1u12-l5-x1", after:0, type:"sort", q:"Is each situation impromptu or planned speaking?", buckets:["Impromptu","Planned"], items:[
      {t:"A manager asks for your view in a meeting without warning", b:0, why:"There is no time to prepare."},
      {t:"A 10-minute talk you outlined last week", b:1, why:"It is planned and practiced, from notes."},
      {t:"Someone asks you to say a few words at a party", b:0, why:"There is little or no warning."},
      {t:"A job interview question you didn’t expect", b:0, why:"You answer on the spot."},
      {t:"A wedding speech you rehearsed for a month", b:1, why:"It is planned and rehearsed."}]},
    {id:"a1u12-l5-x2", after:2, type:"mcq", q:"Which start to an unexpected question is best?", options:[
      {t:"“Um, well, so, yeah, that’s a really, really interesting question, thank you, um…”", why:"Several fillers and holding phrases in a row sound like stalling."},
      {t:"“Hmm. What do I think of the new schedule? Short answer: I like it.”", ok:true, why:"It has a pause, a rephrase and then the point."},
      {t:"Silence for twenty seconds", why:"A short pause helps; twenty seconds is too long."},
      {t:"“I’m not ready.”", why:"Most impromptu questions don’t need readiness, only a shape."}]},
    {id:"a1u12-l5-x3", after:3, type:"order", q:"Put a PREP answer in order.", items:[
      {t:"“I’d choose the train.”", why:"This is the point."},
      {t:"“It’s faster, because there’s no traffic.”", why:"This is the reason."},
      {t:"“Last month it took me forty minutes, against ninety by car.”", why:"This is the example."},
      {t:"“So the train it is.”", why:"This repeats the point."}]},
    {id:"a1u12-l5-x4", after:4, type:"order", q:"Put this past–present–future answer to “How is the garden project going?” in order.", items:[
      {t:"“In March, it was an empty lot full of weeds.”", why:"This is the past."},
      {t:"“Now we have twelve raised beds and a water tank.”", why:"This is the present."},
      {t:"“Next spring, we want to add a bench and a shed.”", why:"This is the future."}]},
    {id:"a1u12-l5-x5", after:5, type:"match", q:"Match each sentence of this update with its part of what–so what–now what.", pairs:[
      ["“The heating in the hall broke last night.”","What?","It gives the facts."],
      ["“It means tonight’s class would be too cold.”","So what?","It says why it matters."],
      ["“Let’s move the class to the café upstairs.”","Now what?","It gives the next step."]]},
    {id:"a1u12-l5-x6", after:6, type:"mcq", q:"Which framework fits best: “The delivery van broke down. Can you tell us what’s going on?”", options:[
      {t:"Past, present, future, because the van has a long history", why:"It is news and a next step, not change over time."},
      {t:"What, so what, now what", ok:true, why:"It is an update: the facts, why they matter, and what we do."},
      {t:"No framework: just list every detail", why:"A shape helps listeners."},
      {t:"PREP, because every question needs a point", why:"PREP could work, but this is a report, so WSN fits better."}]},
    {id:"a1u12-l5-x7", after:7, type:"mcq", q:"In Kaveh’s three answers, what changes from one to the next?", options:[
      {t:"His opinion about the trial", why:"He supports the trial in all three."},
      {t:"What he stresses: his view, the change over time, or the evidence and next step", ok:true, why:"The shape changes what listeners notice."},
      {t:"How long he talks: the PREP answer goes on for several minutes, the others for seconds", why:"All three are short."},
      {t:"Nothing", why:"The shapes differ."}]},
    {id:"a1u12-l5-x8", after:14,type:"mcq", q:"Halfway through a PREP answer, you realize past–present–future would have been better. What should you do?", options:[
      {t:"Stop and say, “Sorry, let me start again with a different structure”", why:"Switching draws attention and loses listeners."},
      {t:"Finish the PREP answer, and end with the point", ok:true, why:"A clear shape matters more than the perfect one."},
      {t:"Switch to the new shape for the rest of the answer", why:"Changing shape halfway makes the answer hard to follow."},
      {t:"Stop talking", why:"It is better to finish clearly."}]}
   ],
   apply:{intro:"Use one framework this week when someone asks you a question you didn’t expect. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One unplanned answer, with a shape", how:[
       "Keep the three frameworks in mind: PREP, past–present–future, what–so what–now what.",
       "When a question surprises you, pause, rephrase it, and choose a shape.",
       "Answer in under a minute, and end with a clear last line.",
       "Afterward, note the question type, the framework and how it went. Don’t write names or private details."],
      write:"The kind of question… The framework I chose… My last line… How it went…"},
     {t:"Random topics in the Speaking Lab", how:[
       "Open the Speaking Lab and use the “Impromptu topic” card three times this week.",
       "Each time, choose a framework in the planning time, then speak.",
       "Play back one take and check that the shape is easy to hear."]}],
    proof:"A recorded 45-second impromptu answer, and one real unplanned answer given with a framework."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.2 “Methods of Speech Delivery”", note:"Impromptu speaking compared with manuscript, memorized and extemporaneous delivery."}]
  },
  /* ===================== LESSON 6 · Toasts, thank-yous and tributes ===================== */
  {id:"a1u12-l6", title:"Toasts, thank-yous and tributes", minutes:65,
   hook:{q:"At a traditional Georgian feast, called a supra, who leads the toasts?", options:["The oldest person at the table","Whoever wants to speak first","A toastmaster, called the tamada, chosen by the guests or the host","The person who paid for the whole meal, as a way of thanking the guests"], answer:2,
     reveal:"**A toastmaster called the tamada.** The tamada proposes each toast, speaks about its theme and then invites others to add their words. The traditions of the supra were added to Georgia’s national list of intangible cultural heritage in 2017. Toasts, thank-yous and tributes take many forms around the world, but good ones share a few habits. This lesson shows them."},
   goals:[
     "Give a short toast in four steps that keeps the focus on the person",
     "Adapt to toasting customs, including for people who don’t drink alcohol",
     "Thank people with specific actions instead of a long list of names",
     "Plan a tribute that uses stories rather than adjectives"
   ],
   learn:[
    {h:"Speeches for an occasion", body:[
      {lead:"A toast, a thank-you and a tribute have the same main job: to put the attention on someone else."},
      "*Exploring Public Speaking* (Chapter 15) calls these special occasion speeches. People listen to them for a feeling more than for information: joy at a wedding, thanks at a retirement, respect at a funeral. Your job is to put that shared feeling into words.",
      "They are usually short. The book suggests that toasts and acceptance speeches should typically be under two minutes. Tributes at a memorial can be longer, depending on the custom.",
      {key:"Keep the spotlight on the person you are honoring, not on yourself."}
    ]},
    {h:"A toast in four steps", body:[
      "A [[toast-speech|toast]] is a short speech that congratulates, thanks or remembers someone, and invites everyone to share the wish. This shape works for most toasts:",
      {ol:["**Who you are to them:** one line. “I’ve worked next to Teresa for six years.”","**One story or detail** that shows who they are. One is enough.","**The wish:** what you hope for them. “May the new city be as lucky to have you as we were.”","**The invitation:** “Please join me in raising a glass to Teresa.” Then look at the person and raise your glass."]},
      "Look at the person you are toasting for much of the time, not only at the audience. *Exploring Public Speaking* also advises keeping the toast public: no inside jokes that only two people understand."
    ]},
    {h:"Worked example: Nadia’s farewell toast", body:[
      "Teresa is leaving the company to move to another city. At her farewell lunch, her colleague Nadia gives a toast.",
      {ex:"“For those who don’t know me, I’m Nadia, and I’ve sat next to Teresa for six years. In that time, she has fixed my spreadsheets, my printer and, once, my bike. On my first day, I was lost and scared, and she put a sticky note on my screen: ‘Ask me anything. Twice if you need to.’ I still have it. Teresa, we’ll miss you, and your new team is very lucky. Please join me in raising a glass: to Teresa!”", label:"Nadia’s toast (about 40 seconds)"},
      "It has all four steps. The list of three (spreadsheets, printer, bike) adds a light moment. The sticky note is the one specific detail, with its exact words. The toast is about Teresa, not about Nadia."
    ]},
    {h:"Toasting customs around the world", body:[
      "Toasting customs vary widely, and they also vary between families and workplaces in the same country. A few examples:",
      {list:["**Georgia:** at a supra, the [[tamada]] proposes each toast and speaks on its theme, such as family, friends or those no longer present. Guests then add their own words in turn.","**Japan:** at many work dinners, one person, often senior, gives a short greeting and leads everyone in “Kanpai!” (literally “dry the cup”) before anyone drinks.","**China:** “Gānbēi!” has the same literal meaning. At many banquets, the host makes the first toast.","**Hebrew-speaking and many Jewish communities:** “L’chaim!” means “To life!”","**Sweden and other Nordic countries:** with “Skål!”, many people make eye contact before and after they drink.","**Spanish-speaking countries:** “¡Salud!” means “Health!”"]}
    ]},
    {h:"When people don’t drink, and other traditions", body:[
      "Many people don’t drink alcohol, for religious, health or personal reasons. A toast doesn’t need alcohol. Water, juice, tea or an empty hand raised is fine. Never press anyone to drink.",
      "In some gatherings there is no toast at all. In many families and communities, including many Muslim ones, a few words of thanks, a blessing or a short prayer may take its place.",
      "Other traditions mark an occasion with words in other ways. In parts of West Africa, including Ghana, an elder may pour a libation at the start of a ceremony: a little drink poured on the ground, with words that honor the ancestors and ask for blessings. In Māori settings in New Zealand, a speech of greeting called a mihi often begins by acknowledging the people and the place.",
      {tip:"When you’re not sure of the custom, ask the host, or watch what others do first. Following the host is always polite."}
    ]},
    {h:"Your turn 1: what’s wrong with this toast?", body:[
      {h:"Your turn 1"},
      "Marco gives this toast at his friend Aiko’s wedding. In your notes, list at least four problems and suggest a fix for each.",
      {ex:"“Hi everyone. So, I didn’t really prepare, ha. I’ve known Aiko since college, which was a great time for me, actually, I was in the band then, and we played every Friday, and I met a lot of people… Anyway. Aiko, remember the night of the karaoke and the fire alarm? [laughs] You know what I mean! I won’t say more. Ken, good luck with her, you’ll need it! OK, everyone, drink up, all of it, no excuses, even you, Grandma!”", label:"Marco’s toast"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Any four of these:",
      {list:["**He says he didn’t prepare.** Fix: prepare a short plan; never announce that you didn’t.","**He talks about himself** (the band, his college years). Fix: one line about who you are to her, then focus on Aiko.","**An inside joke** (the karaoke night). Most guests can’t follow it, and it may embarrass her. Fix: a story everyone can enjoy.","**A put-down of the bride** (“you’ll need it”). Fix: a kind wish for both of them.","**Pressure to drink.** Fix: “Please raise your glasses, whatever is in them.”","**No clear wish or invitation.** Fix: “To Aiko and Ken: may your home always be full of music.”"]}
    ]},
    {h:"Thank-you speeches", body:[
      "A [[thank-you-speech|thank-you speech]] can be one sentence at a team meeting or two minutes at an award dinner. Three habits make it work:",
      {list:["**Name specific actions, not only names.** “Thank you, Lukas, for staying until midnight to fix the stage lights” means more than a list of twelve names.","**Group the rest.** “And everyone in the kitchen, who fed two hundred people without a single complaint.”","**Say what it meant.** “Because of you, the children had their show.”"]},
      "For an award, *Exploring Public Speaking* suggests three steps. Thank the people who gave the award, and thank those who helped you. Then put the honor in perspective, for example by saying what it means for the team or the cause."
    ]},
    {h:"Your turn 2: write a thank-you", body:[
      {h:"Your turn 2"},
      "Use the facts below. In your notes, write a thank-you of four or five sentences to say at the end of the event.",
      {ex:"You organized a charity fun run. Facts: 140 runners took part. Grace, a nurse, ran the first-aid tent all day. The local bakery gave free bread rolls. Twenty volunteers set up and cleaned the park. The run raised $4,200 for the children’s hospital.", label:"The facts"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“Before you go, some thank-yous. Thank you, Grace, for running the first-aid tent all day. Luckily you mostly handed out bandages! Thank you to Hill Street Bakery for every one of those bread rolls. And thank you to our twenty volunteers, who were here at six this morning and will be the last to leave. Together, you and 140 runners raised $4,200 for the children’s hospital. That pays for… well, a lot of smiles. Thank you all.”", label:"Model answer to Your turn 2"},
      "Check yours: specific people with specific actions, the rest grouped, and what it meant."
    ]},
    {h:"Tributes and eulogies", body:[
      "A [[tribute-speech|tribute]] honors a person: at a retirement, a birthday or an anniversary. A [[eulogy]] is a tribute at a funeral or memorial. Rose’s advice from lesson 3 matters most here: tell stories, not a list of adjectives.",
      {list:["**Collect stories.** Ask family, friends and colleagues for one memory each. Choose two or three that show different sides of the person.","**Speak for the group.** “Many of us here remember…”","**A lighter moment can help.** *Exploring Public Speaking* suggests looking for at least one lighter point in a eulogy, if it fits the family and the custom.","**Check the customs.** Length, religious parts and who speaks differ between families and faiths. Ask the family or the organizer.","**Have a written copy.** If emotion makes you stop, pause, breathe, and continue. Some people ask a friend to stand ready to read the rest."]}
    ]},
    {h:"Worked example: a retirement tribute", body:[
      "Ms. Ferreira, a teacher, speaks at the retirement of Mr. Haddad, who looked after the school building for 31 years.",
      {ex:"“Mr. Haddad has looked after this school for 31 years. We could say he was reliable and kind. Instead, let me tell you about one February morning, when the heating broke and it was minus ten outside. By the time we arrived, every classroom had a heater, borrowed from his neighbors. He had knocked on doors from five in the morning. The children called it ‘Haddad weather’ for years. Mr. Haddad, thank you for keeping us warm, in every sense. We wish you a long, warm retirement.”", label:"Ms. Ferreira’s tribute (about 40 seconds)"},
      "One story does the work of three adjectives. The phrase “Haddad weather” is a detail people will remember. The ending ties the story to the wish."
    ]},
    {h:"Your turn 3: give a toast", body:[
      {h:"Your turn 3"},
      "Read the card and give the toast. Imagine the people in front of you, and look up at “them” as you speak.",
      {lab:"speak", task:"a1u12-l6-s1", t:"Your turn 3: a short toast", prompt:"Give the toast on the card in about 60 seconds. Use the four steps: who you are to the person, one story or detail, a wish, and an invitation to raise a glass that includes people who don’t drink. Keep the focus on him, not on you.", seconds:60, textLabel:"Your card", text:"**The occasion (an invented case):** your friend and neighbor Joon-ho has just opened a small repair café, where people bring broken things to fix together. Tonight is the opening party.\n\n**Facts you can use:** he fixed your lamp, your daughter’s toy robot and the community center’s old radio. He says, “Nothing is broken forever.” He saved for three years to open the café.\n\n**Your toast (about 60 seconds):** who you are to him, one story or detail, a wish, and an invitation to raise a glass, whatever is in it.", rubric:["I said who I am to the person in one line","I told one story or detail about him","I gave a clear wish","I invited everyone to raise a glass, including people who don’t drink","I kept the focus on him, not on me","The toast took about 60 seconds (45 to 75)"], model:"I’m Ana, and I’ve lived next door to Joon-ho for five years. In that time, he has fixed my lamp, my daughter’s robot and the community center radio."},
      "Play it back and check off the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Good evening, everyone. I’m Ana, and I’ve lived next door to Joon-ho for five years. In that time, he has fixed my lamp, my daughter’s robot and the community center radio. When the robot broke, my daughter cried for an hour. Joon-ho sat with her at his kitchen table and said, ‘Nothing is broken forever.’ Twenty minutes later, the robot was walking again, and she was holding the screwdriver. He saved for three years to open this place, so that all of us can learn to do the same. Joon-ho, may your shelves always be full of broken things, and your tables full of friends. Please raise your glasses, whatever is in them: to Joon-ho and the repair café!”", label:"Model answer (about 60 seconds)"},
      "Your toast will be different. Check the rubric. Notice that the model uses his own words, “Nothing is broken forever,” as the center of the story."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Talking about yourself","One line about who you are to them, then focus on them"],["Inside jokes and embarrassing stories","A story everyone can enjoy, which the person would be happy to hear"],["A long list of names","Specific actions for a few, then group the rest"],["Adjectives in a tribute","One or two stories that show the person"],["Pressure to drink","“Whatever is in your glass”"],["Ignoring local custom","Ask the host, watch, and follow"]]}
    ]},
    {h:"Key words", body:[
      {terms:["toast-speech","tamada","thank-you-speech","tribute-speech","eulogy"]}
    ]}
   ],
   try:[
    {id:"a1u12-l6-x1", after:0, type:"mcq", q:"What is the main job of a toast, a thank-you or a tribute?", options:[
      {t:"To show the speaker’s wit, style and confidence to everyone in the room, including the boss", why:"The spotlight should be on someone else."},
      {t:"To put a shared feeling into words and keep the attention on the person honored", ok:true, why:"That is the job of a special occasion speech."},
      {t:"To give the audience new information", why:"These speeches are mainly about feeling, not information."},
      {t:"To be as long as possible, to show respect", why:"Toasts and acceptance speeches are usually under two minutes."}]},
    {id:"a1u12-l6-x2", after:1, type:"order", q:"Put the four steps of a toast in order.", items:[
      {t:"Say who you are to the person", why:"One line, so people know why you are speaking."},
      {t:"Tell one story or detail about them", why:"It shows who they are."},
      {t:"Give your wish for them", why:"Say what you hope for them."},
      {t:"Invite everyone to raise a glass", why:"The toast ends with everyone sharing the wish."}]},
    {id:"a1u12-l6-x3", after:2, type:"mcq", q:"Which part of Nadia’s toast gives the one specific detail?", options:[
      {t:"“I’ve sat next to Teresa for six years.”", why:"That says who Nadia is to Teresa."},
      {t:"The sticky note on her screen", ok:true, why:"It gives an exact object and exact words."},
      {t:"“Your new team is very lucky.”", why:"That is part of the wish."},
      {t:"“Please join me in raising a glass.”", why:"That is the invitation."}]},
    {id:"a1u12-l6-x4", after:3, type:"match", q:"Match each toast with its meaning or custom.", pairs:[
      ["Kanpai / Gānbēi","Literally “dry the cup”","Both have the same literal meaning, in Japanese and Chinese."],
      ["L’chaim","“To life”","It is used in Hebrew-speaking and many Jewish communities."],
      ["¡Salud!","“Health!”","It is used across Spanish-speaking countries."],
      ["Tamada","The toastmaster at a Georgian supra","He or she proposes each toast and its theme."]]},
    {id:"a1u12-l6-x5", after:4, type:"mcq", q:"At a work dinner abroad, you aren’t sure how toasts are done. What is the best approach?", options:[
      {t:"Make the first toast yourself, so you don’t look shy", why:"In many places the host or a senior person goes first."},
      {t:"Watch what others do, or ask the host, and follow", ok:true, why:"Following the host is polite everywhere."},
      {t:"Refuse to take part, since customs differ", why:"You can usually join in, with any drink."},
      {t:"Do exactly what people do at home, because guests should keep their own customs at someone else’s table", why:"Following the host’s custom is more polite."}]},
    {id:"a1u12-l6-x6", after:9, type:"mcq", q:"Which thank-you line is strongest?", options:[
      {t:"“Thanks to Ali, Bea, Carl, Dina, Eun, Femi, Gus, Hiro, Ines, Jo, Kemal and everyone else.”", why:"A long list of names tells listeners nothing."},
      {t:"“Thank you, Femi, for driving the van through the storm so the food arrived on time.”", ok:true, why:"It names a specific person and a specific action."},
      {t:"“Thanks, guys.”", why:"It is too general for a formal thank-you."},
      {t:"“I couldn’t have done it without, well, lots of people.”", why:"It is vague: nobody is thanked for anything specific."}]},
    {id:"a1u12-l6-x7", after:10, type:"sort", q:"In a eulogy, which would most people include, and which would they leave out?", buckets:["Include","Leave out"], items:[
      {t:"A short story that shows how the person helped others", b:0, why:"Stories bring the person to life."},
      {t:"A list of ten adjectives", b:1, why:"It is all claim and no evidence."},
      {t:"A gentle lighter memory, if it fits the family and custom", b:0, why:"*Exploring Public Speaking* suggests one lighter point."},
      {t:"An old argument you had with the person", b:1, why:"That is not the place for it."},
      {t:"A line that speaks for the group: “Many of us remember…”", b:0, why:"A tribute speaks for everyone there."}]},
    {id:"a1u12-l6-x8", after:11, type:"mcq", q:"In Ms. Ferreira’s tribute, why does she say “We could say he was reliable and kind. Instead, let me tell you…”?", options:[
      {t:"To show that adjectives are wrong and should never be used in a tribute", why:"She doesn’t reject the adjectives; she shows them."},
      {t:"To move from claims to a story that shows them", ok:true, why:"The heater story proves “reliable and kind” better than the words."},
      {t:"To make the speech longer, as the occasion requires", why:"It actually keeps it short."},
      {t:"To criticize Mr. Haddad", why:"It is praise."}]}
   ],
   apply:{intro:"The next time there is a birthday, farewell, success or thank-you moment, offer a few words. It can be in person, at a video meeting or in a voice message. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"A short toast or thank-you", how:[
       "Choose a real occasion: a colleague’s farewell, a friend’s birthday, a team success, a neighbor’s help.",
       "Plan the four steps on a card: who you are to them, one story or detail, a wish, an invitation (or, for a thank-you, a specific action and what it meant).",
       "Check the custom: drinks, who speaks first, how long.",
       "Give it in under a minute. Afterward, note how people reacted. Don’t write names or private details."],
      write:"The occasion (short label)… My one detail… My wish or what it meant… The custom I checked… How it went…"}],
    proof:"A recorded toast in four steps, and one real toast, thank-you or tribute."},
   read:[{book:"eps", where:"Chapter 15 “Special Occasion Speaking”, Section 15.2 “Types of Special Occasion Speeches”", note:"Toasts, acceptance speeches, eulogies and other speeches for an occasion."}]
  },
  /* ===================== LESSON 7 · Nerves in the body ===================== */
  {id:"a1u12-l7", title:"Nerves: what your body is doing", minutes:60,
   hook:{q:"You may have heard that people fear public speaking more than death. This idea goes back to a 1973 survey by the Bruskin company. What did the survey find?", options:["Most people said they would rather die than give a speech","From a list of fears, 41% chose “speaking before a group” and 19% chose “death”","Speaking was feared by 90% of people","It found that fear of death was rising"], answer:1,
     reveal:"**41% chose speaking before a group, and 19% chose death.** People picked, from a list, situations they felt some fear about. More people picked speaking than death. That doesn’t mean anyone would rather die than speak. The comedian Jerry Seinfeld later turned the idea into a famous joke. This lesson looks at how common speaking nerves really are, and what they do in your body."},
   goals:[
     "Say what the 1973 survey found and what it doesn’t show",
     "Say how common a strong fear of public speaking is, with a source",
     "Explain the fast and slow paths of the stress response",
     "Link your own nervous feelings to what your body is doing, and plan for them"
   ],
   learn:[
    {h:"Feared more than death?", body:[
      {lead:"It’s one of the most repeated “facts” about speaking. Here is where it comes from."},
      "In 1973, a market research company, R. H. Bruskin Associates, surveyed 2,543 adults in the United States. They were asked to pick, from a list, situations they felt some fear about. “Speaking before a group” was picked most often, by 41%. “Death” was picked by 19%, lower down the list. The results became widely known through *The Book of Lists* (1977).",
      "In the 1990s, Jerry Seinfeld made a famous joke from it. If fear of speaking is number one and death is number two, he said, then at a funeral most people would rather be in the coffin than give the eulogy.",
      {warn:"The survey shows that more people **named** speaking as a fear. It didn’t ask people to choose between speaking and dying, and it didn’t measure how strong each fear was."}
    ]},
    {h:"How common are speaking nerves?", body:[
      "Better evidence comes from large health surveys. In a US study of about 9,000 adults, Ruscio and colleagues (2008) found that 21% said they had had a strong fear of public speaking or performing at some point in their lives. It was the most common of the 14 social fears in the survey.",
      "A 2019 review by Ebrahimi and colleagues says that fear of public speaking is reported by up to one third of people in some studies.",
      "There are several names for it: **[[speech-anxiety|speaking anxiety]]**, stage fright, **[[communication-apprehension|communication apprehension]]** (a term from communication research) and glossophobia. For most people, it is a normal reaction to an important moment, not an illness.",
      "Rose’s textbook lists famous people who reported strong stage fright, from the singer Adele to the Roman speaker Cicero, who wrote that he turned pale at the start of a speech. What they share is that they spoke anyway."
    ]},
    {h:"The alarm: two paths", body:[
      "When you face something that matters, such as standing up in front of people, a part of the brain called the amygdala acts like an alarm. It starts the [[stress-response|stress response]], which works on two paths.",
      {list:["**The fast path (in milliseconds):** the [[sympathetic-nervous-system|sympathetic nervous system]] sends nerve signals around the body, and the adrenal glands release [[adrenaline]] into the blood.","**The slower path (minutes):** the hypothalamus signals the pituitary gland, which signals the adrenal glands to release [[cortisol]]. The OpenStax textbook *Introduction to Behavioral Neuroscience* notes that these hormones take a few minutes to reach the body, and cortisol can stay high for hours."]},
      "When the moment passes, the [[parasympathetic-nervous-system|parasympathetic nervous system]], the body’s calming branch, slowly brings things back to normal.",
      {fig:'<svg viewBox="0 0 340 334"><defs><marker id="a12m7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-soft" x="70" y="8" width="200" height="40" rx="10" stroke-width="2"/><text x="170" y="33" text-anchor="middle">You stand up to speak</text><path class="d-ink" d="M170 48 L170 70" stroke-width="2" fill="none" marker-end="url(#a12m7)"/><rect class="d-rose" x="70" y="72" width="200" height="46" rx="10" stroke-width="2"/><text x="170" y="92" text-anchor="middle">Amygdala: alarm</text><text class="s" x="170" y="110" text-anchor="middle">“This matters!”</text><path class="d-ink" d="M130 118 L90 148" stroke-width="2" fill="none" marker-end="url(#a12m7)"/><path class="d-ink" d="M210 118 L250 148" stroke-width="2" fill="none" marker-end="url(#a12m7)"/><rect class="d-gold" x="8" y="150" width="156" height="98" rx="10" stroke-width="2"/><text x="86" y="172" text-anchor="middle">Fast: milliseconds</text><text class="s" x="86" y="194" text-anchor="middle">sympathetic nerves</text><text class="s" x="86" y="213" text-anchor="middle">adrenaline</text><text class="s" x="86" y="232" text-anchor="middle">heart, breath, muscles</text><rect class="d-lup" x="176" y="150" width="156" height="98" rx="10" stroke-width="2"/><text x="254" y="172" text-anchor="middle">Slower: minutes</text><text class="s" x="254" y="194" text-anchor="middle">hypothalamus and</text><text class="s" x="254" y="213" text-anchor="middle">pituitary: cortisol</text><text class="s" x="254" y="232" text-anchor="middle">can last for hours</text><path class="d-ink" d="M86 248 L140 280" stroke-width="2" fill="none" marker-end="url(#a12m7)"/><path class="d-ink" d="M254 248 L200 280" stroke-width="2" fill="none" marker-end="url(#a12m7)"/><rect class="d-sage" x="40" y="282" width="260" height="46" rx="10" stroke-width="2"/><text x="170" y="302" text-anchor="middle">Afterward: the calming branch</text><text class="s" x="170" y="320" text-anchor="middle">slow breathing helps it start</text></svg>', alt:"A flow diagram. You stand up to speak. The amygdala sounds an alarm. Two arrows lead to a fast path in milliseconds, with sympathetic nerves and adrenaline acting on heart, breath and muscles, and a slower path over minutes, where the hypothalamus and pituitary lead to cortisol, which can last for hours. Both lead to the calming branch afterward, which slow breathing helps to start.", cap:"The stress response has a fast path and a slower path. Afterward, the calming branch brings the body back."}
    ]},
    {h:"What you feel, and why", body:[
      "Each nervous feeling has a job in the stress response. The body is getting ready for action:",
      {table:[["What you feel","What the body is doing"],["Fast, pounding heart","Pumping more blood to the muscles"],["Fast, shallow breathing","Taking in more oxygen"],["Dry mouth","Making less saliva, because digestion is put on hold"],["“Butterflies”, upset stomach","Moving blood away from digestion"],["Shaky hands, legs or voice","Muscles tense and ready to move"],["Sweating, cold hands","Cooling the body and moving blood away from the skin"]]},
      "Not everyone feels the same things. Rose notes that some people feel sleepy instead of wired before a talk. They may need to wake up, not calm down."
    ]},
    {h:"Energy meant for running", body:[
      "Rose calls speech anxiety an odd leftover of evolution. The stress response prepared our ancestors to fight or run from danger. In front of an audience, you can do neither. You have to stand still and talk, with a body ready to sprint.",
      "That is why the feelings are so strong, and why they are not a sign that something is wrong with you. Your body is doing its job, for a different kind of challenge.",
      "Some of the energy can help. Research in lesson 8 shows that people who see this energy as useful can perform better. Rose suggests using spare energy before the talk, for example with a brisk walk, timed so that you aren’t out of breath when you start."
    ]},
    {h:"You look calmer than you feel", body:[
      "Most nervous feelings can’t be seen from outside. Nobody can see your heart rate or your stomach. Even shaking hands are hard to notice: Rose points out that people have to be quite close to see them.",
      "*Exploring Public Speaking* puts it in capital letters: “YOU NEVER LOOK AS NERVOUS AS YOU FEEL.” Rose adds that in a class of 25 speakers, many think they are the most nervous one, which shows that they can’t see how nervous the others are.",
      "Psychologists call the general habit of overestimating how much others notice about us the [[spotlight-effect|spotlight effect]]. Lesson 8 shows a study that used a closely related idea, the illusion of transparency, to help speakers."
    ]},
    {h:"Worked example: Priya’s plan for her body", body:[
      "Priya, a lab technician, will present her team’s results to the whole department. She knows her usual symptoms, so she plans for each one.",
      {table:[["Priya’s symptom","Her plan"],["Racing heart","Expect it and don’t fight it; nobody can see it. Slow breaths, with a long breath out, while she waits to speak"],["Dry mouth","A bottle of water within reach; a sip before she starts"],["Shaky hands","Notes on the table or a stand, not held in her hands"],["Upset stomach","A light meal two hours before"],["Fast breathing","The same slow breaths, so the breath out is longer than the breath in"],["Too much energy","A short walk around the building twenty minutes before"]]},
      "Rose gives the same kind of advice: know your own symptoms, then prepare for them. Priya can’t stop the stress response, but she can make it less of a problem."
    ]},
    {h:"Your turn 1: map the symptoms", body:[
      {h:"Your turn 1"},
      "Use your own nervous feelings, or Daniel’s below if you prefer. In your notes, make three lines: the symptom, what the body is doing, and one practical plan.",
      {ex:"Daniel is giving a short talk at his cousin’s wedding. He says: “My voice shakes, my mouth goes dry, and I hold my phone with the speech on it, but my hands shake so much I can’t read it. My heart is pounding the whole time.”", label:"Daniel’s feelings"},
      "A model for Daniel is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model for Daniel (Your turn 1).**",
      {table:[["Symptom","Body","Plan"],["Shaky voice","Tense muscles","Slow breath out before the first line; start a little slower"],["Dry mouth","Less saliva","Water nearby; a sip before he starts"],["Shaky hands","Tense muscles","Speech on a card on a stand or table, in large letters"],["Pounding heart","Adrenaline","Slow breaths with a long breath out while he waits; expect it, since nobody can see it"]]}
    ]},
    {h:"Your turn 2: quick fixes", body:[
      {h:"Your turn 2"},
      "In your notes, write one practical plan for each situation.",
      {ol:["You get very cold hands before speaking.","You always need the bathroom just before you speak.","You feel sleepy and flat before talks.","Your notes rattle loudly when you hold them."]},
      "Suggested answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Suggested answers to Your turn 2.** Other plans can work.",
      {ol:["Warm your hands before you start, for example around a warm cup, or by rubbing them together.","Plan a bathroom visit about ten minutes before, and arrive early so you have time.","Wake the body up: walk briskly, stand rather than sit while you wait, and stretch.","Put the notes on a table or stand, or use small stiff cards instead of paper."]}
    ]},
    {h:"Your turn 3: explain it to a friend", body:[
      {h:"Your turn 3"},
      "Explaining an idea out loud helps you remember it. Read the card and answer the friend.",
      {lab:"speak", task:"a1u12-l7-s1", t:"Your turn 3: what your body is doing", prompt:"Answer your friend on the card in about 45 seconds. Explain that the feelings are the stress response, link two of the feelings to what the body is doing, and suggest one practical plan for each. Speak kindly and calmly, as you would to a friend.", seconds:45, textLabel:"Your card", text:"**Your friend says:** “I have to speak at the team meeting tomorrow. Every time I think about it, my heart races and my mouth goes dry. Something must be wrong with me.”\n\n**Your answer (about 45 seconds):** say what the feelings are, link two of them to what the body is doing, and suggest one practical plan for each.", rubric:["I said that the feelings are the body’s normal stress response","I linked the racing heart to adrenaline or getting ready for action","I linked the dry mouth to the body making less saliva","I suggested one practical plan for each feeling (for example, slow breaths for the heart, water for the dry mouth)","I spoke kindly and calmly","The answer took about 45 seconds (35 to 55)"], model:"Nothing is wrong with you. That’s your body’s alarm system getting you ready for something that matters."},
      "Play it back and check off the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Nothing is wrong with you. That’s your body’s alarm system getting you ready for something that matters. The racing heart is adrenaline: your heart pumps more blood to your muscles, as if you had to run. You can’t switch it off, but you can help it settle: while you wait, take a few slow breaths with a long breath out. And remember, nobody can see it. The dry mouth is because your body makes less saliva under stress. So keep a glass of water next to you and take a sip before you start.”", label:"Model answer (about 45 seconds)"},
      "Your words will be different. Check the rubric."
    ]},
    {h:"When to ask a professional", body:[
      "For most people, speaking nerves are uncomfortable but manageable, and they ease with practice. Lesson 8 shows methods with good evidence.",
      {warn:"Does fear of speaking stop you from doing things you need or want to do, such as work, study or seeing friends? Do you have panic attacks? If so, you are not alone, and you don’t have to manage it by yourself. Talk to a doctor or a licensed mental health professional, such as a psychologist. Psychological treatments for this kind of fear have good evidence, and many people find they help a lot. This course can help with everyday nerves, but it isn’t treatment, and it can’t tell you whether you have a condition."},
      "If you have physical symptoms that are new or worrying, such as chest pain or fainting, see a doctor. Don’t assume they are “just nerves”."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Something is wrong with me.”","“My body is getting ready for something that matters.”"],["Believing the “more than death” claim","41% picked speaking from a list; it doesn’t compare the two fears"],["Holding shaky notes or a phone","Put notes on a table or stand"],["Trying to make every symptom disappear","Plan for your symptoms, and expect some energy"],["Telling the audience “I’m so nervous”","Most of it doesn’t show; let the talk speak"]]}
    ]},
    {h:"Key words: names for nerves", body:[
      {terms:["speech-anxiety","communication-apprehension","spotlight-effect"]}
    ]},
    {h:"Key words: the stress response", body:[
      {terms:["stress-response","sympathetic-nervous-system","adrenaline","cortisol","parasympathetic-nervous-system"]}
    ]}
   ],
   try:[
    {id:"a1u12-l7-x1", after:0, type:"mcq", q:"What did the 1973 Bruskin survey actually show?", options:[
      {t:"People would rather die than speak in public", why:"It didn’t ask people to choose between the two."},
      {t:"More people picked “speaking before a group” than “death” from a list of fears", ok:true, why:"41% against 19%. It counted how many named each fear, not how strong it was."},
      {t:"Nobody fears death", why:"19% picked death."},
      {t:"Fear of speaking is a medical condition that affects everyone who has to give a talk", why:"The survey said nothing like this."}]},
    {id:"a1u12-l7-x2", after:1, type:"mcq", q:"In Ruscio and colleagues’ 2008 US survey, about how many adults said they had had a strong fear of public speaking or performing at some point?", options:[
      {t:"About 1 in 100", why:"It is far too low."},
      {t:"About 1 in 5", ok:true, why:"About 21% did. It was the most common of the 14 social fears in the survey."},
      {t:"About 9 in 10", why:"It is far too high."},
      {t:"Nobody: the fear is a myth", why:"The fear is common."}]},
    {id:"a1u12-l7-x3", after:2, type:"match", q:"Match each part of the stress response with what it does.", pairs:[
      ["Amygdala","Sounds the alarm","It starts the response when something matters."],
      ["Adrenaline","Acts within moments on heart, breath and muscles","It is part of the fast path."],
      ["Cortisol","Arrives over minutes and can stay high for hours","It is part of the slower path."],
      ["Parasympathetic nervous system","Calms the body afterward","It is the calming branch."]]},
    {id:"a1u12-l7-x4", after:3, type:"mcq", q:"Why does your mouth often go dry before a talk?", options:[
      {t:"Because you are thirsty from talking too much to people in the hours before the talk", why:"It happens even if you haven’t spoken."},
      {t:"Because the stress response puts digestion on hold, so you make less saliva", ok:true, why:"Saliva is part of digestion, which the body slows down."},
      {t:"Because of a medical problem", why:"It is a normal stress reaction."},
      {t:"Because of the air in the room", why:"That is not the main reason."}]},
    {id:"a1u12-l7-x5", after:3, type:"sort", q:"Is each feeling a usual part of the stress response, or not something the lesson links to it?", buckets:["Usual stress response","Not linked in the lesson"], items:[
      {t:"A pounding heart", b:0, why:"Adrenaline speeds up the heart."},
      {t:"Shaky hands", b:0, why:"Muscles are tense and ready for action."},
      {t:"Butterflies in the stomach", b:0, why:"Blood moves away from digestion."},
      {t:"Forgetting how to speak English permanently", b:1, why:"Stress can make words harder to find for a moment, but it doesn’t remove a language."},
      {t:"Fast breathing", b:0, why:"The body is taking in more oxygen."}]},
    {id:"a1u12-l7-x6", after:5, type:"mcq", q:"What does *Exploring Public Speaking* mean by “You never look as nervous as you feel”?", options:[
      {t:"Nervous people learn to hide their feelings well over time", why:"It isn’t about skill at hiding."},
      {t:"Most of what you feel inside can’t be seen by the audience", ok:true, why:"Heart rate and stomach feelings are invisible from outside."},
      {t:"Audiences don’t care about speakers", why:"That is not the point."},
      {t:"You should tell the audience how nervous you are, so that they understand", why:"The opposite: you don’t need to announce it."}]},
    {id:"a1u12-l7-x7", after:6, type:"match", q:"Match each symptom with Priya’s plan.", pairs:[
      ["Dry mouth","Water within reach","She takes a sip before she starts."],
      ["Shaky hands","Notes on a table or stand","She doesn’t need to hold them."],
      ["Too much energy","A short walk twenty minutes before","It uses some of the energy."]]},
    {id:"a1u12-l7-x8", after:13, type:"mcq", q:"A friend says fear of speaking makes her turn down every job that involves meetings. What is the best advice from this lesson?", options:[
      {t:"Tell her it’s just nerves and she should push through", why:"When fear stops someone doing what they need to, it is more than everyday nerves."},
      {t:"Suggest she talk to a doctor or a licensed mental health professional", ok:true, why:"This is the lesson’s advice when fear limits work or life. Psychological treatments have good evidence."},
      {t:"Tell her she has a disorder", why:"We can’t diagnose anyone; a professional can assess it."},
      {t:"Suggest she avoids meetings, since avoiding them will make the fear smaller over time", why:"Avoidance usually keeps fear going."}]}
   ],
   apply:{intro:"Before your next talk, meeting or phone call that makes you nervous, notice your symptoms and plan for them. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Know your symptoms, plan for them", how:[
       "Before a speaking moment this week, notice two or three things your body does.",
       "For each one, write what the body is doing and one practical plan.",
       "Use the plans, and notice which ones helped.",
       "Keep the notes private. Don’t write names or private details."],
      write:"Symptom 1… What the body is doing… My plan… Symptom 2… My plan… What helped…"}],
    proof:"A recorded explanation of the stress response, and a symptom plan used before a real speaking moment."},
   read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.2 “Managing Anxiety”", note:"A scale of speaking anxiety, the fight-or-flight mismatch and planning for your own symptoms."},{book:"susso", where:"Chapter 3 “Speaking Confidently”, Section 3.1 “What Is Communication Apprehension?”", note:"Optional. What speaking anxiety is, its physical symptoms and some common myths about it."}]
  },
  /* ===================== LESSON 8 · Methods with evidence ===================== */
  {id:"a1u12-l8", title:"Managing nerves: methods with evidence", minutes:70,
   hook:{q:"In a 2014 study by Alison Wood Brooks, people had to give a short speech that would be judged. Just before, some said out loud, “I am excited.” Others said, “I am calm.” What happened?", options:["The “calm” group was rated as more persuasive","The “excited” group was rated as more persuasive, competent and relaxed","Both groups were rated the same","The “excited” group felt worse and spoke for less time"], answer:1,
     reveal:"**The “excited” group was rated better.** Judges who didn’t know which sentence people had said rated the “excited” speakers as more persuasive, competent and relaxed, and they spoke for longer. Trying to calm down is hard when your heart is racing. Calling the feeling “excitement” is easier. This lesson looks at that method and five others with real evidence."},
   goals:[
     "Say what a large review found about treatments for fear of public speaking",
     "Build a ladder of speaking steps for practice in small doses",
     "Reappraise nerves as useful energy, and know the studies behind it",
     "Use slow breathing and better self-talk, and know when to ask a professional"
   ],
   learn:[
    {h:"What the evidence says overall", body:[
      {lead:"Speaking nerves can be reduced. That is the main finding of the research."},
      "In 2019, Omid Ebrahimi and colleagues combined 30 randomized controlled trials, with 1,355 participants, that tested psychological methods for fear of public speaking. On average, the methods reduced fear by a medium to large amount. The effect lasted, and at follow-up it was even larger.",
      "Methods from different schools of therapy worked about equally well. Treatments delivered with technology, such as online programs or virtual reality, worked about as well as face-to-face ones.",
      "The methods in this lesson come from that research: practice in steps, systematic desensitization, reappraisal, knowing what others can see, slow breathing and checking unhelpful thoughts."
    ]},
    {h:"Method 1: practice in small steps", body:[
      "Avoiding speaking feels better in the short term, but psychologists who treat anxiety often point out that it keeps the fear going. You never learn that you can cope. Facing the situation in manageable steps, again and again, is called [[graded-exposure|graded exposure]].",
      "Fear usually drops as you stay in the situation, and it tends to start lower the next time. Amber Finn and colleagues (2009) studied this in a university public speaking course, where students gave several speeches over a term. Their results fit this pattern: repeated speaking helped anxiety come down.",
      "Two rules make exposure work: stay long enough for the fear to start falling, and repeat it soon. One terrible talk a year doesn’t give the body a chance to learn."
    ]},
    {h:"Building a ladder", body:[
      "Start with a [[fear-hierarchy|fear ladder]]: a list of speaking situations from easy to hard. Rate how anxious each would make you, from 0 to 10. Begin with the lowest step you can manage, and move up when it feels easier.",
      {table:[["Step","Fear (0–10)"],["Record a 30-second answer and listen to it alone","2"],["Ask one question in a meeting","3"],["Give a one-minute update to your own team","5"],["Give a toast at a family dinner","6"],["Present for five minutes to another department","8"],["Speak at a conference","10"]]},
      {tip:"The Speaking Lab is a good first step. Recording yourself is real practice with no audience."}
    ]},
    {h:"Method 2: systematic desensitization", body:[
      "[[systematic-desensitization|Systematic desensitization]] was developed by the psychiatrist Joseph Wolpe in the 1950s. It joins relaxation to a fear ladder. First you learn to relax your muscles deeply. Then, while relaxed, you imagine each step of the ladder, from the easiest up. If anxiety rises, you stop, relax, and try again.",
      "It is one of the most studied methods for speaking fear. In Ebrahimi’s review, versions of desensitization were the most common kind of treatment tested.",
      "It is usually done with a trained therapist. You can use its main idea alone: practice relaxing first, then picture the speaking moment in calm, small steps, and finally do the real steps of your ladder."
    ]},
    {h:"Method 3: “I am excited”", body:[
      "In Brooks’s 2014 study, 140 people prepared a short persuasive speech that would be filmed and judged. Before speaking, they said either “I am excited” or “I am calm”. Independent judges rated the “excited” group as more persuasive, competent and relaxed, and those speakers talked longer. In other studies in the same paper, getting excited instead of trying to stay calm before a math test or a karaoke song also helped performance.",
      "Jeremy Jamieson and colleagues (2012) tested a similar idea. Before a stressful task that included a five-minute speech in front of unfriendly judges, some people were told that a racing heart and fast breathing help the body perform. Those people showed a healthier pattern of heart and blood vessel responses than people in the comparison groups.",
      "This is [[cognitive-reappraisal|reappraisal]]: changing what a feeling means to you, not the feeling itself."
    ]},
    {h:"Using reappraisal", body:[
      "Nerves and excitement feel very similar in the body: fast heart, fast breathing, energy. Trying to turn that into calm is hard. Brooks argues that calling it excitement is a smaller step.",
      {table:[["Instead of…","Try…"],["“Calm down. Calm down.”","“I’m excited.”"],["“My heart is racing; this is going badly.”","“My heart is racing; my body is getting ready.”"],["“I hope I don’t mess up.”","“I get to share something I care about.”"]]},
      "Say it to yourself, or quietly out loud, before you speak. It doesn’t make the feelings go away. It changes how you use them.",
      {tip:"Reappraisal works with real nerves; it isn’t pretending. You are choosing the more useful of two true descriptions."}
    ]},
    {h:"Method 4: it shows less than you think", body:[
      "Kenneth Savitsky and Thomas Gilovich (2003) studied the [[illusion-of-transparency|illusion of transparency]]: our belief that others can see our feelings more clearly than they really can.",
      "In their study, students gave short speeches with very little time to prepare. Some were simply told that feeling nervous is normal. Others were told about the illusion: their nervousness was much less visible than they thought. The informed group felt better about their speeches, and observers rated their speeches as better and the speakers as more composed.",
      "You can use the same message: “They can’t see most of what I feel.”"
    ]},
    {h:"Method 5: slow breathing", body:[
      "You can’t slow your heart by deciding to, but you can control your breathing. Rose calls long, deep breaths one of the most useful tools. Breathing out slowly is linked to the calming branch you met in lesson 7.",
      "One technique has some recent evidence. In a 2023 study by Melis Yilmaz Balban and colleagues, 108 people practiced for five minutes a day for a month. Some did [[cyclic-sighing|cyclic sighing]]: two breaths in through the nose, then a long breath out through the mouth. Their mood improved more than that of people who did mindfulness meditation, and their breathing rate went down more.",
      {ol:["Breathe in through your nose.","Take a second, short breath in on top of the first.","Breathe out slowly through your mouth, longer than the breaths in.","Repeat for a minute or two, while you wait to speak."]},
      {warn:"That study wasn’t about speaking, and it is one study. Use slow breathing as a helpful tool, not a cure. If breathing exercises make you dizzy, stop and breathe normally."}
    ]},
    {h:"Method 6: check the thought", body:[
      "*Exploring Public Speaking* lists thinking habits that make speaking anxiety worse:",
      {list:["**All or nothing:** “If it isn’t perfect, I’ve failed.”","**Overgeneralizing:** “I lost my place once, so I always will.”","**Fortune telling:** “It will go badly, whatever I do.”"]},
      "Checking these thoughts is part of [[cognitive-behavioral-therapy|cognitive behavioral therapy]] (CBT), one of the main treatments in the research. Ask yourself:",
      {list:["What is the evidence for this thought? And against it?","What would I tell a friend who said this?","What is a more balanced way to say it? “It doesn’t need to be perfect. It needs to be clear.”"]}
    ]},
    {h:"What about power poses?", body:[
      "You may have heard that standing in a wide “power pose” for two minutes changes your hormones. Unit 3 covered this: a later and larger study didn’t find the hormone effect, and researchers still disagree about smaller effects on how people feel.",
      "Standing tall and steady is good speaking posture. Just don’t count on a pose to do the work of practice. See [[power-posing]] in Unit 3."
    ]},
    {h:"Worked example: Kenji’s plan", body:[
      "Kenji, a nurse, has to present a new safety checklist at a staff meeting in three weeks. He avoided talks for years. He builds a plan from this lesson.",
      {table:[["When","What Kenji does"],["Weeks 1 to 3","Climbs a ladder: records himself, then asks questions in meetings, then gives a one-minute update to three colleagues"],["Every day","Two minutes of cyclic sighing"],["When the fear thought comes","Checks it: “I don’t need to be perfect. I need the checklist to be clear.”"],["Just before the talk","Breathes slowly and says, “I’m excited. They can’t see most of this.”"]]},
      "Kenji still feels nervous on the day. But he has faced smaller versions many times, and he knows what to do with the energy."
    ]},
    {h:"Your turn 1: reappraise the thought", body:[
      {h:"Your turn 1"},
      "In your notes, rewrite each thought using reappraisal or a more balanced thought.",
      {ol:["“My hands are shaking. Everyone will see I’m a mess.”","“If I forget one word, the whole talk is ruined.”","“I’m so nervous. I need to calm down right now.”","“Last time my voice shook, so it will shake again and people will laugh.”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answers to Your turn 1.**",
      {ol:["“My hands are shaking because my body is ready. Most people won’t notice, and I can rest my notes on the table.”","“If I forget a word, I can pause or use another word. One word doesn’t decide a talk.”","“I’m excited. This energy can help me.”","“My voice shook once. That doesn’t mean it always will. If it does, I’ll slow down and breathe out, and most people won’t even notice.”"]}
    ]},
    {h:"Your turn 2: your ladder", body:[
      {h:"Your turn 2"},
      "In your notes, write a ladder of six speaking steps for yourself, or for Kenji if you prefer. Rate each step from 0 to 10. Then circle the first step you will try this week.",
      "A model ladder is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**A model ladder for Your turn 2** (Kenji’s).",
      {ol:["Record a 30-second update and listen to it (2)","Read the checklist aloud to one friendly colleague (3)","Ask one question in the staff meeting (4)","Give a one-minute update to three colleagues (5)","Run through the full talk for two colleagues (7)","Present the checklist at the staff meeting (8)"]},
      "Check yours: small steps, each a little harder, and a first step you can do this week."
    ]},
    {h:"Your turn 3: excited, then speak", body:[
      {h:"Your turn 3"},
      "Before you press Record, take three slow breaths with a long breath out. Then record.",
      {lab:"speak", task:"a1u12-l8-s1", t:"Your turn 3: reappraise, then speak", prompt:"Start your recording by saying, “I’m excited about this.” Then answer the question on the card in about 45 seconds, with a clear point, a reason and an example. Keep going even if you feel nervous, and end with a clear last line.", seconds:45, textLabel:"Your card", text:"**Before you record:** take three slow breaths, with a long breath out.\n\n**Start with:** “I’m excited about this.”\n\n**The question:** “What is one small change that would make your week better, and why?”\n\n**Your answer (about 45 seconds):** a clear point, a reason and an example, then a clear last line.", rubric:["I started by saying, “I’m excited about this.”","I gave a clear point","I gave a reason and an example","I kept going even if I stumbled","I ended with a clear last line","The answer took about 45 seconds (35 to 55)"], model:"I’m excited about this. One small change that would make my week better is a fifteen-minute walk at lunch."},
      "Play it back and check off the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I’m excited about this. One small change that would make my week better is a fifteen-minute walk at lunch. The reason is simple: by three o’clock, I’m tired and slow, and I make silly mistakes. Last month I tried it for one week, just a loop around the park near work, with no phone. My afternoons were clearer, I finished my reports earlier, and I slept better too. So from Monday, the walk goes in my calendar, like a meeting. Small change, big difference.”", label:"Model answer (about 45 seconds)"},
      "Your words will be different. Check the rubric. Then notice: how nervous did you feel, from 0 to 10, compared with your starting recording in lesson 1?"
    ]},
    {h:"Getting more help", body:[
      "Self-help works for many people with everyday nerves. The research in Ebrahimi’s review also shows that structured treatment with a professional can help a lot.",
      {warn:"If your fear stops you from doing things you need or want to do, or comes with panic attacks, talk to a doctor or a licensed mental health professional. Cognitive behavioral therapy has good evidence for this kind of fear. Questions about medicine are for a doctor; this course gives no advice about medicine."},
      "Some workplaces and universities offer free counseling, and speaking clubs offer friendly practice in small steps."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Avoiding every talk until you feel ready","Practice in small steps, often"],["Telling yourself to calm down","Call it excitement: “I’m excited.”"],["Believing everyone can see your nerves","Most of it doesn’t show"],["Relying on a power pose","Practice, breathing and reappraisal have better evidence"],["Waiting for the fear to disappear completely","Aim to speak with some nerves, and let practice lower them"]]}
    ]},
    {h:"Key words", body:[
      {terms:["graded-exposure","fear-hierarchy","systematic-desensitization","cognitive-reappraisal","illusion-of-transparency","cyclic-sighing","cognitive-behavioral-therapy"]}
    ]}
   ],
   try:[
    {id:"a1u12-l8-x1", after:0, type:"mcq", q:"What did Ebrahimi and colleagues’ 2019 review of 30 trials find?", options:[
      {t:"Fear dropped during treatment, but it came back at follow-up", why:"The effect lasted; at follow-up it was even larger."},
      {t:"Psychological methods reduced fear, and the effect lasted", ok:true, why:"And at follow-up, the effect was even larger."},
      {t:"Only one kind of therapy works, and the others make fear worse over time", why:"Different kinds of method worked about equally well."},
      {t:"Online programs don’t work", why:"Technology-based treatment worked about as well as face to face."}]},
    {id:"a1u12-l8-x2", after:2, type:"order", q:"Put this fear ladder in order, from easiest to hardest for most people.", items:[
      {t:"Record yourself and listen alone", why:"There is no audience at all."},
      {t:"Ask a question in a small meeting", why:"You say a few words, with people listening."},
      {t:"Give a one-minute update to your team", why:"It is a short talk to people you know."},
      {t:"Present for ten minutes to strangers", why:"It is longer, with an unfamiliar audience."}]},
    {id:"a1u12-l8-x3", after:3, type:"mcq", q:"What does systematic desensitization add to a fear ladder?", options:[
      {t:"Medicine before each step", why:"It is a psychological method, not a medicine."},
      {t:"Deep relaxation while imagining each step, from easiest up", ok:true, why:"Wolpe joined relaxation to a ladder of imagined steps."},
      {t:"Starting with the hardest step, so that the rest feel easier", why:"It starts with the easiest."},
      {t:"Avoiding all speaking situations until the fear is completely gone", why:"That is the opposite of exposure."}]},
    {id:"a1u12-l8-x4", after:4, type:"mcq", q:"In Brooks’s 2014 speech study, what did people in the better-rated group say before speaking?", options:[
      {t:"“I am calm.”", why:"That group was rated lower."},
      {t:"“I am excited.”", ok:true, why:"They were rated as more persuasive, competent and relaxed."},
      {t:"Nothing at all", why:"Both groups said a sentence."},
      {t:"“I am nervous, and that’s OK, because everybody is nervous before they speak.”", why:"That was not one of the sentences tested."}]},
    {id:"a1u12-l8-x5", after:5, type:"sort", q:"Is each thought reappraisal (useful) or a push to calm down or give up?", buckets:["Reappraisal","Calm down or give up"], items:[
      {t:"“My body is getting ready.”", b:0, why:"It keeps the same feeling but gives it a useful meaning."},
      {t:"“Calm down, calm down, calm down.”", b:1, why:"Brooks found this harder than reframing."},
      {t:"“I’m excited to share this.”", b:0, why:"It calls the arousal excitement."},
      {t:"“I can’t do this. I’ll cancel.”", b:1, why:"Avoidance keeps the fear going."}]},
    {id:"a1u12-l8-x6", after:6, type:"mcq", q:"In Savitsky and Gilovich’s study, what helped speakers most?", options:[
      {t:"Being told that feeling nervous is normal", why:"That group didn’t do as well as the informed group."},
      {t:"Learning that their nervousness was much less visible than they thought", ok:true, why:"The informed speakers felt better, and observers rated their speeches as better."},
      {t:"Practicing the speech for a week before giving it in front of the observers", why:"The speakers had very little time to prepare."},
      {t:"Holding a power pose", why:"That is not part of the study."}]},
    {id:"a1u12-l8-x7", after:7, type:"order", q:"Put the steps of cyclic sighing in order.", items:[
      {t:"Breathe in through your nose", why:"This is the first breath in."},
      {t:"Take a second, short breath in", why:"This tops up the first breath."},
      {t:"Breathe out slowly through your mouth", why:"This is the long breath out."},
      {t:"Repeat for a minute or two", why:"Do a few cycles, not just one."}]},
    {id:"a1u12-l8-x8", after:8, type:"match", q:"Match each thought with the thinking habit it shows.", pairs:[
      ["“I lost my place once, so I always will.”","Overgeneralizing","One event becomes “always”."],
      ["“If it isn’t perfect, I’ve failed.”","All or nothing","It leaves no middle ground."],
      ["“It will go badly whatever I do.”","Fortune telling","It predicts the worst."]]},
    {id:"a1u12-l8-x9", after:9, type:"mcq", q:"What does this lesson say about power posing?", options:[
      {t:"It reliably changes hormones, so it is the best method", why:"A larger study didn’t find the hormone effect."},
      {t:"Good posture is fine, but don’t rely on a pose instead of practice", ok:true, why:"Methods such as practice, breathing and reappraisal have better evidence."},
      {t:"Standing tall can look arrogant to an audience, so it is better avoided", why:"Steady posture is good."},
      {t:"It works only in large rooms, in front of big audiences, not in small meetings", why:"There is no evidence of that."}]}
   ],
   apply:{intro:"Take the first step on your fear ladder this week, and use one other method from this lesson before you speak. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"First step on the ladder", how:[
       "Choose the first step on your ladder: something that makes you a little nervous, not a lot.",
       "Before it, take a minute of slow breathing and say, “I’m excited.”",
       "Do the step, and stay in it long enough for the fear to start dropping.",
       "Afterward, rate your fear before and after, from 0 to 10. Plan the next step. Keep your notes private."],
      write:"My step… Fear before (0–10)… Method I used… Fear after (0–10)… My next step…"},
     {t:"Two minutes of breathing a day", how:[
       "Each day this week, practice cyclic sighing for two minutes.",
       "Notice whether it gets easier to use just before you speak."]}],
    proof:"A recorded answer that starts with reappraisal, and a first step on your fear ladder with before and after ratings."},
   read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.3 “Anxiety-Reducing Techniques”", note:"Practical techniques, from finding friendly faces to preparing for things going wrong."},{book:"eps", where:"Chapter 1 “The Basics of Public Speaking”, Section 1.2 “Anxiety and Public Speaking”", note:"Thinking habits that feed anxiety, and mental, physical and practical preparation."},{book:"susso", where:"Chapter 3 “Speaking Confidently”, Section 3.3 “Reducing Communication Apprehension”", note:"Optional. Preparation, positive thinking and stress management."}]
  },
  /* ===================== LESSON 9 · Rehearsal that works ===================== */
  {id:"a1u12-l9", title:"Rehearsal that works", minutes:60,
   hook:{q:"Kent Menzel and Lori Carrell (1994) studied 119 students in a public speaking course. Which kind of preparation went with better speech ratings?", options:["Reading the notes silently many times","The total time spent preparing, and the number of practice runs in front of an audience","Writing the whole speech out word for word","Preparing the night before, when the material is still fresh in the mind and easy to recall"], answer:1,
     reveal:"**Total preparation time, and practice runs in front of an audience.** Both predicted better speech ratings. Students’ grades and lower anxiety also went with better ratings. This lesson shows how to rehearse so that the practice really carries over to the talk: out loud, from memory, spread over days, and with people listening."},
   goals:[
     "Say what research shows about rehearsing out loud and in front of an audience",
     "Practice from keywords and from memory, not by rereading a script",
     "Spread rehearsal over several days and practice the hard parts",
     "Give a 60-second talk from five keywords, with a planned first and last line"
   ],
   learn:[
    {h:"Rehearsal means saying it", body:[
      {lead:"Reading your notes again and again in your head feels like practice. For speaking, it isn’t enough."},
      "*Exploring Public Speaking* puts it plainly: you don’t want the first time you say the words to be in front of your audience. Practice should be out loud, standing up, timed, with your notes and visual aids, and with someone listening if possible.",
      "Saying it out loud shows problems that reading hides. A sentence may be too long for one breath. A word may be hard to say under pressure. The talk may be two minutes too long."
    ]},
    {h:"What the research shows", body:[
      "In Menzel and Carrell’s study (1994), 119 students were filmed giving speeches, and the quality of each speech was rated. Two kinds of preparation predicted better ratings: the total time spent preparing, and the number of times students rehearsed in front of an audience. Students’ grades and lower anxiety also went with better ratings.",
      "Smith and Frymier (2006) looked at audiences more closely. Students who practiced in front of an audience got better scores than those who practiced alone. Those who practiced in front of four or more people did better than those with one to three.",
      "So the most useful practice is the closest to the real thing. That is [[audience-rehearsal|rehearsing to an audience]]: even two or three friends, family members or colleagues, in person or on a video call."
    ]},
    {h:"Practice from memory, not the page", body:[
      "Learning research shows that trying to recall something builds memory better than reading it again. Henry Roediger and Jeffrey Karpicke (2006) found that students who tested themselves on a text remembered more of it a week later than students who spent the same time rereading it. This is called [[retrieval-practice|retrieval practice]].",
      "That study was about reading, not speeches, but speaking teachers use the same idea:",
      {list:["Read your outline once, then put it down and say the talk from memory.","Then look at the outline and see what you missed.","Next time, speak from a few keywords only."]},
      "Rose uses a picture: prepare like a car, not a train. A train knows every meter of its track, but can’t go around a rock on the line. A car knows the route and the turns, and can adjust. Learn the route, not every word."
    ]},
    {h:"Spread it out", body:[
      "Three short run-throughs on three days help more than three in a row the night before. Nicholas Cepeda and colleagues (2006) reviewed hundreds of memory experiments. Study spread out over time led to better long-term memory than the same amount of study all at once. This is [[spaced-practice|spaced practice]].",
      "For a talk, a simple pattern is:",
      {table:[["When","What"],["Day 1","Say it from the outline, out loud, and time it"],["Day 2","Say it from keywords; practice the hard parts"],["Day 3","A full run in front of someone, standing, with a timer"],["On the day","One calm run of the opening and closing only"]]}
    ]},
    {h:"Learn the start and the end by heart", body:[
      "Rose quotes some old advice: start strong, end strong, and put the two as close together as possible. The first and last lines are where nerves are highest and where listeners pay most attention.",
      "So learn your first two sentences and your last two sentences by heart. Unit 8 warned against learning a whole talk by heart ([[memorized-delivery|memorized speaking]]), because one lost word can stop you. Learning just the opening and closing gives you a strong start and a clear landing, with flexible words in between."
    ]},
    {h:"Practice the hard parts", body:[
      "Most people rehearse from the beginning every time. So they practice the opening ten times and the ending once.",
      "Instead, find the hard parts and practice them alone:",
      {list:["**Transitions** between points: “So that’s the cost. Now, who will run it?”","**Numbers, names and dates** that you might mix up","**The turning point** of a story, with its pause","**The last minute,** which often gets the least practice"]},
      "Then put them back together in a full run."
    ]},
    {h:"Make it like the real thing", body:[
      "A [[dress-rehearsal|dress rehearsal]] copies the real conditions as closely as you can:",
      {list:["Stand if you will stand. Wear the shoes you will wear.","Use the real notes, on cards or a stand, and the real slides.","Use a timer.","For a video talk, use the same camera, light and headset, and share your screen as you will on the day."]},
      "*Exploring Public Speaking* adds: if you can, record yourself and watch it."
    ]},
    {h:"Record and review, once", body:[
      "Recording shows what you can’t notice while speaking: speed, fillers, how long your pauses really are. The Speaking Lab is built for this.",
      "Review with a short checklist, for example three things: time, the clarity of the opening and closing, and one delivery point. Then record again and stop.",
      {tip:"Watching yourself again and again, looking for every flaw, can make nerves worse. One review with a checklist, then a better take, is enough."}
    ]},
    {h:"Practice for problems", body:[
      "Rose says being prepared also means being prepared for things to go wrong. In one practice run, plan a problem on purpose:",
      {list:["Stop in the middle for three seconds, then continue (lesson 10 shows how).","Ask your listener to interrupt you with a question.","Turn off your slides and give the talk without them."]},
      "If you have practiced a problem, it feels much smaller when it happens for real."
    ]},
    {h:"Worked example: Lucía’s two plans", body:[
      "Lucía has a three-minute presentation at work on Friday. Here is her old habit, and her new plan.",
      {ex:"Thursday at 11 p.m.: reads the full script silently five times in bed.", label:"Lucía’s old habit"},
      {ex:"Tuesday: says the talk out loud from her outline, standing, with a timer (3:40, too long). Cuts one example.\nWednesday: says it from five keywords. Practices the move from the second to the third point four times. Learns the first and last two sentences by heart.\nThursday: full run for two roommates, standing, in her work shoes. One roommate interrupts with a question. Records it and checks three things.\nFriday morning: says the opening and closing once on the way to work.", label:"Lucía’s new plan"},
      "The new plan doesn’t need much more time. It is out loud, spaced, from memory, with an audience and with a planned problem."
    ]},
    {h:"Your turn 1: fix the plan", body:[
      {h:"Your turn 1"},
      "Mohammed has a five-minute talk at a community meeting on Saturday. In your notes, list at least three problems with his plan and suggest a fix for each.",
      {ex:"“On Friday night I’ll read the script through ten times. I won’t practice out loud, because I don’t want the neighbors to hear. On Saturday I’ll just read it from my phone. I’ll start practicing from the beginning each time, so I know the start really well.”", label:"Mohammed’s plan"},
      "Suggested answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Suggested answers to Your turn 1.**",
      {list:["**All on one night:** spread it over three days.","**Silent reading:** say it out loud. If neighbors worry him, he can speak quietly, or practice in a car, a park or an empty room.","**No audience:** ask one or two people to listen, even on a video call.","**Reading from his phone:** speak from keywords on a card; learn the first and last lines by heart.","**Always from the beginning:** practice the hard parts and the ending separately."]}
    ]},
    {h:"Your turn 2: plan your rehearsal", body:[
      {h:"Your turn 2"},
      "Imagine you have a three-minute talk in four days, on a topic of your choice. In your notes, write a rehearsal plan for the four days. Include: out loud, keywords, the hard parts, an audience, and the opening and closing.",
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**A model plan for Your turn 2.**",
      {table:[["Day","Plan"],["1","Write the outline. Say it out loud once from the outline, standing, and time it."],["2","Speak from keywords twice. Practice the two transitions and the numbers."],["3","Learn the first and last two sentences by heart. Full run for one friend on a video call; record it and check three things."],["4 (the day)","Say the opening and closing once. Take three slow breaths before you start."]]},
      "Check yours against the list: out loud, keywords, hard parts, an audience, opening and closing."
    ]},
    {h:"Your turn 3: speak from keywords", body:[
      {h:"Your turn 3"},
      "Read the card once, carefully. Then give the talk from the keywords only, as you would from a small card in your hand.",
      {lab:"speak", task:"a1u12-l9-s1", t:"Your turn 3: a talk from five keywords", prompt:"Give the talk on the card in about 60 seconds. Use the opening line and the closing line exactly as written, and speak from the five keywords in order, in your own words, without reading full sentences.", seconds:60, textLabel:"Your card", text:"**The talk:** a book-swap shelf in your apartment building.\n\n**Opening line (say it exactly):** “Who here has a book they’ll never read again?”\n\n**Keywords, in order:**\n\n1. free books\n\n2. meet neighbors\n\n3. one shelf, $40\n\n4. I’ll look after it\n\n5. start Monday\n\n**Closing line (say it exactly):** “Bring one book on Monday, and take one home.”\n\n**Your talk:** about 60 seconds, in your own words between the two lines.", rubric:["I said the opening line exactly as written","I covered all five keywords, in order","I spoke in my own words, not reading full sentences","I said the closing line exactly as written","The talk took about 60 seconds (45 to 75)"], model:"Who here has a book they’ll never read again? I have about twenty."},
      "Play it back and check off the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Who here has a book they’ll never read again? I have about twenty. Here’s my idea: a book-swap shelf in the lobby. You bring a book, you take a book, and it’s free. Second, it’s a nice way to meet the neighbors. You’d be surprised what you learn about someone from the books they give away. The cost is small: one shelf, about forty dollars, from the building fund. I’ll look after it: keep it tidy and make sure it doesn’t turn into a pile of old phone books. And we can start this Monday. So, bring one book on Monday, and take one home.”", label:"Model answer (about 60 seconds)"},
      "Your words will be different. Check the rubric. If you lost a keyword, that is useful information: practice that move again from the card."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Rereading silently","Say it out loud, standing, timed"],["One long session the night before","Short sessions over several days"],["Always starting from the beginning","Practice the hard parts and the ending separately"],["Learning every word by heart","Learn the route, plus the first and last lines"],["Practicing alone every time","At least one run for an audience"],["Watching your recording ten times","One review with a short checklist, then a better take"]]}
    ]},
    {h:"Key words", body:[
      {terms:["audience-rehearsal","retrieval-practice","spaced-practice","dress-rehearsal"]}
    ]}
   ],
   try:[
    {id:"a1u12-l9-x1", after:0, type:"sort", q:"Is each one real rehearsal, as this lesson means it, or not?", buckets:["Real rehearsal","Not really rehearsal"], items:[
      {t:"Saying the talk out loud, standing, with a timer", b:0, why:"It is out loud, in real posture, and timed."},
      {t:"Reading the script silently five times", b:1, why:"Silent reading hides spoken problems."},
      {t:"Giving the talk to two friends on a video call", b:0, why:"It is practice in front of an audience."},
      {t:"Thinking about the talk while falling asleep", b:1, why:"That is not practice out loud, and not from notes."},
      {t:"Practicing the move between two points four times", b:0, why:"It is practice on a hard part."}]},
    {id:"a1u12-l9-x2", after:1, type:"mcq", q:"In Smith and Frymier’s 2006 study, which students got the best scores?", options:[
      {t:"Those who practiced alone in front of a mirror", why:"Practicing with an audience did better."},
      {t:"Those who practiced in front of four or more people", ok:true, why:"An audience helped, and a larger one helped more."},
      {t:"Those who didn’t practice at all, so they sounded natural", why:"The study doesn’t support this."},
      {t:"Those who practiced in front of one person, because a single listener is less stressful than a group", why:"Groups of four or more did better than one to three."}]},
    {id:"a1u12-l9-x3", after:2, type:"mcq", q:"Which practice uses retrieval practice?", options:[
      {t:"Reading the outline again and again", why:"That is rereading."},
      {t:"Putting the outline down, saying the talk from memory, then checking what you missed", ok:true, why:"Trying to recall builds memory better than rereading."},
      {t:"Highlighting the script in three colors", why:"It is still reading, not recalling."},
      {t:"Listening to a recording of someone else giving a similar talk on the very same subject", why:"It is useful for ideas, but it isn’t recall."}]},
    {id:"a1u12-l9-x4", after:3, type:"mcq", q:"You have three hours to rehearse a talk next week. Which plan uses spaced practice?", options:[
      {t:"Three hours the night before", why:"It is all at once."},
      {t:"An hour on each of three days", ok:true, why:"The same time, spread out, helps long-term memory more."},
      {t:"Two hours the morning of the talk, then one hour the night before it", why:"It is still crowded together at the end."},
      {t:"No rehearsal, to stay fresh", why:"The research doesn’t support this."}]},
    {id:"a1u12-l9-x5", after:4, type:"mcq", q:"Which parts of a talk does this lesson suggest you learn by heart?", options:[
      {t:"Every word", why:"One lost word can stop a memorized talk."},
      {t:"The first two and last two sentences", ok:true, why:"A strong start and a clear ending, with flexible words in between."},
      {t:"Only the numbers", why:"Numbers need practice, but the advice is about the opening and closing."},
      {t:"Nothing", why:"Learning the opening and closing helps with nerves."}]},
    {id:"a1u12-l9-x6", after:6, type:"spot", q:"Ines is planning a dress rehearsal for a video presentation. Tap the choices that make it like the real thing.", ask:"like the real thing", parts:[
      {t:"She uses the same laptop and headset.", flag:true, why:"She uses the same equipment as on the day."},
      " ",{t:"She lies on the sofa and reads from her phone.", flag:false, why:"This is not like the real conditions."},
      " ",{t:"She shares her screen with a friend on a call.", flag:true, why:"She practices the real setup, with an audience."},
      " ",{t:"She sets a timer.", flag:true, why:"Time is part of the real thing."},
      " ",{t:"She skips the slides to save time.", flag:false, why:"The slides are part of the real talk."}]},
    {id:"a1u12-l9-x7", after:8, type:"mcq", q:"Why does this lesson suggest planning a problem into one practice run?", options:[
      {t:"To make the practice harder for no reason", why:"There is a reason."},
      {t:"So a real problem feels smaller when it happens", ok:true, why:"You have already practiced coping."},
      {t:"Because problems always happen in every talk, so you should expect the talk to go wrong", why:"They don’t always happen, but you can be ready."},
      {t:"To find out early whether you should cancel the talk", why:"That is not the purpose."}]},
    {id:"a1u12-l9-x8", after:9, type:"match", q:"Match each part of Lucía’s new plan with the idea it uses.", pairs:[
      ["Says it from five keywords","Retrieval practice","She recalls the talk instead of rereading it."],
      ["Spreads practice over three days","Spaced practice","She does short sessions on different days."],
      ["Full run for two roommates","Rehearsing to an audience","She practices with people listening."],
      ["Practices the move between points four times","Practicing the hard parts","She works on the part most likely to go wrong."]]}
   ],
   apply:{intro:"Use this lesson for your next real talk, presentation or important call. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Rehearse one real talk the new way", how:[
       "Choose a real speaking moment in the next week or two.",
       "Make a plan over at least three days: out loud, from keywords, the hard parts, one run for an audience.",
       "Learn your first and last two sentences by heart.",
       "After the talk, note what helped. Don’t write names or private details."],
      write:"The talk (short label)… My plan for each day… Who listened… What helped most… What I’d change…"}],
    proof:"A recorded talk from five keywords, and one real talk rehearsed over several days, out loud and for an audience."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery”", note:"Practical advice for rehearsing out loud."}]
  },
  /* ===================== LESSON 10 · Recovering from a blank ===================== */
  {id:"a1u12-l10", title:"When your mind goes blank", minutes:60,
   hook:{q:"In a 2005 study by Sabrina Kuhlmann and colleagues, young men learned a list of words. The next day, some went through a stressful task that included a speech in front of judges, and then tried to recall the words. What happened?", options:["They remembered more words, because stress sharpens memory","They recalled fewer words, especially emotional ones","Nothing changed","They recalled more of the emotional words and fewer neutral ones"], answer:1,
     reveal:"**They recalled fewer words, mainly the emotional ones.** Stress hormones can make it harder to pull out things you already know. That helps explain why a mind can go blank in front of an audience. The good news: a blank is usually short, and there are simple ways to get going again. This lesson teaches them."},
   goals:[
     "Explain why stress can make your mind go blank",
     "Use recovery moves: pause, repeat, summarize, check your notes, skip ahead",
     "Find a lost word by describing it",
     "Recover from a planned pause in a recorded talk"
   ],
   learn:[
    {h:"Why minds go blank", body:[
      {lead:"You knew it this morning. Now, in front of everyone, it’s gone."},
      "A [[mind-blank|mind blank]] is a short moment when you can’t remember what comes next. In Kuhlmann and colleagues’ study (2005), 19 young men learned a list of words. A day later, they did a stress task: a speech and a math test in front of judges. Afterward, they recalled fewer of the words than after a calm task, mainly the emotional ones. Other memory tasks didn’t change.",
      "This is one small study, but it fits a wider pattern: stress hormones can make it harder to recall what you know. Worry also uses up attention. If part of your mind is thinking “Everyone is staring,” less of it is free for your next point.",
      "So a blank isn’t a sign that you didn’t prepare. It can happen to anyone, which is why it helps to prepare for it."
    ]},
    {h:"What the audience sees", body:[
      "To you, three seconds of silence feel like a minute. To the audience, a pause of a few seconds usually looks like thinking. They don’t know what you planned to say next, so they don’t know that anything is missing.",
      "Lesson 8 showed the [[illusion-of-transparency|illusion of transparency]]: people overestimate how much others can see of their feelings. A blank is the same. The audience sees a calm pause unless you tell them it is a disaster.",
      {key:"Your first job in a blank is not to find the words. It is to stay calm and quiet for a moment."}
    ]},
    {h:"The recovery moves (1)", body:[
      "Try these in order. Most blanks end after the first or second move.",
      {ol:["**Pause and breathe.** One slow breath out. Look at the audience, not at the floor.","**Repeat or rephrase your last sentence.** “So, as I said, the new shelves arrive in May.” Saying it again often brings back what came next.","**Summarize so far.** “Let me pull this together. So far we’ve seen the cost and the timing.” A [[backtrack-summary|backtrack summary]] helps listeners too, and the next point often comes back while you say it."]}
    ]},
    {h:"The recovery moves (2)", body:[
      "If the first moves don’t work:",
      {ol:["**Check your notes calmly.** This is what keyword notes are for. Unit 8 called them your [[speaking-outline|speaking notes]]. Look down, find your place, look up, continue.","**Skip ahead.** Go on to the next point you remember. If the missing part comes back, add it later: “One more thing about the cost…”","**Ask the audience.** “Has anyone here tried this?” A question gives you a few seconds and makes the talk more lively.","**Say it simply.** “I’ve lost my thread. Give me a second.” Most audiences are kind about this, especially if you say it once, calmly."]},
      {warn:"Avoid long apologies: “Oh no, I’m so sorry, I’m terrible at this, I knew this would happen…” They turn a short pause into a big event."}
    ]},
    {h:"Phrases to keep ready", body:[
      "Choose two or three [[recovery-phrase|recovery phrases]] that feel natural to you, and practice them until they come without thinking.",
      {table:[["Move","Phrase"],["Buy a moment","“Let me think about how to put this.”"],["Repeat","“So, as I was saying…”"],["Summarize","“Let me sum up where we are.”"],["Check notes","“Let me check I haven’t missed anything.”"],["Skip ahead","“I’ll come back to that. Let’s look at…”"],["Be honest","“I’ve lost my thread. One second.”"]]}
    ]},
    {h:"A word that won’t come", body:[
      "Sometimes you know the idea, but one word is missing. The word feels very close. Psychologists call this a [[tip-of-the-tongue|tip-of-the-tongue]] moment. It happens to everyone, in every language, and more when you are tired or stressed.",
      "Don’t stop and search. Go around the word:",
      {list:["**Describe it:** “the… the machine that checks your bags at the airport.”","**Use a simpler word:** “a big meeting” instead of “a symposium.”","**Give an example:** “things like apples and pears.”","**Ask:** “What’s the word? The one for…” Listeners often help, and that is fine."]},
      "Speakers in a second language do this all the time. It is a skill, not a failure. The goal is to be understood, not to find the perfect word."
    ]},
    {h:"Worked example: Ji-woo’s update", body:[
      "Ji-woo gives a two-minute update at a parents’ meeting at her son’s school. Halfway through, her mind goes blank.",
      {ex:"“…so the bake sale raised $620, which is great. And the next thing is… [pause, breathes] So, the bake sale raised $620. [pause] Let me sum up where we are: we have the money, and we have the date. [looks at her card] Right, the third thing: we need volunteers. We need six people for the afternoon of the trip. Does anyone have a free Friday afternoon?”", label:"Ji-woo’s update, with a blank"},
      "She uses four moves: a pause and a breath, a repeat, a backtrack summary and a calm look at her notes. She ends with a question to the audience. She doesn’t apologize once. Most people in the room probably didn’t notice."
    ]},
    {h:"Your turn 1: spot the moves", body:[
      {h:"Your turn 1"},
      "Read the transcript. In your notes, name each recovery move that Andrés uses, and say whether anything could be better.",
      {ex:"Andrés: “The new app has three benefits. The first is speed. Orders take half the time. The second… [long pause] Sorry, sorry, I’m really bad at this. Um. [pause] OK, let me check. [looks at his card] Yes: the second is fewer mistakes, because the menu is clearer. The third, I’ll come back to in a minute. Has anyone here used the app yet?”", label:"Andrés presents a new ordering app"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {list:["**A pause:** good, though it went on long because he didn’t breathe or move to a recovery move.","**An apology:** “Sorry, sorry, I’m really bad at this” is the one weak move. It draws attention to the blank. Better: a short pause, then “Let me check.”","**Checking notes:** good, done calmly.","**Skipping ahead:** “The third, I’ll come back to in a minute.” Good.","**Asking the audience:** good. It gives him time and involves people."]}
    ]},
    {h:"Making blanks less likely", body:[
      "You can’t stop every blank, but you can make them rarer and shorter:",
      {list:["**Keyword notes** on a card, in large letters, that you can read with one glance.","**A clear structure**, such as PREP or the frameworks in lesson 5, so you know where you are.","**A learned opening** (lesson 9), so the hardest moment is automatic.","**Practice from memory** (lesson 9), so recall gets stronger.","**Slow breathing before you start** (lesson 8)."]},
      "Learning a talk word by word can make blanks worse. If one word goes, the whole chain can break. A route with keywords is easier to find your way back to."
    ]},
    {h:"When something else goes wrong", body:[
      "Blanks aren’t the only problem. The same calm habits work for others:",
      {table:[["Problem","What to do"],["The slides stop working","“Let’s carry on without them.” Speak from your notes."],["Someone interrupts","“Good question. Can I answer it at the end?” Or answer briefly and say where you were."],["A phone rings, or a door bangs","Pause, smile, wait for it to stop, then repeat your last sentence."],["You say something wrong","“Sorry, I mean Tuesday, not Thursday.” Correct it and go on."],["You cough and can’t stop","“Excuse me.” Take a sip of water, then continue."]]}
    ]},
    {h:"Your turn 2: your own phrases", body:[
      {h:"Your turn 2"},
      "In your notes, write three things:",
      {ol:["Two recovery phrases that sound natural to you.","One sentence for when your slides stop working.","A description you could use if you forgot the word “umbrella”."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Models for Your turn 2.** Yours should sound like you.",
      {ol:["“Let me just check my notes.” Or: “So, where are we? We’ve covered the cost.”","“The slides have decided to take a break. That’s fine; I’ll describe the chart.”","“the thing you open over your head when it rains”"]}
    ]},
    {h:"Your turn 3: a planned blank", body:[
      {h:"Your turn 3"},
      "In this task you practice a blank on purpose, so that a real one feels familiar.",
      {lab:"speak", task:"a1u12-l10-s1", t:"Your turn 3: recover from a planned pause", prompt:"Give the talk on the card in about 60 seconds. After the second point, stop for about three seconds on purpose. Then recover with a backtrack summary, find your place, and continue to the end without apologizing.", seconds:60, textLabel:"Your card", text:"**The talk:** three tips for a first visit to a new city.\n\n**Your notes:**\n\n1. map offline before you go\n\n2. learn three local phrases\n\n**→ Stop here for about three seconds. Then recover.**\n\n3. one slow day with no plans\n\n**Close:** “Plan less, notice more.”\n\n**Your talk (about 60 seconds):** after point 2, pause on purpose, then use a backtrack summary (“So far…”) and carry on.", rubric:["I paused on purpose after the second point, for about three seconds","I recovered with a backtrack summary of what I had said so far","I didn’t apologize for the pause","I covered all three points","I ended with the closing line","The talk took about 60 seconds (45 to 75)"], model:"Let me sum up where we are. So far: save your map offline, and learn three local phrases."},
      "Play it back. Listen to your pause. Did it sound as long as it felt? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Here are three tips for your first visit to a new city. First, save the map offline before you go. Then you can find your hotel even with no signal. Second, learn three phrases in the local language: hello, thank you, and excuse me. People open up when you try. [pause, about three seconds] Let me sum up where we are. So far: save your map offline, and learn three local phrases. And the third tip: give yourself one slow day with no plans. Sit in a café, walk with no goal, and watch. Some of the best moments of a trip happen when nothing is planned. So: plan less, notice more.”", label:"Model answer (about 60 seconds)"},
      "Your words will be different. Check the rubric. Most people find that the pause sounds much shorter on the recording than it felt."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Apologizing again and again","One short phrase, or none"],["Filling the silence with “um, um, um”","A quiet pause and a breath"],["Starting the whole talk again from the beginning","Repeat your last sentence, or summarize"],["Searching for one perfect word","Describe it, or use a simpler word"],["Learning the talk word for word","Keywords and a clear structure"]]}
    ]},
    {h:"Key words", body:[
      {terms:["mind-blank","backtrack-summary","recovery-phrase","tip-of-the-tongue"]}
    ]}
   ],
   try:[
    {id:"a1u12-l10-x1", after:0, type:"mcq", q:"What does Kuhlmann and colleagues’ 2005 study suggest about blanks?", options:[
      {t:"Stress always destroys memory", why:"It is too strong: other memory tasks didn’t change."},
      {t:"Stress can make it harder to recall things you already learned", ok:true, why:"Recall of a learned word list dropped after a stress task, especially emotional words."},
      {t:"People who go blank usually haven’t prepared well enough beforehand", why:"The participants had learned the words; stress affected recall."},
      {t:"Blanks happen only to people who are speaking in a second or third language", why:"Stress affects recall for everyone."}]},
    {id:"a1u12-l10-x2", after:1, type:"mcq", q:"You pause for three seconds because you’ve lost your place. What does the audience most likely see?", options:[
      {t:"A speaker who has forgotten everything and is about to give up", why:"That is how it feels to you, not what they see."},
      {t:"A speaker who is thinking", ok:true, why:"They don’t know what you planned, so a short pause looks normal."},
      {t:"A speaker who is rude", why:"A short pause isn’t rude."},
      {t:"Nothing at all, because pauses are invisible", why:"They notice a pause; it just looks like thinking."}]},
    {id:"a1u12-l10-x3", after:3, type:"order", q:"Put these recovery moves in the order this lesson suggests trying them.", items:[
      {t:"Pause and breathe", why:"First, stay calm and quiet."},
      {t:"Repeat or rephrase your last sentence", why:"This often brings back the next part."},
      {t:"Summarize what you’ve said so far", why:"A backtrack summary helps you and the listeners."},
      {t:"Check your notes calmly", why:"If memory doesn’t return, use your card."}]},
    {id:"a1u12-l10-x4", after:4, type:"match", q:"Match each phrase with its recovery move.", pairs:[
      ["“So, as I was saying…”","Repeat","It brings you back to where you were."],
      ["“Let me sum up where we are.”","Backtrack summary","It reviews what you’ve covered."],
      ["“I’ll come back to that. Let’s look at…”","Skip ahead","You move on and return later."],
      ["“I’ve lost my thread. One second.”","Be honest, briefly","It is one calm sentence, with no long apology."]]},
    {id:"a1u12-l10-x5", after:5, type:"mcq", q:"You can’t remember the word “ladder” in the middle of a talk. What is the best move?", options:[
      {t:"Stop and wait quietly, however long it takes, until the word comes back", why:"That can take a long time."},
      {t:"Say “the thing you climb to reach high shelves” and keep going", ok:true, why:"Describing the word keeps the talk moving."},
      {t:"Apologize for your English", why:"No apology needed; describing a word is a normal skill."},
      {t:"Skip the whole point that needed the word, even though it was your most important one", why:"Describing the word is easier."}]},
    {id:"a1u12-l10-x6", after:6, type:"spot", q:"Tap the recovery moves in this short transcript.", ask:"recovery move", parts:[
      {t:"[pause, breathes]", flag:true, why:"This is the first move: pause and breathe."},
      " ",{t:"“So, the bake sale raised $620.”", flag:true, why:"She repeats her last sentence."},
      " ",{t:"“Let me sum up where we are.”", flag:true, why:"This is a backtrack summary."},
      " ",{t:"“We need six people for the trip.”", flag:false, why:"This is normal content, after the recovery."}]},
    {id:"a1u12-l10-x7", after:9, type:"mcq", q:"Why can learning a talk word for word make blanks worse?", options:[
      {t:"Because memorized talks are always too long", why:"Length isn’t the problem."},
      {t:"Because if one word goes, the whole chain can break", ok:true, why:"A route with keywords is easier to get back to."},
      {t:"Because audiences can always tell, and they stop listening", why:"That is not the main reason in this lesson."},
      {t:"It doesn’t; memorizing every word is the safest method for every speaker and every kind of talk", why:"Unit 8 and this lesson both warn against it."}]},
    {id:"a1u12-l10-x8", after:10, type:"mcq", q:"Your slides stop working in the middle of a talk. What is the best first sentence?", options:[
      {t:"“Oh no, this always happens to me. I’m so sorry, everyone.”", why:"A long apology makes the problem bigger."},
      {t:"“Let’s carry on without them.”", ok:true, why:"It is calm and short, and you keep going from your notes."},
      {t:"“Can someone fix this? I can’t go on without slides.”", why:"You can go on; that’s what notes are for."},
      {t:"Say nothing and wait", why:"A long silence while you wait for help loses the room."}]}
   ],
   apply:{intro:"Practice one recovery move this week, in a real conversation or meeting, or in a practice run. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Practice recovery on purpose", how:[
       "Choose two recovery phrases from this lesson that sound natural to you.",
       "In a practice run of any talk, stop on purpose for three seconds and use one of them.",
       "In real conversations, when you can’t find a word, describe it instead of stopping.",
       "Note what happened. Keep your notes private."],
      write:"My two phrases… When I used one… A word I described instead of stopping… How it went…"}],
    proof:"A recorded talk with a planned pause and a calm recovery, and one real moment when you recovered from a lost word or thread."},
   read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.3 “Anxiety-Reducing Techniques”", note:"The train and the car: preparing to adjust when something goes wrong."},{book:"susso", where:"Chapter 3 “Speaking Confidently”, Section 3.4 “Coping with the Unexpected”", note:"Optional. What to do when you forget your place, the technology fails or something distracts the room."}]
  },
  /* ===================== LESSON 11 · Practice: five impromptu topics ===================== */
  {id:"a1u12-l11", title:"Practice: five impromptu topics", minutes:80,
   hook:{q:"Toastmasters International, a worldwide network of speaking clubs, has a regular practice called Table Topics. What is it?", options:["A debate between two tables of members","Members answer a topic they hear only at that moment, speaking for one to two minutes","A written quiz about famous speeches","A dinner where members take turns giving prepared ten-minute speeches about their work"], answer:1,
     reveal:"**Members answer an unseen topic for one to two minutes.** Toastmasters says the aim is to help members organize their thoughts quickly. In this lesson you do the same: five unseen topics of different kinds, each with a short time to think. Then you repeat your starting recording from lesson 1 and compare."},
   goals:[
     "Choose a story or a framework for each of five different impromptu topics",
     "Record five short answers, using your plan for nerves before each one",
     "Review your takes with a short checklist and track your nerves",
     "Repeat your starting recording and compare the two takes"
   ],
   learn:[
    {h:"Putting it together", body:[
      {lead:"Each lesson gave you one tool. An impromptu answer can use several in one minute."},
      {table:[["When","Tools from this unit"],["Before you speak","Slow breathing and “I’m excited” (lesson 8); expect the body’s alarm (lesson 7)"],["The first seconds","A pause, a holding phrase, and a framework (lesson 5)"],["If a story fits","A point, a short orientation, a turning point, a detail or line of dialogue, a coda (lessons 1 to 3)"],["For an occasion","Who you are to them, one detail, a wish or what it meant (lesson 6)"],["If you go blank","Pause, repeat, summarize, check notes (lesson 10)"],["Throughout","Kind humor, if it fits (lesson 4)"]]}
    ]},
    {h:"How the practice works", body:[
      "You will answer five topics, each of a different kind. For each one:",
      {ol:["Read only that topic. Don’t look ahead to the next one.","Rate your nerves from 0 to 10, in your head or in your notes.","Take up to 20 seconds to choose a story or a framework and two or three keywords.","Take one slow breath and say to yourself, “I’m excited.”","Record your answer."]},
      "Toastmasters asks Table Topics speakers to talk for one to two minutes. Your answers here are shorter: 45 to 60 seconds. Short is fine. A clear minute is better than a messy three.",
      {tip:"Feeling nervous is part of the practice. The goal is to speak with the nerves, not to wait until they are gone."}
    ]},
    {h:"Your turn 1: plan all five, fast", body:[
      {h:"Your turn 1"},
      "First, a warm-up with five practice topics. These are different from the ones you will record. For each one, give yourself up to 20 seconds and write in your notes: the story or framework you would use, and two or three keywords. Don’t write sentences.",
      {ol:["“Tell us about a time you got lost.”","“Should all children learn to swim at school?”","“How has the way people take photos changed?”","“Your neighbor is moving away. Say a few words at the goodbye party.”","“The shared drive was full this morning, and nobody could save files. Can you update the team?”"]},
      "Model plans are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model plans for Your turn 1.** Other choices work too.",
      {ol:["A story, with its point at the end: night market, phone dead, a stranger’s map; “ask people, not only apps”.","PREP: yes; it saves lives; my friend at the lake; yes, for every child.","Past, present, future: film cameras; phones, thousands of photos; fewer prints, more deleting?","Toast: ten years next door; the lemon tree she shared; “a new street will be lucky”.","What, so what, now what: drive full; work not saved; delete old videos, IT adds space today."]},
      "If one plan took longer than 20 seconds, look at the question type again. Lesson 5’s table helps."
    ]},
    {h:"Your turn 2: topics 1 to 3", body:[
      {h:"Your turn 2"},
      "Record one topic at a time. Before each, rate your nerves, take up to 20 seconds to plan, breathe, then record.",
      {lab:"speak", task:"a1u12-l11-s1", t:"Topic 1", prompt:"Answer topic 1 in about 60 seconds, after up to 20 seconds of planning. Tell a short story with a turning point, include one detail or line of dialogue, and end with what you learned.", seconds:60, textLabel:"Topic 1", text:"**Topic 1:** “Tell us about a time you learned something from a mistake.”\n\nPlan for up to 20 seconds, then speak for about 60 seconds. A real story or an imagined one is fine.", rubric:["I started speaking after no more than 20 seconds of planning","My story had a clear turning point","I included one specific detail or line of dialogue","I ended with what I learned","The answer took about 60 seconds (45 to 75)"]},
      {lab:"speak", task:"a1u12-l11-s2", t:"Topic 2", prompt:"Answer topic 2 in about 60 seconds, after up to 20 seconds of planning. Use PREP: your point, a reason, an example, and your point again.", seconds:60, textLabel:"Topic 2", text:"**Topic 2:** “Should schools teach cooking?”\n\nPlan for up to 20 seconds, then speak for about 60 seconds, using PREP.", rubric:["I started speaking after no more than 20 seconds of planning","I said my point in the first sentence or two","I gave a reason and an example","I said my point again at the end","The answer took about 60 seconds (45 to 75)"]},
      {lab:"speak", task:"a1u12-l11-s3", t:"Topic 3", prompt:"Answer topic 3 in about 45 seconds, after up to 20 seconds of planning. Use past, present and future, with clear time words, and end with a clear last line.", seconds:45, textLabel:"Topic 3", text:"**Topic 3:** “How has the way people travel to work changed?”\n\nPlan for up to 20 seconds, then speak for about 45 seconds, using past, present and future.", rubric:["I started speaking after no more than 20 seconds of planning","I covered the past, the present and the future","I used clear time words, such as “when”, “now” and “next”","I ended with a clear last line","The answer took about 45 seconds (35 to 55)"]}
    ]},
    {h:"Topics 4 and 5", body:[
      "Two more. Remember: rate your nerves, plan for up to 20 seconds, breathe, then record.",
      {lab:"speak", task:"a1u12-l11-s4", t:"Topic 4", prompt:"Answer topic 4 in about 45 seconds, after up to 20 seconds of planning. Thank at least one person for a specific action, thank the rest as a group, and say what the work meant.", seconds:45, textLabel:"Topic 4", text:"**Topic 4:** “Your team just finished a big project. Say a few words to thank them.”\n\nYou can invent the project and the names. Plan for up to 20 seconds, then speak for about 45 seconds.", rubric:["I started speaking after no more than 20 seconds of planning","I thanked at least one person for a specific action","I thanked the rest as a group","I said what the work meant","The answer took about 45 seconds (35 to 55)"]},
      {lab:"speak", task:"a1u12-l11-s5", t:"Topic 5", prompt:"Answer topic 5 in about 45 seconds, after up to 20 seconds of planning. Use what, so what and now what: the facts, why they matter, and what people can do.", seconds:45, textLabel:"Topic 5", text:"**Topic 5:** “The office coffee machine broke this morning, and the repair will take a week. Can you update everyone?”\n\nPlan for up to 20 seconds, then speak for about 45 seconds, using what, so what and now what.", rubric:["I started speaking after no more than 20 seconds of planning","I gave the facts (what)","I said why they matter (so what)","I said what people can do (now what)","The answer took about 45 seconds (35 to 55)"], model:"Quick update: the coffee machine broke this morning, and the repair will take about a week."},
      "Play each take once and check off its rubric. Models are at the start of the next part."
    ]},
    {h:"Models for topics 1 to 3", body:[
      {ex:"“The first time I cooked for my partner’s parents, I wanted everything to be perfect. I spent the whole afternoon on a big lemon cake. It looked beautiful. At the table, her father took one bite and went very quiet. Then he said, very politely, ‘It’s… interesting.’ I tasted it. Salt. I had used salt instead of sugar, a whole cup of it, because the two jars looked the same. For a second I wanted to disappear. Then everyone laughed, and her mother told a story about her own first cake, which was even worse. Since then, I taste everything before I serve it, and I label my jars. And I learned something else: a mistake shared with a laugh can bring people closer.”", label:"Model for topic 1 (about 60 seconds)"},
      {ex:"“Yes, I think schools should teach cooking. The main reason is that it’s a life skill, like reading a bus schedule or opening a bank account. Everyone eats, every day, for their whole life. My cousin moved into her first apartment at nineteen and lived on instant noodles for a month, because no one had ever shown her how to cook rice or boil an egg. She spent far more on takeout than she needed to, and she felt tired all the time. A few simple lessons at school would have saved her money and helped her health. So yes: teach cooking in school, starting at about twelve.”", label:"Model for topic 2 (about 60 seconds)"},
      {ex:"“When my parents started work, most people drove or took the bus, five days a week, and long traffic jams were normal. Now many people work from home two or three days a week, and in my city more people cycle, because there are new bike lanes along the river. Next, I think trips will get shorter, with more small shared offices near where people live. So, in short: fewer long trips, and more choice about how and when we travel.”", label:"Model for topic 3 (about 45 seconds)"}
    ]},
    {h:"Models for topics 4 and 5", body:[
      {ex:"“Before we celebrate, some thank-yous. Ming, thank you for all the late nights fixing the payment page; it worked the first time on launch day. Rafael, thank you for keeping the client calm in March, when everything was late. And thank you to the whole design team, who redrew the app three times without complaining, at least not to me. Because of you, two thousand people can now book a doctor’s visit from their phones in under a minute. We did this together. Thank you, all of you.”", label:"Model for topic 4 (about 45 seconds)"},
      {ex:"“Quick update, everyone: the coffee machine broke this morning, and the repair company says it will take about a week to fix. I know, that’s a hard week for some of us. Mornings may feel a little slow, and the kitchen may get busy. So, for now: the kettle in the kitchen works, there’s instant coffee and tea in the cupboard, and the café downstairs gives ten percent off with your staff card. I’ll let you know as soon as the machine is back.”", label:"Model for topic 5 (about 45 seconds)"}
    ]},
    {h:"Reviewing your five takes", body:[
      "Play your five takes once each. Don’t look for every flaw. Use this short checklist for each one:",
      {list:["Was the shape clear: a story or a framework?","Was the first sentence on topic, or did I warm up for a while?","Was the last line clear, or did I trail off?"]},
      "Then look at your nerve ratings. Many people find that their nerves drop a little from topic 1 to topic 5. If yours did, that may be the effect of repeated practice that lesson 8 described, happening in one sitting.",
      {tip:"Choose one thing to work on next, not five. For example: “End with a clear last line.”"}
    ]},
    {h:"Your turn 3: the same task, again", body:[
      {h:"Your turn 3"},
      "Now repeat the starting task from lesson 1. The card and the task are the same: a plan that didn’t go as expected, in about 60 seconds, with up to 30 seconds to think. This time, use what you’ve learned: a framework or a story shape, a detail, a clear ending, and your plan for nerves.",
      {lab:"speak", task:"a1u12-l1-s0-after", t:"Final recording: a plan that changed", prompt:"Answer the question on the card in about 60 seconds. Think for up to 30 seconds first. Tell what happened, include one specific detail, and end clearly with what you took from it. This is the same task as your starting recording in lesson 1.", seconds:60, textLabel:"Your card", text:"**The question:** “Tell us about a time a plan didn’t go the way you expected. What happened, and what did you take from it?”\n\nAny plan works: a trip, a recipe, a work task, a party, a move, a game.\n\nYou can change names and places, and you don’t need to share anything private.\n\n**Your task:** think for up to 30 seconds, then speak for about 60 seconds.", rubric:["I started speaking after no more than 30 seconds of thinking","I told what happened in order, with a time or a place","I included at least one specific detail","I ended with what I took from it","I stopped on purpose, not by trailing off","The answer took about 60 seconds (45 to 75)"]},
      "Play both takes, the start and this one, one after the other. A model and a model comparison are at the start of the next part."
    ]},
    {h:"Compare the two takes", body:[
      {ex:"“Last summer, my friends and I planned a picnic by the lake for my sister’s birthday. We had everything: the cake, the blankets, a speaker for music. Ten minutes after we sat down, the sky turned dark gray and the first big drops hit the cake. I remember my sister looking at it and saying, ‘Well, it’s a sponge cake now.’ We ran to a bus shelter, all eight of us, and had the party there, with the cake on the bench. People still say it was her best birthday. What I took from it: a plan is a starting point. The day is about the people, not the plan.”", label:"Model final take (about 60 seconds)"},
      {ex:"Start: I thought for the full 30 seconds and still started with “Um, so, plans… yeah.” I gave general facts with no detail and stopped with “so that’s it, I guess.” Nerves: 7.\nFinal: I started after about 15 seconds, with “Last summer”. One detail (the cake in the rain) and one line of dialogue. A clear last line. Nerves: 5.\nImproved: the opening and the ending.\nKeep practicing: I still rushed the turning point.", label:"Model comparison (one learner’s notes)"},
      "Every comparison is different. Small, specific changes are real progress. Notice your nerves too: a lower number, or the same number with a clearer answer, both count."
    ]},
    {h:"Keeping it going", body:[
      "These skills grow with small, regular practice. Some habits to keep:",
      {list:["**Use the Speaking Lab’s “Impromptu topic” card** two or three times a week.","**Keep a story bank:** a note with five short stories you can tell, each with its point.","**Climb your fear ladder** one step at a time (lesson 8).","**Rehearse out loud, spaced, and for an audience** before any talk that matters (lesson 9).","**Say “I’m excited”** before you speak."]},
      {lab:"speak"},
      "Unit 13 (“Speaking at work and online”) uses these skills in meetings, interviews, short pitches and online talks."
    ]},
    {h:"Key words from the unit", body:[
      {terms:["story-point","most-reportable-event","holding-phrase","cognitive-reappraisal","retrieval-practice","backtrack-summary"]}
    ]}
   ],
   try:[
    {id:"a1u12-l11-x1", after:0, type:"match", q:"Match each moment with the tool from this unit that fits it best.", pairs:[
      ["Just before you speak","“I’m excited,” and a slow breath","Lesson 8 covers this."],
      ["A question asks for your opinion","PREP","Lesson 5 and Unit 8 cover PREP."],
      ["Your mind goes blank","A backtrack summary","Lesson 10 covers this."],
      ["A colleague retires","One story and a wish","Lesson 6 covers tributes."]]},
    {id:"a1u12-l11-x2", after:1, type:"mcq", q:"How long do Toastmasters ask Table Topics speakers to talk?", options:[
      {t:"About 10 seconds", why:"It is too short for a Table Topics answer."},
      {t:"One to two minutes", ok:true, why:"Toastmasters says one to two minutes."},
      {t:"Five to seven minutes", why:"That is closer to a prepared speech."},
      {t:"As long as they like, with no time limit at all", why:"There is a time range."}]},
    {id:"a1u12-l11-x3", after:7, type:"match", q:"Match each topic with the shape that fits it best.", pairs:[
      ["“Should schools teach cooking?”","PREP","It asks for an opinion."],
      ["“How has travel to work changed?”","Past, present, future","It asks about change over time."],
      ["“The coffee machine broke. Update everyone.”","What, so what, now what","It needs news and a next step."],
      ["“A time you learned from a mistake”","A short story with a point","It asks for an experience."]]},
    {id:"a1u12-l11-x4", after:3, type:"mcq", q:"You read a topic and feel your heart start to race. What is the best next step, using this unit?", options:[
      {t:"Skip the topic until you feel calm", why:"Avoiding keeps the fear going."},
      {t:"Take a slow breath, say “I’m excited,” and choose a framework", ok:true, why:"It uses three tools from the unit: breathing, reappraisal and a shape."},
      {t:"Tell yourself to calm down, and keep telling yourself until it works", why:"Brooks found this less helpful than reappraisal."},
      {t:"Start talking straight away, before you have time to lose your nerve", why:"A short pause to choose a shape helps more."}]},
    {id:"a1u12-l11-x5", after:7, type:"mcq", q:"In the model for topic 5, which line is the “so what”?", options:[
      {t:"“The coffee machine broke this morning.”", why:"That is the “what”: the facts."},
      {t:"“Mornings may feel slow.”", ok:true, why:"It says why the news matters."},
      {t:"“The kettle in the kitchen works.”", why:"That is part of the “now what”."},
      {t:"“I’ll let you know when the machine is back.”", why:"That is a closing promise."}]},
    {id:"a1u12-l11-x6", after:8, type:"mcq", q:"After reviewing five takes, what does this lesson suggest you do?", options:[
      {t:"List every mistake in every take, in as much detail as you can, before you try again", why:"It is too much; it can make nerves worse."},
      {t:"Choose one thing to work on next", ok:true, why:"One clear goal is easier to practice."},
      {t:"Delete the takes you don’t like", why:"Keeping them shows your progress."},
      {t:"Stop practicing if your nerves didn’t drop", why:"Nerves drop over many sessions, not always in one."}]},
    {id:"a1u12-l11-x7", after:10, type:"mcq", q:"Why does the final recording use the same task as the starting one?", options:[
      {t:"So you can compare the two takes and hear what changed", ok:true, why:"The same task makes the comparison fair."},
      {t:"Because a new task would be harder than the first one was", why:"Difficulty isn’t the reason; the same task makes the comparison fair."},
      {t:"So you can learn the answer by heart and repeat it word for word in the final recording", why:"The goal is to answer better, not to memorize."},
      {t:"Because the first take was wrong", why:"The first take is a starting point, not a mistake."}]},
    {id:"a1u12-l11-x8", after:10, type:"mcq", q:"Your nerves were 7 in both takes, but your final answer was much clearer. What does this mean?", options:[
      {t:"No progress", why:"A clearer answer with the same nerves is real progress."},
      {t:"Progress: you spoke well with the same nerves", ok:true, why:"The goal is to speak well with nerves, not to remove them first."},
      {t:"The methods in lesson 8 don’t work for you, so you should stop using them", why:"Nerves usually drop over many sessions."},
      {t:"You should wait until your nerves are at 0 before speaking again", why:"Waiting for zero keeps you from practicing."}]}
   ],
   apply:{intro:"Use the unit in real life this week: answer an unexpected question with a framework, tell a story with a point, or give a short toast or thank-you. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Three real moments", how:[
       "Use the “Impromptu topic” card in the Speaking Lab at least twice this week.",
       "In real life, try one unplanned answer with a framework, and one short story with a point.",
       "Before each, use your plan for nerves: a slow breath and “I’m excited”.",
       "Afterward, note one thing that worked and one to practice. Don’t write names or private details."],
      write:"Impromptu topics I practiced… A real unplanned answer and its framework… A story I told and its point… One thing that worked… One thing to practice…"}],
    proof:"Five recorded impromptu answers, and two takes of the same story task to compare."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.2 “Methods of Speech Delivery”", note:"Impromptu speaking, and how it differs from other ways of delivering a talk."}]
  },
  ],
  cpBank:[
   {id:"a1u12-cp01", lesson:"a1u12-l1", level:2, q:"Your colleague wants to start a talk with “Studies prove that stories are 22 times more memorable than facts.” What is the best advice?", options:[
     {t:"Keep it: it is a famous finding", why:"Being famous doesn’t make it true."},
     {t:"Drop the number; nobody has found a study that gives it", ok:true, why:"Say what stories do instead: hold attention and help people picture and understand."},
     {t:"Change it to “10 times”, which sounds more modest and is less likely to be questioned", why:"Any exact number without a source has the same problem."},
     {t:"Keep it, but add “according to some researchers” to be safe", why:"That doesn’t fix the problem."}]},
   {id:"a1u12-cp02", lesson:"a1u12-l2", level:2, q:"“I was so scared I couldn’t move.” Which part of a story is this, in Labov’s terms?", options:[
     {t:"Orientation", why:"Orientation gives who, when and where."},
     {t:"Evaluation", ok:true, why:"It is a feeling that shows why the moment matters."},
     {t:"Coda", why:"A coda returns the story to the present."},
     {t:"Abstract", why:"An abstract says what the story is about."}]},
   {id:"a1u12-cp03", lesson:"a1u12-l3", level:2, q:"Which version of the turning point is slowed down best?", options:[
     {t:"“Then the dog ate the cake and we went home.”", why:"This is rushed, with only one sentence for the key moment."},
     {t:"“I turned around. The plate was empty. And Max was licking his nose.”", ok:true, why:"It uses short sentences and a specific, funny detail."},
     {t:"“Then, which was a Tuesday, I think, though my brother says it was a Wednesday, the dog ate the cake.”", why:"An aside at the key moment breaks the tension."},
     {t:"“The dog was naughty.”", why:"This is a claim, not a scene."}]},
   {id:"a1u12-cp04", lesson:"a1u12-l4", level:2, q:"Which opening line is kind humor that works in a group from many countries?", options:[
     {t:"A clever pun that depends on two English words that sound almost exactly alike", why:"Wordplay rarely survives translation."},
     {t:"“Who else’s train was late this morning? Good, so we’re all equally awake.”", ok:true, why:"It is about a shared situation, and it has no target."},
     {t:"A joke about how people from one country always arrive late", why:"This is a stereotype about a group."},
     {t:"A joke about a colleague who isn’t in the room", why:"It targets a real person who can’t answer."}]},
   {id:"a1u12-cp05", lesson:"a1u12-l5", level:2, q:"Your manager asks without warning, “How has our team changed since last year?” Which framework fits best?", options:[
     {t:"What, so what, now what", why:"That fits news or a problem."},
     {t:"Past, present, future", ok:true, why:"The question asks about change over time."},
     {t:"A toast", why:"That is not an occasion speech."},
     {t:"No framework; list everything that happened, in the order you remember it", why:"A shape helps listeners."}]},
   {id:"a1u12-cp06", lesson:"a1u12-l6", level:2, q:"Some guests at a party don’t drink alcohol. How should you end your toast?", options:[
     {t:"“Everyone, finish your wine!”", why:"This puts pressure on people to drink."},
     {t:"“Please raise your glasses, whatever is in them: to Amara!”", ok:true, why:"It includes everyone."},
     {t:"Skip the invitation, so that nobody feels left out, and sit down quietly", why:"The invitation is part of the toast; it can include everyone."},
     {t:"Say “Cheers, everyone, bottoms up!” and empty your glass in one go", why:"This is unkind to guests who don’t drink, and it is unnecessary."}]},
   {id:"a1u12-cp07", lesson:"a1u12-l7", level:2, q:"Before a talk, Bo’s mouth goes dry and his stomach feels upset. What explains both?", options:[
     {t:"He ate something at lunch that didn’t agree with him", why:"Both are typical of the stress response."},
     {t:"The stress response puts digestion on hold", ok:true, why:"It means less saliva and less blood to the gut."},
     {t:"He is getting ill and should cancel the talk to rest", why:"Probably not; both are normal stress reactions. New or worrying symptoms should be checked by a doctor."},
     {t:"Cortisol makes his voice shake", why:"This is not related to these two feelings."}]},
   {id:"a1u12-cp08", lesson:"a1u12-l8", level:2, q:"Just before her talk, Zainab’s heart is racing. Based on Brooks (2014), what should she say to herself?", options:[
     {t:"“Calm down.”", why:"Trying to calm down was less helpful."},
     {t:"“I’m excited.”", ok:true, why:"Calling the arousal excitement led to better-rated speeches."},
     {t:"“This is going to be a disaster.”", why:"Fortune telling makes anxiety worse."},
     {t:"Nothing; she should cancel", why:"Avoidance keeps fear going."}]},
   {id:"a1u12-cp09", lesson:"a1u12-l8", level:3, q:"Felipe wants to get over his fear of speaking. Which plan best fits the research in lesson 8?", options:[
     {t:"Wait until he feels no fear, then give a big talk", why:"Fear drops with practice, not before it."},
     {t:"Climb a ladder of small speaking steps, often, using slow breathing and reappraisal", ok:true, why:"It uses graded exposure plus two other methods with evidence behind them."},
     {t:"Give one very hard talk to get it over with, and then avoid speaking in public for good", why:"One talk a year doesn’t let fear come down."},
     {t:"Hold a power pose for two minutes before every talk", why:"A larger study didn’t find the hormone effect."}]},
   {id:"a1u12-cp10", lesson:"a1u12-l9", level:2, q:"Which rehearsal plan best fits the research in lesson 9?", options:[
     {t:"Reading the full script silently ten times in bed, late on the night before the talk", why:"This practice is silent, crowded into one night and read from the page."},
     {t:"Speaking from keywords on three different days, with one run in front of friends", ok:true, why:"It uses retrieval, spacing and an audience."},
     {t:"Learning the whole talk word for word", why:"One lost word can stop you."},
     {t:"Not practicing, to sound natural on the day", why:"Practice predicted better ratings."}]},
   {id:"a1u12-cp11", lesson:"a1u12-l10", level:2, q:"In the middle of an update, your mind goes blank. What is the best first move?", options:[
     {t:"“I’m so sorry, I’m terrible at this, I knew this would happen.”", why:"A long apology makes the blank bigger."},
     {t:"Pause, breathe, and repeat your last sentence", ok:true, why:"These are the first recovery moves, and they often bring back what came next."},
     {t:"Start the whole update again from the beginning", why:"Repeating or summarizing works better."},
     {t:"Fill the silence with “um” until you remember", why:"A quiet pause looks better than fillers."}]},
   {id:"a1u12-cp12", lesson:"a1u12-l11", level:3, q:"You get an impromptu topic: “The town wants to close the library on Sundays. What do you think?” Which first ten seconds use the unit best?", options:[
     {t:"Start talking at once and see where it goes", why:"This has no shape and no plan for nerves."},
     {t:"A slow breath, “I’m excited,” then PREP: point first", ok:true, why:"It uses a plan for nerves and a framework for an opinion."},
     {t:"Tell a long story about your childhood library, without saying what you think", why:"A story needs a point; this question asks for your view."},
     {t:"Say, “I haven’t prepared, sorry,” and pass the question on", why:"Impromptu answers need a shape, not preparation."}]}
  ],
  codex:[
   {id:"why-stories-work", title:"Why stories work in speaking", aka:["narrative transportation","speaker–listener coupling","the point of a story","stories are 22 times more memorable"], tags:["speaking","storytelling"], summary:"What research shows about why stories hold listeners, what it doesn’t show, and how to use a story honestly to carry one point.",
    levels:{
     starter:["A **story** tells what happened to someone, in time order, and something changes. “Customers get lost on our website” is a claim. “On Monday, Kofi spent an hour looking for the return form” is a story.",
      "Stories help listeners picture an idea and care about it. In everyday speaking, a story is usually a tool: it supports one point, such as a request in a meeting or an answer in an interview.",
      {key:"Before you tell a story, say its point in one sentence. If you can’t, the story isn’t ready."}],
     builder:["Melanie Green and Timothy Brock (2000) measured how far readers were “transported” into a story: picturing scenes, feeling emotions, losing track of the world around them. More transported readers held beliefs that matched the story more strongly and judged its main characters more kindly. Labeling the story as fact or fiction made little difference.",
      "Greg Stephens, Lauren Silbert and Uri Hasson (2010) scanned the brain of one speaker telling a real story, and of 11 listeners hearing it. Listeners’ brain activity followed the speaker’s, a second or two behind, and in some areas came slightly before it. Closer coupling went with better understanding. The coupling disappeared when listeners heard a story in a language they didn’t know.",
      "Neither study shows that stories beat every other kind of talk. They show that absorbed listeners are influenced more, and that understanding goes with brains working in step."],
     pro:["**A myth to drop:** “stories are 22 times more memorable than facts.” The figure is usually credited to Jerome Bruner, but people who searched his work couldn’t find it, and no known study gives it.",
      "**Honest use:** a story shows that something happened once, not how often. Rose’s *Communication in Practice* lists this among the downsides of stories. Make the story true or say it is imagined (“Imagine…”); say whether it is typical; and pair it with the bigger picture when the decision depends on how often something happens.",
      "**The transportation risk:** absorbed listeners may question a story less. That is a reason for speakers to be careful, and for listeners to ask what the story leaves out. See Unit 10 on narrative evidence and Unit 2 on critical listening."]},
    related:["story-shape","story-detail-dialogue","stories-and-numbers","critical-listening"],
    read:[{book:"commprac", where:"Chapter 11 “Storytelling”, Sections 11.2 “Advantages of Stories” and 11.4 “The Downsides of Stories”"}],
    sources:[{t:"Stephens, Silbert and Hasson (2010), Speaker–listener neural coupling underlies successful communication (PNAS, via PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2922522"},{t:"Green and Brock (2000), The role of transportation in the persuasiveness of public narratives (Journal of Personality and Social Psychology)", url:"https://doi.org/10.1037/0022-3514.79.5.701"}], checked:"2026-12"},

   {id:"story-shape", title:"The shape of a spoken story", aka:["Labov’s narrative structure","abstract, orientation, complicating action, evaluation, resolution, coda","most reportable event","Pixar pattern"], tags:["speaking","storytelling"], summary:"The six parts that everyday spoken stories share, according to William Labov, and how to use them to plan a short story.",
    levels:{
     starter:["Good spoken stories usually answer six questions in order: What is this about? Who, when, where? Then what happened? So what? What finally happened? How does it connect to now?",
      "Most stories are built around one turning point: the most unusual moment. Find it first. Then give the listener only what they need to feel it.",
      {key:"Keep the setting to one or two sentences, and slow down at the turning point."}],
     builder:["William Labov and Joshua Waletzky (1967) studied stories of personal experience told by ordinary speakers, and Labov developed the model in later work. The six parts are:",
      {table:[["Part","Question it answers"],["Abstract","What is this about?"],["Orientation","Who, when, where?"],["Complicating action","And then what happened?"],["Evaluation","So what? Why does it matter?"],["Resolution","What finally happened?"],["Coda","How does it connect to now?"]]},
      "The abstract and coda are often missing in casual talk; the middle four are usually there."],
     pro:["**The most reportable event:** Labov described it as the least common event in the story, with the greatest effect on the people in it. The story is organized around it.",
      "**Evaluation** is what separates a story from a list of events. It can be a feeling, a thought at the time, what could have happened (“If I’d left five minutes later…”), or someone’s reaction. It is often spread through the story.",
      "**Other patterns:** Rose’s textbook gives Emma Coats’s Pixar pattern: Once upon a time… Every day… One day… Because of that… Because of that… Until finally… “Every day” matches the orientation, “One day” the complicating action, “Until finally” the resolution. Job-interview patterns such as STAR are close relatives."]},
    related:["why-stories-work","story-detail-dialogue","speech-openings"],
    read:[{book:"commprac", where:"Chapter 11 “Storytelling”, Section 11.5 “How To Tell A Good Story”"}],
    sources:[{t:"William Labov, The structure of narrative (University of Pennsylvania)", url:"https://www.ling.upenn.edu/~labov/sfs.html"},{t:"Jeremy Rose, Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"story-detail-dialogue", title:"Detail, dialogue and pace in stories", aka:["show, don’t tell","sensory detail","direct speech","scene and summary","historical present"], tags:["speaking","storytelling","delivery"], summary:"How specific details, a line of direct speech and changes of pace bring a spoken story to life.",
    levels:{
     starter:["“She was generous” is a claim. “She kept a jar of coins by the door for anyone who needed bus fare” is a detail. Details let listeners see for themselves.",
      "A short line of what someone really said (“Go home. Now.”) brings a moment back to life.",
      {key:"One or two good details, one or two lines of dialogue, and a slower turning point."}],
     builder:["**Details:** choose ones that are specific, sensory, typical of the person, or useful later. Ask: what would a camera have recorded? Rose’s textbook retells a story in which the detail of a room with two beds seems like background but explains the surprise ending.",
      "**Dialogue:** direct speech is livelier than reported speech. Keep lines short, use “said” or “asked”, and change your voice only a little. Casual forms (“she goes”, “he was like”) are normal with friends but less suited to work or the stage.",
      "**Pace:** move fast through background (summary) and slow down at the turning point (scene): shorter sentences, a sensory detail, a pause just before the key line."],
     pro:["**Tributes:** Rose observes that weak eulogies and obituaries are mostly adjectives (“loving, hard-working, loyal”): all claim, no evidence. Strong ones tell stories that let listeners draw their own conclusions.",
      "**The historical present:** many English speakers switch to the present tense at the exciting part of a casual story (“So I’m standing at the gate…”). It is optional; avoid switching back and forth in every sentence.",
      "**Delivery:** slowing down uses the voice as well as words: an emphatic pause before the turn, a slower pace and a lower pitch on the key line. See Unit 3 on vocal variety and pauses."]},
    related:["story-shape","why-stories-work","pauses-and-fillers","emphasis-and-vocal-variety"],
    read:[{book:"commprac", where:"Chapter 11 “Storytelling”, Sections 11.5 and 11.6"}],
    sources:[{t:"Jeremy Rose, Communication in Practice, Chapter 11 “Storytelling” (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"humor-in-speaking", title:"Kind humor in speaking", aka:["benign violation theory","humor styles","affiliative humor","self-deprecating humor","callback"], tags:["speaking","humor"], summary:"What humor can and can’t do in a talk, two research ideas that help you judge a joke, and how to keep humor kind and inclusive.",
    levels:{
     starter:["A light line can win attention, ease tension and make listeners like you. It can also offend, confuse people listening in a second language, or fall flat.",
      "Kind humor laughs with people, not at them. Good targets: a situation everyone shares, your own small mistakes, a surprising true detail. Leave out jokes about groups (nationality, religion, gender, age, accent, body, job) and about real people who can’t answer.",
      {key:"Test: would the person or group you mention laugh too, if they were in the room?"}],
     builder:["**Benign violation:** Peter McGraw and Caleb Warren (2010) proposed that something is funny when it is a violation (it breaks a rule or expectation), it is benign (harmless), and both are felt at the same time. This explains why one joke can amuse a room and hurt the person it is about: for them, it isn’t harmless.",
      "**Humor styles:** Rod Martin and colleagues (2003) described affiliative humor (bringing people together), self-enhancing humor (finding the funny side of trouble), aggressive humor (put-downs and sarcasm) and self-defeating humor (heavy self-put-downs). In survey studies, the first two tend to go with better well-being and relationships, and the last two with worse. These are correlations, not proof of cause."],
     pro:["**Delivery:** don’t announce a joke; put the twist in the last words; pause after it; if it falls flat, go straight on. *Exploring Public Speaking* (Appendix D) advises never repeating or explaining a joke that didn’t work.",
      "**Across languages:** wordplay and local references travel badly. Situational humor (something everyone in the room just lived through), a list of three with a twist, or a callback to an earlier moment work better in mixed groups.",
      "**Context:** in some workplaces and ceremonies, humor in a serious speech is welcome; in others it may seem disrespectful. Watch others first or ask the organizer. A smile is a good result; many audiences smile rather than laugh."]},
    related:["rhetorical-devices","speech-openings","toasts-and-tributes"],
    read:[{book:"eps", where:"Appendix D “Funny Talk: The Art and Craft of Using Humor in Public Address”"}],
    sources:[{t:"McGraw and Warren (2010), Benign violations: Making immoral behavior funny (Psychological Science)", url:"https://leeds-faculty.colorado.edu/mcgrawp/pdf/mcgraw.warren.2010.pdf"},{t:"Exploring Public Speaking, Edition 4.2 (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"impromptu-frameworks", title:"Frameworks for impromptu speaking", aka:["impromptu speaking","PREP","past, present, future","what, so what, now what","holding phrases","Table Topics"], tags:["speaking","impromptu","structure"], summary:"Three simple shapes for answering when you have no time to prepare, how to choose between them, and how to use the first seconds.",
    levels:{
     starter:["Impromptu speaking means speaking with little or no preparation: a question in a meeting, “Tell us about yourself”, a few words at a party.",
      "A ready-made shape helps. You don’t have to invent a structure under pressure; you fill in the boxes.",
      {key:"Pause, rephrase the question, choose a shape, speak, and finish with a clear last line."}],
     builder:["Three shapes cover most questions:",
      {table:[["Question asks for…","Framework"],["An opinion or decision","PREP: Point, Reason, Example, Point (Unit 8)"],["Change over time, or about you","Past, present, future"],["An update, a problem or news","What? So what? Now what?"]]},
      "What–so what–now what comes from reflective practice. It is based on three questions from the educator Terry Borton (1970) and was later developed in nursing and teacher education.",
      "A short holding phrase (“Good question; let me think for a second”) buys time honestly. One is enough; several in a row sound like stalling."],
     pro:["**Why it helps:** working memory holds only a few things at once, and stress makes recall harder. A framework you know well removes one job (choosing the order), leaving more attention for content. No study shows one framework is best; what matters is fluency with one or two.",
      "**Practice:** Toastmasters clubs run Table Topics, in which members answer an unseen topic for one to two minutes, to build the habit of organizing thoughts quickly. The Speaking Lab’s “Impromptu topic” card works the same way.",
      "**Common errors:** starting before you know your first point, answering a different question, switching frameworks halfway, and trailing off instead of ending."]},
    related:["organizational-patterns","main-points-structure","mind-blank-recovery"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.2 “Methods of Speech Delivery”"}],
    sources:[{t:"University of Edinburgh Reflection Toolkit: What? So what? Now what?", url:"https://reflection.ed.ac.uk/reflectors-toolkit/reflecting-on-experience/what-so-what-now-what"},{t:"Toastmasters International: Table Topics Speaker", url:"https://www.toastmasters.org/en-us/membership/club-meeting-roles/table-topics-speaker"}], checked:"2026-12"},

   {id:"toasts-and-tributes", title:"Toasts, thank-yous and tributes", aka:["toast","special occasion speech","thank-you speech","acceptance speech","eulogy","tamada","supra"], tags:["speaking","special occasions","culture"], summary:"How to give a short toast, thank people well and plan a tribute, with examples of customs from many cultures.",
    levels:{
     starter:["Toasts, thank-yous and tributes put the attention on someone else. They are usually short: *Exploring Public Speaking* suggests that toasts and acceptance speeches should typically be under two minutes.",
      "A toast in four steps: who you are to the person, one story or detail, a wish, and an invitation to raise a glass, whatever is in it.",
      {key:"Keep the spotlight on the person you honor, not on yourself."}],
     builder:["**Thank-yous:** name specific actions, not only names; group the rest; say what it meant. For an award, *Exploring Public Speaking* suggests thanking the givers, thanking those who helped, and putting the honor in perspective.",
      "**Tributes and eulogies:** use two or three short stories rather than adjectives (Rose, Box 11.5). Speak for the group. *Exploring Public Speaking* suggests looking for at least one lighter point in a eulogy, if it fits. Check the customs with the family or organizer, and keep a written copy in case emotion makes you stop.",
      "**Avoid:** inside jokes, embarrassing stories, talking about yourself, and any pressure to drink."],
     pro:["**Customs vary widely,** between countries and between families. Some examples: at a Georgian supra, a toastmaster called the tamada proposes each toast and its theme (the supra’s traditions were added to Georgia’s national list of intangible cultural heritage in 2017). At many work dinners in Japan, one person leads “Kanpai!” before anyone drinks; “Gānbēi!” in Chinese has the same literal meaning, “dry the cup”. “L’chaim!” means “To life!”; “¡Salud!” means “Health!”. With “Skål!”, many people in Nordic countries make eye contact.",
      "Many people don’t drink alcohol; any drink, or none, is fine. In some gatherings, a blessing, a prayer or words of thanks take the place of a toast. In parts of West Africa, including Ghana, a libation with spoken words may open a ceremony; in Māori settings, a mihi (speech of greeting) often begins by acknowledging people and place.",
      "When unsure, ask the host or watch others first, and follow the host."]},
    related:["story-detail-dialogue","humor-in-speaking","speech-closings"],
    read:[{book:"eps", where:"Chapter 15 “Special Occasion Speaking”"}],
    sources:[{t:"Exploring Public Speaking, Edition 4.2, Chapter 15 (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Jeremy Rose, Communication in Practice, Box 11.5 “Writing a good eulogy” (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"stress-response-speaking", title:"Speaking nerves and the stress response", aka:["speaking anxiety","stage fright","communication apprehension","glossophobia","fight or flight","adrenaline","cortisol","feared more than death"], tags:["speaking","anxiety","body"], summary:"How common speaking nerves are, what the 1973 “more than death” survey really found, and what the stress response does in the body.",
    levels:{
     starter:["Feeling nervous before speaking is very common. Your body is getting ready for something that matters: your heart beats faster, your mouth goes dry, your hands may shake.",
      "Most of this can’t be seen from outside. *Exploring Public Speaking* says: “YOU NEVER LOOK AS NERVOUS AS YOU FEEL.”",
      {key:"Nerves are a normal reaction, not a sign that something is wrong with you."}],
     builder:["**The survey behind the myth:** in 1973, R. H. Bruskin Associates asked 2,543 US adults to pick, from a list, situations they felt some fear about. 41% picked “speaking before a group”; 19% picked “death”. It became famous through *The Book of Lists* (1977) and a Jerry Seinfeld joke. It counted how many people named each fear; it didn’t compare the two.",
      "**Better data:** in the US National Comorbidity Survey Replication, Ruscio and colleagues (2008) found that 21% of adults reported a strong fear of public speaking or performing at some point in life, the most common of 14 social fears.",
      "**Two paths:** the amygdala sounds the alarm. The fast path, through the sympathetic nervous system and adrenaline, acts within moments. The slower path, from the hypothalamus through the pituitary to cortisol, takes minutes, and cortisol can stay high for hours. The parasympathetic nervous system calms the body afterward."],
     pro:["**Symptoms and their jobs:** fast heart (more blood to muscles), fast breathing (more oxygen), dry mouth and butterflies (digestion on hold), shaking (tense muscles), sweating and cold hands (blood away from the skin). Rose notes that some people feel sleepy instead.",
      "**Planning:** know your own symptoms and prepare for them: water for a dry mouth, notes on a stand for shaky hands, a light meal, a brisk walk timed well before the talk.",
      "**Limits:** this is everyday nerves. If fear of speaking stops someone from doing what they need to, or comes with panic attacks, a doctor or licensed mental health professional can assess it. New or worrying physical symptoms, such as chest pain, should be checked by a doctor."]},
    related:["speech-anxiety-methods","mind-blank-recovery","breath-and-posture"],
    read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.2 “Managing Anxiety”"},{book:"eps", where:"Chapter 1, Section 1.2 “Anxiety and Public Speaking”"}],
    sources:[{t:"Ruscio and others (2008), Social fears and social phobia in the USA: results from the National Comorbidity Survey Replication (via PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2262178"},{t:"Introduction to Behavioral Neuroscience (OpenStax), 12.3 Neural Mechanisms and Circuitry of the Stress Response (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Psychology/Biological_Psychology/Behavioral_Neuroscience_(OpenStax)/12:_Stress/12.03:_Neural_Mechanisms_and_Circuitry_of_the_Stress_Response"}], checked:"2026-12"},

   {id:"speech-anxiety-methods", title:"Managing speaking nerves: methods with evidence", aka:["exposure","fear ladder","systematic desensitization","reappraisal","I am excited","illusion of transparency","cyclic sighing","CBT"], tags:["speaking","anxiety","research"], summary:"Methods for speaking nerves that have research behind them, from practice in small steps to reappraisal, and when to ask a professional.",
    levels:{
     starter:["Speaking nerves can be reduced, and practice is the main way. Start small and speak often.",
      "Just before you speak, try saying, “I’m excited.” Nerves and excitement feel alike; calling the feeling excitement is easier than trying to calm down.",
      {key:"Small steps, often; “I’m excited”; slow breaths; and remember that most nerves don’t show."}],
     builder:["**Overall:** Ebrahimi and colleagues (2019) combined 30 randomized trials (1,355 people). Psychological methods reduced fear of public speaking by a medium to large amount, the effect lasted, and different approaches worked about equally well.",
      "**Exposure:** facing speaking in manageable steps on a fear ladder, staying long enough for fear to fall, and repeating soon. **Systematic desensitization** (Joseph Wolpe, 1950s) adds deep relaxation while imagining each step.",
      "**Reappraisal:** in Brooks (2014), people who said “I am excited” before a judged speech were rated more persuasive, competent and relaxed than those who said “I am calm”. Jamieson and colleagues (2012) found that people told that arousal helps performance showed healthier heart and blood vessel responses during a stressful speech task.",
      "**Knowing it doesn’t show:** Savitsky and Gilovich (2003) told some speakers that their nervousness was less visible than they thought; observers rated those speeches as better."],
     pro:["**Breathing:** you can control your breath even when you can’t control your heart. In Balban and colleagues (2023), five minutes a day of cyclic sighing (two breaths in, a long breath out) for a month improved mood more than mindfulness meditation. The study wasn’t about speaking, and it is one study.",
      "**Thoughts:** all-or-nothing thinking, overgeneralizing and fortune telling feed anxiety. Checking them (What is the evidence? What would I tell a friend?) is part of cognitive behavioral therapy.",
      "**Power posing:** a later, larger study didn’t find the hormone effect claimed in 2010; don’t rely on it.",
      "**Professional help:** if fear limits work, study or social life, or comes with panic attacks, a doctor or licensed mental health professional can help; CBT has good evidence. Questions about medicine are for a doctor."]},
    related:["stress-response-speaking","rehearsal-that-works","breath-and-posture"],
    read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.3 “Anxiety-Reducing Techniques”"}],
    sources:[{t:"Ebrahimi and others (2019), Psychological interventions for the fear of public speaking: a meta-analysis (Frontiers in Psychology)", url:"https://www.frontiersin.org/articles/10.3389/fpsyg.2019.00488/full"},{t:"American Psychological Association (2013), Getting excited helps with performance anxiety more than trying to calm down, study finds", url:"https://www.apa.org/news/press/releases/2013/12/performance-anxiety"},{t:"Jamieson, Nock and Mendes (2012), Mind over matter: reappraising arousal improves cardiovascular and cognitive responses to stress (via PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3410434"}], checked:"2026-12"},

   {id:"rehearsal-that-works", title:"Rehearsal that works", aka:["practicing a speech","retrieval practice","spaced practice","dress rehearsal","rehearsing to an audience"], tags:["speaking","practice","preparation"], summary:"How to rehearse a talk so that practice carries over: out loud, from memory, spread over days, and in front of people.",
    levels:{
     starter:["Reading your notes silently is not rehearsal. Say the talk out loud, standing, with a timer.",
      "Practice from keywords, not from the full script. Spread practice over a few days, and do at least one run in front of a friend.",
      {key:"Out loud, from memory, spaced, for an audience, and with the first and last lines learned by heart."}],
     builder:["**Preparation and performance:** Menzel and Carrell (1994) rated 119 students’ speeches. Total preparation time and the number of rehearsals in front of an audience predicted better ratings, along with students’ grades and lower anxiety.",
      "**Audiences:** Smith and Frymier (2006) found that students who practiced in front of an audience scored higher than those who practiced alone, and practicing in front of four or more people helped more than one to three.",
      "**Memory research:** Roediger and Karpicke (2006) found that testing yourself on material beats rereading it for memory a week later (retrieval practice). Cepeda and colleagues (2006) reviewed hundreds of experiments: study spread over time leads to better long-term memory (spaced practice). These were studies of learning, not speeches, but speaking teachers apply both ideas."],
     pro:["**A simple plan:** day 1, out loud from the outline, timed; day 2, from keywords, plus the hard parts; day 3, a full dress rehearsal for an audience, recorded and reviewed with a short checklist; on the day, the opening and closing only.",
      "**Learn the start and end by heart,** not the whole talk. Rose compares good preparation to a car rather than a train: know the route and the turns, and be able to adjust.",
      "**Practice problems on purpose:** a planned pause, an interruption, slides that fail. One review of a recording is enough; watching it many times can increase nerves."]},
    related:["notes-outline-script","speech-anxiety-methods","mind-blank-recovery"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery”"}],
    sources:[{t:"Menzel and Carrell (1994), The relationship between preparation and performance in public speaking (Communication Education)", url:"https://doi.org/10.1080/03634529409378958"},{t:"Smith and Frymier (2006), Get ‘real’: Does practicing speeches before an audience improve performance? (Communication Quarterly)", url:"https://doi.org/10.1080/01463370500270538"},{t:"Roediger and Karpicke (2006), Test-enhanced learning (Psychological Science, PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/16507066/"}], checked:"2026-12"},

   {id:"mind-blank-recovery", title:"Recovering when your mind goes blank", aka:["mind blank","losing your place","recovery phrases","backtrack summary","tip of the tongue"], tags:["speaking","anxiety","delivery"], summary:"Why stress can make your mind go blank, what the audience really sees, and a short list of moves to get going again.",
    levels:{
     starter:["Almost every speaker loses their place sometimes. To you, three seconds feel like a minute; to the audience, a short pause looks like thinking.",
      "Pause and breathe. Repeat your last sentence. If that doesn’t work, sum up what you have said so far, or look at your notes calmly.",
      {key:"Your first job in a blank is to stay calm and quiet for a moment, not to find the words."}],
     builder:["**Why it happens:** Kuhlmann and colleagues (2005) had 19 young men learn a word list. A day later, after a stress task with a speech and arithmetic in front of judges, they recalled fewer words than after a calm task, mainly emotional ones. Other memory tasks didn’t change. Worry also uses up attention.",
      {table:[["Move","Example"],["Pause and breathe","A slow breath out, eyes on the audience"],["Repeat","“So, as I was saying…”"],["Backtrack summary","“Let me sum up where we are.”"],["Check notes","Look down, find your place, look up"],["Skip ahead","“I’ll come back to that.”"],["Ask the audience","“Has anyone tried this?”"],["Be honest, briefly","“I’ve lost my thread. One second.”"]]}],
     pro:["**Avoid long apologies:** they turn a short pause into a big event.",
      "**A lost word:** describe it (“the machine that checks bags at the airport”), use a simpler word, or ask. This is normal in any language and a key skill in a second language.",
      "**Prevention:** keyword notes readable at a glance, a clear structure, a learned opening, retrieval practice and slow breathing. Learning a talk word for word can make blanks worse, because one lost word can break the chain.",
      "**Other problems:** if slides fail, say “Let’s carry on without them”; if interrupted, answer briefly or park the question; after a noise, pause and repeat your last sentence."]},
    related:["impromptu-frameworks","rehearsal-that-works","notes-outline-script"],
    read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.3 “Anxiety-Reducing Techniques”"}],
    sources:[{t:"Kuhlmann, Piel and Wolf (2005), Impaired memory retrieval after psychosocial stress in healthy young men (Journal of Neuroscience, PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/15772357/"}], checked:"2026-12"}
  ],
  terms:[
   {id:"narrative-transportation", term:"Narrative transportation", def:"Being carried away by a story: picturing it, feeling with it and forgetting the world around you. Transported listeners tend to accept the story’s message more.", codex:"why-stories-work"},
   {id:"speaker-listener-coupling", term:"Speaker–listener coupling", def:"When a listener’s brain activity follows the speaker’s while they understand a story. In one study, closer coupling went with better understanding.", codex:"why-stories-work"},
   {id:"story-point", term:"Point of a story", def:"The one idea a story shows, said in one sentence before or after it: “Small checks save big problems.”", codex:"why-stories-work"},
   {id:"story-abstract", term:"Abstract (of a story)", def:"An opening line that says what a story is about: “Did I ever tell you about the time I ended up in the wrong country?”", codex:"story-shape"},
   {id:"story-orientation", term:"Orientation (of a story)", def:"The part of a story that says who, when and where. Usually one or two sentences are enough.", codex:"story-shape"},
   {id:"complicating-action", term:"Complicating action", def:"The events of a story that answer “And then what happened?”, building to the turning point.", codex:"story-shape"},
   {id:"most-reportable-event", term:"Most reportable event", def:"The turning point of a story: its most unusual moment, with the biggest effect on the people in it. It is the reason the story is worth telling.", codex:"story-shape"},
   {id:"story-evaluation", term:"Evaluation (of a story)", def:"Lines that show why the events matter: a feeling, a thought at the time, what could have happened, or someone’s reaction.", codex:"story-shape"},
   {id:"story-resolution", term:"Resolution (of a story)", def:"The part of a story that says what finally happened after the turning point.", codex:"story-shape"},
   {id:"story-coda", term:"Coda", def:"A last line that brings a story back to the present: “Since then, I set an alarm on every train.”", codex:"story-shape"},
   {id:"sensory-detail", term:"Sensory detail", def:"A specific detail that listeners can see, hear, smell, touch or taste in their minds, such as a jar of coins by the door.", codex:"story-detail-dialogue"},
   {id:"direct-speech", term:"Direct speech", def:"Giving a person’s own words in a story: “She said, ‘Go home. Now.’” It is livelier than reported speech (“She told me to go home”).", codex:"story-detail-dialogue"},
   {id:"scene-and-summary", term:"Scene and summary", def:"Two speeds in a story: a summary covers a lot of time quickly; a scene slows down to show one moment in detail.", codex:"story-detail-dialogue"},
   {id:"historical-present", term:"Historical present", def:"Using the present tense to tell a past event, often at the exciting part of a casual story: “So I’m standing at the gate…”", codex:"story-detail-dialogue"},
   {id:"benign-violation", term:"Benign violation", def:"An idea from McGraw and Warren (2010): something is funny when it breaks a rule or expectation and also feels harmless, at the same time.", codex:"humor-in-speaking"},
   {id:"affiliative-humor", term:"Affiliative humor", def:"Humor that brings people together and eases tension, such as a light comment about a situation everyone shares.", codex:"humor-in-speaking"},
   {id:"aggressive-humor", term:"Aggressive humor", def:"Humor at other people’s expense: put-downs, sarcasm and mocking teasing.", codex:"humor-in-speaking"},
   {id:"self-deprecating-humor", term:"Self-deprecating humor", def:"Gently making fun of yourself. A light line can help; heavy, repeated self-put-downs usually don’t.", codex:"humor-in-speaking"},
   {id:"callback-humor", term:"Callback (humor)", def:"A short return to something funny that happened or was said earlier in the same talk or event.", codex:"humor-in-speaking"},
   {id:"impromptu-speaking", term:"Impromptu speaking", def:"Speaking with little or no time to prepare, such as answering an unexpected question in a meeting.", codex:"impromptu-frameworks"},
   {id:"holding-phrase", term:"Holding phrase", def:"A short, honest phrase that buys a few seconds to think: “Good question. Let me think for a second.”", codex:"impromptu-frameworks"},
   {id:"past-present-future", term:"Past, present, future", def:"An impromptu framework that answers in time order: how things were, how they are now, and what comes next.", codex:"impromptu-frameworks"},
   {id:"what-so-what-now-what", term:"What, so what, now what", def:"An impromptu framework for updates and news: the facts, why they matter, and what to do next.", codex:"impromptu-frameworks"},
   {id:"toast-speech", term:"Toast", def:"A short speech that congratulates, thanks or remembers someone and invites everyone to share the wish, often by raising a glass.", codex:"toasts-and-tributes"},
   {id:"tamada", term:"Tamada", def:"The toastmaster at a Georgian feast (supra), who proposes each toast and its theme and invites others to speak.", codex:"toasts-and-tributes"},
   {id:"thank-you-speech", term:"Thank-you speech", def:"A short speech that thanks people for specific actions and says what their help meant.", codex:"toasts-and-tributes"},
   {id:"tribute-speech", term:"Tribute", def:"A speech that honors a person, for example at a retirement or anniversary, usually with stories that show who they are.", codex:"toasts-and-tributes"},
   {id:"eulogy", term:"Eulogy", def:"A speech in honor of someone who has died, given at a funeral or memorial.", codex:"toasts-and-tributes"},
   {id:"speech-anxiety", term:"Speaking anxiety", def:"Fear or nervousness about speaking in front of others. Also called stage fright or public speaking anxiety. Mild forms are very common.", codex:"stress-response-speaking"},
   {id:"communication-apprehension", term:"Communication apprehension", def:"A term from communication research for fear or anxiety about talking with others, including speaking to a group.", codex:"stress-response-speaking"},
   {id:"stress-response", term:"Stress response", def:"The body’s reaction to a challenge: a fast path with nerves and adrenaline, and a slower path with cortisol.", codex:"stress-response-speaking"},
   {id:"sympathetic-nervous-system", term:"Sympathetic nervous system", def:"The part of the nervous system that gets the body ready for action within moments: faster heart and breathing, tense muscles.", codex:"stress-response-speaking"},
   {id:"adrenaline", term:"Adrenaline (epinephrine)", def:"A hormone released by the adrenal glands in the fast stress response. It speeds up the heart and breathing.", codex:"stress-response-speaking"},
   {id:"cortisol", term:"Cortisol", def:"A stress hormone released over several minutes on the slower path of the stress response. It can stay high for hours.", codex:"stress-response-speaking"},
   {id:"parasympathetic-nervous-system", term:"Parasympathetic nervous system", def:"The calming branch of the nervous system, which brings the body back to normal after stress. Slow breathing helps it.", codex:"stress-response-speaking"},
   {id:"spotlight-effect", term:"Spotlight effect", def:"The habit of overestimating how much other people notice about us, such as our clothes or a small mistake.", codex:"stress-response-speaking"},
   {id:"graded-exposure", term:"Graded exposure", def:"Facing a feared situation in small, manageable steps, again and again, so the fear can come down.", codex:"speech-anxiety-methods"},
   {id:"fear-hierarchy", term:"Fear ladder (fear hierarchy)", def:"A list of situations from least to most frightening, each rated 0 to 10, used to plan practice in steps.", codex:"speech-anxiety-methods"},
   {id:"systematic-desensitization", term:"Systematic desensitization", def:"A method developed by Joseph Wolpe: deep relaxation while imagining each step of a fear ladder, from the easiest up.", codex:"speech-anxiety-methods"},
   {id:"cognitive-reappraisal", term:"Reappraisal", def:"Changing what a feeling means to you, not the feeling itself: “My heart is racing because I’m excited.”", codex:"speech-anxiety-methods"},
   {id:"illusion-of-transparency", term:"Illusion of transparency", def:"The belief that other people can see our feelings, such as nervousness, more clearly than they really can.", codex:"speech-anxiety-methods"},
   {id:"cyclic-sighing", term:"Cyclic sighing", def:"A breathing exercise: two breaths in through the nose, then a long, slow breath out through the mouth, repeated for a few minutes.", codex:"speech-anxiety-methods"},
   {id:"cognitive-behavioral-therapy", term:"Cognitive behavioral therapy (CBT)", def:"A psychological treatment that works on unhelpful thoughts and avoidance, often with practice in steps. It has good evidence for anxiety.", codex:"speech-anxiety-methods"},
   {id:"audience-rehearsal", term:"Rehearsing to an audience", def:"Practicing a talk in front of real listeners, even two or three people on a video call.", codex:"rehearsal-that-works"},
   {id:"retrieval-practice", term:"Retrieval practice", def:"Learning by trying to recall something from memory, then checking, instead of rereading it.", codex:"rehearsal-that-works"},
   {id:"spaced-practice", term:"Spaced practice", def:"Spreading practice over several days instead of doing it all at once. It leads to better long-term memory.", codex:"rehearsal-that-works"},
   {id:"dress-rehearsal", term:"Dress rehearsal", def:"A full practice run in conditions as close to the real ones as possible: standing, the real notes and slides, a timer and an audience.", codex:"rehearsal-that-works"},
   {id:"mind-blank", term:"Mind blank", def:"A short moment when you can’t remember what comes next. Stress can make it more likely.", codex:"mind-blank-recovery"},
   {id:"backtrack-summary", term:"Backtrack summary", def:"Summing up what you have said so far, to help listeners and to find your place again: “Let me sum up where we are.”", codex:"mind-blank-recovery"},
   {id:"recovery-phrase", term:"Recovery phrase", def:"A short phrase you keep ready for when you lose your place: “So, as I was saying…”", codex:"mind-blank-recovery"},
   {id:"tip-of-the-tongue", term:"Tip of the tongue", def:"The feeling that a word you know is very close but won’t come. You can describe it or use a simpler word instead.", codex:"mind-blank-recovery"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"a1u12-q01", lesson:"a1u12-l1", level:1, q:"In this unit, what makes something a story rather than a general example?", options:[
     {t:"It is longer than three sentences", why:"Length doesn’t decide it."},
     {t:"A person, a time, and something that happens or changes", ok:true, why:"That is the unit’s working definition."},
     {t:"It makes listeners laugh or smile at least once along the way", why:"Stories can be serious."},
     {t:"It includes at least one number and one quotation from an expert", why:"A story doesn’t need numbers or expert quotes."}]},
   {id:"a1u12-q02", lesson:"a1u12-l1", level:2, q:"Rania wants her team to back up their files. Which opening uses a story with a point?", options:[
     {t:"“Backups are important. Data loss is common. Please back up.”", why:"These are only claims, and nothing happens to anyone."},
     {t:"“Last Friday, Joel’s laptop died with three weeks of work on it, all unsaved. Let’s set up backups today.”", ok:true, why:"It has one person, one moment and an ending, and then it makes the point."},
     {t:"“Did you know that hard drives have moving parts?”", why:"This is a fact. It is not a story, and it makes no point."},
     {t:"“I’m going to talk about backups for a few minutes, so please put your phones away and listen carefully.”", why:"This is an announcement, not a story."}]},
   {id:"a1u12-q03", lesson:"a1u12-l1", level:1, q:"What did Green and Brock (2000) call the experience of being absorbed in a story?", options:[
     {t:"Coupling", why:"That word comes from the brain-scan study."},
     {t:"Transportation", ok:true, why:"Listeners feel “transported” into the story."},
     {t:"Evaluation", why:"Evaluation is a part of a story in Labov’s model."},
     {t:"Retrieval", why:"Retrieval is a memory term from lesson 9."}]},
   {id:"a1u12-q04", lesson:"a1u12-l1", level:2, q:"Why does lesson 1 warn that a vivid story can mislead?", options:[
     {t:"Because stories are always invented", why:"Many stories are true."},
     {t:"Because one case shows that something happened, not how often it happens", ok:true, why:"A vivid case can push out the numbers that matter."},
     {t:"Because listeners rarely remember a story’s details once the talk is over", why:"They often do."},
     {t:"Because stories are not allowed in formal settings such as work meetings or interviews", why:"Stories are often useful at work."}]},
   {id:"a1u12-q05", lesson:"a1u12-l1", level:3, q:"A speaker says, “Picture a mother waiting two hours at the clinic with a sick baby.” Later it turns out no such mother was observed. Was this honest?", options:[
     {t:"No: any story without a real name is dishonest", why:"“Picture…” marks it as imagined, which is fine."},
     {t:"Yes: “Picture…” tells listeners it is an imagined case", ok:true, why:"Imagined stories are fine when listeners know they are imagined."},
     {t:"No: stories should never be used for health topics", why:"Stories can be used on health topics, if they are honest."},
     {t:"Yes, because any story is fine in a persuasive talk if the cause is good", why:"Honesty matters whatever the cause; here it is honest because it is marked."}]},
   {id:"a1u12-q06", lesson:"a1u12-l1", level:2, q:"In the 2010 study by Stephens, Silbert and Hasson, when did the speaker–listener coupling disappear?", options:[
     {t:"When the story was very long and had too many characters to follow", why:"The story was about 15 minutes, and coupling was found."},
     {t:"When listeners heard a story in a language they didn’t know", ok:true, why:"When listeners didn’t understand the story, the coupling disappeared."},
     {t:"When the speaker was nervous and spoke a little faster than usual", why:"The study didn’t test this."},
     {t:"When listeners took notes", why:"The study didn’t test this."}]},
   /* ---- Lesson 2 ---- */
   {id:"a1u12-q07", lesson:"a1u12-l2", level:1, q:"In Labov’s model, which part answers “Who, when, where?”", options:[
     {t:"Abstract", why:"The abstract says what the story is about."},
     {t:"Orientation", ok:true, why:"It sets the scene."},
     {t:"Resolution", why:"The resolution says what finally happened."},
     {t:"Coda", why:"The coda connects to now."}]},
   {id:"a1u12-q08", lesson:"a1u12-l2", level:2, q:"Which line is a coda?", options:[
     {t:"“It was a cold night in January, and I was home alone with the cat.”", why:"This line sets the scene, so it is orientation."},
     {t:"“Ever since, I check the gas before I leave the house.”", ok:true, why:"It brings the story back to the present."},
     {t:"“Then the smoke alarm went off.”", why:"Something happens in this line, so it is complicating action."},
     {t:"“I was so scared that I couldn’t move or even shout for help.”", why:"This line shows a feeling, so it is evaluation."}]},
   {id:"a1u12-q09", lesson:"a1u12-l2", level:2, q:"Babajide’s story takes 90 seconds before anything happens. What is the most likely fix?", options:[
     {t:"Add more evaluation at the start, before anything happens", why:"The problem is the slow start."},
     {t:"Cut the orientation to one or two sentences", ok:true, why:"A long orientation is the most common problem."},
     {t:"Remove the turning point", why:"The turning point is why the story is worth telling."},
     {t:"Tell it faster all the way through, without any pauses, so it fits", why:"Speed alone doesn’t fix a long setup."}]},
   {id:"a1u12-q10", lesson:"a1u12-l2", level:1, q:"What did Labov call the turning point of a story?", options:[
     {t:"The abstract", why:"The abstract is the opening summary."},
     {t:"The coda", why:"The coda links the ending to now."},
     {t:"The most reportable event", ok:true, why:"It is the most unusual moment, and it has the biggest effect."},
     {t:"The orientation", why:"The orientation sets the scene."}]},
   {id:"a1u12-q11", lesson:"a1u12-l2", level:3, q:"Two friends tell the same story about a lost wallet. Pilar’s version lists the events. Ama’s adds, “My heart stopped. My passport was in there.” Why is Ama’s version better?", options:[
     {t:"It is longer", why:"Length isn’t the reason."},
     {t:"It adds evaluation: why the moment mattered", ok:true, why:"Without evaluation, a story is a list of events."},
     {t:"It adds a coda that links the story to the present day", why:"That line isn’t a coda."},
     {t:"It removes the orientation, which listeners never need in a short story", why:"The orientation is still useful."}]},
   {id:"a1u12-q12", lesson:"a1u12-l2", level:2, q:"In the Pixar pattern, which line marks the turning point?", options:[
     {t:"“Once upon a time there was…”", why:"This line opens the story."},
     {t:"“Every day…”", why:"This line shows what was normal."},
     {t:"“One day…”", ok:true, why:"Something changes."},
     {t:"“Until finally…”", why:"This line leads to the resolution."}]},
   /* ---- Lesson 3 ---- */
   {id:"a1u12-q13", lesson:"a1u12-l3", level:1, q:"Which is a specific detail rather than a claim?", options:[
     {t:"“He was very patient.”", why:"This is a claim with no detail."},
     {t:"“He waited forty minutes in the rain without checking his phone.”", ok:true, why:"A camera could record it."},
     {t:"“He was a wonderful, patient person, and everyone who met him said so.”", why:"These are still claims, made of adjectives and opinions."},
     {t:"“Everyone liked him.”", why:"This is a general claim."}]},
   {id:"a1u12-q14", lesson:"a1u12-l3", level:2, q:"Which is the best line of direct speech for a story told at work?", options:[
     {t:"“The manager told us that the deadline had been moved to an earlier date, which was a surprise.”", why:"This is reported speech, which sounds flatter."},
     {t:"“The manager walked in and said, ‘It’s due Monday.’”", ok:true, why:"It is short and direct, and it adds a small action."},
     {t:"“And he goes, ‘Monday!’ and we’re all like, ‘No way!’”", why:"Fine with friends, but too casual at work."},
     {t:"A full conversation of eight lines", why:"It is too long to follow."}]},
   {id:"a1u12-q15", lesson:"a1u12-l3", level:2, q:"In a story, where should you usually slow down?", options:[
     {t:"At the orientation, so listeners know the setting", why:"Background should go fast."},
     {t:"At the turning point", ok:true, why:"That moment deserves a scene."},
     {t:"Evenly, at every part of the story, so that nothing stands out from the rest", why:"Changing speed helps listeners."},
     {t:"At the coda", why:"The ending is usually quick."}]},
   {id:"a1u12-q16", lesson:"a1u12-l3", level:1, q:"“So I’m standing at the door, and the lights go out.” What is this use of the present tense called?", options:[
     {t:"Reported speech", why:"No one’s words are reported."},
     {t:"The historical present", ok:true, why:"It uses the present tense for a past event."},
     {t:"A coda", why:"A coda returns to now."},
     {t:"A summary", why:"This is a scene."}]},
   {id:"a1u12-q17", lesson:"a1u12-l3", level:3, q:"Kalani is writing a tribute for her uncle. Her draft says he was “kind, funny and hard-working.” What is the best advice from this lesson?", options:[
     {t:"Add more adjectives, such as “generous” and “loyal”, to make it richer", why:"Adjectives are claims; more of them don’t help."},
     {t:"Replace them with one or two short stories that show these qualities", ok:true, why:"Rose says that tributes work when they tell stories, not lists."},
     {t:"Make it shorter by removing everything personal", why:"The personal details are what make it work."},
     {t:"Use humor only, all the way through, to keep the mood light for everyone there", why:"One lighter moment can help; humor only may not fit."}]},
   {id:"a1u12-q18", lesson:"a1u12-l3", level:2, q:"In Jack’s story in Rose’s textbook, why does the room with two beds matter?", options:[
     {t:"It shows that the setting was comfortable and that Tom had a nice home", why:"Comfort isn’t the point."},
     {t:"It sets up the surprise: someone else was in the room, listening", ok:true, why:"It is a detail that pays off at the turning point."},
     {t:"It is the point of the story", why:"The point is that help can reach unexpected people."},
     {t:"It shows that Jack lived there too", why:"Jack only visited."}]},
   /* ---- Lesson 4 ---- */
   {id:"a1u12-q19", lesson:"a1u12-l4", level:1, q:"In McGraw and Warren’s theory, what three things make something funny?", options:[
     {t:"Surprise, speed and a punchline", why:"That is not their theory."},
     {t:"A violation, that feels harmless, at the same time", ok:true, why:"This is their benign violation idea."},
     {t:"A target, an insult and a laugh", why:"That describes aggressive humor."},
     {t:"Length, wordplay and timing", why:"That is not their theory."}]},
   {id:"a1u12-q20", lesson:"a1u12-l4", level:2, q:"Which opening line is the safest kind humor for a training session?", options:[
     {t:"“I see the sales team is late again, as usual. Some things never change, do they?”", why:"It targets a group in the room."},
     {t:"“Who else has typed their password wrong three times today? Just me? Great start.”", ok:true, why:"It uses a shared situation and light self-deprecation."},
     {t:"“Women and computers, am I right?”", why:"This is a stereotype."},
     {t:"A joke with a pun in English", why:"A pun may not work for everyone."}]},
   {id:"a1u12-q21", lesson:"a1u12-l4", level:1, q:"Which humor style is linked in survey studies with better relationships?", options:[
     {t:"Aggressive", why:"Aggressive humor is linked with worse relationships."},
     {t:"Affiliative", ok:true, why:"Affiliative humor brings people together."},
     {t:"Self-defeating", why:"Self-defeating humor is linked with worse well-being."},
     {t:"Sarcastic", why:"Sarcasm is a form of aggressive humor."}]},
   {id:"a1u12-q22", lesson:"a1u12-l4", level:2, q:"What does *Exploring Public Speaking* advise when a joke falls flat?", options:[
     {t:"Explain it", why:"That makes it worse."},
     {t:"Repeat it more slowly, in case people missed it", why:"That draws attention to it."},
     {t:"Move on to the next part of the talk", ok:true, why:"Don’t repeat or explain it."},
     {t:"Apologize and promise the next one will be better, so the audience stays on your side", why:"An apology draws more attention to it."}]},
   {id:"a1u12-q23", lesson:"a1u12-l4", level:3, q:"Seo-yeon will speak at a conference with people from 30 countries. She plans a joke based on an English idiom. What is the best advice?", options:[
     {t:"Keep it, but explain the idiom first", why:"An explained joke rarely works."},
     {t:"Replace it with an observation about something everyone there has just experienced", ok:true, why:"Situational humor travels across languages."},
     {t:"Tell it louder", why:"Volume doesn’t help understanding."},
     {t:"Drop all humor, since humor never works in international groups of any kind or size", why:"That goes too far, because kind situational humor can work."}]},
   {id:"a1u12-q24", lesson:"a1u12-l4", level:2, q:"Why is “Ask Lin, she always loses her keys, right, Lin?” a risky line in a talk?", options:[
     {t:"It is too long for a spoken talk, and it slows down the start too much", why:"Length isn’t the problem."},
     {t:"It puts a real person on the spot, and it may not feel harmless to her", ok:true, why:"For the target, the “benign” part may be missing."},
     {t:"It is a pun", why:"It isn’t wordplay."},
     {t:"Questions to the audience are never allowed in talks, even short informal ones", why:"They can be."}]},
   /* ---- Lesson 5 ---- */
   {id:"a1u12-q25", lesson:"a1u12-l5", level:1, q:"What does PREP stand for?", options:[
     {t:"Plan, Research, Edit, Present", why:"These are writing steps, not PREP."},
     {t:"Point, Reason, Example, Point", ok:true, why:"This is PREP, from Unit 8, lesson 5."},
     {t:"Pause, Repeat, Explain, Pause", why:"That is not what the letters stand for."},
     {t:"Problem, Result, Effect, Plan", why:"That is not what the letters stand for."}]},
   {id:"a1u12-q26", lesson:"a1u12-l5", level:2, q:"A colleague asks, “The printer contract ends next week. What’s happening?” Which framework fits best?", options:[
     {t:"Past, present and future", why:"It is news and a next step."},
     {t:"What, so what, now what", ok:true, why:"The facts, why they matter, and what to do."},
     {t:"A short story with a turning point", why:"This is news and a next step, not an experience to tell."},
     {t:"No shape is needed for such a short answer to a simple question", why:"A shape helps, even for short answers."}]},
   {id:"a1u12-q27", lesson:"a1u12-l5", level:1, q:"Which is a good holding phrase?", options:[
     {t:"“Um, well, so, yeah, that’s a really, really good question, thank you so much for asking it…”", why:"Too many fillers; it sounds like stalling."},
     {t:"“Good question. Let me think for a second.”", ok:true, why:"It is short and honest."},
     {t:"“I don’t know.”", why:"This ends the answer before it starts."},
     {t:"Silence for twenty seconds", why:"A short pause helps; this is too long."}]},
   {id:"a1u12-q28", lesson:"a1u12-l5", level:2, q:"Which question fits past, present, future best?", options:[
     {t:"“Should we buy a new van?”", why:"This asks for a decision, so PREP fits better."},
     {t:"“How has our neighborhood changed?”", ok:true, why:"It asks about change over time."},
     {t:"“The van broke down. What happened?”", why:"This asks for an update, so “what, so what, now what” fits better."},
     {t:"“Is remote work good?”", why:"This asks for an opinion, so PREP fits better."}]},
   {id:"a1u12-q29", lesson:"a1u12-l5", level:3, q:"In a job interview, Oluwaseun hears, “Tell us about yourself.” He starts with his childhood and is still talking about school after a minute. Which framework would help most?", options:[
     {t:"What, so what, now what, with his childhood as the “what”", why:"That framework is better for updates and news."},
     {t:"Past, present, future, with one or two sentences each", ok:true, why:"It gives a short, clear time shape for “about you” questions."},
     {t:"A long story with every detail", why:"That is the current problem."},
     {t:"No framework; just answer as things come to mind, in the order you remember them", why:"That led to the long answer."}]},
   {id:"a1u12-q30", lesson:"a1u12-l5", level:2, q:"Why does a framework help when a question surprises you?", options:[
     {t:"It makes the answer longer", why:"That is not the reason."},
     {t:"It removes the job of choosing an order, leaving more attention for content", ok:true, why:"Working memory is limited, especially under stress."},
     {t:"It makes your answer sound more expert and confident, even if the content is weak", why:"A shape doesn’t prove anything."},
     {t:"It lets you avoid answering the question that was asked, if you prefer another one", why:"You should still answer the question."}]},
   /* ---- Lesson 6 ---- */
   {id:"a1u12-q31", lesson:"a1u12-l6", level:1, q:"How long should a toast usually be, according to *Exploring Public Speaking*?", options:[
     {t:"Under two minutes", ok:true, why:"Toasts and acceptance speeches are typically short."},
     {t:"About ten minutes", why:"It is too long for a toast."},
     {t:"At least five minutes", why:"It is too long for a toast."},
     {t:"As long as the speaker likes", why:"Short is better."}]},
   {id:"a1u12-q32", lesson:"a1u12-l6", level:2, q:"Which is the strongest one detail for a farewell toast to a colleague?", options:[
     {t:"“She was always great to work with, and everyone in the office liked her very much.”", why:"These are claims, not a detail."},
     {t:"“She kept a box of spare umbrellas by the door for anyone caught in the rain.”", ok:true, why:"It is a specific object that shows who she is."},
     {t:"“She worked here for a long time.”", why:"It is too general."},
     {t:"“She had a desk near the window.”", why:"Specific, but it shows nothing about her."}]},
   {id:"a1u12-q33", lesson:"a1u12-l6", level:1, q:"What does “L’chaim” mean?", options:[
     {t:"“Health!”", why:"That is “¡Salud!”"},
     {t:"“To life!”", ok:true, why:"It is used in Hebrew-speaking and many Jewish communities."},
     {t:"“Dry the cup!”", why:"That is the literal meaning of “Kanpai” and “Gānbēi”."},
     {t:"“Thank you!”", why:"That is not what this toast means."}]},
   {id:"a1u12-q34", lesson:"a1u12-l6", level:2, q:"Which thank-you line follows this lesson’s advice?", options:[
     {t:"“Thanks to everyone, you know who you are.”", why:"It names no specific people or actions."},
     {t:"“Thank you, Ravi, for driving the equipment across town at six in the morning.”", ok:true, why:"It names a specific person and a specific action."},
     {t:"“I’d like to thank Ravi, Sara, Tom, Uma, Vic, Wen, Xavi, Yara, Zoe and Alejandro.”", why:"A list of names says little."},
     {t:"“Thanks, I guess.”", why:"It is unclear, and it sounds half-hearted."}]},
   {id:"a1u12-q35", lesson:"a1u12-l6", level:3, q:"Hamid is asked to give a eulogy for a colleague. He doesn’t know the family’s customs. What should he do first?", options:[
     {t:"Prepare a long, funny speech to lift the mood", why:"Humor may not fit, so he should check first."},
     {t:"Ask the family or organizer about length, tone and any religious parts", ok:true, why:"Customs vary between families and faiths."},
     {t:"Use the same speech he gave at a wedding last year, with a few names changed", why:"A wedding speech doesn’t fit a funeral."},
     {t:"Politely turn it down, since he doesn’t know the family well enough yet", why:"He can do it well with preparation."}]},
   {id:"a1u12-q36", lesson:"a1u12-l6", level:2, q:"For an award, what three steps does *Exploring Public Speaking* suggest?", options:[
     {t:"Tell a story about winning, then describe the award and its history", why:"Those are not the steps given."},
     {t:"Thank the givers, thank those who helped, put the honor in perspective", ok:true, why:"The three steps of an acceptance speech."},
     {t:"Thank yourself, thank your family, then thank the audience for listening so kindly", why:"Those are not the steps given."},
     {t:"Describe the award, its history and its rules", why:"Those are not the steps given."}]},
   /* ---- Lesson 7 ---- */
   {id:"a1u12-q37", lesson:"a1u12-l7", level:1, q:"In the 1973 Bruskin survey, what percentage picked “speaking before a group” as a fear?", options:[
     {t:"About 19%", why:"That was the figure for death."},
     {t:"About 41%", ok:true, why:"It was the item picked most often."},
     {t:"About 90%", why:"It is far too high."},
     {t:"About 5%", why:"It is far too low."}]},
   {id:"a1u12-q38", lesson:"a1u12-l7", level:2, q:"A blog says, “Science proves people fear public speaking more than death.” What is the best correction?", options:[
     {t:"It’s true; a 1973 survey proved it", why:"The survey didn’t compare the two fears."},
     {t:"More people picked speaking than death from a list; it didn’t compare the two fears", ok:true, why:"It counted how many named each fear."},
     {t:"Nobody fears public speaking", why:"Many people do."},
     {t:"It comes from a scientific experiment that the comedian Jerry Seinfeld ran in the 1990s", why:"Seinfeld made a joke from it."}]},
   {id:"a1u12-q39", lesson:"a1u12-l7", level:1, q:"Which hormone acts within moments on the fast path of the stress response?", options:[
     {t:"Cortisol", why:"Cortisol is on the slower path."},
     {t:"Adrenaline", ok:true, why:"The adrenal glands release it within moments."},
     {t:"Insulin", why:"Insulin is not part of this lesson."},
     {t:"Melatonin", why:"Melatonin is not part of the stress response."}]},
   {id:"a1u12-q40", lesson:"a1u12-l7", level:2, q:"Why might your hands shake before a talk?", options:[
     {t:"You are cold", why:"Possible, but the usual reason before a talk is stress."},
     {t:"Your muscles are tense and ready for action", ok:true, why:"Tense muscles are part of the stress response."},
     {t:"Your brain has stopped working because of the pressure", why:"That is not what happens."},
     {t:"You drank too much water, and your body is getting rid of it", why:"That is not the reason."}]},
   {id:"a1u12-q41", lesson:"a1u12-l7", level:3, q:"Lucas often feels sleepy and flat before talks, not wired. What fits this lesson?", options:[
     {t:"Something must be wrong with him", why:"Rose notes that some people react this way."},
     {t:"He may need to wake his body up, for example with a brisk walk, rather than calm down", ok:true, why:"Plan for your own symptoms."},
     {t:"He should do slow breathing for an hour", why:"Calming down isn’t what he needs."},
     {t:"He doesn’t really care about the talk, so he should hand it to a more motivated colleague", why:"Sleepiness can be a stress reaction too."}]},
   {id:"a1u12-q42", lesson:"a1u12-l7", level:2, q:"What does the spotlight effect describe?", options:[
     {t:"Stage lights that make speakers sweat", why:"That is not the meaning."},
     {t:"Overestimating how much others notice about us", ok:true, why:"For example, we think others notice our nerves or a small mistake more than they do."},
     {t:"Speaking only to one person in the audience", why:"That is not the meaning."},
     {t:"The calming branch of the nervous system", why:"That is the parasympathetic nervous system."}]},
   /* ---- Lesson 8 ---- */
   {id:"a1u12-q43", lesson:"a1u12-l8", level:1, q:"Who developed systematic desensitization?", options:[
     {t:"Alison Wood Brooks", why:"She studied reappraisal."},
     {t:"Joseph Wolpe", ok:true, why:"Wolpe developed it in the 1950s."},
     {t:"William Labov", why:"He studied stories."},
     {t:"Jerry Seinfeld", why:"Seinfeld is a comedian, from lesson 7."}]},
   {id:"a1u12-q44", lesson:"a1u12-l8", level:2, q:"Which is an example of reappraisal before a talk?", options:[
     {t:"“I must not be nervous.”", why:"This tries to suppress the feeling."},
     {t:"“My racing heart means my body is ready. I’m excited.”", ok:true, why:"It keeps the same feeling but gives it a more useful meaning."},
     {t:"“I’ll cancel the talk if I feel any worse than I do now.”", why:"Avoidance keeps fear going."},
     {t:"“It will definitely go badly, so I’d better lower my hopes.”", why:"This is fortune telling, which means predicting a bad result."}]},
   {id:"a1u12-q45", lesson:"a1u12-l8", level:2, q:"In Savitsky and Gilovich (2003), what were the most helpful speakers told?", options:[
     {t:"That feeling nervous is normal, and that most speakers feel it too", why:"That group didn’t do as well."},
     {t:"That their nervousness was much less visible than they thought", ok:true, why:"The informed group did best."},
     {t:"To hold a power pose", why:"That is not in the study."},
     {t:"To memorize the speech word for word before giving it to the observers", why:"The speakers had very little time to prepare."}]},
   {id:"a1u12-q46", lesson:"a1u12-l8", level:3, q:"Thandiwe’s fear ladder starts with “give a 20-minute talk to 200 people.” What is wrong?", options:[
     {t:"Nothing: start with the hardest step to get it over with", why:"A ladder starts at a step you can manage."},
     {t:"It starts at the top; she should begin with a small step, such as recording herself", ok:true, why:"Graded exposure moves up in small steps."},
     {t:"Fear ladders should only have one step", why:"They have several."},
     {t:"She should rate it 0 out of 10, so that she doesn’t worry about it before the big day", why:"Ratings should be honest."}]},
   {id:"a1u12-q47", lesson:"a1u12-l8", level:2, q:"What is a fair summary of the 2023 cyclic sighing study?", options:[
     {t:"It proves breathing cures speaking anxiety", why:"That is too strong, and the study wasn’t about speaking."},
     {t:"Five minutes a day for a month improved mood more than mindfulness meditation", ok:true, why:"It is one study, and it wasn’t about speaking, but the result is promising."},
     {t:"Breathing exercises are dangerous", why:"That was not its finding."},
     {t:"It found no effect at all, for any of the breathing exercises or for meditation", why:"It found effects."}]},
   {id:"a1u12-q48", lesson:"a1u12-l8", level:2, q:"A friend asks whether she should take something to calm her nerves before a big speech. What is the best reply, following this lesson?", options:[
     {t:"Recommend a medicine that a friend once took before her own speech", why:"This course gives no advice about medicine."},
     {t:"“Ask a doctor. Meanwhile, try small steps and slow breathing.”", ok:true, why:"It sends medicine questions to a doctor and offers methods from the lesson."},
     {t:"“Have a glass of wine first; it will relax you.”", why:"This is not advice from this lesson."},
     {t:"“That sounds like an anxiety disorder; you should get it treated.”", why:"We can’t diagnose anyone."}]},
   /* ---- Lesson 9 ---- */
   {id:"a1u12-q49", lesson:"a1u12-l9", level:1, q:"What is retrieval practice?", options:[
     {t:"Reading notes again and again", why:"That is rereading."},
     {t:"Trying to recall something from memory, then checking", ok:true, why:"It builds memory better than rereading."},
     {t:"Recording yourself, then watching the video ten times in a row", why:"That is not retrieval practice."},
     {t:"Practicing with your slides only, without saying the words", why:"That is not the meaning."}]},
   {id:"a1u12-q50", lesson:"a1u12-l9", level:2, q:"Hye-jin has a talk on Friday. Which plan best uses spaced practice?", options:[
     {t:"Three hours on Thursday night", why:"This puts all the practice in one block."},
     {t:"One run on Tuesday, one on Wednesday, one on Thursday", ok:true, why:"The practice is spread over several days."},
     {t:"Six runs in a row on Friday morning, just before she leaves home for the talk", why:"The runs are crowded together in one morning."},
     {t:"No practice, to sound natural", why:"The research doesn’t support skipping practice."}]},
   {id:"a1u12-q51", lesson:"a1u12-l9", level:2, q:"According to Smith and Frymier (2006), which practice audience helped most?", options:[
     {t:"No audience", why:"Practicing alone did worse."},
     {t:"One person", why:"Larger audiences helped more."},
     {t:"Four or more people", ok:true, why:"Larger practice audiences went with higher scores."},
     {t:"A pet", why:"Not tested; and *Exploring Public Speaking* suggests a human listener."}]},
   {id:"a1u12-q52", lesson:"a1u12-l9", level:1, q:"What does Rose mean by preparing “like a car, not a train”?", options:[
     {t:"Practice while driving, so the talk becomes automatic", why:"The car is a picture, not a place to practice."},
     {t:"Know the route and turns, and be able to adjust", ok:true, why:"A train can’t go around a rock; a car can."},
     {t:"Speak quickly", why:"That is not the meaning."},
     {t:"Learn every word of the script so you never have to think while you are speaking", why:"That is the train."}]},
   {id:"a1u12-q53", lesson:"a1u12-l9", level:3, q:"Emeka always rehearses from the start, so his opening is smooth but his ending is weak. What should he change?", options:[
     {t:"Rehearse the opening even more", why:"It is already strong."},
     {t:"Practice the ending and the transitions separately, then do full runs", ok:true, why:"Practice the hard parts on their own."},
     {t:"Cut the ending", why:"Every talk needs a clear ending."},
     {t:"Stop rehearsing, because rehearsing makes some parts of a talk better than others", why:"Rehearsal helps; it needs to cover the hard parts."}]},
   {id:"a1u12-q54", lesson:"a1u12-l9", level:2, q:"Which is part of a dress rehearsal for a video talk?", options:[
     {t:"Practicing while lying on the sofa, reading from your phone screen", why:"This is not like the real conditions."},
     {t:"Using the same camera, headset and screen sharing as on the day", ok:true, why:"Copy the real conditions."},
     {t:"Skipping the slides", why:"Use them if you will use them."},
     {t:"Reading silently", why:"That is not practice out loud."}]},
   /* ---- Lesson 10 ---- */
   {id:"a1u12-q55", lesson:"a1u12-l10", level:1, q:"What is a backtrack summary?", options:[
     {t:"Starting the talk again from the beginning", why:"This is not needed, and it is not a summary."},
     {t:"Summing up what you’ve said so far", ok:true, why:"It helps listeners and helps you find your place."},
     {t:"A list of sources at the end of a talk", why:"That is not the meaning."},
     {t:"An apology", why:"That is not the meaning."}]},
   {id:"a1u12-q56", lesson:"a1u12-l10", level:2, q:"Ivan loses his place. Which response follows this lesson best?", options:[
     {t:"“Sorry, sorry, I’m so bad at this, I knew this would happen to me.”", why:"A long apology makes it bigger."},
     {t:"[pause, breath] “So, as I was saying, the hall is booked for June.”", ok:true, why:"He pauses, breathes and picks up from his last point."},
     {t:"“Um, um, um, um…”", why:"These are fillers instead of a calm pause."},
     {t:"He walks off the stage", why:"Recovery moves usually work."}]},
   {id:"a1u12-q57", lesson:"a1u12-l10", level:2, q:"You forget the word “stapler” in a meeting. What is the best move?", options:[
     {t:"Stop and wait until you remember", why:"That can take a while."},
     {t:"“the small machine that joins papers with a metal clip”", ok:true, why:"Describe it and keep going."},
     {t:"Change the subject completely and hope that nobody notices", why:"Changing the subject is not needed. Describe the word instead."},
     {t:"Apologize for your English and explain that you are tired today", why:"Describing words is normal for everyone."}]},
   {id:"a1u12-q58", lesson:"a1u12-l10", level:1, q:"To the audience, what does a three-second pause usually look like?", options:[
     {t:"A disaster", why:"That is how it can feel to you."},
     {t:"Thinking", ok:true, why:"They don’t know what you planned."},
     {t:"Rudeness", why:"That is not usually what it shows."},
     {t:"The end of the talk", why:"That is not usually what it shows."}]},
   {id:"a1u12-q59", lesson:"a1u12-l10", level:3, q:"Nour likes to memorize her talks word for word, but she often goes blank. What does this lesson suggest?", options:[
     {t:"Memorize them even more carefully", why:"One lost word can still break the chain."},
     {t:"Learn the route with keywords and a clear structure, plus the opening and closing by heart", ok:true, why:"With keywords and a structure, it is easier to find your way back."},
     {t:"Read every talk from a script", why:"That loses contact with listeners."},
     {t:"Stop giving talks, since memory problems show that she isn’t suited to speaking in public", why:"Blanks can happen to anyone."}]},
   {id:"a1u12-q60", lesson:"a1u12-l10", level:2, q:"In the middle of your talk, a loud phone rings. What should you do?", options:[
     {t:"Keep talking over it", why:"People can’t hear you."},
     {t:"Pause, smile, wait, then repeat your last sentence", ok:true, why:"It is calm, and it brings everyone back."},
     {t:"Stop and ask, politely, who owns the phone that is ringing", why:"That puts someone on the spot."},
     {t:"Start the talk again from the beginning, so that everyone can follow", why:"Not needed; repeating your last sentence is enough."}]},
   /* ---- Lesson 11 ---- */
   {id:"a1u12-q61", lesson:"a1u12-l11", level:1, q:"In this unit’s practice, how long can you plan before each impromptu topic?", options:[
     {t:"Up to 20 seconds", ok:true, why:"That is enough to choose a shape and a few keywords."},
     {t:"Five minutes", why:"That is not impromptu."},
     {t:"No time at all", why:"A short plan helps."},
     {t:"A day", why:"That is prepared speaking."}]},
   {id:"a1u12-q62", lesson:"a1u12-l11", level:2, q:"Topic: “Your sports club won the league. Say a few words to the players.” Which shape fits best?", options:[
     {t:"What, so what, now what", why:"That framework is better for updates and problems."},
     {t:"A short thank-you or toast: specific actions, the rest grouped, what it meant", ok:true, why:"It is an occasion speech."},
     {t:"Past, present, future, starting with the history of the club since it was founded", why:"The club’s history is too long, and it is not the focus."},
     {t:"PREP", why:"There is no opinion to argue."}]},
   {id:"a1u12-q63", lesson:"a1u12-l11", level:2, q:"Your nerves were 8 on topic 1 and 5 on topic 5. What does lesson 8 suggest is happening?", options:[
     {t:"Chance: ratings always go up and down from one take to the next", why:"It may be partly chance, but it fits a known pattern."},
     {t:"Repeated exposure: fear tends to drop as you keep speaking", ok:true, why:"It is the same pattern as graded exposure, in one sitting."},
     {t:"You stopped caring", why:"That is not the likely reason."},
     {t:"The later topics were easier, so the ratings don’t mean anything at all", why:"Some topics may be easier, but the pattern is common."}]},
   {id:"a1u12-q64", lesson:"a1u12-l11", level:1, q:"Why repeat the starting recording at the end of the unit?", options:[
     {t:"To compare the same task before and after", ok:true, why:"A fair comparison shows what changed."},
     {t:"Because the first take was wrong", why:"It was a starting point."},
     {t:"To memorize the answer", why:"The goal is a better answer, not a memorized one."},
     {t:"To replace the first take", why:"Keep both to compare."}]},
   {id:"a1u12-q65", lesson:"a1u12-l11", level:3, q:"Comparing your two takes, you hear a clearer ending but the same rushed turning point. What is the best next step?", options:[
     {t:"Decide that the unit didn’t work for you, since your nerves are still there today", why:"A clearer ending is real progress."},
     {t:"Choose one goal, such as slowing down at the turning point, and practice it", ok:true, why:"It works on one specific goal at a time."},
     {t:"Start the whole unit again from lesson 1, and redo every task before trying anything new", why:"That is not needed. Focus on one thing."},
     {t:"Stop recording yourself", why:"Recordings show progress."}]},
   {id:"a1u12-q66", lesson:"a1u12-l11", level:2, q:"Which habit does lesson 11 suggest for keeping impromptu skills?", options:[
     {t:"Waiting for real situations only", why:"Regular practice helps more."},
     {t:"Using the Speaking Lab’s “Impromptu topic” card two or three times a week", ok:true, why:"It gives short, regular practice."},
     {t:"Memorizing ten good answers word for word, so you always have one ready to use", why:"Impromptu means unplanned; learn shapes instead."},
     {t:"Avoiding unplanned questions for a few months, until you feel more confident", why:"Avoidance keeps nerves high."}]}
  ]
});

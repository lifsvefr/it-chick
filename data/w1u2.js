/* Writing Craft · Unit 2 · Clear sentences */
ICA.addUnit({
  id:"w1u2", track:"w1", n:2, title:"Clear sentences", icon:"✏️",
  blurb:"Most sentences tell a small story: someone does something. In this unit you learn to tell that story clearly. You make the doers your subjects and their actions your verbs, choose between active and passive on purpose, free verbs that are hidden in nouns, mix long and short sentences, and write for the ear as well as the eye. You start and finish by rewriting the same stiff renewal letter, so you can see what changed.",
  goals:[
    "Find the characters and actions in a sentence, and make them subjects and verbs",
    "Keep each subject close to its verb",
    "Recognize active and passive sentences, and choose the one that fits the job",
    "Turn nouns made from verbs back into verbs, and know when a noun is the better choice",
    "Split long sentences, join choppy ones and mix sentence lengths",
    "Explain what a readability score measures and what it can’t see",
    "Put the most important words at the end of a sentence, and write sentences that work when people hear them"
  ],
  read:[
    {book:"fplg", where:"Section III.b “Sentences” (parts 1–5), with III.a.1 “Verbs” and III.a.2.i “Don’t turn verbs into nouns”", note:"The US federal plain language guide. Each part is one page or two, with before-and-after examples."},
    {book:"twe2", where:"Section 2.4 “The Importance of Verbs”", note:"A short, practical section on strong verbs, active voice and hidden verbs in workplace writing."},
    {book:"wfs", where:"Chapter 7, sections 7.1 “Sentence Variety,” 7.2 “Coordination and Subordination” and 7.3 “Parallelism”", note:"How to vary and join sentences, with many exercises."}
  ],
  sources:[
    {t:"Federal Plain Language Guidelines (PLAIN, 2011): copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},
    {t:"GOV.UK: Writing to GOV.UK standards, clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},
    {t:"Digital.gov: Plain language guide series", url:"https://digital.gov/guides/plain-language"}
  ],
  checkpoint:["w1u2-q04","w1u2-q13","w1u2-q20","w1u2-q30","w1u2-q37"],
  lessons:[
  /* ===================== LESSON 1 · Characters and actions ===================== */
  {id:"w1u2-l1", title:"Characters and actions", minutes:70,
   hook:{q:"Which sentence tells you faster who did what? A: “A decision to delay the pool’s opening was reached by the council.” B: “The council decided to delay the pool’s opening.”", options:["B","A","Both are equally quick"], answer:0,
     reveal:"**B.** It starts with the doer, *the council*, and the next word is the action, *decided*. Sentence A starts with a thing, *a decision*, and you have to wait until the end to learn who made it. Both sentences are correct English. B is simply easier to read, and this lesson shows you why."},
   goals:[
     "Rewrite a stiff letter as your starting point for this unit",
     "Find the characters and the actions in a sentence",
     "Rewrite sentences so the main characters are subjects and the main actions are verbs",
     "Keep each subject close to its verb"
   ],
   learn:[
    {h:"Who did what?", body:[
      {lead:"Most sentences tell a tiny story: someone or something does something."},
      "Readers look for that story. They want to know **who** acts and **what they do**. When a sentence names the doer as its [[hew-subject|subject]] and puts the action in its verb, readers find the story at once. When the doer is missing and the action is hidden in a noun, readers have to rebuild the story themselves.",
      {ex:"Before: “The approval of the budget took place on Monday.”\nAfter: “The committee approved the budget on Monday.”", label:"Before and after"},
      "Both sentences are correct. But in the first one, you don’t know who approved the budget, and the verb *took place* tells you almost nothing. In the second, the subject is the doer and the verb is the action.",
      "This unit is about sentences: who does what, active and passive, verbs hidden in nouns, length and variety, and rhythm. It is about clarity, not grammar rules. For the grammar behind it, the How English Works track has lessons such as {{passive-voice-english}} and {{information-structure-english}}."
    ]},
    {h:"Your starting rewrite", body:[
      "Before you learn anything new, rewrite one text. In lesson 5 you will do the same task again, and the Writing Lab will show you the two versions side by side. Don’t study first. Do what feels right today.",
      {lab:"write", tool:"draft", task:"w1u2-l1-s0", start:"letter-official", words:[50,130], textLabel:"Your brief", t:"Starting task: rewrite a stiff letter",
       prompt:"Rewrite the pool’s renewal letter so a busy member understands it in one quick read. Keep every fact: what is due, the fee, the deadline, what happens if a member is late, how to renew, and who to ask. Change anything else. Work quickly and don’t polish. When you finish, tap ☆ Save a version.",
       text:"**Starting task: rewrite a stiff letter.**\n\nThe lab opens with a letter from a community pool to its members. The English is correct, but the letter is stiff and slow: long sentences, hidden doers and official words.\n\n**Your task:** rewrite it so a busy member understands it in one quick read.\n\n**Keep every fact:** the membership is due for renewal; members send the renewal form and pay the yearly fee ($120) before March 31; members who are late fill out a new application and pay a $25 joining fee as well as the yearly fee; members can renew online, by mail or at the front desk; questions go to the membership office.\n\n**Change anything else:** the order, the words, the sentences, the title.\n\nWork quickly. Don’t study first, and don’t polish. When you finish, tap **☆ Save a version**. In lesson 5 you will rewrite the same letter again and compare.",
       rubric:["Every fact from the letter is in my version","A member can find the deadline and the fee quickly","My sentences say who does what","My version is shorter than the original","I tapped ☆ Save a version when I finished"]},
      "There is no model answer for this task yet. It is your “before” picture. You will see a model in lesson 5, after your second try."
    ]},
    {h:"Characters and actions", body:[
      "Writing teachers call the doers in a sentence its **[[sentence-character|characters]]** and what they do its **[[sentence-action|actions]]**. A character is usually a person or a group: a nurse, the council, our team, you. It can also be a thing or an idea that does something: the storm, the new law, rising prices.",
      "The American writing teacher Joseph M. Williams made one idea central to his well-known book *Style*: a sentence is easiest to read when its main characters are its subjects and their main actions are its verbs.",
      {fig:'<svg viewBox="0 0 340 236"><text x="8" y="16" font-weight="bold">Before</text><rect class="d-rose" x="8" y="24" width="132" height="52" rx="6" stroke-width="2"/><text x="74" y="46" text-anchor="middle">The approval</text><text x="74" y="64" text-anchor="middle">of the budget</text><rect class="d-panel" x="148" y="24" width="88" height="52" rx="6" stroke-width="2"/><text x="192" y="55" text-anchor="middle">took place</text><rect class="d-panel" x="244" y="24" width="88" height="52" rx="6" stroke-width="2"/><text x="288" y="55" text-anchor="middle">on Monday.</text><text class="s" x="74" y="94" text-anchor="middle">no character</text><text class="s" x="192" y="94" text-anchor="middle">no real action</text><text x="8" y="128" font-weight="bold">After</text><rect class="d-sage" x="8" y="136" width="132" height="52" rx="6" stroke-width="2"/><text x="74" y="167" text-anchor="middle">The committee</text><rect class="d-gold" x="148" y="136" width="88" height="52" rx="6" stroke-width="2"/><text x="192" y="167" text-anchor="middle">approved</text><rect class="d-panel" x="244" y="136" width="88" height="52" rx="6" stroke-width="2"/><text x="288" y="158" text-anchor="middle">the budget</text><text x="288" y="176" text-anchor="middle">on Monday.</text><text class="s" x="74" y="206" text-anchor="middle">subject = character</text><text class="s" x="192" y="206" text-anchor="middle">verb = action</text><text class="s" x="170" y="230" text-anchor="middle">Subject: who? Verb: does what?</text></svg>', alt:"Two sentences split into three boxes each. Before: The approval of the budget, took place, on Monday. Under the first box: no character; under the second: no real action. After: The committee, approved, the budget on Monday. Under the first box: subject equals character; under the second: verb equals action.", cap:"The same news, told two ways. In the second, the subject and verb carry the story."},
      "Look at the Before sentence again. Its subject, *The approval of the budget*, is a thing, not a doer. Its verb, *took place*, carries no real meaning. The real action, *approve*, is hidden inside the noun *approval*, and the character is missing completely. A reader who needs to know who approved the budget can’t find out.",
      {key:"Make your main characters the subjects, and their main actions the verbs."}
    ]},
    {h:"Find the story in four steps", body:[
      "You can use this idea to revise any sentence that feels heavy. Work through four steps.",
      {ol:[
        "**Find the subject and the verb.** What is the sentence about, and what does that subject do or have done to it?",
        "**Find the characters.** Who are the people, groups or things that act? Are any of them missing?",
        "**Find the actions.** Look for actions hidden in nouns, such as *decision* (decide), *approval* (approve) or *failure* (fail).",
        "**Rewrite.** Make the main character the subject and the main action the verb. Add a missing character if the reader needs it."
      ]},
      {ex:"Before: “Difficulties in the booking of appointments by patients have been reported.”\n\nStep 1. Subject: “Difficulties in the booking of appointments by patients.” Verb: “have been reported.”\nStep 2. Characters: the patients, and someone who reported the problem. Who? The clinic’s front desk staff.\nStep 3. Actions: book, find it hard (hidden in “difficulties”), report.\nStep 4. After: “Our front desk staff report that patients find it hard to book appointments.”", label:"Worked example"},
      "Step 2 often shows a missing character. Sometimes you know who it is and can add it. Sometimes you must ask. Lesson 2 looks at sentences that leave the doer out, and when that is a good choice.",
      {tip:"A quick test: read only the first six or seven words of a sentence. Do you know who is acting, and what they do? If not, the sentence probably hides its story."}
    ]},
    {h:"Keep the subject and verb close", body:[
      "A reader who meets a subject waits for its verb. If many words come in between, the reader has to hold the subject in mind until the verb arrives. The Federal Plain Language Guidelines give this advice in Section III.b.2: “Keep subject, verb, and object close together.”",
      {fig:'<svg viewBox="0 0 340 176"><text x="8" y="16" font-weight="bold">Far apart</text><rect class="d-sage" x="8" y="26" width="70" height="36" rx="6" stroke-width="2"/><text x="43" y="49" text-anchor="middle">Residents</text><path class="d-ink" d="M82 44 H244" stroke-width="2" stroke-dasharray="5 4"/><text class="s" x="163" y="38" text-anchor="middle">20 words in between</text><rect class="d-gold" x="248" y="26" width="84" height="36" rx="6" stroke-width="2"/><text x="290" y="49" text-anchor="middle">must apply</text><text x="8" y="104" font-weight="bold">Close together</text><rect class="d-sage" x="8" y="114" width="70" height="36" rx="6" stroke-width="2"/><text x="43" y="137" text-anchor="middle">Residents</text><rect class="d-gold" x="82" y="114" width="84" height="36" rx="6" stroke-width="2"/><text x="124" y="137" text-anchor="middle">must apply</text><rect class="d-panel" x="170" y="114" width="162" height="36" rx="6" stroke-width="2"/><text x="251" y="137" text-anchor="middle">by October 1 if …</text><text class="s" x="170" y="170" text-anchor="middle">The reader gets subject and verb together.</text></svg>', alt:"Top: a box with Residents, a long dashed line labeled 20 words in between, then a box with must apply. Bottom: Residents and must apply side by side, followed by a box with by October 1 if and so on.", cap:"A long gap makes the reader wait for the verb."},
      {ex:"Before: “Residents who want a parking permit for the winter months, when the city clears snow from the street twice a week, must apply by October 1.”\nAfter: “Residents must apply by October 1 if they want a winter parking permit. In winter, the city clears snow from the street twice a week.”", label:"Before and after"},
      "In the Before sentence, 20 words come between *Residents* and *must apply*. In the After version, the verb comes straight after the subject. The extra fact about snow gets its own sentence.",
      "The same problem appears when a long phrase or a list comes between the verb and its object. Move the long part to the end, or give it its own sentence."
    ]},
    {h:"Who does what? Your turn", body:[
      {h:"Your turn 1"},
      "Work on paper or in your notes. For each sentence, write (a) the characters, (b) the main action, and (c) a rewrite with the character as the subject and the action as the verb.",
      {ol:[
        "“The repair of the elevator will be completed by the technicians on Friday.”",
        "“There was a discussion among the volunteers about the date of the food drive.”",
        "“A reduction in salt was recommended to Kwame by his doctor.”",
        "“Our failure to answer your email quickly was due to staff absences.”"
      ]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Characters: the technicians. Action: repair (finish repairing).\n“The technicians will finish repairing the elevator on Friday.”\n\n2. Characters: the volunteers. Action: discuss.\n“The volunteers discussed the date of the food drive.”\n\n3. Characters: the doctor, Kwame. Action: recommend (and reduce).\n“Kwame’s doctor told him to eat less salt.”\n\n4. Characters: we (the writer’s team), some staff members. Action: answer (and be away).\n“We didn’t answer your email quickly because several staff members were away.”", label:"Model answers to Your turn 1"},
      "Your wording can differ. Check two things: does each rewrite start with a doer, and is the main action a verb? In sentence 4, notice that the rewrite also says **why**, with *because*, instead of hiding the cause in *due to*."
    ]},
    {h:"Choosing the main character", body:[
      "Many sentences have more than one character. Which one should be the subject? Usually the one the reader cares about most, or the one the whole passage is about.",
      "In a short passage, try to keep **the same main character** as the subject from sentence to sentence. When the subject jumps around, the reader loses the thread.",
      {ex:"Jumping subjects: “Library cards can be renewed online. The front desk is also able to help. A photo ID will be needed for a new card. Fines are not charged on children’s books.”\n\nOne main character: “You can renew your library card online or at the front desk. For a new card, you need a photo ID. You don’t pay fines on children’s books.”", label:"Before and after"},
      "In the second version, the reader is the character, so every sentence starts with *you*. Using *you* for the reader is also a plain-language rule. The Federal Plain Language Guidelines say: “Use pronouns to speak directly to readers” (Section III.a.2.ii).",
      {tip:"Ideas can be good characters too. In a report about housing, “Rising rents push young families out of the city” is clear: the idea *rising rents* acts, and *push* is the action."},
      {h:"Your turn 2"},
      "Rewrite this short email so the characters are subjects and the actions are verbs. Keep every fact.",
      {ex:"Hi all,\nA decision has been made by management that use of the parking lot behind the office will not be possible next week, due to the resurfacing of the lot. Alternative arrangements for parking have been made with the shopping center on Lake Road. Confirmation of your need for a space should be sent to Ines by Wednesday.", label:"The email to rewrite"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hi all,\nNext week, workers will resurface the parking lot behind the office, so you can’t park there. Management has arranged for us to use the shopping center parking on Lake Road. If you need a space, please tell Ines by Wednesday.", label:"Model answer to Your turn 2"},
      {list:[
        "The characters are now subjects: *workers*, *you*, *management*, and *you* again in the request.",
        "The actions are verbs: *resurface*, *park*, *arranged*, *need*, *tell*.",
        "The reason comes first and the result follows with *so*, so the reader understands why.",
        "The model is 17 words shorter than the original (40 words instead of 57), but it keeps every fact."
      ]}
    ]},
    {h:"Write a routine", body:[
      {h:"Your turn 3"},
      "Now write something new in the Writing Lab: a short paragraph that explains a routine you know.",
      {lab:"write", tool:"draft", task:"w1u2-l1-s1", words:[80,140], textLabel:"Your brief", t:"Your turn 3: explain a routine",
       prompt:"Write 80 to 140 words that explain a routine you know well, such as recycling day in a building, opening a small store in the morning, or how a club books a room. Make people or groups the subjects, and put each main action in a verb.",
       text:"**Explain a routine.**\n\nChoose a routine you know well. For example:\n- recycling or trash day in a building or street\n- opening a small store or café in the morning\n- how a club or team books a room\n- how a family gets ready for a trip\n\n**Write 80 to 140 words.** Tell the reader who does what, in order.\n\n**Rules for this task:**\n- Make a person or a group the subject of most sentences.\n- Put each main action in a verb, not a noun.\n- Keep each subject close to its verb.\n\nInvent details if you like. Don’t use real names, addresses or private details.",
       rubric:["Most of my sentences have a person or group as the subject","Each main action is a verb, not a noun such as “completion”","No subject is far from its verb","A reader could follow the routine without asking who does what","I used no real names, addresses or private details"]},
      "When you finish, read your paragraph and underline the subjects. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Every Tuesday evening, residents put their blue recycling bins by the back gate. On Wednesday morning, the building manager checks the bins and takes out anything that doesn’t belong, such as plastic bags. A city truck collects the bins at about 10 a.m. After that, residents bring their empty bins back inside. If the truck misses a pickup, any resident can report it on the city’s website, and the city usually sends a truck within two days.", label:"Model answer to Your turn 3"},
      {list:[
        "Each sentence starts with a character, or with a short time phrase and then a character: *residents*, *the building manager*, *a city truck*.",
        "The actions are all verbs: *put*, *checks*, *takes out*, *collects*, *bring*, *report*, *sends*.",
        "The sentences follow the order of the routine, so the reader can picture it."
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with an abstract noun: “The implementation of …”","Start with the doer: “The team put … in place”"],["Hiding the doer at the end, or leaving it out","Name the doer early, if the reader needs to know"],["A long phrase between subject and verb","Move it to the end, or give it its own sentence"],["A new main character in every sentence","Keep one main character as the subject in a short passage"],["Thinking that every noun subject is wrong","Things and ideas can be characters too, if they act"]]}
    ]},
    {h:"Key words", body:[
      {terms:["sentence-character","sentence-action"]},
      "For more before-and-after examples, read Section III.b.2 of the Federal Plain Language Guidelines, “Keep subject, verb, and object close together.”"
    ]}
   ],
   try:[
    {id:"w1u2-l1-x1", after:2, type:"mcq", q:"In “The approval of the budget took place on Monday,” what is the main **action**?", options:[
      {t:"Taking place", why:"*Took place* is the grammatical verb, but it tells you almost nothing. The real action is hidden in *approval*."},
      {t:"Monday", why:"Monday is when it happened, not what happened."},
      {t:"The budget", why:"The budget is what was approved, not the action."},
      {t:"Approving", ok:true, why:"The real action is *approve*, hidden in the noun *approval*."}
    ]},
    {id:"w1u2-l1-x2", after:2, type:"sort", q:"Is a **character** (a doer) the subject of each sentence?", buckets:["Yes, a doer is the subject","No, the subject isn’t a doer"], items:[
      {t:"“Maya fixed the leak in an hour.”", b:0, why:"Maya is the doer and the subject; *fixed* is the action."},
      {t:"“The fixing of the leak took an hour.”", b:1, why:"The subject is *the fixing*, an action turned into a noun. The doer is missing."},
      {t:"“The storm closed every school in the valley.”", b:0, why:"A thing can be a character when it acts. The storm did the closing."},
      {t:"“There was an agreement between the two neighbors.”", b:1, why:"*There was* has no doer. The neighbors agreed, but they are not the subject."},
      {t:"“Our team answered every call.”", b:0, why:"The team is the doer and the subject."}
    ]},
    {id:"w1u2-l1-x3", after:3, type:"order", q:"Put the four steps for revising a heavy sentence in order.", items:[
      {t:"Find the subject and the verb", why:"First see how the sentence is built now."},
      {t:"Find the characters, including any that are missing", why:"Next, ask who acts."},
      {t:"Find the actions, including those hidden in nouns", why:"Then ask what they do."},
      {t:"Rewrite with characters as subjects and actions as verbs", why:"Finally, rebuild the sentence."}
    ]},
    {id:"w1u2-l1-x4", after:3, type:"mcq", q:"Which rewrite of “An investigation into the complaint was carried out by the manager” makes the character the subject **and** the action the verb?", options:[
      {t:"“The complaint was investigated by the manager.”", why:"The action is now a verb, but the subject is the complaint, not the manager."},
      {t:"“The manager carried out an investigation into the complaint.”", why:"The manager is the subject, but the action is still hidden in the noun *investigation*."},
      {t:"“The manager investigated the complaint.”", ok:true, why:"Character as subject, action as verb, and six words shorter."},
      {t:"“There was an investigation of the complaint.”", why:"This removes the manager completely."}
    ]},
    {id:"w1u2-l1-x5", after:4, type:"spot", q:"In this sentence, the subject and its verb are far apart. Tap the subject (one word) and its verb (three words).", ask:"subject or verb", parts:[
      "“The ", {t:"form", flag:true, why:"*Form* is the subject. Its verb comes 22 words later."}, ", which you can find on our ", {t:"website", flag:false, why:"*Website* is part of the long phrase in between, not the subject."}, " or pick up at the ", {t:"front desk", flag:false, why:"This is part of the phrase in between."}, " on ", {t:"weekdays", flag:false, why:"This is part of the phrase in between."}, " between 9 a.m. and 5 p.m., ", {t:"must be signed", flag:true, why:"This is the verb that belongs to *form*."}, " by both tenants.”"
    ]},
    {id:"w1u2-l1-x6", after:4, type:"mcq", q:"Which is the best revision of the sentence from the last exercise?", options:[
      {t:"“Both tenants must sign the form. Get it on our website or at the front desk, weekdays 9 to 5.”", ok:true, why:"The characters (the tenants) are the subject, the verb follows at once, and the extra facts get their own sentence."},
      {t:"“The form, available on our website or at the front desk on weekdays, 9 to 5, must be signed by both tenants.”", why:"It is shorter, but the long phrase still separates *form* from *must be signed*."},
      {t:"“Signing of the form by both tenants is required. It is on our website and at the front desk.”", why:"The action is hidden in *signing*, and the tenants are no longer the subject."},
      {t:"“The form must be signed by both tenants, so please get it from us on a weekday.”", why:"The tenants are no longer the subject, and it drops where to get the form."}
    ]},
    {id:"w1u2-l1-x7", after:7, type:"mcq", q:"Which version keeps **one main character** as the subject?", options:[
      {t:"“Bring your own cup. Your cup gets a free refill. The café opens at 7. Your order can be collected at the side window.”", why:"The subjects change from *you* to *your cup* to *the café* to *your order*."},
      {t:"“You can bring your own cup and get a free refill. You can order from 7 a.m. and collect it at the side window.”", ok:true, why:"Every sentence keeps *you*, the reader, as the main character."},
      {t:"“Own cups are welcome. Free refills are given. Opening is at 7. Orders are collected at the side window.”", why:"None of these sentences has a person as the subject."}
    ]},
    {id:"w1u2-l1-x8", after:7, type:"match", q:"Match each heavy sentence to its clearer version.", pairs:[
      ["“A failure of the printer occurred.”","“The printer stopped working.”","The character (the printer) becomes the subject, and *fail* becomes a verb."],
      ["“There was a request by Joon for a day off.”","“Joon asked for a day off.”","*Request* hides the action *ask*; Joon becomes the subject."],
      ["“The arrival of the guests is expected at noon.”","“We expect the guests at noon.”","The writer is the hidden character who expects."],
      ["“An improvement in sales was seen by the store.”","“The store sold more.”","*Improvement in sales* hides the action *sell more*."]
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix one real sentence", how:["Find one heavy sentence in something you wrote recently: an email, a message or a notice.","Use the four steps. Write the before and after versions in your notes.","Don’t paste private or work-confidential text into online tools. Rewrite it by hand or change the details."]},
     {t:"Watch for hidden characters", how:["In a letter, a sign or an official email you receive, find one sentence where you can’t tell who does what.","Write down who you think the missing character is."]},
     {t:"Reflect", how:["Do my sentences usually start with a doer?","Where did I keep a subject far from its verb?","Which of the four steps helped most?"]}
   ], proof:"A starting rewrite of the renewal letter, a short routine in the Writing Lab, and one sentence from your own writing, revised."},
   read:[{book:"fplg", where:"Section III.b.2 “Keep subject, verb, and object close together”", note:"Short, with before-and-after examples from government documents."},{book:"twe2", where:"Section 2.4 “The Importance of Verbs”", note:"Optional. How strong verbs carry the meaning in workplace writing."}]
  },
  /* ===================== LESSON 2 · Active and passive ===================== */
  {id:"w1u2-l2", title:"Active and passive: choosing on purpose", minutes:65,
   hook:{q:"Is the passive voice (“The bridge was built in 1932”) a grammar mistake?", options:["Yes: careful writers never use it","No: it is correct English, and it fits some jobs","Only in formal writing"], answer:1,
     reveal:"**No.** The passive is correct English, and good writers use it every day. Many style guides tell you to *prefer* the active, because it shows who does what. That advice is useful, but it is not a ban. This lesson shows you how to spot the passive, why guides prefer the active, and when the passive is the better choice."},
   goals:[
     "Tell active and passive sentences apart in any tense",
     "Explain why plain-language guides prefer the active",
     "Name the situations where the passive is the better choice",
     "Rewrite passives that hide who is responsible"
   ],
   learn:[
    {h:"Active and passive", body:[
      {lead:"The same event can be told from two sides: from the doer’s side, or from the side of the thing that the action happens to."},
      "In an **[[active-voice|active]]** sentence, the doer is the subject: *The nurse checked the results.* In a **[[passive-voice|passive]]** sentence, the thing that receives the action is the subject: *The results were checked by the nurse.* The doer, called the [[hew-agent|agent]], moves into a *by* phrase or disappears: *The results were checked.*",
      {fig:'<svg viewBox="0 0 340 216"><text x="8" y="16" font-weight="bold">Active</text><rect class="d-sage" x="8" y="26" width="104" height="40" rx="6" stroke-width="2"/><text x="60" y="51" text-anchor="middle">The nurse</text><rect class="d-gold" x="118" y="26" width="90" height="40" rx="6" stroke-width="2"/><text x="163" y="51" text-anchor="middle">checked</text><rect class="d-panel" x="214" y="26" width="118" height="40" rx="6" stroke-width="2"/><text x="273" y="51" text-anchor="middle">the results.</text><text class="s" x="60" y="84" text-anchor="middle">doer</text><text class="s" x="273" y="84" text-anchor="middle">receiver</text><text x="8" y="120" font-weight="bold">Passive</text><rect class="d-panel" x="8" y="130" width="104" height="40" rx="6" stroke-width="2"/><text x="60" y="155" text-anchor="middle">The results</text><rect class="d-gold" x="118" y="130" width="104" height="40" rx="6" stroke-width="2"/><text x="170" y="155" text-anchor="middle">were checked</text><rect class="d-sage" x="228" y="130" width="104" height="40" rx="6" stroke-width="2" stroke-dasharray="5 4"/><text x="280" y="155" text-anchor="middle">(by the nurse)</text><text class="s" x="60" y="188" text-anchor="middle">receiver</text><text class="s" x="170" y="188" text-anchor="middle">be + past participle</text><text class="s" x="280" y="188" text-anchor="middle">doer: optional</text></svg>', alt:"Active: The nurse, checked, the results. The nurse is labeled doer and the results receiver. Passive: The results, were checked, by the nurse in a dashed box. Labels: receiver; be plus past participle; doer, optional.", cap:"In the passive, the receiver becomes the subject and the doer becomes optional."},
      "The passive is not a mistake, and it is not the same as the past tense. It is a choice about **which character comes first**, and whether the doer appears at all."
    ]},
    {h:"How to spot a passive", body:[
      "A passive verb has two parts: a form of **be** (*is, are, was, were, be, been, being*) and a **[[hew-past-participle|past participle]]** (*checked, sent, built, taken, written*). In casual English, **get** can replace *be*: *My bike got stolen.* That is the [[hew-get-passive|get-passive]].",
      "The passive works in every tense:",
      {table:[["Tense","Passive example"],["Present","The bins **are emptied** every Monday."],["Past","The bridge **was built** in 1932."],["Present perfect","Your package **has been delivered**."],["Future","The road **will be repaired** in May."],["In progress","The elevator **is being fixed**."],["With a modal verb","The form **must be signed**."]]},
      "The **Check** tool in the Writing Lab marks possible passives. It is a guess based on these patterns, so you decide."
    ]},
    {h:"Passive or not?", body:[
      "Two traps catch many writers:",
      {list:[
        "**Not every *was* is passive.** In *Amaru was hungry* or *The store was busy*, the word after *was* describes the subject. Nobody did anything to Amaru or the store. That is not a passive.",
        "**Past tense is not passive.** *We delivered your package* is past and active. *Your package is delivered on Fridays* is present and passive."
      ]},
      {tip:"A quick test: can you add “by someone” after the verb, and does the sentence still make sense? “The bins are emptied *by someone* every Monday” works, so it is passive. “Amaru was hungry *by someone*” doesn’t, so it isn’t."},
      "Because the Check tool only looks for these patterns, it sometimes marks a sentence like *The store was closed* that you meant as a description. Use the test above."
    ]},
    {h:"Why guides prefer the active", body:[
      "Almost every plain-language guide gives the same advice. The Federal Plain Language Guidelines start their advice on verbs with “Use active voice” (Section III.a.1.i). The UK government’s guide, *Writing to GOV.UK standards*, also says to use the active voice.",
      "There are three good reasons:",
      {list:[
        "**The active shows who does what.** The reader learns who is responsible, or who must act.",
        "**The active is usually shorter.** It doesn’t need *be* or *by*.",
        "**The active matches the story.** The doer comes first, then the action, then what it acts on: the order in which things happen."
      ]},
      {ex:"Before: “The form must be completed and returned to the office by the applicant within ten days.”\nAfter: “You must complete the form and return it to the office within ten days.”", label:"Before and after"},
      "The reader of this form *is* the applicant, so the active version speaks to them as *you*. It also makes clear who has to act, which the Before version only says at the very end."
    ]},
    {h:"When the passive fits better", body:[
      "The passive exists because it is useful. Choose it on purpose in these situations:",
      {table:[["Situation","Example"],["The doer is unknown","My bike **was stolen** last night."],["The doer is obvious or doesn’t matter","The road **will be repaved** in May. (The city does it.)"],["The receiver is the topic of your passage","Our library opened in 1910. It **was designed** by a local architect, and it **was enlarged** in 1985."],["You want to sound less personal or less blaming","Your payment **was received** after the due date."],["In some science and technical reports (many journals now accept *we* too)","The samples **were heated** to 60 °C for ten minutes."]]},
      "The third row matters most for flow: if your paragraph is about the library, keep *the library* (or *it*) as the subject. Lesson 5 comes back to this.",
      {key:"“Never use the passive” is a myth. Prefer the active, and choose the passive when it fits."}
    ]},
    {h:"Spot and decide", body:[
      {h:"Your turn 1"},
      "For each sentence, write (a) **passive** or **active**, and (b) **keep** or **change**, with one reason. If you change it, write the new version.",
      {ol:[
        "“Your request has been approved by our team.” (an email to a customer)",
        "“The museum was opened in 1887.” (a paragraph about the museum’s history)",
        "“The leak was caused by a broken pipe.” (a note from a plumber)",
        "“Tickets must be bought before boarding by passengers.” (a sign on a bus)",
        "“We were very happy with the service.” (a hotel review)",
        "“My wallet was taken while I was on the train.” (a report to the police)"
      ]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Passive. Change: “Our team has approved your request.” Or, even better, “We’ve approved your request.” The customer likes to know who acted.\n2. Passive. Keep: the paragraph is about the museum, and the doer is not important here.\n3. Passive. Change: “A broken pipe caused the leak.” It is shorter, and the cause comes first.\n4. Passive. Change: “Please buy your ticket before you board.” The reader is the passenger.\n5. Active (a description). Keep: *happy* describes *we*. It is not a passive.\n6. Passive. Keep: the owner doesn’t know who took the wallet.", label:"Model answers to Your turn 1"},
      "Sentence 5 is the trap: *were happy* looks like a passive, but nothing was done to *we*. If you marked it passive, try the “by someone” test again."
    ]},
    {h:"Passives that hide responsibility", body:[
      "The passive can leave out the doer. Sometimes that is kind or sensible. Sometimes it hides who made a mistake. Compare these sentences from a company’s reply to a customer:",
      {ex:"Hiding: “Mistakes were made, and your order was delayed. Steps have been taken to prevent this.”\nHonest: “We made a mistake, and your order arrived late. We have changed how we check orders so this doesn’t happen again.”", label:"Before and after"},
      "The first version is correct English, but the customer can’t tell who made the mistake or what anyone did about it. The second version names the doer, *we*, and the reader trusts it more. The How English Works lesson {{agentless-passive-responsibility}} looks at the grammar of this.",
      "When you read official letters and news, ask: **who did this?** If the passive hides an answer the reader needs, name the doer.",
      {h:"Your turn 2"},
      "Rewrite this reply from a small store so that it takes responsibility clearly. Keep one passive if you think it fits, and say why.",
      {ex:"Dear Ms. Santos,\nWe regret that the wrong size was sent to you. Your first email was not answered for a week. A replacement has now been mailed, and a refund of the delivery cost has been made. It is hoped that this is acceptable.", label:"The reply to rewrite"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Dear Ms. Santos,\nI’m sorry: we sent you the wrong size, and we didn’t answer your first email for a week. We mailed the right size this morning, and we have refunded your delivery cost. I hope this puts things right.", label:"Model answer to Your turn 2"},
      {list:[
        "Every action now has a doer: *we sent*, *we didn’t answer*, *we mailed*, *we have refunded*.",
        "*It is hoped* became *I hope*. A real person now speaks to the customer.",
        "One passive could stay: “Your replacement **was mailed** this morning.” The customer cares about the package, not about who took it to the post office."
      ]}
    ]},
    {h:"Check your own passives", body:[
      {h:"Your turn 3"},
      "Write a short update in the Writing Lab, then use the **Check** tool to find your passives and decide about each one.",
      {lab:"write", tool:"check", task:"w1u2-l2-s1", words:[100,160], textLabel:"Your brief", t:"Your turn 3: an update, active on purpose",
       prompt:"Write a 100 to 160 word update for a group about something that changed: a club, a class, a team or a household. Then open the Check tool and look at each possible passive. Change it to active, or keep it and know why.",
       text:"**An update, active on purpose.**\n\nWrite an update of **100 to 160 words** for a group of people about something that changed. For example:\n- a sports club’s new training times\n- a class that moves to a new room\n- a team that starts using a new booking system\n- a shared house that changes how it splits the cleaning\n\nSay what changed, who did it, why, and what the readers must do now.\n\n**Then:** open the **Check** tool and look at the possible passives it marks. For each one, either change it to active or keep it. Keep a passive only for a reason from this lesson: the doer is unknown, obvious or unimportant, or the receiver is your topic. Type your reason in [brackets] after each passive you keep, for example: [who switches them off doesn’t matter]. Delete the brackets when you finish.\n\nInvent the details. Don’t use real names or private information.",
       rubric:["The reader can tell who made each decision or did each action","Every passive I kept has a reason from this lesson (I typed it in brackets first)","The reader knows exactly what they must do now","I used “you” for the readers where it fits","I checked my draft with the Check tool"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"From next week, the Riverside Running Club will train on Tuesday and Thursday evenings at 6:30, not at 7:00. The committee voted for the change after many members asked to finish earlier in winter. The park lights are switched off at 8:30, so the earlier start also keeps us safe.\n\nWe will still meet at the main gate. Our coach, Farida, will lead a short warm-up at 6:30 sharp, so please arrive five minutes early. If you can’t make the new time, tell Farida by Friday and she will suggest a different group.\n\nThank you for your ideas. The new times are a direct result of them.", label:"Model answer to Your turn 3"},
      {list:[
        "Most verbs are active, with clear doers: *the club will train*, *the committee voted*, *Farida will lead*, *tell Farida*.",
        "One passive was kept on purpose: *The park lights are switched off at 8:30*. Who switches them off doesn’t matter to the reader.",
        "The readers know what to do: arrive early, or tell Farida by Friday."
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Changing every passive to active","Keep a passive when the doer is unknown or unimportant, or the receiver is your topic"],["Calling every “was” a passive","Use the “by someone” test"],["Thinking passive means past tense","The passive works in every tense"],["Using “it is hoped” or “it is felt”","Say who hopes or feels: “I hope,” “We think”"],["Hiding a mistake with “mistakes were made”","Name the doer and say what changed"]]}
    ]},
    {h:"Key words", body:[
      {terms:["active-voice","passive-voice","hew-agent","hew-get-passive"]},
      "More grammar: the How English Works lesson {{passive-voice-english}} explains how to form the passive in every tense."
    ]}
   ],
   try:[
    {id:"w1u2-l2-x1", after:0, type:"mcq", q:"Which sentence is **passive**?", options:[
      {t:"“The council closed the pool for repairs.”", why:"The doer, *the council*, is the subject, so this is active."},
      {t:"“The pool was closed for repairs.”", ok:true, why:"The pool receives the action, and the verb is *was* + *closed*. The doer is left out."},
      {t:"“The pool closes at 9 p.m.”", why:"The pool is the subject of an active verb, *closes*."},
      {t:"“The council is closing the pool.”", why:"*Is closing* is active and in progress; the council does the closing."}
    ]},
    {id:"w1u2-l2-x2", after:2, type:"sort", q:"Sort the sentences: passive, or not passive?", buckets:["Passive","Not passive"], items:[
      {t:"“The bins are emptied every Monday.”", b:0, why:"*Are* + *emptied*: someone empties the bins."},
      {t:"“The bins were full.”", b:1, why:"*Full* describes the bins. Nobody “fulled” them."},
      {t:"“Your package has been delivered.”", b:0, why:"*Has been* + *delivered*: a present perfect passive."},
      {t:"“We delivered your package.”", b:1, why:"Past tense, but active: *we* did it."},
      {t:"“The road is being repaired.”", b:0, why:"*Is being* + *repaired*: a passive in progress."},
      {t:"“My phone got stolen on the bus.”", b:0, why:"*Got* + *stolen* is the get-passive."},
      {t:"“Chiara was nervous before the interview.”", b:1, why:"*Nervous* describes Chiara. It fails the “by someone” test."}
    ]},
    {id:"w1u2-l2-x3", after:2, type:"mcq", q:"“Applications will be reviewed next month.” Which statement about this sentence is true?", options:[
      {t:"It is a future passive: *will be* + *reviewed*", ok:true, why:"The passive works in every tense, including the future."},
      {t:"It is active, because it is in the future", why:"Tense and voice are separate. The applications receive the action, so it is passive."},
      {t:"It can’t be passive, because there is no *by* phrase", why:"Most passives leave out the *by* phrase."},
      {t:"It is a past tense sentence", why:"*Will* shows the future."}
    ]},
    {id:"w1u2-l2-x4", after:3, type:"mcq", q:"A sign for gym members says: “Equipment must be wiped down after use by members.” Which active version is best for the sign?", options:[
      {t:"“Members are required to perform wiping of equipment after use.”", why:"Now the action is hidden in a noun, *wiping*."},
      {t:"“Please wipe down the equipment after you use it.”", ok:true, why:"The reader is the member, so the sign speaks to them directly, with an active verb."},
      {t:"“Equipment wiping after use is a member requirement.”", why:"It has no doer and no verb for the action."},
      {t:"“The equipment must be wiped down.”", why:"It is shorter, but still passive, and it doesn’t say who must do it."}
    ]},
    {id:"w1u2-l2-x5", after:4, type:"match", q:"Match each passive sentence to the reason it fits.", pairs:[
      ["“My bike was stolen last night.”","The doer is unknown","Nobody knows who took the bike."],
      ["“The road will be repaved in May.”","The doer is obvious","Readers know the city does road work."],
      ["“The library opened in 1910. It was designed by a local architect.”","The receiver is the topic","The paragraph is about the library."],
      ["“The samples were heated to 60 °C.”","A method in a science report","Many reports describe methods this way."]
    ]},
    {id:"w1u2-l2-x6", after:4, type:"mcq", q:"In which sentence is the **passive** the better choice?", options:[
      {t:"“Your password has been changed. If you didn’t do this, contact us.”", ok:true, why:"The message is about the password, and it can’t say who changed it: that is the point."},
      {t:"“The meeting was canceled by me because I was sick.”", why:"The writer is the doer and knows it, so “I canceled the meeting” is clearer."},
      {t:"“Your essay should be sent to me by you before Friday.”", why:"The doer is the reader: “Please send me your essay before Friday.”"},
      {t:"“A cake was baked by Lina for the party.”", why:"The writer knows the doer, and Lina is the interesting part: “Lina baked a cake.”"}
    ]},
    {id:"w1u2-l2-x7", after:7, type:"mcq", q:"Which apology from a delivery company takes responsibility most clearly?", options:[
      {t:"“It is regretted that your package was left in the rain.”", why:"Nobody regrets and nobody left the package: there are no doers."},
      {t:"“Your package was left outside, and rain damage occurred.”", why:"The passive hides who left the package."},
      {t:"“Our driver left your package in the rain, and we’re sorry.”", ok:true, why:"It names who did it and who apologizes."},
      {t:"“Mistakes may have been made with the delivery of your package.”", why:"It is vague and passive: it doesn’t say what happened or who did it."}
    ]},
    {id:"w1u2-l2-x8", after:7, type:"sort", q:"A café posts an update on its door. For each sentence, would you **keep** the passive or **change** it to active?", buckets:["Keep the passive","Change to active"], items:[
      {t:"“The café will be closed on Monday for a deep clean.”", b:0, why:"Readers care about the café, not who closes it."},
      {t:"“Coffee can be ordered by customers at the side window.”", b:1, why:"The doer is the reader: “You can order coffee at the side window.”"},
      {t:"“Our old espresso machine was built in 1978.”", b:0, why:"The machine is the topic, and the builder doesn’t matter here."},
      {t:"“It has been decided by us to stop selling bottled water.”", b:1, why:"“We have decided to stop …” is shorter and shows who decided."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find passives in the wild", how:["Look at three official messages: a bill, a sign, an email from a company or a school.","Find one passive in each. Who is the missing doer? Would you keep the passive or change it?"]},
     {t:"Revise one message before you send it", how:["Before you send your next work or group message, look for passives.","Keep the ones you can explain. Change the others."]},
     {t:"Reflect", how:["Did I hide who was responsible anywhere?","Which passives in my writing did a real job?"]}
   ], proof:"A short update checked in the Writing Lab, decisions about six passives, and one real message you revised."},
   read:[{book:"fplg", where:"Section III.a.1.i “Use active voice”", note:"The guide’s examples, including when the passive is acceptable."},{book:"twe2", where:"Section 2.4 “The Importance of Verbs”", note:"Optional. Look for the part on active and passive voice."}]
  },
  /* ===================== LESSON 3 · Turning nouns back into verbs ===================== */
  {id:"w1u2-l3", title:"Turning nouns back into verbs", minutes:65,
   hook:{q:"“The implementation of the new system resulted in an improvement in the speed of processing.” How many actions are hidden inside nouns in this sentence?", options:["Three","One","None"], answer:0,
     reveal:"**Three:** *implementation* (implement), *improvement* (improve) and *processing* (process). The only real verb, *resulted in*, just links them. A clearer version: “Since we started using the new system, we process orders faster.” This lesson shows you how to find these hidden verbs and free them, and when to leave a noun alone."},
   goals:[
     "Recognize nouns made from verbs by their endings",
     "Replace weak verb + noun pairs, such as “make a decision,” with one strong verb",
     "Rewrite a dense paragraph with its actions as verbs",
     "Keep a noun when it names a thing, links back or is the usual term"
   ],
   learn:[
    {h:"Verbs hiding in nouns", body:[
      {lead:"Many actions can be written as a verb or as a noun: *decide* or *decision*, *pay* or *payment*, *fail* or *failure*."},
      "When a writer uses the noun, the action becomes a thing, and the sentence needs another, weaker verb to hold it. The Federal Plain Language Guidelines call these **[[hidden-verb|hidden verbs]]** (Section III.a.1.iii, “Avoid hidden verbs”) and say “Don’t turn verbs into nouns” (Section III.a.2.i). Grammar books call a noun made from a verb a **[[hew-nominalization|nominalization]]**.",
      "You can often spot them by their endings:",
      {table:[["Ending","Verb → noun"],["-tion, -sion","decide → decision, inform → information, revise → revision"],["-ment","pay → payment, agree → agreement, improve → improvement"],["-ance, -ence","assist → assistance, refer → reference, prefer → preference"],["-al, -ure","approve → approval, refuse → refusal, fail → failure"],["-ing","process → the processing of, book → the booking of"]]},
      "Some nouns have exactly the same form as their verb: *review, change, increase, use, delay, request, report*. They hide in phrases such as *conduct a review of* (review) or *make a request for* (ask for).",
      "Adjectives can become nouns too: *aware* gives *awareness*, *able* gives *ability*, and *available* gives *availability*. “The availability of rooms is limited” means “Few rooms are available.”"
    ]},
    {h:"Weak verbs that travel with them", body:[
      "A hidden verb usually comes with a weak verb that carries almost no meaning: *make, give, have, take, carry out, conduct, provide, perform, be*. Replace the pair with one strong verb.",
      {table:[["Weak verb + noun","One strong verb"],["make a decision","decide"],["give consideration to","consider"],["carry out an inspection of","inspect"],["provide assistance to","help"],["conduct a review of","review"],["have a discussion about","discuss"],["reach an agreement","agree"],["make a payment","pay"]]},
      "Watch for **There is** and **It is** at the start of a sentence, too. They often come with a hidden verb and no character.",
      {ex:"Before: “It is our recommendation that a payment be made by Friday.”\nAfter: “We recommend that you pay by Friday.”", label:"Before and after"},
      "*There is* is not wrong: “There is a pharmacy on Main Street” is natural. The problem is a *there is* that hides who does what."
    ]},
    {h:"Unpacking a sentence, step by step", body:[
      "Freeing hidden verbs uses the same four steps as lesson 1. Here they are on a sentence from a clinic’s report.",
      {fig:'<svg viewBox="0 0 340 228"><text x="170" y="18" text-anchor="middle" font-weight="bold">Nouns that hide actions</text><rect class="d-rose" x="8" y="30" width="140" height="36" rx="6" stroke-width="2"/><text x="78" y="53" text-anchor="middle">implementation</text><path class="d-ink" d="M152 48 H184" stroke-width="2" marker-end="url(#w1u2ar)"/><rect class="d-gold" x="192" y="30" width="140" height="36" rx="6" stroke-width="2"/><text x="262" y="53" text-anchor="middle">put in place</text><rect class="d-rose" x="8" y="78" width="140" height="36" rx="6" stroke-width="2"/><text x="78" y="101" text-anchor="middle">reduction</text><path class="d-ink" d="M152 96 H184" stroke-width="2" marker-end="url(#w1u2ar)"/><rect class="d-gold" x="192" y="78" width="140" height="36" rx="6" stroke-width="2"/><text x="262" y="101" text-anchor="middle">fewer, reduce</text><rect class="d-rose" x="8" y="126" width="140" height="36" rx="6" stroke-width="2"/><text x="78" y="149" text-anchor="middle">complaints</text><path class="d-ink" d="M152 144 H184" stroke-width="2" marker-end="url(#w1u2ar)"/><rect class="d-gold" x="192" y="126" width="140" height="36" rx="6" stroke-width="2"/><text x="262" y="149" text-anchor="middle">complain</text><text class="s" x="78" y="184" text-anchor="middle">noun: the action</text><text class="s" x="78" y="200" text-anchor="middle">as a thing</text><text class="s" x="262" y="184" text-anchor="middle">verb: someone</text><text class="s" x="262" y="200" text-anchor="middle">does it</text><defs><marker id="w1u2ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs></svg>', alt:"Three rows. Each shows a noun in a box on the left, an arrow, and the verb form on the right: implementation to put in place; reduction to fewer or reduce; complaints to complain. Labels: noun, the action as a thing; verb, someone does it.", cap:"Each noun hides an action. Find who does it, and the verb comes back."},
      {ex:"Before: “The implementation of the new booking system resulted in a reduction in the number of complaints from patients.”\n\nStep 1. Subject: “The implementation of the new booking system.” Verb: “resulted in,” which only links two nouns.\nStep 2. Characters: the clinic (we), the patients.\nStep 3. Hidden actions: implement (put in place), reduce, complain.\nStep 4. After: “Since we started using the new booking system, fewer patients have complained.”", label:"Worked example"},
      "The After sentence has 12 words instead of 18, and it says who did what. It also shows the link between the two events with *since*. In the Before sentence, *resulted in* claimed the link but didn’t say who was involved.",
      {tip:"*Resulted in, led to, was due to, is the cause of* often join two hidden verbs. Try a word that shows the link between two actions: *because, so, after, since, when*."}
    ]},
    {h:"Free the verbs", body:[
      {h:"Your turn 1"},
      "Rewrite each sentence on paper or in your notes. Find the hidden verb, name a character, and make the action a verb.",
      {ol:[
        "“The committee will make a decision on the budget in June.”",
        "“There was a failure on our part to send the invoice on time.”",
        "“Please give consideration to the attached proposal.”",
        "“An inspection of the fire alarms will be carried out by the building manager on Tuesday.”",
        "“The cancellation of the trip was due to the closure of the road.”"
      ]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. “The committee will decide on the budget in June.”\n2. “We failed to send the invoice on time.” Or: “We didn’t send the invoice on time.”\n3. “Please consider the attached proposal.”\n4. “The building manager will inspect the fire alarms on Tuesday.”\n5. “We canceled the trip because the road was closed.” (Or “because the city closed the road,” if you know who closed it.)", label:"Model answers to Your turn 1"},
      "In sentence 5, there were two hidden verbs and no character at all. You had to add one: *we*, the people who canceled. If you weren’t sure who it was, that is a real finding. In your own writing you can ask."
    ]},
    {h:"When a noun is the better choice", body:[
      "Don’t turn every noun into a verb. Nouns made from verbs are normal English, and sometimes they are the clearest choice.",
      {list:[
        "**When the noun names a thing people talk about.** “The election is on Sunday.” “Your payment is due on the 1st.” Here the noun is the topic, not a hidden action.",
        "**When it links back to the last sentence.** “The board voted to close the branch. **This decision** saved $40,000 a year.” The noun sums up what the reader already knows and makes it the character of the next sentence.",
        "**When it is the usual term.** A *job application*, a *tax return*, a *building inspection*: readers know these words as names of things.",
        "**In headings and labels.** “Room bookings” or “Opening hours” are short and easy to scan."
      ]},
      "Academic writing uses many more nominalizations than everyday writing, because it talks about ideas and processes as things. The Academic Writing lesson on {{noun-phrases-nominalisation}} shows how to read and use them. Even there, a long chain of nouns with no clear character is hard to read.",
      {key:"Free a hidden verb when it hides who does what. Keep the noun when it names a thing or links back."}
    ]},
    {h:"Rewrite a dense report", body:[
      {h:"Your turn 2"},
      "Now work on a whole text. The Writing Lab opens with a short report from a library. Its sentences are long and full of hidden verbs.",
      {lab:"write", tool:"check", task:"w1u2-l3-s1", start:"report-dense", words:[80,150], textLabel:"Your brief", t:"Your turn 2: rewrite a dense report",
       prompt:"Rewrite the library’s pilot report so each action is a verb with a clear character. Keep every finding and the recommendation. Use the Check tool to find nouns made from verbs (the lab calls them Heavy nouns), and free the ones that hide who does what.",
       text:"**Rewrite a dense report.**\n\nA library tried staying open later in the evenings. The report is correct, but it is slow to read: almost every action is a noun.\n\n**Your task:** rewrite the report in **80 to 150 words**.\n\n**Keep:**\n- what the pilot was, where and when\n- who used the study rooms more, and how full they were\n- what users liked, and what some users didn’t like\n- what the project team recommends\n\n**Steps:**\n1. Open the **Check** tool and look at the nouns made from verbs (the lab calls them **Heavy nouns**).\n2. For each sentence, ask: who are the characters, and what do they do?\n3. Rewrite with characters as subjects and actions as verbs.\n4. Split any sentence that is still very long.\n\nYou can keep a few nouns if they name a thing, such as *the pilot* or *the board*.",
       rubric:["Every finding and the recommendation are still there","Each sentence says who does what","I changed at least five hidden verbs into real verbs","I kept nouns only where they name a thing or link back","My version is shorter than the original report"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"# Evening Hours Pilot: What We Found\n\nIn the spring, the Westbrook branch library stayed open later in the evenings as a pilot. Students and working adults used the study rooms much more than before. After 7 p.m., staff often saw that every room was full.\n\nWe asked users to fill out a short questionnaire at the front desk. Most said they were very happy to have quiet space. But some were unhappy that we cut children’s programs to make the new schedule possible.\n\nWe recommend that the board look at the staffing costs and possible new funding, and then decide whether to continue the pilot.", label:"Model answer to Your turn 2"},
      {list:[
        "The model has about 105 words instead of about 160, and keeps every finding.",
        "Hidden verbs became verbs. *Implementation* became *stayed open*, *utilization* became *used*, and *observation* became *saw*. *Distribution* became *asked … to fill out*, and *expression of dissatisfaction* became *were unhappy*. *Recommendation* became *recommend*, and *consideration* became *look at*.",
        "The characters are clear: *the library*, *students and working adults*, *staff*, *we*, *the board*.",
        "Some nouns stayed on purpose: *the pilot*, *the questionnaire*, *the staffing costs*. They name things."
      ]}
    ]},
    {h:"Hidden verbs in real life", body:[
      {h:"Your turn 3"},
      "Collect hidden verbs from real texts around you this week. Look at a bill, a letter from an office, a website, a work email you received or the small print on a ticket.",
      {ol:[
        "Find **five** phrases with a hidden verb, such as *make a booking* or *the provision of*.",
        "Copy each phrase into your notes (only the phrase, without names or private details).",
        "Write a version with a strong verb next to it.",
        "Choose **one** that you would keep as a noun, and write why."
      ]},
      "What many people find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What many people find in Your turn 3.**",
      {list:[
        "Banks, phone companies and offices often write *make a payment* (pay), *provide confirmation* (confirm), *upon receipt of* (when we receive) and *in the event of* (if).",
        "Tickets and signs often have *no admittance* (you can’t enter) or *the use of phones is prohibited* (don’t use your phone).",
        "Websites often say *for the purpose of improving* (to improve) and *we are in the process of updating* (we are updating).",
        "Nouns that many people keep: *payment* in “Payment is due on the 1st” and *booking* in a heading such as “Your booking.” Both name a thing."
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Weak verb + noun: “make a decision”","One strong verb: “decide”"],["“There is a need for us to …”","“We need to …”"],["“resulted in,” “was due to” between two nouns","Show the link with because, so, after, since"],["Turning every noun into a verb","Keep a noun that names a thing or links back"],["Freeing the verb but forgetting the character","Ask who does it, and make them the subject"]]}
    ]},
    {h:"Key words", body:[
      {terms:["hidden-verb","weak-verb","hew-nominalization"]},
      "Read more: the Purdue OWL page [Conciseness](https://owl.purdue.edu/owl/general_writing/academic_writing/conciseness/index.html) has more lists of wordy phrases and their short versions."
    ]}
   ],
   try:[
    {id:"w1u2-l3-x1", after:0, type:"match", q:"Match each noun to the verb hidden inside it.", pairs:[
      ["approval","approve","*-al* turns the verb into a noun."],
      ["failure","fail","*-ure* turns the verb into a noun."],
      ["assistance","help (assist)","*Assistance* comes from *assist*; *help* is the everyday word."],
      ["agreement","agree","*-ment* turns the verb into a noun."],
      ["availability","be available","It comes from the adjective *available*."]
    ]},
    {id:"w1u2-l3-x2", after:0, type:"spot", q:"Tap the three nouns that hide an action.", ask:"hides an action", parts:[
      "“", {t:"Completion", flag:true, why:"*Completion* hides *complete*."}, " of the ", {t:"survey", flag:false, why:"A survey is a thing here: the form people fill out."}, " and ", {t:"submission", flag:true, why:"*Submission* hides *submit*."}, " of the ", {t:"results", flag:false, why:"The results are a thing."}, " require the ", {t:"approval", flag:true, why:"*Approval* hides *approve*."}, " of the ", {t:"manager", flag:false, why:"The manager is a character, a person."}, ".”"
    ]},
    {id:"w1u2-l3-x3", after:1, type:"match", q:"Match each weak phrase to one strong verb.", pairs:[
      ["give consideration to","consider","The meaning is in *consideration*; *give* adds nothing."],
      ["carry out an inspection of","inspect","*Carry out* is a weak verb that holds the noun."],
      ["have a discussion about","discuss","One verb does the job of four words."],
      ["reach an agreement","agree","*Reach* only holds the noun *agreement*."],
      ["make a payment","pay","One verb is shorter and clearer."]
    ]},
    {id:"w1u2-l3-x4", after:1, type:"mcq", q:"Which rewrite of “There is a requirement for all visitors to sign in at the front desk” is best for a sign at the door?", options:[
      {t:"“Signing in at the front desk is a requirement for all visitors.”", why:"The action is still a noun, *signing in*, and *requirement* is a second hidden verb."},
      {t:"“A visitor sign-in requirement exists at the front desk.”", why:"Three nouns in a row and no doer."},
      {t:"“There is a need for visitors to perform a sign-in.”", why:"Still *there is*, and *perform a sign-in* is a weak verb + noun."},
      {t:"“Visitors: please sign in at the front desk.”", ok:true, why:"The character (the visitor) is addressed directly, and *sign in* is the verb."}
    ]},
    {id:"w1u2-l3-x5", after:2, type:"mcq", q:"“The delay in delivery was due to a shortage of drivers.” Which rewrite shows the link between the two actions most clearly?", options:[
      {t:"“Delivery delays were caused by a driver shortage.”", why:"It still joins two nouns with a passive verb, and it has no character."},
      {t:"“A shortage of drivers resulted in a delay in delivery.”", why:"The same two nouns, joined by *resulted in*."},
      {t:"“We were late because we didn’t have enough drivers.”", ok:true, why:"Characters (*we*), actions as verbs, and *because* shows the cause."},
      {t:"“There was a delay due to a shortage.”", why:"It is shorter, but it loses who was short of what."}
    ]},
    {id:"w1u2-l3-x6", after:5, type:"mcq", q:"In which sentence is the **noun** the better choice?", options:[
      {t:"“We will make a decision about the date soon.”", why:"Nothing is gained: “We will decide on the date soon.”"},
      {t:"“The members voted to sell the old van. This decision was not easy.”", ok:true, why:"*This decision* links back to the vote and makes it the subject of the next sentence."},
      {t:"“Please provide confirmation of your attendance.”", why:"Two hidden verbs: “Please confirm that you will come.”"},
      {t:"“The team carried out an analysis of the data.”", why:"“The team analyzed the data” is shorter and just as clear."}
    ]},
    {id:"w1u2-l3-x7", after:5, type:"sort", q:"Should you keep the noun, or turn it back into a verb?", buckets:["Keep the noun","Turn it into a verb"], items:[
      {t:"“Your **payment** is due on the 1st of each month.”", b:0, why:"*Payment* names the thing that is due."},
      {t:"“We would like to make a **request** for more chairs.”", b:1, why:"“We would like to ask for more chairs.”"},
      {t:"Heading on a web page: “**Opening hours**”", b:0, why:"Short noun headings are easy to scan."},
      {t:"“The **reduction** of noise is an aim of the new rules.”", b:1, why:"“The new rules aim to reduce noise.”"},
      {t:"“Send your job **application** by May 3.”", b:0, why:"A job application is the usual name of a document."}
    ]},
    {id:"w1u2-l3-x8", after:5, type:"mcq", q:"The Writing Lab’s Check tool marks *registration* as a heavy noun in “The registration desk is next to the main entrance.” What should you do?", options:[
      {t:"Change it to a verb, because the tool marked it", why:"The tool only finds possible hidden verbs. You decide."},
      {t:"Delete the sentence, because it has a heavy noun", why:"The sentence is clear. There is nothing to fix."},
      {t:"Keep it: *the registration desk* is the name of a place", ok:true, why:"Nobody is registering in this sentence. The noun is the usual name, and the clearest word."},
      {t:"Replace it with “the desk where people register themselves”", why:"That is longer, and it changes a name that people know."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Free the verbs in one real message", how:["Before you send your next email or form, look for -tion, -ment and -ance words, and for make, give, have, provide and carry out.","Free the hidden verbs that hide who does what.","Don’t paste private or work-confidential text into online tools."]},
     {t:"Make a personal list", how:["Write down the five hidden verbs you use most often.","Next to each, write your strong verb. Keep the list where you write."]},
     {t:"Reflect", how:["Which weak verbs do I use most: make, give, have or provide?","When did I keep a noun on purpose?"]}
   ], proof:"Five sentences with freed verbs, a rewritten library report in the Writing Lab, and a list of five hidden verbs from real texts."},
   read:[{book:"fplg", where:"Section III.a.1.iii “Avoid hidden verbs” and Section III.a.2.i “Don’t turn verbs into nouns”", note:"Short lists of hidden verbs with their plain versions."},{book:"purdueowl", where:"“Conciseness” (General Writing › Academic Writing)", note:"Optional. Lists of wordy phrases, including weak verbs with nouns."}]
  },
  /* ===================== LESSON 4 · Sentence length and variety ===================== */
  {id:"w1u2-l4", title:"Sentence length and variety", minutes:70,
   hook:{q:"A writing guide says: “Try to split up sentences that are over 25 words long.” Does that mean every sentence should be short?", options:["Yes: the shorter, the better","Yes: about ten words each","No: a mix of lengths reads best"], answer:2,
     reveal:"**No.** The advice is from the UK government’s guide *Writing to GOV.UK standards*. It is good advice about **long** sentences, which are hard to follow. But a text made only of short sentences sounds choppy and hides how ideas connect. Clear writers keep most sentences fairly short and mix the lengths. This lesson shows you how to split, how to join, and how to check the mix."},
   goals:[
     "Split long sentences, with the main idea first",
     "Join choppy sentences with words that show how ideas connect",
     "Mix sentence lengths and check the mix on a chart",
     "Explain what a readability score measures and what it can’t see"
   ],
   learn:[
    {h:"Why long sentences are hard", body:[
      {lead:"A reader holds the start of a sentence in mind until the end makes sense of it."},
      "In a short sentence, that is easy. In a long one, the reader has to keep many parts in mind at once: who, what, when, why, unless. When the sentence ends, they may have to read it again.",
      "The Federal Plain Language Guidelines say “Write short sentences” (Section III.b.1). The UK government’s guide gives a number: “Try to split up sentences that are over 25 words long.” Both say the same thing in practice: **one main idea per sentence**.",
      {ex:"Before (54 words): “Because of the large number of requests that we have received from parents over the last few months, and to make the drop-off area safer, the school will close the front gate to cars from 8:15 to 8:45 each morning, starting on Monday, March 2, so please use the side entrance on Birch Street.”\n\nAfter: “From Monday, March 2, the front gate will be closed to cars from 8:15 to 8:45 each morning. Please use the side entrance on Birch Street. Many parents asked for this change, and it will make the drop-off area safer.”", label:"Before and after"},
      "The After version has three sentences, and each does one job: the change, what to do, and why. It also puts the **main idea first**. In the Before version, parents had to read 25 words of reasons before they learned what was happening."
    ]},
    {h:"How to split a long sentence", body:[
      "Long sentences usually have joints where you can split them. Look for:",
      {list:[
        "**and, but, so** joining two complete ideas",
        "**which** or **who** adding a new fact about something",
        "a **semicolon** (;) or a dash joining two ideas",
        "a long **because**, **although** or **if** part at the start"
      ]},
      "Then rewrite so each sentence has one main idea. Keep the linking words that show logic (*so*, *because*, *but*), or the reader loses the connection.",
      {h:"Main idea first"},
      "The Federal Plain Language Guidelines also say “Place the main idea before exceptions and conditions” (Section III.b.4). Readers want to know the rule, then the exceptions.",
      {ex:"Before: “Unless you registered online before the event or you are under 18, you must bring photo ID.”\nAfter: “Please bring photo ID. You don’t need it if you registered online or are under 18.”", label:"Before and after"},
    ]},
    {h:"No double negatives", body:[
      "The Federal Plain Language Guidelines also say: “Avoid double negatives and exceptions to exceptions” (Section III.b.3). Two negatives make the reader stop and work out the meaning.",
      {ex:"Before: “It is not uncommon for the 7:40 bus to not arrive on time.”\nAfter: “The 7:40 bus is often late.”", label:"Before and after"}
    ]},
    {h:"Too short is a problem too", body:[
      "A text made only of short sentences is **[[choppy-writing|choppy]]**. Each sentence is clear, but the reader has to guess how they connect, and the text sounds like a list.",
      {ex:"Choppy: “The festival starts at noon. It is in Central Park. There will be food stalls. There will be music. Entry is free. You need a ticket for the concert.”\n\nJoined: “The festival starts at noon in Central Park, with food stalls and music. Entry is free, but you need a ticket for the evening concert.”", label:"Before and after"},
      "To join sentences, use words that show the link:",
      {table:[["Link","Words"],["Adding","and, also, with"],["Contrast","but, although, while"],["Cause and result","because, so, since"],["Time","when, after, before, until"],["Extra fact about a noun","who, which, where"]]},
      "Writing teachers call joining with *and, but, so* **coordination**. They call joining with *because, when, although* **subordination**. The How English Works lesson {{coordination-subordination-english}} explains the grammar and the commas."
    ]},
    {h:"Variety: a mix of lengths", body:[
      "Clear writing is not all short sentences. It is mostly short and medium sentences, with a few longer ones and a few very short ones. The mix is called **[[sentence-variety|sentence variety]]**.",
      "Here are two versions of the same paragraph. The chart shows how long each sentence is.",
      {ex:"Passage A: “The community kitchen opens every Saturday morning and serves a hot meal to anyone who comes. Volunteers start cooking at eight o’clock and they usually prepare enough food for about sixty people. The meal is free for everyone but visitors can leave a small donation in a box. Most of the food comes from local farms and stores that give away what they cannot sell. New volunteers are always welcome and they do not need any experience in a kitchen before they start.”\n\nPassage B: “Every Saturday morning, the community kitchen serves a hot meal to anyone who comes. Volunteers start cooking at eight and usually make enough for about sixty people, using food that local farms and stores can’t sell. The meal is free. Visitors can leave a donation in the box by the door, but nobody has to. New volunteers are always welcome. You don’t need any kitchen experience: just bring an apron.”", label:"Two versions"},
      {fig:'<svg viewBox="0 0 340 324"><text x="8" y="16" font-weight="bold">Passage A: all about the same</text><text class="s" x="22" y="39" text-anchor="middle">1</text><rect class="d-lup" x="36" y="28" width="128" height="14" rx="2" stroke-width="1.5"/><text class="s" x="170" y="39">16</text><text class="s" x="22" y="59" text-anchor="middle">2</text><rect class="d-lup" x="36" y="48" width="128" height="14" rx="2" stroke-width="1.5"/><text class="s" x="170" y="59">16</text><text class="s" x="22" y="79" text-anchor="middle">3</text><rect class="d-lup" x="36" y="68" width="128" height="14" rx="2" stroke-width="1.5"/><text class="s" x="170" y="79">16</text><text class="s" x="22" y="99" text-anchor="middle">4</text><rect class="d-lup" x="36" y="88" width="136" height="14" rx="2" stroke-width="1.5"/><text class="s" x="178" y="99">17</text><text class="s" x="22" y="119" text-anchor="middle">5</text><rect class="d-lup" x="36" y="108" width="144" height="14" rx="2" stroke-width="1.5"/><text class="s" x="186" y="119">18</text><text x="8" y="150" font-weight="bold">Passage B: a mix</text><text class="s" x="22" y="173" text-anchor="middle">1</text><rect class="d-lup" x="36" y="162" width="112" height="14" rx="2" stroke-width="1.5"/><text class="s" x="154" y="173">14</text><text class="s" x="22" y="193" text-anchor="middle">2</text><rect class="d-lup" x="36" y="182" width="176" height="14" rx="2" stroke-width="1.5"/><text class="s" x="218" y="193">22</text><text class="s" x="22" y="213" text-anchor="middle">3</text><rect class="d-lup" x="36" y="202" width="32" height="14" rx="2" stroke-width="1.5"/><text class="s" x="74" y="213">4</text><text class="s" x="22" y="233" text-anchor="middle">4</text><rect class="d-lup" x="36" y="222" width="120" height="14" rx="2" stroke-width="1.5"/><text class="s" x="162" y="233">15</text><text class="s" x="22" y="253" text-anchor="middle">5</text><rect class="d-lup" x="36" y="242" width="40" height="14" rx="2" stroke-width="1.5"/><text class="s" x="82" y="253">5</text><text class="s" x="22" y="273" text-anchor="middle">6</text><rect class="d-lup" x="36" y="262" width="80" height="14" rx="2" stroke-width="1.5"/><text class="s" x="122" y="273">10</text><path class="d-rose" d="M236 24 V128 M236 158 V282" stroke-width="2" stroke-dasharray="4 3"/><text class="s" x="236" y="298" text-anchor="middle">25 words</text><text class="s" x="170" y="316" text-anchor="middle">One bar per sentence; numbers are word counts.</text></svg>', alt:"Bar chart. Passage A has five sentences of 16, 16, 16, 17 and 18 words, all about the same length. Passage B has six sentences of 14, 22, 4, 15, 5 and 10 words. A dashed line marks 25 words; no bar reaches it.", cap:"Passage A is all the same length. Passage B mixes lengths, and its short sentences stand out."},
      "Passage A isn’t wrong, but every sentence has the same shape, so nothing stands out. In Passage B, the short sentences, *The meal is free* and *New volunteers are always welcome*, carry the most important news. A short sentence after longer ones gets attention.",
      {h:"Vary the openings too"},
      "If every sentence starts with *The* or *I*, the text sounds flat. Start some with a time (*Every Saturday morning*), a place, a link word, or a short phrase.",
      {tip:"You may start a sentence with *And* or *But*. The rule that you can’t is a school myth. Careful writers have done it for centuries, and modern usage guides accept it. Use it now and then, for a link the reader should notice."}
    ]},
    {h:"Readability scores and their limits", body:[
      "Many tools give your text a **[[readability-formula|readability score]]**. The best-known formulas come from the work of Rudolf Flesch. His **Reading Ease** score appeared in 1948. The **Flesch–Kincaid Grade Level**, from a 1975 report for the US Navy by J. Peter Kincaid and colleagues, turns the result into a US school grade.",
      {ex:"Flesch–Kincaid Grade Level =\n0.39 × (words ÷ sentences)\n+ 11.8 × (syllables ÷ words)\n− 15.59", label:"The formula", mono:true},
      "Look at what goes in: **sentence length** and **word length** (in syllables). Nothing else. A formula can’t see whether the words are in a sensible order, whether the main idea comes first, whether a term is explained, whether the layout helps, or whether the text is true.",
      {list:[
        "“Sun the hot is.” gets the same score as “The sun is hot.”",
        "A short text full of jargon can score as “easy.”",
        "Cutting words just to improve the score can make a text harder: the links between ideas disappear."
      ]},
      "The 1975 formula was fitted on 531 Navy enlisted personnel reading Navy training texts, not on the readers you write for. In 2000, the usability expert Janice Redish argued that formulas ignore the reader, the content and the layout. In her view, testing with real readers tells you much more.",
      {key:"A readability score is a rough flag for long sentences and long words. It is not a measure of clarity."},
      "The Writing Lab’s Check tool shows a grade estimate with this warning. Use it to find your longest sentences, then judge each one yourself."
    ]},
    {h:"Split and reorder", body:[
      {h:"Your turn 1"},
      "On paper or in your notes, split each long sentence into two or three. Put the main idea first.",
      {ol:[
        "“If you have booked a table for more than six people, which you can do on our website or by phone, we ask that you arrive no more than 15 minutes late, because after that we may give your table to other guests who are waiting.”",
        "“The pharmacy, which moved last month from Hill Street to the new health center next to the train station, is now open until 8 p.m. on weekdays, and prescriptions can also be collected on Saturday mornings.”"
      ]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. “For groups of more than six, please arrive no more than 15 minutes late. After that, we may give your table to other guests who are waiting. You can book a group table on our website or by phone.”\n\n2. “The pharmacy is now open until 8 p.m. on weekdays. You can also collect prescriptions on Saturday mornings. The pharmacy moved last month from Hill Street to the new health center next to the train station.”", label:"Model answers to Your turn 1"},
      "In both, the main news comes first. The background fact (how to book, where the pharmacy moved) comes last, in its own sentence. In sentence 2, *prescriptions can be collected* also became active, with *you* as the subject."
    ]},
    {h:"Join the choppy sentences", body:[
      {h:"Your turn 2"},
      "Join these choppy sentences into a paragraph of three or four sentences. Use link words from this lesson to show how the ideas connect.",
      {ex:"Our street is having a cleanup day. It is on Saturday. It starts at 9 a.m. We will meet at the bus stop. Bring gloves. We have bags. We have tools. Children are welcome. They must come with an adult. We will finish at noon. There will be lunch.", label:"The sentences to join"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Our street is having a cleanup day on Saturday, from 9 a.m. until noon. We will meet at the bus stop. Please bring gloves, but we have bags and tools for everyone. Children are welcome if they come with an adult, and we will all have lunch together when we finish.", label:"Model answer to Your turn 2"},
      {list:[
        "Eleven choppy sentences became four, with lengths of 14, 7, 11 and 19 words.",
        "The links are now visible: *but* (contrast), *if* (condition), *and* (adding), *when* (time).",
        "*We will meet at the bus stop* stays short. It is the fact people need most on the day."
      ]}
    ]},
    {h:"Check your mix", body:[
      {h:"Your turn 3"},
      "Write a new text in the Writing Lab, then look at your sentence lengths on the chart in the **Check** tool.",
      {lab:"write", tool:"check", task:"w1u2-l4-s1", words:[150,220], textLabel:"Your brief", t:"Your turn 3: check your mix",
       prompt:"Write 150 to 220 words that tell a newcomer how to get somewhere or do something in a place you know: a market, a station, a sports center, a park. Then open the Check tool, look at the sentence-length chart, and revise until the lengths are mixed and no sentence is over 25 words without a reason.",
       text:"**Check your mix.**\n\nWrite **150 to 220 words** for a newcomer. Explain how to get somewhere or do something in a place you know, for example:\n- how to buy a ticket and find the right platform at a station\n- how to shop at a busy market\n- how to join a class at a sports center\n\nYou can invent the place.\n\n**Then:**\n1. Open the **Check** tool and look at the **sentence-length chart**.\n2. Split any sentence over 25 words, unless you have a reason to keep it.\n3. If many bars are the same length, join two short sentences or split a medium one.\n4. Put your most important tip in a short sentence.\n5. Look at the grade estimate, and remember what it can’t see.",
       rubric:["No sentence is over 25 words, or I can explain why it is longer","My chart shows a mix of short, medium and longer sentences","Each sentence has one main idea, with the main idea first","My most important tip is in a short sentence","I used link words such as because, but, so and when","Not every sentence starts the same way"]},
      "What to look for is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What to look for in your chart.**",
      {list:[
        "**A tall bar** (the lab marks sentences of 25 words or more): read that sentence aloud. If you run out of breath or lose the thread, split it.",
        "**A flat row** (all bars about the same): join two short sentences that belong together, or split one into a long and a short sentence.",
        "**Many very short bars in a row:** the text may be choppy. Add link words.",
        "**Your key tip:** find its bar. Is it short, and is it near the start or the end of a paragraph?"
      ]},
      {ex:"To buy a ticket at Central Station, use the green machines on the left of the main hall. They take cards and cash, and you can switch the screen to six languages. Choose your stop, then the number of people. Keep your ticket. You need it to open the gate at the end of your trip, not only at the start. Platforms 1 to 4 are upstairs; platforms 5 to 9 are down the ramp past the café.", label:"Part of a model answer"},
      "This model’s sentences have 18, 14, 8, 3, 18 and 17 words. The shortest sentence, *Keep your ticket*, is the tip most visitors forget."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["One long sentence that does three jobs","One main idea per sentence"],["Conditions and exceptions before the main idea","Main idea first, then the conditions"],["Only short sentences","Join some with because, but, so, when"],["Every sentence the same length","Mix short, medium and a few longer ones"],["Chasing a better readability score","Use the score as a flag; judge clarity yourself"]]}
    ]},
    {h:"Key words", body:[
      {terms:["sentence-variety","choppy-writing","readability-formula"]},
      "Read more: *Writing for Success*, section 7.1 “Sentence Variety,” has more ways to vary how sentences start."
    ]}
   ],
   try:[
    {id:"w1u2-l4-x1", after:0, type:"mcq", q:"A sentence in your draft has 38 words and three main ideas. What should you usually do?", options:[
      {t:"Keep it, but add more commas so readers can pause", why:"Commas don’t reduce what the reader has to hold in mind."},
      {t:"Cut it down to 25 words, even if you lose one of the ideas", why:"The goal is clarity, not a number. Keep the ideas and split them."},
      {t:"Use longer words so it has fewer words in total", why:"Longer words make a sentence harder, not easier."},
      {t:"Split it into sentences with one main idea each", ok:true, why:"One main idea per sentence is easier to follow."}
    ]},
    {id:"w1u2-l4-x2", after:1, type:"mcq", q:"Which version puts the **main idea first**?", options:[
      {t:"“If it is raining, or if fewer than ten people sign up, the picnic moves to the hall.”", why:"Two conditions come before the main news."},
      {t:"“The picnic is on Sunday at noon in Elm Park. If it rains, we will meet in the hall.”", ok:true, why:"The main news (when and where) comes first; the exception follows."},
      {t:"“Unless it rains, which it may, the picnic is in Elm Park on Sunday at noon.”", why:"The exception comes first, with an extra comment."},
      {t:"“In case of rain, which is possible, the hall will be used for the picnic instead.”", why:"This gives only the exception, and the main news is missing."}
    ]},
    {id:"w1u2-l4-x3", after:2, type:"mcq", q:"What does “It is not unusual for the store to not have bread after 4 p.m.” mean?", options:[
      {t:"The store often has no bread after 4 p.m.", ok:true, why:"*Not unusual* means *often*, and *not have bread* means it has none. Two negatives make the reader work this out."},
      {t:"The store always has bread after 4 p.m.", why:"The two negatives don’t cancel out into *always*."},
      {t:"The store rarely runs out of bread", why:"It says the opposite: running out is common."},
      {t:"The store closes at 4 p.m.", why:"The sentence doesn’t say when the store closes."}
    ]},
    {id:"w1u2-l4-x4", after:3, type:"mcq", q:"Join: “The library is closed on Monday. The book drop is open.” Which link word shows the right connection?", options:[
      {t:"because", why:"The book drop isn’t open *because* the library is closed."},
      {t:"so", why:"*So* shows a result, but one fact doesn’t cause the other."},
      {t:"but", ok:true, why:"The two facts contrast: closed, but you can still return books."},
      {t:"when", why:"*When* shows time; the contrast is the point here."}
    ]},
    {id:"w1u2-l4-x5", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="83" y="16" text-anchor="middle" font-weight="bold">C</text><rect class="d-lup" x="8" y="28" width="60" height="14" rx="2" stroke-width="1.5"/><text class="s" x="73" y="39">12</text><rect class="d-lup" x="8" y="48" width="55" height="14" rx="2" stroke-width="1.5"/><text class="s" x="68" y="59">11</text><rect class="d-lup" x="8" y="68" width="60" height="14" rx="2" stroke-width="1.5"/><text class="s" x="73" y="79">12</text><rect class="d-lup" x="8" y="88" width="65" height="14" rx="2" stroke-width="1.5"/><text class="s" x="78" y="99">13</text><rect class="d-lup" x="8" y="108" width="60" height="14" rx="2" stroke-width="1.5"/><text class="s" x="73" y="119">12</text><text x="253" y="16" text-anchor="middle" font-weight="bold">D</text><rect class="d-lup" x="178" y="28" width="100" height="14" rx="2" stroke-width="1.5"/><text class="s" x="283" y="39">20</text><rect class="d-lup" x="178" y="48" width="30" height="14" rx="2" stroke-width="1.5"/><text class="s" x="213" y="59">6</text><rect class="d-lup" x="178" y="68" width="70" height="14" rx="2" stroke-width="1.5"/><text class="s" x="253" y="79">14</text><rect class="d-lup" x="178" y="88" width="45" height="14" rx="2" stroke-width="1.5"/><text class="s" x="228" y="99">9</text><rect class="d-lup" x="178" y="108" width="120" height="14" rx="2" stroke-width="1.5"/><text class="s" x="303" y="119">24</text><text class="s" x="170" y="144" text-anchor="middle">Sentence lengths in words</text></svg>', alt:"Two bar charts of sentence lengths. C: 12, 11, 12, 13 and 12 words. D: 20, 6, 14, 9 and 24 words.", q:"The charts show the sentence lengths of two paragraphs. Which statement is true?", options:[
      {t:"C has more variety, because its sentences are all short", why:"Short isn’t the same as varied. C’s bars are all about the same."},
      {t:"D has more variety, and none of its sentences is over 25 words", ok:true, why:"D mixes 6 to 24 words, and its longest sentence is under 25."},
      {t:"C is choppy, because it has a sentence over 25 words", why:"C’s longest sentence has 13 words."},
      {t:"Both have the same variety", why:"C ranges from 11 to 13 words; D from 6 to 24."}
    ]},
    {id:"w1u2-l4-x6", after:4, type:"mcq", q:"Daniel’s teacher once told him never to start a sentence with *But*. What does this lesson say?", options:[
      {t:"The teacher was right: it is always a grammar error", why:"It is not an error. Careful writers have done it for centuries."},
      {t:"It is only allowed in text messages and chats", why:"It appears in books, news and official writing too."},
      {t:"You should start most of your sentences with *But*", why:"Variety matters: any opening used too often sounds flat."},
      {t:"It is fine now and then, to show a contrast clearly", ok:true, why:"The rule is a school myth. Use *But* at the start for a contrast the reader should notice."}
    ]},
    {id:"w1u2-l4-x7", after:5, type:"sort", q:"Can a readability formula such as Flesch–Kincaid see it?", buckets:["The formula counts it","The formula can’t see it"], items:[
      {t:"How many words each sentence has", b:0, why:"Words per sentence is one of the two inputs."},
      {t:"How many syllables the words have", b:0, why:"Syllables per word is the other input."},
      {t:"Whether the main idea comes first", b:1, why:"The formula doesn’t know which idea is the main one."},
      {t:"Whether a technical term is explained", b:1, why:"A short, unexplained term can score as easy."},
      {t:"Whether the words are in a sensible order", b:1, why:"“Sun the hot is” scores the same as “The sun is hot.”"},
      {t:"Whether the text is true", b:1, why:"A formula counts; it can’t check facts."}
    ]},
    {id:"w1u2-l4-x8", after:5, type:"mcq", q:"Two notices get the same grade level score. Notice X puts the date in the first line. Notice Y hides the date in the last paragraph. What does this show?", options:[
      {t:"The two notices are equally clear", why:"Readers will find the date much faster in X."},
      {t:"The formula is broken and gives random numbers for every text", why:"It works as designed; it only measures sentence and word length."},
      {t:"A readability score can’t see order or what the reader needs", ok:true, why:"The formula counts lengths. It knows nothing about where the date is."},
      {t:"Notice Y should use shorter words to beat X", why:"Shorter words won’t move the date to where readers look."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find your longest sentence", how:["Take something you wrote recently: an email, a report, a post.","Find the longest sentence. Count its words.","If it is over 25 words, split it. Put the main idea first.","Don’t paste private or work-confidential text into online tools."]},
     {t:"Look at a text you like", how:["Choose a short article or story that you enjoy reading.","Count the words in ten sentences in a row. How mixed are the lengths? Where are the short ones?"]},
     {t:"Reflect", how:["Do I tend to write long sentences, or choppy ones?","Where did a short sentence do important work?"]}
   ], proof:"Two split sentences, a joined paragraph, and a text in the Writing Lab with a mixed sentence-length chart."},
   read:[{book:"wfs", where:"Chapter 7, sections 7.1 “Sentence Variety” and 7.2 “Coordination and Subordination”", note:"Ways to vary and join sentences, with exercises."},{book:"fplg", where:"Section III.b “Sentences,” parts 1, 3 and 4", note:"Write short sentences; avoid double negatives; place the main idea before exceptions and conditions."}]
  },
  /* ===================== LESSON 5 · Rhythm, emphasis and sentences read aloud ===================== */
  {id:"w1u2-l5", title:"Rhythm, emphasis and sentences read aloud", minutes:75,
   hook:{q:"In most English sentences, where do readers and listeners expect the most important new information?", options:["At the very start","Near the end","In the middle"], answer:1,
     reveal:"**Near the end.** English usually moves from what the reader already knows to what is new, and the voice naturally stresses the end of a sentence. Grammar books call this **end focus**. If you put your news at the end, readers notice it. If you end with a weak phrase, the news gets lost. This lesson uses that idea, then shows you how to write sentences people hear, and how reading aloud finds problems."},
   goals:[
     "Put the most important new information at the end of a sentence",
     "Start sentences with what the reader already knows",
     "Use parallel structure for lists and pairs",
     "Write sentences that work when people hear them",
     "Rewrite the starting letter again and compare it with your first version"
   ],
   learn:[
    {h:"The strong end", body:[
      {lead:"The end of a sentence is where readers expect the point."},
      "In speech, English puts its main stress near the end of a sentence. Readers “hear” the same pattern in their heads. Grammar books call this **[[hew-end-focus|end focus]]**. So the end of a sentence is the best place for the news, the surprise or the thing you want remembered.",
      {fig:'<svg viewBox="0 0 340 190"><path class="d-gold" d="M8 92 L300 44 L300 140 Z" stroke-width="1.5"/><text x="20" y="90">known</text><text x="226" y="96" font-weight="bold">new, important</text><text class="s" x="8" y="168">start: link to what</text><text class="s" x="8" y="184">the reader knows</text><text class="s" x="332" y="168" text-anchor="end">end: news and</text><text class="s" x="332" y="184" text-anchor="end">emphasis</text><text class="s" x="170" y="20" text-anchor="middle">The weight of a sentence grows toward the end.</text></svg>', alt:"A wedge shape that is thin on the left and wide on the right. The thin end is labeled known; the wide end is labeled new, important. Below, the left says start: link to what the reader knows; the right says end: news and emphasis.", cap:"Start light, end strong."},
      {ex:"Weak end: “We have chosen Ana for the job, after a long discussion.”\nStrong end: “After a long discussion, we have given the job to Ana.”\n\nWeak end: “The deadline is Friday, as far as I know.”\nStrong end: “As far as I know, the deadline is Friday.”", label:"Before and after"},
      "In both pairs, the strong version moves the extra phrase to the front. In the first pair, *the job* also moves, so each sentence ends on the news: *Ana*, *Friday*.",
      {tip:"Watch for sentences that end with *etc.*, *and so on*, *if that makes sense*, *in my opinion* or *at this point in time*. Move these phrases or cut them, and end on something that matters."}
    ]},
    {h:"Known first, new last", body:[
      "The start of a sentence has a job too: it links to what the reader already knows, often to the end of the last sentence. That way each sentence passes the reader to the next. Grammar books call this order **[[hew-given-information|given and new information]]**.",
      {ex:"Hard to follow: “The garden has a new pond. Frogs arrived in the pond in May. A local student is studying the frogs’ eggs. Our newsletter will report her results.”\n\nKnown first: “The garden has a new pond. In May, frogs arrived in it. Their eggs are now being studied by a local student. She will report her results in our newsletter.”", label:"Before and after"},
      "In the second version, each sentence starts with something the reader has just met: *in May … it* (the pond), *their eggs* (the frogs), *she* (the student). Then it ends with something new. Notice that the third sentence uses a **passive**, so it can start with the eggs. That is the “receiver is the topic” reason from lesson 2.",
      "Unit 4 (paragraphs and flow) builds on this idea. For the grammar, see {{information-structure-english}}."
    ]},
    {h:"Parallel structure", body:[
      "When a sentence has a list or a pair, give every item the same grammatical shape: all *-ing* forms, all nouns, all *to* + verb. This is called **[[parallel-structure|parallel structure]]**. It is easier to read and has a clear rhythm.",
      {ex:"Not parallel: “The job involves answering phones, to greet visitors and the scheduling of meetings.”\nParallel: “The job involves answering phones, greeting visitors and scheduling meetings.”\n\nNot parallel: “Please arrive early, and phones should be switched off.”\nParallel: “Please arrive early and switch off your phone.”", label:"Before and after"},
      "Parallel structure also helps lists with bullet points. If one bullet starts with a verb, start them all with a verb.",
      {h:"Two more myths"},
      {list:[
        "**“Never end a sentence with a preposition.”** “What are you worried about?” is natural English. “About what are you worried?” is not better.",
        "**“Never split an infinitive.”** “To quickly check the list” is fine. Move the word only if the sentence sounds better without the split."
      ]},
      "Most modern usage guides, including Merriam-Webster’s, treat both “rules” as myths. Choose the order that sounds natural and puts the important word at the end."
    ]},
    {h:"Writing for the ear", body:[
      "Some sentences are heard, not read: announcements, voicemail greetings, a toast, instructions read to a group, a video script. A listener can’t look back. If they miss a word, it is gone. The Public Speaking track calls this **[[oral-style|oral style]]** ({{writing-for-the-ear}}).",
      {list:[
        "**Keep sentences short**, with one idea each.",
        "**Say what is coming:** “Two changes today.”",
        "**Put the key fact at the end**, and repeat it at the close.",
        "**Say numbers clearly** and not too many: “platforms 5 to 9,” not “platforms 5, 6, 7, 8 and 9.”",
        "**Avoid** parentheses, abbreviations and long lists, which work on paper but not out loud."
      ]},
      {ex:"Written for the eye: “Due to escalator maintenance, which is expected to last until approximately 3 p.m., passengers for platforms 5–9 are requested to use the stairs or the elevator located at the far end of the hall.”\n\nWritten for the ear: “Attention, please. The escalators to platforms 5 to 9 are closed until 3 p.m. Please use the stairs or the elevator at the far end of the hall. Again: for platforms 5 to 9, use the stairs or the elevator at the far end of the hall.”", label:"Before and after"},
      "The version for the ear is longer, and that is right. Short sentences and the repeated key fact give listeners a second chance. The Public Speaking units on planning and stories (such as {{writing-for-the-ear}}) go further."
    ]},
    {h:"Read your draft aloud", body:[
      "Reading aloud helps every kind of writing, including texts that nobody will hear. When you read aloud:",
      {list:[
        "you **stumble** where a sentence is tangled or the grammar has gone wrong;",
        "you **run out of breath** in sentences that are too long;",
        "you **hear** repeated words and flat rhythm that your eyes skipped."
      ]},
      "Read slowly, out loud, and mark each place where you stop or hesitate. The Writing Lab’s **Read aloud** tool can read your text to you in the browser’s voice. It highlights each sentence as it goes, so you can hear your text as a stranger would.",
      {h:"Your turn 1"},
      {lab:"write", tool:"aloud", task:"w1u2-l5-s1", words:[60,110], textLabel:"Your brief", t:"Your turn 1: an announcement for the ear",
       prompt:"Write a 60 to 110 word announcement that someone will read aloud: at a community event, on a train or bus, or as a voicemail greeting for a small business. Then use Read aloud to listen to it, and revise until a listener could repeat the key fact.",
       text:"**An announcement for the ear.**\n\nChoose one:\n- an announcement at a community event (for example, a change of room or time)\n- a message on a bus or train (for example, a stop that is closed)\n- a voicemail greeting for a small business (opening hours, how to leave a message)\n\n**Write 60 to 110 words** to be read aloud.\n\n**Then:**\n1. Open **Read aloud** and listen at normal speed. (If Play does nothing, your device may have no voice: read your text aloud yourself, slowly.)\n2. Mark any place where you lost track, or where a number or name was hard to catch.\n3. Revise: shorter sentences, the key fact at the end, and the key fact again at the close.\n4. Listen once more.\n\nInvent all details. Don’t use real phone numbers, names or addresses.",
       rubric:["Each sentence has one idea","I said what was coming before the details","The key fact comes at the end of a sentence and again at the close","Numbers are few and easy to hear","There are no parentheses or abbreviations","I listened to my text aloud and revised at least once"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Good evening, everyone. One quick change before we start. Tonight’s cooking class has moved to a different room. It is no longer in the main hall. It is now in Room 4, upstairs. Take the stairs next to the front desk. Room 4 is the first door on the left. The class still starts at seven. So once more: tonight’s class is in Room 4, upstairs.", label:"Model answer to Your turn 1"},
      {list:[
        "The first two sentences tell listeners a change is coming.",
        "Each sentence has one idea, and none is longer than 10 words.",
        "The key fact, *Room 4, upstairs*, ends a sentence twice: in the middle and at the close.",
        "There is only one other number: *seven*, the start time."
      ]}
    ]},
    {h:"Fix the endings and the lists", body:[
      {h:"Your turn 2"},
      "Rewrite each sentence on paper or in your notes. For 1 and 2, end on the important part. For 3 and 4, make the list parallel.",
      {ol:[
        "“The winner of this year’s photo prize is Tomás Herrera, I am happy to say.”",
        "“Your appointment is at 10:30 on Monday, if I remember the calendar correctly.”",
        "“Volunteers will set up tables, the decoration of the hall, and to welcome guests.”",
        "“Our new app lets you book a room, payment by card, and you can cancel online.”"
      ]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. “I am happy to say that the winner of this year’s photo prize is Tomás Herrera.”\n2. “If I remember the calendar correctly, your appointment is at 10:30 on Monday.” (Better still: check the calendar, and cut the doubt.)\n3. “Volunteers will set up tables, decorate the hall and welcome guests.”\n4. “With our new app, you can book a room, pay by card and cancel online.”", label:"Model answers to Your turn 2"},
      "In 1 and 2, the news moved to the end: the winner’s name, the time. In 3 and 4, every item in the list is now a verb, so the sentences have a clear rhythm."
    ]},
    {h:"Putting it together", body:[
      "You have now met six questions you can ask about any sentence. Use them as a checklist when you revise.",
      {ol:[
        "**Characters and actions:** Is the main character the subject, and the main action the verb? (lesson 1)",
        "**Close together:** Is the subject close to its verb? (lesson 1)",
        "**Active or passive:** Is each passive there for a reason? (lesson 2)",
        "**Hidden verbs:** Did I free the verbs that hide who does what? (lesson 3)",
        "**Length and variety:** One main idea per sentence, main idea first, and a mix of lengths? (lesson 4)",
        "**Strong ends:** Does each sentence end on what matters? Does it sound right aloud? (lesson 5)"
      ]},
      {h:"Your turn 3"},
      "Now rewrite the renewal letter from lesson 1 again, from the start. Don’t look at your first version until you finish.",
      {lab:"write", tool:"draft", task:"w1u2-l1-s0-after", start:"letter-official", words:[50,130], textLabel:"Your brief", t:"Final task: rewrite the stiff letter again",
       prompt:"Rewrite the pool’s renewal letter again, using the six questions from this unit. Keep every fact: what is due, the fee, the deadline, what happens if a member is late, how to renew, and who to ask. When you finish, tap ☆ Save a version, then tap ⇄ Before and after to compare with your first rewrite.",
       text:"**Final task: rewrite the letter again.**\n\nThis is the same letter as in lesson 1. Rewrite it from the start, without looking at your first version.\n\n**Keep every fact:** the membership is due for renewal; members send the renewal form and pay the yearly fee ($120) before March 31; members who are late fill out a new application and pay a $25 joining fee as well as the yearly fee; members can renew online, by mail or at the front desk; questions go to the membership office.\n\n**Use the six questions:**\n1. Characters as subjects, actions as verbs\n2. Subjects close to their verbs\n3. A passive only for a reason\n4. No hidden verbs that hide who does what\n5. One main idea per sentence, main idea first, mixed lengths\n6. Strong ends; read it aloud\n\nWhen you finish, tap **☆ Save a version**. Then tap **⇄ Before and after** at the top of the task: it shows your first rewrite beside this one (“Both texts”), then “Changes marked.”",
       rubric:["Every fact from the letter is in my version","The deadline and the fee are in the first two sentences","Each sentence says who does what, and every passive has a reason","No sentence is over 25 words","I read my version aloud and fixed what I stumbled on","I compared it with my first rewrite using ⇄ Before and after"]},
      "Compare the two versions when you finish. The questions are in the next part."
    ]},
    {h:"Compare your two versions", body:[
      "Tap **⇄ Before and after** at the top of the task to see your first and second rewrites side by side, and answer these questions in your notes:",
      {list:[
        "**First line:** What does a member learn from the first line of each version?",
        "**Characters:** Who is the subject of most sentences in each? Members, the form, *you*, *we*?",
        "**Passives and hidden verbs:** How many are left in each? Did you keep any on purpose?",
        "**Length:** How many words does each version have? What is the longest sentence in each?",
        "**Aloud:** Which version is easier to read aloud?",
        "**Biggest change:** What is the single biggest difference, and why did you make it?"
      ]},
      "If your first version was already clear, that’s fine. You can now explain *why* it works, which helps you do it again. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"# Renew your pool membership before March 31\n\nDear Member,\n\nPlease renew your yearly membership of the Riverside Community Pool before March 31. To keep using the pool without a break, send us the renewal form and pay the $120 yearly fee before that date. You can renew online, by mail or at the front desk.\n\nIf you don’t renew in time, you will need to fill out a new application. You will then pay a $25 joining fee as well as the yearly fee.\n\nQuestions? Please contact the membership office.\n\nThe Membership Office\nRiverside Community Pool", label:"A model rewrite"},
      "Compare it with your own rewrites. What the model does is in the next part."
    ]},
    {h:"Why the model works", body:[
      {list:[
        "**The title says the news:** what to do and by when. A member who reads only the title knows the most important fact.",
        "**Characters are subjects:** *you*, the member, in every request. In the original, *members shall submit* and *renewal can be completed* kept the reader at a distance.",
        "**Hidden verbs are freed:** *renewal* became *renew*, *the continuation of uninterrupted access* became *keep using the pool without a break*, and *remit payment* became *pay*. *The renewal form* stays: it is the name of a thing.",
        "**Stiff words are gone:** *prior to* became *before*, *the aforementioned date* became *in time*, and *Should you have any questions, do not hesitate to contact* became *Questions? Please contact*.",
        "**96 words instead of 119**, and the longest sentence has 22 words instead of 34."
      ]},
      "**What many people notice:** the first rewrite kept the original order and many of its official words. The second puts the deadline and the fee first and speaks to the member as *you*. Many people also kept fewer passives the second time, and could explain each one they kept."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Ending on a weak phrase: “…, as far as I know.”","Move it to the front, and end on the news"],["Mixing -ing forms, nouns and to + verb in a list","Give every item the same shape"],["Reading a written text aloud to listeners as it is","Rewrite for the ear: short, signposted, key fact repeated"],["Only reading silently when you check","Read aloud, or let the lab read it to you"],["Treating “no preposition at the end” as a rule","Choose the natural order"]]}
    ]},
    {h:"Key words", body:[
      {terms:["sentence-rhythm","hew-end-focus","parallel-structure","oral-style"]},
      "**Looking ahead.** Unit 3 moves from sentences to words: precise and vague words, plain words and jargon, tone, and showing instead of telling."
    ]}
   ],
   try:[
    {id:"w1u2-l5-x1", after:0, type:"mcq", q:"Which sentence ends on the important news?", options:[
      {t:"“The new opening time is 8 a.m., starting next week, just so you know.”", why:"It ends on *just so you know*, a weak phrase."},
      {t:"“8 a.m. is when the store will open next week, which is new.”", why:"It ends on *which is new*, and the time comes first with no link."},
      {t:"“Starting next week, the store will open at 8 a.m.”", ok:true, why:"It ends on the news: the new time."},
      {t:"“The store will open at 8 a.m. next week, more or less.”", why:"*More or less* weakens the end and makes the time sound unsure."}
    ]},
    {id:"w1u2-l5-x2", after:0, type:"mcq", q:"Improve the ending of “Please send your forms to Lin by Tuesday, if possible.” What is the best rewrite?", options:[
      {t:"“If possible, please send your forms to Lin by Tuesday.”", ok:true, why:"The sentence now ends on the deadline."},
      {t:"“Please send your forms, if possible, to Lin by Tuesday.”", why:"It is better, but *if possible* now separates the verb from its object."},
      {t:"“Tuesday is the day by which forms should go to Lin, if possible.”", why:"It is longer, passive in feeling, and it still ends weakly."},
      {t:"“Please send your forms to Lin by Tuesday, if possible, thanks.”", why:"The weak phrase is still at the end, with another one added."}
    ]},
    {id:"w1u2-l5-x3", after:1, type:"order", q:"Put the sentences in an order where each one starts with something the reader already knows.", items:[
      {t:"Our town has a new bike-share program.", why:"It introduces the topic."},
      {t:"The program has 200 bikes at 20 stations.", why:"It starts with *the program*, from sentence 1."},
      {t:"Each station is near a bus stop.", why:"It starts with *each station*, from sentence 2."},
      {t:"The bus stops also have machines that sell day passes for the bikes.", why:"It starts with *the bus stops*, from sentence 3."}
    ]},
    {id:"w1u2-l5-x4", after:2, type:"mcq", q:"Which sentence uses **parallel structure**?", options:[
      {t:"“In this course you will learn to plan, drafting and how to revise.”", why:"*To plan*, *drafting* and *how to revise* have three different shapes."},
      {t:"“In this course you will learn planning, to draft and revision.”", why:"It mixes an *-ing* form, a *to* form and a noun, so it is not parallel."},
      {t:"“In this course you will learn how to plan, draft and revise.”", ok:true, why:"*Plan*, *draft* and *revise* are all verbs after *how to*."},
      {t:"“In this course, planning and to draft are learned, and revising.”", why:"Mixed forms, and the sentence ends weakly."}
    ]},
    {id:"w1u2-l5-x5", after:2, type:"mcq", q:"Sofia writes, “Which bus should I get on?” Her friend says she must never end a sentence with a preposition. Who is right?", options:[
      {t:"Her friend: “On which bus should I get?” is correct, and the other is wrong", why:"The rewrite is grammatical but stiff. Ending with a preposition is not an error."},
      {t:"Sofia: ending with a preposition is natural English", ok:true, why:"The “rule” is a myth. Sofia’s sentence is natural and clear."},
      {t:"Neither: the sentence needs a different verb", why:"*Get on* is the natural verb for a bus."},
      {t:"Both: either order is equally natural", why:"Both are grammatical, but the version that ends with *on* is far more natural."}
    ]},
    {id:"w1u2-l5-x6", after:3, type:"sort", q:"For a message that people will **hear**, is each choice helpful or hard for listeners?", buckets:["Helpful for listeners","Hard for listeners"], items:[
      {t:"“Two changes today.” before the details", b:0, why:"Listeners know what to listen for."},
      {t:"Repeating the key fact at the end", b:0, why:"A second chance for anyone who missed it."},
      {t:"A list of seven numbers in one sentence", b:1, why:"Listeners can’t hold seven numbers."},
      {t:"“Please see the information (in parentheses) below.”", b:1, why:"Parentheses and “below” only work on paper."},
      {t:"Short sentences with one idea each", b:0, why:"Each idea arrives on its own."},
      {t:"Abbreviations such as “approx.” and “ASAP”", b:1, why:"They are hard to say and hard to hear."}
    ]},
    {id:"w1u2-l5-x7", after:3, type:"mcq", q:"Which voicemail greeting is best for callers to **hear**?", options:[
      {t:"“Hi, you’ve reached Marisol’s Bakery. We’re open 7 to 3, Tuesday to Sunday. Please leave your name and number, and we’ll call you back today.”", ok:true, why:"Short sentences, one idea each, and few numbers."},
      {t:"“Marisol’s Bakery (open Tue–Sun, 7–3, closed Mon) – please leave msg w/ name + no. & we will return your call ASAP.”", why:"Parentheses, dashes and abbreviations don’t work when spoken."},
      {t:"“Thank you for calling. Due to the high volume of calls, which we receive daily, your call cannot be taken at this time, but a callback may be arranged.”", why:"It is long, passive and vague: callers learn nothing useful."}
    ]},
    {id:"w1u2-l5-x8", after:4, type:"mcq", q:"Why does reading a draft aloud help, even when nobody will hear it?", options:[
      {t:"Hearing each word aloud checks your spelling for you", why:"Many spelling mistakes sound the same as the right word."},
      {t:"It cuts the extra words from your text by itself", why:"Reading aloud cuts nothing. You still have to decide what to change."},
      {t:"It works only for poems, speeches and other texts people hear", why:"It helps emails, reports and notices too."},
      {t:"You stumble on tangled sentences and long ones", ok:true, why:"Your voice finds problems that your eyes skip."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Read one real message aloud before you send it", how:["Before you send an important email or message, read it aloud once.","Mark each place where you stumble, and fix it.","Check the last words of your key sentences: do they carry the news?"]},
     {t:"Rewrite one notice for the ear", how:["Find a notice or sign near you: at home, at work, in a store or a station.","Rewrite it as a short announcement that someone could read aloud.","Don’t copy names, phone numbers or private details."]},
     {t:"Reflect", how:["Compare your two rewrites of the renewal letter. What changed most in how I write sentences?","Which of the six questions will I use most?"]}
   ], proof:"An announcement for the ear, four fixed sentences, and a second rewrite of the renewal letter compared with your first."},
   read:[{book:"wfs", where:"Chapter 7, section 7.3 “Parallelism”", note:"How to make lists and pairs parallel, with practice."},{book:"fplg", where:"Section III.b.5 “Place words carefully”", note:"Where words go in a sentence, and how their place changes the meaning."}]
  },
  ],
  cpBank:[
   {id:"w1u2-cp01", lesson:"w1u2-l1", level:2, q:"“The completion of the project by the design team happened in March.” Who is the character, and what is the action?", options:[
     {t:"The design team; complete", ok:true, why:"The team did the completing. *Completion* hides the verb."},
     {t:"The project; happen", why:"The project didn’t act, and *happened* carries no real meaning."},
     {t:"March; complete", why:"March is a time, not a character."},
     {t:"The completion; design", why:"*Completion* is the hidden action, and *design* names the team."}
   ]},
   {id:"w1u2-cp02", lesson:"w1u2-l1", level:2, q:"Which sentence keeps the subject closest to its verb?", options:[
     {t:"“The van, which we bought last year from a farmer who was retiring, needs new tires.”", why:"Eleven words separate *van* from *needs*."},
     {t:"“The van needs new tires. We bought it last year from a farmer who was retiring.”", ok:true, why:"*Van* and *needs* are side by side, and the extra fact has its own sentence."},
     {t:"“The van, bought last year from a retiring farmer, needs new tires.”", why:"It is shorter, but a phrase still comes between *van* and *needs*."},
     {t:"“New tires are needed by the van we bought from a farmer.”", why:"Passive, and the van is no longer the subject."}
   ]},
   {id:"w1u2-cp03", lesson:"w1u2-l1", level:3, q:"A short web page about a gym says: “Classes are booked online. Lockers can be used for free. Towels are provided by staff. Members must bring a padlock.” How can you make it easier to read?", options:[
     {t:"Make every sentence passive, so they all match", why:"They would match, but nobody would act in any of them."},
     {t:"Add more detail about the gym’s history", why:"That adds length but doesn’t help the reader act."},
     {t:"Turn the sentences into one long sentence joined by commas and *and*", why:"That makes one long sentence with four ideas."},
     {t:"Make the reader the main character: “You can book classes online …”", ok:true, why:"One main character, *you*, as the subject of most sentences."}
   ]},
   {id:"w1u2-cp04", lesson:"w1u2-l2", level:1, q:"Which sentence is **passive**?", options:[
     {t:"“The volunteers painted the fence.”", why:"Active: the volunteers did it."},
     {t:"“The fence was painted on Sunday.”", ok:true, why:"*Was* + *painted*, with the fence as the receiver."},
     {t:"“The fence was white.”", why:"*White* describes the fence; it is not a passive."},
     {t:"“The volunteers were tired.”", why:"*Tired* describes the volunteers here."}
   ]},
   {id:"w1u2-cp05", lesson:"w1u2-l2", level:2, q:"In which sentence is the passive a good choice?", options:[
     {t:"“Your order was sent to the wrong address by our team.”", why:"The writer knows the doer and should say “We sent your order to the wrong address.”"},
     {t:"“The report was written by me last night.”", why:"“I wrote the report last night” is shorter and clearer."},
     {t:"“This temple was built in the 12th century.”", ok:true, why:"Who built it is unknown or doesn’t matter here, and the temple is the topic."},
     {t:"“The tickets should be bought by you before Friday.”", why:"The reader is the doer: “Please buy your tickets before Friday.”"}
   ]},
   {id:"w1u2-cp06", lesson:"w1u2-l2", level:3, q:"A manager’s email says: “It has been decided that overtime will no longer be paid.” Why might staff be unhappy with this sentence, apart from the news?", options:[
     {t:"It is grammatically wrong because it has no real subject", why:"It is correct English."},
     {t:"It hides who decided, so nobody seems responsible", ok:true, why:"The passive leaves out the doer. Staff can’t tell who to ask."},
     {t:"It is too short to be polite", why:"Length isn’t the problem; the missing doer is."},
     {t:"It uses the future tense", why:"The problem is the hidden decision-maker, not the tense."}
   ]},
   {id:"w1u2-cp07", lesson:"w1u2-l3", level:2, q:"Which is the best plain version of “We will conduct a review of your application”?", options:[
     {t:"“We will review your application.”", ok:true, why:"*Conduct a review of* becomes one verb, *review*."},
     {t:"“A review of your application will be conducted.”", why:"The verb is still hidden, and now the sentence is passive."},
     {t:"“Your application will undergo a review process.”", why:"It is longer, and the doer is gone."},
     {t:"“We will make a review of your application.”", why:"*Make a review* is still a weak verb + noun."}
   ]},
   {id:"w1u2-cp08", lesson:"w1u2-l3", level:3, q:"“The council voted to close the pool. This decision upset many families.” Should *decision* become a verb?", options:[
     {t:"Yes: hidden verbs are always wrong", why:"Not always. Here the noun does a useful job."},
     {t:"Yes: write “This deciding upset many families”", why:"That is awkward and less clear."},
     {t:"No: the noun is a heading, so it must stay", why:"It isn’t a heading. It stays for a different reason."},
     {t:"No: it links back to the vote and acts as a character", ok:true, why:"The noun sums up known information and starts the next sentence."}
   ]},
   {id:"w1u2-cp09", lesson:"w1u2-l4", level:2, q:"Which revision puts the **main idea before the conditions**?", options:[
     {t:"“If you are over 65 or have a disability, and if you live in the city, you can ride the bus for free.”", why:"Three conditions come before the main idea."},
     {t:"“Bus rides are free for some people, depending on certain conditions.”", why:"The conditions are now too vague to use."},
     {t:"“You can ride the bus for free if you live in the city and are over 65 or have a disability.”", ok:true, why:"The main idea, free bus rides, comes first."},
     {t:"“Living in the city, being over 65 or having a disability can mean free buses.”", why:"The conditions are still first, and the main idea is unclear."}
   ]},
   {id:"w1u2-cp10", lesson:"w1u2-l4", level:2, q:"A text scores as “very easy” on a readability formula. What do you know for sure?", options:[
     {t:"Its sentences and words are fairly short", ok:true, why:"That is all the formula measures."},
     {t:"Every reader will understand it quickly and easily", why:"The formula knows nothing about the readers."},
     {t:"Its main idea comes first", why:"The formula can’t see order."},
     {t:"Its facts are correct", why:"A formula can’t check facts."}
   ]},
   {id:"w1u2-cp11", lesson:"w1u2-l5", level:2, q:"Which sentence ends on the important news?", options:[
     {t:"“The exam room has changed to Room 12, for everyone’s information.”", why:"It ends on a weak phrase."},
     {t:"“For everyone’s information, the exam is now in Room 12.”", ok:true, why:"It ends on *Room 12*, the news."},
     {t:"“Room 12 is where the exam will be, which is a change.”", why:"It ends on *which is a change*."},
     {t:"“The exam is in Room 12 now, I think.”", why:"*I think* weakens the end."}
   ]},
   {id:"w1u2-cp12", lesson:"w1u2-l5", level:3, q:"You must read a fire-drill notice aloud to a room of 40 people. Which change helps listeners most?", options:[
     {t:"Add a table of exits and times", why:"Listeners can’t see a table."},
     {t:"Use the abbreviations from the written notice to save time", why:"Abbreviations are hard to hear."},
     {t:"Read faster, so people don’t get bored", why:"Speed makes key facts easier to miss."},
     {t:"Use short sentences and repeat where to meet at the end", ok:true, why:"Short sentences and a repeated key fact give listeners a second chance."}
   ]}
  ],
  codex:[
   {id:"characters-and-actions", title:"Characters and actions: who does what", aka:["characters as subjects","actions as verbs","subject–verb distance","clear sentences"], tags:["writing","sentences","plain language"],
    summary:"Clear sentences make the main characters their subjects and the main actions their verbs, and keep each subject close to its verb.",
    levels:{
     starter:[
      "Most sentences tell a small story: someone or something does something. The doers are the sentence’s **characters**, and what they do are its **actions**.",
      "Readers understand a sentence fastest when the main character is the **subject** and the main action is the **verb**. “The committee approved the budget” is quicker to read than “The approval of the budget took place,” which hides the action in a noun and leaves out the doer.",
      "Characters are often people or groups (you, we, the council, the nurse), but things and ideas can be characters too, when they act: “The storm closed the school.”",
      {key:"Make the main characters subjects and the main actions verbs."}
     ],
     builder:[
      "To revise a heavy sentence, work in four steps:",
      {ol:["Find the subject and the verb.","Find the characters, including missing ones.","Find the actions, including those hidden in nouns such as *decision* or *approval*.","Rewrite with characters as subjects and actions as verbs."]},
      "A quick test: read the first six or seven words. If you don’t yet know who acts and what they do, the sentence probably hides its story.",
      "Keep the **subject close to its verb**. A long phrase between them makes the reader wait. The Federal Plain Language Guidelines say “Keep subject, verb, and object close together” (Section III.b.2). Move the long phrase to the end, or give it its own sentence.",
      "In a short passage, keep one **main character** as the subject from sentence to sentence. In instructions and notices, that character is often the reader, *you*."
     ],
     pro:[
      "The idea of characters and actions is closely linked to the American writing teacher Joseph M. Williams, whose book *Style* teaches clarity through it. It also matches the plain-language advice to prefer active verbs, avoid hidden verbs and address readers as *you* (Federal Plain Language Guidelines, Sections III.a.1–2).",
      "The principle is a tool, not a rule. Sometimes the best subject is not a doer: in a paragraph about a building, “The library was enlarged in 1985” keeps the topic as the subject. Sometimes the main character is an abstract idea that a field discusses as an agent, such as *inflation* or *the immune system*. The test is whether readers can tell who or what does what.",
      "Missing characters are worth noticing as a reader too. Official letters, apologies and reports sometimes leave out the doer, by accident or on purpose. Asking “who did this?” is part of reading critically.",
      "Long noun phrases as subjects (“The failure of the department to complete the review of the policy …”) are the most common sign of trouble. Break them up by asking who failed, who completes, who reviews."
     ]
    },
    related:["active-or-passive","hidden-verbs","sentence-length-rhythm"],
    read:[{book:"fplg", where:"Section III.b.2 “Keep subject, verb, and object close together”"},{book:"twe2", where:"Section 2.4 “The Importance of Verbs”"}],
    sources:[{t:"Federal Plain Language Guidelines (PLAIN, 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Digital.gov: Plain language guide series", url:"https://digital.gov/guides/plain-language"}],
    checked:"2026-12"},
   {id:"active-or-passive", title:"Active or passive: choosing on purpose", aka:["active voice","passive voice","when to use the passive","agentless passive"], tags:["writing","sentences","plain language","grammar"],
    summary:"How to spot the passive, why plain-language guides prefer the active, and when the passive is the better choice.",
    levels:{
     starter:[
      "In an **active** sentence, the doer is the subject: “The nurse checked the results.” In a **passive** sentence, the receiver is the subject, and the doer moves into a *by* phrase or disappears: “The results were checked (by the nurse).”",
      "A passive verb is a form of **be** (or **get**) plus a **past participle**: *is sent*, *was built*, *has been fixed*, *will be repaired*, *got stolen*. The passive works in every tense. It is not the same as the past tense.",
      "Not every *was* is passive. In “Amaru was hungry,” *hungry* describes Amaru. Test it: add “by someone.” If the sentence still makes sense, it is passive.",
      {key:"Prefer the active. Choose the passive when it fits."}
     ],
     builder:[
      "Plain-language guides prefer the active. The Federal Plain Language Guidelines begin their advice on verbs with “Use active voice” (Section III.a.1.i), and the UK government’s guide *Writing to GOV.UK standards* says the same. The active shows who does what, is usually shorter, and follows the order of events.",
      "The passive is the better choice when:",
      {list:["the doer is unknown: “My bike was stolen.”","the doer is obvious or unimportant: “The road will be repaved in May.”","the receiver is the topic of the passage: “The library opened in 1910. It was designed by a local architect.”","you want to sound less personal or less blaming: “Your payment was received after the due date.”","a field’s style expects it, as in some methods sections."]},
      "Writing tools, including the Writing Lab’s Check tool, mark *possible* passives by looking for *be* + a past participle. They guess. You decide."
     ],
     pro:[
      "The rule “never use the passive” is a myth. The passive helps information flow: it lets a writer keep the topic at the start of a sentence and put new information at the end, which is where English places its focus.",
      "The ethical risk is the **agentless passive** that hides responsibility: “Mistakes were made.” In apologies, complaints, policies and news, ask whether the reader needs to know who acted. If they do, name the doer.",
      "Science writing has long used the passive in methods sections (“The samples were heated”), but many journals and style guides now accept the active with *we*. Follow the guide of the journal or organization you write for.",
      "Watch for passives with *it*: “It is recommended that …,” “It is felt that ….” They hide both the doer and the opinion holder. “We recommend …” or “The committee thinks …” is clearer and more honest."
     ]
    },
    related:["characters-and-actions","hidden-verbs","passive-voice-english","agentless-passive-responsibility"],
    read:[{book:"fplg", where:"Section III.a.1.i “Use active voice”"},{book:"twe2", where:"Section 2.4 “The Importance of Verbs”"}],
    sources:[{t:"Federal Plain Language Guidelines (PLAIN, 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Nature: How to write your paper (active voice, “we”)", url:"https://www.nature.com/nature-research/for-authors/write"},{t:"GOV.UK: Writing to GOV.UK standards, clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"}],
    checked:"2026-12"},
   {id:"hidden-verbs", title:"Hidden verbs: turning nouns back into verbs", aka:["nominalizations","smothered verbs","noun style","wordy phrases"], tags:["writing","sentences","plain language","concise writing"],
    summary:"How to find actions hidden in nouns, replace weak verb + noun pairs with one strong verb, and when to keep the noun.",
    levels:{
     starter:[
      "Many actions can be a verb or a noun: *decide* or *decision*, *pay* or *payment*, *fail* or *failure*. When a writer uses the noun, the action becomes a thing, and the sentence needs a weak verb to hold it: *make a decision*, *make a payment*.",
      "These are **hidden verbs**. You can often spot them by their endings: *-tion, -sion, -ment, -ance, -ence, -al, -ure*. Some have the same form as the verb: *review, change, use, delay*.",
      "Free the verb: “We will make a decision” → “We will decide.” “Please give consideration to” → “Please consider.”",
      {key:"Free a hidden verb when it hides who does what."}
     ],
     builder:[
      "The Federal Plain Language Guidelines say “Avoid hidden verbs” (Section III.a.1.iii) and “Don’t turn verbs into nouns” (Section III.a.2.i). Common weak verbs that hold hidden verbs: *make, give, have, take, carry out, conduct, provide, perform, be*.",
      {table:[["Weak verb + noun","Strong verb"],["carry out an inspection of","inspect"],["provide assistance to","help"],["conduct a review of","review"],["reach an agreement","agree"],["be in compliance with","follow"]]},
      "Watch *there is* and *it is* openings, and links such as *resulted in, led to, was due to* between two nouns. Rewrite with a character and a verb, and show the link with *because, so, after* or *since*: “The delay was due to a shortage of drivers” → “We delivered late because we didn’t have enough drivers.”"
     ],
     pro:[
      "Keep the noun when it does a job:",
      {list:["it names a thing people talk about: “The election is on Sunday.”","it links back and becomes the next character: “The board voted to close the branch. This decision saved $40,000.”","it is the usual term: a tax return, a job application","it is a heading or label: “Opening hours”"]},
      "Academic and legal writing use many nominalizations because they discuss processes and ideas as things. Even there, a chain of three or four nouns with no character (“the implementation of the evaluation of the policy”) is hard to read.",
      "Grammar books call a noun made from a verb or adjective a **nominalization**. Adjectives become nouns too: *available → availability*, *aware → awareness*. “The availability of rooms is limited” means “Few rooms are available.”",
      "Text-check tools find nominalizations by their endings, so they also mark nouns that were never actions in the sentence, such as *registration* in “The registration desk is upstairs.” Judge each one."
     ]
    },
    related:["characters-and-actions","active-or-passive","noun-phrases-nominalisation","concise-writing"],
    read:[{book:"fplg", where:"Section III.a.1.iii “Avoid hidden verbs” and III.a.2.i “Don’t turn verbs into nouns”"},{book:"purdueowl", where:"“Conciseness” (General Writing › Academic Writing)"}],
    sources:[{t:"Federal Plain Language Guidelines (PLAIN, 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Purdue OWL: Conciseness", url:"https://owl.purdue.edu/owl/general_writing/academic_writing/conciseness/index.html"}],
    checked:"2026-12"},
   {id:"sentence-length-rhythm", title:"Sentence length, variety and rhythm", aka:["long sentences","choppy sentences","sentence variety","end focus","readability formulas","writing for the ear"], tags:["writing","sentences","plain language","readability"],
    summary:"One main idea per sentence, a mix of lengths, strong ends, and what readability scores can and can’t tell you.",
    levels:{
     starter:[
      "A reader holds the start of a sentence in mind until the end makes sense of it. Long sentences make that hard. The UK government’s guide says: “Try to split up sentences that are over 25 words long.”",
      "But a text made only of short sentences is **choppy**: it hides how ideas connect. Clear writing uses mostly short and medium sentences, with a few longer and a few very short ones. That mix is **sentence variety**.",
      "The end of a sentence is where readers expect the news. Put the important word last: “After a long discussion, we chose Ana.”",
      {key:"One main idea per sentence, a mix of lengths, and a strong end."}
     ],
     builder:[
      "To split a long sentence, look for joints: *and, but, so*; *which, who*; semicolons; a long *because* or *if* part. Put the main idea first and the conditions after (Federal Plain Language Guidelines, Section III.b.4). Avoid double negatives (III.b.3).",
      "To join choppy sentences, use words that show the link: *and, also* (adding); *but, although* (contrast); *because, so* (cause and result); *when, after, until* (time); *who, which, where* (an extra fact).",
      "Start sentences with what the reader knows and end with what is new. Use **parallel structure** in lists: *answering phones, greeting visitors and scheduling meetings*.",
      "For texts people **hear**, write short sentences, say what is coming, keep numbers few, avoid parentheses and abbreviations, and repeat the key fact at the end. Reading any draft aloud finds tangled and overlong sentences."
     ],
     pro:[
      "**Readability formulas** estimate difficulty from sentence length and word length only. Rudolf Flesch published the Reading Ease formula in 1948 (*Journal of Applied Psychology* 32(3)). The Flesch–Kincaid Grade Level comes from a 1975 US Navy report by Kincaid, Fishburne, Rogers and Chissom:",
      {ex:"Grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59", mono:true},
      "The 1975 formula was fitted on 531 Navy enlisted personnel reading Navy training passages. Formulas can’t see meaning, order, layout, the reader’s background or whether the text is true, and software counts syllables differently. Janice Redish (2000) argued that formulas ignore readers, content and layout, and that testing with real users is better.",
      "Use a score as a flag for long sentences and long words, not as a measure of clarity. Cutting words to improve a score can remove the links that readers need.",
      "Two school “rules” are myths: you may start a sentence with *And* or *But*, and end one with a preposition (“What are you worried about?”)."
     ]
    },
    related:["characters-and-actions","writing-for-the-ear","coordination-subordination-english","information-structure-english"],
    read:[{book:"wfs", where:"Chapter 7, sections 7.1 “Sentence Variety,” 7.2 “Coordination and Subordination” and 7.3 “Parallelism”"},{book:"fplg", where:"Section III.b “Sentences”"}],
    sources:[{t:"Merriam-Webster: Can a sentence start with “and”?", url:"https://www.merriam-webster.com/grammar/words-to-not-begin-sentences-with"},{t:"Merriam-Webster: To boldly split infinitives", url:"https://www.merriam-webster.com/wordplay/to-boldly-split-infinitives"},{t:"NPR (2024): Merriam-Webster on ending a sentence with a preposition", url:"https://npr.org/2024/02/27/1233663125/grammar-preposition-sentence-rule-myth-merriam-webster-dictionary"},{t:"GOV.UK: Writing to GOV.UK standards, clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},{t:"Kincaid et al. (1975), Derivation of New Readability Formulas, DTIC report", url:"https://apps.dtic.mil/sti/pdfs/ADA006655.pdf"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"sentence-character", term:"Character (in a sentence)", def:"A person, group, thing or idea that acts in a sentence. Clear sentences usually make the main character the subject.", codex:"characters-and-actions"},
   {id:"sentence-action", term:"Action (in a sentence)", def:"What a character does. Clear sentences usually put the main action in the verb, not in a noun such as *decision* or *approval*.", codex:"characters-and-actions"},
   {id:"active-voice", term:"Active voice", def:"A sentence form in which the doer is the subject: “The nurse checked the results.” Plain-language guides prefer it because it shows who does what.", codex:"active-or-passive"},
   {id:"hidden-verb", term:"Hidden verb", def:"An action written as a noun, such as *decision* for *decide*, usually held by a weak verb: *make a decision*. The Federal Plain Language Guidelines use this name.", codex:"hidden-verbs"},
   {id:"weak-verb", term:"Weak verb (with a noun)", def:"A verb such as *make, give, have, carry out* or *provide* that carries little meaning and holds a hidden verb, as in *give consideration to* (consider).", codex:"hidden-verbs"},
   {id:"sentence-variety", term:"Sentence variety", def:"A mix of sentence lengths and openings in a text: mostly short and medium sentences, with some longer and some very short ones.", codex:"sentence-length-rhythm"},
   {id:"choppy-writing", term:"Choppy writing", def:"Many very short sentences in a row, with no words to show how the ideas connect. Each sentence is clear, but the text sounds like a list.", codex:"sentence-length-rhythm"},
   {id:"readability-formula", term:"Readability formula", def:"A calculation, such as Flesch–Kincaid, that estimates how hard a text is from sentence length and word length only. It can’t see meaning, order or layout.", codex:"sentence-length-rhythm"},
   {id:"sentence-rhythm", term:"Sentence rhythm", def:"The pattern of lengths, pauses and stresses a reader hears in a text. A mix of lengths and strong sentence ends give writing a clear rhythm.", codex:"sentence-length-rhythm"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"w1u2-q01", lesson:"w1u2-l1", level:1, q:"In this unit, what is a **character** in a sentence?", options:[
     {t:"The object that receives the action", why:"A character is a doer. The object is what the action happens to."},
     {t:"Any noun that comes before the verb", why:"A noun before the verb may not act at all, as in *The approval of the budget took place*."},
     {t:"Only a person who appears in a story, a novel or a film", why:"Groups, things and ideas can be characters too."},
     {t:"A person, group, thing or idea that acts", ok:true, why:"Characters are the doers in the sentence’s story."}
   ]},
   {id:"w1u2-q02", lesson:"w1u2-l1", level:1, q:"According to this lesson, where should the main action of a sentence usually go?", options:[
     {t:"In the verb", ok:true, why:"Actions read most clearly as verbs."},
     {t:"In a noun at the start", why:"An action in a noun, such as *approval*, is hidden."},
     {t:"In a phrase at the end", why:"The end is for news, but the action belongs in the verb."},
     {t:"In an adjective before the subject", why:"Adjectives describe; they don’t carry the main action."}
   ]},
   {id:"w1u2-q03", lesson:"w1u2-l1", level:2, q:"Which is the clearest version of “The organization of the trip was done by Aiyana”?", options:[
     {t:"“The trip’s organization was done by Aiyana.”", why:"The action is still a noun, and the sentence is still passive."},
     {t:"“Organizing the trip was what Aiyana did.”", why:"Roundabout: the subject is an action, not Aiyana."},
     {t:"“Aiyana organized the trip.”", ok:true, why:"Character as subject, action as verb."},
     {t:"“There was trip organization by Aiyana.”", why:"*There was* hides both the character and the action."}
   ]},
   {id:"w1u2-q04", lesson:"w1u2-l1", level:2, q:"“The tenants, who have lived in the building since it opened in 1998 and know every neighbor, are asking for a meeting.” What is the main problem?", options:[
     {t:"The subject and verb are far apart", ok:true, why:"Fifteen words separate *tenants* from *are asking*."},
     {t:"It is passive", why:"It is active: the tenants are asking."},
     {t:"The action is hidden in a noun", why:"*Are asking* is a real verb."},
     {t:"It has no character", why:"*The tenants* is a clear character."}
   ]},
   {id:"w1u2-q05", lesson:"w1u2-l1", level:2, q:"In the four-step method, what does step 2 often show?", options:[
     {t:"A spelling mistake", why:"The method looks at characters and actions, not spelling."},
     {t:"The number of syllables", why:"Syllables are not part of the method."},
     {t:"That the sentence is too short", why:"The method usually makes sentences shorter."},
     {t:"A missing character", ok:true, why:"Many heavy sentences leave out who acts."}
   ]},
   {id:"w1u2-q06", lesson:"w1u2-l1", level:3, q:"A notice reads: “A reduction in the hours of the swimming pool is necessary because of a shortage of lifeguards.” Who are the likely characters?", options:[
     {t:"The swimming pool and the hours", why:"These are things in the sentence, but neither acts."},
     {t:"The reduction and the shortage", why:"These are hidden actions, not characters."},
     {t:"The readers who swim at the pool, because the notice is written for them and they lose swimming time", why:"The readers are affected, but they don’t cause or decide anything."},
     {t:"The pool managers, who cut the hours, and the lifeguards they lack", ok:true, why:"“We have to cut the pool’s hours because we don’t have enough lifeguards.”"}
   ]},
   {id:"w1u2-q07", lesson:"w1u2-l1", level:3, q:"Which short passage keeps the **same main character** as the subject?", options:[
     {t:"“You can borrow up to ten books. You can keep them for three weeks. You can renew them online.”", ok:true, why:"Every sentence has *you* as the subject."},
     {t:"“Up to ten books can be borrowed. The loan period is three weeks. Online renewal is possible.”", why:"Three different subjects, and no person acts."},
     {t:"“Ten books is the limit. You keep them for three weeks. Renewals happen online.”", why:"The subject changes in every sentence."},
     {t:"“The library lends ten books. Three weeks is the loan time. Your renewal can be online.”", why:"The subjects jump from the library to time to renewal."}
   ]},
   {id:"w1u2-q08", lesson:"w1u2-l1", level:1, q:"Which of these can be a character in a sentence?", options:[
     {t:"Only people", why:"Groups, things and ideas can act too."},
     {t:"Only people and animals, because only living beings can really act", why:"“The storm closed the school”: a storm can be a character."},
     {t:"People, groups, things and ideas, when they act", ok:true, why:"Anything that does the action can be a character."},
     {t:"Only the word *you*", why:"*You* is a common character, but not the only one."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"w1u2-q09", lesson:"w1u2-l2", level:1, q:"What are the two parts of a passive verb?", options:[
     {t:"*have* + an *-ing* form", why:"That is not a passive form."},
     {t:"*will* + the base form of the verb, as in “will send”", why:"That is the future, which can be active."},
     {t:"*do* + the base verb", why:"That is a question or emphasis form."},
     {t:"*be* (or *get*) + a past participle", ok:true, why:"For example, *was built*, *got stolen*."}
   ]},
   {id:"w1u2-q10", lesson:"w1u2-l2", level:1, q:"Which statement is true?", options:[
     {t:"The passive is always in the past tense", why:"The passive works in every tense."},
     {t:"Careful writers never use the passive", why:"That is a myth."},
     {t:"Every sentence with *was* is passive", why:"In “She was tired,” *tired* is a description."},
     {t:"The passive can leave out the doer", ok:true, why:"“The road will be repaired” doesn’t say who repairs it."}
   ]},
   {id:"w1u2-q11", lesson:"w1u2-l2", level:2, q:"Use the “by someone” test. Which sentence is **not** passive?", options:[
     {t:"“The windows are cleaned every spring.”", why:"“… cleaned by someone” works: passive."},
     {t:"“The room was quiet.”", ok:true, why:"“The room was quiet by someone” makes no sense: *quiet* is a description."},
     {t:"“Your seat has been reserved.”", why:"“… reserved by someone” works: passive."},
     {t:"“The match was canceled.”", why:"“… canceled by someone” works: passive."}
   ]},
   {id:"w1u2-q12", lesson:"w1u2-l2", level:2, q:"Which reason for preferring the active does this lesson give?", options:[
     {t:"The active is more formal", why:"The active is often less formal; formality isn’t the reason."},
     {t:"The active is always more polite", why:"Politeness depends on the words, not the voice."},
     {t:"The active shows who does what", ok:true, why:"Readers learn who is responsible or who must act."},
     {t:"The passive is grammatically wrong", why:"The passive is correct English."}
   ]},
   {id:"w1u2-q13", lesson:"w1u2-l2", level:2, q:"A paragraph begins: “The Stone Bridge is the oldest bridge in the valley.” Which next sentence keeps the bridge as the topic?", options:[
     {t:"“Workers from three towns built it in 1890.”", why:"It is fine, but the paragraph’s topic is the bridge, and the workers are new and unnamed."},
     {t:"“It was built in 1890 by workers from three towns.”", ok:true, why:"The passive keeps the bridge (*it*) as the subject, so the topic stays in front."},
     {t:"“1890 was the year of its building.”", why:"The action is hidden in a noun."},
     {t:"“There was a building of it in 1890.”", why:"*There was* hides the action and the doer."}
   ]},
   {id:"w1u2-q14", lesson:"w1u2-l2", level:3, q:"A company writes: “Errors were made in your bill.” What would make it more honest?", options:[
     {t:"“Errors may have occurred in your bill.”", why:"It is even vaguer, and it still has no doer."},
     {t:"“Your bill contained some errors, which our team has now noticed and is looking into.”", why:"Nobody made the errors in this version; the team only noticed them."},
     {t:"“It is regretted that your bill had errors.”", why:"*It is regretted* hides who regrets."},
     {t:"“We made mistakes in your bill, and we have corrected them.”", ok:true, why:"It names the doer and says what they did about it."}
   ]},
   {id:"w1u2-q15", lesson:"w1u2-l2", level:2, q:"Which sentence is a **get-passive**?", options:[
     {t:"“Hamid got the tickets yesterday.”", why:"*Got* means *bought* or *received* here; it is active."},
     {t:"“Our car got scratched in the parking lot.”", ok:true, why:"*Got* + *scratched*: the car receives the action."},
     {t:"“Hamid gets up at six.”", why:"*Gets up* is an active phrasal verb."},
     {t:"“It’s getting late.”", why:"*Getting late* describes a change, with no receiver."}
   ]},
   {id:"w1u2-q16", lesson:"w1u2-l2", level:3, q:"A sign at a pool says: “Showers must be taken before swimming.” Who is the hidden doer, and what is a better sign?", options:[
     {t:"The staff; “Staff take showers before swimming.”", why:"The rule is for swimmers, not staff."},
     {t:"Nobody; the sign is fine as it is", why:"It works, but the reader is the doer, so speak to them."},
     {t:"The swimmers; “Please shower before you swim.”", ok:true, why:"The reader is the doer, so the active with *you* is clearer."},
     {t:"The pool; “The pool requires showers.”", why:"The pool doesn’t shower."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"w1u2-q17", lesson:"w1u2-l3", level:1, q:"Which word is a noun made from a verb?", options:[
     {t:"kitchen", why:"*Kitchen* is a noun, but it is not made from a verb."},
     {t:"arrival", ok:true, why:"*Arrival* comes from *arrive*."},
     {t:"mountain", why:"*Mountain* names a thing; no verb hides inside it."},
     {t:"library", why:"*Library* names a place, not an action."}
   ]},
   {id:"w1u2-q18", lesson:"w1u2-l3", level:1, q:"What is the strong verb in “provide assistance to”?", options:[
     {t:"provide", why:"*Provide* is the weak verb that holds the noun."},
     {t:"give", why:"*Give assistance* is still a weak verb + noun."},
     {t:"assistance", why:"That is the noun."},
     {t:"help", ok:true, why:"*Provide assistance to* means *help*."}
   ]},
   {id:"w1u2-q19", lesson:"w1u2-l3", level:2, q:"Which is the best rewrite of “There is a need for an update of the website by the team”?", options:[
     {t:"“An update of the website is needed by the team.”", why:"The verb is still hidden, and now the sentence is passive."},
     {t:"“The team needs to update the website.”", ok:true, why:"A character (the team) and two real verbs."},
     {t:"“The team has a need for a website update.”", why:"*Has a need for* and *update* are still nouns."},
     {t:"“Website update needed.”", why:"It is short, but it drops who must do it."}
   ]},
   {id:"w1u2-q20", lesson:"w1u2-l3", level:2, q:"“The closure of the bridge resulted in an increase in traffic on Oak Street.” Which rewrite shows the link most clearly?", options:[
     {t:"“Bridge closure led to increased Oak Street traffic.”", why:"It is shorter, but it still joins nouns with *led to*."},
     {t:"“An increase in traffic on Oak Street resulted from the closure.”", why:"The same nouns in a different order."},
     {t:"“Because the city closed the bridge, more cars now use Oak Street.”", ok:true, why:"Characters, verbs, and *because* shows the cause."},
     {t:"“There is more traffic, due to closure.”", why:"It loses where the traffic is and who closed what."}
   ]},
   {id:"w1u2-q21", lesson:"w1u2-l3", level:2, q:"In which sentence should you **keep** the noun?", options:[
     {t:"“We made a decision to move.”", why:"“We decided to move.”"},
     {t:"“Please make a payment by the 5th.”", why:"The verb is clearer: “Please pay by the 5th.”"},
     {t:"“Your payment is due on the 5th.”", ok:true, why:"*Payment* names the thing that is due."},
     {t:"“They gave consideration to the offer.”", why:"“They considered the offer.”"}
   ]},
   {id:"w1u2-q22", lesson:"w1u2-l3", level:3, q:"Elif’s report says: “The implementation of the evaluation of the training is the responsibility of the department.” What is the best first step to revise it?", options:[
     {t:"Replace each long word with a shorter, more common synonym from a thesaurus", why:"Short synonyms won’t fix the missing character and verbs."},
     {t:"Ask who does what: the department evaluates the training", ok:true, why:"Find the character, then turn the nouns into verbs: “The department will evaluate the training.”"},
     {t:"Make the sentence passive", why:"It is already heavy with nouns; the passive won’t help."},
     {t:"Move *of the department* to the start of the sentence", why:"Moving a phrase leaves the hidden verbs hidden. First ask who does what."}
   ]},
   {id:"w1u2-q23", lesson:"w1u2-l3", level:2, q:"Which ending often marks a noun made from a verb?", options:[
     {t:"-ous", why:"*-ous* usually makes adjectives: *danger → dangerous*."},
     {t:"-ful", why:"*-ful* usually makes adjectives."},
     {t:"-ment", ok:true, why:"For example, *agree* becomes *agreement*, and *pay* becomes *payment*."},
     {t:"-ive", why:"*-ive* usually makes adjectives: *act → active*."}
   ]},
   {id:"w1u2-q24", lesson:"w1u2-l3", level:3, q:"A text-check tool marks *station* in “Meet me at the station.” What should you do?", options:[
     {t:"Change it to “where trains stop,” because the tool marked it", why:"The tool guesses by the ending; *station* names a place here."},
     {t:"Keep it: it names a place and hides no action", ok:true, why:"Tools find endings, not meaning. You judge each case."},
     {t:"Turn it into a verb: “Meet me where it stations”", why:"That isn’t natural English."},
     {t:"Delete the sentence", why:"The sentence is clear."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"w1u2-q25", lesson:"w1u2-l4", level:1, q:"Which advice comes from the UK government’s guide *Writing to GOV.UK standards*?", options:[
     {t:"“Use the passive voice when you write to the public.”", why:"The guide doesn’t say that."},
     {t:"“Try to split up sentences that are over 25 words long.”", ok:true, why:"That is the guide’s wording."},
     {t:"“Put your most important point at the end of the page.”", why:"The guide says the opposite: put the most important information first."},
     {t:"“Use as many commas as you need, so that readers can pause in long sentences.”", why:"The guide talks about splitting, not commas."}
   ]},
   {id:"w1u2-q26", lesson:"w1u2-l4", level:1, q:"What is **choppy** writing?", options:[
     {t:"Writing with many spelling mistakes", why:"Choppy is about sentence length and links."},
     {t:"Writing with too many long words", why:"That is a different problem."},
     {t:"One very long sentence with many commas and several different ideas in it", why:"That is the opposite problem."},
     {t:"Many very short sentences with no words linking them", ok:true, why:"Each sentence is clear, but the connections are missing."}
   ]},
   {id:"w1u2-q27", lesson:"w1u2-l4", level:2, q:"Join: “The museum is free on Sundays. It is very crowded then.” Which version shows the link best?", options:[
     {t:"“The museum is free on Sundays, so it is very crowded then.”", ok:true, why:"*So* shows that the crowds are a result of free entry."},
     {t:"“The museum is free on Sundays, although it is very crowded then.”", why:"*Although* suggests a contrast, but one fact causes the other."},
     {t:"“The museum is free on Sundays, when it is very crowded then.”", why:"*When* and *then* repeat each other, and the cause is lost."},
     {t:"“The museum is free on Sundays and is very crowded then.”", why:"*And* joins them but doesn’t show the cause."}
   ]},
   {id:"w1u2-q28", lesson:"w1u2-l4", level:2, q:"Why does a very short sentence after some longer ones work well?", options:[
     {t:"It saves space on the page", why:"The point is emphasis, not space."},
     {t:"It raises the readability score", why:"That isn’t the reason; scores aren’t the goal."},
     {t:"Readers notice it, so it gives emphasis", ok:true, why:"A short sentence after longer ones stands out."},
     {t:"It is required by grammar rules", why:"No grammar rule requires it."}
   ]},
   {id:"w1u2-q29", lesson:"w1u2-l4", level:1, q:"What does the Flesch–Kincaid Grade Level formula use?", options:[
     {t:"Words per sentence and syllables per word", ok:true, why:"Those are its only two inputs."},
     {t:"Spelling and grammar errors", why:"The formula doesn’t check errors."},
     {t:"The age, education and reading level of the people who will read it", why:"It knows nothing about the reader."},
     {t:"How the text is laid out", why:"It ignores layout."}
   ]},
   {id:"w1u2-q30", lesson:"w1u2-l4", level:3, q:"Kenji shortens every sentence in his report to raise its readability score. The score improves, but his manager finds it harder to follow. What most likely happened?", options:[
     {t:"The formula made a mistake in counting", why:"It counted correctly; it just measures length."},
     {t:"His manager reads too slowly", why:"The change in the text is the likely cause."},
     {t:"Shorter sentences are always harder to read than long ones", why:"Not always; but cutting links can hurt."},
     {t:"He cut the words that showed how ideas connect", ok:true, why:"Short sentences without *because*, *so* or *but* can become choppy and harder to follow."}
   ]},
   {id:"w1u2-q31", lesson:"w1u2-l4", level:2, q:"“Unless your package is over 5 pounds, or you live outside the city, delivery is free.” How can you put the main idea first?", options:[
     {t:"“Delivery is free, unless your package is over 5 pounds or you live outside the city.”", ok:true, why:"The main idea comes first; the exceptions follow."},
     {t:"“Unless 5 pounds, or outside the city, free delivery.”", why:"It is shorter, but it is unclear and still in the wrong order."},
     {t:"“If your package is not over 5 pounds and you don’t live outside the city, delivery is free.”", why:"Now the conditions are double negatives, and they still come first."},
     {t:"“Packages over 5 pounds and addresses outside the city have delivery charges, but some are free.”", why:"Vague about which are free."}
   ]},
   {id:"w1u2-q32", lesson:"w1u2-l4", level:2, q:"Is it wrong to start a sentence with *And* or *But*?", options:[
     {t:"Yes, in all writing", why:"That is a school myth."},
     {t:"Only in emails", why:"It is fine in emails and elsewhere."},
     {t:"No: it is accepted, and it can show a link clearly", ok:true, why:"Careful writers have done this for centuries."},
     {t:"It is acceptable only in fiction, poems and song lyrics, not in other writing", why:"It is used in many kinds of writing."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"w1u2-q33", lesson:"w1u2-l5", level:1, q:"What is **end focus**?", options:[
     {t:"Finishing every text with a summary paragraph that repeats the main points for the reader", why:"End focus is about sentences, not whole texts."},
     {t:"Putting the most important new information near the end of a sentence", ok:true, why:"English tends to stress the end of a sentence."},
     {t:"Writing the ending of a story first", why:"That is a planning method, not end focus."},
     {t:"Ending every sentence with a verb", why:"The end should carry the news, whatever word that is."}
   ]},
   {id:"w1u2-q34", lesson:"w1u2-l5", level:2, q:"Which sentence starts with something the reader already knows? (The last sentence was: “Our club bought a new boat.”)", options:[
     {t:"“A local family donated half of the money for it.”", why:"It starts with new information, a local family."},
     {t:"“A grant from the city paid for half of it.”", why:"It starts with *a grant from the city*, which is new to the reader."},
     {t:"“Local families are generous.”", why:"It changes the topic."},
     {t:"“The boat cost $3,000, and a local family paid half.”", ok:true, why:"It starts with *the boat*, which the reader just met."}
   ]},
   {id:"w1u2-q35", lesson:"w1u2-l5", level:2, q:"Which list is **parallel**?", options:[
     {t:"“Bring a hat, sunscreen and to drink water.”", why:"*To drink water* has a different shape."},
     {t:"“Bring a hat, sunscreen and water.”", ok:true, why:"Three nouns."},
     {t:"“Bring a hat, wearing sunscreen and water.”", why:"*Wearing sunscreen* is an *-ing* form among nouns."},
     {t:"“A hat, sunscreen should be worn, and water.”", why:"Mixed shapes."}
   ]},
   {id:"w1u2-q36", lesson:"w1u2-l5", level:1, q:"Why should a text for listeners repeat its key fact at the end?", options:[
     {t:"Listeners can’t look back, so they get a second chance", ok:true, why:"If they missed it the first time, they hear it again."},
     {t:"Repetition makes the text more formal", why:"Formality isn’t the reason."},
     {t:"It makes the readability score better", why:"Scores are not the point for listeners."},
     {t:"Grammar rules for spoken English require every message to repeat itself", why:"No grammar rule requires it."}
   ]},
   {id:"w1u2-q37", lesson:"w1u2-l5", level:2, q:"Which version of a train announcement is best for listeners?", options:[
     {t:"“Passengers are advised that, owing to works (see notice), services to Lakeside (approx. 20 min. delay) are affected.”", why:"Parentheses, abbreviations and a passive: hard to hear."},
     {t:"“The train to Lakeside is about 20 minutes late. Again: the Lakeside train is about 20 minutes late.”", ok:true, why:"Short sentences, the key fact at the end, and repeated."},
     {t:"“Due to engineering works affecting the line between here and Lakeside, which began today, a delay is expected.”", why:"It is long, the reason comes first, and it never says how long the delay is."},
     {t:"“Lakeside trains: delays approx. 20 min. Sorry for any inconvenience caused.”", why:"It is fine on a screen, but *approx.* and *min.* are hard to say, and nothing is repeated."}
   ]},
   {id:"w1u2-q38", lesson:"w1u2-l5", level:2, q:"Is “What are you looking for?” wrong because it ends with a preposition?", options:[
     {t:"Yes: “For what are you looking?” is the correct form", why:"That version is grammatical but stiff. The other is not an error."},
     {t:"Yes, but only in formal writing", why:"It is fine in formal writing too."},
     {t:"No: ending with a preposition is natural English", ok:true, why:"The “rule” is a myth."},
     {t:"No, but only because it is a question", why:"Statements can end with prepositions too: “That is what I asked about.”"}
   ]},
   {id:"w1u2-q39", lesson:"w1u2-l5", level:3, q:"Ngozi reads her email aloud and stops twice in one long sentence to breathe. What does that suggest?", options:[
     {t:"She needs to read faster so she doesn’t run out of breath", why:"The sentence is the problem, not her speed."},
     {t:"Emails are not meant to be read aloud, so it doesn’t matter", why:"Reading aloud is a good check for any text."},
     {t:"The sentence may be too long; she could split it", ok:true, why:"Running out of breath is a sign of a sentence that does too much."},
     {t:"She should add more commas", why:"More commas don’t reduce what the reader has to hold in mind."}
   ]},
   {id:"w1u2-q40", lesson:"w1u2-l5", level:2, q:"Which sentence ends on a weak phrase?", options:[
     {t:"“The doors open at six, more or less.”", ok:true, why:"*More or less* takes attention away from *six*."},
     {t:"“From Monday, the doors open at six.”", why:"It ends on *six*, the news."},
     {t:"“Bring your ticket and a photo ID.”", why:"It ends on what you must bring."},
     {t:"“After the speech, dinner will be served in the garden.”", why:"It ends on the place, which is the news."}
   ]}
  ]
});

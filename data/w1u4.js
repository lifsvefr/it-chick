/* Writing Craft · Unit 4 · Paragraphs and flow */
ICA.addUnit({
  id:"w1u4", track:"w1", n:4, title:"Paragraphs and flow", icon:"🧵",
  blurb:"Good sentences can still make a bumpy text. This unit is about what happens between sentences. You give each paragraph one job and put the point first. You start sentences with what the reader already knows, choose transitions that tell the truth and keep key words steady. Then you make paragraphs the right length for a phone or a page. You start and finish with the same short paragraph, so you can see what changed.",
  goals:[
    "Give each paragraph one job, and state that job in a clear topic sentence",
    "Order information from old to new, so each sentence links to the one before",
    "Choose transitions by the relationship they show, and cut the ones that add nothing",
    "Hold a text together with steady key words, clear pronouns and “this” plus a noun",
    "Check that a text makes sense as a whole, not only sentence by sentence",
    "Choose paragraph lengths that suit a phone screen, a printed page, a message or a story"
  ],
  read:[
    {book:"fplg", where:"Section III.c “Paragraphs” (1. Have a topic sentence · 2. Use transition words · 3. Write short paragraphs · 4. Cover only one topic in each paragraph)", note:"Four short sections from the US government’s plain language guide. Each has a before-and-after example."},
    {book:"wfs", where:"Section 6.2 “Effective Means for Writing a Paragraph”", note:"Topic sentences, supporting sentences, concluding sentences and transitions, with many examples."}
  ],
  sources:[
    {t:"GOV.UK: Writing to GOV.UK standards, Use clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},
    {t:"Nielsen Norman Group: How Users Read on the Web (Jakob Nielsen, 1997)", url:"https://www.nngroup.com/articles/how-users-read-on-the-web/"},
    {t:"Nielsen Norman Group: F-Shaped Pattern of Reading on the Web (Kara Pernice, 2017, reviewed 2026)", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"},
    {t:"Federal Plain Language Guidelines (copy kept by the Center for Plain Language)", url:"https://centerforplainlanguage.org/learning-training/tools-training/"}
  ],
  checkpoint:["w1u4-q03","w1u4-q10","w1u4-q17","w1u4-q24","w1u4-q31"],
  lessons:[
  /* ===================== LESSON 1 · One paragraph, one job ===================== */
  {id:"w1u4-l1", title:"One paragraph, one job", minutes:60,
   hook:{q:"You get a long email with five paragraphs, and you have two minutes before a meeting. In each paragraph, which sentence are you most likely to read?", options:["The first sentence","A sentence in the middle","The last sentence"], answer:0,
     reveal:"**The first sentence.** People in a hurry read the start of each paragraph and decide whether to read on. Eye-tracking studies by the Nielsen Norman Group found that people who scan a page look most at its first lines and at the first words of lines. So the first sentence of a paragraph does the most work. This lesson shows how to use it."},
   goals:[
     "Write a starting paragraph, to compare with at the end of the unit",
     "Give each paragraph one job, and move sentences that drift",
     "Write a topic sentence that states the point, not just the subject",
     "Know when the point can come later, and when it shouldn’t"
   ],
   learn:[
    {h:"What a paragraph is for", body:[
      {lead:"A new paragraph is a small promise to the reader: these sentences belong together."},
      "A new paragraph starts with white space. That space tells the reader: here comes a new step, a new point or a new part of the story. Inside the paragraph, each sentence should lead to the next. When that works, readers say the text **flows**. When it doesn’t, they say it is “choppy” or “hard to follow,” even if every sentence is correct.",
      "This unit is about the space between sentences. It has five lessons:",
      {ol:[
        "One paragraph, one job: the topic sentence (this lesson)",
        "Old before new: the order of information in sentences",
        "Transitions: words that show how ideas connect",
        "Cohesion and coherence: what holds a text together",
        "Paragraph length on a screen and on paper"
      ]},
      "The ideas work for emails, notices, reports, posts and stories. For the academic essay version, see {{paragraph-structure}}."
    ]},
    {h:"Your starting paragraph", body:[
      "Before you learn anything new, write one paragraph. In lesson 5 you will do the same task again and compare the two versions. Don’t study first. Do what feels right today.",
      {lab:"write", tool:"draft", task:"w1u4-l1-s0", start:"paragraph-noflow", words:[50,110], textLabel:"Your brief", t:"Starting task: make a paragraph flow",
       prompt:"Rewrite the running club text so it reads smoothly. You may change the order, join sentences, add linking words and use one or two paragraphs. Keep every fact and add no new facts. Work quickly; you will do this again in lesson 5. When you finish, tap ☆ Save a version.",
       text:"**Starting task: make a paragraph flow.**\n\nA running club wants a short piece for its newsletter, for people who have never run before. A volunteer wrote nine true sentences. Each one is fine alone, but together they jump around.\n\n**Your task:** rewrite the text in the editor so it reads smoothly. You may change the order, join sentences, add linking words, and use one or two paragraphs. Keep all the facts, and don’t add new ones.\n\n**Length:** about 50 to 110 words. Linking words add a few words; never add facts just to make it longer.\n\nWork quickly. There is no wrong answer today. In lesson 5 you will do this task again and compare.",
       rubric:["Every fact from the starting text is still there","I added no new facts","My first sentence tells the reader what the piece is about","Each sentence connects to the one before it","I tapped ☆ Save a version when I finished"]},
      "The starting text opens in the editor. Change it as much as you like. The lab saves automatically. When you finish, tap ☆ Save a version, then check only the rubric points that are really true. Your writing stays on this device."
    ]},
    {h:"One paragraph, one job", body:[
      "A paragraph works best when it does **one job**: it makes one point, explains one step, or tells one part of a story. Writers call this **[[paragraph-unity|unity]]**. The Federal Plain Language Guidelines put it simply: “Cover only one topic in each paragraph” (Section III.c.4).",
      "The most common problem is **drift**: a true, useful sentence that belongs somewhere else. Here is an email to a team:",
      {ex:"The office move is on Friday, May 9. Please pack your desk into the boxes by Thursday at 5 p.m. and write your name on each box. The movers will take everything to the third floor. By the way, the summer picnic survey is still open, so please fill it in. Your computer will be connected again on Monday morning.", label:"Before: one paragraph, two jobs"},
      "The picnic sentence is true, and the team needs it. But it breaks the story of the move, and a reader who skims may miss it. Give it its own short paragraph:",
      {ex:"The office move is on Friday, May 9. Please pack your desk into the boxes by Thursday at 5 p.m. and write your name on each box. The movers will take everything to the third floor, and your computer will be connected again on Monday morning.\n\nOne more thing: the summer picnic survey is still open. Please fill it in if you haven’t yet.", label:"After: two paragraphs, one job each"},
      {tip:"A quick test: say the paragraph’s job in three to six words. “The move: what to do and when.” If you need “and” to join two different topics, you probably have two paragraphs."}
    ]},
    {h:"Start with the point", body:[
      "In practical writing, the first sentence of a paragraph usually says what the paragraph is about **and** what you want to say about it. This is the **[[topic-sentence|topic sentence]]**. The other sentences, the **[[supporting-sentence|supporting sentences]]**, give reasons, examples and details.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-lup" x="20" y="8" width="300" height="48" rx="8" stroke-width="2"/><text x="170" y="28" text-anchor="middle" font-weight="bold">Topic sentence</text><text class="s" x="170" y="46" text-anchor="middle">the point: what this paragraph is for</text><path class="d-ink" d="M66 56 V74 M170 56 V74 M274 56 V74" stroke-width="2"/><rect class="d-panel" x="20" y="74" width="92" height="48" rx="6" stroke-width="2"/><text x="66" y="94" text-anchor="middle" font-weight="bold">Reason</text><text class="s" x="66" y="112" text-anchor="middle">why</text><rect class="d-panel" x="124" y="74" width="92" height="48" rx="6" stroke-width="2"/><text x="170" y="94" text-anchor="middle" font-weight="bold">Example</text><text class="s" x="170" y="112" text-anchor="middle">for instance</text><rect class="d-panel" x="228" y="74" width="92" height="48" rx="6" stroke-width="2"/><text x="274" y="94" text-anchor="middle" font-weight="bold">Detail</text><text class="s" x="274" y="112" text-anchor="middle">when, where</text><rect class="d-rose" x="20" y="150" width="190" height="48" rx="6" stroke-width="2"/><text x="115" y="170" text-anchor="middle" font-weight="bold">Drift</text><text class="s" x="115" y="188" text-anchor="middle">true, but off topic</text><path class="d-ink" d="M210 174 H244" stroke-width="2" stroke-dasharray="5 4"/><path class="d-inkf" d="M244 168 L254 174 L244 180 Z"/><rect class="d-panel" x="256" y="150" width="64" height="48" rx="6" stroke-width="2" stroke-dasharray="5 4"/><text class="s" x="288" y="170" text-anchor="middle">new</text><text class="s" x="288" y="188" text-anchor="middle">paragraph</text><text class="s" x="170" y="236" text-anchor="middle">One paragraph, one job.</text></svg>', alt:"A wide box at the top labeled topic sentence: the point, what this paragraph is for. Three lines lead down to three boxes: reason (why), example (for instance) and detail (when, where). Below, a pink box labeled drift: true, but off topic. A dashed arrow leads from it to a dashed box labeled new paragraph.", cap:"The topic sentence states the point; the other sentences support it. A sentence that drifts moves to its own paragraph."},
      "Compare two openings for the same paragraph in a report to a club committee:",
      {table:[["Weak opening","Stronger topic sentence"],["“This paragraph is about the hall.”","“We should move our meetings to the library hall, because it is cheaper and easier to reach.”"],["“There are some things to say about costs.”","“The new hall would save the club about $400 a year.”"],["“Communication is very important.”","“Members miss news because it arrives in three different places.”"]]},
      "The weak openings name a subject, or make a claim so wide that nobody could disagree. The stronger ones make a **point**: something a reader could agree or disagree with, or act on. The Federal Plain Language Guidelines call this “Have a topic sentence” (Section III.c.1).",
      {key:"A topic sentence names the subject and says something about it."}
    ]},
    {h:"Spot the drift", body:[
      {h:"Your turn 1"},
      "Read this paragraph from a school newsletter. Write your answers in your notes or on paper.",
      {ex:"The bus leaves the school at 8:15 a.m. and gets to Green Hill Farm at about 9:30. Children should wear old shoes, because the fields are muddy. Please pack a lunch and a water bottle, as there is nowhere to buy food at the farm. School photos will be taken next Tuesday. We will be back at the school by 3 p.m.", label:"The paragraph"},
      {ol:[
        "Which sentence drifts? Where should it go instead?",
        "The paragraph has no topic sentence. Write one that tells parents the point. (The trip is on Thursday.)",
        "Say the paragraph’s job in three to six words."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Drift: “School photos will be taken next Tuesday.” It is about a different event, so it needs its own short paragraph or a separate notice.\n2. Topic sentence: “On Thursday, the class visits Green Hill Farm, and children need old shoes, a packed lunch and a water bottle.”\n3. Job: “The farm trip: what to bring and when.”", label:"Model answer to Your turn 1"},
      "Many good topic sentences are possible. The model puts the two things parents must act on, the day and the list of things to bring, in the first sentence. A parent who reads only that sentence can still get the child ready. The times then follow as details."
    ]},
    {h:"When the point comes later", body:[
      "You may have learned rules such as “Every paragraph must start with a topic sentence” or “A paragraph needs three to five sentences.” These are **rules of thumb** from school writing, not laws of English.",
      {list:[
        "In **practical writing** (emails, notices, reports, instructions), putting the point first is almost always the right choice. Busy readers read first sentences, and some read nothing else.",
        "In a **story** or a **personal essay**, a paragraph often builds toward its point, or never states it at all. A scene can show a feeling without naming it.",
        "A paragraph that **continues** the point of the one before it may open with a link (“That plan has one problem.”) and give the point second.",
        "A paragraph can be one sentence long, for emphasis or for a single step. Lesson 5 looks at length."
      ]},
      "One useful check works for any text: read **only the first sentence of each paragraph**. Together, those sentences should tell a reader what the whole text says. The Writing Lab’s **Outline** tool shows the first sentence of each paragraph, so you can do this check quickly. Unit 5 uses the same idea to plan whole texts.",
      {key:"In practical writing, put the point first. In stories and essays, the point can wait, if you choose that on purpose."}
    ]},
    {h:"Write a one-job paragraph", body:[
      {h:"Your turn 2"},
      {lab:"write", tool:"draft", task:"w1u4-l1-s1", words:[50,110], textLabel:"Your brief", t:"Your turn 2: a one-job notice",
       prompt:"Write one paragraph for the residents of an apartment building about the bike room cleaning. Start with a topic sentence that gives the main point. Use only the facts that belong to this one job.",
       text:"**A one-job notice.**\n\nYou help run the residents’ group in an apartment building. Write **one paragraph** for the notice board and the building’s group chat.\n\n**Facts you have:**\n- The shared bike room will be cleaned on Saturday, June 14.\n- Bikes still in the room at 8 a.m. that day will be moved to the courtyard.\n- Residents can put their bikes back after 4 p.m.\n- Bikes with no name tag after the cleaning will be given to a repair charity at the end of June.\n- Free name tags are at the front desk.\n- The gym on the ground floor has new opening hours.\n\n**Your task:** start with a topic sentence that tells residents the main point. Then add the details they need. One fact belongs to a different job: leave it out.\n\n**Length:** 50 to 110 words.",
       rubric:["My first sentence tells residents the main point","Every sentence is about the bike room cleaning","I left out the gym hours","I included the date, the times and what residents must do","A resident could act after reading only my first two sentences"]},
      "When you finish, open **Outline** in the lab to see your first sentence alone. Does it carry the main point? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Please move your bike out of the shared bike room before 8 a.m. on Saturday, June 14, because the room will be cleaned that day. Any bikes still inside will be moved to the courtyard, and you can put yours back after 4 p.m. After the cleaning, bikes with no name tag will go to a repair charity at the end of June. Free name tags are at the front desk.", label:"Model answer to Your turn 2 (about 70 words)"},
      "**Why it works.** The first sentence gives the action, the deadline and the reason, so a resident who stops there knows what to do. The next sentences follow time order: before 8, during the day, after 4, and then the end of June. The gym hours are left out: they are true, but they belong in a different notice.",
      "Your version may open differently, for example “The bike room will be cleaned on Saturday, June 14.” That works too, as long as the action follows at once."
    ]},
    {h:"From announcement to point", body:[
      {h:"Your turn 3"},
      "Each opening below only **announces** a subject. Rewrite each one as a topic sentence that makes the point. Write in your notes or on paper. Invent any details you need.",
      {ol:[
        "An email to your team: “This email is about the budget.” (The point: the team has spent 80% of the year’s budget, and new purchases need approval.)",
        "A message to neighbors: “I would like to say a few words about parking.” (The point: visitors keep using residents’ spaces, and you want a sign.)",
        "A note for coworkers: “There are some things to know about the new printer.” (The point: it prints only after you tap your staff card.)"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “We have already spent 80% of this year’s budget, so please ask me before you buy anything new.”\n2. “Visitors often park in residents’ spaces, so I’d like us to ask the building manager for a sign.”\n3. “The new printer prints only after you tap your staff card on the reader.”", label:"Models for Your turn 3"},
      "Each model replaces “about X” with what is true or needed about X. Notice that the models are only a little longer than the announcements. A topic sentence doesn’t need to be long; it needs to say something."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Opening with an announcement: “This email is about…”","Open with the point: what is true, needed or decided"],["Adding a useful fact to the nearest paragraph","Give it its own paragraph, or move it to the paragraph whose job it fits"],["A topic sentence so wide nobody could disagree","Make a claim a reader could act on or argue with"],["Hiding the request in the last sentence","Put the request first, then the reasons"],["Treating “three to five sentences” as a rule","Let the job decide the length (lesson 5)"]]}
    ]},
    {h:"Key words", body:[
      {terms:["paragraph-unity","topic-sentence","supporting-sentence","concluding-sentence"]},
      "A **[[concluding-sentence|concluding sentence]]** ends a paragraph by summing up its point or saying what it means for the reader, for example “So a plan is the easiest way to keep running.” It is common in essays. In emails and notices, you can usually stop when the last useful detail is given."
    ]}
   ],
   try:[
    {id:"w1u4-l1-x1", after:2, type:"mcq", q:"An email paragraph says: “The training day is on March 3 in Room 12. Please bring your laptop, your charger and a pen. Lunch is provided. Parking passes for next year are at the front desk. The day ends at 4 p.m.” Which sentence drifts?", options:[
      {t:"“Please bring your laptop, your charger and a pen.”", why:"This tells people what to bring to the training day, so it belongs."},
      {t:"“Lunch is provided.”", why:"Lunch on the training day is part of the same job."},
      {t:"“Parking passes for next year are at the front desk.”", ok:true, why:"Parking passes are a different topic. They need their own paragraph or message."},
      {t:"“The day ends at 4 p.m.”", why:"The end time is a detail of the training day."}
    ]},
    {id:"w1u4-l1-x2", after:3, type:"mcq", q:"A paragraph goes on to say that the new bus route stops outside the clinic, runs every 15 minutes and costs the same as before. Which topic sentence fits it best?", options:[
      {t:"“Buses are an important part of life in our town.”", why:"This is too wide. It doesn’t tell the reader what the paragraph will show."},
      {t:"“This paragraph is about Route 7.”", why:"This announces a subject but makes no point."},
      {t:"“Route 7 costs the same as before.”", why:"This is one detail. It can’t cover the stop and the schedule."},
      {t:"“The new Route 7 makes it easier to get to the clinic.”", ok:true, why:"It names the subject and makes a point that the three details support."}
    ]},
    {id:"w1u4-l1-x3", after:3, type:"sort", q:"These sentences come from one paragraph in a notice. Is each one the **topic sentence** or a **supporting sentence**?", buckets:["Topic sentence","Supporting sentence"], items:[
      {t:"“From May 1, the library will open at 8 a.m. on weekdays instead of 10.”", b:0, why:"It states the main change that the others explain."},
      {t:"“The earlier time gives students a quiet place before classes.”", b:1, why:"It gives a reason for the change."},
      {t:"“The front desk and the study rooms will open at 8 too.”", b:1, why:"It adds a detail about the change."},
      {t:"“Closing time stays at 7 p.m.”", b:1, why:"It is a detail that tells readers what doesn’t change."}
    ]},
    {id:"w1u4-l1-x4", after:3, type:"match", q:"Match each weak opening to its problem.", pairs:[
      ["“This report is about staff training.”","An announcement with no point","It only names the subject."],
      ["“Training is very important for everyone.”","Too wide to be useful","Nobody would disagree, and it doesn’t say what follows."],
      ["“Twelve people did the course in May.”","Only one detail","It is a fact that could support a point, not the point itself."],
      ["“Staff who did the course made half as many billing errors.”","A clear point","It says something specific that the paragraph can support."]
    ]},
    {id:"w1u4-l1-x5", after:2, type:"spot", q:"This is a message to a choir. Tap the sentences that **drift** away from the paragraph’s job.", ask:"drift", parts:[
      {t:"The concert on Sunday starts at 4 p.m., so please arrive by 3:15 for a warm-up.", flag:false, why:"This states the main point: the time to arrive."},
      " ",
      {t:"Wear black clothes and bring your folder.", flag:false, why:"This is part of getting ready for the concert."},
      " ",
      {t:"My sister just started a pottery class, which she loves.", flag:true, why:"This is about something else entirely."},
      " ",
      {t:"Doors open to the audience at 3:45.", flag:false, why:"It is a detail of the concert day: once the doors open, singers must already be warmed up."},
      " ",
      {t:"Next season’s dues can be paid online from June.", flag:true, why:"Dues are a separate topic. They need their own paragraph."}
    ]},
    {id:"w1u4-l1-x6", after:6, type:"mcq", q:"Ama writes a short personal essay about her grandmother’s kitchen. One paragraph describes the smells and sounds and ends with the feeling she had there. Her friend says, “Every paragraph must start with a topic sentence.” What is the best reply?", options:[
      {t:"In a personal essay, a paragraph may build toward its point on purpose", ok:true, why:"Stories and essays often let the point arrive late, or leave it unstated."},
      {t:"Her friend is right, so she must add a topic sentence at the start", why:"That is a rule of thumb for practical writing, not a law for every kind of text."},
      {t:"Topic sentences belong at the end of a paragraph in every kind of writing", why:"In practical writing, the point usually goes first."},
      {t:"Personal essays don’t use paragraphs", why:"They do. Paragraphs mark steps in the story or the thinking."}
    ]},
    {id:"w1u4-l1-x7", after:6, type:"mcq", q:"You want to check a long email quickly before you send it. Which check comes from this lesson?", options:[
      {t:"Count the sentences in each paragraph and make every count the same", why:"Equal counts don’t make a text clear. The job decides the length."},
      {t:"Read only the first sentence of each paragraph", ok:true, why:"If the first sentences carry the main points, busy readers will get them."},
      {t:"Read the last sentence of the email only", why:"One sentence can’t show whether every paragraph has a clear point."},
      {t:"Make sure every paragraph starts with a different word", why:"Varied first words don’t show whether each paragraph has a clear point."}
    ]},
    {id:"w1u4-l1-x8", after:6, type:"mcq", q:"Which statement about paragraph rules is accurate?", options:[
      {t:"A correct English paragraph always has three to five sentences", why:"This is a school rule of thumb. Good paragraphs can be one sentence or eight."},
      {t:"The topic sentence must be the first sentence in all writing", why:"Stories, essays and linking paragraphs often place the point later."},
      {t:"In practical writing, putting the point first is usually the best choice", ok:true, why:"Busy readers read first sentences, so a point-first paragraph serves them."},
      {t:"Each paragraph should cover two or three related topics, so that it doesn’t look thin on the page", why:"One topic per paragraph is the plain language advice (Federal Plain Language Guidelines, Section III.c.4)."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later. Don’t paste private or work-confidential text into online tools; the Writing Lab keeps your writing on your device.", tasks:[
     {t:"Check one real message", how:["Choose an email, message or notice you need to write this week.","Before you send it, write each paragraph’s job in three to six words.","Move any sentence that drifts, and rewrite any opening that only announces a subject."]},
     {t:"The first-sentences test", how:["Read only the first sentence of each paragraph.","Could a busy reader act on those sentences alone? If not, move the point up."]},
     {t:"Reflect", how:["Which paragraph changed most?","Did you find a request hiding at the end of a paragraph?"]}
   ], proof:"Two drafts in the Writing Lab, three new openings, and one real message you checked."},
   read:[
     {book:"fplg", where:"Section III.c.1 “Have a topic sentence” and III.c.4 “Cover only one topic in each paragraph”", note:"Short sections with before-and-after examples."},
     {book:"wfs", where:"Section 6.2 “Effective Means for Writing a Paragraph”", note:"Read the parts on topic sentences and supporting sentences."}
   ],
   sources:[
     {t:"Nielsen Norman Group: F-Shaped Pattern of Reading on the Web", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"}
   ]
  },
  /* ===================== LESSON 2 · Old before new ===================== */
  {id:"w1u4-l2", title:"Old before new", minutes:60,
   hook:{q:"Which second sentence reads more easily? First sentence: “The meeting is on Monday.”", options:["“Room 4 is where it will be held.”","“It will be held in Room 4.”","They are equally easy"], answer:1,
     reveal:"**“It will be held in Room 4.”** It starts with *it*, which means the meeting: something the reader already knows. Then it ends with the new fact, Room 4. The other version starts with the new fact, so for a moment the reader doesn’t know how it connects. This small habit, old first and new last, is what this lesson is about."},
   goals:[
     "Start sentences with information the reader already has, and end them with what is new",
     "Use two patterns: the chain and the same start",
     "Use word order, “this” plus a noun and sometimes the passive to put old information first",
     "Hear bumps by reading a paragraph aloud"
   ],
   learn:[
    {h:"Why some paragraphs feel bumpy", body:[
      {lead:"A paragraph can be made of clear, correct sentences and still feel bumpy."},
      "Read this notice from a community center:",
      {ex:"The Riverside Community Center is starting a pottery class. Twelve students is the class limit. Wednesday evenings from 6 to 8 is when it meets. Clay, tools and firing are all included in the $60 fee.", label:"Before"},
      "Every sentence is correct. But each one after the first **starts with something new**: twelve students, Wednesday evenings, clay and tools. The reader has to hold each new fact in mind until the end of the sentence shows how it links to the class. Now read this:",
      {ex:"The Riverside Community Center is starting a pottery class. The class meets on Wednesday evenings from 6 to 8, and it has room for twelve students. The $60 fee includes clay, tools and firing.", label:"After"},
      "The facts are the same, and the text is shorter. Each sentence now starts with something the reader already has (the class, it, the fee) and ends with the new detail. That is why it flows."
    ]},
    {h:"Old, then new", body:[
      "Most sentences in a smooth paragraph follow one pattern: **old information first, new information last**. Old information is anything the reader already knows: something you just mentioned, or something clear from the situation, like *you*, *we* or *the meeting*. This is often called **[[given-new|given-to-new order]]**.",
      "Each sentence then hands something new to the next one. Two patterns do most of the work:",
      {fig:'<svg viewBox="0 0 340 270"><text x="85" y="22" text-anchor="middle" font-weight="bold">Chain</text><text x="255" y="22" text-anchor="middle" font-weight="bold">Same start</text><rect class="d-lup" x="20" y="36" width="65" height="30" stroke-width="1.5"/><rect class="d-panel" x="85" y="36" width="65" height="30" stroke-width="1.5"/><text class="s" x="52" y="56" text-anchor="middle">rain</text><text class="s" x="117" y="56" text-anchor="middle">roof</text><rect class="d-lup" x="20" y="86" width="65" height="30" stroke-width="1.5"/><rect class="d-panel" x="85" y="86" width="65" height="30" stroke-width="1.5"/><text class="s" x="52" y="106" text-anchor="middle">roof</text><text class="s" x="117" y="106" text-anchor="middle">gutter</text><rect class="d-lup" x="20" y="136" width="65" height="30" stroke-width="1.5"/><rect class="d-panel" x="85" y="136" width="65" height="30" stroke-width="1.5"/><text class="s" x="52" y="156" text-anchor="middle">gutter</text><text class="s" x="117" y="156" text-anchor="middle">barrel</text><rect class="d-lup" x="20" y="186" width="65" height="30" stroke-width="1.5"/><rect class="d-panel" x="85" y="186" width="65" height="30" stroke-width="1.5"/><text class="s" x="52" y="206" text-anchor="middle">barrel</text><text class="s" x="117" y="206" text-anchor="middle">garden</text><path class="d-ink" d="M117 66 L56 84 M117 116 L56 134 M117 166 L56 184" stroke-width="2"/><rect class="d-lup" x="190" y="36" width="65" height="30" stroke-width="1.5"/><rect class="d-panel" x="255" y="36" width="65" height="30" stroke-width="1.5"/><text class="s" x="222" y="56" text-anchor="middle">the card</text><text class="s" x="287" y="56" text-anchor="middle">free</text><rect class="d-lup" x="190" y="86" width="65" height="30" stroke-width="1.5"/><rect class="d-panel" x="255" y="86" width="65" height="30" stroke-width="1.5"/><text class="s" x="222" y="106" text-anchor="middle">it</text><text class="s" x="287" y="106" text-anchor="middle">20 books</text><rect class="d-lup" x="190" y="136" width="65" height="30" stroke-width="1.5"/><rect class="d-panel" x="255" y="136" width="65" height="30" stroke-width="1.5"/><text class="s" x="222" y="156" text-anchor="middle">it</text><text class="s" x="287" y="156" text-anchor="middle">e-books</text><rect class="d-lup" x="190" y="186" width="65" height="30" stroke-width="1.5"/><rect class="d-panel" x="255" y="186" width="65" height="30" stroke-width="1.5"/><text class="s" x="222" y="206" text-anchor="middle">it</text><text class="s" x="287" y="206" text-anchor="middle">3 years</text><path class="d-ink" d="M222 66 V86 M222 116 V136 M222 166 V186" stroke-width="2"/><rect class="d-lup" x="60" y="240" width="22" height="16" stroke-width="1.5"/><text class="s" x="90" y="253">old (known)</text><rect class="d-panel" x="190" y="240" width="22" height="16" stroke-width="1.5"/><text class="s" x="220" y="253">new</text></svg>', alt:"Two columns of four sentences, each drawn as a bar with an old part on the left and a new part on the right. Chain: rain, roof; roof, gutter; gutter, barrel; barrel, garden. Lines connect the new part of each sentence to the old part of the next. Same start: the card, free; it, 20 books; it, e-books; it, 3 years. Lines connect the old parts, which are all the same.", cap:"Chain: the new end of one sentence becomes the start of the next. Same start: several sentences begin with the same known thing."},
    ]},
    {h:"Chain, same start and the topic string", body:[
      {list:[
        "**Chain:** “Rain falls on the roof. From the roof, the water runs into a gutter. The gutter carries it down to a barrel. From the barrel, you can water the garden.” This pattern is good for processes and causes.",
        "**Same start:** “The library card is free. It lets you borrow 20 books at a time. It also opens the e-book app. It lasts three years.” This pattern is good for describing one thing."
      ]},
      "Most real paragraphs mix the two. What they avoid is **jumping**: a new, unrelated starting point in every sentence.",
      "Look only at the **first few words** of each sentence in a paragraph. Write them in a column. That column is the paragraph’s **[[topic-string|topic string]]**: what each sentence is “about.”",
      {table:[["Before (pottery class)","After (pottery class)"],["The Riverside Community Center","The Riverside Community Center"],["Twelve students","The class"],["Wednesday evenings","(and) it"],["Clay, tools and firing","The $60 fee"]]},
      "In the version after the rewrite, the column reads like one family: the center, the class, it, the fee. In the version before, it jumps from students to evenings to clay. You can see a bumpy paragraph in its topic string before you can explain what is wrong.",
      {tip:"You don’t need the same words at the start of every sentence. A string of “It… It… It… It…” gets dull. Mix *it*, the name, and a few longer starts such as “From the barrel, ….”"}
    ]},
    {h:"Smooth a bumpy paragraph", body:[
      {h:"Your turn 1"},
      "Rewrite this paragraph from a town newsletter so that each sentence starts with old information. Keep all the facts. Write in your notes or on paper.",
      {ex:"Our town opened a tool library in March. Drills, ladders and garden tools are among its 300 items. A free library card is needed to borrow anything. Seven days is the usual loan time. A team of volunteers checks and repairs every tool when it comes back.", label:"The paragraph"},
      "Then write the topic string of your version: the first few words of each sentence, in a column. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Our town opened a tool library in March. It lends more than 300 items, from drills and ladders to garden tools. To borrow anything, you need only a free library card. Most loans last seven days. When a tool comes back, volunteers check it and repair it if needed.\n\nTopic string: Our town · It · To borrow anything, you · Most loans · When a tool comes back", label:"Model answer to Your turn 1"},
      "Every sentence now starts with the tool library, the reader (*you*) or something about borrowing, which the reader already has in mind. The new facts (300 items, a free card, seven days, the volunteers) come at the ends. Your words can be different. Check the order: old first, new last."
    ]},
    {h:"Tools for putting old first", body:[
      "When a sentence starts with something new, you have several ways to fix it:",
      {list:[
        "**Move a phrase to the front.** “Seven days is the usual loan time” becomes “Most loans last seven days.” Another example is “When a tool comes back, …”",
        "**Use a word that points back:** *it*, *they*, *this*, *these*, *there*, *then*. Lesson 4 shows how to keep these clear.",
        "**Use “this” plus a noun** to sum up the last sentence: “The bus fare went up by 50 cents. **This rise** hit students hardest.”",
        "**Sometimes, use the passive.** “The old bridge was repaired last year. **It was designed** in 1931 by engineers from three countries.” The passive lets the bridge, the known thing, stay at the front."
      ]},
      "That last point matters, because many people were taught “never use the passive.” That rule is a myth. Plain language guides prefer the active voice in most sentences, because it shows who does what. But the passive is the right choice when it keeps old information first, or when the doer doesn’t matter. Unit 2 looks at the active and the passive in detail.",
      "One more habit: put the **most important new information at the end** of the sentence. Readers expect it there. “By Friday, please send me your hours” is weaker than “Please send me your hours by Friday” if the deadline is the news.",
      {key:"Old first, new last. The end of a sentence is where the news goes."}
    ]},
    {h:"Explain a process", body:[
      {h:"Your turn 2"},
      {lab:"write", tool:"aloud", task:"w1u4-l2-s1", words:[60,130], textLabel:"Your brief", t:"Your turn 2: explain a process, old to new",
       prompt:"Write one paragraph of 5 to 7 sentences that explains a simple process to someone who has never done it. Your first sentence names the process and says why it is useful. Start each sentence after the first with something already mentioned or clearly known, and end it with the new step or detail.",
       text:"**Explain a process, old to new.**\n\nChoose a simple process you know well. For example:\n- cooking a pot of rice on the stove\n- repotting a plant\n- mailing a package at a post office\n- any other everyday process (no personal details, please)\n\n**Your task:** write **one paragraph of 5 to 7 sentences** for someone who has never done it. Your first sentence names the process and says why it is useful.\n\n**Old first, new last:** after the first sentence, start each sentence with something already mentioned or clearly known (*it*, *the pot*, *then*, *when the water boils*). End it with the new step or detail.\n\nWhen you finish, use **Read aloud** in the lab and listen for bumps. If your device has no voice, read the paragraph aloud yourself.\n\nIf you run **Check**, it may mark words you repeat on purpose, such as *the pot* or *the box*. In a chain, those repeats are the links: keep them.",
       rubric:["My first sentence names the process and why it is useful","After the first sentence, each sentence starts with something already mentioned or clearly known","The new step or detail comes near the end of each sentence","I used a chain, a same start, or a mix of both","I listened with Read aloud (or read it aloud myself) and fixed at least one bump"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Repotting a plant gives its roots room to grow, and it takes about ten minutes. First, choose a pot that is a little wider than the old one. The new pot needs a hole in the bottom, so that extra water can drain away. Put a layer of fresh soil in it. Then ease the plant out of its old pot, holding it near the base of the stem. Its roots may be tightly wound; if they are, loosen them gently with your fingers. Set the plant in the new pot, fill the gaps with soil, and water it well.", label:"Model answer to Your turn 2"},
      "**Why it works.** The paragraph is mostly a chain: each sentence picks up something from the one before, from *the old one* to *the new pot*, *it* (the pot), *the plant*, *its roots* and *the plant* again. Each step ends with its new action or detail: wider, a hole, fresh soil, the base of the stem. Two sentences start straight away with a verb (*Put*, *Set*), and two more start with a verb after *First* or *Then*. In instructions, the reader (*you*) is the known starting point, so that works too."
    ]},
    {h:"Hear the string", body:[
      {h:"Your turn 3"},
      "Use your paragraph from Your turn 2.",
      {ol:[
        "Read it aloud, slowly, or let the lab’s **Read aloud** read it to you.",
        "Write the topic string: the first few words of each sentence, in a column.",
        "Mark any start that is brand new to the reader. Rewrite that sentence so it starts with something known.",
        "Read it aloud again. Did the bump go away?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Topic string of a first draft:\nCooking rice on the stove · Cold water · The rice · Twelve minutes · The lid · Fluffy rice\n\nMarked: “Twelve minutes is how long it cooks” starts with a new number.\nRewrite: “It then cooks for twelve minutes on low heat.”\nMarked: “Fluffy rice is the result if you wait five minutes.”\nRewrite: “After five minutes off the heat, the rice is fluffy.”", label:"Model for Your turn 3"},
      "Numbers and results often sneak to the front of a sentence. Moving them to the end usually fixes the bump, and the number gets more attention there too."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting each sentence with a new fact","Start with something known; end with the new fact"],["“It… It… It… It…” in every sentence","Mix *it*, the name and a few longer starts"],["Avoiding the passive every time","Use it when it keeps the known thing first"],["Putting the deadline or number at the start","Put the news at the end, where readers expect it"],["Long new details at the start of a sentence","Move heavy new details to the end"]]}
    ]},
    {h:"Key words", body:[
      {terms:["given-new","topic-string"]},
      "For more on information order in academic writing, see {{cohesion}}."
    ]}
   ],
   try:[
    {id:"w1u4-l2-x1", after:0, type:"mcq", q:"First sentence: “Our café now opens on Sundays.” Which second sentence follows it most smoothly?", options:[
      {t:"“Ten to four are the hours on Sundays.”", why:"It starts with new numbers, so the link to Sundays comes late."},
      {t:"“A new Sunday menu with brunch dishes has been planned.”", why:"It starts with a new item, the menu, before the reader knows how it connects."},
      {t:"“On Sundays, we are open from 10 to 4.”", ok:true, why:"It starts with Sundays, which the reader knows, and ends with the new hours."},
      {t:"“Customers asked for it for a long time.”", why:"It starts with new people, and “it” is unclear."}
    ]},
    {id:"w1u4-l2-x2", after:1, type:"sort", q:"Lena’s email so far says: “We are planning a picnic for our volunteers.” In her **next** sentence, is each item **old** (the reader already has it) or **new**?", buckets:["Old","New"], items:[
      {t:"the picnic", b:0, why:"It was just mentioned."},
      {t:"our volunteers", b:0, why:"It was just mentioned."},
      {t:"a park by the river", b:1, why:"The place hasn’t been mentioned yet."},
      {t:"Saturday, June 21", b:1, why:"The date is news."},
      {t:"we", b:0, why:"The writers are clear from the situation."}
    ]},
    {id:"w1u4-l2-x3", after:2, type:"match", q:"Match each short paragraph to its pattern.", pairs:[
      ["“Heat the oil. When the oil is hot, add the onions. Once the onions are soft, add the rice.”","Chain","Each new item becomes the start of the next sentence."],
      ["“The tablet is light. It has a long battery life. It also works with a pen.”","Same start","Each sentence starts with the same known thing."],
      ["“The tablet is light. Pens are sold separately. Ten hours is the battery life.”","Jumping","Each sentence starts with a new, unrelated thing."]
    ]},
    {id:"w1u4-l2-x4", after:2, type:"order", q:"Put these sentences in order to make a smooth chain.", items:[
      {t:"The sun warms the sea.", why:"This starts the chain: the sea is new here."},
      {t:"The warm sea gives off water vapor.", why:"It starts with the sea and ends with the water vapor."},
      {t:"The vapor rises and forms clouds.", why:"It starts with the vapor and ends with the clouds."},
      {t:"From the clouds, rain falls back to the ground.", why:"It starts with the clouds, so it comes last."}
    ]},
    {id:"w1u4-l2-x5", after:5, type:"mcq", q:"First sentence: “The museum reopened in May.” Which second sentence keeps the known thing first?", options:[
      {t:"“It was redesigned by a team of local architects.”", ok:true, why:"The passive lets “it” (the museum) stay first, and the new architects come last."},
      {t:"“A team of local architects redesigned it.”", why:"It starts with the architects, who are new."},
      {t:"“Last year, a team of local architects redesigned it.”", why:"The time phrase is fine, but the subject is still the new team."},
      {t:"“Local architects from a well-known team redesigned it.”", why:"It starts with the new architects."}
    ]},
    {id:"w1u4-l2-x6", after:5, type:"mcq", q:"A coworker says, “Never use the passive voice. It’s always bad writing.” Which reply is most accurate?", options:[
      {t:"“True. The passive is always a grammar mistake.”", why:"The passive is correct grammar. It is a choice, not a mistake."},
      {t:"“The passive is always clearer than the active, so use it whenever you can.”", why:"Most sentences are clearer in the active, because it shows who does what."},
      {t:"“The passive is only allowed in science reports.”", why:"It appears in all kinds of writing, when it fits."},
      {t:"“Not always. The passive can keep known information first.”", ok:true, why:"Plain language guides prefer the active in most sentences, but the passive has real uses."}
    ]},
    {id:"w1u4-l2-x7", after:5, type:"mcq", q:"Ravi’s main news is the deadline. Which sentence puts it in the strongest place?", options:[
      {t:"“By Friday, please send me your hours for the month.”", why:"The deadline is at the start, and the sentence ends on a less important detail."},
      {t:"“Friday is when I need your hours for the month.”", why:"It starts with the new deadline, so the link to the hours comes late."},
      {t:"“Please send me your hours for the month by Friday.”", ok:true, why:"The news, Friday, is at the end, where readers expect new information."},
      {t:"“Your hours for the month, please, by Friday if you can.”", why:"The deadline is last, but “if you can” makes it sound optional."}
    ]},
    {id:"w1u4-l2-x8", after:2, type:"spot", q:"Tap the sentences that start with **brand-new** information and make the paragraph bumpy.", ask:"start with new information", parts:[
      {t:"Our school is changing its lunch menu.", flag:false, why:"This first sentence introduces the topic."},
      " ",
      {t:"The new menu starts on April 7.", flag:false, why:"It starts with the menu, which is known."},
      " ",
      {t:"Vegetarian dishes will be available every day.", flag:true, why:"It starts with a new item. Better: “It includes a vegetarian dish every day.”"},
      " ",
      {t:"A survey in January asked parents for ideas.", flag:true, why:"It starts with something new, a survey. Better: “The dishes came from a survey of parents in January.”"},
      " ",
      {t:"The survey had more than 200 replies.", flag:false, why:"It starts with the survey, mentioned just before."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later. Don’t paste private or work-confidential text into online tools.", tasks:[
     {t:"Fix one bumpy paragraph", how:["Choose one paragraph you need to write this week: an email, a note, a post.","Write its topic string in a column.","Rewrite any sentence that starts with something new to the reader."]},
     {t:"Move the news to the end", how:["Find one sentence where the deadline, number or request is at the start.","Move it to the end and read both versions aloud."]},
     {t:"Reflect", how:["Did your topic string look like one family, or did it jump?","Did you use the passive on purpose anywhere?"]}
   ], proof:"A smoothed tool-library paragraph, a process paragraph in the Writing Lab, and its topic string."},
   read:[
     {book:"wfs", where:"Section 9.2 “Writing Body Paragraphs”", note:"Optional. See how the examples link each sentence to the one before."}
   ],
   sources:[
     {t:"GOV.UK: Writing to GOV.UK standards, Use clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"}
   ]
  },
  /* ===================== LESSON 3 · Transitions that tell the truth ===================== */
  {id:"w1u4-l3", title:"Transitions that tell the truth", minutes:60,
   hook:{q:"Fill the gap: “The store is small. ____, it has the best bread in town.”", options:["Therefore","However","For example"], answer:1,
     reveal:"**However.** The second sentence goes against what you might expect from the first: small store, but great bread. That is a contrast. “Therefore” would claim that the bread is good *because* the store is small, and “For example” would make the bread an example of smallness. A transition is a small word with a big job: it tells the reader how two ideas relate. Choose the wrong one and you tell them something false."},
   goals:[
     "Choose a transition by first naming the relationship between two ideas",
     "Prefer short, everyday transitions in everyday writing",
     "Spot transitions that claim the wrong relationship, and cut ones that add nothing",
     "Link one paragraph to the next"
   ],
   learn:[
    {h:"What a transition does", body:[
      {lead:"A transition is a road sign between two ideas."},
      "Words like *but*, *so*, *also*, *for example* and *then* are **[[transition-signal|transitions]]**. They don’t add new facts. They tell the reader how the next idea relates to the last one: more of the same, the opposite, a result, an example, the next step.",
      "Compare:",
      {ex:"The hotel was close to the beach. The rooms were noisy at night.", label:"No transition"},
      {ex:"The hotel was close to the beach. **But** the rooms were noisy at night.", label:"With a transition"},
      "In the first version, the reader has to guess: is the noise a second good point, a problem, or a result of the beach? In the second, *but* answers the question before the reader asks it. The Federal Plain Language Guidelines list “Use transition words” as one of four rules for paragraphs (Section III.c.2)."
    ]},
    {h:"Choose the relationship first", body:[
      "Don’t start by looking for a nice word. First ask: **how does this idea relate to the last one?** Then pick a word from that group.",
      {fig:'<svg viewBox="0 0 340 300"><g><rect class="d-panel" x="10" y="10" width="64" height="36" rx="6" stroke-width="1.5"/><text x="42" y="33" text-anchor="middle">idea</text><path class="d-ink" d="M74 28 H226" stroke-width="2"/><path class="d-inkf" d="M226 22 L236 28 L226 34 Z"/><rect class="d-lup" x="96" y="14" width="112" height="28" rx="14" stroke-width="1.5"/><text x="152" y="33" text-anchor="middle" font-weight="bold">also</text><rect class="d-panel" x="238" y="10" width="92" height="36" rx="6" stroke-width="1.5"/><text class="s" x="284" y="33" text-anchor="middle">more, same way</text></g><g transform="translate(0 56)"><rect class="d-panel" x="10" y="10" width="64" height="36" rx="6" stroke-width="1.5"/><text x="42" y="33" text-anchor="middle">idea</text><path class="d-ink" d="M74 28 H226" stroke-width="2"/><path class="d-inkf" d="M226 22 L236 28 L226 34 Z"/><rect class="d-rose" x="96" y="14" width="112" height="28" rx="14" stroke-width="1.5"/><text x="152" y="33" text-anchor="middle" font-weight="bold">but</text><rect class="d-panel" x="238" y="10" width="92" height="36" rx="6" stroke-width="1.5"/><text class="s" x="284" y="33" text-anchor="middle">the opposite</text></g><g transform="translate(0 112)"><rect class="d-panel" x="10" y="10" width="64" height="36" rx="6" stroke-width="1.5"/><text x="42" y="33" text-anchor="middle">cause</text><path class="d-ink" d="M74 28 H226" stroke-width="2"/><path class="d-inkf" d="M226 22 L236 28 L226 34 Z"/><rect class="d-gold" x="96" y="14" width="112" height="28" rx="14" stroke-width="1.5"/><text x="152" y="33" text-anchor="middle" font-weight="bold">so</text><rect class="d-panel" x="238" y="10" width="92" height="36" rx="6" stroke-width="1.5"/><text class="s" x="284" y="33" text-anchor="middle">the result</text></g><g transform="translate(0 168)"><rect class="d-panel" x="10" y="10" width="64" height="36" rx="6" stroke-width="1.5"/><text x="42" y="33" text-anchor="middle">claim</text><path class="d-ink" d="M74 28 H226" stroke-width="2"/><path class="d-inkf" d="M226 22 L236 28 L226 34 Z"/><rect class="d-sage" x="96" y="14" width="112" height="28" rx="14" stroke-width="1.5"/><text x="152" y="33" text-anchor="middle" font-weight="bold">for example</text><rect class="d-panel" x="238" y="10" width="92" height="36" rx="6" stroke-width="1.5"/><text class="s" x="284" y="33" text-anchor="middle">a case of it</text></g><g transform="translate(0 224)"><rect class="d-panel" x="10" y="10" width="64" height="36" rx="6" stroke-width="1.5"/><text x="42" y="33" text-anchor="middle">step</text><path class="d-ink" d="M74 28 H226" stroke-width="2"/><path class="d-inkf" d="M226 22 L236 28 L226 34 Z"/><rect class="d-soft" x="96" y="14" width="112" height="28" rx="14" stroke-width="1.5"/><text x="152" y="33" text-anchor="middle" font-weight="bold">then</text><rect class="d-panel" x="238" y="10" width="92" height="36" rx="6" stroke-width="1.5"/><text class="s" x="284" y="33" text-anchor="middle">the next step</text></g></svg>', alt:"Five rows. In each, a box on the left leads by an arrow to a box on the right, with a transition word on the arrow. Idea, also, more in the same way. Idea, but, the opposite. Cause, so, the result. Claim, for example, a case of it. Step, then, the next step.", cap:"Five common relationships, each with an everyday transition."},
      {table:[["Relationship","Everyday words","More formal words"],["Adding","and, also, too","in addition, furthermore"],["Contrast","but, still, yet","however, nevertheless"],["Result","so, that’s why","therefore, as a result"],["Example","for example, like","for instance, such as"],["Time and order","first, then, finally","subsequently"]]},
      "To give a cause, use *because* or *since*. To sum up, use *so* or *in short*. For a longer list, sorted by relationship, see {{transition-words-guide}}. If you can’t name the relationship, the problem is not the word. One of the two sentences may be in the wrong place, or may not belong at all."
    ]},
    {h:"Everyday or formal?", body:[
      "The two columns above mean nearly the same, but they sound different. In emails, messages, notices and most web pages, the everyday words are usually better: *but* rather than *however*, *so* rather than *therefore*, *also* rather than *furthermore*. Formal transitions suit reports, essays and legal texts, where readers expect them.",
      {ex:"Formal: “The venue is available on Friday. However, it is considerably more expensive. Therefore, we recommend Saturday.”\nEveryday: “The venue is open on Friday, but it costs much more. So we suggest Saturday.”", label:"Same message, two registers"},
      "**A myth: “Never start a sentence with *and* or *but*.”** Many people learned this at school. It is a classroom rule, not a rule of English grammar. Good writers have started sentences with *and* and *but* for centuries, and modern usage guides generally accept it. Use it when you want a short, clear turn. Don’t do it in every sentence.",
      {tip:"*However* at the start of a sentence needs a comma after it: “However, it costs more.” *But* doesn’t: “But it costs more.”"}
    ]},
    {h:"Too many transitions", body:[
      "Transitions go wrong in three ways: too many, the wrong one, or too few.",
      "**1. Too many.** When every sentence opens with a transition, the signs stop meaning anything:",
      {ex:"Our team met all its targets this year. Furthermore, we opened two new offices. Moreover, customer complaints fell by a third. In addition, few staff left. Furthermore, we finished the year under budget.", label:"Before: a sign on every sentence"},
      {ex:"Our team had a strong year. We met all our targets and opened two new offices. Customer complaints fell by a third, few staff left, and we finished under budget.", label:"After: the list does the work"}
    ]},
    {h:"The wrong one, or none", body:[
      "**2. The wrong one.** “The new app is faster. **Therefore**, many staff still use the old one.” *Therefore* claims a result, but the second idea is a surprise, so the right sign is *but* or *however*. A wrong transition is worse than none, because it tells the reader something false. Another common slip is using *on the other hand* to add one more point. It introduces the other side of a question, as in “A fixed monthly fee is simple. On the other hand, it costs light users more.”",
      "**3. Too few.** The running club text from lesson 1 had none at all, and the reader had to work out every link.",
      {key:"The delete test: remove the transition. If the link is still clear, leave it out. If the reader would be lost, keep it, and check it names the right relationship."}
    ]},
    {h:"Keep, change or cut", body:[
      {h:"Your turn 1"},
      "This paragraph from a book club’s web page has four transitions. For each one, decide: **keep** it, **change** it (to what?), or **cut** it. Write your answers in your notes or on paper.",
      {ex:"Our book club meets on the first Monday of each month. **However**, we choose the next book at the end of each meeting. **As a result**, members who miss a meeting can vote by email. **For example**, six people voted that way last month. **Therefore**, new members are always welcome.", label:"The paragraph"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"*However:* cut it (or use “At each meeting”). Choosing the next book is not a contrast with meeting monthly.\n*As a result:* change it to “But.” Voting by email is not a result of choosing at the meeting; it is an exception for people who aren’t there.\n*For example:* keep it. Six people voting by email is an example of the rule.\n*Therefore:* cut it. New members aren’t welcome because of email voting. Start a new short paragraph if you want this sentence: “New members are always welcome.”", label:"Model answer to Your turn 1"},
      {ex:"Our book club meets on the first Monday of each month, and at each meeting we choose the next book. But members who miss a meeting can still vote by email. For example, six people voted that way last month.\n\nNew members are always welcome.", label:"The fixed paragraph"},
      "Only one of the four transitions told the truth. That is common in first drafts: we add signs because the text feels choppy, without checking what each sign says."
    ]},
    {h:"Links between paragraphs", body:[
      "Transitions also work between paragraphs. The first sentence of a new paragraph can look back and point forward at the same time:",
      {list:[
        "“**That** covers Monday. Tuesday works differently: …”",
        "“The trial had **one big drawback**: it cost more than we planned.”",
        "“**If** the light doesn’t turn green, try these steps.”",
        "“**By the time** Jonas reached the station, the rain had stopped.”"
      ]},
      "Notice that most of these don’t use a word from the table. A summary phrase (*that*, *one big drawback*) or a time phrase (*by the time…*) can do the same job, often more smoothly.",
      "In **instructions**, time words such as *first*, *next* and *when it has cooled* help, but a numbered list often does the job better. Unit 8 covers instructions. In long texts, **headings** carry part of the load, and Unit 5 covers those."
    ]},
    {h:"Order the steps", body:[
      {h:"Your turn 2"},
      {lab:"write", tool:"outline", task:"w1u4-l3-s1", start:"instructions-jumbled", textLabel:"Your brief", t:"Your turn 2: put the steps in order and link them",
       prompt:"Put the cold brew paragraphs in the order a reader would do them. Then add time transitions where they help the reader follow the steps. Keep each step as its own paragraph, and keep every fact.",
       text:"**Order the steps and link them.**\n\nThe text in the editor explains how to make cold brew coffee, but the paragraphs are in the wrong order.\n\n**Your task:**\n1. In **Outline**, move the paragraphs into the order a reader would do them. Use the up and down buttons, or drag.\n2. Go back to **Draft** and add time transitions such as *First*, *Next*, *Then*, *After that* or *Finally* where they help.\n3. Fix any transition that no longer fits after the move.\n\nDon’t put a transition at the start of every paragraph. Some steps already link back, for example “When it has steeped….”",
       rubric:["The steps are in the order a reader would do them","The paragraph about what you need comes first","I added time words where they help, not on every paragraph","No transition is left in the wrong place after the move","Every fact from the starting text is still there"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"# How to make cold brew coffee\n\nYou will need coarsely ground coffee, cold water, a large jar with a lid, and a paper filter.\n\nFirst, put one cup of ground coffee in the jar and pour in four cups of cold water. Stir it gently so all the coffee gets wet, then close the lid.\n\nNext, leave the jar on the counter or in the fridge for 12 to 18 hours. Longer gives a stronger taste.\n\nWhen it has steeped, pour the coffee slowly through a paper filter into a clean jar. This takes a few minutes, so be patient.\n\nYou can keep the finished cold brew in the fridge for about a week. Mix it with an equal amount of water or milk before you drink it.", label:"Model answer to Your turn 2"},
      "**Why it works.** The list of things you need comes first. The old text started it with “First,” but a list of things isn’t a step, so the model moves *First* to the first real step. Only two paragraphs open with a new time word. “When it has steeped” and “the finished cold brew” already link back, so they need nothing more."
    ]},
    {h:"Write the link", body:[
      {h:"Your turn 3"},
      "For each pair of paragraphs, write the **first sentence of the second paragraph** so that it links back. Write in your notes or on paper.",
      {ol:[
        "A report. Paragraph 1: a three-month trial of later bus times cut late arrivals at a factory by half. Paragraph 2: the trial cost $12,000 more than planned, and the managers must decide if it is worth it.",
        "Setup instructions. Paragraph 1: plug in the router and wait for a green light. Paragraph 2: what to do if the light stays orange (restart it, check the cable, then call support).",
        "A story. Paragraph 1: Aiko leaves the house in heavy rain, late for an interview. Paragraph 2: she arrives at the office, and the person she is meeting is also wet."
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “These results came at a price: the trial cost $12,000 more than planned.”\n2. “If the light stays orange, try these three steps.”\n3. “Twenty minutes later, Aiko ran into the office and found the interviewer drying his hair with a paper towel.”", label:"Models for Your turn 3"},
      "Each model looks back with a short phrase (*these results*, *if the light stays orange*, *twenty minutes later*) and then gives the new point. None of them needs *however* or *furthermore*."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A transition on every sentence","Use one only where the link isn’t clear without it"],["*Therefore* or *as a result* with no real cause","Name the relationship first, then choose"],["*On the other hand* for an extra point","Use *also*; keep *on the other hand* for the other side of a question"],["*Furthermore* and *moreover* in a friendly email","Use *and*, *also*, *but* or *so*"],["Fearing *and* or *but* at the start of a sentence","Use them for a short, clear turn"]]}
    ]},
    {h:"Key words", body:[
      {terms:["transition-signal"]},
      "For the exact meanings of formal transitions in academic writing, see {{cohesion}}. For a quick list by relationship, see {{transition-words-guide}}."
    ]}
   ],
   try:[
    {id:"w1u4-l3-x1", after:0, type:"mcq", q:"“The train was late. ____ I missed the start of the meeting.” Which transition fits?", options:[
      {t:"However,", why:"Missing the meeting is not a contrast with the late train. It follows from it."},
      {t:"For example,", why:"Missing the meeting is not an example of the train being late."},
      {t:"So", ok:true, why:"Missing the meeting is the result of the late train."},
      {t:"On the other hand,", why:"This introduces the other side of a question, not a result."}
    ]},
    {id:"w1u4-l3-x2", after:1, type:"sort", q:"Which relationship does each transition show?", buckets:["Contrast","Result","Example"], items:[
      {t:"but", b:0, why:"*But* shows the opposite of what came before."},
      {t:"however", b:0, why:"*However* is the formal partner of *but*."},
      {t:"so", b:1, why:"*So* shows a result."},
      {t:"as a result", b:1, why:"It names the relationship directly."},
      {t:"for instance", b:2, why:"*For instance* gives an example."},
      {t:"such as", b:2, why:"*Such as* introduces examples inside a sentence."}
    ]},
    {id:"w1u4-l3-x3", after:1, type:"match", q:"Match each relationship to an everyday transition.", pairs:[
      ["Adding one more point of the same kind","also","*Also* adds a point in the same direction."],
      ["Giving the next step in a process","then","*Then* marks the next step in time."],
      ["Showing a surprise or an opposite","but","*But* marks a contrast."],
      ["Showing why something happened","because","*Because* gives the cause."]
    ]},
    {id:"w1u4-l3-x4", after:2, type:"mcq", q:"Tomás starts a sentence in an email with “But.” His colleague says that is bad English. What is most accurate?", options:[
      {t:"The colleague is right: a sentence can never start with *but*", why:"This is a school rule, not a rule of English grammar."},
      {t:"It is only allowed in speech, never in writing", why:"Writers have started sentences with *but* for centuries."},
      {t:"It is fine only if a comma follows it, as in “But, it costs more.”", why:"*But* at the start doesn’t need a comma. *However* does."},
      {t:"It is fine, and it is often clearer than *however* in an everyday email", ok:true, why:"Starting with *but* is accepted by modern usage guides, and it suits everyday writing."}
    ]},
    {id:"w1u4-l3-x5", after:4, type:"mcq", q:"“The new app is faster. Therefore, many staff still use the old one.” What is wrong?", options:[
      {t:"*Therefore* claims a result, but this is a surprise", ok:true, why:"The relationship is contrast, so *but* or *however* tells the truth."},
      {t:"The two sentences are too short and simple to need any transition at all", why:"Short texts need clear links too. The problem is which link."},
      {t:"*Therefore* can’t start a sentence", why:"It can. Here it simply names the wrong relationship."},
      {t:"Nothing is wrong", why:"Speed doesn’t cause people to keep the old app, so *therefore* is false."}
    ]},
    {id:"w1u4-l3-x6", after:4, type:"mcq", q:"You delete “Furthermore” from the start of a sentence, and the link between the two sentences is still clear. What should you do?", options:[
      {t:"Put it back, because every sentence should have a transition", why:"Transitions on every sentence stop meaning anything."},
      {t:"Replace it with *moreover* so the text sounds formal", why:"That swaps one unneeded word for another."},
      {t:"Leave it out", ok:true, why:"That is the delete test: if the link is clear without it, the text is better without it."},
      {t:"Move it to the end of the sentence", why:"Moving it doesn’t make it needed."}
    ]},
    {id:"w1u4-l3-x7", after:7, type:"mcq", q:"Paragraph 1 of a report describes the benefits of a new booking system. Paragraph 2 describes its two problems. Which first sentence for paragraph 2 links best?", options:[
      {t:"“Furthermore, the system has some features.”", why:"*Furthermore* signals more of the same, but paragraph 2 turns to problems."},
      {t:"“But the system has two problems.”", ok:true, why:"It looks back (the system), signals the turn with *but*, and names the new point."},
      {t:"“Paragraph 2 is about problems.”", why:"This announces the topic but doesn’t link or make a point."},
      {t:"“For example, there are two problems.”", why:"The problems are not examples of the benefits."}
    ]},
    {id:"w1u4-l3-x8", after:4, type:"spot", q:"Tap the transitions that signal the **wrong** relationship.", ask:"wrong", parts:[
      "The park opens at 7 a.m. ",
      {t:"Therefore,", flag:true, why:"Closing at dusk is not a result of opening at 7. It is simply the other time. Better: “The park opens at 7 a.m. and closes at dusk.”"},
      " it closes at dusk. Dogs are welcome on a leash. ",
      {t:"For example,", flag:true, why:"Swimming in the pond is not an example of dogs on a leash."},
      " swimming in the pond is not allowed. The pond is deep in places, ",
      {t:"so", flag:false, why:"The deep water is the reason, so “so” tells the truth."},
      " please keep children close. Picnics are welcome, ",
      {t:"but", flag:false, why:"The ban on barbecues is a limit on picnics, so this is a real contrast."},
      " barbecues are not."
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later. Don’t paste private or work-confidential text into online tools.", tasks:[
     {t:"Audit your transitions", how:["Take something you wrote recently: a long email, a report section or a post.","Circle every transition.","For each one, name the relationship it claims. Change the wrong ones, and try the delete test on the rest."]},
     {t:"Swap to everyday words", how:["In one everyday message, replace *however*, *therefore* and *furthermore* with *but*, *so* and *also*.","Read both versions aloud. Which sounds more like you?"]},
     {t:"Reflect", how:["How many transitions did you cut?","Did any of them claim a relationship that wasn’t true?"]}
   ], proof:"A fixed book club paragraph, ordered and linked cold brew steps in the Writing Lab, and three linking sentences."},
   read:[
     {book:"twe2", where:"Appendix D “Transitional Words and Phrases for University Writing”", note:"A longer list, sorted by relationship."},
     {book:"fplg", where:"Section III.c.2 “Use transition words”"}
   ]
  },
  /* ===================== LESSON 4 · Holding it together ===================== */
  {id:"w1u4-l4", title:"Holding it together", minutes:60,
   hook:{q:"A recipe says “the mixture” in step 2, “the batter” in step 3 and “the dough” in step 4. What might a careful reader think?", options:["That these are three different things","That the writer knows a lot of words","Nothing: readers don’t notice"], answer:0,
     reveal:"**That these are three different things.** In a recipe, batter and dough really are different. A reader who follows instructions closely may stop and look for a second bowl. Many of us learned at school to change words so a text doesn’t repeat itself. In practical writing, that habit can confuse readers. This lesson shows what really holds a text together."},
   goals:[
     "Tell cohesion (links in the words) from coherence (sense in the reader’s mind)",
     "Use one term for one thing, and repeat key words on purpose",
     "Make every *it*, *they* and *this* point clearly to one thing",
     "Check that a whole text adds up for its reader"
   ],
   learn:[
    {h:"Links you can see, sense you build", body:[
      {lead:"Two words describe what holds a text together."},
      "**[[cohesion|Cohesion]]** is the links you can see in the words. Examples are a repeated key word, a pronoun such as *it*, a phrase such as *this change* and a transition such as *but*. **[[coherence|Coherence]]** is the sense the reader builds: one clear point, an order they can follow, and no missing steps.",
      "You need both, and one doesn’t guarantee the other. Read this:",
      {ex:"Bus routes in our town are changing in May. Change can be hard for older people. Many older people use the library. The library has opened a new café.", label:"Linked, but where is it going?"},
      "Every sentence links to the one before it: *changing* leads to *change*, then to *older people*, then to *the library*. It is a perfect chain, like those in lesson 2. But the paragraph makes no sense as a whole, because it has no point. The researcher Patricia Carrell made this point in 1982: readers make sense of a text from what they already know, not only from the links on the page.",
      {key:"Cohesion is in the text. Coherence is in the reader’s head. Write for both."}
    ]},
    {h:"Keep key words the same", body:[
      "At school, many of us were told not to repeat words. So we write *the application*, then *the form*, then *your request*, then *the submission*, all for one piece of paper. Style writers call this habit **[[elegant-variation|elegant variation]]**, a name first used by H. W. and F. G. Fowler in *The King’s English* (1906). In a story it can add color. In practical writing, it makes readers wonder whether you mean one thing or four.",
      {fig:'<svg viewBox="0 0 340 250"><text x="85" y="22" text-anchor="middle" font-weight="bold">One word</text><text x="255" y="22" text-anchor="middle" font-weight="bold">Four words</text><path class="d-sage" d="M58 46 V206" stroke-width="3"/><rect class="d-panel" x="14" y="34" width="142" height="30" rx="4" stroke-width="1.5"/><rect class="d-sage" x="22" y="39" width="72" height="20" rx="10" stroke-width="1.5"/><text class="s" x="58" y="54" text-anchor="middle">the form</text><rect class="d-panel" x="14" y="84" width="142" height="30" rx="4" stroke-width="1.5"/><rect class="d-sage" x="22" y="89" width="72" height="20" rx="10" stroke-width="1.5"/><text class="s" x="58" y="104" text-anchor="middle">the form</text><rect class="d-panel" x="14" y="134" width="142" height="30" rx="4" stroke-width="1.5"/><rect class="d-sage" x="22" y="139" width="72" height="20" rx="10" stroke-width="1.5"/><text class="s" x="58" y="154" text-anchor="middle">it</text><rect class="d-panel" x="14" y="184" width="142" height="30" rx="4" stroke-width="1.5"/><rect class="d-sage" x="22" y="189" width="72" height="20" rx="10" stroke-width="1.5"/><text class="s" x="58" y="204" text-anchor="middle">the form</text><rect class="d-panel" x="184" y="34" width="142" height="30" rx="4" stroke-width="1.5"/><rect class="d-rose" x="192" y="39" width="88" height="20" rx="10" stroke-width="1.5"/><text class="s" x="236" y="54" text-anchor="middle">application</text><rect class="d-panel" x="184" y="84" width="142" height="30" rx="4" stroke-width="1.5"/><rect class="d-gold" x="192" y="89" width="88" height="20" rx="10" stroke-width="1.5"/><text class="s" x="236" y="104" text-anchor="middle">the form</text><rect class="d-panel" x="184" y="134" width="142" height="30" rx="4" stroke-width="1.5"/><rect class="d-lup" x="192" y="139" width="88" height="20" rx="10" stroke-width="1.5"/><text class="s" x="236" y="154" text-anchor="middle">request</text><rect class="d-panel" x="184" y="184" width="142" height="30" rx="4" stroke-width="1.5"/><rect class="d-soft" x="192" y="189" width="88" height="20" rx="10" stroke-width="1.5"/><text class="s" x="236" y="204" text-anchor="middle">submission</text><text x="304" y="104" text-anchor="middle" font-weight="bold">?</text><text x="304" y="154" text-anchor="middle" font-weight="bold">?</text><text x="304" y="204" text-anchor="middle" font-weight="bold">?</text><text class="s" x="85" y="238" text-anchor="middle">one thread</text><text class="s" x="255" y="238" text-anchor="middle">one thing, or four?</text></svg>', alt:"Two columns of four sentence bars. Left, titled one word: each sentence has a green chip reading the form, the form, it, the form, joined by one green line. Right, titled four words: chips of different colors read application, the form, request, submission, with question marks beside three of them.", cap:"Repeating a key term makes one clear thread. Changing it can make readers think there are several things."},
      "The Federal Plain Language Guidelines say: “Use the same term consistently for a specific thought or object” (Section III.a.3.iv). Compare:",
      {ex:"Before: “Fill out the application by May 1. Send the form to the office. Once we receive your request, we will check the submission within a week.”\nAfter: “Fill out the form and send it to the office by May 1. We will check your form within a week of receiving it.”", label:"Before and after"},
      "Repeating a **key term** is not a mistake. It is one of the strongest links you have. Change other words that repeat by accident (*really… really*, *good… good*), but keep the key term steady.",
      {tip:"The Writing Lab’s **Check** tool marks words that repeat close together. That mark is a guess, not a rule. If the word is your key term, keep it."}
    ]},
    {h:"Clear pointers: it, they, this", body:[
      "Words like *it*, *they*, *she*, *this* and *these* point back to something. Each must point to **one** thing the reader can find at once. Problems with this are called problems of **[[pronoun-reference|pronoun reference]]**.",
      {table:[["Unclear","Clear"],["“Mira told Jo that her train was late.” (Whose train?)","“Mira told Jo, ‘My train is late.’” or “Jo’s train was late, and Mira told her.”"],["“Take the laptop out of the bag and put it on the desk.” (The laptop or the bag?)","“Take the laptop out of the bag and put the laptop on the desk.”"],["“Fares rose by 20% and routes were cut. This upset many riders.” (Which part?)","“Fares rose by 20% and routes were cut. The route cuts upset many riders.”"]]},
      "When *this* points back to a whole idea, add a noun that sums it up: *this rise*, *this change*, *these problems*. Call it a **[[summary-noun|summary noun]]**. It tells the reader exactly what *this* means, and it keeps old information first, as lesson 2 showed.",
      {key:"If an *it*, *they* or *this* could point to two things, repeat the noun."}
    ]},
    {h:"Find the loose threads", body:[
      {h:"Your turn 1"},
      "This paragraph is from a gym’s email to members. Find (a) every name used for the one key thing, and (b) every pointer that is unclear. Then rewrite the paragraph. Write in your notes or on paper.",
      {ex:"From June 1, members must book the climbing wall online before they use it. The booking app opens 48 hours ahead, and each reservation lasts one hour. If you can’t come, please cancel your slot so another member can take it. Staff will check this at the door, and they will ask you to show it on your phone.", label:"The paragraph"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"(a) Names for one thing: booking, reservation, slot. The paragraph uses three words for one booking.\n(b) Unclear pointers: “this” (the booking? the rule?); “it” in the last sentence (the booking? the app?).\n\nRewrite: “From June 1, members must book the climbing wall online before they use it. Bookings open in the app 48 hours ahead, and each booking lasts one hour. If you can’t come, please cancel your booking so another member can use the wall. At the door, staff will ask to see your booking on your phone.”", label:"Model answer to Your turn 1"},
      "The rewrite uses *booking* every time, and it replaces the unclear *this* and *it* with the noun. The paragraph repeats *booking* four times, and it is easier to read, not harder."
    ]},
    {h:"Coherence: does it add up?", body:[
      "Cohesion is easy to check in the words. Coherence needs a reader’s eye. Ask four questions:",
      {ol:[
        "**Is there a point?** Each paragraph has one job, and the reader can find it (lesson 1).",
        "**Can the reader follow the order?** Use time order, most important first, or problem then solution. Unit 5 covers these patterns.",
        "**Is a step missing?** Writers know their subject, so they skip steps that seem obvious. Readers can’t fill the gap.",
        "**Does the reader know every term?** A word you use every day at work may be new to your reader. Explain it once, or use a plain word."
      ]},
      "The best test is a real reader. Ask someone to read your text and then tell you, in their own words, what it says and what they would do next. If their answer differs from what you meant, the text isn’t coherent for them yet. The Federal Plain Language Guidelines call this a **paraphrase test** (Section V.a).",
      {ex:"A new volunteer reads: “Sign in on the sheet, then start on the usual tasks.” She doesn’t know where the sheet is, or what the usual tasks are. The writer had skipped two steps.\nFixed: “Sign in on the sheet by the front door. Then sort the donated books into the boxes marked Fiction, Non-fiction and Children.”", label:"A missing step"}
    ]},
    {h:"One thread, start to finish", body:[
      {h:"Your turn 2"},
      {lab:"write", tool:"check", task:"w1u4-l4-s1", words:[80,140], textLabel:"Your brief", t:"Your turn 2: one thread, start to finish",
       prompt:"Write one paragraph for a neighborhood website that explains how the community fridge works. Use one name for the fridge all the way through, make every pointer clear, and use “this” or “these” with a noun at least once. Then run Check and decide which repeated words to keep.",
       text:"**One thread, start to finish.**\n\nYour neighborhood has a new community fridge. Write **one paragraph** for the neighborhood website that explains how it works.\n\n**Facts:**\n- It is outside the community center on Park Street.\n- It is open 24 hours a day.\n- Anyone can leave food, and anyone can take food, with no questions asked.\n- You can leave fresh fruit and vegetables, bread, and sealed packaged food that is still in date.\n- Don’t leave raw meat, opened food or alcohol.\n- A volunteer checks it every morning and removes anything old.\n\n**Your task:** use **one name** for the fridge all the way through. Make every *it*, *they* and *this* point clearly to one thing. Use *this* or *these* with a noun at least once.\n\nThen run **Check**. It will mark *fridge* and *food* many times. That’s expected. For each repeated word, decide: is it your key term (keep it), or an accident (change it)?",
       rubric:["I used one name for the fridge all the way through","Every *it*, *they* and *this* points clearly to one thing","I used *this* or *these* with a noun at least once","After Check, I kept key terms and changed only accidental repeats","A neighbor could explain the rules back after one reading"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Our community fridge is outside the community center on Park Street. The fridge is open 24 hours a day. Anyone can leave food in the fridge, and anyone can take food from it, with no questions asked. You can leave fresh fruit and vegetables, bread, and sealed packaged food that is still in date. Please don’t leave raw meat, opened food or alcohol. These rules keep the food safe for everyone. Every morning, a volunteer checks the fridge and removes anything old.", label:"Model answer to Your turn 2 (82 words)"},
      "**Why it works.** The paragraph says *the fridge* or *it* every time, never *the unit* or *the cooler*. Each *it* comes right after *the fridge*, so it can’t point anywhere else. *These rules* sums up the two sentences before it. When the lab’s Check marks *fridge* and *food* as repeated, the writer keeps both: they are the key terms."
    ]},
    {h:"Read like a stranger", body:[
      {h:"Your turn 3"},
      "Find a short text that someone else wrote for the public: a notice in a building, the instructions for an appliance, a page on a public website. Don’t use anything private. Read it slowly and mark:",
      {ol:[
        "every name used for its main thing (is it one word, or several?)",
        "every *it*, *they* and *this*, and what each points to",
        "any place where you had to read a sentence twice"
      ]},
      "Then write one sentence: what is the biggest change that would help a reader? An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Text: the instructions for a water filter jug.\nNames for the main thing: “the cartridge,” “the filter,” “the unit.” In one place, “the unit” seems to mean the whole jug.\nPointers: “Rinse it before use”: the cartridge or the jug? “This may take a few minutes”: rinsing or filling?\nRead twice: “Soak, then insert, then discard the first two fillings.”\nBiggest change: “Use ‘cartridge’ for the part you replace and ‘jug’ for the whole thing, and never ‘unit’.”", label:"Example for Your turn 3"},
      "Texts like these are written by people who know the product well. To them, *cartridge* and *filter* are obviously the same thing. To a new reader, they are not. That is why coherence is in the reader’s head."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Changing the name of one thing to avoid repetition","Use one term for one thing; repeat it"],["An *it* or *they* that could point to two things","Repeat the noun"],["*This* on its own for a whole idea","Use *this* plus a summary noun: *this change*, *these rules*"],["Links in every sentence, but no point","Check coherence: point, order, no missing steps"],["Trusting your own reading only","Ask a reader to tell back what the text says"]]}
    ]},
    {h:"Key words", body:[
      {terms:["cohesion","coherence","elegant-variation","pronoun-reference","summary-noun"]}
    ]}
   ],
   try:[
    {id:"w1u4-l4-x1", after:0, type:"mcq", q:"Which statement about cohesion and coherence is accurate?", options:[
      {t:"A text with many links between sentences always makes sense", why:"The bus routes paragraph shows that a perfect chain can still have no point."},
      {t:"Coherence means using as many transitions as you can in a text", why:"Transitions are one kind of cohesion. Coherence is the sense the reader builds."},
      {t:"They are two words for the same thing", why:"They are related but different. A text can have one without the other."},
      {t:"Cohesion is visible links; coherence is overall sense", ok:true, why:"That is the difference: one is in the text, the other in the reader’s head."}
    ]},
    {id:"w1u4-l4-x2", after:0, type:"sort", q:"Is each one mainly about **cohesion** (links in the words) or **coherence** (sense for the reader)?", buckets:["Cohesion","Coherence"], items:[
      {t:"Repeating the key term “the form”", b:0, why:"A repeated word is a visible link."},
      {t:"Using “this change” to point back", b:0, why:"A summary noun is a visible link."},
      {t:"The text has one clear point", b:1, why:"A point is part of the sense the reader builds."},
      {t:"No step is missing for a new reader", b:1, why:"Missing steps break the sense, even when the words link."},
      {t:"A transition such as “but”", b:0, why:"Transitions are visible links."}
    ]},
    {id:"w1u4-l4-x3", after:1, type:"mcq", q:"A lease says “the tenant” in clause 1, “the renter” in clause 2 and “the occupant” in clause 3. What is the best fix?", options:[
      {t:"Keep all three, because varied words read better", why:"In a lease, three words can suggest three different people."},
      {t:"Use “the tenant” every time", ok:true, why:"Use one term for one person. Repeating the key term is a strong link, not a mistake."},
      {t:"Replace them all with “they”", why:"Pronouns alone can become unclear in a long document."},
      {t:"Use each word once in every clause", why:"That adds confusion instead of removing it."}
    ]},
    {id:"w1u4-l4-x4", after:2, type:"mcq", q:"“Dev asked Omar if his bike was fixed.” Dev means his own bike. Which rewrite removes the doubt?", options:[
      {t:"“Dev asked Omar, ‘Is my bike fixed?’”", ok:true, why:"Quoting Dev makes it clear the bike is his."},
      {t:"“Dev asked Omar if his own bike was fixed.”", why:"“His own” can still mean Dev or Omar."},
      {t:"“Dev asked Omar if the bike was fixed.”", why:"Now we don’t know whose bike it is."},
      {t:"“He asked him if his bike was fixed.”", why:"More pronouns make it less clear, not more."}
    ]},
    {id:"w1u4-l4-x5", after:2, type:"mcq", q:"“The council raised parking fees and shortened library hours. This angered many residents.” What is the best change?", options:[
      {t:"Replace “This” with “It”", why:"“It” is no clearer than “this.”"},
      {t:"Delete the second sentence about residents", why:"The reaction is useful information. It needs a clear pointer."},
      {t:"Write “These two changes”", ok:true, why:"A summary noun says exactly what angered people. If only one change did, name that one instead."},
      {t:"Add “However,” before “This”", why:"There is no contrast, and the pointer is still unclear."}
    ]},
    {id:"w1u4-l4-x6", after:1, type:"mcq", q:"Ngozi writes instructions for a form. The Writing Lab’s Check marks “form” as repeated five times. What should she do?", options:[
      {t:"Replace some with “application,” “document” and “paperwork”", why:"That is elegant variation: it can make readers think there are several papers."},
      {t:"Delete every second sentence that contains it", why:"That removes information, not repetition."},
      {t:"Replace them all with “it”", why:"Too many pronouns make pointers unclear."},
      {t:"Keep “form,” because it is the key term", ok:true, why:"The mark is a guess. Repeating a key term keeps one clear thread."}
    ]},
    {id:"w1u4-l4-x7", after:5, type:"mcq", q:"A new volunteer reads: “Sign in, then start on the usual tasks.” She doesn’t know where to sign in or what the tasks are. What is the problem?", options:[
      {t:"The writer used too many transitions in one short sentence", why:"There is only one transition, and it is correct."},
      {t:"Steps are missing for a new reader", ok:true, why:"The text links well, but a new reader can’t follow it. That is a coherence problem."},
      {t:"The sentence is in the passive", why:"It is in the active. The problem is missing information."},
      {t:"The pronouns are unclear", why:"There are no unclear pronouns. Two steps are missing."}
    ]},
    {id:"w1u4-l4-x8", after:2, type:"spot", q:"Tap the pointers (*it*, *them*, *this*) that are **unclear**.", ask:"unclear", parts:[
      "Put the battery in the charger and plug ",
      {t:"it", flag:true, why:"Does *it* mean the battery or the charger? Repeat the noun: “plug the charger in.”"},
      " in. Charge the battery overnight before you use ",
      {t:"it", flag:false, why:"Only the battery is used, and it is the noun just before, so “it” is clear."},
      " for the first time. If the new batteries don’t fit your old chargers, take ",
      {t:"them", flag:true, why:"The batteries or the chargers? Say which."},
      " back to the store. Batteries last about two years. ",
      {t:"This", flag:true, why:"This what? Add a noun: “This lifespan” or “This two-year life.”"},
      " depends on how often you charge them."
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later. Don’t paste private or work-confidential text into online tools.", tasks:[
     {t:"One term for one thing", how:["Choose a text you are writing that explains something: instructions, a policy, a long email.","List every name you used for its main thing.","Choose one, and use it all the way through."]},
     {t:"A tell-back test", how:["Ask a friend or coworker to read a short text you wrote (nothing private).","Ask them: “What does this say, and what would you do next?”","Fix any place where their answer differs from what you meant."]},
     {t:"Reflect", how:["Did you find any *it* or *this* that could point to two things?","How did it feel to repeat a key term on purpose?"]}
   ], proof:"A fixed climbing wall email, a community fridge paragraph in the Writing Lab, and notes on one public text."},
   read:[
     {book:"fplg", where:"Section III.a.3.iv “Use the same term consistently for a specific thought or object”"},
     {book:"fplg", where:"Section V.a “Paraphrase Testing”", note:"Optional. How to check whether readers understand what you meant."}
   ]
  },
  /* ===================== LESSON 5 · Paragraph length on screen and paper ===================== */
  {id:"w1u4-l5", title:"Paragraph length on screen and paper", minutes:65,
   hook:{q:"A paragraph of 120 words fills about 8 lines on a printed page. About how many lines does it fill on a phone, at a normal text size?", options:["About 8, the same as on paper","About 16 to 20","About 40"], answer:1,
     reveal:"**About 16 to 20.** A phone column is narrow, so it holds only about six to eight words per line, while a printed page holds about twice as many. The exact number depends on the screen and the text size. But the same paragraph that looks normal on paper can fill most of a phone screen. That is why paragraph length depends on where your words will be read."},
   goals:[
     "Explain why the same paragraph feels longer on a phone than on paper",
     "Use what plain language guides and reading research say about paragraph length",
     "Decide when to split a paragraph, when to join, and when to use a list",
     "Break messages, emails and dialogue in stories into paragraphs",
     "Do the unit’s starting task again, and compare"
   ],
   learn:[
    {h:"Same words, different screen", body:[
      {lead:"A paragraph has no fixed size. Its size depends on the width of the column it is read in."},
      {fig:'<svg viewBox="0 0 340 260"><rect class="d-panel" x="14" y="10" width="150" height="196" rx="2" stroke-width="2"/><rect class="d-softf" x="28" y="30" width="122" height="4"/><rect class="d-softf" x="28" y="42" width="122" height="4"/><rect class="d-softf" x="28" y="54" width="122" height="4"/><rect class="d-softf" x="28" y="66" width="122" height="4"/><rect class="d-softf" x="28" y="78" width="122" height="4"/><rect class="d-softf" x="28" y="90" width="122" height="4"/><rect class="d-softf" x="28" y="102" width="122" height="4"/><rect class="d-softf" x="28" y="114" width="70" height="4"/><rect class="d-panel" x="206" y="10" width="112" height="196" rx="14" stroke-width="2"/><rect class="d-softf" x="216" y="30" width="92" height="4"/><rect class="d-softf" x="216" y="39" width="92" height="4"/><rect class="d-softf" x="216" y="48" width="92" height="4"/><rect class="d-softf" x="216" y="57" width="92" height="4"/><rect class="d-softf" x="216" y="66" width="92" height="4"/><rect class="d-softf" x="216" y="75" width="92" height="4"/><rect class="d-softf" x="216" y="84" width="92" height="4"/><rect class="d-softf" x="216" y="93" width="92" height="4"/><rect class="d-softf" x="216" y="102" width="92" height="4"/><rect class="d-softf" x="216" y="111" width="92" height="4"/><rect class="d-softf" x="216" y="120" width="92" height="4"/><rect class="d-softf" x="216" y="129" width="92" height="4"/><rect class="d-softf" x="216" y="138" width="92" height="4"/><rect class="d-softf" x="216" y="147" width="92" height="4"/><rect class="d-softf" x="216" y="156" width="92" height="4"/><rect class="d-softf" x="216" y="165" width="92" height="4"/><rect class="d-softf" x="216" y="174" width="50" height="4"/><text x="89" y="228" text-anchor="middle" font-weight="bold">Printed page</text><text class="s" x="89" y="246" text-anchor="middle">about 8 lines</text><text x="262" y="228" text-anchor="middle" font-weight="bold">Phone</text><text class="s" x="262" y="246" text-anchor="middle">about 17 lines</text></svg>', alt:"Left: a printed page with one paragraph of eight lines near the top and white space below. Right: a phone with the same paragraph in seventeen short lines that fill most of the screen.", cap:"The same 120-word paragraph on a printed page and on a phone. Line counts vary with the screen and text size."},
      "On a phone, a paragraph that felt normal on paper becomes a **[[wall-of-text|wall of text]]**: a long gray block with no place to rest. Readers on a small screen see less of the text at a time, so each break matters more.",
      "A paragraph break also does a second job: it creates **[[white-space|white space]]**, which shows the reader where one idea ends. On a phone, a short paragraph gives the eye a place to stop and decide whether to read on."
    ]},
    {h:"What guides and research say", body:[
      "Plain language guides agree that paragraphs for the public should be short:",
      {list:[
        "The Federal Plain Language Guidelines: “Write short paragraphs” and “Cover only one topic in each paragraph” (Section III.c.3 and III.c.4).",
        "The UK government’s guide for GOV.UK pages: “Paragraphs should have no more than 5 sentences each.” It also suggests splitting sentences over 25 words."
      ]},
      "Research on screen reading points the same way. In a 1997 study, Jakob Nielsen found that 79% of his test users always **scanned** a new web page; only 16% read word by word. His advice included **one idea per paragraph**. Later eye-tracking work by his group (first in 2006, and reviewed by Kara Pernice in 2017) found that people often scan in an F shape. The group sees this as a sign of weak formatting, which short paragraphs and clear first sentences help to fix.",
      "**A myth: “People don’t read online at all.”** They do. They scan first, to decide what is worth their time, and then read closely the parts that matter to them. Short paragraphs with clear first sentences help them do both.",
      {key:"On screens, write short paragraphs with one idea each, and put the point first. A maximum of five sentences is a good guide for the web."}
    ]},
    {h:"Split, join, or make a list", body:[
      "Short is not the same as chopped. Use the job of the paragraph to decide:",
      {list:[
        "**Split** when a new job starts: a new step, a new point, the move from problem to solution, a new speaker in a story.",
        "**Keep together** sentences that explain, give an example or give a reason for the point just made. Splitting them breaks the link.",
        "**Make a list** when you have three or more items of the same kind: things to bring, steps, options. Unit 5 covers lists and headings.",
        "**Use a [[one-sentence-paragraph|one-sentence paragraph]]** on purpose, for one key fact or a strong turn. Once or twice in a text is plenty."
      ]},
      "A page made only of one-sentence paragraphs looks like a list, and the reader loses the links between ideas. The running club text from lesson 1 had a similar problem: nine short sentences with no links between them.",
      {ex:"Short and linked: “The pool closes for repairs from August 4 to 18. During those two weeks, members can swim free at the Northside pool. Bring your card.”\nChopped:\n“The pool closes for repairs.\n\nIt will be from August 4 to 18.\n\nThere is another pool.\n\nIt is the Northside pool.”", label:"One short paragraph, or four tiny ones"},
      "On **paper**, paragraphs for continuous reading are often longer: in a report, a letter, an essay or a story. The column is wider, and the reader has already decided to read. Even there, one job per paragraph still holds."
    ]},
    {h:"Break the wall", body:[
      {h:"Your turn 1"},
      {lab:"write", tool:"outline", task:"w1u4-l5-s1", start:"webpage-wall", words:[170,260], textLabel:"Your brief", t:"Your turn 1: break the wall",
       prompt:"Break the community garden page into short paragraphs with one job each. Start each paragraph with its point. You may reorder paragraphs so the most useful information comes early. Keep every fact.",
       text:"**Break the wall.**\n\nThe editor has the welcome page of a community garden’s website. Everything is in one long paragraph. On a phone, it fills more than a whole screen.\n\n**Your task:**\n1. Split the text into **short paragraphs**, each with **one job**: what the garden is, how to join, cost, members’ jobs, workshops, opening times.\n2. Start each paragraph with its point.\n3. Open **Outline** and read the first sentences alone. Move paragraphs if a different order would help a new visitor.\n4. Break up any sentence that is longer than about 25 words.\n\nKeep every fact. Don’t add headings yet: Unit 5 covers those.",
       rubric:["Each paragraph has one job","No paragraph has more than five sentences","Each paragraph starts with its point","Read alone, my first sentences tell a visitor what the garden offers and how to join","Every fact from the starting text is still there"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"The Maple Lane Community Garden is a volunteer-run garden on the corner of Maple Lane and Fourth Avenue, where an old parking lot used to be. We grow vegetables, herbs and flowers, and we welcome new members of every age and skill level.\n\nTo join, fill out a form and come to a welcome session. You can pick up the form at the garden shed on Saturday mornings, or ask us for it by email. Welcome sessions are on the first Saturday of every month at 10 a.m. and last about an hour.\n\nPlots cost a small yearly fee, which covers water and tools. A few plots are free for people who can’t pay, so please ask.\n\nMembers help with shared jobs, such as weeding the paths and turning the compost, for two hours each month. We also have workdays every second Sunday.\n\nOur free workshops on composting, saving seeds and growing food in small spaces are open to everyone, members or not.\n\nThe garden is open every day from March to November, from 7 a.m. until dusk. Dogs are welcome on a leash but must stay on the paths.", label:"Model answer to Your turn 1"},
      "**Why it works.** The model has six paragraphs for six jobs. It moves “how to join” up to second place, because that is what most new visitors want to know. The longest sentence of the original (more than 50 words) became two shorter ones. One paragraph is a single sentence, because the workshops are one simple fact."
    ]},
    {h:"Messages, emails and stories", body:[
      "Each kind of writing has its own habits:",
      {table:[["Where","Usual habit"],["Chat and text messages","One message, one point. Short lines. Many people send a new message for each point."],["Emails","Paragraphs of one to four sentences, with a blank line between them. The request or main point goes in the first paragraph."],["Reports and letters on paper","Longer paragraphs are fine, but each has one job and a clear first sentence."],["Stories","A new paragraph for each new speaker. Long paragraphs slow the story down; short ones speed it up."]]},
      "The story rule surprises some writers. In English fiction, each time a different character speaks, a new paragraph starts. A character’s actions go in the same paragraph as their words. This helps the reader know who is talking without “she said” on every line."
    ]},
    {h:"Paragraph a scene", body:[
      {h:"Your turn 2"},
      "This short scene is printed as one paragraph. Decide where the paragraph breaks should go. Write the scene out in your notes or on paper with the breaks, or mark them with a slash ( / ).",
      {ex:"The bakery was still dark when Elif knocked. A light came on, and the door opened a few inches. “We’re not open until seven,” said the old man inside. “I know,” Elif said. “I’m not here for bread. I think this belongs to you.” She held out the brown wallet she had found on the bus. He stared at it for a long moment. Then he opened the door wide. “Come in,” he said. “The first loaf is almost ready.”", label:"The scene"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"The bakery was still dark when Elif knocked. A light came on, and the door opened a few inches.\n\n“We’re not open until seven,” said the old man inside.\n\n“I know,” Elif said. “I’m not here for bread. I think this belongs to you.” She held out the brown wallet she had found on the bus.\n\nHe stared at it for a long moment. Then he opened the door wide. “Come in,” he said. “The first loaf is almost ready.”", label:"Model answer to Your turn 2"},
      "There are four paragraphs: the setting, the man’s words, Elif’s words with her action, and the man’s action with his words. Elif’s action (holding out the wallet) stays with her speech. The man’s long stare gets its own beat at the start of the last paragraph, which slows the moment down."
    ]},
    {h:"Your final paragraph", body:[
      {h:"Your turn 3"},
      "Now do the unit’s starting task again. Don’t look at your first version until you finish.",
      {lab:"write", tool:"draft", task:"w1u4-l1-s0-after", start:"paragraph-noflow", words:[50,110], textLabel:"Your brief", t:"Final task: make a paragraph flow",
       prompt:"Rewrite the running club text so it reads smoothly, using what you learned in this unit. Keep every fact and add no new facts. Use one or two paragraphs. When you finish, tap ☆ Save a version, then tap ⇄ Before and after to compare with your version from lesson 1.",
       text:"**Final task: make a paragraph flow.**\n\nA running club wants a short piece for its newsletter, for people who have never run before. A volunteer wrote nine true sentences. Each one is fine alone, but together they jump around.\n\n**Your task:** rewrite the text so it reads smoothly. Use what you learned in this unit:\n- one job per paragraph, with the point first\n- old information first, new information last\n- transitions only where they tell the truth\n- steady key words and clear pointers\n- a paragraph length that suits a newsletter read on a phone\n\nKeep all the facts, and don’t add new ones. **Length:** about 50 to 110 words.\n\nWhen you finish, tap **☆ Save a version**. Then tap **⇄ Before and after** at the top of the task: it shows your lesson 1 version beside this one (“Both texts”), then “Changes marked.”",
       rubric:["Every fact from the starting text is still there, and I added none","Each paragraph has one job, and its first sentence gives the point","Each sentence after the first starts with something the reader already knows","Every transition names a true relationship","I compared this version with my starting paragraph using ⇄ Before and after"]},
      "Then compare. A model and some questions are at the start of the next part."
    ]},
    {h:"Compare your two versions", body:[
      {ex:"Many people want to start running, but some beginners give up in the first month. A plan helps you keep going. Progress is slow at first, but most people can run for thirty minutes after about eight weeks.\n\nYour plan doesn’t have to be hard. Walking breaks are fine. Rest days are part of training, because running every day can cause injuries. Good shoes matter too.", label:"One possible final version (66 words)"},
      "The model uses two paragraphs: why a plan helps, and what goes into it. The first paragraph begins with the reader’s wish and ends on the hopeful fact, eight weeks. The second paragraph starts with *your plan*, which is already known, and each sentence adds one thing a beginner should know. The transitions are few, and each one is true: *but* twice (a surprise), *because* (a cause) and *too* (one more point).",
      "Now tap ⇄ Before and after to see your two versions side by side. Ask:",
      {ol:[
        "Does my new first sentence tell the reader what the piece is about?",
        "Is each paragraph doing one job?",
        "Write the topic string of each version. Which one reads like one family?",
        "Which transitions did I add, cut or change? Does each one tell the truth?",
        "Which version would I rather read on a phone?"
      ]},
      "If your first version was already good, that is fine. Look for one small thing you would now do differently."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Paper-length paragraphs on a web page or in an email","Short paragraphs, one idea each, point first"],["Chopping every sentence into its own paragraph","Keep a point and its reasons and examples together"],["A paragraph of five items joined by commas","Use a list"],["One-sentence paragraphs all through a text","Use them once or twice, for emphasis"],["Two speakers in one paragraph of a story","A new paragraph for each new speaker"]]}
    ]},
    {h:"Key words", body:[
      {terms:["wall-of-text","one-sentence-paragraph","white-space","paragraph-break"]},
      "For a summary of the whole unit, see {{paragraph-craft}} and {{information-flow}}."
    ]}
   ],
   try:[
    {id:"w1u4-l5-x1", after:0, type:"mcq", q:"Why does a paragraph that looks normal on paper often feel too long on a phone?", options:[
      {t:"Phones always show letters much larger than printed pages do", why:"Text sizes are similar. The difference is the column width."},
      {t:"People read more slowly on screens", why:"Reading speed isn’t the main reason. The shape of the block changes."},
      {t:"Phones remove the paragraph breaks", why:"Breaks stay. The paragraph itself gets taller."},
      {t:"The narrow column fits fewer words on each line", ok:true, why:"About half as many words per line means about twice as many lines."}
    ]},
    {id:"w1u4-l5-x2", after:1, type:"mcq", q:"What does the GOV.UK writing guide say about paragraph length?", options:[
      {t:"Paragraphs should have at least five sentences", why:"Five is the maximum, not the minimum."},
      {t:"Paragraphs should have no more than five sentences", ok:true, why:"That is the guide’s rule for its web pages."},
      {t:"Every paragraph should be exactly one sentence", why:"The guide gives a maximum, not a fixed length."},
      {t:"Paragraph length doesn’t matter on the web", why:"The guide sets a maximum because length matters."}
    ]},
    {id:"w1u4-l5-x3", after:1, type:"mcq", q:"In Jakob Nielsen’s 1997 study, what did most test users do with a new web page?", options:[
      {t:"They read it word by word from the top", why:"Only 16% did that."},
      {t:"They didn’t read it at all", why:"They scanned it, which is a kind of reading."},
      {t:"They scanned it", ok:true, why:"In the study, 79% always scanned a new page."},
      {t:"They printed it to read later", why:"The study didn’t report that."}
    ]},
    {id:"w1u4-l5-x4", after:2, type:"sort", q:"In an email, should each sentence **start a new paragraph** or **stay with the one before**?", buckets:["New paragraph","Stay together"], items:[
      {t:"A move from the problem to your proposed solution", b:0, why:"A new job starts."},
      {t:"An example of the point you just made", b:1, why:"Examples belong with their point."},
      {t:"The reason for the request you just made", b:1, why:"Splitting would break the link between request and reason."},
      {t:"A separate piece of news on a different topic", b:0, why:"A different topic needs its own paragraph."},
      {t:"The time of the meeting you just announced", b:1, why:"It is a detail of the same point."}
    ]},
    {id:"w1u4-l5-x5", after:2, type:"mcq", q:"Ana splits every sentence of a long email into its own paragraph, to make it easy to read on a phone. What is the most likely result?", options:[
      {t:"The links between ideas get lost", ok:true, why:"Chopped text hides which sentences belong together."},
      {t:"The email is as clear as it can be", why:"Short paragraphs help only when related sentences stay together."},
      {t:"The email becomes shorter", why:"The words are the same; only the breaks change."},
      {t:"Phones will join the short paragraphs back together", why:"Phones keep the breaks the writer chose."}
    ]},
    {id:"w1u4-l5-x6", after:5, type:"mcq", q:"In a story, Kofi writes: “Where were you?” asked Dee. “At the station,” her brother said. Both lines are in one paragraph. What is the usual fix?", options:[
      {t:"Start a new paragraph when the brother speaks", ok:true, why:"In English fiction, each new speaker gets a new paragraph."},
      {t:"Add a semicolon between the two lines", why:"Punctuation doesn’t replace the paragraph break for a new speaker."},
      {t:"Leave it, because dialogue never needs breaks", why:"Breaks show the reader who is speaking."},
      {t:"Put both lines in one sentence", why:"That makes it harder, not easier, to tell the speakers apart."}
    ]},
    {id:"w1u4-l5-x7", after:2, type:"mcq", q:"A paragraph says: “Bring a water bottle, a hat, sunscreen, a snack, and walking shoes.” It will be read on phones. What would help most?", options:[
      {t:"Split it into five one-sentence paragraphs", why:"That chops the text without making the items easier to check."},
      {t:"Add “furthermore” before each item", why:"Transitions don’t help a list of things to bring."},
      {t:"Leave it as it is, because it is one sentence", why:"It works, but a list is easier to scan and check."},
      {t:"Turn the items into a short list", ok:true, why:"Five items of the same kind read best as a list."}
    ]},
    {id:"w1u4-l5-x8", after:5, type:"match", q:"Match each kind of writing to its usual paragraph habit.", pairs:[
      ["A chat message","One message, one point","Chat readers expect very short turns."],
      ["A work email","One to four sentences, with the request first","Email readers scan on many screen sizes."],
      ["A printed report","Longer paragraphs, each with one job","Readers of print have a wider column and have chosen to read."],
      ["A story with dialogue","A new paragraph for each new speaker","This shows who is talking."]
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later. Don’t paste private or work-confidential text into online tools.", tasks:[
     {t:"The phone test", how:["Write or choose an email or post you will send this week.","Before you send it, look at it on a phone, or make your window narrow.","Split any paragraph that fills more than half the screen, at the point where a new job starts."]},
     {t:"Fix a wall", how:["Find a long block of text in something you wrote for others (not anything private).","Break it into one-job paragraphs, each starting with its point. Turn any group of three or more items into a list."]},
     {t:"Reflect on the unit", how:["Compare your starting and final paragraphs in the Writing Lab.","Which habit from this unit will you use most?"]}
   ], proof:"A garden page in short parts, a scene with breaks, and your final paragraph next to your first one."},
   read:[
     {book:"fplg", where:"Section III.c.3 “Write short paragraphs”"},
     {book:"govukw", where:"Writing guidelines: “Use clear language”", note:"The rules on paragraph and sentence length for GOV.UK pages."}
   ],
   sources:[
     {t:"Nielsen Norman Group: How Users Read on the Web (1997)", url:"https://www.nngroup.com/articles/how-users-read-on-the-web/"},
     {t:"GOV.UK: Use clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},
     {t:"CMOS Shop Talk (2019): When Characters Speak, Formatting Dialogue", url:"https://cmosshoptalk.com/2019/07/09/when-characters-speak-formatting-dialogue/"}
   ]
  },
  ],
  cpBank:[
   {id:"w1u4-cp01", lesson:"w1u4-l1", level:2, q:"A paragraph in a club email covers next month’s outing, then adds that the treasurer has a new phone number. What is the best fix?", options:[
     {t:"Move the phone number to its own short paragraph", ok:true, why:"It is a different job, so it needs its own paragraph."},
     {t:"Put the phone number first, because it is short", why:"That buries the outing, which is the paragraph’s job."},
     {t:"Add “Furthermore,” before the phone number", why:"A transition can’t join two unrelated topics."},
     {t:"Delete the phone number", why:"Members need it. It belongs in another paragraph."}
   ]},
   {id:"w1u4-cp02", lesson:"w1u4-l1", level:2, q:"Which is the strongest topic sentence for a paragraph asking staff to use the new expense form?", options:[
     {t:"“This paragraph is about expenses.”", why:"It announces a subject and makes no point."},
     {t:"“Expenses are an important part of every business.”", why:"It is too wide: it doesn’t say what the reader must do."},
     {t:"“From July 1, please claim all expenses on the new online form.”", ok:true, why:"It names the subject and gives the point, a request with a date."},
     {t:"“The old paper form, which many of you used for years, had four pages.”", why:"That is one detail, not the point."}
   ]},
   {id:"w1u4-cp03", lesson:"w1u4-l1", level:1, q:"In practical writing such as emails and notices, where does the main point of a paragraph usually work best?", options:[
     {t:"In the last sentence, as a conclusion", why:"Busy readers may never reach it."},
     {t:"In the first sentence", ok:true, why:"Readers who scan read first sentences, so the point should be there."},
     {t:"In the middle, surrounded by details", why:"It is easy to miss there."},
     {t:"In a separate paragraph at the end", why:"Each paragraph needs its own point near the start."}
   ]},
   {id:"w1u4-cp04", lesson:"w1u4-l2", level:2, q:"First sentence: “The school fair is on Saturday.” Which second sentence follows best?", options:[
     {t:"“Games, food stalls and a band will be there.”", why:"It starts with new items, so the link comes late."},
     {t:"“A band was booked by the parents’ group.”", why:"It starts with a new item, the band."},
     {t:"“Ten in the morning is when the fair opens.”", why:"It starts with a new time."},
     {t:"“It runs from 10 a.m. to 3 p.m. on the main field.”", ok:true, why:"It starts with “it” (the fair) and ends with the new details."}
   ]},
   {id:"w1u4-cp05", lesson:"w1u4-l2", level:1, q:"What is a paragraph’s topic string?", options:[
     {t:"The first words of each sentence, read in a list", ok:true, why:"The column shows what each sentence is “about.”"},
     {t:"The list of transition words used in the paragraph", why:"Transitions are links, not the topic string."},
     {t:"The last word of each sentence", why:"Endings carry new information. The string is about the starts."},
     {t:"The paragraph’s title", why:"Paragraphs don’t have titles. The string is made of sentence starts."}
   ]},
   {id:"w1u4-cp06", lesson:"w1u4-l2", level:3, q:"A notice says: “The pool was rebuilt last year. A local company designed it.” The writer wants to keep the pool as the topic. Which change helps most?", options:[
     {t:"“It was designed by a local company.”", ok:true, why:"The passive keeps the known thing (it, the pool) at the front."},
     {t:"“A company that is local designed it.”", why:"It still starts with the new company."},
     {t:"“However, a local company designed it.”", why:"There is no contrast, and the new company is still first."},
     {t:"“Last year, a well-known local company designed it.”", why:"The time phrase is fine, but the new company is still the subject."}
   ]},
   {id:"w1u4-cp07", lesson:"w1u4-l3", level:2, q:"“Prices rose this year. ____ sales stayed the same.” Which transition tells the truth?", options:[
     {t:"Therefore,", why:"Rising prices don’t cause steady sales. This is a surprise."},
     {t:"For example,", why:"Steady sales are not an example of rising prices."},
     {t:"But", ok:true, why:"The second idea goes against what you might expect, so it is a contrast."},
     {t:"Also,", why:"Also adds in the same direction, but this is a turn."}
   ]},
   {id:"w1u4-cp08", lesson:"w1u4-l3", level:2, q:"In a friendly email to neighbors, which version sounds most natural?", options:[
     {t:"“The hall is available. Nevertheless, it is expensive. Consequently, we propose the park.”", why:"Formal transitions sound stiff in a friendly email."},
     {t:"“The hall is open that day, but it costs a lot. So we suggest the park.”", ok:true, why:"Everyday transitions suit everyday writing."},
     {t:"“The hall is open that day. Moreover, it costs a lot. Furthermore, the park.”", why:"Moreover claims an extra point in the same direction, which is false here."},
     {t:"“The hall is open that day. It costs a lot. The park.”", why:"With no transitions, the reader must guess the links."}
   ]},
   {id:"w1u4-cp09", lesson:"w1u4-l4", level:2, q:"Instructions call one part “the filter,” “the cartridge” and “the insert.” What is the best advice?", options:[
     {t:"Keep all three so the text doesn’t repeat itself", why:"Readers may think there are three parts."},
     {t:"Use “it” for every mention after the first", why:"Too many pronouns become unclear in instructions."},
     {t:"Add a picture and keep the three words", why:"A picture helps, but the words should still match."},
     {t:"Choose one word and use it every time", ok:true, why:"One term for one thing keeps one clear thread."}
   ]},
   {id:"w1u4-cp10", lesson:"w1u4-l4", level:3, q:"Each sentence of a paragraph links to the one before, but readers say they can’t tell what it is for. What is missing?", options:[
     {t:"More transitions, such as also and in addition", why:"The links are already there. More of them won’t add a point."},
     {t:"A clear point that the sentences support", ok:true, why:"Cohesion without a point is a chain going nowhere."},
     {t:"Longer sentences", why:"Length doesn’t give a paragraph a purpose."},
     {t:"Pronouns instead of repeated nouns", why:"Pronouns are links too. The problem is the missing point."}
   ]},
   {id:"w1u4-cp11", lesson:"w1u4-l5", level:2, q:"Hana’s web page has paragraphs of eight to ten sentences. What does the GOV.UK guide suggest?", options:[
     {t:"Nothing: long paragraphs are better for the web", why:"The guide sets a maximum because shorter is easier on screens."},
     {t:"No more than five sentences per paragraph", ok:true, why:"That is the guide’s rule for GOV.UK pages."},
     {t:"Exactly three sentences per paragraph", why:"The guide gives a maximum, not a fixed number."},
     {t:"Turn every sentence into a bullet point", why:"Lists suit items of the same kind, not every sentence."}
   ]},
   {id:"w1u4-cp12", lesson:"w1u4-l5", level:3, q:"A story paragraph has Lin’s question, her friend’s answer, and Lin’s reaction. How many paragraphs should it be, at least?", options:[
     {t:"One, because it is one short scene", why:"Two speakers in one paragraph make it hard to tell who is talking."},
     {t:"Two: Lin’s question, then the friend’s answer and Lin’s reaction", why:"Lin’s reaction goes with Lin, not with her friend."},
     {t:"Three: Lin’s question, the friend’s answer, then Lin’s reaction", ok:true, why:"Each change of speaker starts a new paragraph."},
     {t:"Six: one for each sentence", why:"A character’s actions and words can share a paragraph."}
   ]}
  ],
  codex:[
   {id:"paragraph-craft", title:"Paragraphs for readers: one job, point first, the right length", aka:["paragraph unity","topic sentence","paragraph length","one idea per paragraph","wall of text","short paragraphs"], tags:["writing","paragraphs","plain language"],
    summary:"How to give each paragraph one job, state its point in the first sentence, and choose a length that suits a phone, a page, a message or a story.",
    levels:{
     starter:[
      "A paragraph is a group of sentences that do **one job**: make one point, explain one step, or tell one part of a story. When a true sentence about something else slips in, move it to its own paragraph.",
      "In practical writing (emails, notices, reports, instructions), put the **point first**. The first sentence, the topic sentence, says what the paragraph is about and what you want to say about it: “Please move your bike before 8 a.m. on Saturday, because the bike room will be cleaned.” Busy readers read first sentences, and some read nothing else.",
      "Keep paragraphs short on screens. A paragraph that looks normal on paper can fill most of a phone screen.",
      {key:"One paragraph, one job, point first."}
     ],
     builder:[
      "**Topic sentences.** Avoid openings that only announce a subject (“This email is about the budget”), claims so wide that nobody could disagree (“Communication is important”), and single details (“The old form had four pages”). A good topic sentence makes a point a reader could act on or argue with.",
      "**The first-sentences test.** Read only the first sentence of each paragraph. Together, they should tell the whole story of the text. The Writing Lab’s Outline tool shows them for you.",
      "**Length.** Split when a new job starts. Keep a point together with its reasons and examples. Use a list for three or more items of the same kind. Use a one-sentence paragraph on purpose, for one key fact, once or twice in a text. A page of one-sentence paragraphs reads like a list and loses the links between ideas.",
      {table:[["Where","Usual habit"],["Chat","One message, one point"],["Email","One to four sentences; request first"],["Printed report","Longer, one job each"],["Story","New speaker, new paragraph"]]}
     ],
     pro:[
      "Plain language guides agree on short, one-topic paragraphs. The Federal Plain Language Guidelines (2011) give four rules in Section III.c: have a topic sentence, use transition words, write short paragraphs, and cover only one topic in each paragraph. The UK government’s guide for GOV.UK pages says paragraphs “should have no more than 5 sentences each.”",
      "Screen-reading research supports this. In a 1997 study, Jakob Nielsen found that 79% of test users always scanned a new web page and 16% read word by word; his advice included one idea per paragraph. Later eye-tracking work by the Nielsen Norman Group describes an F-shaped scanning pattern, which it treats as a sign of weak formatting. Clear first sentences, short paragraphs and lists reduce it.",
      "The topic-sentence-first rule is a convention of practical and academic English, not a law. Stories and personal essays often build toward a point or leave it unstated, and a linking paragraph may give its point second. Rules such as “three to five sentences per paragraph” are classroom rules of thumb."
     ]},
    related:["paragraph-structure","information-flow","transition-words-guide"],
    read:[{book:"fplg", where:"Section III.c “Paragraphs”"},{book:"wfs", where:"Section 6.2 “Effective Means for Writing a Paragraph”"}],
    sources:[{t:"GOV.UK: Use clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},{t:"Nielsen Norman Group: How Users Read on the Web", url:"https://www.nngroup.com/articles/how-users-read-on-the-web/"},{t:"Nielsen Norman Group: F-Shaped Pattern of Reading on the Web", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"}],
    checked:"2026-12"},
   {id:"information-flow", title:"Flow between sentences: old to new, steady terms, clear pointers", aka:["old to new","given new","topic string","flow","elegant variation","pronoun reference","summary noun","cohesion in practice"], tags:["writing","paragraphs","style"],
    summary:"Why some paragraphs flow and others feel bumpy: the order of information in each sentence, steady key words, and pointers that point to one thing.",
    levels:{
     starter:[
      "A paragraph flows when each sentence **starts with something the reader already knows** and **ends with something new**. “The meeting is on Monday. It will be held in Room 4.” is smoother than “The meeting is on Monday. Room 4 is where it will be held.”",
      "Use **one word for one thing**. If you call a form “the application,” then “the request,” then “the submission,” readers may think there are three papers. Repeating a key word is not a mistake.",
      "Make every *it*, *they* and *this* point to **one** thing. If it could point to two, repeat the noun.",
      {key:"Put old information first and new information last. Use one term for one thing, and make every pointer clear."}
     ],
     builder:[
      "Two patterns carry most paragraphs. In a **chain**, the new end of one sentence becomes the start of the next: *roof*, then *gutter*, then *barrel*, then *garden*. In a **same start**, several sentences begin with the same known thing: the card… it… it…. Most paragraphs mix the two. What makes a paragraph bumpy is **jumping**: a new, unrelated start in every sentence.",
      "To check, write the **topic string**: the first few words of each sentence, in a column. A smooth paragraph’s string reads like one family.",
      "You can put old information first in several ways: move a phrase to the front; use a pointer (*it*, *this*, *then*); use “this” plus a **summary noun** (this rise, these rules); and sometimes use the passive, which lets the known thing stay first (“The bridge was repaired last year. It was designed in 1931…”).",
      "Put the most important new information at the **end** of the sentence: “Please send me your hours by Friday.”"
     ],
     pro:[
      "**Cohesion** is the set of visible links in a text (reference, repetition, transitions). **Coherence** is the sense the reader builds. M. A. K. Halliday and Ruqaiya Hasan’s *Cohesion in English* (1976) classified the links; Patricia Carrell’s “Cohesion Is Not Coherence” (1982) argued that readers also bring background knowledge and expectations. A text can link every sentence and still have no point.",
      "Changing words for one thing, sometimes called **elegant variation**, is a habit many writers learn at school. The Federal Plain Language Guidelines advise the opposite for practical writing: “Use the same term consistently for a specific thought or object” (Section III.a.3.iv). In contracts and instructions, a new word can suggest a new thing.",
      "Writing tools that mark repeated words are guessing. They can’t tell a key term, which should repeat, from an accidental repeat. The best test of coherence is a real reader: ask them to tell back what the text says. The Federal Plain Language Guidelines call this a paraphrase test (Section V.a)."
     ]},
    related:["cohesion","paragraph-craft","transition-words-guide"],
    read:[{book:"fplg", where:"Section III.a.3.iv “Use the same term consistently for a specific thought or object”"},{book:"wfs", where:"Section 9.2 “Writing Body Paragraphs”"}],
    sources:[{t:"Federal Plain Language Guidelines (copy kept by the Center for Plain Language)", url:"https://centerforplainlanguage.org/learning-training/tools-training/"}],
    checked:"2026-12"},
   {id:"transition-words-guide", title:"Transition words by relationship", aka:["transitions","linking words","connectors","however and but","starting a sentence with and","transition list"], tags:["writing","paragraphs","style"],
    summary:"A short guide to choosing transitions: name the relationship first, prefer everyday words in everyday writing, and cut the ones that add nothing.",
    levels:{
     starter:[
      "A transition such as *but*, *so*, *also* or *for example* tells the reader how the next idea relates to the last one. Choose the **relationship first**, then the word.",
      {table:[["Relationship","Everyday","More formal"],["Adding","and, also","in addition"],["Contrast","but, still","however"],["Result","so","therefore"],["Cause","because, since","owing to"],["Example","for example","for instance"],["Time","first, then, finally","subsequently"],["Summing up","so, in short","in summary"]]},
      {key:"A wrong transition is worse than none."}
     ],
     builder:[
      "**Everyday or formal.** In emails, messages and most web pages, use the everyday words. Formal transitions suit reports, essays and legal texts.",
      "**Three common problems.** The first is too many: with a transition on every sentence, none of them means anything. The second is the wrong one, such as *therefore* where there is no cause, or *on the other hand* for an extra point instead of the other side of a question. The third is too few, so the reader has to guess every link.",
      "**The delete test.** Remove a transition. If the link is still clear, leave it out. If not, keep it and check it names the right relationship.",
      "**Between paragraphs**, a short phrase that looks back often works better than a transition word: “These results came at a price: …,” “If the light stays orange, ….”"
     ],
     pro:[
      "**Starting with *and* or *but*.** The rule against it is a classroom rule, not a rule of English grammar. Writers have done it for centuries, and modern usage guides generally accept it. *But* at the start of a sentence needs no comma; *however* does (“However, it costs more.”).",
      "Studies of learner writing have found that writers in an additional language often use some connectors much more than other writers do, and others much less. For example, Granger and Tyson (1996) found that learner essays used *moreover*, *indeed* and *in fact* more than essays by other writers. Checking each one with the delete test is a quick fix.",
      "For a longer list by relationship, see Technical Writing Essentials, Appendix D. For exact meanings of formal transitions in academic writing, see the Codex page on cohesion."
     ]},
    related:["cohesion","information-flow","paragraph-craft"],
    read:[{book:"twe2", where:"Appendix D “Transitional Words and Phrases for University Writing”"},{book:"fplg", where:"Section III.c.2 “Use transition words”"}],
    sources:[{t:"Technical Writing Essentials, expanded 2nd edition (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"},{t:"Merriam-Webster: Can a sentence start with “and”?", url:"https://www.merriam-webster.com/grammar/words-to-not-begin-sentences-with"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"paragraph-unity", term:"Paragraph unity", def:"When every sentence in a paragraph serves its one job. A true sentence about something else is “drift” and belongs in another paragraph.", codex:"paragraph-craft"},
   {id:"topic-string", term:"Topic string", def:"The first few words of each sentence in a paragraph, read as a column. In a smooth paragraph, they refer to the same or linked things.", codex:"information-flow"},
   {id:"summary-noun", term:"Summary noun", def:"A noun after “this” or “these” that sums up what came before, such as “this rise” or “these rules,” so the reader knows exactly what “this” means.", codex:"information-flow"},
   {id:"pronoun-reference", term:"Pronoun reference", def:"Which word a pronoun such as *it*, *they* or *this* points back to. Clear reference means it can point to only one thing.", codex:"information-flow"},
   {id:"elegant-variation", term:"Elegant variation", def:"Using different words for the same thing to avoid repeating yourself. In practical writing, it can make readers think you mean different things.", codex:"information-flow"},
   {id:"wall-of-text", term:"Wall of text", def:"A long block of text with no breaks, which is hard to scan and tiring to read, especially on a phone.", codex:"paragraph-craft"},
   {id:"one-sentence-paragraph", term:"One-sentence paragraph", def:"A paragraph of a single sentence, used on purpose for one key fact or a strong turn. Too many make a text look like a list.", codex:"paragraph-craft"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"w1u4-q01", lesson:"w1u4-l1", level:1, q:"What does paragraph unity mean?", options:[
     {t:"Every paragraph in a text is the same length", why:"Unity is about content, not length."},
     {t:"Every sentence in the paragraph serves its one job", ok:true, why:"Each paragraph does one job."},
     {t:"The paragraph uses a transition in every sentence", why:"Transitions are links, not unity."},
     {t:"The paragraph ends with a summary", why:"A summary is optional. Unity is about one job."}
   ]},
   {id:"w1u4-q02", lesson:"w1u4-l1", level:1, q:"Which opening only announces a subject, without making a point?", options:[
     {t:"“I’m writing about the parking situation.”", ok:true, why:"It names a subject but says nothing about it."},
     {t:"“Visitors keep parking in residents’ spaces.”", why:"This makes a point about parking."},
     {t:"“Please park only in the marked visitor bays.”", why:"This is a clear request."},
     {t:"“The parking lot will be repainted on Monday.”", why:"This gives news about parking."}
   ]},
   {id:"w1u4-q03", lesson:"w1u4-l1", level:2, q:"Kenji’s email asks his manager for two days off. The request is in the last sentence of the first paragraph, after four sentences of background. What is the best change?", options:[
     {t:"Add more background so the request feels fair", why:"More background pushes the request even further down."},
     {t:"Put the request in a P.S. at the end of the email", why:"A P.S. is easy to miss."},
     {t:"Leave it, because a request should come last", why:"In practical writing, the point usually goes first."},
     {t:"Put the request first, then the reasons", ok:true, why:"Point first: the manager sees the request at once, then the reasons."}
   ]},
   {id:"w1u4-q04", lesson:"w1u4-l1", level:2, q:"Which job description shows that a paragraph probably needs splitting?", options:[
     {t:"“The new schedule: who works when”", why:"That is one job."},
     {t:"“The trip: what to bring and when to arrive”", why:"What to bring and when to arrive are both parts of one job: getting ready for the trip."},
     {t:"“The repairs, and also the summer party”", ok:true, why:"Two unrelated topics joined by “and also” means two paragraphs."},
     {t:"“Why the fee is going up”", why:"That is one job."}
   ]},
   {id:"w1u4-q05", lesson:"w1u4-l1", level:2, q:"Sofia writes a personal essay. One paragraph describes a market at dawn and lets the reader feel her homesickness without naming it. A classmate says the paragraph is wrong because it has no topic sentence. What is fair to say?", options:[
     {t:"The classmate is right: every paragraph in every text needs a topic sentence first", why:"That rule of thumb fits practical writing, not every kind of text."},
     {t:"In a personal essay, a paragraph can show its point without stating it", ok:true, why:"Stories and essays may let the point arrive late, or stay unstated, on purpose."},
     {t:"Personal essays should not use paragraphs at all", why:"They use paragraphs to mark steps in the story or the thinking."},
     {t:"She should add “This paragraph is about homesickness.”", why:"That announcement would flatten the scene."}
   ]},
   {id:"w1u4-q06", lesson:"w1u4-l1", level:1, q:"What do supporting sentences do?", options:[
     {t:"They back up the topic sentence with details", ok:true, why:"They support the point."},
     {t:"They introduce a second topic for the reader", why:"A second topic needs a second paragraph."},
     {t:"They repeat the topic sentence in other words", why:"Repeating adds nothing new."},
     {t:"They link to the next paragraph only", why:"That is one possible job of a last sentence, not of support."}
   ]},
   {id:"w1u4-q07", lesson:"w1u4-l1", level:3, q:"Read only the first sentence of each paragraph of a report: “Our team met in May.” “There were several items.” “Some members spoke.” What does this tell you?", options:[
     {t:"The report is well organized, because each paragraph starts calmly", why:"Calm openings that carry no point don’t help a busy reader."},
     {t:"The first sentences make no points", ok:true, why:"The first-sentences test shows the points are hidden later, or missing."},
     {t:"The paragraphs are too short", why:"The test is about points, not length."},
     {t:"The report needs more transitions", why:"Transitions won’t fix openings that make no point."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"w1u4-q08", lesson:"w1u4-l2", level:1, q:"In a smooth paragraph, where does new information usually go in a sentence?", options:[
     {t:"At the start", why:"The start usually links back with known information."},
     {t:"In the middle, in parentheses", why:"Parentheses hide information rather than stress it."},
     {t:"Toward the end", ok:true, why:"Put old information first and new information last. Readers expect news at the end."},
     {t:"It doesn’t matter", why:"The order affects how easily a reader follows."}
   ]},
   {id:"w1u4-q09", lesson:"w1u4-l2", level:1, q:"Which counts as old information for the reader?", options:[
     {t:"Something you just mentioned in the last sentence", ok:true, why:"The reader already has it in mind."},
     {t:"A number the reader hasn’t seen yet", why:"That is new."},
     {t:"A name mentioned for the first time", why:"That is new."},
     {t:"A detail from a different email last month", why:"The reader may not remember it, so treat it as new."}
   ]},
   {id:"w1u4-q10", lesson:"w1u4-l2", level:2, q:"First sentence: “Our office is moving to Hill Street.” Which second sentence follows most smoothly?", options:[
     {t:"“Twenty minutes from the station is how far it is.”", why:"It starts with a new distance."},
     {t:"“A bigger kitchen and a quiet room are part of the plan.”", why:"It starts with new rooms, so the link to the office comes late."},
     {t:"“Two floors and a roof garden are what the building has.”", why:"It starts with new details, so the link to the office comes at the very end."},
     {t:"“The new office has a bigger kitchen and a quiet room.”", ok:true, why:"It starts with the office (known) and ends with the new details."}
   ]},
   {id:"w1u4-q11", lesson:"w1u4-l2", level:2, q:"Which short paragraph uses the same-start pattern?", options:[
     {t:"“The scarf is wool. It is hand-knitted. It comes in four colors.”", ok:true, why:"Each sentence starts with the scarf (it)."},
     {t:"“Mix the flour. When it is mixed, add water. Once the water is in, knead.”", why:"That is a chain: each new thing starts the next sentence."},
     {t:"“The scarf is wool. Four colors are offered. Hand-knitting takes time.”", why:"That jumps to a new start in each sentence."},
     {t:"“Wool is warm. Warmth helps in winter. Winter is long here.”", why:"That is a chain, and it drifts."}
   ]},
   {id:"w1u4-q12", lesson:"w1u4-l2", level:2, q:"When is the passive a good choice in a paragraph?", options:[
     {t:"Always, because it sounds more formal and polite", why:"Formal isn’t the goal. Most sentences are clearer in the active."},
     {t:"Never, because the passive is a grammar mistake", why:"The passive is correct grammar and has real uses."},
     {t:"When it keeps the known thing first", ok:true, why:"For example: “The bridge was repaired. It was designed in 1931…”"},
     {t:"Only in the first sentence of a paragraph", why:"Its position in the paragraph isn’t the point."}
   ]},
   {id:"w1u4-q13", lesson:"w1u4-l2", level:3, q:"A topic string reads: “The workshop · Three experts · Lunch · Certificates · Parking.” What does it suggest?", options:[
     {t:"Most sentences start with something new", ok:true, why:"A jumping string usually means a bumpy paragraph."},
     {t:"The paragraph is a smooth chain, one link after another", why:"In a chain, each start repeats something from the sentence before."},
     {t:"The paragraph uses too many pronouns", why:"There are no pronouns in the string."},
     {t:"The paragraph is too short", why:"The string shows the starts, not the length."}
   ]},
   {id:"w1u4-q14", lesson:"w1u4-l2", level:2, q:"Which sentence uses *this* plus a noun to sum up what came before?", options:[
     {t:"“This was a surprise to everyone.”", why:"“This” alone doesn’t say what it points to."},
     {t:"“It was a surprise to everyone.”", why:"“It” is a pronoun with no noun to sum up the idea."},
     {t:"“Everyone was surprised.”", why:"There is no pointer back."},
     {t:"“This delay surprised everyone.”", ok:true, why:"“This delay” sums up what came before."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"w1u4-q15", lesson:"w1u4-l3", level:1, q:"What should you decide before you choose a transition?", options:[
     {t:"How formal you want to sound", why:"Register matters, but the relationship comes first."},
     {t:"The relationship between the two ideas", ok:true, why:"Name the relationship, then pick a word from that group."},
     {t:"Which transition you haven’t used yet", why:"Variety isn’t the goal. Accuracy is."},
     {t:"How long the next sentence is", why:"Length doesn’t decide the link."}
   ]},
   {id:"w1u4-q16", lesson:"w1u4-l3", level:1, q:"Which transition shows a result?", options:[
     {t:"for example", why:"That introduces an example."},
     {t:"but", why:"That shows a contrast."},
     {t:"also", why:"That adds in the same direction."},
     {t:"so", ok:true, why:"*So* introduces a result."}
   ]},
   {id:"w1u4-q17", lesson:"w1u4-l3", level:2, q:"“The course is free. Furthermore, places are limited.” What is wrong?", options:[
     {t:"Furthermore adds a plus, but this is a limit", ok:true, why:"The relationship is contrast, so but or however tells the truth."},
     {t:"Furthermore is too informal for an announcement", why:"It is formal, and it names the wrong relationship."},
     {t:"Nothing is wrong", why:"Limited places don’t add to the free course; they limit it."},
     {t:"The two sentences should be joined into one long sentence with no transition at all", why:"Joining them without a link still hides the contrast."}
   ]},
   {id:"w1u4-q18", lesson:"w1u4-l3", level:2, q:"Which version suits a friendly message to a coworker?", options:[
     {t:"“The printer is fixed. Consequently, you may print. Nevertheless, it is slow.”", why:"Formal transitions sound stiff here."},
     {t:"“The printer is fixed, so you can print again. But it’s still slow.”", ok:true, why:"Everyday transitions suit everyday writing."},
     {t:"“The printer is fixed. Moreover, it is slow.”", why:"Moreover claims more of the same, but slow is a drawback."},
     {t:"“The printer is fixed. It is slow. You can print.”", why:"With no links, the reader must guess."}
   ]},
   {id:"w1u4-q19", lesson:"w1u4-l3", level:1, q:"Which statement about starting a sentence with “But” is accurate?", options:[
     {t:"It is a grammar error in all writing", why:"It is a school rule, not a grammar rule."},
     {t:"It must always be followed by a comma, like however", why:"But at the start doesn’t need a comma."},
     {t:"It is accepted, and it can make a clear turn", ok:true, why:"Writers have done it for centuries."},
     {t:"It is allowed only in fiction", why:"It works in many kinds of writing."}
   ]},
   {id:"w1u4-q20", lesson:"w1u4-l3", level:2, q:"You remove “In addition” from a sentence, and the link is still clear. What does the delete test say?", options:[
     {t:"Put it back to be safe", why:"If the link is clear without it, it adds nothing."},
     {t:"Leave it out", ok:true, why:"A transition that adds nothing is better gone."},
     {t:"Replace it with “Moreover”", why:"That swaps one unneeded word for another."},
     {t:"Add it to the next sentence instead", why:"Moving it doesn’t make it needed."}
   ]},
   {id:"w1u4-q21", lesson:"w1u4-l3", level:3, q:"Paragraph 1 of a story ends with Malik leaving work late. Paragraph 2 is about him arriving home to find a party. Which first sentence for paragraph 2 links best?", options:[
     {t:"“Furthermore, Malik’s friends had planned a big surprise party for him at home.”", why:"Furthermore adds a point; it doesn’t move the story in time."},
     {t:"“However, there was a party.”", why:"It doesn’t show when or where, and the contrast is unclear."},
     {t:"“Paragraph 2 is about the party.”", why:"Stories don’t announce paragraphs."},
     {t:"“When he opened his door, the lights came on.”", ok:true, why:"A time phrase links back to his journey and moves the story forward."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"w1u4-q22", lesson:"w1u4-l4", level:1, q:"What is cohesion?", options:[
     {t:"The links you can see between sentences", ok:true, why:"Cohesion is in the words on the page."},
     {t:"The sense the reader makes of the whole text", why:"That is coherence."},
     {t:"Writing with no repeated words", why:"Repeated key words are a strong kind of cohesion."},
     {t:"A paragraph with exactly one sentence", why:"That is a one-sentence paragraph."}
   ]},
   {id:"w1u4-q23", lesson:"w1u4-l4", level:1, q:"What is elegant variation?", options:[
     {t:"Changing sentence length for rhythm", why:"That is sentence variety."},
     {t:"Using formal transitions such as moreover in a report", why:"That is about register."},
     {t:"Using new words for one thing, to avoid repeats", ok:true, why:"It can make readers think you mean different things."},
     {t:"Choosing a stylish typeface", why:"That is design, not wording."}
   ]},
   {id:"w1u4-q24", lesson:"w1u4-l4", level:2, q:"“Put the cup on the tray and carry it to the table.” What is the problem, and the fix?", options:[
     {t:"No problem: “it” must mean the tray", why:"It could mean the cup or the tray."},
     {t:"Replace “it” with “them”", why:"That changes the meaning to both."},
     {t:"Add “then” before “carry”", why:"The pointer is still unclear."},
     {t:"“It” is unclear, so write “carry the tray”", ok:true, why:"Repeating the noun removes the doubt."}
   ]},
   {id:"w1u4-q25", lesson:"w1u4-l4", level:2, q:"A policy uses “staff,” “employees,” “workers” and “team members” for the same group. What is the best advice?", options:[
     {t:"Choose one term and use it every time", ok:true, why:"Use one term for one thing. In a policy, a new word can suggest a new group."},
     {t:"Keep all four so it doesn’t sound repetitive", why:"Readers may think the rules differ for each group."},
     {t:"Use “they” after the first mention", why:"In a long policy, “they” can point to the wrong group."},
     {t:"Use a different term in each section", why:"That makes the problem worse."}
   ]},
   {id:"w1u4-q26", lesson:"w1u4-l4", level:2, q:"The Writing Lab marks “booking” as repeated four times in your paragraph about how to book a room. What should you do?", options:[
     {t:"Change three of them to reservation, slot and appointment", why:"That is elegant variation, which can confuse readers."},
     {t:"Delete the paragraph and start again", why:"The repeats are not a problem if booking is the key term."},
     {t:"Keep them, because booking is the key term", ok:true, why:"The mark is a guess. Key terms should repeat."},
     {t:"Turn off the check", why:"The check is useful for accidental repeats. Just judge each mark."}
   ]},
   {id:"w1u4-q27", lesson:"w1u4-l4", level:3, q:"Instructions say: “Log in, then do the usual setup.” A new user is stuck. Which question about coherence does this fail?", options:[
     {t:"Does each paragraph have one job?", why:"It has one job. The problem is a gap."},
     {t:"Are the transitions correct?", why:"“Then” is correct."},
     {t:"Is a step missing for a new reader?", ok:true, why:"“The usual setup” assumes knowledge the reader doesn’t have."},
     {t:"Is the paragraph short enough?", why:"It is short. Shortness caused the gap."}
   ]},
   {id:"w1u4-q28", lesson:"w1u4-l4", level:2, q:"What is a paraphrase test?", options:[
     {t:"Checking your spelling with a tool", why:"That is proofreading."},
     {t:"Asking a reader to tell back what it says", ok:true, why:"If their version differs from what you meant, the text needs work."},
     {t:"Rewriting someone else’s text in your words", why:"That is paraphrasing, not testing your own text."},
     {t:"Counting the words in each paragraph", why:"Length isn’t meaning."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"w1u4-q29", lesson:"w1u4-l5", level:1, q:"What is a wall of text?", options:[
     {t:"A long block of text with no breaks", ok:true, why:"It is hard to scan, especially on a phone."},
     {t:"A text written in capital letters", why:"That is shouting, not a wall of text."},
     {t:"A notice on a wall", why:"The phrase is about how text looks, not where it is."},
     {t:"A list with many items", why:"Lists break text up."}
   ]},
   {id:"w1u4-q30", lesson:"w1u4-l5", level:2, q:"Which statement about reading online is best supported by Nielsen’s 1997 study?", options:[
     {t:"Most people don’t read web pages at all", why:"They scanned, which is a kind of reading."},
     {t:"Most people read every word of a new page", why:"Only 16% read word by word."},
     {t:"Most people scan a new page first", ok:true, why:"In Nielsen’s study, 79% of test users always scanned."},
     {t:"People read faster on paper than on screens", why:"The study didn’t measure that."}
   ]},
   {id:"w1u4-q31", lesson:"w1u4-l5", level:2, q:"Yusuf’s web page has one paragraph of 12 sentences about a festival: dates, tickets, food, transport and rules. What is the best first step?", options:[
     {t:"Shorten every sentence to five words", why:"Short sentences don’t fix one paragraph doing five jobs."},
     {t:"Add more transitions", why:"Transitions don’t split jobs."},
     {t:"Make the text smaller so it fits", why:"Smaller text is harder to read."},
     {t:"Split it into one-job paragraphs", ok:true, why:"Five jobs means five paragraphs, or a few paragraphs and a list."}
   ]},
   {id:"w1u4-q32", lesson:"w1u4-l5", level:2, q:"When does a one-sentence paragraph work well?", options:[
     {t:"For every sentence in an email", why:"Then the email reads like a list and loses its links."},
     {t:"Once or twice, for a key fact or a strong turn", ok:true, why:"Used rarely, a one-sentence paragraph stands out."},
     {t:"Never: a paragraph needs three sentences", why:"That is a school rule of thumb."},
     {t:"Only at the start of a story", why:"It can work anywhere, if used on purpose."}
   ]},
   {id:"w1u4-q33", lesson:"w1u4-l5", level:2, q:"In a story, a character speaks and then picks up her bag. Where does the action go?", options:[
     {t:"In a new paragraph after her words", why:"A character’s action usually stays with her words."},
     {t:"In the same paragraph as her words", ok:true, why:"A new paragraph starts when a different character speaks."},
     {t:"In a footnote", why:"Stories don’t use footnotes for action."},
     {t:"At the start of the next speaker’s paragraph", why:"That would join two characters in one paragraph."}
   ]},
   {id:"w1u4-q34", lesson:"w1u4-l5", level:1, q:"Why can paragraphs on paper be longer than paragraphs for a phone?", options:[
     {t:"Paper is more formal, so each paragraph needs more words and more sentences", why:"Formality doesn’t decide paragraph length."},
     {t:"The column is wider", ok:true, why:"The same words make a shorter block on a wide page."},
     {t:"Readers of paper always have more time", why:"Not always. The main reason is the width of the column."},
     {t:"Phones can’t show long paragraphs", why:"They can, but long paragraphs become tall walls of text."}
   ]},
   {id:"w1u4-q35", lesson:"w1u4-l5", level:3, q:"An email paragraph reads: “Please bring your ID, your parking ticket, a pen, your laptop and your charger.” Most staff read email on phones. What would help most?", options:[
     {t:"Put each item in its own one-sentence paragraph", why:"That chops the text and makes it longer to scroll."},
     {t:"Add “also” before each item", why:"It adds words but makes nothing clearer."},
     {t:"Turn the items into a list", ok:true, why:"Five items of the same kind are easiest to check as a list."},
     {t:"Move the paragraph to the end of the email", why:"The list is what staff need to act on; moving it hides it."}
   ]}
  ]
});

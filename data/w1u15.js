/* Writing Craft (w1) · Unit 15 · Capstone: your writing portfolio */
ICA.addUnit({
  id:"w1u15", track:"w1", n:15, title:"Capstone: your writing portfolio", icon:"🗂️",
  blurb:"The last unit of the track. You build one rubric from everything you have learned, choose three pieces from earlier units and revise them, and decide how and where to share your writing. You also learn how writing groups and workshops work, write the Unit 1 task again to see how far you have come, and plan a writing habit you can keep.",
  goals:[
    "Score a piece of writing with a six-part rubric, using evidence for each level",
    "Choose three pieces for a small portfolio and plan how to revise each one",
    "Revise three pieces, biggest problems first, and explain each change in a short note",
    "Share writing safely: protect privacy, choose a license, follow submission rules and disclose AI help honestly",
    "Ask for, give and use feedback in a writing group or workshop",
    "Compare your Unit 1 piece with a new version fairly, and plan a writing habit you can keep"
  ],
  read:[
    {book:"ntu", where:"Chapter 8 “Revision” and Chapter 9 “Publication”", note:"Written for poets, but the advice on revising and sending work out fits any kind of writing."},
    {book:"wordcrw", where:"Part 2, “Dealing with Obstacles and Developing Good Habits”", note:"Short, friendly advice on keeping going after the course ends."}
  ],
  sources:[
    {t:"WIPO: Frequently asked questions about copyright", url:"https://www.wipo.int/en/web/copyright/faq-copyright"},
    {t:"Creative Commons: About CC licenses", url:"https://creativecommons.org/about/cclicenses/"},
    {t:"Clarion West: Workshop methods", url:"https://www.clarionwest.org/resources/workshop-methods/"}
  ],
  checkpoint:[ "w1u15-q02","w1u15-q09","w1u15-q14","w1u15-q16","w1u15-q20","w1u15-q27","w1u15-q33" ],
  lessons:[
  {
    id:"w1u15-l1", title:"A rubric for your writing", minutes:70,
    goals:["Write a short starting note, to compare with at the end of the unit","Name the six parts of the writing rubric and what each one checks","Tell the three levels apart by things you can point to in a text","Score your own piece with evidence and fix its weakest part"],
    hook:{q:"Two friends read Inés’s cover letter. One says “Good!” and the other says “Needs work.” What would make their opinions useful to her?", options:["The same parts to check, each with levels described in words","A third reader to break the tie","A week’s wait before she asks them again"], answer:0,
      reveal:"**The same parts to check, with levels in words.** “Good” and “needs work” are feelings, and Inés can’t act on them. A [[analytic-rubric|rubric]] turns them into questions both friends can answer the same way: can a stranger say what the letter asks for? Is the main point in the first paragraph? This lesson builds one rubric for the whole track."},
    learn:[
      {h:"The last unit", body:[
        {lead:"This is the capstone of the Writing Craft track. You won’t learn many new ideas here. You will use the ones you have, on writing of your own."},
        "By the end of the unit you will have a small **[[writing-portfolio|writing portfolio]]**: three revised pieces, a short note about each one, and an introduction. The unit has seven lessons:",
        {ol:["A rubric for your writing (this lesson)","Choosing your three pieces","Revising a practical piece","Revising creative pieces, and when to stop","Sharing and publishing","Writing groups and workshops","Before and after, and keeping the habit"]},
        "All the writing tasks open in the Writing Lab. Your drafts stay on the device you write on."
      ]},
      {h:"Your starting note", body:[
        "A portfolio usually opens with a short note from the writer. Write one now, the way you would write it today. In lesson 7 you will write it again and compare the two.",
        {lab:"write", tool:"draft", task:"w1u15-l1-s0", textLabel:"Your brief", words:[80,150], t:"Starting task: a note about you as a writer", prompt:"Write a short note to open your writing portfolio: what you like to write, what you worked on in this track, and what you want to get better at. Take about 15 minutes. Don’t polish it. Then save.", text:"**Starting task: a note about you as a writer.**\n\nImagine a stranger opens your portfolio. Before they read your pieces, they read a short note from you.\n\nWrite about **100 words**. You could say:\n\n- what kinds of writing you enjoy or need for your life\n- what you worked on in this track\n- what you want to get better at\n\n**Privacy:** use a first name or a pen name, or no name at all. Leave out your address, your workplace and other private details.\n\nThere is no wrong answer. In lesson 7 you will write this note again and compare.", rubric:["I wrote between 80 and 150 words","I said what kind of writing I do or enjoy","I said something I want to get better at","I gave no address, workplace or other private details","I saved my note in the lab"]},
        "Keep this version, even if you don’t like it. It shows where you start the unit."
      ]},
      {h:"From checklists to one rubric", body:[
        "Every Writing Lab task in this track came with a short checklist: yes or no for each point. A full rubric does more. It names the parts of good writing, and for each part it describes what you see at different levels.",
        "The Articulation track built the same kind of tool for speaking, and the words are the same here:",
        {list:["Each part of the rubric is a [[rubric-criterion|criterion]] (plural: criteria), such as “sentences” or “words and tone.”","The short text for each level is a [[rubric-descriptor|descriptor]].","An [[analytic-rubric|analytic rubric]] gives a level to each part separately, so you can see which part is strong and which part needs work."]},
        {fig:'<svg viewBox="0 0 340 236"><text x="8" y="20" font-weight="bold">Part</text><text x="236" y="20" text-anchor="middle" font-weight="bold">3</text><text x="276" y="20" text-anchor="middle" font-weight="bold">2</text><text x="316" y="20" text-anchor="middle" font-weight="bold">1</text><path class="d-soft" d="M8 30 H332" stroke-width="1.5" fill="none"/><text x="8" y="56">Reader and purpose</text><text x="8" y="88">Structure and flow</text><text x="8" y="120">Sentences</text><text x="8" y="152">Words and tone</text><text x="8" y="184">Form for the genre</text><text x="8" y="216">Accuracy and finish</text><circle class="d-sage" cx="236" cy="51" r="9" stroke-width="2"/><circle class="d-ink" cx="276" cy="51" r="9" stroke-width="2" fill="none"/><circle class="d-ink" cx="316" cy="51" r="9" stroke-width="2" fill="none"/><circle class="d-ink" cx="236" cy="83" r="9" stroke-width="2" fill="none"/><circle class="d-gold" cx="276" cy="83" r="9" stroke-width="2"/><circle class="d-ink" cx="316" cy="83" r="9" stroke-width="2" fill="none"/><circle class="d-ink" cx="236" cy="115" r="9" stroke-width="2" fill="none"/><circle class="d-gold" cx="276" cy="115" r="9" stroke-width="2"/><circle class="d-ink" cx="316" cy="115" r="9" stroke-width="2" fill="none"/><circle class="d-sage" cx="236" cy="147" r="9" stroke-width="2"/><circle class="d-ink" cx="276" cy="147" r="9" stroke-width="2" fill="none"/><circle class="d-ink" cx="316" cy="147" r="9" stroke-width="2" fill="none"/><circle class="d-ink" cx="236" cy="179" r="9" stroke-width="2" fill="none"/><circle class="d-ink" cx="276" cy="179" r="9" stroke-width="2" fill="none"/><circle class="d-rose" cx="316" cy="179" r="9" stroke-width="2"/><circle class="d-sage" cx="236" cy="211" r="9" stroke-width="2"/><circle class="d-ink" cx="276" cy="211" r="9" stroke-width="2" fill="none"/><circle class="d-ink" cx="316" cy="211" r="9" stroke-width="2" fill="none"/></svg>', alt:"A score sheet with six rows: reader and purpose, structure and flow, sentences, words and tone, form for the genre, and accuracy and finish. Each row has three circles, for levels 3, 2 and 1. In this example, one circle is filled in each row: 3, 2, 2, 3, 1 and 3.", cap:"The score sheet: one level for each part. This example piece is strong in three parts, but form for the genre is at 1, so that is the part to fix first."},
        "A rubric doesn’t replace a real reader. It makes sure you look at everything, in the same way, every time. That matters most with your own writing, because you know what you meant, and that makes it hard to see what you wrote."
      ]},
      {h:"Six parts, three levels", body:[
        "Each part has three levels:",
        {list:["**3, Strong:** everything this part asks for is there, all through the piece.","**2, Developing:** most of it is there, but one thing is missing or weak in places.","**1, Not yet:** a reader would notice the problem and be slowed down or misled by it."]},
        "Here are the first two parts. Each one draws on earlier units.",
        {table:[["Part 1: Reader and purpose","What you can check"],["3 Strong","Someone from the audience can say what the text is for and what to do or remember. Every fact they need is there, and the main point is where they look first."],["2 Developing","The purpose is clear, but one fact is missing or the main point comes late."],["1 Not yet","A reader can’t tell what the text is for, or a key fact is missing or wrong."]]},
        {table:[["Part 2: Structure and flow","What you can check"],["3 Strong","One order the reader can follow, such as steps, time order or the point first. Each paragraph or stanza has one job, and each link between ideas is true."],["2 Developing","The order is clear overall, but one paragraph does two jobs, or one jump loses the reader."],["1 Not yet","There is no clear order. The reader has to reread to find the point."]]},
        {key:"Two quick tests help: ask “What is this for?” (Units 1 and 5), and write one line for each paragraph to make a reverse outline (Units 4 and 5)."}
      ]},
      {h:"Sentences", body:[
        {table:[["Part 3: Sentences","What you can check"],["3 Strong","Most sentences name a character and an action. Passive voice appears only where it has a reason. Lengths vary, and few sentences go over 25 words. Read aloud, nothing trips the voice."],["2 Developing","Clear, but with a few long or heavy sentences (hidden verbs, stacked nouns), or many sentences of the same length."],["1 Not yet","Several sentences must be read twice to be understood."]]},
        "The Writing Lab’s **Check** tool helps with part 3: it marks long sentences, possible passives and nouns made from verbs. Treat each mark as a question, not a verdict: a passive or a long sentence can be the right choice.",
        {tip:"Unit 2 has the details: {{characters-and-actions}} and {{sentence-length-rhythm}}."}
      ]},
      {h:"Words and tone", body:[
        {table:[["Part 4: Words and tone","What you can check"],["3 Strong","Precise, concrete, plain words. Any term the reader may not know is explained. No clichés or filler. The tone fits the reader and the relationship, and the language includes people."],["2 Developing","Mostly clear, but with some vague words (“things,” “very nice”), stock phrases, or a tone that slips once."],["1 Not yet","Vague or full of jargon, or the tone could confuse or offend the reader."]]},
        "For part 4, read the piece as the reader would, and mark every word that is vague or that only you understand.",
        {tip:"Unit 3 has the details: {{precise-concrete-words}} and {{tone-register-connotation-writing}}."}
      ]},
      {h:"Score an email", body:[
        {h:"Your turn 1"},
        "Jonas wrote this email to the people who work in his building. Give it a level for **part 1 (reader and purpose)** and for **part 3 (sentences)**. For each level, write one piece of evidence: something you can point to in the text.",
        {ex:"Subject: Question\n\nHi all, I hope this finds you well. As you may know, there have been a number of discussions regarding the situation with the bicycles that are being left in the back corridor by staff members during the working day. After consideration of the fire safety implications, it has been decided that going forward the leaving of bicycles in that location can no longer be permitted. The new bicycle rack, which has been installed outside next to the side door, should be used by everyone from the end of the week. Thanks so much! Jonas", label:"Jonas’s email"},
        "Use paper or a notes app. The answers are at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {list:["**Part 1, reader and purpose: 2, Developing.** The ask is there (use the new rack), and so is the reason (fire safety), so it isn’t a 1. But the subject line “Question” tells readers nothing, the ask comes in the last sentence, and “the end of the week” doesn’t name a day.","**Part 3, sentences: 1, Not yet.** The three long sentences in the middle are heavy. “It has been decided” hides who decided. “The leaving of bicycles” and “consideration of the fire safety implications” are actions turned into nouns. Most readers will need to read at least two of them twice."]},
        {ex:"Subject: Please use the new bike rack from Friday\n\nHi all, from Friday, May 15, please don’t leave bikes in the back corridor. They block the fire exit. Use the new rack outside the side door instead. Thanks, Jonas", label:"A model rewrite (if the end of the week is Friday, May 15)"},
        "If you gave part 3 a 2, check the descriptor again: “several sentences must be read twice” is level 1. The evidence decides the level, not your general feeling about the email."
      ]},
      {h:"Form for the genre, and accuracy and finish", body:[
        {table:[["Part 5: Form for the genre","What you can check"],["3 Strong","The piece does everything its kind of text needs (see the list below)."],["2 Developing","It does most of what the genre needs, but one thing is missing."],["1 Not yet","The form works against the job, such as instructions in one long paragraph, or a story that only summarizes."]]},
        {list:["**Messages and emails** need a subject that says what they are about, and the point and the ask early (Unit 7).","**Instructions and notices** need numbered steps, one action in each, and plain words (Unit 8).","**Summaries, reports and proposals** need to be fair to the source, with the main finding first and a clear ask (Unit 9).","**Persuasion** needs a claim, real reasons and an honest ask (Unit 10).","**Screens** need a clear title, short parts for scanning, useful link text and alt text (Unit 11).","**Personal essays** need scenes and reflection, and they must be fair to real people (Unit 12).","**Stories** need a character who wants something, a conflict and a change (Unit 13).","**Poems** need exact images, sound, and line breaks that do work (Unit 14)."]},
        {table:[["Part 6: Accuracy and finish","What you can check"],["3 Strong","Names, dates, numbers and facts are right. No typos a reader would notice. No private details that shouldn’t be there. Outside help (sources, AI) is credited where your rules ask for it."],["2 Developing","One or two small slips, such as a typo or a date written two ways."],["1 Not yet","A key fact is wrong, there are several typos, or private details are shared without permission."]]}
      ]},
      {h:"Make vague feedback checkable", body:[
        {h:"Your turn 2"},
        "People often give feedback on writing in words like these. You can’t check any of them. In your notes, rewrite each one as something a person could find in the text, and name the rubric part it belongs to.",
        {ol:["“It flows.”","“It’s too wordy.”","“The tone is off.”","“It’s a bit boring.”","“It sounds professional.”"]},
        "Model rewrites are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        "**Answers to Your turn 2** (model rewrites; yours will be different):",
        {ol:["“Each paragraph starts with something the last one ended on, so I never lost my place.” (Structure and flow)","“Six sentences are over 30 words, and ‘in order to’ and ‘due to the fact that’ appear four times.” (Sentences; words and tone)","“The last line, ‘Please fix this immediately,’ sounds angry next to the friendly opening.” (Words and tone)","“The story tells me Ana was scared, but there is no scene where I see it.” (Form for the genre)","“The subject line names the meeting and the date, the ask is in the first line, and there are no typos.” (Reader and purpose; accuracy and finish)"]},
        "Check your rewrites: each one names something you could point to, count or quote."
      ]},
      {h:"Using the rubric on your own", body:[
        {list:["**Evidence first, then the level.** [[rubric-evidence|Evidence]] is something in the text you can point to, count or quote, such as “the ask is in the last line.” Write it first. Then choose the level that matches it.","**One or two parts at a time.** Nobody can check six things at once. Read the piece again for each pair of parts.","**Read the profile, not the total.** Two pieces can both score 14 out of 18. One may have a 1 for accuracy; the other may have no 1 at all. They need different fixes. A **[[rubric-profile|profile]]** is the pattern of levels across the six parts.","**Take a break first.** Unit 6 called this reading with [[fresh-eyes|fresh eyes]]: after a break, you see what you wrote, not what you meant.","**Check your judgment against someone else’s.** Ask one person to score two parts with you. If your levels often differ, look at the evidence together. The Articulation track calls this [[self-assessment-calibration|calibration]]."]},
        {tip:"The lab’s readability estimate (Flesch–Kincaid) counts sentence length and syllables. It is evidence for part 3 only. It can’t see meaning, order, tone or accuracy, so it never scores a whole piece."},
        {key:"A piece is ready for your portfolio when no part is at 1 and most parts are at 3."}
      ]},
      {h:"Fix the weakest part", body:[
        "Now use the rubric on one of your own pieces, and fix only the part that scored lowest.",
        {h:"Your turn 3"},
        {lab:"write", tool:"check", task:"w1u15-l1-s3", textLabel:"Your brief", t:"Your turn 3: fix the weakest part", prompt:"Bring in one of your final pieces from this track. Score it with the six-part rubric, fix only the weakest part, and compare the two versions.", text:"**Fix the weakest part.**\n\n1. On the empty sheet, tap **Bring in a draft** and choose one final task from an earlier unit, such as “Final task: a double booking” (Unit 7) or “Final task: the last bus, again” (Unit 13). Or paste any short text you wrote recently, with nothing private in it.\n2. Tap **☆ Save a version**. Under **Versions**, tap the new version’s name and change it to **Start**.\n3. In your notes, score all six parts, with one piece of evidence for each.\n4. Find the lowest part. If two are equal, choose the one that matters more to the reader.\n5. Change only what that part needs.\n6. Save a version and name it **Rubric fix**. Under **Versions**, tap **Compare with now** on **Start** to see every change.", rubric:["I saved two versions, named Start and Rubric fix","My notes give a level and one piece of evidence for each of the six parts","I changed only the weakest part","That part would now score at least one level higher","I used the text checks as evidence for sentences only"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Piece: my Unit 8 guide to the tool library.\nStart: reader and purpose 3 · structure 2 (the opening hours are in the middle of a paragraph about rules) · sentences 3 · words and tone 3 · form 1 (the borrowing steps are one long paragraph) · accuracy 3.\nWeakest part: form for the genre.\nChange: I turned the borrowing paragraph into five numbered steps, one action in each.\nRubric fix: form 3. Structure is now 3 as well, because the hours have their own line.", label:"A model: one learner’s notes"},
        "One change lifted two parts. That happens often, because the parts overlap. Notice also what the learner didn’t do: start again. Small changes, each checked against the rubric, are how the pieces in this unit will improve.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Choosing a level from a general feeling","Write the evidence first, then choose the level"],["Checking all six parts in one reading","Read again for each one or two parts"],["Adding up the score and stopping","Read the profile: fix any 1 first"],["Treating the readability grade as the score","Use it as evidence for sentences only"],["Reviewing right after you finish","Take a break, or ask someone to score two parts"]]}
      ]},
      {h:"Key words", body:[
        {terms:["writing-portfolio","rubric-profile","rubric-evidence"]}
      ]}
    ],
    try:[
      {id:"w1u15-l1-x1", after:2, type:"mcq", q:"Why does this unit use an analytic rubric, with a level for each part, instead of one overall score?", options:[
        {t:"It is faster to fill in than a single overall score for the whole piece", why:"It takes longer. The extra detail is the point."},
        {t:"It makes every piece score higher", why:"A rubric doesn’t change the writing; it describes it."},
        {t:"It shows which part is strong and which needs work", ok:true, why:"A level for each part tells you what to fix next."},
        {t:"It means you never need a real reader", why:"A rubric helps you look; it doesn’t replace a reader."}]},
      {id:"w1u15-l1-x2", after:8, type:"match", q:"Match each thing you notice with the rubric part it belongs to.", pairs:[
        ["The ask is in the last sentence of a long email","Reader and purpose","Readers should find the main point where they look first."],
        ["One paragraph covers the hours and the rules","Structure and flow","Each paragraph should have one job."],
        ["A 46-word sentence with three nouns made from verbs","Sentences","Long, heavy sentences belong to part 3."],
        ["“Kindly be advised” and “at this point in time”","Words and tone","Stock phrases are a word problem."],
        ["A how-to written as one long paragraph","Form for the genre","Instructions need numbered steps."],
        ["The date says Tuesday, May 14, but May 14 is a Thursday","Accuracy and finish","A wrong key fact is an accuracy problem."]]},
      {id:"w1u15-l1-x3", after:4, type:"sort", q:"Sort each note into level 3 (Strong) or level 1 (Not yet) for **sentences**.", buckets:["3 Strong","1 Not yet"], items:[
        {t:"“I read it aloud and nothing tripped me.”", b:0, why:"Reading smoothly aloud is a sign of level 3."},
        {t:"“I had to read four sentences twice.”", b:1, why:"Having to read several sentences twice is level 1."},
        {t:"“Most sentences name who does what.”", b:0, why:"Characters and actions are the level 3 sign."},
        {t:"“Almost every sentence is passive, and it’s not clear who acts.”", b:1, why:"The reader can’t tell who does what."},
        {t:"“Lengths vary; only one sentence is over 25 words.”", b:0, why:"Varied lengths and few long sentences are signs of level 3."}]},
      {id:"w1u15-l1-x4", after:8, type:"mcq", q:"Fatou’s recipe has every ingredient and every step, but it is written as one long paragraph. Which part and level fit best?", options:[
        {t:"Form for the genre, 1: the form works against the job", ok:true, why:"Readers cook from a recipe step by step, so a single block of text works against them."},
        {t:"Accuracy and finish, 1: something must be wrong", why:"Nothing is wrong; every fact is there."},
        {t:"Words and tone, 2: some words are vague", why:"The problem is the shape, not the words."},
        {t:"Reader and purpose, 3, because all the facts are there", why:"Facts alone don’t make it usable. The form is the problem."}]},
      {id:"w1u15-l1-x5", after:11, type:"mcq", q:"Two pieces both score 14 out of 18. Piece A has one part at 1. Piece B has no part at 1. Which is closer to ready for a portfolio?", options:[
        {t:"Piece A, because it probably has more parts at 3", why:"More 3s don’t make up for a part a reader would notice."},
        {t:"They are equal, because the totals are equal", why:"The rubric is read as a profile, not as a total."},
        {t:"Neither, because 14 out of 18 is too low", why:"There is no pass mark. The profile tells you what to fix."},
        {t:"Piece B, because no part is at 1", ok:true, why:"A 1 is a problem a reader would notice. Piece A must fix it first."}]},
      {id:"w1u15-l1-x6", after:11, type:"mcq", q:"After revising, Bilal’s readability grade drops from 11 to 7. What can he say?", options:[
        {t:"The piece is now clearer in every way", why:"The formula can’t see order, tone, facts or genre."},
        {t:"His sentences or words got shorter: evidence for part 3", ok:true, why:"That is all the formula counts, so it supports one part only."},
        {t:"He should raise the grade again, so it sounds expert", why:"A higher grade doesn’t make writing better either."},
        {t:"Nothing at all, because the number is useless", why:"It is useful evidence about sentence and word length."}]},
      {id:"w1u15-l1-x7", after:11, type:"spot", q:"Mi-rae wrote notes on her own story. Tap the parts that are **feelings, not evidence**.", ask:"is a feeling, not evidence", parts:[
        {t:"I think it’s quite good.", flag:true, why:"This is a feeling. What in the text makes it good?"},
        " ",
        {t:"The girl wants the bus to wait, and the driver won’t.", flag:false, why:"This is evidence: a want and a conflict you can point to."},
        " ",
        {t:"It feels a bit flat.", flag:true, why:"It states a feeling. Where is it flat, and why?"},
        " ",
        {t:"Two scenes end with the same line.", flag:false, why:"This is evidence, because you can find both lines."},
        " ",
        {t:"I’m not sure about the ending.", flag:true, why:"This is a feeling. What does the ending do, or not do?"}]},
      {id:"w1u15-l1-x8", after:13, type:"order", q:"Put the steps for scoring and fixing your own piece in order.", items:[
        {t:"Take a break after you finish the piece", why:"Time away helps you see what you wrote."},
        {t:"Save a version named Start", why:"Then you can compare later."},
        {t:"Write evidence and a level for each part", why:"The evidence comes first, then the level."},
        {t:"Find the weakest part", why:"Read the profile; any 1 comes first."},
        {t:"Change only what that part needs", why:"Change one part at a time, so you can see the effect."},
        {t:"Save again and compare the two versions", why:"The comparison shows what changed."}]}
    ],
    apply:{intro:"Use the rubric on real writing this week. You can do it at any time and come back to the lesson later.", tasks:[
      {t:"Score something you have to send", how:["Choose a message, email or post you need to write this week.","Before you send it, score parts 1, 5 and 6. Those three matter most for everyday writing.","Fix anything at 1. Then send it."]},
      {t:"Score a text you didn’t write", how:["Find a notice, a set of instructions or a web page that annoyed you.","Score it with all six parts, with evidence.","Which part made it annoying? Most often it is part 1 or part 5."]},
      {t:"Reflect", how:["Which part do you usually score lowest in your own writing?","Which part did you find hardest to judge, and why?","Don’t paste private or work-confidential text into online tools while you practice."]}
    ], proof:"A starting note for your portfolio, saved in the Writing Lab; a scored email; five feedback comments made checkable; and one of your pieces with its weakest part fixed."},
    read:[{book:"ntu", where:"Chapter 8 “Revision”", note:"Optional. A poet’s view of looking again at your own work."}]
  }
  ,{
    id:"w1u15-l2", title:"Choosing your three pieces", minutes:60,
    goals:["Find the pieces you wrote in this track and list them","Choose three pieces that make a balanced set","Check each piece for privacy before it goes in a portfolio","Write a revision plan for a piece, biggest changes first"],
    hook:{q:"Lena wrote 40 pieces in a writing course. She wants to show her writing to a group that needs volunteer editors. What should she send?", options:["All 40, so they see how much she wrote","Her three longest pieces","Three or four strong pieces that fit what the group needs"], answer:2,
      reveal:"**Three or four strong pieces that fit the reader.** A busy reader won’t open 40 files, and length doesn’t show skill. Choosing what to show and leaving the rest out is called [[portfolio-curation|curation]]. A small set, chosen for one reader, says more than everything at once."},
    learn:[
      {h:"What a portfolio is for", body:[
        {lead:"A writing portfolio is a small collection of your best work, with a few notes, chosen for a reader."},
        "The reader may be you: a record of what you can do now, to look back on next year. Or it may be someone else: a writing group, a course, a volunteer project or an employer who wants to see how you write.",
        "In this unit your portfolio has three revised pieces, a short note on each, and the introduction you started in lesson 1. Keep it in any form that suits you:",
        {list:["a folder of saved versions in the Writing Lab, plus a document with the final texts","a simple web page or blog, if you want to share it (lesson 5)","printed pages in a folder, for a group that meets in person"]},
        "A portfolio is not a pile of everything. Its job is to show your best work to one reader, so leave out anything that doesn’t help with that."
      ]},
      {h:"Your track: Units 1 to 7", body:[
        "Every unit of this track started and ended with the same task. Each pair shows one skill and how it changed.",
        {table:[["Unit","The task you did twice"],["1 How writing works","About 200 words about a place you know"],["2 Clear sentences","Rewrite a stiff letter"],["3 Choosing words","Revise a flat review"],["4 Paragraphs and flow","Make a paragraph flow"],["5 Structure","A page for new visitors"],["6 Revising and editing","Riley’s request"],["7 Messages and emails","An email about a double booking"]]},
        "Every unit also had Your turn tasks: a notice, a how-to, a scene, a review. Any of them can go in your portfolio too."
      ]},
      {h:"Units 8 to 14", body:[
        {table:[["Unit","The task you did twice"],["8 Plain language","A guide to the tool library"],["9 Summaries and reports","Summarize an article"],["10 Writing to persuade","A request for a standing desk"],["11 Writing for screens","A page for a repair café"],["12 Personal essays","A small true moment"],["13 Fiction","A story: the last bus"],["14 Poetry","A short poem about a small thing"]]},
        "To find your pieces, open the Writing Lab’s start page. Your lesson tasks are listed there with labels such as “Unit 7 · Lesson 5.” Drafts are saved in the browser where you wrote them, so look on the device you used.",
        {tip:"If you skipped some units, or your drafts are on another device, use what you have. You may also choose a piece you wrote outside the track, if it has nothing private in it."}
      ]},
      {h:"Three pieces, one balanced set", body:[
        "Choose three pieces with different jobs:",
        {fig:'<svg viewBox="0 0 340 170"><rect class="d-sage" x="4" y="8" width="104" height="120" rx="8" stroke-width="2"/><rect class="d-gold" x="118" y="8" width="104" height="120" rx="8" stroke-width="2"/><rect class="d-rose" x="232" y="8" width="104" height="120" rx="8" stroke-width="2"/><text x="56" y="34" text-anchor="middle" font-weight="bold">1 Practical</text><text x="170" y="34" text-anchor="middle" font-weight="bold">2 Creative</text><text x="284" y="34" text-anchor="middle" font-weight="bold">3 Your choice</text><text class="s" x="56" y="62" text-anchor="middle">email, guide,</text><text class="s" x="56" y="80" text-anchor="middle">summary, page</text><text class="s" x="56" y="98" text-anchor="middle">Units 2 to 11</text><text class="s" x="170" y="62" text-anchor="middle">place, essay,</text><text class="s" x="170" y="80" text-anchor="middle">story, poem</text><text class="s" x="170" y="98" text-anchor="middle">Units 1, 12 to 14</text><text class="s" x="284" y="62" text-anchor="middle">the one you</text><text class="s" x="284" y="80" text-anchor="middle">most want</text><text class="s" x="284" y="98" text-anchor="middle">to improve</text><text class="s" x="170" y="156" text-anchor="middle">Different jobs show different skills.</text></svg>', alt:"Three boxes. 1 Practical: an email, guide, summary or page from Units 2 to 11. 2 Creative: a place, essay, story or poem from Units 1 or 12 to 14. 3 Your choice: the one you most want to improve.", cap:"A balanced set: one practical piece, one creative piece and one free choice."},
        "For each piece, ask four questions:",
        {ol:["**Does it matter?** It should matter to you, or to a real reader you could send it to.","**Does it show a skill?** It should show something you learned in the track, such as putting the point first, writing a scene or writing plain steps.","**Is there room to grow?** A piece with a 2 in some parts shows more change when you revise it than a piece that is already strong.","**Is it safe to share?** No private details about you or about other people (see below)."]},
        "Avoid three pieces of the same kind. Three emails show one skill three times."
      ]},
      {h:"List what you have", body:[
        {h:"Your turn 1"},
        "Make a **[[writing-inventory|writing inventory]]**: a list of the pieces you can find. Use paper, a notes app or a spreadsheet. For each piece, write one line:",
        {ex:"Unit and task · kind of text · quick level for part 1 (reader and purpose) · its weakest part · can I share it? (yes, after changes, or no)", label:"One line for each piece", mono:true},
        "Aim for six to ten pieces, or as many as you can find. Don’t choose yet. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"U1 place (final) · description · 3 · words: “nice” twice · yes\nU3 flat review (final) · review · 3 · form: no price · yes\nU7 double booking (final) · email · 3 · accuracy: two dates · yes\nU8 tool library guide (final) · guide · 3 · structure · yes\nU10 standing desk (final) · request · 2 · reader: ask is late · yes\nU12 small true moment (final) · essay · 2 · reflection is thin · after changes (my brother’s name)\nU13 last bus (final) · story · 3 · ending · yes\nU14 poem (final) · poem · 3 · line breaks · yes", label:"A model inventory (Kwame’s)", mono:true},
        "Kwame’s list already shows choices. His essay needs a privacy change before it can go in. His Unit 10 request has the most room to grow. His story and poem are both creative, so he will probably choose only one of them."
      ]},
      {h:"A privacy check", body:[
        "A portfolio may be read by people you never meet, now or years later. Before a piece goes in, check it for private details:",
        {list:["**About you:** your address, your workplace, your daily routine, your children’s school, your health or money.","**About other people:** names, health, family conflicts, anything they told you in confidence. Unit 12 covered this in {{writing-about-real-people}}.","**About work:** anything from your job that isn’t public: clients, figures, plans, internal emails."]},
        "If a piece fails the check, you have four choices:",
        {ol:["**Change the details:** a first name only, or a different one; a city instead of a street; “a coworker” instead of a name and job title.","**Ask permission** from the person, and show them the passage.","**Keep it private:** a portfolio for yourself only can include it.","**Choose another piece.**"]},
        {warn:"Changing a name isn’t always enough. If readers who know you can still tell who it is, ask permission or leave the piece out."}
      ]},
      {h:"Choose your three", body:[
        {h:"Your turn 2"},
        "From your inventory, choose one practical piece, one creative piece and one free choice. For each one, write three short sentences in your notes:",
        {ol:["“I chose this piece because…”","“It shows that I can…”","“The part I will improve most is…”"]},
        "Then do the privacy check on all three. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"Practical: Unit 10, the standing desk request. I chose it because I will need to ask my manager for things like this. It shows that I can give reasons and a clear ask. The part I will improve most is reader and purpose: the ask comes too late.\n\nCreative: Unit 13, the last bus. I chose it because people laughed when I read it to my sister. It shows that I can write dialogue. The part I will improve most is the ending, which explains too much.\n\nMy choice: Unit 12, a small true moment. I chose it because it matters to me. It shows that I can write a scene. The part I will improve most is the reflection. Privacy: I will use “my brother” instead of his name, and ask him to read it.", label:"Kwame’s three choices"},
        "Each choice names a reason, a skill and one part to improve. That last sentence becomes the start of each revision plan."
      ]},
      {h:"Plan each revision", body:[
        "A **[[revision-plan|revision plan]]** (Unit 6) is a short list of the changes you will make, biggest first. For a portfolio piece, add two things:",
        {list:["**The reader.** Keep the original reader, or choose a real one you could send it to. The rubric is always scored against a named reader.","**What you will leave alone.** If a part is already at 3, say so, and don’t touch it. Over-revising can make a lively piece flat."]},
        {ex:"Before (a vague plan): Make it better. Fix the grammar. Make it more professional.", label:"Before"},
        {ex:"After: Reader: my manager. 1. Move the ask to the first paragraph (reader and purpose, from 2 to 3). 2. Cut the paragraph about my old office (structure). 3. Check the price and the date (accuracy). Leave alone: the tone, which is already polite and clear.", label:"After"},
        "The after plan names a reader, three changes in order, the part each change fixes, and what to keep. You can check it when you finish."
      ]},
      {h:"Plan your first revision", body:[
        {h:"Your turn 3"},
        {lab:"write", tool:"outline", task:"w1u15-l2-s3", textLabel:"Your brief", t:"Your turn 3: a revision plan for piece 1", prompt:"Bring in your practical piece. Use the outline view to write one line for each paragraph. Then type a revision plan at the top: the reader, three changes biggest first, and what you will leave alone.", text:"**A revision plan for piece 1.**\n\n1. On the empty sheet, tap **Bring in a draft** and choose the task your practical piece came from, for example “Final task: a request for a standing desk” (Unit 10).\n2. In the outline view, write one short line for each paragraph: what it does for the reader.\n3. Score the piece with the six-part rubric in your notes.\n4. At the top of the text, type your plan:\n\n**Reader:** …\n**Changes, biggest first:** 1. … 2. … 3. …\n**Leave alone:** …\n\n5. Save. Don’t revise yet: that is lessons 3 and 4.", rubric:["My plan names one reader","It lists up to three changes, the biggest first","Each change names the rubric part it should improve","It says what I will leave alone","I wrote one outline line for each paragraph"]},
        "Write plans for your other two pieces too, in your notes. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Reader: the owner of a small café where I want to volunteer.\nOutline: 1. who I am · 2. my experience at the market · 3. what I can do · 4. thanks.\nChanges, biggest first: 1. Start with what I am asking for: two mornings a week (reader and purpose). 2. Join paragraphs 1 and 2 (structure). 3. Replace “various tasks” with three real tasks (words).\nLeave alone: the friendly closing line.", label:"A model plan (Ayşe’s)", mono:true},
        "The outline shows the problem at once: the ask isn’t in any of the four lines. Ayşe’s first change fixes the biggest part, and her last change fixes the smallest.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Putting in everything you wrote","Choose three pieces for one reader"],["Three pieces of the same kind","One practical, one creative, one free choice"],["Choosing only pieces that are already perfect","Include one with room to grow"],["Forgetting privacy until the end","Check each piece as you choose it, before you revise"],["A plan like “make it better”","Name the reader, the changes and the rubric parts"]]}
      ]},
      {h:"Key words", body:[
        {terms:["writing-inventory","writing-portfolio"]}
      ]}
    ],
    try:[
      {id:"w1u15-l2-x1", after:0, type:"mcq", q:"What does **curation** mean for a portfolio?", options:[
        {t:"Putting every piece in date order", why:"Order matters, but curation is about what goes in at all."},
        {t:"Choosing which pieces to show", ok:true, why:"A few pieces chosen for one reader say more than everything."},
        {t:"Correcting every typo in every piece", why:"That is proofreading."},
        {t:"Asking someone else to choose for you", why:"Others can help, but the choice is yours."}]},
      {id:"w1u15-l2-x2", after:3, type:"sort", q:"Is each piece **practical** or **creative**, for the balanced set in this lesson?", buckets:["Practical","Creative"], items:[
        {t:"The Unit 7 email about a double booking", b:0, why:"It is an email that does a job."},
        {t:"The Unit 13 story about the last bus", b:1, why:"Fiction is creative writing."},
        {t:"The Unit 8 guide to the tool library", b:0, why:"A guide helps people do something."},
        {t:"The Unit 14 poem about a small thing", b:1, why:"A poem is creative writing."},
        {t:"The Unit 9 summary of an article", b:0, why:"A summary does a practical job."},
        {t:"The Unit 12 essay about a small true moment", b:1, why:"A personal essay is creative nonfiction."}]},
      {id:"w1u15-l2-x3", after:3, type:"mcq", q:"Which set of three is the most balanced portfolio?", options:[
        {t:"Three emails from Unit 7", why:"Three emails show one skill three times."},
        {t:"The three pieces with the highest rubric scores, whatever their kind", why:"Strong pieces help, but they may all be the same kind, with no room to show growth."},
        {t:"A poem, a story and a personal essay", why:"All three are creative. Add a practical piece."},
        {t:"A guide, a story, and the review you most want to improve", ok:true, why:"It has one practical piece, one creative piece and one free choice."}]},
      {id:"w1u15-l2-x4", after:6, type:"match", q:"Match each privacy problem with a good fix.", pairs:[
        ["An essay names a friend and her illness","Ask her permission, or change the details","Health is private; she should decide."],
        ["A guide gives your street address","Use the city or area only","A general place is enough."],
        ["A report quotes your company’s sales figures","Choose another piece, or invent the figures and say so","Work figures aren’t yours to share."],
        ["A story is clearly about your neighbor, though the name is changed","Ask permission or leave it out","A new name isn’t enough if readers can tell."]]},
      {id:"w1u15-l2-x5", after:6, type:"mcq", q:"Hamid’s best piece is an essay about his sister’s year in the hospital. He wants to post it on a public blog. What should he do first?", options:[
        {t:"Ask his sister, and show her the essay", ok:true, why:"It is her health and her story too. She should see it before it is public."},
        {t:"Post it, because the experience was also his", why:"Part of the story is his, but her health is private."},
        {t:"Change her name and post it at once", why:"People who know them would still know who it is."},
        {t:"Delete the essay", why:"He doesn’t need to delete it. He can ask, change details or keep it private."}]},
      {id:"w1u15-l2-x6", after:6, type:"spot", q:"Sung-min wants to post this portfolio introduction online. Tap the parts that share **too much private detail**.", ask:"shares too much private detail", parts:[
        {t:"I write short stories and practical guides.", flag:false, why:"This is fine: it is about the writing."},
        " ",
        {t:"I live at 14 Larch Road,", flag:true, why:"An exact address doesn’t belong in a public portfolio."},
        " ",
        {t:"and I write on the 7:10 train to my job at Pellow & Daughters Insurance.", flag:true, why:"A daily routine and a named employer tell strangers where to find you."},
        " ",
        {t:"I want to get better at endings.", flag:false, why:"This is fine. It is a writing goal."}]},
      {id:"w1u15-l2-x7", after:9, type:"mcq", q:"Which revision plan is the most useful?", options:[
        {t:"Make it more professional, fix the grammar, and check the whole thing carefully again", why:"It has no reader, no parts and no order, so you can’t check it."},
        {t:"Rewrite it from the start, because it isn’t good", why:"Starting again throws away what already works."},
        {t:"Reader: my landlord. 1. Ask first. 2. Cut the history. Keep the polite tone.", ok:true, why:"It names a reader, lists the changes biggest first, and says what to keep."},
        {t:"Add more details everywhere, so it is longer", why:"Length isn’t the goal; the reader’s needs are."}]},
      {id:"w1u15-l2-x8", after:11, type:"order", q:"Put the steps for choosing and planning in order.", items:[
        {t:"List every piece you can find", why:"The inventory comes first."},
        {t:"Choose one practical, one creative and one free choice", why:"Then pick a balanced set."},
        {t:"Check each choice for privacy", why:"Check it before you spend time revising it."},
        {t:"Score each piece with the rubric", why:"The profile shows what to fix."},
        {t:"Write a plan: reader, changes biggest first, what to leave", why:"The plan guides the revision in lessons 3 and 4."}]}
    ],
    apply:{intro:"Set up your portfolio this week. You can come back to the lesson later.", tasks:[
      {t:"Make a portfolio folder", how:["In your notes app or on your computer, make one folder for the portfolio.","Put in your inventory, your three choices and your three plans.","Name each file clearly, for example “Piece 1, standing desk, plan.”"]},
      {t:"Find a real reader", how:["For one of your pieces, think of a real person or group who could read it: a manager, a club, a friend who likes stories.","Write their name or role at the top of that plan. Don’t contact them yet."]},
      {t:"Reflect", how:["Which piece was hardest to leave out, and why?","Did the privacy check change any of your choices?"]}
    ], proof:"A writing inventory, three chosen pieces with reasons, and a revision plan for each, with the first plan saved in the Writing Lab."},
    read:[{book:"twe2", where:"Section 3.5 “Revision Strategies”", note:"Optional. Practical ways to plan a revision, from the technical-writing side."}]
  }
  ,{
    id:"w1u15-l3", title:"Revising a practical piece", minutes:80,
    goals:["Revise a piece in a set order: the biggest changes first, proofreading last","Write a revision note that names the change, the rubric part and the reason","Revise your practical piece and check it against your plan"],
    hook:{q:"Rosa has one hour to revise a piece for her portfolio. Where should she start?", options:["Fixing commas and typos, so it looks finished","The biggest problem in her plan, such as a missing ask","Swapping simple words for more impressive ones"], answer:1,
      reveal:"**The biggest problem in her plan.** If she polishes commas first, she may polish sentences she later cuts. Big changes to the reader, purpose and order come first; then sentences and words; proofreading comes last. Fancier words rarely help: Unit 3 showed that plain, exact words are usually clearer."},
    learn:[
      {h:"Big changes first", body:[
        {lead:"Revising a portfolio piece uses the same order as Unit 6: revise the whole text, then edit sentences and words, then proofread."},
        "This lesson revises your practical piece. Lesson 4 revises your creative piece and your free choice.",
        {fig:'<svg viewBox="0 0 340 214"><defs><marker id="w1u15a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-sage" x="10" y="8" width="320" height="40" rx="8" stroke-width="2"/><rect class="d-gold" x="40" y="62" width="260" height="40" rx="8" stroke-width="2"/><rect class="d-rose" x="70" y="116" width="200" height="40" rx="8" stroke-width="2"/><rect class="d-lup" x="100" y="170" width="140" height="40" rx="8" stroke-width="2"/><text x="170" y="33" text-anchor="middle">Reader, purpose, structure, form</text><text x="170" y="87" text-anchor="middle">Paragraphs and sentences</text><text x="170" y="141" text-anchor="middle">Words and tone</text><text x="170" y="195" text-anchor="middle">Proofread</text><path class="d-ink" d="M326 52 V60 M296 106 V114 M266 160 V168" stroke-width="2" fill="none" marker-end="url(#w1u15a3)"/></svg>', alt:"Four bars, each narrower than the one above. From the top: reader, purpose, structure and form; paragraphs and sentences; words and tone; proofread. Arrows lead down from each bar to the next.", cap:"Big to small: each step works on a smaller part of the text."},
        "One revision session for one piece goes like this:",
        {ol:["Bring in the earlier version (tap **Bring in a draft**) and save it as **Before**.","Make the biggest change in your plan. Reread the whole piece.","Make the next change. Save a version after each big change.","Cut what doesn’t help the reader ({{cutting-words}}).","Listen to it read aloud and fix what trips the voice.","Proofread names, dates and numbers. Save it as **Portfolio**.","Write a short revision note."]},
        "Unit 6 has more on each step: {{revision-strategies}} and {{proofreading-techniques}}."
      ]},
      {h:"A model: Arash’s request", body:[
        "Arash chose his Unit 10 request for a standing desk. His plan was to move the ask to the start (reader and purpose), cut the story about his old office (structure), and check the price (accuracy). These are short extracts.",
        {ex:"Dear Ms. Reyes,\n\nAt my old office we had standing desks, and I found that I felt much better in the afternoons. Since I joined this team, I have had some back pain, which my doctor says is common. I have looked at some options online. I was wondering if it might be possible to perhaps get one.", label:"Before (extract)"},
        {ex:"Dear Ms. Reyes,\n\nCould the team buy one standing desk converter for my desk? The model I found costs $189 and fits our current desks.\n\nI sit for most of the day, and standing for part of it helps my back. Two other people on the team have said they would like to try it too, so we could share it.", label:"After (extract)"},
        {list:["**Reader and purpose:** the ask is now the first sentence, with a price. Ms. Reyes knows at once what to decide.","**Structure:** the old office story is gone. It explained his feelings, not her decision.","**Words and tone:** “I was wondering if it might be possible to perhaps” became “Could the team.” It is still polite.","**Accuracy:** he checked the price on the store’s page and wrote it as a number.","**Privacy:** he left out his doctor. “Helps my back” is enough for this reader."]}
      ]},
      {h:"Plan and revise a short notice", body:[
        {h:"Your turn 1"},
        "Before you revise your own piece, practice on a short one. In your notes, write a plan for this notice: up to three changes, biggest first, each with its rubric part. Then make the changes in that order and write the new version.",
        {ex:"Subject: Update\n\nHello everyone. As many of you know, our book club has met in the café for six years, and we have enjoyed it very much, although it is sometimes noisy. Due to the fact that the café is closing for repairs, it has been decided that the meeting on Thursday will take place in the libary, Room 2, at 7 p.m. Please bring your copy of the book. Thanks, Mehmet", label:"Mehmet’s notice"},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Plan: 1. Put the new place in the subject and the first line (reader and purpose). 2. Cut the history of the café (structure). 3. Replace “due to the fact that” and “it has been decided” (sentences). Last: proofread.", label:"A model plan", mono:true},
        {ex:"Subject: Book club meets in the library this Thursday\n\nHello everyone. This Thursday’s meeting is in the library, Room 2, at 7 p.m., because the café is closed for repairs. Please bring your copy of the book. Thanks, Mehmet", label:"A model rewrite"},
        "The biggest change came first. Once the new place is in the subject and the first line, the café history has no job, so it is easy to cut. The typo “libary” was fixed last, in the final text. If you fixed it first, that did no harm here, but on a longer piece you might polish sentences you later cut."
      ]},
      {h:"Revision notes", body:[
        "A **[[revision-note|revision note]]** is two or three sentences under a revised piece that say what you changed and why. In a portfolio, it shows a reader how you think, not only what you made.",
        {table:[["Weak note","Useful note"],["“I made it better.”","“I moved the ask to the first line, because my reader decides quickly.”"],["“I fixed the grammar.”","“I split three long sentences and named who does what in each.”"],["“I changed a lot.”","“I cut the history paragraph and added numbered steps.”"]]},
        "A useful note names the change, the rubric part, and the reason, which is usually the reader. Here is Arash’s:",
        {ex:"I moved my request from the last paragraph to the first sentence and added the price, because my manager has to decide quickly. I cut the story about my old office, which explained my feelings but not her decision.", label:"Arash’s revision note"}
      ]},
      {h:"Make three notes useful", body:[
        {h:"Your turn 2"},
        "Each writer below wrote a weak note. The parentheses say what they really changed. In your notes, rewrite each note so it names the change, the rubric part and the reason.",
        {ol:["**Kofi:** “I made the guide better.” (He turned a paragraph of borrowing rules into five numbered steps.)","**Lucía:** “I fixed the email.” (She moved her request from the last line to the first, because her landlord reads messages on his phone.)","**Bongani:** “I changed a lot of words.” (He replaced “facilitate,” “utilize” and “endeavor” with “help,” “use” and “try,” because the page is for new volunteers.)"]},
        "Model notes are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        "**Answers to Your turn 2** (model notes; yours will be different):",
        {ol:["“I turned the paragraph of borrowing rules into five numbered steps, one action each, so people can follow them at the counter.” (Form for the genre)","“I moved my request from the last line to the first, because my landlord reads on his phone and may not scroll down.” (Reader and purpose)","“I replaced ‘facilitate,’ ‘utilize’ and ‘endeavor’ with ‘help,’ ‘use’ and ‘try,’ because the page is for new volunteers.” (Words and tone)"]},
        "Each note names the change, and the reason is about the reader. Write your own notes the same way."
      ]},
      {h:"Revise your practical piece", body:[
        {h:"Your turn 3"},
        "Now revise the practical piece you planned in lesson 2. Every unit task works the same way:",
        {ol:["Open the task for the unit your piece came from. The tasks are in the next part.","On the empty sheet, tap **Bring in a draft** and choose that unit’s final task, for example “Final task: a request for a standing desk” (Unit 10 · Lesson 5).","Tap **☆ Save a version**. Under **Versions**, tap the new version’s name and change it to **Before**.","Make the changes in your plan, biggest first. Save a version after each big change.","Listen to it with **Read aloud**, and fix what trips the voice.","Proofread names, dates and numbers last. Save a version and name it **Portfolio**.","Tap **⇄ Before and after** at the top of the task to see your unit final beside this version. Then write a two-sentence revision note under the piece."]},
        "The lab saves automatically, so you can stop and finish the revision in another sitting."
      ]},
      {h:"Your turn 3: open your unit’s task", body:[
        "Tap the unit your practical piece came from.",
{lab:"write", task:"w1u15-l3-s2", compare:"w1u2-l1-s0-after", t:"Unit 2: the stiff letter", prompt:"Tap **Bring in a draft**, choose “Final task: rewrite the stiff letter again” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for plain words, and say who does what, by when."},
{lab:"write", task:"w1u15-l3-s3", compare:"w1u3-l1-s0-after", t:"Unit 3: the flat review", prompt:"Tap **Bring in a draft**, choose “Final task: revise the flat review” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for exact words and the facts readers need."},
{lab:"write", task:"w1u15-l3-s4", compare:"w1u4-l1-s0-after", t:"Unit 4: the paragraph that didn’t flow", prompt:"Tap **Bring in a draft**, choose “Final task: make a paragraph flow” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for one job in each paragraph, old information before new, and honest links."},
{lab:"write", task:"w1u15-l3-s5", compare:"w1u5-l1-s0-after", t:"Unit 5: the page for new visitors", prompt:"Tap **Bring in a draft**, choose “Final task: a page for new visitors” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for the point first, clear headings and next steps."},
{lab:"write", task:"w1u15-l3-s6", compare:"w1u6-l1-s0-after", t:"Unit 6: Riley’s request", prompt:"Tap **Bring in a draft**, choose “Final task: Riley’s request, again” and save it as **Before**. Revise, then save **Portfolio**.\n\nMake the big changes first, and cut what doesn’t help."},
{lab:"write", task:"w1u15-l3-s7", compare:"w1u7-l1-s0-after", t:"Unit 7: the double-booking email", prompt:"Tap **Bring in a draft**, choose “Final task: a double booking” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for a clear subject, the ask early and a calm tone."},
{lab:"write", task:"w1u15-l3-s8", compare:"w1u8-l1-s0-after", t:"Unit 8: the tool library guide", prompt:"Tap **Bring in a draft**, choose “Final task: a guide to the tool library” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for plain words and numbered steps, with one action in each."},
{lab:"write", task:"w1u15-l3-s9", compare:"w1u9-l1-s0-after", t:"Unit 9: the article summary", prompt:"Tap **Bring in a draft**, choose “Final task: summarize an article” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for the main point first, no new opinions, and the source named."},
{lab:"write", task:"w1u15-l3-s10", compare:"w1u10-l1-s0-after", t:"Unit 10: the standing-desk request", prompt:"Tap **Bring in a draft**, choose “Final task: a request for a standing desk” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for a clear claim, real reasons and a specific ask."},
{lab:"write", task:"w1u15-l3-s11", compare:"w1u11-l1-s0-after", t:"Unit 11: the repair café page", prompt:"Tap **Bring in a draft**, choose “Final task: a page for a repair café” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for short parts, useful link text and alt text."},
        "If your piece is a Your turn piece or outside work, use this task. (Your free choice has its own task, in lesson 4.)",
{lab:"write", tool:"draft", task:"w1u15-l3-s15", textLabel:"Your brief", t:"Another practical piece: a Your turn piece or outside work", prompt:"Revise a piece that isn’t one of the unit tasks: a Your turn piece from any unit, or something you wrote outside the track. Save versions named Before and Portfolio, and add a two-sentence revision note.", text:"**Revise another piece.**\n\nUse this task only for your practical piece, if it is a Your turn piece from any unit or something you wrote outside the track with nothing private in it. Your free choice has its own task in lesson 4.\n\n1. Tap **Bring in a draft** and choose the task the piece came from, or paste a piece from outside the track. Tap **☆ Save a version**, then rename it **Before** (tap its name under **Versions**).\n2. Make the changes in your revision plan, biggest first. Save after each big change.\n3. Listen to it with the **Read aloud** tool, and fix what trips the voice.\n4. Proofread names, dates and numbers last. Save a version named **Portfolio**.\n5. Under **Versions**, tap **Compare with now** on **Before** to see every change.\n6. Under the piece, write a two-sentence revision note: what you changed, and why.", rubric:["I brought in my earlier version and saved it as Before","I made the changes in my plan, the biggest first","No part of the six-part rubric is at 1 now","I listened to the piece read aloud and fixed what tripped the voice","I proofread names, dates and numbers last, and saved a version named Portfolio","I wrote a two-sentence revision note under the piece"]},
        "Notes on what to look for are at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        "There is no single model answer, because the piece is yours. Check three things:",
        {list:["**Compare the profiles.** Score the Before and Portfolio versions. Did the part you planned to fix move up a level? Is any part now at 1?","**Look at the comparison in the lab.** Are most changes where your plan said they would be? Many small changes everywhere can mean editing without a plan.","**Read it as the reader.** Could your named reader act on it, or understand it, without asking you anything?"]},
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Proofreading first","Make the big changes first; proofread last"],["Changing everything at once","One change at a time, saving versions"],["A note like “I made it better”","Name the change, the rubric part and the reason"],["Using rarer words to sound advanced","Keep clear, plain words"]]}
      ]},
      {h:"Key words", body:[
        {terms:["revision-note"]}
      ]}
    ],
    try:[
      {id:"w1u15-l3-x1", after:0, type:"order", q:"Put the steps of one revision session in order.", items:[
        {t:"Save the earlier version as Before", why:"Then you can always compare and go back."},
        {t:"Make the biggest change in your plan", why:"Big changes come first."},
        {t:"Cut what doesn’t help the reader", why:"Cutting comes after the big changes."},
        {t:"Listen to it read aloud and fix what trips the voice", why:"Sentence-level fixes come near the end."},
        {t:"Proofread names, dates and numbers", why:"Proofreading comes last."},
        {t:"Write a short revision note", why:"The note explains the finished changes."}]},
      {id:"w1u15-l3-x2", after:0, type:"mcq", q:"Kalani’s guide has a typo in the title and its steps are out of order. What should she fix first?", options:[
        {t:"The typo, because readers see the title first", why:"Fix it, but last: reordering the steps may change the title too."},
        {t:"Both at the same time, in one reading", why:"One kind of change at a time is easier to check."},
        {t:"Neither; she should start a new guide", why:"The guide has the facts. It needs revising, not replacing."},
        {t:"The order of the steps", ok:true, why:"Order is a big change. Proofreading comes last."}]},
      {id:"w1u15-l3-x3", after:1, type:"mcq", q:"In Arash’s revision, which change did most for **reader and purpose**?", options:[
        {t:"Putting the ask and the price in the first sentence", ok:true, why:"Ms. Reyes now knows at once what she is asked to decide."},
        {t:"Leaving out his doctor", why:"That was a privacy choice."},
        {t:"Writing the price as a number", why:"That helps accuracy."},
        {t:"Changing “I was wondering if it might be possible” to “Could the team”", why:"That helped words and tone."}]},
      {id:"w1u15-l3-x9", after:3, type:"order", q:"Chiara’s plan for her club’s web page has three changes. Put them in the order she should make them.", items:[
        {t:"Move the opening times from the bottom to the top", why:"Reader and purpose: what visitors need most goes where they look first."},
        {t:"Cut the long paragraph about the club’s history", why:"Structure: cutting comes after the big move, once you see what has no job."},
        {t:"Fix “Satruday” in the opening times", why:"Proofreading comes last."}]},
      {id:"w1u15-l3-x4", after:3, type:"sort", q:"Is each change **revising**, **editing** or **proofreading**?", buckets:["Revising","Editing","Proofreading"], items:[
        {t:"Moving the ask from the end to the start", b:0, why:"A change to order and purpose is revising."},
        {t:"Cutting a whole paragraph the reader doesn’t need", b:0, why:"Changing content is revising."},
        {t:"Splitting a 40-word sentence into two", b:1, why:"Sentence-level work is editing."},
        {t:"Replacing “utilize” with “use”", b:1, why:"Word choice is editing."},
        {t:"Fixing “Wendesday” to “Wednesday”", b:2, why:"Spelling is proofreading."},
        {t:"Checking that the date and the weekday match", b:2, why:"A final check of facts and details is proofreading."}]},
      {id:"w1u15-l3-x8", after:4, type:"mcq", q:"Which revision note is the most useful?", options:[
        {t:"I worked hard on this piece for a long time and changed a lot of things in it.", why:"It says nothing about what changed or why."},
        {t:"I fixed the grammar and made it sound better.", why:"It is too general. Which grammar, and better in what way?"},
        {t:"It is much better now than before.", why:"It is a judgment with no change and no reason."},
        {t:"I turned the paragraph into five numbered steps, so readers can follow them.", ok:true, why:"It names the change and the reason."}]},
      {id:"w1u15-l3-x10", after:6, type:"mcq", q:"Babajide’s revision note says: “I cut the paragraph about the café’s history.” What would make it more useful?", options:[
        {t:"A list of every word he changed in the piece", why:"That is too much detail. The note is two or three sentences."},
        {t:"The reason, such as what the reader needs", ok:true, why:"A useful note says what changed and why, usually because of the reader."},
        {t:"An apology for the long first version", why:"No apology is needed."},
        {t:"The date and time he finished revising", why:"That tells the reader nothing about the change."}]}
    ],
    apply:{intro:"Use the revision order on real writing this week. You can come back to the lesson later.", tasks:[
      {t:"Revise one real message", how:["Before you send an email or a post this week, make the biggest change first: is the point where your reader looks first?","Then cut, read it aloud, and proofread names, dates and numbers last."]},
      {t:"Write a note for yourself", how:["After you revise something, write one line: what you changed, and why.","Keep these lines together. They show you what you fix most often."]},
      {t:"Reflect", how:["Which kind of change do you usually make first: big or small?","Don’t paste private or work-confidential text into online tools."]}
    ], proof:"A plan and a rewrite for a short notice, three revision notes made useful, and your practical piece saved as Before and Portfolio in the Writing Lab, with a revision note."},
    read:[{book:"wordcrw", where:"“Revising”: “Higher Order Concerns” and “Lower Order Concerns”", note:"Optional. Why the big changes come before the small ones."}]
  }
  ,{
    id:"w1u15-l7", title:"Revising creative pieces, and when to stop", minutes:70,
    goals:["Revise a creative piece without losing its voice","Let a scene or an image show a feeling instead of explaining it","Decide when a piece is ready to stop","Finish your three portfolio pieces, each with a revision note"],
    hook:{q:"Yaw’s story ends with a quiet scene: his grandmother mending a radio at the kitchen table. Then one more line says, “That was when I understood how much she loved us.” A reader says the ending is “too much.” What is the most likely problem?", options:["The last line explains what the scene already shows","The scene at the table is too short","Stories about family need a happier ending"], answer:0,
      reveal:"**The last line explains what the scene already shows.** In creative writing, readers like to feel the meaning for themselves. This lesson revises your creative piece and your free choice, and helps you decide when a piece is finished."},
    learn:[
      {h:"Revising creative pieces", body:[
        "Essays, stories and poems use the same order: big changes first. But “reader and purpose” changes: what should the reader see, feel or understand at the end?",
        {list:["**Keep your voice.** Revise to make the piece more itself, not more like someone else’s. Clear, simple English is a strength, whatever your first language.","**Show, then trust the reader.** If the last paragraph explains the feeling the scene already showed, try cutting it.","**Read it aloud.** Sound and rhythm are part of the meaning.","**Cut words that do no work.** In a short poem, every word counts. Try removing one word from each line and see what you lose."]},
        {ex:"The cup on the windowsill\nis a very old, chipped and blue cup\nthat makes me feel sad and nostalgic\nbecause it was my grandmother’s.", label:"Before: a poem that explains"},
        {ex:"My grandmother’s blue cup\non the windowsill,\nthe chip turned to the wall\nthe way she always kept it.", label:"After: a poem that shows"},
        "The after version drops “sad and nostalgic” and gives one exact habit instead: the chip turned to the wall. Readers feel the loss without being told."
      ]},
      {h:"Show instead of explaining", body:[
        {h:"Your turn 1"},
        "In your notes, revise the end of this short essay. Keep the scene. Cut or change the sentence that explains the feeling, and add one exact action or detail if it helps.",
        {ex:"My father stood at the gate until my train pulled out. In his hand was my ticket stub; he had forgotten to give it back. I realized then that he was very sad that I was leaving and that he would miss me a lot.", label:"The end of Marisol’s essay"},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"My father stood at the gate until my train pulled out. In his hand was my ticket stub; he had forgotten to give it back. Through the window I watched him fold it once and put it in his shirt pocket.", label:"A model revision"},
        "The model cuts the sentence that named the feeling and adds one action instead: he keeps the stub. Readers can feel that he will miss her, and the voice stays plain and calm. If you simply cut the last sentence, that works too."
      ]},
      {h:"Revise your creative piece", body:[
        {h:"Your turn 2"},
        "Open the task for the unit your creative piece came from. The steps are the same as in lesson 3: tap **Bring in a draft** and choose that unit’s final task, save it as **Before**, revise biggest first, listen with **Read aloud**, proofread, save **Portfolio**, tap **⇄ Before and after**, and write a two-sentence revision note.",
{lab:"write", task:"w1u15-l3-s1", compare:"w1u1-l1-s0-after", t:"Unit 1: a place you know", prompt:"Tap **Bring in a draft**, choose “Final task: a place you know” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for a few exact details in one clear order."},
{lab:"write", task:"w1u15-l3-s12", compare:"w1u12-l1-s0-after", t:"Unit 12: a small true moment", prompt:"Tap **Bring in a draft**, choose “Final task: a small true moment” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for one scene, what it means to you now, and fairness to real people."},
{lab:"write", task:"w1u15-l3-s13", compare:"w1u13-l1-s0-after", t:"Unit 13: the last bus story", prompt:"Tap **Bring in a draft**, choose “Final task: the last bus, again” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for a want, a choice and an ending that doesn’t explain itself."},
{lab:"write", task:"w1u15-l3-s14", compare:"w1u14-l1-s0-after", t:"Unit 14: the poem about a small thing", prompt:"Tap **Bring in a draft**, choose “Final task: a short poem about a small thing” and save it as **Before**. Revise, then save **Portfolio**.\n\nAim for exact images, sound, and line breaks that work."},
        "Notes are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        "Use the same three checks as for your practical piece in lesson 3: compare the profiles, look at the comparison in the lab, and read it as the reader. For a creative piece, add a fourth: **listen to the Before and Portfolio versions one after the other.** Does the new one still sound like you?",
        {ex:"I cut the last paragraph, where the narrator explained why the bus driver waited, because the scene already shows it. I also changed the title from “The Bus” to “Last Stop, 11:52,” which gives the reader the time and the place at once.", label:"A model revision note (a story)"}
      ]},
      {h:"When to stop", body:[
        "A piece can always change. It is ready for your portfolio when:",
        {list:["no part of the rubric is at 1, and most parts are at 3;","your named reader could use it or understand it without asking you anything;","new changes make it different, not better."]},
        "The last sign is the hardest to see. If you keep swapping one good word for another good word, stop. Save the version, mark it ★ best in the lab, and move on.",
        {warn:"**Don’t revise away your English.** Some learners replace clear sentences with longer, rarer words to sound “more native.” That usually makes the writing harder to read. Every kind of English is welcome here, as long as the reader understands it."}
      ]},
      {h:"Revise your free choice", body:[
        {h:"Your turn 3"},
        "Your third piece can come from anywhere. If it is from Unit 1 or Units 12 to 14, use its task in Your turn 2. If it is from Units 2 to 11, use its task in lesson 3. If it is a Your turn piece, or something you wrote outside the track, use this task:",
{lab:"write", tool:"draft", task:"w1u15-l7-s3", textLabel:"Your brief", t:"Revise your free choice: another piece", prompt:"Revise your third portfolio piece if it is a Your turn piece or something you wrote outside the track. Save versions named Before and Portfolio, and add a two-sentence revision note.", text:"**Revise your free choice: another piece.**\n\nUse this task if your third piece is a Your turn piece from any unit, or something you wrote outside the track with nothing private in it. It keeps these versions apart from your practical piece.\n\n1. Tap **Bring in a draft** and choose the task the piece came from, or paste a piece from outside the track. Tap **☆ Save a version**, then rename it **Before** (tap its name under **Versions**).\n2. Make the changes in your revision plan, biggest first. Save after each big change.\n3. Listen to it with the **Read aloud** tool, and fix what trips the voice.\n4. Proofread names, dates and numbers last. Save a version named **Portfolio**.\n5. Under **Versions**, tap **Compare with now** on **Before** to see every change.\n6. Under the piece, write a two-sentence revision note: what you changed, and why.", rubric:["I brought in the piece and saved it as Before","I made the changes in my plan, the biggest first","No part of the six-part rubric is at 1 now","I listened to the piece read aloud and fixed what tripped the voice","I proofread names, dates and numbers last, and saved a version named Portfolio","I wrote a two-sentence revision note under the piece"]},
        "Stop when the signs in “When to stop” are there. Notes are at the start of the next part."
      ]},
      {h:"Check Your turn 3: your three pieces", body:[
        "Your portfolio now has three revised pieces. Check each one:",
        {list:["**It has two saved versions,** Before and Portfolio, with Portfolio marked ★ best.","**It has a revision note** under it that names the change and the reason.","**No part is at 1,** and your reader could use it without asking you anything."]},
        "Then put the three final texts in one document, each with its note, in an order that makes sense for your reader. Lesson 7 adds the introduction.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Explaining the feeling at the end of a story or poem","Let the scene or image do it"],["Making a creative piece sound like someone else","Keep your voice; read it aloud to check"],["Using rarer words to sound advanced","Keep clear, plain words"],["Revising forever","Stop when changes make it different, not better"]]}
      ]},
      {h:"Key words", body:[
        {terms:["revision-note","writing-portfolio"]}
      ]}
    ],
    try:[
      {id:"w1u15-l7-x1", after:0, type:"sort", q:"Does each change **help** a creative piece, or make it **flatter**?", buckets:["Helps","Makes it flatter"], items:[
        {t:"Cutting a last line that explains the feeling", b:0, why:"The scene can do that work."},
        {t:"Replacing a short, clear sentence with a long, formal one", b:1, why:"It loses the writer’s voice and is harder to read."},
        {t:"Changing every “said” to “exclaimed” or “declared”", b:1, why:"Fancy speech tags draw attention away from the words spoken."},
        {t:"Replacing “nice” with one exact detail", b:0, why:"An exact detail lets the reader see it."},
        {t:"Reading it aloud and fixing a line that trips", b:0, why:"Sound and rhythm are part of the meaning."}]},
      {id:"w1u15-l3-x5", after:0, type:"mcq", q:"Arjun’s story ends with a scene where a girl gives her last coin to a stranger. Then a final paragraph says: “She learned that kindness matters more than money.” What would you suggest?", options:[
        {t:"Add a second paragraph that explains it in more detail", why:"More explaining makes the problem bigger."},
        {t:"Turn the lesson into a question for the reader", why:"A question still points at the moral."},
        {t:"Try cutting the last paragraph; the scene already shows it", ok:true, why:"Readers feel more when the scene does the work."},
        {t:"Move the lesson to the first line, so readers know it early", why:"That tells the reader the ending before the story starts."}]},
      {id:"w1u15-l7-x2", after:2, type:"mcq", q:"In the revised cup poem, what does the line “the chip turned to the wall” do?", options:[
        {t:"It explains the speaker’s feelings in plain words", why:"It doesn’t name a feeling at all."},
        {t:"It adds a rhyme to the end of the poem", why:"“Wall” doesn’t rhyme with the other lines."},
        {t:"It shows the grandmother’s habit, so readers feel the loss", ok:true, why:"One exact detail does the work that “sad and nostalgic” did before."},
        {t:"It tells the reader how old the cup is", why:"The revised poem doesn’t give the cup’s age."}]},
      {id:"w1u15-l3-x6", after:5, type:"mcq", q:"Grace has revised her poem six times. Today she changed “gray” to “silver” and then back to “gray.” What does this most likely mean?", options:[
        {t:"The poem needs a new subject", why:"Nothing suggests that."},
        {t:"The changes are now making it different, not better: time to stop", ok:true, why:"Swapping one good word for another is a sign the piece is ready."},
        {t:"She should ask an AI tool to choose the word", why:"The choice is hers, and the swap shows the piece is close to finished."},
        {t:"She should start proofreading from the beginning again", why:"Proofreading won’t settle a word choice."}]},
      {id:"w1u15-l3-x7", after:5, type:"spot", q:"Leila revised her clear email to “sound more native.” Tap the changes that made it **harder to read**.", ask:"made it harder to read", parts:[
        "Hi Sam, ",
        {t:"I am cognizant of the fact that", flag:true, why:"“I know” said the same thing in two words."},
        " the room is booked. ",
        {t:"Could we use the small room instead?", flag:false, why:"It is clear and polite, so it is a good question."},
        " ",
        {t:"It would be most efficacious", flag:true, why:"It is a rare word where “best” or “easiest” is clearer."},
        " for our group of four. ",
        {t:"Thanks, Leila", flag:false, why:"This is a normal sign-off."}]},
      {id:"w1u15-l7-x3", after:7, type:"mcq", q:"Ngozi’s free choice is a Your turn piece from Unit 9, not the Unit 9 final task. Which task should she open?", options:[
        {t:"The Unit 9 task in lesson 3, because the piece is from Unit 9", why:"That task compares with the Unit 9 final task, which is a different piece."},
        {t:"The free-choice task in this lesson, “Revise your free choice: another piece”", ok:true, why:"It is for Your turn pieces and outside pieces, and keeps their versions apart."},
        {t:"The Unit 1 task in Your turn 2, because every portfolio starts there", why:"That task is for the Unit 1 piece about a place."},
        {t:"No task: Your turn pieces can’t go in a portfolio", why:"Any piece can go in, if it is safe to share."}]}
    ],
    apply:{intro:"Finish your three revisions this week, one at a time. You can come back to the lesson later.", tasks:[
      {t:"One piece a day", how:["Revise one piece in one session. Stop when it is ready, not when it is perfect.","Save the Portfolio version and mark it ★ best in the lab."]},
      {t:"Put the portfolio together", how:["In your portfolio folder, put each final piece with its revision note under it.","Copy the final texts into one document, in an order that makes sense for your reader."]},
      {t:"Reflect", how:["Which change made the biggest difference across your three pieces?","Which part of the rubric improved most?"]}
    ], proof:"Your creative piece and your free choice, each saved as Before and Portfolio in the Writing Lab with a revision note, and all three pieces together in one document."},
    read:[{book:"ecw", where:"Poetry, Chapter 9 “The Difficult Simplicity of Short Poems and Revision”", note:"Optional. How poets cut and revise short poems."}]
  }
  ,{
    id:"w1u15-l4", title:"Sharing and publishing", minutes:70,
    goals:["Choose how widely to share a piece, from one friend to the public","Check a piece for privacy before it goes online","Explain your copyright and choose a license, such as a Creative Commons license","Follow submission guidelines, and disclose AI help honestly"],
    hook:{q:"Ana posts a short story on her public blog. Who owns the copyright in it?", options:["Ana, from the moment she wrote it down","Nobody, until she registers it with a government office","The company that runs the blog"], answer:0,
      reveal:"**Ana does.** In most countries, copyright protection is automatic. The World Intellectual Property Organization (WIPO) says it is obtained “without the need for registration or other formalities.” A blog’s terms usually give the company permission to show the story, but Ana still owns it. This lesson is about sharing your writing safely and on your own terms."},
    learn:[
      {h:"From one friend to the world", body:[
        {lead:"Sharing a piece doesn’t have to mean publishing it. You choose how far it goes."},
        {fig:'<svg viewBox="0 0 340 214"><defs><marker id="w1u15a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-sage" x="8" y="172" width="150" height="34" rx="6" stroke-width="2"/><rect class="d-sage" x="40" y="132" width="150" height="34" rx="6" stroke-width="2"/><rect class="d-gold" x="72" y="92" width="150" height="34" rx="6" stroke-width="2"/><rect class="d-gold" x="104" y="52" width="150" height="34" rx="6" stroke-width="2"/><rect class="d-rose" x="136" y="12" width="150" height="34" rx="6" stroke-width="2"/><text x="83" y="194" text-anchor="middle">One friend</text><text x="115" y="154" text-anchor="middle">Writing group</text><text x="147" y="114" text-anchor="middle">Closed online group</text><text x="179" y="74" text-anchor="middle">Public post</text><text x="211" y="34" text-anchor="middle">Magazine, contest</text><path class="d-ink" d="M318 200 V20" stroke-width="2" fill="none" marker-end="url(#w1u15a4)"/><text class="s" x="306" y="120" text-anchor="end">more</text><text class="s" x="306" y="136" text-anchor="end">readers</text></svg>', alt:"Five steps going up: one friend, writing group, closed online group, public post, and magazine or contest. An arrow beside them points up, labeled more readers.", cap:"Each step up brings more readers, and less control over where the words go."},
        {list:["**One friend or a writing group:** you get honest feedback, and the piece stays between you.","**A closed online group:** more readers, but members can still copy or screenshot what you post.","**A public post** (a blog or social media): anyone can read it, search for it and share it.","**A magazine, contest or anthology:** an editor chooses the work, and you agree to rules about rights."]},
        "Not every piece needs to be public. A portfolio for yourself, or for one group, is still a portfolio."
      ]},
      {h:"Before you post", body:[
        "Lesson 2 checked your pieces for private details. Public sharing needs a second check, because public text is easy to copy and hard to take back. People take screenshots, and some sites keep copies of pages. Deleting your post may not delete those copies.",
        {list:["**Your own details:** a [[pen-name|pen name]] (a name you write under) or a first name only is fine. Leave out where you live, work and spend your days.","**Other people:** ask before you publish anything that would let readers recognize them, especially health, family or money.","**Work:** never post anything that came from your job and isn’t public.","**Comments:** decide before you post whether you want comments on, off or checked first."]},
        {ex:"Before: “My manager at Pellow Dental on Mill Street, Mr. Okafor, made me cry on Tuesday.”\n\nAfter: “A manager I once had made me cry on a Tuesday.”", label:"Before and after: the same moment, shared safely"},
        "The after version keeps the moment and the feeling. It drops the details that would let readers find a real person."
      ]},
      {h:"Your rights as a writer", body:[
        "**[[copyright|Copyright]]** gives the creator of an original work rights to copy it, share it and adapt it. Under the Berne Convention, which most countries have joined, it starts automatically when the work exists. You don’t need to register it or add a © sign. Many countries let you register a work if you want to, but WIPO says this is voluntary.",
        "Copyright protects your words, not your ideas. The WIPO Copyright Treaty (1996, Article 2) says protection covers expressions, not ideas or methods. Anyone may write their own story about a lost dog on a night bus. Nobody may copy your sentences without permission.",
        "When you post on a platform, you usually keep the copyright. The platform’s terms of service then give it permission to show and share your post. Terms differ, so read the parts about “content” or “license” before you post something that matters to you.",
        {tip:"This is general information, not legal advice. Laws differ between countries. For a contract or a dispute, ask a lawyer or a writers’ organization in your country. The Digital Foundations track has more in {{copyright-basics}}."}
      ]},
      {h:"Choosing a license", body:[
        "If you say nothing, your writing is **[[all-rights-reserved|all rights reserved]]**: others need your permission to copy or share it. If you want people to share it, a **[[creative-commons|Creative Commons]]** license gives that permission in advance, on your conditions. Creative Commons offers six licenses (version 4.0):",
        {table:[["License","Others may…"],["CC BY","share and adapt it, even for money, if they credit you"],["CC BY-SA","the same, but adaptations must use the same license"],["CC BY-NC","share and adapt it, but not for money"],["CC BY-NC-SA","share and adapt it, not for money, under the same license"],["CC BY-ND","share it unchanged, with credit"],["CC BY-NC-ND","share it unchanged, with credit, not for money"]]},
        "The letters mean: BY, credit the creator; SA, share alike; NC, noncommercial; ND, no derivatives (no changed versions). There is also **[[cc0|CC0]]**, which gives up your rights so that anyone may use the work for anything.",
        {ex:"© 2026 Mira Santos. “Night Bus” is licensed under CC BY-NC 4.0: you may share and adapt it, with credit, but not for money.", label:"A license line under a story"},
        {warn:"Think before you choose. Once people have copies under a Creative Commons license, you can’t take that permission back for those copies. Some magazines also won’t accept a piece that is already free online."}
      ]},
      {h:"Choose a license", body:[
        {h:"Your turn 1"},
        "In your notes, choose a license for each writer, and give one reason.",
        {ol:["**Felipe** writes a guide to fixing bicycles. He wants anyone to copy, translate and print it, even a store that sells it, as long as his name stays on it.","**Noor** posts her poems on a blog. She is happy for people to share them with her name, but she doesn’t want anyone to change the words.","**Dae-jung** may send his story to a magazine next year. For now, he only wants his writing group to read it."]},
        "Answers are at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {list:["**Felipe: CC BY.** It allows copying, changing (translation is a change) and selling, as long as he is credited.","**Noor: CC BY-ND** (or CC BY-NC-ND, if she also doesn’t want anyone to sell them). ND means no changed versions.","**Dae-jung: no license, and no public post.** All rights reserved is the default. Most magazines don’t count sharing with a small private group as publishing, but he should check the magazine’s guidelines."]},
        "If you chose CC BY-NC for Felipe, check his wish again: he is happy for a store to sell the guide, and NC would stop that."
      ]},
      {h:"Magazines, contests and anthologies", body:[
        "Every publication has **[[submission-guidelines|submission guidelines]]**: its rules for what it accepts and how to send it. Read them all before you send anything. They usually cover:",
        {list:["**What they want:** kinds of writing, length, themes, and when they read (some only read in certain months).","**How to send it:** the file type, the format, and whether your name may appear on the piece.","**Rights:** what the publication may do with your piece, and for how long.","**[[previously-published|Previously published]] work:** many publications count a piece on a public blog or social media as already published, and won’t take it.","**[[simultaneous-submission|Simultaneous submissions]]:** sending the same piece to several places at once. Some allow it, if you withdraw it from the others when one accepts it. Some don’t.","**Fees and AI:** whether you must pay to enter, and whether work made with AI tools is allowed."]},
        "Rejection is normal, even for experienced writers. Keep a simple list: the piece, where you sent it, the date and the answer. Then send it somewhere else.",
        {warn:"Be careful with publishers who ask you to pay to be published. Some contests charge an entry fee, and that is common. A publisher that charges you to print your book is a different business. Read what you get for the money."}
      ]},
      {h:"Check a submission", body:[
        {h:"Your turn 2"},
        {ex:"The Lantern Quarterly (an invented magazine)\n· Short stories up to 2,000 words.\n· We read in March and September only.\n· Send a .docx file. Don’t put your name on the story itself.\n· We don’t take work that has appeared online, including on personal blogs.\n· Simultaneous submissions are welcome. Tell us at once if your story is accepted elsewhere.\n· We don’t accept work written by AI tools.", label:"The guidelines"},
        "Laila wants to send a 1,800-word story in June, as a PDF with her name at the top. She posted an early version on her blog last year, and she asked an AI tool to write the ending. In your notes, list every problem and what she could do.",
        "Answers are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ol:["**The month:** the magazine reads only in March and September. She should wait.","**The file:** she must send a .docx, not a PDF, with no name on the story.","**The blog:** an early version was online. If the story is much the same, it may count as published. She could take the post down and ask the editors, or choose another magazine.","**The ending:** the magazine doesn’t accept AI writing. She should write her own ending, or send the story somewhere that allows AI help and say so."]},
        "The length (1,800 words) is fine. Most problems in submissions come from not reading the guidelines all the way through."
      ]},
      {h:"Honest AI disclosure", body:[
        "Unit 6 covered honest use of AI tools and how to write a disclosure note ({{ai-writing-honest-use}}). When you share writing, three things matter most:",
        {ol:["**Follow the rules of the place.** A magazine, contest, course or employer may allow AI help, limit it or ban it. Their rules come first.","**Say what the tool did,** in an [[ai-disclosure|AI disclosure]]: ideas, suggestions, editing, translation or drafting.","**Never present AI text as your own** where your own writing is expected."]},
        "Editors have reasons to care. In February 2023, the science fiction magazine *Clarkesworld* closed its submissions for a time. Its editor, Neil Clarke, told NPR that by the day it closed, it had received 700 real submissions and 500 written by machines.",
        {ex:"I wrote this story myself. I used a spell checker, and I asked an AI assistant to suggest five titles. I chose and changed one.", label:"A disclosure line for a blog post"},
        "A short, true note costs nothing and protects your name. Readers and editors forgive a spell checker. They don’t forgive being misled."
      ]},
      {h:"An author’s note", body:[
        {h:"Your turn 3"},
        {lab:"write", tool:"draft", task:"w1u15-l4-s3", textLabel:"Your brief", words:[40,120], t:"Your turn 3: an author’s note for one piece", prompt:"Choose one of your three portfolio pieces. Write the short note that will go under it when you share it: what it is, a license line, and an honest line about any tools you used.", text:"**An author’s note for one piece.**\n\nChoose one of your three portfolio pieces. Imagine you will share it: with a group, on a blog or in a printed folder.\n\nWrite a short note to go under it, with:\n\n1. **One or two sentences about the piece:** what it is, and who it is for.\n2. **A license line:** all rights reserved, or a Creative Commons license with its name.\n3. **A tools line:** what tools you used and what they did. If you used none, say so in a few words.\n\nUse your first name, a pen name or no name. No other personal details.", rubric:["The note says what the piece is and who it is for","It has a license line that names all rights reserved or one CC license","It says honestly what any tools did, or that I used none","It has no private details","It is short: a few lines at most"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"“Last Stop, 11:52” is a very short story about a bus driver and a girl who runs to catch the last bus. I wrote it for readers who take night buses too.\n© 2026 Tomasz W. All rights reserved.\nI wrote and revised the story myself. I used the Writing Lab’s text checks and a spell checker.", label:"A model author’s note"},
        "Each line has one job: what the piece is, the rights, and the tools. The writer uses a first name and an initial only.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Posting first and checking privacy later","Check before you post: copies are hard to remove"],["Thinking you must register copyright","It is automatic in most countries"],["Choosing a license without reading what it allows","Check each letter: BY, SA, NC, ND"],["Skimming the submission guidelines","Read every line, then check your piece against them"],["Saying nothing about AI help","Follow the rules, and say what the tool did"]]}
      ]},
      {h:"Key words", body:[
        {terms:["pen-name","all-rights-reserved","submission-guidelines","previously-published","simultaneous-submission"]}
      ]}
    ],
    try:[
      {id:"w1u15-l4-x1", after:0, type:"order", q:"Put these ways of sharing in order, from **fewest readers** to **most readers**.", items:[
        {t:"Sending it to one friend", why:"It reaches one reader and gives you the most control."},
        {t:"Reading it to your writing group", why:"It reaches a few readers you know."},
        {t:"Posting it in a closed online group", why:"It reaches more readers, and you don’t know some of them."},
        {t:"Posting it on a public blog", why:"Anyone can read and share it."}]},
      {id:"w1u15-l4-x2", after:1, type:"sort", q:"Is each line **safe to post publicly** or something to **change or check first**?", buckets:["Safe to post","Change or check first"], items:[
        {t:"“I write stories on the bus.”", b:0, why:"It is general, with no place, time or name."},
        {t:"“I take the 7:15 bus from Pine Street every weekday.”", b:1, why:"A fixed time and place tell strangers where to find you."},
        {t:"“My cousin Dina’s divorce was finalized last week.”", b:1, why:"It is private family news about a named person, so ask first."},
        {t:"“A friend once told me a story about a lost cat.”", b:0, why:"No one can be identified."},
        {t:"“Our team’s sales fell 12% this quarter.”", b:1, why:"Work figures that aren’t public don’t belong online."}]},
      {id:"w1u15-l4-x3", after:2, type:"mcq", q:"When does a writer get copyright in a new poem, in most countries?", options:[
        {t:"When it is published in a magazine", why:"Publication isn’t needed."},
        {t:"When the writer adds a © sign", why:"The sign is optional."},
        {t:"Automatically, once the poem is written down", ok:true, why:"Under the Berne Convention, protection needs no registration or other formalities."},
        {t:"When it is registered with a government office", why:"Registration is voluntary where it exists."}]},
      {id:"w1u15-l4-x4", after:3, type:"match", q:"Match each part of a Creative Commons license with what it means.", pairs:[
        ["BY","Credit the creator","Every CC license includes BY."],
        ["SA","Adaptations must use the same license","SA means share alike."],
        ["NC","Not for money","Only noncommercial use is allowed."],
        ["ND","Share it unchanged","ND stands for no derivatives, which means no changed versions."]]},
      {id:"w1u15-l4-x5", after:3, type:"mcq", q:"Ikaika wants anyone to share and adapt his recipes with credit, but he doesn’t want companies to sell them. Which license fits?", options:[
        {t:"CC BY-NC", ok:true, why:"It allows sharing and adapting with credit, but not for money."},
        {t:"CC BY", why:"CC BY allows commercial use."},
        {t:"CC BY-ND", why:"ND stops adaptations, which he wants to allow."},
        {t:"All rights reserved", why:"Then others would need to ask before sharing."}]},
      {id:"w1u15-l4-x6", after:6, type:"mcq", q:"A magazine’s guidelines say it doesn’t take previously published work, including blog posts. Olga’s story has been on her public blog for a year. What should she do?", options:[
        {t:"Send it and say nothing, because blogs don’t count", why:"The guidelines say blogs do count for this magazine."},
        {t:"Send it under a different title, so the editors will treat it as a brand-new story", why:"A new title doesn’t change the story, and it would mislead the editors."},
        {t:"Change one sentence and call it a new story", why:"That is still the same story."},
        {t:"Choose a magazine that accepts previously published work, or send a new piece", ok:true, why:"She follows the guidelines and still gets her writing read."}]},
      {id:"w1u15-l4-x7", after:6, type:"mcq", q:"Rafa sent the same story to three magazines that allow simultaneous submissions. One accepts it. What should he do next?", options:[
        {t:"Wait a few weeks to see whether either of the other magazines offers more", why:"The magazines asked to be told at once."},
        {t:"Accept, and tell the other two magazines at once", ok:true, why:"That is what “simultaneous submissions welcome” usually asks for."},
        {t:"Accept all the offers that come", why:"The same story can’t be first published in three places."},
        {t:"Say nothing to anyone until it is printed", why:"The other editors would waste time on it."}]},
      {id:"w1u15-l4-x8", after:9, type:"mcq", q:"Which disclosure line is the most honest and useful?", options:[
        {t:"I used AI.", why:"It is too vague. What did you use it for?"},
        {t:"I didn’t use any AI tools, except the usual ones that everyone uses.", why:"It doesn’t say which tools or what they did."},
        {t:"I wrote this myself. An AI tool suggested three titles; I chose one and changed it.", ok:true, why:"It says what the tool did and what the writer did."},
        {t:"This post was written with the help of some of today’s modern technology and digital tools.", why:"It hides more than it tells."}]}
    ],
    apply:{intro:"Share one piece this week, as widely or as narrowly as you like. You can come back to the lesson later.", tasks:[
      {t:"Share one piece", how:["Choose one of your portfolio pieces and one step on the sharing ladder.","Do the privacy check again, out loud, line by line.","Add your author’s note, then share it."]},
      {t:"Read one set of guidelines", how:["Find the submission guidelines of one magazine, contest or website you like.","Note the length, the reading months, the rules on published work and the rules on AI."]},
      {t:"Reflect", how:["How far did you choose to share, and why?","Don’t paste private or work-confidential text into online tools."]}
    ], proof:"Three license choices with reasons, a checked submission, and an author’s note for one portfolio piece."},
    read:[{book:"ntu", where:"Chapter 9 “Publication”", note:"How poets send work to magazines: guidelines, cover letters and rejection."}],
    sources:[{t:"WIPO: Frequently asked questions about copyright", url:"https://www.wipo.int/en/web/copyright/faq-copyright"},{t:"Creative Commons: About CC licenses", url:"https://creativecommons.org/about/cclicenses/"},{t:"Creative Commons: CC0", url:"https://creativecommons.org/public-domain/cc0/"},{t:"NPR (2023): A sci-fi magazine has cut off submissions after a flood of AI-generated stories", url:"https://www.npr.org/2023/02/24/1159286436/ai-chatbot-chatgpt-magazine-clarkesworld-artificial-intelligence"}]
  }
  ,{
    id:"w1u15-l5", title:"Writing groups and workshops", minutes:65,
    goals:["Tell writing groups, critique groups and workshops apart, and set ground rules for one","Ask a group for the feedback you need","Use a workshop format, such as Liz Lerman’s Critical Response Process","Give feedback that helps, and receive feedback without defending"],
    hook:{q:"In the older workshop model, the writer listened in silence while others discussed the piece. Why have some workshops changed that rule?", options:["Silent sessions were too short","Readers wanted the writer to defend every choice","The writer couldn’t share their aims or ask questions"], answer:2,
      reveal:"**The writer couldn’t share their aims or ask questions.** Clarion West, a well-known workshop for science fiction and fantasy writers, describes several formats on its website. It says the older model had the drawback of “silencing the author,” and in its modified version “authors will not be asked to remain silent.” Many groups now let the writer explain their goals and ask questions, while still asking them not to argue with each comment."},
    learn:[
      {h:"Why write with other people", body:[
        {lead:"Writing is usually done alone. Getting better at it is easier with other people."},
        "Other writers give you readers who aren’t you, deadlines that make you finish, and company on days when writing feels hard. Groups come in several kinds:",
        {table:[["Kind","What happens"],["[[writing-group|Writing group]]","A few people who meet regularly to share and support each other’s writing"],["[[accountability-group|Accountability group]]","Members share goals, write at the same time (often online, in silence) and report progress, with little or no feedback"],["[[critique-group|Critique group]]","Members read each other’s drafts and give feedback in a set format"],["[[writing-workshop|Workshop]]","A session, often part of a class, where a group discusses one piece at a time"]]},
        "Many groups mix these: some time writing together, then feedback on one or two pieces."
      ]},
      {h:"Finding or starting a group", body:[
        "Three to six people is a good size: enough readers for different views, few enough to read everyone’s work. Members don’t need to write the same kind of thing, but they should want about the same amount from the group.",
        "Good places to look are libraries and community centers, evening classes, clubs for readers or writers, and online groups. A group can also start with two friends and one shared rule.",
        "At the first meeting, agree on **ground rules** and write them down:",
        {list:["**What to share:** the length (for example, up to 1,500 words) and how many days before the meeting.","**How feedback works:** the format, and how long each person speaks.","**Privacy:** what is read in the group stays in the group. Nobody shares another member’s work without asking.","**Kindness:** comments are about the writing, not the writer.","**Time:** start and stop on time, and give every piece the same time."]},
        {tip:"Online groups need the same rules, plus one more: say where drafts are posted, and who can see them."}
      ]},
      {h:"Ask the group for what you need", body:[
        {h:"Your turn 1"},
        "Unit 6 showed how to write a **[[feedback-request|feedback request]]**. Write one for a group that will read one of your portfolio pieces.",
        {lab:"write", tool:"draft", task:"w1u15-l5-s1", textLabel:"Your brief", words:[40,120], t:"Your turn 1: a feedback request for your group", prompt:"Choose one portfolio piece. Write the short note that goes with it to a writing group: who the piece is for, what it should do, how finished it is, and two or three questions you want answered.", text:"**A feedback request for your group.**\n\nChoose one of your three portfolio pieces. Write the note you would send with it to a writing group.\n\nSay:\n\n- who the piece is for, and what it should do\n- how finished it is (an early draft or nearly done)\n- **two or three questions** you want the group to answer, about the parts you are least sure of\n- anything you don’t need feedback on yet (for example, typos)\n\nKeep it short: a few lines that readers can take in at once.", rubric:["The note names the reader and the purpose of the piece","It says how finished the piece is","It asks two or three specific questions","It says what not to comment on yet","It is short: a few lines at most"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"This is a very short story (500 words) for readers who like quiet endings. It is nearly finished: I have revised it twice.\n\nMy questions:\n1. Is it clear why the driver waits for the girl?\n2. Where, if anywhere, did you get bored?\n3. Does the last line feel earned, or too sudden?\n\nPlease don’t mark typos yet. I will proofread last.", label:"A model feedback request (Tomasz’s)"},
        "Each question points at one place in the story, so readers know what to look for. “What do you think?” would get general answers; these questions get useful ones."
      ]},
      {h:"Three workshop formats", body:[
        {table:[["Format","How it works"],["[[round-robin-critique|Round robin]]","Each reader speaks in turn for a set time, often one or two minutes. In the older Milford model the writer stayed silent; many groups now let the writer speak at the end."],["Praise, questions, suggestions","Each reader names what works, asks a question, and then makes one suggestion. It is simple and quick."],["[[critical-response-process|Critical Response Process]]","Liz Lerman’s four steps: statements of meaning, the writer’s questions, neutral questions from readers, then opinions, only if the writer agrees to hear them."]]},
        "Liz Lerman, a choreographer, created the Critical Response Process for dance, and people now use it for writing, teaching and design. The Visual Design track explains it in {{critique-formats}}. Its steps put the writer in charge:",
        {ol:["**Statements of meaning:** readers say what was meaningful, striking or memorable.","**The writer asks:** the writer asks their own questions, like the ones in a feedback request.","**Neutral questions:** readers ask questions with no opinion hidden inside.","**Permissioned opinions:** a reader asks, “I have an opinion about the ending. Do you want it?” The writer may say yes or no."]}
      ]},
      {h:"Feedback that helps", body:[
        "Good feedback describes what happened to you as a reader. Unit 6 called this **[[reader-response-feedback|reader-response feedback]]** ({{feedback-on-writing}}).",
        {table:[["Not helpful","Helpful"],["“I didn’t like it.”","“I lost track of who was speaking in the middle scene.”"],["“Why did you make the ending so confusing?”","“What did you want readers to feel at the end?”"],["“You always overwrite.”","“The second paragraph says ‘tired’ three times.”"],["“Your English is wrong here.”","“I wasn’t sure whether ‘she has left’ means today or years ago.”"]]},
        {list:["**Quote the text.** Point to the line you mean.","**Start with the writer’s goal,** not with how you would write it.","**Choose one or two main points.** Ten small comments hide the one that matters.","**Respect different kinds of English.** UK and US spelling, Indian or Nigerian English, and a second-language writer’s plain style are all valid. Comment on what confuses you, not on what is different."]},
        "A **neutral question** has no opinion hidden in it. “Why is the ending so confusing?” already says it is confusing. “What did you want readers to feel at the end?” lets the writer tell you."
      ]},
      {h:"Rewrite unhelpful comments", body:[
        {h:"Your turn 2"},
        "In your notes, rewrite each comment so that it helps the writer. Use a reader’s experience, a quote or a neutral question.",
        {ol:["“This is boring.”","“Why didn’t you put the date at the top?”","“You’re not good at endings.”","“The tone is wrong.”","“I’d write it completely differently.”"]},
        "Model rewrites are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        "**Answers to Your turn 2** (model rewrites; yours will be different):",
        {ol:["“I started skimming in the third paragraph, where the history of the club begins.”","“Where do you expect readers to look for the date?” (or, with permission: “I looked for the date at the top and didn’t find it.”)","“In the last paragraph I wasn’t sure whether Lina forgave her brother. Did you want that to stay open?”","“The last line, ‘Do it now,’ felt sharp to me after the friendly start.”","“What were you aiming for with this piece?” Then comment on that aim, not on your own plan."]},
        "Each rewrite gives the writer something they can find in the text, or a question they can answer."
      ]},
      {h:"Receiving feedback", body:[
        "Hearing comments on your writing is hard, even for experienced writers. These habits help:",
        {list:["**Listen and write it down.** Don’t explain or defend while people speak. If a reader misunderstood, that is useful information.","**Ask questions,** if your format allows: “Where exactly did you get lost?”","**Thank people,** even for comments you won’t use.","**Decide later,** after a break. Sort comments into three groups: agree, not sure, not for this piece.","**Look for patterns.** One reader’s opinion is one reader. When three readers stop in the same place, take it seriously."]},
        {key:"You are the writer. Feedback gives you information; you decide what to change."}
      ]},
      {h:"A mini workshop", body:[
        {h:"Your turn 3"},
        "Run a short workshop on one portfolio piece, with your feedback request from Your turn 1.",
        {ol:["**With people:** find one to three readers (friends, family, an online group). Give them the piece and your request. Go through the four steps of the Critical Response Process together. Write down everything, without answering.","**Alone:** if there is nobody yet, wait a day, then read your piece as a stranger. Write two statements of meaning, answer your own questions, and write three neutral questions about it."]},
        "Then sort what you heard into agree, not sure and not for this piece. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Statements of meaning: the driver’s hands on the wheel (two readers); the girl counting coins.\nMy questions: (1) Both readers understood why he waits. (2) One got bored at the schedule paragraph. (3) The last line felt earned to one reader and sudden to the other.\nNeutral question: “What time of year is it?” I hadn’t thought of that.\nAgree: cut the schedule paragraph.\nNot sure: the last line. I’ll ask one more reader.\nNot for this piece: “Make it longer.” It is meant to be very short.", label:"A model: Tomasz’s workshop notes"},
        "The notes keep the writer in charge. Two readers agreed, so the schedule paragraph goes. On the last line, readers disagreed, so he will ask one more reader.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Asking “What do you think?”","Ask two or three specific questions"],["Defending each choice as people speak","Listen, write it down, decide later"],["Hiding an opinion in a question","Ask a neutral question, or ask permission to give the opinion"],["Correcting a different kind of English","Comment only on what confuses you"],["Changing everything one reader suggests","Look for patterns across readers"]]}
      ]},
      {h:"Key words", body:[
        {terms:["writing-group","accountability-group","writing-workshop","round-robin-critique"]}
      ]}
    ],
    try:[
      {id:"w1u15-l5-x1", after:0, type:"match", q:"Match each group with what its members mainly do.", pairs:[
        ["Accountability group","Share goals and write at the same time","There is little or no feedback; the point is to keep going."],
        ["Critique group","Give feedback on each other’s drafts in a set format","Feedback is the main activity."],
        ["Workshop","Discuss one piece at a time, often in a class","It is a session focused on one piece."],
        ["Writing group","Meet regularly to share and support each other’s writing","This is the general name, and it can include the others."]]},
      {id:"w1u15-l5-x2", after:1, type:"mcq", q:"Which ground rule protects members’ writing best?", options:[
        {t:"Everyone must bring a new piece of writing to every single weekly meeting", why:"That is about output, not protection."},
        {t:"Feedback must always be positive", why:"Feedback should be kind, but not always positive. Writers need honest comments."},
        {t:"Pieces must be under 500 words", why:"Length rules save time, but don’t protect anyone."},
        {t:"Nobody shares another member’s work outside the group without asking", ok:true, why:"Privacy lets members share early, unfinished work."}]},
      {id:"w1u15-l5-x3", after:4, type:"mcq", q:"What happens first in Liz Lerman’s Critical Response Process?", options:[
        {t:"Readers say what was meaningful or memorable to them", ok:true, why:"Statements of meaning come first."},
        {t:"Readers give their opinions on what to fix", why:"Opinions come last, and only with permission."},
        {t:"The writer explains every choice in the piece", why:"The writer asks questions in step 2, but doesn’t explain everything."},
        {t:"The facilitator scores the piece", why:"The process has no scores."}]},
      {id:"w1u15-l5-x4", after:4, type:"order", q:"Put the four steps of the Critical Response Process in order.", items:[
        {t:"Statements of meaning", why:"Readers start with what was meaningful or memorable."},
        {t:"The writer asks questions", why:"Then the writer asks what they need to know."},
        {t:"Readers ask neutral questions", why:"Questions without hidden opinions come third."},
        {t:"Opinions, if the writer agrees to hear them", why:"Opinions come last, with permission."}]},
      {id:"w1u15-l5-x5", after:5, type:"sort", q:"Is each question **neutral**, or does it **hide an opinion**?", buckets:["Neutral","Hides an opinion"], items:[
        {t:"“What did you want readers to feel at the end?”", b:0, why:"It asks about the writer’s aim, with no judgment."},
        {t:"“Why is the middle so slow?”", b:1, why:"It already says the middle is slow."},
        {t:"“Who do you imagine reading this?”", b:0, why:"This is a real question about the reader."},
        {t:"“Don’t you think the title is too long?”", b:1, why:"The question is really an opinion."},
        {t:"“Why did you choose to tell it in the present tense?”", b:0, why:"It asks about a choice, without judging it."}]},
      {id:"w1u15-l5-x6", after:5, type:"mcq", q:"Chidi’s essay uses UK spelling (“colour,” “travelled”). The group usually uses US spelling. What is the most helpful comment?", options:[
        {t:"Mark every UK spelling as a mistake", why:"UK spelling isn’t a mistake."},
        {t:"Tell him to change to US spelling so it matches the group", why:"The group’s habit isn’t a rule for his writing."},
        {t:"Nothing about spelling, unless he mixes the two systems", ok:true, why:"Either system is correct; only mixing them is a slip."},
        {t:"Ask him why he doesn’t use “normal” spelling", why:"That treats one kind of English as the only correct one."}]},
      {id:"w1u15-l5-x7", after:8, type:"mcq", q:"Three readers like Wen’s ending. One reader says it is “weak.” What should Wen do?", options:[
        {t:"Rewrite the ending at once, since one reader found a real problem with it", why:"One reader is one reader. Look for patterns first."},
        {t:"Note it, ask that reader where it lost them, and decide later", ok:true, why:"The comment is information; a pattern would matter more."},
        {t:"Explain to the reader why the ending is good", why:"Defending doesn’t help her learn anything."},
        {t:"Ignore all four readers", why:"The three who liked it also told her something useful."}]},
      {id:"w1u15-l5-x8", after:5, type:"spot", q:"Tap the parts of this comment that are about **the writer**, not the text.", ask:"is about the writer, not the text", parts:[
        {t:"You obviously didn’t try very hard.", flag:true, why:"It is a guess about the writer’s effort, not about the text."},
        " ",
        {t:"I lost track of who was speaking on page 2.", flag:false, why:"It gives a reader’s experience, with a place."},
        " ",
        {t:"You’re just not a natural storyteller.", flag:true, why:"It is a judgment of the person, not of the story."},
        " ",
        {t:"The scene at the bus stop made me smile.", flag:false, why:"It is about the text: a moment that worked."}]}
    ],
    apply:{intro:"Write with other people this week, even once. You can come back to the lesson later.", tasks:[
      {t:"Find or start a group", how:["Look for one writing group nearby or online, or ask one or two friends to meet once.","Agree on three ground rules before anyone shares work."]},
      {t:"Give one piece of feedback", how:["Read someone else’s writing: a friend’s post, a coworker’s draft (with their permission) or a group member’s piece.","Give one statement of meaning and one neutral question."]},
      {t:"Reflect", how:["What was hardest: giving feedback or hearing it?","Which comment changed your piece the most?","Share other people’s writing only with their permission, and never in online tools."]}
    ], proof:"A feedback request for one piece, five comments rewritten to help, and notes from a mini workshop, sorted into agree, not sure and not for this piece."},
    read:[{book:"twe2", where:"Section 4.6 “Peer Review Strategies”", note:"Practical advice on giving and using peer feedback."},{book:"bcs", where:"Chapter 8, “Feedback as an Opportunity”", note:"Optional. Feedback as part of the writing process, from a workplace view."}],
    sources:[{t:"Clarion West: Workshop methods", url:"https://www.clarionwest.org/resources/workshop-methods/"},{t:"Liz Lerman: Critical Response Process", url:"https://lizlerman.com/critical-response-process"}]
  }
  ,{
    id:"w1u15-l6", title:"Before and after, and keeping the habit", minutes:75,
    goals:["Write the Unit 1 task again under the same conditions, for a fair comparison","Compare the two versions with the rubric and a blind comparison","Rewrite your portfolio note and compare it with your starting note","Plan a writing habit you can keep after the track"],
    hook:{q:"Mateo wants to see how much he has improved since Unit 1. He writes about the same place again, but this time he spends two hours on it, with his notes open. Is the comparison fair?", options:["Yes: it is the same place and the same reader","No: extra time and notes mix his skill with extra effort","Only if the new version is longer"], answer:1,
      reveal:"**No.** A fair comparison changes only one thing: you. Keep the same brief, the same time and the same rules. Then any difference comes from what you learned, not from extra time or help. This lesson repeats the Unit 1 task that way."},
    learn:[
      {h:"A fair comparison", body:[
        {lead:"In Unit 1, lesson 1, you wrote about 200 words about a place you know, in about 15 minutes, before the track taught you anything. Now you write it again."},
        "To compare fairly, keep everything the same except you:",
        {list:["**The same brief:** the same place, about 200 words, for a reader who has never been there.","**The same time:** about 15 minutes. Set a timer.","**The same rules:** no notes, no checks, no help from other people or tools.","**No peeking:** don’t read your Unit 1 piece first. Seeing it would change what you write."]},
        "Afterwards you will judge both versions with the full rubric. That is where the difference shows."
      ]},
      {h:"Unit 1, again", body:[
        {h:"Your turn 1"},
        {lab:"write", tool:"draft", task:"w1u15-l6-s1", compare:"w1u1-l1-s0", textLabel:"Your brief", words:[150,250], t:"Whole-track task: a place you know", prompt:"Write about 200 words about the same place as in Unit 1, for a reader who has never been there. Take about 15 minutes, with no notes and no checks. Then save and compare it with your Unit 1 starting piece.", text:"**Whole-track task: a place you know.**\n\nThis is the task you did at the very start of the track, under the same conditions.\n\nChoose the same place as in your Unit 1 starting piece. Write about **200 words** for a reader who has never been there. Help them see the place and understand what it is like.\n\n**The rules:** set a timer for about 15 minutes. Don’t look at your Unit 1 piece, your notes or any checks until you have saved.\n\n**Privacy:** don’t give an exact address or the full names of real people.\n\nWhen you save, the lab shows your Unit 1 starting piece beside this one, if it is on this device.", rubric:["I wrote between 150 and 250 words","I wrote about the same place as in Unit 1","I kept to about 15 minutes, with no notes or checks","I didn’t read my Unit 1 piece until I had saved","I gave no address and no full names of real people"]},
        "Stop when the timer rings, even if you want to change more. Save, and only then compare."
      ]},
      {h:"Check Your turn 1", body:[
        "If your Unit 1 piece is on this device, tap **⇄ Before and after** at the top of the task: the lab shows it with both word counts and the text checks side by side. If the lab says it isn’t on this device, open the lab on the device you used in Unit 1, or compare with your Unit 1 final version instead (“Final task: a place you know,” in Unit 1).",
        "Now compare the two versions. The second way needs another person, so skip it if nobody is around:",
        {ol:["**Score both with the six-part rubric,** with evidence. Score the Unit 1 piece first, so the new one doesn’t color your view.","**If someone can help, try a [[blind-comparison|blind comparison]].** Show both pieces to one person without saying which is newer. Ask: “Which one makes you see the place? Why?”","**Write three sentences:** “In Unit 1, I…” “Now, I…” “Next, I want to…”"]},
        "Don’t judge by length: more words can mean better details or just padding. And don’t write the task again to get a better result. The timer makes this version show what you now do naturally."
      ]},
      {h:"A model: Priyanka’s two pieces", body:[
        {ex:"The station is very big and busy. There are many people and many trains. It is noisy and sometimes dirty but I like it. There are stores and cafés. In the morning it is very crowded. It is an important place in my city and I go there every day.", label:"Unit 1 (extract)"},
        {ex:"At 7:40 the station floor shakes as the express pulls in. Doors open, and three hundred people walk the same way at once, like water through a gate. Near platform 4, a woman sells sweet tea from a steel urn; her line is longer than the ticket line. If you are new, stand by the clock until the crowd thins. Then follow the yellow signs: everyone else is following the people in front.", label:"Unit 15 (extract)"},
        {table:[["Part","Unit 1 → Unit 15"],["Reader and purpose","2 → 3: now written for a newcomer, with advice"],["Structure and flow","2 → 3: one order, a morning arrival"],["Sentences","2 → 3: varied lengths; each names who does what"],["Words and tone","1 → 3: “big,” “busy,” “many” became exact details"],["Form for the genre","2 → 3: shows the place instead of telling"],["Accuracy and finish","3 → 2: “platform 4” here, “Platform Four” in another part"]]},
        "Her blind comparison: her friend chose the new piece “because I could smell the tea.” Priyanka also noticed that accuracy went down a level. She was writing fast, and she says so. An honest comparison is more convincing than a perfect one."
      ]},
      {h:"Your portfolio note, again", body:[
        "In lesson 1 you wrote a short note to open your portfolio. You now have three revised pieces, and a clearer idea of what you do well. A **[[portfolio-introduction|portfolio introduction]]** tells a reader what is in the portfolio, who wrote it and what to look for.",
        {h:"Your turn 2"},
        {lab:"write", tool:"draft", task:"w1u15-l1-s0-after", textLabel:"Your brief", words:[80,150], t:"Final task: a note about you as a writer", prompt:"Write the note that opens your portfolio again: what you write, what the three pieces are, and what you want to get better at. Then save and compare it with your starting note from lesson 1.", text:"**Final task: a note about you as a writer.**\n\nWrite the short note that opens your portfolio, for a stranger who will read your three pieces.\n\nWrite about **100 words**. This time, include:\n\n- what kinds of writing you do or enjoy\n- your three pieces, in one line each: what each is and who it is for\n- one thing you do well now, with evidence from your pieces\n- one thing you want to get better at next\n\n**Privacy:** use a first name, a pen name or no name, and give no other private details.\n\nWhen you save, the lab shows your starting note from lesson 1 beside this one.", rubric:["I wrote between 80 and 150 words","I named my three pieces, with what each is and who it is for","I named one strength, with evidence from my pieces","I named one thing to work on next","I gave no private details"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"I write practical things for my neighborhood and very short stories for fun.\n\nThis portfolio has three pieces: a request to my building manager for a bike rack, a 500-word story about the last bus of the night, and a short essay about learning to swim at 40.\n\nI am best at getting to the point: in all three pieces the main idea is in the first two sentences. Next, I want to write longer stories without losing that speed.\n\nTomasz", label:"A model portfolio introduction"},
        "Compare it with a typical starting note: “I like writing and I want to improve my English writing skills.” The new note names the pieces, gives evidence for a strength, and sets a specific next step. Look at your two notes the same way."
      ]},
      {h:"Keeping the habit", body:[
        {lead:"The track ends here. Your writing doesn’t have to."},
        "Unit 1 introduced a **[[writing-routine|writing routine]]**: a plan for when, where and how long you write, small enough to keep on a bad day ({{writing-habits}}). After a course ends, that routine is what keeps you writing. Research on habits and goals gives a few practical tips:",
        {list:["**Brief and regular beats long and rare.** In small studies of new university teachers, the psychologist Robert Boice found that brief, regular sessions produced more writing than waiting for big blocks of time ([[binge-writing|binge writing]]). Later researchers, including Helen Sword, have questioned how far his results apply to everyone.","**Not one right schedule.** In Helen Sword’s studies of academic writers (2016, 2017), only about one in eight said they wrote every weekday. Successful writers used many different routines.","**Plan the moment.** An [[implementation-intention|if-then plan]] says when, where and what: “When I sit on the train home on Tuesday, I will write for 15 minutes.” A 2006 review by Peter Gollwitzer and Paschal Sheeran of 94 tests found that plans like this helped people reach their goals, with a medium-to-large effect."]},
        "Two more habits help writers keep improving:",
        {list:["**A [[writing-log|writing log]]** has one line per session, with the date, what you wrote and the next step.","**[[reading-like-a-writer|Reading like a writer]]:** when a sentence, a headline or a poem works on you, stop and ask how it was made, then try the same move."]}
      ]},
      {h:"A plan for four weeks", body:[
        "A short plan is easier to keep than a plan for a year. Here is one example; change it to fit your life.",
        {table:[["Week","What you do"],["1","Three 15-minute sessions. Use the lab’s Freewrite prompts, and log each one."],["2","Choose one freewrite and turn it into a short piece."],["3","Revise it with the rubric. Share it with one reader or your group."],["4","Look at your log. Keep what worked, change what didn’t, and plan the next four weeks."]]},
        "Also plan for bad weeks. Decide on a **minimum**: five minutes, or three sentences. On a bad day, the minimum still counts.",
        {tip:"If you miss a week, don’t try to make up the time. Restart with the minimum. Many people stop because they feel behind, not because they don’t want to write."}
      ]},
      {h:"Your writing plan", body:[
        {h:"Your turn 3"},
        "On paper or in a notes app, write your plan for the next four weeks:",
        {ol:["**Your if-then plan:** “When …, I will write for … minutes at or on ….”","**Your minimum** for bad days.","**Where you will log** your sessions.","**One reader or group** you will share with, and when.","**Your next piece:** what it is and who it is for."]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"If-then plan: When I finish lunch on Monday, Wednesday and Friday, I will write for 15 minutes on my phone in the break room.\nMinimum: three sentences.\nLog: a note called “Writing log,” one line per session.\nReader: my sister, on the last Sunday of each month.\nNext piece: a guide for new members of my running club.", label:"A model plan (Hana’s)"},
        "Hana’s plan names a time, a place and an amount, and it is small enough for a busy week. Her next piece has a real reader, so she has a reason to finish it.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Comparing with extra time or help","Keep the brief, the time and the rules the same"],["Reading the Unit 1 piece before writing","Write first, then compare"],["Hiding what didn’t improve","Say it: an honest comparison is more convincing"],["“I will write more”","Plan when, where and how long"],["Giving up after a missed week","Restart with your minimum"]]}
      ]},
      {h:"The end of the track", body:[
        "You started this track with a short piece about a place. You now have a rubric you can use on any text, three revised pieces, a way to share them safely, and a plan to keep going.",
        "If you want to go further, other tracks build on this one: academic essays in Academic Language, writing for speech in Articulation, and page layout and type in Visual Design.",
        "Keep your portfolio. In a year, write about the same place again, and compare."
      ]},
      {h:"Key words", body:[
        {terms:["portfolio-introduction","writing-log","reading-like-a-writer"]}
      ]}
    ],
    try:[
      {id:"w1u15-l6-x1", after:0, type:"mcq", q:"Which change would keep the Unit 1 comparison fair?", options:[
        {t:"Writing for an hour instead of 15 minutes", why:"More time mixes effort with skill."},
        {t:"Reading your Unit 1 piece first, to avoid the same mistakes", why:"Seeing it first changes what you write."},
        {t:"Choosing a different place that is easier to describe", why:"A different place changes the task."},
        {t:"Writing on a different device, with the same brief and timer", ok:true, why:"The device doesn’t change the brief, the time or the rules."}]},
      {id:"w1u15-l6-x2", after:0, type:"sort", q:"Does each choice keep the comparison **fair** or make it **unfair**?", buckets:["Fair","Unfair"], items:[
        {t:"Using the same place as in Unit 1", b:0, why:"It keeps the same brief."},
        {t:"Setting a 15-minute timer", b:0, why:"It keeps the same time."},
        {t:"Asking a friend to suggest details", b:1, why:"Help from someone else isn’t you."},
        {t:"Running the text checks before saving", b:1, why:"Unit 1 had no checks."},
        {t:"Scoring the Unit 1 piece before the new one", b:0, why:"It stops the new piece from coloring your view."}]},
      {id:"w1u15-l6-x3", after:3, type:"mcq", q:"Priyanka’s Unit 15 piece is 20 words longer than her Unit 1 piece. What does that tell her about quality?", options:[
        {t:"Almost nothing: length doesn’t show quality", ok:true, why:"The rubric and a reader tell her more than the word count."},
        {t:"The new piece is better, because it says more", why:"More words can mean better details or just more padding."},
        {t:"The new piece is worse, because shorter is always better", why:"Shorter isn’t always better either."},
        {t:"She broke the rules of the task", why:"Both are inside 150 to 250 words."}]},
      {id:"w1u15-l6-x4", after:3, type:"mcq", q:"Why show both pieces to someone **without** saying which is newer?", options:[
        {t:"So the reader can find the typos faster", why:"That isn’t the purpose."},
        {t:"So the reader has to read both twice", why:"Reading twice isn’t the point."},
        {t:"So their choice isn’t affected by knowing which is newer", ok:true, why:"A blind comparison checks progress without that bias."},
        {t:"So the writer doesn’t have to explain the task", why:"The writer can still explain the task."}]},
      {id:"w1u15-l6-x5", after:7, type:"mcq", q:"Which writing plan is most likely to last?", options:[
        {t:"I will write more this year.", why:"It has no time, place or amount."},
        {t:"After dinner on Tuesdays, I will write for 15 minutes at the kitchen table.", ok:true, why:"This is an if-then plan with a time, a place and a small amount."},
        {t:"I will write for four hours every Sunday morning, no matter what else comes up that week.", why:"It plans a long session that is easy to miss."},
        {t:"I will write when I feel inspired.", why:"Waiting for inspiration gives no plan."}]},
      {id:"w1u15-l6-x6", after:7, type:"mcq", q:"What did Robert Boice report about the new university teachers he studied?", options:[
        {t:"Writing only on weekends worked best", why:"He didn’t report that."},
        {t:"Long sessions, once big blocks of free time came, produced the most writing", why:"He reported the opposite."},
        {t:"Writers who waited for inspiration wrote the most", why:"Waiting didn’t help."},
        {t:"Brief, regular sessions produced more than waiting for big blocks of time", ok:true, why:"He compared brief, regular sessions with binge writing."}]},
      {id:"w1u15-l6-x7", after:9, type:"match", q:"Match each problem with a fix from this lesson.", pairs:[
        ["“I never know when I’ll write.”","An if-then plan with a time and place","It decides the moment in advance."],
        ["“A busy week ruins my routine.”","A minimum for bad days","Five minutes still counts."],
        ["“I can’t tell whether I’m improving.”","A writing log, and a fair comparison later","The record and the comparison show change."],
        ["“I have nothing to write about.”","The lab’s Freewrite prompts, or reading like a writer","Both give you somewhere to start."]]},
      {id:"w1u15-l6-x8", after:9, type:"mcq", q:"Abebe missed two weeks of his writing plan. What is the best next step?", options:[
        {t:"Write for six hours to make up the lost time", why:"Making up time often leads to giving up."},
        {t:"Give up the plan, because he has already failed", why:"Missing weeks is normal."},
        {t:"Restart with his minimum at the next planned time", ok:true, why:"A small restart is easier to keep."},
        {t:"Wait until next month to start again", why:"Waiting makes starting harder."}]}
    ],
    apply:{intro:"Start your writing plan this week. You can come back to the lesson later.", tasks:[
      {t:"Do your first planned session", how:["At the time in your if-then plan, write for your planned minutes.","Log one line: the date, what you wrote and the next step."]},
      {t:"Share your before and after", how:["If you like, show your Unit 1 piece and your new piece to someone who knows you.","Tell them one thing you learned in the track."]},
      {t:"Reflect", how:["What changed most between your Unit 1 piece and today?","What will you keep doing after the track?","Keep private details out of anything you post or paste into online tools."]}
    ], proof:"The Unit 1 task written again and compared with the rubric, a new portfolio introduction compared with your starting note, and a four-week writing plan."},
    read:[{book:"wordcrw", where:"Part 2, “Dealing with Obstacles and Developing Good Habits”", note:"Ways to keep writing when the course is over."}]
  }
  ],
  bank:[
    {id:"w1u15-q01", lesson:"w1u15-l1", level:1, q:"In a rubric, what is a **descriptor**?", options:[
      {t:"The name of one part, such as “sentences”", why:"That is a criterion."},
      {t:"The short text that describes one level of one part", ok:true, why:"Descriptors say what each level looks like."},
      {t:"The total score for a piece", why:"A rubric is read as a profile, not a total."},
      {t:"A comment from a reader about how a text made them feel", why:"Feedback can use a rubric, but it isn’t a descriptor."}]},
    {id:"w1u15-q02", lesson:"w1u15-l1", level:2, q:"Yuki’s notice has every fact, but the date is in the last line and the title says “Information.” Which part and level fit best?", options:[
      {t:"Accuracy and finish, 1", why:"The facts are right; the problem is where they are."},
      {t:"Sentences, 1", why:"Nothing suggests the sentences are hard to read."},
      {t:"Form for the genre, 3", why:"A notice should put what and when near the top."},
      {t:"Reader and purpose, 2", ok:true, why:"The facts are there, but the main point isn’t where readers look first."}]},
    {id:"w1u15-q03", lesson:"w1u15-l1", level:1, q:"Which note is **evidence** for a rubric level?", options:[
      {t:"“Four sentences are over 30 words.”", ok:true, why:"You can count it in the text."},
      {t:"“It feels heavy to me.”", why:"A feeling; where is it heavy?"},
      {t:"“I worked hard on this one.”", why:"Effort isn’t evidence about the text."},
      {t:"“Most people would probably like it.”", why:"It is a guess, not something in the text."}]},
    {id:"w1u15-q04", lesson:"w1u15-l1", level:2, q:"Which tool gives evidence for the **sentences** part of the rubric?", options:[
      {t:"The word count", why:"Length alone says little about sentences."},
      {t:"A spell checker", why:"Spelling belongs to accuracy and finish."},
      {t:"The Check tool’s marks for long sentences", ok:true, why:"Those marks point to sentence problems you can then judge."},
      {t:"The number of paragraphs and how long each one is", why:"That is closer to structure, and even then only a hint."}]},
    {id:"w1u15-q05", lesson:"w1u15-l1", level:3, q:"Femi scores his story: reader 3, structure 3, sentences 3, words 3, form 1, accuracy 3. Total 16 out of 18. Is it ready for his portfolio?", options:[
      {t:"Not yet: form is at 1, so fix that first", ok:true, why:"A 1 is a problem readers would notice, whatever the total."},
      {t:"Yes, because 16 out of 18 is a high total", why:"The rubric is read as a profile; any 1 comes first."},
      {t:"Yes, because form matters less in stories", why:"Form matters in every genre: a story needs want, conflict and change."},
      {t:"No, because every part must be at 3", why:"Most parts at 3 and none at 1 is enough."}]},
    {id:"w1u15-q06", lesson:"w1u15-l1", level:2, q:"Why take a break before you score your own piece?", options:[
      {t:"So you forget what the piece was about", why:"You don’t need to forget it."},
      {t:"So the text checks have time to run", why:"The checks run when you ask."},
      {t:"Because rubrics only work the next day", why:"A rubric works any time; your eyes work better after a break."},
      {t:"So you see what you wrote, not what you meant", ok:true, why:"Time away gives you fresh eyes."}]},
    {id:"w1u15-q07", lesson:"w1u15-l2", level:1, q:"What is a **writing inventory**?", options:[
      {t:"A list of the pieces you have written, with short notes on each", ok:true, why:"It is the first step in choosing pieces."},
      {t:"A list of the words you use most often", why:"That is a different kind of list."},
      {t:"A record of the books you have read", why:"That is a reading log."},
      {t:"A plan for the pieces you will write next year, with a deadline for each", why:"An inventory lists what you already have."}]},
    {id:"w1u15-q08", lesson:"w1u15-l2", level:2, q:"Ravi has to choose between two creative pieces. One scores 3 in every part. The other has two parts at 2. Which shows more growth after revision?", options:[
      {t:"The one at 3 everywhere, because it is already strong in every part", why:"It can go in, but revising it shows little change."},
      {t:"The one with two parts at 2, because there is room to improve", ok:true, why:"A piece with room to grow shows what revision can do."},
      {t:"Neither; creative pieces can’t be scored", why:"The rubric works for creative pieces too."},
      {t:"Both, because a portfolio needs two creative pieces", why:"The set has one creative piece."}]},
    {id:"w1u15-q09", lesson:"w1u15-l2", level:2, q:"Elena’s essay mentions her coworker by name and his money problems. She wants it in a public portfolio. What is the best option?", options:[
      {t:"Post it; the essay is hers", why:"His money problems are his private information."},
      {t:"Change his first name only", why:"People at her work could still recognize him."},
      {t:"Ask him, or hide who he is", ok:true, why:"Ask permission, or make sure he can’t be identified."},
      {t:"Add a note saying the story is true", why:"That makes the privacy problem worse."}]},
    {id:"w1u15-q10", lesson:"w1u15-l2", level:1, q:"In a revision plan, why write what you will **leave alone**?", options:[
      {t:"So your reader knows what you didn’t change", why:"The plan is for you, not the reader."},
      {t:"Because the rubric asks for a list of every part", why:"The rubric asks for levels and evidence, not a list."},
      {t:"To make the plan look longer", why:"Length isn’t the point."},
      {t:"So you don’t over-revise parts that already work", ok:true, why:"Changing strong parts can make a piece flat."}]},
    {id:"w1u15-q11", lesson:"w1u15-l2", level:3, q:"Which portfolio set is best for a reader who runs a volunteer newsletter?", options:[
      {t:"Three poems", why:"Poems may not show the newsletter skills they need."},
      {t:"A summary, a short essay and a page for a community event", ok:true, why:"Practical writing they can use, plus one creative piece."},
      {t:"Every piece from Units 1 to 14, so the reader can see everything", why:"Curation means choosing for the reader."},
      {t:"Your three longest pieces", why:"Length doesn’t show skill."}]},
    {id:"w1u15-q12", lesson:"w1u15-l2", level:2, q:"Your reverse outline of a piece has four lines, and none of them mentions the ask. What does that suggest?", options:[
      {t:"The ask is missing or hidden", ok:true, why:"If no paragraph’s job is the ask, the reader may not find it."},
      {t:"The piece needs more paragraphs", why:"More paragraphs won’t add the ask."},
      {t:"The outline is wrong", why:"The outline shows what each paragraph does."},
      {t:"The sentences are too long", why:"The outline is about structure, not sentence length."}]},
    {id:"w1u15-q13", lesson:"w1u15-l3", level:1, q:"In a revision session, what usually comes **last**?", options:[
      {t:"Moving paragraphs", why:"That is a big change; it comes early."},
      {t:"Cutting a section the reader doesn’t need", why:"Cutting comes before sentence work."},
      {t:"Proofreading names, dates and numbers", ok:true, why:"Proofreading comes last, so you don’t check text you later cut."},
      {t:"Choosing the reader", why:"The reader is chosen in the plan, before revising."}]},
    {id:"w1u15-q14", lesson:"w1u15-l3", level:2, q:"Why save a version named **Before** at the start of a revision?", options:[
      {t:"The lab needs it before it will run the checks", why:"The checks run on any text."},
      {t:"So you can compare later, and go back if a change doesn’t work", ok:true, why:"Saved versions let you see every change."},
      {t:"So your readers can see your mistakes", why:"Readers see the final version."},
      {t:"Because the rubric can only be scored on versions that have been saved", why:"You can score any text."}]},
    {id:"w1u15-q15", lesson:"w1u15-l7", level:2, q:"Sakura’s poem ends: “And that is why I will always love the sea.” The poem already shows her swimming every morning. What could she try?", options:[
      {t:"Add another line explaining why", why:"More explaining makes it heavier."},
      {t:"Put the line at the start instead", why:"Then it tells the reader the ending first."},
      {t:"Turn the line into a question", why:"It still explains the feeling."},
      {t:"Cut the line", ok:true, why:"The swimming images already show the feeling."}]},
    {id:"w1u15-q16", lesson:"w1u15-l7", level:3, q:"Diego is revising. For an hour he has switched between “walked” and “strolled.” What should he do?", options:[
      {t:"Stop and save it", ok:true, why:"Swapping two good words means the change is making it different, not better: the piece is ready."},
      {t:"Ask a thesaurus for a third word", why:"A third good word won’t settle it."},
      {t:"Rewrite the whole paragraph", why:"Nothing suggests the paragraph has a problem."},
      {t:"Start the revision again from Before", why:"He would lose the changes that worked."}]},
    {id:"w1u15-q17", lesson:"w1u15-l3", level:1, q:"What does a useful **revision note** say?", options:[
      {t:"How long you spent revising", why:"Time doesn’t tell the reader what changed."},
      {t:"What you changed, and why", ok:true, why:"The change and the reason, usually the reader."},
      {t:"Which words are hardest in the piece", why:"That isn’t the note’s job."},
      {t:"An apology for the earlier version", why:"No apology is needed."}]},
    {id:"w1u15-q18", lesson:"w1u15-l7", level:2, q:"Kemal writes clear, short sentences in English, his second language. A friend says, “Make it sound more native: use bigger words.” What is the best response?", options:[
      {t:"Replace common words with rarer ones, so the writing sounds more advanced", why:"Rare words usually make writing harder to read."},
      {t:"Copy a native speaker’s style", why:"His own clear voice is a strength."},
      {t:"Keep the clear words; change only what confuses a reader", ok:true, why:"Clarity, not “native-sounding” words, is the goal."},
      {t:"Stop writing in English", why:"His writing is clear; there is no reason to stop."}]},
    {id:"w1u15-q19", lesson:"w1u15-l4", level:1, q:"In most countries, what must a writer do to get copyright in a story?", options:[
      {t:"Register it with a government office in the country where they live", why:"Registration is voluntary where it exists."},
      {t:"Add a © sign", why:"The sign is optional."},
      {t:"Publish it in print", why:"Publication isn’t needed."},
      {t:"Nothing: it is automatic once the story is written down", ok:true, why:"Under the Berne Convention, protection needs no formalities."}]},
    {id:"w1u15-q20", lesson:"w1u15-l4", level:2, q:"Which license lets others share your poem unchanged, with credit, but **not** adapt it or sell it?", options:[
      {t:"CC BY-NC-ND", ok:true, why:"NC means not for money; ND means no changed versions."},
      {t:"CC BY", why:"CC BY allows adapting and selling."},
      {t:"CC BY-SA", why:"SA allows adaptations under the same license."},
      {t:"CC0", why:"CC0 gives up your rights entirely."}]},
    {id:"w1u15-q21", lesson:"w1u15-l4", level:2, q:"What does copyright protect?", options:[
      {t:"The idea of a story, such as “a lost dog on a bus”", why:"Ideas aren’t protected; anyone can write their own version."},
      {t:"Your words: the way you expressed the idea", ok:true, why:"Copyright covers expression, not ideas."},
      {t:"Any fact you mention", why:"Facts aren’t protected."},
      {t:"Every story with a similar plot", why:"Similar plots are free for anyone."}]},
    {id:"w1u15-q22", lesson:"w1u15-l4", level:1, q:"What are **submission guidelines**?", options:[
      {t:"Tips for writing a good story", why:"Guidelines are rules, not writing tips."},
      {t:"A contract you sign with a publication after it accepts your piece", why:"That comes later, if at all."},
      {t:"A publication’s rules for what it accepts and how to send it", ok:true, why:"Read them all before you send anything."},
      {t:"A list of writers the magazine has published", why:"That is a table of contents."}]},
    {id:"w1u15-q23", lesson:"w1u15-l4", level:3, q:"A contest says: “Work created with generative AI is not eligible.” Nour used a spell checker and asked an AI tool to write two paragraphs. What should she do?", options:[
      {t:"Send it; spell checkers are AI too", why:"The two paragraphs are the problem, not the spell checker."},
      {t:"Send it and say nothing", why:"That breaks the rules and misleads the judges."},
      {t:"Rewrite those paragraphs herself", ok:true, why:"She follows the rules and stays honest. Another option is a contest that allows AI help."},
      {t:"Ask the AI tool whether it is allowed", why:"The contest’s rules decide, not the tool."}]},
    {id:"w1u15-q24", lesson:"w1u15-l4", level:2, q:"Why check privacy **before** you post, not after?", options:[
      {t:"Because most platforms charge a fee to delete a post once it is public", why:"That isn’t the reason."},
      {t:"Because you can’t edit a post", why:"Many platforms allow editing."},
      {t:"Because copyright ends when you post", why:"Copyright doesn’t end."},
      {t:"Because people can copy or screenshot it before you delete it", ok:true, why:"Deleting a post may not delete the copies."}]},
    {id:"w1u15-q25", lesson:"w1u15-l5", level:1, q:"What do members of an **accountability group** mainly do?", options:[
      {t:"Share goals, write at the same time and report progress", ok:true, why:"The focus is keeping going, with little feedback."},
      {t:"Edit each other’s pieces line by line and return them before the next meeting", why:"That is closer to a critique group."},
      {t:"Publish an anthology together", why:"Some groups do, but that isn’t the definition."},
      {t:"Judge contests", why:"That isn’t a writing group’s job."}]},
    {id:"w1u15-q26", lesson:"w1u15-l5", level:2, q:"Which question is **neutral**?", options:[
      {t:"“Why is the title so long?”", why:"It already judges the title."},
      {t:"“Don’t you think the middle drags?”", why:"It is an opinion phrased as a question."},
      {t:"“Wouldn’t it be better in the past tense?”", why:"It is a suggestion phrased as a question."},
      {t:"“What do you want the reader to know by the end?”", ok:true, why:"It asks about the writer’s aim, with no judgment."}]},
    {id:"w1u15-q27", lesson:"w1u15-l5", level:2, q:"In the Critical Response Process, when do readers give their opinions?", options:[
      {t:"First, so the writer hears the main problems early", why:"Opinions come last."},
      {t:"Last, and only if the writer agrees to hear them", ok:true, why:"Permissioned opinions are the fourth step."},
      {t:"Never: the process has no opinions", why:"It has them, but with permission."},
      {t:"Whenever a reader wants to", why:"The steps set the order."}]},
    {id:"w1u15-q28", lesson:"w1u15-l5", level:1, q:"In a workshop, what should a writer do while readers give feedback?", options:[
      {t:"Explain each choice as it comes up, so readers understand it", why:"Defending stops people from telling you what they noticed."},
      {t:"Leave the room", why:"The writer needs to hear the feedback."},
      {t:"Listen, write it down, and decide later", ok:true, why:"Feedback is information; you decide after a break."},
      {t:"Change the piece during the meeting", why:"Changes come later, after thinking."}]},
    {id:"w1u15-q29", lesson:"w1u15-l5", level:3, q:"Which feedback request will get the most useful answers?", options:[
      {t:"“Here’s my story. What do you think?”", why:"It is too open, so readers won’t know what to look for."},
      {t:"“Please read it carefully and tell me everything that is wrong with it.”", why:"That invites a long, mixed list."},
      {t:"“Is it good enough to publish?”", why:"A yes or no doesn’t help revision."},
      {t:"“Nearly done. Is the ending clear? Where did you get bored?”", ok:true, why:"Specific questions, and it says how finished the piece is."}]},
    {id:"w1u15-q30", lesson:"w1u15-l5", level:2, q:"A group member writes in Nigerian English. Another member marks several phrases as “wrong English.” What should the group do?", options:[
      {t:"Agree on one kind of English for everyone", why:"That treats one variety as the only correct one."},
      {t:"Comment only where a reader got confused", ok:true, why:"Different kinds of English are valid."},
      {t:"Ask the writer to stop sharing", why:"There is no reason for that."},
      {t:"Let the member mark everything unfamiliar", why:"Unfamiliar isn’t the same as wrong."}]},
    {id:"w1u15-q31", lesson:"w1u15-l6", level:1, q:"What makes a before-and-after comparison **fair**?", options:[
      {t:"The same brief, the same time and the same rules", ok:true, why:"Then the only change is you."},
      {t:"A new topic, so it isn’t boring", why:"A new topic changes the task."},
      {t:"More time, to show your best work", why:"Extra time mixes effort with skill."},
      {t:"Reading the first version before you start", why:"That changes what you write."}]},
    {id:"w1u15-q32", lesson:"w1u15-l6", level:2, q:"What is a **blind comparison**?", options:[
      {t:"Reading your own two versions aloud with your eyes closed, one after the other", why:"It is about the reader not knowing, not closing eyes."},
      {t:"A comparison done by a computer", why:"A person does it."},
      {t:"Comparing two pieces without reading them", why:"The reader reads both."},
      {t:"A reader chooses between two versions without knowing which is newer", ok:true, why:"It checks progress without that bias."}]},
    {id:"w1u15-q33", lesson:"w1u15-l6", level:2, q:"Which if-then plan is the most specific?", options:[
      {t:"I will write whenever I can.", why:"It has no time, place or amount."},
      {t:"I will try to write more often this year, whenever I have some free time.", why:"It is too general to act on."},
      {t:"When I get on the bus home on Mondays, I will write 100 words.", ok:true, why:"It has a time, a place and an amount."},
      {t:"I will become a writer this year.", why:"It is a wish, not a plan."}]},
    {id:"w1u15-q34", lesson:"w1u15-l6", level:2, q:"What is the point of a **minimum** in a writing plan?", options:[
      {t:"To make the plan easy to keep on bad days", ok:true, why:"Five minutes still counts, so the habit continues."},
      {t:"To limit how much you are allowed to write", why:"You can always write more."},
      {t:"To set the word count for every piece", why:"It is about sessions, not pieces."},
      {t:"To make sure you never miss a day", why:"Missing days happens; the minimum makes restarting easy."}]},
    {id:"w1u15-q35", lesson:"w1u15-l6", level:1, q:"What does **reading like a writer** mean?", options:[
      {t:"Reading only books by famous writers, to learn how real authors write", why:"Any text can teach you something."},
      {t:"Reading fast to find mistakes", why:"That is proofreading."},
      {t:"Reading your own work aloud", why:"That is a revision check."},
      {t:"Noticing how a text you like was made, then trying the same move", ok:true, why:"You learn moves from what you read."}]},
    {id:"w1u15-q36", lesson:"w1u15-l6", level:3, q:"Priyanka’s new piece scores higher in five parts, but accuracy went from 3 to 2. What should her reflection say?", options:[
      {t:"Nothing about accuracy, so the result looks better", why:"Hiding it makes the comparison less convincing."},
      {t:"That the rubric is wrong", why:"The rubric found a real slip."},
      {t:"Both: five parts rose, and accuracy slipped", ok:true, why:"An honest comparison names what didn’t improve too."},
      {t:"That she should write the task again until every part is 3", why:"Rewriting would break the fair conditions."}]},
    {id:"w1u15-q37", lesson:"w1u15-l3", level:2, q:"Pilar’s report has its main finding hidden in paragraph four and a comma splice in paragraph two. What should she fix first?", options:[
      {t:"The comma splice, because it is a real mistake", why:"Fix it, but later: that paragraph may change when the finding moves."},
      {t:"Move the main finding to the start", ok:true, why:"Reader and purpose and order come first; sentence fixes come later."},
      {t:"Both at once, in one careful reading", why:"One kind of change at a time is easier to check."},
      {t:"Neither; she should write a new report", why:"The report has what it needs. It needs revising, not replacing."}]},
    {id:"w1u15-q38", lesson:"w1u15-l3", level:1, q:"Why save a version after each big change?", options:[
      {t:"So the lab can count your words", why:"The lab counts words at any time."},
      {t:"So your reader sees every stage", why:"Your reader sees only the final version."},
      {t:"So you can go back if a change doesn’t work", ok:true, why:"Saved versions let you compare and undo."},
      {t:"Because each version must be scored separately", why:"You score Before and Portfolio; the versions between are for you."}]},
    {id:"w1u15-q39", lesson:"w1u15-l3", level:3, q:"Which revision note names the change, the rubric part and the reason?", options:[
      {t:"I improved the structure of this piece a lot, and I really think it reads much better now than it did before.", why:"No change is named, and no reason."},
      {t:"Structure was at 2 before, and it is at 3 now.", why:"It gives the levels, but not what changed or why."},
      {t:"I spent a whole evening on the structure of this one.", why:"Time spent isn’t a change or a reason."},
      {t:"I gave the opening hours their own line (structure), because visitors look for them first.", ok:true, why:"The change, the part and the reason, which is about the reader."}]},
    {id:"w1u15-q40", lesson:"w1u15-l7", level:2, q:"Why listen to the Before and Portfolio versions of a poem one after the other?", options:[
      {t:"To check that the new version still sounds like you", ok:true, why:"Revising should keep the writer’s voice."},
      {t:"To count the syllables in each line and make sure every line has the same number", why:"That isn’t the point of this check, and free verse doesn’t need equal lines."},
      {t:"To find the typos faster", why:"Proofreading is a separate step."},
      {t:"Because the lab can’t show poems on the screen", why:"The lab shows any text."}]},
    {id:"w1u15-q41", lesson:"w1u15-l7", level:1, q:"For a story, essay or poem, what does the **reader and purpose** part of the rubric ask?", options:[
      {t:"Whether the ask or the main request is in the first line, where readers look first", why:"That fits emails and requests, not most creative pieces."},
      {t:"What the reader should see, feel or understand at the end", ok:true, why:"Creative pieces have a purpose too, but it is about the reader’s experience."},
      {t:"How many words the piece has", why:"Length isn’t a rubric part."},
      {t:"Whether the subject line says what the piece is about", why:"Subject lines belong to emails."}]},
    {id:"w1u15-q42", lesson:"w1u15-l7", level:2, q:"Which change to a short poem is most likely to help it?", options:[
      {t:"Adding “very” before each adjective", why:"“Very” rarely adds anything a reader can see."},
      {t:"Adding a last line that explains what the poem means", why:"That tells the reader what the images already show."},
      {t:"Cutting a word that does no work in a line", ok:true, why:"In a short poem every word counts."},
      {t:"Replacing an exact image with a general word like “beautiful”", why:"General words give the reader less to see."}]}
  ],
  cpBank:[
    {id:"w1u15-cp01", lesson:"w1u15-l1", level:2, q:"Which part of the rubric covers a guide written as one long paragraph instead of numbered steps?", options:[
      {t:"Sentences", why:"The sentences may be fine; the shape is wrong."},
      {t:"Words and tone", why:"The problem isn’t word choice."},
      {t:"Accuracy and finish", why:"Nothing is wrong or misspelled."},
      {t:"Form for the genre", ok:true, why:"Instructions need numbered steps, one action each."}]},
    {id:"w1u15-cp02", lesson:"w1u15-l1", level:2, q:"How should you read a rubric score?", options:[
      {t:"As a profile: fix any part at 1 first", ok:true, why:"The pattern of levels shows what to fix."},
      {t:"As a total: higher is always ready", why:"A high total can hide a 1."},
      {t:"As a grade from a teacher", why:"In this unit you score your own work, with evidence."},
      {t:"Only by the lowest part, ignoring the rest", why:"The whole profile matters, though a 1 comes first."}]},
    {id:"w1u15-cp03", lesson:"w1u15-l2", level:2, q:"Which set of three pieces is balanced?", options:[
      {t:"Three emails", why:"It is one kind of writing, three times."},
      {t:"A guide, a poem and the piece you most want to improve", ok:true, why:"It has a practical piece, a creative piece and a free choice."},
      {t:"Three stories", why:"All three are creative."},
      {t:"Three pieces from Unit 1, your favorite unit", why:"One unit shows one skill."}]},
    {id:"w1u15-cp04", lesson:"w1u15-l2", level:1, q:"What should you do before a piece goes in a portfolio others will read?", options:[
      {t:"Make it longer", why:"Length isn’t the goal."},
      {t:"Translate it", why:"That isn’t needed."},
      {t:"Check it for private details about you and other people", ok:true, why:"A privacy check comes before revising."},
      {t:"Run it through an AI tool to make the English sound more natural", why:"It is not needed, and private text shouldn’t go into online tools."}]},
    {id:"w1u15-cp05", lesson:"w1u15-l3", level:2, q:"Which change should come first when you revise?", options:[
      {t:"Fixing a typo in the title", why:"Proofreading comes last."},
      {t:"Swapping “use” for “utilize”", why:"That makes it worse, and it is a small change."},
      {t:"Checking commas", why:"That is a small, late change."},
      {t:"Moving the main point to the start", ok:true, why:"Reader and purpose and order come first."}]},
    {id:"w1u15-cp06", lesson:"w1u15-l7", level:2, q:"When is a piece ready to stop revising?", options:[
      {t:"When no part is at 1 and changes no longer make it better", ok:true, why:"Then it is ready for the portfolio."},
      {t:"When every sentence is under ten words and the readability grade is low", why:"Short sentences alone don’t make a piece ready."},
      {t:"When it is perfect", why:"No piece is perfect; that leads to endless changes."},
      {t:"When it has been revised exactly three times", why:"There is no set number."}]},
    {id:"w1u15-cp07", lesson:"w1u15-l4", level:2, q:"Which license allows anyone to share and adapt your guide, even to sell it, as long as they credit you?", options:[
      {t:"CC BY-NC", why:"NC stops selling."},
      {t:"CC BY", ok:true, why:"Credit is the only condition."},
      {t:"CC BY-ND", why:"ND stops adaptations."},
      {t:"All rights reserved", why:"Then people must ask first."}]},
    {id:"w1u15-cp08", lesson:"w1u15-l4", level:2, q:"A magazine allows simultaneous submissions. What does that mean?", options:[
      {t:"You may send several stories in one email", why:"That is about the number of pieces, not where you send one piece."},
      {t:"Two writers may send one story together", why:"That is co-writing."},
      {t:"You may send one piece to several places", ok:true, why:"If one accepts it, tell the others at once."},
      {t:"The magazine publishes every story it receives", why:"It still chooses."}]},
    {id:"w1u15-cp09", lesson:"w1u15-l5", level:1, q:"What is a good size for a writing group that reads each other’s work?", options:[
      {t:"Three to six people", ok:true, why:"Enough views, and few enough to read everyone’s work."},
      {t:"One person", why:"That is a reader, not a group."},
      {t:"At least twenty people", why:"That is too many people to read everyone’s work."},
      {t:"Any size, as long as everyone writes poems", why:"Size matters more than genre."}]},
    {id:"w1u15-cp10", lesson:"w1u15-l5", level:2, q:"Which comment is reader-response feedback?", options:[
      {t:"“You’re a natural writer.”", why:"It is about the writer, not the text."},
      {t:"“Change the title to something shorter and more surprising.”", why:"It is an instruction, not the reader’s experience."},
      {t:"“This is bad.”", why:"It is a judgment with no detail."},
      {t:"“I lost track of the time order in the second scene.”", ok:true, why:"It says what happened to the reader, and where."}]},
    {id:"w1u15-cp11", lesson:"w1u15-l6", level:2, q:"Why not read your Unit 1 piece before writing the task again?", options:[
      {t:"Because the lab deletes it", why:"The lab keeps it."},
      {t:"Because seeing it would change what you write", ok:true, why:"The new piece should show what you do now, on your own."},
      {t:"Because it is too short to read", why:"Length isn’t the reason."},
      {t:"Because the rubric only works on new pieces", why:"You score both."}]},
    {id:"w1u15-cp12", lesson:"w1u15-l6", level:2, q:"Which habit fits the research in this lesson best?", options:[
      {t:"Write for six hours whenever a free weekend comes", why:"That is binge writing."},
      {t:"Write only when inspired", why:"Waiting gives no plan."},
      {t:"Write every single day without exception, or else the habit will fail", why:"Studies suggest successful writers use many routines."},
      {t:"Short, planned sessions at set times, with a minimum for bad days", ok:true, why:"It matches brief, regular sessions and if-then plans."}]}
  ],
  codex:[
    {id:"writing-rubric-six-parts", title:"A six-part rubric for writing", aka:["writing rubric","analytic rubric for writing","scoring your own writing","self-assessment","rubric levels"], tags:["writing","revision","assessment"],
     summary:"A rubric with six parts and three levels for judging any piece of writing: reader and purpose, structure and flow, sentences, words and tone, form for the genre, and accuracy and finish.",
     levels:{
      starter:["A **rubric** names the parts of good writing and describes what each part looks like at different levels. This one has six parts: **reader and purpose**, **structure and flow**, **sentences**, **words and tone**, **form for the genre**, and **accuracy and finish**.","Each part gets a level: **3, Strong** (everything is there), **2, Developing** (one thing is missing or weak), or **1, Not yet** (a reader would be slowed down or misled).","Write the evidence first: something in the text you can point to, count or quote, such as “the ask is in the last line.” Then choose the level that matches it.",{key:"Write the evidence first, then choose the level. Fix any part at 1 first."}],
      builder:["Read the **profile**, the pattern of levels, not the total. Two pieces can both score 14 out of 18 and need very different fixes.","Check one or two parts per reading. Nobody can check six things at once.","Take a break before you score your own work. You know what you meant, and that hides what you wrote.","A readability score, such as Flesch–Kincaid, counts sentence and word length. It is evidence for the sentences part only. It can’t see order, tone, facts or genre.","A piece is ready to share when no part is at 1 and most parts are at 3."],
      pro:["Parts overlap. Turning a long paragraph into numbered steps can lift both form and structure; cutting a stock phrase can help both sentences and tone. Score after each change, not only at the end.","Check your judgment against another reader’s: each of you scores the same two parts, then you compare the evidence. The Articulation track calls this calibration.","“Form for the genre” changes with the kind of text: a subject line and early ask in an email, numbered steps in instructions, scenes and reflection in a personal essay, want and conflict in a story, exact images and working line breaks in a poem.","A rubric helps you look at everything in the same way every time. It doesn’t replace a real reader from the audience."]},
     related:["speaking-rubric-six-parts","revision-strategies","building-a-writing-portfolio","testing-with-readers"],
     read:[{book:"twe2", where:"Section 3.5 “Revision Strategies”"},{book:"wordcrw", where:"“Revising”: “Higher Order Concerns” and “Lower Order Concerns”"}],
     checked:"2026-12"},
    {id:"building-a-writing-portfolio", title:"Building a writing portfolio", aka:["writing portfolio","portfolio of writing","writing samples","choosing pieces","revision note","portfolio introduction"], tags:["writing","revision","portfolio"],
     summary:"How to choose a few pieces for a reader, check them for privacy, revise them biggest changes first, and add short revision notes and an introduction.",
     levels:{
      starter:["A **writing portfolio** is a small collection of your best writing, chosen for a reader, with a few short notes. The reader may be you, a writing group, a course or an employer.","Start with an **inventory**: a list of every piece you can find, with one line on each. Then choose. Three or four pieces chosen for one reader say more than everything you ever wrote.","Choose pieces with different jobs, such as one practical piece, one creative piece and one free choice. Three emails show one skill three times.",{key:"Choose a few pieces for one reader, and leave the rest out."}],
      builder:["Before a piece goes in, check it for private details: your address, workplace and routine; other people’s names, health and family matters; anything from work that isn’t public. Change the details, ask permission, keep it private, or choose another piece.","Write a revision plan for each piece: the reader, up to three changes biggest first, and what you will leave alone.","Revise big to small: reader, purpose and structure first, then sentences and words, then proofreading. Save the earlier version first, so you can compare.","Under each piece, add a two- or three-sentence **revision note**: what you changed and why, usually because of the reader."],
      pro:["Open the portfolio with a short **introduction**: what kinds of writing you do, one line on each piece, one strength with evidence, and what you want to work on next.","A piece with room to grow often shows more than a piece that was already strong, because the revision note shows how you think.","Stop revising when no part of the rubric is at 1, your reader could act on the piece without asking you anything, and new changes make it different but not better.","Keep clear, plain English. Swapping clear words for rarer ones to sound “more native” usually makes writing harder to read."]},
     related:["writing-rubric-six-parts","revision-strategies","writing-about-real-people","building-a-design-portfolio","sharing-and-publishing-writing"],
     read:[{book:"ntu", where:"Chapter 8 “Revision”"},{book:"ecw", where:"Poetry, Chapter 9 “The Difficult Simplicity of Short Poems and Revision”"}],
     checked:"2026-12"},
    {id:"sharing-and-publishing-writing", title:"Sharing and publishing your writing", aka:["publishing writing","copyright for writers","Creative Commons for writers","submission guidelines","simultaneous submissions","AI disclosure for writers","pen name"], tags:["writing","publishing","copyright"],
     summary:"How far to share a piece, how to protect privacy, what copyright and Creative Commons licenses mean for writers, how to follow submission guidelines, and how to disclose AI help honestly.",
     levels:{
      starter:["Sharing has steps: one friend, a writing group, a closed online group, a public post, a magazine or contest. Each step up brings more readers and less control over where the words go.","Check privacy before you post. Public text is easy to copy and screenshot, and deleting a post may not delete the copies.","In most countries copyright is automatic. The World Intellectual Property Organization (WIPO) says protection is obtained “without the need for registration or other formalities.” You don’t need a © sign.",{key:"Check privacy first. You own your words from the moment you write them down."}],
      builder:["Copyright protects your words, not your ideas. Anyone may write their own story with the same idea; nobody may copy your sentences without permission.","If you say nothing, your writing is **all rights reserved**. A **Creative Commons** license gives permission in advance. The six CC 4.0 licenses combine BY (credit), SA (share alike), NC (noncommercial) and ND (no derivatives). CC0 gives up your rights entirely.","A Creative Commons license can’t be taken back for copies people already have, so choose carefully.","On most platforms you keep the copyright, and the terms of service give the platform permission to show your post. Read the parts about content and licenses."],
      pro:["**Submission guidelines** say what a publication accepts, when it reads, the file format, the rights it asks for, and its rules on fees and AI. Many publications treat a piece already on a public blog as **previously published**. Some allow **simultaneous submissions** if you withdraw the piece elsewhere as soon as one place accepts it.","Disclose AI help in the way the place asks, and say what the tool did: ideas, suggestions, editing, translation or drafting. In February 2023 the magazine *Clarkesworld* closed submissions for a time; its editor, Neil Clarke, told NPR that by the day it closed, it had received 700 legitimate submissions and 500 machine-written ones.","Rejection is normal. Keep a simple list of the piece, where you sent it, the date and the answer.","This is general information, not legal advice. Laws differ between countries; for a contract or a dispute, ask a lawyer or a writers’ organization."]},
     related:["copyright-basics","ai-writing-honest-use","writing-about-real-people","building-a-writing-portfolio","journal-submission"],
     read:[{book:"ntu", where:"Chapter 9 “Publication”"}],
     sources:[{t:"WIPO: Frequently asked questions about copyright", url:"https://www.wipo.int/en/web/copyright/faq-copyright"},{t:"Creative Commons: About CC licenses", url:"https://creativecommons.org/about/cclicenses/"},{t:"NPR (2023): A sci-fi magazine has cut off submissions after a flood of AI-generated stories", url:"https://www.npr.org/2023/02/24/1159286436/ai-chatbot-chatgpt-magazine-clarkesworld-artificial-intelligence"}],
     checked:"2026-12"},
    {id:"writing-groups-workshops", title:"Writing groups and workshops", aka:["writing group","critique group","writing workshop","accountability group","Milford method","round robin critique","peer feedback on writing"], tags:["writing","feedback","community"],
     summary:"Kinds of writing groups, how to start one, workshop formats such as the round robin and the Critical Response Process, and how to give and receive feedback.",
     levels:{
      starter:["A **writing group** meets regularly to share and support each other’s writing. An **accountability group** mainly sets goals and writes together, with little feedback. A **critique group** gives feedback on drafts in a set format. A **workshop** discusses one piece at a time, often in a class.","Three to six people is a good size: enough views, and few enough to read everyone’s work.","Agree on ground rules at the first meeting: what to share and when, how feedback works, privacy, kindness and time.",{key:"Comments are about the writing, not the writer."}],
      builder:["Send a short feedback request with your piece: the reader, how finished it is, two or three specific questions, and what not to comment on yet.","Good feedback describes what happened to you as a reader and quotes the text: “I lost track of who was speaking in the second scene.”","A neutral question has no opinion hidden in it. “Why is the ending so confusing?” judges; “What did you want readers to feel at the end?” asks.","Respect different kinds of English. Comment on what confuses you, not on what is different."],
      pro:["In the traditional Milford round robin, each reader speaks in turn and the writer stays silent. Clarion West, a workshop for science fiction and fantasy writers, says that model had drawbacks, including “silencing the author,” and its modified version doesn’t ask authors to remain silent.","Liz Lerman’s Critical Response Process has four steps: statements of meaning, the artist’s questions, neutral questions from responders, and opinions only with the artist’s permission.","When you receive feedback, listen and write it down without defending, then decide later. Sort comments into agree, not sure and not for this piece, and look for patterns across readers."]},
     related:["feedback-on-writing","critique-formats","running-a-critique","receiving-design-feedback","feedback-conversations"],
     read:[{book:"twe2", where:"Section 4.6 “Peer Review Strategies”"},{book:"bcs", where:"Chapter 8, “Feedback as an Opportunity”"}],
     sources:[{t:"Clarion West: Workshop methods", url:"https://www.clarionwest.org/resources/workshop-methods/"},{t:"Liz Lerman: Critical Response Process", url:"https://lizlerman.com/critical-response-process"}],
     checked:"2026-12"},
    {id:"writing-progress-and-habit", title:"Measuring progress and keeping a writing habit", aka:["before and after writing","fair comparison","blind comparison","writing log","keeping a writing habit","reading like a writer"], tags:["writing","habits","learning"],
     summary:"How to compare an early piece with a new one fairly, and how to keep writing after a course with if-then plans, a minimum for bad days, a writing log and reading like a writer.",
     levels:{
      starter:["To see your progress, write an early task again under the same conditions: the same brief, the same time limit and the same rules. Then the only thing that has changed is you.","Don’t read the early piece first. Seeing it would change what you write.","Score both versions with the same rubric, with evidence, and write three sentences: “Before, I…” “Now, I…” “Next, I want to…”",{key:"Keep the same brief, the same time and the same rules, and then compare."}],
      builder:["In a **blind comparison**, a reader chooses between two versions without knowing which is newer, so that knowledge doesn’t affect the choice.","Length says little about quality. More words can mean better details or just padding.","Say honestly what didn’t improve. A comparison that names a slip is more convincing than one that looks perfect.","Keep a **writing log**: one line per session, with the date, what you wrote and the next step."],
      pro:["In small studies, Robert Boice reported that new university teachers who wrote in brief, regular sessions produced more than colleagues who waited for big blocks of time and then wrote for hours. Helen Sword (2016) points out that his studies were small and closely monitored.","Helen Sword’s studies of academic writers (2016, 2017) suggest that successful writers use many routines, and not all of them write every day.","If-then plans (implementation intentions) say when, where and what. Gollwitzer and Sheeran’s 2006 meta-analysis of 94 tests found a medium-to-large effect on reaching goals.","Plan a minimum for bad days, such as five minutes or three sentences. After a missed week, restart with the minimum instead of trying to make up the time.","**Read like a writer**: when a text works on you, ask how it was made, then try the same move in your own writing."]},
     related:["writing-habits","writing-rubric-six-parts","building-a-writing-portfolio","getting-started-writing"],
     read:[{book:"wordcrw", where:"Part 2, “Dealing with Obstacles and Developing Good Habits”"}],
     sources:[{t:"Helen Sword, “‘Write every day!’: a mantra dismantled,” International Journal for Academic Development 21(4), 2016", url:"https://www.research.ucsb.edu/sites/default/files/RD/docs/Write-every-day-a-mantra-dismantled.pdf"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"writing-portfolio", term:"Writing portfolio", def:"A small collection of your best writing, chosen for a reader, usually with a short introduction and a note on each piece.", codex:"building-a-writing-portfolio"},
    {id:"writing-inventory", term:"Writing inventory", def:"A list of all the pieces you have written and can find, with one line on each, made before you choose what goes in a portfolio.", codex:"building-a-writing-portfolio"},
    {id:"revision-note", term:"Revision note", def:"Two or three sentences under a revised piece that say what you changed and why, such as “I moved the ask to the first line, because my reader decides quickly.”", codex:"building-a-writing-portfolio"},
    {id:"portfolio-introduction", term:"Portfolio introduction", def:"A short note at the start of a portfolio that says what kinds of writing you do, what the pieces are, and what to look for in them.", codex:"building-a-writing-portfolio"},
    {id:"rubric-evidence", term:"Evidence (in a rubric)", def:"Something in the text you can point to, count or quote, such as “four sentences are over 30 words,” used to choose a level.", codex:"writing-rubric-six-parts"},
    {id:"rubric-profile", term:"Rubric profile", def:"The pattern of levels across all the parts of a rubric. It shows which part to fix first, which a single total can hide.", codex:"writing-rubric-six-parts"},
    {id:"pen-name", term:"Pen name", def:"A name a writer uses instead of their legal name, for privacy or style. Also called a pseudonym.", codex:"sharing-and-publishing-writing"},
    {id:"all-rights-reserved", term:"All rights reserved", def:"The default under copyright: others need the creator’s permission to copy, share or adapt the work.", codex:"sharing-and-publishing-writing"},
    {id:"submission-guidelines", term:"Submission guidelines", def:"A publication’s or contest’s rules for what it accepts and how to send it: length, reading periods, file format, rights, fees and AI.", codex:"sharing-and-publishing-writing"},
    {id:"previously-published", term:"Previously published", def:"Already shared with the public, for example in print, on a public blog or on social media. Many magazines don’t accept previously published work.", codex:"sharing-and-publishing-writing"},
    {id:"simultaneous-submission", term:"Simultaneous submission", def:"Sending the same piece to more than one publication at the same time. Where it is allowed, you tell the others at once if one accepts it.", codex:"sharing-and-publishing-writing"},
    {id:"writing-group", term:"Writing group", def:"A small group of people who meet regularly, in person or online, to share and support each other’s writing.", codex:"writing-groups-workshops"},
    {id:"accountability-group", term:"Accountability group", def:"A group whose members share goals, often write at the same time and report progress, with little or no feedback on the writing.", codex:"writing-groups-workshops"},
    {id:"writing-workshop", term:"Writing workshop", def:"A session, often part of a class, where a group discusses one piece of writing at a time in a set format.", codex:"writing-groups-workshops"},
    {id:"round-robin-critique", term:"Round robin critique", def:"A workshop format in which each reader speaks in turn for a set time. In the traditional Milford model, the writer stays silent until the end.", codex:"writing-groups-workshops"},
    {id:"writing-log", term:"Writing log", def:"A simple record of your writing sessions, one line each: the date, what you wrote and the next step.", codex:"writing-progress-and-habit"},
    {id:"reading-like-a-writer", term:"Reading like a writer", def:"Noticing how a text that works on you was made, such as its order, its details or its sentence lengths, and then trying the same move yourself.", codex:"writing-progress-and-habit"}
  ]
});

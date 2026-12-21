/* Social Science Primers · History primer, Unit 1 (display Unit 9) · How historians work: sources, evidence and dates (Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u9", track:"e2", n:9, title:"How historians work: sources, evidence and dates", icon:"📜",
  blurb:"Twelve lessons that open the History primer. Learn what history is and how historians find out about the past. Tell primary, secondary and tertiary sources apart, meet every kind of evidence, and read a source with care. Count dates across calendars, and see how archaeologists date objects. Then explain causes, continuity and change, perspective and silences, how historians disagree, how societies remember, and how to spot a history myth.",
  goals:[
    "Explain the difference between the past and history, and describe how historians build accounts from evidence",
    "Sort sources into primary, secondary and tertiary, and name the main kinds of evidence. Ask of any source: who made it, when, why, for whom, and what it leaves out",
    "Read and convert dates: BCE/CE and BC/AD, years and centuries, and other calendars. Explain how stratigraphy, tree rings and radiocarbon dating work, and their limits",
    "Explain causes and consequences, continuity and change, and contingency. Show how perspective, bias and missing voices shape the record, and name who did what",
    "Explain why historians change their views, and how groups remember the past in different ways. Check a popular claim about history"
  ],
  read:[
    {book:"owh1", where:"Chapter 1 “Understanding the Past”: sections 1.1 “Developing a Global Perspective”, 1.2 “Primary Sources” and 1.3 “Causation and Interpretation in History”", note:"The free OpenStax textbook. Read each section after the matching lesson. The lessons add the dating methods, calendars, memory and myth-checking that the chapter does not cover."},
    {book:"owh2", where:"Chapter 1 “Understanding the Past”", note:"Volume 2 opens with its own short chapter on the same skills, with examples from after 1500. Useful before Units 11–12."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What history is ===================== */
  {id:"e2u9-l1", title:"What history is, and what this primer covers", minutes:80,
   hook:{q:"Our species, Homo sapiens, is about 300,000 years old. The oldest writing we know of is about 5,000 years old. Roughly what share of our species’ time on Earth has any written records at all?", options:["About 2%","About 20%","About 50%","About 90%"], answer:0, reveal:"**About 2%.** 5,000 divided by 300,000 is about 0.017, or under 2 percent. For more than 98 percent of human time there is no writing at all. Historians still study those times, using objects, bones, buildings and the memories people pass on. This lesson explains the difference between the past and what we can know about it."},
   goals:[
     "Explain the difference between the past and history",
     "Describe history as a search for answers from evidence, with examples from many parts of the world",
     "Put the steps of a historian’s work in order",
     "Say what Units 9–12 of the Social Science Primers cover"
   ],
   learn:[
    {h:"Letters from a Roman fort", body:[
      {lead:"In 1973, at Vindolanda, a Roman fort near Hadrian’s Wall in northern England, the archaeologist Robin Birley lifted some thin, dark pieces of wood out of wet ground."},
      "At first they looked like rubbish. Then he saw ink on them. They were letters and lists, written around 100 CE on thin wooden leaves about the size of a postcard. The wet ground had no air in it, so the wood had not rotted for about 1,900 years.",
      "One of them is an invitation. A woman called Claudia Severa wrote to her friend Sulpicia Lepidina, the wife of the fort’s commander, and asked her to come to her birthday party on September 11. A scribe wrote most of the letter, but Claudia added the last lines herself. The British Museum holds the tablet. These lines are among the earliest known writing in Latin by a woman.",
      "Nobody wrote that invitation for historians. It was an ordinary note about an ordinary day. That is exactly why it matters: it shows a part of the past that no official history recorded. This lesson explains the difference between the past and history, and the tablets come back as an example."
    ]},
    {h:"The past and history are not the same", body:[
      {lead:"Everything that has ever happened is the past. History is the part of it we can know and explain."},
      "Think about one ordinary day, a thousand years ago, in a busy market town anywhere in the world. Thousands of people woke up, cooked, traded, argued, prayed, sang and fell asleep. Almost none of it was written down. A few objects may survive: a broken pot, a coin, the stones of a wall. Perhaps a tax record lists who paid what.",
      "The **past** is all of those lives and events. It is gone, and it does not change. **History** is our account of the past. People build it today from the traces the past left behind. So history can grow, improve and change, even though the past itself stays fixed.",
      "This is why historians use the word **evidence** so often. Evidence is any trace that helps us answer a question about the past. A letter, a grave, a photograph and a song are all evidence. Without evidence, a story about the past is only a guess.",
      {key:"The past is everything that happened. History is what we can find out about it from evidence, and how we explain it."},
      {ex:"Two friends argue about when their town’s first school opened.\nAmara says 1902, because her grandmother told her so.\nKenji says 1898, because a website says so.\nA historian would ask: what is the evidence? They might check the school’s own records, an old newspaper, a government report or a date carved on the building. If the building says 1898 but the first class list is from 1902, both friends may be partly right: the building may be older than the school.", label:"Example: from a guess to evidence"},
      {h:"What the Vindolanda tablets added"},
      "Before 1973, historians knew Roman Britain mostly from Roman writers far away, from words carved in stone and from objects. The tablets in the opening scene added everyday voices, and excavations have found many more since then.",
      {table:[["Tablet","What it says","What it shows"],["Claudia Severa’s invitation","Come to my birthday party on September 11","Friendships between officers’ wives, and a woman’s own handwriting"],["A letter to a soldier","Socks, two pairs of sandals and two pairs of underpants have been sent","Soldiers far from home depended on packages"],["A military note","It calls the local people *Brittunculi*, “little Britons”, a scornful word that the standard edition translates as “wretched Britons”","How some Roman soldiers saw the people they ruled"]]},
      "None of this was new to the people at Vindolanda. The past did not change in 1973. History did, because new evidence came out of the ground."
    ]},
    {h:"History as inquiry", body:[
      "The English word *history* comes from the ancient Greek word *historia*, which meant “inquiry” or “finding out by asking”. The Greek writer **Herodotus**, who wrote in the 400s BCE, used this word at the start of his book about the wars between Greeks and Persians. He traveled, asked people questions and compared their stories. Sometimes he reported stories he did not believe, and said so.",
      "Many traditions developed careful ways of writing about the past. In China, **Sima Qian** wrote the *Shiji* (*Records of the Grand Historian*) about 2,100 years ago. It covered the history of China up to his own time and used older records kept at court. In North Africa, **Ibn Khaldun** wrote the *Muqaddimah* in 1377. He warned that historians often repeat reports without checking them. He asked them to test each report against what was possible and likely.",
      "In West Africa, **griots** (also called *jeli*) have kept the histories of families and kingdoms in speech and song for centuries. The epic of Sundiata, founder of the Mali Empire in the 1200s, has been passed down this way. People in Pacific islands, and Indigenous peoples in Australia and the Americas, have also kept long histories in speech.",
      {tip:"No single region invented history. Writing about the past, and checking stories about it, began in many places."}
    ]},
    {h:"What historians do", body:[
      "Historians work like careful detectives, but they cannot interview the dead or repeat the past in a laboratory. Their work follows a pattern.",
      {fig:'<svg viewBox="0 0 340 352"><defs><marker id="e2u9-l1-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-lup" x="40" y="8" width="260" height="44" rx="8" stroke-width="2"/><text x="170" y="27" text-anchor="middle">1. Ask a question</text><text class="s" x="170" y="44" text-anchor="middle">Why did the market close?</text><path class="d-ink" d="M170 52 L170 66" stroke-width="2" marker-end="url(#e2u9-l1-ar)"/><rect class="d-sage" x="40" y="70" width="260" height="44" rx="8" stroke-width="2"/><text x="170" y="89" text-anchor="middle">2. Find sources</text><text class="s" x="170" y="106" text-anchor="middle">records, objects, memories</text><path class="d-ink" d="M170 114 L170 128" stroke-width="2" marker-end="url(#e2u9-l1-ar)"/><rect class="d-gold" x="40" y="132" width="260" height="44" rx="8" stroke-width="2"/><text x="170" y="151" text-anchor="middle">3. Question the sources</text><text class="s" x="170" y="168" text-anchor="middle">who made it, when, why?</text><path class="d-ink" d="M170 176 L170 190" stroke-width="2" marker-end="url(#e2u9-l1-ar)"/><rect class="d-rose" x="40" y="194" width="260" height="44" rx="8" stroke-width="2"/><text x="170" y="213" text-anchor="middle">4. Interpret</text><text class="s" x="170" y="230" text-anchor="middle">build an explanation</text><path class="d-ink" d="M170 238 L170 252" stroke-width="2" marker-end="url(#e2u9-l1-ar)"/><rect class="d-soft" x="40" y="256" width="260" height="44" rx="8" stroke-width="2"/><text x="170" y="275" text-anchor="middle">5. Share and be checked</text><text class="s" x="170" y="292" text-anchor="middle">footnotes let others test it</text><path class="d-ink" d="M300 278 L326 278 L326 30 L306 30" stroke-width="2" fill="none" marker-end="url(#e2u9-l1-ar)"/><text class="s" x="170" y="326" text-anchor="middle">New evidence or new questions</text><text class="s" x="170" y="342" text-anchor="middle">start the cycle again</text></svg>', alt:"Five boxes from top to bottom, joined by arrows. Step 1: ask a question, such as why the market closed. Step 2: find sources, such as records, objects and memories. Step 3: question the sources: who made each one, when and why. Step 4: interpret, and build an explanation. Step 5: share the work and be checked, because notes let others test it. An arrow runs from the last box back to the first. New evidence or new questions start the cycle again.", cap:"The historian’s cycle. It never really ends, because new evidence and new questions keep appearing."},
      {ol:[
        "**Ask a question.** Good questions are specific: “Why did this port grow so fast after 1850?” is better than “Tell me about the past.”",
        "**Find sources.** These may be documents in an archive, objects in a museum, interviews, maps or data.",
        "**Question the sources.** Who made each one, when, why and for whom? What does it leave out? Lesson 4 teaches this step.",
        "**Interpret.** Put the evidence together into an explanation. Weigh sources that disagree.",
        "**Share and be checked.** Historians cite their sources in notes, so other people can find the same evidence and test the argument."
      ]},
      "The last step matters most. A good history book tells you where every important claim comes from. That is how history differs from a story someone simply tells you."
    ]},
    {h:"What history is not", body:[
      "People often meet history at school as a list of names and dates to remember. Dates matter, because order matters. But a list of dates is a **chronology**, not an explanation. History asks *why* and *how*, and it argues from evidence.",
      {table:[["History is not…","Because…"],["A list of dates to memorize","Dates are the frame. History explains how and why things happened."],["One fixed, finished story","New evidence and new questions change our accounts (Lesson 10)."],["The same as memory","Memory is what groups remember and celebrate. History tests memory against evidence (Lesson 11)."],["A way to predict the future","History helps us understand patterns and choices. It does not repeat exactly."],["Only about kings and wars","Historians also study farmers, workers, women, children, ideas, disease and the weather."]]},
      {warn:"A popular saying claims that people who don’t learn from history are “doomed to repeat it”. Historians are careful with this idea. Situations are never exactly the same, so lessons from the past need careful thought, not simple copying."}
    ]},
    {h:"Why study history?", body:[
      "There are many reasons, and you don’t need all of them.",
      {list:[
        "**To understand the present.** Today’s borders, languages, cities, religions and inequalities all have histories. You can’t fully understand a news story without some of that background.",
        "**To judge evidence.** A historian asks who made a source and why. You need the same skill to judge a news post or a viral photo. The {{evaluating-sources|Digital Foundations unit on spotting misinformation}} uses them too.",
        "**To meet other lives.** History lets you see how people very different from you thought and lived. Historians call the effort to understand people on their own terms **historical empathy**.",
        "**To take part in public debates.** Arguments about statues, school books, apologies and anniversaries are arguments about history. Knowing how historians work helps you follow them."
      ]},
      {ex:"Priya reads a post: “Our city has always been a fishing town.”\nShe asks three historian’s questions. Always? Since when, and what was there before? Who says so, and how do they know?\nShe finds that the harbor was built in 1890. Before that, the area was farmland. The post is half true: the city has been a fishing town for about 130 years, not “always”.", label:"Example: a historian’s questions in daily life"}
    ]},
    {h:"What this primer covers", body:[
      "This is the third primer in the Social Science Primers track. It comes after Sociology (Units 1–4) and Geography (Units 5–8), and before Economics (Units 13–16), Political Science (Units 17–20) and International Relations (Units 21–24). It has four units.",
      {table:[["Unit","Title","Main questions"],["9 (this unit)","How historians work: sources, evidence and dates","How do we know about the past? How do we read sources, count dates and explain causes? Why do accounts differ?"],["10","Big changes: farming, cities and empires","How did farming, cities, writing and the first empires begin, in many places?"],["11","The modern world: revolutions, industry and global trade","How did the world become connected after 1450? What did revolutions and industry change, and for whom?"],["12","The 20th century and how it shapes today","How did world wars, decolonization and the Cold War shape the world we live in?"]]},
      "This unit is a toolkit. Units 10–12 use its tools on real periods. Each history unit uses examples from Africa, Asia, the Americas, Europe, the Middle East and Oceania. No region is treated as the center of the story.",
      {key:"This primer does not ask you to remember every date. It shows you how historians find out about the past, so you can read any history with a careful eye."}
    ]},
    {h:"Where you’ll see this", body:[
      "The difference between the past and history shows up in your own digital life.",
      {table:[["Where","What it shows"],["**Old photos on your phone**","Each photo usually stores the date and time it was taken. That is evidence, like the date on a letter. But a photo shows only what someone chose to photograph."],["**The Internet Archive’s Wayback Machine**","A service that has saved copies of web pages since the mid-1990s. In 2025 it passed one trillion saved pages. It shows what a website said in the past, even after the page changed."],["**The “View history” tab on Wikipedia**","Changes to an article are saved, with their dates. You can watch an account of the past being written, argued over and corrected."],["**Vindolanda Tablets Online**","A website with photos, texts and translations of many of the tablets from the opening scene."]]},
      "In each case, ask the historian’s question: what is the evidence, and who made it?"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["History is everything that happened.","That is the past. History is what we can know about it from evidence, and how we explain it."],["If something isn’t written down, we can’t know anything about it.","Objects, bones, buildings, landscapes and spoken traditions are evidence too."],["History was invented in ancient Greece.","Careful history began in many places, such as China, North Africa and West Africa."],["Historians agree on one true story.","They agree on many facts but often disagree about explanations. They argue with evidence."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["history","historian","historical-evidence","historical-empathy"]}
    ]}
   ],
   try:[
    {id:"e2u9-l1-x1", after:1, type:"mcq", q:"Which sentence describes the difference between “the past” and “history” as this lesson uses the words?", options:[
      {t:"The past is what happened; history is our evidence-based account of it.", ok:true, why:"Right. The past is fixed and gone. History is built today from the traces it left, so it can grow and change."},
      {t:"The past is recent events; history is events that happened more than 100 years ago.", why:"The difference is not about age. Yesterday is part of the past, and historians write about recent decades too."},
      {t:"They mean exactly the same thing.", why:"In everyday speech people often mix them. Historians separate them because our knowledge of the past is always partial."},
      {t:"History is what really happened; the past is what people remember.", why:"This turns the two words around. What really happened is the past. History is our attempt to know and explain it."}]},
    {id:"e2u9-l1-x2", after:2, type:"match", q:"Match each person or group with what they contributed to history-writing.", pairs:[
      ["Herodotus","Called his work *historia*, “inquiry”, and compared people’s stories","He wrote in the 400s BCE. The English word history comes from the Greek word he used."],
      ["Sima Qian","Wrote the *Records of the Grand Historian* in China, using court records","He worked about 2,100 years ago."],
      ["Ibn Khaldun","Warned historians to test reports instead of repeating them","His *Muqaddimah* dates from 1377."],
      ["Griots (jeli)","Kept the histories of families and kingdoms in West Africa through speech and song","Spoken tradition carried, for example, the epic of Sundiata."]]},
    {id:"e2u9-l1-x3", after:3, type:"order", q:"Put the steps of a historian’s work in the usual order.", items:[
      {t:"Ask a specific question", why:"A clear question tells you which sources to look for."},
      {t:"Find sources", why:"Next, gather documents, objects, interviews or data."},
      {t:"Question each source: who, when, why, for whom", why:"Sources must be checked before you rely on them."},
      {t:"Interpret: build an explanation from the evidence", why:"Only after checking do you put the pieces together."},
      {t:"Share it with notes so others can check", why:"Citations let other people test the argument, which may start the cycle again."}]},
    {id:"e2u9-l1-x4", after:4, type:"sort", q:"Can a historian answer each question with evidence?", buckets:["Yes, with sources","No: it is a prediction or a matter of taste"], items:[
      {t:"Why did the town’s market close in 1880?", b:0, why:"Records, newspapers and maps can show what changed."},
      {t:"Which century had the most beautiful music?", b:1, why:"This is a matter of taste. A historian can describe the music, but “most beautiful” is not a question evidence can settle."},
      {t:"How did families in a port city earn a living around 1700?", b:0, why:"Tax lists, guild records and ship records can answer this."},
      {t:"Will this country still exist in 500 years?", b:1, why:"This is about the future. History studies the past, so it can inform the guess but not answer it."},
      {t:"What did a ruler’s letters say about raising taxes?", b:0, why:"If the letters survive, a historian can read and interpret them."},
      {t:"Which empire was the greatest of all time?", b:1, why:"“Greatest” depends on what you value. Historians can compare size or length of rule, but not settle “greatest”."}]},
    {id:"e2u9-l1-x5", after:4, type:"mcq", q:"Mei’s friend says, “History is finished. We already know what happened, so historians have nothing left to do.” What is the best reply?", options:[
      {t:"The past is fixed, but new evidence and questions keep changing our accounts.", ok:true, why:"Right. Archaeologists find new sites, archives open, and historians ask about people who were left out. All of this changes history."},
      {t:"That’s right. Historians now only repeat what earlier historians wrote, in new words.", why:"Historians publish new research every year, often based on new evidence."},
      {t:"History changes because the past itself keeps changing.", why:"The past does not change. Our knowledge and explanations of it change."},
      {t:"Historians just choose the story they like best.", why:"Historians must support their claims with evidence that others can check."}]},
    {id:"e2u9-l1-x6", after:6, type:"explain", q:"A friend says, “History is just a list of dates to memorize.” Explain to your friend what history really is and how historians work.", size:"3–5 sentences", model:"History is not the past itself but our account of it, built from evidence that survives, such as documents, objects and memories. Dates give the order of events, but historians ask how and why things happened. They start with a question, find sources, check who made each source and why, and then build an explanation. They cite their sources so others can check the argument, and new evidence can change it.", points:["Separates the past from history (an account built from evidence)","Says historians ask how and why, as well as when","Mentions checking sources","Mentions citing sources or that accounts can change with new evidence"]}
   ],
   apply:{intro:"These tasks help you notice history around you. They are private: keep your notes to yourself unless you choose to share them.",
    tasks:[
     {t:"Find a claim about the past near you", how:["Look for one claim about the past near you. It could be a date on a building, a sign in a park, a line on a label (“since 1920”) or a sentence in the news.","Write the claim down exactly.","Ask three questions: How do they know? Who made this claim, and why? What evidence could check it?"], write:"The claim… where I saw it… how they might know… who made it and why… evidence that could check it…"},
     {t:"Look at a history from another tradition", how:["Search a museum or library website for one of these: Sima Qian’s *Shiji*, Ibn Khaldun’s *Muqaddimah*, or the epic of Sundiata.","Read the short description that the museum, library or encyclopedia gives.","Note when it was made, who made it, and what kind of source it is (written, spoken, or both)."], write:"Work… when… who made it… written or spoken… one thing I learned…"}
    ],
    proof:"One claim about the past from your surroundings, with three questions you would ask about it. Notes on one history from a non-European tradition: when, who and what kind of source."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.1 “Developing a Global Perspective”", note:"Read it after this lesson. It explains why the book uses a global view, how maps reflect their makers, and the book’s BCE/CE dates."}],
   sources:[{t:"Hublin, J.-J. et al. (2017), New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens, Nature 546: 289–292", url:"https://doi.org/10.1038/nature22336"},{t:"Spar, I. (2004), The Origins of Writing, Heilbrunn Timeline of Art History, The Metropolitan Museum of Art", url:"https://www.metmuseum.org/essays/the-origins-of-writing"},{t:"Roman Inscriptions of Britain online (2018– ), Tab. Vindol. 291: Birthday invitation of Sulpicia Lepidina (from Bowman & Thomas 1987, Britannia 18; Tab. Vindol. II)", url:"https://romaninscriptionsofbritain.org/inscriptions/TabVindol291"},{t:"Roman Inscriptions of Britain online, Tab. Vindol. 164 (Brittunculi) and Tab. Vindol. 346 (socks, sandals, underpants)", url:"https://romaninscriptionsofbritain.org/inscriptions/TabVindol164"},{t:"McKay, T. (2018), Identifying the Textual Sources of Shi ji, Early China 41: 375–413", url:"https://doi.org/10.1017/eac.2018.10"},{t:"Leezenberg, M. (2024), Ibn Khaldûn, The Muqaddima, 1377, History of Humanities 9(2): 257–263", url:"https://doi.org/10.1086/731851"},{t:"Canós-Donnay, S. (2018), The Empire of Mali, Oxford Research Encyclopedia of African History, Oxford University Press", url:"https://discovery-pp.ucl.ac.uk/10070150/1/Cano%CC%81s-Donnay2018_Mali%20Empire.pdf"},{t:"Harnes, H. B. (2025), What can empirical research tell us about how to develop students’ historical empathy? A scoping review, History Education Research Journal 22(1)", url:"https://doi.org/10.14324/HERJ.22.1.18"},{t:"American Historical Association (2016), History Discipline Core (Tuning Project)", url:"https://www.historians.org/resource/history-discipline-core/"}]
  },
  /* ===================== LESSON 2 · Primary, secondary and tertiary sources ===================== */
  {id:"e2u9-l2", title:"Primary, secondary and tertiary sources", minutes:80,
   hook:{q:"A historian in 1880 wrote a book about ancient Rome. Today, a researcher reads it. What kind of source is that book?", options:["Always a primary source, because it is old","Always a secondary source, because it is about Rome","It depends on the researcher’s question","It is not a source at all"], answer:2, reveal:"**It depends on the question.** For a question about ancient Rome, the 1880 book is a secondary source: it was written long after, from other evidence. For a question about how people in the 1880s thought about Rome, the same book is a primary source. This lesson shows how to tell sources apart, and why the question matters."},
   goals:[
     "Define primary, secondary and tertiary sources, with examples from several regions",
     "Explain why the same source can be primary for one question and secondary for another",
     "Compare the strengths and limits of each kind of source",
     "Follow a trail of citations from a tertiary source back to primary sources"
   ],
   learn:[
    {h:"A sealed room in the desert", body:[
      {lead:"In June 1900, near the town of Dunhuang in western China, a monk named Wang Yuanlu was looking after a group of cave temples. He had made himself their guardian."},
      "The Mogao Caves are Buddhist temples cut into a cliff on the old Silk Roads. Behind a sealed wall in one of them, Wang found a small hidden room. It was packed with scrolls, paintings and printed sheets.",
      "Someone had sealed the room, probably around the year 1000 CE. No one knows for certain when or why. Inside were tens of thousands of documents from about the 400s to the early 1000s CE, in Chinese, Tibetan, Sanskrit and other languages: Buddhist scriptures, government and legal papers, medical texts, star charts, literature, and the oldest dated printed book in the world, the *Diamond Sutra* of 868 CE.",
      "For historians, the room was full of **primary sources**: papers written by monks, traders, officials and students who lived along the Silk Roads. This lesson explains what makes a source primary, secondary or tertiary. The Library Cave, as the room is now called, comes back later in the lesson."
    ]},
    {h:"How close is the source to the event?", body:[
      {lead:"Historians sort sources by one simple question: how close is this source to the thing I want to know about?"},
      "A [[primary-source|primary source]] was made at the time you are studying, or by someone who took part or saw it. Letters, diaries, laws, tax lists, speeches, photographs, tools, coins, buildings and recorded interviews can all be primary sources. A memoir written years later by someone who was there is also primary, though memory can fade.",
      "A [[secondary-source|secondary source]] was made later, by someone who studied primary sources and explained them. Most history books, research articles and films about history are secondary sources.",
      "A [[tertiary-source|tertiary source]] summarizes and organizes many secondary sources. Encyclopedias, textbooks, timelines and handbooks are tertiary. They are a good place to start, but a poor place to stop.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-gold" x="20" y="10" width="300" height="70" rx="10" stroke-width="2"/><text x="170" y="34" text-anchor="middle">The event or time studied</text><text class="s" x="170" y="54" text-anchor="middle">Primary: made then, or by people there</text><text class="s" x="170" y="70" text-anchor="middle">letters, laws, tools, photos, interviews</text><rect class="d-sage" x="40" y="104" width="260" height="70" rx="10" stroke-width="2"/><text x="170" y="128" text-anchor="middle">Secondary</text><text class="s" x="170" y="148" text-anchor="middle">later studies of primary sources</text><text class="s" x="170" y="164" text-anchor="middle">history books, articles</text><rect class="d-lup" x="60" y="198" width="220" height="70" rx="10" stroke-width="2"/><text x="170" y="222" text-anchor="middle">Tertiary</text><text class="s" x="170" y="242" text-anchor="middle">summaries of secondary sources</text><text class="s" x="170" y="258" text-anchor="middle">encyclopedias, textbooks</text><path class="d-ink" d="M170 80 L170 104 M170 174 L170 198" stroke-width="2"/><text class="s" x="170" y="290" text-anchor="middle">Each step is further from the event</text></svg>', alt:"Three boxes stacked from top to bottom, each narrower than the one above. Top: the event or time studied, with primary sources made then or by people there, such as letters, laws, tools, photos and interviews. Middle: secondary sources, later studies of primary sources, such as history books and articles. Bottom: tertiary sources, summaries of secondary sources, such as encyclopedias and textbooks. A note says each step is further from the event.", cap:"Three distances from the event. Each step down is further away, and usually easier to read."},
      {key:"Primary sources come from the time or the people studied. Secondary sources study them later. Tertiary sources summarize the secondary ones."}
    ]},
    {h:"One event, many sources", body:[
      "In 1519 Spanish soldiers led by Hernán Cortés arrived in Tenochtitlan, the capital of the Mexica (often called the Aztecs). By 1521 the city had fallen. Here are some sources a historian could use.",
      {table:[["Source","When it was made","Kind"],["Letters Cortés wrote to the Spanish king","1519–1526, during and just after the events","Primary"],["Book 12 of the *Florentine Codex*, accounts by Nahua elders gathered by the friar Bernardino de Sahagún","Collected over the following decades, in Nahuatl and Spanish","Primary (a later account by the conquered side)"],["A modern historian’s book on the fall of Tenochtitlan","2000s","Secondary"],["An encyclopedia article on the Aztec Empire","Today","Tertiary"]]},
      "Notice two things. First, the two primary sources come from opposite sides. Cortés wrote to win the king’s support for what he had done. The Nahua elders remembered the destruction of their city. A historian needs both. Lesson 9 returns to this.",
      "Second, the *Florentine Codex* was gathered years after the events. It is still a primary source, because it records the memories of people from the community that lived through them. “Primary” means close to the people or time studied. It does not always mean “written on the same day”.",
      {ex:"Question: How did the Mexica describe the arrival of the Spanish?\nBest primary source: Book 12 of the *Florentine Codex*, because it records Nahua voices.\nUseful secondary source: a modern study that compares the Codex with Spanish accounts.\nGood starting point: an encyclopedia article, to learn names and dates first.\nWeak choice: Cortés’s letters alone, because they show only one side’s view.", label:"Example: choosing sources for a question"}
    ]},
    {h:"It depends on the question", body:[
      "Kinds of source are not fixed labels. They depend on what you are asking.",
      "Take the hook’s example again. A book written in 1880 about ancient Rome is a **secondary** source about Rome. It is a **primary** source about Europe in the 1880s, because it shows what educated people then believed and valued. Historians of ideas read old textbooks for exactly this reason.",
      {ex:"A school textbook from 1960 describes a country’s independence.\nQuestion A: What happened at independence? The textbook is tertiary (it summarizes others).\nQuestion B: What were children taught about independence in 1960? The textbook is primary evidence of what schools taught then.", label:"Example: same object, two questions"},
      {tip:"Before you label a source, write down your question. The label comes from how the source relates to that question."}
    ]},
    {h:"Strengths and limits of each kind", body:[
      "No kind of source is always better. Each has jobs it does well.",
      {table:[["Kind","Strengths","Limits"],["Primary","Closest to the time; shows what people saw, said and did; can be checked directly","Shows one view; may be incomplete, biased or hard to read; needs context"],["Secondary","Puts many sources together; explains the setting and the causes; usually checked by experts","Is one historian’s interpretation; may be out of date"],["Tertiary","Quick overview; names, dates and links to more reading","Simplifies; may repeat errors; rarely shows its evidence in detail"]]},
      {warn:"“Primary” does not mean “true”. A primary source shows what someone said or recorded. That person may have been mistaken, may have lied, or may have seen only part of the event. Primary sources must be questioned, as Lesson 4 shows."},
      "Secondary sources written by trained historians usually go through [[peer-review|peer review]] or careful editing. That makes them a good guide to what experts think. Even so, two good historians can read the same primary sources and disagree. Lesson 10 explains why."
    ]},
    {h:"Where to find each kind", body:[
      "**Primary sources** are kept in archives, libraries and museums. A [[historical-archive|historical archive]] is a place, or an organization, that keeps original records so people can study them. Many national archives and libraries now put scans online. UNESCO’s *Memory of the World* program lists documents of special importance from every region.",
      {h:"One cave, many archives"},
      "The Library Cave from the opening scene shows why primary sources can be hard to reach. Wang Yuanlu sold large parts of the collection to foreign expeditions. In 1907 the British archaeologist Aurel Stein bought large parts of the collection from him. In 1908 the French scholar Paul Pelliot bought large parts as well. Today the documents are spread across several countries.",
      {table:[["Where many of the documents are now","How they got there"],["British Library, London","Bought by Aurel Stein in 1907 and on a later trip"],["National Library of France, Paris","Bought by Paul Pelliot"],["National Library of China, Beijing","Most of the Chinese manuscripts that were left, packed and sent to Beijing in 1910"],["Collections in Russia and Japan","Acquired by Russian and Japanese expeditions in the 1910s, including manuscripts still left in the cave"]]},
      "Many people in China see the removals as a great loss, and some scholars call them plunder. Today the **International Dunhuang Project** is putting photos of the documents from all these collections online, free for anyone to see. A reader anywhere can now see them side by side.",
      "**Secondary sources** are history books and journal articles. University libraries and free services such as Google Scholar help you find them. Research Skills explains how to {{evaluating-scholarly-sources|judge scholarly sources}}.",
      "**Tertiary sources** are everywhere: in books, on websites and on museum labels. Start with them, then follow the sources they list.",
      {ex:"Lucía reads an encyclopedia article about the Mali Empire (tertiary).\nAt the bottom, it cites a book by a historian (secondary).\nThat book’s notes cite the account of the traveler Ibn Battuta, who visited Mali in the 1350s (primary).\nLucía now knows the source of a famous claim, and can read a translation of Ibn Battuta herself.", label:"Example: follow the footnotes"},
      "This habit, sometimes called **following the footnotes**, is one of the most useful skills in this unit. It also works for news stories: trace a claim back to its first source."
    ]},
    {h:"Sources being made today", body:[
      "Primary sources can be new as well as old. Every day, people make the primary sources of the future: messages, photos, videos, posts, receipts, official notices and news reports.",
      "Historians of the future will face new problems with them. Digital files can be lost when a website closes or a format can no longer be opened. Many posts are deleted. At the same time, there is far more material than anyone can read. Libraries and archives in many countries now collect websites and digital records, so that some of today’s evidence survives.",
      {ex:"A town floods in 2024. Which sources might a historian in 2100 use?\nPrimary: residents’ photos and messages, the city council’s emergency notices, weather service data, news reports from that week.\nSecondary: a study written in 2030 that compares the flood with earlier ones.\nTertiary: an encyclopedia entry on floods in the region.\nRisk: if nobody saves the photos and notices, the future historian may have only the official reports, and so only one side of the story.", label:"Example: tomorrow’s primary sources"},
      {tip:"When you save an important document or photo, add the date and a short note about what it shows. You are helping a future historian."}
    ]},
    {h:"Where you’ll see this", body:[
      "Primary, secondary and tertiary sources are all around you online.",
      {table:[["Where","Kind of source","Tip"],["**A video filmed by someone at an event**","Primary","Ask who filmed it, and what is outside the frame."],["**A documentary or long article made later from many sources**","Secondary","Look for the primary sources it quotes or links to."],["**A Wikipedia article, or an AI chatbot’s summary**","Tertiary","Use it to start. Then follow its references to the sources it summarizes."],["**Digitized archives, such as the International Dunhuang Project**","Primary sources, online","Free photos of real documents, with notes on where each one is kept."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Primary sources are always true.","They show what someone recorded. They can be wrong, one-sided or false."],["Old means primary.","An old book can be secondary or tertiary for one question and primary for another."],["Secondary sources are second-rate.","They bring many primary sources together. Good history needs both kinds."],["A source is primary only if it was written on the day of the event.","Later accounts by people who were there, such as memoirs or collected memories, are also primary."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["primary-source","secondary-source","tertiary-source","historical-archive"]}
    ]}
   ],
   try:[
    {id:"e2u9-l2-x1", after:1, type:"sort", q:"A historian asks: “What was daily life like on a sugar estate in the Caribbean in the 1700s?” Sort each source.", buckets:["Primary","Secondary","Tertiary"], items:[
      {t:"The estate’s account book from 1760, listing supplies and workers", b:0, why:"Made at the time by people who ran the estate."},
      {t:"A 2015 journal article that compares account books from twenty estates", b:1, why:"A later study that analyzes primary sources."},
      {t:"An online encyclopedia entry on Caribbean sugar", b:2, why:"A summary of secondary work."},
      {t:"A memoir published in 1789 by a man who had been enslaved in the Caribbean", b:0, why:"A first-person account by someone who lived through that time."},
      {t:"A university textbook chapter on the Atlantic economy", b:2, why:"Textbooks summarize many studies for students."},
      {t:"A historian’s book on resistance by enslaved people on the island", b:1, why:"A later interpretation built from primary sources."}]},
    {id:"e2u9-l2-x2", after:2, type:"mcq", q:"Why is Book 12 of the *Florentine Codex* called a primary source, even though it was gathered years after 1521?", options:[
      {t:"It records the memories of people who lived through the events.", ok:true, why:"Right. “Primary” means close to the people or time studied, not always written on the same day."},
      {t:"It was written by Cortés himself.", why:"Cortés wrote letters to the king. The Codex records Nahua accounts, gathered by Sahagún."},
      {t:"Every source written in Nahuatl is primary.", why:"Language does not decide the kind. A modern history written in Nahuatl would be secondary."},
      {t:"It is primary because it is kept in a famous library.", why:"Where a source is kept does not decide its kind."}]},
    {id:"e2u9-l2-x3", after:3, type:"mcq", q:"Kenji studies what children in his country were taught about a 1950s war. He finds a 1965 school history textbook. For **his** question, what kind of source is it?", options:[
      {t:"Tertiary, because all textbooks are tertiary", why:"For a question about the war, yes. But Kenji asks what children were taught, so the label changes."},
      {t:"Primary, because it shows what schools taught at the time", ok:true, why:"Right. The textbook is direct evidence of what pupils read in 1965."},
      {t:"Secondary, because it was written after the war", why:"It was written after the war, but Kenji’s question is about teaching in the 1960s, not the war itself."},
      {t:"Not useful, because textbooks simplify", why:"The simplifications are part of what Kenji wants to study."}]},
    {id:"e2u9-l2-x4", after:4, type:"match", q:"Match each source with its main strength.", pairs:[
      ["A soldier’s letter home in 1916","Shows what one person saw and felt at the time","Primary sources give direct views from the time."],
      ["A historian’s book using 300 soldiers’ letters","Puts many views together and explains the pattern","Secondary sources combine and interpret."],
      ["An encyclopedia entry on the war","Gives a quick overview with names and dates","Tertiary sources are fast starting points."],
      ["The army’s official casualty lists","Gives numbers recorded at the time by the institution","Official records are primary, though they show the institution’s view."]]},
    {id:"e2u9-l2-x5", after:4, type:"mcq", q:"A student writes: “This diary is a primary source, so everything in it is true.” What is the problem?", options:[
      {t:"Diaries are secondary sources, not primary ones.", why:"A diary written at the time is a classic primary source. The problem is elsewhere."},
      {t:"Primary means close to the time, not accurate; the diarist may be wrong.", ok:true, why:"Right. Every primary source still has to be questioned."},
      {t:"Only official records can be trusted.", why:"Official records also have authors with purposes. No kind of source is automatically true."},
      {t:"Nothing: primary sources are always reliable, because their writers were there.", why:"Primary sources can contain mistakes, lies or a narrow view."}]},
    {id:"e2u9-l2-x6", after:5, type:"order", q:"Fatima wants to trace a claim back to its first source. Put her steps in order.", items:[
      {t:"Read an encyclopedia article to learn the main names and dates", why:"A tertiary source is a fast starting point."},
      {t:"Look at the article’s references and choose a historian’s book", why:"Next, move to the secondary source it cites."},
      {t:"Check the book’s notes to see which documents it used", why:"The notes point to the primary evidence."},
      {t:"Find and read the primary document itself", why:"Now she can judge the claim against the original."}]},
    {id:"e2u9-l2-x7", after:6, type:"explain", q:"Explain why the same old book can be a primary source for one historian and a secondary source for another. Use an example.", size:"3–4 sentences", model:"Whether a source is primary or secondary depends on the question you ask. A book written in 1880 about ancient Rome is secondary for a question about Rome, because it was written long afterwards from other evidence. But for a question about how people in the 1880s thought about Rome, the same book is primary, because it comes from that time and shows their ideas. So you should write your question first and then label the source.", points:["Says the label depends on the question","Gives an example of one source with two questions","Explains why it is secondary for one question","Explains why it is primary for the other"]}
   ],
   apply:{intro:"These tasks use free online collections. You don’t need an account.",
    tasks:[
     {t:"Find one primary source online", how:["Open the website of a national archive, national library or large museum (your own country’s or another’s). Many have a section called “collections” or “digital collections”.","Choose one item made at least 100 years ago: a letter, map, photo, poster, law or object.","Note what it is, when it was made and who made it. Say why it counts as a primary source."], write:"Item… collection and website… date… maker… why it is primary…"},
     {t:"Follow the footnotes", how:["Choose a short article on any part of the past that you like, in an online reference site.","Find one specific claim in it, for example a date or a number.","Look at the references. Find which secondary source the claim comes from. If you can, find which primary source that secondary source used."], write:"The claim… where I read it… the book or article it cites… the first source behind that (if found)… what I noticed…"}
    ],
    proof:"One primary source with its date, maker and the reason it is primary. One claim traced from an encyclopedia back toward its first source."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.2 “Primary Sources”", note:"Read it after this lesson. Its “Dueling Voices” box compares Spanish and Aztec accounts of the same massacre in 1520."}],
   sources:[{t:"Kordas, A., Lynch, R. J., Nelson, B. and Tatlock, J. (2023), World History Volume 1, to 1500, section 1.2 Primary Sources, OpenStax (Rice University)", url:"https://openstax.org/books/world-history-volume-1/pages/1-2-primary-sources"},{t:"Terzi, P. and Whitfield, S. (2024), Reconstructing a Medieval Library? The Contents of the Manuscript Bundles in the Dunhuang Library Cave, Silk Roads Archaeology and Heritage 1(1): 56–76", url:"https://doi.org/10.5334/srah.8"},{t:"Doumy, M. (2025), Wang Yuanlu, the first ‘curator’ of the Stein collection’s Dunhuang corpus, Journal of the Royal Asiatic Society 35(4): 821–845", url:"https://doi.org/10.1017/S1356186325000161"},{t:"Xu Hao and Zhang Yongquan (2021), A Study on Reconstructing Dunhuang Manuscripts of the Mahāprajñāpāramitā-sūtra, Journal of Zhejiang University (Humanities and Social Sciences) 51(5): 20–41", url:"https://www.zjujournals.com/soc/EN/Y2021/V51/I5/20"},{t:"Whitfield, S. (2015), International Dunhuang Project, Encyclopædia Iranica", url:"https://www.iranicaonline.org/articles/international-dunhuang-project/"},{t:"International Dunhuang Programme, British Library: Buddhist texts: the Diamond Sutra", url:"https://idp.bl.uk/exhibition/buddhism-on-the-silk-roads/articles/buddhism-on-the-ground/buddhist-texts-the-diamond-sutra"},{t:"Richter, K. N., Houtrouw, A. M. and Fitzgerald, J. (2020), Competing Narratives on the Conquest of Mexico and the Fall of the Aztec Empire, Getty Research Institute", url:"https://www.getty.edu/news/competing-narratives-about-the-conquest-of-mexico-and-the-fall-of-the-aztec-empire"},{t:"Levtzion, N. (1963), The Thirteenth- and Fourteenth-Century Kings of Mali, Journal of African History 4(3): 341–353", url:"https://doi.org/10.1017/S002185370000428X"}]
  },
  /* ===================== LESSON 3 · Kinds of evidence ===================== */
  {id:"e2u9-l3", title:"Kinds of evidence: words, objects, voices, images and numbers", minutes:85,
   hook:{q:"The Inca state in the Andes counted people, goods and taxes across a huge empire in the 1400s and 1500s. What did its officials use to keep these records?", options:["Clay tablets marked with a reed","Knotted strings called khipu","Ink on paper books","Notches cut into wooden sticks only"], answer:1, reveal:"**Knotted strings called khipu.** Officials tied knots in colored cords. The type and position of each knot recorded a number, much like our place-value system. Scholars can read many of the numbers today. Whether khipu also recorded words and stories is still debated. Evidence of the past comes in many forms, and this lesson tours the main ones."},
   goals:[
     "Name the main kinds of evidence: written records, objects, spoken memory, images and numbers",
     "Explain what each kind can and cannot tell us",
     "Tell oral history from oral tradition",
     "Show how historians combine different kinds of evidence to check a claim"
   ],
   learn:[
    {h:"A tsunami with no earthquake", body:[
      {lead:"In late January 1700, a tsunami struck villages and towns on the Pacific coast of Japan. No one there had felt an earthquake."},
      "Samurai officials, merchants and villagers wrote down what the waves did: flooding and damage to houses and fields. Some noted that no earthquake had been felt, and wondered what had set off the waves. Because there was no shaking first, scientists later called it the “orphan tsunami”, a wave without a parent earthquake.",
      "Nearly 300 years later, researchers found its parent on the other side of the Pacific. In 1996 the Japanese seismologist Kenji Satake and his colleagues used the Japanese records to show that a huge earthquake had struck the Cascadia coast of North America, today’s British Columbia, Washington, Oregon and northern California. They dated it to about 9 p.m. on January 26, 1700, local time.",
      "No one on that coast had written it down. But the earthquake left other kinds of evidence: sunken marshes, dead forests and the spoken histories of the Indigenous nations who lived there. This lesson explains these kinds of evidence, and the earthquake of 1700 comes back to show how they fit together."
    ]},
    {h:"Written records", body:[
      {lead:"Most people picture history as old documents. Writing is one important kind of evidence among several."},
      "Written records include letters, diaries, laws, court cases, tax lists, chronicles, newspapers and religious texts. They also include **inscriptions**: words carved into stone or metal. In South Asia, the emperor Ashoka had his edicts carved on rocks and pillars in the 200s BCE. In England, King William I ordered a great survey of land and property in 1086, now called the *Domesday Book*.",
      "Written records are rich. They can give names, dates, numbers, opinions and arguments. But they have two big limits.",
      {list:[
        "**Who could write?** For most of history, only a small group could read and write: officials, priests, scholars and merchants. So written records mostly show their world and their views.",
        "**Why was it written?** Governments wrote to tax and control. Rulers wrote to look strong. Few people wrote to describe ordinary life, because it seemed too normal to record."
      ]},
      {key:"Written records are powerful but partial. They mostly show the views of the people who could write and had reasons to."}
    ]},
    {h:"Objects and archaeology", body:[
      "[[archaeology|Archaeology]] studies the human past through the physical things people left behind. An [[artifact]] is any object made or changed by people: a tool, a pot, a coin, a bead. Buildings, graves, roads, fields and rubbish heaps are evidence too. Together they are a group’s [[material-culture|material culture]].",
      "Objects can speak about people who never wrote. Bones show what people ate, how tall they grew and which diseases they had. Seeds and pollen show which crops they farmed. Objects from far away show trade.",
      {ex:"At Great Zimbabwe, a stone city in southern Africa built between about 1100 and 1450 CE, archaeologists found glass beads and pottery from far across the Indian Ocean.\nNo written record from the city itself survives.\nThe objects show that its people were linked, through traders on the east African coast, to a trading world that reached Persia and China.", label:"Example: objects without words"},
      "Objects have limits too. Most things made of wood, cloth, leather or food rot away. Stone, metal, pottery and bone survive much better. So the surviving record favors some materials, and the people who used them. Objects also cannot tell us what people believed or felt without careful interpretation."
    ]},
    {h:"Voices: oral history and oral tradition", body:[
      "Speech is the oldest way of keeping the past. Historians separate two kinds of spoken evidence.",
      {list:[
        "[[oral-history|Oral history]] is a method: a researcher records interviews with people about events they lived through. From 1936 to 1938, a US government project, the Federal Writers’ Project, recorded more than 2,300 accounts of slavery. The speakers had been enslaved themselves. Projects in many countries have also recorded people who lived through wars, people who moved country, factory workers and farmers.",
        "[[oral-tradition|Oral tradition]] is knowledge handed down by speech for many generations, often by trained keepers. The griots of West Africa are one example. Others are family lines recited in Pacific societies, and histories kept by Indigenous nations."
      ]},
      "Spoken evidence brings in people who rarely appear in written records. It also shows how people felt and what they thought mattered.",
      "Its limits are different from those of writing. Memory changes over time. Interviewers shape answers by the questions they ask. The Library of Congress notes that the 1930s interviews were edited before publication, so readers should know who recorded and changed them. Oral traditions can shift as they are retold, especially when a story supports a family’s or ruler’s claim. Historians compare spoken evidence with other sources, as they do with written evidence.",
      {tip:"Oral evidence is not “less true” than writing. Both are made by people with memories and purposes. Both need the same careful questions."}
    ]},
    {h:"Images and maps", body:[
      "Paintings, carvings, drawings, photographs, films and maps are evidence too. They show clothes, buildings, tools and landscapes that words may not describe.",
      "But images are made by someone, for someone. The Bayeux Tapestry, an embroidery about 70 meters long, tells the story of the Norman conquest of England in 1066. It was made for the Norman side, the winners. Photographs can be posed, cropped or edited. A map shows what its maker knew and cared about. Many old maps put the maker’s own land at the center and made it look large.",
      {ex:"A photo from 1890 shows a clean, orderly classroom with smiling pupils.\nQuestions: Who took it, and why? Was it for a government report showing off new schools? Were the pupils told to sit still and smile? What is outside the frame?\nThe photo is real evidence, but of what the photographer chose to show.", label:"Example: reading a photo"}
    ]},
    {h:"Numbers and data", body:[
      "Some evidence comes as numbers: censuses, birth and death registers, prices, wages, harvests, ship records and weather logs. Historians who count are doing **quantitative history**.",
      "Data can show patterns that no single letter shows. Parish registers in many countries record baptisms, marriages and burials. When burials jump in one year, a historian looks for an epidemic, a famine or a war. In Unit 11 you will meet a large database of voyages of the Atlantic slave trade, built by historians from thousands of ship records.",
      "Numbers have authors too. Officials counted what mattered to them. Some people avoided being counted, for example to escape taxes. Records that were lost or destroyed leave gaps. Think of [[survivorship-bias|survivorship bias]]: you can only count the records that survived."
    ]},
    {h:"Putting evidence together", body:[
      "The strongest history uses several kinds of evidence that point the same way. Checking one source against others is called [[corroboration]]. Research Skills calls the same idea [[triangulation]].",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-gold" x="95" y="135" width="150" height="56" rx="10" stroke-width="2"/><text x="170" y="158" text-anchor="middle">Was there a</text><text x="170" y="176" text-anchor="middle">flood in 1850?</text><rect class="d-lup" x="10" y="10" width="150" height="56" rx="8" stroke-width="2"/><text x="85" y="33" text-anchor="middle">Written</text><text class="s" x="85" y="51" text-anchor="middle">newspaper report</text><rect class="d-sage" x="180" y="10" width="150" height="56" rx="8" stroke-width="2"/><text x="255" y="33" text-anchor="middle">Data</text><text class="s" x="255" y="51" text-anchor="middle">burials jump in register</text><rect class="d-rose" x="10" y="264" width="150" height="56" rx="8" stroke-width="2"/><text x="85" y="287" text-anchor="middle">Object</text><text class="s" x="85" y="305" text-anchor="middle">flood mark on bridge</text><rect class="d-soft" x="180" y="264" width="150" height="56" rx="8" stroke-width="2"/><text x="255" y="287" text-anchor="middle">Voice</text><text class="s" x="255" y="305" text-anchor="middle">story told by elders</text><rect class="d-panel" x="10" y="137" width="74" height="52" rx="8" stroke-width="2"/><text x="47" y="160" text-anchor="middle">Image</text><text class="s" x="47" y="178" text-anchor="middle">a sketch</text><rect class="d-panel" x="256" y="137" width="74" height="52" rx="8" stroke-width="2"/><text x="293" y="160" text-anchor="middle">Earth</text><text class="s" x="293" y="178" text-anchor="middle">silt layer</text><path class="d-ink" d="M110 66 L140 135 M230 66 L200 135 M110 264 L140 191 M230 264 L200 191 M84 163 L95 163 M256 163 L245 163" stroke-width="2"/></svg>', alt:"A question in the middle: was there a flood in 1850? Six kinds of evidence are joined to it by lines. Written: a newspaper report. Data: burials jump in the church register. Object: a flood mark on a bridge. Voice: a story told by elders. Image: a sketch. Earth: a layer of silt.", cap:"When separate kinds of evidence agree, a claim becomes much stronger."},
      {ex:"Question: Was there a great flood in a river town in 1850?\n1. A newspaper from June 1850 reports a flood. (written)\n2. The parish register shows three times the usual number of burials that summer. (data)\n3. A line carved on the old bridge reads “High water 1850”. (object)\n4. Elders repeat a story about “the year the river came into the church”. (voice)\n5. Archaeologists find a thick layer of river silt in the soil, dated to that period. (environmental evidence)\nEach source alone could be wrong. Five independent sources that agree make the flood very likely.", label:"Example: five kinds of evidence, one question"},
      {h:"Four kinds of evidence, one earthquake"},
      "The Cascadia earthquake from the opening scene is a real case of the same method. Researchers from several fields put four kinds of evidence together.",
      {table:[["Kind of evidence","What researchers found","What it shows"],["Landscape and soil","Along the coast, geologists found layers of soil and sand that show the land had suddenly sunk","The coast dropped in a great earthquake, and a tsunami followed"],["Tree rings","Dead “ghost forests” of red cedar still stand in coastal marshes. Their last rings show that the trees died between the growing seasons of 1699 and 1700","The land sank, and salt water killed the trees, in that winter"],["Written records","Japanese records of the orphan tsunami of January 1700","The exact day, and a size of about magnitude 9"],["Voices","Oral traditions of Indigenous nations on the coast tell of great shaking and flooding. A Huu-ay-aht story from Pachena Bay tells of an earthquake at night, quickly followed by a tsunami","People there lived through it and remembered it"]]},
      "No single source settles the question. Together, the soil, the trees, the Japanese records and the oral traditions point to one event on one night.",
      {key:"Different kinds of evidence have different blind spots. Used together, they cover more of the past and check one another."}
    ]},
    {h:"Words and names as evidence", body:[
      "Language itself can be evidence. Place names often keep traces of the people who named them, long after those people are gone.",
      "In northern and eastern England, many town names end in *-by* or *-thorpe*. These endings come from Old Norse, the language of Scandinavian settlers who arrived from the 800s CE. Historians use the map of these names, together with archaeology and written records, to see where Norse speakers settled.",
      "Words borrowed between languages also show contact. A language that borrows many words for trade goods or crops from another language suggests trade or migration between the two groups. Like all evidence, names and words need checking: a name can be given long after an event, or changed by later speakers."
    ]},
    {h:"Where you’ll see this", body:[
      "Every kind of evidence in this lesson is also made today, often on your phone.",
      {table:[["Kind","In daily life"],["Written","Messages, emails and posts: rich, but they show what the writer chose to say"],["Images","Photos and videos, which also store the date, the time and sometimes the place"],["Voices","Recorded interviews. The StoryCorps app is made for recording conversations between people"],["Numbers","Step counts, bank records and online maps of data, such as earthquake maps built from reports by the public"],["Names","Place names on online maps, which can keep traces of older languages, like the *-by* endings in England"]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Only written documents count as real evidence.","Objects, bones, images, data and spoken memory are evidence too."],["Spoken memory is always less reliable than writing.","Both are made by people with purposes. Both must be checked."],["Photos show exactly what happened.","Photos show what the photographer chose, and can be posed or edited."],["Numbers are neutral facts.","Someone decided what to count, how and why, and some records are lost."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["archaeology","artifact","oral-history","oral-tradition","corroboration"]}
    ]}
   ],
   try:[
    {id:"e2u9-l3-x1", after:2, type:"sort", q:"Sort each piece of evidence by its kind.", buckets:["Written","Object or archaeology","Spoken","Image or map"], items:[
      {t:"A tax list from a city in 1620", b:0, why:"A written administrative record."},
      {t:"A cooking pot found in a grave", b:1, why:"A physical object, an artifact."},
      {t:"A recorded interview with a retired miner", b:2, why:"Spoken evidence: oral history."},
      {t:"A painted scroll showing a busy river port", b:3, why:"An image. It shows what the painter chose to include."},
      {t:"A genealogy recited by a trained keeper over generations", b:2, why:"Spoken evidence: oral tradition."},
      {t:"A stone wall with a carved date", b:1, why:"A structure is physical evidence. (The carved date is also an inscription, a written element.)"},
      {t:"A sailor’s chart of a coastline from 1700", b:3, why:"A map: it shows what its maker knew and cared about."}]},
    {id:"e2u9-l3-x2", after:2, type:"mcq", q:"Why do written records from before about 1800 mostly show the views of officials, priests, scholars and merchants?", options:[
      {t:"These were the main groups who could write and had reasons to keep records.", ok:true, why:"Right. Literacy was limited, and records were usually made for taxes, law, religion or trade."},
      {t:"Other people had no opinions worth recording.", why:"Everyone had views. They were rarely written down because few people could write."},
      {t:"All records written by other people were destroyed on purpose by later governments.", why:"Some records were destroyed, but the main reason is who could write in the first place."},
      {t:"Historians choose to read only official records.", why:"Historians search hard for other voices. The problem is what was written and kept."}]},
    {id:"e2u9-l3-x3", after:3, type:"mcq", q:"Sione’s aunt recites the names of her family’s ancestors over ten generations, as her own elders taught her. What kind of evidence is this?", options:[
      {t:"Oral history, because it is spoken", why:"Oral history is a recorded interview about the speaker’s own life. This knowledge was passed down through generations."},
      {t:"Oral tradition", ok:true, why:"Right. Knowledge passed down by speech over many generations is oral tradition."},
      {t:"A secondary source", why:"It is spoken knowledge kept within the community, not a later study by a historian."},
      {t:"Not evidence, because it was never written", why:"Spoken tradition is real evidence. Historians compare it with other sources, as they do with writing."}]},
    {id:"e2u9-l3-x4", after:4, type:"spot", q:"A student wrote this paragraph about evidence. Tap the claims that are **wrong**.", ask:"wrong claims", parts:[
      "Historians use many kinds of evidence. ",
      {t:"Objects made of wood and cloth survive as well as stone.", flag:true, why:"Wood, cloth and leather usually rot. Stone, metal, pottery and bone survive much better."},
      " ",
      {t:"Bones can show what people ate and which diseases they had.", flag:false, why:"Correct: diet and disease leave traces in bones."},
      " ",
      {t:"A photograph always shows exactly what happened.", flag:true, why:"Photos can be posed, cropped or edited, and they show only what the photographer chose."},
      " ",
      {t:"Maps can show what their makers knew and cared about.", flag:false, why:"Correct: a map reflects its maker’s knowledge and view."},
      " ",
      {t:"Census numbers are neutral facts that nobody shaped.", flag:true, why:"Officials chose what to count, and some people avoided being counted."}]},
    {id:"e2u9-l3-x5", after:5, type:"mcq", q:"A historian finds that a town’s burial register shows four times the usual number of burials in 1832. What is the best next step?", options:[
      {t:"Conclude that a war must have taken place in or near the town in 1832", why:"Many things raise deaths: epidemics, famine, floods or war. The register alone can’t say which."},
      {t:"Look for other sources, such as letters or newspapers, to explain it", ok:true, why:"Right. The data show a pattern. Other sources can show the cause."},
      {t:"Ignore it, because registers are often wrong", why:"Registers can have gaps, but a fourfold jump is a strong signal worth checking."},
      {t:"Assume the clerk made a counting mistake", why:"That is possible but unlikely for such a big change. Check other sources first."}]},
    {id:"e2u9-l3-x6", after:6, type:"match", q:"Match each kind of evidence with a typical blind spot.", pairs:[
      ["Written records","Mostly show people who could write","Literacy was limited for most of history."],
      ["Objects","Materials like cloth and wood rarely survive","The record favors stone, metal, pottery and bone."],
      ["Oral evidence","Memories change and interviewers shape answers","Spoken accounts need checking like any other source."],
      ["Data","Only what someone chose to count, and what survived","Numbers have authors and gaps."]]},
    {id:"e2u9-l3-x7", after:6, type:"explain", q:"Explain why historians try to use several different kinds of evidence to answer one question. Use an example.", size:"3–5 sentences", model:"Each kind of evidence has its own blind spots. Written records mostly show people who could write. Objects made of cloth or wood rarely survive, and memories change. When independent kinds of evidence agree, the claim becomes much stronger. Take a newspaper report, a jump in burials in a register and a flood mark on a bridge. Together they make a flood in 1850 very likely, even if one source alone might be wrong.", points:["Says each kind of evidence has limits or blind spots","Explains corroboration: independent sources that agree","Gives an example with at least two kinds of evidence"]}
   ],
   apply:{intro:"These tasks help you see evidence of the past around you. They are harmless and free.",
    tasks:[
     {t:"Find three kinds of evidence about one place", how:["Choose one old place you can visit or look up online: a building, a bridge, a market, a temple, a station.","Find three kinds of evidence about it. For example: a date carved on it, an old photo or postcard, a news story, a museum page or a map.","For each, note what it tells you and what it cannot tell you."], write:"Place… Evidence 1 (kind)… tells me… can’t tell me… Evidence 2… Evidence 3…"},
     {t:"Listen to an oral history", how:["Find a free oral history collection online. Many national libraries, universities and museums have them.","Listen to or read one short interview.","Note who was interviewed, who asked the questions, when, and one thing the speaker remembered that you could check in another source."], write:"Collection… speaker… interviewer… date… one memory… how I could check it…"}
    ],
    proof:"Three kinds of evidence about one place, each with what it shows and what it misses. Notes on one oral history interview and how you could check one memory."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.2 “Primary Sources” (parts “Learning to Evaluate Documents and Images” and “Textual Sources: The Importance of Language”)", note:"Read it after this lesson. It discusses images such as the Hagia Sophia and how to read texts, statues and artifacts."}],
   sources:[{t:"Satake, K., Shimazaki, K., Tsuji, Y. and Ueda, K. (1996), Time and size of a giant earthquake in Cascadia inferred from Japanese tsunami records of January 1700, Nature 379: 246–249", url:"https://doi.org/10.1038/379246a0"},{t:"Atwater, B. F. et al. (2015), The Orphan Tsunami of 1700: Japanese Clues to a Parent Earthquake in North America, 2nd ed., U.S. Geological Survey Professional Paper 1707", url:"https://pubs.usgs.gov/publication/pp1707"},{t:"Ludwin, R. S. et al. (2005), Dating the 1700 Cascadia earthquake: great coastal earthquakes in native stories, Seismological Research Letters 76(2): 140–148", url:"https://kamome.humboldt.edu/sites/default/files/ludwin_native_stories_cascadia.pdf"},{t:"Yamaguchi, D. K., Atwater, B. F. et al. (1997), Tree-ring dating the 1700 Cascadia earthquake, Nature 389: 922–923; and Atwater, B. F. (1987), Evidence for great Holocene earthquakes along the outer coast of Washington State, Science 236: 942–944 (doi:10.1126/science.236.4804.942)", url:"https://doi.org/10.1038/40048"},{t:"Urton, G. (2005), Khipu Archives: Duplicate Accounts and Identity Labels in the Inka Knotted String Records, Latin American Antiquity 16(2): 147–167; and Hyland, S. (2017), Writing with Twisted Cords, Current Anthropology 58(3): 412–419 (doi:10.1086/691682)", url:"https://doi.org/10.2307/30042809"},{t:"Strauch, I. (2024), Aśoka and the Use of Writing in Ancient India, De Gruyter (open access)", url:"https://doi.org/10.1515/9783111360805-005"},{t:"Kershaw, J. and Røyrvik, E. C. (2016), The ‘People of the British Isles’ project and Viking settlement in England, Antiquity 90(354): 1670–1680", url:"https://doi.org/10.15184/aqy.2016.193"},{t:"Library of Congress, Born in Slavery: Slave Narratives from the Federal Writers’ Project, 1936–1938 (about this collection); UNESCO World Heritage Centre, Great Zimbabwe National Monument", url:"https://www.loc.gov/collections/slave-narratives-from-the-federal-writers-project-1936-to-1938/about-this-collection/"}]
  },
  /* ===================== LESSON 4 · Reading a source critically ===================== */
  {id:"e2u9-l4", title:"Reading a source critically", minutes:90,
   hook:{q:"The best-known eyewitness account of the eruption of Mount Vesuvius in 79 CE, which buried the Roman town of Pompeii, was written by Pliny the Younger. When did he write it?", options:["The same day, while the ash was falling","About a week later","About 25 years later","About 300 years later"], answer:2, reveal:"**About 25 years later.** Pliny was 17 at the time of the eruption. Years afterwards, the historian Tacitus asked him to describe how his uncle had died, and Pliny wrote two letters in reply. They are still extremely valuable. But knowing when, why and for whom they were written changes how we read them. This lesson teaches the questions to ask of any source."},
   goals:[
     "Ask the key questions of any source: who made it, when, why, for whom, and what it leaves out",
     "Use context to understand a source’s words and purpose",
     "Explain the difference between how reliable a source is and how useful it is",
     "Analyze a short real extract from a public-domain source"
   ],
   learn:[
    {h:"Sixty notebooks", body:[
      {lead:"On April 25, 1983, the German magazine *Stern* held a press conference in Hamburg to show the world Adolf Hitler’s secret diaries."},
      "Through one of its reporters, Gerd Heidemann, the magazine had paid millions of marks for about 60 small notebooks. Their story linked them to a plane that crashed in April 1945 while carrying Hitler’s personal papers. A well-known British historian, Hugh Trevor-Roper, had at first said he believed they were real. At the press conference, he told reporters he now had doubts: the link between the plane and the notebooks was not firmly established.",
      "By May 6, less than two weeks later, tests by West Germany’s Federal Archives and other experts had settled the question, and the government announced the results. The paper, the bindings, the threads and the ink did not date from Hitler’s time. Much of the text had been copied from a published book of Hitler’s speeches. The diaries were forgeries, made by Konrad Kujau. In 1985 a court sent Kujau and Heidemann to prison for more than four years.",
      "Experts were fooled for a while because the usual questions were not asked in time. Who made this source? Where has it been since? Can the story of how it was found be checked? This lesson teaches those questions, and the diaries come back when you meet provenance."
    ]},
    {h:"Five questions for any source", body:[
      {lead:"A source does not speak for itself. You have to question it, like a careful journalist questions a witness."},
      "Historians call this [[source-criticism|source criticism]]. You met a version of it in Digital Foundations, where you checked news posts. With old sources, the same questions work, but the answers need more digging.",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-panel" x="10" y="8" width="320" height="40" rx="8" stroke-width="2"/><text x="170" y="33" text-anchor="middle">Source checklist</text><rect class="d-lup" x="10" y="58" width="320" height="44" rx="8" stroke-width="2"/><text x="24" y="77">1. Who made it?</text><text class="s" x="24" y="94">their role, side, what they could know</text><rect class="d-sage" x="10" y="110" width="320" height="44" rx="8" stroke-width="2"/><text x="24" y="129">2. When and where?</text><text class="s" x="24" y="146">at the time, or years later?</text><rect class="d-gold" x="10" y="162" width="320" height="44" rx="8" stroke-width="2"/><text x="24" y="181">3. Why was it made?</text><text class="s" x="24" y="198">to inform, persuade, praise, sell, record</text><rect class="d-rose" x="10" y="214" width="320" height="44" rx="8" stroke-width="2"/><text x="24" y="233">4. For whom?</text><text class="s" x="24" y="250">a ruler, the public, a friend, itself</text><rect class="d-soft" x="10" y="266" width="320" height="56" rx="8" stroke-width="2"/><text x="24" y="285">5. What does it leave out?</text><text class="s" x="24" y="302">whose voices are missing?</text><text class="s" x="24" y="316">what could it not see?</text></svg>', alt:"A checklist of five questions. First: who made it? Think of their role, their side and what they could know. Second: when and where? At the time, or years later? Third: why was it made? To inform, persuade, praise, sell or record? Fourth: for whom? A ruler, the public, a friend, or the maker’s own records? Fifth: what does it leave out? Whose voices are missing, and what could it not see?", cap:"Five questions to ask any source, old or new."},
      {list:[
        "**Who made it?** What was their job, their side, their position? Could they see what they describe? A general, a soldier and a farmer near the battlefield would each see a different war.",
        "**When and where?** Was it made at the time or later? Memory fades, and later events change how people tell a story.",
        "**Why?** To record, to persuade, to praise, to complain, to sell, to defend oneself? The purpose shapes what is said.",
        "**For whom?** A letter to a king, a speech to a crowd, a private diary and a tax list are written differently, because their readers differ.",
        "**What does it leave out?** Every source is partial. Ask whose voices and which events are missing, and why."
      ]},
      "Historians also ask about a source’s [[provenance]]: where it has been since it was made. Has it been copied, translated or edited? Is it what it claims to be?",
      "Provenance was the weak point of the diaries in the opening scene. *Stern* had only Heidemann’s word, passed on from Kujau, about where they had been since 1945. Tests on the materials finally exposed them.",
      {h:"A museum checks its own collection"},
      "Provenance problems are not only old news. In 2017 the Museum of the Bible opened in Washington, D.C. It displayed fragments said to be pieces of the Dead Sea Scrolls, ancient Jewish texts found in caves near the Dead Sea between 1947 and 1956.",
      "Doubts grew. In 2018 the museum said that tests showed five of its 16 fragments were probably modern forgeries. By March 2020, experts had found that all 16 fragments were modern forgeries.",
      "The fragments were part of a group of about 70 that appeared on the antiquities market in 2002, with no clear record of where they had been before.",
      "Notice that the museum published the result. Checking provenance is part of a museum’s job."
    ]},
    {h:"An example with an invented letter", body:[
      "Here is a short letter, invented for practice. It is written in the style of a real kind of source: a manager’s report to company owners far away.",
      {ex:"*Port Esperanza, March 3, 1891*\n*To the Directors, Overseas Mining Company*\n*Gentlemen, I am pleased to report that the new working hours have been introduced without difficulty. The men are content. Output has risen by one fifth. The small disturbance of last week was caused by a few outside agitators and is now over. Your obedient servant, J. Harlow, Manager.*", label:"Practice source (invented)"},
      {ex:"1. **Who?** The mine manager. He has power over the workers, and his job depends on the directors.\n2. **When and where?** Written at the mine, at the time. He was close to events.\n3. **Why?** To report to his employers, and probably to show he is doing his job well.\n4. **For whom?** Directors far away who cannot see the mine, so they can’t easily check what he says.\n5. **What is left out?** The workers’ own views. What the “disturbance” was about. Who the “agitators” were. He calls the men “content”, but a disturbance happened.\n**Conclusion:** The letter is reliable evidence that output rose and that a disturbance happened. It is weak evidence that the workers were content. To test that, look for other sources: workers’ letters, a local newspaper, police or court records, a union record.", label:"Example: questioning the letter"},
      {key:"A source can be good evidence for one thing and poor evidence for another. Ask what each claim is evidence of."}
    ]},
    {h:"Context: reading in the world of the source", body:[
      "**Context** means the situation around a source: what was happening, what people believed, what words meant at the time. Without context, it is easy to misread.",
      "Words change meaning. “Nice” in older English once meant “foolish”. Titles, money values and units change too. A price in an old record means little until you know what people earned.",
      "Ideas change as well. A writer in 1700 may say things that seem shocking today, or treat as normal what we now see as cruel. A historian notes this. Understanding why people thought something is not the same as agreeing with it.",
      {tip:"When a sentence in an old source surprises you, ask: what did this mean to the writer and the first readers? Then ask: what does it tell me about their world?"}
    ]},
    {h:"A real source: Pliny’s letter on Vesuvius", body:[
      "In 79 CE Mount Vesuvius in southern Italy erupted and buried Pompeii and other towns. Pliny the Younger, then 17, watched from across the Bay of Naples. His uncle, Pliny the Elder, a naval commander and writer, sailed toward the danger and died. About 25 years later, the historian Tacitus asked Pliny for an account. These lines come from William Melmoth’s English translation, revised by F. C. T. Bosanquet (public domain):",
      {ex:"“Your request that I would send you an account of my uncle’s death, in order to transmit a more exact relation of it …”\n\n“… my mother desired him to observe a cloud which appeared of a very unusual size and shape.”\n\n“… the appearance of which I cannot give you a more exact description of than by likening it to that of a pine tree …”\n\n“I have faithfully related to you what I was either an eye-witness of myself …”", label:"Extract: Pliny the Younger, letter to Tacitus"},
      {ex:"1. **Who?** Pliny the Younger, nephew of the man who died, and a writer who cared about his own reputation.\n2. **When?** About 25 years after the eruption. He was a teenager at the time.\n3. **Why?** Tacitus asked for it, and Pliny wanted to honor his uncle. He says so in the first line.\n4. **For whom?** Tacitus, for a history book. Pliny also published his letters, so a wider public read them.\n5. **What is left out?** The people of Pompeii, enslaved workers, farmers. Pliny did not see his uncle’s last hours himself. He says he reports what he saw *or* heard from others.\n**Corroboration:** Excavations at Pompeii and Herculaneum since the 1700s fit his description of ash and stone falling for hours. Volcano scientists still call this kind of eruption “Plinian”, after his description of the pine-shaped cloud.", label:"Example: questioning Pliny"},
      "There is even a debate about the date. Most medieval copies of the letter give August 24. Many scholars have argued for an autumn date, partly because of the fruit and warm clothing found at Pompeii. In 2018 archaeologists found a charcoal writing on a wall that gives a date equal to October 17, though without a year. Copies of copies can change a number by accident, so the debate continues. Lesson 10 explains how new evidence changes accounts like this."
    ]},
    {h:"Reliable or useful?", body:[
      "Two words help here. A source is **reliable** for a claim if we have good reason to believe what it says about that claim. A source is **useful** if it helps answer your question.",
      "A biased source can be very useful. A ruler’s boastful inscription is unreliable about how great the ruler was. It is very useful evidence of how the ruler wanted to be seen. Propaganda posters are poor evidence of what happened in a war, but excellent evidence of what a government wanted people to believe.",
      {table:[["Source","Unreliable for…","Useful for…"],["A king’s victory inscription","How the battle really went","How the king presented himself"],["A wartime propaganda poster","What the enemy was really like","What the government wanted citizens to feel"],["The mine manager’s letter","Whether workers were content","Output figures, and what the manager wanted the directors to believe"]]},
      {warn:"Don’t throw a source away because it is biased. Every source has a point of view. Ask what it can show, given that point of view."}
    ]},
    {h:"Where you’ll see this", body:[
      "Every viral photo, quote or document has a provenance. These habits help you check it.",
      {table:[["Tool or habit","What it helps you check"],["**Reverse image search** (for example, Google Lens or TinEye)","Where else a photo has appeared, and when. An old photo shared as “today’s news” often shows up years earlier."],["**The account or site that first posted it**","Who made it, and why. A screenshot of a post is not the post itself."],["**The date on a page or file**","When it was made. An undated claim is like a document with no provenance."],["**Labels on AI-made or edited images**","Some apps and sites now label images made or changed with AI. A missing label proves nothing either way, so still ask where the image came from."]]},
      "These are the five questions of this lesson, used on your own screen."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["An eyewitness account is always accurate.","Witnesses see part of an event, may write years later, and have their own aims."],["A biased source is useless.","It can be very useful, especially as evidence of its maker’s views and aims."],["If a source is old, its words mean what they mean today.","Words, values and ideas change. Read with context."],["Source criticism means finding reasons to reject sources.","It means understanding what each source can and cannot tell you."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["source-criticism","provenance","historical-context","reliability-of-sources"]}
    ]}
   ],
   try:[
    {id:"e2u9-l4-x1", after:1, type:"match", q:"Match each checklist question with what it helps you notice.", pairs:[
      ["Who made it?","Whether the maker could see the events, and which side they were on","Role and position shape what a person knows and says."],
      ["When was it made?","Whether memory or later events may have changed the account","A source written years later can differ from one written at the time."],
      ["Why was it made?","Whether it aims to record, persuade, praise or defend","Purpose shapes what is included."],
      ["For whom?","How the expected readers shaped the wording","A report to a boss differs from a private diary."],
      ["What does it leave out?","Missing voices and events","Every source is partial."]]},
    {id:"e2u9-l4-x2", after:2, type:"spot", q:"Read the invented mine manager’s letter again. Tap the claims that a historian should treat with the **most** caution, given who wrote it and why.", ask:"claims to treat with caution", parts:[
      "*Port Esperanza, March 3, 1891.* ",
      {t:"The new working hours have been introduced without difficulty.", flag:true, why:"The manager wants to look successful, and he also mentions a disturbance. Check this against other sources."},
      " ",
      {t:"The men are content.", flag:true, why:"He cannot know every worker’s feelings, and he has a reason to say this. The workers’ own voices are missing."},
      " ",
      {t:"Output has risen by one fifth.", flag:false, why:"This is a figure that the company could check in its own records, so he has less room to invent it. It is still worth checking."},
      " ",
      {t:"There was a small disturbance last week.", flag:false, why:"He admits something that does not help him, which makes it more likely to be true."},
      " ",
      {t:"It was caused by a few outside agitators.", flag:true, why:"Blaming outsiders moves the blame away from the mine and its rules. Check it with other sources."}]},
    {id:"e2u9-l4-x3", after:3, type:"mcq", q:"A shop record from 1820 lists a coat for “2 pounds”. Why can’t a historian say whether the coat was cheap or expensive from this alone?", options:[
      {t:"They need context: what people earned and what other goods cost", ok:true, why:"Right. A price means little until you compare it with wages and other prices of the time."},
      {t:"Because old records from before 1900 almost always give wrong prices", why:"Records can contain errors, but the main problem is missing context."},
      {t:"Because money did not exist in 1820", why:"Money certainly existed. The question is what the amount meant then."},
      {t:"Because prices should be ignored in history", why:"Prices are useful evidence once you have context."}]},
    {id:"e2u9-l4-x4", after:4, type:"mcq", q:"Which detail most limits Pliny the Younger’s letter as evidence of exactly how his uncle died?", options:[
      {t:"He wrote it in Latin.", why:"Latin was the normal language of the time. Language alone is not the limit."},
      {t:"He did not see his uncle’s last hours and relies partly on others’ reports.", ok:true, why:"Right. Pliny says he reports what he saw or heard from others. For the death itself, he depends on witnesses."},
      {t:"He was a Roman, so he could not describe a Roman disaster fairly or accurately.", why:"Being Roman does not make him unreliable. Who he was matters through what he could see and why he wrote."},
      {t:"Vesuvius never erupted.", why:"The eruption is confirmed by excavations at Pompeii and Herculaneum."}]},
    {id:"e2u9-l4-x5", after:4, type:"sort", q:"Is Pliny’s letter strong or weak evidence for each claim?", buckets:["Fairly strong evidence","Weak evidence on its own"], items:[
      {t:"A huge cloud rose over the mountain on the day of the eruption.", b:0, why:"Pliny saw it himself, and later science and archaeology fit his description."},
      {t:"Pliny the Elder behaved with great calm and courage.", b:1, why:"Pliny wanted to honor his uncle and did not see his last hours."},
      {t:"Ash and stones fell for many hours.", b:0, why:"He describes it, and excavations confirm deep layers of ash and pumice."},
      {t:"The exact calendar date of the eruption", b:1, why:"Copies of the letter disagree, and other evidence suggests a later date."},
      {t:"How the people of Pompeii felt during the eruption", b:1, why:"Pliny was across the bay. He tells us little about the people of Pompeii."}]},
    {id:"e2u9-l4-x6", after:5, type:"mcq", q:"A 1942 government poster shows smiling factory workers under the words “Victory through work!” For which question is it **most** useful?", options:[
      {t:"Were factory workers in 1942 happy?", why:"A poster made to persuade is weak evidence of how workers really felt."},
      {t:"What did the government want citizens to feel about factory work?", ok:true, why:"Right. Propaganda is excellent evidence of a government’s aims and messages."},
      {t:"How many factories were working in 1942?", why:"The poster gives no numbers. Production records would help here."},
      {t:"Did the country win the war?", why:"A poster made during the war cannot show the outcome."}]},
    {id:"e2u9-l4-x7", after:7, type:"explain", q:"Explain the difference between a source being **reliable** and a source being **useful**. Use one example of a biased source that is still useful.", size:"3–4 sentences", model:"A source is reliable for a claim if we have good reason to believe what it says about that claim. It is useful if it helps answer our question. A biased source can be unreliable on one point but very useful on another. For example, a king’s victory inscription is unreliable about how the battle went, but it is very useful evidence of how the king wanted people to see him.", points:["Defines reliable as trustworthy for a specific claim","Defines useful as helping answer the question","Gives an example of a biased but useful source","Says what the example is and isn’t good evidence of"]}
   ],
   apply:{intro:"These tasks use free digitized sources. Take your time with one source rather than skimming many.",
    tasks:[
     {t:"Question a digitized source", how:["Find one primary source on the website of a museum, archive or library. It could be a letter, a poster, a photo, a page of a diary or a public notice.","Answer the five questions: who, when, why, for whom, and what is left out.","Write one claim the source is good evidence for, and one it is weak evidence for."], write:"Source and website… Who… When… Why… For whom… Left out… Good evidence for… Weak evidence for…"},
     {t:"Read a historical marker or museum label", how:["Find a historical marker, plaque or museum label, in person or on a museum website.","Ask who wrote it and when. Who is named? Who is missing?","Note one fact you could check in another source."], write:"Marker or label… who wrote it (if known)… when… who is named… who is missing… fact to check…"}
    ],
    proof:"Five-question notes on one primary source, with one claim it supports well and one it supports poorly. Notes on one marker or label, with a fact to check."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.2 “Primary Sources”", note:"Read it after this lesson. It asks the same questions (author, audience, intent, context) of Roosevelt’s “Day of Infamy” speech."}],
   sources:[{t:"Berry, D. H. (2008), Letters from an advocate: Pliny’s ‘Vesuvius’ narratives (Epistles 6.16, 6.20), Papers of the Langford Latin Seminar 13: 297–313, Francis Cairns", url:"https://core.ac.uk/download/29013434.pdf"},{t:"Doronzo, D. M. et al. (2022), The 79 CE eruption of Vesuvius: A lesson from the past and the need of a multidisciplinary approach for developments in volcanology, Earth-Science Reviews 231: 104072", url:"https://doi.org/10.1016/j.earscirev.2022.104072"},{t:"Pliny the Younger, Letters, trans. W. Melmoth, rev. F. C. T. Bosanquet, Project Gutenberg (letters to Tacitus on Vesuvius)", url:"https://www.gutenberg.org/files/2811/2811-h/2811-h.htm"},{t:"Henke, J. (1984–85), Revealing the Forged Hitler Diaries, Archivaria 19", url:"https://archivaria.ca/index.php/archivaria/article/download/11132/12069"},{t:"Bundesarchiv (German Federal Archives), Pressekonferenz des Bundesarchivs zu Hitler-Tagebüchern (6 May 1983)", url:"https://www.bundesarchiv.de/themen-entdecken/online-entdecken/geschichtsgalerien/pressekonferenz-des-bundesarchivs-zu-hitler-tagebuechern/"},{t:"German History in Documents and Images, German Historical Institute: Stern presents Hitler’s diaries (April 1983)", url:"https://germanhistorydocs.org/two-germanies-1961-1989/stern-presents-hitler-s-diaries-april-22-1983"},{t:"Davis, K., Rabin, I., Feldman, I. et al. (2017), Nine Dubious ‘Dead Sea Scrolls’ Fragments from the Twenty-First Century, Dead Sea Discoveries 24: 189–228", url:"https://doi.org/10.1163/15685179-12341428"},{t:"Israel Antiquities Authority, Leon Levy Dead Sea Scrolls Digital Library: Discovery and publication", url:"https://www.deadseascrolls.org.il/learn-about-the-scrolls/discovery-and-publication"}]
  },
  /* ===================== LESSON 5 · Dates, centuries and calendars ===================== */
  {id:"e2u9-l5", title:"Dates, centuries and calendars", minutes:90,
   hook:{q:"A coin was made on January 1 in the year 50 BCE. Another was made on January 1 in the year 50 CE. How many years apart were they made?", options:["100 years","99 years","101 years","50 years"], answer:1, reveal:"**99 years.** There is no year zero. The year 1 BCE is followed directly by the year 1 CE. From 50 BCE to 1 BCE is 49 years. One more year takes you to 1 CE, and 49 more take you to 50 CE: 99 in all. This lesson shows how to count across the line between BCE and CE, how centuries are named, and how other calendars count."},
   goals:[
     "Read BCE/CE and BC/AD dates and explain why both systems exist",
     "Count the years between two dates, including across the line between BCE and CE",
     "Name the century of any year, and explain why “the 1800s” is the 19th century",
     "Describe other calendars in use today and convert simple examples"
   ],
   learn:[
    {h:"A new millennium in September", body:[
      {lead:"On the night of September 11, 2007, people in Addis Ababa, the capital of Ethiopia, and across the country waited for midnight to welcome a new millennium."},
      "Most of the world had celebrated the year 2000 more than seven years earlier. But by the Ethiopian calendar, the year 2000 was only now beginning. Ethiopia’s new year comes in September, and its year numbers run seven or eight years behind the Gregorian calendar.",
      "The difference is not a mistake. The Ethiopian calendar counts its years from a different calculation of the date of the Annunciation, when, in Christian belief, Jesus was conceived. It also has 13 months: twelve of 30 days, and a short one of five or six days.",
      "So on the same day, people in Addis Ababa could write two different years, and both were right. This lesson explains how calendars count, and why a historian always asks which calendar a date belongs to."
    ]},
    {h:"Counting from a starting point", body:[
      {lead:"Every calendar that numbers years needs a starting point, called an epoch."},
      "The system used most widely today counts from a year that a monk in Rome, Dionysius Exiguus, calculated in 525 CE as the birth of Jesus. He called the years after it *anno Domini*, Latin for “in the year of the Lord”, shortened to **AD**. The English historian Bede used AD dates in a famous history he finished in 731, and the system spread across Europe over the following centuries. Years before the starting point were later called **BC**, “before Christ”.",
      "Many writers today use **CE**, “Common Era”, and **BCE**, “before the Common Era”. The numbers are exactly the same: 1066 CE is 1066 AD, and 500 BCE is 500 BC. CE and BCE avoid a religious reference, so people of any faith or none can use them. The term “Common Era” has been used in English since at least the 1600s. This primer and its OpenStax companion books use [[bce-ce|BCE and CE]].",
      {table:[["Older labels","Labels in this primer","Same year?"],["AD 1066 or 1066 AD","1066 CE","Yes"],["500 BC","500 BCE","Yes"],["“In the 5th century BC”","“In the 5th century BCE”","Yes"]]},
      {tip:"Recent dates often have no label at all. “1990” means 1990 CE. Labels are used mainly for older dates, or where confusion is possible."}
    ]},
    {h:"Counting across the line", body:[
      "BCE years count **down** toward the starting point: 500 BCE is earlier than 400 BCE. CE years count **up**. So on a timeline, larger BCE numbers are further to the left, or further up the page.",
      {fig:'<svg viewBox="0 0 340 330"><path class="d-ink" d="M60 20 L60 310" stroke-width="3"/><circle class="d-gold" cx="60" cy="40" r="7" stroke-width="2"/><text x="80" y="45">3000 BCE</text><text class="s" x="180" y="45">early writing</text><circle class="d-gold" cx="60" cy="100" r="7" stroke-width="2"/><text x="80" y="105">500 BCE</text><circle class="d-gold" cx="60" cy="140" r="7" stroke-width="2"/><text x="80" y="145">50 BCE</text><circle class="d-gold" cx="60" cy="166" r="7" stroke-width="2"/><text x="80" y="171">1 BCE</text><rect class="d-rose" x="20" y="180" width="300" height="20" rx="4" stroke-width="1"/><text class="s" x="170" y="195" text-anchor="middle">no year zero</text><circle class="d-sage" cx="60" cy="214" r="7" stroke-width="2"/><text x="80" y="219">1 CE</text><circle class="d-sage" cx="60" cy="240" r="7" stroke-width="2"/><text x="80" y="245">50 CE</text><circle class="d-sage" cx="60" cy="290" r="7" stroke-width="2"/><text x="80" y="295">2026 CE</text><text class="s" x="180" y="120">BCE: count down</text><text class="s" x="180" y="136">bigger = earlier</text><text class="s" x="180" y="250">CE: count up</text><text class="s" x="180" y="266">bigger = later</text></svg>', alt:"A vertical timeline. From top to bottom: 3000 BCE, early writing; 500 BCE; 50 BCE; 1 BCE; then a band saying no year zero; then 1 CE, 50 CE and 2026 CE. Notes say BCE years count down, so bigger means earlier, and CE years count up, so bigger means later.", cap:"Time runs down the page. BCE numbers shrink toward the line; CE numbers grow after it. There is no year zero."},
      "To find how many years separate two dates:",
      {list:[
        "**Both CE (or both BCE):** subtract the smaller number from the bigger. From 1453 CE to 1914 CE is 1914 − 1453 = 461 years. From 500 BCE to 300 BCE is 200 years.",
        "**One BCE, one CE:** add the two numbers, then subtract 1, because there is no year zero."
      ]},
      {ex:"How many years from 300 BCE to 200 CE?\nStep 1: add the numbers: 300 + 200 = 500.\nStep 2: subtract 1 for the missing year zero: 500 − 1 = 499.\nAnswer: 499 years.\nCheck with a small case: from 1 BCE to 1 CE is 1 + 1 − 1 = 1 year. That is right, because 1 CE comes straight after 1 BCE.", label:"Example: counting across the line"},
      {warn:"For ancient dates, the exact count often matters less than the order and the rough distance. Many ancient dates are only known to within a few years or decades. Historians write *c.* (short for *circa*, “about”) before such dates: c. 3200 BCE."}
    ]},
    {h:"Years and centuries", body:[
      "A [[century]] is a period of 100 years. Centuries are numbered from the start of the count. The **1st century CE** is the years 1 to 100. The **2nd century CE** is 101 to 200. So the century number is always one more than the hundreds in most years.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="10" y="8" width="320" height="34" rx="6" stroke-width="2"/><text x="94" y="30" text-anchor="middle">Years</text><text x="250" y="30" text-anchor="middle">Century</text><rect class="d-lup" x="10" y="50" width="160" height="36" rx="6" stroke-width="2"/><text x="90" y="73" text-anchor="middle">1 – 100</text><rect class="d-lup" x="180" y="50" width="150" height="36" rx="6" stroke-width="2"/><text x="255" y="73" text-anchor="middle">1st century</text><rect class="d-sage" x="10" y="94" width="160" height="36" rx="6" stroke-width="2"/><text x="90" y="117" text-anchor="middle">1001 – 1100</text><rect class="d-sage" x="180" y="94" width="150" height="36" rx="6" stroke-width="2"/><text x="255" y="117" text-anchor="middle">11th century</text><rect class="d-gold" x="10" y="138" width="160" height="36" rx="6" stroke-width="2"/><text x="90" y="161" text-anchor="middle">the 1800s</text><rect class="d-gold" x="180" y="138" width="150" height="36" rx="6" stroke-width="2"/><text x="255" y="161" text-anchor="middle">19th century</text><rect class="d-rose" x="10" y="182" width="160" height="36" rx="6" stroke-width="2"/><text x="90" y="205" text-anchor="middle">the 2000s</text><rect class="d-rose" x="180" y="182" width="150" height="36" rx="6" stroke-width="2"/><text x="255" y="205" text-anchor="middle">21st century</text><text class="s" x="170" y="240" text-anchor="middle">Rule: hundreds + 1 (most years)</text></svg>', alt:"A two-column table drawn as boxes. Years 1 to 100 are the 1st century. Years 1001 to 1100 are the 11th century. The 1800s are the 19th century. The 2000s are the 21st century. A note gives the rule: the hundreds plus one, for most years.", cap:"The century number is one more than the hundreds. “The 1800s” is the 19th century."},
      {ex:"Which century is 1066?\nStep 1: take the hundreds: 1066 → 10.\nStep 2: add 1: 10 + 1 = 11.\nAnswer: the 11th century.\n\nWhich century is 1492? Hundreds 14, plus 1 = the 15th century.\nWhich century is 2026? Hundreds 20, plus 1 = the 21st century.", label:"Example: finding the century"},
      "Strictly, a century ends with its round year: the 19th century runs from 1801 to 1900. In everyday use, most people treat “the 1900s” (1900–1999) as the 20th century. Historians are usually happy with either, unless one year at the edge really matters.",
      "BCE centuries count down too. The **5th century BCE** is the years 500 to 401 BCE. Herodotus wrote in the 5th century BCE, in the 400s BCE.",
      "Decades are named by their first years: “the 1960s” means 1960 to 1969. A **millennium** is 1,000 years: the 3rd millennium CE began in 2001 (or in 2000, in everyday use)."
    ]},
    {h:"One world, many calendars", body:[
      "The calendar most countries use for government and business is the [[gregorian-calendar|Gregorian calendar]]. Pope Gregory XIII introduced it in 1582 to fix a small error in the older Julian calendar, which had drifted about ten days away from the seasons. To catch up, Thursday, October 4, 1582, was followed by Friday, October 15, 1582, in the places that adopted it first.",
      "Other countries adopted it much later: Great Britain and its colonies in 1752, Japan in 1873, the Republic of China in 1912, Russia in 1918, Greece in 1923 and Turkey in 1926. This creates traps. Russia’s October Revolution of 1917 took place in November by the Gregorian calendar.",
      "Many other calendars are still used today, often for religious life and festivals:",
      {table:[["Calendar","How it counts","Example"],["Islamic (Hijri)","Starts in 622 CE, the year of the Prophet Muhammad’s move from Mecca to Medina; 12 lunar months, 354 or 355 days","1448 AH began on June 16 or 17, 2026, depending on the country"],["Chinese","A lunisolar calendar: months follow the moon, with extra months added to keep up with the sun","The new year falls between January 21 and February 21"],["Japanese era names","Years are counted within each emperor’s era; the current era, Reiwa, began on May 1, 2019","Reiwa 8 is 2026"],["Thai solar calendar","Counts from the Buddhist Era, 543 years ahead of CE","2569 BE is 2026"],["Indian national calendar (Saka era)","Counts from 78 CE; India adopted it officially in 1957, beside the Gregorian","Saka 1948 began on March 22, 2026"],["Ethiopian","13 months; the year number is 7 or 8 behind the Gregorian","The new year falls on September 11 or 12"]]},
      "The last row explains the opening scene. The Ethiopian year 2000 began on September 12, 2007.",
      "An [[hijri-calendar|Islamic (Hijri) year]] is about 11 days shorter than a solar year. So its months move through the seasons, and you cannot convert Hijri years by simply adding a fixed number. Use a conversion table or tool.",
      {ex:"Era-name conversion: year = first year of the era + era year − 1.\nReiwa began in 2019. Reiwa 5 = 2019 + 5 − 1 = 2023.\n\nThai conversion: CE = BE − 543.\n2560 BE = 2560 − 543 = 2017 CE.", label:"Example: converting simple calendars"},
      {key:"Dates are human counting systems. Before you compare two dates from old sources, check which calendar each one uses."}
    ]},
    {h:"Reading dates in old sources", body:[
      "Old documents often give dates in a calendar other than the Gregorian one. A historian notes the calendar first, then converts.",
      {ex:"A trade letter is dated in the year 1300 of the Islamic (Hijri) calendar. Roughly when was it written?\nA rough rule: CE year ≈ (Hijri year × 0.97) + 622.\nStep 1: 1300 × 0.97 = 1261.\nStep 2: 1261 + 622 = 1883.\nSo the letter was written around 1882–1883 CE.\nCheck with a known date: 1448 × 0.97 + 622 is about 2026.6, and 1448 AH did begin in June 2026.\nFor an exact day, use a conversion table, because Hijri years begin on different Gregorian dates each year.", label:"Example: a rough Hijri conversion"},
      "The same care applies to dates written in words. “The third century BCE” means 300 to 201 BCE. “The early 1800s” usually means about 1800 to 1830. “The turn of the century” depends on which century the writer meant. When a source is vague, a historian writes the date as a range, not as a single year.",
      {h:"Same date, different days"},
      "UNESCO marks World Book and Copyright Day on April 23. It chose the date in 1995, partly because it is the anniversary of the deaths of William Shakespeare and the writer Inca Garcilaso de la Vega. Shakespeare in England and Miguel de Cervantes in Spain are both recorded as dying on April 23, 1616. But they did not die on the same day.",
      {table:[["","Shakespeare","Cervantes"],["Where","Stratford-upon-Avon, England","Madrid, Spain"],["Calendar in use there","Julian (England kept it until 1752)","Gregorian (Spain adopted it in 1582)"],["Date in the records","Died April 23, 1616","Died April 22, 1616, and buried April 23"],["The same day in the Gregorian calendar","May 3, 1616","April 22, 1616"]]},
      "So Shakespeare died about 11 days after Cervantes. The same written date can mean two different days when two places use different calendars."
    ]},
    {h:"Where you’ll see this", body:[
      "Calendars and counting systems are built into your devices.",
      {table:[["Where","What happens"],["**Date formats**","03/04/2026 means March 4 in the United States, but April 3 in many other countries. The international standard ISO 8601 writes dates as year-month-day, such as 2026-04-03, to avoid this."],["**Your phone’s calendar**","Some calendar apps can show a second calendar, such as the Chinese, Hebrew or Islamic calendar, beside the Gregorian one."],["**Computer time**","Many computer systems count time in seconds from a starting point, or epoch: midnight on January 1, 1970 (UTC). Systems that store this count in an old, small format will run out of numbers in January 2038 unless they are updated. This is called the year 2038 problem."]]},
      "Like Dionysius Exiguus, the people who designed these systems had to choose a starting point and a way of counting."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["There is a year zero between BCE and CE.","1 BCE is followed directly by 1 CE."],["“The 1800s” is the 18th century.","The 1800s is the 19th century. Add one to the hundreds."],["BCE/CE and BC/AD give different years.","They use the same numbers. Only the labels differ."],["Everyone has always used the same calendar.","Countries took up the Gregorian calendar at different times. Many other calendars are still used today."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["bce-ce","century","circa","gregorian-calendar","hijri-calendar","era-name"]}
    ]}
   ],
   try:[
    {id:"e2u9-l5-x1", after:2, type:"order", q:"Put these dates in order, from earliest to latest.", items:[
      {t:"2500 BCE", why:"The largest BCE number is the earliest."},
      {t:"776 BCE", why:"Still BCE, but closer to the line."},
      {t:"1 BCE", why:"The last year before the line. There is no year zero."},
      {t:"1 CE", why:"The first year after the line."},
      {t:"622 CE", why:"CE years count up."},
      {t:"1453 CE", why:"The latest date here."}]},
    {id:"e2u9-l5-x2", after:2, type:"number", q:"How many years passed between 200 BCE and 300 CE?", answer:499, tol:0, unit:"years", why:"One date is BCE and one is CE, so add and subtract 1. 200 + 300 = 500. 500 − 1 = 499 years, because there is no year zero.", wrongs:[{v:500, tol:0, why:"You added correctly but forgot that there is no year zero. Subtract 1."},{v:100, tol:0, why:"You subtracted 200 from 300. When one date is BCE and one is CE, add the numbers instead."},{v:501, tol:0, why:"You added 1 instead of subtracting it. With no year zero, the count is one less."}], hint2:"Add the two numbers, then subtract 1."},
    {id:"e2u9-l5-x3", after:3, type:"match", q:"Match each year with its century.", pairs:[
      ["1066","11th century","Hundreds 10, plus 1."],
      ["1492","15th century","Hundreds 14, plus 1."],
      ["1850","19th century","Hundreds 18, plus 1: “the 1800s” is the 19th century."],
      ["2026","21st century","Hundreds 20, plus 1."],
      ["450 BCE","5th century BCE","The 5th century BCE runs from 500 to 401 BCE."]]},
    {id:"e2u9-l5-x4", after:3, type:"number", q:"A sign says a temple was built “in the 1300s”. Which century is that? Type the number only.", answer:14, tol:0, unit:"th century", why:"Take the hundreds, 13, and add 1. The 1300s are the 14th century.", wrongs:[{v:13, tol:0, why:"You used the hundreds without adding 1. The years 1301–1400 make up the 14th century."},{v:15, tol:0, why:"You added 2. Add only 1 to the hundreds."}]},
    {id:"e2u9-l5-x5", after:4, type:"number", q:"A Japanese document is dated Heisei 10. The Heisei era began in 1989. Which CE year is that?", answer:1998, tol:0, unit:"CE", why:"Year = first year of the era + era year − 1. 1989 + 10 − 1 = 1998.", wrongs:[{v:1999, tol:0, why:"You added 10 to 1989 but forgot to subtract 1. Heisei 1 was 1989 itself."},{v:1979, tol:0, why:"You subtracted instead of adding. The era began in 1989, so later era years are later CE years."}]},
    {id:"e2u9-l5-x6", after:4, type:"mcq", q:"A Russian newspaper is dated October 25, 1917. A British newspaper describing the same events is dated November 7, 1917. What is the most likely reason?", options:[
      {t:"Russia still used the older Julian calendar in 1917, which was 13 days behind.", ok:true, why:"Right. Russia adopted the Gregorian calendar only in 1918. This is why the October Revolution happened in November by Gregorian dates."},
      {t:"One of the newspapers printed the wrong date by mistake.", why:"A 13-day difference has a known cause: the two countries used different calendars."},
      {t:"The news took about two weeks to travel from Russia to Britain by telegraph and post.", why:"Both papers describe the same day. The gap comes from different calendars."},
      {t:"Russia counted years from a different starting point.", why:"The year number was the same (1917). The difference was in the days, from the Julian calendar."}]},
    {id:"e2u9-l5-x7", after:5, type:"explain", q:"A friend thinks “the 1700s” means the 17th century. Explain why it is the 18th century, and how to find the century of any year.", size:"3–4 sentences", model:"Centuries are counted from the start of the count. The years 1 to 100 are the 1st century, so the 1st century already used up the first hundred. That pushes every later century one number ahead of its hundreds. So the years in the 1700s belong to the 18th century. To find the century of most years, take the hundreds and add 1: 1066 is in the 11th century.", points:["Says the 1st century is the years 1 to 100","Explains that the century number is one ahead of the hundreds","Gives the rule: hundreds plus 1","Gives a correct example"]}
   ],
   apply:{intro:"These tasks are about dates around you. No special tools are needed.",
    tasks:[
     {t:"Find dates in other calendars", how:["Look for a date written in a calendar other than the Gregorian one. Places to look: a religious calendar, a festival date in the news, a document from another country, or a calendar app that shows more than one calendar.","Write the date and the calendar it uses.","If you can, find the matching Gregorian date with a reliable converter."], write:"Date… calendar… Gregorian equivalent… where I found it…"},
     {t:"Build a mini timeline", how:["Choose five events from any period and region that interest you, including at least one BCE date if you can.","Put them on a vertical timeline, earliest at the top.","Label each with its century, and count the years between the first and the last."], write:"Event, date, century… Event… Years between the first and last…"}
    ],
    proof:"One date from another calendar with its Gregorian equivalent. A five-event timeline with centuries and one count of years."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.1 “Developing a Global Perspective”", note:"Background reading: the section explains the book’s use of the Gregorian calendar with BCE and CE. The calendars and counting rules in this lesson are not covered in the book."}],
   sources:[{t:"Richards, E. G. (2013), Calendars, ch. 15 in Urban, S. E. and Seidelmann, P. K. (eds.), Explanatory Supplement to the Astronomical Almanac, 3rd ed., University Science Books (U.S. Naval Observatory copy)", url:"https://aa.usno.navy.mil/downloads/c15_usb_online.pdf"},{t:"Burrows, T. (2005), review of G. Declercq, Anno Domini: The Origins of the Christian Era (Brepols, 2000), Parergon 22(1): 219–221", url:"https://doi.org/10.1353/pgn.2005.0003"},{t:"Longstaff, A. (2005), Calendars from around the world, National Maritime Museum, Greenwich", url:"https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf"},{t:"National Diet Library of Japan, The Japanese Calendar: the change to the solar calendar (1873); Prime Minister of Japan, Statement on the new era name Reiwa (April 1, 2019)", url:"https://ndl.go.jp/koyomi/e/history/calendar.html"},{t:"Council of People’s Commissars (1918), Decree on the introduction of the Western European calendar, in Seventeen Moments in Soviet History, Michigan State University", url:"https://soviethistory.msu.edu/1917/new-letters-and-dates/new-letters-and-dates-texts/introduction-of-a-new-calendar/"},{t:"Embassy of Ethiopia, Washington, D.C., Ethiopian Time (calendar and the millennium of September 2007)", url:"https://ethiopianembassy.org/?p=3812"},{t:"Folger Shakespeare Library (2016), Shakespeare and Cervantes: 400 years; Government of South Africa, World Book and Copyright Day (UNESCO, 1995)", url:"https://www.folger.edu/blogs/shakespeare-and-beyond/shakespeare-and-cervantes-400-years/"},{t:"International Organization for Standardization, ISO 8601: Date and time format", url:"https://www.iso.org/iso-8601-date-and-time-format.html"},{t:"Aslaksen, H. (2010), The Mathematics of the Chinese Calendar, Department of Mathematics, National University of Singapore (draft of July 17, 2010)", url:"https://www.gwern.net/doc/science/2010-aslaksen.pdf"},{t:"Zhang, L. (2016), Transition from the Lunar Calendar to the Western Calendar under Chinese Law, In Custodia Legis, Law Library of Congress; Türkiye, Law No. 698 of December 26, 1925 (Grand National Assembly)", url:"https://blogs.loc.gov/law/2016/02/transition-from-the-lunar-calendar-to-the-western-calendar-under-chinese-law/"}]
  },
  /* ===================== LESSON 6 · How archaeologists date things ===================== */
  {id:"e2u9-l6", title:"How archaeologists date things: layers, tree rings and radiocarbon", minutes:90,
   hook:{q:"Radiocarbon dating is one of archaeology’s most famous tools. Which of these objects could it date directly?", options:["A stone axe","A charred seed from a cooking fire","A bronze sword","A gold ring"], answer:1, reveal:"**A charred seed.** Radiocarbon dating measures carbon taken in by living things: plants, animals and people. It works on wood, charcoal, seeds, bone, shell and cloth. Stone, bronze and gold were never alive, so it cannot date them directly. Archaeologists date such objects from the layer they lie in, or from once-living things found with them. This lesson explains how."},
   goals:[
     "Tell relative dating from absolute dating",
     "Use the idea of layers (stratigraphy) to put finds in order",
     "Explain in plain words how tree-ring dating and radiocarbon dating work",
     "Describe the limits of each method, and why dates are given as ranges"
   ],
   learn:[
    {h:"Beam HH-39", body:[
      {lead:"On June 22, 1929, archaeologists digging a ruined village at Show Low, Arizona, lifted out a piece of charred roof beam. They labeled it HH-39."},
      "For years, the astronomer A. E. Douglass had been building a tree-ring record for the American Southwest. One part ran back from living trees, year by year, for centuries. A second part came from beams in the great buildings of the Ancestral Puebloans, such as Pueblo Bonito in Chaco Canyon, New Mexico. But there was a gap between the two parts. So the old beams could be put in order, but they could not be given calendar years.",
      "Douglass studied the rings of HH-39. As he reported in *National Geographic* in December 1929, its pattern overlapped with both parts of the record and closed the gap. He called the beam a key comparable to Egypt’s Rosetta Stone.",
      "In one step, many ancient buildings received calendar dates. This lesson explains how archaeologists date the past with layers, tree rings and radiocarbon, and the beam comes back in the section on tree rings."
    ]},
    {h:"Two kinds of answer: older than, or how old", body:[
      {lead:"When archaeologists ask “how old is this?”, they can give two kinds of answer."},
      "[[relative-dating|Relative dating]] puts things in order: this pot is older than that coin; this wall was built after that floor. It does not give a number of years.",
      "[[absolute-dating|Absolute dating]] gives an age in years, usually as a range: “built between 1120 and 1180 CE”. The word “absolute” does not mean perfect. It means the date is tied to the calendar.",
      "Most dates combine both. Archaeologists first work out the order of things on a site. Then they fix a few points in that order with calendar dates.",
      {key:"Relative dating gives order. Absolute dating gives years. Good archaeology needs both."}
    ]},
    {h:"Reading the layers", body:[
      "Wherever people live, the ground slowly rises. Floors are laid on top of old floors. Rubbish piles up. Floods leave mud, and fires leave ash. Each event leaves a layer. The study of these layers is called [[stratigraphy]].",
      "The basic rule is simple: in undisturbed layers, the lower layer was laid down first, so it is older. Geologists call this the [[law-of-superposition|law of superposition]]. The Danish scientist Nicolas Steno described it in the 1600s.",
      {fig:'<svg viewBox="0 0 340 320"><rect class="d-soft" x="20" y="20" width="300" height="50" stroke-width="2"/><text x="34" y="42">Layer 1 (top): modern soil</text><text class="s" x="34" y="60">plastic bottle cap</text><rect class="d-gold" x="20" y="70" width="300" height="56" stroke-width="2"/><text x="34" y="93">Layer 2: rubbish</text><text class="s" x="34" y="112">coin dated 1350</text><rect class="d-sage" x="20" y="126" width="300" height="56" stroke-width="2"/><text x="34" y="149">Layer 3: burnt floor</text><text class="s" x="34" y="168">charred seeds</text><rect class="d-lup" x="20" y="182" width="300" height="56" stroke-width="2"/><text x="34" y="205">Layer 4: river mud</text><text class="s" x="34" y="224">no finds</text><rect class="d-rose" x="20" y="238" width="300" height="50" stroke-width="2"/><text x="34" y="260">Layer 5 (bottom): stone wall base</text><text class="s" x="34" y="278">oldest layer</text><path class="d-ink" d="M300 36 L300 270" stroke-width="2" fill="none"/><text class="s" x="170" y="308" text-anchor="middle">Lower = earlier, if the layers are undisturbed</text></svg>', alt:"A slice through the ground with five layers. Layer 1, at the top, is modern soil with a plastic bottle cap. Layer 2 is rubbish with a coin dated 1350. Layer 3 is a burnt floor with charred seeds. Layer 4 is river mud with no finds. Layer 5, at the bottom, is the base of a stone wall, the oldest layer. A note says lower means earlier if the layers are undisturbed.", cap:"A simplified dig. The layers give the order; the coin and the seeds can give years."},
      {ex:"Look at the drawing.\n1. Order: the wall base (layer 5) is oldest; then the flood mud; then the burnt floor; then the rubbish; then modern soil.\n2. The coin dated 1350 in layer 2 means layer 2 cannot be older than 1350. It was laid down in 1350 or later.\n3. The seeds in layer 3 can be radiocarbon dated. If they give about 1200–1260 CE, the floor burned then, which fits: it is below the coin layer.\n4. So the wall is older than about 1200 CE, and the rubbish is from 1350 or later.", label:"Example: dating a dig"},
      "Layers can be disturbed. People dig pits and graves through older layers. Animals burrow. Floods wash things away and mix them. Archaeologists record every layer carefully, because a small object that slipped down a hole could mislead them by centuries."
    ]},
    {h:"Dated objects and styles", body:[
      "Some objects carry dates or can be dated by style. Coins often name a ruler or a year. Pottery styles change over time, so experts can often date a piece of a common type to within a few decades.",
      "A dated object in a layer gives a “no earlier than” date for that layer. A coin made in 1350 cannot be in a layer that was sealed before 1350. But the layer could be much later, because coins stay in use for years.",
      {tip:"Ask “earliest possible” and “latest possible” for every date. A good date says both ends."}
    ]},
    {h:"Tree rings", body:[
      "Many trees grow one ring each year. In good years the ring is wide; in bad years it is narrow. Trees in the same region share the same pattern of wide and narrow rings.",
      "Scientists have matched patterns from living trees, old buildings and buried wood. In some regions, this gives long [[dendrochronology|tree-ring]] records, year by year, back for thousands of years. The American astronomer A. E. Douglass built one of the first such records in the early 1900s.",
      "If a beam from an old house still has its outer ring under the bark, its pattern can be matched to the record. Then we know the **exact year** the tree was cut down. Usually a building went up within a year or two after that.",
      "Limits: a tree-ring record exists only where scientists have built one for that kind of tree and region. Wood without its outer rings gives only an “after” date, because the missing rings could cover many years.",
      "Beam HH-39, from the opening scene, shows these rules at work. Its rings joined the record from living trees to the record from ancient beams. After that, a beam with its outer ring could give the year its tree was cut, for Pueblo Bonito and many other buildings. The new dates showed, for example, that the oldest beam found at Pueblo Bonito was cut in 919 CE, and that the building reached its height in the later 1000s CE."
    ]},
    {h:"Radiocarbon dating in plain words", body:[
      "In 1960 the American chemist Willard Libby received the Nobel Prize in Chemistry for using carbon-14 to find the age of things. Here is the idea in five steps.",
      {ol:[
        "Plants take in carbon from the air. Animals and people eat plants. So every living thing contains carbon.",
        "A tiny part of that carbon is a radioactive kind called **carbon-14**.",
        "While a plant or animal is alive, it keeps taking in fresh carbon-14. When it dies, it stops.",
        "After death, carbon-14 slowly breaks down at a steady rate. About half of it is gone after roughly 5,700 years, half of the rest after another 5,700 years, and so on.",
        "Scientists measure how much carbon-14 is left, and work out how long ago the living thing died."
      ]},
      "That is [[radiocarbon-dating|radiocarbon dating]]. It works only on things that were once alive: wood, charcoal, seeds, bone, shell, leather, cloth. It reaches back about 50,000 years. After that, too little carbon-14 is left to measure.",
      "The amount of carbon-14 in the air has not been perfectly steady over time. So raw results must be **calibrated**: compared with samples of known age, such as tree rings. The international calibration curves published in 2020 include one called IntCal20. They combine many thousands of measurements on samples of known age, such as tree rings, cave formations, corals and lake and sea sediments.",
      {ex:"A lab reports that a charred seed is “about 3,000 years old”, as a calibrated range of about 1260–1110 BCE, with 95% probability.\nThis does **not** mean the seed burned in exactly 1185 BCE, the middle of the range.\nIt means the seed very probably died somewhere in those 150 years.\nNotice also what is dated: the death of the plant, not the building it was found in.", label:"Example: reading a radiocarbon result"}
    ]},
    {h:"Methods working together: a Norse site in Canada", body:[
      "At L’Anse aux Meadows in Newfoundland, Canada, a site of Norse (Viking) houses was found in 1960. UNESCO describes it as an 11th-century Norse settlement. For decades, its exact date was uncertain.",
      "In 2021 a team led by Margot Kuitems and Michael Dee of the University of Groningen published a study in *Nature*. They examined three pieces of wood from different trees, cut with metal blades. Norse visitors had metal tools; the local Indigenous peoples of the time did not make metal.",
      "A huge storm of radiation from the Sun in 992 CE left a sudden jump of carbon-14 in the tree ring of 993, all over the world. The team found that jump in each piece of wood. It was in the 29th ring, counting in from the bark edge. So the last ring grew 28 years after 993, and the trees were cut in **1021 CE**.",
      {key:"Radiocarbon dating, tree rings and the cut marks together gave a single year. When independent methods agree, a date becomes very strong."}
    ]},
    {h:"Limits, and how to read a date", body:[
      {list:[
        "**Contamination.** Newer or older carbon can get into a sample. Labs clean samples carefully.",
        "**What is dated.** Radiocarbon dates the death of the plant or animal. Charcoal from the heart of an old tree may be centuries older than the fire.",
        "**Ranges, not points.** Every date has an uncertainty. Read the whole range and the probability.",
        "**Context.** A good date from a badly recorded layer can still mislead."
      ]},
      "Other methods exist for other materials and ages, such as methods that date volcanic rock (used for very old human fossils) or fired clay. All of them give ranges, and all depend on careful recording of where a find came from.",
      {h:"A date that surprised historians: Igbo-Ukwu"},
      "Sometimes a date changes what historians think. In 1938 Isaiah Anozie was digging in his compound in Igbo-Ukwu, in what is now southeastern Nigeria. He found finely made bronze objects.",
      {table:[["Step","What happened"],["Excavation","The British archaeologist Thurstan Shaw dug at Igbo-Ukwu from 1959 to 1964. He found more bronzes, a burial with rich objects, and many thousands of glass and stone beads."],["The date","Shaw’s radiocarbon dates pointed to about the 800s CE."],["The surprise","Some scholars, such as Babatunde Lawal in 1973, questioned such an early date and argued that the bronzes were later. Shaw answered that only more archaeological evidence could settle the question."],["Today","Later tests support a date long before any contact with Europeans. Studies published in 2022 gave dates from the 900s to the 1200s CE for parts of the site, and suggest that people used it over several centuries, so scholars still discuss the exact range."],["What it shows","Skilled metalworkers worked in West Africa about 1,000 years ago, and some of the glass beads came from as far away as Mesopotamia and Iran, which shows trade over long distances."]]},
      "Notice the method. A surprising date was questioned, and more evidence was gathered before most historians accepted it."
    ]},
    {h:"Where you’ll see this", body:[
      "Dating methods appear in the news, in museums and even in efforts to protect wildlife.",
      {table:[["Where","What to look for"],["**News stories**","“Carbon-dated to 3,000 years ago” usually means a range, and it dates a plant or animal, not the whole site. Look for the range and for what was sampled."],["**Museum labels and websites**","“c. 1200 CE” or “900–1100 CE” shows that a date is uncertain. An exact year usually rests on a written date or on tree rings."],["**Dating the recent past**","Nuclear weapons tests in the 1950s and 1960s added extra carbon-14 to the air. Scientists use this “bomb pulse” to date things from recent decades, such as human teeth, which can show a person’s birth year to within about two years."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Radiocarbon dating can date anything, including stone and metal.","It dates once-living material only, back about 50,000 years."],["A radiocarbon date is one exact year.","It is a range with a probability. Tree rings can sometimes give an exact year."],["Lower layers are always older.","Only if they are undisturbed. Pits, burrows and floods can mix layers."],["A coin in a layer gives the layer’s exact date.","It gives a “no earlier than” date. The layer may be much later."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["relative-dating","absolute-dating","stratigraphy","law-of-superposition","dendrochronology","radiocarbon-dating"]}
    ]}
   ],
   try:[
    {id:"e2u9-l6-x1", after:1, type:"sort", q:"Is each statement an example of relative dating or absolute dating?", buckets:["Relative dating","Absolute dating"], items:[
      {t:"The mud layer is older than the burnt floor above it.", b:0, why:"It gives order, not years."},
      {t:"The beam was cut in 1347, according to its tree rings.", b:1, why:"A calendar year: absolute."},
      {t:"This pottery style came after that one.", b:0, why:"An order of styles, without years."},
      {t:"The bone dates to about 2200–2050 BCE.", b:1, why:"A calendar range: absolute."},
      {t:"The wall was built before the road that cuts through it.", b:0, why:"Order only."}]},
    {id:"e2u9-l6-x2", after:2, type:"order", q:"A dig finds these layers, undisturbed. Put them in order from **oldest** to **newest**.", items:[
      {t:"Bedrock with stone tools on it (bottom)", why:"The lowest undisturbed layer was laid down first."},
      {t:"A layer of ash from a fire", why:"Above the bedrock, so later."},
      {t:"A clay floor with pottery", why:"Laid on top of the ash."},
      {t:"A rubbish layer with a coin", why:"Above the floor."},
      {t:"Modern topsoil (top)", why:"The highest layer is the newest."}]},
    {id:"e2u9-l6-x3", after:3, type:"mcq", q:"A coin made in 1590 is found inside a sealed layer. What can you say about the layer?", options:[
      {t:"It was laid down in exactly 1590.", why:"Coins stay in use for years. The coin gives only an earliest date."},
      {t:"It was laid down no earlier than 1590.", ok:true, why:"Right. A layer cannot be sealed before an object inside it existed."},
      {t:"It was laid down before 1590.", why:"That is impossible if the coin is really sealed inside it."},
      {t:"Nothing at all.", why:"The coin gives a useful earliest date."}]},
    {id:"e2u9-l6-x4", after:5, type:"sort", q:"Could radiocarbon dating date each item directly?", buckets:["Yes: once alive","No: never alive"], items:[
      {t:"A piece of charcoal", b:0, why:"Charcoal is burnt wood, which was once alive."},
      {t:"A clay brick", b:1, why:"Clay is a mineral. (Straw mixed into a brick could be dated, though.)"},
      {t:"An animal bone", b:0, why:"Bone comes from a once-living animal."},
      {t:"An iron nail", b:1, why:"Iron was never alive."},
      {t:"A woven cotton cloth", b:0, why:"Cotton comes from a plant."},
      {t:"A stone statue", b:1, why:"Stone was never alive."}]},
    {id:"e2u9-l6-x5", after:5, type:"number", q:"Carbon-14 loses half its amount in about 5,730 years. Roughly how many years would pass before only **one quarter** of the original carbon-14 is left?", answer:11460, tol:60, unit:"years", why:"One quarter is half of a half. That takes two half-lives: 5,730 + 5,730 = 11,460 years.", wrongs:[{v:5730, tol:60, why:"After one half-life, one half is left, not one quarter. You need two half-lives."},{v:22920, tol:100, why:"That is four half-lives, which leaves one sixteenth. One quarter needs two."},{v:17190, tol:100, why:"That is three half-lives, which leaves one eighth."}]},
    {id:"e2u9-l6-x6", after:6, type:"mcq", q:"How did researchers fix the date 1021 CE for wood cut at L’Anse aux Meadows?", options:[
      {t:"They read a date written in a Norse document that archaeologists found buried at the site.", why:"No such document was found. The date came from the wood itself."},
      {t:"They found a solar-storm carbon-14 spike in the rings, then counted rings to the bark.", ok:true, why:"Right. The spike marked a known year, 993 CE. Counting the rings from there out to the bark gave the year of cutting, 1021."},
      {t:"They used the law of superposition alone.", why:"Layers give order, not a single calendar year."},
      {t:"They guessed from the style of the houses.", why:"House styles suggested Norse builders and an 11th-century date, but not an exact year."}]},
    {id:"e2u9-l6-x7", after:7, type:"explain", q:"A news story says, “Scientists have dated this ancient city to exactly 1185 BCE using carbon dating.” Explain what is probably wrong or missing in this claim.", size:"3–5 sentences", model:"Radiocarbon dating gives a range with a probability, not one exact year, so “exactly 1185 BCE” is probably the middle of a range. It also dates the death of a plant or animal, such as a seed or a piece of wood, not the city itself. The material could be older than the building, for example charcoal from an old tree. A careful report would give the calibrated range, say what was dated, and explain which layer it came from.", points:["Says radiocarbon gives a range, not an exact year","Says it dates once-living material, not the city itself","Mentions a limit such as old wood, contamination or context","Says what a careful report would include"]}
   ],
   apply:{intro:"These tasks help you notice dating evidence. Never dig at a historic site: that destroys the evidence and is illegal in many places.",
    tasks:[
     {t:"Find layers in your surroundings", how:["Look at a road cutting, a riverbank, a construction site from a safe public place, or photos of an excavation on a museum website.","Note any layers you can see and put them in order from oldest to newest.","Say which layer might contain something datable, and why."], write:"What I looked at… layers from bottom to top… what might be datable…"},
     {t:"Read a dating result", how:["Find a museum page or news story that reports a radiocarbon or tree-ring date.","Note what material was dated, the range given (if any), and what the date is used to claim.","Ask: is the claim about the material itself, or about something found with it?"], write:"Story or page… material dated… range… claim made… is the claim about the material or something else?…"}
    ],
    proof:"Notes on one set of layers in order. One dating result, with the material, range and claim, and a judgment of whether the claim fits what was dated."},
   read:[{book:"owh1", where:"Chapter 2 “Early Humans”, section 2.1 “Early Human Evolution and Migration”", note:"Background reading. The section gives many dates for early human history built from archaeological finds; it does not explain the dating methods, which is why this lesson does."}],
   sources:[{t:"Douglass, A. E. (1929), The Secret of the Southwest Solved by Talkative Tree Rings, National Geographic Magazine (December 1929), via Laboratory of Tree-Ring Research, University of Arizona", url:"https://sheppard.ltrr.arizona.edu/tour/BridgingTheGap1929-12.pdf"},{t:"Castel-Branco, N. (2024), Thinking the Earth with the body: how the anatomist Nicolaus Steno (1638–1686) read history in the Earth’s strata, Isis 115(2): 312–334", url:"https://doi.org/10.1086/730392"},{t:"Reimer, P. J. et al. (2020), The IntCal20 Northern Hemisphere Radiocarbon Age Calibration Curve (0–55 cal kBP), Radiocarbon 62(4): 725–757", url:"https://doi.org/10.1017/RDC.2020.41"},{t:"Oxford Radiocarbon Accelerator Unit, University of Oxford: Methods (half-life, age limit, materials, pretreatment)", url:"https://radiocarbon.arch.ox.ac.uk/methods"},{t:"Kuitems, M. et al. (2021), Evidence for European presence in the Americas in AD 1021, Nature 601: 388–391", url:"https://doi.org/10.1038/s41586-021-03972-8"},{t:"McIntosh, S. K. (2022), Igbo-Ukwu at 50: A Symposium on Recent Archaeological Research and Analysis, African Archaeological Review 39(4): 369–385", url:"https://doi.org/10.1007/s10437-022-09495-5"},{t:"Shaw, T. (1975), Those Igbo-Ukwu radiocarbon dates: facts, fictions and probabilities, Journal of African History 16(4): 503–517", url:"https://doi.org/10.1017/S0021853700014523"},{t:"Spalding, K. L. et al. (2005), Forensics: age written in teeth by nuclear tests, Nature 437: 333–334", url:"https://doi.org/10.1038/437333a"},{t:"Bayliss, A., Marshall, P., Dee, M. W., Friedrich, M., Heaton, T. J. and Wacker, L. (2020), IntCal20 Tree Rings: An Archaeological SWOT Analysis, Radiocarbon 62(4): 1045–1078", url:"https://www.cambridge.org/core/journals/radiocarbon/article/intcal20-tree-rings-an-archaeological-swot-analysis/3B0B6B44E8ADDE2AF2AFD2D2935C45A8"}]
  },
  /* ===================== LESSON 7 · Cause and consequence ===================== */
  {id:"e2u9-l7", title:"Cause and consequence: why things happened", minutes:90,
   hook:{q:"A railway station opened in a small town in 1870. From 1871 the town’s population grew fast. What can a historian conclude from these two facts alone?", options:["The railway caused the growth","The growth caused the railway","The railway may have helped, but more evidence is needed","Nothing can ever be known about it"], answer:2, reveal:"**More evidence is needed.** One event coming after another does not prove that the first caused the second. Maybe a new mine opened in the same year, and the mine brought both the railway and the workers. A historian would look for who moved to the town and why, and compare similar towns with and without stations. This lesson shows how historians explain causes."},
   goals:[
     "Explain why “after” does not mean “because”",
     "Tell long-term causes from short-term causes and triggers",
     "Describe intended and unintended consequences",
     "Explain contingency: why events could have turned out differently"
   ],
   learn:[
    {h:"A map of deaths in London", body:[
      {lead:"In the last days of August 1854, cholera broke out in Soho, a crowded neighborhood in London."},
      "Within days, hundreds of people died. Most doctors at the time thought cholera spread through bad air. The physician John Snow thought it spread through dirty water.",
      "Snow got the official list of the dead and asked where each family had fetched its water. The deaths clustered around one public water pump, on Broad Street. Then he looked for cases that did not fit. Workers at a brewery near the pump mostly stayed well; according to reports, they were given beer to drink instead of water from the pump.",
      "On September 7, Snow presented his evidence to local officials, and the next day they had the pump’s handle removed. Later he published his famous map of the deaths, which Unit 5 showed. This lesson explains how historians test causes, and Snow’s method comes back at the end."
    ]},
    {h:"After is not the same as because", body:[
      {lead:"A timeline shows order. It does not show why."},
      "A **chronology** lists events in the order they happened. It is the frame for history. But when one event follows another, it is tempting to think the first caused the second. This mistake is called the [[post-hoc-fallacy|post hoc fallacy]], from the Latin *post hoc, ergo propter hoc*, “after this, therefore because of this”.",
      "[[causation|Causation]] means one thing actually helped to produce another. In Sociology you met the difference between correlation and causation ({{correlation-causation}}). Historians face the same problem, but they cannot run experiments. They cannot rerun 1870 without the railway. Instead, they look for:",
      {list:[
        "**A mechanism:** how exactly could A lead to B? Did the railway lower the cost of sending goods? Did people say they moved because of it?",
        "**Timing that fits:** did the change start where and when the cause could reach?",
        "**Comparison:** did similar places without the cause change in the same way?",
        "**People’s own words:** letters, speeches or records that show why people acted."
      ]},
      {key:"Order is not cause. A historian needs a mechanism, evidence and, where possible, comparison."}
    ]},
    {h:"Long-term and short-term causes", body:[
      "Big events usually have many causes, working over different spans of time.",
      {list:[
        "[[long-term-cause|Long-term causes]] (also called underlying causes) build up over years, decades or centuries. They make an event possible or likely.",
        "[[short-term-cause|Short-term causes]] act in the months or days before. They make it happen at that moment.",
        "A **trigger** is the final event that sets it off. Without the deeper causes, a trigger would usually not be enough."
      ]},
      "Here is a real example. In May 1453, the army of the Ottoman sultan Mehmed II took Constantinople, the capital of the Byzantine Empire.",
      {fig:'<svg viewBox="0 0 340 370"><defs><marker id="e2u9-l7-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><text x="170" y="20" text-anchor="middle">Long-term causes</text><rect class="d-lup" x="10" y="30" width="155" height="62" rx="8" stroke-width="2"/><text class="s" x="20" y="50">Byzantine empire had</text><text class="s" x="20" y="66">shrunk for centuries</text><text class="s" x="20" y="82">(sack of 1204)</text><rect class="d-lup" x="175" y="30" width="155" height="62" rx="8" stroke-width="2"/><text class="s" x="185" y="50">Ottoman state grew</text><text class="s" x="185" y="66">in Anatolia and the</text><text class="s" x="185" y="82">Balkans, 1300s–1400s</text><text x="170" y="122" text-anchor="middle">Short-term causes</text><rect class="d-sage" x="10" y="132" width="155" height="62" rx="8" stroke-width="2"/><text class="s" x="20" y="152">Mehmed II, sultan</text><text class="s" x="20" y="168">from 1451, plans</text><text class="s" x="20" y="184">a siege</text><rect class="d-sage" x="175" y="132" width="155" height="62" rx="8" stroke-width="2"/><text class="s" x="185" y="152">Large cannons;</text><text class="s" x="185" y="168">little help from</text><text class="s" x="185" y="184">western Europe</text><text x="170" y="224" text-anchor="middle">Trigger</text><rect class="d-gold" x="60" y="234" width="220" height="44" rx="8" stroke-width="2"/><text class="s" x="170" y="261" text-anchor="middle">Final assault, May 29, 1453</text><path class="d-ink" d="M87 92 L87 132" stroke-width="2" fill="none" marker-end="url(#e2u9-l7-ar)"/><path class="d-ink" d="M252 92 L252 132" stroke-width="2" fill="none" marker-end="url(#e2u9-l7-ar)"/><path class="d-ink" d="M87 194 L140 234" stroke-width="2" fill="none" marker-end="url(#e2u9-l7-ar)"/><path class="d-ink" d="M252 194 L200 234" stroke-width="2" fill="none" marker-end="url(#e2u9-l7-ar)"/><path class="d-ink" d="M170 278 L170 300" stroke-width="2" fill="none" marker-end="url(#e2u9-l7-ar)"/><rect class="d-rose" x="40" y="304" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="326" text-anchor="middle">Constantinople falls</text><text class="s" x="170" y="344" text-anchor="middle">becomes the Ottoman capital</text></svg>', alt:"A causes diagram. The top row shows long-term causes. The Byzantine empire had shrunk for centuries, including the sack of 1204. The Ottoman state grew in Anatolia and the Balkans in the 1300s and 1400s. The middle row shows short-term causes. Mehmed II, sultan from 1451, plans a siege. There are large cannons, and little help from western Europe. Arrows lead to the trigger, the final assault on May 29, 1453, and then to the result: Constantinople falls and becomes the Ottoman capital.", cap:"Causes at different time scales. The arrows show how they fed into one another."},
      {ex:"**Long-term:** The Byzantine Empire had lost most of its land over centuries. In 1204 crusader armies had captured and looted Constantinople itself, and the empire never fully recovered. Meanwhile, the Ottoman state expanded through Anatolia and the Balkans and surrounded the city.\n**Short-term:** Mehmed II became sultan in 1451 and set out to take the city. He built a fortress on the Bosporus to control shipping and brought very large cannons to break the old walls. Help from western Europe was small.\n**Trigger:** The final assault on May 29, 1453, after a siege of about seven weeks.", label:"Example: causes on three time scales"},
      "The OpenStax companion book uses a similar idea. It ranks causes from the immediate spark to the broad background, and uses this same siege as an example."
    ]},
    {h:"People and conditions", body:[
      "Historians explain events through two kinds of causes that work together.",
      {list:[
        "**Actors:** people and organizations that make choices. Mehmed II decided to attack. Governments pass laws. Companies set wages. Armies follow orders, and commanders give them.",
        "**Conditions:** the situation that shapes their choices. Examples are geography, climate, money, technology, beliefs and the strength of rivals."
      ]},
      "Good explanations include both. Conditions make some choices easier and others harder. But conditions do not act by themselves. When a history says “the city was taken” or “the policy caused hunger”, a careful reader asks: who took it? Who made the policy? Naming the people and institutions who acted, where the evidence shows them, is part of explaining causes. Lesson 9 returns to this.",
      {tip:"Sort causes into types, so you don’t miss any. Look for power and government, money and trade, groups in society, beliefs, tools, nature and the weather, and the choices of single people."}
    ]},
    {h:"Consequences: intended and unintended", body:[
      "A **consequence** is a result. Historians separate:",
      {list:[
        "**Intended consequences:** what the actors wanted. Mehmed II wanted the city, and he made it his capital.",
        "**Unintended consequences:** results nobody planned. Some Greek scholars moved to Italy, carrying manuscripts. How much this helped the Italian Renaissance is debated. Many scholars point out that Greek learning was already reaching Italy before 1453.",
        "**Short-term and long-term consequences:** some appear at once; others take generations."
      ]},
      {warn:"Older textbooks often said that the fall of Constantinople “closed the trade routes”. So, they said, Europeans had to sail around Africa. Many historians now doubt this. Trade with the Ottoman Empire went on, and Portuguese ships had sailed along the African coast for decades before 1453. So a neat story about causes did not survive a closer look at the evidence."},
      {h:"Consequences far away: Tambora, 1815"},
      "In April 1815 Mount Tambora, a volcano on the island of Sumbawa in today’s Indonesia, erupted. It was the largest eruption anywhere since 1257. Tens of thousands of people on Sumbawa and nearby islands died, in the eruption itself and from the hunger and disease that followed.",
      "The eruption sent a haze of tiny particles high into the air. The haze spread around the world and cooled the climate. Nobody at the time made the connection; scientists showed it much later.",
      {table:[["Place","What happened in 1816–1817"],["New England, United States","Snow and frost in June 1816, and poor harvests"],["Western Europe","A cold, wet summer, failed crops and high food prices. 1816 was called “the year without a summer”"],["Yunnan, southwestern China","A large famine"],["Lake Geneva, Switzerland","Constant rain kept a group of writers indoors in the summer of 1816. The stay inspired Mary Shelley to write *Frankenstein*"]]},
      "No one intended any of these results. But how much people suffered also depended on human choices, such as how rulers, officials and landowners responded to the shortages."
    ]},
    {h:"Contingency: it didn’t have to happen", body:[
      "**[[contingency|Contingency]]** means that events depend on many things that could have turned out differently: a choice, an accident, the weather, an illness. History is not a machine that had to produce the world we know.",
      {ex:"In 1274 and 1281, the Yuan dynasty of Kublai Khan sent two invasion fleets against Japan. Both failed.\nIn 1281, a typhoon struck the fleet at anchor and destroyed much of it. The storms were later called *kamikaze*, “divine wind”.\nBut the storms were not the whole story. After 1274, Japan’s military government had built a stone wall about 20 km long and up to about 3 meters high along Hakata Bay, and in 1281 defenders kept part of the invading army from landing.\nHistorians weigh the storms (chance) against the defenses (human choices). Both mattered.", label:"Example: weather and choices"},
      "To think about contingency, historians sometimes ask a [[counterfactual]] question: what if this one thing had been different? Used carefully, a counterfactual helps you see which causes really mattered. Used carelessly, it becomes fiction. Good counterfactuals change one small thing and stay close to the evidence."
    ]},
    {h:"Weighing causes", body:[
      "Historians rarely stop at a list of causes. They argue about which mattered most. To do this, they ask:",
      {ol:[
        "Would the event have happened without this cause? If yes, it may be less important.",
        "Did this cause make other causes possible? Deep causes often feed short-term ones.",
        "What does the evidence say about the actors’ own reasons?"
      ]},
      "Two historians can agree on all the causes and still disagree on their weight. That is normal. What matters is that each argument shows its evidence.",
      {key:"Explaining an event means ranking and connecting causes, not just listing them."}
    ]},
    {h:"Testing a cause: back to the railway", body:[
      "Go back to the hook. A railway station opened in 1870, and the town grew fast from 1871. How would a historian test whether the railway caused the growth?",
      {ex:"1. **Mechanism:** freight records show that the cost of sending timber to the coast fell by half after 1870. Sawmills opened near the station. That is a clear way the railway could have brought jobs.\n2. **Timing:** the sawmills opened in 1871 and 1872, just after the railway, and most new residents arrived in those years.\n3. **Comparison:** a similar town 30 kilometers away, with no station, did not grow in the same years.\n4. **People’s own words:** letters from new residents mention jobs at the sawmills.\n**Conclusion:** the railway was probably an important cause, working through cheaper transport and new jobs. A careful historian would still check other possible causes, such as a new mine or a famine elsewhere that pushed people to move.", label:"Example: four tests for a cause (invented town)"},
      "Notice that the conclusion says “probably” and “an important cause”, not “the only cause”. Historians usually speak in degrees of confidence, because the evidence is rarely complete.",
      {h:"The same tests in 1854"},
      "John Snow, in the opening scene, used the same four tests.",
      {table:[["Test","Snow’s evidence"],["Mechanism","Cholera spread through water made dirty by the waste of sick people. Later, a local clergyman, Henry Whitehead, traced the outbreak to a cesspool next to the well, where a sick baby’s diapers had been washed."],["Timing","The deaths came in a sudden burst, among people who had drunk water from the pump."],["Comparison","The brewery workers, who drank beer instead of pump water, did not get cholera."],["People’s own words","Families told Snow where they had fetched their water."]]},
      "Snow was careful about the result. He noted that the outbreak was already falling when the handle was removed, so the removal alone could not prove his case. His argument rested on all the evidence together."
    ]},
    {h:"Where you’ll see this", body:[
      "Confusing “after” with “because” is one of the most common mistakes online.",
      {table:[["Where","What to ask"],["**Health headlines** (“People who drink coffee live longer”)","Is this a cause, or only a link? Could something else explain both?"],["**Charts shared on social media**","Two lines rising together do not prove that one causes the other. Some websites collect funny examples of numbers that rise and fall together by chance."],["**Maps of data**","Like Snow’s map, a map can show a pattern. You still need a mechanism and a comparison to show a cause."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["If B happened after A, A caused B.","Order is not cause. Look for a mechanism and evidence."],["Big events have one cause.","They usually have many causes over different time spans."],["The trigger is the most important cause.","A trigger sets off an event that deeper causes had made likely."],["What happened was bound to happen.","Contingency: choices, chance and timing could have changed the outcome."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["chronology","long-term-cause","short-term-cause","historical-trigger","contingency"]}
    ]}
   ],
   try:[
    {id:"e2u9-l7-x1", after:1, type:"spot", q:"A blog post explains a town’s history. Tap the claims that confuse “after” with “because”.", ask:"post hoc mistakes", parts:[
      "Our town has a long story. ",
      {t:"The new mayor took office in 1902, so the factory that opened in 1903 was her achievement.", flag:true, why:"The factory opened after she took office, but the post gives no evidence that she brought it."},
      " ",
      {t:"Town records show that the council voted to build the bridge in 1910.", flag:false, why:"This reports a recorded decision. No causal leap is made."},
      " ",
      {t:"A comet was seen in 1910, and that year the harvest failed, so the comet ruined the harvest.", flag:true, why:"Two events in one year do not show cause. Weather records would be better evidence."},
      " ",
      {t:"Letters from 1925 show families moving here because the new railway made jobs easier to reach.", flag:false, why:"People’s own words give a reason, which is real evidence for a cause."}]},
    {id:"e2u9-l7-x2", after:2, type:"sort", q:"For the fall of Constantinople in 1453, sort each item.", buckets:["Long-term cause","Short-term cause","Trigger"], items:[
      {t:"The Byzantine Empire had shrunk over centuries", b:0, why:"A slow loss of land and strength over a long time."},
      {t:"The looting of the city by crusader armies in 1204", b:0, why:"Two and a half centuries earlier, it weakened the empire for good."},
      {t:"Mehmed II became sultan in 1451 and prepared a siege", b:1, why:"A decision in the years just before."},
      {t:"Large cannons were brought to break the walls", b:1, why:"Preparations in the months before."},
      {t:"The final assault of May 29, 1453", b:2, why:"The event that set off the fall."}]},
    {id:"e2u9-l7-x3", after:3, type:"mcq", q:"A textbook says, “In the 1840s, a famine spread across the region.” Which question best follows this lesson’s advice about causes?", options:[
      {t:"Which actors and policies, if any, made the famine worse, and what is the evidence?", ok:true, why:"Right. Conditions such as crop disease matter, but historians also ask who made decisions and what those decisions did."},
      {t:"How many words does the textbook use for the famine, compared with other events in the chapter?", why:"Word count says little about causes."},
      {t:"Was the famine before or after 1800?", why:"The date is already given. The question is why it happened and who acted."},
      {t:"Is it sad?", why:"It is, but that question does not help explain causes."}]},
    {id:"e2u9-l7-x4", after:4, type:"sort", q:"Sort these consequences of the fall of Constantinople.", buckets:["Intended by Mehmed II","Unintended or debated"], items:[
      {t:"The city became the Ottoman capital", b:0, why:"This was Mehmed’s aim."},
      {t:"The Ottomans controlled the straits between the Black Sea and the Mediterranean", b:0, why:"Controlling shipping was part of his plan, as his new fortress shows."},
      {t:"Some Greek scholars moved to Italy with manuscripts", b:1, why:"Not planned by Mehmed; its effect on the Renaissance is debated."},
      {t:"Europeans looked for sea routes to Asia", b:1, why:"Older textbooks linked this to 1453, but many historians now doubt a direct link."}]},
    {id:"e2u9-l7-x5", after:5, type:"mcq", q:"What does **contingency** mean in history?", options:[
      {t:"Every event was bound to happen exactly as it did, so studying causes is not really needed.", why:"That is the opposite of contingency."},
      {t:"Outcomes depended on things that could have gone differently.", ok:true, why:"Right. Choices, chance and timing all mattered."},
      {t:"Only individuals, not conditions, cause events.", why:"Contingency is about uncertainty in outcomes, not about which kind of cause matters."},
      {t:"Historians cannot explain anything.", why:"Contingency makes explanation more careful, not impossible."}]},
    {id:"e2u9-l7-x6", after:5, type:"mcq", q:"Which is the **best** counterfactual question for weighing the causes of the failed invasion of 1281?", options:[
      {t:"What if the Yuan fleet had had modern aircraft?", why:"This changes too much and moves far from the evidence."},
      {t:"What if the 1281 typhoon had arrived a few weeks later?", ok:true, why:"Right. It changes one thing and helps weigh the storm against the defenses."},
      {t:"What if Japan had been in a different ocean?", why:"Changing geography this much tells us nothing useful about real causes."},
      {t:"What if nobody had lived in Japan?", why:"This removes the whole situation, so it cannot help weigh causes."}]},
    {id:"e2u9-l7-x7", after:6, type:"explain", q:"Explain the difference between a long-term cause and a trigger. Use the fall of Constantinople in 1453, or another example, and say why historians need both.", size:"3–5 sentences", model:"A long-term cause builds up over a long time and makes an event possible or likely. A trigger is the final event that sets it off. For Constantinople, two long-term causes were the Byzantine Empire’s slow loss of strength since the sack of 1204 and the growth of the Ottoman state. The final assault of May 29, 1453 was the trigger. Historians need both. A trigger alone would not have been enough without the deeper causes. And the deeper causes don’t explain why it happened at that moment.", points:["Defines a long-term cause","Defines a trigger","Gives an example of each","Explains why both are needed"]}
   ],
   apply:{intro:"These tasks practice causal thinking on events you choose. Pick events that are well documented.",
    tasks:[
     {t:"Build a causes diagram", how:["Choose a historical event you know a little about, from any region. Read a short encyclopedia article on it.","Write two long-term causes, two short-term causes and one trigger.","Draw arrows to show which causes fed into others. Then name the actors (people, governments, companies) behind each cause, where the article shows them."], write:"Event… long-term causes… short-term causes… trigger… actors named… which arrow I am least sure about…"},
     {t:"Test a causal claim", how:["Find a sentence in a news story or post that claims one historical event caused another.","Ask: is there a mechanism? Does the timing fit? Is there a comparison? Are people’s own reasons shown?","Decide whether the claim is well supported, weak, or a post hoc mistake."], write:"Claim… mechanism… timing… comparison… people’s reasons… my judgment…"}
    ],
    proof:"A causes diagram with long-term causes, short-term causes, a trigger and named actors. One causal claim tested with the four questions."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.3 “Causation and Interpretation in History” (part “Levels of Causation”)", note:"Read it after this lesson. It ranks causes from the immediate spark to the background, with Pearl Harbor and Mehmed II’s siege of Constantinople as examples."}],
   sources:[{t:"Kordas, A. et al. (2023), World History Volume 1, to 1500, section 1.3 Causation and Interpretation in History, OpenStax", url:"https://openstax.org/books/world-history-volume-1/pages/1-3-causation-and-interpretation-in-history"},{t:"Frerichs, R. R., The Broad Street pump outbreak, 1854 (John Snow site), UCLA Fielding School of Public Health; with Paneth, N. et al. (1998), A rivalry of foulness, American Journal of Public Health 88(10): 1545–1553", url:"https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_f.html"},{t:"Reid, M. (2022), John Snow Hunts the Blue Death, Distillations, Science History Institute", url:"https://sciencehistory.org/distillations/john-snow-hunts-the-blue-death"},{t:"Pears, E. (1903), The Destruction of the Greek Empire and the Story of the Capture of Constantinople by the Turks, Longmans, Green (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/58119"},{t:"Lybyer, A. H. (1915), The Influence of the Rise of the Ottoman Turks upon the Routes of Oriental Trade, English Historical Review 30: 577–588 (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/50860"},{t:"Raible, C. C. et al. (2016), Tambora 1815 as a test case for high impact volcanic eruptions: Earth system effects, WIREs Climate Change", url:"https://doi.org/10.1002/wcc.407"},{t:"Brönnimann, S. and Krämer, D. (2016), Tambora and the “Year Without a Summer” of 1816, Geographica Bernensia G90, University of Bern", url:"https://doi.org/10.4480/GB2016.G90.01"},{t:"Wakabayashi, H. (2004), review of T. Conlan, In Little Need of Divine Intervention (Cornell East Asia Series), Japanese Journal of Religious Studies 31(1): 209–213; Fukuoka City, Time Trip! cultural properties map (2023)", url:"https://nirc.nanzan-u.ac.jp/journal/6/article/1142/pdf/download"},{t:"Snow, J. (1855), On the Mode of Communication of Cholera, 2nd ed., John Churchill, London (primary)", url:"https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_f.html"},{t:"Woodruff, J. D., Kanamaru, K., Kundu, S. and Cook, T. L. (2015), Depositional evidence for the Kamikaze typhoons and links to changes in typhoon climatology, Geology 43(1): 1–4", url:"https://doi.org/10.1130/G36209.1"},{t:"Harris, J., Refugees and International Networks after the Fall of Constantinople (1453–1475), Royal Holloway, University of London (accepted manuscript); Burri, R. (2018), review of N. G. Wilson, From Byzantium to Italy, 2nd ed., Bryn Mawr Classical Review 2018.03.57", url:"https://pure.royalholloway.ac.uk/files/39655620/Accepted_Manuscript.pdf"}]
  },
  /* ===================== LESSON 8 · Continuity and change ===================== */
  {id:"e2u9-l8", title:"Continuity and change: what changed, what stayed, and for whom", minutes:85,
   hook:{q:"Which is the oldest surviving printed book that carries its own date?", options:["Gutenberg’s Bible, printed in Germany in the 1450s","The Diamond Sutra, printed in China in 868 CE","The Jikji, printed in Korea in 1377","A book printed in Venice around 1500"], answer:1, reveal:"**The Diamond Sutra, from 868 CE.** This Buddhist text, printed from carved wooden blocks, was found near Dunhuang in western China and is now in the British Library. Earlier printing existed, but this is the oldest surviving printed book with a date. The Jikji, printed in Korea in 1377, is the oldest surviving book printed with movable metal type. Printing grew over many centuries and in several places. This lesson asks how historians describe change like this, and what stays the same."},
   goals:[
     "Explain continuity and change, and why historians study both",
     "Describe the pace and direction of change without assuming progress",
     "Explain what a turning point is and why turning points are debated",
     "Explain periodization and why period labels differ between regions"
   ],
   learn:[
    {h:"A book in a Paris library", body:[
      {lead:"In 1972, a small, worn book went on display at the National Library of France in Paris. A Korean historian working there, Park Byeong-seon, had found it in the collection."},
      "Its short title is *Jikji*. It is a collection of Buddhist teachings, and a note at the end says it was printed with metal type at Heungdeok Temple, in Cheongju, Korea, in 1377. Only the second of its two volumes survives from this metal-type printing. The full text survives in Korea in a woodblock edition of 1378.",
      "Victor Collin de Plancy, a French diplomat in Seoul during the reign of King Gojong (1863–1907), had acquired the book in Korea. In 1911 it was sold to the collector Henri Vever, who left it to the library in his will in 1950. Park studied it with care. It was shown at an exhibition for the International Book Year, and it became known as the oldest surviving book printed with movable metal type: 78 years older than Gutenberg’s Bible.",
      "The find changed the story of printing. It also raises this lesson’s questions: what changed, what stayed the same, and for whom?"
    ]},
    {h:"Two questions at once", body:[
      {lead:"Historians ask what changed. They also ask what stayed the same."},
      "**Change** is a difference between one time and another: a new technology, a new law, a new ruler, new ideas. **[[historical-continuity|Continuity]]** is what stayed the same across the same period: a language, a way of farming, a religious practice, a family structure.",
      "Both matter. A history that shows only change makes the past look like a series of sudden breaks. A history that shows only continuity makes the past look frozen. Most real periods have a mix: some things change fast, others slowly, others hardly at all.",
      {key:"For any period, ask: what changed, what stayed the same, how fast, and for whom?"}
    ]},
    {h:"An example: printing", body:[
      "Printing is often told as a sudden revolution. The evidence shows a longer, more connected story.",
      {fig:'<svg viewBox="0 0 340 360"><path class="d-ink" d="M40 20 L40 340" stroke-width="3"/><circle class="d-gold" cx="40" cy="40" r="7" stroke-width="2"/><text x="60" y="38">868 CE, China</text><text class="s" x="60" y="56">Diamond Sutra: oldest dated</text><text class="s" x="60" y="72">printed book (woodblocks)</text><circle class="d-gold" cx="40" cy="110" r="7" stroke-width="2"/><text x="60" y="108">1040s, China</text><text class="s" x="60" y="126">Bi Sheng’s movable clay type,</text><text class="s" x="60" y="142">described by Shen Kuo</text><circle class="d-gold" cx="40" cy="180" r="7" stroke-width="2"/><text x="60" y="178">1377, Korea</text><text class="s" x="60" y="196">Jikji: oldest surviving book</text><text class="s" x="60" y="212">printed with metal type</text><circle class="d-gold" cx="40" cy="250" r="7" stroke-width="2"/><text x="60" y="248">1452–1455, Germany</text><text class="s" x="60" y="266">Gutenberg’s 42-line Bible</text><rect class="d-sage" x="20" y="292" width="310" height="48" rx="8" stroke-width="2"/><text class="s" x="34" y="312">Continuity: hand-copied manuscripts</text><text class="s" x="34" y="330">and spoken teaching went on for centuries</text></svg>', alt:"A timeline of printing, from top to bottom. In 868 CE in China, the Diamond Sutra was printed from wooden blocks. It is the oldest printed book with a date. In the 1040s in China, Bi Sheng made type from clay, as Shen Kuo wrote. In 1377 in Korea, the Jikji was printed with metal type. From 1452 to 1455 in Germany, Gutenberg printed his Bible. A box at the bottom says that copying books by hand, and teaching by speech, went on for centuries.", cap:"Printing developed over about 600 years, in several places. Older ways of sharing knowledge continued alongside it."},
      {ex:"**What changed:** books could be copied faster and in larger numbers. In Europe after the 1450s, printing spread quickly to many cities.\n**What stayed the same:** in many places, scribes went on copying manuscripts for centuries. Most people still could not read, so speech, songs, sermons and pictures remained the main ways most people learned.\n**For whom:** printing changed life fast for scholars, merchants and officials. For many farmers, daily life changed much more slowly.\n**Pace:** the change was gradual and uneven. It took centuries, not years, for printed books to reach most people.", label:"Example: change and continuity in printing"},
      "Notice that much of this story is Asian. Printing had a long history in East Asia before it reached Europe. Historians still debate whether East Asian methods influenced European printers, and how much.",
      "The *Jikji*, from the opening scene, is part of this story. It was printed in Korea and is now kept in France, so a historian of printing needs evidence from more than one country."
    ]},
    {h:"Pace, direction and progress", body:[
      "Change can be described in several ways:",
      {table:[["Question","Possible answers"],["How fast?","Sudden (a revolution, a disaster) or gradual (over generations)"],["How widespread?","Everywhere, or only in some places or groups"],["Which direction?","Improvement for some, decline for others, or simply different"],["Lasting?","Permanent, or later reversed"]]},
      "A common mistake is to assume that change always means **progress**: that history moves steadily toward something better, and that the present is the goal. Historians are careful with this idea. A change can make life better for some people and worse for others at the same time. A new road can bring trade to a town and destroy a forest that another community depended on.",
      "How do historians spot continuity in the evidence? They look for things that repeat. The same tools may appear in layer after layer at a site. The same place names may appear in records centuries apart. Tax lists may show the same crops, grown on the same fields, for generations. Wills and contracts may use the same phrases for hundreds of years. Repetition like this is easy to miss, because it is not dramatic. But it shows how most people lived most of the time.",
      {warn:"Don’t judge every past society by how close it came to today’s world. Historians call that way of thinking teleological history: it treats the present as the goal the past was moving toward. It hides the choices and alternatives that people really had."},
      {h:"Lost, kept and revived: Pacific wayfinding"},
      "Change does not always go one way. For centuries, Pacific Islanders sailed great distances by reading the stars, the waves and the birds. By the 1970s, no living Hawaiian knew the old ways of deep-sea navigation. But they were still passed down in a few places, such as the island of Satawal in Micronesia.",
      {table:[["Year","What happened"],["1975","The Polynesian Voyaging Society in Hawaiʻi launched a traditional double-hulled canoe, *Hōkūleʻa*"],["1976","*Hōkūleʻa* sailed from Hawaiʻi to Tahiti without modern instruments. The navigator was Mau Piailug of Satawal"],["1980","Nainoa Thompson, who learned from Piailug, became the first Native Hawaiian in modern times to navigate the same voyage without instruments"]]},
      "The voyage also tested an interpretation. Some writers had argued that the first Pacific Islanders reached their islands mostly by drifting. *Hōkūleʻa* showed that planned voyages with traditional navigation were possible. Continuity, loss and revival all belong to this one story."
    ]},
    {h:"Turning points", body:[
      "A **turning point** in history is a moment after which things went in a clearly different direction. Historians often name events as turning points: a battle, a revolution, an invention, a pandemic.",
      "Turning points are interpretations, not facts. To test one, compare before and after:",
      {ol:[
        "What was the direction of change before the event?",
        "What was the direction after?",
        "Did the event cause the change in direction, or was the change already happening?",
        "Was it a turning point for everyone, or only for some groups or regions?"
      ]},
      {ex:"Claim: “1453 was a turning point in world history.”\nFor the people of Constantinople and for the Ottoman state: clearly yes. The city became the capital of a large empire for centuries.\nFor a farmer in the Andes or in southern Africa: there is no sign that it changed anything in their lifetime.\nSo a careful historian would say: “1453 was a turning point for the eastern Mediterranean.”", label:"Example: testing a turning point"}
    ]},
    {h:"Periodization: dividing up time", body:[
      "To make the past easier to study, historians divide it into periods with names. This is called [[periodization]]. Periods are useful labels, but they are made by people, often long after the time they describe.",
      {list:[
        "Chinese history is often divided by ruling dynasties, such as the Han, Tang, Song and Ming.",
        "Japanese history uses periods such as the Edo period (1603–1868). Then the Tokugawa shoguns ruled from Edo, now Tokyo.",
        "European history is often divided into ancient, medieval (the “Middle Ages”) and modern. The idea of a “Middle Ages” was invented by Europeans who saw it as a gap between ancient Rome and their own time.",
        "Archaeologists use periods based on tools and materials, such as the Stone Age, Bronze Age and Iron Age. These periods began at different times in different regions, and some regions never had a Bronze Age at all."
      ]},
      "Period labels can carry judgments. Many historians avoid the phrase “Dark Ages” for early medieval Europe, because it suggests that nothing of value happened, which the evidence does not support. The same centuries were a time of great learning in the Islamic world and in Tang China.",
      {tip:"When you meet a period name, ask: who named it, when, and does it fit the region I am studying?"}
    ]},
    {h:"Change for whom?", body:[
      "The same change can feel very different to different groups. Historians ask who gained, who lost, and who hardly noticed.",
      {ex:"An invented country builds a national railway between 1880 and 1900.\n**Merchants in the port city:** gain a great deal. Goods reach the coast faster and more cheaply.\n**Farmers near the line:** many can now sell crops in distant markets. Some grow richer; others lose out to cheaper grain brought from elsewhere.\n**Wagon drivers and river boat crews:** many lose their work.\n**People whose land was taken for the line:** lose homes and fields. Records show whether the government paid them, and how much.\n**Villages far from the line:** for decades, daily life changes little.\nOne change, at least five experiences. A history that says only “the railway brought progress” tells the merchants’ story and leaves out the rest.", label:"Example: one change, many experiences"},
      "Asking “for whom?” also helps you notice who made the change happen. In this example, the government and the railway companies chose the route. Their decisions decided who gained and who lost."
    ]},
    {h:"Where you’ll see this", body:[
      "Old habits survive inside new technology. That is continuity.",
      {table:[["What you see","Where it came from"],["**The QWERTY keyboard** on your phone","The letter layout of the Sholes and Glidden typewriter, sold from 1874"],["**The “save” icon** in many apps","A floppy disk, a way of storing files that most young people have never used"],["**“Cc” in an email**","A mark from the days of carbon paper, when a typist made extra copies of a letter for other readers"],["**“Dialing” a number**","Telephones with a turning dial"]]},
      "Each one is a small continuity inside a big change. Ask this lesson’s questions: what changed, what stayed, and for whom?"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["History is only about change.","Continuity is just as important. Many things change slowly or not at all."],["Change always means progress.","A change can help some people and harm others. It can also be reversed."],["Turning points are facts everyone agrees on.","They are interpretations, and may apply only to some places or groups."],["Periods like “the Middle Ages” exist naturally.","People made them up, and they fit some regions better than others."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["historical-continuity","periodization","teleology-history"]}
    ]}
   ],
   try:[
    {id:"e2u9-l8-x1", after:2, type:"sort", q:"A town between 1850 and 1950. Sort each item.", buckets:["Change","Continuity"], items:[
      {t:"A railway reached the town in 1880.", b:0, why:"Something new appeared."},
      {t:"Most families still grew rice on the same fields.", b:1, why:"The main way of farming stayed the same."},
      {t:"The local language was still spoken at home.", b:1, why:"Language continued."},
      {t:"A primary school opened, and more children learned to read.", b:0, why:"New schooling and literacy are changes."},
      {t:"The spring festival was held every year, as before.", b:1, why:"A tradition that continued."},
      {t:"Electric lights reached the main street in 1930.", b:0, why:"A new technology."}]},
    {id:"e2u9-l8-x2", after:2, type:"order", q:"Put these steps in the history of printing in order.", items:[
      {t:"The Diamond Sutra is printed from woodblocks in China", why:"868 CE: the oldest surviving dated printed book."},
      {t:"Bi Sheng makes movable type from clay", why:"The 1040s, according to the scholar Shen Kuo."},
      {t:"The Jikji is printed with metal type in Korea", why:"1377."},
      {t:"Gutenberg’s 42-line Bible is printed in Germany", why:"1452–1455."}]},
    {id:"e2u9-l8-x3", after:3, type:"mcq", q:"A new dam brings electricity to a city in 1960 and floods the valley where several villages had farmed for centuries. How would a historian describe this change?", options:[
      {t:"As progress, because electricity is modern", why:"This ignores the people whose land was flooded."},
      {t:"As a change with gains for some and losses for others", ok:true, why:"Right. Ask “for whom?”: the city gained power, while the villagers lost homes and land."},
      {t:"As decline, because villages were lost", why:"This ignores the gains for the city. Both sides belong in the account."},
      {t:"As continuity, because farming went on elsewhere", why:"The flooding was a major change for the villages."}]},
    {id:"e2u9-l8-x4", after:4, type:"mcq", q:"A documentary calls one battle “the turning point that changed the whole world”. What is the best question to test this?", options:[
      {t:"Did the direction of change differ before and after, and for whom?", ok:true, why:"Right. A turning point must change direction, and it may apply only to some places or groups."},
      {t:"How many soldiers fought in it?", why:"Size alone does not make an event a turning point."},
      {t:"Is the documentary well made and enjoyable to watch from start to finish?", why:"Quality of filming doesn’t test the claim."},
      {t:"Was it on a famous date?", why:"Fame does not show a change of direction."}]},
    {id:"e2u9-l8-x5", after:5, type:"match", q:"Match each period label with a note about it.", pairs:[
      ["Edo period","Japan under the Tokugawa shoguns, 1603–1868","Named after Edo, the seat of the shoguns."],
      ["Ming dynasty","A period of Chinese history named after a ruling family","Chinese history is often divided by dynasty."],
      ["Middle Ages","A European label for the time between ancient Rome and the early modern period","It fits Europe better than other regions."],
      ["Bronze Age","A period named after a material, which began at different times in different regions","Some regions never had a Bronze Age."]]},
    {id:"e2u9-l8-x6", after:5, type:"mcq", q:"Why do many historians avoid calling early medieval Europe “the Dark Ages”?", options:[
      {t:"The label suggests nothing of value happened, which the evidence does not support", ok:true, why:"Right. Learning, trade and art continued, and other regions had great centers of learning at the same time."},
      {t:"Because the period did not exist", why:"The centuries existed. The problem is the judgment in the label."},
      {t:"Because there are no written sources at all from Europe in those centuries, only objects", why:"Many written sources survive from those centuries."},
      {t:"Because the label is too long", why:"Length is not the issue."}]},
    {id:"e2u9-l8-x7", after:6, type:"explain", q:"Explain why historians study continuity as well as change. Use an example from this lesson or your own.", size:"3–4 sentences", model:"If you look only at change, the past seems like a series of sudden breaks, and you miss how most people lived. Continuity shows what stayed the same, often for most people. For example, after printing spread in Europe, scribes still copied manuscripts and most people still learned through speech and pictures, because they could not read. Asking what changed, what stayed and for whom gives a more accurate picture.", points:["Explains that change alone gives a misleading picture","Defines or describes continuity","Gives an example with both change and continuity","Mentions “for whom” or uneven change"]}
   ],
   apply:{intro:"These tasks use public sources about places and objects around you.",
    tasks:[
     {t:"Trace a street or building over time", how:["Choose a street, building or neighborhood. Find old photos, maps or descriptions in a library, museum or local history website.","List three things that changed and three that stayed the same.","For one change, ask who gained and who lost."], write:"Place… changes… continuities… one change: who gained, who lost…"},
     {t:"Check a period label", how:["Find a period name in a museum, a textbook or a reference site. It could be a dynasty, an era or “the Middle Ages”.","Find out who named it and when, if you can, and which region it describes.","Decide whether it would fit a different region."], write:"Period name… region… who named it and when… would it fit another region?…"}
    ],
    proof:"Three changes and three continuities for one place, with who gained and lost from one change. Notes on one period label and where it fits."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.3 “Causation and Interpretation in History” (part “Interpretation in History”)", note:"Background reading. The section criticizes “progressive” or teleological history and shows how different schools describe change over time."}],
   sources:[{t:"Bibliothèque nationale de France, Jikji, a treasure of world printing", url:"https://www.bnf.fr/en/jikji-treasure-world-printing"},{t:"Seoul National University, Pride of SNU 2010: Park Byung-sun, historian", url:"https://en.snu.ac.kr/about/winners/pride?year=2010"},{t:"Asian Art Museum of San Francisco, The Invention of Woodblock Printing in the Tang (618–906) and Song (960–1279) Dynasties (Bi Sheng’s movable type, 1041–1048)", url:"https://education.asianart.org/resources/the-invention-of-woodblock-printing-in-the-tang-and-song-dynasties"},{t:"Library of Congress, The Gutenberg Bible (exhibition)", url:"https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html"},{t:"Finney, B. (1992), Voyaging into Polynesia’s Past, in From Sea to Space, Massey University (Polynesian Voyaging Society archive)", url:"https://archive.hokulea.com/holokai/1976/ben_finney.html"},{t:"Finney, B. (2012), Thompson, Nainoa, Pacific Islander Biography, National Centre of Biography, Australian National University", url:"https://pib.anu.edu.au/biography/thompson-nainoa-15983"},{t:"Tokyo Metropolitan Government, Journey Through Edo’s Legacy: About the Edo period", url:"https://edolegacytravel.metro.tokyo.lg.jp/about/"},{t:"The Henry Ford, Sholes & Glidden Desk Typewriter, 1874–1876 (collection record)", url:"https://www.thehenryford.org/collections-and-research/digital-collections/artifact/56152/"}]
  },
  /* ===================== LESSON 9 · Perspective, bias and silences ===================== */
  {id:"e2u9-l9", title:"Perspective, bias and silences: whose voices survive, and who did what", minutes:95,
   hook:{q:"Between 1936 and 1938, interviewers in the United States recorded more than 2,300 first-person accounts by people who had been enslaved. Why do historians value these accounts so highly?", options:["They were the first evidence that slavery existed","Most written records of slavery were made by enslavers, not by enslaved people","They are the only source on cotton prices","They were written by trained historians"], answer:1, reveal:"**Most records were made by enslavers.** Plantation account books, sale records and laws were written by the people who held power. They often list enslaved people only as names and prices. The interviews, though shaped by their interviewers and later editing, let formerly enslaved people describe their own lives. This lesson is about whose voices survive in the record, and how to name who did what."},
   goals:[
     "Explain how perspective shapes every account of an event",
     "Describe bias in sources and in historians, and how historians reduce it",
     "Explain silences in the archive and how historians recover missing voices",
     "Name the actors in an account, and spot wording that hides who did what"
   ],
   learn:[
    {h:"Eighty million pages", body:[
      {lead:"In July 2005, a month after explosives blew up at an army base in Guatemala City, staff from the office of Guatemala’s human rights ombudsman went to check an old police compound for stored explosives."},
      "In run-down buildings there, they found something else: rooms full of paper, piled in heaps and bundles. It was the lost archive of Guatemala’s National Police, about 80 million pages of records.",
      "During Guatemala’s civil war, from 1960 to 1996, more than 200,000 people were killed or disappeared. A truth commission later found that state forces and the armed groups linked to them were responsible for 93 percent of the abuses it recorded.",
      "The archive showed that the records had existed all along. This lesson is about whose voices survive in the record, and who decides. The archive comes back in the section on silences."
    ]},
    {h:"Where you stand shapes what you see", body:[
      {lead:"Two people at the same event can describe it in very different ways, and both can be honest."},
      "**[[historical-perspective|Perspective]]** is the position from which someone sees an event: their place, role, interests, beliefs and what they could know. A general on a hill, a soldier in a trench and a farmer whose field became a battlefield each saw a different battle.",
      "In May 1520, in Tenochtitlan, Spanish soldiers under Pedro de Alvarado attacked Mexica nobles and others who had gathered in the Great Temple courtyard for the festival of Toxcatl. The soldiers killed many of them. Spanish accounts later claimed that the Mexica had been planning an uprising, so the attack was meant to prevent it. Nahua accounts, recorded in Book 12 of the *Florentine Codex*, describe an attack on unarmed people during a religious celebration. The OpenStax companion book compares these accounts in its “Dueling Voices” box.",
      "Notice what both sides agree on: Alvarado’s soldiers attacked the people at the festival. What they disagree about is **why**. A historian keeps that line clear. The actor is named; the reason is debated, and the evidence for each claimed reason is weighed.",
      {key:"Different perspectives can disagree about motives and meanings while still agreeing on who acted and what happened."}
    ]},
    {h:"Bias: in sources and in historians", body:[
      "**Bias** is a leaning that shapes what someone notices, says or leaves out. Every source has a perspective; bias is when that perspective distorts the account, by exaggerating, hiding or twisting.",
      "Historians have perspectives too. Their country, language, politics and time shape the questions they ask. Everyone also has [[confirmation-bias|confirmation bias]]: we notice evidence that fits what we already think.",
      "Historians reduce bias in practical ways:",
      {list:[
        "**State their sources** so others can check them.",
        "**Look for evidence against** their own argument, not only for it.",
        "**Compare sources** from different sides and groups.",
        "**Submit work to review** by other historians, including those who disagree."
      ]},
      "A perspective can also be useful. The OpenStax book notes that in the 1960s and 1970s, historians who cared about ordinary people asked new questions. They studied workers, women, enslaved people and peasants, whom earlier histories had mostly ignored. This approach is called [[social-history|social history]] or “history from below”."
    ]},
    {h:"Silences in the archive", body:[
      "The record of the past has gaps. A gap where something was never written, kept or made available is called an [[archival-silence|archival silence]]. The Haitian historian Michel-Rolph Trouillot (*Silencing the Past*, 1995) showed that silences enter at four moments:",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u9-l9-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-lup" x="20" y="10" width="300" height="56" rx="8" stroke-width="2"/><text x="34" y="32">1. Making records</text><text class="s" x="34" y="52">Who wrote things down? About whom?</text><rect class="d-sage" x="20" y="86" width="300" height="56" rx="8" stroke-width="2"/><text x="34" y="108">2. Making archives</text><text class="s" x="34" y="128">What was kept, sorted or destroyed?</text><rect class="d-gold" x="20" y="162" width="300" height="56" rx="8" stroke-width="2"/><text x="34" y="184">3. Making narratives</text><text class="s" x="34" y="204">Which records do historians use?</text><rect class="d-rose" x="20" y="238" width="300" height="56" rx="8" stroke-width="2"/><text x="34" y="260">4. Deciding what matters</text><text class="s" x="34" y="280">Which stories do later people call important?</text><path class="d-ink" d="M170 66 L170 84" stroke-width="2" marker-end="url(#e2u9-l9-ar)"/><path class="d-ink" d="M170 142 L170 160" stroke-width="2" marker-end="url(#e2u9-l9-ar)"/><path class="d-ink" d="M170 218 L170 236" stroke-width="2" marker-end="url(#e2u9-l9-ar)"/><text class="s" x="170" y="318" text-anchor="middle">Voices can be lost at every step</text></svg>', alt:"Four boxes from top to bottom, joined by arrows. First, making records: who wrote things down, and about whom? Second, making archives: what was kept, sorted or destroyed? Third, making narratives: which records do historians use in their accounts? Fourth, deciding what matters: which stories do later people call important? A note says voices can be lost at every step.", cap:"Four points where voices can fall out of the record, following Trouillot."},
      "So whose voices survive? Usually those of people who could write, who held office, or whose records someone chose to keep. Colonial archives record administrators far more fully than the people they ruled. Plantation records list enslaved people as property. Women’s work at home was rarely counted.",
      "Historians recover missing voices in several ways:",
      {list:[
        "**Reading against the grain:** using a record for something its makers did not intend. A court record of a punishment can show resistance, even if the court called it a crime.",
        "**Oral history and oral tradition**, compared with other evidence (Lesson 3).",
        "**Objects and places:** houses, tools and graves of people who left no writing.",
        "**Data:** names and numbers in lists that can be traced and connected."
      ]},
      {h:"Reading against the grain: London’s court records"},
      "From 1674 to 1913, accounts of trials at the Old Bailey, London’s main criminal court, were published. They record the words of many people who left few other records.",
      {table:[["Question","Answer"],["Who made the records?","Court reporters and publishers"],["Who appears in them?","Ordinary Londoners, as witnesses, victims and accused"],["What can a historian learn, reading against the grain?","How poor people spoke, worked and moved around the city, in their own words as the reporters wrote them down. The printers chose what to print, and often shortened or left out what defendants said, so the voices are filtered"],["Where can you see them?","The Old Bailey Online, a website with the published accounts from 1674 to 1913"]]},
      {ex:"A historian studies a cotton mill in 1850 using its own papers.\n1. **Who made the records?** The owners and managers.\n2. **Who is missing?** The workers’ own views, many of them women and children.\n3. **Where might their voices be?** In court cases, in letters to newspapers, in union records, in songs, and in later interviews with their children.\n4. **What can the mill’s papers still show?** Wages, hours, fines and accidents, which say a lot about workers’ lives, read against the grain.", label:"Example: finding missing voices"},
      {warn:"A silence is not proof that nothing happened. If no record mentions a protest, that may mean nobody was allowed to write about it."},
      "The Guatemalan police archive, from the opening scene, is a clear case. The UN-backed truth commission had been told that no such records existed. The silence came not from a lack of writing but from records kept out of sight. Since 2005 millions of its pages have been scanned. Its documents later helped convict a former head of the National Police, who was sentenced to 40 years, for the 1984 disappearance of Edgar Fernando García, a student activist.",
      {ex:"In the 1950s and 1960s, as British colonies became independent, the British Colonial Office told colonial officials to destroy or remove files that might embarrass the British government. In Kenya and elsewhere, officials burned many files or dumped them at sea. Others were secretly shipped to Britain.\nIn 2009 a group of Kenyans took the British government to court. They said British colonial forces had tortured them during the Mau Mau war (1952–1960). In 2011, during the case, the Foreign Office admitted that it held about 8,800 such files from 37 former colonies at Hanslope Park, a government site in England. They were moved to the National Archives in 2012–2013. In 2013 the British government agreed to a settlement for 5,228 Kenyans, worth £19.9 million including legal costs, and said that it “sincerely regrets that these abuses took place”.\nHistorians still debate how much was destroyed and how much the hidden files change the story. But the actor is clear: a government chose which records future historians would be allowed to see.", label:"Real example: a government that destroyed and hid its own records"}
    ]},
    {h:"Who did it? Naming the actor", body:[
      "Wording can hide responsibility. Compare:",
      {table:[["Hides the actor","Names the actor"],["“The villages were burned.”","“The governor’s troops burned the villages.”"],["“Mistakes were made.”","“The ministry ignored the engineers’ warnings.”"],["“Thousands died in the famine.”","“Thousands died after the government kept exporting grain during the crop failure.” (if the record shows it)"],["“The archaeologists were pressured.”","“The government pressured the archaeologists.”"]]},
      "Sentences like “the villages were burned” are in the **passive voice**. The passive is not wrong in itself, and sometimes nobody knows who the actor was. But when the record shows who acted, a good history says so. Historians name the states, rulers, armies, companies and officials responsible for conquests, enslavement, forced removals, killings and policies that made famines worse.",
      {ex:"Great Zimbabwe is a stone city built by the ancestors of the Shona people between about 1100 and 1450 CE (Lesson 10 tells its full story). Rhodesia was the colonial-era name of today’s Zimbabwe. In the 1960s and 1970s, its white-minority government kept to an official line: the city had not been built by Black Africans.\nThe archaeologist Paul Sinclair later described censorship of guidebooks, museum displays, school textbooks, radio, newspapers and films. Several leading archaeologists left the country.\n**Hiding the actor:** “For years, the true builders were ignored.”\n**Naming the actor:** “The Rhodesian government pressured archaeologists and censored public accounts that credited African builders.”", label:"Example: rewriting to name the actor"},
      "Naming actors also means naming them **precisely**. A government, an army, a company or a movement acted, at a particular time. Blaming “the British”, “the Mongols” or any whole people for everything done in their name, across all time, is not accurate. It hides the real decision-makers, and it ignores people in the same group who disagreed or resisted. Where historians disagree about who was responsible, or how much, a good account gives the debate and the evidence on each side.",
      {key:"Neutral does not mean vague. Say who did what, when the evidence shows it, and say where the evidence is debated."}
    ]},
    {h:"Understanding without excusing", body:[
      "To understand why people in the past acted as they did, historians try to see their world: what they knew, believed and feared. This is [[historical-empathy|historical empathy]].",
      "Empathy is not approval. You can use an official’s letters to explain why he thought a policy was right. You can still show clearly, from their own evidence, what the policy did to the people it harmed. Both belong in the account.",
      "Two errors to avoid:",
      {list:[
        "[[presentism|Presentism]]: judging or describing the past only through today’s ideas, without asking what people then knew and believed.",
        "[[anachronism|Anachronism]]: putting something in the wrong time. An example is a medieval king “checking the news”, or a modern idea that people then did not have."
      ]},
      "Avoiding presentism does not mean that every past action was acceptable “by the standards of the time”. People at the time often disagreed. Enslaved people resisted slavery, and critics spoke against conquests and massacres when they happened. Their voices are part of the standards of the time too."
    ]},
    {h:"Where you’ll see this", body:[
      "Perspectives and silences are built into digital life too.",
      {table:[["Where","What to notice"],["**Your news feed**","Apps choose what to show you, based on what you and people like you clicked before. You see the world from one position, often without noticing."],["**Gaps in Wikipedia**","Volunteers write about what they know and care about. Groups of editors, such as the **Women in Red** project, write missing articles about women. A 2021 study found that fewer than one in five English-language biographies of academics, inventors and writers were about women."],["**Deleted posts and closed websites**","When posts are deleted or a site closes, part of the record is lost. Ask whose posts are most likely to be saved, and whose to disappear."],["**Search results**","The first results are not the whole record. Try other languages and other kinds of sources."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A source with a perspective is useless.","Every source has one. Ask what it can show from where it stands."],["If there are no records, nothing happened.","Silences come from who wrote, what was kept and what was found."],["Being neutral means not saying who was responsible.","Neutral means accurate and fair. Name actors where the evidence shows them."],["“By the standards of the time” settles every question.","People at the time disagreed, and the harmed often protested."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["historical-perspective","historical-bias","social-history","presentism","anachronism"]}
    ]}
   ],
   try:[
    {id:"e2u9-l9-x1", after:1, type:"mcq", q:"Spanish and Nahua accounts of the 1520 attack at the festival of Toxcatl disagree. On what do they **agree**?", options:[
      {t:"That Alvarado’s soldiers attacked the people gathered for the festival", ok:true, why:"Right. They agree on the actors and the attack; they disagree about why it happened."},
      {t:"That the Mexica were planning an uprising", why:"That was the Spanish claim. Nahua accounts describe an attack on unarmed celebrants."},
      {t:"That nobody was killed", why:"Both sides describe many deaths."},
      {t:"That the attack happened in a different city, far from the Great Temple of Tenochtitlan", why:"Both place it at the Great Temple courtyard in Tenochtitlan."}]},
    {id:"e2u9-l9-x2", after:3, type:"order", q:"Following Trouillot, put the stages where silences can enter the record in order.", items:[
      {t:"Records are made, or not made", why:"First, someone decides what to write down, and about whom."},
      {t:"Archives keep, sort or destroy records", why:"Then archives save some records and not others."},
      {t:"Historians choose which records to use in their accounts", why:"Then historians build stories from some records and pass over others."},
      {t:"Later societies decide which stories matter", why:"Last, later people decide which accounts are important, for example in schools and anniversaries."}]},
    {id:"e2u9-l9-x3", after:3, type:"mcq", q:"A colonial court record from 1890 says a woman was punished for “refusing to work and insulting the officer”. How can a historian read it **against the grain**?", options:[
      {t:"As evidence of resistance to forced labor, seen through the court’s words", ok:true, why:"Right. The court called it a crime; the historian sees a person refusing orders."},
      {t:"As proof that she was a criminal, because the court said so", why:"That reads the record only as its makers intended."},
      {t:"As useless, because it is the colonizers’ record", why:"Colonial records can still show the actions of colonized people."},
      {t:"As evidence that the officer was always polite and fair to everyone in the colony", why:"Nothing in the record supports this."}]},
    {id:"e2u9-l9-x4", after:4, type:"spot", q:"Tap the sentences that **hide** who acted, even though the record shows the actor.", ask:"sentences that hide the actor", parts:[
      "From a museum display: ",
      {t:"“In 1885 the land was taken from the farmers.”", flag:true, why:"Who took it? If records show the government or a company, the sentence should say so."},
      " ",
      {t:"“The railway company built its line across the valley in 1887.”", flag:false, why:"The actor is named."},
      " ",
      {t:"“Protesters were shot.”", flag:true, why:"Who shot them? The record (court papers, newspapers) may show which police or soldiers, and on whose orders."},
      " ",
      {t:"“The governor ordered the farmers to leave by June.”", flag:false, why:"The actor and the action are both clear."},
      " ",
      {t:"“Some families returned years later.”", flag:false, why:"The families are the actors, and they are named as such."}]},
    {id:"e2u9-l9-x5", after:4, type:"mcq", q:"Which sentence names responsibility most accurately?", options:[
      {t:"“The British were always cruel to everyone.”", why:"This blames a whole people for all time. It hides the people who made the decisions, and it ignores those who opposed them."},
      {t:"“In 1919, British troops under General Dyer fired on a crowd in Amritsar.”", ok:true, why:"Right. It names the specific actors, time and place, as the record shows."},
      {t:"“A tragedy happened in Amritsar.”", why:"This hides who acted."},
      {t:"“Mistakes were made by someone in 1919.”", why:"This hides the actor completely."}]},
    {id:"e2u9-l9-x6", after:5, type:"sort", q:"Is each sentence presentism, anachronism, or careful historical empathy?", buckets:["Presentism","Anachronism","Historical empathy"], items:[
      {t:"“At the feast in 1200, the English knights ate roast potatoes.”", b:1, why:"Potatoes reached Europe from the Americas only in the 1500s. The sentence puts them in the wrong time."},
      {t:"“The emperor checked the news on his phone before the battle.”", b:1, why:"A modern device in the wrong time."},
      {t:"“People in 1600 were stupid because they didn’t know about germs.”", b:0, why:"It judges them by today’s knowledge, without asking what they could know."},
      {t:"“Using the official’s letters, we can see why he believed the policy was right, and from the villagers’ petitions, what it did to them.”", b:2, why:"It understands the official’s view and still shows the harm."},
      {t:"“To understand the pilgrims’ fears, we need to know what they believed about disease.”", b:2, why:"It tries to see their world on its own terms."}]},
    {id:"e2u9-l9-x7", after:7, type:"explain", q:"A textbook says, “Many villages were destroyed during the war.” The records show that a named army destroyed them on its commander’s orders. Explain why a historian would rewrite the sentence, and how.", size:"3–5 sentences", model:"The sentence uses the passive voice, so it hides who destroyed the villages. Since the records show the actor, a good history should name the army and the commander who gave the orders, and when. For example: “In 1862, the army of the province destroyed the villages on its commander’s orders.” Naming actors is part of explaining causes and holding them accountable. It should name the specific army and leaders, not blame a whole people.", points:["Notices the passive voice hides the actor","Rewrites the sentence naming the army or commander","Says naming actors is part of accurate history","Avoids blaming a whole people"]}
   ],
   apply:{intro:"These tasks train your eye for perspective and silence. They never ask about your own family or identity.",
    tasks:[
     {t:"Look for missing voices in a museum page", how:["Choose an online museum exhibit or historical marker about an event.","List whose voices appear. Look for rulers, soldiers, traders, workers, women, children and local peoples.","List whose voices are missing, and suggest one kind of source that might bring them in."], write:"Exhibit… voices present… voices missing… a source that could add them…"},
     {t:"Find and fix hidden actors", how:["Read one paragraph about an event in the past, in a reference site or a textbook.","Find any sentence where an action is described without saying who did it.","Check the article or its sources: is the actor known? If so, rewrite the sentence naming the actor."], write:"Original sentence… is the actor known? … rewritten sentence… source that names the actor…"}
    ],
    proof:"A list of voices present and missing in one exhibit, with one source idea. One sentence rewritten to name its actor, with the source that shows who acted."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.2 “Primary Sources” (box “Dueling Voices: The Spanish Arrival in the Aztec Capital”) and section 1.3 “Causation and Interpretation in History” (part “Interpretation in History”)", note:"Read them after this lesson. They compare Spanish and Nahua accounts and discuss bias, social history and historical empathy."}],
   sources:[{t:"Lovell, W. G. (2013), The Archive That Never Was: State Terror and Historical Memory in Guatemala, Geographical Review 103(2)", url:"https://doi.org/10.1111/gere.12009"},{t:"Doyle, K. (2010), Guatemala’s Police Archives, ReVista: Harvard Review of Latin America 10(1)", url:"https://revista.drclas.harvard.edu/guatemalas-police-archives"},{t:"University of Texas at Austin Libraries, About the Archivo Histórico de la Policía Nacional (AHPN digital archive); National Security Archive, The Fernando García case", url:"https://ahpn.lib.utexas.edu/about_ahpn"},{t:"Shoemaker, R. B. (2008), The Old Bailey Proceedings and the Representation of Crime and Criminal Justice in Eighteenth-Century London, Journal of British Studies 47(3): 559–580", url:"https://doi.org/10.1086/587722"},{t:"Anderson, D. M. (2011), Mau Mau in the High Court and the ‘Lost’ British Empire Archives, Journal of Imperial and Commonwealth History 39(5): 699–716", url:"https://doi.org/10.1080/03086534.2011.629082"},{t:"UK Foreign and Commonwealth Office (2013), Statement to Parliament on settlement of Mau Mau claims (June 6, 2013)", url:"https://www.gov.uk/government/news/statement-to-parliament-on-settlement-of-mau-mau-claims"},{t:"Kaarsholm, P., The Past as Battlefield in Rhodesia and Zimbabwe: The Struggle of Competing Nationalisms over History, Institute of Commonwealth Studies, University of London (SAS-Space)", url:"https://sas-space.sas.ac.uk/4213/1/Preben_Kaarsholm_-_The_past_as_battlefield_in_Rhodesia_and_Zimbabwe.pdf"},{t:"Tripodi, F. (2021), Ms. Categorized: Gender, notability, and inequality on Wikipedia, New Media & Society", url:"https://doi.org/10.1177/14614448211023772"},{t:"Sousa, L. and Terraciano, K., La matanza de Toxcatl (May 22, 1520), Noticonquista, Instituto de Investigaciones Históricas, UNAM", url:"https://www.noticonquista.unam.mx/amoxtli/2042/2033"}]
  },
  /* ===================== LESSON 10 · Interpretation and historiography ===================== */
  {id:"e2u9-l10", title:"Interpretation: why historians disagree and revise", minutes:95,
   hook:{q:"Great Zimbabwe is a stone city in southern Africa built between about 1100 and 1450 CE. In the 1890s, a British writer who dug at the site, Theodore Bent, published a claim about who built it. What did he claim?", options:["The ancestors of the Shona people","Phoenicians from the eastern Mediterranean","Portuguese traders","Nobody knows"], answer:1, reveal:"**Phoenicians.** Bent’s claim had no good evidence. It fitted the prejudices of colonial writers who would not believe that Africans had built such a city. Excavations in 1905 and 1929, and later radiocarbon dates, showed that it was built by African people, ancestors of today’s Shona. This lesson uses this story to show how interpretations change, and how to tell honest revision from denial."},
   goals:[
     "Tell facts from interpretations in a historical account",
     "Explain why historians interpret the same evidence differently",
     "Describe historiography and why revision is a normal part of history",
     "Tell evidence-based revision from denial of well-established facts"
   ],
   learn:[
    {h:"Bones in a dry lake", body:[
      {lead:"In 1968 the geologist Jim Bowler was studying the shores of Lake Mungo, a lake in New South Wales, Australia, that had dried up long ago."},
      "In a bank of sand, he noticed burnt bones. They were the remains of a young woman who had been cremated. In 1974, nearby, he found the skeleton of a man, buried on his back with his hands crossed in his lap, and sprinkled with red ochre. They became known as Mungo Lady and Mungo Man.",
      "Their age became a long argument. Different teams used different methods on different samples and reached very different answers. In 2003 Bowler and his colleagues published new dates in the journal *Nature*: about 40,000 years for him, and a similar age for her. They are among the oldest known human remains in Australia.",
      "For the Aboriginal peoples of the Willandra Lakes, the remains are ancestors. In 2017 Mungo Man was returned to the land where he had been buried, more than 40 years after he was taken away for study. This lesson explains why historians disagree and revise, and Mungo Man’s age comes back as a case."
    ]},
    {h:"Facts and interpretations", body:[
      {lead:"Historians agree on a great many facts. They often disagree about what the facts mean."},
      "A **fact** is something the evidence clearly shows: Constantinople fell to Mehmed II’s army in 1453. An **[[historical-interpretation|interpretation]]** is an explanation or judgment built on facts: why it fell, what mattered most, whether it was a turning point.",
      "Facts are not small or unimportant. Interpretations must fit them. An interpretation that ignores well-established facts is not a different view; it is a weak one. But many facts can support more than one interpretation, and that is where historians argue.",
      {table:[["Statement","Fact or interpretation?"],["Great Zimbabwe’s Great Enclosure is built of stone without mortar.","Fact: anyone can check it at the site."],["Great Zimbabwe was the center of a powerful state that grew rich from trade in gold.","Interpretation, supported by strong evidence."],["Great Zimbabwe declined mainly because its land was worn out.","Interpretation, one of several debated explanations."]]}
    ]},
    {h:"Why interpretations differ", body:[
      "Two careful historians can read the same sources and reach different conclusions. Here is why.",
      {list:[
        "**Different questions.** One historian studies rulers, and another studies farmers. So they notice different things in the sources.",
        "**Different evidence.** New archives open, new sites are dug, new methods appear (such as radiocarbon dating or DNA).",
        "**Different weights.** They may agree on the causes but disagree on which mattered most (Lesson 7).",
        "**Different approaches.** The OpenStax book shows how history-writing moved away from “great men”, meaning rulers and generals. It moved toward the history of ordinary people, of social classes, of women and men, and of colonized peoples. Each approach asks new questions.",
        "**Different times.** Every generation brings its own concerns to the past."
      ]},
      {h:"How old is Mungo Man?"},
      "Mungo Man, from the opening scene, shows how new methods and new samples can change an answer.",
      {table:[["When","Estimate","Based on"],["1970s","About 30,000 years","Early dates from the layers near the burials"],["1999","About 62,000 years","Several dating methods, used by another team"],["2003","About 40,000 years","A study by Bowler and others that matched the layers around the burials with care and compared several dating methods"]]},
      "The National Museum of Australia now gives an age of about 40,000 to 42,000 years, in line with the 2003 study. Notice what changed: not the bones, but the methods, the samples and how carefully the layers were matched. That is ordinary revision.",
      "The study of how historians have interpreted a subject, and how those interpretations changed, is called [[historiography]]. International Studies uses it to trace debates about the Cold War. Here it helps you see that history is an ongoing conversation, not a closed book.",
      {key:"Changing interpretations are a sign that history is working. New evidence and new questions should change what we think."}
    ]},
    {h:"A revised interpretation: Great Zimbabwe", body:[
      "The story of how outsiders explained Great Zimbabwe shows both how prejudice can distort history and how evidence can correct it. The dates below come from UNESCO and from published histories of the site’s research.",
      {fig:'<svg viewBox="0 0 340 380"><path class="d-ink" d="M36 20 L36 360" stroke-width="3"/><circle class="d-sage" cx="36" cy="34" r="7" stroke-width="2"/><text x="56" y="32">c. 1100–1450</text><text class="s" x="56" y="50">Shona ancestors build the city</text><circle class="d-rose" cx="36" cy="88" r="7" stroke-width="2"/><text x="56" y="86">1891–1904</text><text class="s" x="56" y="104">Bent, then Hall: “built by</text><text class="s" x="56" y="120">outsiders”; no good evidence</text><circle class="d-gold" cx="36" cy="160" r="7" stroke-width="2"/><text x="56" y="158">1905, 1929</text><text class="s" x="56" y="176">Randall-MacIver, Caton-Thompson:</text><text class="s" x="56" y="192">African, medieval</text><circle class="d-gold" cx="36" cy="232" r="7" stroke-width="2"/><text x="56" y="230">1950s</text><text class="s" x="56" y="248">radiocarbon dates on wood</text><text class="s" x="56" y="264">support the African, medieval dating</text><circle class="d-rose" cx="36" cy="300" r="7" stroke-width="2"/><text x="56" y="298">1960s–1970s</text><text class="s" x="56" y="316">Rhodesian government censors</text><text class="s" x="56" y="332">accounts of African builders</text><circle class="d-sage" cx="36" cy="356" r="7" stroke-width="2"/><text x="56" y="361">Today: consensus, UNESCO listed</text></svg>', alt:"A timeline from top to bottom. From about 1100 to 1450, Shona ancestors build the city. From 1891 to 1904, Bent and then Hall claim that outsiders built it, with no good evidence. In 1905 and 1929, Randall-MacIver and Caton-Thompson show that it is African and medieval. In the 1950s, radiocarbon dates on wood support this. In the 1960s and 1970s, the Rhodesian government censors accounts of African builders. Today scholars agree, and UNESCO lists the site.", cap:"Evidence corrected a view based on prejudice. Later, a government tried to hide the correction."},
      {ex:"1. **The claim.** After a German traveler, Karl Mauch, reached the ruins in 1871, colonial writers claimed that outsiders had built them. Theodore Bent dug at the site in 1891 and, in a book of 1892, credited Phoenicians. Richard Hall, hired in 1902 by Cecil Rhodes’s British South Africa Company to look after the site, also credited a “superior” foreign people. His digging destroyed layers that later archaeologists needed.\n2. **The evidence.** In 1905 the archaeologist David Randall-MacIver excavated the site. In *Mediaeval Rhodesia* (1906) he concluded that it was African and medieval. In 1929 Gertrude Caton-Thompson led a new excavation; her book *The Zimbabwe Culture* (1931) confirmed it. In the 1950s radiocarbon dates on wood from the site supported a medieval date.\n3. **The suppression.** In the 1960s and 1970s Rhodesia’s white-minority government kept to an official line that the builders were not Black Africans, and censored guidebooks, museum displays and textbooks.\n4. **Today.** UNESCO describes the city as built between 1100 and 1450 by Bantu-speaking people, the Shona. Scholars still debate the exact dates. Earlier archaeologists, such as Peter Garlake in 1973, placed the main period at about 1200 to 1450. A later study by Shadreck Chirikure and colleagues used a new statistical model of the radiocarbon dates and argued that the main period began around 1300 and lasted into the 1500s. Both sides agree that the builders were African. When the country became independent in 1980, it took its name from the site.\n**What it teaches:** the outsider theory did not fall because of fashion. It fell because the evidence was against it. The later suppression came from a government, for political reasons, and the evidence still won among scholars.", label:"Example: how the account of Great Zimbabwe changed"}
    ]},
    {h:"An open debate: what happened to Rome?", body:[
      "Not every revision ends with one side clearly right. Some debates stay open because the evidence supports several readings.",
      "In the 1700s, the English historian Edward Gibbon described the **decline and fall** of the western Roman Empire. In the late 1900s, historians of **late antiquity**, such as Peter Brown, stressed change instead of fall. Roman ways of life, law and religion went on, and changed under new rulers. In the 2000s some archaeologists, such as Bryan Ward-Perkins, looked at how people lived. They found fewer and simpler pots and smaller cattle. They argued that in many places life really did get poorer.",
      "All three groups use evidence. They disagree about which evidence matters most and how to describe it. A careful reader can present this as a debate, not pick one side as obviously true.",
      {tip:"When historians disagree, ask: are they disagreeing about facts, or about how to weigh and describe them? Most lasting debates are about weight and meaning."}
    ]},
    {h:"Revision is not denial", body:[
      "In everyday speech, “revisionism” can sound like a bad word. In history, [[historical-revision|revision]] is normal: historians change accounts when new evidence or better arguments appear. The Great Zimbabwe story is a revision.",
      "**[[historical-negationism|Denial]]** (also called negationism) is different. It rejects facts that are well known and proven, usually for a political goal. It does not follow the evidence. Denial of the [[holocaust|Holocaust]], the murder of about six million European Jews by Nazi Germany and its allies and collaborators, is the best-known example. The evidence for the Holocaust includes the killers’ own papers, what survivors said, the camps and other places, and trials after the war.",
      {table:[["Honest revision","Denial"],["Starts from the evidence and follows it","Starts from a conclusion and attacks the evidence"],["Shows sources openly so others can check them","Cherry-picks, misquotes or invents sources"],["Engages with other historians’ work","Ignores or attacks experts as a group"],["Changes when new evidence appears","Never changes, whatever the evidence"]]},
      {warn:"Some people present denial as “just asking questions” or “the other side of the debate”. A real debate needs evidence on both sides. Where the evidence is overwhelming, presenting a “balance” misleads readers."},
      {ex:"In April and May 1940, the Soviet secret police, the NKVD, shot about 22,000 Polish officers, police officers and other prisoners at Katyn forest and other sites. Stalin and the Soviet leadership had approved the killings in March 1940.\nIn 1943 German forces found the graves at Katyn. The Soviet government said that Nazi Germany had done it. It kept to this claim for almost 50 years, and in communist Poland people could not discuss the truth openly.\nIn April 1990 the Soviet government under Mikhail Gorbachev admitted that the NKVD had carried out the killings. In 1992 Russia released key documents, including the 1940 order.\n**What it teaches:** this was not a new interpretation. A state had denied facts that were recorded in its own archives, and the denial ended when those records were opened.", label:"Real example: a state’s denial, and its end"}
    ]},
    {h:"How to read a debate between historians", body:[
      "When you meet two historians who disagree, you don’t need to pick a side at once. Work through the disagreement step by step.",
      {ex:"Question: Did life in former Roman provinces get worse after Roman rule ended?\n1. **List the claims.** One historian stresses that law, religion and city life continued in new forms. Another stresses fewer coins, simpler pottery and smaller buildings.\n2. **Find what they agree on.** Both accept that Roman rule ended in the west in the 400s, and that many changes followed.\n3. **Name the kind of disagreement.** It is mostly about weight and words (“transformation” or “decline”), not about basic facts.\n4. **Look at the evidence each uses.** The first uses texts written by educated people; the second uses archaeology from ordinary sites. Different evidence shows different parts of society.\n5. **Write a fair summary.** “Historians debate whether ‘decline’ or ‘transformation’ fits better. The answer may differ by region and by social group.”\n**Common mistake:** deciding that the newest book must be right.", label:"Example: reading a debate"}
    ]},
    {h:"Where you’ll see this", body:[
      "Revision shows up in the news and online all the time.",
      {table:[["Where","What to notice"],["**Headlines that say a find “rewrites history”**","Usually one new study changes one part of an account. Look for what other experts say, and whether the new date or claim has been checked."],["**Wikipedia’s “Talk” pages**","Behind each article, editors argue about sources and wording. You can watch an interpretation being debated."],["**Google Scholar’s “Cited by” link**","It shows later studies that used or challenged a study. A claim that many later studies have tested is stronger than a single new paper."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["If historians disagree, any view is as good as another.","Views must fit the evidence. Some are much better supported than others."],["Revising history means rewriting it to suit politics.","Honest revision follows new evidence. Denial bends evidence to suit politics."],["Old interpretations were simply stupid.","Some rested on prejudice; others on the evidence then available. Historiography asks which."],["Once a debate starts, nothing is certain.","Many facts are certain. Debates are usually about meaning and weight."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["historical-interpretation","historical-revision","historical-negationism"]}
    ]}
   ],
   try:[
    {id:"e2u9-l10-x1", after:1, type:"sort", q:"Fact or interpretation?", buckets:["Fact","Interpretation"], items:[
      {t:"Constantinople fell to Mehmed II’s army in 1453.", b:0, why:"The evidence clearly shows this."},
      {t:"The fall of Constantinople was the most important event of the 1400s.", b:1, why:"“Most important” is a judgment."},
      {t:"Great Zimbabwe was built between about 1100 and 1450 CE.", b:0, why:"Shown by excavation and dating, and accepted by UNESCO."},
      {t:"Great Zimbabwe declined mainly because its land was worn out.", b:1, why:"One of several debated explanations."},
      {t:"Gibbon wrote about the “decline and fall” of Rome.", b:0, why:"His books exist and can be checked."},
      {t:"Rome’s end was more a transformation than a fall.", b:1, why:"A view argued by some historians, debated by others."}]},
    {id:"e2u9-l10-x2", after:2, type:"match", q:"Match each reason with an example of interpretations changing.", pairs:[
      ["New evidence","Radiocarbon dates from wood at Great Zimbabwe","A new method produced new evidence."],
      ["New questions","Historians in the 1960s study the lives of factory workers","Social history asked about people earlier histories ignored."],
      ["Different weights","Two historians agree on the causes of a war but rank them differently","They agree on facts but disagree on importance."],
      ["Different approach","A gender historian studies women’s work in a famous trading city","A new lens brings new questions and sources."]]},
    {id:"e2u9-l10-x3", after:3, type:"order", q:"Put the main stages of research on Great Zimbabwe in order.", items:[
      {t:"Shona ancestors build the city", why:"About 1100–1450 CE."},
      {t:"Bent credits Phoenicians, without good evidence", why:"He dug in 1891 and published in 1892."},
      {t:"Randall-MacIver excavates and concludes the city is African and medieval", why:"1905, published in 1906."},
      {t:"Caton-Thompson’s excavation confirms his conclusion", why:"1929, published in 1931."},
      {t:"Radiocarbon dates support a medieval date", why:"The 1950s."}]},
    {id:"e2u9-l10-x4", after:3, type:"mcq", q:"Why did the claim that outsiders built Great Zimbabwe lose support among scholars?", options:[
      {t:"Because excavations and dating showed it was African and medieval", ok:true, why:"Right. The theory fell because the evidence was against it."},
      {t:"Because it became unfashionable", why:"Fashion did not decide it. Excavation and radiocarbon dating did."},
      {t:"Because the Rhodesian government officially supported it in the 1960s and 1970s", why:"The government held to the outsider claim and censored the evidence; scholars still rejected it."},
      {t:"Because no one ever studied the site", why:"The site was studied many times, which is how the evidence built up."}]},
    {id:"e2u9-l10-x5", after:4, type:"mcq", q:"Gibbon, Brown and Ward-Perkins describe the end of Roman rule in the west differently. What is the best summary?", options:[
      {t:"Only one of them uses evidence", why:"All three use evidence; they weigh it differently."},
      {t:"They weigh and describe the evidence differently, so the debate is still open", ok:true, why:"Right. They agree on many facts but disagree on whether “fall” or “transformation” fits better."},
      {t:"Brown proved Gibbon wrong, so the debate ended in the 1970s and no one has reopened it", why:"Later archaeologists such as Ward-Perkins reopened the case for decline."},
      {t:"Ward-Perkins denies that Rome existed", why:"He argues there was a real decline in living standards."}]},
    {id:"e2u9-l10-x6", after:5, type:"sort", q:"Does each behavior fit honest revision or denial?", buckets:["Honest revision","Denial"], items:[
      {t:"Changes the account after new archives are opened", b:0, why:"Following new evidence is the heart of revision."},
      {t:"Starts from a conclusion and attacks any evidence against it", b:1, why:"Denial works backward from a goal."},
      {t:"Shows all sources so others can check them", b:0, why:"Openness lets others test the work."},
      {t:"Misquotes documents and ignores the perpetrators’ own records", b:1, why:"Twisting or ignoring evidence is a mark of denial."},
      {t:"Never changes, whatever new evidence appears", b:1, why:"Honest historians change their minds when evidence requires it."},
      {t:"Engages with other historians’ arguments", b:0, why:"Revision is part of a scholarly conversation."}]},
    {id:"e2u9-l10-x7", after:5, type:"explain", q:"A friend says, “Historians keep revising history, so it’s all just opinion.” Explain why revision does not make history just opinion, and how it differs from denial.", size:"4–5 sentences", model:"Historians revise accounts when new evidence or better arguments appear, as when excavations and radiocarbon dating showed that Great Zimbabwe was built by African people. That makes history more accurate, not less. Interpretations must still fit well-established facts, and historians show their sources so others can check them. Denial is different: it starts from a conclusion, ignores or twists evidence, and does not change. So some views are much better supported than others.", points:["Says revision follows new evidence or arguments","Gives an example of a revision","Says interpretations must fit facts and show sources","Explains how denial differs"]}
   ],
   apply:{intro:"These tasks help you see historians disagreeing in public, with evidence.",
    tasks:[
     {t:"Compare two accounts of one event", how:["Choose one historical event. Find two accounts: for example two encyclopedias, or an encyclopedia and a museum page, or textbooks from two countries if they are online.","List what both accept as fact.","List where they differ: causes, importance, wording, who is named. Which differences are about facts, and which about interpretation?"], write:"Event… source A… source B… facts both agree on… facts they differ on… views they differ on…"},
     {t:"Find a historiography", how:["Search for “historiography of” and a topic you like, on a university or library website.","Note two different interpretations and roughly when each became common.","Write one reason why the interpretation changed (new evidence, new questions, a new approach)."], write:"Topic… interpretation 1 and when… interpretation 2 and when… why it changed…"}
    ],
    proof:"Notes comparing two accounts of one event, with agreed facts and differences sorted. Two interpretations of one topic and a reason the view changed."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.3 “Causation and Interpretation in History” (part “Interpretation in History” and the box “Great Men, or Everyone?”)", note:"Read it after this lesson. It traces how history-writing moved from great men to social, Marxist, gender and postcolonial history."}],
   sources:[{t:"Bowler, J. M. et al. (2003), New ages for human occupation and climatic change at Lake Mungo, Australia, Nature 421: 837–840", url:"https://doi.org/10.1038/nature01383"},{t:"National Museum of Australia, Defining Moments: Mungo Lady and Mungo Man", url:"https://www.nma.gov.au/defining-moments/resources/mungo-lady"},{t:"Chirikure, S., Manyanga, M., Pikirayi, I. and Pollard, M., New Pathways of Sociopolitical Complexity in Southern Africa, African Archaeological Review (University of Pretoria repository)", url:"https://repository.up.ac.za/handle/2263/41780"},{t:"UNESCO World Heritage Centre, Great Zimbabwe National Monument", url:"https://whc.unesco.org/en/list/364/"},{t:"O’Donnell, J. J. (2005), review of B. Ward-Perkins, The Fall of Rome and the End of Civilization (Oxford UP, 2005), Bryn Mawr Classical Review 2005.07.69", url:"https://bmcr.brynmawr.edu/2005/2005.07.69"},{t:"United States Holocaust Memorial Museum, Holocaust Encyclopedia: Documenting Numbers of Victims of the Holocaust and Nazi Persecution", url:"https://encyclopedia.ushmm.org/content/en/article/documenting-numbers-of-victims-of-the-holocaust-and-nazi-persecution"},{t:"Komaniecka-Łyp, M., Masłowski, M. and Nalezniak, P., Katyn (exhibition text), Institute of National Remembrance, Kraków branch", url:"https://krakow.ipn.gov.pl/download/1/411948/katynwystawaelementarnaang.pdf"},{t:"Fischer, B. B. (1999), Stalin’s Killing Field, Studies in Intelligence 43(3), Center for the Study of Intelligence", url:"https://www.cia.gov/resources/csi/studies-in-intelligence/archives/vol-43-no-3/stalins-killing-field"}]
  },
  /* ===================== LESSON 11 · History and memory ===================== */
  {id:"e2u9-l11", title:"History and memory: monuments, museums and textbooks", minutes:90,
   hook:{q:"In 1993, a park opened on the edge of Budapest, Hungary, to hold statues that had been removed from the city’s streets and squares. Which statues?", options:["Statues of Roman emperors","Statues from Hungary’s communist period, such as Lenin and Marx","Statues of famous athletes","Statues damaged in a flood"], answer:1, reveal:"**Statues from the communist period (1949–1989).** After the end of communist rule, the city moved many of them to Memento Park instead of keeping them in public squares or destroying them. Other societies have made other choices about old monuments. This lesson looks at how societies remember the past, why groups remember differently, and how states and textbooks sometimes leave things out."},
   goals:[
     "Explain the difference between history and collective memory",
     "Read a monument, museum display or commemoration as evidence of the time that made it",
     "Compare how textbooks in different countries tell the same event, and test each account against the evidence",
     "Give real examples of states and textbooks leaving out or denying well-documented events, and explain why groups remember differently",
     "Notice who is named, and who is missing, in public memory"
   ],
   learn:[
    {h:"Sacks of torn paper", body:[
      {lead:"On December 4, 1989, people in the East German city of Erfurt saw dark smoke rising from the offices of the Stasi, the state’s secret police."},
      "For decades the Stasi had watched millions of East Germans, with tens of thousands of officers and a much larger network of informers. Now East Germany’s communist government was losing power, and Stasi officers were destroying their files: burning them, shredding them and, when the machines broke down, tearing them up by hand.",
      "That day a group of local women, with other citizens, went into the Erfurt building and stopped them. Over the next weeks, citizens occupied Stasi offices across the country, and on January 15, 1990, protesters entered the Stasi headquarters in Berlin. They saved most of the files, along with about 16,000 sacks of torn paper.",
      "Since then, a small team of archive workers has been putting the torn pages back together by hand, piece by piece. So far they have rebuilt the contents of about 600 sacks, about 1.7 million pages. From 2007 the archive also tested a computer system to speed up the work, on the pieces from 23 sacks, but that trial stopped in 2016. This lesson is about how societies remember, and the Stasi files are both a memory and a source for history."
    ]},
    {h:"History and memory are not the same", body:[
      {lead:"Every society remembers its past. Memory and history overlap, but they do different jobs."},
      "**[[collective-memory|Collective memory]]** is the way a group remembers its past together: through stories, holidays, songs, monuments, museums, films and school lessons. In 1925 the French sociologist Maurice Halbwachs argued that the groups we belong to shape even our own memories.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-lup" x="10" y="10" width="155" height="40" rx="8" stroke-width="2"/><text x="87" y="35" text-anchor="middle">Memory</text><rect class="d-sage" x="175" y="10" width="155" height="40" rx="8" stroke-width="2"/><text x="252" y="35" text-anchor="middle">History</text><rect class="d-soft" x="10" y="60" width="155" height="52" rx="8" stroke-width="1"/><text class="s" x="20" y="82">builds identity</text><text class="s" x="20" y="100">and belonging</text><rect class="d-soft" x="175" y="60" width="155" height="52" rx="8" stroke-width="1"/><text class="s" x="185" y="82">tries to explain</text><text class="s" x="185" y="100">what happened and why</text><rect class="d-soft" x="10" y="122" width="155" height="52" rx="8" stroke-width="1"/><text class="s" x="20" y="144">selects, simplifies,</text><text class="s" x="20" y="162">celebrates or mourns</text><rect class="d-soft" x="175" y="122" width="155" height="52" rx="8" stroke-width="1"/><text class="s" x="185" y="144">includes what is</text><text class="s" x="185" y="162">awkward or painful</text><rect class="d-soft" x="10" y="184" width="155" height="52" rx="8" stroke-width="1"/><text class="s" x="20" y="206">changes with the</text><text class="s" x="20" y="224">group’s needs</text><rect class="d-soft" x="175" y="184" width="155" height="52" rx="8" stroke-width="1"/><text class="s" x="185" y="206">changes with</text><text class="s" x="185" y="224">evidence and questions</text><text class="s" x="170" y="262" text-anchor="middle">They overlap: memory is evidence</text><text class="s" x="170" y="280" text-anchor="middle">for historians, and history feeds memory</text></svg>', alt:"Two columns. Memory builds identity and belonging; selects, simplifies, celebrates or mourns; and changes with the group’s needs. History tries to explain what happened and why; includes what is awkward or painful; and changes with evidence and questions. A note says they overlap: memory is evidence for historians, and history feeds memory.", cap:"Memory and history compared. Each shapes the other."},
      "Memory gives people a sense of who they are. That is valuable. But memory tends to keep what a group wants to remember: heroes, victories, suffering at others’ hands. It often leaves out what is uncomfortable, including harms the group’s own leaders caused. History tries to include the whole evidence.",
      "Memory is also evidence. A monument, a holiday or a textbook tells historians a lot about the time that made it: what people then wanted to celebrate, mourn or forget.",
      "Groups often remember the same event differently. The reasons are understandable:",
      {list:[
        "**Different experiences.** Winners and losers, victims and perpetrators, soldiers and civilians lived through different events, even in the same war.",
        "**Different sources.** Each group keeps its own records, family stories and songs, and may never see the other side’s.",
        "**What the state teaches.** Governments decide what goes into textbooks, national holidays and museums.",
        "**What people are allowed to say.** Where open discussion is punished, memories survive only in private, or not at all.",
        "**Present-day needs.** A group may stress its own suffering to win support, or play down harms its own leaders caused, to protect its pride or those leaders."
      ]},
      "Knowing these reasons helps you understand each group’s view. It does not make every view equally true. Each one still has to be tested against the evidence.",
      "The Stasi files, from the opening scene, join both ideas. The citizens who saved them wanted what the state had done to be remembered, so the files are part of memory. They are also primary sources that historians question and use, and read with care, because the secret police wrote them. Since January 1992, a German law has let people read the files that the Stasi kept on them. Since 2021 the files have been part of Germany’s Federal Archives."
    ]},
    {h:"Monuments and commemoration", body:[
      "**[[commemoration|Commemoration]]** means remembering a person or event in public. Examples are a statue, a plaque, a holiday, a ceremony or a minute of silence.",
      "A monument usually tells you more about the people who built it than about the event it shows. Ask the same questions as for any source:",
      {list:[
        "**Who** paid for it and chose the design?",
        "**When** was it built? Often decades after the event, at a moment when the memory served a purpose.",
        "**Who is named?** Leaders, soldiers, victims, ordinary people? **Who is missing?**",
        "**What words** are used? “Fell”, “were killed”, “were murdered by”: the choice of verb tells you whether actors are named."
      ]},
      "Societies make different choices about monuments from earlier regimes. Budapest moved communist-era statues to Memento Park, which opened in 1993. Some cities remove statues, some add new plaques that explain the history, some leave monuments unchanged, and some build new memorials beside the old ones. These choices are debated inside each society. A historian describes the choices and the arguments for them; it is not this primer’s job to say which is right.",
      {ex:"Since the 1990s, the German artist Gunter Demnig has placed small brass plaques, called *Stolpersteine* (“stumbling stones”), in the pavement outside homes in many European countries.\nEach one names a single person whom the Nazi German state persecuted. It gives dates and what was done to them, for example “deported and murdered”.\nThe project shows one way to remember. It names single people and states what was done to them. It does not use one large monument with no names.", label:"Example: a memorial that names people"},
      {h:"One monument, three statements"},
      "In December 1996 UNESCO added the Hiroshima Peace Memorial, or Genbaku Dome, to its World Heritage List. It is the ruin of a building close to the point where the US atomic bomb exploded over Hiroshima on August 6, 1945. Japan proposed it as a symbol of peace. Two other governments put their own views on record.",
      {table:[["Government","What it said"],["Japan","Proposed the site as a symbol of peace"],["United States","Made a formal statement dissociating itself from the decision. Its full text was printed in an annex to the Committee’s report"],["China","Expressed reservations about approving the nomination, in a statement also printed in that annex"]]},
      "The ruin is the same for everyone. What it means is remembered differently. A historian records each statement and the reasons given, and tests them against the evidence about the war."
    ]},
    {h:"Museums choose too", body:[
      "A museum cannot show everything. Curators choose which objects to display, in what order, with which labels. A label can name who made an object, who used it, and how the museum got it.",
      "How the museum got an object is part of its history. Many museums in Europe and North America hold objects taken during colonial rule. For example, in 1897 a British military force attacked Benin City, in what is now Nigeria. British forces took thousands of brass and ivory works, now called the Benin Bronzes. Many went to museums. In recent years some governments and museums, including Germany’s, have agreed to return many of them to Nigeria. Others have not. Debates about returning objects continue in many countries.",
      {tip:"On a museum label, look for three things: who made the object, how the museum acquired it, and whose story the label tells."}
    ]},
    {h:"National narratives and textbooks", body:[
      "A [[national-narrative|national narrative]] is the main story a country tells about its own past. It appears in school books, national holidays and speeches. It usually explains how the nation came to be and what it stands for. You met related ideas in International Relations ([[nationalism]]) and International Studies: [[invented-tradition|invented traditions]] and [[memory-politics|memory politics]].",
      "Textbooks in different countries often tell the same events differently. They may differ in what they include, whom they name, which words they use and how much space they give. Neighboring countries that fought each other sometimes remember the same war in opposite ways. These differences are a normal subject for historians. A historian describes them and tests each account against the evidence. On current disputes between governments, this primer gives the documented record and what each side says, without taking a side. But when a state or a textbook leaves out or denies events that are well documented, a historian says so plainly. International Studies looks at one region in depth in {{memory-politics-east-asia|Memory politics in East Asia}}.",
      "Some countries have written history materials together. Germany and France published a shared history textbook, *Histoire/Geschichte*, for upper secondary students; the first volume appeared in 2006. The idea came from a meeting of French and German school students, the Franco-German Youth Parliament, in 2003. Germany and Poland have had a joint textbook commission since the 1970s.",
      {ex:"Two invented countries, Norland and Sudland, fought a border war in 1890.\n**Norland’s textbook:** “In 1890 our soldiers defended the northern valleys against invasion. The heroic stand at Fell River saved the nation.”\n**Sudland’s textbook:** “In 1890 Norland occupied the valleys our farmers had worked for generations. Many families were forced to leave.”\n**Analysis, step by step:**\n1. Shared facts: a war in 1890 over the valleys; fighting at Fell River.\n2. Word choices: “defended” versus “occupied”; “heroic” is a judgment.\n3. Who is named: Norland names its soldiers; Sudland names its farmers and families.\n4. Left out: Norland does not mention families who left; Sudland does not mention fighting.\n5. Next step: find primary sources from both sides, such as orders, letters and land records, to test each account.\n**Common mistake:** deciding which textbook is “true” from the wording alone.", label:"Example: comparing two textbooks"}
    ]},
    {h:"When states and textbooks leave things out", body:[
      "School history is often written or approved by governments. So it can leave out events that make a state, its army or its leaders look bad. This has happened in many countries, in every region. Here are some well-documented cases.",
      {list:[
        "**Japan.** The historian Ienaga Saburō wrote a high-school history textbook. Japan’s Ministry of Education, which screens textbooks, told him to cut or soften passages on wartime events. These included the Nanjing massacre and Unit 731, a Japanese army unit that carried out deadly experiments on prisoners. He sued the government in three separate cases, the first in 1965. In 1997 the Supreme Court ruled that the ministry had acted unlawfully when it ordered him to remove the passage on Unit 731, though it upheld the screening system itself. How Japanese textbooks describe the war is still debated in Japan, and with China and South Korea.",
        "**United States.** In 1921 a white mob, including some men deputized by the city police, attacked the Black district of Greenwood in Tulsa, Oklahoma. They burned it and killed many residents. Credible estimates of the dead, according to the historian Scott Ellsworth, range from about 50 to 300. A 2025 review by the US Justice Department found that police had deputized hundreds of white men, and that the mob murdered hundreds of Black residents. For most of the next 80 years, Oklahoma’s schoolbooks largely left the massacre out. A state commission published a report on it in 2001. In 2015 a US geography textbook described the Atlantic slave trade as bringing “workers” from Africa to plantations. After a parent complained, the publisher said it would change the wording.",
        "**China.** In June 1989 Chinese army troops, sent by the Communist Party leadership, opened fire on protesters and residents in Beijing as they moved to clear Tiananmen Square. Amnesty International estimates that hundreds, possibly thousands, of people were killed. In mainland China, school textbooks say little or nothing about it, and public discussion is censored. The government’s position is that it acted to restore stability. It has never accepted responsibility for the killings, and its own report of June 1989 gave a toll of just over 200 deaths, which Amnesty calls a serious under-count.",
        "**Australia.** For many decades, and especially from 1910 to 1970, Australian governments, churches and welfare bodies removed many Aboriginal and Torres Strait Islander children from their families. For a long time this was missing from most school histories. A national inquiry’s report, *Bringing Them Home* (1997), documented the removals. On February 13, 2008 Prime Minister Kevin Rudd apologized in Parliament to these “Stolen Generations”.",
        "**Türkiye and Armenia.** In 1915 and 1916 the Ottoman government, led by the Committee of Union and Progress, deported the Armenians of Anatolia. Scholars’ estimates of the Armenians who died in massacres and on death marches mostly range from at least about 664,000 to 1.2 million; some historians, such as Raymond Kévorkian, give about 1.5 million, the figure that Armenia also uses. Armenia, most genocide scholars and many governments call this a genocide. The government of Türkiye accepts that many Armenians died, but rejects the word genocide. It says the deaths came from wartime conditions in which many Turks also died, and it has proposed a joint commission of historians. Schools in the two countries teach these events very differently."
      ]},
      "These cases have something in common. A state, or people working for it, decided what children would learn or what the public could say. In most of them, the silence was broken by evidence: brought forward by historians, survivors, journalists, courts or official inquiries.",
      {warn:"Leaving something out is not always lying, because every textbook must select. Ask: Is the missing event well documented? Is it important for understanding the period? Who decided to leave it out, and why?"}
    ]},
    {h:"Reading memory as a historian", body:[
      "You can study memory without taking sides. Use this checklist:",
      {ol:[
        "Treat the monument, holiday, museum display or textbook as a primary source about **the time that made it**.",
        "Ask who made it, when, why and for whom.",
        "Ask who is named, who is missing, and whether actions have actors.",
        "Compare it with how other groups or countries remember the same event.",
        "Compare it with the historical evidence about the event itself."
      ]},
      {key:"Describe how and why groups remember differently, and test each memory against the evidence. Say plainly when well-documented events are left out or denied. On current disputes between governments, give the record and what each side says."}
    ]},
    {h:"Dates that societies remember", body:[
      "Anniversaries and holidays are another form of memory. Different countries can remember the same event on different days, or not at all.",
      "Many countries mark November 11, the day in 1918 when an armistice ended the fighting of World War I on the Western Front. It has names such as Armistice Day or Remembrance Day. The end of World War II in Europe is marked on May 8 in many western European countries and on May 9 in Russia and some other countries. The German surrender took effect late on May 8 in central Europe, when it was already May 9 in Moscow.",
      "Countries that were colonies often mark their own independence day instead of the dates that former colonial powers remember. Each choice of date says something about which story a society tells about itself. A historian notes which events get a holiday, which get a ceremony, and which are not marked at all."
    ]},
    {h:"Where you’ll see this", body:[
      "Your devices take part in memory too.",
      {table:[["Where","What to notice"],["**Photo apps**","Some apps choose which old photos to show you on an anniversary. Like a museum, they select, and they leave things out."],["**“On this day” features**","News sites and other websites list events that happened on today’s date. Notice which events are chosen and which are not."],["**Street View and museum websites**","You can visit monuments and read museum labels online. Use the checklist above: who built it, when, who is named, and who is missing."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A monument shows what really happened.","It shows what its makers wanted remembered, at the time it was built."],["If my country’s textbook says it, it is the whole story.","Every national textbook selects. Others may tell the same events differently."],["Studying memory means taking sides in disputes.","Historians describe how groups remember and why, and test memory against evidence."],["Museums simply show the past.","Museums choose what to display and how to label it, and how they acquired objects is part of the story."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["collective-memory","commemoration","national-narrative"]}
    ]}
   ],
   try:[
    {id:"e2u9-l11-x1", after:1, type:"sort", q:"Is each statement more typical of collective memory or of history as a discipline?", buckets:["Collective memory","History"], items:[
      {t:"Celebrates a nation’s founders every year with a holiday", b:0, why:"Holidays build shared identity: memory."},
      {t:"Checks the founders’ letters against other sources, including critics", b:1, why:"Testing claims against evidence is history’s job."},
      {t:"Leaves out a painful episode because it doesn’t fit the story", b:0, why:"Memory tends to select what a group wants to remember."},
      {t:"Changes its account when new archives open", b:1, why:"History changes with evidence."},
      {t:"Tells the story through a song passed down in a community", b:0, why:"Songs and stories keep shared memory alive."}]},
    {id:"e2u9-l11-x2", after:2, type:"mcq", q:"A statue of a general was put up in 1935 to honor his victory in 1885. What does it tell a historian **most** directly?", options:[
      {t:"Exactly how the battle of 1885 was fought", why:"A statue made 50 years later is weak evidence about the battle itself."},
      {t:"How people in 1935 wanted the general and his victory to be remembered", ok:true, why:"Right. Monuments are strong evidence about the time that built them."},
      {t:"That everyone in 1885 admired the general", why:"The statue was built later and shows the builders’ views, not everyone’s in 1885."},
      {t:"Nothing at all, because statues are art", why:"Art is evidence, especially of values and memory."}]},
    {id:"e2u9-l11-x3", after:2, type:"spot", q:"Read this memorial plaque. Tap the phrases that **hide** who acted or who suffered.", ask:"phrases that hide actors or people", parts:[
      "“",
      {t:"In 1921 the old quarter was cleared", flag:true, why:"Cleared by whom? And who lived there? The plaque hides both the actors and the people removed."},
      {t:" to make way for the new avenue, ", flag:false, why:"This states the purpose. It is not where the actors are hidden."},
      {t:"designed by the city architect, R. Okafor.", flag:false, why:"The architect is named."},
      " ",
      {t:"Some losses occurred.", flag:true, why:"Whose losses? Of what? The passive wording hides both who lost and who caused the loss."},
      "”"]},
    {id:"e2u9-l11-x4", after:3, type:"mcq", q:"A museum label for a carved mask says only: “Mask, 19th century, West Africa.” What important question does the label leave unanswered?", options:[
      {t:"How did the museum acquire it, and from whom?", ok:true, why:"Right. Acquisition history matters, especially for objects taken during colonial rule."},
      {t:"What color is it?", why:"Visitors can see the color. The label hides how it got there."},
      {t:"Is it old?", why:"The label gives a century."},
      {t:"Is it from Africa?", why:"The label says West Africa, though it could be more specific about the people who made it."}]},
    {id:"e2u9-l11-x5", after:4, type:"order", q:"Put the steps for comparing two national textbooks on one event in a sensible order.", items:[
      {t:"List the facts both textbooks share", why:"Start with common ground."},
      {t:"Compare word choices and judgments", why:"Words like “defended” and “occupied” carry interpretations."},
      {t:"Note who is named and who is left out", why:"Naming shows whose story is told."},
      {t:"Test each account against primary sources from both sides", why:"Evidence, not wording, is how you check the accounts."}]},
    {id:"e2u9-l11-x6", after:4, type:"mcq", q:"What is the main idea behind joint history textbooks such as the Franco-German *Histoire/Geschichte*?", options:[
      {t:"Historians from both countries tell a shared past, showing where views differ", ok:true, why:"Right. Joint books let students meet both countries’ perspectives on the same events."},
      {t:"One country’s version of events replaces the other country’s version completely", why:"The point is a shared account, not one side winning."},
      {t:"History is removed from schools", why:"The project is a history textbook for schools."},
      {t:"Only events after 2000 are covered", why:"The volumes cover history from ancient times to the present."}]},
    {id:"e2u9-l11-x7", after:5, type:"explain", q:"Explain why a historian treats a monument as evidence about the time it was built, as well as about the event it shows. Use an example.", size:"3–5 sentences", model:"A monument is made by particular people, at a particular time, for a purpose. It shows what they wanted remembered and how, which may say more about them than about the event. For example, a statue built in 1935 to honor an 1885 victory shows how people in 1935 saw the general, and perhaps what they wanted to teach then. A historian asks who paid for it, who is named or missing, and compares it with evidence about the event itself.", points:["Says a monument is made by people with a purpose at a later time","Gives an example","Mentions questions such as who made it or who is named","Says it should be compared with evidence about the event"]}
   ],
   apply:{intro:"These tasks look at public memory. Describe what you find; you don’t need to share your own opinion of any dispute.",
    tasks:[
     {t:"Read a monument", how:["Choose a monument, memorial, plaque or street named after a person, near you or on a city website.","Find out who built or named it, and when, if you can.","Note who is named, who is missing, and which verbs are used. Is the event it remembers close to the date it was built, or far from it?"], write:"Monument… who built it and when… who is named… who is missing… verbs used… gap between event and monument…"},
     {t:"Compare two encyclopedias", how:["Choose one historical event. Read its entry in two encyclopedias or reference sites, ideally from two different countries or languages (use a translation tool if needed).","Compare length, word choices, who is named and what is left out.","Describe the differences without deciding which country is right."], write:"Event… source 1… source 2… differences in words… who is named… what is left out…"}
    ],
    proof:"Notes on one monument: maker, date, who is named and missing, and its wording. A comparison of two reference entries on one event, described without judgment."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.1 “Developing a Global Perspective”", note:"Background reading. It shows how maps and national viewpoints shape how the world is pictured. The book does not cover memory and monuments in depth; this lesson does."}],
   sources:[{t:"Bundesarchiv (Stasi Records Archive), The reconstruction of torn documents; Bundesregierung, Die erste Stasi-Besetzung (Erfurt, December 4, 1989)", url:"https://www.bundesarchiv.de/en/stasi-records-archive/the-reconstruction-of-torn-documents/"},{t:"Šubrt, J. (2011), on Maurice Halbwachs and collective memory, Czech Sociological Review 47(2)", url:"https://sreview.soc.cas.cz/pdfs/csr/2011/02/09.pdf"},{t:"Virag, Memento Park (opened autumn 1993), Spaces of Identity 6(1)", url:"https://www.yorku.ca/soi/_Vol_6_1/_HTML/Virag.html"},{t:"UNESCO World Heritage Committee (1996), Decision 20 COM VIII.C: Hiroshima Peace Memorial (Genbaku Dome)", url:"https://whc.unesco.org/en/decisions/2997"},{t:"British Museum, Benin Bronzes (contested objects in the collection)", url:"https://www.britishmuseum.org/about-us/british-museum-story/contested-objects-collection/benin-bronzes"},{t:"Defrance, C. (2009), on the Franco-German history textbook Histoire/Geschichte, Eckert.Dossiers 1, Georg Eckert Institute", url:"https://repository.gei.de/bitstreams/6dcbd9e5-cc11-4538-b941-f64c65211588/download"},{t:"Masalski, K. W. (2001), Examining the Japanese History Textbook Controversies, Stanford SPICE; Graham, K. (1997), Historic Victory in Japanese Court, Perspectives on History (AHA)", url:"https://spice.fsi.stanford.edu/docs/134"},{t:"U.S. Department of Justice, Civil Rights Division (2025), Report on the Tulsa Race Massacre of 1921", url:"https://www.justice.gov/crt/media/1383756/dl"},{t:"Amnesty International, The 1989 Tiananmen crackdown", url:"https://www.amnesty.org/en/projects/the-1989-tiananmen-crackdown/"},{t:"Rudd, K. (2008), Apology to Australia’s Indigenous Peoples, February 13, 2008 (PM Transcripts); AIATSIS, The Stolen Generations", url:"https://pmtranscripts.pmc.gov.au/node/24324"},{t:"USHMM, The Armenian Genocide (1915–16): In Depth; Kévorkian, R. (2008), Sciences Po Mass Violence encyclopedia; Türkiye MFA, The events of 1915 … an overview", url:"https://encyclopedia.ushmm.org/content/en/article/the-armenian-genocide-1915-16-in-depth"},{t:"Ellsworth, S., Tulsa Race Massacre, Encyclopedia of Oklahoma History and Culture, Oklahoma Historical Society; Nishikawa, M. (1997), Japanese History in the Dock, Perspectives on History (AHA)", url:"https://www.okhistory.org/publications/enc/entry?entry=TU013"}]
  },
  /* ===================== LESSON 12 · Myths, misuse, and the road ahead ===================== */
  {id:"e2u9-l12", title:"Spotting history myths and misuse, and what comes next", minutes:90,
   hook:{q:"In the European Middle Ages, what did educated people believe about the shape of the Earth?", options:["Almost all believed it was flat","Almost all knew it was round, like a ball","They had no opinion about it","Only sailors knew it was round"], answer:1, reveal:"**Almost all knew it was round.** Medieval scholars in Europe and the Middle East accepted a spherical Earth. The story that people before Columbus thought the Earth was flat spread in the 1800s, helped by a romantic biography of Columbus written by Washington Irving in 1828. The real argument in Columbus’s time was about the Earth’s size, and his critics were right that it was larger than he thought. This lesson shows how to spot myths like this one."},
   goals:[
     "Explain what a history myth is and why myths spread",
     "Check three well-known myths against the evidence",
     "Recognize common misuses of history, including forgery and cherry-picking",
     "Use a short toolkit to check a claim about the past, and say how this unit prepares you for Unit 10"
   ],
   learn:[
    {h:"A map that fooled the experts", body:[
      {lead:"In 1965 Yale University announced that it owned a world map said to have been drawn in the 1400s, decades before Columbus crossed the Atlantic."},
      "Far to the west, across the ocean, the map showed an island labeled *Vinland*, the name that Norse sagas gave to a land the Norse had reached. Many scholars questioned it from the start.",
      "In 1973 the laboratory of the scientist Walter McCrone tested its ink and found anatase, a form of titanium dioxide that was first used commercially in the 1920s.",
      "Later, Yale’s own conservation scientists tested the map again with modern equipment. They found titanium throughout the lines and the text, and a Latin note on the back that had been written over with the same modern ink. In 2018 radiocarbon tests had dated the parchment itself to about 1400–1460, but old parchment does not prove old ink. In 2021 Yale published the new analysis and called the map a fake. This lesson explains how myths and forgeries spread, and how to check them."
    ]},
    {h:"What a history myth is", body:[
      {lead:"Some stories about the past are repeated so often that they feel true."},
      "A **[[historical-myth|history myth]]** is a popular belief about the past that the evidence does not support. Myths are a kind of [[misinformation]]: usually shared by people who believe them. Digital Foundations explained the wider family ({{misinformation-types}}).",
      "Myths spread for understandable reasons:",
      {list:[
        "**They make a good story.** A clear hero, a clear fool, a twist.",
        "**They flatter us.** “People in the past were ignorant; we are clever.”",
        "**They get repeated.** Films, old textbooks and websites copy one another, so a claim appears everywhere without anyone checking its first source.",
        "**They serve a purpose.** Some myths were spread to win an argument, as the flat-Earth story was."
      ]},
      {key:"A claim about the past is not true because it is famous. Trace it to its first source."}
    ]},
    {h:"Three myths, checked", body:[
      {ex:"**Claim:** “Before Columbus, people thought the Earth was flat.”\n**Evidence:** Medieval European and Middle Eastern scholars accepted a round Earth; belief in a flat Earth among educated Europeans was almost nonexistent after about 1300.\n**Where the myth came from:** Washington Irving’s romantic *Life and Voyages of Christopher Columbus* (1828) invented a scene where churchmen object to a round Earth. Later, John William Draper (1874) and Andrew Dickson White (1896) used the story to argue that religion and science had always been at war. The historian Jeffrey Burton Russell traced this history in *Inventing the Flat Earth* (1991).\n**The real dispute:** Columbus thought the Earth was much smaller than it is. His critics were right.", label:"Myth 1: the flat Earth"},
      {ex:"**Claim:** “Vikings wore helmets with horns.”\n**Evidence:** Texts from the Viking Age mention helmets but never horns, and the few helmets found from the period have no horns. The best-known horned helmets from Scandinavia, found at Veksø in Denmark, date from about 900 BCE, nearly 2,000 years before the Vikings.\n**Where the myth came from:** the image spread in the 1800s and was made popular by the costumes in productions of Richard Wagner’s operas based on Norse legends.", label:"Myth 2: horned helmets"},
      {ex:"**Claim:** “In the Middle Ages, people died at about 30.”\n**The problem:** this mixes up *average* life expectancy at birth with a normal adult lifespan. Many babies and young children died, which pulls the average down a lot. People who survived childhood often lived into their 50s, 60s or older.\n**A simple invented village:** 10 people are born. 3 die as babies, at age 1. 7 live to 60.\nAverage age at death = (3 × 1 + 7 × 60) ÷ 10 = (3 + 420) ÷ 10 = 42.3.\nNobody in this village died at 42. The average hides two very different groups.", label:"Myth 3: “everyone died at 30”"}
    ]},
    {h:"Misusing history", body:[
      "Myths are often honest mistakes. History can also be misused on purpose. Common forms:",
      {list:[
        "**Forgery:** making a fake document or object. A **[[historical-forgery|forgery]]** can be exposed by the methods of this unit. The *Donation of Constantine* claimed that the Roman emperor Constantine, in the 300s, had given the popes power over the western empire. In 1440 the Italian scholar Lorenzo Valla showed that its Latin used words and forms that did not exist in Constantine’s time. Historians now think it was written in the 700s. Governments have forged evidence too. Under Stalin, Soviet officials removed people who had been arrested and shot from official photographs. One was the former secret-police chief Nikolai Yezhov. The edited photos made it seem that these people had never been there.",
        "**[[cherry-picking|Cherry-picking]]:** choosing only the evidence that supports a point and hiding the rest.",
        "**False analogy:** “This is exactly like 1914” or “like the fall of Rome”, used to push a decision without showing that the situations really match.",
        "**Denial:** rejecting well-established facts, often about atrocities (Lesson 10).",
        "**Blaming a whole people:** treating everyone of one country or faith as guilty for what some rulers, armies or groups did. This is wrong even when it is about events long ago (Lesson 9)."
      ]},
      "The Vinland Map, from the opening scene, shows one more point. Norse people really did reach North America: the site at L’Anse aux Meadows, dated to 1021 CE in Lesson 6, proves it. A forgery built around a true story is harder to spot.",
      {warn:"When a claim about the past is used to justify hostility toward a group today, check it with special care. Ask who is making the claim, and what they want you to do."}
    ]},
    {h:"A myth-checking toolkit", body:[
      "You already have the tools. Here they are in one place.",
      {fig:'<svg viewBox="0 0 340 340"><defs><marker id="e2u9-l12-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-gold" x="20" y="8" width="300" height="44" rx="8" stroke-width="2"/><text x="170" y="28" text-anchor="middle">A claim about the past</text><text class="s" x="170" y="44" text-anchor="middle">a post, a film, a speech</text><rect class="d-lup" x="20" y="70" width="300" height="44" rx="8" stroke-width="2"/><text x="34" y="89">1. Stop and read sideways</text><text class="s" x="34" y="106">what do other sources say?</text><rect class="d-sage" x="20" y="132" width="300" height="44" rx="8" stroke-width="2"/><text x="34" y="151">2. Trace it back</text><text class="s" x="34" y="168">find the first source of the claim</text><rect class="d-rose" x="20" y="194" width="300" height="44" rx="8" stroke-width="2"/><text x="34" y="213">3. Question that source</text><text class="s" x="34" y="230">who, when, why, for whom, what’s missing</text><rect class="d-soft" x="20" y="256" width="300" height="44" rx="8" stroke-width="2"/><text x="34" y="275">4. Check what historians say</text><text class="s" x="34" y="292">is it settled, debated, or a myth?</text><path class="d-ink" d="M170 52 L170 68" stroke-width="2" marker-end="url(#e2u9-l12-ar)"/><path class="d-ink" d="M170 114 L170 130" stroke-width="2" marker-end="url(#e2u9-l12-ar)"/><path class="d-ink" d="M170 176 L170 192" stroke-width="2" marker-end="url(#e2u9-l12-ar)"/><path class="d-ink" d="M170 238 L170 254" stroke-width="2" marker-end="url(#e2u9-l12-ar)"/><text class="s" x="170" y="324" text-anchor="middle">Then decide: true, false, debated or unknown</text></svg>', alt:"A flow from top to bottom. It starts with a claim about the past, such as a post, a film or a speech. Step 1: stop and read sideways. What do other sources say? Step 2: trace the claim back to its first source. Step 3: question that source: who, when, why, for whom, and what is missing? Step 4: check what historians say. Is it settled, debated, or a myth? Then decide: true, false, debated or unknown.", cap:"Four steps for checking a claim about the past. Steps 1 and 2 come from SIFT; step 3 from Lesson 4."},
      {list:[
        "**Read sideways** ([[lateral-reading|lateral reading]]): leave the page and see what independent sources say. This is part of [[sift|SIFT]].",
        "**Trace the claim** to its first appearance. When did the story start? A story that first appears centuries after the event is a warning sign.",
        "**Question the source** with the five questions of Lesson 4.",
        "**Check the experts:** what do historians who work on this period say? Is the point settled, debated, or a known myth?"
      ]},
      {ex:"A post says: “Marie Antoinette, queen of France, said ‘Let them eat cake’ about starving people.”\n1. **Read sideways:** history sites and encyclopedias say there is no evidence she said it.\n2. **Trace it back:** a similar line appears in the *Confessions* of Jean-Jacques Rousseau, written in the 1760s. There it is said by an unnamed “great princess”, when Marie Antoinette was still a child in Austria.\n3. **Question the source:** the post gives no source from her time.\n4. **Historians’ view:** the quote is generally treated as a myth.\n**Verdict:** false as a quote of hers. The post is still evidence of how the story is used today.\n**Common mistake:** stopping at step 1 because many sites repeat the quote.", label:"Example: checking a famous quote"},
      {h:"Checking a famous claim: the Great Wall from space"},
      {table:[["Step","What you find"],["The claim","“The Great Wall of China is the only human-made object you can see from space.”"],["Trace it back","Versions of the claim were printed long before anyone went to space. NASA traces the idea that the wall could be seen from the Moon back to at least 1938."],["Check the experts","NASA says the wall generally cannot be seen with the naked eye from orbit, though cameras can photograph it in the right conditions. It is built from materials similar in color and texture to the land around it. It certainly cannot be seen from the Moon."],["Find a witness","Yang Liwei, China’s first astronaut, said after his flight that he had not been able to see the wall."],["Verdict","A myth, though a famous one. It is still evidence of how a striking claim can travel."]]}
    ]},
    {h:"What you can do now, and what comes next", body:[
      "In this unit you built a historian’s toolkit. You can now:",
      {list:[
        "Tell the past from history, and sort sources into primary, secondary and tertiary.",
        "Use written records, objects, voices, images and data, and question each one.",
        "Read and count dates across BCE and CE, centuries and calendars, and explain how layers, tree rings and radiocarbon date the past.",
        "Explain causes, consequences, continuity and change, and contingency.",
        "Notice perspective and silences, name who did what, and tell revision from denial.",
        "Read monuments, museums and textbooks as evidence, and check a claim before you believe it."
      ]},
      "**Unit 10, “Big changes: farming, cities and empires”**, uses these tools on the deep past. You will see radiocarbon dates for the first farming, in several parts of the world that started farming on their own. You will meet the first cities and the first writing, invented more than once. You will look at early empires and the roads, taxes, armies and beliefs that held them together, from Africa, Asia, the Americas, Europe and the Middle East. Each time, ask the questions from this unit: How do we know? Who made this source? Whose voices are missing? Who did what?",
      {key:"History is not a list to memorize. It is a way of asking questions about the past, and of checking the answers."}
    ]},
    {h:"Where you’ll see this", body:[
      "Free tools make myth-checking easier.",
      {table:[["Tool","What it does"],["**Fact-checking websites**","Collect fact-checks published by news organizations and fact-checking groups around the world"],["**Reverse image search** (Google Lens, TinEye)","Finds where a photo appeared before, which helps catch an old photo shared with a false story"],["**Wikipedia’s “List of common misconceptions”**","Collects popular false beliefs, including many about history, with sources you can follow"],["**Your public library’s website**","Many libraries give members free online access to encyclopedias and history databases"]]},
      "Whatever the tool, use the same steps: read sideways, trace the claim back, and check the experts."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["If a story is in many places, it must be true.","Many sites copy one another. Trace the claim to its first source."],["Average life expectancy of 30 means adults died at 30.","Child deaths pull the average down; many adults lived much longer."],["Exposing forgeries needs special machines.","In 1440 Valla showed that the *Donation of Constantine* was fake, just by reading its words with care."],["Myths are harmless fun.","Some are, but some are used to mislead or to blame whole groups."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["historical-myth","historical-forgery"]}
    ]}
   ],
   try:[
    {id:"e2u9-l12-x1", after:2, type:"mcq", q:"What was the real disagreement between Columbus and his critics?", options:[
      {t:"Whether the Earth was round or flat", why:"Educated people on both sides knew the Earth was round. That is the myth."},
      {t:"How big the Earth was", ok:true, why:"Right. Columbus thought the Earth was much smaller than it is, and his critics were right."},
      {t:"Whether ships could sail at all", why:"Ships had sailed long distances for centuries."},
      {t:"Whether Asia existed", why:"Asia was well known to Europeans through trade."}]},
    {id:"e2u9-l12-x2", after:2, type:"number", q:"An invented village: 10 people are born. 4 die as babies at age 1. The other 6 live to 65. What is the average age at death? Give one decimal place.", answer:39.4, tol:0.05, unit:"years", why:"Total years: 4 × 1 + 6 × 65 = 4 + 390 = 394. Average: 394 ÷ 10 = 39.4. Yet nobody died at 39: the average hides babies who died very young and adults who lived to 65.", wrongs:[{v:65, tol:0.5, why:"That is the age the adults reached, not the average for everyone born."},{v:33, tol:0.5, why:"You may have averaged 1 and 65 without weighting by how many people were in each group."},{v:39, tol:0.04, why:"Almost: the question asks for one decimal place. 394 ÷ 10 = 39.4."}], hint2:"Multiply each age by the number of people, add, then divide by 10."},
    {id:"e2u9-l12-x3", after:2, type:"match", q:"Match each myth with what the evidence shows.", pairs:[
      ["Medieval people thought the Earth was flat","Medieval scholars accepted a round Earth; the myth grew in the 1800s","Irving, Draper and White spread the story."],
      ["Vikings wore horned helmets","No Viking-age helmet with horns has been found","The image grew in the 1800s, helped by opera costumes."],
      ["Everyone in the Middle Ages died at 30","Low averages came from child deaths; many adults lived much longer","Averages can hide very different groups."]]},
    {id:"e2u9-l12-x4", after:3, type:"mcq", q:"How did Lorenzo Valla show in 1440 that the *Donation of Constantine* was a forgery?", options:[
      {t:"He found the original document and showed it was in a different, later handwriting.", why:"His main method was not handwriting but the language of the text."},
      {t:"He showed that its Latin used words and forms from a later time.", ok:true, why:"Right. Anachronisms in the language showed it could not come from the 300s."},
      {t:"He used radiocarbon dating.", why:"Radiocarbon dating was developed in the 1900s."},
      {t:"The pope admitted it was fake.", why:"Valla’s argument came from his own study of the text."}]},
    {id:"e2u9-l12-x5", after:3, type:"sort", q:"Which kind of misuse of history is each example?", buckets:["Cherry-picking","False analogy","Blaming a whole people"], items:[
      {t:"A speech quotes only the letters of a ruler that praise him, and hides the critical ones.", b:0, why:"Choosing only the supporting evidence."},
      {t:"“This trade dispute is exactly like the start of a world war, so we must act now.”", b:1, why:"It claims two very different situations are the same, to push a decision."},
      {t:"“That nation has always been cruel, for a thousand years.”", b:2, why:"It blames everyone in a nation across centuries for what particular rulers or armies did."},
      {t:"An article lists three bad harvests under a king but leaves out ten good ones.", b:0, why:"Selecting evidence to support a point."}]},
    {id:"e2u9-l12-x6", after:4, type:"order", q:"Put the myth-checking steps in order.", items:[
      {t:"Stop and read sideways: see what other sources say", why:"First, don’t trust the page alone."},
      {t:"Trace the claim to its first source", why:"Find where and when the story began."},
      {t:"Question that source: who, when, why, for whom", why:"Judge the first source with Lesson 4’s questions."},
      {t:"Check what historians say, then decide", why:"Last, see whether experts treat it as settled, debated or a myth."}]},
    {id:"e2u9-l12-x7", after:5, type:"explain", q:"A friend shares a post: “People in the Middle Ages died at 30.” Explain to your friend what is wrong with it, and how you would check a claim like this.", size:"4–5 sentences", model:"The post mixes up average life expectancy at birth with a normal adult lifespan. Many babies and young children died, which pulls the average down, but many adults who survived childhood lived into their 50s, 60s or older. For example, if 3 of 10 people die as babies and 7 live to 60, the average is about 42, though nobody died at 42. To check a claim like this, I would read what other sources say, trace it to its first source, question that source and see what historians say.", points:["Explains that child deaths lower the average","Says many adults lived much longer","Gives a simple numerical example or explanation of averages","Names steps for checking a claim"]}
   ],
   apply:{intro:"These tasks use the whole toolkit from this unit.",
    tasks:[
     {t:"Check a history claim", how:["Find a claim about the past in a post, a film, a quiz or a speech. Famous quotes and “fun facts” work well.","Follow the four steps: read sideways, trace it back, question the first source, check what historians say.","Write a verdict: true, false, debated or unknown, and one sentence explaining why."], write:"Claim… where I found it… what other sources say… first source… questions about it… historians’ view… verdict and why…"},
     {t:"Plan your questions for Unit 10", how:["Look ahead at the title of Unit 10: “Big changes: farming, cities and empires”.","Write three questions this unit has taught you to ask, for example about dating, sources or missing voices.","Keep them, and see which ones Unit 10 answers."], write:"Question about dating… question about sources… question about missing voices or actors…"}
    ],
    proof:"One history claim checked with four steps and a clear verdict. Three questions ready for Unit 10."},
   read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.2 “Primary Sources” (box “The Past Meets the Present: Chinua Achebe on the Value of Indigenous History”)", note:"Read it after this unit. Achebe’s interview is about who tells history and why it matters, a good bridge to Unit 10."}],
   sources:[{t:"Yale University (2021), Analysis unlocks secret of the Vinland Map — it’s a fake, YaleNews, September 1, 2021", url:"https://news.yale.edu/2021/09/01/analysis-unlocks-secret-vinland-map-its-fake"},{t:"Russell, J. B. (1997), The Myth of the Flat Earth (lecture summary, American Scientific Affiliation, Westmont College); see Russell, Inventing the Flat Earth: Columbus and Modern Historians (Praeger, 1991)", url:"https://asa3.org/archive/evolution/200010/0142.html"},{t:"Peterson, D. (2021), Flat Earths and Fake Footnotes, Wipf and Stock (excerpt: The Myth of the Myth)", url:"https://peacefulscience.org/prints/excerpts/myth-of-myth/"},{t:"van der Poel, M. (2008), review of G. W. Bowersock (ed. and trans.), Lorenzo Valla, On the Donation of Constantine (Harvard UP, I Tatti Renaissance Library, 2007), Bryn Mawr Classical Review 2008.01.31", url:"https://bmcr.brynmawr.edu/?p=26323"},{t:"NASA (2005), Great Wall of China less great from space? (NASA History Office PDF)", url:"https://www.nasa.gov/wp-content/uploads/static/history/PDFs/great_wall_less_great_from_space.pdf"},{t:"National Museum of Denmark, The helmets of the Bronze Age (the Viksø helmets)", url:"https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-bronze-age/the-viksoe-helmets/the-helmets-of-the-bronze-age"},{t:"Vandkilde, H., Matta, V., Ahlqvist, L. and Nørgaard, H. W., Anthropomorphised warlike beings with horned helmets, Prähistorische Zeitschrift (Viksø helmets dated about 1000–900 BCE; Aarhus University summary)", url:"https://cas.au.dk/en/archaeology-and-heritage-studies/news-and-events/news/show/artikel/new-study-about-the-viksoe-helmets"},{t:"Eaves, P. (2018), Human tragedy: the David King collection, Tate Research Feature (Stalin-era retouched photographs)", url:"https://tate.org.uk/research/features/human-tragedy-david-king-collection"}]
  }
  ],
  checkpoint:["e2u9-q02","e2u9-q08","e2u9-q15","e2u9-q21","e2u9-q27","e2u9-q33","e2u9-q39","e2u9-q46","e2u9-q51","e2u9-q57","e2u9-q63","e2u9-q70"],
  cpBank:[
    {id:"e2u9-cp01", lesson:"e2u9-l1", level:1, q:"Oluwaseun says, “The past changes every time a historian writes a new book.” Which correction fits this unit?", options:[
      {t:"The past is fixed; our account of it, history, changes with evidence and questions", ok:true, why:"Right. What happened does not change. What we know and how we explain it can."},
      {t:"He is right, because the past is whatever historians say it is", why:"History must fit evidence. Historians cannot make the past whatever they like."},
      {t:"Neither the past nor history ever changes", why:"History does change, as new evidence and questions appear."},
      {t:"Only the history of recent years changes, because older history is all written down already", why:"Accounts of ancient times change too, for example through new excavations."}]},
    {id:"e2u9-cp02", lesson:"e2u9-l2", level:1, q:"Hana studies how people in the 1930s imagined the future. She finds a 1935 magazine article predicting “flying cars by 1960”. For her question, the article is…", options:[
      {t:"a secondary source, because it is about the future", why:"Its topic doesn’t decide its kind. Her question does."},
      {t:"useless, because the prediction was wrong", why:"The wrong prediction is exactly what she is studying."},
      {t:"a primary source, because it shows how people in 1935 imagined the future", ok:true, why:"Right. For a question about 1930s ideas, it is direct evidence from the time."},
      {t:"a tertiary source, because magazine articles summarize what other writers have said", why:"A single article giving one writer’s view is not a summary of many studies."}]},
    {id:"e2u9-cp03", lesson:"e2u9-l5", level:1, q:"A guidebook says a mosque was built “in the 1500s”. Which century is that?", options:[
      {t:"The 15th century", why:"The 15th century is the 1400s. Add 1 to the hundreds."},
      {t:"The 16th century", ok:true, why:"Right. Hundreds 15, plus 1 = the 16th century."},
      {t:"The 5th century", why:"That would be the years 401–500."},
      {t:"The 17th century", why:"The 17th century is the 1600s."}]},
    {id:"e2u9-cp04", lesson:"e2u9-l3", level:2, q:"Tomás wants to know what ordinary families ate in a coastal town around 1200 CE. No cookbook or diary survives. Which plan is strongest?", options:[
      {t:"Study food remains in rubbish pits and bones, and compare them with any tax or market records", ok:true, why:"Right. Archaeological evidence covers people who left no writing, and records can corroborate it."},
      {t:"Ask a modern chef what people probably ate", why:"A guess today is not evidence from the time."},
      {t:"Use a film set in the town", why:"A film is a modern interpretation, not evidence from 1200."},
      {t:"Give up, because there is no written evidence", why:"Objects, bones and seeds are evidence too."}]},
    {id:"e2u9-cp05", lesson:"e2u9-l4", level:2, q:"A ship captain’s logbook from 1790 says, “The crew were well fed and in good spirits.” Three sailors’ letters from the same voyage complain of hunger. How should a historian treat the logbook’s sentence?", options:[
      {t:"As reliable, because a logbook is an official record", why:"Official records have authors with interests. The captain had reasons to describe his ship well."},
      {t:"As weak evidence for the crew’s condition, but useful for how the captain wanted to be seen", ok:true, why:"Right. Ask who wrote it and why; the letters give reason to doubt it."},
      {t:"As false, because captains always lie", why:"Rejecting a source without weighing it is as weak as trusting it blindly."},
      {t:"As irrelevant, since ship logbooks only ever record the weather, the speed and the ship’s position", why:"Logbooks record many things, and this sentence is evidence of the captain’s view."}]},
    {id:"e2u9-cp06", lesson:"e2u9-l6", level:2, q:"Archaeologists find a bronze bracelet in a layer that also contains a charred grain of wheat. How can they date the bracelet?", options:[
      {t:"Radiocarbon-date the bracelet itself", why:"Bronze was never alive, so radiocarbon cannot date it directly."},
      {t:"Radiocarbon-date the grain, which dates the layer and so the bracelet’s burial", ok:true, why:"Right. Once-living material in the same sealed layer dates the layer the bracelet lies in."},
      {t:"Count the rings on the bracelet", why:"Tree rings are in wood, not in metal."},
      {t:"It cannot be dated in any way at all, by any method", why:"The layer and the grain give a good date."}]},
    {id:"e2u9-cp07", lesson:"e2u9-l7", level:2, q:"A news article says, “A new mayor was elected in March, and in April crime fell, so the mayor reduced crime.” What is the main problem?", options:[
      {t:"It confuses order with cause; it needs a mechanism and comparison", ok:true, why:"Right. One event coming after another is the post hoc trap."},
      {t:"It gives the months in the wrong order, because April comes before March", why:"March comes before April. The order is fine; the reasoning is not."},
      {t:"Mayors never affect crime", why:"They might. The article just gives no evidence that this one did."},
      {t:"Crime figures can never be measured", why:"They can, with care. The problem is the causal leap."}]},
    {id:"e2u9-cp08", lesson:"e2u9-l8", level:2, q:"After mobile phones spread in a rural district, farmers used them to check prices, but most still farmed the same crops in the same way. How would a historian describe this?", options:[
      {t:"As a complete revolution in every part of life", why:"Farming methods stayed the same, so “complete” overstates the change."},
      {t:"As no change at all", why:"How farmers checked prices did change."},
      {t:"As change in some areas with continuity in others", ok:true, why:"Right. Ask what changed, what stayed and for whom."},
      {t:"As a decline in farming, because farmers spent their time on phones", why:"Nothing in the case shows a decline. Most farmers kept farming as before; only how they checked prices changed."}]},
    {id:"e2u9-cp09", lesson:"e2u9-l9", level:3, q:"A town history says, “In 1904 the market traders were driven out.” Council minutes show that the mayor and council ordered the removal. Which rewrite uses Lessons 7 and 9 best?", options:[
      {t:"“In 1904 the market traders left.”", why:"This hides the cause and suggests the traders chose to leave."},
      {t:"“In 1904 the mayor and council ordered the market traders removed.”", ok:true, why:"Right. It names the actors that the record shows, which is part of explaining the cause."},
      {t:"“In 1904 the people of the town hated the traders.”", why:"This blames a whole population without evidence and hides the decision-makers."},
      {t:"“In 1904 things changed at the market, as they always do in growing towns.”", why:"This is vague and treats a decision as if it just happened."}]},
    {id:"e2u9-cp10", lesson:"e2u9-l10", level:3, q:"A historian publishes a new article using newly opened archives. It changes the accepted date of a treaty by two years and shows all its sources. A website calls this “rewriting history to suit an agenda”. What is the best judgment?", options:[
      {t:"The website is right: changing an accepted fact is always suspicious", why:"Changing a fact because of new evidence is how history improves."},
      {t:"It is honest revision: new evidence, sources shown openly", ok:true, why:"Right. Revision that follows evidence and shows sources is normal; denial starts from a conclusion."},
      {t:"Both are equally right, because every view is opinion", why:"Views must fit evidence. Some are much better supported."},
      {t:"It is denial, because it changes a date that textbooks already accept", why:"Denial rejects well-established evidence for a political goal. This follows new evidence and shows its sources."}]},
    {id:"e2u9-cp11", lesson:"e2u9-l11", level:3, q:"A statue of a ruler was put up in 1960, a century after his reign. Its plaque calls him “the father of the nation” and does not mention a famine during his rule. A student asks what the statue shows. Which answer best combines Lessons 4 and 11?", options:[
      {t:"It shows exactly what the ruler was like", why:"A monument made 100 years later shows its builders’ view, not a full record."},
      {t:"It shows how people in 1960 wanted him remembered; his reign needs other sources", ok:true, why:"Right. Treat the statue as a source about 1960, and question what it leaves out."},
      {t:"It shows nothing, because statues are only decoration", why:"Statues are strong evidence about the time that built them."},
      {t:"It proves the famine never happened", why:"A silence on a plaque is not proof that nothing happened."}]},
    {id:"e2u9-cp12", lesson:"e2u9-l12", level:3, q:"A quiz app says, “In 1600, people lived only to about 30.” Amara traces it to a table of life expectancy *at birth* from parish records. Which conclusion best combines Lessons 3 and 12?", options:[
      {t:"The quiz is right: adults rarely lived past 30", why:"Life expectancy at birth is pulled down by child deaths; it is not a normal adult lifespan."},
      {t:"The data are useless, because parish records from that long ago are always wrong or incomplete", why:"Registers are useful data, though they have gaps. The problem is how the number was read."},
      {t:"The number may be accurate, but the quiz misreads an average that child deaths pull down", ok:true, why:"Right. The data can be sound while the claim drawn from them is a myth."},
      {t:"The quiz must have invented the number completely", why:"She found its source, so it was not invented, only misread."}]}
  ],
  codex:[
    {id:"historical-sources", title:"Historical sources and evidence", aka:["primary and secondary sources","kinds of historical evidence"], tags:["history","sources"], summary:"How historians sort sources by their distance from the past, and the main kinds of evidence they use: written records, objects, voices, images and data.",
     levels:{
      starter:["The **past** is everything that happened. **History** is what we can find out about it from the traces it left. Those traces are **evidence**.","Historians sort sources by how close they are to the time studied. A **primary source** comes from that time, or from people who took part: a letter, a law, a tool, a photo, a recorded interview. A **secondary source** is a later study of primary sources, such as a history book. A **tertiary source**, such as an encyclopedia or textbook, summarizes secondary sources.","Evidence comes in many forms: written records, objects and buildings, spoken memories, images and maps, and numbers such as censuses. Writing covers only the last five thousand years or so of human life, so objects and spoken traditions matter a great deal.",{key:"Every kind of source can help, and every kind needs questions."}],
      builder:[{table:[["Kind of evidence","Shows well","Blind spot"],["Written records","Names, dates, decisions, opinions","Mostly people who could write"],["Objects and archaeology","Daily life, trade, diet, technology","Wood, cloth and food rarely survive"],["Oral history and tradition","Voices left out of writing","Memory changes; interviewers shape answers"],["Images and maps","Clothes, buildings, landscapes, views of the world","Made for a purpose; can be posed or edited"],["Data","Patterns across many people","Someone chose what to count; records are lost"]]},"Whether a source is primary or secondary depends on the question. A textbook from 1960 is a tertiary source about the events it describes, and a primary source about what schools taught in 1960.","Historians combine kinds of evidence. When independent sources agree, a claim becomes much stronger; this is **corroboration**. Following a claim back through the footnotes, from a tertiary source to a secondary one to the primary evidence, is one of the most useful habits in history and in reading the news."],
      pro:["The primary/secondary line is a tool, not a law. Some sources fall between: the *Florentine Codex*, compiled by Bernardino de Sahagún with Nahua elders and former students between 1545 and the 1570s, records Nahua memories of the fall of Tenochtitlan decades after 1521. Historians treat it as a primary source for Nahua perspectives, while noting the role of its Spanish compiler.","Oral evidence has its own methods. Oral historians record how an interview was set up, who asked the questions and how the recording was edited. The US Federal Writers’ Project interviews with more than 2,300 formerly enslaved people (1936–1938) are a classic case: invaluable, but shaped by interviewers and later editing, as the Library of Congress notes.","Archaeological evidence depends on context. An object without a record of where it was found loses most of its value as evidence, which is one reason looting and unrecorded digging do such damage. Material evidence also corrects written evidence: at Great Zimbabwe, objects from across the Indian Ocean show long-distance links that no surviving local text records."]},
     related:["reading-historical-sources","archaeological-dating","perspective-and-silences","evaluating-sources","evaluating-scholarly-sources"], read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.2 “Primary Sources”"}],
     sources:[{t:"OpenStax, World History Volume 1, 1.2 Primary Sources", url:"https://openstax.org/books/world-history-volume-1/pages/1-2-primary-sources"},{t:"Library of Congress: Born in Slavery: Slave Narratives from the Federal Writers’ Project, 1936–1938 (about this collection)", url:"https://www.loc.gov/collections/slave-narratives-from-the-federal-writers-project-1936-to-1938/about-this-collection/"},{t:"UNESCO World Heritage Centre: Great Zimbabwe National Monument", url:"https://whc.unesco.org/en/list/364/"}], checked:"2026-12"},
    {id:"reading-historical-sources", title:"Reading a historical source", aka:["source analysis","source criticism in history"], tags:["history","sources","method"], summary:"Five questions for any source (who, when, why, for whom, what is left out), with context, provenance and the difference between reliable and useful.",
     levels:{
      starter:["A source does not speak for itself. Historians question it, like a careful journalist questions a witness.","Ask five questions. **Who** made it, and what could they see? **When**, at the time or years later? **Why**: to record, persuade, praise or defend? **For whom**: a ruler, the public, a friend? **What does it leave out**: whose voices and which events are missing?","Then ask about **context**: what was happening, what people believed and what the words meant then. And ask about **provenance**: where the source has been since it was made, and whether it has been copied or changed.",{key:"Every source has a point of view. Ask what it can show from where it stands."}],
      builder:["A source can be strong evidence for one claim and weak evidence for another. An invented mine manager’s letter of 1891 that reports higher output and “content” workers is fair evidence for the output figure, which the company could check, and weak evidence that the workers were content, which he had reasons to say and could not know.","Separate **reliable** from **useful**. A king’s victory inscription is unreliable about the battle and very useful evidence of how the king wanted to be seen. Propaganda shows a government’s aims better than any other source.","A real example: Pliny the Younger’s letters to the historian Tacitus about the eruption of Vesuvius in 79 CE. He wrote about 25 years later, was 17 at the time, wanted to honor his uncle who died, and reports what he saw or heard from others. Excavations at Pompeii and Herculaneum corroborate his description of the falling ash and stone, and volcano scientists still call this type of eruption “Plinian”."],
      pro:["Text transmission matters for old sources. Pliny’s letters survive in medieval copies. Most give August 24 for the eruption, but scholars have long argued for an autumn date. In 2018 archaeologists found a charcoal inscription at Pompeii giving a date equal to October 17, without a year. Debates like this show that numbers in copied texts are evidence to be weighed, not facts to be assumed.","Professional source criticism also checks authenticity: material, handwriting, language and internal consistency. Lorenzo Valla’s 1440 study of the *Donation of Constantine* is the classic case of exposing a forgery from its language.","Reading against the grain, using a record for something its makers did not intend, turns biased sources into evidence about the people they controlled. Court records, police reports and colonial files are often the only places where the actions of people without power were written down."]},
     related:["historical-sources","perspective-and-silences","history-myths","evaluating-sources","archival-research"], read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.2 “Primary Sources”"}],
     sources:[{t:"Project Gutenberg: Letters of Pliny, translated by William Melmoth, revised by F. C. T. Bosanquet (Letter LXV, to Tacitus)", url:"https://www.gutenberg.org/files/2811/2811-h/2811-h.htm"},{t:"Berry, D. H. (2008), Letters from an advocate: Pliny’s ‘Vesuvius’ narratives (Epistles 6.16, 6.20), Papers of the Langford Latin Seminar 13", url:"https://core.ac.uk/download/29013434.pdf"},{t:"Doronzo, D. M. et al. (2022), The 79 CE eruption of Vesuvius, Earth-Science Reviews 231: 104072 (dating debate and the charcoal inscription)", url:"https://doi.org/10.1016/j.earscirev.2022.104072"},{t:"van der Poel, M. (2008), review of Bowersock (ed.), Lorenzo Valla, On the Donation of Constantine (Harvard UP, 2007), Bryn Mawr Classical Review 2008.01.31", url:"https://bmcr.brynmawr.edu/?p=26323"}], checked:"2026-12"},
    {id:"calendars-and-dates", title:"Dates, centuries and calendars", aka:["BCE and CE","BC and AD","era names"], tags:["history","dates"], summary:"How years are counted (BCE/CE, BC/AD, no year zero), how centuries are named, and the many calendars still in use.",
     levels:{
      starter:["Calendars count years from a starting point. The most widely used system counts from a year calculated in 525 CE by a monk in Rome, Dionysius Exiguus. Its labels are **AD** and **BC**, or, without a religious reference, **CE** and **BCE**. The numbers are the same.","BCE years count down toward the line; CE years count up. **There is no year zero**: 1 BCE is followed by 1 CE. So to count years across the line, add the two numbers and subtract 1.","A century is 100 years. The 1st century CE is the years 1–100, so the century number is usually the hundreds plus one: 1066 is in the 11th century, and “the 1800s” is the 19th century.",{key:"Before comparing two old dates, check which calendar and which labels each uses."}],
      builder:[{table:[["Calendar","Basis","Example"],["Gregorian","Solar; introduced 1582","Most countries’ official calendar"],["Islamic (Hijri)","Lunar, 354 or 355 days; from 622 CE","1448 AH began on June 16 or 17, 2026, depending on the country"],["Chinese","Lunisolar","New year between January 21 and February 21"],["Japanese era names","Counted within each era","Reiwa 8 = 2026"],["Thai solar","Buddhist Era, 543 years ahead of CE","2569 BE = 2026"],["Ethiopian","13 months; 7–8 years behind","New year on September 11 or 12"]]},"Converting era names: year = first year of the era + era year − 1. Converting Thai years: CE = BE − 543. Hijri years cannot be converted by adding a fixed number, because the lunar year is about 11 days shorter."],
      pro:["The Gregorian reform corrected the Julian calendar’s drift: in 1582, Thursday, October 4, was followed by Friday, October 15, where it was adopted first. Adoption came later elsewhere: Great Britain and its colonies in 1752 (September 2 followed by September 14), Japan in 1873, the Republic of China in 1912, Russia in 1918, Greece in 1923 and Turkey (for year numbering) in 1926. Saudi Arabia adopted it for public-sector pay in 2016. Ethiopia, Nepal, Iran and Afghanistan use other calendars officially.","These changes create “double dates”. English documents before 1752 may give a year as 1712/13 for dates in January to March, because the year then began on March 25 in England. Russian events of 1917 have Julian and Gregorian dates 13 days apart.","Japan has used era names since 645 (Taika). Since 1868 there has been one era per reign; Reiwa began on May 1, 2019, the day Emperor Naruhito acceded."]},
     related:["archaeological-dating","historical-causation"], read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.1 “Developing a Global Perspective”"}],
     sources:[{t:"Richards, E. G. (2013), Calendars, ch. 15 in Explanatory Supplement to the Astronomical Almanac, 3rd ed., University Science Books (U.S. Naval Observatory copy)", url:"https://aa.usno.navy.mil/downloads/c15_usb_online.pdf"},{t:"National Diet Library of Japan, The Japanese Calendar (the 1873 change to the solar calendar)", url:"https://ndl.go.jp/koyomi/e/history/calendar.html"},{t:"Prime Minister of Japan (2019), Statement on the new era name Reiwa", url:"https://japan.kantei.go.jp/98_abe/statement/201904/_00001.html"},{t:"Council of People’s Commissars (1918), Decree on the introduction of the Western European calendar (Seventeen Moments in Soviet History, Michigan State University)", url:"https://soviethistory.msu.edu/1917/new-letters-and-dates/new-letters-and-dates-texts/introduction-of-a-new-calendar/"}], checked:"2026-12"},
    {id:"archaeological-dating", title:"How archaeologists date the past", aka:["stratigraphy","radiocarbon dating","tree-ring dating"], tags:["history","archaeology","dates"], summary:"Relative dating from layers, and absolute dating from dated objects, tree rings and radiocarbon, with their limits.",
     levels:{
      starter:["Archaeologists give two kinds of date. **Relative dating** gives order: this layer is older than that one. **Absolute dating** gives calendar years, usually as a range.","Layers in the ground build up over time. In undisturbed layers, the lower ones are older: the **law of superposition**. Pits, graves, burrowing animals and floods can mix layers, so every layer is recorded carefully.","Trees grow one ring a year, wide in good years and narrow in bad ones. Matching a beam’s ring pattern to a long record can give the exact year the tree was cut. **Radiocarbon dating** measures the carbon-14 left in once-living material such as charcoal, seeds or bone.",{key:"Layers give order; tree rings and radiocarbon give years. Dates are ranges, not points."}],
      builder:["Radiocarbon in five steps: living things take in carbon; a tiny part is carbon-14; intake stops at death; carbon-14 then decays, about half every 5,700 years; labs measure what is left. The method reaches back about 50,000 years. Willard Libby received the 1960 Nobel Prize in Chemistry for it.","Raw results must be calibrated, because the air’s carbon-14 level has varied. The international curves published in 2020, including IntCal20, combine many thousands of measurements on tree rings, cave formations, corals and sediments. Results are reported as ranges with probabilities, such as 68% or 95%.","Dated objects, such as coins, give a “no earlier than” date for the layer they are sealed in."],
      pro:["Know what a date dates. Radiocarbon dates the death of the organism, so charcoal from the heart of an old tree can be centuries older than the fire (the old-wood problem). Short-lived samples, such as a single seed or twig, date events more closely.","Methods can combine to give exact years. At L’Anse aux Meadows in Newfoundland, found in 1960 and described by UNESCO as an 11th-century Norse settlement, a team led by Margot Kuitems and Michael Dee (University of Groningen) published in *Nature* in 2021. Wood cut with metal blades carried a worldwide carbon-14 spike from a solar storm of 992 CE, recorded in the tree ring of 993; counting the rings from the spike out to the bark edge gave a cutting year of 1021 CE.","Contamination, poor recording of context and calibration plateaus (periods where the curve is flat, widening ranges) are the main limits. Good reports state the material, lab, uncalibrated result, calibration curve and calibrated range."]},
     related:["historical-sources","calendars-and-dates"], read:[{book:"owh1", where:"Chapter 2 “Early Humans”, section 2.1 “Early Human Evolution and Migration”"}],
     sources:[{t:"University of Oxford, Radiocarbon Accelerator Unit: Methods", url:"https://radiocarbon.arch.ox.ac.uk/methods"},{t:"University of Groningen: Europeans in the Americas 1000 years ago (2021)", url:"https://www.rug.nl/research/centre-for-isotope-research/echoes/media/news/2021/europeans-in-the-americas-1000-years-ago?lang=en"},{t:"The Nobel Prize in Chemistry 1960: Willard F. Libby", url:"https://www.nobelprize.org/prizes/chemistry/1960/summary/"}], checked:"2026-12"},
    {id:"historical-causation", title:"Causes, consequences, continuity and change", aka:["historical causation","long-term and short-term causes","contingency"], tags:["history","method"], summary:"How historians explain why things happened and describe what changed: causes on different time scales, actors and conditions, consequences, contingency, continuity and periods.",
     levels:{
      starter:["A timeline shows order, not cause. Thinking that B happened because A came first is the **post hoc** mistake.","Big events have many causes. **Long-term causes** build up over years or centuries. **Short-term causes** act just before. A **trigger** sets the event off.","Historians also ask what stayed the same (**continuity**) and what changed, how fast, and for whom. Change is not always progress: it can help some people and harm others.",{key:"Explain with causes on several time scales, name the actors, and ask what changed for whom."}],
      builder:["Example: the fall of Constantinople to Mehmed II’s Ottoman army on May 29, 1453. Long-term: centuries of Byzantine decline, including the crusader sack of 1204, and Ottoman expansion in Anatolia and the Balkans. Short-term: Mehmed’s accession in 1451, his fortress on the Bosporus, large cannons, little western help. Trigger: the final assault.","Causes include **actors** (rulers, governments, armies, companies) and **conditions** (geography, climate, money, technology, beliefs). Conditions shape choices but don’t act by themselves; good explanations name the actors where the evidence shows them.","**Contingency**: outcomes depend on choices, chance and timing. In 1281 a typhoon wrecked much of the Yuan invasion fleet sent against Japan; defenses built after 1274, including a stone wall along Hakata Bay, also mattered."],
      pro:["Testing a causal claim without experiments: look for a mechanism, timing that fits, comparison with similar cases, and actors’ own stated reasons. A careful counterfactual (change one thing, stay close to the evidence) helps weigh causes.","Some famous causal stories fail on inspection. The claim that the fall of Constantinople “closed” trade with Asia and so caused European ocean voyages is doubted by many historians: trade with the Ottomans continued, and Portuguese voyages along Africa began decades earlier.","**Periodization** and **turning points** are interpretations. Dynasties, eras, “the Middle Ages” or the Stone, Bronze and Iron Ages fit some regions better than others. Printing shows uneven change: the Diamond Sutra (868, China) is the oldest dated printed book; the Jikji (1377, Korea) the oldest surviving book printed with metal type; Gutenberg’s 42-line Bible dates from 1452–1455. Hand copying and oral teaching continued for centuries."]},
     related:["historiography-and-revision","calendars-and-dates","correlation-causation"], read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.3 “Causation and Interpretation in History”"}],
     sources:[{t:"Kordas, A. et al. (2023), World History Volume 1, 1.3 Causation and Interpretation in History, OpenStax", url:"https://openstax.org/books/world-history-volume-1/pages/1-3-causation-and-interpretation-in-history"},{t:"Lybyer, A. H. (1915), The Influence of the Rise of the Ottoman Turks upon the Routes of Oriental Trade, English Historical Review 30 (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/50860"},{t:"Wakabayashi, H. (2004), review of T. Conlan, In Little Need of Divine Intervention, Japanese Journal of Religious Studies 31(1)", url:"https://nirc.nanzan-u.ac.jp/journal/6/article/1142/pdf/download"},{t:"Bibliothèque nationale de France, Jikji, a treasure of world printing", url:"https://www.bnf.fr/en/jikji-treasure-world-printing"}], checked:"2026-12"},
    {id:"perspective-and-silences", title:"Perspective, bias, silences and naming actors", aka:["archival silences","historical empathy","accountability in history"], tags:["history","method","sources"], summary:"How where people stand shapes their accounts, how voices go missing from the record, and why good history names who did what.",
     levels:{
      starter:["People at the same event see it differently, because of their place, role and interests. That is **perspective**. When a perspective distorts an account, by hiding or twisting, it becomes **bias**.","The record has gaps. Most writing was done by people with power and literacy, so the voices of enslaved people, colonized peoples, women and the poor are often missing. A missing record is not proof that nothing happened.","Good history also says **who did what**. “The villages were burned” hides the actor. “The governor’s troops burned the villages” names it, when the evidence shows it.",{key:"Neutral means accurate and fair, not vague."}],
      builder:["Michel-Rolph Trouillot (*Silencing the Past*, 1995) showed that silences enter at four moments: when records are made, when archives are assembled, when historians write narratives, and when later societies decide what matters. Historians recover voices by reading records against the grain, by oral history, by archaeology, and by tracing people through lists and data.","Spanish and Nahua accounts of the attack on the festival of Toxcatl in Tenochtitlan in May 1520 disagree about why Pedro de Alvarado’s soldiers attacked; they agree that his soldiers did. A good account names the actor and weighs the claimed reasons.","**Historical empathy** means understanding people on their own terms; it is not approval. **Presentism** judges the past only by today’s ideas; **anachronism** puts things in the wrong time."],
      pro:["Naming actors precisely is a matter of accuracy. Responsibility lies with specific states, rulers, armies, companies and officials at specific times, not with a whole people across centuries, which hides the decision-makers and erases those who resisted. Where historians disagree about responsibility, a good account gives the debate and its evidence.","The Great Zimbabwe case shows this: in the 1960s and 1970s Rhodesia’s white-minority government held to the claim that the city was not built by Black Africans, and censored guidebooks, museum displays and textbooks, as the archaeologist Paul Sinclair described. States can also destroy their own records: in “Operation Legacy”, British colonial officials burned or hid files as colonies became independent. About 8,800 hidden files from 37 former colonies came to light in 2011, during a court case brought by Kenyans tortured during the Mau Mau war.","“By the standards of the time” is weaker than it sounds: people at the time disagreed, and the people harmed often protested. Their views are part of the past too."]},
     related:["historical-sources","reading-historical-sources","history-and-memory","archival-research"], read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.3 “Causation and Interpretation in History”"}],
     sources:[{t:"Kordas, A. et al. (2023), World History Volume 1, 1.2 Primary Sources (Dueling Voices: The Spanish Arrival in the Aztec Capital), OpenStax", url:"https://openstax.org/books/world-history-volume-1/pages/1-2-primary-sources"},{t:"Kaarsholm, P., The Past as Battlefield in Rhodesia and Zimbabwe, Institute of Commonwealth Studies, University of London", url:"https://sas-space.sas.ac.uk/4213/1/Preben_Kaarsholm_-_The_past_as_battlefield_in_Rhodesia_and_Zimbabwe.pdf"},{t:"Anderson, D. M. (2011), Mau Mau in the High Court and the ‘Lost’ British Empire Archives, Journal of Imperial and Commonwealth History 39(5)", url:"https://doi.org/10.1080/03086534.2011.629082"},{t:"Lovell, W. G. (2013), The Archive That Never Was: State Terror and Historical Memory in Guatemala, Geographical Review 103(2)", url:"https://doi.org/10.1111/gere.12009"}], checked:"2026-12"},
    {id:"historiography-and-revision", title:"Interpretation, revision and denial", aka:["historiography","historical revisionism","negationism"], tags:["history","method"], summary:"Why historians interpret the same facts differently, how accounts are revised with new evidence, and how revision differs from denial.",
     levels:{
      starter:["Historians agree on many **facts** but often disagree about **interpretations**: why something happened, what mattered most, what it meant.","Interpretations change because of new evidence, new questions, new approaches and new times. Changing accounts is a sign that history is working. The study of how interpretations change is **historiography**.","**Revision** follows evidence. **Denial** rejects well-established facts, usually for a political aim, and does not change whatever the evidence shows.",{key:"An interpretation must fit the facts. Some views are much better supported than others."}],
      builder:["A revised interpretation: Great Zimbabwe. Theodore Bent (dug 1891, book 1892) credited Phoenicians; Richard Hall, hired in 1902 by Rhodes’s British South Africa Company, credited a “superior” foreign people. David Randall-MacIver excavated in 1905 and concluded in *Mediaeval Rhodesia* (1906) that the site was African and medieval; Gertrude Caton-Thompson’s 1929 excavation (*The Zimbabwe Culture*, 1931) confirmed it; radiocarbon dates from the 1950s supported it. UNESCO dates the city to 1100–1450 and credits the Shona.","An open debate: Gibbon’s “decline and fall” of Rome, the “transformation” view of historians of late antiquity such as Peter Brown, and the case for real decline in living standards made by archaeologists such as Bryan Ward-Perkins.","Approaches change too: from “great men” to social history, Marxist, gender and postcolonial history, each asking new questions."],
      pro:["Signs of denial: starting from a conclusion; cherry-picking or misquoting; attacking experts as a group; never changing. Holocaust denial is the best-known case; the evidence includes perpetrators’ records, survivor testimony, sites and trials. Presenting denial as “the other side” of a debate misleads. States deny too: the Soviet government blamed Nazi Germany for the NKVD’s 1940 killing of about 22,000 Polish prisoners at Katyn and other sites, until it admitted the truth in April 1990.","Teleological history, which treats the present as the goal of the past, is a common target of revision; so are national stories that leave out harms caused by the nation’s own rulers.","Revisions can be suppressed for political reasons, as Rhodesia’s government tried with Great Zimbabwe in the 1960s and 1970s. Following who funded, published or censored an account is part of historiography."]},
     related:["historical-causation","perspective-and-silences","history-myths"], read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.3 “Causation and Interpretation in History”"}],
     sources:[{t:"UNESCO World Heritage Centre: Great Zimbabwe National Monument", url:"https://whc.unesco.org/en/list/364/"},{t:"Chirikure, S., Manyanga, M., Pikirayi, I. and Pollard, M., New Pathways of Sociopolitical Complexity in Southern Africa, African Archaeological Review (University of Pretoria repository)", url:"https://repository.up.ac.za/handle/2263/41780"},{t:"Shillington, History of Africa (4th ed.), student resource: Colonial Myth-Making and Great Zimbabwe, Bloomsbury", url:"https://res.cloudinary.com/bloomsbury-online-resources/raw/upload/RGP/S/shillington-history-of-africa-4e/student-zone/additional-material/Colonial%20Myth-Making%20and%20Great%20Zimbabwe%20(Ch9).pdf"},{t:"Fischer, B. B. (1999), Stalin’s Killing Field, Studies in Intelligence 43(3); Institute of National Remembrance (Kraków), Katyn exhibition text", url:"https://www.cia.gov/resources/csi/studies-in-intelligence/archives/vol-43-no-3/stalins-killing-field"},{t:"United States Holocaust Memorial Museum, Documenting Numbers of Victims of the Holocaust and Nazi Persecution", url:"https://encyclopedia.ushmm.org/content/en/article/documenting-numbers-of-victims-of-the-holocaust-and-nazi-persecution"}], checked:"2026-12"},
    {id:"history-and-memory", title:"History and memory", aka:["collective memory","monuments and museums","national narratives"], tags:["history","memory"], summary:"How groups remember the past through monuments, museums, holidays and textbooks, and how to study memory without taking sides.",
     levels:{
      starter:["**Collective memory** is how a group remembers its past together: holidays, songs, monuments, museums, school lessons. Maurice Halbwachs argued in 1925 that groups shape even personal memory.","Memory builds identity. It selects, simplifies, celebrates or mourns. History tests memory against evidence and includes what is awkward.","A monument is evidence about the people who built it: who paid, when, whom they named and whom they left out.",{key:"Describe how and why groups remember differently; test each memory against the evidence; say plainly when well-documented events are left out."}],
      builder:["Societies make different choices about old monuments. Budapest moved communist-era statues to Memento Park, opened on June 29, 1993. Other places remove statues, add explanatory plaques, leave them, or build new memorials beside them. This primer describes such choices without judging current disputes.","Memorials can name people. Gunter Demnig’s *Stolpersteine* (“stumbling stones”) name individual people persecuted by the Nazi German state, outside their former homes.","Museums choose what to show and how to label it, including how objects were acquired. In 1897 a British military expedition took thousands of works from Benin City, now the Benin Bronzes; some governments and museums have since agreed to return many of them to Nigeria."],
      pro:["Textbooks in different countries often tell the same events differently. Joint projects try to bridge this: the Franco-German *Histoire/Geschichte* (first volume September 2006) grew out of the Franco-German Youth Parliament of January 2003; Germany and Poland have a long-running joint textbook commission.","States and textbooks also leave things out. Well-documented cases include Japan’s textbook screening, which Ienaga Saburō challenged in court from 1965 (in 1997 the Supreme Court ruled the order to delete his passage on Unit 731 unlawful); the long absence of the 1921 Tulsa massacre from Oklahoma’s schools; censorship of the 1989 Tiananmen killings in mainland China; and the removal of Aboriginal and Torres Strait Islander children in Australia, documented in *Bringing Them Home* (1997) and followed by the national apology of 2008. On the Armenian deaths of 1915–1916, Armenia, most genocide scholars and many governments use the word genocide; Türkiye’s government rejects it. Describe such disputes with the record and each side’s position.","Method for comparing national accounts: list shared facts; compare wording; note who is named and missing; test each against primary sources from all sides. Avoid deciding truth from wording alone, and avoid assuming the truth is halfway between.","Related ideas elsewhere in IT CHICK: memory politics and invented traditions in International Studies, and nationalism in International Relations."]},
     related:["perspective-and-silences","historiography-and-revision","memory-politics-east-asia"], read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.1 “Developing a Global Perspective”"}],
     sources:[{t:"Olick, J. K. and Robbins, J. (1998), Social Memory Studies: From ‘Collective Memory’ to the Historical Sociology of Mnemonic Practices, Annual Review of Sociology 24: 105–140", url:"https://doi.org/10.1146/annurev.soc.24.1.105"},{t:"Defrance, C. (2009), on the Franco-German history textbook Histoire/Geschichte, Eckert.Dossiers 1, Georg Eckert Institute", url:"https://repository.gei.de/bitstreams/6dcbd9e5-cc11-4538-b941-f64c65211588/download"},{t:"Graham, K. (1997), Historic Victory in Japanese Court, Perspectives on History (American Historical Association)", url:"https://www.historians.org/perspectives-article/historic-victory-in-japanese-court-november-1997/"},{t:"U.S. Department of Justice, Civil Rights Division (2025), Report on the Tulsa Race Massacre of 1921", url:"https://www.justice.gov/crt/media/1383756/dl"},{t:"AIATSIS: The Stolen Generations", url:"https://aiatsis.gov.au/explore/stolen-generations"},{t:"Republic of Türkiye, Ministry of Foreign Affairs: The events of 1915 and the Turkish-Armenian controversy over history", url:"https://www.mfa.gov.tr/the-events-of-1915-and-the-turkish-armenian-controversy-over-history_-an-overview.en.mfa"},{t:"United States Holocaust Memorial Museum, The Armenian Genocide (1915–16): In Depth", url:"https://encyclopedia.ushmm.org/content/en/article/the-armenian-genocide-1915-16-in-depth"}], checked:"2026-12"},
    {id:"history-myths", title:"History myths and misuse", aka:["historical myths","forgeries","checking claims about the past"], tags:["history","misinformation"], summary:"Popular false beliefs about the past, deliberate misuse such as forgery and cherry-picking, and a four-step way to check a claim.",
     levels:{
      starter:["A **history myth** is a popular belief about the past that the evidence does not support. Myths spread because they make good stories, flatter us, get copied and sometimes serve an argument.","Examples: medieval people did not think the Earth was flat; Vikings did not wear horned helmets; and a low average life expectancy did not mean adults died at 30.","To check a claim: read sideways, trace it to its first source, question that source, and see what historians say.",{key:"A famous claim is not a true claim. Find where it started."}],
      builder:["Flat Earth: educated Europeans almost all accepted a round Earth; the myth was spread by Washington Irving’s Columbus biography (1828) and by Draper (1874) and White (1896); Jeffrey Burton Russell traced it in *Inventing the Flat Earth* (1991). The real dispute with Columbus was the Earth’s size.","Horned helmets: no Viking-age helmet with horns has been found, and Viking-age texts never mention them. Bronze Age horned helmets from Veksø, Denmark (c. 900 BCE) are nearly 2,000 years older. The image was made popular in the 1800s by productions of Wagner’s operas.","Averages: if 3 of 10 people die at age 1 and 7 live to 60, the average is 42.3, though nobody died at 42."],
      pro:["Deliberate misuse includes forgery (the *Donation of Constantine*, exposed by Lorenzo Valla in 1440 through its anachronistic Latin and now dated to the 700s), cherry-picking, false analogies, denial and blaming whole peoples for what particular rulers or armies did.","Quotes are a common source of myths. “Let them eat cake” has no evidence linking it to Marie Antoinette; a similar line appears in Rousseau’s *Confessions*, written when she was a child.","The same tools work on posts and on old documents: SIFT and lateral reading from Digital Foundations, and the five source questions of this unit."]},
     related:["reading-historical-sources","historiography-and-revision","misinformation-types","lateral-reading"], read:[{book:"owh1", where:"Chapter 1 “Understanding the Past”, section 1.2 “Primary Sources”"}],
     sources:[{t:"Russell, J. B. (1997), The Myth of the Flat Earth (lecture summary; see his Inventing the Flat Earth, Praeger, 1991)", url:"https://asa3.org/archive/evolution/200010/0142.html"},{t:"van der Poel, M. (2008), review of Bowersock (ed.), Lorenzo Valla, On the Donation of Constantine, Bryn Mawr Classical Review 2008.01.31", url:"https://bmcr.brynmawr.edu/?p=26323"},{t:"National Museum of Denmark, The helmets of the Bronze Age (the Viksø helmets)", url:"https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-bronze-age/the-viksoe-helmets/the-helmets-of-the-bronze-age"},{t:"Yale University (2021), Analysis unlocks secret of the Vinland Map — it’s a fake", url:"https://news.yale.edu/2021/09/01/analysis-unlocks-secret-vinland-map-its-fake"}], checked:"2026-12"}
  ],
  terms:[
    {id:"history", term:"History", def:"Our account of the past, built from the evidence that survives, and the study of how and why things happened. The past itself is everything that happened; history is what we can know and explain about it.", codex:"historical-sources"},
    {id:"historian", term:"Historian", def:"A person who studies the past from evidence: they ask questions, find and check sources, build explanations and cite their sources so others can test them."},
    {id:"historical-evidence", term:"Evidence (in history)", def:"Any trace of the past that helps answer a question about it: documents, objects, buildings, bones, images, recorded memories or data.", codex:"historical-sources"},
    {id:"historical-empathy", term:"Historical empathy", def:"The effort to understand people in the past on their own terms: what they knew, believed and feared. It explains their choices without excusing harm.", codex:"perspective-and-silences"},
    {id:"historical-archive", term:"Archive (historical)", def:"A place or organization that keeps original records, such as letters, government papers and maps, so that people can study them.", codex:"historical-sources"},
    {id:"archaeology", term:"Archaeology", def:"The study of the human past through the physical things people left behind: objects, buildings, graves, bones and landscapes.", codex:"archaeological-dating"},
    {id:"artifact", term:"Artifact", def:"Any object made or changed by people, such as a tool, pot, coin or bead.", codex:"historical-sources"},
    {id:"oral-history", term:"Oral history", def:"A research method: recorded interviews with people about events they lived through.", codex:"historical-sources"},
    {id:"oral-tradition", term:"Oral tradition", def:"Knowledge about the past passed down by speech over many generations, often by trained keepers such as West African griots.", codex:"historical-sources"},
    {id:"corroboration", term:"Corroboration", def:"Checking a source against other, independent sources. When several kinds of evidence agree, a claim becomes much stronger.", codex:"reading-historical-sources"},
    {id:"historical-context", term:"Context (historical)", def:"The situation around a source or event: what was happening, what people believed and what words meant at the time.", codex:"reading-historical-sources"},
    {id:"reliability-of-sources", term:"Reliable vs useful (sources)", def:"A source is reliable for a claim if there is good reason to believe what it says about it. It is useful if it helps answer your question. A biased source can still be very useful.", codex:"reading-historical-sources"},
    {id:"bce-ce", term:"BCE and CE", def:"“Before the Common Era” and “Common Era”: the same year numbers as BC and AD, without a religious reference. There is no year zero: 1 BCE is followed by 1 CE.", codex:"calendars-and-dates"},
    {id:"century", term:"Century", def:"A period of 100 years, numbered from the start of the count. The years 1801–1900, often called “the 1800s”, are the 19th century.", codex:"calendars-and-dates"},
    {id:"circa", term:"Circa (c.)", def:"Latin for “about”. Written “c.” before a date that is only approximately known, as in c. 3200 BCE.", codex:"calendars-and-dates"},
    {id:"gregorian-calendar", term:"Gregorian calendar", def:"The solar calendar introduced by Pope Gregory XIII in 1582 and now used by most countries for official purposes. Countries adopted it at different times.", codex:"calendars-and-dates"},
    {id:"hijri-calendar", term:"Islamic (Hijri) calendar", def:"A lunar calendar of 12 months and 354 or 355 days, counting from 622 CE. Its months move about 11 days earlier each solar year.", codex:"calendars-and-dates"},
    {id:"era-name", term:"Era name", def:"A name for a span of years, used to count years within it. Japan’s current era, Reiwa, began on May 1, 2019, so Reiwa 8 is 2026.", codex:"calendars-and-dates"},
    {id:"relative-dating", term:"Relative dating", def:"Putting things in order (older or younger) without giving an age in years, for example from the order of layers.", codex:"archaeological-dating"},
    {id:"absolute-dating", term:"Absolute dating", def:"Giving an age in calendar years, usually as a range, for example from tree rings or radiocarbon. “Absolute” does not mean perfect.", codex:"archaeological-dating"},
    {id:"stratigraphy", term:"Stratigraphy", def:"The study of layers in the ground, used to work out the order in which things were laid down.", codex:"archaeological-dating"},
    {id:"law-of-superposition", term:"Law of superposition", def:"In undisturbed layers, the lower layers were laid down first, so they are older than the layers above them.", codex:"archaeological-dating"},
    {id:"dendrochronology", term:"Dendrochronology (tree-ring dating)", def:"Dating wood by matching its pattern of wide and narrow annual rings to a long regional record. With the outer ring present, it can give the exact year a tree was cut.", codex:"archaeological-dating"},
    {id:"radiocarbon-dating", term:"Radiocarbon dating", def:"Dating once-living material by measuring how much carbon-14 is left. It reaches back about 50,000 years and gives calibrated ranges, not single years.", codex:"archaeological-dating"},
    {id:"chronology", term:"Chronology", def:"Events listed in the order they happened. It gives the frame for history but does not by itself explain causes.", codex:"historical-causation"},
    {id:"long-term-cause", term:"Long-term cause", def:"A cause that builds up over years, decades or centuries and makes an event possible or likely. Also called an underlying cause.", codex:"historical-causation"},
    {id:"short-term-cause", term:"Short-term cause", def:"A cause that acts in the months or days before an event and makes it happen at that moment.", codex:"historical-causation"},
    {id:"historical-trigger", term:"Trigger", def:"The final event that sets off something that deeper causes had already made likely.", codex:"historical-causation"},
    {id:"contingency", term:"Contingency", def:"The idea that outcomes depended on choices, chance and timing that could have turned out differently.", codex:"historical-causation"},
    {id:"historical-continuity", term:"Continuity", def:"What stayed the same over a period, such as a language, a way of farming or a belief, while other things changed.", codex:"historical-causation"},
    {id:"periodization", term:"Periodization", def:"Dividing the past into named periods, such as dynasties, eras or “the Middle Ages”. Periods are made by people and fit some regions better than others.", codex:"historical-causation"},
    {id:"teleology-history", term:"Teleological history", def:"Writing history as if the past were moving toward a goal, usually the present. It hides the choices and alternatives people really had.", codex:"historiography-and-revision"},
    {id:"historical-perspective", term:"Perspective", def:"The position from which someone sees an event: their place, role, interests, beliefs and what they could know.", codex:"perspective-and-silences"},
    {id:"historical-bias", term:"Bias (in history)", def:"A leaning that distorts an account by exaggerating, hiding or twisting. Sources and historians can both be biased.", codex:"perspective-and-silences"},
    {id:"social-history", term:"Social history", def:"History that studies ordinary people, such as workers, women, enslaved people and peasants, sometimes called “history from below”.", codex:"historiography-and-revision"},
    {id:"presentism", term:"Presentism", def:"Judging or describing the past only through today’s ideas, without asking what people then knew and believed.", codex:"perspective-and-silences"},
    {id:"anachronism", term:"Anachronism", def:"Something placed in the wrong time, such as a modern object or idea in a story about the past. Anachronisms can expose forgeries.", codex:"history-myths"},
    {id:"historical-interpretation", term:"Interpretation (in history)", def:"An explanation or judgment built on facts: why something happened, what mattered most or what it meant.", codex:"historiography-and-revision"},
    {id:"historical-revision", term:"Revision (in history)", def:"Changing an account of the past because of new evidence or better arguments. A normal part of how history improves.", codex:"historiography-and-revision"},
    {id:"historical-negationism", term:"Denial (negationism)", def:"Rejecting well-established facts about the past, usually for a political aim, while ignoring or twisting the evidence.", codex:"historiography-and-revision"},
    {id:"collective-memory", term:"Collective memory", def:"The way a group remembers its past together, through stories, holidays, monuments, museums and school lessons.", codex:"history-and-memory"},
    {id:"commemoration", term:"Commemoration", def:"Publicly remembering a person or event, for example with a statue, plaque, holiday or ceremony.", codex:"history-and-memory"},
    {id:"national-narrative", term:"National narrative", def:"The main story a country tells about its own past, in textbooks, holidays and speeches.", codex:"history-and-memory"},
    {id:"historical-myth", term:"History myth", def:"A popular belief about the past that the evidence does not support, such as the idea that medieval people thought the Earth was flat.", codex:"history-myths"},
    {id:"historical-forgery", term:"Forgery (historical)", def:"A fake document or object made to look like a genuine one from the past, such as the *Donation of Constantine*.", codex:"history-myths"}
  ],
  bank:[
    {id:"e2u9-q01", lesson:"e2u9-l1", level:1, q:"In this primer, what is **history**?", options:[
      {t:"Every event that has ever happened, recorded or not, in every place", why:"That describes the past. History is the account we build of it from evidence."},
      {t:"Our account of the past, built from evidence", ok:true, why:"Correct. History is what we can find out about the past and how we explain it."},
      {t:"A list of important dates in the right order", why:"That is a chronology. History also explains how and why things happened."},
      {t:"The stories a nation tells to celebrate itself", why:"That is closer to collective memory. History tests such stories against evidence."}]},
    {id:"e2u9-q02", lesson:"e2u9-l1", level:1, q:"What did the ancient Greek word *historia* first mean?", options:[
      {t:"Inquiry, or finding out by asking", ok:true, why:"Correct. Herodotus used it for his investigation of the wars between Greeks and Persians."},
      {t:"A story about kings and heroes", why:"Many early histories were about rulers, but the word itself meant inquiry."},
      {t:"Something that happened long ago and is now completely forgotten", why:"The word was about the act of investigating, not about old or forgotten things."},
      {t:"A written record kept by a temple", why:"Temples kept records, but *historia* meant inquiry."}]},
    {id:"e2u9-q03", lesson:"e2u9-l1", level:2, q:"Which example shows that writing about the past, and checking reports, developed in more than one region?", options:[
      {t:"Herodotus wrote in Greece, so history began there and spread", why:"Herodotus was important. But careful history also began in other places, and they did not copy him."},
      {t:"Sima Qian in China and Ibn Khaldun in North Africa", ok:true, why:"Correct. Both built careful traditions of history-writing in their own regions."},
      {t:"Historians only began to check reports in the 1900s, in European universities", why:"Ibn Khaldun warned about unchecked reports in 1377."},
      {t:"Spoken traditions such as the griots’ are not history at all", why:"Spoken tradition is a real way of keeping history, and historians use it as evidence."}]},
    {id:"e2u9-q04", lesson:"e2u9-l1", level:2, q:"Why do historians put notes and citations in their books?", options:[
      {t:"To make the book look more serious and harder to read", why:"Notes are not decoration. They have a practical job."},
      {t:"So readers can find the same evidence and check the claims", ok:true, why:"Correct. Citations let others test an argument, which is how history improves."},
      {t:"Because the law requires every book to have them", why:"There is no such general law. Citations are a professional standard."},
      {t:"To show which other historians agree with them and which ones have been proven wrong", why:"Notes may mention other historians, but their main job is to show where evidence comes from."}]},
    {id:"e2u9-q05", lesson:"e2u9-l1", level:3, q:"A sign at a bakery says “Baking bread here since 1850.” Tomás wants to check it like a historian. What should he do first?", options:[
      {t:"Accept it, because a business would not print something false", why:"Signs can be wrong or exaggerated, often by accident. A historian checks."},
      {t:"Ask what evidence could support the date, and look for it", ok:true, why:"Correct. Old directories, maps, tax lists or newspapers could show when a bakery first appeared at that address."},
      {t:"Ask the oldest customer and treat the answer as final proof", why:"A memory is useful evidence, but it should be compared with other sources."},
      {t:"Decide it is false, because many signs like this exaggerate", why:"Rejecting it without evidence is as weak as accepting it without evidence."}]},
    {id:"e2u9-q06", lesson:"e2u9-l1", level:3, q:"Hana says, “Nobody wrote anything down in this valley before 1600, so we can know nothing about life there before then.” Which reply best fits the lesson?", options:[
      {t:"She is right: without writing, history is impossible.", why:"Most of human time has no writing, yet historians and archaeologists study it."},
      {t:"Objects, buildings, bones and spoken traditions are also evidence.", ok:true, why:"Correct. Unwritten evidence can tell us a lot about how people lived."},
      {t:"We can know everything, because people never change their ways of living over the centuries.", why:"Ways of life do change. Claims about the past still need evidence."},
      {t:"We should guess, because any story is as good as another.", why:"History needs evidence. Guesses without evidence are not history."}]},
    {id:"e2u9-q07", lesson:"e2u9-l2", level:1, q:"Which of these is a **tertiary** source?", options:[
      {t:"A letter written by a merchant in 1650", why:"A letter from the time is primary."},
      {t:"An encyclopedia entry on the history of tea", ok:true, why:"Correct. Encyclopedias summarize secondary sources."},
      {t:"A historian’s book based on ship records from a port", why:"A study built from primary sources is secondary."},
      {t:"A recorded interview with a factory worker about the 1970s", why:"A first-person account is primary."}]},
    {id:"e2u9-q08", lesson:"e2u9-l2", level:1, q:"What makes a source **primary**?", options:[
      {t:"It is the most reliable source on a topic", why:"Primary sources can be wrong or one-sided. The word is about closeness, not accuracy."},
      {t:"It comes from the time studied, or from people who took part", ok:true, why:"Correct. Closeness to the time or people studied is what matters."},
      {t:"It was the first book ever published on the topic, before any other historian wrote about it", why:"The first history book on a topic is still a secondary source."},
      {t:"It is written, not an object or a picture", why:"Objects, buildings and photographs can be primary sources too."}]},
    {id:"e2u9-q09", lesson:"e2u9-l2", level:2, q:"Oluwaseun studies how European writers in the 1890s described West Africa. He finds an 1895 travel book full of errors about the region. For his question, the book is…", options:[
      {t:"useless, because it contains errors", why:"Its errors are part of what he is studying: how Europeans of the time described the region."},
      {t:"a primary source, because it shows how a writer of the 1890s described the region", ok:true, why:"Correct. For a question about 1890s views, it is direct evidence."},
      {t:"a tertiary source, because it summarizes others", why:"A travel book is one person’s account, not a summary of studies."},
      {t:"a secondary source, because it is about Africa", why:"The topic does not decide the kind. His question does."}]},
    {id:"e2u9-q10", lesson:"e2u9-l2", level:2, q:"Why might a historian use both Cortés’s letters and the Nahua accounts in the *Florentine Codex*?", options:[
      {t:"Because they come from opposite sides and show different views of the same events", ok:true, why:"Correct. Comparing sides helps the historian see what each one stresses or leaves out."},
      {t:"Because two sources are always enough", why:"There is no fixed number. The point is to hear more than one side."},
      {t:"Because they agree on every detail", why:"They often disagree. That is why both are needed."},
      {t:"Because the Codex was written first", why:"Cortés’s letters were written first, during the events."}]},
    {id:"e2u9-q11", lesson:"e2u9-l2", level:3, q:"Ana reads in a textbook that a famous king “had 1,000 elephants”. She wants to know where the number comes from. What should she do?", options:[
      {t:"Accept it, because textbooks are checked by experts", why:"Textbooks simplify and sometimes repeat old errors. Tracing the claim is better."},
      {t:"Follow the references back to where the number first appeared", ok:true, why:"Correct. Following the footnotes shows where the number first appeared and who recorded it."},
      {t:"Search for the number on social media and count how many posts repeat it", why:"Repetition does not show where a claim came from or whether it is right."},
      {t:"Reject it, because ancient numbers are always wrong", why:"Some old numbers are exaggerated, but she needs to check, not assume."}]},
    {id:"e2u9-q12", lesson:"e2u9-l2", level:3, q:"Dmitri compares two sources on a 1905 strike: the factory owner’s report and a workers’ newspaper. They disagree about how many people joined. Which conclusion is best?", options:[
      {t:"The owner’s report is right, because it is an official record kept by the company at the time", why:"Official records have authors with interests too. The owner may have wanted a low number."},
      {t:"Both are primary sources with their own aims; he should compare them with other evidence", ok:true, why:"Correct. Both are primary, both may be biased, and other sources, such as police or press reports, can help."},
      {t:"The newspaper is right, because workers were there", why:"Being there helps, but the newspaper also had reasons to give a high number."},
      {t:"Neither is useful, so the number can never be known", why:"Disagreeing sources are normal. Comparing them often gives a likely range."}]},
    {id:"e2u9-q13", lesson:"e2u9-l3", level:1, q:"What is an **artifact**?", options:[
      {t:"Any object made or changed by people", ok:true, why:"Correct. Tools, pots, coins and beads are all artifacts."},
      {t:"Any written document older than 500 years", why:"Documents are written records. Artifacts are physical objects, of any age."},
      {t:"A valuable object kept in a museum", why:"Most artifacts are ordinary things, such as broken pots, and many are not in museums."},
      {t:"A natural object, such as a rock or a shell, that has not been shaped or used by people", why:"An artifact must be made or changed by people."}]},
    {id:"e2u9-q14", lesson:"e2u9-l3", level:1, q:"What is the difference between **oral history** and **oral tradition**?", options:[
      {t:"Oral history is true; oral tradition is legend.", why:"Neither is automatically true or false. Both need checking."},
      {t:"Oral history records people’s own lives; oral tradition is handed down for a long time.", ok:true, why:"Correct. One is a research method with living witnesses; the other is knowledge handed down."},
      {t:"Oral history is written; oral tradition is spoken.", why:"Both are spoken. Oral history interviews are often recorded or written down later."},
      {t:"They mean the same thing.", why:"Historians separate them, because their strengths and limits differ."}]},
    {id:"e2u9-q15", lesson:"e2u9-l3", level:2, q:"People used both stone and wooden tools. Why do archaeologists find many stone tools but few wooden ones?", options:[
      {t:"People used stone much more than wood", why:"People used wood widely. The difference is mostly about what survives."},
      {t:"Wood usually rots, while stone lasts", ok:true, why:"Correct. Survival depends on the material, so the record is uneven."},
      {t:"Archaeologists collect only stone objects and throw away the wooden pieces they find", why:"Archaeologists keep wood when they find it. It is just rarely preserved."},
      {t:"Wooden tools were always burned as fuel when people moved away", why:"Some may have been, but decay is the main reason."}]},
    {id:"e2u9-q16", lesson:"e2u9-l3", level:2, q:"A painting from 1700 shows a king leading his army to victory, larger than everyone around him. What does it best show?", options:[
      {t:"That the king was much taller than his soldiers", why:"Rulers were often painted larger to show importance, not real size."},
      {t:"How the king, or the painter working for him, wanted the king to be seen", ok:true, why:"Correct. Images are made by someone, for someone. This one shows the image the court wanted."},
      {t:"Exactly how the battle happened", why:"A painting made for a ruler shows a chosen view, not a record of every event."},
      {t:"Nothing at all, because paintings are not evidence", why:"Paintings are evidence, especially of how people wanted things to look."}]},
    {id:"e2u9-q17", lesson:"e2u9-l3", level:3, q:"Mei studies a village with no written records before 1900. Which plan uses evidence best?", options:[
      {t:"Write the village’s early history from what seems likely, since there is nothing to check", why:"Without evidence it is only a guess. Other kinds of evidence exist."},
      {t:"Combine archaeology, spoken traditions and records kept by outsiders, and compare them", ok:true, why:"Correct. Several independent kinds of evidence can cover the gap and check one another."},
      {t:"Use only the oldest villagers’ memories", why:"Memories are valuable, but they reach back only one lifetime and need checking."},
      {t:"Give up, because history needs writing", why:"Most of the human past has no writing. Historians and archaeologists still study it."}]},
    {id:"e2u9-q18", lesson:"e2u9-l3", level:3, q:"A government census from 1910 shows very few people living in a mountain district. A historian finds letters saying many families hid from census officials to avoid a new tax. What does this suggest?", options:[
      {t:"The census is useless and should be ignored", why:"It is still useful, but its number is probably too low for that district."},
      {t:"The census probably undercounts that district, so the number needs care", ok:true, why:"Correct. Numbers have authors and gaps. Other evidence shows why this one may be low."},
      {t:"The letters must be false, because official numbers are more reliable than letters", why:"Official records can be shaped by who was willing to be counted."},
      {t:"The district really was nearly empty", why:"The letters give a reason to doubt this. More evidence could settle it."}]},
    {id:"e2u9-q19", lesson:"e2u9-l4", level:1, q:"What does **provenance** mean for a historical source?", options:[
      {t:"The record of where it came from and what has happened to it since", ok:true, why:"Correct. Provenance shows whether a source is what it claims to be, and whether it was copied or changed."},
      {t:"The province or region where it was first written, and nothing else about it", why:"Place matters, but provenance is the whole history of the source since it was made."},
      {t:"Its price at an auction", why:"Provenance can affect value for collectors, but historians use it to judge authenticity and changes."},
      {t:"The main argument the source makes", why:"That is its content or claim, not its provenance."}]},
    {id:"e2u9-q20", lesson:"e2u9-l4", level:1, q:"Which question helps you notice the **missing voices** in a source?", options:[
      {t:"When was it made?", why:"Timing matters, but it does not directly show who is missing."},
      {t:"What does it leave out?", ok:true, why:"Correct. This question asks whose views and which events are missing, and why."},
      {t:"How long is it?", why:"Length tells you little about whose voices are included."},
      {t:"What language is it written in?", why:"Language can matter, but this question does not directly look for who is left out."}]},
    {id:"e2u9-q21", lesson:"e2u9-l4", level:2, q:"Why is a ruler’s boastful stone inscription still useful to historians?", options:[
      {t:"Because stone inscriptions are always accurate", why:"Carving in stone does not make a claim true."},
      {t:"It shows how the ruler wanted to be seen", ok:true, why:"Correct. Even when unreliable about events, it is strong evidence of the ruler’s message and aims."},
      {t:"Because rulers had no reason to exaggerate their victories or hide their defeats from the people", why:"Rulers often had strong reasons to exaggerate."},
      {t:"It isn’t useful; biased sources should be ignored", why:"Biased sources can be very useful once you know their bias."}]},
    {id:"e2u9-q22", lesson:"e2u9-l4", level:2, q:"A diary from 1750 calls a neighbor “a very silly man”. In the 1700s, “silly” could also mean “simple” or “pitiable”. What skill does this show?", options:[
      {t:"Reading with context, because word meanings change", ok:true, why:"Correct. Older words can carry different meanings, so read them in the world of the source."},
      {t:"Corroboration, checking several sources", why:"Corroboration compares sources. This is about understanding the words of one source."},
      {t:"Radiocarbon dating", why:"That method dates once-living material, not word meanings."},
      {t:"Following the footnotes back to the primary source of the claim", why:"That traces a claim back. Here the task is understanding the words themselves."}]},
    {id:"e2u9-q23", lesson:"e2u9-l4", level:3, q:"A factory owner’s 1880 report says, “Our child workers are healthy and happy.” A doctor’s report from the same town describes many sick children in factories. What is the best conclusion?", options:[
      {t:"The owner is right, because he knew his own factory", why:"He knew it, but he also had reasons to present it well."},
      {t:"Both reports are primary; the owner had an interest in a positive picture, so his claim needs more support", ok:true, why:"Correct. Purpose and audience matter. The doctor’s report gives a reason to doubt the owner’s claim."},
      {t:"The doctor is certainly right, because doctors are always neutral", why:"The doctor’s report is strong evidence, but doctors have their own aims too. Check both."},
      {t:"Neither can be used", why:"Both can be used, with care, and compared with other evidence."}]},
    {id:"e2u9-q24", lesson:"e2u9-l4", level:3, q:"Amara reads a memoir by a former government minister, written 30 years after a crisis he helped manage. Which question matters most before she relies on it?", options:[
      {t:"Is the book long enough to be serious?", why:"Length says little about accuracy."},
      {t:"Did he have reasons to present his own role well, and has memory changed over 30 years?", ok:true, why:"Correct. Who wrote it, when and why all affect what the memoir says about his role."},
      {t:"Was he born in the capital city?", why:"His birthplace matters little here compared with his role and purpose."},
      {t:"Was it published by a big company that sells many history books every year?", why:"A big publisher does not check every claim in a memoir."}]},
    {id:"e2u9-q25", lesson:"e2u9-l5", level:1, q:"Which pair of dates names the **same** year?", options:[
      {t:"300 BC and 300 BCE", ok:true, why:"Correct. BC/BCE and AD/CE use the same numbers; only the labels differ."},
      {t:"300 BC and 300 CE", why:"300 BC is before the starting point; 300 CE is after it. They are about 600 years apart."},
      {t:"AD 300 and 300 BCE", why:"AD matches CE, not BCE. These are about 600 years apart."},
      {t:"300 BCE and 299 CE, because the count turns around at the line between them", why:"These are 598 years apart. The labels BCE and BC are what match."}]},
    {id:"e2u9-q26", lesson:"e2u9-l5", level:1, q:"Which century includes the year 1789?", options:[
      {t:"The 17th century", why:"That would be the 1600s. Add 1 to the hundreds (17) to get 18."},
      {t:"The 18th century", ok:true, why:"Correct. Hundreds 17, plus 1 = the 18th century."},
      {t:"The 19th century", why:"The 19th century is the 1800s."},
      {t:"The 16th century", why:"The 16th century is the 1500s."}]},
    {id:"e2u9-q27", lesson:"e2u9-l5", level:2, q:"How many years passed between 100 BCE and 100 CE?", options:[
      {t:"200 years", why:"You added but forgot there is no year zero. Subtract 1."},
      {t:"199 years", ok:true, why:"Correct. 100 + 100 − 1 = 199, because 1 BCE is followed directly by 1 CE."},
      {t:"0 years, because the two numbers are the same", why:"The same number on different sides of the line means two different years."},
      {t:"201 years", why:"Adding 1 goes the wrong way. With no year zero, subtract 1."}]},
    {id:"e2u9-q28", lesson:"e2u9-l5", level:2, q:"Why can’t you change an Islamic (Hijri) year into a Gregorian year by adding one fixed number?", options:[
      {t:"Because the Hijri year is a lunar year of 354 or 355 days, so the two calendars drift apart", ok:true, why:"Correct. The Hijri year is about 11 days shorter, so the gap between the year numbers slowly changes."},
      {t:"Because the Hijri calendar has no starting year", why:"It starts in 622 CE, the year of the move from Mecca to Medina."},
      {t:"Because it is used only in one country", why:"It is used in many countries for religious life. The problem is its shorter year."},
      {t:"Because its year numbers are written in another script", why:"Scripts don’t change the arithmetic. Year length does."}]},
    {id:"e2u9-q29", lesson:"e2u9-l5", level:3, q:"Two old letters describe the same storm. A letter from London is dated September 3, 1751. A letter from Paris is dated September 14, 1751. What should a historian check first?", options:[
      {t:"Which calendar each place used in 1751", ok:true, why:"Correct. Britain used the Julian calendar until 1752; France already used the Gregorian. The dates may be the same day."},
      {t:"Which writer is more honest", why:"Honesty may matter later, but an 11-day gap in 1751 has a known calendar cause."},
      {t:"Whether there were two separate storms, because the dates are far apart", why:"Perhaps, but first check whether the calendar explains the gap."},
      {t:"Nothing: dates are always given in the same calendar", why:"Countries changed calendars at different times, so this is a common trap."}]},
    {id:"e2u9-q30", lesson:"e2u9-l5", level:3, q:"A museum label says a statue was made “c. 1250 BCE, in the 13th century BCE”. A visitor says the label is wrong because 1250 should be in the 12th century. Who is right?", options:[
      {t:"The visitor, because 1250 has 12 hundreds", why:"For BCE years, the 13th century BCE runs from 1300 to 1201 BCE, so 1250 BCE fits."},
      {t:"The label, because the 13th century BCE covers 1300 to 1201 BCE", ok:true, why:"Correct. The same rule applies: the hundreds (12) plus 1 gives the 13th century, counting backward."},
      {t:"Neither, because centuries are not used for BCE dates", why:"Historians use centuries for BCE dates too."},
      {t:"The visitor, because “c.” means the date is certain", why:"“c.” means “about”. It shows the date is approximate."}]},
    {id:"e2u9-q31", lesson:"e2u9-l6", level:1, q:"What does the **law of superposition** say?", options:[
      {t:"In undisturbed layers, lower layers are older than the layers above them", ok:true, why:"Correct. Each layer was laid down on top of the one before."},
      {t:"Heavier objects always sink down through the soil to the bottom of a site over time", why:"Objects can move, but superposition is about the order in which layers were laid down."},
      {t:"The top layer of a site is always the oldest one", why:"It is the reverse: the top is usually the newest."},
      {t:"Each layer can be dated in years by measuring how thick it is", why:"Thickness does not show age: a flood can leave a thick layer in a day, while soil builds up over centuries. Superposition gives order, not years."}]},
    {id:"e2u9-q32", lesson:"e2u9-l6", level:1, q:"Radiocarbon dating measures…", options:[
      {t:"how much carbon-14 is left in material that was once alive", ok:true, why:"Correct. Carbon-14 breaks down at a steady rate after death."},
      {t:"how deep an object was buried below the surface", why:"Depth gives relative order, not a radiocarbon age."},
      {t:"how worn the surface of a stone tool has become after years of use", why:"Wear is not measured by radiocarbon dating."},
      {t:"the amount of gold in a metal object", why:"Metal was never alive, so it cannot be radiocarbon dated."}]},
    {id:"e2u9-q33", lesson:"e2u9-l6", level:2, q:"Why are radiocarbon results calibrated?", options:[
      {t:"Because the amount of carbon-14 in the air has changed over time", ok:true, why:"Correct. Comparing results with samples of known age, such as tree rings, corrects for this."},
      {t:"Because labs use different units", why:"Units are not the reason. The air’s carbon-14 level has varied."},
      {t:"Because the samples are always contaminated", why:"Labs clean samples, but calibration corrects a different problem."},
      {t:"Because carbon-14 does not break down at a steady rate over time", why:"The decay rate is steady. What varied was how much carbon-14 living things took in."}]},
    {id:"e2u9-q34", lesson:"e2u9-l6", level:2, q:"A roof beam still has its outer ring under the bark. Why is that useful for tree-ring dating?", options:[
      {t:"Because the bark protects the beam from insects", why:"That may be true, but the dating value is about the last ring."},
      {t:"It shows the last year the tree grew", ok:true, why:"Correct. Matching the pattern then gives the exact year the tree was cut."},
      {t:"Because bark contains more carbon-14 than wood and gives a better radiocarbon result", why:"This lesson’s point is about tree rings, which give a year from the last ring."},
      {t:"Because beams with bark are always older", why:"Bark does not show age by itself."}]},
    {id:"e2u9-q35", lesson:"e2u9-l6", level:3, q:"Archaeologists date charcoal from a hearth to about 900–850 BCE. The charcoal came from the center of a very old tree. What should they consider?", options:[
      {t:"The fire may be later than the date, because the wood may have been old when burned", ok:true, why:"Correct. Radiocarbon dates when the wood grew, not when it was burned. Twigs or seeds would date the fire more closely."},
      {t:"The fire must be earlier than the date, because charcoal always gives late dates", why:"Old wood makes dates too early, not too late."},
      {t:"The date must be exact, because charcoal is ideal for dating", why:"Charcoal can be dated, but old wood can add centuries."},
      {t:"The fire happened in 900–850 BCE, because radiocarbon dates the moment the wood burned", why:"Radiocarbon dates when the wood stopped taking in carbon. The center of an old tree stopped growing long before the fire."}]},
    {id:"e2u9-q36", lesson:"e2u9-l6", level:3, q:"A grave cuts through three older layers. A bone found at the bottom of the grave gives a date much later than the layers around it. What is the best explanation?", options:[
      {t:"The bone lay in a pit dug later through the older layers", ok:true, why:"Correct. Pits and graves disturb layers. That is why archaeologists record every cut."},
      {t:"The laboratory made an error, because lower must be older", why:"Lower is older only in undisturbed layers. A grave is a disturbance."},
      {t:"The law of superposition is false", why:"The law holds for undisturbed layers. Here the layers were cut."},
      {t:"The layers must be newer than the bone", why:"The grave cuts through the layers, so the layers existed first."}]},
    {id:"e2u9-q37", lesson:"e2u9-l7", level:1, q:"What is the **post hoc fallacy**?", options:[
      {t:"Thinking that because B came after A, A caused B", ok:true, why:"Correct. “After this, therefore because of this” is a common mistake."},
      {t:"Putting events in the wrong order on a timeline by mixing up BCE and CE dates", why:"That is a dating error, not a causal one."},
      {t:"Using a source written long after an event", why:"That raises questions about memory, not about causes."},
      {t:"Believing that history repeats itself exactly", why:"That is a different error. Post hoc is about confusing order with cause."}]},
    {id:"e2u9-q38", lesson:"e2u9-l7", level:1, q:"A **trigger** is…", options:[
      {t:"the deepest and most important cause of an event", why:"Deep causes build up over time. A trigger is the final spark."},
      {t:"the final event that sets off something deeper causes made likely", ok:true, why:"Correct. Without the deeper causes, a trigger is usually not enough."},
      {t:"a consequence that nobody planned", why:"That is an unintended consequence."},
      {t:"a cause that historians have proved never really mattered to the outcome of events", why:"Triggers matter for timing, even if deeper causes matter more."}]},
    {id:"e2u9-q39", lesson:"e2u9-l7", level:2, q:"A historian wants to test whether a new port caused a city’s trade to grow. Which evidence would help **most**?", options:[
      {t:"A list showing that the port opened before the growth began", why:"Timing alone is the post hoc trap. It fits, but does not prove a cause."},
      {t:"Shipping records showing more goods moving through the port, compared with similar cities without one", ok:true, why:"Correct. A mechanism plus a comparison is much stronger evidence."},
      {t:"A modern poster celebrating the port", why:"A celebration today does not show what caused the growth."},
      {t:"The fact that the port is still open today", why:"That says nothing about its past effect on trade."}]},
    {id:"e2u9-q40", lesson:"e2u9-l7", level:2, q:"Which sentence names the actor instead of hiding it?", options:[
      {t:"“Many villages were burned in 1812.”", why:"This hides who burned them."},
      {t:"“Mistakes were made in planning and building the new canal.”", why:"This hides who made the mistakes."},
      {t:"“The governor’s troops burned the villages.”", ok:true, why:"Correct. It says who acted, which a historian should state when the evidence shows it."},
      {t:"“The famine came and went.”", why:"This treats the famine as if no one’s decisions affected it."}]},
    {id:"e2u9-q41", lesson:"e2u9-l7", level:3, q:"Lucía writes: “The 1281 invasion failed only because of the typhoon.” Which reply best uses this lesson?", options:[
      {t:"She is right: the storm was the only cause, as the word *kamikaze* proves", why:"The later name shows how people remembered the storm, not that it was the only cause."},
      {t:"The storm mattered, but so did the defenses built after 1274", ok:true, why:"Correct. Chance and human choices both shaped the outcome; historians weigh them."},
      {t:"The storm did not happen; it is a legend", why:"Sources from both sides describe the storms."},
      {t:"Causes can’t be discussed for events this old", why:"Historians discuss causes of old events using the surviving evidence."}]},
    {id:"e2u9-q42", lesson:"e2u9-l7", level:3, q:"A textbook says: “The fall of Constantinople in 1453 closed trade with Asia, so Europeans had to find sea routes.” What is the best response?", options:[
      {t:"Accept it, because textbooks are checked", why:"This claim appeared in older textbooks, but many historians now doubt it."},
      {t:"Question it: trade with the Ottomans continued and Portuguese voyages had begun decades earlier", ok:true, why:"Correct. The evidence does not fit the neat story well."},
      {t:"Reject all causes linked to 1453", why:"1453 had real consequences, such as the city becoming the Ottoman capital."},
      {t:"Accept it, because the events happened in the right order: first 1453, then the voyages", why:"Order alone is the post hoc trap, and here the order is not even quite right."}]},
    {id:"e2u9-q43", lesson:"e2u9-l8", level:1, q:"In history, what is **continuity**?", options:[
      {t:"What stayed the same over a period", ok:true, why:"Correct. Languages, farming methods and beliefs often continue while other things change."},
      {t:"The order in which events happened, from the earliest one to the latest one", why:"That is chronology."},
      {t:"A sudden break with the past", why:"That is a kind of change, the opposite of continuity."},
      {t:"The cause of an event", why:"Causes explain why. Continuity describes what stayed the same."}]},
    {id:"e2u9-q44", lesson:"e2u9-l8", level:1, q:"What is **periodization**?", options:[
      {t:"Dividing the past into named periods to make it easier to study", ok:true, why:"Correct. Examples are dynasties, the Edo period and the Middle Ages."},
      {t:"Finding the exact date of an object", why:"That is dating."},
      {t:"Counting the years between two dates", why:"That is simple arithmetic with dates."},
      {t:"Deciding which period of history was the best one to live in and the worst one", why:"Periodization labels time; it doesn’t rank periods."}]},
    {id:"e2u9-q45", lesson:"e2u9-l8", level:2, q:"Which statement about printing fits the evidence best?", options:[
      {t:"Printing was invented once, in Germany, in the 1450s", why:"Printing existed in East Asia centuries earlier."},
      {t:"It developed over centuries in several places", ok:true, why:"Correct. The Diamond Sutra (868), movable type in China and Korea, and Gutenberg all show a long history."},
      {t:"Printing ended hand-copying of manuscripts at once, everywhere in the world", why:"Scribes went on copying manuscripts for centuries."},
      {t:"Printing made everyone able to read within ten years", why:"Literacy spread slowly, over centuries."}]},
    {id:"e2u9-q46", lesson:"e2u9-l8", level:2, q:"Why are period labels such as “the Middle Ages” used with care?", options:[
      {t:"They were made by people and fit some regions better than others", ok:true, why:"Correct. The Middle Ages is a European idea, and it does not fit every region."},
      {t:"They are always wrong and should never be used", why:"They are useful labels, used with awareness."},
      {t:"They were chosen by international law", why:"No law sets period names. Historians and others made them."},
      {t:"They change every year, so historians cannot rely on them", why:"They are fairly stable, but they can carry judgments."}]},
    {id:"e2u9-q47", lesson:"e2u9-l8", level:3, q:"A museum says: “The arrival of the railway in 1890 was a turning point for the region.” Which evidence would best support this?", options:[
      {t:"A photo of the first train", why:"A photo shows the arrival, not a change of direction."},
      {t:"Data showing trade, population or jobs moved in a new direction after 1890, not before", ok:true, why:"Correct. A turning point needs a change of direction that starts around the event."},
      {t:"A speech praising the railway at its opening", why:"Praise at the opening shows hopes, not results."},
      {t:"The railway is still running today", why:"Survival does not show it changed the region’s direction."}]},
    {id:"e2u9-q48", lesson:"e2u9-l8", level:3, q:"Kenji writes: “Before the factory came in 1900, the village was backward; after it, the village progressed.” What would a historian question first?", options:[
      {t:"The date of the factory", why:"The date may be right. The bigger problem is the judgment in “backward” and “progressed”."},
      {t:"Whether “progress” fits everyone, and what changed for whom", ok:true, why:"Correct. The factory may have helped some and harmed others; “backward” judges the past by the present."},
      {t:"Whether villages can change at all", why:"Villages change; the question is how and for whom."},
      {t:"Whether the word “village” is the right word for a place with a factory in it", why:"That is a minor wording point. The judgment of progress is the main issue."}]},
    {id:"e2u9-q49", lesson:"e2u9-l9", level:1, q:"What is an **archival silence**?", options:[
      {t:"A gap in the record because something was never written, kept or made available", ok:true, why:"Correct. Silences can enter when records are made, when archives keep or destroy them, and when historians and later societies choose what to tell."},
      {t:"A rule that visitors to an archive must not speak", why:"That is a reading-room rule, not the historians’ term."},
      {t:"Proof that an event did not happen", why:"A silence is not proof of absence."},
      {t:"A record that has been read by too few historians", why:"That is about attention, not a gap in what exists."}]},
    {id:"e2u9-q50", lesson:"e2u9-l9", level:1, q:"Which is an example of **presentism**?", options:[
      {t:"Explaining a ruler’s beliefs using his letters", why:"That is historical empathy, using evidence from the time."},
      {t:"Calling people in 1500 stupid for not knowing what science learned later", ok:true, why:"Correct. It judges them by today’s knowledge without asking what they could know."},
      {t:"Comparing two sources from the same year", why:"That is corroboration."},
      {t:"Naming the army that burned a town, using court records and newspapers from the time", why:"That is naming the actor, which good history does."}]},
    {id:"e2u9-q51", lesson:"e2u9-l9", level:2, q:"Why do plantation account books give only a partial picture of the lives of enslaved people?", options:[
      {t:"They were written by enslavers, who recorded people as property and prices", ok:true, why:"Correct. They show the enslavers’ purposes, not the lives and views of the enslaved."},
      {t:"They contain no numbers", why:"They contain many numbers. The problem is whose perspective they record."},
      {t:"They were written after slavery ended", why:"Most were written at the time."},
      {t:"Enslaved people did not take part in the daily work and life of the plantation", why:"They did the work. The records simply don’t show their own voices."}]},
    {id:"e2u9-q52", lesson:"e2u9-l9", level:2, q:"Which sentence best follows the rule of naming actors **precisely**?", options:[
      {t:"“The Mongols destroyed everything wherever they went.”", why:"This blames a whole people across a huge time and area, and is not accurate."},
      {t:"“Things were destroyed in Baghdad.”", why:"This hides the actor."},
      {t:"“In 1258, Mongol forces under Hülegü captured and sacked Baghdad.”", ok:true, why:"Correct. It names the specific force, leader, place and date."},
      {t:"“Baghdad’s destruction was a natural disaster.”", why:"It was not natural. This hides the human actors."}]},
    {id:"e2u9-q53", lesson:"e2u9-l9", level:3, q:"A historian finds that a city’s newspaper never mentions a large protest that police records describe. What is the best conclusion?", options:[
      {t:"The protest did not happen, because the newspaper would have reported it", why:"A silence is not proof of absence. The police record shows it happened."},
      {t:"The silence needs explaining, perhaps by censorship or fear", ok:true, why:"Correct. Ask why the paper was silent: who controlled it, and what could it print?"},
      {t:"The police invented it", why:"Possible, but other evidence would be needed. The silence alone doesn’t show that."},
      {t:"Neither source can be used", why:"Both can be used, and the gap between them is informative."}]},
    {id:"e2u9-q54", lesson:"e2u9-l9", level:3, q:"Fatima reads: “By the standards of the time, the forced removal of the villagers was acceptable.” Which reply best uses this lesson?", options:[
      {t:"That’s right: we can never judge the past", why:"Historians can describe harm clearly and judge with evidence, while explaining the beliefs of the time."},
      {t:"Ask whose standards: the villagers and some others at the time may have protested", ok:true, why:"Correct. People at the time disagreed, and the harmed are part of “the time” too."},
      {t:"Ignore the officials’ reasons completely, because they acted wrongly and their views do not matter", why:"Their reasons are evidence. Understanding them is not the same as excusing them."},
      {t:"Agree, because officials at the time wrote that the removal was legal", why:"Legal under the rulers’ own laws is not the same as accepted by everyone. Ask whose standards count: the villagers may have protested."}]},
    {id:"e2u9-q55", lesson:"e2u9-l10", level:1, q:"What is **historiography**?", options:[
      {t:"The study of how historians have interpreted a subject over time", ok:true, why:"Correct. It traces how and why interpretations changed."},
      {t:"The art of drawing historical maps", why:"That is historical cartography."},
      {t:"A list of all the dates in a period", why:"That is a chronology."},
      {t:"The writing of the very first history book in any country, before all the later ones", why:"Historiography covers the whole conversation, from the first book onward."}]},
    {id:"e2u9-q56", lesson:"e2u9-l10", level:1, q:"Which statement is an **interpretation** rather than a fact?", options:[
      {t:"Mehmed II’s army took Constantinople in 1453.", why:"This is a well-established fact."},
      {t:"Gertrude Caton-Thompson excavated at Great Zimbabwe in 1929.", why:"This is a fact about who dug and when."},
      {t:"The end of Roman rule in the west was more a transformation than a fall.", ok:true, why:"Correct. It is a judgment that historians debate."},
      {t:"The Diamond Sutra is dated 868 CE.", why:"The date is printed in the book itself."}]},
    {id:"e2u9-q57", lesson:"e2u9-l10", level:2, q:"Which of these is the clearest sign of **denial** rather than honest revision?", options:[
      {t:"Publishing a new reading of old documents with full references", why:"That is how honest revision works."},
      {t:"Rejecting overwhelming evidence and never changing, whatever is found", ok:true, why:"Correct. Denial starts from a conclusion and does not follow the evidence."},
      {t:"Disagreeing with another historian about which cause mattered most", why:"Debating weight is normal scholarly disagreement."},
      {t:"Changing a conclusion after a new archaeological dig at the site", why:"Following new evidence is a mark of honest revision."}]},
    {id:"e2u9-q58", lesson:"e2u9-l10", level:2, q:"What does the Great Zimbabwe story mainly teach about interpretation?", options:[
      {t:"Prejudice can distort an account, and evidence can correct it", ok:true, why:"Correct. Colonial writers’ claims fell when excavations and dating showed African builders."},
      {t:"Interpretations change only because of fashion", why:"Here the change came from evidence."},
      {t:"Governments always protect accurate history from people who want to change it", why:"In the 1960s and 1970s a government tried to suppress the accurate account."},
      {t:"Archaeology cannot correct older written accounts", why:"In this case archaeology and radiocarbon dates did correct the older written claims."}]},
    {id:"e2u9-q59", lesson:"e2u9-l10", level:3, q:"A video presents “both sides” of whether a well-documented genocide happened, giving equal time to a historian and a denier. What is the main problem?", options:[
      {t:"The video is too short", why:"Length is not the main issue."},
      {t:"It treats denial as a real debate, though the evidence is overwhelming", ok:true, why:"Correct. Balance between evidence and denial misleads viewers about what is known."},
      {t:"Historians should never appear in videos", why:"Historians often explain their work in public."},
      {t:"There is no problem, because hearing both sides is always fair to viewers and to the people involved", why:"Real debates need evidence on both sides. Here one side rejects overwhelming evidence."}]},
    {id:"e2u9-q60", lesson:"e2u9-l10", level:3, q:"Two historians agree on every date and fact about a 19th-century rebellion, but one calls it “a peasant revolt” and the other “a war of independence”. What is happening?", options:[
      {t:"One of them must be lying about the facts", why:"They agree on the facts. The difference is in interpretation."},
      {t:"They interpret and name the same facts differently", ok:true, why:"Correct. Names carry interpretations; each historian should show why their label fits the evidence."},
      {t:"The facts must be unknown, or they would agree on what to call the rebellion", why:"They agree on the facts, so this is not about missing evidence."},
      {t:"It doesn’t matter what an event is called", why:"Labels shape how readers understand events, so historians argue about them."}]},
    {id:"e2u9-q61", lesson:"e2u9-l11", level:1, q:"What is **collective memory**?", options:[
      {t:"The way a group remembers its past together, through stories, holidays and monuments", ok:true, why:"Correct. Halbwachs argued that groups shape how people remember."},
      {t:"A computer database of historical documents", why:"That is an archive or database, not collective memory."},
      {t:"The total of everything every person remembers", why:"Collective memory is shared and shaped by the group, not a sum of all memories."},
      {t:"A history book written by a large team of historians from many different countries", why:"Team authorship does not make a book collective memory."}]},
    {id:"e2u9-q62", lesson:"e2u9-l11", level:1, q:"What is a **national narrative**?", options:[
      {t:"The main story a country tells about its own past", ok:true, why:"Correct. It appears in textbooks, holidays and speeches."},
      {t:"A novel set in one country", why:"A novel is fiction. A national narrative is a shared public story about the past."},
      {t:"The official list of every law the country’s parliament has passed since independence", why:"That is a legal record, not a story about the past."},
      {t:"A radio news program", why:"News reports the present; the national narrative is about the past."}]},
    {id:"e2u9-q63", lesson:"e2u9-l11", level:2, q:"Why might a war memorial built 60 years after a war tell historians more about the 60 years than about the war?", options:[
      {t:"Its design, words and choice of whom to name reflect the builders’ purposes at that time", ok:true, why:"Correct. Monuments are evidence of the time that built them."},
      {t:"Because memorials always contain mistakes about dates", why:"Dates may be right. The point is whose purposes the memorial shows."},
      {t:"Because no one who fought was still alive", why:"Some may have been. The main point is the builders’ purposes."},
      {t:"Because stone does not last long", why:"Stone lasts well. Durability is not the issue."}]},
    {id:"e2u9-q64", lesson:"e2u9-l11", level:2, q:"Which description of a debate about an old statue fits this primer’s approach?", options:[
      {t:"“The city is wrong to keep it, and the people who want it kept are mistaken.”", why:"This judges a current dispute; the primer describes it instead."},
      {t:"“Some want it moved to a museum; others want it kept with a new plaque.”", ok:true, why:"Correct. It describes the choices and arguments without judging."},
      {t:"“Statues don’t matter.”", why:"This dismisses the debate rather than describing it."},
      {t:"“The city is right to keep it.”", why:"This also takes a side in a current dispute."}]},
    {id:"e2u9-q65", lesson:"e2u9-l11", level:3, q:"Two neighboring countries’ textbooks describe the same 1920s conflict. One says “liberation”, the other “occupation”. Mei wants to understand it. What should she do?", options:[
      {t:"Trust her own country’s textbook", why:"Every national textbook selects. She needs to look further."},
      {t:"Note shared facts, compare wording and who is named, then check primary sources from both sides", ok:true, why:"Correct. This method describes the difference and tests each account against evidence."},
      {t:"Decide that the truth must be exactly halfway between the two accounts, since each side exaggerates", why:"The truth is not always in the middle. Evidence decides."},
      {t:"Ignore both, because textbooks are always biased", why:"Textbooks are useful, especially as evidence of how each country remembers."}]},
    {id:"e2u9-q66", lesson:"e2u9-l11", level:3, q:"A museum label says: “Brass plaque, 16th century, Kingdom of Benin. Acquired 1898.” What should a careful visitor ask?", options:[
      {t:"How it left Benin; in 1897 a British expedition took thousands of such works", ok:true, why:"Correct. The acquisition date suggests the 1897 British expedition, which the label does not name."},
      {t:"Whether brass was used in the 16th century", why:"It was. The missing information is how the museum got the plaque."},
      {t:"Why the label is short", why:"Length matters less than what it leaves out: the actor and the acquisition."},
      {t:"Whether Benin existed in the 16th century, since the label might have the date wrong", why:"The Kingdom of Benin did exist then. The question is how the plaque left it."}]},
    {id:"e2u9-q67", lesson:"e2u9-l12", level:1, q:"What is a **history myth**?", options:[
      {t:"A popular belief about the past that the evidence does not support", ok:true, why:"Correct. Myths can feel true because they are repeated so often."},
      {t:"An ancient story about gods and heroes", why:"That is a myth in the sense of mythology. Here the word means a false popular belief about the past."},
      {t:"Any view of the past that historians still argue about in their books and articles", why:"Debated interpretations rest on evidence. Myths go against it."},
      {t:"A fact that only a few people know", why:"A little-known fact is still a fact."}]},
    {id:"e2u9-q68", lesson:"e2u9-l12", level:1, q:"What is **cherry-picking** in history?", options:[
      {t:"Choosing only the evidence that supports your point and hiding the rest", ok:true, why:"Correct. It gives a false picture even if each piece is real."},
      {t:"Studying the history of fruit farming in different regions of the world", why:"That is a topic, not a misuse."},
      {t:"Checking a claim against several sources", why:"That is corroboration, the opposite of cherry-picking."},
      {t:"Choosing a short book", why:"Book length has nothing to do with it."}]},
    {id:"e2u9-q69", lesson:"e2u9-l12", level:2, q:"Why is the horned-helmet image of Vikings considered a myth?", options:[
      {t:"Viking-age texts never mention horns, and no helmet from the period has them", ok:true, why:"Correct. The image spread in the 1800s, helped by opera costumes."},
      {t:"Because Vikings never wore helmets at all", why:"Vikings did wear helmets; they just did not have horns."},
      {t:"Because horned helmets were never made anywhere in the world", why:"Horned helmets from the Bronze Age exist, about 2,000 years before the Vikings."},
      {t:"Because there are no sources at all about the Vikings", why:"There are texts and many archaeological finds."}]},
    {id:"e2u9-q70", lesson:"e2u9-l12", level:2, q:"A website says a famous ruler said a well-known line, but gives no source. What is the **best** first step?", options:[
      {t:"Share it if it sounds like something the ruler would say", why:"Sounding right is not evidence."},
      {t:"Read sideways and trace the quote to its first source", ok:true, why:"Correct. Many famous quotes first appear long after the person lived."},
      {t:"Believe it if more than ten websites repeat exactly the same words", why:"Websites copy each other, so repetition is not evidence."},
      {t:"Reject it, because all quotes are fake", why:"Many quotes are real. Check, don’t assume."}]},
    {id:"e2u9-q71", lesson:"e2u9-l12", level:3, q:"A speaker says: “Our neighbors have attacked us for a thousand years, so we can never trust them.” What is the main problem?", options:[
      {t:"The speaker should have given an exact date", why:"A date would not fix the main problem."},
      {t:"It blames a whole people across centuries and hides which rulers or armies acted, and when", ok:true, why:"Correct. Blame belongs to the people who acted, at a certain time. A whole people is not one actor."},
      {t:"There is no problem: long histories prove what a people is like", why:"History shows who acted and when, and how relations changed. It does not show a fixed national character."},
      {t:"Speeches can never mention history", why:"They can, but claims about the past should be accurate and specific."}]},
    {id:"e2u9-q72", lesson:"e2u9-l12", level:3, q:"A record says the average life expectancy at birth in a town in 1600 was 32 years. Ana concludes that most adults there died in their early 30s. What is wrong?", options:[
      {t:"Nothing; an average age tells you the age at which most people in the town died", why:"An average can hide very different groups, such as babies and older adults."},
      {t:"Child deaths pull the average down; many adults lived much longer", ok:true, why:"Correct. The average mixes very early deaths with long adult lives."},
      {t:"Life expectancy in 1600 was counted only for people who reached adulthood", why:"Life expectancy at birth includes every baby born, including those who died young. That is why it is so low."},
      {t:"The record must be wrong, because people in 1600 lived as long as people today", why:"The record can be right. Average lives were shorter, mostly because so many children died."}]}
  ]
});

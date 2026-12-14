/* Writing Craft · Unit 13 · Fiction */
ICA.addUnit({
  id:"w1u13", track:"w1", n:13, title:"Fiction", icon:"📖",
  blurb:"Fiction is invented, but it has to feel true. In this unit you build stories from the parts that readers follow: a character who wants something, an obstacle, a point of view, a setting seen through someone’s eyes, and dialogue that does work. You read short public-domain stories and tales from many traditions, and you write scenes and very short stories of your own. You start and finish by writing a story from the same first sentence, so you can see what changed.",
  goals:[
    "Build a character from a specific want, and show who they are through what they do and say",
    "Turn a want into a plot: obstacles, stakes, a turning point and an ending",
    "Choose a point of view, stay in it, and show the setting through a character’s senses",
    "Write dialogue that sounds like people, does a job in the story and is punctuated in US style",
    "Write and revise a very short story, using ideas from storytelling traditions around the world"
  ],
  read:[
    {book:"ecw", where:"Fiction, Chapter 1 “One Great Way to Write a Short Story”", note:"A creative writing course book. Its example stories are used with permission, so read them on the book’s site."},
    {book:"ecw", where:"Fiction, Chapter 2 “Plotting”", note:"How events connect into a plot."},
    {book:"purdueowl", where:"“Creative Writing” (Subject-Specific Writing)", note:"Optional. Short pages on fiction and other creative writing."}
  ],
  sources:[
    {t:"Elements of Creative Writing, 2nd edition, Fiction chapters (Rod Library, University of Northern Iowa; text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},
    {t:"Purdue Online Writing Lab: Creative Writing", url:"https://owl.purdue.edu/owl/subject_specific_writing/creative_writing/index.html"},
    {t:"Kate Chopin, “The Story of an Hour” (1894), University of Virginia, Literature in Context", url:"https://anthology.lib.virginia.edu/work/Chopin/chopin-hour"},
    {t:"Lafcadio Hearn, Kwaidan (1904), Project Gutenberg", url:"https://www.gutenberg.org/ebooks/1210"},
    {t:"Anton Chekhov, The Lady with the Dog and Other Stories, translated by Constance Garnett, Project Gutenberg", url:"https://www.gutenberg.org/ebooks/13415"},
    {t:"Virginia Woolf, Monday or Tuesday (1921), Project Gutenberg", url:"https://www.gutenberg.org/ebooks/29220"},
    {t:"EBSCO Research Starters: Flash Fiction", url:"https://www.ebsco.com/research-starters/literature-and-writing/flash-fiction"},
    {t:"Encyclopaedia Britannica: flat and round characters", url:"https://www.britannica.com/EBchecked/topic/209627/flat-and-round-characters"}
  ],
  checkpoint:["w1u13-q04","w1u13-q11","w1u13-q18","w1u13-q25","w1u13-q32"],
  lessons:[
  /* ===================== LESSON 1 · Characters who want something ===================== */
  {id:"w1u13-l1", title:"Characters who want something", minutes:65,
   hook:{q:"Here are three possible first lines for a story. Which one makes you most want to read the next line?", options:["Lena was a kind, hardworking nurse who loved her family very much.","Lena had four minutes to find the ring before her sister noticed it was gone.","It was a cold, gray morning in the city, and the streets were quiet."], answer:1,
     reveal:"**The ring.** The first line tells you about Lena, but nothing is happening. The third line sets a scene, but nobody is in it yet. The second line gives you a person who **wants** something, a problem and a clock. You want to know whether she finds it, and why the ring matters. Most stories start to move at that moment: when a character wants something and can’t simply have it. This lesson starts there."},
   goals:["Say what makes a piece of writing a story: a character, a want and a change","Give a character a specific want","Show a character through actions, speech and choices instead of labels","Write characters from many backgrounds as full people, not types"],
   learn:[
    {h:"What a story needs", body:[
      {lead:"Fiction is invented, but it must feel true to the reader. Most stories, short or long, are built from the same small parts."},
      "People in every culture tell stories: around a fire, at a family table, on a stage, on a phone screen. The forms differ, and you will meet several in this unit. But most stories that hold a reader have three things.",
      {ol:["A **character**: a person, an animal or even an object that thinks and wants, like a person.","A **want**: something the character is trying to get, keep, escape or understand.","A **change**: by the end, something is different. The character got it, lost it, chose something else, or sees the situation in a new way."]},
      "A description of a beautiful beach is not yet a story. A woman on that beach, looking for her son’s lost shoe before the tide comes in, is the start of one.",
      "You already have some of the tools. Unit 3 showed the difference between {{showing-telling-figurative|showing and telling}}. The Articulation track, in its Unit 12, looks at stories told aloud ({{story-shape|the shape of a spoken story}}). This unit is about stories on the page, and about invented ones.",
      {key:"A story is a character who wants something, something in the way, and a change."}
    ]},
    {h:"Your starting story", body:[
      "Before you learn anything new, write one very short story. In lesson 5 you will write a story from the same first sentence again, and the Writing Lab will show the two side by side. Don’t plan for long. Write what comes.",
      {lab:"write", tool:"draft", task:"w1u13-l1-s0", words:[150,300], textLabel:"Your brief", t:"Starting task: the last bus",
       prompt:"Write a very short story (150 to 300 words) that begins with this sentence: “The last bus had already gone.” Write quickly, don’t polish, and save.",
       text:"**Starting task: the last bus.**\n\nWrite a very short story, 150 to 300 words. Your first sentence must be:\n\n“The last bus had already gone.”\n\nAfter that, anything can happen. The story can be funny, sad, strange or quiet. It can take place in any city, village or country, in any time.\n\nDon’t use real people you know. Invent your characters.\n\nThere is no wrong answer. In lesson 5 you will write from the same sentence again and compare.",
       rubric:["My story begins with the given sentence","There is at least one character with a name","Something happens; the story doesn’t only describe","The story has an ending, even an open one","I saved my version in the lab"]},
      "The lab saves your story on this device. You will not see a model now. Lesson 5 has one."
    ]},
    {h:"A character is someone who wants", body:[
      "In fiction, a **[[protagonist|main character]]** is the person the story follows. Readers follow a character most easily when they know what that character wants. This is the **[[character-want|want]]**.",
      "A strong want has three qualities.",
      {list:["It is **specific**. Not “to be happy,” but “to get the job at the bakery” or “to make her father laugh once before he leaves.”","It is **possible to see**. The reader can tell, scene by scene, whether the character is getting closer or further away.","It **matters to the character**, even if it seems small to others. A lost library card can carry a whole story if it matters enough."]},
      {table:[["Vague want","Specific want"],["He wants to be successful.","He wants his first customer to come back a second time."],["She wants love.","She wants her neighbor to notice the tomatoes she leaves on his step."],["They want freedom.","They want to leave the village on the morning truck without their uncle seeing."],["He wants a better life.","He wants to pass the driving test on his third try, before his daughter’s wedding."]]},
      "Many characters also have a deeper wish under the specific want. The man who wants his customer to return may really want to prove his old boss wrong. You don’t need to say this. If the specific want is clear, readers often sense the deeper one by themselves."
    ]},
    {h:"Show a character through what they do", body:[
      "A label tells the reader what to think: *kind*, *nervous*, *proud*. Readers forget labels quickly. They remember a person doing something.",
      {ex:"Mr. Osei was a careful and rather lonely man.", label:"Before: a label"},
      {ex:"Mr. Osei ironed his receipts flat before he filed them. On Sundays he phoned his brother, let it ring twice, and hung up before anyone answered.", label:"After: actions"},
      "The second version never says *careful* or *lonely*. The reader works it out, and that small effort makes the character feel real. Unit 3 called this {{showing-telling-figurative|showing}}.",
      "There are five main ways to show a character.",
      {fig:'<svg viewBox="0 0 340 292"><defs><marker id="w13a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="85" y="6" width="170" height="44" rx="22" stroke-width="2"/><text x="170" y="33" text-anchor="middle" font-weight="bold">Your character</text><path class="d-ink" d="M125 50 L88 74" stroke-width="2" marker-end="url(#w13a1)"/><path class="d-ink" d="M215 50 L252 74" stroke-width="2" marker-end="url(#w13a1)"/><path class="d-ink" d="M170 50 V164" stroke-width="2" marker-end="url(#w13a1)" stroke-dasharray="4 4"/><rect class="d-panel" x="8" y="78" width="156" height="50" rx="8" stroke-width="2"/><text x="86" y="99" text-anchor="middle" font-weight="bold">Actions</text><text class="s" x="86" y="117" text-anchor="middle">what they do</text><rect class="d-panel" x="176" y="78" width="156" height="50" rx="8" stroke-width="2"/><text x="254" y="99" text-anchor="middle" font-weight="bold">Speech</text><text class="s" x="254" y="117" text-anchor="middle">what they say, and how</text><rect class="d-sage" x="85" y="168" width="170" height="50" rx="8" stroke-width="2"/><text x="170" y="189" text-anchor="middle" font-weight="bold">Choices</text><text class="s" x="170" y="207" text-anchor="middle">what they pick under pressure</text><rect class="d-panel" x="8" y="236" width="156" height="50" rx="8" stroke-width="2"/><text x="86" y="257" text-anchor="middle" font-weight="bold">Thoughts</text><text class="s" x="86" y="275" text-anchor="middle">what they notice</text><rect class="d-panel" x="176" y="236" width="156" height="50" rx="8" stroke-width="2"/><text x="254" y="257" text-anchor="middle" font-weight="bold">Others</text><text class="s" x="254" y="275" text-anchor="middle">how people react</text><path class="d-ink" d="M120 218 L100 234" stroke-width="2" marker-end="url(#w13a1)"/><path class="d-ink" d="M220 218 L240 234" stroke-width="2" marker-end="url(#w13a1)"/></svg>', alt:"A diagram. At the top, a box: Your character. Arrows lead to five boxes: Actions, what they do; Speech, what they say and how; Choices, what they pick under pressure, in the center and highlighted; Thoughts, what they notice; Others, how people react.", cap:"Five ways to show a character. Choices under pressure show the most."},
      "**Choices** show the most. Anyone can be generous when it costs nothing. A character who gives away her last bus fare, on a cold night, has shown the reader who she is.",
      {tip:"Use a label only where speed matters more than depth, for example for a minor character: “the bored guard at the gate.” Save your actions and choices for the people the story follows."}
    ]},
    {h:"Labels into actions", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Each line below labels a character. For each one, write one or two sentences that show the same quality through an action or a choice. Don’t use the label word, or a word that means the same.",
      {ol:["Daniela was very impatient.","Grandfather Kwame was generous.","Hyun-woo was nervous about the interview."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**Daniela, impatient:** “Daniela pressed the elevator button four times, then took the stairs.”","**Kwame, generous:** “Every market day, Kwame came home with fewer oranges than he had paid for, and he never said where they went.”","**Hyun-woo, nervous:** “Hyun-woo read his own name on the visitor badge three times, as if it might have changed.”"]},
      "Your sentences will be different. Check two things. Did you avoid the label and its close synonyms? And could a reader name the quality from your sentence alone? If they could name two or three qualities, even better: real people are more than one word."
    ]},
    {h:"Full people, from everywhere", body:[
      "Some characters only need to do one job in a story: the taxi driver who appears once, the clerk who stamps a form. The novelist E. M. Forster called these **[[flat-character|flat characters]]**, built around one idea. Your main character should be **[[round-character|round]]**: able to surprise the reader in a way that still feels true.",
      "A quick way to make a character round is to give them a **contradiction**: two true things that pull against each other.",
      {list:["A fearless firefighter who can’t make a phone call to a stranger.","A strict teacher who keeps every drawing her students ever gave her.","A cheerful tour guide who has never been to the city he dreams about."]},
      "Your characters can come from any background, and so can your readers. Some simple habits help you write people well.",
      {list:["**A person first.** Give every character a want of their own. A character who exists only to teach the hero a lesson, or to be the “foreign friend,” is a type, not a person.","**Ordinary wants.** People from every culture want ordinary things: rent money, a good night’s sleep, a grandmother’s recipe done right. Write those wants, not only their differences.","**Names that fit the world.** Choose names that belong to the place and time of your story. A story set in Lagos or Lima will have names from there.","**Details you know or have checked.** If you write about a culture that is not yours, read, listen and ask. Small wrong details break the reader’s trust."]},
      {warn:"Don’t use a real person you know as a character without changing them a lot. A story can hurt real people, even when it is “only fiction.” Unit 12 looks at writing about real people fairly."}
    ]},
    {h:"Write a character in action", body:[
      {h:"Your turn 2"},
      "Now write a short scene in the lab. The brief gives you three characters to choose from, or you can invent your own.",
      {lab:"write", tool:"draft", task:"w1u13-l1-s2", words:[120,220], textLabel:"Your brief", t:"Your turn 2: a character in action",
       prompt:"Write a short scene (120 to 220 words) in which one character wants one specific thing in the next ten minutes. Show who they are through what they do, say and choose. Don’t name their personality or feelings.",
       text:"**A character in action.**\n\nChoose one character, or invent your own:\n\n- A market seller packing up her stall as the rain starts. She wants to sell one last bag of mangoes.\n- A retired engineer on his first video call with his grandson abroad. He wants the call to work before the boy goes to bed.\n- A student waiting outside the room for a driving test. She wants to remember the order of the mirror checks.\n\n**Your job:** write one scene, in one place, over about ten minutes. Give the character a name.\n\nShow the character through actions, speech and at least one choice. Don’t use labels such as *kind*, *nervous*, *proud* or *happy* for the main character.",
       rubric:["The character’s want is specific and clear by the end of the second paragraph","At least two actions show who the character is","The character makes at least one choice","I didn’t label the character’s personality or feelings","The scene happens in one place and in a short time"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"The first drops hit the tarp at four. Comfort pulled the crates of tomatoes under cover, then stopped with one bag of mangoes still in her hand.\n\n“Last one,” she called to the street. “Sweet as sugar. Half price.”\n\nTwo schoolgirls ran past with their bags over their heads. A man in a suit slowed down, looked at the sky, and kept walking.\n\nComfort counted the coins in her apron without looking at them. Bus fare, and a little more. She tied the mango bag closed, then opened it again and polished the top mango on her sleeve, so it would shine.\n\nAcross the road, old Mr. Adeyemi was locking his store. He had no umbrella.\n\nComfort looked at the mangoes, at the coins, at the rain. Then she crossed the road and held out the bag.\n\n“For your wife,” she said. “Tell her I said they are the last good ones this week.”", label:"A model scene (154 words)"},
      {list:["**The want** is clear in the first lines: to sell the last bag before the rain.","**Actions show her:** she counts coins without looking, which shows practice, and she polishes the mango, which shows pride in her work.","**The choice** at the end changes the want. She gives the mangoes away, and the reader learns more about her than any label could say.","**No labels:** the scene never says *hardworking* or *kind*.","Your scene may be quieter or funnier. Check it against the rubric, not against this model."]}
    ]},
    {h:"Find the labels", body:[
      {h:"Your turn 3"},
      "Read this paragraph aloud, slowly. On paper, write down every word that labels a character’s personality or feeling. Then choose two of them and replace each one with an action.",
      {ex:"Ibrahim was a shy boy who loved books. At the school library he was always happy. When the new librarian arrived, she was strict and unfriendly, and Ibrahim felt sad and worried. But he was brave, and one day he asked her a question.", label:"Ibrahim and the librarian"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**The labels:** *shy*, *loved*, *happy*, *strict*, *unfriendly*, *sad*, *worried*, *brave*. That is eight labels in four sentences, and no actions at all.",
      {list:["**Shy:** “Ibrahim waited until the room was empty before he returned his books.”","**Strict and unfriendly:** “The new librarian moved the chairs into straight rows and took down the poster of the dancing dinosaur.”","**Brave, as a choice:** “On Thursday he walked to her desk with the dinosaur poster, folded small, and asked if he could have it.”"]},
      "Notice that the third rewrite turns a label into a choice. *Brave* is only a word. Walking up to a strict librarian with a request is something the reader can see."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A vague want: “She wants to be happy.”","A specific want the reader can track: “She wants her sister to answer one message.”"],["A list of labels: kind, shy, clever","Two or three actions or choices that show those qualities"],["Opening with a full description of the character","Start with the character doing something, and add details as the story needs them"],["A main character who only reacts","Let the character try things and make choices"],["A character from another culture who exists to help the hero","Give every important character a want of their own"],["A real person you know, under a new name","Change them a lot, or invent someone new"]]}
    ]},
    {h:"Key words", body:[{terms:["protagonist","character-want","flat-character","round-character","showing-and-telling"]}]}
   ],
   try:[
    {id:"w1u13-l1-x1", after:0, type:"mcq", q:"Which of these is the start of a story, not only a description?", options:[
      {t:"The old harbor has blue boats, white walls and a long stone pier.", why:"A place is described, but nobody wants anything yet, so nothing can change."},
      {t:"Rosa is a fisherman’s daughter with dark hair and a loud laugh.", why:"A character is described, but she isn’t trying to do anything yet."},
      {t:"Rosa has until sunset to repaint her father’s boat before the buyer comes.", ok:true, why:"It has a character, a specific want and a deadline, so something can now happen and change."},
      {t:"Every summer, the harbor is full of visitors from many countries, who come to eat fish and watch the boats.", why:"It gives background about a place, but it has no character with a want."}]},
    {id:"w1u13-l1-x2", after:2, type:"mcq", q:"Which want gives a reader the clearest thing to follow through a story?", options:[
      {t:"Malik wants to win back his brother’s trust before the family dinner on Friday.", ok:true, why:"It is specific and has a time limit. Scene by scene, the reader can see whether Malik is getting closer."},
      {t:"Malik wants his life to feel meaningful and complete, the way it did when he was a child by the sea.", why:"It is a deep wish, but it is too vague to see on the page. What would Malik do, today, to get it?"},
      {t:"Malik wants to understand himself better as a person.", why:"It is too general to track. A specific want could carry this deeper wish."},
      {t:"Malik wants many different things from life.", why:"With many wants, the reader has no single thing to follow."}]},
    {id:"w1u13-l1-x3", after:3, type:"sort", q:"Sort each line about Amina, a new nurse on a night shift.", buckets:["Tells (a label)","Shows (action or choice)"], items:[
      {t:"Amina was hardworking.", b:0, why:"It is a label. The reader is told what to think."},
      {t:"Amina checked the sleeping patient’s drip twice, though the chart said it was fine.", b:1, why:"It is an action that shows care, and the reader works it out."},
      {t:"Amina was very tired by 3 a.m.", b:0, why:"It is a label for a feeling. It could become an action: she rested her forehead on the cold window."},
      {t:"When the doctor blamed her for his mistake, Amina said nothing, then wrote the true time in the notes.", b:1, why:"It is a choice under pressure, quiet but honest. It shows more than any label."},
      {t:"Amina was a kind person.", b:0, why:"It is a label. It tells instead of showing."},
      {t:"She saved the last cookie from the staff room for the cleaner.", b:1, why:"It is a small action that shows kindness without naming it."}]},
    {id:"w1u13-l1-x4", after:3, type:"spot", q:"Tap the words that label a character’s personality or feeling.", ask:"labels a personality or feeling", parts:[
      "Tomasz ",
      {t:"unlocked the bakery at five,", flag:false, why:"It is an action. It shows an early riser without labeling him."},
      " ",
      {t:"proud", flag:true, why:"It is a label for a feeling. What does he do that shows pride?"},
      " of his new oven. He was ",
      {t:"a generous man", flag:true, why:"It is a label for a personality. Show it with an action instead."},
      " and ",
      {t:"gave the first loaf to the street sweeper.", flag:false, why:"It is an action that already shows generosity, so the label is not needed."},
      " The sweeper ",
      {t:"tore off a piece and ate it while it steamed.", flag:false, why:"It is an action from another character, and it shows how good the bread is."}]},
    {id:"w1u13-l1-x5", after:6, type:"mcq", q:"Which detail would make a flat character rounder?", options:[
      {t:"The bossy manager also shouts at the delivery driver.", why:"It adds more of the same quality, so the character stays flat."},
      {t:"The bossy manager has gray hair and a blue suit.", why:"It describes appearance only. It doesn’t add a new side to the person."},
      {t:"The bossy manager is described as “very, very bossy.”", why:"A stronger label is still a label, and still one quality."},
      {t:"The bossy manager secretly waters a dying office plant.", ok:true, why:"It adds a contradiction. It shows a second, softer side, and it raises questions the reader wants answered."}]},
    {id:"w1u13-l1-x6", after:6, type:"mcq", q:"Kenji’s story has a main character, Clara, and her new coworker from Ghana, Abena. In the draft, Abena appears only to explain Ghanaian food to Clara. What is the best advice for Kenji?", options:[
      {t:"Give Abena a want of her own, so she is a person in the story, not only a guide", ok:true, why:"A character who exists only to serve the hero is a type. A want of her own makes Abena a full person, and often makes the story better."},
      {t:"Remove Abena, because writers should only write characters from their own culture", why:"Writers can write characters from many backgrounds. The skill is to write them as full people, with care and checked details."},
      {t:"Make Abena speak with a strong accent, spelled out, so readers know where she is from", why:"Spelled-out accents often read as mockery. Lesson 4 looks at better ways to show how people speak."},
      {t:"Add more facts about Ghana, so the story teaches readers something", why:"Facts don’t make a character. Abena needs her own wants and choices."}]},
    {id:"w1u13-l1-x7", after:2, type:"match", q:"Match each vague want with a specific one that could carry a story.", pairs:[
      ["To be rich","To sell the family’s old car for enough to pay this month’s rent","It has a sum, a deadline and an action the reader can watch."],
      ["To be loved","To get her stepdaughter to call her by her first name","This is a small, visible sign of a big wish."],
      ["To be brave","To sing one song at the café’s open-mic night","It is an action the reader can wait for."],
      ["To be free","To leave the job before the owner’s son becomes the boss on Monday","This is a concrete escape, with a date."]]},
    {id:"w1u13-l1-x8", after:3, type:"mcq", q:"Which sentence shows the most about a character?", options:[
      {t:"Farid was honest, even when honesty was hard for him.", why:"It is a label, with a hint of difficulty. The reader still sees nothing."},
      {t:"Farid found a wallet with $300 and drove forty minutes to return it, though his own rent was late.", ok:true, why:"It is a choice under pressure. The cost (his late rent) makes the honesty real."},
      {t:"Everyone who met Farid, from his landlord to the boys at the corner store, agreed that he was a very honest man.", why:"Other people’s opinion is still a label, unless we see them react to something he did."},
      {t:"Farid believed that honesty was the most important value of all.", why:"It only states a belief. A choice would show whether he lives by it."}]}
   ],
   apply:{intro:"Use this lesson in your own reading and writing this week. You can do it at any time and come back to the lesson later. If you share your writing online, don’t include private details about real people.",
     tasks:[
      {t:"Collect three characters", how:["For a few days, notice people in public places: a bus, a store, a park. Don’t stare, and don’t write down anything that could identify them.","For three of them, invent a specific want, as if they were characters: “She wants to finish the crossword before her stop.”","Add one contradiction to one of them."]},
      {t:"Read one story for its want", how:["Read a short story or a folk tale you like, in any language.","Write one sentence: “[Character] wants [specific thing].”","Note one action or choice that shows who the character is."]},
      {t:"Reflect", how:["Was it easy or hard to write a specific want?","Which of the five ways to show a character do you use most? Which one could you try next?"]}
     ],
     proof:"A starting story and a character scene in the Writing Lab. Notes on three invented wants and one story you read."},
   read:[
    {book:"ecw", where:"Fiction, Chapter 5 “Characterization and Method Writing”", note:"How writers build characters from the inside. Its example stories are used with permission, so read them on the book’s site."},
    {book:"ecw", where:"Fiction, Chapter 1 “One Great Way to Write a Short Story”", note:"Optional. One way to begin a short story."}
   ]
  },
  /* ===================== LESSON 2 · Conflict and plot ===================== */
  {id:"w1u13-l2", title:"Conflict and plot: what gets in the way", minutes:65,
   hook:{q:"Amir wants to bake a cake for his daughter’s birthday. Which version has the start of a story?", options:["He buys flour and eggs, bakes the cake, and it comes out of the oven soft and golden.","He bakes three layers, chocolate, vanilla and strawberry, and decorates each one with care.","His oven breaks. The only other oven is his neighbor’s, and they haven’t spoken in two years."], answer:2,
     reveal:"**The broken oven.** In the first two versions, Amir wants something and simply gets it. There is nothing to wonder about. In the third, something is in the way, and the only way past it costs him something: he must knock on a door he has avoided for two years. Now the reader wants to know what he will do. That pressure between a want and an obstacle is called **conflict**, and plot grows out of it."},
   goals:["Explain conflict as a want meeting an obstacle, inside or outside the character","Raise the stakes, so the reader cares what happens","Build a plot from causes: “because” and “but,” not “and then”","Recognize story shapes from several traditions: trickster tales, frame stories and patterns of three"],
   learn:[
    {h:"A want meets an obstacle", body:[
      {lead:"Conflict is what happens when a character wants something and something stands in the way. It doesn’t need a fight."},
      "In everyday English, *conflict* means an argument or a war. In fiction, **[[story-conflict|conflict]]** is wider. It is any pressure between what a character wants and what stops them. Some obstacles are **outside** the character; others are **inside**.",
      {table:[["Outside obstacles","Inside obstacles"],["Another person who wants something different","Fear, pride or shame"],["A rule, a law, a border, a deadline","A belief: “People like me don’t do that.”"],["Weather, distance, illness, money","Two wants that can’t both win"]]},
      "An obstacle inside the character is called **[[inner-conflict|inner conflict]]**. Many of the best stories have both kinds. Amir’s broken oven is an outside obstacle. His pride, which kept him away from the neighbor for two years, is an inside one.",
      {tip:"A common myth says every story needs a villain, a fight or a disaster. Many great stories are quiet: a woman deciding whether to read a letter, a boy trying to tell his father something. The conflict is real because the character wants something and it is hard to get."}
    ]},
    {h:"Stakes: what happens if they fail", body:[
      "Readers care about a want when they know what happens if the character fails. These are the **[[story-stakes|stakes]]**.",
      "Stakes don’t need to be huge. Saving the world is often less gripping than saving one friendship. What matters is that the stakes are clear and that they matter to this character.",
      {table:[["Low or unclear stakes","Clear stakes"],["Ji-ho wants to finish the puzzle.","Ji-ho wants to finish the puzzle his late grandfather started. His mother will sell the table on Saturday."],["Marta wants the job.","Marta wants the job. Without it, her son changes schools again in March."],["Bilal wants to win the race.","Bilal wants to beat his younger brother just once before his brother’s growth spurt."]]},
      "Notice how each clear version adds a **reason** and often a **time limit**. A clock is one of the oldest tools in storytelling, because it makes every delay count."
    ]},
    {h:"Try, fail, try again", body:[
      "A **plot** is the chain of events in a story, joined by causes. The simplest plot has the character try to get what they want, fail or half-succeed, and try again in a new way. Each try usually makes things harder.",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="w13a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-ink" d="M24 206 V14" stroke-width="2" marker-end="url(#w13a2)"/><path class="d-ink" d="M24 206 H330" stroke-width="2" marker-end="url(#w13a2)"/><text class="s" x="30" y="16">pressure</text><text class="s" x="300" y="224" text-anchor="end">time in the story</text><polyline class="d-ink" fill="none" stroke-width="3" points="34,186 84,150 104,164 150,112 170,128 222,60 248,50 274,150 318,170"/><circle class="d-lup" cx="34" cy="186" r="6" stroke-width="2"/><circle class="d-panel" cx="84" cy="150" r="6" stroke-width="2"/><circle class="d-panel" cx="150" cy="112" r="6" stroke-width="2"/><circle class="d-gold" cx="248" cy="50" r="7" stroke-width="2"/><circle class="d-sage" cx="318" cy="170" r="6" stroke-width="2"/><text x="40" y="200">want</text><text x="74" y="138" text-anchor="middle">try 1</text><text x="146" y="100" text-anchor="middle">try 2</text><text x="248" y="34" text-anchor="middle" font-weight="bold">turning point</text><text x="318" y="194" text-anchor="end">change</text><text class="s" x="170" y="244" text-anchor="middle">each try fails or half-works, so pressure rises</text></svg>', alt:"A line chart. The vertical axis is pressure; the horizontal axis is time in the story. The line starts low at want, rises to try 1, dips a little, rises higher to try 2, dips, then climbs to its highest point, the turning point. After it the line drops to the change at the end.", cap:"A common plot shape: pressure rises with each try, peaks at the turning point, then falls."},
      "At the top of the line is the **[[turning-point|turning point]]**: the moment when the character must make a choice that can’t be undone, or learns something that changes everything. After it, the story moves quickly to the change at the end.",
      "This shape is common in many traditions, but it is not a law. Later in this lesson you will see other shapes."
    ]},
    {h:"“And then” or “but” and “so”", body:[
      "Weak plots are lists of events joined by *and then*. Strong plots are chains of causes, joined by *but* (a new obstacle) and *so* (a choice the character makes because of it).",
      {ex:"Nadia moved to the city. And then she found a job in a café. And then she met an old man who came in every day. And then winter came. And then he stopped coming. And then she went to visit him.", label:"Before: “and then”"},
      {ex:"Nadia needed a job by the end of the month, **so** she took the early shift nobody wanted at a café. **But** the only customer at 6 a.m. was an old man who complained about everything. **So** she learned to make his tea exactly right, to keep him quiet. **But** in January he stopped coming. **So** she found his address on an old receipt, and after her shift she knocked on his door.", label:"After: “but” and “so”"},
      "In the second version every event causes the next one. Nadia also *does* things: she chooses the early shift, learns the tea, finds the address. A character who makes choices drives the plot. A character who only lets things happen to them is harder to follow.",
      {tip:"Test your plot outline by reading it aloud with *but* and *so* between the events. Where only *and then* fits, ask: why does this happen? What does the character choose?"}
    ]},
    {h:"Wants, obstacles, stakes", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. For each character, write one outside obstacle, one inside obstacle and the stakes: what happens if they fail.",
      {ol:["Selin wants to sing at her cousin’s wedding next week.","Mr. Lungu wants to keep his small repair shop open on a street of new phone stores.","Pita wants to find the owner of a dog that followed him home."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**Selin:** Outside: the bride’s mother has already asked a professional singer. Inside: Selin hasn’t sung in public since her voice broke at school. Stakes: if she doesn’t sing, she breaks a promise she made to her cousin when they were children.","**Mr. Lungu:** Outside: the landlord will double the rent in June. Inside: he won’t ask his daughter for help, because she told him to close years ago. Stakes: the store is the last place where he still feels useful.","**Pita:** Outside: the dog has no tag, and the shelter is closed for the holiday. Inside: Pita already wants to keep the dog. Stakes: if he finds the owner, he loses the first friend he has made in this town."]},
      "Your answers will be different. Check that each inside obstacle belongs to the character’s own mind, and that each set of stakes matters to that character, not only to the world."
    ]},
    {h:"Story shapes from many traditions", body:[
      "The rising line is one shape. Storytellers around the world have used many others, and you can borrow them.",
      {h:"Trickster tales"},
      "In a **[[trickster-tale|trickster tale]]**, a small or weak character beats a stronger one by being clever. Anansi the spider comes from the stories of the Akan peoples of Ghana, and his tales traveled to the Caribbean and the Americas. The mouse-deer Kancil plays the same role in tales from Malaysia and Indonesia, and a clever hare does in many tales from eastern and southern Africa. The want is often simple (food, water, escape), and the turning point is a trick.",
      {h:"Frame stories"},
      "A **[[frame-story|frame story]]** is a story that holds other stories inside it. In *One Thousand and One Nights*, Shahrazad tells a king a story every night and stops at dawn, so he keeps her alive to hear the end. Her want and her stakes are in the frame. The *Panchatantra*, an old collection of animal fables from India, sets its stories inside the frame of a teacher teaching three princes.",
      {fig:'<svg viewBox="0 0 340 228"><rect class="d-gold" x="6" y="6" width="328" height="216" rx="10" stroke-width="2"/><text x="170" y="28" text-anchor="middle" font-weight="bold">The frame</text><text class="s" x="170" y="46" text-anchor="middle">a storyteller with a want and stakes</text><rect class="d-panel" x="26" y="60" width="288" height="146" rx="8" stroke-width="2"/><text x="170" y="82" text-anchor="middle" font-weight="bold">A story told inside it</text><text class="s" x="170" y="100" text-anchor="middle">its own characters, wants and turns</text><rect class="d-sage" x="56" y="116" width="228" height="74" rx="8" stroke-width="2"/><text x="170" y="144" text-anchor="middle" font-weight="bold">A story inside</text><text x="170" y="164" text-anchor="middle" font-weight="bold">that story</text><text class="s" x="170" y="181" text-anchor="middle">and so on</text></svg>', alt:"Three boxes, one inside another. The outer box is the frame: a storyteller with a want and stakes. Inside it is a story told inside the frame, with its own characters, wants and turns. Inside that is a story inside that story, and so on.", cap:"A frame story. The outer story gives the inner stories a reason to be told."},
      {h:"Patterns of three"},
      "Many European folk tales repeat an event three times with a change: three brothers set out, and only the third succeeds; a character tries the door three times. The repetition builds rhythm, and the change on the third try is the turn.",
      {h:"A quiet turn"},
      "Many short stories end not with a victory but with a change in understanding. In Chekhov’s “The Lady with the Dog,” two lovers end the story knowing that the hardest part is only beginning. Nothing is solved, but the characters, and the reader, see their situation differently.",
      {key:"Whatever the shape, the reader follows someone who wants something, and waits to see what changes."}
    ]},
    {h:"Outline a plot", body:[
      {h:"Your turn 2"},
      "Now plan a whole story in the lab, one line per step. You will not write the story yet. The outline tool shows each step as one paragraph, so you can move them around.",
      {lab:"write", tool:"outline", task:"w1u13-l2-s2", words:[80,200], textLabel:"Your brief", t:"Your turn 2: a five-step plot",
       prompt:"Write a five-step plot outline for a short story, with one short paragraph for each step: the want, a first try, things get worse, the turning point, the change. Join the steps with “but” and “so.”",
       text:"**A five-step plot.**\n\nUse one of the characters from Your turn 1 (Selin, Mr. Lungu or Pita), or your own.\n\nWrite five short paragraphs, one for each step:\n\n1. **Want:** say who wants what, and what the stakes are.\n2. **First try:** say what the character does, and what goes wrong (**but**…).\n3. **Worse:** say what they try next (**so**…), and how it gets harder (**but**…).\n4. **Turning point:** say what choice they make that can’t be undone, or what they learn.\n5. **Change:** say what is different at the end.\n\nOne to three sentences per step is enough.",
       rubric:["The want and the stakes are clear in step 1","Each step is caused by the step before it (“but” or “so”), not joined by “and then”","There is an outside obstacle and an inside one","The turning point is a choice the character makes, or something they learn","The last step shows a change"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Want: Selin wants to sing at her cousin Derya’s wedding on Saturday. As children they promised to sing for each other’s weddings.\n\n2. First try: She asks the bride’s mother, **but** the mother has already booked a professional singer.\n\n3. Worse: **So** Selin practices anyway and asks the singer to share one song. **But** at the rehearsal her voice cracks on the high note, the same note that broke at school, and she hides in the kitchen.\n\n4. Turning point: Derya finds her there. Selin can say she is sick and go home, or sing the song in a lower key, in front of everyone, without the high note. She chooses the lower key.\n\n5. Change: At the wedding she sings it low and plain. It is not perfect. Derya cries anyway, and Selin realizes the promise was never about the high note.", label:"A model outline"},
      {list:["**Step 1** gives the want and the stakes (a childhood promise) with a deadline.","**Each step causes the next:** a closed door leads to a new try, and the new try leads to a worse failure.","**Outside and inside obstacles:** the outside one is the booked singer, and the inside one is Selin’s old fear.","**The turning point is a choice** between two real options, and it costs her something.","**The change** is in Selin’s understanding, not only in the events."]}
    ]},
    {h:"Put a tale in order", body:[
      {h:"Your turn 3"},
      "Here is a short trickster tale, invented for this lesson. Its six events are out of order. On paper, put them in order (write the letters). Then mark the **want**, the **obstacle** and the **turning point**.",
      {ol:["(A) Sparrow tells Buffalo she heard a bigger buffalo boasting at the far river that nobody could beat him. Buffalo storms off to find him.","(B) In the dry season, the only water left is a small pool, and Buffalo guards it day and night.","(C) Sparrow drinks, then calls all the small animals of the plain to drink before Buffalo comes back.","(D) Sparrow is thirsty and asks politely for one sip. Buffalo laughs and says the pool is his.","(E) Sparrow notices that Buffalo talks all day about how strong he is.","(F) Sparrow creeps in at night, but Buffalo sleeps with one eye open and chases her into the thorns."]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**The order: B, D, F, E, A, C.**",
      {list:["**B** sets the scene and the outside obstacle: there is one pool, and Buffalo guards it.","**D** gives the want (one sip) and the first try, which fails.","**F** is the second try, and things get worse: she is chased into the thorns.","**E** is what Sparrow learns: Buffalo’s pride is his weakness.","**A** is the turning point: the trick that uses his pride against him.","**C** is the change: Sparrow drinks, and so do all the small animals. In many trickster tales, the clever one shares what was taken from the strong."]},
      "If you put E earlier, that can work too, as long as Sparrow notices it before she uses it. The causes still hold."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Events joined by “and then”","Events joined by causes: “but” (a new obstacle) and “so” (a choice)"],["The character gets what they want on the first try","Let the first try fail or half-work, so pressure rises"],["Stakes that are huge but distant (“the world will end”)","Stakes that matter to this character (“she breaks a promise”)"],["A problem solved by luck or by someone else at the end","Let the turning point come from the character’s own choice"],["Thinking conflict must mean violence","Quiet conflict counts: a want, and something hard in the way"],["Only one possible story shape","Try a frame, a trickster turn, a pattern of three or a quiet turn"]]}
    ]},
    {h:"Key words", body:[{terms:["story-conflict","inner-conflict","story-stakes","turning-point","trickster-tale","frame-story"]}]}
   ],
   try:[
    {id:"w1u13-l2-x1", after:0, type:"mcq", q:"Which situation has conflict in the fiction sense?", options:[
      {t:"A quiet woman sits alone in a calm garden on a sunny afternoon.", why:"It is a peaceful picture, but nobody wants anything, so there is nothing in the way."},
      {t:"A man wants to tell his mother he is leaving the family farm, but every time he starts, she talks about his late father.", ok:true, why:"There is no shouting and no fight, but there is a clear want and an obstacle, outside (her talk) and probably inside (his guilt)."},
      {t:"Two armies are described in great detail: their weapons, their colors, their flags, their horses and the songs they sing at night.", why:"Armies suggest a war, but description alone has no character who wants something."},
      {t:"A girl has a birthday party, and everything goes as planned.", why:"A want that is met at once, with nothing in the way, gives the story nowhere to go."}]},
    {id:"w1u13-l2-x2", after:0, type:"sort", q:"Leilani wants to open a small food truck. Sort each obstacle.", buckets:["Outside obstacle","Inside obstacle"], items:[
      {t:"The city needs a permit that takes six months.", b:0, why:"This is a rule from outside her."},
      {t:"She believes nobody will pay for her grandmother’s recipes.", b:1, why:"This is a belief in her own mind."},
      {t:"Her business partner wants to sell burgers instead.", b:0, why:"This is another person with a different want."},
      {t:"She is ashamed to tell her family she left her office job.", b:1, why:"This is a feeling that holds her back from inside."},
      {t:"The only truck she can afford needs a new engine.", b:0, why:"Money and a broken machine come from outside her."}]},
    {id:"w1u13-l2-x3", after:1, type:"mcq", q:"Which version gives the clearest stakes?", options:[
      {t:"Omar wants to fix the old radio in the garage on Sunday afternoon.", why:"It gives a want, but nothing tells us what happens if he fails."},
      {t:"Omar wants to fix the radio, which is very old, has a cracked case and a broken dial, and needs parts that nobody in town sells anymore.", why:"This adds difficulty (an obstacle), not stakes. We still don’t know why it matters."},
      {t:"Omar wants to fix the radio before his father’s ninetieth birthday on Sunday: it played the news of Omar’s birth.", ok:true, why:"It gives a deadline and a reason it matters to Omar. If he fails, he misses a chance to give his father something that can’t be replaced."},
      {t:"Omar wants to fix the radio because radios are important objects in many homes.", why:"It is a general fact, not something that matters to Omar personally."}]},
    {id:"w1u13-l2-x4", after:2, type:"order", q:"Put the steps of this plot in the usual order.", items:[
      {t:"Ana wants to win the town’s bread contest, which her late mother won twice.", why:"The want and the stakes come first."},
      {t:"Her first loaf burns, because she uses her mother’s old oven settings.", why:"A first try fails."},
      {t:"She tries a modern recipe, but the judges taste it and look bored.", why:"This is a second try, and things get worse."},
      {t:"On the final morning she must choose: the safe modern loaf, or her mother’s recipe, done her own way.", why:"This is the turning point: a choice she can’t undo."},
      {t:"She loses the contest, but an old judge asks her for the recipe.", why:"This is the change: a new kind of win."}]},
    {id:"w1u13-l2-x5", after:3, type:"mcq", q:"Which outline is a chain of causes, not a list of events?", options:[
      {t:"Kofi missed his train, and then he waited at the station, and then he met a woman with a cello.", why:"The events are joined by “and then.” Nothing causes the next thing, and Kofi makes no choices."},
      {t:"Kofi missed his train, so he took the night bus. But the bus broke down by a farm, so he knocked on the only lit window.", ok:true, why:"Each event leads to the next with “so” and “but,” and Kofi keeps making choices."},
      {t:"Kofi missed his train. It was raining. The station was cold. He was tired.", why:"It is a set of facts, not a chain. Nothing moves the story forward."},
      {t:"Kofi missed his train, which was unusual, because he was normally very punctual and always left home twenty minutes early, even on Sundays.", why:"It gives background about Kofi. It explains, but nothing happens next."}]},
    {id:"w1u13-l2-x6", after:6, type:"match", q:"Match each story shape with what it does.", pairs:[
      ["Trickster tale","A small, clever character beats a stronger one","Anansi, Kancil and the hare all win by wit."],
      ["Frame story","An outer story gives inner stories a reason to be told","Shahrazad tells stories to stay alive."],
      ["Pattern of three","An event repeats, and the third time is different","Examples are the third brother and the third knock on the door."],
      ["Quiet turn","The story ends with a change in understanding","Nothing is solved, but the characters see differently."]]},
    {id:"w1u13-l2-x7", after:6, type:"mcq", q:"In *One Thousand and One Nights*, where are Shahrazad’s want and stakes?", options:[
      {t:"Inside each of the stories she tells", why:"The inner stories have their own characters. Shahrazad’s own situation is outside them."},
      {t:"Only in the very last story of the collection", why:"Her situation is there from the start. It is the reason every story is told."},
      {t:"Nowhere; frame stories have no conflict", why:"The frame has strong conflict: she must keep the king listening."},
      {t:"In the frame: she must keep the king listening, or die", ok:true, why:"The frame holds her want (to live) and the stakes (her life), so every inner story matters."}]},
    {id:"w1u13-l2-x8", after:2, type:"mcq", q:"Which moment is the best turning point for a story about a nurse, Mei, who wants to leave her hospital job?", options:[
      {t:"Mei must choose: sign the job abroad, or stay with a patient who needs her.", ok:true, why:"It is a choice between two things she wants, with a cost either way, and she can’t undo it."},
      {t:"Mei wins a lottery, so the problem is solved for her.", why:"Luck from outside takes the choice away from her. Readers feel cheated."},
      {t:"Mei walks to work on a rainy Tuesday morning, as she has for twelve years.", why:"This is an ordinary moment, with no choice in it."},
      {t:"Mei remembers her first day at the hospital, many years ago.", why:"A memory can help, but by itself it is not a choice or a new understanding."}]}
   ],
   apply:{intro:"Use this lesson in your reading and writing this week. You can do it at any time and come back to the lesson later.",
     tasks:[
      {t:"Map one story you love", how:["Choose a film, a folk tale, a story from your family or a book.","Write the want, the main outside obstacle, the inside obstacle, the stakes and the turning point, one line each.","Was the shape a rising line, a frame, a pattern of three, a trick or a quiet turn?"]},
      {t:"Find a tale from another tradition", how:["Find a folk tale from a tradition you don’t know well, from a library or a trustworthy collection.","Retell it to yourself in five steps: the want, a first try, things getting worse, the turning point and the change.","Note one thing it does that stories from your own tradition don’t."]},
      {t:"Reflect", how:["Which was harder: the inside obstacle or the stakes?","Did any of your plot steps still need “and then”? What choice could replace it?"]}
     ],
     proof:"A five-step plot outline in the Writing Lab, and notes mapping one story you know."},
   read:[
    {book:"ecw", where:"Fiction, Chapter 2 “Plotting”", note:"How events connect into a plot. Its example stories are used with permission, so read them on the book’s site."},
    {book:"purdueowl", where:"“Creative Writing” (Subject-Specific Writing)", note:"Optional. Short pages on fiction and other creative writing."}
   ]
  },
  /* ===================== LESSON 3 · Point of view and setting ===================== */
  {id:"w1u13-l3", title:"Point of view and setting: whose eyes?", minutes:70,
   hook:{q:"Which kind of narrator can tell readers what every person in a room is thinking?", options:["A narrator outside the story who can go into any character’s mind","A character telling their own story as “I”","A narrator who follows one character closely, using “she” or “he”"], answer:0,
     reveal:"**The narrator who can go into any mind.** An “I” narrator knows only their own thoughts, and can only guess at other people’s. A narrator who follows one character closely knows that one character’s mind. Only a narrator who stands above the whole story can move between minds. Each choice gives the reader something and takes something away. This lesson shows how to choose, and how the same choice shapes what your characters notice about the place around them."},
   goals:["Name the main points of view in fiction: first person, close third person and omniscient","Stay in one character’s head, and change point of view only on purpose","Use what a narrator does and doesn’t know, including an unreliable narrator","Show a setting through the senses and wants of the point-of-view character"],
   learn:[
    {h:"Who tells the story, and from how close?", body:[
      {lead:"Every story is told from somewhere. The **[[point-of-view|point of view]]** is the position the story is told from: whose eyes, whose mind, and how close."},
      "The narrator is the voice telling the story. It is not the same as the author. A gentle author can write a cruel narrator, and a young author can write a narrator of eighty.",
      {table:[["Point of view","Pronoun","What the reader gets"],["First person","I, we","One character’s voice and mind, from the inside"],["Close third person","she, he, they","One character’s mind, with a little distance"],["Omniscient","she, he, they","Any mind, and a narrator who can comment"],["Second person","you","The reader placed inside the story; rare, and usually short"]]},
      {fig:'<svg viewBox="0 0 340 292"><rect class="d-panel" x="6" y="6" width="328" height="86" rx="10" stroke-width="2"/><circle class="d-lup" cx="58" cy="36" r="14" stroke-width="2"/><path class="d-lup" d="M36 82 Q58 52 80 82 Z" stroke-width="2"/><ellipse class="d-gold" cx="58" cy="36" rx="9" ry="5" stroke-width="2"/><circle class="d-inkf" cx="58" cy="36" r="2.5"/><text x="112" y="40" font-weight="bold">First person</text><text class="s" x="112" y="60">inside one character: “I”</text><rect class="d-panel" x="6" y="102" width="328" height="86" rx="10" stroke-width="2"/><circle class="d-lup" cx="70" cy="132" r="14" stroke-width="2"/><path class="d-lup" d="M48 178 Q70 148 92 178 Z" stroke-width="2"/><ellipse class="d-gold" cx="34" cy="126" rx="9" ry="5" stroke-width="2"/><circle class="d-inkf" cx="37" cy="126" r="2.5"/><text x="112" y="136" font-weight="bold">Close third person</text><text class="s" x="112" y="156">just behind one character</text><rect class="d-panel" x="6" y="198" width="328" height="88" rx="10" stroke-width="2"/><ellipse class="d-gold" cx="60" cy="214" rx="9" ry="5" stroke-width="2"/><circle class="d-inkf" cx="60" cy="216" r="2.5"/><circle class="d-lup" cx="30" cy="246" r="9" stroke-width="2"/><path class="d-lup" d="M16 278 Q30 258 44 278 Z" stroke-width="2"/><circle class="d-sage" cx="60" cy="246" r="9" stroke-width="2"/><path class="d-sage" d="M46 278 Q60 258 74 278 Z" stroke-width="2"/><circle class="d-soft" cx="90" cy="246" r="9" stroke-width="2"/><path class="d-soft" d="M76 278 Q90 258 104 278 Z" stroke-width="2"/><text x="122" y="234" font-weight="bold">Omniscient</text><text class="s" x="122" y="254">above everyone; any mind</text></svg>', alt:"Three panels. First person: an eye drawn inside one character’s head, labeled inside one character, I. Close third person: an eye just behind one character’s head, labeled just behind one character. Omniscient: an eye above three characters, labeled above everyone, any mind.", cap:"Three common points of view, from closest to farthest."},
      "Much short fiction today uses first person or close third person. Both keep the reader near one character’s want, which makes them easy to follow in a short story."
    ]},
    {h:"One moment, three ways", body:[
      "Here is the same moment from three points of view. Jun has decided to take a job in another country. He hasn’t told his family yet.",
      {ex:"I put the letter on the table between the rice and the fish. Mom didn’t look at it. She asked if I wanted more soup, and I said yes, though I didn’t.", label:"First person (Jun)"},
      {ex:"Jun put the letter on the table between the rice and the fish. His mother didn’t look at it. She asked if he wanted more soup. He said yes, though he didn’t. *She knows*, he thought.", label:"Close third person (Jun)"},
      {ex:"Jun put the letter on the table between the rice and the fish. His mother saw it at once and decided not to see it; she had known for a week. Across the table, his sister was already counting the days until he left, and hating herself for it.", label:"Omniscient"},
      "In first person, we hear Jun’s own voice and share his guesses. In close third, we stay with Jun, so his mother’s silence is a mystery to us too. In the omniscient version, we know more than Jun does: his mother already knows, and his sister is struggling. Each version makes a different story."
    ]},
    {h:"Stay in one head", body:[
      "In first person and close third, the reader is inside one mind. If the story suddenly jumps into another character’s thoughts in the middle of a scene, the reader loses their place. Writers call this **[[head-hopping|head-hopping]]**.",
      {ex:"Priya walked into the interview room, hoping her hands weren’t shaking. The manager thought she looked too young for the job. Priya noticed the empty chair by the window. The assistant wondered if he had locked his car.", label:"Before: head-hopping"},
      {ex:"Priya walked into the interview room, hoping her hands weren’t shaking. The manager looked at her, then at her papers, then at her again, a little too long. Priya noticed the empty chair by the window and wondered who else was supposed to be there.", label:"After: one head (Priya)"},
      "In the second version we still learn something about the manager. Priya **sees** his long look and can guess what it means. We stay in her head and get the information through her eyes.",
      "Changing point of view is not a mistake in itself. Many novels move between characters. The common rule is to change only at a clear break: a new section, a new chapter, or a blank line. An omniscient narrator can move between minds within a scene, but it works best with a steady narrator’s voice that guides the reader."
    ]},
    {h:"What the narrator knows", body:[
      "A first-person or close-third narrator only knows what that character knows. That limit is useful. It keeps secrets from the reader in a natural way, and it lets the reader notice things the character misses.",
      "An **[[unreliable-narrator|unreliable narrator]]** is a narrator the reader can’t fully trust. They may lie, forget, or misunderstand their own story. The fun is in the gap between what the narrator says and what the reader sees.",
      {ex:"I am not a jealous person. I only looked at her phone because the screen lit up. Twice. And the second time, it was practically in my hand.", label:"An unreliable narrator"},
      "The narrator says one thing; the actions say another. The reader enjoys catching the gap.",
      {h:"Past or present?"},
      "Most fiction is written in the past tense (“she opened the door”), but the present tense (“she opens the door”) is also common, especially in short fiction. Neither is more correct. Choose one, and stay in it, unless you move in time on purpose, for example into a memory. The Codex entry {{tense-and-time-english|Tense and time in English}} explains how English tenses work."
    ]},
    {h:"Stay with one character", body:[
      {h:"Your turn 1"},
      "On paper or in a notes app, rewrite this paragraph in close third person from **Rafael’s** point of view only. Keep the events. Where the paragraph tells us another character’s thoughts, show something Rafael can see or hear instead.",
      {ex:"Rafael carried the cake into the kitchen. His aunt thought the icing was too sweet, but she smiled. His cousin Lucía was angry that nobody had asked her to bake. Rafael set the cake down and waited for someone to say something.", label:"Head-hopping paragraph"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Rafael carried the cake into the kitchen. His aunt tasted a little of the icing on her finger and smiled, but she reached for her water glass. By the sink, his cousin Lucía kept washing the same bowl and didn’t turn around. Rafael set the cake down and waited for someone to say something.", label:"A model rewrite"},
      {list:["**The aunt:** we don’t read her thought, but Rafael sees her reach for water after the smile. Readers can guess the icing is too sweet.","**Lucía:** we don’t read her anger, but Rafael sees her wash the same bowl with her back to him.","**The last line** stays in Rafael’s experience: waiting, not knowing. That not-knowing is part of the scene now."]},
      "Check your version: does every sentence describe something Rafael could see, hear, think or feel?"
    ]},
    {h:"Setting through a character’s eyes", body:[
      "The **[[story-setting|setting]]** is where and when a story happens: the place, the time, the weather, and the social world around the characters. A weak setting is a list of furniture. A strong setting is filtered through the point-of-view character. It shows what **they** notice, because of who they are and what they want.",
      {ex:"The station was large and old. It had a high glass roof, many platforms, a café, a newsstand, benches and a big clock. There were many people.", label:"Before: a list"},
      {ex:"Under the glass roof, the big clock said 6:52. Eight minutes. Aroha checked the board for platform 4, then looked again at the café, where a man in a gray coat was paying for two coffees. Two. She pulled her scarf up over her chin and walked the long way around.", label:"After: through Aroha’s eyes"},
      "The second version has fewer details, but each one does work. The clock gives a deadline. The two coffees worry Aroha, and they make the reader ask why. The setting becomes part of the conflict.",
      {list:["**Choose details the character would notice.** A chef walking into a restaurant notices different things from a child or a cleaner.","**Use more than sight.** Sounds, smells, temperature and touch make a place feel real. Unit 3 practiced {{precise-concrete-words|concrete words}}.","**Let the setting push on the want.** Rain, a crowd, a closed border, a power cut: a setting can be an obstacle."]},
      {h:"Two public-domain models"},
      "In Kate Chopin’s “The Story of an Hour” (1894), a woman has just heard that her husband is dead. She sits alone by an open window and sees and hears the signs of spring outside: the tops of trees moving, rain in the air, birds, a man selling goods in the street. The world outside the window mirrors the new feeling rising in her. In Virginia Woolf’s “Kew Gardens” (1919), the story keeps returning to one flower bed in Kew Gardens, a large garden in London, on a hot July day. People pass and their talk drifts in and out, and the flower bed itself is the center of the story. Both stories are free to read: the links are in this lesson’s Read tab.",
      {tip:"Places are ordinary to the people who live there. Avoid words that turn a place into a postcard for outsiders, such as *exotic*. Write a market in Accra, Oaxaca or Hanoi the way a local character would see it on a busy Tuesday."}
    ]},
    {h:"One place, two characters", body:[
      {h:"Your turn 2"},
      "Now write the same place twice in the lab, through two different characters.",
      {lab:"write", tool:"draft", task:"w1u13-l3-s2", words:[150,260], textLabel:"Your brief", t:"Your turn 2: one place, two pairs of eyes",
       prompt:"Describe the same place twice, in two short paragraphs, each in close third person from a different character’s point of view. Let each character notice different details, because of who they are and what they want.",
       text:"**One place, two pairs of eyes.**\n\nChoose one place: a night market, a hospital waiting room at 3 a.m., a ferry in fog, or a school gym on exam day.\n\nChoose two characters who are there for different reasons. For example, at a night market: a seller who needs to make rent tonight, and a teenager waiting secretly to meet someone.\n\n**Your job:** write one paragraph for each character, in close third person (“she,” “he,” “they”). Each paragraph should be 75 to 130 words.\n\n- Stay inside one head per paragraph.\n- Use at least two senses in each.\n- Choose details that show what each character wants or fears.",
       rubric:["Each paragraph stays inside one character’s head","Each paragraph uses at least two senses","The details each character notices show what they want or fear","A reader can tell it is the same place both times","I didn’t list the setting like furniture"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Mrs. Banerjee heard the generator cough twice before the lights on her stall steadied. Smoke from the corn seller drifted across her silk scarves, and she moved the blue one, the most expensive, to the back, where the smoke couldn’t reach it. Eleven scarves sold so far. She needed nine more to make the rent, and the crowd was thinning toward the food stalls, where the music was loud and the food was cheap. She straightened the green scarves, which looked dull under the yellow bulbs, and smiled at a couple who didn’t stop. Her feet ached in her good shoes. Nine more.\n\nArjun stood by the food stalls with his hands in his pockets, close to the music, so nobody would hear his phone if it rang. The smell of frying onions made him hungry, but he had spent his money on the bus, and only a few coins were left for the ride home. Every girl in a yellow jacket made his heart jump. The speaker beside him thumped in his chest. He checked the time again: 9:40. Ten minutes late was nothing. Twenty would mean something. Across the lane, an old woman was folding scarves as if they were made of glass.", label:"A model (two characters at a night market, about 100 words each)"},
      {list:["**Mrs. Banerjee notices** the generator, the smoke on her scarves, the crowd moving away, her aching feet. Every detail connects to selling.","**Arjun notices** the music, because it would cover his phone; the food, because he is hungry and broke; and yellow jackets and the time, because he is waiting for someone.","**The same place:** the food stalls and the music appear in both. Arjun even sees Mrs. Banerjee, from the outside.","**No head-hopping:** each paragraph stays with one person."]}
    ]},
    {h:"Mark what the narrator can’t know", body:[
      {h:"Your turn 3"},
      "Read this close-third passage aloud. It follows **Chidi**. On paper, mark every detail Chidi could not know. Then decide: cut it, or turn it into something Chidi can see or hear.",
      {ex:"Chidi waited at the clinic window. Behind him, a woman with a baby was worried about the cost. The receptionist, who had slept badly, typed his name slowly. Chidi watched the clock above her head. Somewhere in the back, a doctor was deciding to go home early.", label:"Chidi at the clinic"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {list:["**“was worried about the cost”**: Chidi can’t read her mind. Show it: “Behind him, a woman with a baby was counting coins into her palm.”","**“who had slept badly”**: he can’t know that. Show it: “The receptionist rubbed her eyes and typed his name slowly.”","**“a doctor was deciding to go home early”**: Chidi can’t see the back room. Cut it, or let him hear it: “Somewhere in the back, a door banged and someone laughed.”"]},
      "“Chidi watched the clock above her head” is fine: he can see it. Reading aloud helps here, because each leak sounds like the camera suddenly jumping away from Chidi."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Jumping into another character’s thoughts mid-scene","Show what your point-of-view character sees or hears, or change point of view at a break"],["A close-third narrator who knows things the character can’t","Keep to what the character can see, hear, remember or guess"],["Moving between past and present tense by accident","Choose one tense and stay in it, unless you move in time on purpose"],["Setting as a list of objects","A few details the character would notice, from more than one sense"],["Setting that has no effect on the story","Let the place press on the want: a deadline, a crowd, the weather"],["Describing someone else’s home place as “exotic”","Write it the way a local character would see an ordinary day there"]]}
    ]},
    {h:"Key words", body:[{terms:["point-of-view","first-person-narrator","close-third-person","omniscient-narrator","head-hopping","unreliable-narrator","story-setting"]}]}
   ],
   try:[
    {id:"w1u13-l3-x1", after:0, type:"match", q:"Match each opening line with its point of view.", pairs:[
      ["I never meant to keep the dog.","First person","The narrator is a character speaking as “I.”"],
      ["She never meant to keep the dog, and she told herself so every morning.","Close third person","It uses “she,” and we are inside her mind only."],
      ["She never meant to keep the dog; the dog, for its part, had chosen her long before.","Omniscient","The narrator moves into the dog’s mind too, and comments."],
      ["You never meant to keep the dog.","Second person","“You” places the reader inside the story."]]},
    {id:"w1u13-l3-x2", after:1, type:"mcq", q:"In the close-third version of Jun’s dinner, why don’t readers learn that his mother already knows?", options:[
      {t:"Because close third person isn’t allowed to include other characters", why:"Other characters appear; we just see them from the outside, through Jun."},
      {t:"Because the writer forgot to include it", why:"Leaving it out is a choice that comes from the point of view."},
      {t:"Because the story stays in Jun’s mind, and Jun doesn’t know it yet", ok:true, why:"Close third person limits us to what Jun can see, hear and think. His mother’s secret stays a mystery to him and to us."},
      {t:"Because mothers in stories never show what they know", why:"Nothing like this is a rule. It is about whose mind we are in."}]},
    {id:"w1u13-l3-x3", after:2, type:"spot", q:"This scene is in close third person, following Sofía. Tap the sentences that jump into another character’s head.", ask:"head-hops", parts:[
      {t:"Sofía knocked twice on her neighbor’s door.", flag:false, why:"It is an action Sofía does, so we are with her."},
      " ",
      {t:"Mr. Haddad, inside, decided to pretend he wasn’t home.", flag:true, why:"Sofía can’t know what he decides. She could hear the TV go quiet instead."},
      " ",
      {t:"She heard the TV go quiet.", flag:false, why:"It is something Sofía hears. It suggests what he is doing, without leaving her head."},
      " ",
      {t:"She looked at the package in her hands.", flag:false, why:"It is an action Sofía does, so we stay with her."},
      " ",
      {t:"Mr. Haddad felt guilty about last week’s argument.", flag:true, why:"It gives his feelings from inside him. Sofía can only guess at them."}]},
    {id:"w1u13-l3-x4", after:3, type:"mcq", q:"A first-person narrator says: “I’m very relaxed about money. I only checked my bank balance six times today because the app was slow.” What is the writer doing?", options:[
      {t:"Making a mistake, because first-person narrators must always tell readers the truth", why:"Narrators don’t have to be honest. A gap like this is a common, deliberate technique."},
      {t:"Creating an unreliable narrator: the actions contradict what the narrator says", ok:true, why:"The reader sees what the narrator doesn’t admit, and enjoys catching the gap."},
      {t:"Switching to an omniscient point of view", why:"We are still inside one “I.” Nothing moves to another mind."},
      {t:"Showing that the narrator is good with technology", why:"The app is only an excuse. The point is the gap between “relaxed” and checking six times."}]},
    {id:"w1u13-l3-x5", after:3, type:"mcq", q:"Hana writes her story in the present tense: “She opens the door. The room is cold.” Her friend says fiction must be in the past tense. Who is right?", options:[
      {t:"Her friend: present tense is incorrect in fiction", why:"Present tense is common in fiction, especially short fiction."},
      {t:"Her friend: present tense is only for poems, plays and film scripts", why:"Many stories and novels use present tense."},
      {t:"Hana, but only if she also writes in second person", why:"Tense and point of view are separate choices."},
      {t:"Hana: both tenses are fine, as long as she stays consistent", ok:true, why:"Past tense is more common, but present tense is not wrong. What matters is not to switch by accident."}]},
    {id:"w1u13-l3-x6", after:6, type:"mcq", q:"Nikolai, a firefighter, walks into a friend’s new apartment. In close third person, which detail fits his point of view best?", options:[
      {t:"He noticed the extension cord running under the rug, and the space heater beside the curtains.", ok:true, why:"A firefighter would notice fire risks. The detail shows who he is and may build tension."},
      {t:"The apartment had two bedrooms, a kitchen, a bathroom, a living room with a large sofa, and a small balcony with a view of the park.", why:"It is a list anyone could write. It says nothing about Nikolai."},
      {t:"His friend secretly hoped Nikolai would like the curtains.", why:"That is the friend’s thought, so it leaves Nikolai’s head."},
      {t:"The building had been built in 1962 by a famous architect.", why:"It is background that Nikolai probably doesn’t know or notice, and it reads like a guidebook."}]},
    {id:"w1u13-l3-x7", after:6, type:"sort", q:"A close-third story follows Thandi, who is late for her sister’s wedding. Sort each setting detail.", buckets:["Does work in the story","Only decoration"], items:[
      {t:"Every traffic light on Main Street turned red as she reached it.", b:0, why:"The setting pushes against her want: to arrive on time."},
      {t:"The street had many stores, some red and some white.", b:1, why:"It is a list with no link to Thandi or to her lateness."},
      {t:"From the church steps she heard the organ start.", b:0, why:"It is a sound that tells her, and us, that she is too late."},
      {t:"The town was founded in the eighteenth century.", b:1, why:"It is a fact for a guidebook, not something a sister running late would notice."},
      {t:"Her new shoes rubbed a blister with every running step.", b:0, why:"It adds touch, and another obstacle."}]},
    {id:"w1u13-l3-x8", after:2, type:"mcq", q:"Yusuf’s novel follows two sisters, one chapter each, in close third person. Is this head-hopping?", options:[
      {t:"Yes: a novel must stay with one character from start to finish", why:"Many novels move between characters. The question is where the change happens."},
      {t:"Yes: close third person can only be used for one character", why:"Close third can follow different characters in different sections."},
      {t:"No: he changes point of view at a clear break, so readers always know whose head they are in", ok:true, why:"Changing at a chapter or section break is a normal technique. Head-hopping means jumping mid-scene."},
      {t:"No, because head-hopping is only a problem in first person", why:"Head-hopping is a problem in close third too. Yusuf avoids it by changing at breaks."}]}
   ],
   apply:{intro:"Use this lesson in your reading and writing this week. You can do it at any time and come back to the lesson later.",
     tasks:[
      {t:"Notice point of view as you read", how:["In the next story, novel or long article you read, find the point of view in the first paragraph.","Look for a moment where the writer shows another character’s feelings from the outside.","If the point of view changes, where does it change: at a break, or mid-scene?"]},
      {t:"Write a place you know, through a stranger", how:["Choose a place you pass every day: a bus stop, a store, a corner.","Write 80 to 120 words about it from the point of view of an invented character who sees it for the first time and wants something there.","Use at least two senses, and don’t name the real place if it could identify you."]},
      {t:"Reflect", how:["Which point of view feels most natural to you? Which one would you like to try?","Did your setting push on the character’s want, or was it only decoration?"]}
     ],
     proof:"Two paragraphs about one place in the Writing Lab, each from a different character’s point of view."},
   read:[
    {book:"ecw", where:"Fiction, Chapter 8 “Point of View”", note:"The main points of view and what each one does. Its example stories are used with permission, so read them on the book’s site."},
    {book:"ecw", where:"Fiction, Chapter 7 “Setting, Stillness, and Voice”", note:"Setting, slow moments and the narrator’s voice."}
   ],
   sources:[{t:"Kate Chopin, “The Story of an Hour” (1894), University of Virginia, Literature in Context", url:"https://anthology.lib.virginia.edu/work/Chopin/chopin-hour"},{t:"Virginia Woolf, “Kew Gardens” in Monday or Tuesday (1921), Project Gutenberg", url:"https://www.gutenberg.org/ebooks/29220"}]
  },
  /* ===================== LESSON 4 · Dialogue ===================== */
  {id:"w1u13-l4", title:"Dialogue that sounds real and does work", minutes:65,
   hook:{q:"Which line of dialogue sounds most like a real person speaking?", options:["“Hello, Kofi. I am very well, thank you. How are you today?”","“Kofi! You came. I didn’t think you’d—come in, come in.”","“As you know, Kofi, we have been brothers for thirty years.”"], answer:1,
     reveal:"**“Kofi! You came.”** Real people interrupt themselves, repeat words and leave sentences unfinished. The first line is too complete and too polite for a surprise visit. The third line tells Kofi something he already knows, only so the reader can hear it. Nobody talks like that. Good dialogue keeps the feel of real speech, cuts the boring parts, and gives every line a job. This lesson shows how."},
   goals:["Write dialogue that feels like speech but cuts what is dull","Use “said,” other tags and action beats so readers always know who is speaking","Punctuate dialogue in US style","Use subtext: let characters mean more than they say","Show how people from many places speak, with respect"],
   learn:[
    {h:"Dialogue is not a recording", body:[
      {lead:"Written dialogue gives the feeling of real speech. It is not a recording of it."},
      "Real conversation is full of greetings, “um,” small talk and repeated words. Copied exactly, it would bore the reader. Good dialogue keeps the rhythm of speech and cuts the rest.",
      {ex:"“Hi.”\n“Hi, how are you?”\n“Good. So, um, did you, did you hear about the store?”\n“The store? What about it?”\n“It’s closing. Yeah. Closing.”", label:"Like a recording"},
      {ex:"“Did you hear about the store?”\n“Mr. Park’s? What about it?”\n“Closing. End of the month.”\n“But he was going to give me my job back.”", label:"Dialogue"},
      "The second version skips the greetings, keeps the short spoken rhythm, and ends with a line that raises a problem. Every line of dialogue should do at least one job.",
      {list:["**Show character:** how someone speaks shows who they are.","**Raise conflict:** characters want different things, and talk shows it.","**Move the plot:** a line can bring news, a decision or a refusal.","**Give information naturally:** a character says only what they would really tell the other person."]},
      {warn:"Watch out for lines where characters tell each other what they both already know (“As you know, we have been married for ten years”). Writers sometimes call this the “as you know” problem. Find another way to give the reader the fact, or trust them to work it out."}
    ]},
    {h:"Said, tags and beats", body:[
      "A **[[dialogue-tag|dialogue tag]]** tells the reader who is speaking: *she said*, *he asked*. Many new writers believe *said* is boring and try to replace it with *exclaimed*, *chortled* or *thundered*. This is a common myth. Readers hardly notice *said* and *asked*; their eyes move straight to the words. Fancy tags pull attention away from the dialogue.",
      {table:[["Distracting","Clear"],["“Sit down,” she thundered furiously.","“Sit down,” she said."],["“Where were you?” he queried.","“Where were you?” he asked."],["“I’m fine,” she smiled.","“I’m fine.” She smiled."]]},
      "The last row shows a punctuation point too: you can’t *smile* words, so *She smiled* is a separate sentence.",
      "An **[[action-beat|action beat]]** is an action next to a line of speech. It shows who is speaking without a tag, and it can show character and feeling at the same time.",
      {ex:"“I’m not angry.” Mateo folded the letter into smaller and smaller squares.", label:"An action beat"},
      "The beat says more than *he said angrily* could: his words and his hands disagree.",
      {list:["Verbs for real ways of speaking, such as *whispered* or *shouted*, are fine when how someone speaks matters to the scene.","In a scene with two people, you don’t need a tag on every line. Once the pattern is clear, readers can follow.","Add a tag or a beat every few lines, and whenever a third person speaks.","Adverbs on tags (*said sadly*) are not forbidden, but often the line itself, or a beat, can do the job better."]},
      {fig:'<svg viewBox="0 0 340 262"><rect class="d-panel" x="40" y="6" width="294" height="72" rx="8" stroke-width="2"/><text x="52" y="32">“You’re late,” Ana said.</text><text class="s" x="52" y="56">tag: who is speaking;</text><text class="s" x="52" y="71">comma inside the quote marks</text><rect class="d-panel" x="40" y="88" width="294" height="92" rx="8" stroke-width="2"/><text x="52" y="113">Tomás dropped his bag.</text><text x="52" y="133">“The bus broke down.”</text><text class="s" x="52" y="156">beat: an action shows who</text><text class="s" x="52" y="171">is speaking, and how he feels</text><rect class="d-panel" x="40" y="190" width="294" height="66" rx="8" stroke-width="2"/><text x="52" y="215">“Again?”</text><text class="s" x="52" y="239">two speakers: no tag needed</text><path class="d-lup" d="M16 10 V252" stroke-width="4"/><text class="s" x="24" y="132" text-anchor="middle" transform="rotate(-90 24 132)">new speaker, new paragraph</text></svg>', alt:"Three short paragraphs of dialogue. First: “You’re late,” Ana said. Label: tag, who is speaking; comma inside the quote marks. Second: Tomás dropped his bag. “The bus broke down.” Label: beat, an action shows who is speaking and how he feels. Third: “Again?” Label: two speakers, no tag needed. A line down the left side says: new speaker, new paragraph.", cap:"A tag, a beat and a line with no tag. Each speaker gets a new paragraph."}
    ]},
    {h:"Punctuating dialogue in US style", body:[
      "Dialogue punctuation looks fussy, but it follows a few rules. These are the US rules. The Codex entry {{punctuation-us-uk|US and UK punctuation}} compares them with British style.",
      {list:["**A new speaker starts a new paragraph**, even for one word.","**Spoken words go inside double quotation marks:** “Like this.”","**Put a comma, not a period, before a tag**, inside the marks: “I’m late,” she said.","**Question and exclamation marks stay**, inside the marks, and the tag stays lowercase: “Are you late?” she asked.","**A tag before the words** takes a comma: She said, “I’m late.”","**A beat is its own sentence:** “I’m late.” She dropped her bag.","**An interruption** takes a dash: “I didn’t think you’d—” **Trailing off** takes an ellipsis: “Well, if you’re sure…”","**A quote inside a quote** takes single marks: “He said, ‘Call me later,’ and left.”"]},
      {ex:"‘I’m late,’ she said.", label:"British fiction often looks like this"},
      "Many British publishers use single quotation marks for dialogue. In fiction, the comma before the tag usually still goes inside the marks. (British nonfiction often puts a comma or period outside when it is not part of the quotation.) Both styles are correct in their own countries. This site uses US style; whichever you use, use it the same way throughout."
    ]},
    {h:"Subtext: what people don’t say", body:[
      "People rarely say exactly what they feel, especially about the things that matter most. They talk around them. The meaning under the words is the **[[subtext|subtext]]**.",
      {ex:"“I’m angry that you took the job in Dubai without asking me,” said Leyla.\n“I know you’re angry, but I did it for our family,” said Karim.", label:"Before: everything on the surface"},
      {ex:"“You packed the good knives,” Leyla said.\n“I’ll buy new ones there.”\n“They were my mother’s.”\nKarim took them out of the box and put them back in the drawer, one by one.", label:"After: subtext"},
      "In the second version nobody mentions the job, the anger or the family. They talk about knives. But the reader understands that Leyla feels left out of the decision, and that Karim, without a word, gives her something back. Subtext lets the reader do the work, and readers enjoy that work.",
      {tip:"If a character says exactly what the scene is about, try a version where they talk about something smaller and nearby: a dish, a coat, the weather. Let actions carry the rest."}
    ]},
    {h:"Punctuate a scene", body:[
      {h:"Your turn 1"},
      "On paper or in a notes app, write out this conversation with correct US dialogue punctuation and paragraphs. The words are all there; only the punctuation and layout are missing.",
      {ex:"is anyone sitting here asked the old man no said Ifeoma moving her bag he sat down and opened his newspaper you’re reading it upside down she said I know he said I can’t read", label:"No punctuation"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“Is anyone sitting here?” asked the old man.\n\n“No,” said Ifeoma, moving her bag.\n\nHe sat down and opened his newspaper.\n\n“You’re reading it upside down,” she said.\n\n“I know,” he said. “I can’t read.”", label:"Punctuated"},
      {list:["**The question mark** stays inside the marks, and *asked* stays lowercase.","**“No,”** takes a comma before the tag, inside the marks.","**He sat down and opened his newspaper.** This is narration, with no speech, so it can stand as its own paragraph.","**“I know,” he said. “I can’t read.”** The tag splits two full sentences, so a period follows *said*, and the second sentence starts with a capital letter.","Notice the last line. It gives the scene a turn, and it doesn’t need an adverb."]}
    ]},
    {h:"Voices from many places", body:[
      "Characters from different places, generations and backgrounds speak differently. That is part of who they are. You can show it with respect.",
      {list:["**Word choice and rhythm, not spelling.** Spelling an accent out letter by letter (“Ve vill go now, ja?”) often reads as mockery and is hard to read. Show how a person speaks through the words they choose, the length of their sentences and what they talk about.","**Every way of speaking is a real way of speaking.** A character who speaks English as a second language, or a regional or community variety of English, is not making “mistakes” for the reader to laugh at. Write their speech as carefully as anyone else’s.","**Other languages.** A character may switch between languages, as many people do. Give enough context for the reader to follow, without translating every word. Some writers put non-English words in italics; many now choose not to, so the words don’t look foreign in a character’s own mouth. Either way, be consistent.","**Silence is speech too.** A character who changes the subject, or doesn’t answer, says a lot."]},
      {h:"Summarize the dull parts"},
      "Not every conversation needs to be shown. Routine talk can be summarized in one sentence of narration: *They talked about the weather and the price of rice until the bus came.* Then switch to direct speech for the line that matters. The Articulation track looks at the same choice in spoken stories, in {{story-detail-dialogue|detail and dialogue}}."
    ]},
    {h:"Write a scene in dialogue", body:[
      {h:"Your turn 2"},
      "Now write a short scene in the lab, told mostly through dialogue.",
      {lab:"write", tool:"draft", task:"w1u13-l4-s2", words:[150,250], textLabel:"Your brief", t:"Your turn 2: a scene in dialogue",
       prompt:"Write a scene of 150 to 250 words, mostly in dialogue, between two characters. One wants something; the other won’t give it. Neither of them says directly what the scene is about.",
       text:"**A scene in dialogue.**\n\nChoose a situation, or invent your own:\n\n- A grandmother wants her grandson to stay for dinner. He wants to leave for a party.\n- Two coworkers both want the last day off before a holiday.\n- A man wants his neighbor to return a ladder she borrowed months ago. She has broken it.\n\n**Your job:** write the scene with these rules:\n\n- At least two thirds of the words are dialogue.\n- Use subtext: neither character names the real issue directly.\n- For this exercise, use only *said* or *asked*, or action beats: no other tag verbs.\n- Use at least two action beats.\n- Use US punctuation, with a new paragraph for each speaker.",
       rubric:["Most of the scene is dialogue","One character wants something and the other resists","Neither character says the real issue directly","I used only “said,” “asked” and action beats to show who speaks","At least two action beats show character or feeling","Each new speaker starts a new paragraph, with US punctuation"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“You’re not hungry?” Grandma Zofia lifted the lid, and steam filled the kitchen.\n\n“I ate at school.” Tomek pulled on one shoe.\n\n“At school they give you a sandwich. A sandwich is not dinner. A sandwich is bread with plans.”\n\n“It was a big sandwich, Babcia.”\n\n“I made pierogi. The cabbage ones, with fried onions on top.”\n\nHe stopped with the second shoe in his hand. “The ones with the burned edges?”\n\n“Only a little burned. The way your grandfather liked them. He used to say the burned ones were the cook’s mistake, so they belonged to him.”\n\n“I remember. He took them off my plate.”", label:"A model scene (179 words, about 70% dialogue)"},
      {ex:"“Every Sunday. Forty years, and he never once asked first.” She turned the gas down low. “But you’re busy. Your friends are waiting. Go, go. I’ll put some in a box for tomorrow.”\n\nHis phone buzzed in his pocket. He didn’t look at it.\n\n“Are there any burned ones left?”\n\n“There are always burned ones left.”\n\n“Then ten minutes,” he said.\n\n“Ten minutes,” she said, and put the burned ones on his plate.", label:"The model scene, continued"},
      {list:["**The want and the resistance:** she wants him to stay; he wants to go. Neither says so.","**Subtext:** the pierogi, the burned edges and the grandfather carry the real meaning: she misses her husband and is lonely, and Tomek understands. (*Babcia* is Polish for grandma.)","**Beats:** she lifts the lid, he pulls on his shoes, she turns the gas down, and he doesn’t look at his phone. Each one shows a feeling.","**“Said” is the only tag.** It appears twice, at the end, where the repeated words matter.","**The turn:** “Ten minutes” is a small change, shown, not explained. The burned ones now go on his plate, so he takes his grandfather’s place."]}
    ]},
    {h:"Listen to your dialogue", body:[
      {h:"Your turn 3"},
      "Dialogue is for the ear. Bring your Your turn 2 scene into the lab’s read-aloud tool, or read it aloud yourself.",
      {lab:"write", tool:"aloud", task:"w1u13-l4-s3", textLabel:"Your brief", t:"Your turn 3: listen to your dialogue",
       prompt:"Bring in your scene from Your turn 2 and listen to it. Mark every line that sounds stiff, too complete or too explained. Rewrite at least three of them.",
       text:"**Listen to your dialogue.**\n\nOn the empty sheet, tap **Bring in a draft** and choose **Your turn 2: a scene in dialogue** (Unit 13 · Lesson 4). Then tap **☆ Save a version**, so you can compare later. Listen once all the way through without stopping.\n\nThen listen again and mark lines where:\n\n- a character says something they both already know;\n- a sentence sounds too complete or too formal for the moment;\n- a character says exactly what they feel;\n- you can’t tell who is speaking.\n\nRewrite at least three lines. Tap **☆ Save a version** again, then **Versions** shows every word you changed.",
       rubric:["I listened to the whole scene at least twice","I marked at least three stiff or unclear lines","I rewrote at least three lines","Every line still has a clear speaker","I saved the new version"]},
      "Example fixes are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "Here are three common stiff lines and how writers often fix them.",
      {table:[["Stiff","Natural"],["“As you know, Mother, I have studied medicine for six years.”","“Six years, Mom. Six years of exams.”"],["“I do not want to go to the party because I feel nervous around new people.”","“Who else is going? Do I know anyone?”"],["“Hello, Mr. Diaz. I have come to return your ladder, which I have unfortunately broken.”","“So. About your ladder.”"]]},
      "In each fix, the line gets shorter, sounds more like a person under pressure, and leaves something for the reader to work out."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Greetings and small talk in full","Start the scene late; summarize routine talk"],["“As you know…” lines","Give the fact another way, or let the reader work it out"],["Fancy tags: retorted, exclaimed, chortled","“Said,” “asked,” or an action beat"],["A tag on every single line","Tags or beats only when the speaker could be unclear"],["Two speakers in one paragraph","A new paragraph for each new speaker"],["Accents spelled out letter by letter","Word choice, rhythm and what the character talks about"]]}
    ]},
    {h:"Key words", body:[{terms:["dialogue-tag","action-beat","subtext"]}]}
   ],
   try:[
    {id:"w1u13-l4-x1", after:0, type:"match", q:"Match each line of dialogue with the job it does best.", pairs:[
      ["“Don’t touch that. It was my father’s.”","Shows character and history","We learn about a relationship and a loss in a few words."],
      ["“The bank called. They won’t wait past Friday.”","Moves the plot","It is news that sets a deadline."],
      ["“You can have the house. I want the dog.”","Raises conflict","There are two people with two wants, and only one dog."],
      ["“Take the 14 bus; the 12 stops at the river.”","Gives useful information","It is something one character would really tell another."]]},
    {id:"w1u13-l4-x2", after:1, type:"mcq", q:"Which line follows the usual advice about dialogue tags?", options:[
      {t:"“Come here,” she whispered.", ok:true, why:"It is a plain tag, used because *how* she speaks matters here: a whisper changes the scene. Verbs for real ways of speaking, such as *whispered* or *shouted*, are fine when they add something."},
      {t:"“Come here,” she articulated imperiously.", why:"It uses a fancy verb plus an adverb, so the reader notices the tag instead of the line."},
      {t:"“Come here,” she grinned.", why:"You can’t grin words. Make it a beat: “Come here.” She grinned."},
      {t:"“Come here,” she exclaimed loudly and urgently.", why:"It puts two adverbs on a showy tag. The line itself, and perhaps a beat, can show the urgency."}]},
    {id:"w1u13-l4-x3", after:1, type:"sort", q:"Sort each line.", buckets:["Uses a tag","Uses an action beat"], items:[
      {t:"“It’s too late,” Ravi said.", b:0, why:"*Ravi said* names the speaker, so it is a tag."},
      {t:"Ravi shut the laptop. “It’s too late.”", b:1, why:"An action shows who speaks, so it is a beat."},
      {t:"“Is it?” asked Mona.", b:0, why:"*Asked Mona* is a tag."},
      {t:"Mona laughed and pulled the laptop toward her. “Is it?”", b:1, why:"Her actions show who speaks, and how she feels."}]},
    {id:"w1u13-l4-x4", after:2, type:"spot", q:"This short exchange is run together to save space; in a story, each speaker would get a new paragraph. Tap the parts with a punctuation mistake in US style.", ask:"has a punctuation mistake", parts:[
      {t:"“Where’s the key?”", flag:false, why:"This is correct: the question mark is inside the closing mark."},
      " ",
      {t:"Asked Lin.", flag:true, why:"After a question in quotes, the tag continues the sentence, so it stays lowercase: “Where’s the key?” asked Lin."},
      " ",
      {t:"“In the drawer”.", flag:true, why:"In US style, the period goes inside the closing mark: “In the drawer.”"},
      " ",
      {t:"“Which drawer,” she said.", flag:true, why:"It is a question, so it needs a question mark inside the marks: “Which drawer?” she said."},
      " ",
      {t:"He pointed. “That one.”", flag:false, why:"This is correct: a beat as its own sentence, then the line."}]},
    {id:"w1u13-l4-x5", after:3, type:"mcq", q:"Two old friends meet after a long argument. Which exchange uses subtext?", options:[
      {t:"“I was wrong, and I’m sorry I hurt you.” / “I forgive you, and I missed our friendship.”", why:"Everything is said directly. It may be true, but it leaves nothing for the reader to feel or guess."},
      {t:"“I am still very angry about our argument last year.” / “I am also still angry.”", why:"The feelings are named on the surface, and nothing is underneath."},
      {t:"“You still take two sugars?” / “Three now. Life got harder.”", ok:true, why:"They talk about coffee. Underneath, one friend remembers a small habit of the other, and the other hints at a hard year. The reader feels the distance and the warmth."},
      {t:"“As you know, we haven’t spoken for a year since our argument.”", why:"It is an “as you know” line that tells both characters what they already know."}]},
    {id:"w1u13-l4-x6", after:6, type:"mcq", q:"Sione’s character is a Samoan grandmother who speaks English as a second language. How should Sione show her voice?", options:[
      {t:"Spell her accent out, letter by letter, so readers can hear it", why:"Spelled-out accents are hard to read and often sound like mockery."},
      {t:"Make her English perfect and formal, so that no reader thinks she is making mistakes and nobody could possibly be offended by it", why:"That would erase part of who she is. Her speech should sound like her, written with care."},
      {t:"Avoid giving her any dialogue, to be safe", why:"Silencing a character is not respect. She deserves a voice in the story."},
      {t:"Show her through her word choices, rhythm, the topics she cares about, and a few Samoan words where she would use them", ok:true, why:"Her voice comes through without mockery, and the reader meets a full person."}]},
    {id:"w1u13-l4-x7", after:2, type:"mcq", q:"Where should a new paragraph start in dialogue?", options:[
      {t:"Every time a different character speaks", ok:true, why:"A new speaker means a new paragraph, even for one word. It helps readers follow who is talking."},
      {t:"After every three lines of speech", why:"Paragraphs follow the speakers, not a count."},
      {t:"Only when a dialogue tag is used", why:"Lines without tags need new paragraphs too, when the speaker changes."},
      {t:"Only at the end of the whole conversation", why:"Two speakers in one paragraph are hard to follow."}]},
    {id:"w1u13-l4-x8", after:6, type:"mcq", q:"Valentina’s scene has three pages of two characters ordering food in a restaurant before the important conversation begins. What should she try first?", options:[
      {t:"Add more fancy dialogue tags, so the ordering is more interesting", why:"Tags don’t make dull talk interesting."},
      {t:"Sum up the ordering in one sentence", ok:true, why:"Routine talk can be summarized. Direct speech is for the lines that matter."},
      {t:"Remove all the dialogue from the scene", why:"The important conversation needs to be shown."},
      {t:"Make each line of the ordering longer and more complete", why:"Longer routine talk makes the problem worse."}]}
   ],
   apply:{intro:"Use this lesson in your reading, listening and writing this week. You can do it at any time and come back to the lesson later. Don’t record people or write down private conversations.",
     tasks:[
      {t:"Listen like a writer", how:["When you hear people talk in public, notice the shape of speech, not the content: how often people interrupt, repeat or leave sentences unfinished.","Don’t write down what strangers say. Note only patterns, such as “People answered questions with questions.”"]},
      {t:"Study one scene", how:["Choose a page of dialogue from a novel, a story or a TV script you like.","Count the tags. How many are “said” or “asked”? How many lines have no tag at all?","Find one line with subtext. What does the character mean but not say?"]},
      {t:"Reflect", how:["Was punctuation or subtext harder for you?","Which line in your own scene sounds most like a real person? Why?"]}
     ],
     proof:"A scene in dialogue in the Writing Lab, and a revised version after listening to it."},
   read:[
    {book:"ecw", where:"Fiction, Chapter 6 “Character and Dialogue”", note:"How dialogue shows character. Its example stories are used with permission, so read them on the book’s site."}
   ]
  },
  /* ===================== LESSON 5 · Very short stories ===================== */
  {id:"w1u13-l5", title:"Very short stories, and your story again", minutes:75,
   hook:{q:"How long does a piece of fiction need to be, to count as a story?", options:["At least 1,000 words; anything shorter is only a sketch","At least three scenes: a start, a middle and an end","Long enough for a character, a want and a change"], answer:2,
     reveal:"**Long enough for a character, a want and a change.** Storytellers have told very short stories for thousands of years: fables, parables, ghost tales, jokes. Today, many magazines and contests publish stories of 1,000 words or fewer, and some of only 50 or 100. Very short stories are a good place to practice, because every word must work. This lesson shows the tools, and ends with your story from lesson 1, written again."},
   goals:["Describe very short fiction in several traditions, and how its length is usually defined","Read public-domain very short stories as a writer","Start late, choose a title and write an ending that turns","Revise a story with a fiction checklist, and compare it with your first story"],
   learn:[
    {h:"Small stories, old and new", body:[
      {lead:"Very short stories are not new. Many of the oldest stories people still tell fit on one page."},
      {list:["**Fables:** short animal stories with a lesson, from the Greek fables credited to Aesop to the Indian *Panchatantra* and the Buddhist *Jataka* tales.","**Strange tales:** in China, Pu Songling’s *Strange Tales from a Chinese Studio* collected hundreds of short tales of ghosts, fox spirits and odd events.","**Ghost stories:** Lafcadio Hearn, a writer born in Greece who settled in Japan, retold old Japanese tales in English in *Kwaidan* (1904). He said most came from old Japanese books, and at least one was told to him by a farmer.","**One-sentence stories:** in Spanish-language writing, the *microrrelato* (very short story) is a strong tradition. A famous example, by Augusto Monterroso, a Guatemalan writer born in Honduras, is a single sentence about a dinosaur that is still there when someone wakes up (1959)."]},
      "Today, very short stories are often called **[[flash-fiction|flash fiction]]**. Definitions vary. Many writers and editors use the name for stories of about 1,000 words or fewer. The even shorter **[[microfiction|microfiction]]** is often defined as up to about 300 words, and some contests ask for exactly 50 or 100.",
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-sage" x="6" y="6" width="90" height="44" rx="8" stroke-width="2"/><text x="51" y="33" text-anchor="middle" font-weight="bold">Micro</text><text x="110" y="24">microfiction</text><text class="s" x="110" y="42">often up to about 300 words</text><rect class="d-lup" x="6" y="62" width="150" height="44" rx="8" stroke-width="2"/><text x="81" y="89" text-anchor="middle" font-weight="bold">Flash</text><text x="170" y="80">flash fiction</text><text class="s" x="170" y="98">about 1,000 words or fewer</text><rect class="d-panel" x="6" y="118" width="230" height="44" rx="8" stroke-width="2"/><text x="121" y="145" text-anchor="middle" font-weight="bold">Short story</text><text class="s" x="246" y="138">a few thousand</text><text class="s" x="246" y="154">words or more</text><text class="s" x="170" y="190" text-anchor="middle">Definitions vary between editors</text><text class="s" x="170" y="208" text-anchor="middle">and contests. Always check the</text><text class="s" x="170" y="226" text-anchor="middle">word limit you are given.</text></svg>', alt:"Three bars of growing length. Microfiction: often up to about 300 words. Flash fiction: about 1,000 words or fewer. Short story: a few thousand words or more. A note says definitions vary between editors and contests, so always check the word limit you are given.", cap:"Very short fiction, by length. The lines between the forms are not fixed."},
      {tip:"A famous six-word story is often credited to Ernest Hemingway. It is written like a small newspaper ad: baby shoes for sale, never worn. Readers fill in the loss behind it themselves. Researchers have found no good evidence that Hemingway wrote it. The story survives anyway, which shows how much a very short story can hold."}
    ]},
    {h:"Read like a writer: two public-domain stories", body:[
      "Both of these stories are old enough to be free to read. The links are in this lesson’s Read tab. Read one or both, then come back. Here is what each one teaches.",
      {h:"Kate Chopin, “The Story of an Hour” (1894)"},
      "This story is about 1,000 words long. Louise Mallard, who has heart trouble, learns from her sister that her husband has died in a railroad accident. She cries, then goes up to her room alone and sits by the open window. Slowly she feels something she didn’t expect: freedom. She sees years ahead that will belong to her alone. She comes downstairs almost in triumph. Then the front door opens. Her husband walks in, alive. He was far from the accident. She collapses and dies, and the doctors say it was heart disease, “of joy that kills.”",
      {list:["**It starts late:** the first lines bring the news. There is no long introduction.","**One afternoon, one house:** the setting is small, and the window does a lot of work.","**The ending turns everything:** the doctors think they know why she died. The reader, who has been inside her mind, understands a different reason."]},
      {h:"Lafcadio Hearn, “Mujina” (1904)"},
      "This ghost story is only a few pages long. On a dark slope in old Tokyo, a merchant finds a young woman crying by the moat. He tries to help. She keeps her face hidden behind her sleeve, then turns: she has no eyes, no nose, no mouth. He runs until he finds the lantern of a man selling noodles at the roadside, and tells him what he saw. The noodle seller strokes his own face, and it becomes as smooth as an egg. The light goes out.",
      {list:["**A pattern of two:** the same horror happens twice. The second time, the place where the merchant felt safe is not safe.","**The ending stops at the peak:** the light goes out, and Hearn writes almost nothing after that. The reader’s imagination does the rest."]}
    ]},
    {h:"Tools for very short fiction", body:[
      "In a very short story there is no room to warm up. These tools help.",
      {list:["**Start late.** Begin as close to the turning point as you can. Put the background into small details.","**One scene, few characters.** Use one place, a short time, and one or two people who matter.","**Details that carry history.** “Her ring left a pale line” tells a whole past in six words.","**A title that works.** The title can give the setting, a clue or a second meaning, so the story doesn’t have to.","**A last line that turns.** The ending changes what the reader understood, even a little."]},
      {fig:'<svg viewBox="0 0 340 272"><defs><marker id="w13a5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-ink" d="M30 12 V258" stroke-width="2" marker-end="url(#w13a5)"/><circle class="d-soft" cx="30" cy="22" r="7" stroke-width="2"/><text x="48" y="27">wakes up, eats breakfast</text><circle class="d-soft" cx="30" cy="62" r="7" stroke-width="2"/><text x="48" y="67">takes the bus in the rain</text><circle class="d-soft" cx="30" cy="102" r="7" stroke-width="2"/><text x="48" y="107">walks into the exam hall</text><rect class="d-gold" x="40" y="128" width="294" height="124" rx="10" stroke-width="2"/><circle class="d-lup" cx="30" cy="152" r="8" stroke-width="2"/><text x="56" y="157">the guard asks for her ID</text><circle class="d-lup" cx="30" cy="192" r="8" stroke-width="2"/><text x="56" y="197">the ID is at home</text><circle class="d-lup" cx="30" cy="232" r="8" stroke-width="2"/><text x="56" y="237">a choice</text><text class="s" x="322" y="146" text-anchor="end">start here</text></svg>', alt:"A timeline going down the page. Early events in gray: wakes up, eats breakfast; takes the bus in the rain; walks into the exam hall. Then a highlighted box marked start here holds the last three events: the guard asks for her ID; the ID is at home; a choice.", cap:"Start late. The early events can appear later as small details, or not at all."},
      {h:"Three kinds of ending"},
      {list:["A **closed ending** answers the main question: she gets the job; he doesn’t.","An **[[open-ending|open ending]]** stops before the answer, but after the turn. The reader knows enough to imagine what comes next.","A **[[twist-ending|twist ending]]** reveals something that changes the meaning of what came before."]},
      "A twist must be fair. Readers enjoy a surprise when they can look back and find the clues. A twist that comes from nowhere (it was all a dream; a stranger fixes everything) feels like a trick. Many fine very short stories have no twist at all, only a small, true change."
    ]},
    {h:"Ayşe’s exam: before and after", body:[
      "Here is a very short story that starts too early, and then the same story started late.",
      {ex:"Ayşe woke up at seven. She brushed her teeth and ate breakfast, toast with olive oil. She was worried about her exam. Then she took the bus to the university. It was raining. At the exam hall, the guard asked for her ID card, and she realized she had left it at home on the kitchen table. She felt terrible. She did not know what to do.", label:"Before (67 words)"},
      {ex:"The guard held out his hand. “ID card.”\n\nAyşe’s ID card was on the kitchen table, next to the toast. She could see it: the olive-oil stain on the corner, her photo with the bad haircut.\n\nBehind her, two hundred students waited in the rain.\n\n“I have my library card,” she said. “And my face.”\n\nThe guard looked at the face for a long time.", label:"After: “The Face” (65 words)"},
      "The two versions are almost the same length. The second one spends its words on the moment that matters. Breakfast survives as one detail (the toast, the olive-oil stain). “Worried” and “terrible” are gone; the line of students in the rain and her joke show the pressure. The title “The Face” points to the last line. And the ending is open: we don’t know what the guard decides, but we know what is at stake."
    ]},
    {h:"Titles and last lines", body:[
      {h:"Your turn 1"},
      "Read this very short story. On paper, write **three possible titles** that each do a different job (setting, a clue, a second meaning), and **two possible last lines** to replace the current one.",
      {ex:"Every Sunday, Mr. Tanaka set two cups on the table by the window. He poured tea into both. He drank his slowly, watching the street. When the light changed, he poured the second cup back into the pot. This Sunday, a woman with a small suitcase stopped at his gate. He looked at her for a long time. Then he went to get another cup.", label:"A story without a title"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**A title that gives the setting:** “Sundays on Hill Street.”","**A title that gives a clue:** “The Second Cup.” It points the reader at the detail that matters.","**A title with a second meaning:** “Pouring Back.” It is about the tea, and about returning to the past."]},
      "**Two other last lines:**",
      {list:["**Open:** “He put the cup down and waited for her to knock.” The reader doesn’t know who she is, but feels his hope.","**A turn:** “It was the wrong woman. He poured her tea anyway.” The story changes from a return to an act of kindness."]},
      "Notice that the story never says who the second cup was for. The title and the last line can make the reader feel it without saying it."
    ]},
    {h:"Revise with a fiction checklist", body:[
      "Revise the big things first, then the small things, as Unit 6 showed in {{revision-strategies|revision strategies}}. For a story, the big things are the parts of this unit.",
      {ol:["**Character and want:** Is the main character’s want specific and clear early?","**Conflict and stakes:** What is in the way, inside and outside? What happens if they fail?","**Plot:** Do events follow from each other (“but,” “so”)? Is the turning point a choice?","**Point of view:** Do I stay in one head, or change only at a break?","**Setting:** Do the details come through the character’s senses, and do they press on the want?","**Dialogue:** Does every line do a job? Is there subtext? Is the punctuation right?","**Start and end:** Can I start later? Does the last line turn?"]},
      "Then share it, if you want to. Many writers read their stories to a friend or a writing group and ask what the reader felt and where they got lost. Unit 6 showed how to ask for {{feedback-on-writing|useful feedback}}, and Unit 15 looks at writing groups and sharing your work.",
      {warn:"If you use an online tool or an AI assistant to check a story, remember that your story is your own work. Read the tool’s privacy terms, and check any contest’s rules about AI before you send it."}
    ]},
    {h:"Your story, written again", body:[
      {h:"Your turn 2"},
      "Now go back to the first sentence from lesson 1. Write a new story from it. Don’t open your first story yet: start fresh, and use what you learned. Then the lab will show both stories side by side.",
      {lab:"write", tool:"draft", task:"w1u13-l1-s0-after", words:[150,300], textLabel:"Your brief", t:"Final task: the last bus, again",
       prompt:"Write a new very short story (150 to 300 words) that begins with the sentence: “The last bus had already gone.” Use the tools from this unit. Then compare it with your first story.",
       text:"**Final task: the last bus, again.**\n\nWrite a new story of 150 to 300 words. Your first sentence must be:\n\n“The last bus had already gone.”\n\nYou can write a completely new story, or a much better version of your first idea. Don’t copy your first story.\n\nUse what you learned:\n\n- a character with a specific want, shown through actions and choices;\n- an obstacle, stakes and a turning point;\n- one point of view, and a setting seen through it;\n- if you use dialogue, make it do a job;\n- a title, and a last line that turns.\n\nThe lab saves automatically as you write. When you finish, tap **☆ Save a version**, then tap **⇄ Before and after** at the top of the task to see your starting story beside this one.",
       rubric:["My story has a title, and its first sentence is the given sentence","The main character has a specific want, shown by the second paragraph","There is an obstacle and a turning point that is the character’s choice","I stay in one point of view, and the setting comes through the character’s senses","Any dialogue does a job and is punctuated in US style","The last line changes something, and I compared both versions"]},
      "A model story and questions for comparing are at the start of the next part."
    ]},
    {h:"Compare your two stories", body:[
      {ex:"**Walking Home with Mr. Ibe**\n\nThe last bus had already gone. Zainab watched its red lights turn the corner and pulled her coat tighter. Four miles. Her shift at the bakery started at five, and it was past midnight.\n\nOn the bench beside her, an old man was holding a cake box on his knees as if it were a sleeping cat.\n\n“You missed it too,” he said.\n\n“I’ll walk.” She checked her phone. Nine percent.\n\n“Which way?”\n\n“Riverside.”\n\n“Riverside.” He stood up slowly, one hand on the bench. “My daughter lives on Riverside. It’s her birthday tomorrow. I wanted to be first.”\n\nZainab looked at his shoes: polished, thin, not shoes for four miles. She looked at the dark road. She could walk fast alone and sleep three hours. Or walk slowly and sleep one.", label:"A model story (about 220 words)"},
      {ex:"“Give me the cake,” she said. “You’ll need both hands for the hill.”\n\nThey walked. He told her about his daughter, who never called. She told him nothing, and he didn’t ask. At the top of the hill, her phone died, and she let it.\n\nAt Riverside, a light came on in a third-floor window before they reached the door.\n\n“She waited up,” Mr. Ibe said, surprised.\n\nZainab gave him the cake. It was a quarter to three. She would sleep for one hour, and she would not mind.", label:"The model story, continued"},
      {list:["**Want:** Zainab wants to get home and sleep; Mr. Ibe wants to be first on his daughter’s birthday.","**Choice:** she can walk fast alone or slowly with him. Her choice costs her two hours of sleep.","**Point of view:** it is close third person, and it stays with Zainab. We see Mr. Ibe’s shoes, not his thoughts.","**Setting:** the bus lights, the dark road, the hill and the window each press on the want.","**Ending:** there are two small turns: the daughter waited up, and Zainab doesn’t mind."]},
      {h:"Compare your own stories"},
      "Now compare your own two stories. In the lab, tap **⇄ Before and after**: **Both texts** shows them side by side, and **Changes marked** shows every word you added or cut. Ask:",
      {list:["Which story has a clearer want? Where does the reader first see it?","Which one has a real choice at the turning point?","Did the point of view change by accident in either version?","What did you cut or start later in the second story?","Which last line do you like more, and why?"]},
      "Your second story may not feel better in every way. First stories often have energy that careful ones lose. Notice what you can now do on purpose."
    ]},
    {h:"A 50-word story", body:[
      {h:"Your turn 3"},
      "On paper or in a notes app, write a story of **exactly 50 words**, not counting the title. It still needs a character, a want and a change. Count carefully: the limit forces you to choose every word.",
      {list:["Start late, at or near the turn.","Use one detail that carries a history.","Give it a title that does work.","Make the last line turn."]},
      "Two models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"**Crumbs**\n\nEvery evening old Grandpa Felipe fed the pigeons in the plaza, and every evening the guard told him to stop. On Tuesday the guard wasn’t there. Felipe waited an hour, crumbs in his fist. On Wednesday he carried two cheese sandwiches to the guardhouse, and one small bag of crumbs.", label:"Model 1 (50 words)"},
      {ex:"**Floor Six**\n\nThe elevator in Block C had been broken for three weeks. Every morning Mrs. Okafor climbed nine floors with her shopping, resting on the sixth. Today a boy from the seventh floor was waiting there with a small folding chair. “For the rest,” he said, and carried her bags home.", label:"Model 2 (50 words)"},
      {list:["**Each has a want:** Felipe wants to feed the pigeons; Mrs. Okafor wants to get home with her shopping.","**Each has an obstacle and a change:** the guard becomes a friend; a stranger becomes a helper.","**The titles do work:** “Crumbs” points to the last line; “Floor Six” names the place where the turn happens."]},
      "If your story is 49 or 52 words, keep cutting and adding until it is exactly 50. The last few words you change are often the most important ones."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with the alarm clock and breakfast","Start near the turning point; keep one detail from before"],["Too many characters for the length","One or two people who matter"],["Explaining the ending after the last line","Stop at the turn and trust the reader"],["A twist with no clues","Plant small clues the reader can find on a second reading"],["“It was all a dream” or a stranger who fixes everything","Let the change come from the character’s own choice"],["No title, or a title that only names the topic","A title that gives a clue, a setting or a second meaning"]]}
    ]},
    {h:"Key words", body:[{terms:["flash-fiction","microfiction","open-ending","twist-ending"]}]}
   ],
   try:[
    {id:"w1u13-l5-x1", after:0, type:"mcq", q:"Ewa wants to enter a flash fiction contest. What should she do about length?", options:[
      {t:"Write exactly 1,000 words, because that is the fixed definition of flash fiction", why:"There is no single fixed definition. About 1,000 words is common, but contests differ."},
      {t:"Read the contest’s own word limit and follow it", ok:true, why:"Definitions vary between editors and contests, so the rules she is given are the ones that count."},
      {t:"Write as much as she likes, because flash fiction has no limit", why:"Flash fiction is defined by being very short. Contests set limits."},
      {t:"Write under 50 words, because all flash fiction is that short", why:"Some contests ask for 50 words, but many allow far more."}]},
    {id:"w1u13-l5-x2", after:0, type:"match", q:"Match each tradition of very short stories with an example.", pairs:[
      ["Fables","The Panchatantra and the Jataka tales","These are short animal stories, often with a lesson."],
      ["Strange tales","Pu Songling’s stories of ghosts and fox spirits","These are short tales of odd events, from China."],
      ["Retold ghost stories","Hearn’s Kwaidan","These are old Japanese tales retold in English."],
      ["Microrrelato","Monterroso’s one-sentence dinosaur story","This is a very short story in Spanish-language writing."]]},
    {id:"w1u13-l5-x3", after:1, type:"mcq", q:"At the end of “The Story of an Hour,” the doctors say Louise Mallard died “of joy.” Why is that ending so strong?", options:[
      {t:"Because it proves the doctors were correct about her heart", why:"The story leads readers to doubt the doctors, not to trust them."},
      {t:"Because it explains her feelings directly, in the narrator’s words", why:"The ending explains nothing directly. Its power is in what it leaves unsaid."},
      {t:"Because readers have been in her mind and understand something the doctors don’t", ok:true, why:"We know about her new sense of freedom. The doctors don’t, so their explanation turns the story around for the reader."},
      {t:"Because every short story should end with a character’s death", why:"There is no such rule. The ending works because of the gap in understanding."}]},
    {id:"w1u13-l5-x4", after:2, type:"mcq", q:"Gabriel’s 300-word story is about a man who finds a lost wallet. Where should it most likely start?", options:[
      {t:"With the man’s childhood and how he learned to be honest", why:"This is background. In 300 words there is no room for it, but a detail can suggest it later."},
      {t:"With the weather on the morning of the day", why:"Weather can help, but only if it presses on the story. It is not the starting point."},
      {t:"With the man getting dressed and leaving home", why:"Starting with routine wastes the words a very short story needs."},
      {t:"With the man holding the open wallet", ok:true, why:"It starts at the moment of choice, near the turn. Background can come in small details."}]},
    {id:"w1u13-l5-x5", after:2, type:"mcq", q:"Which twist ending is fair to the reader?", options:[
      {t:"The grumpy narrator turns out to feed the stray cat; earlier, a can of tuna went missing", ok:true, why:"The clue (the missing tuna) was there. Readers can look back and see it, so the surprise feels earned."},
      {t:"The whole story turns out to have been a dream", why:"This cancels everything the reader cared about, with no clues. It feels like a trick."},
      {t:"A stranger who never appeared before arrives and solves the problem", why:"The change comes from nowhere and takes the choice away from the character."},
      {t:"The last line reveals that the main character was a robot all along, with no earlier hint", why:"A surprise with no clues feels like a trick rather than a turn."}]},
    {id:"w1u13-l5-x6", after:3, type:"sort", q:"Hamid is cutting his 200-word story to 100 words. It is about a boy waiting for his father at a border crossing. Sort each part.", buckets:["Keep","Cut or shrink"], items:[
      {t:"The boy holds the photo his father sent, now soft from folding.", b:0, why:"It is one detail that carries a whole history."},
      {t:"A long paragraph about the history of the border.", b:1, why:"It is background the reader doesn’t need for this moment. One detail can suggest it."},
      {t:"The guard calls a name that is almost his father’s.", b:0, why:"This is close to the turn, and it raises the pressure."},
      {t:"The boy’s breakfast that morning, described in full.", b:1, why:"It is routine from before the story starts, so start later."},
      {t:"The last line: a man with gray hair, holding the same photo.", b:0, why:"It is the turn, so it must stay."}]},
    {id:"w1u13-l5-x7", after:2, type:"mcq", q:"A very short story is about an old woman who keeps setting a place at the table for her late husband. Which title does the most work?", options:[
      {t:"“A Story About an Old Woman”", why:"It names the topic and adds nothing the story doesn’t already show."},
      {t:"“Sadness”", why:"It is a label for a feeling. It tells the reader what to feel."},
      {t:"“Places for Two”", ok:true, why:"It points to the key detail and has a second meaning: the table, and the life they shared."},
      {t:"“Untitled Story Number Three”", why:"It gives the reader nothing."}]},
    {id:"w1u13-l5-x8", after:6, type:"order", q:"Put these revision steps for a story in a sensible order, from biggest to smallest.", items:[
      {t:"Check that the main character’s want is specific and clear early", why:"The want holds the story together. Fix it first."},
      {t:"Check the obstacles, the stakes and the turning point", why:"Plot comes from the want, so it comes next."},
      {t:"Check the point of view and the setting", why:"Once the events are right, check whose eyes we see them through."},
      {t:"Check that each line of dialogue does a job", why:"Line-level work comes after the structure is right."},
      {t:"Check the dialogue punctuation and spelling", why:"The smallest work comes last, because there is no point polishing lines you may cut."}]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later. If you share a story online, leave out private details about real people.",
     tasks:[
      {t:"Read three very short stories", how:["Read “The Story of an Hour” and “Mujina” (links in this lesson’s Read tab), and one very short story from a tradition or language you know well.","For each, note where it starts, what the turn is and how the last line works."]},
      {t:"Write a story for someone", how:["Write a 100-word story as a gift: for a child at bedtime, a friend’s birthday card, or a family group chat.","Use invented characters, or ask permission before you put a real person into it.","Give it a title and a last line that turns."]},
      {t:"Reflect", how:["What changed most between your first and last “last bus” story?","Which tool from this unit will you use next time: the want, the turning point, one point of view, subtext, or starting late?"]}
     ],
     proof:"Your starting story and your final story in the Writing Lab, compared side by side, and one 50-word story."},
   read:[
    {book:"ecw", where:"Fiction, Chapter 1 “One Great Way to Write a Short Story”", note:"One way to build a short story from the start. Its example stories are used with permission, so read them on the book’s site."},
    {book:"purdueowl", where:"“Creative Writing” (Subject-Specific Writing)", note:"Optional. Short pages on fiction and other creative writing."}
   ],
   sources:[{t:"Kate Chopin, “The Story of an Hour” (1894), University of Virginia, Literature in Context", url:"https://anthology.lib.virginia.edu/work/Chopin/chopin-hour"},{t:"Lafcadio Hearn, Kwaidan (1904), Project Gutenberg (includes “Mujina”)", url:"https://www.gutenberg.org/ebooks/1210"}]
  }
  ],
  cpBank:[
    {id:"w1u13-cp01", lesson:"w1u13-l1", level:2, q:"Which want gives a story the clearest thing for a reader to follow?", options:[
      {t:"Ines wants her neighbor to teach her his card game.", ok:true, why:"This want is specific and visible: the reader can watch her get closer or further away. It can carry the deeper wish to belong."},
      {t:"Ines wants to feel at home.", why:"It is a real wish, but it is too wide to see scene by scene."},
      {t:"Ines wants many different things from her new life abroad.", why:"Many wants give the reader nothing single to follow."},
      {t:"Ines wants to become a better and more patient person.", why:"It is too vague to show on the page."}]},
    {id:"w1u13-cp02", lesson:"w1u13-l1", level:3, q:"Dong-hyun’s draft says: “Mrs. Kim was a stingy woman.” Which revision shows this best?", options:[
      {t:"“Mrs. Kim was a very, very stingy woman, the stingiest on the street.”", why:"A stronger label is still a label."},
      {t:"“Everyone agreed that Mrs. Kim was stingy.”", why:"Other people’s opinion, stated, is still telling."},
      {t:"“Mrs. Kim believed that saving every coin was the most important thing.”", why:"It only states a belief. It doesn’t show her doing anything."},
      {t:"“Mrs. Kim used each tea bag for three days.”", ok:true, why:"An action the reader can see. They work out the quality themselves."}]},
    {id:"w1u13-cp03", lesson:"w1u13-l2", level:2, q:"Which outline is joined by causes, not by “and then”?", options:[
      {t:"Lina lost her job, and then it was spring, and then she visited her aunt by the sea, and then she came home.", why:"Events in a list. Nothing causes the next one."},
      {t:"Lina lost her job, so she sold her car. But the check bounced, so she went to find the buyer.", ok:true, why:"Each step follows from the one before, and Lina keeps choosing."},
      {t:"Lina lost her job. She felt sad and tired. It was raining, and the bus was late again.", why:"Facts and feelings, with no chain of events."},
      {t:"Lina, who had worked at the factory for eleven years and never missed a day, lost her job in March.", why:"It gives background, but no next event."}]},
    {id:"w1u13-cp04", lesson:"w1u13-l2", level:3, q:"In Selin’s story, she must choose: say she is sick and go home, or sing the song in a lower key in front of everyone. Why is this a strong turning point?", options:[
      {t:"Because it is a real choice that costs her something either way", ok:true, why:"A real choice under pressure, which she can’t undo, shows who she is and moves the story to its change."},
      {t:"Because a stranger arrives at the wedding and solves her problem for her", why:"The point is the opposite: she must choose herself."},
      {t:"Because it is the longest and most detailed scene in the whole story", why:"Length doesn’t make a turning point."},
      {t:"Because it happens at the very start of the story, before anything else", why:"Turning points usually come near the end, after pressure has built."}]},
    {id:"w1u13-cp05", lesson:"w1u13-l3", level:2, q:"A story in close third person follows Kwabena. Which sentence breaks the point of view?", options:[
      {t:"Kwabena heard his boss’s footsteps stop outside the door.", why:"Something he hears. It stays with him."},
      {t:"Kwabena’s boss was secretly planning to promote him.", ok:true, why:"Kwabena can’t know his boss’s secret plan. This jumps into another mind."},
      {t:"Kwabena saw a new name on the office door.", why:"Something he sees. It stays with him."},
      {t:"Kwabena wondered why the meeting had been moved.", why:"His own thought. It stays with him."}]},
    {id:"w1u13-cp06", lesson:"w1u13-l3", level:2, q:"Which setting detail fits a close-third story about a nervous new teacher on her first morning?", options:[
      {t:"The school had 32 classrooms, two gyms and a library, and was built in 1974.", why:"A fact from a brochure, not something she would notice now."},
      {t:"The school was large and old, with many windows, doors and long hallways.", why:"A list that says nothing about her."},
      {t:"The principal thought the new teacher looked far too young for the job.", why:"Another character’s thought: it leaves her head."},
      {t:"Thirty chairs scraped at once when she opened the door.", ok:true, why:"A sound she would notice, chosen because it presses on her nerves."}]},
    {id:"w1u13-cp07", lesson:"w1u13-l4", level:2, q:"Which line is punctuated correctly in US style?", options:[
      {t:"“I’m staying,” said Abebe.", ok:true, why:"It has a comma inside the closing mark before the tag."},
      {t:"“I’m staying”, said Abebe.", why:"In US style the comma goes inside the closing mark."},
      {t:"“I’m staying.” said Abebe.", why:"Before a tag, use a comma, not a period."},
      {t:"“I’m staying” said Abebe.", why:"A comma is needed before the tag, inside the closing mark."}]},
    {id:"w1u13-cp08", lesson:"w1u13-l4", level:3, q:"A father and daughter argue about her moving abroad. Which line uses subtext best?", options:[
      {t:"“I’m upset because you’re moving far away from me.”", why:"The feeling is named directly. Nothing is left underneath."},
      {t:"“As you know, you are moving abroad next month.”", why:"It is an “as you know” line."},
      {t:"“They have winter there, you know. Real winter. Take my coat.”", ok:true, why:"He talks about the weather and a coat. Underneath, he worries, and he lets her go."},
      {t:"“I have decided that I am not happy about your decision,” he said angrily.", why:"It is stiff, direct, and the adverb does the work the line should do."}]},
    {id:"w1u13-cp09", lesson:"w1u13-l4", level:1, q:"What is an action beat?", options:[
      {t:"A word like “said” that names the speaker", why:"That is a dialogue tag."},
      {t:"The rhythm of a line when you read it aloud", why:"Rhythm matters, but this is not what a beat is."},
      {t:"An action next to a line of speech", ok:true, why:"It shows who is speaking, and often how they feel. For example: Mateo folded the letter smaller. “I’m not angry.”"},
      {t:"A short fight scene in the middle of a story", why:"A beat can be any small action, not a fight."}]},
    {id:"w1u13-cp10", lesson:"w1u13-l5", level:2, q:"Which is the best place to start a 300-word story about a woman who misses a job interview?", options:[
      {t:"The night before, as she irons her shirt and sets two alarms", why:"It is too early for 300 words; one detail can suggest it later."},
      {t:"Her childhood dream of working for this company one day", why:"It is background, and there is no room for it at the start."},
      {t:"Outside the office door, three minutes late, about to knock", ok:true, why:"This is close to the turn. Her choice (knock or leave) is right there."},
      {t:"The history of the company and the job she has applied for", why:"It is not her story, and not the moment that matters."}]},
    {id:"w1u13-cp11", lesson:"w1u13-l5", level:3, q:"A story ends: “And then she woke up. It had all been a dream.” What is the main problem?", options:[
      {t:"The ending is too short to give the reader time to feel anything", why:"Short endings can be strong. Length is not the problem."},
      {t:"It cancels the story, and there were no clues", ok:true, why:"It erases everything the reader cared about, so it feels like a trick. A fair ending grows out of the story."},
      {t:"Stories must never mention dreams", why:"Dreams can appear in stories. The problem is using one to cancel the plot."},
      {t:"Dreams are not allowed in very short fiction, only in novels", why:"There is no such rule."}]},
    {id:"w1u13-cp12", lesson:"w1u13-l5", level:1, q:"Which statement about flash fiction is accurate?", options:[
      {t:"Flash fiction must be exactly 1,000 words", why:"There is no single fixed length."},
      {t:"Flash fiction is a new internet form with no older relatives", why:"Fables, parables and short tales are very old relatives."},
      {t:"Flash fiction has no characters or plot, only images and moods", why:"It usually has a character, a want and a change, like longer stories."},
      {t:"Definitions vary; about 1,000 words or fewer is common", ok:true, why:"Many editors use the name for stories of about 1,000 words or fewer. Always check the limit you are given."}]}
  ],
  codex:[
    {id:"character-and-want", title:"Characters and what they want", aka:["characterization","main character","protagonist","character want","flat and round characters","show a character","character motivation"], tags:["writing","fiction","creative writing"],
     summary:"How to build a fiction character readers follow: a specific want, shown through actions, speech and choices, with enough contradiction to feel real.",
     levels:{
      starter:["A story follows a **character** who **wants** something. The want gives the reader something to follow: is she getting closer, or further away?","Make the want specific. Not “to be happy,” but “to make her father laugh once before he leaves.” Readers can watch a specific want on the page.","Show who the character is through what they do, say and choose. “Mr. Osei ironed his receipts flat before he filed them” shows a careful man without the word *careful*.",{key:"Give the character a specific want, and show them through actions instead of labels."}],
      builder:["There are five main ways to show a character: actions, speech, thoughts, choices and how other people react. **Choices under pressure** show the most: generosity that costs nothing tells the reader little; giving away your last bus fare tells a lot.","The novelist E. M. Forster, in *Aspects of the Novel* (1927), described **flat** characters, built around one idea, and **round** ones, who can surprise the reader in a believable way. Minor characters can be flat. Main characters need more than one side. A quick way to give them one is a contradiction: a fearless firefighter who can’t phone a stranger.","Under the specific want there is often a deeper wish. You don’t need to name it; a clear specific want lets readers sense it."],
      pro:["Writing characters from backgrounds other than your own is a normal part of fiction. Do it with care: give every important character a want of their own, so no one exists only to serve the hero; give people from every culture ordinary wants as well as differences; check details by reading and listening; and choose names that fit the story’s time and place.","Avoid using a real person you know as a character without changing them a great deal. Fiction can still hurt real people.","Labels have a place: they are quick. Use them for minor characters (“the bored guard at the gate”) and save actions and choices for the people the story follows."]},
     related:["conflict-and-plot","point-of-view-fiction","showing-telling-figurative","story-shape"],
     read:[{book:"ecw", where:"Fiction, Chapter 5 “Characterization and Method Writing”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (Manifold; text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},{t:"Encyclopaedia Britannica: flat and round characters", url:"https://www.britannica.com/EBchecked/topic/209627/flat-and-round-characters"}],
     checked:"2026-12"},
    {id:"conflict-and-plot", title:"Conflict, stakes and plot", aka:["story conflict","inner conflict","stakes","plot","turning point","climax","trickster tale","frame story","story structure"], tags:["writing","fiction","creative writing"],
     summary:"How a want meets obstacles to make conflict, how stakes make readers care, and how plots and story shapes from many traditions grow from causes.",
     levels:{
      starter:["In fiction, **conflict** is any pressure between what a character wants and what stops them. It doesn’t need a fight. A man trying to tell his mother he is leaving the farm has conflict.","**Stakes** are what happens if the character fails. Small stakes work if they matter to the character: a broken promise, a lost chance.","A **plot** is a chain of events joined by causes. Read your outline with “but” and “so” between the steps. Where only “and then” fits, something is missing.",{key:"A want plus an obstacle makes conflict. Causes, not lists, make a plot."}],
      builder:["Obstacles can be outside the character (another person, a rule, the weather, money) or inside (fear, pride, a belief). An inside obstacle is **inner conflict**. Strong stories often have both.","In a common shape, the character tries, fails or half-succeeds, and tries again, with pressure rising each time. At the **turning point**, the character makes a choice that can’t be undone, or learns something that changes everything. Then the story moves quickly to the change.","Let the turning point come from the character’s own choice. Luck, or a stranger who fixes everything, takes the story away from the character."],
      pro:["Not all stories follow a rising line. In **trickster tales** (Anansi the spider from the Akan peoples of Ghana, whose tales traveled to the Caribbean; Kancil the mouse-deer in Malaysia and Indonesia; clever hares in many African tales) a small character beats a stronger one by wit.","**Frame stories** hold stories inside a story. In *One Thousand and One Nights*, Shahrazad tells a story each night to stay alive; the *Panchatantra* sets its animal fables inside the frame of a teacher and three princes.","Many European folk tales use patterns of three, and many modern short stories end with a quiet change in understanding rather than a victory, as in Chekhov’s “The Lady with the Dog.”"]},
     related:["character-and-want","very-short-fiction","story-shape"],
     read:[{book:"ecw", where:"Fiction, Chapter 2 “Plotting”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (Manifold; text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},{t:"Anton Chekhov, The Lady with the Dog and Other Stories, tr. Constance Garnett (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/13415"}],
     checked:"2026-12"},
    {id:"point-of-view-fiction", title:"Point of view and setting in fiction", aka:["point of view","POV","first person","third person limited","close third person","omniscient narrator","head-hopping","unreliable narrator","setting","narrator"], tags:["writing","fiction","creative writing"],
     summary:"The position a story is told from (first person, close third, omniscient, second person), how to stay in one head, and how to show setting through a character.",
     levels:{
      starter:["The **point of view** is where a story is told from: whose eyes, whose mind. In **first person** a character tells their own story as “I.” In **close third person** the narrator follows one character as “she,” “he” or “they.” An **omniscient** narrator can go into any mind.","Once you choose a point of view, stay in it. Jumping into another character’s thoughts mid-scene is called **head-hopping**, and it confuses readers.",{key:"Choose whose eyes tell the story, and stay behind them."}],
      builder:["In first person and close third, the narrator only knows what that character knows. Show other characters from the outside: what your character sees and hears. Change point of view only at a clear break, such as a new section or chapter.","An **unreliable narrator** is one readers can’t fully trust: their actions contradict their words, and the reader enjoys catching the gap.","Past tense is most common, present tense is also common, and neither is wrong. Stay consistent unless you move in time on purpose.","The **setting** (time, place, weather, social world) works best when it comes through the point-of-view character’s senses and presses on their want."],
      pro:["Omniscient narration can move between minds within a scene, but it works best with a steady narrator’s voice that guides the reader. Second person (“you”) is rare and usually short.","There are two good public-domain models. In Kate Chopin’s “The Story of an Hour” (1894), what Louise Mallard sees through an open window mirrors her inner change; in Virginia Woolf’s “Kew Gardens” (1919), the story keeps returning to one flower bed while people pass.","Write places the way the people who live there see them on an ordinary day. Words such as *exotic* turn a place into a postcard for outsiders."]},
     related:["character-and-want","dialogue-in-fiction","tense-and-time-english","precise-concrete-words"],
     read:[{book:"ecw", where:"Fiction, Chapter 8 “Point of View”"},{book:"ecw", where:"Fiction, Chapter 7 “Setting, Stillness, and Voice”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (Manifold; text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},{t:"Kate Chopin, “The Story of an Hour” (UVA Literature in Context)", url:"https://anthology.lib.virginia.edu/work/Chopin/chopin-hour"},{t:"Virginia Woolf, Monday or Tuesday (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/29220"}],
     checked:"2026-12"},
    {id:"dialogue-in-fiction", title:"Writing dialogue in fiction", aka:["dialogue","dialogue tags","said","action beat","subtext","punctuating dialogue","quotation marks in dialogue","writing accents"], tags:["writing","fiction","creative writing","punctuation"],
     summary:"How to write dialogue that feels like speech and does a job: tags and beats, US punctuation, subtext, and voices from many places written with respect.",
     levels:{
      starter:["Dialogue gives the **feeling** of real speech without the greetings, “um” and small talk. Every line should do a job: show character, raise conflict, move the plot or give information one character would really tell another.","Use **said** and **asked**. Readers hardly notice them. Fancy tags (*exclaimed*, *chortled*) pull attention away from the words.","Start a **new paragraph** for each new speaker.",{key:"Dialogue should feel like speech, and every line needs a job."}],
      builder:["An **action beat** is an action next to a line of speech: Mateo folded the letter smaller. “I’m not angry.” It shows who is speaking and how they feel.","In US style, dialogue is punctuated like this:",{ex:"“I’m late,” she said.\n“Are you late?” she asked.\nShe said, “I’m late.”\n“I’m late.” She dropped her bag.", label:"US dialogue punctuation"},"Interruptions take a dash; trailing off takes an ellipsis; a quote inside a quote takes single marks. British fiction often uses single marks (‘I’m late,’ she said), usually with the comma still inside.","**Subtext** is the meaning under the words. People talk around what matters: about the knives, not about the move abroad."],
      pro:["Show how people speak through word choice, rhythm and what they talk about, not through accents spelled out letter by letter, which often reads as mockery. Every variety of English, and English as a second language, deserves the same care on the page.","Some writers italicize words from other languages; many now don’t. Choose, and be consistent. Give enough context that readers can follow.","Summarize routine talk in narration (“They talked about the weather until the bus came”) and keep direct speech for the lines that matter. Avoid “as you know” lines, where characters tell each other what both already know."]},
     related:["point-of-view-fiction","punctuation-us-uk","story-detail-dialogue"],
     read:[{book:"ecw", where:"Fiction, Chapter 6 “Character and Dialogue”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (Manifold; text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},{t:"Purdue Online Writing Lab: Creative Writing", url:"https://owl.purdue.edu/owl/subject_specific_writing/creative_writing/index.html"}],
     checked:"2026-12"},
    {id:"very-short-fiction", title:"Very short fiction: flash and microfiction", aka:["flash fiction","microfiction","micro fiction","short short story","microrrelato","50-word story","twist ending","open ending","fables"], tags:["writing","fiction","creative writing"],
     summary:"Very short stories in many traditions, how flash fiction and microfiction are usually defined, and tools for starting late and ending with a turn.",
     levels:{
      starter:["Very short stories are old: fables, parables, ghost tales and jokes. Today they are often called **flash fiction**. Many editors use the name for stories of about 1,000 words or fewer, and **microfiction** for even shorter ones (often up to about 300 words). Definitions vary, so check the limit you are given.","A very short story still needs a character, a want and a change.",{key:"Start late, keep one scene, end on a turn."}],
      builder:["Use these tools: start close to the turning point, keep to one scene and few characters, choose details that carry history (“her ring left a pale line”), give the story a title that adds a clue or a second meaning, and write a last line that turns.","There are three kinds of ending. A **closed** ending answers the question; an **open ending** stops after the turn but before the answer; a **twist ending** reveals something that changes the meaning. A twist must be fair, with clues readers can find on a second reading. “It was all a dream” is not fair.","Good public-domain models are Kate Chopin’s “The Story of an Hour” (1894, about 1,000 words) and Lafcadio Hearn’s “Mujina” in *Kwaidan* (1904)."],
      pro:["Traditions to read include Aesop’s fables (Greece), the *Panchatantra* and *Jataka* tales (India), Pu Songling’s *Strange Tales from a Chinese Studio* (China), Hearn’s retold Japanese tales, and the Spanish-language *microrrelato*, such as Augusto Monterroso’s one-sentence dinosaur story (1959).","The editor James Thomas, credited with the name flash fiction, set its limit at 750 words; today about 1,000 words is a more common limit. A six-word story often credited to Hemingway is probably not his, according to reference works.","Revise from big to small: want, conflict and stakes, plot, point of view and setting, dialogue, then punctuation."]},
     related:["conflict-and-plot","character-and-want","revision-strategies"],
     read:[{book:"ecw", where:"Fiction, Chapter 1 “One Great Way to Write a Short Story”"}],
     sources:[{t:"EBSCO Research Starters: Flash Fiction", url:"https://www.ebsco.com/research-starters/literature-and-writing/flash-fiction"},{t:"Kate Chopin, “The Story of an Hour” (UVA Literature in Context)", url:"https://anthology.lib.virginia.edu/work/Chopin/chopin-hour"},{t:"Lafcadio Hearn, Kwaidan (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/1210"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"protagonist", term:"Protagonist (main character)", def:"The character a story follows most closely, usually the one whose want drives the plot.", codex:"character-and-want"},
    {id:"character-want", term:"Want (of a character)", def:"The specific thing a character is trying to get, keep, escape or understand, such as “to sell the last bag of mangoes before the rain.”", codex:"character-and-want"},
    {id:"flat-character", term:"Flat character", def:"A simple character built around one idea, who does not change. Flat characters are useful for minor parts in a story.", codex:"character-and-want"},
    {id:"round-character", term:"Round character", def:"A character with more than one side, who can surprise the reader in a way that still feels true.", codex:"character-and-want"},
    {id:"story-conflict", term:"Conflict (in fiction)", def:"Pressure between what a character wants and what stands in the way. It does not need a fight.", codex:"conflict-and-plot"},
    {id:"inner-conflict", term:"Inner conflict", def:"An obstacle inside a character, such as fear, pride, a belief, or two wants that can’t both win.", codex:"conflict-and-plot"},
    {id:"story-stakes", term:"Stakes", def:"What a character loses if they fail. Stakes can be small, if they matter to the character.", codex:"conflict-and-plot"},
    {id:"turning-point", term:"Turning point", def:"The moment of highest pressure in a story, when a character makes a choice they can’t undo or learns something that changes everything.", codex:"conflict-and-plot"},
    {id:"frame-story", term:"Frame story", def:"A story that holds other stories inside it, as in One Thousand and One Nights.", codex:"conflict-and-plot"},
    {id:"trickster-tale", term:"Trickster tale", def:"A folk tale in which a small or weak character beats a stronger one by being clever, such as the Anansi stories.", codex:"conflict-and-plot"},
    {id:"point-of-view", term:"Point of view (in fiction)", def:"The position a story is told from: whose eyes and mind, and how close. The main kinds are first person, close third person and omniscient.", codex:"point-of-view-fiction"},
    {id:"first-person-narrator", term:"First-person narrator", def:"A character who tells the story as “I” and knows only their own mind.", codex:"point-of-view-fiction"},
    {id:"close-third-person", term:"Close third person", def:"A point of view that uses “she,” “he” or “they” and stays inside one character’s mind.", codex:"point-of-view-fiction"},
    {id:"omniscient-narrator", term:"Omniscient narrator", def:"A narrator outside the story who can go into any character’s mind and comment on events.", codex:"point-of-view-fiction"},
    {id:"head-hopping", term:"Head-hopping", def:"Jumping from one character’s thoughts to another’s in the middle of a scene, which confuses readers.", codex:"point-of-view-fiction"},
    {id:"unreliable-narrator", term:"Unreliable narrator", def:"A narrator the reader can’t fully trust, because their words and actions don’t match or they misunderstand their own story.", codex:"point-of-view-fiction"},
    {id:"story-setting", term:"Setting", def:"Where and when a story happens: the place, time, weather and social world around the characters.", codex:"point-of-view-fiction"},
    {id:"dialogue-tag", term:"Dialogue tag", def:"Words that say who is speaking, such as “she said” or “he asked.”", codex:"dialogue-in-fiction"},
    {id:"action-beat", term:"Action beat", def:"An action next to a line of speech that shows who is speaking and often how they feel: Ravi shut the laptop. “It’s too late.”", codex:"dialogue-in-fiction"},
    {id:"subtext", term:"Subtext", def:"The meaning under the words: what a character means or feels but does not say directly.", codex:"dialogue-in-fiction"},
    {id:"flash-fiction", term:"Flash fiction", def:"Very short fiction. Many editors use the name for stories of about 1,000 words or fewer, but definitions vary.", codex:"very-short-fiction"},
    {id:"microfiction", term:"Microfiction", def:"Fiction even shorter than flash fiction, often up to about 300 words, sometimes a single sentence.", codex:"very-short-fiction"},
    {id:"twist-ending", term:"Twist ending", def:"An ending that reveals something that changes the meaning of the story. A fair twist has clues earlier on.", codex:"very-short-fiction"},
    {id:"open-ending", term:"Open ending", def:"An ending that stops after the turn but before the final answer, so readers imagine what happens next.", codex:"very-short-fiction"}
  ],
  bank:[
    {id:"w1u13-q01", lesson:"w1u13-l1", level:1, q:"Which three parts do most stories have?", options:[
      {t:"A character, a want and a change", ok:true, why:"Someone wants something, something is in the way, and something is different at the end."},
      {t:"A setting, a moral and a happy ending", why:"Many stories have no moral and no happy ending."},
      {t:"A villain, a fight and a winner", why:"Many stories are quiet, with no villain or fight."},
      {t:"A title, three chapters and dialogue", why:"These are features some stories have, not what makes a story."}]},
    {id:"w1u13-q02", lesson:"w1u13-l1", level:2, q:"Which sentence shows a character instead of labeling her?", options:[
      {t:"Siti was a very brave girl.", why:"A label: it tells the reader what to think."},
      {t:"Everyone in Siti’s village, even the old fishermen, said she was the bravest girl they knew.", why:"It is still a label, reported by others."},
      {t:"Siti held out her hand to the barking dog until it stopped and sniffed her fingers.", ok:true, why:"It is an action, so the reader sees the courage."},
      {t:"Siti thought that courage was important.", why:"It states a belief instead of showing it."}]},
    {id:"w1u13-q03", lesson:"w1u13-l1", level:2, q:"Of the five ways to show a character, which usually shows the most?", options:[
      {t:"Appearance", why:"Appearance helps readers picture someone, but shows little about who they are."},
      {t:"What other people say about them", why:"It is useful, but less powerful than what the character does under pressure."},
      {t:"Their name", why:"A name can fit a place and time, but shows little."},
      {t:"Choices under pressure", ok:true, why:"What someone chooses when it costs them something shows who they are."}]},
    {id:"w1u13-q04", lesson:"w1u13-l1", level:3, q:"In Pedro’s story, the main character’s friend Aiyana is Native American and appears only to give the hero wise advice. A reader says she feels like a type. What should Pedro do?", options:[
      {t:"Give Aiyana a want and a problem of her own, and let her make choices", ok:true, why:"A want of her own turns a type into a person."},
      {t:"Make her advice more mysterious and poetic, so readers remember her lines after the story ends", why:"That makes the type stronger, not weaker."},
      {t:"Remove her background from the story", why:"Her background is not the problem. Being only a helper is."},
      {t:"Give her more lines of advice", why:"More of the same role keeps her a type."}]},
    {id:"w1u13-q05", lesson:"w1u13-l1", level:1, q:"What is a round character?", options:[
      {t:"A character who appears in every scene", why:"Being round is about depth, not how often they appear."},
      {t:"A character with more than one side, who can surprise the reader believably", ok:true, why:"This is E. M. Forster’s term for complex characters."},
      {t:"A minor character with one job", why:"That is a flat character."},
      {t:"A character whose face, clothes and voice are described in close physical detail on the page", why:"Physical detail doesn’t make a character round."}]},
    {id:"w1u13-q06", lesson:"w1u13-l1", level:2, q:"Which detail gives a strict school principal a contradiction?", options:[
      {t:"She makes every student stand up straight and silent whenever she walks into a classroom.", why:"It adds more strictness, not a contradiction."},
      {t:"She wears a dark suit every day.", why:"Appearance that fits strictness."},
      {t:"She cries every year at the graduation she calls a waste of time.", ok:true, why:"It adds a softer side that pulls against the strictness."},
      {t:"She checks the uniforms every morning.", why:"It shows more of the same quality."}]},
    {id:"w1u13-q07", lesson:"w1u13-l1", level:3, q:"Olu wants to use his real uncle, with a new name, as the comic villain of a story he will post online. What is the best advice?", options:[
      {t:"It is fine, because fiction can’t hurt anyone", why:"Fiction can hurt real people, especially if they are recognizable."},
      {t:"Change the character a lot, or invent someone new", ok:true, why:"The lesson’s advice: a story can hurt real people even when it is “only fiction.”"},
      {t:"Keep everything the same but change the city", why:"A new city may not stop people from recognizing him."},
      {t:"Post it without a name, so nobody knows who wrote it", why:"Hiding the author doesn’t protect the uncle."}]},
    {id:"w1u13-q08", lesson:"w1u13-l2", level:1, q:"What is conflict in fiction?", options:[
      {t:"A fight or a war between characters", why:"That is one kind, but conflict is wider."},
      {t:"Pressure between what a character wants and what stands in the way", ok:true, why:"It can be quiet: a want and an obstacle are enough."},
      {t:"A disagreement between the writer and the reader about how the story should end", why:"That is not a fiction term."},
      {t:"Any sad event in a story", why:"Sadness is not the same as conflict."}]},
    {id:"w1u13-q09", lesson:"w1u13-l2", level:2, q:"Kemal wants to apologize to his brother, but he believes apologizing makes a man look weak. What kind of obstacle is the belief?", options:[
      {t:"An outside obstacle, because it comes from his society", why:"The belief is in Kemal’s own mind."},
      {t:"Stakes", why:"Stakes are what he loses if he fails."},
      {t:"An inside obstacle: inner conflict", ok:true, why:"It is a belief that holds him back from inside."},
      {t:"A turning point", why:"A turning point is a moment of choice, not a belief."}]},
    {id:"w1u13-q10", lesson:"w1u13-l2", level:2, q:"What does a time limit add to a story?", options:[
      {t:"It makes every delay count, so pressure rises", ok:true, why:"A clock turns each obstacle into a real threat."},
      {t:"It makes the story longer", why:"A deadline doesn’t add length."},
      {t:"It removes the need for a want", why:"The clock only matters because of the want."},
      {t:"It replaces the turning point", why:"The turning point still matters; the clock pushes toward it."}]},
    {id:"w1u13-q11", lesson:"w1u13-l2", level:3, q:"Aditi’s plot ends when a rich stranger appears and pays all the main character’s debts. Her reader feels cheated. Why?", options:[
      {t:"Because the stranger’s name wasn’t given", why:"A name wouldn’t solve the problem."},
      {t:"Because debts and money problems are not a good subject for fiction", why:"Money problems can carry strong stories."},
      {t:"Because the ending is too happy", why:"Happy endings can be earned."},
      {t:"Because luck from outside solves it, not her character’s choice", ok:true, why:"Readers want the turning point to come from the character."}]},
    {id:"w1u13-q12", lesson:"w1u13-l2", level:1, q:"What is a trickster tale?", options:[
      {t:"A story with a twist ending", why:"Some trickster tales have twists, but that is not what defines them."},
      {t:"A tale where a small character beats a strong one by wit", ok:true, why:"Examples are Anansi the spider and Kancil the mouse-deer."},
      {t:"A story told inside another, longer story", why:"That is a frame story."},
      {t:"A story whose narrator lies to the reader from start to finish", why:"An unreliable narrator may do that; it is a different idea."}]},
    {id:"w1u13-q13", lesson:"w1u13-l2", level:2, q:"What does the frame do in a frame story?", options:[
      {t:"It gives the inner stories a reason to be told", ok:true, why:"Shahrazad tells stories to stay alive, so every story matters."},
      {t:"It summarizes the moral of each story after it ends", why:"Some frames comment, but that is not their main job."},
      {t:"It lists the characters", why:"That is not the job of this part."},
      {t:"It replaces the inner stories", why:"The inner stories are the main content."}]},
    {id:"w1u13-q14", lesson:"w1u13-l2", level:2, q:"Which ending is a quiet turn rather than a victory?", options:[
      {t:"The team wins the final in the last second, and the whole town comes out to celebrate.", why:"It is a victory that closes the question."},
      {t:"The detective catches the thief.", why:"It is a victory that closes the question."},
      {t:"The two old friends part at the station, each knowing they will not write.", ok:true, why:"Nothing is won; their understanding changes."},
      {t:"The hero defeats the dragon.", why:"It is a victory that closes the question."}]},
    {id:"w1u13-q15", lesson:"w1u13-l3", level:1, q:"What does a close-third-person narrator know?", options:[
      {t:"The thoughts of every character", why:"That is an omniscient narrator."},
      {t:"Only facts, never thoughts", why:"Close third includes one character’s thoughts."},
      {t:"What one character sees, hears, thinks and feels", ok:true, why:"It stays inside one mind, with a little distance."},
      {t:"Only what the author knows", why:"The narrator is not the author."}]},
    {id:"w1u13-q16", lesson:"w1u13-l3", level:2, q:"Which sentence is written in first person?", options:[
      {t:"I left the key under the plant pot, like always.", ok:true, why:"The narrator speaks as “I.”"},
      {t:"She left the key under the plant pot, like always.", why:"This is third person."},
      {t:"You leave the key under the plant pot, like always.", why:"This is second person."},
      {t:"They left the key under the plant pot, like always.", why:"This is third person, with plural or singular they."}]},
    {id:"w1u13-q17", lesson:"w1u13-l3", level:2, q:"Where is the safest place to change point of view between two characters?", options:[
      {t:"In the middle of a sentence", why:"This confuses readers."},
      {t:"Halfway through a scene, whenever it is useful", why:"That is head-hopping in first or close third person."},
      {t:"In the last line of the story", why:"A sudden new head at the end usually confuses readers."},
      {t:"At a clear break: a new section, chapter or blank line", ok:true, why:"Readers always know whose head they are in."}]},
    {id:"w1u13-q18", lesson:"w1u13-l3", level:3, q:"A first-person narrator says, “I’m not worried about the exam at all,” and then describes rewriting her notes four times at 2 a.m. What should the reader conclude?", options:[
      {t:"The writer made a mistake", why:"The gap is deliberate."},
      {t:"She is an unreliable narrator: her actions show more worry than she admits", ok:true, why:"The reader enjoys the gap between what she says and does."},
      {t:"The story has quietly switched to an omniscient point of view, so we now see her from above", why:"It is still one “I.”"},
      {t:"She is a very calm person", why:"Her actions say otherwise."}]},
    {id:"w1u13-q19", lesson:"w1u13-l3", level:2, q:"A story about a hungry boy at a festival. Which setting detail works hardest?", options:[
      {t:"The festival had forty stalls and two stages.", why:"Numbers nobody in the scene would notice."},
      {t:"The smell of grilled corn followed him from stall to stall.", ok:true, why:"A sense detail chosen because he is hungry: it presses on his want."},
      {t:"The festival was first held a hundred years ago, when the town still had a river port.", why:"Background the boy doesn’t notice."},
      {t:"There were many people and many colors.", why:"It is vague, and not linked to him."}]},
    {id:"w1u13-q20", lesson:"w1u13-l3", level:1, q:"What is the setting of a story?", options:[
      {t:"Where and when it happens, and the world around the characters", ok:true, why:"Setting includes place, time, weather and the people around."},
      {t:"The first paragraph", why:"The setting can appear anywhere."},
      {t:"Only the name of the country or city where the story takes place, given in the first line", why:"Setting is much more than a country."},
      {t:"The furniture in each room", why:"A list of furniture is the weakest kind of setting."}]},
    {id:"w1u13-q21", lesson:"w1u13-l3", level:2, q:"Ji-woo writes: “She opens the door. The room was cold. She walks in.” What should she fix?", options:[
      {t:"Nothing; tense changes add variety", why:"Accidental changes confuse readers."},
      {t:"Change the point of view to first person", why:"Point of view is not the problem."},
      {t:"Add more description of the room", why:"Description won’t fix the tense."},
      {t:"Make the tense consistent: “The room is cold”", ok:true, why:"She is in present tense, so the middle sentence should be too."}]},
    {id:"w1u13-q22", lesson:"w1u13-l4", level:1, q:"Which tags do readers hardly notice?", options:[
      {t:"“Said” and “asked”", ok:true, why:"They are nearly invisible, so attention stays on the words."},
      {t:"“Exclaimed” and “retorted”", why:"Showy tags draw attention."},
      {t:"“Chortled” and “queried”", why:"Showy tags draw attention."},
      {t:"Tags with two adverbs", why:"Adverbs draw even more attention."}]},
    {id:"w1u13-q23", lesson:"w1u13-l4", level:2, q:"Which line has correct US punctuation?", options:[
      {t:"“Where are you going”? asked Paulo.", why:"The question mark goes inside the closing mark."},
      {t:"“Where are you going?”, asked Paulo.", why:"No comma after a question mark; the question mark already does the job."},
      {t:"“Where are you going?” asked Paulo.", ok:true, why:"The question mark is inside, and the tag is lowercase."},
      {t:"“Where are you going,” asked Paulo.", why:"A question needs a question mark."}]},
    {id:"w1u13-q24", lesson:"w1u13-l4", level:2, q:"Which line uses an action beat?", options:[
      {t:"“Fine,” she said.", why:"It has a plain tag, not an action."},
      {t:"“Fine,” she said quietly.", why:"It has a tag with an adverb."},
      {t:"“Fine,” she replied.", why:"It has another tag, not an action."},
      {t:"She threw the keys onto the table. “Fine.”", ok:true, why:"An action that shows who speaks and how she feels."}]},
    {id:"w1u13-q25", lesson:"w1u13-l4", level:3, q:"In Wanjiru’s scene, a mother says to her son: “I am sad that you are leaving home, but I am also proud of you.” A reader says it sounds false. What is the best fix?", options:[
      {t:"Add “she said tearfully”", why:"An adverb doesn’t fix a line that says everything directly."},
      {t:"Let her talk about packing his tea, and let actions show the rest", ok:true, why:"Subtext: people rarely say their deepest feelings directly."},
      {t:"Make the line longer and more formal, so the reader feels how serious the moment is for her", why:"That sounds even less like speech."},
      {t:"Delete the mother from the scene", why:"The moment matters; it needs a better line, not no line."}]},
    {id:"w1u13-q26", lesson:"w1u13-l4", level:2, q:"What is the problem with “As you know, Tom, we have been neighbors for twenty years”?", options:[
      {t:"The comma is in the wrong place", why:"The punctuation is fine."},
      {t:"It is too short", why:"Length is not the problem."},
      {t:"Characters wouldn’t say each other’s names out loud in dialogue", why:"People do sometimes use names."},
      {t:"Tom already knows it; the line is only for the reader", ok:true, why:"The “as you know” problem. Find another way to give the fact."}]},
    {id:"w1u13-q27", lesson:"w1u13-l4", level:2, q:"How can a writer show that a character speaks English as a second language, with respect?", options:[
      {t:"Through word choice, rhythm and what the character talks about", ok:true, why:"The voice comes through without mockery."},
      {t:"By spelling the accent out letter by letter", why:"Often reads as mockery and is hard to read."},
      {t:"By giving the character only very short lines", why:"That silences the character."},
      {t:"By adding a note that the character’s English is bad", why:"It is a label, and a judgment."}]},
    {id:"w1u13-q28", lesson:"w1u13-l4", level:1, q:"Where does a new paragraph begin in dialogue?", options:[
      {t:"After every sentence", why:"That makes too many breaks."},
      {t:"When the speaker changes", ok:true, why:"Each new speaker gets a new paragraph."},
      {t:"Only when the scene changes", why:"Speakers need their own paragraphs too."},
      {t:"After every dialogue tag", why:"Tags don’t decide paragraphs; speakers do."}]},
    {id:"w1u13-q29", lesson:"w1u13-l5", level:1, q:"What does “start late” mean for a very short story?", options:[
      {t:"Write the story late at night", why:"That is not the meaning."},
      {t:"Begin near the turning point; add background in details", ok:true, why:"A very short story has no room to warm up."},
      {t:"Put the title at the end", why:"That is not the meaning."},
      {t:"Start with the character’s childhood, so readers understand everything that happens later", why:"That is starting early."}]},
    {id:"w1u13-q30", lesson:"w1u13-l5", level:2, q:"Which last line gives an open ending?", options:[
      {t:"“They married in June and lived happily for forty years.”", why:"It is a closed ending."},
      {t:"“It had all been a dream.”", why:"Cancels the story."},
      {t:"“She picked up the phone, and this time she let it ring.”", ok:true, why:"The turn has happened; the answer is left to the reader."},
      {t:"“And that is why you should always tell the truth.”", why:"It is a stated moral that closes the story."}]},
    {id:"w1u13-q31", lesson:"w1u13-l5", level:2, q:"What makes a twist ending fair?", options:[
      {t:"It is as surprising as possible, with no clues", why:"No clues make it feel like a trick."},
      {t:"It comes in the first line", why:"Then it isn’t an ending."},
      {t:"It is explained in a long final paragraph", why:"Explaining weakens it."},
      {t:"Earlier clues let readers look back and see it coming", ok:true, why:"The surprise is earned."}]},
    {id:"w1u13-q32", lesson:"w1u13-l5", level:3, q:"In “Mujina,” the merchant runs from a faceless woman to a noodle seller, who also turns out to have no face. Why does this ending work?", options:[
      {t:"His safe place is not safe, and the story stops there", ok:true, why:"A pattern of two, and an ending that leaves the rest to the reader."},
      {t:"It explains where the ghosts come from", why:"It explains almost nothing."},
      {t:"It gives the merchant a happy ending", why:"The light goes out on his terror."},
      {t:"It introduces a new main character at the end, so the story can continue in a second part", why:"The noodle seller repeats the horror; he is not a new main character."}]},
    {id:"w1u13-q33", lesson:"w1u13-l5", level:2, q:"Which title does the most work for a very short story about a girl waiting for a letter that never comes?", options:[
      {t:"“A Girl”", why:"It is too general."},
      {t:"“Waiting for a Letter That Never Comes”", why:"It gives away the ending."},
      {t:"“My Story”", why:"Says nothing."},
      {t:"“Return Address”", ok:true, why:"A clue with a second meaning: the address she would write back to, and the hope that someone, or something, will return."}]},
    {id:"w1u13-q34", lesson:"w1u13-l5", level:1, q:"Which is a very old form of very short story?", options:[
      {t:"The fable", ok:true, why:"From Aesop to the Panchatantra, fables are short and very old."},
      {t:"The novel", why:"Novels are long."},
      {t:"The novella", why:"A novella is longer than a short story."},
      {t:"The screenplay", why:"It is a script, and it is not especially short."}]},
    {id:"w1u13-q35", lesson:"w1u13-l5", level:2, q:"When you revise a story, what should you usually check first?", options:[
      {t:"Dialogue punctuation", why:"Small things come last."},
      {t:"Spelling", why:"Small things come last."},
      {t:"Whether the main character’s want is specific and clear", ok:true, why:"The want holds the story together; fix it before polishing lines."},
      {t:"The font", why:"That is not part of revising the story itself."}]}
  ]
});

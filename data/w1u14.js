/* Writing Craft · Unit 14 · Poetry and playing with language */
ICA.addUnit({
  id:"w1u14", track:"w1", n:14, title:"Poetry and playing with language", icon:"🪶",
  blurb:"Poems use the same English as emails and reports, with every word, sound and line break chosen on purpose. In this unit you write images that readers can see, listen to the sounds of your words, decide where lines end, and try forms from many traditions: haiku, pantun, ghazal, sonnet and free verse. You also learn to read a poem slowly and say what you notice. You start and finish by writing a short poem about the same small thing, so you can see what changed.",
  goals:[
    "Write images that let a reader see, hear, touch, taste or smell, and trust them without explaining",
    "Use sound on purpose: full and slant rhyme, alliteration, assonance, stress and repetition",
    "Decide where a line ends, and use end-stopped lines, enjambment and stanzas for effect",
    "Write in forms from several traditions, including haiku, pantun, ghazal and sonnet, and say where each one comes from",
    "Read a poem closely, separate the speaker from the poet, and back up what you notice with words from the poem",
    "Revise a poem with a short checklist and compare it with your first try"
  ],
  read:[
    {book:"ecw", where:"Poetry, Chapter 8 “Go to the Image”", note:"Images and why poems lean on them."},
    {book:"ntu", where:"Chapter 2 “Welcome, Reader: Reading Poetry”", note:"How to read a poem with patience and pleasure."},
    {book:"ecw", where:"Poetry, Chapter 7 “Forms, Forms, Forms”", note:"Optional. Traditional forms and why poets still use them."}
  ],
  sources:[
    {t:"Elements of Creative Writing, 2nd edition (Rod Library, University of Northern Iowa; text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},
    {t:"Naming the Unnameable: An Approach to Poetry for New Generations (Open SUNY Textbooks, CC BY-NC-SA 4.0)", url:"https://milnepublishing.geneseo.edu/naming-the-unnameable/"},
    {t:"Academy of American Poets glossary: Ghazal", url:"https://poets.org/glossary/ghazal"},
    {t:"Poetry Foundation glossary: Ghazal", url:"https://www.poetryfoundation.org/education/glossary/ghazal"}
  ],
  checkpoint:["w1u14-q03","w1u14-q10","w1u14-q17","w1u14-q24","w1u14-q31"],
  lessons:[
  /* ===================== LESSON 1 · Images ===================== */
  {id:"w1u14-l1", title:"Images: help the reader see", minutes:60,
   hook:{q:"Here are two first lines for a poem about missing someone. Which one makes you see something?", options:["“I feel so lonely and sad without you every single day.”","“Your blue mug still hangs on the second hook.”","Both work the same way, because both are about missing someone"], answer:1,
     reveal:"**The blue mug.** The first line names a feeling, so the reader has nothing to look at. The second line gives one object in one place, and the reader feels the missing person in it. That is an **image**. Poets in many languages build poems from images like this one. This lesson shows how."},
   goals:["Say what a poem is, and why it is not a puzzle or a list of rules","Write images that use the five senses","Turn abstract words into concrete images","Write fresh comparisons, and trust an image without explaining it"],
   learn:[
    {h:"What a poem can do", body:[
      {lead:"A poem is writing in which every word, sound and line break is chosen on purpose."},
      "You meet poems more often than you may think: in songs, birthday cards, wedding speeches, children’s books, prayers, and posts after a sad day. People turn to poems when ordinary sentences feel too small.",
      "Poems are usually short, so readers go slowly and read them more than once. That gives every word extra weight. The skills in this unit also help your other writing: a clear image, a sentence with a good sound, and a careful last word all make an email or a story stronger too."
    ]},
    {h:"Two myths about poems", body:[
      "Two beliefs stop many people from writing poems. Both are myths.",
      {list:["**“Poems must rhyme.”** Many poems rhyme, and many great poems don’t. Much of the poetry published in English today doesn’t use regular rhyme. Lesson 2 shows how to use rhyme well when you choose it.","**“Poems must be hard to understand.”** Some poems are difficult. Many are clear, and say something true in plain words. You can write that kind of poem in your second or third language."]},
      {tip:"If English is not your first language, you have an advantage: you notice words that native speakers stop hearing. Many poets write between two or more languages."},
      {key:"A poem is short, chosen writing. You don’t need fancy words, rhyme or a hidden meaning."}
    ]},
    {h:"Your starting poem", body:[
      "Before you learn anything new, write one short poem. In lesson 5 you will write about the same thing again, and the Writing Lab will show the two poems side by side. Don’t study first. Write what feels right today.",
      {lab:"write", tool:"draft", task:"w1u14-l1-s0", words:[20,150], textLabel:"Your brief", t:"Starting task: a short poem about a small thing",
       prompt:"Write a short poem of 6 to 14 lines about one small thing you see often: a cup, a bus stop, a plant, a window, a pair of shoes. Write quickly, don’t polish, then save.",
       text:"**Starting task: a short poem about a small thing.**\n\nChoose one small thing that you see often. It can be at home, at work, on your way somewhere or in a store.\n\n**Your job:** write a poem of 6 to 14 lines about it. It doesn’t need to rhyme. Write in the way that feels natural to you today.\n\nNote what you chose, because in lesson 5 you will write about the same thing again.\n\nThere is no wrong answer. Keep it free of private details about you or other people.",
       rubric:["My poem is about one small thing that I see often","It has 6 to 14 lines","I wrote quickly and didn’t polish","I noted what I wrote about, for lesson 5","I saved it in the lab"]},
      "The lab saves your poem on this device. You will not see a model for this task now. Lesson 5 has one."
    ]},
    {h:"What an image is", body:[
      "A **[[poetic-image|poetic image]]** is a group of words that lets the reader see, hear, touch, taste or smell something in their mind. It is a kind of [[sensory-detail|sensory detail]], chosen with care and placed where it matters.",
      {table:[["Sense","An image"],["Sight","a child’s red glove on the bus seat"],["Sound","the fridge clicks off, and the room gets bigger"],["Touch","a warm coin from someone else’s pocket"],["Taste","tea left too long, bitter at the edges"],["Smell","wet cardboard and oranges at the market"]]},
      "In the early 1910s, a group of poets writing in English made the image the center of the poem. They called themselves **[[imagism|Imagists]]**. Their ideas were simple: treat the thing directly, use no word that doesn’t help, and let the rhythm follow the phrase, not a fixed beat.",
      "Two famous short poems from that time show the idea. In “In a Station of the Metro” (1913), Ezra Pound sets the faces of a crowd in a train station beside “petals on a wet, black bough.” The poem has two lines, and it doesn’t use the word *like*. The reader makes the link. In William Carlos Williams’s “The Red Wheelbarrow” (1923), a few short lines show a red wheelbarrow, rain water and white chickens, and say that much depends on them.",
      "Poets in other traditions use images in the same way. Lesson 4 shows haiku, which often build a whole poem from two images side by side."
    ]},
    {h:"From abstract words to images", body:[
      "An [[abstract-word|abstract word]] names an idea or a feeling: *love, freedom, sadness, home, time*. Readers understand it, but they can’t see it. A [[concrete-word|concrete word]] names something you can see, hear, touch, taste or smell. The Unit 3 lesson on {{precise-concrete-words|precise and concrete words}} showed this for everyday writing. Poems need it even more.",
      "One way to find an image is to climb down a ladder, from the abstract idea to one thing in one place.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="w14a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-rose" x="30" y="6" width="280" height="54" rx="8" stroke-width="2"/><text x="170" y="28" text-anchor="middle" font-weight="bold">Abstract</text><text class="s" x="170" y="47" text-anchor="middle">loneliness</text><path class="d-ink" d="M170 60 V76" stroke-width="2" marker-end="url(#w14a1)"/><rect class="d-panel" x="30" y="80" width="280" height="54" rx="8" stroke-width="2"/><text x="170" y="102" text-anchor="middle" font-weight="bold">General</text><text class="s" x="170" y="121" text-anchor="middle">an empty home</text><path class="d-ink" d="M170 134 V150" stroke-width="2" marker-end="url(#w14a1)"/><rect class="d-panel" x="30" y="154" width="280" height="54" rx="8" stroke-width="2"/><text x="170" y="176" text-anchor="middle" font-weight="bold">Specific</text><text class="s" x="170" y="195" text-anchor="middle">a small kitchen at night</text><path class="d-ink" d="M170 208 V224" stroke-width="2" marker-end="url(#w14a1)"/><rect class="d-sage" x="30" y="228" width="280" height="66" rx="8" stroke-width="2"/><text x="170" y="250" text-anchor="middle" font-weight="bold">Image</text><text class="s" x="170" y="268" text-anchor="middle">one cup drying on the rack,</text><text class="s" x="170" y="284" text-anchor="middle">upside down</text></svg>', alt:"A ladder of four boxes joined by arrows going down. Abstract: loneliness. General: an empty home. Specific: a small kitchen at night. Image: one cup drying on the rack, upside down.", cap:"Climb down from an idea to one thing in one place."},
      "The image at the bottom never says *lonely*. The reader feels it, because one cup means one person. That is [[showing-and-telling|showing, not telling]], which Unit 3 introduced."
    ]},
    {h:"Ifeoma’s poem: before and after", body:[
      "Ifeoma moved to a new city for work. Here is her first draft of a poem about it:",
      {ex:"Missing Home\n\nI miss my home so much.\nIt was beautiful and warm.\nNow I feel lonely and sad.\nI want to go back one day.", label:"Before"},
      {ex:"New Balcony\n\nI planted my mother’s chili seeds\nin a yogurt tub.\nEvery morning I check the soil\nthe way she checked the sky.", label:"After"},
      "The first draft names feelings and ideas: *miss, beautiful, warm, lonely, sad, home*. Each one is true, but the reader has nothing to see.",
      "The second draft has no feeling words at all. It gives a plant, a yogurt tub, the soil and the sky. The last line links the speaker to her mother through one small daily habit, and the reader feels the distance between them. The poem also got shorter. Images often do more with fewer words."
    ]},
    {h:"Climb down the ladder", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Each line below names an abstract feeling or idea. For each one, write one image: one thing, in one place, that a reader could see, hear, touch, taste or smell. Don’t use the abstract word in your image.",
      {ol:["“I was so nervous before the interview.”","“Our grandmother’s house was full of love.”","“The city never stops.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**Nervous:** “I read the same line of my notes six times, and my coffee went cold.” The reader sees the nerves in what the hands and eyes do.","**Love:** “Every chair in her kitchen had a cushion she had sewn from our old shirts.” The love is in the work and the shirts, not in the word.","**The city never stops:** “At 3 a.m. the bakery truck idles by the closed bank, its engine warm.” One moment in the middle of the night shows a city still working."]},
      "Your images will be different, and that is the point. Check two things. Is there one thing in one place? Could a reader see, hear, touch, taste or smell it?"
    ]},
    {h:"Fresh comparisons", body:[
      "A comparison puts two things side by side so the reader sees the first one better. A [[simile]] uses *like* or *as*. A [[metaphor]] says one thing is another. Unit 3 introduced both in {{showing-telling-figurative|showing, telling and figurative language}}.",
      "In a poem, a comparison has to be fresh. A [[cliche|cliché]] such as “cold as ice” or “a heart of gold” is used so often that readers no longer see anything.",
      {table:[["Tired comparison","Fresher comparison"],["The moon was like a silver coin.","The moon, a thumbprint on the window."],["Her laugh was music to my ears.","Her laugh fell out like coins from a dropped purse."],["The office was a zoo.","The office phones rang in turns, like birds waking up."],["Time flies.","The calendar on the fridge lost its pages before we read them."]]},
      "Good comparisons often come from the world of the poem. A poem about a kitchen can compare things to bread, steam or knives. A poem about a hospital can compare things to tubes, lights or forms. A comparison from a far-away world can break the mood.",
      {tip:"Write the first comparison that comes to mind, then cross it out and write two more. The third one is often the freshest."}
    ]},
    {h:"Trust the image", body:[
      "Many first drafts give an image and then explain it. The explanation takes away the reader’s part of the work, which is often the best part.",
      {ex:"Before:\nMy father’s boots by the door,\nstill shaped like his feet.\nThis shows how much I miss him.\n\nAfter:\nMy father’s boots by the door,\nstill shaped like his feet.", label:"Cut the explanation"},
      "The third line of the first version tells the reader what to feel. Without it, the poem ends on the boots, and the reader feels the missing father without being told.",
      "A poem can still use abstract words. Many good poems have one or two. Use them where an image has already earned them, not in place of images.",
      {key:"Show the thing. Let the reader feel it. Don’t explain the feeling afterward."}
    ]},
    {h:"Write an image poem", body:[
      {h:"Your turn 2"},
      "Now write a short image poem in the lab.",
      {lab:"write", tool:"draft", task:"w1u14-l1-s2", words:[25,100], textLabel:"Your brief", t:"Your turn 2: an image poem about a place",
       prompt:"Write a poem of 5 to 8 lines about one place at one time of day. Fill it with images from at least three senses, use at most one feeling word, include one fresh comparison, and end on an image, not an explanation.",
       text:"**An image poem about a place.**\n\nChoose a place you know: a kitchen, a bus stop, a market, a laundromat, a park bench, an office before anyone arrives. Choose one time of day.\n\n**Your job:** write 5 to 8 lines. It doesn’t need to rhyme.\n\nFirst, list ten things you could see, hear, touch, taste or smell there.\nThen choose the four or five best ones.\nNext, add one fresh comparison. Write three and keep the freshest.\nFinally, end the poem on an image.\n\nUse at most one feeling word, such as *happy* or *tired*. Don’t include anything private about you or other people.",
       rubric:["My poem is about one place at one time of day","It has images from at least three senses","I used at most one feeling word","There is one fresh comparison, not a cliché","The last line is an image, not an explanation"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Laundromat, 10 p.m.\n\nThe machines hum in one long vowel.\nSomeone’s red sweater turns and turns\nlike a slow fish behind the glass.\nThe air tastes of soap and warm coins.\nA folded note on the bench says *back soon*.\nThe dryer stops. The quiet is warm.", label:"A model image poem"},
      {list:["**One place, one time:** a laundromat at 10 p.m.","**Three senses or more:** the poem uses sound (the hum), sight (the red sweater and the note), taste and smell (soap and warm coins) and touch (the warm quiet).","**No feeling words.** The poem never says *lonely* or *peaceful*. The note and the quiet carry the mood.","**One fresh comparison:** a sweater turns like a slow fish. It comes from what you can see through the round glass.","**The ending is an image.** “The quiet is warm” mixes sound and touch, and stops there.","Your poem may be about a very different place. Check it against the rubric, not against this model."]}
    ]},
    {h:"Fix the clichés", body:[
      {h:"Your turn 3"},
      "Use paper or a notes app. This short poem has three clichés and one line that explains. Rewrite it with fresh images. Keep the same scene: a train station on a winter morning.",
      {ex:"Winter Station\n\nThe wind was cold as ice.\nPeople rushed like busy bees.\nThe train was as slow as a snail.\nIt made me feel that life is hard.", label:"The poem"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Winter Station\n\nThe wind finds the gap in every scarf.\nCoats press toward the yellow line,\nnobody speaking, breath in small clouds.\nThe train arrives with its windows fogged,\nthe faces inside already half asleep.", label:"A model rewrite"},
      {list:["**“Cold as ice” became an action:** the wind finds the gap in every scarf. You feel the cold on your neck.","**“Like busy bees” became something you see:** coats moving toward the yellow line, and breath in small clouds.","**“As slow as a snail” is gone.** The sleepy faces in the fogged windows show a tired morning instead.","**The explaining line is cut.** The reader can feel that life is hard without being told."]},
      "Your rewrite may keep one comparison. That is fine if it is fresh and fits the station."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Naming feelings: “I was so sad.”","One thing in one place that carries the feeling"],["Big abstract words: love, time, freedom","Climb down the ladder to an image"],["Clichés: cold as ice, a heart of gold","Write three comparisons and keep the freshest"],["A comparison from a far-away world","Compare with things from the poem’s own world"],["Explaining the image in the last line","End on the image; trust the reader"],["Using long, rare words to sound poetic","Plain, exact words; poems don’t need fancy vocabulary"]]}
    ]},
    {h:"Key words", body:[{terms:["poetic-image","imagism","sensory-detail","abstract-word","concrete-word","simile","metaphor","cliche"]}]}
   ],
   try:[
    {id:"w1u14-l1-x1", after:1, type:"mcq", q:"Which statement about poems is accurate?", options:[
      {t:"A poem has to rhyme, or most readers won’t accept it as a real poem", why:"Many poems rhyme, but much of the poetry published in English today doesn’t use regular rhyme."},
      {t:"A poem is good only if most readers find it hard to understand", why:"Some good poems are difficult, and many are clear. Difficulty isn’t the goal."},
      {t:"Words, sounds and line breaks in a poem are chosen on purpose", ok:true, why:"That is what makes a poem different from ordinary prose: every choice counts, because readers go slowly."},
      {t:"Poems should be written only in a writer’s first language", why:"Many poets write in a second language or mix languages. A fresh ear for English can help."}]},
    {id:"w1u14-l1-x2", after:3, type:"sort", q:"Sort each line from a draft poem. Is it an image, or does it name a feeling or idea?", buckets:["Image","Names a feeling or idea"], items:[
      {t:"Rain ticks on the bus shelter roof.", b:0, why:"You can hear it, and you can picture the shelter."},
      {t:"I felt hopeful about the future.", b:1, why:"*Hopeful* and *future* are abstract. There is nothing to see."},
      {t:"Her keys, still warm from her pocket.", b:0, why:"It uses touch and sight: one small thing, in one moment."},
      {t:"Life is a beautiful mystery.", b:1, why:"It has three abstract ideas and no image."},
      {t:"The smell of fried onions on the stairs.", b:0, why:"It is a smell in a place, so the reader is there."},
      {t:"Our friendship meant so much to me.", b:1, why:"It names a feeling. An image would show the friendship."}]},
    {id:"w1u14-l1-x3", after:3, type:"mcq", q:"Ezra Pound’s two-line poem “In a Station of the Metro” sets the faces in a crowd beside “petals on a wet, black bough.” How does it make the comparison?", options:[
      {t:"It sets the images side by side; the reader links them", ok:true, why:"There is no *like* or *as*. The reader sees the faces and the petals together and connects them."},
      {t:"It explains in a third line what the comparison means", why:"The poem has only two lines, and it never explains."},
      {t:"It uses a simile with *like* to join the faces and the petals", why:"The poem doesn’t use *like* or *as*. The images just stand next to each other."},
      {t:"It names the feeling the crowd gives the speaker", why:"No feeling is named. The images carry it."}]},
    {id:"w1u14-l1-x4", after:4, type:"order", q:"Put these steps down the ladder, from the most abstract to the image.", items:[
      {t:"freedom", why:"It is an abstract idea. Readers understand it but can’t see it."},
      {t:"a day off", why:"It is more concrete than *freedom*, but it is still general, with nothing to see."},
      {t:"a Sunday morning with nowhere to go", why:"It is specific: it gives a time and a situation."},
      {t:"bare feet on the cool kitchen tiles at 10 a.m.", why:"It is an image: one thing, one place, one moment, and a sense of touch."}]},
    {id:"w1u14-l1-x5", after:5, type:"mcq", q:"In Ifeoma’s second draft, why does the line “the way she checked the sky” work better than “I miss my mother”?", options:[
      {t:"It is longer, and longer lines sound more poetic", why:"Length isn’t the reason. The second draft is shorter overall."},
      {t:"It uses a rare word that makes the whole poem sound serious and important", why:"Every word in it is plain. Its power comes from the picture, not the vocabulary."},
      {t:"It tells the reader exactly which feeling to have", why:"It doesn’t name any feeling. That is why it works."},
      {t:"It shows a habit she shares with her mother, far away", ok:true, why:"The reader sees two people doing the same small thing far apart, and feels the distance without being told."}]},
    {id:"w1u14-l1-x6", after:8, type:"spot", q:"Tap the clichés in this draft.", ask:"is a cliché", parts:[
      {t:"The sun came up like a big ball of fire.", flag:true, why:"It is a comparison used so often that readers see nothing new."},
      " ",
      {t:"The street sweeper’s broom left curved lines in the dust.", flag:false, why:"It is a fresh image. It is exact, and you can see it."},
      " ",
      {t:"My neighbor has a heart of gold.", flag:true, why:"It is a cliché. Show one thing the neighbor does instead."},
      " ",
      {t:"She leaves a bag of lemons on my door handle every Friday.", flag:false, why:"It is a concrete action that shows kindness without naming it."},
      " ",
      {t:"Time flies when you’re having fun.", flag:true, why:"It is a saying, not an image."}]},
    {id:"w1u14-l1-x7", after:8, type:"mcq", q:"Dmitri is writing a poem about his grandmother’s bakery. Which comparison fits the world of his poem best?", options:[
      {t:"The morning was as quiet as outer space.", why:"Outer space is far from a bakery, and the comparison breaks the mood."},
      {t:"The sky turned the gold of a good crust.", ok:true, why:"It comes from the bakery’s own world, so it keeps the reader inside the poem."},
      {t:"The streetlights were shining like the stars in the night sky.", why:"It is a tired comparison, and it is not from the poem’s world."},
      {t:"The morning was as busy as a beehive.", why:"It is a cliché that readers have seen many times."}]},
    {id:"w1u14-l1-x8", after:9, type:"mcq", q:"Hana’s poem ends: “The empty swing still moves a little. / This shows that childhood is over.” (The slash shows where the line breaks.) What would improve the ending most?", options:[
      {t:"Add a third line that explains the feeling in more detail", why:"More explanation takes even more of the reader’s work away."},
      {t:"Change “a little” to “very much”", why:"That changes the image but keeps the explaining line."},
      {t:"Cut the second line and end on the swing", ok:true, why:"The swing already carries the feeling. Ending on the image trusts the reader."},
      {t:"Replace the swing with the word “childhood”", why:"That swaps an image for an abstract word, which is the opposite of what the poem needs."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Keep an image notebook for three days", how:["Each day, write down three images you notice: one thing, in one place, with one sense.","Use a notebook or a notes app. Write fast; don’t try to make them poems yet.","At the end, circle the image you like most. You may use it in lesson 2 or 3."]},
      {t:"Fix one tired comparison", how:["Find one cliché in something you wrote: a card, a post, an email.","Write three fresher comparisons for it, and choose the one that fits the situation best."]},
      {t:"Reflect", how:["Which sense do you use most in your images? Which one do you almost never use?","Which was harder: finding images, or not explaining them?"]}
     ],
     proof:"A starting poem and an image poem in the Writing Lab. A rewrite of the station poem. An image notebook with at least nine images."},
   read:[
    {book:"ecw", where:"Poetry, Chapter 8 “Go to the Image”", note:"Why images carry poems, with exercises."},
    {book:"ntu", where:"Chapter 3 “Images”", note:"Optional. More practice with images from all five senses."}
   ]
  },
  /* ===================== LESSON 2 · Sound ===================== */
  {id:"w1u14-l2", title:"Sound: rhyme, rhythm and wordplay", minutes:65,
   hook:{q:"Say both lines aloud. Which one sounds more like a storm?", options:["“All night the wind worried the wires and rattled the roof.”","“The storm was very loud, and it went on for a long time.”","They sound the same, because they say the same thing"], answer:0,
     reveal:"**The first line.** Its *w* sounds blow (*wind, worried, wires*), and its *r* sounds shake (*rattled, roof*). The second line tells you the storm was loud. The first lets you hear it. This lesson shows how poets use the sounds of words: rhyme, repeated sounds, stress, repetition, and plain fun with words."},
   goals:["Use full and slant rhyme, and avoid forced rhyme","Hear and use alliteration, assonance and consonance","Mark stressed syllables and recognize a regular meter","Use repetition, a refrain and wordplay on purpose"],
   learn:[
    {h:"Poems are written for the ear", body:[
      {lead:"Poems began as something people said, sang and remembered, long before they were printed."},
      "Many poems are still made to be heard: at weddings, funerals and festivals, in songs, in spoken-word shows and in children’s games. Even a poem read in silence has a sound in the reader’s head.",
      "So a poet chooses words for their sound as well as their meaning. Two words can mean almost the same thing and sound very different: *the river slid* and *the river hurried*. One is smooth; the other is quick.",
      "The best test is your own voice. Unit 6 introduced the [[read-aloud-check|read-aloud check]] for any draft. For a poem it is essential. You can also use the **Read aloud** tool in the Writing Lab to hear your poem in a computer voice. It won’t sound like a person, but it shows where a line stumbles.",
      {key:"Read every poem aloud: the ones you read and the ones you write."}
    ]},
    {h:"Rhyme: full, slant and forced", body:[
      "A **[[full-rhyme|full rhyme]]** repeats the last stressed vowel and every sound after it: *night* and *light*, *table* and *able*. A **[[slant-rhyme|slant rhyme]]** is close but not exact. It keeps some of those sounds and changes others: *stone* and *sun*, *home* and *room*, *rain* and *ran*.",
      {table:[["Kind","Examples","Effect"],["Full rhyme","bread and said, rain and train","Clear and closed, like a click"],["Slant rhyme","bread and bird, rain and run","Softer, less expected"],["No rhyme","bread and table","Sounds like speech"]]},
      "Poets describe a rhyme pattern with letters. Each new end sound gets the next letter. A four-line stanza whose lines end *night, rain, light, train* has the **[[rhyme-scheme|rhyme scheme]]** *abab*."
    ]},
    {h:"When rhyme goes wrong", body:[
      "Rhyme can go wrong. A **[[forced-rhyme|forced rhyme]]** is a word chosen only because it rhymes, or word order twisted to put the rhyme at the end:",
      {ex:"Forced:\nI walked into the town today,\nto buy some bread I went my way.\n\nFreer:\nI walked into town for bread today.\nThe baker’s hands were white with flour.", label:"A forced rhyme, and a freer version"},
      "*I went my way* adds nothing. It is there because *way* rhymes with *today*, and *to buy some bread I went* is word order nobody speaks. If you choose rhyme, the sentences must still sound like a person talking. Slant rhyme gives you many more words to choose from."
    ]},
    {h:"Sounds inside the line", body:[
      "Sound also repeats inside lines, not only at the ends.",
      {list:["**[[alliteration|Alliteration]]** repeats the first consonant sound of nearby words: *wind worried the wires*.","**[[assonance|Assonance]]** repeats vowel sounds: *the light of a high white kite*.","**[[consonance|Consonance]]** repeats consonant sounds, often at the ends of words: *a black truck parked in the dark*."]},
      "Listen for sounds, not letters. *Cat* and *kite* alliterate, because both start with a *k* sound. *Cat* and *city* don’t.",
      "Gerard Manley Hopkins, an English poet (1844–1889), filled his lines with sound. His poem “Pied Beauty” (written in 1877, published in 1918) praises spotted and many-colored things. Read these three lines aloud:",
      {ex:"Fresh-firecoal chestnut-falls; finches’ wings;\nLandscape plotted and pieced—fold, fallow, and plough;\n…\nWith swift, slow; sweet, sour; adazzle, dim;", label:"Lines 4, 5 and 9 of “Pied Beauty” (Hopkins, written 1877)"},
      "Notice the *f* sounds in the first two lines (*fresh, firecoal, falls, finches, fold, fallow*), the *p* and *l* sounds in *plotted and pieced*, and the pairs of opposites in the third line, each pair tied by sound: *swift, slow; sweet, sour*. The words seem to jump. That matches what the poem praises: things that change and sparkle. (*Plough* is the British spelling of *plow*.)",
      {tip:"Don’t pile up sound everywhere. One line with strong alliteration stands out. A whole poem of it sounds like a tongue twister."}
    ]},
    {h:"Stress and meter", body:[
      "Every English word of two or more syllables has one syllable said more strongly: *WIN-dow*, *to-MOR-row*. This is called [[word-stress|word stress]]. In a line of poetry, the strong syllables make a beat.",
      "When the beat follows a regular pattern, the poem has a **[[meter]]**. The most common unit in English is the **[[iamb]]**: a weak syllable then a strong one, *da-DUM*, as in *a-WAY* or *the SUN*. Five iambs in a line make **[[iambic-pentameter|iambic pentameter]]**, the meter of Shakespeare’s plays and sonnets.",
      {fig:'<svg viewBox="0 0 340 296"><text x="170" y="18" text-anchor="middle" font-weight="bold">Five iambs: da-DUM × 5</text><text class="s" x="58" y="42" text-anchor="middle">weak</text><text class="s" x="190" y="42" text-anchor="middle">strong</text><text class="s" x="22" y="74" text-anchor="middle">1</text><rect class="d-panel" x="36" y="52" width="88" height="36" rx="6" stroke-width="2"/><text x="80" y="75" text-anchor="middle">my</text><rect class="d-gold" x="134" y="52" width="160" height="36" rx="6" stroke-width="2"/><text x="214" y="75" text-anchor="middle" font-weight="bold">MIS</text><text class="s" x="22" y="118" text-anchor="middle">2</text><rect class="d-panel" x="36" y="96" width="88" height="36" rx="6" stroke-width="2"/><text x="80" y="119" text-anchor="middle">tress’</text><rect class="d-gold" x="134" y="96" width="160" height="36" rx="6" stroke-width="2"/><text x="214" y="119" text-anchor="middle" font-weight="bold">EYES</text><text class="s" x="22" y="162" text-anchor="middle">3</text><rect class="d-panel" x="36" y="140" width="88" height="36" rx="6" stroke-width="2"/><text x="80" y="163" text-anchor="middle">are</text><rect class="d-gold" x="134" y="140" width="160" height="36" rx="6" stroke-width="2"/><text x="214" y="163" text-anchor="middle" font-weight="bold">NOTH</text><text class="s" x="22" y="206" text-anchor="middle">4</text><rect class="d-panel" x="36" y="184" width="88" height="36" rx="6" stroke-width="2"/><text x="80" y="207" text-anchor="middle">ing</text><rect class="d-gold" x="134" y="184" width="160" height="36" rx="6" stroke-width="2"/><text x="214" y="207" text-anchor="middle" font-weight="bold">LIKE</text><text class="s" x="22" y="250" text-anchor="middle">5</text><rect class="d-panel" x="36" y="228" width="88" height="36" rx="6" stroke-width="2"/><text x="80" y="251" text-anchor="middle">the</text><rect class="d-gold" x="134" y="228" width="160" height="36" rx="6" stroke-width="2"/><text x="214" y="251" text-anchor="middle" font-weight="bold">SUN</text><text class="s" x="170" y="288" text-anchor="middle">“My mistress’ eyes are nothing like the sun”</text></svg>', alt:"Shakespeare’s line “My mistress’ eyes are nothing like the sun” split into five pairs of syllables. In each pair the first syllable is weak and the second is strong: my MIS, tress’ EYES, are NOTH, ing LIKE, the SUN.", cap:"The first line of Shakespeare’s Sonnet 130, in iambic pentameter."},
      "Meter is a pattern, not a cage. Spoken naturally, *like* in that line is lighter than *eyes* or *sun*, and the pattern still carries it. Good poets vary the beat a little so the line sounds like a voice, not a machine.",
      "Many poems written today don’t use a regular meter. They still have rhythm: short words that land hard, long words that flow, and pauses. The {{sentence-length-rhythm|sentence rhythm}} you met in Unit 2 matters in poems too."
    ]},
    {h:"Hear the beat", body:[
      {h:"Your turn 1"},
      "Read each line aloud twice, slowly. On paper, write the line and underline or capitalize the stressed syllables. Then count them.",
      {ol:["The kettle sings, the window fogs.","She folded the letter and put it away.","Rain. Then more rain."]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**1. the KET-tle SINGS, the WIN-dow FOGS** (4 stresses). It has a regular *da-DUM* beat: four iambs.","**2. she FOLD-ed the LET-ter and PUT it a-WAY** (4 stresses). Here two weak syllables often come between the strong ones: *da-DUM-da-da-DUM*. The line rocks like a rocking chair.","**3. RAIN. then MORE RAIN** (3 stresses). Strong syllables stand side by side, with a period between them. Each one lands like a drop. Some readers also stress *then*. Both readings are fine."]},
      "If you marked a syllable differently, say the line again in a normal speaking voice. Stress in poems follows the way people speak, and speakers vary a little."
    ]},
    {h:"Repetition and refrain", body:[
      "Repeating words is often a mistake in a report. In a poem it can be the strongest tool you have.",
      {list:["**[[anaphora|Anaphora]]** repeats words at the start of lines: *When I… / When I… / When I…*. It builds a list and a rhythm. Lesson 3 shows a famous example by Walt Whitman.","A **[[refrain]]** is a line or phrase that comes back, often at the end of each stanza, like the chorus of a song.","**Repetition with a change** brings a line back with one word different. The small change catches the reader’s ear."]},
      {ex:"Before you leave, close the window.\nBefore you leave, feed the cat.\nBefore you leave, tell me the train time.\nBefore you leave, before you leave.", label:"Repetition with a change"},
      "The last line repeats the phrase with nothing after it. The list of chores stops, and the reader hears what the speaker wants to say: *don’t leave*. Lesson 4 shows forms built on repetition: the ghazal returns to the same word in every couplet, and some forms repeat whole lines."
    ]},
    {h:"Playing with words", body:[
      "Poetry is also play. Children do it naturally with rhymes, chants and made-up words. Adults can do it too.",
      {list:["A **[[pun]]** uses one word with two meanings, or two words that sound alike. A sign in a bakery: *We knead you*. A pun can be funny or sad: a poem about a lost job might call the office chair *the seat I can’t fill anymore*.","A **[[kenning]]** is a short, compound name for a thing, from Old English and Old Norse poetry. The sea becomes *the whale-road*, and the body becomes *the bone-house*. You can make your own: a phone could be *the pocket-glow*.","**New compounds** join words with hyphens. Hopkins wrote *couple-colour* for a sky of two colors and *fresh-firecoal* for chestnuts that shine like fresh coals.","**Other languages.** Many poets mix languages in one poem. One word from your first language can carry a sound or a meaning that English doesn’t have."]},
      {warn:"Puns depend on one language and often on one accent. In a poem for readers around the world, check that the pun still works if a reader knows only one of its meanings."}
    ]},
    {h:"Write a sound poem", body:[
      {h:"Your turn 2"},
      "Now write a short poem in the lab, then listen to it.",
      {lab:"write", tool:"aloud", task:"w1u14-l2-s2", words:[25,100], textLabel:"Your brief", t:"Your turn 2: a sound poem",
       prompt:"Write a poem of 6 to 10 lines about a machine or the weather, built on sound. Use alliteration and assonance, at least one rhyme (full or slant), and one line that repeats, with or without a change. Then listen to it in Read aloud and fix one line that stumbles.",
       text:"**A sound poem.**\n\nChoose a machine (a washing machine, a kettle, a printer, a bus) or a kind of weather (rain, wind, heat, snow).\n\n**Your job:** write 6 to 10 lines in which the sounds of the words match the sound of the thing.\n\nFirst, list words that sound like it: hums, ticks, rattles, hisses, drums.\nThen write lines that use alliteration and assonance.\nNext, add at least one rhyme, full or slant, and one line that comes back.\nFinally, play it in **Read aloud**. Find one line that stumbles, and fix it.\n\nNo sound effects spelled out letter by letter (*brrrrr*), and no forced rhymes.",
       rubric:["My poem has 6 to 10 lines about a machine or the weather","It uses alliteration and assonance","There is at least one rhyme, full or slant, with natural word order","One line comes back, with or without a change","I listened to it and fixed at least one line"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Washing Machine\n\nIt hums, it thumps, it hums again,\na drum of socks, a storm of shirts.\nThe floor shakes like a bus on gravel.\nRound and round the colors spin.\nIt hums, it thumps, it stops at last,\nand the whole house hears the quiet.", label:"A model sound poem"},
      {list:["**Alliteration:** *socks, storm, shirts* and *hums, house, hears*.","**Assonance:** the short *u* sound in *hums, thumps, drum*, like the low noise of the machine.","**Slant rhyme:** *again* and *spin*. It doesn’t click shut, and the poem keeps turning.","**A line that comes back with a change:** *It hums, it thumps, it hums again* becomes *it hums, it thumps, it stops at last*.","**The ending** is quiet after all the noise. Sound can stop as well as start.","Your poem may sound very different. Check it against the rubric."]}
    ]},
    {h:"Free a forced rhyme", body:[
      {h:"Your turn 3"},
      "Use paper or a notes app. This short poem rhymes, but the rhymes push the words around. Rewrite it so that every line sounds like natural speech. You may use slant rhyme or no rhyme. Keep the same small story.",
      {ex:"The bus was late, so there I stood,\nas cold as anyone ever could.\nA boy gave me his seat so kind,\nand that is what stays on my mind.", label:"The poem"},
      "A model and notes are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"The bus was late. I stood and stamped my feet.\nThe boy with the skateboard gave me his seat,\nthen stood all the way to the end of the line,\nhis headphones leaking a song I almost knew.", label:"A model rewrite"},
      {list:["**“So there I stood”** turned the word order around for the rhyme. *I stood and stamped my feet* is how people talk, and it adds an image.","**“As cold as anyone ever could”** was there for the rhyme with *stood*. It is gone.","**“So kind”** is twisted word order and a named feeling. The rewrite shows the kindness: he stands for the whole ride.","**“That is what stays on my mind”** explained the poem. The new ending is an image instead.","**Rhyme:** *feet* and *seat* are a full rhyme in natural word order. *Line* and *knew* don’t rhyme, and that is fine."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Forced rhyme: word order twisted for the rhyme","Natural word order; slant rhyme or no rhyme"],["A word chosen only because it rhymes","Choose for meaning first, then look for a rhyme"],["Sound piled into every line","Save strong sound for the lines that matter"],["Counting letters instead of sounds","Listen: *cat* and *kite* alliterate"],["A meter so strict it sounds like a machine","Let the beat bend to natural speech"],["Never reading the poem aloud","Read it, or play it in Read aloud, before you share it"]]}
    ]},
    {h:"Key words", body:[{terms:["full-rhyme","slant-rhyme","rhyme-scheme","forced-rhyme","alliteration","assonance","consonance"]}]},
    {h:"More key words", body:[{terms:["meter","iamb","iambic-pentameter","refrain","pun","kenning"]}]}
   ],
   try:[
    {id:"w1u14-l2-x1", after:1, type:"mcq", q:"Which pair is a **slant rhyme**?", options:[
      {t:"night and light", why:"This is a full rhyme: the vowel and the sounds after it are the same."},
      {t:"cat and hat", why:"This is a full rhyme."},
      {t:"stone and sun", ok:true, why:"The *s* and *n* sounds match, but the vowels differ. It is close, not exact."},
      {t:"tree and sea", why:"This is a full rhyme: both end in the same *ee* sound."}]},
    {id:"w1u14-l2-x2", after:2, type:"mcq", q:"A poem ends with two lines: “I opened the door, and there was she, / the friend I hoped again to see.” What is the problem?", options:[
      {t:"The lines don’t rhyme", why:"*She* and *see* rhyme fully. The rhyme isn’t the problem."},
      {t:"Poems should never rhyme in their last two lines, only in the middle", why:"There is no such rule. Many poems end on a rhyming couplet."},
      {t:"The rhyme is too surprising for readers to hear", why:"The rhyme is very easy to hear."},
      {t:"The word order is twisted to fit the rhymes", ok:true, why:"Nobody says *there was she* or *hoped again to see*. That is forced rhyme. *There she was* would sound natural."}]},
    {id:"w1u14-l2-x3", after:3, type:"match", q:"Match each sound pattern with an example.", pairs:[
      ["Alliteration","the big brown bus","The words share the same first consonant sound, a *b* sound."],
      ["Assonance","a high white kite in the light","The same long *i* vowel sound repeats."],
      ["Consonance","a black truck parked in the dark","A *k* sound repeats at the ends of words."],
      ["Full rhyme","rain and train","The last vowel and every sound after it match."]]},
    {id:"w1u14-l2-x4", after:3, type:"sort", q:"Listen to the sounds, not the letters. Which lines use alliteration?", buckets:["Alliteration","No alliteration"], items:[
      {t:"cold coffee in a cracked cup", b:0, why:"*Cold, coffee, cracked, cup* all start with a *k* sound."},
      {t:"a kind cat came to the kitchen", b:0, why:"*Kind, cat, came* and *kitchen* use different letters but the same *k* sound."},
      {t:"cats and cities", b:1, why:"They start with the same letter but different sounds: a *k* sound and an *s* sound."},
      {t:"silver salt on the sidewalk", b:0, why:"*Silver, salt, sidewalk* all start with an *s* sound."},
      {t:"the old man opened a window", b:1, why:"*Old* and *opened* start with the same vowel sound, but alliteration, as this lesson defines it, repeats a first consonant sound. No first consonant sound repeats here."}]},
    {id:"w1u14-l2-x5", after:4, type:"mcq", q:"Which line is in **iambic** rhythm (da-DUM, da-DUM…)?", options:[
      {t:"The bread is warm, the street is wet.", ok:true, why:"It reads the BREAD is WARM, the STREET is WET. That is four weak-strong pairs."},
      {t:"Hurry, hurry, nobody’s waiting.", why:"HUR-ry, HUR-ry starts strong-weak, the opposite pattern."},
      {t:"Rain. Snow. Wind.", why:"It has three strong syllables with no weak ones between them."},
      {t:"Underneath the umbrella of trees", why:"It mostly has two weak syllables before each strong one, not one."}]},
    {id:"w1u14-l2-x6", after:7, type:"mcq", q:"A poem repeats “Before you leave” at the start of four lines. The last line is only “Before you leave, before you leave.” What does the change do?", options:[
      {t:"It shows the writer ran out of ideas", why:"The change is a choice. It breaks the pattern on purpose."},
      {t:"It fixes a rhyme that was missing", why:"The change has nothing to do with rhyme."},
      {t:"It breaks the list, so we hear the real wish: don’t leave", ok:true, why:"With no chore after it, the phrase becomes the message."},
      {t:"It makes the poem longer, so the last stanza has the same length as the others", why:"Length isn’t the purpose. The effect is in the broken pattern."}]},
    {id:"w1u14-l2-x7", after:8, type:"mcq", q:"A florist’s card says: “Sorry I wasn’t there. I’m thinking of you, and I’m rooting for you.” Where is the pun?", options:[
      {t:"*thinking*, which can mean two things", why:"*Thinking of you* has one plain meaning here."},
      {t:"*rooting*: cheering someone on, and plant roots", ok:true, why:"One word, two meanings, and the second fits a card from a florist."},
      {t:"*sorry*, which sounds like another word", why:"*Sorry* has one meaning here and no sound-alike in play."},
      {t:"There is no pun, because every word in the card has only one meaning", why:"*Rooting* carries two meanings at once."}]},
    {id:"w1u14-l2-x8", after:8, type:"mcq", q:"Which is a **kenning**?", options:[
      {t:"*the sky-candle* for the sun", ok:true, why:"It is a short compound name that describes a thing in a new way, as Old English and Old Norse poets did."},
      {t:"*the sun is like a coin*", why:"That is a simile, with *like*."},
      {t:"*sun, sun, sun* at the start of three lines", why:"That is repetition, not a kenning."},
      {t:"*sun* and *fun* at the ends of two lines", why:"That is rhyme."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Listen for sound in the wild", how:["Notice sound patterns in songs, ads, slogans, children’s rhymes or proverbs, in any language you know.","Write down three examples (just a few words of each) and name the pattern: rhyme, alliteration, assonance or repetition."]},
      {t:"Read one poem aloud", how:["Choose a poem you like, from a book, a library website or a poetry site.","Read it aloud twice, slowly. Mark one line where the sound helps the meaning.","Don’t copy the poem into this lesson or share it; just keep your notes."]},
      {t:"Reflect", how:["Did reading your own poem aloud change any of your choices?","Which sound pattern comes most naturally to you? Which one would you like to try more?"]}
     ],
     proof:"A sound poem in the Writing Lab, checked with Read aloud. Your stress marks for three lines. A freer rewrite of the bus poem. Three sound patterns you noticed this week."},
   read:[
    {book:"ecw", where:"Poetry, Chapter 3 “Sound”", note:"How poets use rhyme, rhythm and repeated sounds."},
    {book:"ntu", where:"Chapter 6 “Acoustics”", note:"Optional. More sound exercises."}
   ]
  },
  /* ===================== LESSON 3 · The line ===================== */
  {id:"w1u14-l3", title:"The line and free verse", minutes:65,
   hook:{q:"Is free verse just prose cut into short lines?", options:["Yes. Any sentence becomes free verse if you press Enter often enough","No. It has no fixed meter or rhyme, but the poet chooses every line break for a reason","No. Free verse has no rules at all, so there is nothing to choose"], answer:1,
     reveal:"**Every line break is a choice.** Free verse drops a fixed meter and regular rhyme. It doesn’t drop control. Where a line ends changes where the reader pauses, which word they hear most, and sometimes what the sentence means. This lesson shows how to choose."},
   goals:["Explain what a line break does that a sentence break can’t","Use end-stopped lines and enjambment for effect","Use stanzas, white space and pauses inside lines","Write free verse with line breaks you can explain"],
   learn:[
    {h:"The line is the unit of a poem", body:[
      {lead:"Prose is built from sentences and paragraphs. A poem is built from lines."},
      "In prose, the line ends wherever the page or screen runs out. Change the screen, and the lines change. In a poem, the poet decides where each **[[poetic-line|line]]** ends, and the break stays the same on every screen.",
      "A line break does three things at once:",
      {list:["**A small pause.** Readers slow down at the end of a line, even when the sentence goes on.","**Weight on the last word.** The word before the break stays in the reader’s ear for a moment.","**White space.** The empty space to the right of the line is a kind of silence on the page."]},
      "Unit 4 showed how paragraph breaks guide readers through prose. Line breaks do the same job in a poem, on a smaller scale.",
      {key:"In a poem, the line is the unit of attention. Where it ends is a choice."}
    ]},
    {h:"End-stopped lines and enjambment", body:[
      "An **[[end-stopped-line|end-stopped line]]** ends where the sentence or phrase pauses anyway, often at a period or comma. It feels calm and complete.",
      "**[[enjambment|Enjambment]]** is when a sentence runs on past the end of a line. The reader’s eye has to jump to the next line to finish the thought. That small jump can create tension, speed or a surprise.",
      {fig:'<svg viewBox="0 0 340 280"><defs><marker id="w14a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="10" y="6" width="320" height="98" rx="8" stroke-width="2"/><text x="24" y="30" font-weight="bold">End-stopped</text><text x="24" y="58">She said she was done with waiting.</text><text class="s" x="24" y="86">One line, one complete thought.</text><rect class="d-gold" x="10" y="118" width="320" height="156" rx="8" stroke-width="2"/><text x="24" y="142" font-weight="bold">Enjambed</text><text x="24" y="172">She said she was done</text><path class="d-ink" d="M172 167 C 214 167, 214 196, 60 196" fill="none" stroke-width="2" marker-end="url(#w14a2)"/><text x="24" y="212">with waiting.</text><text class="s" x="24" y="242">For a moment, “done” sounds like</text><text class="s" x="24" y="260">giving up. Then the meaning turns.</text></svg>', alt:"Two boxes. End-stopped: “She said she was done with waiting,” one line, one complete thought. Enjambed: “She said she was done” on one line and “with waiting” on the next, with an arrow from the end of the first line to the start of the second. A note says that for a moment, “done” sounds like giving up; then the meaning turns.", cap:"The same words, broken two ways."},
      "In the enjambed version, the reader first hears *She said she was done*: finished, maybe giving up. The next line turns it around: she is done **with waiting**, so she is ready to act. The line break gave the sentence two meanings, one after the other.",
      "Most poems mix the two. End-stopped lines give rest. Enjambed lines pull the reader forward."
    ]},
    {h:"Long lines and short lines", body:[
      "The length of the lines sets the speed of a poem. Walt Whitman (1819–1892) wrote long lines that roll like speech. This poem first appeared in his book *Drum-Taps* (1865):",
      {ex:"When I heard the learn’d astronomer,\nWhen the proofs, the figures, were ranged in columns before me,\nWhen I was shown the charts and diagrams, to add, divide, and measure them,\nWhen I sitting heard the astronomer where he lectured with much applause in the lecture-room,\nHow soon unaccountable I became tired and sick,\nTill rising and gliding out I wander’d off by myself,\nIn the mystical moist night-air, and from time to time,\nLook’d up in perfect silence at the stars.", label:"“When I Heard the Learn’d Astronomer” (Walt Whitman, 1865)"},
      "Notice how the shape carries the meaning. The first four lines all start with *When* and grow longer and longer, like a lecture that won’t end. Then the speaker leaves. The lines get shorter, the sounds get softer (*mystical moist night-air*), and the last line is quiet: one person, the stars and silence. Whitman uses no rhyme and no fixed meter, but nothing is random."
    ]},
    {h:"Short lines", body:[
      "Short lines do the opposite. They slow the reader down, and each word gets more weight:",
      {ex:"The nurse\non the fourth floor\nturns off\none light\nat a time,\nas if the dark\nmight wake\nsomeone.", label:"Short lines (an example written for this lesson)"},
      "Read it aloud with a small pause at each line end. The poem moves as carefully as the nurse does."
    ]},
    {h:"Break a sentence into lines", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Here is one prose sentence:",
      {ex:"Every morning the baker on the corner props his door open with a sack of flour so the whole street can smell what he has been doing since four.", label:"The sentence", mono:false},
      {ol:["Break it into lines with **mostly end-stopped** lines, where each line ends at a natural pause.","Break it again with **enjambment**, so that at least two line endings give a small surprise or a strong word.","Read both versions aloud. Which ending word gets the most weight in each?"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Every morning\nthe baker on the corner\nprops his door open with a sack of flour\nso the whole street can smell\nwhat he has been doing since four.", label:"Mostly end-stopped"},
      {ex:"Every morning the baker\non the corner props\nhis door open with a sack\nof flour so the whole street\ncan smell what he has been doing\nsince four.", label:"With enjambment"},
      {list:["**The first version** is calm. Each line is a phrase you would say in one breath.","**The second version** pulls you forward. *Props* and *sack* hang at the ends of lines. The last line, *since four*, stands alone, so the reader feels how early the baker starts.","Your breaks may be different. What matters is that you can say why each line ends where it does."]}
    ]},
    {h:"Stanzas, white space and pauses", body:[
      "A **[[stanza]]** is a group of lines, with a blank line before the next group. Stanzas are a poem’s paragraphs. Two-line stanzas are called [[couplet|couplets]], three-line stanzas tercets, and four-line stanzas [[quatrain|quatrains]].",
      "A stanza break is a longer silence than a line break. Use it where the poem moves: to a new time, a new place or a new thought. Many poems keep the same stanza length all the way through. The regular shape gives the eye a pattern, so a break in it stands out.",
      "A pause can also come in the middle of a line. This is a **[[caesura]]**, usually made by a period, comma or dash: *It boils. I wait.* The line stops, then starts again.",
      {tip:"On screens, long lines wrap on a phone, and a wrap is not a line break. Before you post a poem, look at it on a phone. In some apps, Enter sends the message; on a keyboard, Shift+Enter usually starts a new line instead. Check that your line breaks and stanza breaks are still there."}
    ]},
    {h:"Free verse has rules, too", body:[
      "**[[free-verse|Free verse]]** is poetry without a fixed meter or a regular rhyme scheme. Whitman’s poem above is free verse. Much of the poetry written in English today is free verse.",
      "*Free* doesn’t mean *no choices*. In free verse, the poet makes the rules for each poem: how long the lines are, where they break, how the stanzas look. A good free verse poem is consistent with its own rules, and breaks them only on purpose.",
      "When you decide where a line ends, ask these questions:",
      {list:["**Which word should the reader hear most?** Put it at the end of the line, or at the start.","**Do I want a pause or a pull?** End-stop for a pause; enjamb for a pull forward.","**Does the line end on a weak word** such as *the*, *a*, *of* or *and*, or a small preposition such as *over*, *in* or *to*? That usually wastes the break. Do it only if you want the reader to hang in the air.","**Does the shape match the subject?** Long lines suit crowds and talk; short lines suit care, slowness or shock."]},
      {key:"Free verse drops the fixed beat and rhyme, not the thinking. Every break needs a reason."}
    ]},
    {h:"Write free verse", body:[
      {h:"Your turn 2"},
      "Now write a free verse poem in the lab.",
      {lab:"write", tool:"draft", task:"w1u14-l3-s2", words:[30,120], textLabel:"Your brief", t:"Your turn 2: a free verse poem about a routine",
       prompt:"Write a free verse poem of 8 to 16 lines about a small daily routine. Use at least two enjambed lines that create a strong word or a small surprise, at least one end-stopped line for a strong pause, and at least one stanza break. Avoid ending lines on weak words unless you have a reason.",
       text:"**A free verse poem about a routine.**\n\nChoose something you do almost every day: making tea or coffee, the walk to a bus, locking the door, watering a plant, checking your phone in the morning.\n\n**Your job:** write 8 to 16 lines, with no fixed meter and no regular rhyme.\n\nFirst, write the routine as three or four plain sentences.\nThen break them into lines. Decide which word should end each line.\nNext, add at least one stanza break where the poem moves.\nFinally, read it aloud with a small pause at each line end, and move any break that sounds wrong.\n\nKeep at least one image from lesson 1. Don’t include private details.",
       rubric:["My poem has 8 to 16 lines about a daily routine","At least two enjambed lines create a strong word or a surprise","At least one end-stopped line gives a strong pause","There is at least one stanza break, where the poem moves","No line ends on *the*, *a*, *of* or *and* without a reason","I read it aloud and moved at least one break"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Morning Tea\n\nI fill the kettle\nto the second line,\nenough for one.\n\nIt boils. I wait\nthe way my mother waited,\none hand flat on the counter\nas if the house might tip.\n\nThe steam writes nothing\non the window.\nI read it anyway.", label:"A model free verse poem"},
      {list:["**End-stopped lines with strong pauses:** *enough for one.* and *as if the house might tip.* Each ends a stanza.","**Enjambment with a surprise:** *I wait* seems complete; the next line adds *the way my mother waited*, and the poem opens up. *The steam writes nothing* sounds final, then the next line places it *on the window*.","**A caesura:** *It boils. I wait.* There are two short sentences in one line, like two ticks of a clock.","**Three stanzas** move from filling to waiting, then to the window.","**No weak line endings.** Every line ends on a word that matters.","Your poem may look very different. Check it against the rubric."]}
    ]},
    {h:"Fix weak line breaks", body:[
      {h:"Your turn 3"},
      "Use paper or a notes app. In this draft, the lines end in the wrong places. Break the same words into better lines. You may change the punctuation, split the sentence and drop one *and*, but keep the other words.",
      {ex:"The bus stops at the\ncorner and an old man gets on with a\nbag of oranges and he\ngives one to the driver.", label:"The draft"},
      "A model and notes are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"The bus stops at the corner.\nAn old man gets on\nwith a bag of oranges,\nand he gives one\nto the driver.", label:"A model"},
      {list:["**The weak endings are gone.** The draft ended lines on *the*, *a* and *he*. Now the lines end on *corner*, *on*, *oranges*, *one* and *driver*. *On* is short, but here it is part of the verb *gets on*: it finishes the action, so it is not left hanging like *the*. The first *and* became a period.","**The first line is end-stopped,** so the scene is set before anything happens.","**“and he gives one”** gives a small pull: one what? The last line answers, and *to the driver* stands alone, so the reader notices the kindness."]},
      "There are other good answers. Check that every line ends on a word you want the reader to hear."
    ]},
    {h:"More practice: find the poem in a paragraph", body:[
      "This one is optional, if you want more practice with line breaks. The lab opens with a short prose paragraph about rain on a city evening.",
      {lab:"write", tool:"draft", task:"w1u14-l3-s3", start:"poem-prose", words:[30,120], textLabel:"Your brief", t:"More practice: find the poem in a paragraph",
       prompt:"Turn the prose paragraph into a free verse poem of 8 to 16 lines. Cut words you don’t need, choose every line break, and add at least one stanza break.",
       text:"**Find the poem in a paragraph.**\n\nThe lab opens with a paragraph about rain on a city evening. Tap **☆ Save a version** first, so you can compare later.\n\n**Your job:** turn it into a free verse poem of 8 to 16 lines.\n\n- Cut any words the poem doesn’t need. You don’t have to keep every sentence.\n- Choose the two or three images you like best and build the poem around them.\n- End each line on a word you want heard, not on *the*, *a*, *of* or *and*.\n- Use at least one enjambed line and one stanza break.\n- Read it aloud, then save it again.",
       rubric:["My poem has 8 to 16 lines","I cut words the poem didn’t need","No line ends on a weak word without a reason","There is at least one enjambed line and one stanza break","I read it aloud and saved a version"]},
      "There is no model for this one. Check your poem against the rubric, and compare it with the paragraph in **Versions**."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Breaking lines at random","Choose each break: a pause, a strong word or a turn"],["Ending lines on *the*, *a*, *of* or *and*","End on a word that matters, unless the hang is the point"],["Every line the same length by accident","Let length match the subject: long for talk, short for care"],["Writing prose and pressing Enter often","Ask which word the reader should hear most in each line"],["One long block with no stanza breaks","Break where the poem moves in time, place or thought"],["Posting without checking the screen","Look at it on a phone; make sure the breaks survive"]]}
    ]},
    {h:"Key words", body:[{terms:["poetic-line","end-stopped-line","enjambment","stanza","couplet","quatrain","caesura","free-verse","anaphora"]}]}
   ],
   try:[
    {id:"w1u14-l3-x1", after:0, type:"mcq", q:"What does a line break in a poem do that the edge of a page doesn’t?", options:[
      {t:"It saves space, so the poem fits on one screen", why:"Line breaks often use more space, not less."},
      {t:"It shows where the poet stopped typing for the day", why:"A line break is part of the poem, not a record of the writing session."},
      {t:"The poet chooses it, so it adds a pause and weight", ok:true, why:"Page edges change with the screen. A line break stays, and the reader hears it."},
      {t:"It tells the reader that a new sentence starts on the next line", why:"Sentences often run across line breaks. That is enjambment."}]},
    {id:"w1u14-l3-x2", after:1, type:"sort", q:"Is the first line in each pair end-stopped or enjambed? The slash shows where the line breaks.", buckets:["End-stopped","Enjambed"], items:[
      {t:"The rain has stopped. / The street is shining.", b:0, why:"The first line ends with a period. The thought is complete."},
      {t:"I wanted to tell you / nothing at all.", b:1, why:"The sentence runs on, and the second line turns its meaning."},
      {t:"We ate in silence, / then we washed the plates.", b:0, why:"The comma marks a natural pause at the line end."},
      {t:"He opened the letter and his / hands began to shake.", b:1, why:"The sentence runs on, and the line ends on a weak word, *his*."},
      {t:"The children slept. / The house was quiet.", b:0, why:"A full sentence ends with the line."}]},
    {id:"w1u14-l3-x3", after:1, type:"mcq", q:"A poem has the lines “I wanted to tell you / nothing at all.” What does the line break do?", options:[
      {t:"It sets up a message, then takes it away", ok:true, why:"The first line sounds like the start of a confession. The second line takes it away, which is the surprise."},
      {t:"It shows the reader that the two lines rhyme", why:"*You* and *all* don’t rhyme, and rhyme isn’t the point."},
      {t:"It ends the sentence at the end of the first line", why:"The sentence runs on. That is enjambment."},
      {t:"It marks a caesura, a pause inside the line", why:"A caesura is a pause inside a line. This break comes at the end of a line."}]},
    {id:"w1u14-l3-x4", after:2, type:"mcq", q:"In Whitman’s poem, the first four lines all start with *When* and get longer. Why?", options:[
      {t:"Whitman had to follow a fixed meter in every line", why:"The poem has no fixed meter. It is free verse."},
      {t:"To make the poem rhyme", why:"The lines don’t rhyme."},
      {t:"To give the reader four separate poems", why:"They are one long sentence."},
      {t:"To build the feeling of a lecture that won’t end", ok:true, why:"The repeated *When* and the growing lines pile up facts and figures, so the reader feels the speaker’s tiredness."}]},
    {id:"w1u14-l3-x5", after:2, type:"mcq", q:"Why does Whitman’s last line work as an ending?", options:[
      {t:"It explains the meaning of the whole poem in plain words, so nobody misses it", why:"It explains nothing. It shows the speaker looking at the stars."},
      {t:"After long, busy lines, it is short, quiet and ends on an image", ok:true, why:"The shape changes with the mood. The reader feels the silence the speaker found."},
      {t:"It rhymes with the line before", why:"*Time* and *stars* don’t rhyme."},
      {t:"It is the longest line in the poem", why:"It is one of the shortest."}]},
    {id:"w1u14-l3-x6", after:6, type:"mcq", q:"Which line has a **caesura**?", options:[
      {t:"the light on the water moving all afternoon", why:"There is no pause inside the line."},
      {t:"We waited. Nobody came.", ok:true, why:"The period in the middle makes a strong pause inside the line."},
      {t:"under the bridge where the pigeons sleep", why:"There is no pause inside the line."},
      {t:"and slowly the market folded its tents", why:"The line flows without a break."}]},
    {id:"w1u14-l3-x7", after:7, type:"mcq", q:"Which statement about free verse is accurate?", options:[
      {t:"Free verse is any prose with many line breaks", why:"Line breaks alone don’t make a poem. Each break needs a reason."},
      {t:"Free verse is a new style that started on the internet", why:"Whitman was writing free verse in the 1850s and 1860s."},
      {t:"It has no fixed meter or regular rhyme, and each break is chosen", ok:true, why:"It drops the fixed patterns, and the poet makes the rules for each poem."},
      {t:"Free verse is not allowed to use any rhyme, repetition or regular line length", why:"Free verse can use rhyme, sound and repetition. It just doesn’t follow a fixed scheme."}]},
    {id:"w1u14-l3-x8", after:7, type:"spot", q:"Tap the line endings that waste the break by ending on a weak word. The slashes show where the lines break.", ask:"ends on a weak word", parts:[
      {t:"My grandfather fixed watches in the", flag:true, why:"*The* gives the reader nothing to hold at the end of the line."},
      " / ",
      {t:"back room of his store,", flag:false, why:"The line ends at a comma, on a real place, so it is a fine break."},
      " / ",
      {t:"a lamp bent low over", flag:true, why:"*Over* is a small preposition, like *of*. End on *low* instead, and start the next line with *over*."},
      " / ",
      {t:"each small heart of brass and", flag:true, why:"*And* wastes the break. End on *brass* instead."},
      " / ",
      {t:"glass.", flag:false, why:"It is a strong last word, and it rhymes with *brass*."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Break a found sentence into lines", how:["Choose one sentence you read this week: on a sign, a label, a menu or in a message you wrote yourself (not someone else’s private text).","Break it into lines two ways: once end-stopped, once with enjambment.","Notice which words get the most weight each time."]},
      {t:"Watch line breaks in songs", how:["Look at the printed words of a song you know, in any language.","Where do the lines break? Do they follow the music or the sentences?","Keep your notes private; don’t copy the lyrics anywhere."]},
      {t:"Reflect", how:["Do you prefer long lines or short lines in your own poems? Why?","Which break in your free verse poem are you proudest of?"]}
     ],
     proof:"A free verse poem in the Writing Lab. Two versions of the baker sentence. A better-broken bus poem. One found sentence, broken into lines two ways."},
   read:[
    {book:"ecw", where:"Poetry, Chapter 2 “The Architecture of a Poem”", note:"The line, the stanza and how a poem is built."},
    {book:"ntu", where:"Chapter 5 “Architecture”", note:"Optional. More on line breaks and the shape of poems."}
   ]
  },
  /* ===================== LESSON 4 · Forms ===================== */
  {id:"w1u14-l4", title:"Forms from many traditions", minutes:80,
   hook:{q:"A haiku, a pantun and a ghazal are all poetic forms. What does a form give a poet?", options:["Strict rules that must be followed exactly, or the poem fails","A way to make a poem longer and more serious","A shape to push against, which brings up new words"], answer:2,
     reveal:"**A shape to push against.** A form is a pattern that many poets share: a number of lines, a rhyme, a returning word, a turn. Working inside it makes you search for words, and the search often finds something new. Forms also travel: they move between languages and change on the way. This lesson visits forms from Japan, the Malay world, the Arabic, Persian and Urdu tradition, Italy and England, and Korea."},
   goals:["Explain what a poetic form is and why poets still use forms","Write a haiku with a cut, and a pantun with a shadow and a meaning","Write a ghazal with a refrain and a rhyme","Recognize the parts of a sonnet, and say where each form comes from"],
   learn:[
    {h:"Why write in a form?", body:[
      {lead:"A [[poetic-form|poetic form]] is a pattern of lines, sounds or parts that many poets share."},
      "Free verse makes new rules for each poem. A form gives you rules that other poets have used for centuries. That sounds limiting, but many poets find it freeing. When a form asks for a rhyme or a returning word, you have to search, and the search brings up words and images you would never have chosen.",
      "Forms belong to living traditions. Each one grew in one language and culture, and many have traveled into English and changed on the way. When you borrow a form, learn a little about where it comes from, and enjoy it as poetry, not as something exotic.",
      {fig:'<svg viewBox="0 0 340 400"><rect class="d-panel" x="6" y="6" width="328" height="86" rx="8" stroke-width="2"/><text x="18" y="28" font-weight="bold">Haiku (Japan)</text><rect class="d-sage" x="18" y="38" width="110" height="12" rx="3"/><text class="s" x="140" y="49">image 1, then a cut</text><rect class="d-sage" x="18" y="56" width="160" height="12" rx="3"/><rect class="d-sage" x="18" y="74" width="110" height="12" rx="3"/><text class="s" x="190" y="78">image 2</text><rect class="d-panel" x="6" y="100" width="328" height="96" rx="8" stroke-width="2"/><text x="18" y="122" font-weight="bold">Pantun (Malay)</text><rect class="d-gold" x="18" y="132" width="150" height="12" rx="3"/><text class="s" x="176" y="143">a  · shadow</text><rect class="d-gold" x="18" y="149" width="150" height="12" rx="3"/><text class="s" x="176" y="160">b  · shadow</text><rect class="d-lup" x="18" y="166" width="150" height="12" rx="3"/><text class="s" x="176" y="177">a  · meaning</text><rect class="d-lup" x="18" y="183" width="150" height="10" rx="3"/><text class="s" x="176" y="193">b  · meaning</text><rect class="d-panel" x="6" y="204" width="328" height="88" rx="8" stroke-width="2"/><text x="18" y="226" font-weight="bold">Ghazal (Arabic, Persian, Urdu)</text><rect class="d-sage" x="18" y="236" width="200" height="12" rx="3"/><rect class="d-gold" x="222" y="236" width="40" height="12" rx="3"/><rect class="d-rose" x="266" y="236" width="56" height="12" rx="3"/><rect class="d-sage" x="18" y="252" width="200" height="12" rx="3"/><rect class="d-gold" x="222" y="252" width="40" height="12" rx="3"/><rect class="d-rose" x="266" y="252" width="56" height="12" rx="3"/><text class="s" x="18" y="282">rhyme</text><text class="s" x="80" y="282">+ refrain, then 4 or more couplets</text><rect class="d-gold" x="58" y="273" width="12" height="10" rx="2"/><rect class="d-panel" x="6" y="300" width="328" height="94" rx="8" stroke-width="2"/><text x="18" y="322" font-weight="bold">Sonnet (Italy, England)</text><rect class="d-sage" x="18" y="334" width="60" height="34" rx="3"/><text class="s" x="48" y="384" text-anchor="middle">4 lines</text><rect class="d-sage" x="86" y="334" width="60" height="34" rx="3"/><text class="s" x="116" y="384" text-anchor="middle">4 lines</text><rect class="d-sage" x="154" y="334" width="60" height="34" rx="3"/><text class="s" x="184" y="384" text-anchor="middle">4 lines</text><rect class="d-rose" x="222" y="334" width="40" height="34" rx="3"/><text class="s" x="242" y="384" text-anchor="middle">2</text><text class="s" x="296" y="356" text-anchor="middle">turn</text></svg>', alt:"Four small diagrams. Haiku, from Japan: three lines, short, long, short, with image 1, then a cut, then image 2. Pantun, from the Malay world: four lines rhyming a b a b; the first two lines are the shadow and the last two are the meaning. Ghazal, from the Arabic, Persian and Urdu tradition: a couplet in which both lines end with a rhyme and then the same refrain, followed by four or more couplets. Sonnet, from Italy and England: fourteen lines in three groups of four and a final two, with a turn.", cap:"Four forms in this lesson, as shapes."}
    ]},
    {h:"Haiku: one moment and a cut", body:[
      "The **[[haiku]]** comes from Japan. It grew out of the opening verse of a longer group poem, and became a form of its own. The poet most often linked with it is Matsuo Bashō, in the 1600s.",
      "In Japanese, a traditional haiku has three parts of 5, 7 and 5 sound units, called *on*. An *on* is shorter than most English syllables. So many English-language haiku poets don’t count 17 syllables at all, and write haiku that are shorter. The Haiku Society of America says that counting 5-7-5 English syllables comes from a misunderstanding of *on*.",
      "Two features matter more than counting:",
      {list:["**A [[kigo|season word]].** Traditional haiku include a word that shows the season, such as *first snow* or *cherry blossoms*. Many modern haiku in English and in Japanese leave it out.","**A cut.** A [[kireji|cutting word]] in Japanese divides the haiku into two parts. In English, poets often show the cut with a dash or a line break. The two images on either side of the cut light each other up, as in Pound’s metro poem in lesson 1."]},
      {ex:"first cold morning —\nthe bus driver’s breath\nbefore his hello\n\nsummer heat —\nthe ice cream truck’s song\nslower than usual\n\nlaundromat at midnight —\none sock turning\nby itself", label:"Three haiku in English (written for this lesson)"},
      "Each one is a single moment, in the present tense, with concrete images and no explanation. *First cold morning* and *summer heat* are season words. The dash marks the cut.",
      {tip:"Optional, for interest only: Bashō’s famous frog haiku in Japanese, written in Latin letters, is *furu ike ya / kawazu tobikomu / mizu no oto*. Word by word: *old pond (cut) / frog jumps in / water’s sound*. You don’t need any Japanese for this lesson."}
    ]},
    {h:"Pantun: shadow and meaning", body:[
      "The **[[pantun]]** is a Malay form. People in Malaysia, Indonesia, Singapore, Brunei and nearby regions have spoken and sung pantun for centuries: at weddings, in games and in everyday talk. In 2020, UNESCO added pantun to its list of the world’s intangible cultural heritage.",
      "A pantun is usually a [[quatrain]] that rhymes *abab*. It has two halves:",
      {list:["**Lines 1 and 2, the shadow,** give an image from nature or daily life.","**Lines 3 and 4, the meaning,** give the message."]},
      "The two halves don’t follow each other logically. They are joined by rhyme and by a feeling the reader senses. Here is a well-known traditional pantun, with a word-by-word English version:",
      {ex:"Pisang emas dibawa belayar,\nMasak sebiji di atas peti;\nHutang emas boleh dibayar,\nHutang budi dibawa mati.\n\nGolden bananas taken on a voyage,\none ripens on top of a chest;\na debt of gold can be paid back,\na debt of kindness is carried to the grave.", label:"A traditional Malay pantun, with an English version"},
      "The shadow is a picture of a long sea journey. The meaning is about kindness that we can never fully repay. Notice how the Malay rhymes (*belayar* and *dibayar*, *peti* and *mati*) tie the halves together, and how the golden bananas echo the debt of gold.",
      {ex:"Steam on the window of the night bus,\na child draws a door with one finger.\nWe said goodbye without a fuss,\nbut the words we left out still linger.", label:"A pantun in English (written for this lesson)"},
      "French and English poets later built a longer form from the pantun, the *pantoum*. In a pantoum, lines 2 and 4 of each stanza come back as lines 1 and 3 of the next one."
    ]},
    {h:"Write haiku and a pantun", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app.",
      {ol:["Write three haiku about one place you pass often. Give each one a cut (a dash or a line break between two images). Use a season word in at least one. Don’t count syllables; keep each haiku short.","Write one pantun of four lines, rhyming *abab*. Make lines 1 and 2 an image from nature or daily life, and lines 3 and 4 a message about people. Slant rhyme is fine."]},
      "Models and a checklist are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"bus stop at dawn —\na pigeon walks the schedule\nline by line\n\nfirst warm evening —\neveryone at the stop\nholding their coats", label:"Two model haiku about a bus stop"},
      {ex:"The tide goes out across the sand\nand leaves the shells it cannot keep;\nI never asked you for your hand,\nbut still I hold it in my sleep.", label:"A model pantun"},
      {list:["**Haiku:** each one shows one moment in the present tense, uses a dash for the cut and explains nothing. *First warm evening* is a season word.","**Pantun:** *sand* and *hand*, and *keep* and *sleep*, rhyme *abab*. The tide leaving shells (the shadow) and a love never spoken (the meaning) are linked by feeling, not by logic. (*Ask for someone’s hand* means ask them to marry you.)","Check yours: does each haiku have two images and a cut? Does your pantun have a shadow, a meaning and an *abab* pattern?"]}
    ]},
    {h:"Ghazal: couplets and a returning word", body:[
      "The **[[ghazal]]** began in Arabic poetry in about the 600s. Persian poets such as Rumi and Hafiz made it famous in the 1200s and 1300s, and in the 1700s and 1800s Urdu poets took it up, with Ghalib as its best-known master. It also grew in Turkish, Hindi, Pashto and other languages. Poets have written ghazals in English since the 20th century, and many ghazals are sung.",
      "According to the Academy of American Poets, a ghazal follows these rules:",
      {list:["It has at least five [[couplet|couplets]], usually no more than fifteen. Each couplet is complete in itself, almost like a small poem.","In the first couplet, both lines end with the same rhyme followed by the same word or phrase. The returning phrase is the **[[radif]]**; the rhyme just before it is the **[[qafia]]**.","In every later couplet, only the second line ends with the rhyme and the radif.","In the last couplet, the poet often “signs” the poem, by naming themselves."]},
      {ex:"The kettle starts to whisper like the **rain** *at night*.\nI hear the last few voices leave the **train** *at night*.\n\nMy father fixed the radio with tape and a spoon;\nits crackle reads the headlines once **again** *at night*.", label:"The first two couplets of a ghazal (written for this lesson)"},
      "The radif is *at night*. The qafia is the *-ain* rhyme before it: *rain, train, again*. In the first couplet both lines end this way; in the second, only the second line does. The full ghazal is in the model at the end of Your turn 2.",
      "The English translations of Hafiz by Gertrude Bell (1897) are free to read online. Bell used her own rhymed stanzas rather than the couplet form, so read them for Hafiz’s voice and images, not as a model of the form."
    ]},
    {h:"The sonnet: fourteen lines and a turn", body:[
      "The **[[sonnet]]** began in Italy. Its name comes from the Italian *sonetto*, a little sound or song. The Italian poet Petrarch (born in 1304) made it famous, and Thomas Wyatt brought it into English in the first half of the 1500s.",
      {list:["**The Italian (Petrarchan) sonnet** has an octave of eight lines and a sestet of six. Between them comes the **[[volta]]**, or turn: the sestet answers, questions or changes what the octave said.","**The English (Shakespearean) sonnet** has three quatrains and a final couplet, rhyming *abab cdcd efef gg*, usually in [[iambic-pentameter|iambic pentameter]]. The turn often comes in the couplet."]},
      "Shakespeare’s Sonnet 130, published in 1609, makes fun of the love poems of his time, which compared women to the sun, coral, snow and roses. Here are the first four lines and the final couplet:",
      {ex:"My mistress’ eyes are nothing like the sun;\nCoral is far more red than her lips’ red;\nIf snow be white, why then her breasts are dun;\nIf hairs be wires, black wires grow on her head.\n…\nAnd yet, by heaven, I think my love as rare\nAs any she belied with false compare.", label:"From Sonnet 130 (Shakespeare, 1609)"},
      "For twelve lines, the speaker lists all the ways his love is *not* like those comparisons. *Dun* means a dull grayish brown. Then the couplet turns: *and yet* he thinks his love is as rare as any woman praised with false comparisons. The turn changes everything before it, from a joke into a love poem.",
      "The sonnet keeps changing. In 1919 Claude McKay published “If We Must Die,” a Shakespearean sonnet written in response to racist mob violence in the United States, and it showed the old form carrying an urgent modern subject. Many poets today write sonnets with no rhyme or meter at all, keeping only the fourteen lines and the turn."
    ]},
    {h:"More forms to explore", body:[
      "There are many more forms than one lesson can hold. Here are three short ones to try on your own:",
      {table:[["Form","From","The pattern"],["[[sijo|Sijo]]","Korea, from the 1300s","Three long lines of about 14 to 16 syllables, each with a pause near the middle. The third line brings a twist."],["[[tanka|Tanka]]","Japan, older than haiku","Five lines, traditionally 5-7-5-7-7 sound units, often with a turn from an image to a feeling."],["Pantoum","France and England, from the pantun","Four-line stanzas in which lines 2 and 4 return as lines 1 and 3 of the next stanza."]]},
      "Every language has its own forms, many of them made to be spoken or sung. If you know poems from your own languages, you already know forms. Ask yourself what their pattern is, and try it in English."
    ]},
    {h:"Write in a form", body:[
      {h:"Your turn 2"},
      "Now choose one form and write a poem in the lab.",
      {lab:"write", tool:"draft", task:"w1u14-l4-s2", words:[40,220], textLabel:"Your brief", t:"Your turn 2: a poem in a form",
       prompt:"Choose one form, a ghazal, a sonnet or a chain of three pantun, and write a poem that follows its main rules from the brief. Keep the word order natural, use images from lesson 1, and make sure the poem turns or shifts somewhere.",
       text:"**A poem in a form.** Choose one.\n\n**A ghazal:** at least five couplets, each complete in itself. Choose a short radif (a returning word or phrase) and a rhyme before it. Both lines of the first couplet end with the rhyme and then the radif. After that, only the second line of each couplet does. You may name yourself, or the speaker, in the last couplet.\n\n**A sonnet:** fourteen lines with a turn. Either eight lines and six (with the turn between them) or three groups of four and a couplet (with the turn in the couplet). Rhyme and a regular beat are optional.\n\n**A chain of three pantun:** three four-line stanzas, each rhyming *abab*, each with a shadow (lines 1–2) and a meaning (lines 3–4), all about one subject.\n\n**For every form:** keep the word order natural, use images, and read it aloud before you save. Slant rhyme is fine. Don’t include private details.",
       rubric:["I chose one form and followed its main rules from the brief","My rhymes and repeated words use natural word order","The poem has at least three concrete images","The poem turns or shifts: the volta, the last couplet or the meaning half","I read it aloud and fixed at least one line"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"The kettle starts to whisper like the rain at night.\nI hear the last few voices leave the train at night.\n\nMy father fixed the radio with tape and a spoon;\nits crackle reads the headlines once again at night.\n\nWe split our words between two languages at home.\nThe jokes that would not cross, I still explain at night.\n\nThe streetlight on the corner hums its orange song\nand lays its copper on the windowpane at night.\n\nMy neighbor plays the same three notes on her guitar;\nthey climb the stairs like someone with a cane at night.\n\nAmira, close the notebook now and let it rest.\nWhatever you left out will still remain at night.", label:"A model ghazal"},
      {list:["**There are six couplets,** and each is a small scene of its own: the kettle, the radio, two languages, the streetlight, the guitar, the notebook.","**The radif *at night*** ends every second line, after an *-ain* rhyme: *rain, train, again, explain, windowpane, cane, remain*.","**The signature:** the speaker, Amira, names herself in the last couplet.","**The turn:** the last couplet moves from things heard to the poem itself.","Your poem may be a sonnet or pantun instead. For a sonnet, compare its shape with Sonnet 130 in this lesson; for pantun, use the pantun models in Check Your turn 1. Check it against the rubric."]}
    ]},
    {h:"Carry a form across languages", body:[
      {h:"Your turn 3"},
      "Use paper or a notes app. Choose a haiku or a pantun you wrote in Your turn 1.",
      {ol:["If you know another language, write the same poem in it. Don’t translate word by word; keep the images and the shape.","If English is your only language, write a second English version that follows the form strictly. Use an exact rhyme scheme, or a season word and a cut. Put it next to your first, looser version.","Compare the two. What did the form make you change? What got lost, and what did you gain?"]},
      "What people often notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What people often notice in Your turn 3.**",
      {list:["Rhymes almost never survive translation. Most people keep the images and find new rhymes, or give up rhyme in one version.","Some words have no match, such as a word for a kind of rain or a family relation. Those words are often the heart of the poem.","A strict version usually changes some words. Sometimes it gets stiffer; sometimes the search finds a better image.","Translators of poems face the same choices. Gertrude Bell kept Hafiz’s images and changed his form. Others keep the form and change the words."]},
      "There is no right answer. Noticing what a form asks of you is the skill."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking a haiku is any 5-7-5 poem","One moment, two images and a cut; counting is optional in English"],["A pantun whose halves explain each other","Let the shadow and the meaning connect by feeling and sound"],["A ghazal whose couplets tell one story","Make each couplet complete in itself; the radif ties them together"],["A sonnet with no turn","Plan the turn first: where does the poem change direction?"],["Twisting word order to fit the form","Natural sentences first; use slant rhyme or change the plan"],["Treating a form as exotic decoration","Learn where it comes from, and read poems written in it"]]}
    ]},
    {h:"Key words", body:[{terms:["poetic-form","haiku","kigo","kireji","pantun"]}]},
    {h:"Key words: ghazal and sonnet", body:[{terms:["quatrain","ghazal","couplet","radif","qafia"]}]},
    {h:"Key words: more forms", body:[{terms:["sonnet","volta","iambic-pentameter","sijo","tanka"]}]}
   ],
   try:[
    {id:"w1u14-l4-x1", after:0, type:"mcq", q:"Why do many poets still write in traditional forms?", options:[
      {t:"Publishers accept only poems in traditional forms", why:"Many poems published today are free verse."},
      {t:"The rules make them search, and the search finds new words", ok:true, why:"A rhyme or a returning word pushes the poet past the first idea."},
      {t:"Forms make a poem easier to write than free verse", why:"Forms aren’t easier. They give a different kind of challenge."},
      {t:"A poem in a traditional form is always better than a free verse poem on the same subject", why:"Neither kind is always better. A form is one tool among many."}]},
    {id:"w1u14-l4-x2", after:1, type:"mcq", q:"Kemal says, “A haiku is any poem with 5, 7 and 5 syllables.” What is the most accurate reply?", options:[
      {t:"He is right: the syllable count is the only rule, in Japanese and in English", why:"Many English haiku don’t count at all, and a 5-7-5 poem with no moment or cut isn’t much of a haiku."},
      {t:"He is right, but only for haiku in English", why:"English haiku poets mostly stopped counting 5-7-5 syllables. The Haiku Society of America calls the count a misunderstanding."},
      {t:"Haiku have no rules of any kind", why:"Haiku have strong habits: one moment, concrete images and a cut."},
      {t:"Not quite: 5-7-5 comes from Japanese *on*; a haiku needs a moment and a cut", ok:true, why:"Japanese *on* are shorter than English syllables, so many English haiku poets write fewer than 17 syllables. What makes a haiku is one moment, concrete images and a cut."}]},
    {id:"w1u14-l4-x3", after:1, type:"mcq", q:"Where is the cut in this haiku? “rush hour — / a paper boat / stuck in the gutter”", options:[
      {t:"After *rush hour*, marked by the dash", ok:true, why:"The dash divides the busy street from the small paper boat, and the two images light each other up."},
      {t:"After *boat*, in the middle of the second line’s image", why:"*A paper boat stuck in the gutter* is one image. The cut is before it."},
      {t:"There is no cut, because there is no season word", why:"A cut and a season word are separate features. This haiku has a cut but no season word."},
      {t:"At the very end, after *gutter*", why:"The end of the poem isn’t a cut. A cut divides two parts inside the poem."}]},
    {id:"w1u14-l4-x4", after:2, type:"mcq", q:"In a pantun, how are the first two lines (the shadow) connected to the last two (the meaning)?", options:[
      {t:"The shadow explains the meaning step by step", why:"The halves don’t follow each other logically."},
      {t:"The meaning repeats the shadow in other words", why:"The halves say different things."},
      {t:"By rhyme and by a feeling the reader senses, not by logic", ok:true, why:"The *abab* rhymes tie them together, and the reader feels the link, as with the golden bananas and the debt of gold."},
      {t:"They are not connected at all, and readers shouldn’t look for a link", why:"There is a link. It is felt, not stated."}]},
    {id:"w1u14-l4-x5", after:5, type:"spot", q:"Here is the second couplet of a ghazal. Tap the radif.", ask:"is the radif", parts:[
      {t:"My father", flag:false, why:"This is the start of the line. The radif comes at the end."},
      " ",
      {t:"fixed the radio with tape and a spoon;", flag:false, why:"The first line of a later couplet doesn’t end with the rhyme and radif."},
      " / ",
      {t:"its crackle reads the headlines", flag:false, why:"It falls in the middle of the second line."},
      " ",
      {t:"once again", flag:false, why:"*Again* holds the rhyme, the qafia, just before the radif."},
      " ",
      {t:"at night.", flag:true, why:"The returning phrase at the end of every second line is the radif."}]},
    {id:"w1u14-l4-x6", after:5, type:"mcq", q:"Which statement about the ghazal is accurate?", options:[
      {t:"Every line of every couplet ends with the rhyme and the radif", why:"Only the two lines of the first couplet do. After that, only the second line of each couplet does."},
      {t:"A ghazal tells one story from the first couplet to the last", why:"Each couplet is complete in itself."},
      {t:"The ghazal was invented by English poets in the 20th century and later spread to Persian", why:"It began in Arabic poetry centuries earlier, and grew in Persian, Urdu and other languages."},
      {t:"After the first couplet, only second lines end with rhyme and radif", ok:true, why:"That is the pattern the first couplet sets up."}]},
    {id:"w1u14-l4-x7", after:6, type:"order", q:"Put the parts of an English (Shakespearean) sonnet in order.", items:[
      {t:"First quatrain (abab)", why:"These four lines open the subject."},
      {t:"Second quatrain (cdcd)", why:"These four lines develop it."},
      {t:"Third quatrain (efef)", why:"These four lines take it further."},
      {t:"Final couplet (gg), often with the turn", why:"These two lines end, sum up or turn the poem."}]},
    {id:"w1u14-l4-x8", after:6, type:"mcq", q:"In Sonnet 130, what happens in the final couplet?", options:[
      {t:"The speaker lists one more way his love is not like the sun", why:"The list ends before the couplet."},
      {t:"He turns: his love is as rare as any woman praised falsely", ok:true, why:"*And yet* marks the volta. The joke becomes a love poem."},
      {t:"The speaker admits that the comparisons were true after all", why:"He calls them *false compare*."},
      {t:"Nothing changes; the couplet repeats the first line", why:"The couplet changes the meaning of everything before it."}]},
    {id:"w1u14-l4-x9", after:7, type:"match", q:"Match each form with a tradition it comes from.", pairs:[
      ["Haiku","Japanese","It grew from the opening verse of a group poem."],
      ["Pantun","Malay","People have spoken and sung it for centuries, and it has been on UNESCO’s list since 2020."],
      ["Ghazal","Arabic, then Persian and Urdu","Rumi, Hafiz and Ghalib wrote famous ghazals."],
      ["Sijo","Korean","It has three long lines, with a twist in the third."],
      ["Sonnet","Italian, then English","Petrarch made it famous; Wyatt brought it into English."]]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Write a form for a real moment", how:["Write a haiku or a pantun for a real occasion: a birthday card, a thank-you note, a message to a friend who moved away.","Send it if you want to. Short forms fit well in cards and messages."]},
      {t:"Read poems in one form", how:["Find three poems in one form from this lesson, from a library, an anthology or a poetry website.","Note how each poet follows the rules, and where they bend them."]},
      {t:"Reflect", how:["Which form felt most natural to you? Which was hardest?","Do you know a form from another language? What is its pattern?"]}
     ],
     proof:"A poem in a form in the Writing Lab. Three haiku and a pantun. A second version of one of them in another language or a stricter form."},
   read:[
    {book:"ecw", where:"Poetry, Chapter 7 “Forms, Forms, Forms”", note:"Traditional forms and how poets use them today."},
    {book:"ntu", where:"Chapter 7 “Experimenting with Forms”", note:"Optional. More forms, with exercises."}
   ]
  },
  /* ===================== LESSON 5 · Reading closely and revising ===================== */
  {id:"w1u14-l5", title:"Reading poems closely, and revising your own", minutes:70,
   hook:{q:"You read a poem and don’t understand it. What usually helps most?", options:["Read it aloud twice, then notice what you see and hear","Search online for the one correct meaning, and learn it","Stop: poems are puzzles only experts can solve"], answer:0,
     reveal:"**Read it aloud, then notice.** Most poems don’t hide one secret meaning. They reward slow, careful attention: to images, sounds, line breaks and the place where the poem turns. Different readers may notice different things, and that is fine, as long as the words of the poem support what they say. This lesson gives you a way to read closely, then uses the same eyes on your own poems."},
   goals:["Read a poem closely in five steps","Tell the speaker of a poem apart from the poet, and describe tone and the turn","Write a short paragraph about a poem, with quoted evidence","Revise your own poem with a checklist, and compare it with your starting poem"],
   learn:[
    {h:"How to read a poem slowly", body:[
      {lead:"**[[close-reading|Close reading]]** means reading a short text slowly and carefully, and noticing how its words, sounds and shape make its meaning."},
      "You don’t need special knowledge. You need time, and a pencil. Five steps work for almost any poem:",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="w14a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="30" y="6" width="280" height="48" rx="8" stroke-width="2"/><text x="170" y="27" text-anchor="middle" font-weight="bold">1. Read aloud, twice</text><text class="s" x="170" y="44" text-anchor="middle">slowly, pausing at line ends</text><path class="d-ink" d="M170 54 V66" stroke-width="2" marker-end="url(#w14a3)"/><rect class="d-panel" x="30" y="70" width="280" height="48" rx="8" stroke-width="2"/><text x="170" y="91" text-anchor="middle" font-weight="bold">2. Paraphrase</text><text class="s" x="170" y="108" text-anchor="middle">what happens, in plain words</text><path class="d-ink" d="M170 118 V130" stroke-width="2" marker-end="url(#w14a3)"/><rect class="d-panel" x="30" y="134" width="280" height="48" rx="8" stroke-width="2"/><text x="170" y="155" text-anchor="middle" font-weight="bold">3. Notice</text><text class="s" x="170" y="172" text-anchor="middle">images, sounds, lines, form</text><path class="d-ink" d="M170 182 V194" stroke-width="2" marker-end="url(#w14a3)"/><rect class="d-panel" x="30" y="198" width="280" height="48" rx="8" stroke-width="2"/><text x="170" y="219" text-anchor="middle" font-weight="bold">4. Ask</text><text class="s" x="170" y="236" text-anchor="middle">who speaks? what tone? where’s the turn?</text><path class="d-ink" d="M170 246 V258" stroke-width="2" marker-end="url(#w14a3)"/><rect class="d-sage" x="30" y="262" width="280" height="48" rx="8" stroke-width="2"/><text x="170" y="283" text-anchor="middle" font-weight="bold">5. Connect</text><text class="s" x="170" y="300" text-anchor="middle">to your life and other poems</text><path class="d-ink" d="M310 286 C 336 286, 336 30, 312 30" fill="none" stroke-width="2" marker-end="url(#w14a3)"/><text class="s" x="170" y="326" text-anchor="middle">then read it again</text></svg>', alt:"Five boxes joined by arrows. 1. Read aloud, twice: slowly, pausing at line ends. 2. Paraphrase: what happens, in plain words. 3. Notice: images, sounds, lines, form. 4. Ask: who speaks, what tone, where is the turn. 5. Connect: to your life and other poems. An arrow goes from step 5 back to step 1, labeled: then read it again.", cap:"Five steps for reading a poem closely."},
      "A **[[poem-paraphrase|paraphrase]]** says in plain words what happens in the poem. It isn’t the poem’s meaning, and it loses the music. It is a starting point, so you know what you are looking at.",
      "Two myths make poems feel harder than they are:",
      {list:["**“Every poem has one hidden meaning.”** Most poems allow more than one reading. A good reading is one the words of the poem can support.","**“The speaker is the poet.”** The **[[poem-speaker|speaker]]** is the voice that says the poem. It may be close to the poet, or a character the poet invented. Say *the speaker*, not *the poet*, unless you know more."]}
    ]},
    {h:"A close reading, step by step", body:[
      "Here is a short poem by the American writer Stephen Crane (1871–1900), from his book *The Black Riders and Other Lines* (1895):",
      {ex:"In the desert\nI saw a creature, naked, bestial,\nWho, squatting upon the ground,\nHeld his heart in his hands,\nAnd ate of it.\nI said, “Is it good, friend?”\n“It is bitter—bitter,” he answered;\n“But I like it\nBecause it is bitter,\nAnd because it is my heart.”", label:"“In the desert” (Stephen Crane, 1895)"}
    ]},
    {h:"Crane’s poem in five steps", body:[
      {list:["**1. Read aloud, twice.** Notice how short the lines are, and how calm the voice is for such a strange scene.","**2. Paraphrase.** The speaker sees a wild, naked creature in the desert, eating its own heart. The speaker asks if it tastes good. The creature says it is bitter, but it likes it because it is bitter, and because it is its own heart.","**3. Notice.** The words are plain and the lines are short. There is one shocking image. Words repeat: *bitter—bitter*, *because… because*. *Bestial* means like an animal. The desert is empty, so nothing distracts from the creature.","**4. Ask.** The speaker is an observer, polite and curious, who calls the creature *friend*. The turn comes at *But I like it*, where we expect the creature to complain.","**5. Connect.** Many readers think of people who hold on to pain: grief, guilt, pride or a habit that hurts them, because it is theirs. Others read it as being about writing from your own hard experience. Both readings fit the words."]},
      "Notice what a reading needs: words from the poem. A reader who says “this poem is about a picnic” can’t point to anything that supports it."
    ]},
    {h:"Speaker, tone and the turn", body:[
      "Three questions open most poems:",
      {list:["**Who is speaking, and to whom?** In Crane’s poem, an *I* tells the reader what they saw, and speaks to the creature once.","**What is the [[writing-tone|tone]]?** Tone is the attitude a text shows toward its subject. Crane’s tone is calm and flat, which makes the scene stranger. Unit 3 looked at tone in everyday writing.","**Where does the poem turn?** Lesson 4 showed the [[volta]] in sonnets. Many poems in any form have a turn: a *but*, a new stanza, a question, a change of time. Find it, and ask what changes there."]},
      {table:[["Question","Clues to look for"],["Who speaks?","*I*, *we*, *you*; names; what the voice knows"],["What tone?","word choice, sentence length, sound, what is left out"],["Where’s the turn?","*but*, *yet*, *then*; a stanza break; a shorter or longer line"]]},
      {tip:"Write *I notice…* and *I wonder…* in the margin. Noticing comes first; meaning follows."}
    ]},
    {h:"Read a poem closely", body:[
      {h:"Your turn 1"},
      "On paper or in a notes app, read Whitman’s poem from lesson 3 aloud, twice. Then answer these questions.",
      {ex:"When I heard the learn’d astronomer,\nWhen the proofs, the figures, were ranged in columns before me,\nWhen I was shown the charts and diagrams, to add, divide, and measure them,\nWhen I sitting heard the astronomer where he lectured with much applause in the lecture-room,\nHow soon unaccountable I became tired and sick,\nTill rising and gliding out I wander’d off by myself,\nIn the mystical moist night-air, and from time to time,\nLook’d up in perfect silence at the stars.", label:"“When I Heard the Learn’d Astronomer” (Walt Whitman, 1865)"},
      {ol:["Paraphrase it in one or two sentences.","Who is the speaker? Where are they at the start and the end?","Where is the turn? Which word marks it?","Which two words or sounds change after the turn?","Does the poem say science is bad? Give one reason from the words."]},
      "What many readers notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**1. Paraphrase:** The speaker listens to a famous astronomer’s lecture full of numbers and charts, gets tired, goes outside alone, and looks at the stars in silence.","**2. Speaker:** the speaker is an *I* in the audience. They are inside a lecture room at the start, and outside under the night sky at the end.","**3. The turn** comes in line 5, *How soon unaccountable I became tired and sick*. If you named *Till* (line 6), that is right too: *How soon* starts the change of feeling, and *Till* starts the movement out of the room. Either word is a good answer if you can say what changes there.","**4. Changes:** the crowded *proofs, figures, charts, diagrams* give way to soft sounds (*mystical moist night-air*), and *applause* gives way to *perfect silence*.","**5. Science:** many readers say no. The speaker doesn’t argue with the astronomer’s facts; the poem prefers looking at the stars directly to hearing them measured. Some readers find more criticism in *learn’d* and *much applause*. Either answer works if you point to the words."]}
    ]},
    {h:"Writing about a poem", body:[
      "You may write about a poem for a class, a book club or a review. Use the same pattern as any argument: a point, evidence from the poem, and an explanation of how the evidence supports the point.",
      {list:["**Use the present tense:** *the speaker asks*, not *the speaker asked*. The poem happens each time it is read.","**Say *the speaker*,** unless you know the poem is about the poet’s own life.","**Quote short phrases,** and show line breaks with a slash with a space on each side: *“It is bitter—bitter,” he answered; / “But I like it.”* Use two slashes (//) for a stanza break. This is the usual convention in MLA style and many others.","**Explain the quote.** A quote alone proves nothing. Say what the words do."]},
      {ex:"In Stephen Crane’s “In the desert,” a calm, polite voice makes a horrible scene even stranger. The speaker sees a creature eating its own heart and asks only, “Is it good, friend?” The word *friend* treats the creature as an equal, not a monster. The creature’s answer turns the poem: the heart is “bitter—bitter,” “But I like it / Because it is bitter.” The repeated *because* makes the pain sound chosen. The poem suggests that people sometimes hold on to what hurts them because it belongs to them.", label:"A short paragraph about a poem"},
      "Notice the parts. The first sentence makes a point. Short quotes use a slash for the line break, and an explanation follows each quote. The last sentence makes a careful claim with *suggests*."
    ]},
    {h:"Revising a poem", body:[
      "Revising a poem means reading it as a stranger would, with the tools from this unit. Unit 6 showed {{revision-strategies|revision strategies}} for any kind of writing. For a poem, ask six questions:",
      {ol:["**Image:** Where can a reader see, hear, touch, taste or smell? Climb down the ladder from any abstract word.","**Explaining:** Is there a line that tells the reader what to feel? Try cutting it.","**Sound:** Read it aloud. Where does it stumble? Is any rhyme forced?","**Line:** Does every line end on a word you want heard? Is every break a choice?","**Form and turn:** Does the poem move or turn somewhere? If you chose a form, does it help?","**Title:** Does the title add something, such as a place, a time or a surprise, instead of repeating the poem?"]}
    ]},
    {h:"Revising: before and after", body:[
      {ex:"The Old Tree\n\nThe old tree in the park is very beautiful and very old.\nIt has been there for many, many years.\nIts leaves are green like emeralds in the sun.\nIt makes me think about how life is short.", label:"Before"},
      {ex:"The Oak by the Swings\n\nChildren have rubbed one branch\nsmooth as a banister.\nEvery spring it tries again:\nsmall green fists\nopening.", label:"After"},
      "The title now names a place. *Very beautiful* and *many, many years* became one image of time: a branch rubbed smooth by children. The cliché *green like emeralds* became *small green fists*, new leaves that look like hands. The explaining line about life is gone. The last word, *opening*, stands alone, so the poem ends on new life instead of a lesson."
    ]},
    {h:"Your final poem", body:[
      "Now write about the same small thing as your starting poem in lesson 1. You may write a new poem or revise the first one. The lab can show your starting poem beside the new one: the **⇄ Before and after** button is at the top of the task, above the brief. Try not to tap it until you finish.",
      {h:"Your turn 2"},
      {lab:"write", tool:"draft", task:"w1u14-l1-s0-after", words:[20,150], textLabel:"Your brief", t:"Final task: a short poem about a small thing",
       prompt:"Write a poem of 6 to 14 lines about the same small thing you chose in lesson 1. Use images, choose your sounds and line breaks, cut any line that explains, and give it a title that adds something. Then tap ☆ Save a version and compare with your starting poem.",
       text:"**Final task: a short poem about a small thing.**\n\nWrite about the same small thing you chose in lesson 1: a cup, a bus stop, a plant, a window, a pair of shoes.\n\n**Your job:** write a poem of 6 to 14 lines. You may write a new poem or revise your first one.\n\n**This time:**\nFirst, list ten images of the thing, from at least two senses. Use the best ones.\nThen choose your line breaks: end each line on a word you want heard.\nNext, read it aloud, and make at least one sound choice on purpose: a rhyme, alliteration or a repeated line.\nThen cut any line that explains the feeling.\nFinally, give it a title that adds a place, a time or a surprise.\n\nYou may use a form from lesson 4 if you want to. Keep it free of private details.\n\nThe lab saves automatically. When you finish, tap **☆ Save a version**, then **⇄ Before and after** at the top of the task.",
       rubric:["My poem is about the same small thing as my starting poem","It has images from at least two senses, and no line that explains the feeling","I made at least one sound choice on purpose and read the poem aloud","Every line ends on a word I chose for a reason","The title adds something the poem doesn’t say","I saved it and compared it with my starting poem"]},
      "A model is at the start of the next part."
    ]},
    {h:"A model poem", body:[
      {ex:"The Bench at Stop 14\n\nSomeone has carved two initials\nand a heart that never closed.\nThe paint is the green of old coins,\nrubbed gold where hands push up to stand.\n\nAt 7:40 it holds three strangers\nshoulder to shoulder, not touching,\neach one leaning toward the street\nas if the bus were a voice.", label:"A model poem about a bus stop bench"},
      {list:["**The title** adds a place, *Stop 14*, so the bench is one real bench.","**Images from several senses:** the poem shows carved letters, green paint rubbed gold (sight and touch) and shoulders not touching.","**Sound:** sounds repeat in *green… gold* and *strangers… shoulder to shoulder*, and the soft *s* sounds suggest a quiet morning.","**Line breaks:** *two initials / and a heart that never closed* pulls forward to a small surprise. Each stanza ends on a strong word: *stand*, *voice*.","**No explaining line.** The poem never says *lonely* or *together*. The last comparison, the bus as a voice, carries the feeling.","Your poem may be quite different and still work well. Check it against the rubric, not against this model."]}
    ]},
    {h:"Compare your two poems", body:[
      {h:"Your turn 3"},
      "Open your final poem in the lab and tap **⇄ Before and after** at the top of the task. **Both texts** shows the two poems side by side, and **Changes marked** marks each word you added or cut. Then answer on paper or in notes:",
      {ol:["Count the feeling words (*sad, happy, lonely, beautiful*) in each poem.","Count the images in each poem. Which senses do they use?","Read the last line of each poem aloud. Which one ends on an image?","Look at the line endings. How many end on *the*, *a*, *of* or *and* in each?","What is one thing from your starting poem that you are glad you kept?"]},
      "What many people notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What many people notice in Your turn 3.**",
      {list:["The starting poem often named feelings and used general words. The final poem usually has fewer feeling words and more images.","Many starting poems ended with an explanation or a moral. Many final poems end on an image.","Line breaks in the starting poem often followed the sentences or the screen. In the final poem they are more often choices.","Some final poems are shorter. Cutting is part of writing poems, as it is for every kind of writing.","Many people find one fresh phrase in the starting poem worth keeping. First drafts often have real energy."]},
      "Whatever you found, you can now build a poem from images, sound and lines, write in forms from several traditions, and read poems closely. Unit 15 brings your writing from the whole track together in a portfolio."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Looking for one hidden meaning","Notice what the words do, and support any reading with them"],["Writing *the poet says* about every poem","*The speaker* says, unless you know more"],["A quote with no explanation","Say what the quoted words do"],["Quoting lines with no sign of the line break","Use a slash with a space on each side: *line one / line two*"],["Revising only spelling and commas","Check image, explaining lines, sound, line breaks, turn and title"],["A title that repeats the poem","A title that adds a place, a time or a surprise"]]}
    ]},
    {h:"Key words", body:[{terms:["close-reading","poem-paraphrase","poem-speaker","writing-tone","volta"]}]}
   ],
   try:[
    {id:"w1u14-l5-x1", after:0, type:"order", q:"Put the five steps of close reading in order.", items:[
      {t:"Read the poem aloud, twice", why:"First hear the whole poem."},
      {t:"Paraphrase what happens", why:"Know what you are looking at, in plain words."},
      {t:"Notice images, sounds, lines and form", why:"Then look at how it is made."},
      {t:"Ask who speaks, what the tone is and where it turns", why:"Questions lead toward meaning."},
      {t:"Connect it to your life and other poems", why:"Last, link it to what you know, then read it again."}]},
    {id:"w1u14-l5-x2", after:0, type:"mcq", q:"A poem says, “I sailed for forty years and never saw my son grow up.” The poet is a 25-year-old teacher who has never sailed. Who is the *I*?", options:[
      {t:"The poet, because the *I* in any poem always means the poet", why:"*I* in a poem is the speaker, who may be an invented character."},
      {t:"Nobody, because the poem isn’t true", why:"The poem has a speaker even if the events are invented."},
      {t:"The reader, who is asked to imagine being at sea", why:"The reader listens to the speaker; the reader isn’t the *I*."},
      {t:"An invented speaker: an old sailor", ok:true, why:"The speaker is the voice that says the poem. Here it is clearly not the poet."}]},
    {id:"w1u14-l5-x3", after:2, type:"mcq", q:"Which is the best **paraphrase** of Crane’s “In the desert”?", options:[
      {t:"A poem about how deserts are dangerous places for travelers who get lost without water", why:"The desert is the setting, not what happens."},
      {t:"A creature eats its own heart; it says the heart is bitter, but it likes it", ok:true, why:"It is a plain account of what happens, with no extra interpretation."},
      {t:"A poem that shows that all people secretly enjoy pain", why:"That is an interpretation, and a stronger one than the words support. A paraphrase says what happens."},
      {t:"The speaker eats a heart in the desert with a friend", why:"The creature eats the heart. The speaker only watches and asks."}]},
    {id:"w1u14-l5-x4", after:2, type:"mcq", q:"Which reading of “In the desert” is best supported by the words of the poem?", options:[
      {t:"It is about a picnic that goes wrong", why:"Nothing in the poem supports a picnic."},
      {t:"It shows that the speaker is the creature’s brother", why:"*Friend* is a polite address. Nothing suggests family."},
      {t:"It is about holding on to pain because it is yours", ok:true, why:"*Bitter*, *I like it* and *because it is my heart* all support this reading."},
      {t:"It praises the desert as a beautiful place to live", why:"The poem says nothing about beauty or living in the desert."}]},
    {id:"w1u14-l5-x5", after:3, type:"mcq", q:"Where does Crane’s poem turn?", options:[
      {t:"At *But I like it*, where a complaint is expected", ok:true, why:"*But* marks the turn: the creature likes the bitter heart."},
      {t:"At *In the desert*, the first line", why:"The first line sets the scene; nothing has happened yet."},
      {t:"At *naked, bestial*, where the creature is described", why:"That is description, not a change of direction."},
      {t:"The poem has no turn", why:"The creature’s answer surprises the reader. That is the turn."}]},
    {id:"w1u14-l5-x6", after:6, type:"mcq", q:"Ahmed quotes two lines of Whitman in a sentence. Which version follows the usual convention?", options:[
      {t:"The speaker “wander’d off by myself, In the mystical moist night-air.”", why:"The line break disappears, so readers can’t see the poem’s shape."},
      {t:"The speaker “wander’d off by myself, / In the mystical moist night-air.”", ok:true, why:"A slash with a space on each side shows where the line breaks."},
      {t:"The speaker “wander’d off by myself,// In the mystical moist night-air.”", why:"Two slashes mark a stanza break, and these lines are in the same stanza."},
      {t:"The speaker “wander’d off by myself (new line) In the mystical moist night-air.”", why:"This is not a standard way to show a line break."}]},
    {id:"w1u14-l5-x7", after:6, type:"mcq", q:"Which sentence about Sonnet 130 is best for a paragraph about the poem?", options:[
      {t:"Shakespeare hated his girlfriend, as you can see from the way the poem describes her face and hair.", why:"It treats the speaker as the poet and ignores the turn in the couplet."},
      {t:"The poem was really good and I liked it a lot.", why:"It is an opinion with no evidence or explanation."},
      {t:"The speaker compared his love to the sun, coral and snow.", why:"It uses the past tense. Write about a poem in the present: *the speaker compares*."},
      {t:"In the couplet the speaker turns with *And yet*, calling his love *rare*.", ok:true, why:"It uses the present tense and *the speaker*, quotes short words and makes a clear point about the turn."}]},
    {id:"w1u14-l5-x8", after:7, type:"mcq", q:"Bao’s poem ends: “The kite caught in the wire all winter. / It reminds me that dreams can get stuck.” Which revision fits this lesson’s checklist best?", options:[
      {t:"Add a line explaining which dreams got stuck", why:"That adds more explanation, not less."},
      {t:"Change *kite* to *dream* so the meaning is clear", why:"That swaps the image for an abstract word."},
      {t:"Cut the second line, and end on the kite", ok:true, why:"The kite in the wire already carries the feeling. Ending on the image trusts the reader."},
      {t:"Make both lines rhyme", why:"Rhyme is optional, and it doesn’t fix the explaining line."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Read one poem closely", how:["Choose a poem you like or one that puzzles you, from a library, an anthology or a poetry website.","Use the five steps. Write *I notice…* and *I wonder…* notes.","Write a short paragraph about it with a point, two short quotes and an explanation. Keep it for yourself or share it in a book club or class."]},
      {t:"Share a poem, if you want to", how:["Choose one poem you wrote in this unit.","Read it aloud to a friend, or post it where you feel safe. Check the line breaks on a phone first.","You never have to share. Keeping poems for yourself is also writing."]},
      {t:"Reflect", how:["Look back at your starting poem from lesson 1. What is the biggest change?","Which part of poetry will you use in other writing: images, sound, line breaks or cutting?"]}
     ],
     proof:"A final poem in the Writing Lab, compared with your starting poem. Notes from a close reading of Whitman. One close reading of a poem you chose, with a short paragraph."},
   read:[
    {book:"ntu", where:"Chapter 2 “Welcome, Reader: Reading Poetry”", note:"How to read poems with patience and pleasure."},
    {book:"ecw", where:"Poetry, Chapter 9 “The Difficult Simplicity of Short Poems and Revision”", note:"Optional. Revising short poems."}
   ]
  }
  ],
  cpBank:[
    {id:"w1u14-cp01", lesson:"w1u14-l1", level:2, q:"Which line is a poetic image?", options:[
      {t:"I felt peaceful and calm all afternoon.", why:"It has two feeling words, and nothing to see or hear."},
      {t:"Peace is the most important thing in life.", why:"It is an abstract statement with no image."},
      {t:"A cat asleep in one square of sun.", ok:true, why:"One thing in one place that a reader can see. The peace is in the picture."},
      {t:"Afternoons can be very relaxing sometimes.", why:"It is general and abstract; there is nothing to picture."}]},
    {id:"w1u14-cp02", lesson:"w1u14-l1", level:3, q:"Lucía’s poem ends with a strong image of her grandmother’s sewing box, then adds: “This shows how much she loved us.” What should she do?", options:[
      {t:"Keep the line, because readers might miss the meaning", why:"The image already carries the love. The explanation takes away the reader’s part."},
      {t:"Cut the explaining line and end on the sewing box", ok:true, why:"Ending on the image trusts the reader to feel it."},
      {t:"Replace the sewing box with the word *love*", why:"That swaps a concrete image for an abstract word."},
      {t:"Add a second explaining line to make it clearer", why:"More explanation weakens the image further."}]},
    {id:"w1u14-cp03", lesson:"w1u14-l2", level:2, q:"Which pair of words alliterates?", options:[
      {t:"city and cat", why:"They start with the same letter but different sounds: an *s* sound and a *k* sound."},
      {t:"moon and spoon", why:"That is rhyme, not alliteration."},
      {t:"boat and coat", why:"That is rhyme. The first sounds differ."},
      {t:"kite and cup", ok:true, why:"Both start with a *k* sound, even with different letters."}]},
    {id:"w1u14-cp04", lesson:"w1u14-l2", level:3, q:"A draft says: “To the store I quickly went, / and all my money there I spent.” What is the best advice?", options:[
      {t:"Use natural word order, with slant rhyme or no rhyme if needed", ok:true, why:"*To the store I quickly went* is twisted for the rhyme. Natural sentences come first."},
      {t:"Add more rhymes inside each line", why:"More rhyme doesn’t fix the twisted word order."},
      {t:"Keep it: poems are allowed to change word order however they like", why:"Readers notice forced rhyme. It makes the voice sound unnatural."},
      {t:"Make the lines longer so the rhymes are harder to hear", why:"Length doesn’t fix forced rhyme."}]},
    {id:"w1u14-cp05", lesson:"w1u14-l3", level:2, q:"What is enjambment?", options:[
      {t:"A line that ends with a period", why:"That is an end-stopped line."},
      {t:"A pause in the middle of a line", why:"That is a caesura."},
      {t:"A sentence that runs on into the next line", ok:true, why:"The reader’s eye jumps to the next line to finish the thought."},
      {t:"A group of lines with a blank line after it", why:"That is a stanza."}]},
    {id:"w1u14-cp06", lesson:"w1u14-l3", level:3, q:"Which line break gives the strongest small surprise?", options:[
      {t:"He opened the door. / The room was empty.", why:"These are two complete sentences. They are calm, with no surprise."},
      {t:"I have forgiven / no one.", ok:true, why:"The first line sounds generous; the second line reverses it."},
      {t:"The train arrived at / six o’clock on Monday.", why:"It ends on a weak word, *at*, with no effect."},
      {t:"We walked along the river, / talking.", why:"It is a gentle pause, not a surprise."}]},
    {id:"w1u14-cp07", lesson:"w1u14-l4", level:2, q:"What is the radif in a ghazal?", options:[
      {t:"The pen name in the last couplet", why:"That is the poet’s signature."},
      {t:"The phrase that returns at the end of each couplet", ok:true, why:"It ends both lines of the first couplet, then every second line."},
      {t:"The first couplet as a whole", why:"The first couplet sets the pattern; the radif is part of it."},
      {t:"The number of syllables in each line, which must stay the same", why:"That is about length, not the returning phrase."}]},
    {id:"w1u14-cp08", lesson:"w1u14-l4", level:3, q:"Sione writes three lines: “I am so happy / because the sun is shining / I’ll go to the beach.” It has 17 syllables, 5-7-5. Is it a strong haiku?", options:[
      {t:"Yes, because it has exactly 17 syllables in a 5-7-5 pattern", why:"Counting isn’t enough. There is no single moment, no cut and no image beyond a cliché."},
      {t:"Yes, because it mentions the weather", why:"Weather can be a season word, but this poem explains feelings instead of showing a moment."},
      {t:"No, because haiku must be in Japanese", why:"Haiku are written in many languages, including English."},
      {t:"Not yet: it names a feeling and has no cut", ok:true, why:"A haiku shows one moment with concrete images and a cut. Counting 5-7-5 is optional in English."}]},
    {id:"w1u14-cp09", lesson:"w1u14-l4", level:2, q:"Where is the turn (volta) in an Italian (Petrarchan) sonnet?", options:[
      {t:"Between the octave and the sestet", ok:true, why:"The octave has eight lines and the sestet six. The sestet answers or changes what the octave said."},
      {t:"In the first line, before anything happens", why:"The first line opens the poem; the turn comes later."},
      {t:"There is no turn in an Italian sonnet", why:"The turn is one of its main features."},
      {t:"After every fourth line", why:"That describes the groups of an English sonnet, not the volta."}]},
    {id:"w1u14-cp10", lesson:"w1u14-l5", level:2, q:"Why do readers say “the speaker” instead of “the poet” when they write about a poem?", options:[
      {t:"Because poets usually publish under false names", why:"Most don’t. The reason is the voice in the poem."},
      {t:"Because it is more polite", why:"It is about accuracy, not manners."},
      {t:"The voice may be a character, not the poet", ok:true, why:"A poet can write as an old sailor, a child or an animal."},
      {t:"Because poems never contain real experiences", why:"Many do. *The speaker* is safe either way."}]},
    {id:"w1u14-cp11", lesson:"w1u14-l5", level:3, q:"Amara writes: “Whitman says science is evil.” Her classmate asks for evidence. Which reply is strongest?", options:[
      {t:"“Everyone knows Whitman didn’t like science, so the poem must say so too.”", why:"It gives no evidence from the poem."},
      {t:"“He leaves for the stars ‘in perfect silence’; that is wonder, not hate.”", ok:true, why:"It quotes the poem, says what the words show, and drops *evil*, which the words don’t support."},
      {t:"“It’s my opinion, and nobody can say a reading of a poem is wrong.”", why:"A reading needs support from the words."},
      {t:"“The poem is old, and people back then were usually against science.”", why:"The date of a poem isn’t evidence of its meaning."}]},
    {id:"w1u14-cp12", lesson:"w1u14-l5", level:2, q:"Which revision question from this unit fits this draft line? “The sunset was beautiful and made me feel at peace.”", options:[
      {t:"Does every line end on a word I want heard?", why:"The line ending isn’t the main problem here."},
      {t:"Is the title adding something?", why:"The problem is in the line itself."},
      {t:"Does the poem follow its form, and does every line keep the same meter?", why:"There is no form issue in this line."},
      {t:"Where is the image, and does a line explain a feeling?", ok:true, why:"*Beautiful* and *at peace* name feelings; the line needs an image."}]}
  ],
  codex:[
    {id:"poetic-images", title:"Images in poems", aka:["imagery","poetic image","sensory images","show don’t tell in poetry","imagism","concrete images"], tags:["writing","poetry","creative writing"],
     summary:"How poems use images, words that let a reader see, hear, touch, taste or smell, and how to turn abstract feelings into concrete images.",
     levels:{
      starter:["An **image** in a poem is a group of words that lets the reader see, hear, touch, taste or smell something: *a child’s red glove on the bus seat*.","Abstract words such as *love*, *sadness* or *freedom* name ideas, but readers can’t see them. Poems work better when they show one thing in one place and let the reader feel the idea.","A simple method is to climb down a ladder: from *loneliness* to *an empty home* to *a small kitchen at night* to *one cup drying on the rack*.",{key:"Show one thing in one place. Let the reader feel it."}],
      builder:["Use all five senses, not only sight. Sound, touch, taste and smell often feel more surprising in a poem.","Comparisons (similes and metaphors) should be fresh and come from the poem’s own world: a bakery poem compares things to bread and ovens. Clichés such as *cold as ice* make readers see nothing.","Don’t explain an image after you give it. A last line such as *This shows how much I miss him* takes away the reader’s part. End on the image.","A poem can still use one or two abstract words, where an image has earned them."],
      pro:["In the early 1910s the Imagists, including Ezra Pound, H.D. and Amy Lowell, made the image the center of the poem: treat the thing directly, cut every word that doesn’t help, and let rhythm follow the phrase. Pound’s two-line “In a Station of the Metro” (1913) sets faces in a crowd beside “petals on a wet, black bough,” with no *like*.","Placing two images side by side and letting the reader connect them is also central to haiku, where a cut divides two images.","When revising, circle every abstract word and every feeling word. For each one, ask what thing in what place could carry it instead."]},
     related:["precise-concrete-words","showing-telling-figurative","sound-in-poems","poetic-forms-world"],
     read:[{book:"ecw", where:"Poetry, Chapter 8 “Go to the Image”"},{book:"ntu", where:"Chapter 3 “Images”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},{t:"Naming the Unnameable (Open SUNY Textbooks, CC BY-NC-SA 4.0)", url:"https://milnepublishing.geneseo.edu/naming-the-unnameable/"}],
     checked:"2026-12"},
    {id:"sound-in-poems", title:"Sound in poems: rhyme, rhythm and wordplay", aka:["rhyme","slant rhyme","alliteration","assonance","meter","iambic pentameter","refrain","pun","kenning","sound devices"], tags:["writing","poetry","creative writing"],
     summary:"How poets use sound: full, slant and forced rhyme, repeated sounds inside lines, stress and meter, repetition and refrains, and wordplay.",
     levels:{
      starter:["Poems are made to be heard, so read every poem aloud.","A **full rhyme** matches the last stressed vowel and everything after it: *night* and *light*. A **slant rhyme** is close but not exact: *stone* and *sun*.","**Alliteration** repeats first consonant sounds (*wind worried the wires*). **Assonance** repeats vowel sounds. **Consonance** repeats consonant sounds, often at word ends.",{key:"Choose words for their sound as well as their meaning, and listen to the result."}],
      builder:["A **forced rhyme** twists the word order or adds a weak word only to rhyme (*to the store I quickly went*). Natural sentences come first; slant rhyme gives more choices.","Rhyme schemes are written with letters: a stanza whose lines end *night, rain, light, train* is *abab*.","Stressed syllables make a beat. A regular pattern is a **meter**. An **iamb** is weak-strong (*da-DUM*); five iambs make **iambic pentameter**. Many poems today use free rhythm instead.","Repetition, anaphora and refrains build rhythm. A repeated line with one change catches the ear."],
      pro:["Listen for sounds, not letters: *cat* and *kite* alliterate; *cat* and *city* don’t.","Good metrical poets vary the beat so it sounds like a voice. In *My mistress’ eyes are nothing like the sun*, *like* carries a beat in the pattern but is lighter in speech.","Wordplay includes puns (one word, two meanings), kennings from Old English and Old Norse (*whale-road* for the sea) and new compounds, like Hopkins’s *couple-colour*. Puns depend on one language and accent, so test them on readers.","The Writing Lab’s Read aloud tool uses a computer voice. It won’t perform the poem, but it shows where a line stumbles."]},
     related:["sentence-length-rhythm","rhetorical-devices","proofreading-techniques","poetic-images","lines-and-free-verse"],
     read:[{book:"ecw", where:"Poetry, Chapter 3 “Sound”"},{book:"ntu", where:"Chapter 6 “Acoustics”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},{t:"“Pied Beauty,” Gerard Manley Hopkins (Representative Poetry Online, University of Toronto)", url:"https://rpo.library.utoronto.ca/content/pied-beauty"}],
     checked:"2026-12"},
    {id:"lines-and-free-verse", title:"Lines, stanzas and free verse", aka:["line breaks in poetry","enjambment","end-stopped line","stanza","caesura","free verse","how to break lines in a poem"], tags:["writing","poetry","creative writing"],
     summary:"How a line break works, when to end-stop or enjamb a line, how stanzas and pauses shape a poem, and what free verse is.",
     levels:{
      starter:["A poem is built from **lines**, and the poet chooses where each one ends. A line break adds a small pause, puts weight on the last word and leaves white space.","An **end-stopped line** ends at a natural pause. **Enjambment** lets the sentence run on to the next line, which pulls the reader forward and can create a surprise: *She said she was done / with waiting.*",{key:"Every line break is a choice. End each line on a word you want heard."}],
      builder:["A **stanza** is a group of lines, like a paragraph. A stanza break is a longer silence; use it where the poem moves in time, place or thought.","A **caesura** is a pause inside a line, made by a period, comma or dash.","Line length sets speed. Whitman’s long lines in “When I Heard the Learn’d Astronomer” (1865) pile up like a lecture; short lines slow the reader and give each word weight.","Avoid ending lines on *the*, *a*, *of* or *and*, unless you want the reader to hang in the air."],
      pro:["**Free verse** has no fixed meter or regular rhyme scheme. The poet makes the rules for each poem and keeps to them, breaking them only on purpose. Whitman was writing free verse in English in the 1850s and 1860s.","On screens, long lines wrap, and a wrap is not a line break. Check a poem on a phone before posting it, and make sure apps keep your line and stanza breaks.","When quoting poetry in prose, show line breaks with a slash with a space on each side, and stanza breaks with two slashes."]},
     related:["sound-in-poems","poetic-images","paragraph-craft","close-reading-poems"],
     read:[{book:"ecw", where:"Poetry, Chapter 2 “The Architecture of a Poem”"},{book:"ntu", where:"Chapter 5 “Architecture”"}],
     sources:[{t:"“When I Heard the Learn’d Astronomer,” Walt Whitman (Academy of American Poets; public domain)", url:"https://poets.org/poem/when-i-heard-learnd-astronomer"},{t:"Elements of Creative Writing, 2nd edition (text CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"}],
     checked:"2026-12"},
    {id:"poetic-forms-world", title:"Poetic forms from many traditions", aka:["haiku","pantun","ghazal","sonnet","sijo","tanka","pantoum","poetic form","radif","volta","fixed forms"], tags:["writing","poetry","creative writing"],
     summary:"What a poetic form is, and the main patterns of the haiku, pantun, ghazal and sonnet, with a few more forms to try.",
     levels:{
      starter:["A **poetic form** is a pattern many poets share: a number of lines, a rhyme, a returning word or a turn. Working inside a form makes you search for words, and the search often finds something new.","A **haiku** (Japan) shows one moment, with concrete images and a cut between two parts. A **pantun** (Malay) has four lines rhyming *abab*: a shadow image, then the meaning. A **ghazal** (Arabic, Persian, Urdu) is made of couplets that end in a rhyme and a returning phrase. A **sonnet** (Italy, England) has fourteen lines with a turn.",{key:"Learn where a form comes from, then let it push you to new words."}],
      builder:["**Haiku:** Japanese haiku count 5-7-5 sound units called *on*, which are shorter than English syllables. Many English haiku poets don’t count syllables. A season word (*kigo*) is traditional; a cut (*kireji* in Japanese, often a dash in English) divides two images.","**Pantun:** lines 1–2 are the shadow (*pembayang* or *sampiran*), lines 3–4 the meaning (*maksud* or *isi*), linked by rhyme and feeling, not logic. UNESCO added pantun to its intangible cultural heritage list in 2020.","**Ghazal:** a ghazal has at least five couplets, each complete in itself. Both lines of the first couplet end with a rhyme (*qafia*) and a refrain (*radif*); later couplets repeat them in the second line only. The poet often signs the last couplet.","**Sonnet:** the Italian (Petrarchan) sonnet has an octave and a sestet with a turn (*volta*) between them. The English (Shakespearean) sonnet has three quatrains and a couplet, *abab cdcd efef gg*, usually in iambic pentameter."],
      pro:["The ghazal began in Arabic in about the 600s; Rumi and Hafiz made it famous in Persian in the 1200s and 1300s; Ghalib is its best-known Urdu master. Gertrude Bell’s 1897 translations of Hafiz keep his images but not the couplet form.","The sonnet takes its name from Italian *sonetto*. Petrarch made it famous; Thomas Wyatt brought it into English in the first half of the 1500s. Claude McKay’s “If We Must Die” (1919) shows the form carrying an urgent modern subject. Many contemporary sonnets keep only the fourteen lines and the turn.","Other forms include the Korean **sijo** (three long lines, each with a pause near the middle, and a twist in the third), the Japanese **tanka** (five lines, traditionally 5-7-5-7-7 sound units) and the **pantoum** (stanzas linked by repeated lines, built from the pantun).","When you write in a form from another language, keep natural English word order, and read poems written in that form by poets from its tradition."]},
     related:["poetic-images","sound-in-poems","lines-and-free-verse","close-reading-poems"],
     read:[{book:"ecw", where:"Poetry, Chapter 7 “Forms, Forms, Forms”"},{book:"ntu", where:"Chapter 7 “Experimenting with Forms”"}],
     sources:[{t:"Academy of American Poets glossary: Ghazal", url:"https://poets.org/glossary/ghazal"},{t:"Academy of American Poets glossary: Sonnet", url:"https://poets.org/glossary/sonnet"},{t:"Haiku Society of America: Definitions", url:"https://hsa-haiku.org/hsa-definitions.html"}],
     checked:"2026-12"},
    {id:"close-reading-poems", title:"Reading poems closely", aka:["close reading","how to read a poem","poetry analysis","speaker of a poem","writing about poetry","quoting poetry"], tags:["writing","poetry","reading"],
     summary:"Five steps for reading a poem closely, how to talk about the speaker, tone and turn, and how to write a short paragraph about a poem.",
     levels:{
      starter:["Close reading means reading a short text slowly and noticing how its words, sounds and shape make its meaning.","Follow five steps: read it aloud twice; paraphrase what happens; notice images, sounds, lines and form; ask who speaks, what the tone is and where it turns; connect it to your life and other poems. Then read it again.",{key:"Notice first. A good reading is one the words of the poem support."}],
      builder:["The **speaker** is the voice that says the poem. It may be a character, so write *the speaker*, not *the poet*, unless you know more.","Most poems allow more than one reading. A reading is strong when you can point to words that support it; a reading with no support in the words is weak.","Look for the turn: *but*, *yet*, a stanza break, a change in line length or time."],
      pro:["Writing about a poem follows the pattern of any argument: a point, short quotes as evidence and an explanation of what the words do. Use the present tense.","Show line breaks in a quote with a slash with a space on each side (*line one / line two*), and stanza breaks with two slashes, as in MLA style.","The same eyes help with revision. Check the images, any explaining lines, the sound, the line breaks, the turn and the title."]},
     related:["poetic-images","lines-and-free-verse","poetic-forms-world","revision-strategies"],
     read:[{book:"ntu", where:"Chapter 2 “Welcome, Reader: Reading Poetry”"},{book:"ecw", where:"Poetry, Chapter 9 “The Difficult Simplicity of Short Poems and Revision”"}],
     sources:[{t:"Naming the Unnameable (Open SUNY Textbooks, CC BY-NC-SA 4.0)", url:"https://milnepublishing.geneseo.edu/naming-the-unnameable/"},{t:"The Black Riders and Other Lines, Stephen Crane (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/40786"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"poetic-image", term:"Image (in a poem)", def:"A group of words that lets the reader see, hear, touch, taste or smell something, such as *a child’s red glove on the bus seat*.", codex:"poetic-images"},
    {id:"imagism", term:"Imagism", def:"A movement of poets writing in English in the early 1910s, including Ezra Pound, H.D. and Amy Lowell, who built poems around clear, exact images.", codex:"poetic-images"},
    {id:"full-rhyme", term:"Full rhyme", def:"Two words whose last stressed vowel and all the sounds after it match, such as *night* and *light*.", codex:"sound-in-poems"},
    {id:"slant-rhyme", term:"Slant rhyme", def:"A rhyme that is close but not exact, keeping some sounds and changing others, such as *stone* and *sun*. Also called half rhyme or near rhyme.", codex:"sound-in-poems"},
    {id:"forced-rhyme", term:"Forced rhyme", def:"A rhyme that makes the writer twist the word order or add a weak word, as in *to the store I quickly went*.", codex:"sound-in-poems"},
    {id:"rhyme-scheme", term:"Rhyme scheme", def:"The pattern of end rhymes in a poem, written with letters: lines ending *night, rain, light, train* rhyme *abab*.", codex:"sound-in-poems"},
    {id:"alliteration", term:"Alliteration", def:"Repeating the first consonant sound of nearby words, such as *wind worried the wires*.", codex:"sound-in-poems"},
    {id:"assonance", term:"Assonance", def:"Repeating vowel sounds in nearby words, such as the long *i* in *a high white kite*.", codex:"sound-in-poems"},
    {id:"consonance", term:"Consonance", def:"Repeating consonant sounds, often at the ends of nearby words, such as *a black truck parked in the dark*.", codex:"sound-in-poems"},
    {id:"meter", term:"Meter", def:"A regular pattern of stressed and unstressed syllables in lines of poetry.", codex:"sound-in-poems"},
    {id:"iamb", term:"Iamb", def:"A weak syllable followed by a strong one, *da-DUM*, as in *a-WAY*. It is the most common unit of meter in English.", codex:"sound-in-poems"},
    {id:"iambic-pentameter", term:"Iambic pentameter", def:"A line of five iambs, ten syllables in a *da-DUM* pattern. Shakespeare used it in his plays and sonnets.", codex:"poetic-forms-world"},
    {id:"refrain", term:"Refrain", def:"A line or phrase that comes back in a poem or song, often at the end of each stanza, like a chorus.", codex:"sound-in-poems"},
    {id:"pun", term:"Pun", def:"A play on words that uses one word with two meanings, or two words that sound alike, such as a bakery sign that says *We knead you*.", codex:"sound-in-poems"},
    {id:"kenning", term:"Kenning", def:"A short compound name for a thing, used in Old English and Old Norse poetry, such as *whale-road* for the sea.", codex:"sound-in-poems"},
    {id:"poetic-line", term:"Line (in a poem)", def:"The basic unit of a poem. The poet chooses where each line ends, and the break stays the same on every screen.", codex:"lines-and-free-verse"},
    {id:"end-stopped-line", term:"End-stopped line", def:"A line of poetry that ends at a natural pause, often a period or comma.", codex:"lines-and-free-verse"},
    {id:"enjambment", term:"Enjambment", def:"Letting a sentence run on past the end of a line of poetry into the next line.", codex:"lines-and-free-verse"},
    {id:"stanza", term:"Stanza", def:"A group of lines in a poem, with a blank line before the next group. Stanzas are a poem’s paragraphs.", codex:"lines-and-free-verse"},
    {id:"caesura", term:"Caesura", def:"A pause inside a line of poetry, usually made by a period, comma or dash.", codex:"lines-and-free-verse"},
    {id:"free-verse", term:"Free verse", def:"Poetry with no fixed meter and no regular rhyme scheme. The poet chooses the length and breaks of each line.", codex:"lines-and-free-verse"},
    {id:"poetic-form", term:"Poetic form", def:"A pattern of lines, sounds or parts that many poets share, such as the haiku, the ghazal or the sonnet.", codex:"poetic-forms-world"},
    {id:"haiku", term:"Haiku", def:"A short poem from Japan that shows one moment with concrete images and a cut between two parts. Japanese haiku count 5-7-5 sound units.", codex:"poetic-forms-world"},
    {id:"kigo", term:"Kigo (season word)", def:"A word in a haiku that shows the season, such as *first snow*. It is traditional in Japanese haiku, but many modern haiku leave it out.", codex:"poetic-forms-world"},
    {id:"kireji", term:"Kireji (cutting word)", def:"A Japanese word that divides a haiku into two parts. In English, poets often show the cut with a dash or a line break.", codex:"poetic-forms-world"},
    {id:"pantun", term:"Pantun", def:"A Malay form, usually four lines rhyming *abab*. The first two lines give an image (the shadow); the last two give the meaning.", codex:"poetic-forms-world"},
    {id:"ghazal", term:"Ghazal", def:"A form from Arabic, Persian and Urdu poetry: at least five couplets, each complete in itself, linked by a rhyme and a returning phrase at the end of each couplet.", codex:"poetic-forms-world"},
    {id:"radif", term:"Radif", def:"In a ghazal, the word or phrase that returns at the end of both lines of the first couplet and the second line of every later couplet.", codex:"poetic-forms-world"},
    {id:"qafia", term:"Qafia", def:"In a ghazal, the rhyme that comes just before the radif, such as *rain, train, again* before *at night*.", codex:"poetic-forms-world"},
    {id:"sonnet", term:"Sonnet", def:"A poem of fourteen lines with a turn. It began in Italy and became one of the main forms in English.", codex:"poetic-forms-world"},
    {id:"volta", term:"Volta (turn)", def:"The place where a poem changes direction, such as between the eight-line and six-line parts of an Italian sonnet.", codex:"poetic-forms-world"},
    {id:"quatrain", term:"Quatrain", def:"A stanza or group of four lines.", codex:"poetic-forms-world"},
    {id:"couplet", term:"Couplet", def:"Two lines of poetry that belong together, often rhyming, such as the last two lines of an English sonnet.", codex:"poetic-forms-world"},
    {id:"sijo", term:"Sijo", def:"A Korean form of three long lines, each with a pause near the middle. The third line brings a twist.", codex:"poetic-forms-world"},
    {id:"tanka", term:"Tanka", def:"A Japanese form of five lines, traditionally 5-7-5-7-7 sound units, older than the haiku.", codex:"poetic-forms-world"},
    {id:"close-reading", term:"Close reading", def:"Reading a short text slowly and carefully, noticing how its words, sounds and shape make its meaning.", codex:"close-reading-poems"},
    {id:"poem-speaker", term:"Speaker (of a poem)", def:"The voice that says a poem. It may be close to the poet, or a character the poet invented.", codex:"close-reading-poems"},
    {id:"poem-paraphrase", term:"Paraphrase (of a poem)", def:"A plain account, in your own words, of what happens in a poem. It is a starting point for reading, not the poem’s meaning.", codex:"close-reading-poems"}
  ],
  bank:[
    /* ---- Lesson 1 ---- */
    {id:"w1u14-q01", lesson:"w1u14-l1", level:1, q:"What is a poetic image?", options:[
      {t:"Words that let a reader see, hear, touch, taste or smell", ok:true, why:"An image uses the senses, so the reader is there."},
      {t:"A picture printed next to a poem", why:"In poetry, an image is made of words."},
      {t:"A word that names a feeling, such as *sad*, *happy* or *lonely*", why:"That is an abstract word, not an image."},
      {t:"Any comparison that uses *like* or *as*", why:"That is a simile. Many images use no comparison."}]},
    {id:"w1u14-q02", lesson:"w1u14-l1", level:2, q:"Which line replaces the abstract word *hope* with an image?", options:[
      {t:"Hope is a beautiful thing that never dies.", why:"It is still abstract."},
      {t:"I felt so hopeful that morning.", why:"It names the feeling."},
      {t:"Tomato seeds in an egg carton on the windowsill.", ok:true, why:"Planted seeds show hope without the word."},
      {t:"Hope and faith are important in difficult times.", why:"It has two abstract words and no image."}]},
    {id:"w1u14-q03", lesson:"w1u14-l1", level:2, q:"Which comparison is freshest for a poem about a fish market?", options:[
      {t:"The ice on the trays was as cold as the North Pole.", why:"It is a tired comparison from far outside the poem’s world."},
      {t:"The morning was busy as a beehive.", why:"It is a cliché that readers have seen many times."},
      {t:"The sea was blue like the sky.", why:"It is tired and expected."},
      {t:"Scales on the floor shone like spilled coins.", ok:true, why:"It is fresh, exact and from the market’s own world of selling."}]},
    {id:"w1u14-q04", lesson:"w1u14-l1", level:1, q:"What did the Imagist poets of the early 1910s argue for?", options:[
      {t:"Long poems with strict rhyme and meter", why:"They favored short poems and rhythm that follows the phrase."},
      {t:"Treating the thing directly, with no extra words", ok:true, why:"That was their central idea."},
      {t:"Explaining every image so readers can’t misunderstand", why:"They let images speak."},
      {t:"Using rare and old-fashioned words", why:"They wanted plain, exact words."}]},
    {id:"w1u14-q05", lesson:"w1u14-l1", level:3, q:"Oluwaseun’s poem about his first winter abroad says: “It was so cold and I felt so alone.” Which revision best follows this lesson?", options:[
      {t:"“It was so very cold and I felt so very alone.”", why:"It adds intensifiers but still has no image."},
      {t:"“Winter is a cold and lonely season for everyone far from home.”", why:"It is more general, not more concrete."},
      {t:"“Loneliness and coldness filled my heart.”", why:"It has two abstract words and a cliché."},
      {t:"“I read the one letter in my mailbox with gloves on.”", ok:true, why:"Cold and loneliness both appear in one concrete moment."}]},
    {id:"w1u14-q06", lesson:"w1u14-l1", level:2, q:"Why do many poets cut a final line that explains the image?", options:[
      {t:"Because it takes away the reader’s part of the work", ok:true, why:"Readers feel more when they make the link themselves."},
      {t:"Because poems must be shorter than eight lines", why:"There is no such rule."},
      {t:"Because explanations are grammatically wrong in poems", why:"It is about effect, not grammar."},
      {t:"Because readers never understand images", why:"Readers understand images well. That is why explanations aren’t needed."}]},
    {id:"w1u14-q07", lesson:"w1u14-l1", level:1, q:"Which statement is a myth about poems?", options:[
      {t:"Poems are often short, so readers read them slowly", why:"That is true."},
      {t:"Poems can be written in a second language", why:"That is true; many poets do."},
      {t:"Poems must rhyme", ok:true, why:"That is a myth. Many great poems don’t rhyme, and much of the poetry published in English today doesn’t use regular rhyme."},
      {t:"Poets choose line breaks on purpose", why:"That is true."}]},
    /* ---- Lesson 2 ---- */
    {id:"w1u14-q08", lesson:"w1u14-l2", level:1, q:"What is assonance?", options:[
      {t:"Repeating the first consonant sound of nearby words", why:"That is alliteration."},
      {t:"Repeating vowel sounds in nearby words", ok:true, why:"An example is the long *i* in *a high white kite*."},
      {t:"A line of five iambs", why:"That is iambic pentameter."},
      {t:"A word with two meanings", why:"That is a pun."}]},
    {id:"w1u14-q09", lesson:"w1u14-l2", level:2, q:"Lines end with *door, sky, floor, high*. What is the rhyme scheme?", options:[
      {t:"aabb", why:"*Door* and *sky* don’t rhyme."},
      {t:"abba", why:"Line 4 would have to rhyme with line 1."},
      {t:"abab", ok:true, why:"*Door / floor* are a; *sky / high* are b."},
      {t:"abcd", why:"There are two rhyming pairs."}]},
    {id:"w1u14-q10", lesson:"w1u14-l2", level:2, q:"Which pair is a **slant rhyme**?", options:[
      {t:"home / room", ok:true, why:"The *m* sounds match but the vowels differ: close, not exact."},
      {t:"cake / lake", why:"This is a full rhyme: the vowel and the *k* sound match."},
      {t:"blue / true", why:"This is a full rhyme: both end in the same *oo* sound."},
      {t:"sing / ring", why:"This is a full rhyme: the vowel and the *ng* sound match."}]},
    {id:"w1u14-q11", lesson:"w1u14-l2", level:2, q:"How many stressed syllables does this line have in natural speech? “The river ran beneath the bridge.”", options:[
      {t:"Two", why:"Say it aloud: RIV, RAN, NEATH and BRIDGE all carry a beat."},
      {t:"Three", why:"Count again: there are four strong syllables."},
      {t:"Six", why:"That is too many: *the* and the second syllables of *river* and *beneath* are weak."},
      {t:"Four", ok:true, why:"the RIV-er RAN be-NEATH the BRIDGE: four iambs."}]},
    {id:"w1u14-q12", lesson:"w1u14-l2", level:3, q:"Priya’s poem about rain uses *drip, drop, drum, dark, damp, dull, dreary* in two lines. A friend says it sounds like a tongue twister. What is the best fix?", options:[
      {t:"Add more *d* words so the pattern is even stronger", why:"That makes the problem worse."},
      {t:"Keep the best two or three *d* words", ok:true, why:"Sound works best where it stands out. Save heavy alliteration for one line."},
      {t:"Remove all sound patterns from the poem", why:"Sound is a tool. Use it with care, don’t remove it."},
      {t:"Make the lines rhyme instead", why:"Rhyme doesn’t fix too much alliteration."}]},
    {id:"w1u14-q13", lesson:"w1u14-l2", level:1, q:"What is a refrain?", options:[
      {t:"A pause in the middle of a line", why:"That is a caesura."},
      {t:"A rhyme that is close but not exact, such as *stone* and *sun*", why:"That is a slant rhyme."},
      {t:"The last word of a poem", why:"It is not necessarily a refrain."},
      {t:"A line or phrase that comes back, like a chorus", ok:true, why:"Like the chorus of a song."}]},
    {id:"w1u14-q14", lesson:"w1u14-l2", level:2, q:"Which is a kenning for a phone?", options:[
      {t:"The phone is like a small window.", why:"That is a simile, with *like*."},
      {t:"pocket-glow", ok:true, why:"A short compound name that describes the thing in a new way."},
      {t:"phone / stone", why:"That is a pair of rhyming words."},
      {t:"ring, ring, ring", why:"This is repetition and a sound word."}]},
    /* ---- Lesson 3 ---- */
    {id:"w1u14-q15", lesson:"w1u14-l3", level:1, q:"What is an end-stopped line?", options:[
      {t:"A line ending at a natural pause", ok:true, why:"It feels calm and complete."},
      {t:"A line whose sentence runs on into the next line", why:"That is enjambment."},
      {t:"The last line of a poem", why:"Any line can be end-stopped."},
      {t:"A line with no punctuation at all", why:"End-stopped lines often end with punctuation."}]},
    {id:"w1u14-q16", lesson:"w1u14-l3", level:2, q:"Which break puts the most weight on the word *alone*?", options:[
      {t:"She walked home alone / after the party.", why:"*Alone* is inside the line, before a calm phrase."},
      {t:"She walked home / alone after the party.", why:"*Alone* starts a line, but it is joined to a long phrase."},
      {t:"She walked / home alone after the party.", why:"The break falls after *walked*, which puts the weight there."},
      {t:"After the party she walked home / alone.", ok:true, why:"*Alone* gets its own line after the break, so the reader hears it most."}]},
    {id:"w1u14-q17", lesson:"w1u14-l3", level:2, q:"What is free verse?", options:[
      {t:"Poetry that is free to read online", why:"The name has nothing to do with price."},
      {t:"Poetry with no fixed meter or regular rhyme", ok:true, why:"It drops fixed patterns but not choices."},
      {t:"Prose with many line breaks", why:"Line breaks alone don’t make free verse."},
      {t:"Poetry that must not use any repetition or rhyme at all", why:"Free verse often uses repetition, as Whitman does."}]},
    {id:"w1u14-q18", lesson:"w1u14-l3", level:2, q:"Which line ending wastes the break?", options:[
      {t:"The door was open. / Nobody was home.", why:"It is a strong end-stopped break."},
      {t:"I waited for the / bus in the rain.", ok:true, why:"It ends on *the*, a weak word, for no reason."},
      {t:"I never told you / anything.", why:"This is a strong break with a turn."},
      {t:"The snow fell all night, / quietly.", why:"*Quietly* gets its own line, on purpose."}]},
    {id:"w1u14-q19", lesson:"w1u14-l3", level:3, q:"Kenji’s poem is about a hospital night shift, where everything moves slowly and carefully. Which line shape fits it best?", options:[
      {t:"Very long lines packed with lists, like a busy lecture", why:"Long, crowded lines suggest busy talk, not slow care."},
      {t:"Short lines, so the reader slows down", ok:true, why:"Short lines give each word weight and match careful, slow movement."},
      {t:"One block of prose with no line breaks", why:"That loses the pauses a slow poem needs."},
      {t:"Lines that end on *the* and *a* to create speed", why:"Weak endings waste breaks and don’t fit the mood."}]},
    {id:"w1u14-q20", lesson:"w1u14-l3", level:1, q:"What is a stanza break?", options:[
      {t:"A pause inside one line, made by a period or comma", why:"That is a caesura."},
      {t:"The end of a line where the sentence runs on", why:"That is enjambment."},
      {t:"A blank line between two groups of lines", ok:true, why:"It is a longer silence than a line break; use it where the poem moves."},
      {t:"The last word of each line", why:"That is where a line break falls, not a stanza break."}]},
    {id:"w1u14-q21", lesson:"w1u14-l3", level:2, q:"Ana posts a poem on a social app. On her phone, the long lines wrap onto two lines each. What is true?", options:[
      {t:"The wraps are new line breaks that readers will hear as hers", why:"Wraps depend on the screen; they aren’t chosen breaks, but readers may confuse them."},
      {t:"Wraps don’t matter, because apps always show poems as the poet wrote them", why:"Apps often change how lines look."},
      {t:"She should check it on a phone and keep her real breaks", ok:true, why:"Wraps aren’t line breaks. Checking avoids confusion."},
      {t:"Poems should never be posted online", why:"Many poets share poems online. Just check the layout."}]},
    /* ---- Lesson 4 ---- */
    {id:"w1u14-q22", lesson:"w1u14-l4", level:1, q:"What are the two halves of a pantun called in this lesson?", options:[
      {t:"The shadow and the meaning", ok:true, why:"Lines 1–2 are the shadow (*pembayang* or *sampiran*), lines 3–4 the meaning (*maksud* or *isi*)."},
      {t:"The octave and the sestet", why:"Those are parts of an Italian sonnet."},
      {t:"The radif and the qafia", why:"Those are parts of a ghazal."},
      {t:"The cut and the season word", why:"Those are features of a haiku."}]},
    {id:"w1u14-q23", lesson:"w1u14-l4", level:2, q:"Which tradition does the ghazal come from?", options:[
      {t:"Japanese, then English", why:"That is closer to the haiku’s journey."},
      {t:"Malay, then French", why:"That is the pantun and pantoum."},
      {t:"Italian, then English", why:"That is the sonnet."},
      {t:"Arabic, then Persian and Urdu", ok:true, why:"It began in Arabic and grew in Persian, Urdu and many other languages."}]},
    {id:"w1u14-q24", lesson:"w1u14-l4", level:2, q:"In a ghazal with the radif *at night*, which second line follows the pattern of a later couplet, after a first couplet rhyming on *rain* and *train*?", options:[
      {t:"“and every window holds a small light.”", why:"There is no radif at the end."},
      {t:"“the city counts its coins again at night.”", ok:true, why:"The *-ain* rhyme (*again*) followed by the radif *at night*."},
      {t:"“at night, the city counts its coins.”", why:"The radif must come at the end of the line."},
      {t:"“the city counts its coins all night long.”", why:"It has neither the rhyme nor the exact radif."}]},
    {id:"w1u14-q25", lesson:"w1u14-l4", level:2, q:"What is the rhyme scheme of an English (Shakespearean) sonnet?", options:[
      {t:"abba abba cde cde", why:"That is one pattern of the Italian sonnet."},
      {t:"aa bb cc dd ee ff gg", why:"Seven couplets is not the sonnet pattern."},
      {t:"abab cdcd efef gg", ok:true, why:"It has three quatrains and a final couplet."},
      {t:"No set pattern at all", why:"The English sonnet has a set pattern, though modern sonnets often drop it."}]},
    {id:"w1u14-q26", lesson:"w1u14-l4", level:1, q:"What is the volta in a sonnet?", options:[
      {t:"The turn, where the poem changes", ok:true, why:"In an Italian sonnet it falls between the octave and the sestet."},
      {t:"The title", why:"The volta is inside the poem."},
      {t:"The rhyme shared by the first two lines", why:"That isn’t the volta."},
      {t:"The poet’s signature", why:"Signatures belong to the ghazal’s last couplet."}]},
    {id:"w1u14-q27", lesson:"w1u14-l4", level:3, q:"Fatima writes a pantun whose last two lines say: “The tide goes out, so I feel sad, / because the tide is like my mood.” What is the main problem?", options:[
      {t:"A pantun can’t mention the sea", why:"Nature images are common in pantun."},
      {t:"It has too many syllables, and a pantun must count them exactly", why:"Pantun lines have a usual length, but counting isn’t the problem here."},
      {t:"The meaning lines just explain the shadow image", ok:true, why:"The halves should connect by sound and feeling, not by an explanation."},
      {t:"Pantun must be written only in Malay", why:"Pantun are written in English and other languages too."}]},
    {id:"w1u14-q28", lesson:"w1u14-l4", level:2, q:"Which description matches the Korean sijo?", options:[
      {t:"Fourteen lines with a turn", why:"That is a sonnet."},
      {t:"Three long lines, with a twist in the third", ok:true, why:"That is the traditional sijo."},
      {t:"Couplets ending with the same returning phrase", why:"That is a ghazal."},
      {t:"Four lines rhyming abab with a shadow and a meaning", why:"That is a pantun."}]},
    /* ---- Lesson 5 ---- */
    {id:"w1u14-q29", lesson:"w1u14-l5", level:1, q:"What is a paraphrase of a poem?", options:[
      {t:"A plain account of what happens in the poem", ok:true, why:"It is a starting point for reading."},
      {t:"The poem’s one true meaning", why:"Most poems allow more than one reading, and a paraphrase loses the music."},
      {t:"A copy of the poem with new line breaks", why:"That is relineation, not paraphrase."},
      {t:"A list of the poem’s rhymes", why:"That is a rhyme scheme."}]},
    {id:"w1u14-q30", lesson:"w1u14-l5", level:2, q:"Which sentence about a poem uses the right tense and voice?", options:[
      {t:"The poet felt very sad when he wrote these lines about the river.", why:"Past tense, and it assumes the speaker is the poet."},
      {t:"In my opinion the poem was nice.", why:"It uses the past tense and gives no evidence."},
      {t:"The poem will show the river at night.", why:"Future tense; write about poems in the present."},
      {t:"The speaker calls the river “a road nobody owns.”", ok:true, why:"It uses the present tense, *the speaker* and a short quote."}]},
    {id:"w1u14-q31", lesson:"w1u14-l5", level:2, q:"Which reading of Whitman’s “When I Heard the Learn’d Astronomer” is best supported by the words?", options:[
      {t:"The speaker wants to become an astronomer after hearing the lecture", why:"He leaves the lecture."},
      {t:"The speaker hates the night sky", why:"He looks at the stars *in perfect silence*, which suggests wonder."},
      {t:"He prefers the stars themselves to their measurements", ok:true, why:"He leaves the charts and applause for the *mystical moist night-air* and silence."},
      {t:"The poem is about a party that ends late", why:"Nothing supports a party."}]},
    {id:"w1u14-q32", lesson:"w1u14-l5", level:1, q:"Which word often marks a turn in a poem?", options:[
      {t:"*and*", why:"*And* usually adds; it rarely turns."},
      {t:"*but*", ok:true, why:"*But* (or *yet*) often marks a change of direction, as in Crane’s *But I like it*."},
      {t:"*the*", why:"An article doesn’t mark a turn."},
      {t:"*very*", why:"It is an intensifier, not a turn."}]},
    {id:"w1u14-q33", lesson:"w1u14-l5", level:3, q:"Mei writes: “The poem is about sadness.” Her teacher asks her to make it stronger. What should she add?", options:[
      {t:"A longer list of other feelings the poem might be about", why:"More guesses aren’t stronger."},
      {t:"A statement that her reading is the only correct one", why:"Most poems allow more than one reading."},
      {t:"A summary of the poet’s whole life", why:"That may help, but the evidence should come from the poem."},
      {t:"A short quote and how those words show sadness", ok:true, why:"Together they give a point, evidence and an explanation."}]},
    {id:"w1u14-q34", lesson:"w1u14-l5", level:2, q:"Which title adds the most to a poem about a bench at a bus stop?", options:[
      {t:"“Bench”", why:"It only repeats the subject."},
      {t:"“Stop 14, 7:40 a.m.”", ok:true, why:"It adds a place and a time, so the bench becomes one real bench at one moment."},
      {t:"“A Poem”", why:"It adds nothing."},
      {t:"“Untitled Bench Poem About a Bench”", why:"It repeats the subject twice."}]},
    {id:"w1u14-q35", lesson:"w1u14-l5", level:2, q:"Tomás revises a poem. Which change follows this unit’s revision checklist?", options:[
      {t:"Changing *the light was beautiful* to *light on wet tiles*", ok:true, why:"An abstract judgment becomes an image."},
      {t:"Adding a final line that explains what the poem means", why:"That is the opposite: cut explaining lines."},
      {t:"Ending more lines on *the* and *of*", why:"That wastes line breaks."},
      {t:"Changing the word order so that the lines rhyme at the end", why:"That creates forced rhyme."}]}
  ]
});

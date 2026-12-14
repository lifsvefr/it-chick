/* Writing Craft · Unit 3 · Choosing words (wordsmithing) */
ICA.addUnit({
  id:"w1u3", track:"w1", n:3, title:"Choosing words", icon:"🔍",
  blurb:"Good writing depends on the words you choose. In this unit you swap vague words for precise ones, and general words for concrete ones. You choose plain words over fancy ones, handle jargon and clichés, and set the right tone. You notice the feelings around words, and you choose when to show and when to tell. You use figures of speech with care, and you write in a way that includes your readers. You start and finish by revising the same flat café review, so you can see what changed.",
  goals:[
    "Replace vague words with precise ones, and add concrete details that readers can picture or check",
    "Choose plain words, and swap, define or skip jargon for readers outside the field",
    "Spot clichés and stock phrases, and say the point in fresh, plain words",
    "Choose a register and tone that suit the reader, and notice the connotation of the words you use",
    "Decide when to show and when to tell, and use similes and metaphors that help the reader",
    "Write in an inclusive way: mention traits only when they matter, and use the words people use for themselves"
  ],
  read:[
    {book:"wfs", where:"Chapter 4, Section 4.3 “Word Choice”", note:"An open writing textbook. This section covers specific words, slang, clichés and connotation, with short exercises."},
    {book:"fplg", where:"Section III.a.3 “Other word issues”: i. Use short, simple words; ii. Omit unnecessary words; v. Avoid legal, foreign, and technical jargon", note:"The US government’s plain language guide. Short sections with before-and-after examples."}
  ],
  sources:[
    {t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},
    {t:"Digital.gov: Avoid jargon (Plain language guide series, 2025)", url:"https://digital.gov/guides/plain-language/principles/avoid-jargon"},
    {t:"GOV.UK: Use clear language (Writing to GOV.UK standards)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},
    {t:"GOV.UK: Use the right tone (Writing to GOV.UK standards)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/right-tone/"},
    {t:"Writing for Success, Section 4.3 “Word Choice” (University of Minnesota, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/writingforsuccess/"}
  ],
  checkpoint:["w1u3-q03","w1u3-q12","w1u3-q19","w1u3-q26","w1u3-q33"],
  lessons:[
  /* ===================== LESSON 1 · Precise and concrete words ===================== */
  {id:"w1u3-l1", title:"Precise and concrete words", minutes:65,
   hook:{q:"Your neighbor has lost a dog and posts a message. Which description would help you most if you saw a dog in the street?", options:["A big, very nice-looking dog, friendly with everyone","A brown dog, knee-high, one white ear, red collar","A lovely family dog that everyone in the area likes"], answer:1,
     reveal:"**The second one.** It uses words you can check with your eyes: a color, a height, one white ear, a red collar. The other two use words like *big*, *nice* and *lovely*. They tell you how the owner feels, but they don’t help you find the dog. This lesson is about choosing words that do the job: words the reader can picture, count or check."},
   goals:[
     "Revise a flat café review as a starting point, to compare at the end of the unit",
     "Replace vague words such as *good*, *nice*, *thing* and *soon* with precise ones",
     "Move between abstract and concrete words, and use both on purpose",
     "Choose strong verbs and nouns instead of piling up adjectives and *very*"
   ],
   learn:[
    {h:"Words do the work", body:[
      {lead:"Readers can only use the words on the page. They can’t see what you saw or ask what you meant."},
      "When you speak, your face, your voice and your listener’s questions fill the gaps. In writing, the words must do all of that. So a word that is fine in conversation, like *nice* or *soon*, can leave a reader guessing.",
      "This unit is about **word choice**: picking the word that says exactly what you mean, to this reader, in this situation. Writers sometimes call it **wordsmithing**. It isn’t about long or rare words. Very often the best word is a short, common one.",
      {table:[["Lesson","Main question"],["1. Precise and concrete words","Can the reader picture it or check it?"],["2. Plain words, jargon and clichés","Will this reader understand it the first time?"],["3. Tone, register and connotation","How will the words make the reader feel?"],["4. Showing, telling and figures of speech","Should I name it, show it or compare it?"],["5. Inclusive language and your final revision","Does every reader feel included and respected?"]]},
      "Grammar and spelling are covered in the How English Works track (its Unit 11 covers spelling, punctuation and style). Here the question is a different one: of all the correct words, which one is best?"
    ]},
    {h:"Your starting revision", body:[
      "Before you learn anything new, revise one short text. In lesson 5 you will revise the same text again, and the Writing Lab will show the two versions side by side. Don’t study first. Do what feels right today.",
      {lab:"write", tool:"draft", task:"w1u3-l1-s0", start:"review-flat", words:[80,200], textLabel:"Your brief", t:"Starting task: revise a flat review",
       prompt:"Rewrite this café review so that a reader can picture the café and decide whether to go. Keep it short. You may invent details. Work quickly. When you finish, tap ☆ Save a version.",
       text:"**Starting task: revise a flat review.**\n\nThe review in the editor says “good” and “nice” again and again. A reader learns almost nothing from it.\n\n**Your task:** rewrite it for a review website. A stranger should be able to decide whether to visit the café.\n\n**You may invent** the details: what the writer ordered, what the room was like, the prices, the staff. Use invented details only, not a real café.\n\n**Length:** about 80 to 200 words.\n\nThere is no wrong answer. Work quickly. When you finish, tap **☆ Save a version**. In lesson 5 you will revise the same review again and compare.",
       rubric:["A reader can picture the café from my review","I replaced most of the words “good” and “nice”","I gave at least two details that a reader could check, such as a price or a dish","My review says who might like this café","I tapped ☆ Save a version when I finished"]},
      "The lab saves your text automatically. Check only the rubric points that are really true. You don’t need a perfect review today."
    ]},
    {h:"Vague and precise", body:[
      "A **[[vague-word|vague word]]** gives only a general idea. The reader has to guess the rest. Common vague words are *good, nice, bad, thing, stuff, a lot, some, soon, recently, big* and *very*.",
      "**[[precise-language|Precise language]]** narrows the meaning until the reader doesn’t need to guess. Look at these pairs:",
      {table:[["Vague","Precise"],["Please reply soon.","Please reply by Thursday at noon."],["The meeting was productive.","In the meeting we chose a date and shared out the tasks."],["Prices went up a lot.","Prices went up from $4 to $5.50."],["The app has some problems.","The app closes when you tap “Save.”"],["She’s good with customers.","She remembers regular customers’ names and orders."]]},
      "In each precise version, the reader can **picture** something, **count** something or **check** something. That is a useful test for any word you aren’t sure about. The lab’s Check tool won’t mark vague words such as *good* or *thing*, so reread for them yourself.",
      {h:"When vague is fine"},
      "Vague words are not always wrong. In friendly speech, *kind of* and *or something* are normal and polite (see {{spoken-and-written-english}}). In writing, a vague word is fine when the detail doesn’t matter to the reader, or when you don’t know it yet. “The train will be **a few minutes** late” is honest if nobody knows the exact time. The problem is a vague word where the reader **needs** the detail.",
      {tip:"Watch for *very*. “Very big” is usually a sign that a more exact word exists: *huge*, *wide*, *heavy*, or a number. Unit 6 of this track (Revising and editing) shows how to cut words like this in a whole draft."}
    ]},
    {h:"Concrete and abstract", body:[
      "A **[[concrete-word|concrete word]]** names something you can see, hear, touch, taste, smell or count: *a red bicycle, a ringing phone, 12 chairs, burnt toast*.",
      "An **[[abstract-word|abstract word]]** names an idea, a quality or a feeling: *safety, quality, support, communication, success, freedom*. You can’t photograph *quality*.",
      "Both are useful. Abstract words state the main idea. Concrete words make it real and show that it is true. Trouble starts when a text has only abstract words:",
      {ex:"BEFORE: Our team values communication and offers support to improve customer satisfaction.\n\nAFTER: Our team answers every customer email within one working day. If a problem takes longer, we call the customer to explain why.", label:"Abstract, then concrete"},
      "The first version could describe almost any team, so the reader remembers nothing. The second shows what *communication* and *support* mean in practice.",
      {h:"Climbing down the ladder"},
      "You can arrange words on a ladder, from general at the top to specific at the bottom. Each step down gives the reader more to picture.",
      {fig:'<svg viewBox="0 0 340 250"><path class="d-ink" d="M40 14 V236 M100 14 V236" stroke-width="3"/><path class="d-ink" d="M40 50 H100 M40 100 H100 M40 150 H100 M40 200 H100" stroke-width="3"/><rect class="d-lup" x="118" y="30" width="210" height="40" rx="8" stroke-width="2"/><text x="130" y="55">food</text><text class="s" x="318" y="55" text-anchor="end">general</text><rect class="d-soft" x="118" y="80" width="210" height="40" rx="8" stroke-width="2"/><text x="130" y="105">fruit</text><rect class="d-soft" x="118" y="130" width="210" height="40" rx="8" stroke-width="2"/><text x="130" y="155">an apple</text><rect class="d-sage" x="118" y="180" width="210" height="40" rx="8" stroke-width="2"/><text x="130" y="198">a green apple with</text><text x="130" y="213">a brown bruise</text><text class="s" x="318" y="198" text-anchor="end">specific</text><path class="d-ink" d="M18 40 V214" stroke-width="2" marker-end="url(#w1u3arr)"/><defs><marker id="w1u3arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs></svg>', alt:"A ladder with four steps. From top to bottom: food (general), fruit, an apple, a green apple with a brown bruise (specific). An arrow down the side points toward the specific end.", cap:"A ladder from general to specific. Most good writing moves up and down it."},
      "Good writers don’t stay at the bottom all the time. They move up the ladder to state an idea and down the ladder to give an example. A report might say “Waiting times fell” (high on the ladder) and then “The average wait at the front desk fell from 14 minutes to 6” (low on the ladder)."
    ]},
    {h:"Practice the ladder", body:[
      {h:"Your turn 1"},
      "Work on paper or in your notes app. For each general word, write **three steps down the ladder**, each more specific than the last. Then write one sentence that uses your most specific step.",
      {ol:["a vehicle","a drink","bad weather","a problem at work"]},
      "Example: *a building*, then *a house*, then *a wooden house*, then *a two-story wooden house with a blue door*. Sentence: “We stayed in a two-story wooden house with a blue door.”",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. a vehicle → a bus → a city bus → the number 7 bus, packed with students at 8 a.m.\n2. a drink → tea → green tea → a cup of green tea, too hot to hold\n3. bad weather → rain → heavy rain → rain so heavy that the gutters overflowed onto the sidewalk\n4. a problem at work → a broken machine → a broken printer → the third-floor printer, which jams on every second page\n\nSentence: “The third-floor printer jams on every second page, so please use the one on the second floor.”", label:"A model answer to Your turn 1"},
      "Your steps can be different. Check two things. First, does each step really narrow the meaning? Second, is your last step something a reader can picture or check? If your last step still contains a word like *nice* or *bad*, go one step further down."
    ]},
    {h:"Strong verbs and exact nouns", body:[
      "Many weak sentences pile adjectives and *very* onto a general noun or verb. Often one exact word does the job better.",
      {table:[["Piled up","One exact word"],["walked slowly and quietly","crept, tiptoed, strolled"],["said in a loud, angry voice","shouted, snapped"],["very tired","exhausted"],["a small, simple house in the country","a cottage, a cabin"],["looked at it quickly","glanced at it"]]},
      "A **[[strong-verb|strong verb]]** shows the exact action. *Went* could mean almost anything. *Drove*, *hurried*, *wandered* and *limped* each give a different picture. Notice that they also change the meaning. *Strolled* and *crept* are both slow, but they are not the same walk. So choose the word that is true, not the most colorful one.",
      {warn:"Precise doesn’t mean rare or fancy. “The manager perambulated through the office” is not more precise than “walked”: it is just harder. The next lesson is about plain words."},
      {h:"A myth about adverbs"},
      "You may hear “never use adverbs” (words like *quickly* and *carefully*). That is too strong. An adverb is useful when no single verb fits, or when it adds new information: “Take the tablets **slowly**, with water.” Cut it only when a stronger verb says the same thing, or when it repeats the verb, as in “shouted loudly.”"
    ]},
    {h:"Make a message precise", body:[
      {h:"Your turn 2"},
      "Now use the Writing Lab. Rewrite a short, vague message so that every reader knows exactly what to do.",
      {lab:"write", tool:"draft", task:"w1u3-l1-s2", words:[40,120], textLabel:"Your brief", t:"Your turn 2: make a message precise",
       prompt:"Rewrite the vague message in the brief so that every reader knows what is happening, when, where and what to bring. Tap Copy the text from the brief to start from Kofi’s message, then invent the missing details.",
       text:"**Make a message precise.**\n\nKofi organizes a monthly book club. He sent this message to the group:\n\n“Hi all, the thing next week is moved to a different place. Please bring some stuff for the food table and come a bit early if you can to help. It should be good. Thanks!”\n\nFive people replied with questions.\n\n**Your task:** rewrite the message so that nobody needs to ask a question. Invent the details: the day, the time, the new place, what to bring and why to come early.\n\n**Length:** about 40 to 120 words.",
       rubric:["My message names the event instead of “the thing”","It gives the day, the date or both, and the time","It names the new place clearly enough to find it","It says exactly what kind of food or drink to bring","It says how early to come and what the helpers will do","I cut empty words such as “stuff” and “good”"]},
      "When you finish, read your message as if you were a new member. Is any question left? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hi all,\n\nThis month’s book club moves to the Pine Street Community Center, Room 4 (next to the library). We meet on Thursday, May 14, at 7 p.m. as usual.\n\nPlease bring one snack or drink to share, such as fruit, cookies or juice. Plates and cups are provided.\n\nIf you can, come at 6:40 to help set up the chairs and the food table.\n\nThanks!\nKofi", label:"A model answer to Your turn 2"},
      "**Why it works.** “The thing” became “this month’s book club.” “A different place” became a building and a room, with a landmark. “Stuff” became “one snack or drink,” with examples. “A bit early” became a time, and the message says what the helpers will do. Nothing in it is fancy. It is just exact.",
      "If your version is longer than the original, that’s fine. Precise writing is sometimes longer, because it adds the facts the reader needs."
    ]},
    {h:"Spot and fix vague words", body:[
      {h:"Your turn 3"},
      "On paper or in your notes, rewrite each sentence so that it is precise. Invent any details you need.",
      {ol:["The new software is much better.","Sales were bad last quarter.","Call me back when you have a moment.","The hotel was in a nice location.","There were a lot of people at the event."]},
      "For each one, first circle the vague word. Then ask: what does the reader need to know? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. The new software opens files in 2 seconds; the old version took 15.\n2. Sales fell by 12% last quarter, mostly because of the store closure in March.\n3. Please call me back before 5 p.m. today, if you can.\n4. The hotel is a five-minute walk from the old market and the central bus station.\n5. About 300 people came to the event, twice as many as last year.", label:"A model answer to Your turn 3"},
      "The vague words were *much better, bad, when you have a moment, nice* and *a lot of*. Each fix adds a number, a time, a place or a comparison. Notice that sentence 3 keeps *if you can*. Politeness is fine. The time is the part the reader needed."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Using *good*, *nice* or *bad* to describe something the reader must judge","Say what made it good or bad: a price, a time, a result"],["Writing only abstract words, such as *quality* and *support*","State the idea, then give one concrete example"],["Adding *very* or *really* to a weak word","Find the exact word, or give a number"],["Choosing a rare word to sound precise","Choose the word that is true and that your reader knows"],["Deleting every adverb because of a “rule”","Keep adverbs that add information"]]}
    ]},
    {h:"Key words", body:[
      {terms:["vague-word","precise-language","concrete-word","abstract-word","strong-verb"]}
    ]}
   ],
   try:[
    {id:"w1u3-l1-x1", after:2, type:"mcq", q:"A landlord writes to tenants: “Some work will be done on the building soon.” Which change makes it most **precise**?", options:[
      {t:"“Workers from a local company will do some important work on the building soon.”", why:"*Some*, *important* and *soon* are still vague. Tenants still don’t know what work or when."},
      {t:"“Please be aware that maintenance work is scheduled for the near future.”", why:"This is more formal, not more precise. “The near future” is as vague as “soon.”"},
      {t:"“Workers will repaint the stairwell on June 3 and 4, from 9 a.m. to 4 p.m.”", ok:true, why:"It says what work, where and when, so tenants can plan."}
    ]},
    {id:"w1u3-l1-x2", after:2, type:"spot", q:"Ines wrote this note to a new colleague. Tap the words or phrases that are too **vague** for the colleague to act on.", ask:"too vague", parts:[
      "Welcome! Please send me ", {t:"the stuff", flag:true, why:"Which documents? The colleague can’t act on “stuff.”"}, " for your contract ", {t:"soon", flag:true, why:"When is soon? Give a day."}, ". Your desk is ", {t:"on the second floor", flag:false, why:"A floor is a clear place."}, ", ", {t:"by the window", flag:false, why:"It is a landmark the colleague can find."}, ". Training starts ", {t:"on Monday at 9 a.m.", flag:false, why:"It gives a day and a time, so it is precise."}, " and lasts ", {t:"a while", flag:true, why:"An hour? A week? The colleague can’t plan."}, "."
    ]},
    {id:"w1u3-l1-x3", after:3, type:"sort", q:"Is each word **concrete** (you can see, hear, touch or count it) or **abstract** (an idea or quality)?", buckets:["Concrete","Abstract"], items:[
      {t:"a cracked phone screen", b:0, why:"You can see and touch it."},
      {t:"reliability", b:1, why:"It is a quality, and you can’t photograph it."},
      {t:"three missed calls", b:0, why:"You can count them."},
      {t:"friendship", b:1, why:"It names an idea about a relationship."},
      {t:"the smell of fresh bread", b:0, why:"You can smell it."},
      {t:"improvement", b:1, why:"It is an idea. You need a detail to show it."}
    ]},
    {id:"w1u3-l1-x4", after:3, type:"order", q:"Put these from the **most general** to the **most specific**.", items:[
      {t:"an animal", why:"This is the most general: it covers every animal."},
      {t:"a bird", why:"This is narrower: it covers only birds."},
      {t:"a parrot", why:"It names one kind of bird."},
      {t:"a gray parrot that whistles when the phone rings", why:"It names one parrot, with details you can picture and hear."}
    ]},
    {id:"w1u3-l1-x5", after:3, type:"mcq", q:"A school website says: “We are committed to excellence in student wellbeing.” What would improve it most?", options:[
      {t:"Add more abstract words, such as “holistic,” “inclusive” and “caring”", why:"More abstract words make it even harder to picture."},
      {t:"Delete it, because abstract words are always wrong", why:"Abstract words can state the main idea. They just need concrete support."},
      {t:"Keep the idea and add concrete examples, such as a nurse on site", ok:true, why:"The example shows what “wellbeing” means at this school."},
      {t:"Make the sentence longer and more formal", why:"Length and formality don’t add meaning."}
    ]},
    {id:"w1u3-l1-x6", after:6, type:"match", q:"Match each piled-up phrase to the single word that replaces it best.", pairs:[
      ["said in a quiet, secret voice","whispered","*Whispered* means speaking very quietly, often so others can’t hear."],
      ["very, very big","enormous","*Enormous* means extremely big."],
      ["ate quickly and greedily","gulped","*Gulp* means to swallow fast, in large amounts."],
      ["looked at it for a long time","stared","*Stare* means to look at something for a long time without looking away."]
    ]},
    {id:"w1u3-l1-x7", after:6, type:"mcq", q:"Tomás writes: “The nurse **walked** to the room where the alarm was ringing.” He wants to show the nurse was in a hurry. Which verb is best?", options:[
      {t:"strolled", why:"*Strolled* means walking slowly and calmly: the opposite of a hurry."},
      {t:"perambulated", why:"It is a rare, formal word for walking. It doesn’t show a hurry, and many readers won’t know it."},
      {t:"rushed", ok:true, why:"*Rushed* shows speed and urgency in one common word."},
      {t:"proceeded", why:"*Proceeded* is formal and tells us nothing about speed."}
    ]},
    {id:"w1u3-l1-x8", after:6, type:"mcq", q:"A writing guide says “Never use adverbs.” Which sentence shows why that rule is too strong?", options:[
      {t:"“Take one tablet daily, with food.”", ok:true, why:"*Daily* gives information that no verb could carry. Cutting it would make the instruction wrong."},
      {t:"“She shouted loudly at the referee.”", why:"Here *loudly* repeats the verb: shouting is already loud. This adverb can go."},
      {t:"“He ran very quickly to the bus.”", why:"A stronger verb (*raced*, *sprinted*) could replace *ran very quickly*."},
      {t:"“They whispered quietly in the library.”", why:"*Quietly* repeats *whispered*. This adverb can go."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix one real message", how:["Choose a message, email or note you need to send this week: a request, an invitation or an update.","Before you send it, find every vague word: *soon, some, stuff, thing, good, a lot, a bit*.","Replace each one the reader needs with a day, a time, a number, a name or an example.","Don’t paste private or work-confidential text into online tools to do this."]},
     {t:"Collect concrete details", how:["Look at one place you know well, such as a kitchen, a bus stop or a shop.","Write five concrete details: things you can see, hear, smell, touch or count.","Choose the one detail that would help a stranger picture the place best."]},
     {t:"Reflect", how:["Which vague word do I use most?","Did my precise version get longer? Was that useful to the reader?","Where did an abstract word need a concrete example?"]}
   ], proof:"A starting revision of the café review, a precise book club message, and one real message with its vague words replaced."},
   read:[{book:"wfs", where:"Chapter 4, Section 4.3 “Word Choice”", note:"Read the part on specific and precise words and do one of its short exercises."}],
   sources:[
     {t:"Writing for Success, Section 4.3 “Word Choice” (University of Minnesota, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/writingforsuccess/"}
   ]
  },
  /* ===================== LESSON 2 · Plain words, jargon and clichés ===================== */
  {id:"w1u3-l2", title:"Plain words, jargon and clichés", minutes:65,
   hook:{q:"A job applicant changes *use* to *utilize*, *help* to *facilitate* and *start* to *commence* in every sentence of a letter. In research on this kind of change, how did readers usually judge such writers?", options:["As more intelligent","As less intelligent","No differently"], answer:1,
     reveal:"**As less intelligent.** In a 2006 study, the psychologist Daniel Oppenheimer gave readers the same texts written with plain words or with long, rare words. Readers judged the writers of the long-word versions as less intelligent, not more. Big words don’t make a writer look clever. Clear words make a reader feel clever, and readers like that. This lesson is about plain words, jargon and clichés."},
   goals:[
     "Swap formal or fancy words for plain ones when the meaning stays the same",
     "Decide whether to use, swap, define or skip a technical term, depending on the reader",
     "Spot clichés, buzzwords and stock phrases, and say the point in fresh words",
     "Choose words that readers of English as a second language can follow"
   ],
   learn:[
    {h:"Plain words are not baby words", body:[
      {lead:"A **plain word** is one that your reader understands the first time, without stopping."},
      "**[[plain-words|Plain words]]** are usually short and common: *use, buy, help, start, about, enough*. The US Federal Plain Language Guidelines say it in four words: “Use short, simple words” (Section III.a.3.i). The UK government’s writing guide gives examples: write *buy*, not *purchase*; *help*, not *assist*; *about*, not *approximately*.",
      "Many people worry that plain words make them sound simple or uneducated. The evidence points the other way. In Oppenheimer’s 2006 study (see the hook), needless long words made writers seem **less** intelligent. Plain language also helps busy experts. A doctor reading 40 emails a day is glad when each one is easy.",
      {h:"Plain is not the same as informal"},
      "A plain word can be formal. *Before* is plain and works in a legal letter. *Prior to* adds nothing. Plain writing can be serious, polite and exact. It just doesn’t make the reader work harder than necessary.",
      {key:"If a short, common word means the same thing, use it. Keep the longer word only when it means something different."}
    ]},
    {h:"Swaps you can make today", body:[
      "These swaps keep the meaning and make the sentence easier. They come up again and again in emails, notices and reports.",
      {table:[["Instead of","Try"],["utilize","use"],["commence","start, begin"],["purchase","buy"],["assist, facilitate","help"],["approximately","about"],["sufficient","enough"],["prior to","before"],["in the event that","if"],["in order to","to"],["due to the fact that","because"],["at this point in time","now"]]},
      "Some phrases at the bottom of the table are **stock phrases**: groups of words that people write without thinking. They often come in clusters, as in “Please do not hesitate to contact me at your earliest convenience.” The plain version is “Please call or email me if you have questions.”",
      {h:"When the longer word is right"},
      "Sometimes the longer word has a different meaning. *Purchase* can be a noun in a contract (“the purchase of the property”). A *component* is a part of a machine, and *part* could also mean a role in a play. If the long word is more exact for your reader, keep it. The test is meaning, not length.",
      {ex:"BEFORE: Prior to the commencement of the session, participants are requested to ensure that their devices are in silent mode.\n\nAFTER: Before the session starts, please turn your phone to silent.", label:"A plain swap"}
    ]},
    {h:"Swap the stock phrases", body:[
      {h:"Your turn 1"},
      "Open the Writing Lab. It shows a wordy email about moving a meeting. This time, work only on **words and phrases**: swap the fancy words and stock phrases for plain ones. You may cut words that add nothing.",
      {lab:"write", tool:"draft", task:"w1u3-l2-s1", start:"email-wordy", words:[60,160], textLabel:"Your brief", t:"Your turn 1: swap the stock phrases",
       prompt:"Rewrite Dana’s email with plain words. Swap stock phrases such as “in order to,” “due to the fact that” and “do not hesitate to contact me” for short, common words. Keep every fact.",
       text:"**Swap the stock phrases.**\n\nDana needs to move a team meeting. Her email in the editor has all the right facts, but it is full of stock phrases and formal words.\n\n**Your task:** rewrite it with plain words.\n\n1. Find each stock phrase, such as *in order to*, *due to the fact that*, *it is important to note*, *each and every one of you* and *do not hesitate to contact me*.\n2. Replace it with a short, common word, or cut it.\n3. Keep every fact: the reason, the new day and time, the new room and the request to reply.\n4. Make the subject line say what changed.\n\n**Length:** about 60 to 160 words. The original has about 220.",
       rubric:["I replaced or cut every stock phrase listed in the brief","My email still gives the reason, the new day and time and the new room","The request to reply is still there, in plain words","My subject line says what changed","My email still sounds polite"]},
      "Tip: the lab’s **Check** tool marks some stock phrases and filler words for you. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Subject: Team meeting moved to Thursday at 2 p.m.\n\nHi everyone,\n\nThe conference room is booked for a training session next week, so we need to move our weekly team meeting.\n\nThe meeting will be on Thursday at 2:00 p.m., not Tuesday at 10:00 a.m. We will also meet in a different room: the small room on the third floor, at the end of the hallway next to the kitchen.\n\nPlease reply to let me know if you can come at the new time. If you have any questions, just ask.\n\nThanks,\nDana", label:"A model answer to Your turn 1"},
      "**What changed.** *In order to inform you* went. *Due to the fact that* became *so*. *It will be necessary for us to make a change* became *we need to move*. *It has been decided* went, because nobody needs to know how the decision was made. *Each and every one of you* became *everyone*, and *do not hesitate to contact me* became *just ask*. The model has fewer than 100 words. Every fact is still there.",
      "Your version may keep a little more. That’s fine if it stays easy to read. If you run Check on the model, it marks *just* in “just ask” as filler. Here *just* is on purpose: it makes the offer sound easy and friendly. Check’s marks are guesses, so you decide."
    ]},
    {h:"Jargon: who is reading?", body:[
      "**[[jargon|Jargon]]** is the special vocabulary of a group: a job, a field, a hobby. Nurses say *BP* and *NPO*. Programmers say *deploy* and *repo*. Gamers say *nerf* and *respawn*.",
      "Jargon is not bad in itself. Among insiders it is fast and exact. A nurse who writes “BP 120/80” in a chart for other nurses is writing clearly. The same note on a leaflet for patients is not clear. So the question is never “Is this jargon?” It is “**Does this reader know this word?**”",
      {fig:'<svg viewBox="0 0 340 278"><rect class="d-lup" x="60" y="8" width="220" height="46" rx="8" stroke-width="2"/><text x="170" y="28" text-anchor="middle" font-weight="bold">Will this reader</text><text x="170" y="45" text-anchor="middle" font-weight="bold">know this word?</text><path class="d-ink" d="M120 54 L64 90 M220 54 L276 90" stroke-width="2"/><text class="s" x="80" y="72" text-anchor="end">yes</text><text class="s" x="262" y="72">no</text><rect class="d-sage" x="8" y="90" width="112" height="40" rx="8" stroke-width="2"/><text x="64" y="115" text-anchor="middle">Use it</text><rect class="d-soft" x="176" y="90" width="156" height="46" rx="8" stroke-width="2"/><text x="254" y="110" text-anchor="middle">Does the reader</text><text x="254" y="127" text-anchor="middle">need the idea?</text><path class="d-ink" d="M254 136 V160 M254 160 L150 186 M254 160 L279 186" stroke-width="2"/><rect class="d-gold" x="40" y="186" width="160" height="84" rx="8" stroke-width="2"/><text x="120" y="206" text-anchor="middle" font-weight="bold">Yes</text><text x="120" y="226" text-anchor="middle">Swap it for an</text><text x="120" y="243" text-anchor="middle">everyday word,</text><text x="120" y="260" text-anchor="middle">or define it</text><rect class="d-rose" x="226" y="186" width="106" height="84" rx="8" stroke-width="2"/><text x="279" y="206" text-anchor="middle" font-weight="bold">No</text><text x="279" y="226" text-anchor="middle">Skip it</text></svg>', alt:"A decision chart. Will this reader know this word? If yes, use it. If no, ask: does the reader need the idea? If yes, swap it for an everyday word or define it. If no, skip it.", cap:"Use, swap, define or skip: the choice depends on the reader."},
      {h:"Swap, define or skip"},
      {list:[
        "**Swap** when an everyday word means the same. For patients, write *high blood pressure* instead of *hypertension*.",
        "**Define** when the reader needs the term itself, for example because they will see it again on a form. Define it the first time, in plain words: “Your landlord must give you an **inventory**, a list of the furniture and items in the apartment.”",
        "**Skip** when the reader doesn’t need the idea at all. A customer needs to know the website is down until 6 p.m. They don’t need the name of the server that failed."
      ]},
      "Spell out short forms the first time too: “the World Health Organization (WHO).” Then use the short form. If the text is short and the term appears only once, just use the full name. The Federal Plain Language Guidelines call this “Minimize abbreviations” (Section III.a.2.iii).",
      "Defining a term helps, but it is not magic. In a 2020 study, Hillary Shulman and colleagues reported that readers who met scientific jargon felt less able to understand the topic and less interested in it, even when definitions were given. So swap first when you can. Define when you must.",
      {h:"Buzzwords"},
      "A **[[buzzword]]** is a fashionable word that sounds important but says little: *synergy, leverage, best-in-class, game-changer, move the needle*. “We will leverage our synergies to deliver best-in-class solutions” could describe any company. Replace it with what the company actually does: “We will share one delivery service with our partner store to cut costs.”"
    ]},
    {h:"Translate for outsiders", body:[
      {h:"Your turn 2"},
      "On paper or in your notes, rewrite this message for staff who are **not** computer experts. Swap, define or skip each technical word. Keep every instruction.",
      {ex:"From Monday, MFA will be enforced on all SSO accounts. Users must enroll an authenticator app via the self-service portal before EOD Friday or they will be locked out. Contact the service desk with any issues.", label:"The IT team’s message"},
      "Hints: *MFA* is multi-factor authentication: signing in with a password **and** a second step, such as a code from your phone. *SSO* (single sign-on) is one work account that opens many work apps. *EOD* means end of day. Invent any detail you need, such as a time or a phone extension. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"From Monday, signing in to your work account will take two steps: your password, and then a code from an app on your phone.\n\nPlease set this up before 5 p.m. on Friday:\n1. Install an authenticator app on your phone. Any free one works.\n2. Go to the account page on the staff website and choose “Set up two-step sign-in.”\n3. Follow the steps on the screen.\n\nIf you don’t set it up by Friday, you won’t be able to sign in on Monday.\n\nNeed help? Call the IT help desk at extension 4400.", label:"A model answer to Your turn 2"},
      "**What changed.** *MFA* became a plain description of what staff will see: two steps, a password and a code. *SSO accounts* became *your work account*. The reader doesn’t need the term, so the model skips it. *Self-service portal* became *the account page on the staff website*. *EOD Friday* became a time, and *locked out* became what will actually happen. The steps are in a list, because readers will follow them one by one."
    ]},
    {h:"Clichés and stock phrases", body:[
      "A **[[cliche|cliché]]** is a phrase used so often that it no longer makes the reader see or think anything new. *At the end of the day, think outside the box, a level playing field, in this day and age, last but not least*. These phrases were fresh once. Now readers skip over them.",
      {table:[["Cliché","Say what you mean"],["at the end of the day","in the end, or cut it"],["think outside the box","try a new method (and name it)"],["a level playing field","the same rules for everyone"],["in this day and age","today"],["last but not least","finally"],["it goes without saying","cut it (then say the thing, or don’t)"],["went above and beyond","say what the person did"]]},
      "The best fix is usually not another phrase. It is a fact. “Rosa went above and beyond” becomes “Rosa stayed until midnight to finish the posters.”",
      "The English writer George Orwell made a similar point in his 1946 essay “Politics and the English Language.” He advised writers not to use a figure of speech (an image, such as a comparison) that they were used to seeing in print. He also said a writer should break any of his rules rather than write something clumsy or ugly. So treat this as advice, not a law.",
      {h:"Idioms and international readers"},
      "An **idiom** is a fixed phrase whose meaning isn’t the sum of its words (see [[hew-idiom|idiom]]). “Can you give me a ballpark figure?” is clear to many US readers, but not to everyone. Many readers of English learned it as a second language, and many use translation tools that turn idioms into nonsense. In writing for a mixed audience, choose the literal words: “Can you give me a rough estimate?”",
      {h:"Not every fixed phrase is a cliché"},
      "Some fixed phrases are **conventions**: readers expect them, and they do a job. *Thank you for your help*, *Best regards* and *Dear Ms. Ito* are not clichés to cut. They are polite signals. The problem phrases are the ones that pretend to say something but don’t."
    ]},
    {h:"Hunt the clichés", body:[
      {h:"Your turn 3"},
      "On paper or in your notes, rewrite this paragraph from a garden club newsletter. Replace every cliché with plain words or a concrete fact. Invent the facts.",
      {ex:"At the end of the day, our garden club is one big family. In this day and age, it goes without saying that we need to think outside the box to grow our membership. Last but not least, a big thank-you to Rosa, who went above and beyond and is truly worth her weight in gold.", label:"The newsletter paragraph"},
      "Count the clichés first. There are at least seven. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Our garden club is a group of 40 neighbors who help each other grow food. To find new members, we will try two new ideas this spring: a free seed swap in April and a stall at the Saturday market. Finally, thank you to Rosa, who built the new compost bins and ran every workday in March.", label:"A model answer to Your turn 3"},
      "The clichés were: *at the end of the day, one big family, in this day and age, it goes without saying, think outside the box, last but not least, went above and beyond* and *worth her weight in gold*. That makes eight. The model replaces each with a fact: how many members, what the new ideas are, what Rosa did. A reader now knows something about this club. Before, they knew nothing."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing long words to sound expert","Use the short word that means the same"],["Removing every technical term, even ones the reader needs","Define a needed term the first time, in plain words"],["Leaving abbreviations unexplained","Spell them out the first time, or skip them"],["Replacing a cliché with another cliché","Replace it with a fact or an example"],["Cutting polite conventions such as *Best regards*","Keep conventions; cut phrases that say nothing"]]}
    ]},
    {h:"Key words", body:[
      {terms:["plain-words","jargon","buzzword","cliche"]}
    ]}
   ],
   try:[
    {id:"w1u3-l2-x1", after:1, type:"match", q:"Match each formal word or phrase to its plain swap.", pairs:[
      ["commence","start","*Commence* and *start* mean the same here; *start* is shorter and more common."],
      ["in the event that","if","Four words do the job of one."],
      ["sufficient","enough","*Enough* is the everyday word for the same idea."],
      ["prior to","before","*Before* is plain and works in formal writing too."]
    ]},
    {id:"w1u3-l2-x2", after:0, type:"mcq", q:"Sione thinks plain words will make his report look less expert. What does the evidence in this lesson suggest?", options:[
      {t:"He is right: long words make readers trust the writer more", why:"In Oppenheimer’s 2006 study, needless long words lowered readers’ opinion of the writer."},
      {t:"Needless long words tend to make writers seem less intelligent", ok:true, why:"That is what the study found. Plain words also save expert readers time."},
      {t:"It makes no difference, because readers don’t notice word choice", why:"Readers do notice: in the study, word choice changed how they judged the writer."}
    ]},
    {id:"w1u3-l2-x3", after:1, type:"mcq", q:"Which sign at a swimming pool is clearer for most readers?", options:[
      {t:"“Prior to entering the pool, all patrons are required to shower.”", why:"*Prior to* and *patrons* are formal words that add nothing."},
      {t:"“Showering is necessary in the event that you enter the pool.”", why:"*In the event that* is a stock phrase for *if*, and the order is awkward."},
      {t:"“Patrons must commence showering prior to pool usage.”", why:"It uses three formal words where plain ones would do: *start*, *before* and *using*."},
      {t:"“Please shower before you get into the pool.”", ok:true, why:"It uses short, common words, and it speaks to the reader directly."}
    ]},
    {id:"w1u3-l2-x4", after:4, type:"sort", q:"Is the technical term **fine for this reader**, or should the writer **swap or define** it?", buckets:["Fine for this reader","Swap or define it"], items:[
      {t:"A nurse writes “BP” in a patient chart for the next nurse.", b:0, why:"Both nurses know the term. It is fast and exact."},
      {t:"A clinic leaflet for patients says “Monitor your BP daily.”", b:1, why:"Many patients won’t know *BP*. Write *blood pressure*."},
      {t:"A programmer writes “merged the branch” in a note to her team.", b:0, why:"Her team uses these words every day."},
      {t:"A bank’s letter to customers says “Your APR will change.”", b:1, why:"Many customers don’t know *APR*. Spell it out and explain it."},
      {t:"A cooking blog for beginners says “Deglaze the pan.”", b:1, why:"Beginners need a short explanation: pour in a little liquid and scrape up the brown bits."}
    ]},
    {id:"w1u3-l2-x5", after:4, type:"mcq", q:"A tenant guide must use the word **deposit**, because it appears on the lease. What is the best way to handle it?", options:[
      {t:"Use it, and explain it in plain words the first time it appears", ok:true, why:"Define a term the reader needs, once, at first use."},
      {t:"Avoid the word completely and say “money”", why:"Readers will see *deposit* on the lease, so they need the word itself."},
      {t:"Use it without explanation, because it is a common word that everyone knows", why:"Many first-time renters don’t know exactly what a deposit is or when they get it back."},
      {t:"Put it in capital letters so readers notice it", why:"Capitals don’t explain anything."}
    ]},
    {id:"w1u3-l2-x6", after:7, type:"spot", q:"Tap the **clichés** in this message from a team leader.", ask:"cliché", parts:[
      {t:"At the end of the day", flag:true, why:"It is a cliché that adds nothing. Cut it."}, ", ", {t:"the new schedule", flag:false, why:"This is a plain, specific phrase."}, " is ", {t:"a win-win", flag:true, why:"It is a worn-out phrase. Say who gains what."}, ". It gives us ", {t:"two free afternoons a month", flag:false, why:"It is a concrete fact. Keep it."}, ", so let’s ", {t:"hit the ground running", flag:true, why:"It is a cliché. Say what to do first."}, " ", {t:"on Monday", flag:false, why:"It gives a clear time."}, "."
    ]},
    {id:"w1u3-l2-x7", after:7, type:"mcq", q:"Which of these is a polite **convention** that a writer usually keeps, not a cliché to cut?", options:[
      {t:"“Think outside the box”", why:"It is a cliché. Name the new method instead."},
      {t:"“In this day and age”", why:"It is a cliché for *today*."},
      {t:"“At the end of the day”", why:"It is a cliché that usually adds nothing."},
      {t:"“Best regards”", ok:true, why:"It is a closing that readers expect in an email, and it does a job."}
    ]},
    {id:"w1u3-l2-x8", after:7, type:"mcq", q:"Ji-woo writes to partners in five countries. Which request is clearest for readers of English as a second language?", options:[
      {t:"“Could you give me a ballpark figure for the cost by EOD?”", why:"*Ballpark figure* is an idiom and *EOD* is an abbreviation. Both may confuse readers and translation tools."},
      {t:"“Can you touch base and give me a rough idea ASAP?”", why:"*Touch base* is an idiom, and *ASAP* gives no real deadline."},
      {t:"“Could you send me a rough cost estimate by Friday?”", ok:true, why:"It uses literal words and a clear day, so it is easy to read and to translate."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Plain-word pass", how:["Choose a message, form or notice you need to write this week.","Look for the words in this lesson’s swap table, and for stock phrases such as *please do not hesitate to*.","Swap each one for a plain word, or cut it. Keep the polite conventions.","Don’t paste private or work-confidential text into online tools."]},
     {t:"Explain your jargon", how:["Write down five words from your job, studies or hobby that outsiders might not know.","For each, decide: swap, define or skip?","Write a one-sentence plain definition for the two that outsiders need most."]},
     {t:"Reflect", how:["Which formal word or stock phrase do I use most?","Did any swap change the meaning? If so, did I keep the longer word?","Which cliché did I replace with a fact?"]}
   ], proof:"A plain-word version of Dana’s email, a jargon-free IT message, and a cliché-free newsletter paragraph."},
   read:[
     {book:"fplg", where:"Section III.a.3 “Other word issues”: i. Use short, simple words; v. Avoid legal, foreign, and technical jargon", note:"Short sections with lists of plain swaps."},
     {book:"dgpl", where:"Principles of plain language: “Avoid jargon”", note:"A short page from the US government’s current plain language guides."}
   ],
   sources:[
     {t:"Digital.gov: Avoid jargon (2025)", url:"https://digital.gov/guides/plain-language/principles/avoid-jargon"},
     {t:"GOV.UK: Use clear language (Writing to GOV.UK standards)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},
     {t:"Daniel M. Oppenheimer, “Consequences of Erudite Vernacular Utilized Irrespective of Necessity,” Applied Cognitive Psychology 20(2), 2006 (news release)", url:"https://www.sciencedaily.com/releases/2005/10/051031075447.htm"},
     {t:"Ohio State News (2020): Shulman et al. on jargon, Journal of Language and Social Psychology", url:"https://news.osu.edu/the-use-of-jargon-kills-peoples-interest-in-science-politics/"},
     {t:"George Orwell, “Politics and the English Language” (1946), The Orwell Foundation", url:"https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/"}
   ]
  },
  /* ===================== LESSON 3 · Tone, register and connotation ===================== */
  {id:"w1u3-l3", title:"Tone, register and connotation", minutes:65,
   hook:{q:"Three people describe the same neighbor, who spends very little money. Which word sounds like criticism?", options:["Thrifty","Careful with money","Stingy"], answer:2,
     reveal:"**Stingy.** All three words describe the same behavior: spending little. But *thrifty* sounds wise, *careful with money* sounds neutral, and *stingy* sounds mean. The facts are the same. The feeling is different. Readers react to that feeling, often before they notice the facts. This lesson is about tone, register and the feelings that words carry."},
   goals:[
     "Describe the tone of a message, and change it on purpose",
     "Choose an informal, neutral or formal register to suit the reader",
     "Notice the connotation of a word, and choose neutral words when you report",
     "Write firm but polite messages, including bad news"
   ],
   learn:[
    {h:"Same facts, different voice", body:[
      {lead:"The words you choose show how you feel about your reader and your topic."},
      "**[[writing-tone|Tone]]** is the attitude that a text shows: friendly, cold, patient, annoyed, warm, worried, confident. In speech, your voice carries much of it. In writing, only the words can.",
      "Read three versions of one message from a shop to a customer whose order is late:",
      {ex:"A: Your order is delayed. It will ship when stock arrives.\n\nB: Sorry, your order is running late. The jacket you chose is out of stock, but more arrive on Tuesday. We’ll ship it the same day and email you the tracking number.\n\nC: OMG so sorry!!! Your jacket is stuck somewhere lol. Should be on its way soonish!", label:"One fact, three tones"},
      "All three give the same news. **A** sounds cold: no apology, no date. **C** sounds careless: the customer doesn’t know when the jacket will come, and the jokes don’t fit a disappointed customer. **B** is warm and exact. It apologizes once, explains, gives a day and says what happens next.",
      "Tone is not decoration. A reader who feels respected is more likely to read to the end, believe you and do what you ask."
    ]},
    {h:"Choosing a register", body:[
      "**Register** is how formal your language is (see [[hew-register|register]]). Most writing uses one of three levels:",
      {table:[["Register","Example","Good for"],["Informal","Hey, can you send me the file?","Friends, close colleagues, chat"],["Neutral","Could you send me the file by Friday?","Most emails, notices, reports, websites"],["Formal","I would be grateful if you could send the file by Friday.","Official letters, first contact in some cultures"]]},
      "**Neutral** is the safe default when you write to people you don’t know well. It is polite without being stiff. You can move up or down once you see how the other person writes.",
      {h:"Two myths about formal writing"},
      "**Myth 1: more formal means more polite.** Very formal language can sound cold, distant or even angry. “Your attention is drawn to the fact that payment has not been received” sounds like a threat. “We haven’t received your payment yet. Could you check?” is just as polite and much friendlier.",
      "**Myth 2: contractions are always wrong in professional writing.** Contractions such as *don’t*, *we’ll* and *you’re* make writing sound natural. The Federal Plain Language Guidelines advise: “Use contractions when appropriate” (Section III.a.1.v). Leave them out in very formal documents, such as a legal contract, or where your organization’s style says so.",
      {tip:"Register expectations differ between cultures and workplaces. In some, a first email to a stranger should be quite formal; in others, neutral is normal. When you aren’t sure, start neutral and polite, and copy the level of the reply."}
    ]},
    {h:"One message, three registers", body:[
      {h:"Your turn 1"},
      "On paper or in your notes, write the same message three times: **informal**, **neutral** and **formal**. Keep the facts the same.",
      {ex:"Facts: You can’t come to a meeting on Wednesday. You want to move it to Thursday morning. You need an answer by Monday.", label:"The facts"},
      "Write version 1 to a close friend, version 2 to a colleague in another department, and version 3 to a senior person you have never met. Then underline the words that changed. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Informal: Hey! Can’t do Wednesday, sorry. How about Thursday morning? Let me know by Monday.\n\nNeutral: Hi Amira, I’m sorry, I can’t make the meeting on Wednesday. Could we move it to Thursday morning? Please let me know by Monday.\n\nFormal: Dear Dr. Mensah, Unfortunately, I am unable to attend the meeting on Wednesday. Would it be possible to move it to Thursday morning? I would be grateful for a reply by Monday.", label:"A model answer to Your turn 1"},
      "**What changed.** The greeting changed (*Hey!*, *Hi Amira*, *Dear Dr. Mensah*). Contractions (*can’t*, *I’m*) disappear in the formal version. *Can’t do* became *can’t make*, then *am unable to attend*. The request became more indirect: *How about*, *Could we*, *Would it be possible*. All three are polite in their setting. The informal one would sound rude to a senior stranger, and the formal one would sound strange to a friend."
    ]},
    {h:"Connotation: the feeling around a word", body:[
      "Every word has a core meaning, its **denotation** (see [[hew-denotation|denotation]]). Many words also carry feelings and associations: their **connotation** (see [[hew-connotation|connotation]]). *Home* and *house* can denote the same building, but *home* feels warm.",
      {fig:'<svg viewBox="0 0 340 200"><path class="d-ink" d="M20 40 H320" stroke-width="2"/><text class="s" x="20" y="24">positive</text><text class="s" x="170" y="24" text-anchor="middle">neutral</text><text class="s" x="320" y="24" text-anchor="end">negative</text><circle class="d-sage" cx="40" cy="40" r="6" stroke-width="2"/><circle class="d-soft" cx="170" cy="40" r="6" stroke-width="2"/><circle class="d-rose" cx="300" cy="40" r="6" stroke-width="2"/><text x="40" y="74" text-anchor="middle">thrifty</text><text x="170" y="74" text-anchor="middle">careful with money</text><text x="300" y="74" text-anchor="middle">stingy</text><text x="40" y="106" text-anchor="middle">slim</text><text x="170" y="106" text-anchor="middle">thin</text><text x="300" y="106" text-anchor="middle">skinny</text><text x="40" y="138" text-anchor="middle">confident</text><text x="170" y="138" text-anchor="middle">sure of himself</text><text x="300" y="138" text-anchor="middle">arrogant</text><text x="40" y="170" text-anchor="middle">curious</text><text x="170" y="170" text-anchor="middle">asks a lot</text><text x="300" y="170" text-anchor="middle">nosy</text></svg>', alt:"A line from positive through neutral to negative. Four rows of words: thrifty, careful with money, stingy; slim, thin, skinny; confident, sure of himself, arrogant; curious, asks a lot, nosy.", cap:"Words for the same behavior can sound positive, neutral or negative."},
      "Different readers may place a word in slightly different places. That is normal: connotation depends on culture, context and the reader’s own experience. *Skinny* is negative in some sentences and neutral in others (*skinny jeans*). Still, most readers will agree about the general direction.",
      {h:"Loaded words in reports and reviews"},
      "A **[[loaded-word|loaded word]]** carries a strong judgment. Loaded words are fine in an opinion piece, where readers expect your view. In a report, a summary or minutes of a meeting, they take sides without saying so. The verbs we use to report what someone said are a common example:",
      {table:[["Reporting verb","What it suggests"],["said, stated, explained","Neutral: just reports the words"],["claimed","Doubt: maybe it isn’t true"],["admitted","Something bad or embarrassing"],["insisted","Others disagree"],["boasted","Pride, often too much"]]},
      {ex:"BEFORE: The manager admitted that the new system cost $20,000, and claimed it would save time.\n\nAFTER: The manager said that the new system cost $20,000 and would save about two hours a week per person.", label:"From loaded to neutral"},
      "The first version makes the manager look guilty and unreliable without any evidence. The second reports the facts and lets readers judge."
    ]},
    {h:"Firm but polite", body:[
      {h:"Your turn 2"},
      "Now use the Writing Lab. Rewrite an angry complaint so that it is firm, polite and likely to get results.",
      {lab:"write", tool:"draft", task:"w1u3-l3-s2", words:[80,170], textLabel:"Your brief", t:"Your turn 2: firm but polite",
       prompt:"Rewrite the angry message in the brief as a firm, polite complaint. Tap Copy the text from the brief to start from Omar’s message. Keep the facts, remove the loaded words and insults, and say clearly what you want, and by when.",
       text:"**Firm but polite.**\n\nOmar wrote this to an internet provider. It felt good to write, but it is unlikely to help him.\n\n“Your so-called ‘service’ is a joke. For the THIRD time this month my internet died for a whole day, and your useless help line kept me waiting for 50 minutes before some clueless agent hung up on me. Obviously you don’t care about customers. Fix it or I’m leaving.”\n\n**Your task:** rewrite it as an email Omar could send to the provider’s customer team.\n\n1. Keep the facts: three outages this month, each about a day; a 50-minute wait; the call ended before the problem was solved.\n2. Remove loaded words and insults (*so-called, joke, useless, clueless, obviously*).\n3. Use a neutral register.\n4. Say exactly what Omar wants, and by when: for example, a repair visit this week and a refund for the lost days.\n5. You may invent dates and an account number.\n\n**Length:** about 80 to 170 words.",
       rubric:["My email keeps every fact from the original","It has no insults or loaded words","The register is neutral: polite, not stiff","It says exactly what Omar wants, and by when","A customer service agent could act on it right away"]},
      "Read your email as if you were the agent who receives it. Would you want to help? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Subject: Three outages this month, account 448-2091\n\nHello,\n\nMy internet service has stopped working three times this month: on March 3, March 11 and March 19. Each time, it was down for most of the day.\n\nOn March 19 I called your help line. I waited 50 minutes, and the call ended before the problem was solved.\n\nCould you please:\n1. send a technician to check the line this week, and\n2. refund the three days without service?\n\nIf the problem continues, I will need to look at other providers.\n\nThank you,\nOmar Haddad", label:"A model answer to Your turn 2"},
      "**Why it works.** Every fact is still there, with dates. *Some clueless agent hung up on me* became *the call ended before the problem was solved*: the facts, without blame that Omar can’t prove. The request is a short numbered list, so the agent can answer each point. The last line is still firm. It states a real consequence calmly, without a threat.",
      "Firm doesn’t mean angry: the firmness comes from exact facts and a clear request. (Check may mark *was solved* as a passive. Here it is on purpose: it states the fact without blame.)"
    ]},
    {h:"Tone in hard moments", body:[
      "Bad news, refusals and apologies are where tone matters most. Three habits help:",
      {list:[
        "**Say the news clearly.** Readers trust you more when you don’t hide it. “Your application was not successful this time” is kinder than three paragraphs before the point.",
        "**Give the reason, briefly.** One honest sentence is enough.",
        "**Say what the reader can do now.** Give an option, a next step, a date or a person to contact."
      ]},
      {h:"Euphemisms: kind or hiding?"},
      "A **euphemism** is a gentler word used in place of a direct one (see [[hew-euphemism|euphemism]]). Some euphemisms are kind. “Her grandfather passed away” is gentle and still clear. Others hide information the reader needs. “We are rightsizing our workforce” hides the fact that people will lose their jobs. “Negative growth” hides “sales fell.”",
      "Ask: **does the reader still understand exactly what happened?** If yes, the gentle word is fine. If no, use the direct word, and let your tone carry the kindness.",
      {ex:"BEFORE: Due to a realignment of our pricing structure, an adjustment to your monthly fee will be implemented.\n\nAFTER: From June 1, your monthly fee will go up from $30 to $34. This covers higher energy costs. If you’d like to switch to a cheaper plan, reply to this email and we’ll show you the options.", label:"Bad news, said clearly"},
      {tip:"Apologize once, clearly, near the start. Many apologies in one message can sound insincere, or make the reader think the problem is bigger than it is."}
    ]},
    {h:"Hear your tone", body:[
      {h:"Your turn 3"},
      "Tone is easier to hear than to see. Write a short reply in the Writing Lab, then use **Read aloud** to listen to it.",
      {lab:"write", tool:"aloud", task:"w1u3-l3-s3", words:[50,120], textLabel:"Your brief", t:"Your turn 3: say no kindly",
       prompt:"Write a short reply that says no to the request in the brief: clear news, one reason and an option. Then listen to it with Read aloud and change any word that sounds cold, unclear or too apologetic.",
       text:"**Say no kindly.**\n\nYou run a small bakery. A customer, Ms. Laila Nasser, emails to ask whether you can make 200 cupcakes for a party this Saturday. You can’t: your kitchen is already full that day. You could make 200 for the following Saturday, or 60 for this Saturday.\n\n**Your task:** write a reply.\n\n1. Say no clearly in the first two sentences.\n2. Give one short reason.\n3. Offer both options.\n4. Use a warm, neutral register, and apologize no more than once.\n\nThen tap **Read aloud** and listen. Change any word that sounds cold, vague or too apologetic. If your device has no voice, or you can’t play sound, read your reply aloud yourself, quietly.\n\n**Length:** about 50 to 120 words.",
       rubric:["The answer “no” is clear in the first two sentences","I gave one short, honest reason","I offered both options with numbers and days","I apologized no more than once","I listened to my reply (or read it aloud myself) and changed at least one word"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Dear Ms. Nasser,\n\nThank you for thinking of us for your party. I’m sorry, but we can’t make 200 cupcakes for this Saturday: our kitchen is already fully booked that day.\n\nWe could make:\n- 60 cupcakes for this Saturday, or\n- all 200 for the following Saturday.\n\nIf either option works for you, just reply and I’ll confirm the order today.\n\nBest regards,\nTomasz\nLittle Oven Bakery", label:"A model answer to Your turn 3"},
      "**Why it works.** The *no* comes in the second sentence, with the reason in the same sentence. There is one apology. The options are easy to compare because they are in a short list with numbers and days. The last line makes the next step easy. When you hear it read aloud, nothing sounds stiff, and nothing sounds like a joke."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Writing very formally to sound polite","Use a neutral register: polite, warm and clear"],["Using loaded words in a report or summary","Use neutral reporting verbs such as *said* and *explained*"],["Hiding bad news under a euphemism","Say the news clearly, and let the tone be kind"],["Apologizing again and again","Apologize once, then explain and offer a next step"],["Copying a register that doesn’t fit the reader","Start neutral, then match the reader’s level"]]}
    ]},
    {h:"Key words", body:[
      {terms:["writing-tone","hew-register","hew-denotation","hew-connotation","loaded-word","hew-euphemism"]}
    ]}
   ],
   try:[
    {id:"w1u3-l3-x1", after:1, type:"mcq", q:"Priya writes to a landlord she has never met about an apartment for rent. Which opening fits best?", options:[
      {t:"“Hey! Quick question about the place.”", why:"It is too informal for a first message to a stranger who may rent her a home."},
      {t:"“To whom it may concern: I hereby write to inquire regarding the aforementioned property.”", why:"It is very stiff. *Hereby* and *aforementioned* make it sound like a legal document, and there is nothing “aforementioned.”"},
      {t:"“Hello Mr. Osei, I have a question about the apartment on Hill Road.”", ok:true, why:"It is neutral and polite. It names the apartment, so the landlord knows which one."}
    ]},
    {id:"w1u3-l3-x2", after:1, type:"sort", q:"Is each request **informal**, **neutral** or **formal**?", buckets:["Informal","Neutral","Formal"], items:[
      {t:"“Got a sec to look at this?”", b:0, why:"It uses short, casual words and no greeting, so it is informal."},
      {t:"“Could you look at this draft by Friday?”", b:1, why:"It is polite and direct, which is the everyday neutral register."},
      {t:"“I would be most grateful if you could review the enclosed draft.”", b:2, why:"*Most grateful* and *enclosed* are formal."},
      {t:"“Can you check this for me? Thanks!”", b:0, why:"It is friendly and casual, so it is informal."},
      {t:"“Please send me your comments by Tuesday.”", b:1, why:"It is clear and polite, so it is neutral."},
      {t:"“We respectfully request that you submit your response at your earliest convenience.”", b:2, why:"*Respectfully request* and *earliest convenience* are formal."}
    ]},
    {id:"w1u3-l3-x3", after:1, type:"mcq", q:"A colleague says: “Never use contractions such as *don’t* in a work email.” What does this lesson say?", options:[
      {t:"The colleague is right: contractions are always unprofessional", why:"The Federal Plain Language Guidelines advise using contractions when appropriate."},
      {t:"They are fine in most work emails, but not in very formal documents", ok:true, why:"Contractions sound natural in emails. Very formal documents, or a house style, may avoid them."},
      {t:"Contractions should be used in every document, including legal contracts", why:"Very formal documents, such as contracts, usually don’t use them."}
    ]},
    {id:"w1u3-l3-x4", after:4, type:"sort", q:"Does each word usually carry a **positive** or a **negative** connotation?", buckets:["Positive","Negative"], items:[
      {t:"determined", b:0, why:"It sounds admirable: it describes someone who keeps going."},
      {t:"stubborn", b:1, why:"It is the same behavior, but it sounds unreasonable."},
      {t:"curious", b:0, why:"It sounds like a wish to learn."},
      {t:"nosy", b:1, why:"It sounds like interest in things that aren’t your business."},
      {t:"relaxed", b:0, why:"It sounds calm and easy."},
      {t:"lazy", b:1, why:"It sounds like a failure to try."}
    ]},
    {id:"w1u3-l3-x5", after:4, type:"mcq", q:"Hana writes the minutes of a club meeting. Which verb reports the treasurer’s words **without** taking sides? “The treasurer ___ that the club has $1,200 in the bank.”", options:[
      {t:"claimed", why:"*Claimed* suggests that the statement may not be true."},
      {t:"admitted", why:"*Admitted* suggests something bad or embarrassing."},
      {t:"insisted", why:"*Insisted* suggests that others disagreed."},
      {t:"said", ok:true, why:"*Said* just reports the words. Minutes should be neutral."}
    ]},
    {id:"w1u3-l3-x6", after:7, type:"mcq", q:"Which phrase is a euphemism that **hides** information the reader needs?", options:[
      {t:"“The company is rightsizing its workforce.”", ok:true, why:"It hides the fact that people will lose their jobs."},
      {t:"“Her grandfather passed away in the spring.”", why:"It is gentle, and the meaning is still clear."},
      {t:"“The restroom is on the left.”", why:"It is a polite everyday word, and nobody is confused about what it means."},
      {t:"“We have decided not to offer you the position.”", why:"It is direct and clear: this isn’t a euphemism."}
    ]},
    {id:"w1u3-l3-x7", after:7, type:"spot", q:"A support agent wrote this reply. Tap the phrases that make the tone **cold or blaming**.", ask:"cold or blaming", parts:[
      "Thank you for your message. ", {t:"As clearly stated in our policy", flag:true, why:"*Clearly* suggests the customer should have known. Just state the policy."}, ", refunds take ", {t:"5 to 7 business days", flag:false, why:"This is a clear, useful fact."}, ". ", {t:"You obviously failed to", flag:true, why:"*Obviously* and *failed* blame the customer."}, " include your order number, so ", {t:"please reply with it", flag:false, why:"This is a polite, clear next step."}, " and ", {t:"we’ll process the refund the same day", flag:false, why:"This is a helpful promise with a time."}, "."
    ]},
    {id:"w1u3-l3-x8", after:7, type:"order", q:"Put the parts of a good bad-news message in the order this lesson suggests.", items:[
      {t:"The news, said clearly", why:"Readers want the point early."},
      {t:"One short reason", why:"The reason comes right after the news."},
      {t:"What the reader can do now", why:"An option or next step gives the reader something to act on."},
      {t:"A polite closing", why:"The closing comes last."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Check the tone of one real message", how:["Before you send an important email or message this week, read it aloud, or listen to it with the Writing Lab’s Read aloud tool.","Ask: does it sound cold, too casual, too stiff or too apologetic?","Change at least one word. Don’t paste private or work-confidential text into online tools."]},
     {t:"Collect reporting verbs", how:["In a news article, find three verbs that report what someone said.","For each one, write whether it is neutral or loaded, and what it suggests."]},
     {t:"Reflect", how:["Which register do I use most at work or in my studies? Does it fit my readers?","Where did I hide bad news, or say it too bluntly?","Which word with a strong connotation did I change?"]}
   ], proof:"One message in three registers, a firm but polite complaint, and a kind refusal checked with Read aloud."},
   read:[
     {book:"wfs", where:"Chapter 4, Section 4.3 “Word Choice”", note:"Read the part on connotation and on slang."},
     {book:"bcs", where:"Chapter 4, “Style in Written Communication”", note:"How workplace writers choose formal or informal style for different readers."},
     {book:"govukw", where:"Writing guidelines: “Use the right tone”", note:"Optional. How the UK government writes in a direct, human tone."}
   ],
   sources:[
     {t:"GOV.UK: Use the right tone (Writing to GOV.UK standards)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/right-tone/"},
     {t:"Business Communication for Success (University of Minnesota, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/businesscommunication/"}
   ]
  },
  /* ===================== LESSON 4 · Showing, telling and figures of speech ===================== */
  {id:"w1u3-l4", title:"Showing, telling and figures of speech", minutes:70,
   hook:{q:"Which sentence makes you **feel** the cold?", options:["My breath hung in the air, and the door handle stung my fingers.","It was extremely, unbelievably, terribly cold outside that morning.","The weather was very cold that morning."], answer:0,
     reveal:"**The first one.** The other two **tell** you it was cold, and the second adds big words to make it stronger. The first **shows** the cold with details you can see and feel: your breath in the air, metal that hurts to touch. Your mind supplies the word *cold* by itself. This lesson is about when to show, when to tell, and how comparisons such as similes and metaphors can help."},
   goals:[
     "Tell the difference between telling and showing, and choose each on purpose",
     "Use concrete evidence to show qualities in practical writing, such as a review or a cover letter",
     "Recognize similes, metaphors and personification, and write fresh ones",
     "Avoid mixed metaphors, and keep figures of speech out of texts that must be read literally"
   ],
   learn:[
    {h:"Telling and showing", body:[
      {lead:"**Telling** names a quality or a feeling. **Showing** gives the details that let readers work it out themselves."},
      {table:[["Telling","Showing"],["Ana was nervous.","Ana read the first line of her speech three times and checked the clock again."],["The kitchen was dirty.","Plates with dried egg covered the counter, and the sink smelled of old milk."],["Mr. Tan was generous.","Mr. Tan paid for everyone’s lunch and wouldn’t take the money back."]]},
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-lup" x="70" y="8" width="200" height="44" rx="8" stroke-width="2"/><text x="170" y="28" text-anchor="middle" font-weight="bold">Telling</text><text x="170" y="45" text-anchor="middle">“Ana was nervous.”</text><path class="d-ink" d="M170 52 V76" stroke-width="2"/><text class="s" x="180" y="70">show it with evidence</text><rect class="d-sage" x="20" y="80" width="300" height="36" rx="8" stroke-width="2"/><text x="170" y="103" text-anchor="middle">She read the first line three times.</text><rect class="d-sage" x="20" y="124" width="300" height="36" rx="8" stroke-width="2"/><text x="170" y="147" text-anchor="middle">She checked the clock again.</text><rect class="d-sage" x="20" y="168" width="300" height="36" rx="8" stroke-width="2"/><text x="170" y="191" text-anchor="middle">Her hands left damp marks on the paper.</text><text class="s" x="170" y="226" text-anchor="middle">The reader decides: she is nervous.</text></svg>', alt:"A box at the top says Telling: Ana was nervous. An arrow labeled show it with evidence points to three boxes: She read the first line three times. She checked the clock again. Her hands left damp marks on the paper. Under them: the reader decides she is nervous.", cap:"Showing replaces a label with evidence. The reader draws the conclusion."},
      "Showing works because readers believe what they work out themselves. It also makes them **feel** something, because the details create a picture. You met this idea in lesson 1: concrete words that readers can see, hear, smell, touch or taste (see [[sensory-detail|sensory detail]]).",
      {h:"Telling is not wrong"},
      "“Show, don’t tell” is popular advice, but it is too strong as a rule. **[[showing-and-telling|Showing and telling]]** both have jobs:",
      {list:[
        "**Tell** to move quickly: “Three weeks passed.” “The rest of the trip was easy.”",
        "**Tell** when the reader needs the point fast: in a report, a notice or an instruction.",
        "**Show** the moments that matter most, where you want the reader to see or feel something.",
        "**Tell and show together:** state the point, then give the evidence. “The new schedule works. Since March, no shift has been left without staff.”"
      ]},
      {h:"A quotation Chekhov didn’t write"},
      "A famous line says: “Don’t tell me the moon is shining; show me the glint of light on broken glass.” It is usually credited to the Russian writer Anton Chekhov. People who research quotations have not found these words in his writing. The idea seems to come from an 1886 letter to his brother, in which he suggested describing a moonlit night through one small detail: light flashing on a piece of broken bottle. The advice is good. The neat quotation is a later summary."
    ]},
    {h:"Showing in everyday writing", body:[
      "Practical writing needs showing too. In practical writing, showing means giving **evidence** instead of labels.",
      {ex:"BEFORE (cover letter): I am a hard-working, reliable team player with excellent customer service skills.\n\nAFTER: In two years at a busy pharmacy, I never missed a shift. I trained four new staff members, and our branch had the highest customer rating in the region last year.", label:"Labels, then evidence"},
      "Every applicant can write *hard-working* and *reliable*. Only you can write what you actually did. The same is true in a review (“the soup was cold in the middle,” not “the food was bad”) and in a report (“complaints fell from 30 to 8 a month,” not “service improved”).",
      {key:"In practical writing, showing means facts, numbers and examples. Let readers see why your label is true."}
    ]},
    {h:"Show the moments that matter", body:[
      {h:"Your turn 1"},
      "Open the Writing Lab. It shows a short story that names every feeling. Rewrite it so that readers can see the feelings.",
      {lab:"write", tool:"draft", task:"w1u3-l4-s1", start:"story-telling-not-showing", words:[100,220], textLabel:"Your brief", t:"Your turn 1: show the moments that matter",
       prompt:"Rewrite Mara’s first day. Choose two to four moments and show them with actions, details and maybe a line of speech. Tell the rest briefly. Don’t name the feelings in the moments you show.",
       text:"**Show the moments that matter.**\n\nThe story in the editor tells us every feeling: *nervous, scared, shy, relieved, embarrassed, happy, proud.* Readers know what Mara felt, but they don’t feel it with her.\n\n**Your task:**\n\n1. Choose **two to four moments** to show, for example arriving at the office, meeting the manager, or the introduction to the team.\n2. Show each one with actions, objects, sounds or a short line of speech. **Don’t name the feeling** in those moments.\n3. **Tell** the rest briefly, so the story keeps moving.\n4. Invent any details you need.\n\n**Length:** about 100 to 220 words.",
       rubric:["I chose two to four moments to show","In those moments, I didn’t name the feeling","Readers can still guess each feeling from the details","I told the less important parts briefly","My details are concrete: things a reader can see, hear or touch"]},
      "When you finish, ask someone to read it and say what Mara felt at each moment. If they can, your showing works. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"On Monday, Mara changed her shirt twice and still arrived twenty minutes early. She walked around the block so she wouldn’t be the first one in.\n\nHer manager, Mr. Adeyemi, came down the stairs with two coffees. “One’s for you,” he said. “Milk, no sugar? I guessed.” Mara laughed, and her shoulders came down from around her ears.\n\nAt ten he asked her to introduce herself to the team. She stood up, said her name, and her mind went blank. Eight faces waited. “I… like plants,” she said at last. Someone laughed, but kindly.\n\nAt lunch, the woman at the next desk put a small cactus beside Mara’s keyboard. “Welcome to the plant club,” she said.\n\nIt was a long day. On the bus home, Mara fell asleep with the cactus in her lap.", label:"A model answer to Your turn 1"},
      "**What to notice.** The model never says *nervous*, *relieved* or *embarrassed*. Changing a shirt twice, the shoulders coming down and the mind going blank show those feelings. One sentence still tells: “It was a long day.” It moves the story to the evening quickly. The cactus appears twice, which ties the end to the middle."
    ]},
    {h:"Figures of speech", body:[
      "**[[figurative-language|Figurative language]]** describes one thing in terms of another, so the reader sees it in a new way. Three common figures:",
      {table:[["Figure","How it works","Example"],["[[simile|Simile]]","Compares with *like* or *as*","The waiting room was as quiet as a library."],["[[metaphor|Metaphor]]","Says one thing **is** another","The waiting room was a library."],["[[personification|Personification]]","Gives human actions to a thing","The old printer groaned and gave up."]]},
      "A good figure does two jobs at once. It creates a picture, and it carries a meaning. “The waiting room was a library” tells you it was silent, and also that people sat still and didn’t talk to each other.",
      {h:"Metaphors are everywhere"},
      "We use metaphors all the time without noticing. The linguist George Lakoff and the philosopher Mark Johnson made this point in their 1980 book *Metaphors We Live By*. In English, for example, people often talk about time as if it were money: we **spend** time, **save** time, **waste** time and say something **cost** us an hour. Other languages use other everyday images. So a figure that sounds natural in one language may sound strange when it is translated word for word."
    ]},
    {h:"Fresh, dead and mixed", body:[
      {list:[
        "A **fresh** figure surprises the reader and fits the meaning: “The scanner beeped like an impatient bird.”",
        "A **clichéd** figure has been used so often that it makes no picture: *busy as a bee, cold as ice, a sea of faces*. You met clichés in lesson 2.",
        "A **[[dead-metaphor|dead metaphor]]** has been used so long that nobody sees the picture any more: the **foot** of a hill, a **bottleneck**, a computer **mouse**. Dead metaphors are just normal words now. Use them freely.",
        "A **[[mixed-metaphor|mixed metaphor]]** joins two images that don’t fit together: “We’ll cross that bridge when it rains.” “This project is a ticking bomb that will sink the ship.” Readers picture both and get confused."
      ]},
      {h:"When to leave figures out"},
      "Figures help in stories, essays, speeches, reviews and descriptions. They often get in the way of texts that people must read **literally** and act on: instructions, safety notices, contracts and forms. “Treat the battery like a newborn baby” is vivid but unclear. “Don’t drop the battery or leave it in a hot car” tells the reader what to do.",
      "Literal words also matter for readers of English as a second language and for translation tools. A figure that confuses one reader can be a serious problem in a safety notice.",
      {ex:"BEFORE (notice): The fire exits are the lifeblood of this building. Keep them crystal clear and don’t let clutter creep in.\n\nAFTER: Keep the fire exits clear at all times. Don’t leave boxes, bikes or chairs in the hallways or on the stairs.", label:"Figurative, then literal"}
    ]},
    {h:"Make your own comparisons", body:[
      {h:"Your turn 2"},
      "On paper or in your notes, write one **simile** or **metaphor** for each of these. Try for a fresh image, not a cliché.",
      {ol:["the sound of heavy rain on a metal roof","a crowded train at rush hour","a phone battery at 2%","a quiet office late on a Friday afternoon"]},
      "For each one, check: Does it make a picture? Does it carry the right feeling? Would a reader from another country understand it? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. The rain on the roof sounded like rice poured onto a drum, again and again.\n2. On the 8:05 train we stood as close as matches in a box.\n3. The battery icon was a thin red line, like the last inch of a candle.\n4. Late on Friday, the office was a museum after closing time: lights on, and nobody moving.", label:"A model answer to Your turn 2"},
      "Each image comes from ordinary life, so readers in many places can picture it. Each one also carries a feeling: the noise, the crowding, the worry, the stillness. If one of yours uses a stock phrase such as *packed like sardines*, try again with an object you have seen yourself."
    ]},
    {h:"Make it literal", body:[
      {h:"Your turn 3"},
      "On paper or in your notes, rewrite this notice in **literal** words. Readers need to know what changed and what to do. Invent any facts you need.",
      {ex:"Our new booking system is a Swiss Army knife for your workday! Don’t let the old paper forms gather dust: jump on board before the train leaves the station on the 1st. And remember, our help desk is your lighthouse in any storm.", label:"The notice"},
      "First, find every figure. There are at least four. Then ask what each one means. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"You can now book meeting rooms, order equipment and check your bookings in one place: the new booking system.\n\nPlease stop using the paper forms. From June 1, we will accept bookings only through the new system.\n\nIf you need help, call the help desk at extension 2200.", label:"A model answer to Your turn 3"},
      "The figures were *a Swiss Army knife*, *gather dust*, *jump on board before the train leaves the station* and *your lighthouse in any storm*. The train and the lighthouse also mix with the knife: three different images in three short sentences. Each figure hid a fact. The knife meant “does several jobs.” The train meant “there is a deadline.” The lighthouse meant “ask for help.” The literal version gives the facts and the date."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Naming every feeling in a story","Show the important moments with actions and details"],["Treating “show, don’t tell” as a law","Tell to move fast; show what matters most"],["Listing labels such as *hard-working* in a cover letter","Give evidence: what you did, with numbers"],["Using a clichéd simile such as *busy as a bee*","Find a fresh image from your own experience"],["Mixing two images in one sentence","Choose one image and keep it, or say it literally"],["Using figures in instructions or safety notices","Use literal words that say exactly what to do"]]}
    ]},
    {h:"Key words", body:[
      {terms:["showing-and-telling","figurative-language","simile","metaphor","personification","dead-metaphor","mixed-metaphor"]}
    ]}
   ],
   try:[
    {id:"w1u3-l4-x1", after:0, type:"sort", q:"Does each sentence **tell** or **show**?", buckets:["Tells","Shows"], items:[
      {t:"Diego was angry.", b:0, why:"It names the feeling."},
      {t:"Diego shut the laptop so hard that the screen flickered.", b:1, why:"An action lets the reader work out the anger."},
      {t:"The hotel room was old.", b:0, why:"*Old* is a label."},
      {t:"The hotel carpet was worn through by the door, and the TV had a dial.", b:1, why:"These details let readers see the age."},
      {t:"The children were excited.", b:0, why:"It names the feeling."},
      {t:"The children pressed their faces to the window every time a car passed.", b:1, why:"This behavior shows the excitement."}
    ]},
    {id:"w1u3-l4-x2", after:0, type:"mcq", q:"In which situation is **telling** the better choice?", options:[
      {t:"The most important moment of a short story", why:"The key moment is usually where showing helps most."},
      {t:"A sentence that moves a story forward by three weeks", ok:true, why:"“Three weeks passed” moves the story quickly. Showing every day would slow it down."},
      {t:"A review that must explain why a meal was disappointing", why:"Readers need the details that show why: cold soup, a 40-minute wait."},
      {t:"A cover letter that must prove you are reliable", why:"A label like *reliable* proves nothing. Evidence does."}
    ]},
    {id:"w1u3-l4-x3", after:1, type:"mcq", q:"Which sentence from a cover letter **shows** that the writer is organized?", options:[
      {t:"“I am an extremely organized and detail-oriented person who always plans ahead carefully.”", why:"It gives only labels, made stronger with *extremely*. Any applicant can write this."},
      {t:"“Organization is one of my greatest strengths.”", why:"It is still a label. It tells; it doesn’t show."},
      {t:"“My friends say I am very organized.”", why:"It is a label again, now from other people."},
      {t:"“I planned the club’s yearly trip for 45 people, including buses, meals and tickets.”", ok:true, why:"It gives evidence: a real task that needed organizing, with a number."}
    ]},
    {id:"w1u3-l4-x4", after:5, type:"match", q:"Match each sentence to the figure of speech it uses.", pairs:[
      ["The wind knocked at the window all night.","Personification","The wind is given a human action: knocking."],
      ["Her laugh was like a bell.","Simile","It is a comparison with *like*."],
      ["The inbox was a swamp.","Metaphor","It says the inbox **is** a swamp, without *like*."],
      ["We waited at the foot of the hill.","Dead metaphor","Nobody pictures a real foot. It is a normal phrase now."]
    ]},
    {id:"w1u3-l4-x5", after:4, type:"mcq", q:"“We **spent** an hour on it.” “That shortcut **saved** me ten minutes.” Which everyday metaphor do these phrases share?", options:[
      {t:"Time is money", ok:true, why:"*Spend* and *save* are words for money, used here for time."},
      {t:"Time is a river", why:"Words like *flow* or *pass by* would suggest a river."},
      {t:"Time is a thief", why:"That would need words like *steal* or *rob*."},
      {t:"There is no metaphor; these are literal", why:"Time isn’t really spent like coins. These are metaphors so common we don’t notice them."}
    ]},
    {id:"w1u3-l4-x6", after:5, type:"mcq", q:"Which sentence contains a **mixed metaphor**?", options:[
      {t:"“The new manager is a breath of fresh air in our busy office.”", why:"It is a cliché, but it has only one image."},
      {t:"“The town square was as quiet as a library.”", why:"It is a simile with one image."},
      {t:"“The printer groaned and gave up.”", why:"It is personification with one image."},
      {t:"“The project is a ticking bomb that will sink the ship.”", ok:true, why:"It joins a bomb and a sinking ship, two images that don’t fit together."}
    ]},
    {id:"w1u3-l4-x7", after:5, type:"mcq", q:"Where would a vivid metaphor most likely **cause problems**?", options:[
      {t:"A personal essay about the house where you grew up", why:"Figures can help readers feel a place in an essay."},
      {t:"A short story", why:"Stories are a natural place for fresh figures."},
      {t:"The safety steps for using a pressure cooker", ok:true, why:"Readers must act on safety steps exactly. Literal words are safer."},
      {t:"A speech at a friend’s wedding", why:"A fresh image can help listeners feel the moment."}
    ]},
    {id:"w1u3-l4-x8", after:5, type:"spot", q:"Tap the **clichéd** figures in this product description. Leave the fresh or literal parts.", ask:"clichéd", parts:[
      "This backpack is ", {t:"as light as a feather", flag:true, why:"It is a worn-out simile. Give the weight instead."}, ": ", {t:"it weighs 600 grams", flag:false, why:"It is a literal fact the reader can check."}, ". The side pocket ", {t:"opens like a small mouth", flag:false, why:"It is a fresh simile that shows how the pocket opens."}, ", and the fabric is ", {t:"tough as nails", flag:true, why:"It is a cliché. Say what the fabric survives."}, ". It ", {t:"survived 200 washes in our tests", flag:false, why:"It is evidence: a fact that shows how tough the fabric is."}, "."
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Show one quality with evidence", how:["Choose a piece of practical writing you need: a cover letter, a reference, a review or a short report.","Find one label, such as *reliable*, *excellent* or *improved*.","Add one sentence of evidence: what happened, with a number or an example. Keep private and work-confidential details out of online tools."]},
     {t:"Notice figures around you", how:["In an advertisement, a news headline or a sign, find one simile or metaphor.","Is it fresh, clichéd or dead? Would it work in a translation?"]},
     {t:"Reflect", how:["Where did I tell when I should have shown?","Where did a figure of speech help, and where did it get in the way?","Did my literal version lose anything important?"]}
   ], proof:"A rewritten story that shows its key moments, four fresh comparisons, and a literal version of a figurative notice."},
   read:[
     {book:"ecw", where:"Fiction, Chapter 4 “Showing and Telling”", note:"A creative writing chapter on when to show and when to tell. Its example stories are used with permission, so read them on the book’s site."},
     {book:"ecw", where:"Creative Nonfiction, Chapter 6 “Figurative Language”", note:"Optional. Metaphor, simile and other figures in true stories."}
   ],
   sources:[
     {t:"Elements of Creative Writing, Fiction Chapter 4 “Showing and Telling” (CC BY-NC 4.0 for the textbook text)", url:"https://manifold.open.umn.edu/read/fiction-chapter-4-2nd"},
     {t:"Elements of Creative Writing, Creative Nonfiction Chapter 6 “Figurative Language”", url:"https://manifold.open.umn.edu/read/cnf-chapter-6-2nd"},
     {t:"Quote Investigator: “Show me the glint of light on broken glass”", url:"https://quoteinvestigator.com/2013/07/30/moon-glint/"}
   ]
  },
  /* ===================== LESSON 5 · Inclusive language and your final revision ===================== */
  {id:"w1u3-l5", title:"Inclusive language and your final revision", minutes:70,
   hook:{q:"A form says: “Each applicant must bring ___ own photo ID.” The applicant could be anyone. Which word fits best for any applicant?", options:["his","his or her","their"], answer:2,
     reveal:"**Their.** The APA *Publication Manual* (7th edition) endorses singular *they* for a person whose gender is unknown or doesn’t matter. *His* leaves out many readers. *His or her* is clumsy when repeated, and it leaves out people who use neither word. Singular *they* is centuries old in English (see {{singular-they-history}}). This lesson is about words that include all your readers, and then about your final revision of the café review."},
   goals:[
     "Explain what inclusive language is, and why it is about accuracy as well as respect",
     "Use gender-neutral words for jobs, groups and unknown people",
     "Mention traits such as age, disability or background only when they matter, and in the words people use for themselves",
     "Revise the café review again, and compare it with your starting version"
   ],
   learn:[
    {h:"Words that include", body:[
      {lead:"**[[inclusive-language|Inclusive language]]** is wording that doesn’t leave out, label or talk down to groups of people."},
      "It isn’t a list of banned words. It is the same skill as the rest of this unit: choosing the word that is **accurate** for this reader. “Dear Sir” is inaccurate if the reader is a woman. “The elderly” lumps a 65-year-old marathon runner together with a 95-year-old in a care home. Inclusive language is often just more precise language.",
      "Four habits cover most situations:",
      {ol:[
        "**Mention a trait only when it matters.** Age, gender, disability, religion, nationality or skin color rarely matter in a story about a pharmacist who won an award.",
        "**Describe people, not categories.** Write *people with low incomes*, not *the poor*.",
        "**Use the words people use for themselves.** If a person tells you their name, pronouns or how they describe their identity, use that.",
        "**When you don’t know, ask, or check a respected guide.** Language changes. A word that was normal 30 years ago may hurt readers today."
      ]},
      {tip:"Preferences differ between countries, communities and individuals. No single list is right everywhere. The habits above work everywhere."}
    ]},
    {h:"Gender", body:[
      "Many job titles and common words in English once assumed that everyone was a man. Most now have a **[[gender-neutral-term|gender-neutral]]** form that is just as short:",
      {table:[["Older word","Gender-neutral word"],["chairman","chair, chairperson"],["policeman, policewoman","police officer"],["fireman","firefighter"],["stewardess, steward","flight attendant"],["mankind","people, humanity"],["manpower","staff, workers, workforce"],["Dear Sir","Dear Hiring Team, Dear Ms. Ruiz"]]}
    ]},
    {h:"Singular they and greetings", body:[
      {h:"Singular they"},
      "When you don’t know a person’s gender, or it doesn’t matter, use [[singular-they|singular *they*]]: “If a customer calls, ask **them** for **their** order number.” Use *they* also for a person who uses it as their own pronoun. The verb stays plural: *they are*, even for one person.",
      "Another option is to make the sentence plural (“Applicants must bring their ID”) or to speak to the reader as *you* (“Bring your photo ID”). In instructions and forms, *you* is often the clearest choice of all.",
      {h:"Greetings for a group"},
      "For a mixed group, *Hi everyone*, *Hello all* or *Dear team* work in almost any setting. Some readers hear *guys* as male, and others don’t. In writing for people you don’t know well, *everyone* is the safer choice."
    ]},
    {h:"Disability, age and other traits", body:[
      "Two styles are common when you write about disability:",
      {list:[
        "**[[person-first-language|Person-first language]]** puts the person first: *a person with diabetes*, *people with hearing loss*.",
        "**[[identity-first-language|Identity-first language]]** puts the identity first: *a Deaf person*, *autistic adults*, *disabled people*."
      ]},
      "Both are used, and communities differ. Many Deaf people and many autistic people prefer identity-first language, while many people with medical conditions prefer person-first. The APA style guide treats both as acceptable and advises writers to follow the preference of the group or person. When you write about one person, use the words they use.",
      {h:"Words that add pity or blame"},
      "Some phrases add a judgment that the facts don’t need:",
      {table:[["Adds pity or blame","Neutral"],["is confined to a wheelchair","uses a wheelchair"],["suffers from asthma","has asthma"],["a victim of a stroke","a person who had a stroke"],["the elderly","older adults, people over 75"],["normal people (meaning not disabled)","people without disabilities, nondisabled people"]]},
      "Many style guides, including APA’s, prefer *older adults* to *the elderly* or *seniors*. Better still, give the real age range when you know it.",
      {h:"Background and language"},
      "Mention nationality, ethnicity or religion only when it matters to the point. Capitalize the names of peoples, languages and religions: *Korean*, *Indigenous*, *Arabic*, *Hindu*. In a job ad, *native English speaker* usually stands in for a skill. Name the skill instead: *excellent written English*. That is more precise, and it doesn’t shut out people who learned English later and use it very well."
    ]},
    {h:"Clear as well as kind", body:[
      "Inclusive writing should still be clear. Two problems are common when writers try too hard:",
      {list:[
        "**Vague euphemisms.** Phrases such as *differently abled* or *people of a certain age* can sound unclear or even patronizing. Many disabled writers prefer the plain word *disabled*. Plain and respectful is usually better than soft and vague.",
        "**Mentioning a trait to show you are inclusive.** “Our female engineer, Ana, fixed the server” draws attention to gender for no reason. “Our engineer, Ana, fixed the server” is the inclusive version."
      ]},
      {ex:"BEFORE: Calling all young, tech-savvy guys! Our IT club needs fresh blood. Grandpas welcome too, ha ha!\n\nAFTER: Our IT club meets on Tuesdays at 7 p.m. Beginners and experienced members of all ages are welcome. Bring a laptop if you have one.", label:"From a joke that excludes to an open invitation"},
      "The first version excludes women, older people and anyone who isn’t already confident with technology. The second says who is welcome and gives the facts. Notice that it is also more precise: you now know when the club meets."
    ]},
    {h:"Fix a job ad", body:[
      {h:"Your turn 1"},
      "On paper or in your notes, rewrite this job ad so that it includes every suitable applicant. Keep the real requirements of the job. Invent any facts you need.",
      {ex:"Young, energetic salesman wanted for our busy phone store! He must be a native English speaker with a smart appearance. Housewives returning to work need not apply. The successful candidate will join a team of great guys.", label:"The job ad"},
      "First, list the words that exclude people. Then ask: what does the job **really** need? In many countries, laws also forbid job ads that exclude people because of their age or sex. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Sales associate wanted for our busy phone store\n\nYou will help customers choose phones and plans, in the shop and by phone.\n\nYou need:\n- excellent spoken English\n- at least one year of experience in sales or customer service\n- a neat appearance (we provide a uniform)\n\nWe welcome applicants of all ages and backgrounds, including people returning to work after a break. You will join a friendly team of six.", label:"A model answer to Your turn 1"},
      "**What changed.** *Young* and *energetic* went: age isn’t a skill. *Salesman* and *he* became *sales associate* and *you*. *Native English speaker* became the real skill, *excellent spoken English*. *Housewives … need not apply* became an open welcome to people returning to work. *Great guys* became *a friendly team of six*, which is also more precise. The model also adds what the job is, so the right people can recognize themselves."
    ]},
    {h:"Your final revision", body:[
      "Now go back to the café review from lesson 1. Before you write, read the checklist. It collects one question from each lesson of this unit.",
      {table:[["Lesson","Ask yourself"],["1. Precise and concrete","Can the reader picture it, count it or check it?"],["2. Plain words and clichés","Is every word one the reader knows? Did I cut every cliché?"],["3. Tone and connotation","Does the tone suit a stranger reading reviews? Are my judgment words fair?"],["4. Showing and telling","Did I show the important parts with evidence? Did I tell the rest quickly?"],["5. Inclusive language","Did I mention people’s traits only where it matters?"]]},
      {tip:"Don’t look at your first version until you have finished. You will compare them in Your turn 3."}
    ]},
    {h:"Revise the review again", body:[
      {h:"Your turn 2"},
      {lab:"write", tool:"draft", task:"w1u3-l1-s0-after", start:"review-flat", words:[80,200], textLabel:"Your brief", t:"Final task: revise the flat review",
       prompt:"Rewrite the café review again, using everything from this unit. A stranger should be able to picture the café and decide whether to go. When you finish, tap ☆ Save a version, then tap ⇄ Before and after to compare it with your starting version.",
       text:"**Final task: revise the flat review.**\n\nThe review in the editor says “good” and “nice” again and again. A reader learns almost nothing from it.\n\n**Your task:** rewrite it for a review website. A stranger should be able to decide whether to visit the café.\n\n**You may invent** the details: what the writer ordered, what the room was like, the prices, the staff. Use invented details only, not a real café.\n\n**This time, use the checklist from the lesson:**\n1. precise and concrete details: prices, dishes, times;\n2. plain words, and no clichés;\n3. a fair tone for strangers;\n4. show the important parts with evidence;\n5. mention people’s traits only if they matter.\n\n**Length:** about 80 to 200 words.\n\nWhen you finish, tap **☆ Save a version**. Then tap **⇄ Before and after** at the top of the task: it shows your starting review beside this one (“Both texts”), then “Changes marked.”",
       rubric:["A reader can picture the café and decide whether to go","I used no “good” or “nice” where a detail would say more","My review has at least three details a reader could check","I used plain words and no clichés","My judgments are fair, with evidence for each one","I tapped ⇄ Before and after and looked at both versions"]},
      "Don’t look at the model until you have saved your own version. The model is in the next part."
    ]},
    {h:"A model final review", body:[
      {ex:"Calm room, slow sandwich: the new café on Elm Street\n\nI visited on a Saturday at 11 a.m. It is a small room with eight wooden tables and plants on every windowsill. It was half full, so I got a seat by the window.\n\nThe flat white ($4.20) was strong and smooth, with no bitter taste. My chicken and avocado sandwich ($9.50) came on thick toasted sourdough with a small salad. The bread was the best part.\n\nService was friendly but slow. The sandwich took 20 minutes, because the one server was also making all the coffee.\n\nPrices are about a dollar higher than at the chain café across the street, but the food is fresh and the room is quiet. Come here to read, talk or work for an hour. If you are in a hurry, go somewhere else.\n\n4 out of 5", label:"A model final review"},
      "**What makes it work.** The title states the judgment in four words. Every opinion comes with evidence: *slow* is shown by 20 minutes, *quiet* by the half-full room. Prices and dishes let readers compare. The words are plain, and there are no clichés. The tone is fair: it praises and criticizes, and it explains the slow service instead of blaming the server. The last lines tell readers whether the café is for them."
    ]},
    {h:"Compare your two versions", body:[
      {h:"Your turn 3"},
      "Tap ⇄ Before and after to see your starting review and your final review side by side. Answer these questions in your notes:",
      {list:[
        "**Precise:** How many details in each version could a reader check, such as a price, a time or a dish?",
        "**Plain:** Did any fancy words or clichés appear in either version?",
        "**Tone:** Is your final version fair? Does every judgment have evidence?",
        "**Showing:** Which moment in your final version shows instead of tells?",
        "**Length:** Which version is longer? Did the extra words add facts, or only adjectives?",
        "**Biggest change:** What is the single biggest difference, and which lesson does it come from?"
      ]},
      "If your first version was already strong, that’s fine. Now you can explain **why** it works, so you can do it again. What many people notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What many people notice.**",
      {list:[
        "The starting version often has no checkable details, or just one. The final version often has four or more.",
        "The final version is often a little longer. The extra words are facts, not adjectives.",
        "Judgment words such as *nice* and *good* are replaced by evidence. When a judgment word stays, such as *friendly*, it now has a reason next to it.",
        "Many people find that the biggest change comes from lesson 1 (precise details) or lesson 4 (evidence instead of labels).",
        "Some people notice that their first version used *very* or *really* several times, and the final version doesn’t need them."
      ]},
      "Keep both versions. In Unit 15 you can come back to them for your writing portfolio. The lab keeps your last 20 saved versions, so open Versions and star (★) these two: starred versions are always kept."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Using *he* or *man* for anyone","Use *they*, a plural, *you*, or a gender-neutral word"],["Mentioning age, gender or background when it doesn’t matter","Leave it out, or say why it matters"],["Choosing words that add pity, such as *suffers from*","Use neutral words: *has*, *uses*"],["Guessing which words a group prefers","Ask, or follow the person’s own words or a respected guide"],["Replacing a clear word with a vague euphemism","Choose the plain, respectful word"]]}
    ]},
    {h:"Key words", body:[
      {terms:["inclusive-language","gender-neutral-term","singular-they","person-first-language","identity-first-language"]}
    ]}
   ],
   try:[
    {id:"w1u3-l5-x1", after:1, type:"match", q:"Match each older word to a gender-neutral word that means the same.", pairs:[
      ["chairman","chair","*Chair* (or *chairperson*) works for anyone who leads a meeting."],
      ["fireman","firefighter","*Firefighter* describes the job, not the gender."],
      ["manpower","staff","*Staff* or *workforce* covers everyone who works."],
      ["stewardess","flight attendant","*Flight attendant* is the usual job title today."]
    ]},
    {id:"w1u3-l5-x2", after:2, type:"mcq", q:"Wen sends an email to a new project team of eight people she hasn’t met. Which greeting includes everyone best?", options:[
      {t:"“Dear Sirs,”", why:"It assumes that everyone on the team is a man."},
      {t:"“Gentlemen,”", why:"It also assumes that everyone is a man."},
      {t:"“Hi everyone,”", ok:true, why:"It works for any group and sounds friendly and neutral."}
    ]},
    {id:"w1u3-l5-x3", after:0, type:"mcq", q:"A local news story begins: “A 62-year-old Muslim mother of three won the city’s pharmacist of the year award.” The story is about her work. What is the best revision?", options:[
      {t:"“Pharmacist Aisha Rahman won the award for her free evening clinics.”", ok:true, why:"It names her and gives the detail that matters: why she won."},
      {t:"Keep everything, because more details always make a news story more precise", why:"Precise details help only when they matter to the point. Here her religion and family don’t."},
      {t:"“A woman won the city’s pharmacist of the year award.”", why:"It still labels her by gender, and it removes the facts that matter."},
      {t:"Remove her name to protect her privacy", why:"She won a public award. Her name and her work are the point."}
    ]},
    {id:"w1u3-l5-x4", after:3, type:"sort", q:"Is each phrase **neutral and clear**, or **better rewritten**?", buckets:["Neutral and clear","Better rewritten"], items:[
      {t:"uses a wheelchair", b:0, why:"It states a fact, with no pity."},
      {t:"is confined to a wheelchair", b:1, why:"*Confined* adds pity. A wheelchair gives freedom to move. Write *uses a wheelchair*."},
      {t:"has diabetes", b:0, why:"It states a plain fact."},
      {t:"suffers from diabetes", b:1, why:"*Suffers* assumes how the person feels. Write *has diabetes*."},
      {t:"older adults", b:0, why:"It is the form that many style guides prefer."},
      {t:"the elderly", b:1, why:"It lumps a wide age range into one group. Write *older adults*, or give the ages."}
    ]},
    {id:"w1u3-l5-x5", after:3, type:"mcq", q:"Kenji is writing an article about a local group of autistic adults. He isn’t sure whether to write “autistic adults” or “adults with autism.” What should he do?", options:[
      {t:"Always use person-first language, because it is the only respectful form", why:"Both forms are used. Many autistic people prefer identity-first language."},
      {t:"Ask the group, or check how they describe themselves, and use that", ok:true, why:"Follow the preference of the group or person. That is what the APA guide advises."},
      {t:"Avoid the topic, so that he can’t make a mistake", why:"Avoiding people isn’t inclusive. Asking is."},
      {t:"Use a softer phrase such as “people who are differently wired”", why:"Vague euphemisms can sound patronizing. Many people prefer plain words."}
    ]},
    {id:"w1u3-l5-x6", after:4, type:"mcq", q:"Which sentence is **both** inclusive **and** clear?", options:[
      {t:"“Our female engineer, Ana, fixed the problem.”", why:"Her gender has nothing to do with the repair."},
      {t:"“A person of a certain age fixed the problem in two hours.”", why:"It is vague, and it hints at age for no reason."},
      {t:"“Someone fixed the problem.”", why:"It is inclusive, but it removes the useful facts: who fixed it and how fast."},
      {t:"“Our engineer, Ana, fixed the problem in two hours.”", ok:true, why:"It leaves out an irrelevant trait and adds a useful fact."}
    ]},
    {id:"w1u3-l5-x7", after:6, type:"spot", q:"Tap the words in this ad that **exclude** people without a real reason.", ask:"exclude", parts:[
      "Wanted: a ", {t:"young", flag:true, why:"Age isn’t a skill. Leave it out."}, " ", {t:"cook", flag:false, why:"This is the job title, and it is fine."}, " with ", {t:"two years’ experience", flag:false, why:"This is a real requirement for the job."}, ". ", {t:"He", flag:true, why:"It assumes the cook is a man. Use *you* or *they*."}, " must have ", {t:"a food safety certificate", flag:false, why:"This is a real requirement."}, " and be a ", {t:"native English speaker", flag:true, why:"Name the real skill instead, such as *good spoken English*."}, "."
    ]},
    {id:"w1u3-l5-x8", after:7, type:"mcq", q:"The café review says: “The staff was nice.” Which revision uses **lesson 1** (precise words) and **lesson 4** (showing) together?", options:[
      {t:"“The staff was very, very nice.”", why:"It is stronger, but it is still vague and still telling."},
      {t:"“The staff was exceptionally pleasant, friendly and accommodating to us.”", why:"The words are fancier, but they are still labels. Nothing shows the kindness."},
      {t:"“Our server remembered our oat milk without being asked.”", ok:true, why:"It gives a concrete action that shows the kindness, so readers can decide for themselves."},
      {t:"“At the end of the day, the staff was great.”", why:"It adds a cliché to another label."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Check one real text for inclusive words", how:["Choose a text you will send or post: an invitation, a notice, a job ad or a group message.","Look for *he* or *man* used for anyone, greetings that leave people out, and traits that don’t matter.","Rewrite those parts. Don’t paste private or work-confidential text into online tools."]},
     {t:"Revise one more review", how:["Write a short review of something you used recently: a book, a tool, a park or an app.","Use the checklist from this lesson: precise, plain, fair, showing, inclusive.","Post it if you like, or just keep it."]},
     {t:"Reflect", how:["Which lesson of this unit changed my writing most?","Which habit will I use every week?","Where am I still unsure which word to use, and where can I check?"]}
   ], proof:"An inclusive job ad, a final café review compared with the starting version, and notes on the biggest change."},
   read:[
     {book:"bcs", where:"Chapter 2, “Language Can be an Obstacle to Communication”", note:"Includes how word choice can exclude or offend readers."},
     {book:"wfs", where:"Chapter 4, Section 4.3 “Word Choice”", note:"Review the whole section before your final revision."}
   ],
   sources:[
     {t:"APA Style: Bias-free language guidelines", url:"https://apastyle.apa.org/style-grammar-guidelines/bias-free-language"},
     {t:"APA Style: Singular “they”", url:"https://apastyle.apa.org/style-grammar-guidelines/grammar/singular-they"},
     {t:"APA Style: Disability", url:"https://apastyle.apa.org/style-grammar-guidelines/bias-free-language/disability"},
     {t:"APA Style: Age", url:"https://apastyle.apa.org/style-grammar-guidelines/bias-free-language/age"},
     {t:"National Center on Disability and Journalism: Disability Language Style Guide", url:"https://cronkite.asu.edu/ncdj/disability-language-style-guide"},
     {t:"US EEOC: Prohibited employment policies and practices (job advertisements)", url:"https://www.eeoc.gov/prohibited-employment-policiespractices"}
   ]
  }
  ],
  cpBank:[
   {id:"w1u3-cp01", lesson:"w1u3-l1", level:2, q:"A gym notice says: “The pool will be closed for a while.” Which revision is most precise?", options:[
     {t:"“The pool will be closed for some time.”", why:"It is still vague."},
     {t:"“The pool will be closed for an extended period.”", why:"It is more formal, but just as vague."},
     {t:"“From next month, the pool will be closed for a while for some work.”", why:"It is longer, but it still gives no dates: *a while* and *some work* stay vague."},
     {t:"“The pool will be closed from July 1 to July 14 for cleaning.”", ok:true, why:"Dates and a reason: members can plan."}
   ]},
   {id:"w1u3-cp02", lesson:"w1u3-l1", level:2, q:"Which sentence moves **down** the ladder from general to specific?", options:[
     {t:"“We bought a red kettle with a whistle.”", ok:true, why:"A specific object you can picture and hear."},
     {t:"“We bought a few useful things for the kitchen.”", why:"It is general: *things* could be anything."},
     {t:"“We bought an appliance.”", why:"It is still high on the ladder. Which appliance?"},
     {t:"“We made a purchase.”", why:"It is the most general of all."}
   ]},
   {id:"w1u3-cp03", lesson:"w1u3-l1", level:1, q:"Which verb gives the most exact picture of someone speaking quietly so others can’t hear?", options:[
     {t:"said", why:"It is general and gives no picture of the voice."},
     {t:"stated", why:"It is formal, but still general."},
     {t:"whispered", ok:true, why:"It shows the quiet voice in one word."},
     {t:"talked", why:"It is general: it says nothing about the voice."}
   ]},
   {id:"w1u3-cp04", lesson:"w1u3-l2", level:2, q:"Which version of this sentence uses plain words? “Prior to the commencement of works, residents are requested to vacate the premises.”", options:[
     {t:"“Before work begins, residents are requested to vacate the premises.”", why:"It is better, but *vacate the premises* is still formal."},
     {t:"“Prior to work, please vacate.”", why:"It is shorter, but *prior to* and *vacate* stay."},
     {t:"“Residents must exit the building prior to commencement.”", why:"The formal words are still there."},
     {t:"“Please leave the building before the work starts.”", ok:true, why:"Every word is short and common, and the meaning is the same."}
   ]},
   {id:"w1u3-cp05", lesson:"w1u3-l2", level:3, q:"Rahul writes a guide for new volunteers at a food bank. He must use the term “intake form,” because it is printed on the form. What should he do?", options:[
     {t:"Never mention the term, even though it is on the form", why:"Volunteers will see it on the form."},
     {t:"Use it without explaining, because it is printed on the form", why:"New volunteers may not know it."},
     {t:"Use the term and explain it the first time it appears", ok:true, why:"Define a needed term once, at first use: “the intake form (the sheet each visitor fills out).”"},
     {t:"Replace it with a friendlier name of his own, such as “the hello sheet”", why:"Volunteers won’t find that name on the real form."}
   ]},
   {id:"w1u3-cp06", lesson:"w1u3-l3", level:2, q:"Which word gives a **positive** connotation for someone who spends little money?", options:[
     {t:"stingy", why:"Negative: it sounds mean."},
     {t:"thrifty", ok:true, why:"It sounds wise and careful."},
     {t:"cheap", why:"It is usually negative about a person."},
     {t:"tight-fisted", why:"It is negative. It is an informal word for stingy."}
   ]},
   {id:"w1u3-cp07", lesson:"w1u3-l3", level:2, q:"A shop must tell customers that a sale has ended early. Which message has the best tone?", options:[
     {t:"“The sale is over. Deal with it. Check back some other time.”", why:"It is rude, and it gives no reason or real next step."},
     {t:"“Sorry, the sale ended early: we sold out. New stock arrives Monday.”", ok:true, why:"It gives clear news, one apology, a reason and a next step."},
     {t:"“Due to unforeseen circumstances, the promotional period has been concluded.”", why:"It is stiff, and it hides the reason."},
     {t:"“So, so sorry!!! We feel terrible!!! The sale ended early!!!”", why:"It has too many apologies, and no reason or next step."}
   ]},
   {id:"w1u3-cp08", lesson:"w1u3-l3", level:1, q:"In the minutes of a meeting, which reporting verb is neutral?", options:[
     {t:"explained", ok:true, why:"It reports the words without judging them."},
     {t:"admitted", why:"Suggests something bad."},
     {t:"boasted", why:"Suggests too much pride."},
     {t:"insisted", why:"Suggests that others disagreed."}
   ]},
   {id:"w1u3-cp09", lesson:"w1u3-l4", level:2, q:"Which review sentence **shows** that the service was slow?", options:[
     {t:"“The service was extremely slow, and we were very unhappy.”", why:"It uses labels, made stronger, but it still tells."},
     {t:"“The service was not fast.”", why:"It is still a label."},
     {t:"“We waited 35 minutes for two coffees.”", ok:true, why:"A number lets readers judge for themselves."},
     {t:"“Service: bad.”", why:"It is a label with no evidence."}
   ]},
   {id:"w1u3-cp10", lesson:"w1u3-l4", level:2, q:"Where is a fresh simile most useful?", options:[
     {t:"In the numbered steps for resetting a home router", why:"Steps must be literal."},
     {t:"In a fire safety notice", why:"Safety notices must be literal."},
     {t:"In a contract", why:"Contracts must be exact and literal."},
     {t:"In a travel essay about a market", ok:true, why:"Essays and descriptions are where images help readers see and feel."}
   ]},
   {id:"w1u3-cp11", lesson:"w1u3-l5", level:2, q:"Which sentence is inclusive **and** precise?", options:[
     {t:"“Nurses should check their patients’ charts every shift.”", ok:true, why:"It is plural and gender-neutral, with an exact time."},
     {t:"“Every nurse should check her patients’ charts at the start of each shift.”", why:"It is precise, but *her* assumes all nurses are women."},
     {t:"“Every nurse should check his or her charts sometimes.”", why:"Clumsy, and *sometimes* is vague."},
     {t:"“Nurses, male and female, should check charts.”", why:"Mentions gender for no reason, and it is vague."}
   ]},
   {id:"w1u3-cp12", lesson:"w1u3-l5", level:3, q:"Mateus writes a profile of a colleague who is autistic. He isn’t sure which words she prefers. What is the best step?", options:[
     {t:"Use the softest phrase he can find", why:"Soft phrases can be vague or patronizing."},
     {t:"Ask her how she describes herself, and use her words", ok:true, why:"Use the words people use for themselves."},
     {t:"Leave her out of the article", why:"Excluding her isn’t inclusive."},
     {t:"Choose whichever form he hears most often in the news", why:"Her own preference matters more."}
   ]}
  ],
  codex:[
   {id:"precise-concrete-words", title:"Precise and concrete words", aka:["vague words","specific words","concrete and abstract","strong verbs","word choice"], tags:["writing","word choice","clarity"],
    summary:"How to replace vague and abstract words with words a reader can picture, count or check, and when vague words are fine.",
    levels:{
     starter:[
      "A **vague word** gives only a general idea, so the reader has to guess: *good, nice, thing, stuff, soon, a lot*. A **precise** word narrows the meaning: *Thursday at noon* instead of *soon*, *$5.50* instead of *expensive*.",
      "A **concrete** word names something you can see, hear, touch, taste, smell or count: *a red bicycle, three missed calls*. An **abstract** word names an idea or quality: *safety, quality, support*. Abstract words state ideas; concrete words make them real.",
      {key:"If a word matters, ask: can the reader picture it, count it or check it?"}
     ],
     builder:[
      "Think of a ladder from general to specific: *food*, then *fruit*, then *an apple*, then *a green apple with a bruise*. Good writing moves up the ladder to state an idea and down to give an example: “Waiting times fell. The average wait at the front desk fell from 14 minutes to 6.”",
      "Strong verbs and exact nouns often replace piles of adjectives and adverbs. *Crept* can replace *walked slowly and quietly*, and *exhausted* can replace *very tired*. Choose the word that is true, not the most colorful: *strolled* and *crept* are both slow, but different.",
      "Precise is not the same as rare. *Perambulated* is not more precise than *walked*. Choose words your reader knows."
     ],
     pro:[
      "Vague words have real uses. In speech, *kind of* and *or something* are normal politeness. In writing, “a few minutes” is honest when nobody knows the exact time. The test is whether the reader **needs** the detail.",
      "The advice “never use adverbs” is too strong. Keep an adverb when no single verb carries its meaning, as in “Take one tablet daily.” Cut it when it repeats the verb, as in “shouted loudly.”",
      "Precise writing is sometimes longer than vague writing, because it adds facts the reader needs. Cut empty words, not useful facts."
     ]
    },
    related:["plain-words-jargon-cliches","showing-telling-figurative"],
    read:[{book:"wfs", where:"Chapter 4, Section 4.3 “Word Choice”"}],
    sources:[{t:"Writing for Success, Section 4.3 “Word Choice” (University of Minnesota, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/writingforsuccess/"}],
    checked:"2026-12"},
   {id:"plain-words-jargon-cliches", title:"Plain words, jargon and clichés", aka:["plain language words","technical terms","buzzwords","stock phrases","idioms in writing"], tags:["writing","plain language","word choice"],
    summary:"Choosing short, common words; deciding whether to use, swap, define or skip a technical term; and replacing clichés with facts.",
    levels:{
     starter:[
      "**Plain words** are words your reader understands the first time: *use, buy, help, start, about*. The US Federal Plain Language Guidelines say “Use short, simple words” (Section III.a.3.i). The UK government’s style guide gives swaps such as *buy* for *purchase* and *help* for *assist*.",
      "**Jargon** is the special vocabulary of a group. It is fine among insiders and a problem for outsiders. A **cliché** is a phrase used so often that it no longer makes readers think: *at the end of the day, think outside the box*.",
      {key:"Use the short word if it means the same. Replace a cliché with a fact."}
     ],
     builder:[
      "For each technical term, ask whether this reader knows it. If yes, use it. If no and the reader needs the idea, **swap** it for an everyday word or **define** it the first time, in plain words. If the reader doesn’t need the idea, **skip** it. Spell out short forms the first time: “the World Health Organization (WHO).”",
      "Stock phrases often come in clusters, and most have a short replacement: *to* for *in order to*, *because* for *due to the fact that*, *before* for *prior to*, and “please ask if you have questions” for *please do not hesitate to contact me*. **Buzzwords** such as *synergy* and *best-in-class* sound important but say little; replace them with what actually happens.",
      "Keep conventions that do a job, such as *Thank you for your help* and *Best regards*. Avoid idioms such as *ballpark figure* when readers may have learned English as a second language or may use translation tools."
     ],
     pro:[
      "Evidence: in a 2006 study in *Applied Cognitive Psychology*, Daniel Oppenheimer found that readers judged writers who used needless long words as less intelligent. In a 2020 study, Hillary Shulman and colleagues reported that scientific jargon made readers feel less able to understand a topic and less interested in it, even when terms were defined. Swap first; define when you must.",
      "The longer word is right when its meaning differs: *component* is not always *part*, and *purchase* can be a defined term in a contract. The test is meaning, not length.",
      "George Orwell’s 1946 essay “Politics and the English Language” advised against figures of speech you are used to seeing in print, and also told writers to break his rules rather than write something clumsy or ugly. Treat cliché advice as a guide, not a law."
     ]
    },
    related:["precise-concrete-words","tone-register-connotation-writing"],
    read:[{book:"fplg", where:"Section III.a.3 “Other word issues”"},{book:"dgpl", where:"Principles of plain language: “Avoid jargon”"}],
    sources:[{t:"Digital.gov: Avoid jargon (2025)", url:"https://digital.gov/guides/plain-language/principles/avoid-jargon"},{t:"GOV.UK: Use clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"}],
    checked:"2026-12"},
   {id:"tone-register-connotation-writing", title:"Tone, register and connotation in writing", aka:["tone of voice","formality","loaded words","reporting verbs","bad news messages"], tags:["writing","tone","word choice"],
    summary:"How word choice sets the tone and formality of a text, how connotation adds feeling, and how to write firm, polite and kind messages.",
    levels:{
     starter:[
      "**Tone** is the attitude a text shows: friendly, cold, patient, annoyed. **Register** is how formal it is: informal, neutral or formal. **Connotation** is the feeling a word carries beyond its core meaning: *thrifty*, *careful with money* and *stingy* describe the same behavior with different feelings.",
      "**Neutral** register is the safe default for people you don’t know well: polite and clear, without being stiff.",
      {key:"The same facts in different words get a different reaction. Choose the words for the reader."}
     ],
     builder:[
      "More formal is not more polite. Very formal wording can sound cold or angry. Contractions are fine in most writing; the Federal Plain Language Guidelines say “Use contractions when appropriate” (III.a.1.v).",
      "A **loaded word** carries a strong judgment. Reporting verbs are a common example: *said* and *explained* are neutral; *claimed* adds doubt, *admitted* suggests guilt and *insisted* suggests disagreement. Use neutral verbs in minutes, summaries and reports.",
      "For complaints, firmness comes from exact facts and a clear request, not from angry words."
     ],
     pro:[
      "Bad news works best in this order: the news, said clearly; one short reason; what the reader can do now; a polite close. Apologize once, near the start.",
      "A **euphemism** can be kind (“passed away”) or can hide what readers need (“workforce adjustment” for job losses). Ask whether the reader still understands exactly what happened.",
      "Register expectations vary between cultures and workplaces. Start neutral and polite, then match the level of the reply. Connotation also varies by reader and context, so test important wording on a reader from your audience."
     ]
    },
    related:["register-and-connotation","plain-words-jargon-cliches"],
    read:[{book:"bcs", where:"Chapter 4, “Style in Written Communication”"},{book:"govukw", where:"Writing guidelines: “Use the right tone”"}],
    sources:[{t:"GOV.UK: Use the right tone", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/right-tone/"}],
    checked:"2026-12"},
   {id:"showing-telling-figurative", title:"Showing, telling and figures of speech", aka:["show don’t tell","simile","metaphor","personification","mixed metaphor","dead metaphor"], tags:["writing","creative writing","word choice"],
    summary:"When to name a quality and when to show it with evidence, and how to use similes and metaphors that help readers.",
    levels:{
     starter:[
      "**Telling** names a quality or feeling: “Ana was nervous.” **Showing** gives the details that let readers work it out: “Ana read the first line three times and checked the clock again.”",
      "A **simile** compares with *like* or *as* (“as quiet as a library”). A **metaphor** says one thing is another (“the waiting room was a library”). **Personification** gives human actions to a thing (“the printer groaned”).",
      {key:"Show the moments that matter. Tell the rest quickly."}
     ],
     builder:[
      "“Show, don’t tell” is too strong as a rule. Telling moves a story fast (“Three weeks passed”) and gives the point quickly in practical writing. The best texts often tell and show together: a point, then evidence.",
      "In practical writing, showing means evidence: “I trained four new staff members” instead of “I am a team player”; “we waited 35 minutes” instead of “service was slow.”",
      "A famous line about the moon and broken glass is often credited to Chekhov, but those words don’t appear in his writing. The idea seems to come from an 1886 letter to his brother."
     ],
     pro:[
      "Fresh figures surprise and fit the meaning. Clichéd figures (*busy as a bee*) make no picture. **Dead metaphors** (*the foot of a hill, a bottleneck*) are normal words now. **Mixed metaphors** join images that clash (“a ticking bomb that will sink the ship”).",
      "George Lakoff and Mark Johnson’s *Metaphors We Live By* (1980) showed how much everyday language depends on metaphor, such as talking about time as money (*spend, save, waste* time). Everyday images differ between languages, so figures may not survive translation.",
      "Keep figures out of texts that must be read literally: instructions, safety notices, forms and contracts."
     ]
    },
    related:["precise-concrete-words","story-detail-dialogue"],
    read:[{book:"ecw", where:"Fiction, Chapter 4 “Showing and Telling”"},{book:"ecw", where:"Creative Nonfiction, Chapter 6 “Figurative Language”"}],
    sources:[{t:"Elements of Creative Writing, Fiction Chapter 4 “Showing and Telling”", url:"https://manifold.open.umn.edu/read/fiction-chapter-4-2nd"},{t:"Quote Investigator: “Show me the glint of light on broken glass”", url:"https://quoteinvestigator.com/2013/07/30/moon-glint/"}],
    checked:"2026-12"},
   {id:"inclusive-language-writing", title:"Inclusive language in writing", aka:["bias-free language","gender-neutral language","person-first language","identity-first language"], tags:["writing","inclusion","word choice"],
    summary:"Habits for wording that doesn’t leave out, label or talk down to people, while staying clear and precise.",
    levels:{
     starter:[
      "**Inclusive language** is wording that doesn’t leave out, label or talk down to groups of people. It is often just more precise: “Dear Sir” is inaccurate if the reader is a woman.",
      "Four habits cover most cases: mention a trait only when it matters; describe people, not categories; use the words people use for themselves; when unsure, ask or check a respected guide.",
      {key:"Inclusive language is accurate language about people."}
     ],
     builder:[
      "Use gender-neutral words for jobs and groups: *chair, police officer, firefighter, flight attendant, staff, people*. For a person whose gender is unknown or doesn’t matter, use singular *they*, a plural or *you*. The APA *Publication Manual* (7th edition) endorses singular *they*.",
      "Avoid phrases that add pity or blame: *uses a wheelchair*, not *confined to a wheelchair*; *has asthma*, not *suffers from asthma*. Many style guides prefer *older adults* to *the elderly*.",
      "In job ads, name the real skill (*excellent written English*) instead of a trait such as *native speaker*."
     ],
     pro:[
      "Person-first (*a person with diabetes*) and identity-first (*a Deaf person, autistic adults*) language are both used. Many Deaf and autistic people prefer identity-first; many people with medical conditions prefer person-first. The APA guidance treats both as acceptable and asks writers to follow the group’s or person’s preference.",
      "Don’t overcorrect into vagueness. Euphemisms such as *differently abled* can sound patronizing, and mentioning a trait to seem inclusive (“our female engineer”) draws attention to it for no reason.",
      "Preferences change and differ between countries and communities. No list is final; the habits are what last."
     ]
    },
    related:["singular-they-history","tone-register-connotation-writing"],
    read:[{book:"bcs", where:"Chapter 2, “Language Can be an Obstacle to Communication”"}],
    sources:[{t:"APA Style: Bias-free language guidelines", url:"https://apastyle.apa.org/style-grammar-guidelines/bias-free-language"},{t:"APA Style: Disability", url:"https://apastyle.apa.org/style-grammar-guidelines/bias-free-language/disability"},{t:"National Center on Disability and Journalism: Disability Language Style Guide", url:"https://cronkite.asu.edu/ncdj/disability-language-style-guide"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"precise-language", term:"Precise language", def:"Words that narrow the meaning so the reader doesn’t have to guess, such as *Thursday at noon* instead of *soon*.", codex:"precise-concrete-words"},
   {id:"vague-word", term:"Vague word", def:"A word that gives only a general idea, such as *good, nice, thing, soon* or *a lot*. It is a problem when the reader needs the detail.", codex:"precise-concrete-words"},
   {id:"concrete-word", term:"Concrete word", def:"A word for something you can see, hear, touch, taste, smell or count, such as *a cracked cup* or *three missed calls*.", codex:"precise-concrete-words"},
   {id:"abstract-word", term:"Abstract word", def:"A word for an idea, quality or feeling, such as *safety, quality* or *support*. It usually needs a concrete example.", codex:"precise-concrete-words"},
   {id:"strong-verb", term:"Strong verb", def:"A verb that shows the exact action, such as *crept* or *snapped*, instead of a general verb plus adverbs.", codex:"precise-concrete-words"},
   {id:"plain-words", term:"Plain words", def:"Short, common words that the reader understands the first time, such as *use, buy, help* and *about*.", codex:"plain-words-jargon-cliches"},
   {id:"buzzword", term:"Buzzword", def:"A fashionable word that sounds important but says little, such as *synergy* or *game-changer*.", codex:"plain-words-jargon-cliches"},
   {id:"cliche", term:"Cliché", def:"A phrase used so often that it no longer makes readers see or think anything new, such as *at the end of the day*.", codex:"plain-words-jargon-cliches"},
   {id:"writing-tone", term:"Tone (in writing)", def:"The attitude that a text shows toward its reader and topic, such as friendly, cold, patient or annoyed.", codex:"tone-register-connotation-writing"},
   {id:"loaded-word", term:"Loaded word", def:"A word that carries a strong judgment, such as *claimed* or *boasted* instead of *said*.", codex:"tone-register-connotation-writing"},
   {id:"showing-and-telling", term:"Showing and telling", def:"Telling names a quality or feeling; showing gives the details or evidence that let readers work it out.", codex:"showing-telling-figurative"},
   {id:"figurative-language", term:"Figurative language", def:"Language that describes one thing in terms of another, such as similes, metaphors and personification.", codex:"showing-telling-figurative"},
   {id:"simile", term:"Simile", def:"A comparison that uses *like* or *as*: “as quiet as a library.”", codex:"showing-telling-figurative"},
   {id:"metaphor", term:"Metaphor", def:"A figure of speech that says one thing is another, without *like* or *as*: “The inbox was a swamp.”", codex:"showing-telling-figurative"},
   {id:"personification", term:"Personification", def:"Giving human actions or feelings to a thing: “The old printer groaned.”", codex:"showing-telling-figurative"},
   {id:"dead-metaphor", term:"Dead metaphor", def:"A metaphor used so long that nobody sees the picture any more, such as *the foot of a hill*.", codex:"showing-telling-figurative"},
   {id:"mixed-metaphor", term:"Mixed metaphor", def:"Two images joined in one phrase that don’t fit together: “We’ll cross that bridge when it rains.”", codex:"showing-telling-figurative"},
   {id:"inclusive-language", term:"Inclusive language", def:"Wording that doesn’t leave out, label or talk down to groups of people.", codex:"inclusive-language-writing"},
   {id:"gender-neutral-term", term:"Gender-neutral term", def:"A word for a job or group that doesn’t assume a gender, such as *chair, firefighter* or *flight attendant*.", codex:"inclusive-language-writing"},
   {id:"person-first-language", term:"Person-first language", def:"Wording that puts the person before a condition: *a person with diabetes*.", codex:"inclusive-language-writing"},
   {id:"identity-first-language", term:"Identity-first language", def:"Wording that puts an identity first: *a Deaf person, autistic adults*. Many communities prefer it.", codex:"inclusive-language-writing"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"w1u3-q01", lesson:"w1u3-l1", level:1, q:"What makes a word **precise**?", options:[
     {t:"It is long and formal", why:"Length and formality don’t narrow the meaning."},
     {t:"It narrows the meaning", ok:true, why:"Precise words leave less to guess."},
     {t:"It is a rare word that few people know", why:"Rare words often make readers stop, not understand."},
     {t:"It expresses strong feelings", why:"Strong feelings can still be vague: “It was amazing.”"}
   ]},
   {id:"w1u3-q02", lesson:"w1u3-l1", level:1, q:"Which word is **concrete**?", options:[
     {t:"loyalty", why:"An idea: you can’t see or touch it."},
     {t:"progress", why:"An idea about change over time."},
     {t:"a wet umbrella", ok:true, why:"You can see and touch it."},
     {t:"convenience", why:"It names a quality, not a thing."}
   ]},
   {id:"w1u3-q03", lesson:"w1u3-l1", level:2, q:"Bilal’s message says: “The package will arrive soon.” What would make it most useful to the reader?", options:[
     {t:"“The package will arrive very soon.”", why:"*Very* doesn’t add a time."},
     {t:"“The package will be arriving at your address in the near future.”", why:"It is longer, but just as vague."},
     {t:"“Good news: your package is on its way!”", why:"It is friendly, but it still gives no time."},
     {t:"“The package will arrive on Wednesday between 2 and 5 p.m.”", ok:true, why:"A day and a time window let the reader plan."}
   ]},
   {id:"w1u3-q04", lesson:"w1u3-l1", level:2, q:"A hotel website says: “We offer a high level of comfort.” Which addition shows what *comfort* means here?", options:[
     {t:"“Every room has blackout curtains and a quiet air conditioner.”", ok:true, why:"Concrete details support the abstract word."},
     {t:"“Our comfort is truly second to none.”", why:"A cliché that adds no detail."},
     {t:"“Our guests always tell us that they feel very comfortable here.”", why:"It is still abstract, and *always* is hard to believe."},
     {t:"“Comfort is our top priority.”", why:"This is another abstract statement."}
   ]},
   {id:"w1u3-q05", lesson:"w1u3-l1", level:1, q:"Which single word best replaces “walked in a slow, relaxed way, for pleasure”?", options:[
     {t:"marched", why:"*Marched* is firm and regular, like soldiers."},
     {t:"rushed", why:"*Rushed* means the opposite: moving fast."},
     {t:"limped", why:"*Limped* means walking with an injury."},
     {t:"strolled", ok:true, why:"*Strolled* means walking slowly and calmly, for pleasure."}
   ]},
   {id:"w1u3-q06", lesson:"w1u3-l1", level:3, q:"Lucía’s report says only: “Customer satisfaction improved this year.” Her manager asks for more. What should she add?", options:[
     {t:"A fact, such as complaints falling from 40 to 12 a month", ok:true, why:"A number shows what *improved* means."},
     {t:"Stronger words: “dramatically improved”", why:"It is stronger, but it still gives no evidence."},
     {t:"A longer sentence with more abstract words", why:"Abstract words make it harder to picture."},
     {t:"Nothing: abstract words are clearer and more professional in reports", why:"Reports need the idea and the evidence."}
   ]},
   {id:"w1u3-q07", lesson:"w1u3-l1", level:2, q:"When is a vague word such as “a few minutes” acceptable?", options:[
     {t:"Never: good writing must always give exact numbers and times", why:"That rule is too strong."},
     {t:"Only in formal writing", why:"Formality has nothing to do with it."},
     {t:"When the detail doesn’t matter, or nobody knows it", ok:true, why:"The problem is vagueness where the reader needs the detail."},
     {t:"Whenever the writer is in a hurry", why:"Hurry is not a reason the reader cares about."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"w1u3-q08", lesson:"w1u3-l2", level:1, q:"Which is the plain swap for “approximately”?", options:[
     {t:"about", ok:true, why:"It has the same meaning, and it is short and common."},
     {t:"roughly speaking", why:"It is longer, not plainer."},
     {t:"in the region of", why:"It is a stock phrase, not a plain swap."},
     {t:"exactly", why:"It means the opposite."}
   ]},
   {id:"w1u3-q09", lesson:"w1u3-l2", level:2, q:"When should a writer keep a longer word instead of a plain one?", options:[
     {t:"When it sounds more professional", why:"Sounding professional isn’t a reason by itself; plain words can be professional."},
     {t:"When the text is a formal letter", why:"Plain words work in formal writing too: *before*, not *prior to*."},
     {t:"When it means something different and more exact", ok:true, why:"The test is meaning, not length."},
     {t:"Whenever the text is longer than one or two pages", why:"Length of the text doesn’t change word choice."}
   ]},
   {id:"w1u3-q10", lesson:"w1u3-l2", level:2, q:"A clinic leaflet for patients says “Avoid NSAIDs.” What is the best fix?", options:[
     {t:"Keep it: patients can search the internet", why:"The leaflet should be clear on its own."},
     {t:"Write “Avoid painkillers such as ibuprofen and aspirin (called NSAIDs).”", ok:true, why:"It swaps in everyday words and defines the term the patient may see again."},
     {t:"Write it in bold so patients notice it", why:"Bold doesn’t explain the term."},
     {t:"Remove the warning, because a short leaflet with fewer details is easier to read", why:"The warning matters for safety."}
   ]},
   {id:"w1u3-q11", lesson:"w1u3-l2", level:1, q:"What is a **buzzword**?", options:[
     {t:"A technical term that experts in a field share", why:"That is jargon, which can be useful among insiders."},
     {t:"A word that imitates a sound", why:"Words like *buzz* and *hiss* are a different idea."},
     {t:"A polite phrase such as *Best regards*", why:"That is a convention."},
     {t:"A fashionable word that says little", ok:true, why:"Examples are *synergy* and *game-changer*."}
   ]},
   {id:"w1u3-q12", lesson:"w1u3-l2", level:2, q:"A newsletter says: “Dev went above and beyond for the fundraiser.” What is the best revision?", options:[
     {t:"“Dev went the extra mile for the fundraiser.”", why:"It swaps one cliché for another."},
     {t:"“Dev was amazing at the fundraiser.”", why:"It gives a label without evidence."},
     {t:"“Dev baked 120 cupcakes and ran the ticket table all day.”", ok:true, why:"Facts replace the cliché."},
     {t:"“Dev truly and genuinely went above and beyond for everyone at the fundraiser.”", why:"Intensifiers don’t fix a cliché."}
   ]},
   {id:"w1u3-q13", lesson:"w1u3-l2", level:3, q:"A study found that readers felt less able to understand science texts full of jargon, even when the terms were defined. What does this suggest for writers?", options:[
     {t:"Defining terms is useless, so never define them", why:"Definitions still help when a term is needed."},
     {t:"Jargon is fine as long as there is a glossary at the end", why:"The study suggests a glossary is not enough on its own."},
     {t:"Swap jargon when you can; define what readers need", ok:true, why:"Swap first; define when you must."},
     {t:"Write only for experts", why:"That leaves out most readers."}
   ]},
   {id:"w1u3-q14", lesson:"w1u3-l2", level:2, q:"Why can idioms such as “ballpark figure” cause problems in international emails?", options:[
     {t:"They are grammatically wrong in formal English", why:"They are correct English."},
     {t:"They are too formal for an email to partners", why:"Many idioms are informal."},
     {t:"They are always offensive to readers abroad", why:"Most idioms aren’t offensive, just unclear to some readers."},
     {t:"They may be taken literally", ok:true, why:"An idiom’s meaning isn’t the sum of its words."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"w1u3-q15", lesson:"w1u3-l3", level:1, q:"What is **tone** in writing?", options:[
     {t:"The attitude the words show to the reader and topic", ok:true, why:"A tone can be friendly, cold, patient or annoyed, for example."},
     {t:"The number of words in each sentence of the text", why:"That is sentence length."},
     {t:"The typeface, size and color of the text on the page", why:"That is typography."},
     {t:"The grammar rules that a text follows or breaks", why:"Correct grammar can still have a cold tone."}
   ]},
   {id:"w1u3-q16", lesson:"w1u3-l3", level:2, q:"Which register is the safe default for an email to a colleague you have never met?", options:[
     {t:"Informal, with jokes to build a friendship", why:"Jokes can misfire with a stranger."},
     {t:"Very formal, like a legal letter", why:"It can sound cold or distant."},
     {t:"Neutral: polite, clear and friendly", ok:true, why:"Start neutral, then match the other person’s level."},
     {t:"Any register, because colleagues don’t notice", why:"Readers react to register."}
   ]},
   {id:"w1u3-q17", lesson:"w1u3-l3", level:2, q:"Which pair of words has the same denotation but different connotations?", options:[
     {t:"*brave* and *afraid*", why:"They have opposite meanings, so the difference is more than a feeling."},
     {t:"*confident* and *arrogant*", ok:true, why:"Both describe strong belief in yourself; one sounds good, one bad."},
     {t:"*borrow* and *lend*", why:"Different actions: one person takes, the other gives."},
     {t:"*early* and *late*", why:"They have different meanings about time."}
   ]},
   {id:"w1u3-q18", lesson:"w1u3-l3", level:2, q:"In a news report, “The minister **claimed** the roads were safe” suggests what?", options:[
     {t:"Nothing: *claimed* is the same as *said*", why:"*Claimed* adds doubt."},
     {t:"That the minister was joking", why:"Nothing suggests a joke."},
     {t:"That the reporter agrees", why:"It suggests the opposite."},
     {t:"That the statement may not be true", ok:true, why:"*Claimed* is a loaded reporting verb."}
   ]},
   {id:"w1u3-q19", lesson:"w1u3-l3", level:3, q:"Sofia’s landlord hasn’t fixed a leak for three weeks. Which email is most likely to get a repair?", options:[
     {t:"“Your so-called maintenance is useless. Fix it now!”", why:"Insults make the reader defensive."},
     {t:"“The leak under the kitchen sink, reported on May 2, is still there. Could someone repair it by Friday?”", ok:true, why:"It gives exact facts and a clear request, so it is firm and polite."},
     {t:"“So sorry to bother you again, I know you are very busy, but maybe if it’s possible, could someone look at it?”", why:"It has too many apologies, no facts and no date."},
     {t:"“It is hereby requested that attention be given to the matter of the leak.”", why:"It is stiff, and it gives no date."}
   ]},
   {id:"w1u3-q20", lesson:"w1u3-l3", level:2, q:"Which euphemism **hides** information that readers need?", options:[
     {t:"“Our old cat was put to sleep last week.”", why:"It is gentle, and readers know what happened."},
     {t:"“He is between jobs at the moment.”", why:"It is gentle, and readers still understand that he has no job now."},
     {t:"“The shop had a year of negative growth.”", ok:true, why:"It hides the plain fact: sales fell."},
     {t:"“She is expecting a baby.”", why:"It is gentle and clear."}
   ]},
   {id:"w1u3-q21", lesson:"w1u3-l3", level:1, q:"According to the Federal Plain Language Guidelines, what is true of contractions such as *don’t*?", options:[
     {t:"Use them when appropriate", ok:true, why:"That is the guideline’s heading (III.a.1.v)."},
     {t:"Never use them in any writing", why:"The guidelines don’t say that."},
     {t:"Use them only in legal documents", why:"Legal documents are where they are least used."},
     {t:"They are always informal slang", why:"They are standard English."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"w1u3-q22", lesson:"w1u3-l4", level:1, q:"Which sentence **shows** instead of tells?", options:[
     {t:"“The baby was tired.”", why:"It names the state."},
     {t:"“The baby was very, very tired.”", why:"It is stronger, but it still tells."},
     {t:"“Everyone in the room could tell the baby was very tired.”", why:"It is still a label, only from other people."},
     {t:"“The baby rubbed his eyes and dropped his spoon.”", ok:true, why:"Actions let the reader see the tiredness."}
   ]},
   {id:"w1u3-q23", lesson:"w1u3-l4", level:2, q:"Why is “Show, don’t tell” too strong as a rule?", options:[
     {t:"Because showing is always confusing", why:"Showing is often clearer and stronger."},
     {t:"Because readers usually prefer clear labels to details", why:"Readers often believe evidence more than labels."},
     {t:"Because only poems should show", why:"Reports and letters can show with evidence too."},
     {t:"Because telling is quicker, and texts need both", ok:true, why:"Both have jobs: tell to move fast, show what matters."}
   ]},
   {id:"w1u3-q24", lesson:"w1u3-l4", level:1, q:"“The city at night was a jewelry box.” What figure of speech is this?", options:[
     {t:"Metaphor", ok:true, why:"It says the city **is** a jewelry box, without *like* or *as*."},
     {t:"Simile", why:"A simile uses *like* or *as*."},
     {t:"Personification", why:"Nothing is given human actions."},
     {t:"Dead metaphor", why:"This image is still alive: readers picture it."}
   ]},
   {id:"w1u3-q25", lesson:"w1u3-l4", level:2, q:"Which is a **dead metaphor** that writers can use freely?", options:[
     {t:"“Her smile was a sunrise.”", why:"It is a living metaphor: readers see the picture."},
     {t:"“the leg of the table”", ok:true, why:"Nobody pictures a real leg. It is a normal phrase now."},
     {t:"“as busy as a bee”", why:"It is a clichéd simile, not a dead metaphor."},
     {t:"“The engine coughed.”", why:"It is personification, and it is still alive."}
   ]},
   {id:"w1u3-q26", lesson:"w1u3-l4", level:3, q:"Chloe writes the instructions for a new coffee machine: “Treat the steam wand like a sleeping dragon.” What should she do?", options:[
     {t:"Keep it: it is vivid and memorable", why:"Vivid, but readers don’t know what to do."},
     {t:"Add a second image, such as a storm, so the meaning of the first one is clearer", why:"That may create a mixed metaphor."},
     {t:"Use literal words: “The steam wand gets very hot. Don’t touch it.”", ok:true, why:"Instructions must say exactly what to do."},
     {t:"Change it to a simile with *as*", why:"It is still figurative and still unclear."}
   ]},
   {id:"w1u3-q27", lesson:"w1u3-l4", level:2, q:"Which cover-letter sentence gives **evidence** instead of a label?", options:[
     {t:"“I am a creative problem-solver.”", why:"It is only a label."},
     {t:"“I have excellent communication skills.”", why:"It is only a label."},
     {t:"“I am passionate about customer service and always put the customer first.”", why:"It states a feeling, not evidence."},
     {t:"“I wrote the shop’s new returns guide, which cut return questions by half.”", ok:true, why:"It names a real task with a result."}
   ]},
   {id:"w1u3-q28", lesson:"w1u3-l4", level:2, q:"“We’ll cross that bridge when it rains.” What is the problem?", options:[
     {t:"It is a simile", why:"There is no *like* or *as*."},
     {t:"It mixes two images that don’t fit together", ok:true, why:"It joins a bridge to cross and rain to wait for, so it is a mixed metaphor."},
     {t:"It is too literal", why:"It is figurative."},
     {t:"It is a dead metaphor, so readers won’t notice it", why:"Readers notice both images, and they clash."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"w1u3-q29", lesson:"w1u3-l5", level:1, q:"What is **inclusive language**?", options:[
     {t:"A list of words that are banned in all public writing", why:"It is a set of habits, not a banned list."},
     {t:"Writing that mentions everyone’s background in every text", why:"Mention traits only when they matter."},
     {t:"Writing that uses only soft, gentle words", why:"Plain, respectful words are usually better than soft, vague ones."},
     {t:"Wording that doesn’t leave out or talk down to people", ok:true, why:"It is often just more precise language."}
   ]},
   {id:"w1u3-q30", lesson:"w1u3-l5", level:2, q:"A form says: “Each member should update his address.” Which revision is clear and inclusive?", options:[
     {t:"“Each member should update his/her address.”", why:"Clumsy, and it still leaves out some members."},
     {t:"“Each member should update one’s address.”", why:"It is stiff and unusual in modern English."},
     {t:"“Each man should update his address.”", why:"It excludes everyone who isn’t a man."},
     {t:"“Please update your address.”", ok:true, why:"Speaking to the reader as *you* is clear and includes everyone."}
   ]},
   {id:"w1u3-q31", lesson:"w1u3-l5", level:2, q:"Which phrase is **neutral**?", options:[
     {t:"“a victim of a stroke”", why:"*Victim* adds pity."},
     {t:"“suffers from epilepsy”", why:"*Suffers* assumes how the person feels."},
     {t:"“uses a hearing aid”", ok:true, why:"It states a plain fact."},
     {t:"“confined to bed”", why:"*Confined* adds pity."}
   ]},
   {id:"w1u3-q32", lesson:"w1u3-l5", level:1, q:"Which is an example of **identity-first** language?", options:[
     {t:"“a person with a visual impairment”", why:"Person-first: the person comes first."},
     {t:"“people living with diabetes”", why:"This is person-first language."},
     {t:"“a teacher who has hearing loss”", why:"This is person-first language."},
     {t:"“a Deaf teacher”", ok:true, why:"The identity comes first, as many Deaf people prefer."}
   ]},
   {id:"w1u3-q33", lesson:"w1u3-l5", level:3, q:"A job ad asks for a “native English speaker.” The job is answering customer emails. What is the best fix?", options:[
     {t:"Replace it with the real skill: “excellent written English”", ok:true, why:"It names what the job needs and doesn’t exclude good writers who learned English later."},
     {t:"Keep it, because it is the usual phrase", why:"Usual isn’t the same as precise or fair."},
     {t:"Replace it with “English speakers from the US, UK or Canada only”", why:"Still excludes people for where they come from, not for their skill."},
     {t:"Remove all language requirements", why:"The job does need good written English."}
   ]},
   {id:"w1u3-q34", lesson:"w1u3-l5", level:2, q:"Why might “differently abled” be a weak choice?", options:[
     {t:"It is grammatically wrong", why:"It is grammatical."},
     {t:"It is too precise", why:"The problem is the opposite."},
     {t:"Many disabled people find it vague or patronizing", ok:true, why:"Plain and respectful is usually better than soft and vague."},
     {t:"It is a medical term that only doctors and nurses should use", why:"It isn’t a medical term."}
   ]},
   {id:"w1u3-q35", lesson:"w1u3-l5", level:2, q:"You compare your first and final café reviews. Which note shows the most learning?", options:[
     {t:"“My second one is better, because it is longer and uses more interesting words.”", why:"Length and fancy words aren’t the same as better choices, and it names no real change."},
     {t:"“I replaced ‘the food was nice’ with the dish, its price and what made it good.”", ok:true, why:"It names a change and the reason for it."},
     {t:"“My second one is longer.”", why:"Length alone isn’t a sign of quality."},
     {t:"“I spent more time on it.”", why:"Time isn’t the same as better choices."}
   ]}
  ]
});

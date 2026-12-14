/* Writing Craft (w1) · Unit 6 · Revising and editing */
ICA.addUnit({
  id:"w1u6", track:"w1", n:6, title:"Revising and editing", icon:"✂️",
  blurb:"Most good writing is rewritten. In this unit you learn to read your own draft as a stranger would, and to revise the whole before you polish the parts. You cut words that do no work, proofread in passes, ask for and use feedback, and use writing tools and AI assistants honestly. You start and end by revising the same short request, so you can see what changed.",
  goals:[
    "Revise a draft with five questions, from purpose down to paragraphs, before you edit",
    "Cut filler, repeats and whole parts that do no work, without cutting what the reader needs",
    "Read aloud and proofread in passes, and keep your own editing checklist",
    "Ask for useful feedback, give it kindly and exactly, and decide what to do with each comment",
    "Use checkers and AI assistants as helpers: check what they change, protect private text, and follow the rules on saying how you used them"
  ],
  read:[
    {book:"wordcrw", where:"“Revising”: “Higher Order Concerns” and “Lower Order Concerns”", note:"Short, friendly chapters on revising the big things first, with reverse outlining and feedback."},
    {book:"bcs", where:"Chapter 7, “Revising and Presenting Your Writing”", note:"Revision, style, evaluating other people’s work and proofreading, with workplace examples."},
    {book:"twe2", where:"Section 3.5 “Revision Strategies”", note:"Practical strategies for revising technical and workplace documents."}
  ],
  sources:[
    {t:"The Word on College Reading and Writing: Higher Order Concerns", url:"https://openoregon.pressbooks.pub/wrd/chapter/higher-order-concerns/"},
    {t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/wp-content/uploads/2025/12/FederalPLGuidelines.pdf"},
    {t:"APA Style: How to cite generative AI references (September 9, 2025)", url:"https://apastyle.apa.org/blog/cite-generative-ai-references"},
    {t:"MLA Style Center: Citing generative AI (updated and revised, August 13, 2025)", url:"https://style.mla.org/citing-generative-ai-updated-revised/"}
  ],
  checkpoint:[ "w1u6-q04","w1u6-q10","w1u6-q17","w1u6-q24","w1u6-q31","w1u6-q39" ],
  lessons:[
  {
    id:"w1u6-l1", title:"Revise first: the big questions", minutes:75,
    goals:["Revise a short request as a starting piece to compare with later","Tell revising, editing and proofreading apart, and do them in that order","Read your own draft with fresh eyes","Use five revision questions and a revision plan","Match the amount of revision to the stakes"],
    hook:{q:"Arjun has 20 minutes before he sends a two-page proposal to his manager. What should he check first?", options:["Every word, with the spell-checker","That all the headings use the same font","That the main request is clear and near the top"], answer:2,
      reveal:"**That the main request is clear and near the top.** A proposal with one typo and a clear request can still get a yes. A proposal with perfect spelling and a request hidden on page two may not. Writers who revise well work from big to small: first the purpose, content and order, then the sentences, and the details last."},
    learn:[
      {h:"Three different reads", body:[
        {lead:"Revising, editing and proofreading are three different ways of reading your own draft. Each one asks a different question."},
        "Unit 1 introduced the stages of the writing process. This unit is about the second half: making a draft better. Most writers do it in three passes, from big to small:",
        {table:[["Pass","You look at","You ask"],["Revise","The whole text","Does it do its job for this reader?"],["Edit","Sentences and words","Is each sentence clear, short enough and in the right tone?"],["Proofread","Letters, numbers and marks","Is anything wrong: a typo, a name, a date, a missing file?"]]},
        "Work from big to small. If you polish a paragraph and later cut it while revising, the polishing was wasted. *The Word on College Reading and Writing* calls the big things **[[higher-order-concerns|higher-order concerns]]** (purpose, content, order) and the small things **[[lower-order-concerns|lower-order concerns]]** (sentences, spelling, punctuation).",
        {key:"Revise the whole, then edit the sentences, then proofread the details."}
      ]},
      {h:"Your starting draft", body:[
        "Before you learn anything new, revise one short message the way you would today. In lesson 6 you will revise the same message again, and the Writing Lab will show the two versions side by side.",
        {lab:"write", tool:"draft", task:"w1u6-l1-s0", start:"persuade-weak", textLabel:"Your brief", words:[60,180], t:"Starting task: Riley’s request",
         prompt:"The lab opens a short request that Riley wrote to a manager, Sam. Revise and edit it so Sam can say yes quickly. Use only the facts in the brief. Don’t spend long on it. The lab saves automatically.",
         text:"**Starting task: Riley’s request.**\n\nRiley works in a small office and wants a standing desk: a desk that moves up and down, so you can sit or stand. Riley’s draft to the manager, Sam, is in the lab. It is vague and full of apologies.\n\n**What Riley knows:**\nRiley spends about seven hours a day at the desk, entering orders.\nRiley’s back is often stiff by mid-afternoon.\nAn adjustable desk frame costs about $320, and the office has an equipment budget for this year.\nTwo people on Riley’s team already use one.\nThe equipment budget closes on the 30th, so Sam would need to approve it before then.\nRiley can fill out the equipment request form today.\n\n**Your job:** rewrite the email so Sam knows what Riley wants, why, and what Sam needs to do. Keep it friendly. Write it the way you would today: there is no wrong answer.",
         rubric:["The request is in the first two sentences","I used at least two reasons from the brief","I said what Sam needs to do, and by when","I cut the apologies and the extra “maybe” words","The email still sounds friendly","I used only facts from the brief"]},
        "Keep your draft. You will listen to it in lesson 3, ask for feedback on it in lesson 4 and revise it again in lesson 6."
      ]},
      {h:"Fresh eyes", body:[
        "Why is it hard to see the problems in your own draft? When you reread it, you already know what you meant, so your mind fills in what is missing. A reader can’t do that.",
        "To revise well, you need **[[fresh-eyes|fresh eyes]]**: a way to read your draft as if someone else wrote it.",
        {list:["**Take a break.** A short break helps with an email. A night helps with a report or an application.","**Change the form.** Print it, make the text bigger, or read it on a different screen. A new look makes the words less familiar.","**Listen to it.** Read it aloud, or let the Writing Lab’s Read aloud tool read it to you (lesson 3).","**Be the reader.** Imagine the real reader opening it. What do they want to know first? Where would they stop reading?"]},
        {tip:"If you can’t take a break, change the form. Even moving from a laptop to a phone screen helps you see the draft differently."}
      ]},
      {h:"Five revision questions", body:[
        "Revising works best with questions, asked from the biggest to the smallest. Stop at the first question that finds a problem, fix it, and then go on.",
        {fig:'<svg viewBox="0 0 340 318"><defs><marker id="w1u6a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="20" y="8" width="300" height="40" rx="8" stroke-width="2"/><text x="34" y="33" font-weight="bold">1. Purpose</text><text class="s" x="160" y="33">What should it do?</text><rect class="d-lup" x="20" y="58" width="300" height="40" rx="8" stroke-width="2"/><text x="34" y="83" font-weight="bold">2. Reader</text><text class="s" x="160" y="83">What do they need?</text><rect class="d-gold" x="20" y="108" width="300" height="40" rx="8" stroke-width="2"/><text x="34" y="133" font-weight="bold">3. Content</text><text class="s" x="160" y="133">Missing? Extra? Wrong?</text><rect class="d-gold" x="20" y="158" width="300" height="40" rx="8" stroke-width="2"/><text x="34" y="183" font-weight="bold">4. Order</text><text class="s" x="160" y="183">Is the point first?</text><rect class="d-sage" x="20" y="208" width="300" height="40" rx="8" stroke-width="2"/><text x="34" y="233" font-weight="bold">5. Paragraphs</text><text class="s" x="160" y="233">One job each?</text><path class="d-ink" d="M170 250 V266" stroke-width="2" marker-end="url(#w1u6a1)" fill="none"/><rect class="d-panel" x="60" y="270" width="220" height="40" rx="8" stroke-width="2"/><text x="170" y="295" text-anchor="middle">Then edit, then proofread</text></svg>', alt:"Five boxes from top to bottom: 1 Purpose, what should it do? 2 Reader, what do they need? 3 Content, missing, extra or wrong? 4 Order, is the point first? 5 Paragraphs, one job each? An arrow leads to a last box: then edit, then proofread.", cap:"Revision questions, from the biggest to the smallest."},
        {ol:["**Purpose.** Can you finish “After reading this, my reader will…”? If not, decide that first.","**Reader.** What does the reader already know, and what will they ask? Answer those questions in the text.","**Content.** Is anything missing (a date, a reason, a next step)? Is anything extra (history, repeats)? Is anything wrong?","**Order.** Does the point come first? Is the rest in the order the reader needs it?","**Paragraphs.** Does each paragraph do one job? A {{writing-outlines|reverse outline}} from Unit 5 shows this quickly."]},
        {warn:"**A myth:** “Revising means fixing mistakes.” Fixing mistakes is proofreading. Revising means seeing the text again: adding, cutting, moving and rewriting whole parts. In a 1980 study, Nancy Sommers reported that the experienced adult writers she studied made more of these big changes, while the student writers mostly changed words and phrases."}
      ]},
      {h:"Before and after: a revised message", body:[
        "Noor runs a book club. Here is her first draft, and the same email after she revised it. She hasn’t edited or proofread it yet.",
        {ex:"Hi all,\n\nAs you know, the book club has been meeting at the library for three years now, and it has been a great place for us. Lots of us have said how much we like it there.\n\nUnfortunately the library is closing for repairs. The library has told us it is closing for repairs. So we need a new place.\n\nAnyway, my apartment is free. Let me know.\n\nNoor", label:"Before: a first draft"},
        {ex:"Hi all,\n\nOur next meeting, on Thursday, May 14, at 7 p.m., will be at my apartment, because the library is closed for repairs until June.\n\nCan you come? Please reply by Monday so I know how many chairs to borrow. I’ll send my address to everyone who replies.\n\nNoor", label:"After: revised (not yet edited)"},
        {list:["**Purpose:** the first draft never said what members should do. The revision asks them to reply by Monday.","**Content added:** she added the date, the time and how long the library is closed. Members would ask about all three.","**Content cut:** she cut the history of the club, and the sentence about repairs that repeats the one before it.","**Order:** the news (where we meet next) moved to the first sentence."]},
        "None of these changes is about commas or spelling. Those come later."
      ]},
      {h:"Diagnose a draft", body:[
        {h:"Your turn 1"},
        "Read this draft. Don’t rewrite it yet. On paper or in notes, answer the five revision questions. Then write a **[[revision-plan|revision plan]]**: the three changes you would make, biggest first.",
        {ex:"Subject: Update\n\nHello everyone,\n\nI hope you are all well. The weather has been lovely this week.\n\nThe parking lot behind the clinic will be repainted. The company doing the work is the same company that did it last time, five years ago. They did a good job then.\n\nStaff will need to park on Hill Street instead. Patients can still use the front lot.\n\nThe parking lot work is next week. Thanks for your patience!\n\nTeresa", label:"A clinic manager’s email to staff"},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Purpose: after reading this, staff will park on Hill Street on the right days.\nReader: the readers are clinic staff who drive. They will ask which days, and from what time.\nContent: the exact days and times are missing. The weather and the history of the painting company are extra.\nOrder: the action (park on Hill Street) is in paragraph 3, and the dates are in the last line.\nParagraphs: paragraph 2 does no job for the reader.\n\nRevision plan:\n1. Find out the exact days and times. Put them in the subject line and the first sentence.\n2. Put the action first: park on Hill Street.\n3. Cut the weather and the history.", label:"A model diagnosis and plan"},
        "The plan starts with finding a missing fact. Revising often sends you back to planning, and that is normal."
      ]},
      {h:"How much revision?", body:[
        "Not every text needs every question. Match the time to the stakes: what happens if the text fails?",
        {table:[["The text","Stakes","Revision"],["A chat message to a friend","Low","Reread once: is the point clear?"],["An email to a coworker","Medium","Check the purpose and first lines, then names and dates"],["A request to a manager or a company","Medium to high","All five questions, then edit"],["An application, a report or a public notice","High","All five questions, a break, then a second reader (lesson 4)"]]},
        "When time is short, ask the questions in order and stop when time runs out. The first questions matter most. A message with a clear point and one typo works better than a polished message with no point."
      ]},
      {h:"Revise one of your own", body:[
        {h:"Your turn 2"},
        "Revise a short text of your own in the lab. The steps:",
        {ol:["Tap **Bring in a draft** to load a text you wrote, or paste a real message.","Tap **☆ Save a version** before you change anything.","In **Outline**, see what each paragraph does.","On paper, answer the five revision questions and write a plan: three changes, biggest first.","Make change 1 only, then compare it with your saved version."]},
        {lab:"write", tool:"outline", task:"w1u6-l1-s2", textLabel:"Your brief", t:"Your turn 2: revise one of your own",
         prompt:"Bring in a short text you wrote earlier, and tap ☆ Save a version before you change it. Use the Outline tool to see one line per paragraph. On paper, write your revision plan (three changes, biggest first). Then make change 1 only, and compare it with your saved version.",
         text:"**Revise one of your own.**\n\nChoose a short text you wrote: your place piece from Unit 1, the page from Unit 5, or a real message or post. Don’t use anything private or confidential.\n\n1. Tap **Bring in a draft** and pick one, for example “Final task: a place you know” (Unit 1 · Lesson 5) or “Final task: a page for new visitors” (Unit 5 · Lesson 5). For a real message, paste it instead.\n2. Tap **☆ Save a version**, so you keep the text as it is.\n3. Open **Outline** and read the line for each paragraph. What does each paragraph do?\n4. On paper, answer the five revision questions and write a revision plan: three changes, biggest first. (Notes on paper don’t change the word count or the outline.)\n5. Make change 1 only. It should be a big one.\n6. Open **Versions** and tap **Compare with now** on the version you saved.",
         rubric:["I saved a version before I changed anything","I answered all five revision questions","My plan lists three changes, biggest first","Change 1 is about purpose, content, order or paragraphs, not spelling","I compared my change with the saved version"]},
        "Make change 1 only: a big change often makes smaller ones unnecessary. Notes for checking are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        "In the lab, open **Versions** and tap **Compare with now** on the version you saved before the change. Look at the change you made:",
        {list:["Did whole sentences move, appear or disappear? That is revision.","If you changed only single words or commas, you edited. Go back and look for a bigger problem. Often the point is in the wrong place, or a fact is missing.","Is the text better for its reader, not just different?"]},
        {ex:"1. Purpose: readers should want to visit the market. Move the best detail (the bread stall at 6 a.m.) to the opening.\n2. Cut paragraph 3. It describes the bus route, which readers don’t need.\n3. Add an ending: the best time to go.", label:"A model revision plan for a place piece"}
      ]},
      {h:"Revise a chat message", body:[
        {h:"Your turn 3"},
        "Kwame sends this to a group chat with two coworkers. Revise it in notes or on paper. Keep it short, because it is a chat. Fix the purpose, content and order; don’t worry about small things.",
        {ex:"hey so I was looking at the calendar and realized I booked the dentist ages ago for that same afternoon, totally forgot, so annoying 😩 anyway can someone else open the store on Saturday? I can do Sunday instead", label:"Kwame’s message"},
        {ex:"Kwame’s Saturday shift is the whole day, from 9 a.m., on Saturday, June 6. Kwame can work all day on Sunday, June 7, in return.", label:"Facts Kwame left out"},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Can someone take my shift this Saturday, June 6, from 9 a.m.? I forgot I have a dentist appointment that afternoon. In return, I can work all day on Sunday, June 7. Thanks!", label:"Model answer to Your turn 3"},
        "The request moved to the first line, with the date and the time. The reason shrank to one short sentence. The offer is now clear: Kwame will work all of Sunday in return.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Rereading only for typos","Ask the five revision questions first"],["Polishing sentences you later cut","Revise first, then edit"],["Revising right after drafting","Take a break, or change the form"],["Making only small word changes","Look for something to add, cut or move"],["Giving every text the same care","Match the time to the stakes"]]}
      ]},
      {h:"Key words", body:[
        {terms:["fresh-eyes","revision-plan","revising","higher-order-concerns","lower-order-concerns"]},
        "Also useful: [[editing]] and [[proofreading]]."
      ]}
    ],
    try:[
      {id:"w1u6-l1-x1", after:0, type:"sort", q:"Which pass should fix each problem?", buckets:["Revise","Edit","Proofread"], items:[
        {t:"The email never says what the reader should do", b:0, why:"A missing purpose or request is a problem with the whole text."},
        {t:"A paragraph about the club’s history doesn’t help the reader", b:0, why:"Cutting content that doesn’t serve the purpose is revising."},
        {t:"One 40-word sentence is hard to follow", b:1, why:"Splitting or shortening a sentence is editing."},
        {t:"A thank-you note sounds cold", b:1, why:"Tone comes from word choice and sentences, so it is an editing job."},
        {t:"The date says Tuesday in one line and Wednesday in another", b:2, why:"A detail that is wrong is a proofreading catch."},
        {t:"“Recieve” is misspelled", b:2, why:"Spelling is checked last, while proofreading."}]},
      {id:"w1u6-l1-x2", after:2, type:"mcq", q:"Ivan must send a report in 30 minutes, so he can’t take a long break. What will give him the freshest view of his draft?", options:[
        {t:"Reading it again slowly on the same screen", why:"The same look keeps the words familiar, so his mind still fills the gaps."},
        {t:"Reading it on his phone in a larger font", ok:true, why:"Changing the form makes the text look new, so he reads what is really there."},
        {t:"Running the spell-checker two times", why:"A spell-checker finds misspelled words, not a missing point or a bad order."},
        {t:"Reading only the conclusion very carefully", why:"Problems can be anywhere in the text."}]},
      {id:"w1u6-l1-x3", after:3, type:"order", q:"Put the five revision questions in order, from the biggest to the smallest.", items:[
        {t:"Purpose: what should the text do?", why:"Everything else depends on the purpose."},
        {t:"Reader: what do they know and need?", why:"The reader decides what the text must include."},
        {t:"Content: is anything missing, extra or wrong?", why:"Now you can judge each part against the purpose and the reader."},
        {t:"Order: is the point first?", why:"Once the content is right, put it in the reader’s order."},
        {t:"Paragraphs: does each do one job?", why:"It is the smallest of the big questions, and it comes just before editing."}]},
      {id:"w1u6-l1-x4", after:3, type:"mcq", q:"Which statement about revising is true?", options:[
        {t:"Revising means fixing spelling and grammar mistakes", why:"That is proofreading. Revising looks at the whole text."},
        {t:"Revising can mean adding, cutting or moving whole parts", ok:true, why:"Revising means seeing the text again and changing what it says and in what order."},
        {t:"Experienced writers revise less than beginners do", why:"Sommers found the opposite: experienced writers made more big changes."},
        {t:"You should revise each sentence before you write the next one", why:"That stops the draft. Revise after you have a whole draft."}]},
      {id:"w1u6-l1-x5", after:4, type:"mcq", q:"In Noor’s book club email, which change is a **revision**, not an edit?", options:[
        {t:"Adding the date and time of the next meeting", ok:true, why:"Adding missing content is revising."},
        {t:"Changing “Lots of us” to “Many of us”", why:"Changing one word for another is editing."},
        {t:"Adding a comma after “Unfortunately”", why:"A comma is a proofreading or editing change."},
        {t:"Replacing “Anyway” with “So” at the start of the last paragraph", why:"Changing a linking word is editing."}]},
      {id:"w1u6-l1-x6", after:3, type:"spot", q:"Lena writes to her building manager. Tap the problems that **revising** should fix. (Spelling comes later.)", ask:"needs revising", parts:[
        "Hi Mr. Bauer, ",
        {t:"I have lived on Pine Street since 2009 and I love the area.", flag:true, why:"This is history the reader doesn’t need for this message. Cut it while revising."},
        " ",
        {t:"Teh streetlight", flag:false, why:"This is a typo. Fix it while proofreading, not revising."},
        " outside number 14 has been out ",
        {t:"since Monday", flag:false, why:"This is a useful fact, so keep it."},
        ". ",
        {t:"My neighbor’s cat had kittens last week.", flag:true, why:"It is off the topic. Revising cuts what doesn’t serve the purpose."},
        " ",
        {t:"Anyway, just thought you should know.", flag:true, why:"The message ends with no request. Revising adds what the reader should do."},
        " ",
        {t:"Thanks, Lena", flag:false, why:"This is a normal sign-off."}]},
      {id:"w1u6-l1-x7", after:7, type:"mcq", q:"Mina has five minutes before she sends an email to her landlord. What should she check first?", options:[
        {t:"That every comma is in the right place", why:"Commas matter less than a clear point."},
        {t:"That the email uses varied vocabulary", why:"Variety doesn’t help if the request is unclear."},
        {t:"That the sign-off is formal enough", why:"That is a small point. Start with the purpose."},
        {t:"That the request is clear in the first lines", ok:true, why:"With little time, ask the first questions first: purpose and point."}]},
      {id:"w1u6-l1-x8", after:7, type:"match", q:"Match each text with a sensible amount of revision.", pairs:[
        ["A chat message to a friend","Reread once: is the point clear?","The stakes are low, so a quick check is enough."],
        ["An email to a coworker","Check the purpose and first lines, then names and dates","The stakes are medium, so a short check is enough."],
        ["A job application","All five questions, a break and a second reader","The stakes are high, so the extra time is worth it."]]}
    ],
    apply:{intro:"Use the revision questions on something you really need to write this week. You can do it at any time and come back to the lesson later.", tasks:[
      {t:"Revise before you send", how:["Choose one real email or message you need to send.","Write it, then take a short break or change the form.","Ask the five revision questions. Make the biggest change first.","Don’t paste private or work-confidential text into online tools while you practice."]},
      {t:"Diagnose a text around you", how:["Find a notice, a long message or a web page that is hard to use.","Write the five answers and a three-line revision plan. You don’t need to send it."]},
      {t:"Reflect", how:["Which revision question found the most problems?","Did your revision add, cut or move anything, or only change words?"]}
    ], proof:"Your starting request to Sam in the Writing Lab, a diagnosis and a revision plan, one of your own texts with its biggest change made, and a revised chat message."},
    read:[{book:"wordcrw", where:"“Revising”: “Higher Order Concerns”", note:"The big things to check first, before sentences and spelling."},{book:"twe2", where:"Section 3.5 “Revision Strategies”"}],
    sources:[{t:"The Word on College Reading and Writing: Higher Order Concerns", url:"https://openoregon.pressbooks.pub/wrd/chapter/higher-order-concerns/"}]
  },
  {
    id:"w1u6-l2", title:"Cutting: make every word work", minutes:65,
    goals:["Find five kinds of words that do no work, and cut them","Cut whole sentences and paragraphs that don’t serve the purpose","Keep the words a reader needs: reasons, polite words, honest hedges","Cut 10% from a text of your own"],
    hook:{q:"Which sentence would most readers prefer?", options:["Due to the fact that the bus was late, I was late to the meeting.","Because the bus was late, I was late to the meeting.","Bus late, me late to meeting."], answer:1,
      reveal:"**The second.** It says the same as the first in fewer words: “due to the fact that” is five words doing the job of “because.” The third is shorter still, but the reader has to rebuild the missing words. Cutting means removing words that do no work, not words the reader needs."},
    learn:[
      {h:"Why cut?", body:[
        {lead:"Every word costs the reader a little time. Cutting gives that time back."},
        "Plain-language guides agree on this. The US *Federal Plain Language Guidelines* have a section called “Omit unnecessary words” (III.a.3.ii). The aim is **[[concision]]**: saying what you mean in no more words than clarity needs.",
        "Cutting also makes the important words stand out. In a short message, the request is easy to find. In a long one, it hides among the extra words.",
        {warn:"**A myth:** “Shorter is always better.” A message that drops a reason, a polite word or a needed detail is shorter and worse. Cut words that do no job. Keep words that do."},
        {tip:"The Writing Lab’s **Check** tool marks many filler phrases and hedges. It can’t tell which ones you need, so read each mark before you cut."}
      ]},
      {h:"Five kinds of words that do no job", body:[
        {table:[["Kind","Before","After"],["[[filler-phrase|Filler phrases]]","due to the fact that · in order to · at this point in time · in the event that","because · to · now · if"],["[[redundant-pair|Redundant pairs]]","each and every · first and foremost · any and all","each · first · any"],["[[redundant-modifier|Redundant modifiers]]","completely finished · past history · advance planning","finished · history · planning"],["[[stacked-hedge|Stacked hedges]]","might possibly perhaps","might"],["[[throat-clearing|Throat-clearing]]","I am writing to let you know that the office is closed","The office is closed"]]},
        "A redundant pair joins two words that mean the same thing. A redundant modifier adds a word that the next word already includes: “finished” already means complete. In a stacked hedge, one word of doubt is enough. Throat-clearing (Unit 5) warms up before the point."
      ]},
      {h:"Before and after: one sentence", body:[
        {ex:"I am writing this message in order to let everyone know that, due to the fact that the elevator is currently being repaired at this point in time, it might possibly be necessary for each and every resident to use the stairs until the repairs are completely finished, which is expected to be on Friday.", label:"Before: 55 words"},
        {ex:"The elevator is being repaired, so please use the stairs until Friday, when the work should be finished.", label:"After: 18 words"},
        {fig:'<svg viewBox="0 0 340 124"><text x="10" y="38" font-weight="bold">Before</text><rect class="d-rose" x="70" y="20" width="198" height="26" rx="4" stroke-width="2"/><text class="s" x="274" y="38">55 words</text><text x="10" y="82" font-weight="bold">After</text><rect class="d-sage" x="70" y="64" width="65" height="26" rx="4" stroke-width="2"/><text class="s" x="141" y="82">18 words</text><text class="s" x="170" y="114" text-anchor="middle">Same facts. One hedge (“should”) kept.</text></svg>', alt:"Two bars. Before: 55 words. After: 18 words, about a third as long. Same facts, with one hedge kept.", cap:"The same message after cutting."},
        "The cut version lost a throat-clearing opening, three filler phrases, a stacked hedge, a redundant pair and a redundant modifier. It kept every fact. It also kept one hedge, “should,” because nobody can be sure the repair will finish on Friday. And it added a word, “please,” because this is a request."
      ]},
      {h:"Cut the extra words", body:[
        {h:"Your turn 1"},
        "Rewrite each sentence in notes or on paper. Cut the words that do no job, and keep the meaning.",
        {ol:["Please read the attached document that is attached to this email.","The final outcome of the vote was completely unanimous.","In order to join, you need to fill out the form.","We will meet at 3 p.m. in the afternoon.","It is important to note that the café is closed on Mondays.","I just wanted to quickly ask if you could maybe send me the file."]},
        "Models are at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ol:["Please read the attached document. (“attached” said it twice)","The vote was unanimous. (an outcome is always final, and unanimous can’t be partly so)","To join, fill out the form. (“in order to” becomes “to”; “you need to” can be cut from an instruction)","We will meet at 3 p.m. (“3 p.m.” is already in the afternoon)","The café is closed on Mondays. (the sentence is important without saying so)","Could you send me the file? (“just,” “quickly” and “maybe” only soften; the question form is polite enough)"]},
        "Your versions may differ a little. Check that each one keeps the full meaning and still sounds polite."
      ]},
      {h:"Cut bigger: sentences and paragraphs", body:[
        "After single words, look at whole sentences and paragraphs. These cuts save the most words.",
        {list:["**Repeats.** Cut a sentence that says again what the last one said (“As mentioned above…”).","**The obvious.** Cut a sentence such as “Email is an important way to communicate at work.” The reader already knows it.","**Parts that don’t serve the purpose.** Cut the history of the club from an email about the next meeting."]},
        "Cutting a sentence you like can be hard. Keep a scraps file: paste what you cut there. You can use it later, and you rarely will.",
        "The novelist Stephen King describes a rule in his book *On Writing* (2000). He learned it from an editor’s note early in his career: the second draft is the first draft minus 10%. It is a rough target, not a law. But it makes you look for the weakest parts."
      ]},
      {h:"What not to cut", body:[
        "Some words look extra but do a job. Keep these:",
        {list:["**Polite words:** please, thanks, a short greeting.","**Honest hedges:** “may,” “about,” “usually,” when you really are not sure.","**What a new reader needs:** a full date, a name, a reason.","**Linking words:** because, so, however. They show how ideas connect.","**Examples** that make an idea clear."]},
        {ex:"Elevator broken. Stairs till Fri.", label:"Cut too far"},
        "This reads like a telegram. Readers must rebuild the grammar, which is harder for anyone reading in a second language. It also lost “should,” so a guess now reads as a promise."
      ]},
      {h:"Cut 10% from your own text", body:[
        {h:"Your turn 2"},
        {lab:"write", tool:"cut", task:"w1u6-l2-s2", textLabel:"Your brief", t:"Your turn 2: cut 10% from your own text",
         prompt:"Bring in a text you wrote (at least 150 words) and tap ☆ Save a version before you cut. Tap Start the challenge to see a target of 10% fewer words. Reach it without losing anything the reader needs.",
         text:"**Cut 10% from your own text.**\n\nUse a text of at least 150 words that you wrote: your place piece from Unit 1, your text from lesson 1, or a real email or post. Don’t use anything private or confidential.\n\n1. Tap **Bring in a draft** and pick one, for example “Final task: a place you know” (Unit 1 · Lesson 5) or “Your turn 2: revise one of your own” (Unit 6 · Lesson 1). For a real email or post, paste it instead.\n2. Tap **☆ Save a version**, so you keep the text as it is. Then tap **Start the challenge**.\n3. Cut in this order: whole sentences or paragraphs that don’t serve the purpose; then repeats; then filler phrases, redundant pairs, redundant modifiers and stacked hedges.\n4. Stop at the target, or go a little further if the text keeps getting better.\n5. Read the new version once. Is every fact the reader needs still there? The tool can’t know that; only you can. Put back anything you need.",
         rubric:["I saved a version before cutting","The new version has at least 10% fewer words","I cut at least one whole sentence, not only single words","I read it again: every fact the reader needs is still there","It still sounds like me, and polite where it should be"]},
        "Notes for checking are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        "Open **Versions** and tap **Compare with now** on the version you saved before cutting. What many people find:",
        {list:["Cutting one whole sentence or paragraph first makes 10% easy. Single words alone rarely get there.","The Check tool finds the filler phrases quickly. Some of the hedges it marks are honest, so they stay.","Reading the cut version once often brings back one thing: a reason, a name or a “thanks.”","The cut version usually reads faster, and the main point is easier to find."]}
      ]},
      {h:"Cut an announcement", body:[
        {h:"Your turn 3"},
        "Cut this 92-word announcement to 55 words or fewer, in notes or on paper. Keep every fact, and keep it friendly.",
        {ex:"Hello everyone! We are very excited and happy to announce that the community center will be holding its annual yearly book sale, which takes place every year, on Saturday, October 3, from 10 a.m. until 3 p.m. in the main hall. All of the books are donated by members of the community, and all of the money that is raised will be used in order to buy new books for the children’s reading room. We hope that each and every one of you will be able to come along and join us!", label:"A community center announcement"},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Our yearly book sale is on Saturday, October 3, from 10 a.m. to 3 p.m., in the community center’s main hall. All the books are donated by community members, and the money will buy new books for the children’s reading room. Everyone is welcome!", label:"Model answer to Your turn 3 (44 words)"},
        "The model cut the throat-clearing (“We are very excited and happy to announce that”), a triple repeat (“annual yearly… every year”), filler (“in order to,” “that is raised”) and “each and every one of you.” Every fact is still there, and “Everyone is welcome!” keeps the friendly ending.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Cutting only single words","Look for whole sentences and paragraphs first"],["Cutting “please” and “thanks”","Keep polite words; cut empty ones"],["Cutting an honest “may”","Keep one hedge when you aren’t sure"],["Cutting until it reads like a telegram","Keep full sentences"],["Deleting forever","Keep a scraps file"]]}
      ]},
      {h:"Key words", body:[
        {terms:["filler-phrase","redundant-pair","redundant-modifier","stacked-hedge","concision","throat-clearing"]}
      ]}
    ],
    try:[
      {id:"w1u6-l2-x1", after:1, type:"match", q:"Match each filler phrase with a shorter word.", pairs:[
        ["due to the fact that","because","It is five words doing the job of one."],
        ["in order to","to","“In order” adds nothing."],
        ["at this point in time","now","One word says it."],
        ["in the event that","if","“If” is shorter and clearer."]]},
      {id:"w1u6-l2-x2", after:1, type:"mcq", q:"Which phrase has a **redundant modifier**?", options:[
        {t:"a quick reply", why:"Not every reply is quick, so “quick” adds meaning."},
        {t:"a short meeting", why:"Meetings can be long, so “short” adds meaning."},
        {t:"a free gift", ok:true, why:"A gift is already free, so “free” adds nothing."},
        {t:"a red car", why:"“Red” tells you something new about the car."}]},
      {id:"w1u6-l2-x3", after:1, type:"spot", q:"Tap the words that can be cut without losing any meaning.", ask:"can be cut", parts:[
        "We ",
        {t:"will", flag:false, why:"It shows the future, so keep it."},
        " meet ",
        {t:"together", flag:true, why:"People who meet are already together."},
        " at noon ",
        {t:"on Friday", flag:false, why:"The day is needed."},
        " to plan ",
        {t:"ahead", flag:true, why:"Planning is always ahead."},
        " for the ",
        {t:"spring", flag:false, why:"It says which fair."},
        " fair. ",
        {t:"Please", flag:false, why:"It is a polite word that does a job."},
        " reply ",
        {t:"back", flag:true, why:"To reply is already to answer back."},
        " by Wednesday."]},
      {id:"w1u6-l2-x4", after:0, type:"mcq", q:"Which statement about cutting is true?", options:[
        {t:"The shortest possible version of a message is always the best one to send", why:"A shorter message can lose a reason, a polite word or a needed fact."},
        {t:"You should cut all polite words in work emails", why:"“Please” and “thanks” do a job: they keep the tone friendly."},
        {t:"Cutting matters only in very long texts", why:"Short messages benefit too: the point is easier to find."},
        {t:"Cutting means removing the words that do no job for the reader", ok:true, why:"Concision keeps everything the reader needs and removes the rest."}]},
      {id:"w1u6-l2-x5", after:6, type:"mcq", q:"Which cut went too far?", options:[
        {t:"“In order to save time” → “To save time”", why:"This is a good cut, because “in order” added nothing."},
        {t:"“Each and every member of the club” → “Every member of the club”", why:"This is a good cut: a redundant pair became one word."},
        {t:"“The results may show a link” → “The results show a link”", ok:true, why:"The hedge was honest. Now a possibility reads as a fact."},
        {t:"“At this point in time” → “Now”", why:"This is a good cut: four words became one."}]},
      {id:"w1u6-l2-x6", after:6, type:"sort", q:"Cut it or keep it?", buckets:["Cut it","Keep it"], items:[
        {t:"“I am writing to let you know that” at the start of an email", b:0, why:"It is throat-clearing, so start with the point instead."},
        {t:"“Please” in a request to a coworker", b:1, why:"It is a polite word that keeps the tone friendly."},
        {t:"“may” in “The repair may take longer,” when you aren’t sure", b:1, why:"This is an honest hedge."},
        {t:"“each and every”", b:0, why:"It is a redundant pair: “each” or “every” is enough."},
        {t:"“because the room is booked,” the reason for a change", b:1, why:"Readers want to know why."},
        {t:"“As I said above,” before a repeat", b:0, why:"Cut the repeat, and the phrase goes with it."}]},
      {id:"w1u6-l2-x7", after:5, type:"mcq", q:"Abebe’s two-page report repeats its main finding in paragraphs 2, 4 and 6. What is the biggest cut he can make?", options:[
        {t:"Remove the filler phrases from paragraph 2", why:"It is useful, but it saves only a few words."},
        {t:"Shorten the title by two words", why:"That is a tiny change. The repeats are the big problem."},
        {t:"Replace the long words with short ones", why:"That edits sentences; the repeated content is still there."},
        {t:"Keep the finding once, where it helps most, and cut the repeats", ok:true, why:"Cutting whole repeated parts saves the most words."}]},
      {id:"w1u6-l2-x8", after:5, type:"number", q:"Hyun-woo’s email is 240 words long. He wants to cut 10%. How many words should the new version have, at most?", answer:216, tol:0, unit:"words", why:"10% of 240 is 24. 240 − 24 = 216 words.", wrongs:[{v:24, tol:0, why:"24 is the number of words to cut. The new length is 240 − 24."},{v:230, tol:0, why:"That cuts only 10 words. 10% of 240 is 24."}]}
    ],
    apply:{intro:"Use cutting on real writing this week. You can come back to the lesson later.", tasks:[
      {t:"Cut one message before you send it", how:["Write a real email or message as usual.","Before you send it, cut one sentence that does no job, and any filler phrases.","Read it once more: did you cut a reason, a polite word or an honest hedge? Put it back."]},
      {t:"Collect your filler", how:["For one week, note the filler phrases and redundant pairs you find in your own writing.","Add your top three to your editing checklist (lesson 3)."]},
      {t:"Reflect", how:["What did you cut most: whole sentences, repeats or single words?","Did any cut go too far?","Don’t paste private or work-confidential text into online tools while you practice."]}
    ], proof:"Six cut sentences, one of your own texts cut by at least 10% in the Writing Lab, and a cut announcement of 55 words or fewer."},
    read:[{book:"fplg", where:"Section III.a.3.ii “Omit unnecessary words”"},{book:"ecw", where:"Poetry, Chapter 9 “The Difficult Simplicity of Short Poems and Revision”", note:"Background reading: cutting and revising in poems, where every word counts."}],
    sources:[{t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/wp-content/uploads/2025/12/FederalPLGuidelines.pdf"}]
  },
  {
    id:"w1u6-l3", title:"Read aloud, proofread, use a checklist", minutes:65,
    goals:["Use a read-aloud check to hear problems that silent reading misses","Proofread in passes, one kind of error at a time","Find the errors that spell-checkers and autocorrect miss or make","Write your own short editing checklist, with your own common errors"],
    hook:{q:"Which check is most likely to catch the missing word in “Please send form by Friday”?", options:["Reading the text aloud, slowly","Running the spell-checker","Reading it silently one more time, quickly"], answer:0,
      reveal:"**Reading it aloud, slowly.** Every word in the sentence is spelled correctly, so a spell-checker sees nothing wrong. Some grammar checkers notice a missing “the,” but many don’t. When you read silently, your mind adds the missing word, because you know what you meant. Reading aloud makes you say each word, so the gap is easier to hear."},
    learn:[
      {h:"Why your own errors hide", body:[
        {lead:"In your own writing, you see what you meant to write, not always what is there."},
        "When you read, your mind predicts the next words. In a text you wrote, it predicts very well, because it knows the message already. So it slides over a missing word, a doubled “the” or “form” typed for “from.”",
        "This happens to professional writers too. The answer is not to read harder, but to read differently: aloud, slowly, in a new form, and one kind of error at a time. This lesson shows how."
      ]},
      {h:"Read it aloud", body:[
        "A **[[read-aloud-check|read-aloud check]]** catches problems that silent reading misses:",
        {list:["missing or doubled words","sentences too long to say in one breath","the same word twice in two lines","a tone that sounds colder or ruder than you meant","places where you stumble, which are often unclear sentences"]},
        "You can read aloud yourself (a whisper is enough), or let a computer voice read to you. A computer voice reads exactly what is on the page, so it doesn’t fill the gaps for you. The Writing Lab’s **Read aloud** tool highlights each sentence as it reads."
      ]},
      {h:"Listen to your request", body:[
        {h:"Your turn 1"},
        {lab:"write", tool:"aloud", task:"w1u6-l3-s1", textLabel:"Your brief", t:"Your turn 1: listen to your request",
         prompt:"Bring in your request to Sam from lesson 1, or another short text you wrote. Listen at normal speed, then more slowly. Type [!] at each problem you hear. Then fix the problems and delete the marks.",
         text:"**Listen to your request.**\n\n1. Tap **Bring in a draft** and pick “Starting task: Riley’s request” (Unit 6 · Lesson 1). (Or paste another short text you wrote.)\n2. Listen once at normal speed, without stopping.\n3. Listen again, more slowly. Type [!] where the voice stumbles, where a word is missing or doubled, or where a sentence is too long to follow.\n4. Fix each [!] and delete the marks. The lab saves automatically.",
         rubric:["I listened to the whole text twice","I marked every place where I heard a problem","For each mark, I can say what was wrong","I fixed the problems and deleted the marks"]},
        "If your device has no voice, read the text aloud yourself, slowly. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"“I wanted to ask if you could approve a standing desk for me from this year’s equipment budget which closes on the 30th so it would need to be approved before then if that is possible. [!]”\n\nThe voice runs out of breath: it is one sentence of 36 words.\nFixed: “Could you approve a standing desk for me from this year’s equipment budget? The budget closes on the 30th.”\n\n“Two people in on my team already use one. [!]”\nThere is an extra word: “in.”\nFixed: “Two people on my team already use one.”", label:"A model: marks in one learner’s draft"},
        "Most people find one long sentence and one small slip. If you found none, try a slower speed, or read it aloud yourself."
      ]},
      {h:"Proofread in passes", body:[
        "**Proofreading** is the last check, for surface errors. It works best in **[[proofreading-pass|passes]]**: read the text several times, and look for one kind of error each time. When you look for everything at once, you see less.",
        {fig:'<svg viewBox="0 0 340 236"><rect class="d-lup" x="20" y="6" width="300" height="38" rx="8" stroke-width="2"/><text x="32" y="30" font-weight="bold">1</text><text x="56" y="30">Names, numbers, dates, days</text><rect class="d-lup" x="20" y="52" width="300" height="38" rx="8" stroke-width="2"/><text x="32" y="76" font-weight="bold">2</text><text x="56" y="76">Missing and doubled words</text><rect class="d-gold" x="20" y="98" width="300" height="38" rx="8" stroke-width="2"/><text x="32" y="122" font-weight="bold">3</text><text x="56" y="122">Spelling and look-alike words</text><rect class="d-gold" x="20" y="144" width="300" height="38" rx="8" stroke-width="2"/><text x="32" y="168" font-weight="bold">4</text><text x="56" y="168">Punctuation and format</text><rect class="d-sage" x="20" y="190" width="300" height="38" rx="8" stroke-width="2"/><text x="32" y="214" font-weight="bold">5</text><text x="56" y="214">Links, files, who it goes to</text></svg>', alt:"Five passes, one per row. 1: names, numbers, dates and days. 2: missing and doubled words. 3: spelling and look-alike words. 4: punctuation and format. 5: links, files and who it goes to.", cap:"Five proofreading passes. A short message may need only passes 1, 2 and 5."},
        {list:["**Pass 1:** check names, numbers and dates against the source. Does the day match the date?","**Pass 2:** read aloud, for missing and doubled words.","**Pass 3:** read slowly for spelling. Point at each word, or read the last sentence first, so you see words instead of the story.","**Pass 4:** check punctuation, capitals, spacing and headings.","**Pass 5:** before you send: does the link work, is the file attached, and is it going to the right people?"]},
        {tip:"Change the form before you proofread: a bigger font, a printout or another screen. A new look makes old errors visible."}
      ]},
      {h:"What spell-checkers miss", body:[
        "A **[[spell-checker]]** compares each word with a word list. It finds “recieve,” but not a correct word in the wrong place. A typo that makes another real word is a **[[real-word-error|real-word error]]**, and spell-checkers usually miss it.",
        {ex:"Their is a staff meeting at 10 a.m. in the manger’s office. Please bring you laptop and the from you signed.", label:"Every word is spelled correctly"},
        "There are four errors: “Their” for “There,” “manger” for “manager,” “you” for “your” and “from” for “form.” Words that sound the same, such as *there, their, they’re* and *its, it’s*, cause many of these slips.",
        "**[[autocorrect|Autocorrect]]** can also make errors. As you type, it may change a name or an unusual word into a common one. Check names, places and technical words yourself."
      ]},
      {h:"Find six errors", body:[
        {h:"Your turn 2"},
        "This notice has **six errors**. Use the passes to find them all. Write each error and its fix, in notes or on paper.",
        {ex:"PARENT-TEACHER CONFERENCES\n\nOur parent-teacher conferences are on Wednesday, March 11, from 5 p.m. to 8 p.m. in the the main hall. Each family has a 10-minute meeting with there child’s teacher. Please book you time by Monday, March 9, using the form on the school website. Interpreters are available Spanish, Arabic and Vietnamese: please ask when you book. If you have questions, call Ms. Okafur at the front office.\n\nWe look forward to seeing you on Thursday!\n\nMs. Okafor, Front Office", label:"A school notice"},
        "The answers are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {table:[["Error","Fix","Pass"],["seeing you on Thursday","on Wednesday","1: dates and days"],["Ms. Okafur","Ms. Okafor","1: names"],["in the the main hall","in the main hall","2: doubled words"],["available Spanish","available in Spanish","2: missing words"],["there child’s teacher","their child’s teacher","3: spelling and look-alike words"],["book you time","book your time","3: spelling and look-alike words"]]},
        "A spell-checker would catch only one or two of these six. It may underline the name “Okafur,” but it can’t tell which spelling is right, and some checkers mark the doubled “the the.” It misses the other four: the wrong day, the missing “in,” “there” and “you.” If you found four or five, look again at which pass you skipped."
      ]},
      {h:"Your own checklist", body:[
        "Everyone makes the same few mistakes again and again. A **[[personal-error-list|personal error list]]** records yours. Take them from feedback, from a checker’s marks and from errors you find yourself. Then check for them on purpose, for example with Find (often [[kbd:Ctrl]] + [[kbd:F]], or [[kbd:Cmd]] + [[kbd:F]] on a Mac).",
        "Writers whose first language isn’t English often have patterns linked to their first language, such as articles (*a, an, the*) or the plural *-s*. These are normal and easy to check once you know them. For more on error lists, see {{editing-proofreading}}.",
        "An **[[editing-checklist|editing checklist]]** puts it all in one short list: your revision questions, your editing points and your own errors, from big to small.",
        {ex:"1. Can I finish “After reading this, my reader will…”?\n2. Are the point and the request in the first two lines?\n3. Is anything missing, extra or out of order?\n4. Did I cut repeats, filler and stacked hedges?\n5. Did I read it aloud to find long sentences and missing words?\n6. Did I check my own errors: “a” and “the,” “its” and “it’s,” and “informations”?\n7. Are the names, numbers, dates and days right?\n8. Does the link work, is the file attached, and is it going to the right people?", label:"A model checklist", mono:true}
      ]},
      {h:"Write your checklist", body:[
        "Keep a checklist short, six to ten lines, so you really use it. If your workplace or school has a [[style-guide|style guide]], add its main rules. For house style, see {{style-guides-house-style}}.",
        {h:"Your turn 3"},
        "Write your own editing checklist of six to ten lines, in notes or on paper. Include at least **two errors you often make**. If you don’t know yours yet, look at feedback you have had. Or run the Writing Lab’s **Check** tool on two of your texts and see what it marks most.",
        "Keep the checklist where you write: in your notes app, or on a card by your desk. A model of the personal part is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"My errors:\n- I forget “the” before groups (“the committee”).\n- I write “informations” and “advices.”\n- I start too many sentences with “So.”\n- In emails, I forget the attachment.", label:"A model: the personal part of a checklist", mono:true},
        "Each line is something the writer can search for or check in seconds. “Check grammar” is too general to use; “I forget ‘the’ before groups” is exact.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Proofreading in your head, quickly","Read aloud, slowly"],["Looking for every error at once","One kind of error per pass"],["Trusting the spell-checker","Check look-alike words and names yourself"],["A checklist of 30 lines","Six to ten lines you really use"],["Proofreading before revising","Revise first; proofread last"]]}
      ]},
      {h:"Key words", body:[
        {terms:["read-aloud-check","proofreading-pass","spell-checker","real-word-error","autocorrect","personal-error-list","editing-checklist"]}
      ]}
    ],
    try:[
      {id:"w1u6-l3-x1", after:1, type:"mcq", q:"Which problem is a read-aloud check **least** likely to catch?", options:[
        {t:"A missing word in the middle of a sentence", why:"Saying each word aloud makes a gap easy to hear."},
        {t:"A sentence too long to say in one breath", why:"If you run out of breath, that is a clear sign."},
        {t:"A wrong phone number", ok:true, why:"A wrong number sounds fine aloud. Check numbers against the source."},
        {t:"The same word twice in two lines", why:"Repeats are easy to hear."}]},
      {id:"w1u6-l3-x2", after:4, type:"mcq", q:"Why does proofreading work better in passes?", options:[
        {t:"You see more when you look for one kind of error at a time", ok:true, why:"Attention is limited. A narrow search finds more."},
        {t:"Each pass makes the text a little shorter", why:"Proofreading fixes errors; it doesn’t cut."},
        {t:"Spell-checkers only work on one pass at a time", why:"Passes are a method for you, not for the checker."},
        {t:"Each pass changes the order of the ideas", why:"Order is a revision question, settled before proofreading."}]},
      {id:"w1u6-l3-x3", after:5, type:"spot", q:"A spell-checker found nothing wrong here. Tap the real-word errors.", ask:"is a real-word error", parts:[
        "Please bring ",
        {t:"you", flag:true, why:"It should be “your.”"},
        " ",
        {t:"ID card", flag:false, why:"This one is correct."},
        " to the front desk. ",
        {t:"It’s", flag:false, why:"This is correct: “It is open.”"},
        " open ",
        {t:"form", flag:true, why:"It should be “from.”"},
        " 8 a.m. to 6 p.m. ",
        {t:"Their", flag:true, why:"It should be “There.”"},
        " is parking ",
        {t:"behind", flag:false, why:"This one is correct."},
        " the building."]},
      {id:"w1u6-l3-x4", after:5, type:"mcq", q:"Pita types the name “Siosaia” in an email on his phone, and it becomes “Sisal.” What caused this?", options:[
        {t:"The spell-checker found a spelling mistake", why:"A spell-checker marks a word; it doesn’t usually replace it as you type."},
        {t:"The grammar checker changed the word order", why:"Only one word changed, and the order is the same."},
        {t:"Autocorrect replaced a name it didn’t know", ok:true, why:"Autocorrect changes unknown words into common ones. Check names yourself."},
        {t:"The email app removed a letter to save space", why:"Email apps don’t shorten words."}]},
      {id:"w1u6-l3-x5", after:4, type:"match", q:"Match each error with the pass most likely to catch it.", pairs:[
        ["“Wednesday” in one line, “Thursday” in another","Names, numbers, dates and days","Check every day and date against the others."],
        ["“in the the hall”","Missing and doubled words","Reading aloud makes doubles easy to hear."],
        ["“there” for “their”","Spelling and look-alike words","Read slowly, word by word."],
        ["A file you forgot to attach","Links, files and who it goes to","This is the last check before you send."]]},
      {id:"w1u6-l3-x6", after:4, type:"mcq", q:"Which helps you see the typos in your own text?", options:[
        {t:"Reading the last sentence first, then the one before", ok:true, why:"You see sentences and words, not the story you already know."},
        {t:"Reading a little faster, so you keep your focus", why:"Speed makes your mind fill the gaps."},
        {t:"Reading in the same font and size you wrote it in", why:"The familiar look hides errors."},
        {t:"Reading it only once, very carefully", why:"One careful read misses more than several narrow passes."}]},
      {id:"w1u6-l3-x7", after:8, type:"sort", q:"Is each checklist line a revision question or a proofreading check?", buckets:["Revision question","Proofreading check"], items:[
        {t:"Is the request in the first two lines?", b:0, why:"This is about the point and the order, so revise it."},
        {t:"Is anything missing for this reader?", b:0, why:"This is about content, so revise it."},
        {t:"Does each paragraph do one job?", b:0, why:"This is about the shape, so revise it."},
        {t:"Do the days match the dates?", b:1, why:"This is a detail check, so proofread for it."},
        {t:"Did I write “its” for “it’s”?", b:1, why:"This is a look-alike word, so proofread for it."},
        {t:"Is the file attached?", b:1, why:"This is a final check before sending."}]},
      {id:"w1u6-l3-x8", after:8, type:"mcq", q:"Where should the lines of a personal error list come from?", options:[
        {t:"A published list of the most common errors that English learners make", why:"Those may not be yours. The list works because it is personal."},
        {t:"Your feedback, a checker’s marks and errors you find yourself", ok:true, why:"These show the mistakes you really make."},
        {t:"The settings of your spell-checker", why:"The checker doesn’t know your patterns."},
        {t:"A dictionary", why:"A dictionary helps fix an error, not find your patterns."}]}
    ],
    apply:{intro:"Try the read-aloud check and your checklist on real writing this week. You can come back to the lesson later.", tasks:[
      {t:"Read before you send", how:["Before you send three messages or emails this week, read each one aloud, or whisper it.","Note what you found: a missing word, a long sentence, a cold tone."]},
      {t:"Use your checklist", how:["Use your checklist on one longer text: a report, an application, a post.","Change one line that didn’t help, and add one error you found."]},
      {t:"Reflect", how:["Which pass found the most errors?","Which of your own errors came up again?","Don’t paste private or work-confidential text into online tools while you practice."]}
    ], proof:"Your request to Sam, listened to and fixed in the Writing Lab; six errors found in the school notice; and your own editing checklist."},
    read:[{book:"wordcrw", where:"“Revising”: “Lower Order Concerns” and “Editing”"},{book:"bcs", where:"Chapter 7, “Revising and Presenting Your Writing”: “Proofreading and Design Evaluation”"}],
    sources:[{t:"The Word on College Reading and Writing: Editing", url:"https://openoregon.pressbooks.pub/wrd/chapter/editing/"}]
  },
  {
    id:"w1u6-l4", title:"Feedback: ask for it, give it, use it", minutes:70,
    goals:["Ask for feedback in a way that gets useful answers","Give feedback that is exact, kind and fits the stage of the draft","Tell reader-response comments from directive comments","Decide what to do with each comment: act, test or decline"],
    hook:{q:"Lin asks a friend, “Can you look at my cover letter?” The friend replies, “Looks good!” What would most likely have gotten more useful feedback?", options:["Asking someone with more experience","Sending it to five friends at once","Saying who will read the letter, and asking two specific questions"], answer:2,
      reveal:"**Saying who will read it, and asking two specific questions.** A vague question gets a vague answer, even from an expert. “It’s for a bike shop owner. Is it clear which job I want? Is anything too long?” tells the reader what to look for. Five friends asked the same vague question may give five “Looks good!” answers."},
    learn:[
      {h:"Why another reader helps", body:[
        {lead:"Another reader can do the one thing you can’t: read your text without knowing what you meant."},
        "A reader shows you where they got lost, what they expected to find, and what they skipped. Fresh eyes (lesson 1) help, but a real second reader helps more, especially for texts with high stakes.",
        "Choose your reader with care. The best reader is someone like your real reader: a club member for a club notice, someone outside your field for a public text. A friend who is honest is worth more than an expert who is too busy to read carefully.",
        "Feedback is about the draft, not about you. Speaking units cover feedback in conversation ({{feedback-conversations}}). This lesson is about feedback on writing."
      ]},
      {h:"Ask for what you need", body:[
        "A good **[[feedback-request|feedback request]]** tells the reader five things:",
        {ol:["**Who the text is for.**","**What it should do.**","**How finished it is.** On an early draft, you want comments on the big things. On a nearly final draft, small things matter too.","**Two or three questions.**","**When you need it.**"]},
        {ex:"Can you look at this?", label:"Before"},
        {ex:"Could you read my cover letter before Friday? It’s for a part-time job at a bike shop, and the reader is the owner. It’s a second draft, so please ignore small errors for now. Two questions: Is it clear in the first paragraph which job I want? Is there anything you would cut?", label:"After"},
        "The second request takes a little longer to write. It tells the reader what to look for, so the answers are more useful."
      ]},
      {h:"Ask for feedback", body:[
        {h:"Your turn 1"},
        {lab:"write", tool:"draft", task:"w1u6-l4-s1", textLabel:"Your brief", words:[40,120], t:"Your turn 1: ask for feedback",
         prompt:"Write a feedback request for a text of your own: your request to Sam from lesson 1, or a real text you are working on. Include the reader, the purpose, how finished it is, two or three questions, and when you need the answers.",
         text:"**Ask for feedback.**\n\nWrite a short message asking someone to read a text of yours. Use your request to Sam from lesson 1, or a real text you are working on.\n\nYour message should say:\nwho will read the text,\nwhat the text should do,\nhow finished it is,\ntwo or three specific questions,\nand when you need the feedback.\n\nYou don’t have to send it, but you can. Don’t include private details about other people.",
         rubric:["It says who will read the text","It says what the text should do","It says how finished the draft is","It asks two or three specific questions","It says, politely, when I need the feedback"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Hi Zainab, could you read a short email before Thursday? I’m asking my manager, Sam, for a standing desk, and I want a yes. It’s nearly final. Two questions: Is the request clear in the first two lines? Does any sentence sound too pushy or too apologetic? Thanks!", label:"Model answer to Your turn 1"},
        "It names the reader (Sam) and the purpose (a yes), says the draft is nearly final, and asks two questions that Zainab can answer quickly."
      ]},
      {h:"Give feedback that helps", body:[
        "When someone asks you for **[[peer-feedback|feedback]]**, answer their questions first. Then:",
        {list:["**Say what works, exactly.** “The first line tells me what you want” helps more than “Nice!”","**Describe your reading.** “I got lost here.” “I expected the date earlier.” This is **[[reader-response-feedback|reader-response feedback]]**: it tells the writer what happened in a reader’s head, which only a reader can know.","**Suggest a change, if they want it.** “Try moving the request to the start.” This is **[[directive-feedback|directive feedback]]**. Use it when you are sure, and when the writer asked for suggestions.","**Choose two or three points.** Twenty comments bury the important ones.","**Fit the stage.** On an early draft, comment on purpose and order, not commas."]},
        {table:[["Less helpful","More helpful"],["Good!","The first line tells me exactly what you need. Keep it."],["Confusing.","In paragraph 2, I couldn’t tell which meeting you meant."],["Too long.","Paragraphs 3 and 4 say the same thing. I’d keep one."]]},
        "Be kind and honest at the same time by talking about the text, not the person. “This sentence is hard to follow” is about the text. “You write confusingly” is about the person."
      ]},
      {h:"Give feedback on a draft", body:[
        {h:"Your turn 2"},
        "Malik asks you: “Is it clear what readers should do? Is anything too long?” Read his draft, then write four short comments in notes or on paper: one thing that works (exactly), two reader-response comments, and one suggestion.",
        {ex:"Repair Café\n\nMany people throw away things that could be fixed. This is bad for the environment and it wastes money. At our Repair Café, volunteers help you fix small things like lamps, clothes, bikes and toasters. The volunteers are very skilled. Some of them have been fixing things for over 40 years! Our first Repair Café was a great success and 30 people came. Bring your broken item and we will try to fix it for free. It is at the community center.", label:"Malik’s draft for a neighborhood newsletter"},
        "Model comments are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"What works: the list “lamps, clothes, bikes and toasters” made me think of my own broken lamp right away.\n\nReader response 1: I wanted to go, but I couldn’t find when. I looked for a date and a time, and there isn’t one.\n\nReader response 2: The first two sentences felt like a lecture before I knew what the event was.\n\nSuggestion: start with the event (“Bring your broken lamp, bike or toaster to our free Repair Café on…”), and add the date and time.", label:"Model comments for Malik"},
        "The comments answer Malik’s two questions first: it is clear what readers should do, but the date and time are missing, and the opening is long. None of them says only “good” or “bad.”"
      ]},
      {h:"Use feedback well", body:[
        "Read all the comments once before you change anything. Then decide what to do with each one:",
        {table:[["Decision","When","Example"],["Act","You agree, or two readers say the same thing","Two readers couldn’t find the date: add it"],["Test","You are not sure","Try the new opening, and read both versions aloud"],["Decline","It doesn’t fit your reader or purpose","“Make it funnier” for a formal complaint"]]},
        {fig:'<svg viewBox="0 0 340 250"><defs><marker id="w1u6a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="30" y="8" width="230" height="38" rx="8" stroke-width="2"/><text x="145" y="32" text-anchor="middle">Ask, with questions</text><rect class="d-lup" x="30" y="56" width="230" height="38" rx="8" stroke-width="2"/><text x="145" y="80" text-anchor="middle">Read all the comments</text><rect class="d-gold" x="30" y="104" width="230" height="38" rx="8" stroke-width="2"/><text x="145" y="128" text-anchor="middle">Act · test · decline</text><rect class="d-gold" x="30" y="152" width="230" height="38" rx="8" stroke-width="2"/><text x="145" y="176" text-anchor="middle">Revise</text><rect class="d-sage" x="30" y="200" width="230" height="38" rx="8" stroke-width="2"/><text x="145" y="224" text-anchor="middle">Thank, say what changed</text><path class="d-ink" d="M145 46 V54 M145 94 V102 M145 142 V150 M145 190 V198" stroke-width="2" marker-end="url(#w1u6a4)" fill="none"/><path class="d-ink" d="M260 219 C318 219 318 27 262 27" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#w1u6a4)"/></svg>', alt:"Five boxes from top to bottom: ask, with questions; read all the comments; act, test or decline; revise; thank and say what changed. A dashed arrow goes from the last box back to the first, for the next draft.", cap:"Using feedback: a loop you can repeat for each draft."},
        "Look for patterns. If two readers stumble in the same place, there is a real problem there, even if they suggest different fixes and you choose a third. You are the writer, so you decide."
      ]},
      {h:"Use feedback on a scene", body:[
        "For a long text with many comments, a **feedback log** helps: a list of comments with your decision and the reason. Then thank your readers and tell them what you changed. They will read for you again.",
        {h:"Your turn 3"},
        "A writer asked two readers about a short scene: “Does the scene work? Where did you lose interest?” Here are their comments:",
        {ol:["Reader A: “Mara is ‘nervous,’ ‘scared,’ ‘shy,’ ‘relieved,’ ‘embarrassed’ and ‘happy.’ It reads like a list of feelings, and I started to skim.”","Reader B: “I couldn’t picture the office at all.”","Reader A: “Could Mara be a man? I’d find it more relatable.”","Reader B: “The last line tells me she was proud. I’d rather see something she does.”"]},
        "On paper, decide act, test or decline for each comment, with a reason. Then revise the scene in the lab.",
        {lab:"write", tool:"draft", task:"w1u6-l4-s3", start:"story-telling-not-showing", textLabel:"Your brief", words:[80,220], t:"Your turn 3: use feedback on a scene",
         prompt:"The lab opens a short scene about Mara’s first day at a new job. Read the four comments in the brief. On paper, write one line for each: act, test or decline, and why. Then revise the scene.",
         text:"**Use feedback on a scene.**\n\nThe writer asked two readers: “Does the scene work? Where did you lose interest?”\n\n**The comments:**\n1. Reader A: “Mara is ‘nervous,’ ‘scared,’ ‘shy,’ ‘relieved,’ ‘embarrassed’ and ‘happy.’ It reads like a list of feelings, and I started to skim.”\n2. Reader B: “I couldn’t picture the office at all.”\n3. Reader A: “Could Mara be a man? I’d find it more relatable.”\n4. Reader B: “The last line tells me she was proud. I’d rather see something she does.”\n\n**Your job:** on paper, decide act, test or decline for each comment, with a reason. (Notes on paper don’t count in the word total.) Then revise the scene. You may invent small details (a sound, an object, an action), but keep the same events.",
         rubric:["I wrote a decision and a reason for each of the four comments","I acted on at least two comments","I gave a reason for every comment I declined","Most feelings are shown through actions or details, not named","The ending shows something Mara does"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"1. Act: show the feelings through actions and details instead of naming them.\n2. Act: add two or three details of the office.\n3. Decline: the question was about the scene, and changing Mara doesn’t fix a problem in it.\n4. Act: end on an action.", label:"Model decisions"},
        {ex:"On her first morning, Mara checked the address on her phone three times before she went in. The office smelled of coffee and new carpet. Every head turned when the door clicked shut behind her.\n\n“You must be Mara!” The manager shook her hand with both of hers, and Mara let out the breath she had been holding.\n\nAt ten, she stood up to introduce herself. Her voice came out too high, and she forgot the name of her last job. Someone coughed.\n\nAt lunch, a coworker slid a chair over. “On my first day, I called the boss by the wrong name,” he said. Mara laughed.\n\nAt six, she wrote her name on a sticky note and pressed it onto her new screen.", label:"A model revision"},
        "The feelings are now shown, not named: Mara checks the address three times and lets out a held breath, and her voice comes out too high. The office has a smell and a sound. The last line shows pride through an action, so the reader feels it without being told.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["“Can you look at this?”","Say who it’s for, and ask two or three questions"],["Twenty comments on everything","Two or three points that matter most"],["Only “Good!” or “Confusing.”","Say exactly what works, and where you got lost"],["Commas on an early draft","Comment on the purpose and order first"],["Doing everything every reader says","Act, test or decline: you decide"]]}
      ]},
      {h:"Key words", body:[
        {terms:["feedback-request","peer-feedback","reader-response-feedback","directive-feedback"]}
      ]}
    ],
    try:[
      {id:"w1u6-l4-x1", after:1, type:"mcq", q:"Which feedback request will most likely get useful answers?", options:[
        {t:"Can you check this when you have a minute?", why:"The reader doesn’t know what to look for."},
        {t:"Could you fix all the grammar and spelling and send me the corrected version?", why:"It asks the reader to do the work, and only for small things."},
        {t:"It’s an early draft for new members. Is the order clear? Is anything missing?", ok:true, why:"It says who it is for and how finished it is, and it asks two questions."},
        {t:"Please tell me everything that is wrong with it.", why:"It is too broad: the important points may get lost."}]},
      {id:"w1u6-l4-x2", after:4, type:"sort", q:"Is each comment reader-response feedback or directive feedback?", buckets:["Reader response","Directive"], items:[
        {t:"I got lost in the second paragraph.", b:0, why:"It describes what happened while reading."},
        {t:"Move the date to the first line.", b:1, why:"It tells the writer what to change."},
        {t:"I expected to find the price, but I didn’t.", b:0, why:"It reports what the reader looked for."},
        {t:"Cut paragraph 3.", b:1, why:"This is a direct instruction."},
        {t:"By the end, I still wasn’t sure what you wanted me to do.", b:0, why:"It describes the reader’s experience."},
        {t:"Use “because” instead of “due to the fact that.”", b:1, why:"It suggests a specific change."}]},
      {id:"w1u6-l4-x3", after:4, type:"mcq", q:"Which comment is the most useful to a writer?", options:[
        {t:"Really nice work overall, I enjoyed reading it a lot!", why:"It is kind, but it doesn’t say what works."},
        {t:"It’s a bit too long and could probably be shorter in places.", why:"It doesn’t say which places, so the writer can’t act on it."},
        {t:"This needs to be better before you send it.", why:"It doesn’t say how to make it better, so it gives nothing to act on."},
        {t:"I stopped reading at paragraph 3. It repeats paragraph 2.", ok:true, why:"It says where, what happened, and why."}]},
      {id:"w1u6-l4-x4", after:4, type:"mcq", q:"Bongani shares an early first draft of a proposal. What should his readers mostly comment on?", options:[
        {t:"Commas and spelling", why:"Those can wait; the sentences may change."},
        {t:"The purpose, the content and the order", ok:true, why:"On an early draft, the big things matter most."},
        {t:"The font and the page layout", why:"Layout comes much later."},
        {t:"The word choice in every sentence", why:"It is too detailed for an early draft."}]},
      {id:"w1u6-l4-x5", after:7, type:"match", q:"Match each comment with a sensible decision.", pairs:[
        ["Two readers couldn’t find the deadline","Act","When two readers have the same problem, fix it."],
        ["One reader suggests a new opening, and you aren’t sure","Test","Try both versions and compare."],
        ["“Add some jokes” on a formal complaint letter","Decline","It doesn’t fit the reader or the purpose."]]},
      {id:"w1u6-l4-x6", after:7, type:"mcq", q:"Two readers stumble in the same paragraph, but they suggest different fixes. What does this most likely mean?", options:[
        {t:"The readers disagree with each other, so you can safely ignore both comments", why:"They agree on the problem; they only disagree on the fix."},
        {t:"There is a real problem there, and you choose how to fix it", ok:true, why:"A shared stumble is a strong sign. The fix is the writer’s choice."},
        {t:"You must use the first reader’s fix", why:"Neither fix is required. You decide."},
        {t:"The paragraph is too short", why:"Nothing says length is the problem."}]},
      {id:"w1u6-l4-x7", after:4, type:"spot", q:"Here is some feedback on a flyer. Tap the comments that are too vague to act on.", ask:"is too vague", parts:[
        {t:"Great!", flag:true, why:"It doesn’t say what is great, so the writer can’t tell what to keep."},
        " ",
        {t:"The headline tells me at once what the event is.", flag:false, why:"This is exact praise, so the writer knows what to keep."},
        " ",
        {t:"Some parts are weird.", flag:true, why:"It doesn’t say which parts, or what is weird about them."},
        " ",
        {t:"I couldn’t find the price.", flag:false, why:"This is reader response, and it is clear and useful."},
        " ",
        {t:"Make it better.", flag:true, why:"It gives no direction at all."}]},
      {id:"w1u6-l4-x8", after:7, type:"mcq", q:"Ji-woo’s reader suggests making her complaint letter “more emotional.” She thinks calm facts will work better with this company. What should she do?", options:[
        {t:"Decline it, and note her reason", ok:true, why:"It doesn’t fit her reader or purpose. A short note of her reason helps later."},
        {t:"Accept it, because a reader’s view is always right", why:"Feedback is information, not an order."},
        {t:"Ask the reader to stop giving her feedback", why:"One comment she declines doesn’t make the reader useless."},
        {t:"Start the whole letter again", why:"Nothing suggests the letter needs rewriting."}]}
    ],
    apply:{intro:"Ask for and give feedback on real writing this week. You can come back to the lesson later.", tasks:[
      {t:"Ask one person", how:["Choose a real text with some stakes: an application, a notice, a long email.","Send a feedback request with the reader, purpose, stage, two or three questions and a date.","Don’t share private or work-confidential text with someone who shouldn’t see it."]},
      {t:"Use what you get", how:["Read all the comments once.","Decide act, test or decline for each, with a reason.","Revise, then thank the reader and say what you changed."]},
      {t:"Reflect", how:["Which comment helped most? Was it reader response or directive?","Did you decline anything? Why?"]}
    ], proof:"A feedback request in the Writing Lab, four comments on Malik’s draft, and Mara’s scene revised from four comments, with a decision for each."},
    read:[{book:"bcs", where:"Chapter 8, “Feedback in the Writing Process”"},{book:"twe2", where:"Section 4.6 “Peer Review Strategies”"}],
    sources:[{t:"Business Communication for Success (University of Minnesota Libraries, 2015)", url:"https://open.lib.umn.edu/businesscommunication/"},{t:"Technical Writing Essentials, expanded 2nd edition (2026)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"}]
  },
  {
    id:"w1u6-l5", title:"Writing tools and AI assistants", minutes:60,
    goals:["Decide whether to accept, change or ignore a checker’s suggestion","Use an AI assistant for ideas, options and checks while you stay the writer","Spot invented facts, changed meaning and a flat voice in a suggested rewrite","Ask a tool for one clear job, with no private details in the prompt"],
    hook:{q:"Ana asks an AI assistant to make her email to a supplier shorter. The new version begins, “As agreed in our call on March 3, …” Ana never had that call. What happened?", options:["The tool found the call in her calendar","The tool wrote a likely-sounding detail that isn’t true","The tool corrected a grammar mistake"], answer:1,
      reveal:"**It wrote a likely-sounding detail that isn’t true.** AI writing assistants produce words that are likely to fit, based on patterns in huge amounts of text. Most of the time this sounds right, and sometimes it is false. If Ana sends the email, the false detail is hers. Tools can help a writer, but the writer checks and decides."},
    learn:[
      {h:"Tools that check your writing", body:[
        {lead:"Writing tools catch things you miss. They can also be wrong, and they can’t know what you mean."},
        {table:[["Tool","Good at","Can’t see"],["Spell-checker","Misspelled words","A real word in the wrong place"],["Grammar checker","Agreement, some missing words, some punctuation","What you meant"],["Style checks, like the lab’s Check","Long sentences, passives, filler","Whether you need them"],["Readability score","Long sentences and long words","Meaning, order, layout, the reader"]]},
        "A [[grammar-checker|grammar checker]] also marks some correct sentences as wrong. A [[readability-formula|readability formula]] such as Flesch–Kincaid counts only sentence length and syllables (Unit 2). In a 2000 article, Janice Redish made three points about these formulas. They were built for school texts. They ignore the reader, the content and the layout. And testing with real readers tells you more. A poor score is a reason to look again, not a grade."
      ]},
      {h:"Accept, change or ignore", body:[
        "Treat each suggestion as a question, not an order. Ask: does it keep my meaning? Does it fit my reader?",
        {ex:"1. Your text: “The bridge was built in 1890.”\nTool: “Passive voice. Try the active.”\nDecision: ignore. Who built it doesn’t matter here; the bridge is the topic. (Unit 2 shows when the passive fits.)\n\n2. Your text: “The repair may take longer.”\nTool: “Sound more confident: ‘The repair will take longer.’”\nDecision: ignore. You don’t know yet, so “may” is honest.\n\n3. Your text: “Please send it to Mr. Chen and I.”\nTool: “Mr. Chen and me.”\nDecision: accept. After “to,” use “me.”", label:"Three suggestions, three decisions"},
        "Two of the three suggestions would have made this text worse. Checkers are useful, but they guess. For more on what checkers get right and wrong, see {{ai-language-tools}}."
      ]},
      {h:"Judge a checker’s marks", body:[
        {h:"Your turn 1"},
        {lab:"write", tool:"check", task:"w1u6-l5-s1", start:"notice-unclear", textLabel:"Your brief", t:"Your turn 1: judge a checker’s marks",
         prompt:"The lab opens a building notice about a water shutoff. Run Check and read the marks. Choose five, and decide for each: accept, change or ignore. Write your decisions on paper, then make the changes you chose.",
         text:"**Judge a checker’s marks.**\n\nThe notice tells residents that the water will be off. The Check tool marks long sentences, passive verbs, heavy nouns, filler and repeated words. Some marks point to real problems. Some don’t.\n\n1. Run **Check** and read the marks.\n2. Choose five marks, of at least two kinds.\n3. On paper or in your notes (not in the lab), write one line for each: the words, your decision (accept, change or ignore) and why. If you type them in the lab, Check will mark your notes too.\n4. Make the changes you chose. Keep every fact: the 14th, 9 a.m., about six hours, store water, questions to the office.",
         rubric:["I wrote a decision and a reason for five marks","I chose marks of at least two kinds","For any mark I ignored, I said why the words were fine","Every fact in the notice is still there","I kept one honest hedge about the six hours"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"1. “will be carried out by contractors” (passive). Change: “Contractors will replace the main water pipe.” Say who does what.\n2. “The work is scheduled for the 14th” (passive). Ignore: the work is the topic, and who scheduled it doesn’t matter.\n3. “It should be noted that” (filler). Accept: cut it.\n4. The first sentence (54 words). Accept: split it, and put the point first.\n5. “Any inconvenience that may be caused is regretted” (passive). Change: “We’re sorry for the trouble.”", label:"Model decisions"},
        {ex:"The water will be off on the 14th, from 9 a.m., for about six hours. Contractors are replacing the main water pipe. Please store some water before then.", label:"A model opening"},
        "The checker was right about where to look. You decided what to do: one passive stayed, and “about six hours” kept the honest doubt from the original."
      ]},
      {h:"What AI assistants can do for a writer", body:[
        "An **[[ai-assistant|AI assistant]]** is a chat tool built on a [[large-language-model|large language model]]: a program trained on huge amounts of text to produce likely next words. Unless it is connected to a web search, it doesn’t look facts up. Even with a search, it can mix things up.",
        "Used well, it can help you think and check, while you stay the writer:",
        {list:["**Ideas:** “Give me ten questions a new club member might ask.”","**Options:** “Give me three shorter versions of this subject line.” You pick one, or write a fourth.","**A check against your list:** “Does this email say what I want and by when? Don’t rewrite it; just answer.”","**Explanations:** “When do I use ‘fewer’ and when ‘less’?” Then check the answer in a dictionary or style guide.","**A practice reader:** “Read this as a busy landlord. What would you ask me?”"]},
        "In each case, the tool gives options or questions, and you choose. For more on clear prompts, see {{prompting-well}}.",
        {tip:"Nothing in this course requires an AI tool. Every task works with paper, a pen and the Writing Lab."}
      ]},
      {h:"The risks", body:[
        {list:["**Invented facts and sources.** Fluent text can be false: wrong dates, events that never happened, quotes and books that don’t exist. This is called [[hallucination]]. The MLA advises following any source an AI tool names back to the original and citing the original, because the AI may have invented it.","**Changed meaning.** A “smoother” version can drop your hedge (“may” becomes “will”), add a promise or change the tone.","**A flat voice.** AI text tends toward common, safe wording. It can replace your exact details (“the bread stall that opens at 6 a.m.”) with general ones (“a vibrant local market”).","**Privacy.** What you type may be stored by the company, and some tools use it to train their models. Don’t paste private, personal or work-confidential text. For more on privacy and on saying when you used a tool, see {{ai-privacy-disclosure}}.","**Rules.** Schools, employers, publishers and contests have different rules. Lesson 6 covers them."]},
        {fig:'<svg viewBox="0 0 340 250"><defs><marker id="w1u6a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="20" y="8" width="300" height="38" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">You write the draft</text><rect class="d-panel" x="20" y="56" width="300" height="38" rx="8" stroke-width="2"/><text x="170" y="80" text-anchor="middle">A tool suggests</text><rect class="d-gold" x="20" y="104" width="300" height="38" rx="8" stroke-width="2"/><text x="170" y="128" text-anchor="middle">You check: facts, meaning, voice</text><rect class="d-gold" x="20" y="152" width="300" height="38" rx="8" stroke-width="2"/><text x="170" y="176" text-anchor="middle">You decide: accept, change, ignore</text><rect class="d-sage" x="20" y="200" width="300" height="38" rx="8" stroke-width="2"/><text x="170" y="224" text-anchor="middle">You say how you used it, if needed</text><path class="d-ink" d="M170 46 V54 M170 94 V102 M170 142 V150 M170 190 V198" stroke-width="2" marker-end="url(#w1u6a5)" fill="none"/></svg>', alt:"Five steps from top to bottom. You write the draft. A tool suggests. You check facts, meaning and voice. You decide to accept, change or ignore. You say how you used it, if needed.", cap:"Using a writing tool honestly: the tool suggests, and you do everything else."}
      ]},
      {h:"Judge a suggested rewrite", body:[
        {h:"Your turn 2"},
        "Kofi asked an AI assistant to “make this more professional.” Compare the two versions. In notes or on paper, list every change and write **accept** or **reject**, with one reason each.",
        {ex:"Hi Mr. Petrov, thank you for fixing the gate last week. The latch still sticks a little when it rains, though it may just need oil. Could you take a look when you’re next in the building? No rush. Kofi", label:"Kofi’s message"},
        {ex:"Dear Mr. Petrov,\n\nI hope this message finds you well. Thank you for your excellent work on the gate repair completed on Wednesday, May 6. Unfortunately, the latch is still not functioning correctly in wet weather and will need to be replaced. I would appreciate it if you could address this matter at your earliest convenience.\n\nBest regards,\nKofi", label:"The suggested rewrite"},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {table:[["Change","Decision","Why"],["“on Wednesday, May 6”","Reject","An invented date. Kofi wrote “last week.”"],["“will need to be replaced”","Reject","Kofi thought it may need oil. Now it sounds like a costly repair."],["“at your earliest convenience”","Reject","Kofi wrote “No rush.” This adds pressure."],["“I hope this message finds you well”","Reject","A phrase that adds nothing for this reader."],["“Dear… Best regards”","Either","Fine if the relationship is formal. “Hi” matched Kofi’s tone."]]},
        "Kofi’s original was already clear, polite and true. The rewrite is longer and sounds more formal, but it changes two facts and the tone. “More professional” is a vague request, so the tool guessed. A clearer prompt would have helped. Still, the checking is Kofi’s job."
      ]},
      {h:"Ask for one job", body:[
        "A vague prompt makes the tool guess. A clear prompt names one job, says what must not change, and leaves out anything private.",
        {ex:"Make this more professional.", label:"Before"},
        {ex:"Check this message for spelling and grammar only. Don’t change the meaning or the tone. List each change you suggest.", label:"After"},
        {h:"Your turn 3"},
        "Rewrite each prompt so it asks for one clear job and keeps you the writer. Remove anything private. Write in notes or on paper.",
        {ol:["“Make my email better.”","“Here is my email to my landlord, Mr. Diaz, at 14 Elm Road, apartment 3B. Fix it.”","“Write a cover letter for me.”"]},
        "Models are at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ol:["“Does this email say clearly what I want and by when? Don’t rewrite it; just answer.”","“Here is an email to my landlord. Is the request clear, and is the tone polite but firm? Don’t rewrite it.” (It gives no name and no address.)","“List ten questions an employer might ask about my experience, so I can plan my cover letter.”"]},
        "Each prompt names one job and keeps the writing yours. For a job application or a course, check the rules on AI first (lesson 6).",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Accepting every suggestion","Ask: does it keep my meaning and fit my reader?"],["Asking a tool to “make it better”","Ask for one job: options, a check, an explanation"],["Pasting private text into an online tool","Remove names and details, or don’t paste it"],["Trusting a source the tool names","Find the original and check it"],["Reading only the new version","Compare it with yours, change by change"]]}
      ]},
      {h:"Key words", body:[
        {terms:["grammar-checker","readability-formula","ai-assistant","large-language-model","hallucination"]}
      ]}
    ],
    try:[
      {id:"w1u6-l5-x1", after:0, type:"match", q:"Match each tool with something it can’t see.", pairs:[
        ["Spell-checker","A real word in the wrong place","“form” for “from” is spelled correctly."],
        ["Grammar checker","What you meant","It checks patterns, not your intention."],
        ["Readability score","Whether the order of ideas is clear","It counts only sentence and word length."],
        ["Style checks","Whether you need that passive","They flag patterns; you decide."]]},
      {id:"w1u6-l5-x2", after:1, type:"mcq", q:"Tariq is writing to a customer whose order went wrong. A checker marks “Mistakes were made with your order” as passive. What should he do?", options:[
        {t:"Ignore it, because a passive verb is never a real problem in an email", why:"Here the passive hides who made the mistake, and the customer wants to know."},
        {t:"Change it to “We made a mistake with your order”", ok:true, why:"The reader needs to know who is responsible, so the active is better here. This time the checker pointed to a real problem."},
        {t:"Delete the sentence, so the email is shorter and the customer notices less", why:"The customer needs to hear that someone takes responsibility."},
        {t:"Add “by someone” at the end", why:"That still hides who made the mistake."}]},
      {id:"w1u6-l5-x9", after:3, type:"mcq", q:"In a notice, a checker marks “Questions can be directed to the office” as passive. What is the best decision?", options:[
        {t:"Ignore it, because passive verbs are always fine in notices", why:"Sometimes the passive fits, but here it hides who should act: the reader."},
        {t:"Change it to “Questions can be sent to the office”", why:"It is still passive, and still vague about who acts."},
        {t:"Delete it, because notices don’t need contact details", why:"Readers need to know where to ask."},
        {t:"Change it: “If you have questions, please ask the office.”", ok:true, why:"The reader is the one who acts, so speak to them."}]},
      {id:"w1u6-l5-x10", after:4, type:"mcq", q:"Which prompt keeps you the writer?", options:[
        {t:"“List five questions a reader might ask about my report on the new bus routes.”", ok:true, why:"It asks for ideas. You choose and write."},
        {t:"“Write my report on the new bus routes for me.”", why:"The tool becomes the writer."},
        {t:"“Rewrite my report on the new bus routes so it sounds better.”", why:"The job is vague, so the tool will guess and may change facts."},
        {t:"“Turn my notes on the bus routes into a finished report.”", why:"The tool writes the report; you only hand in its text."}]},
      {id:"w1u6-l5-x3", after:5, type:"mcq", q:"An AI assistant adds a quote from a book to Lucas’s article. What should he do before he uses it?", options:[
        {t:"Use it, because the tool quoted it word for word", why:"AI tools can invent quotes that sound real."},
        {t:"Ask the same tool whether the quote is real", why:"The tool can be wrong about that too."},
        {t:"Find the book and check that the quote is in it", ok:true, why:"Check the original, and cite the original, as the MLA advises."},
        {t:"Keep the quote and remove the author’s name", why:"That hides the source and doesn’t check it."}]},
      {id:"w1u6-l5-x4", after:5, type:"sort", q:"Is each use of an AI assistant reasonable or risky?", buckets:["Reasonable","Risky"], items:[
        {t:"Asking for five questions a new tenant might ask", b:0, why:"It gives you ideas that you then check and choose from."},
        {t:"Pasting a coworker’s medical note to “make it clearer”", b:1, why:"This is private information about someone else."},
        {t:"Asking for three shorter subject lines, then choosing one", b:0, why:"It gives you options, and you stay the writer."},
        {t:"Handing in AI-written work where your own work is required", b:1, why:"It breaks the rules and can count as cheating."},
        {t:"Accepting a rewrite without reading what changed", b:1, why:"It may change facts, meaning or tone."},
        {t:"Asking what “fewer” and “less” mean, then checking a dictionary", b:0, why:"This is an explanation that you check yourself."}]},
      {id:"w1u6-l5-x5", after:5, type:"mcq", q:"Which change is an example of the **flat voice** risk?", options:[
        {t:"“the bread stall that opens at 6 a.m.” becomes “a vibrant local market”", ok:true, why:"An exact detail became a general phrase."},
        {t:"“recieve” becomes “receive”", why:"This is a spelling fix, not a change of voice."},
        {t:"A 40-word sentence becomes two shorter sentences", why:"This is a useful edit that keeps the content."},
        {t:"“Hi Sam” becomes “Hello Sam”", why:"This barely changes the voice."}]}
    ],
    apply:{intro:"Try one tool on real writing this week. You can do it at any time and come back to the lesson later.", tasks:[
      {t:"Judge suggestions", how:["Run a checker (the Writing Lab’s Check, or your app’s) on one real text.","For five suggestions, write accept, change or ignore, and why."]},
      {t:"Ask for one job", how:["If you choose to try an AI assistant, ask for options or a check, not a rewrite.","Remove names and private details first, and compare what changed.","Don’t paste private or work-confidential text into online tools."]},
      {t:"Reflect", how:["Which suggestion would have changed your meaning?","Which kind of mark do you ignore most often? Why?"]}
    ], proof:"Five decisions on the notice in the Writing Lab, notes on Kofi’s suggested rewrite, and three prompts rewritten to ask for one job."},
    read:[{book:"caw", where:"Section 6.1 “Emailing”: “Using AI to Help Write Emails”"},{book:"twe2", where:"Section 1.4 “Gen AI and Technical Writing”"}],
    sources:[{t:"MLA Style Center: Citing generative AI (updated and revised, August 13, 2025)", url:"https://style.mla.org/citing-generative-ai-updated-revised/"}]
  },
  {
    id:"w1u6-l6", title:"Honest use, and your final revision", minutes:55,
    goals:["Follow the rules on AI use, and ask when you aren’t sure","Write a short disclosure note that says what a tool did","Cite AI-made content in MLA style, and read an APA reference","Revise the starting request again and compare the two versions"],
    hook:{q:"Priya’s evening course allows AI tools “if students say how they used them.” She used one to suggest a title for her report. What should she do?", options:["Add a short note saying the tool suggested the title","Nothing, because a title is too small to mention","Remove the title and write a new one herself"], answer:0,
      reveal:"**Add a short note.** The rule says to say how she used the tool, and the title is part of her work. One sentence is enough: what the tool did, and what she did. Rules differ between courses, workplaces and publishers, so the first step is always to read them."},
    learn:[
      {h:"Four rules for honest use", body:[
        {lead:"Most rules about AI in writing come down to one idea: be clear about who did what."},
        {ol:["**Follow the rules first.** Your course, employer or publication decides what is allowed. If you aren’t sure, ask before you use a tool, not after.","**Say what the tool did**, such as giving ideas, drafting, editing or translating.","**Check every fact and source** yourself.","**Don’t present AI text as your own** where your own work is expected. That can count as cheating."]},
        "Rules differ. A course may allow AI for ideas but not for drafting. An employer may ban pasting client text into any online tool. A contest may not allow AI at all.",
        {warn:"**A myth:** “An AI detector can prove who wrote a text.” Detectors make mistakes, so a detector score is not proof. Saved drafts and an honest note show your work better."}
      ]},
      {h:"Disclosure notes", body:[
        "An **[[ai-disclosure|AI disclosure]]** is a short note that says what you used and how.",
        {ex:"I used AI.", label:"Before: too vague"},
        {ex:"I used an AI assistant to suggest three subject lines and to check my draft against my checklist. I wrote the email myself and checked every fact.", label:"After: what the tool did, and what I did"},
        "A useful note names the tool (or says “an AI assistant”), says what it did, and says what you did yourself. Put it where your rules say: at the end, in a footnote, or in a cover message."
      ]},
      {h:"Write a disclosure note", body:[
        {h:"Your turn 1"},
        {ex:"Alma wrote a report for her evening course. On November 2, 2026, she used an AI tool called WordWren (model WW-3, made by Hollow Pine AI, at wordwren.example.com). Her prompt was “Suggest a clearer title for a report on evening library hours.” She also asked it to list questions a reader might ask. Her course allows this if students say how they used AI and cite it in MLA style.", label:"The situation (the tool and the company are invented)"},
        "Write a disclosure note for Alma, one or two sentences, in notes or on paper. Keep the situation: you will need it again in Your turn 2.",
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"I used WordWren, an AI assistant, to suggest a clearer title and to list questions a reader might ask. I chose the title, and I wrote and checked the whole report myself.", label:"Model disclosure note"},
        "The note says what the tool did (a title, a list of questions) and what Alma did (chose, wrote, checked). It doesn’t need the date or the link: those go in the citation."
      ]},
      {h:"Citing AI in school and published work", body:[
        "If you write for a course or for publication, you may also need an **[[ai-citation|AI citation]]**. If you don’t, you can skip to “Your final revision.”",
        "Each style guide has its own format, and the formats changed in 2025. Many library guides still show older ones, so check the style guide’s current page and your course rules.",
        "**MLA**, a style used in many language and literature courses, doesn’t treat the tool as the author. The entry starts with what was made, including your prompt:",
        {ex:"“List five questions new volunteers might ask” prompt. QuillMate, model QM-2, Brightfield Labs, 14 Oct. 2026, quillmate.example.com.", label:"An MLA entry (invented tool; the name QuillMate goes in italics)"},
        {table:[["Part","In this entry"],["What was made, with the prompt","“List five questions new volunteers might ask” prompt"],["The tool (the container)","QuillMate"],["The model","model QM-2"],["The company","Brightfield Labs"],["The date it was made","14 Oct. 2026"],["The link","quillmate.example.com"]]},
        "The tool is the container, like a website that holds a page. In the text, a short form of the title is enough: (“List five questions”)."
      ]},
      {h:"One APA example", body:[
        "**APA**, a style used in many science and social science courses, names the company as the author, because AI can’t be an author. The prompt isn’t part of the reference. Instead, you say how you used the tool in your text, for example in the Method section of a report.",
        {ex:"Brightfield Labs. (2026, October 14). *Questions new volunteers might ask* [Generative AI chat]. QuillMate/QM-2. https://qm.example.com/s/4821", label:"An APA reference for one chat (invented tool)"},
        "The title in italics is one you write to describe the chat. The link is the chat’s share link, if the tool gives one. For other cases, see [APA Style’s page on citing generative AI](https://apastyle.apa.org/blog/cite-generative-ai-references)."
      ]},
      {h:"Write an MLA entry", body:[
        {h:"Your turn 2"},
        "Use Alma’s situation from Your turn 1. Write an MLA works-cited entry for the title suggestion, in notes or on paper. Follow the pattern: “Prompt” prompt. *Tool*, model, Company, date, link.",
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"“Suggest a clearer title for a report on evening library hours” prompt. WordWren, model WW-3, Hollow Pine AI, 2 Nov. 2026, wordwren.example.com.", label:"Model MLA entry (the tool name, WordWren, is in italics)"},
        "The entry follows the 2025 pattern: no author, the prompt as the title, the tool as the container, then the model, the company, the date and the link."
      ]},
      {h:"Your final revision", body:[
        "Now revise Riley’s request again, using the whole unit. The lab can show your starting version beside the new one: tap **⇄ Before and after** at the top of the task. Try not to look at it until you finish.",
        {h:"Your turn 3"},
        {lab:"write", tool:"draft", task:"w1u6-l1-s0-after", start:"persuade-weak", textLabel:"Your brief", words:[60,180], t:"Final task: Riley’s request, again",
         prompt:"Revise and edit Riley’s request again, using the whole unit: the five revision questions, cutting, reading aloud and your checklist. Use only the facts in the brief. When you finish, tap ⇄ Before and after to compare with your starting version.",
         text:"**Final task: Riley’s request, again.**\n\nRiley wants a standing desk: a desk that moves up and down, so you can sit or stand. Riley’s draft to the manager, Sam, is in the lab.\n\n**What Riley knows:**\nRiley spends about seven hours a day at the desk, entering orders.\nRiley’s back is often stiff by mid-afternoon.\nAn adjustable desk frame costs about $320, and the office has an equipment budget for this year.\nTwo people on Riley’s team already use one.\nThe equipment budget closes on the 30th, so Sam would need to approve it before then.\nRiley can fill out the equipment request form today.\n\n**This time:**\nFirst, answer the five revision questions on paper.\nThen revise it: put the request first, then the reasons, then the next step.\nNext, cut what does no work, and listen to it read aloud.\nFinally, go through your checklist.\n\nYou may ask a person for feedback. You don’t need AI. If you use it, add a one-line note at the end saying what it did.",
         rubric:["The request and the deadline are in the first two sentences","I used at least two reasons from the brief, and added no new facts","There are no apologies or stacked hedges, and it still sounds friendly","No sentence is longer than 25 words","I listened to it (or read it aloud) and went through my checklist","I compared it with my starting version"]},
        "A model is at the start of the next part."
      ]},
      {h:"A model request", body:[
        {ex:"Subject: Standing desk request (budget closes on the 30th)\n\nHi Sam,\n\nCould you approve a standing desk for me from this year’s equipment budget? The budget closes on the 30th, so it would need your OK before then.\n\nI spend about seven hours a day at my desk entering orders, and my back is often stiff by mid-afternoon. An adjustable desk frame costs about $320, and two people on our team already use one.\n\nIf you agree, I can fill out the equipment request form today.\n\nThanks,\nRiley", label:"A model request"},
        {list:["**The request is the first sentence**, and the subject line gives the deadline.","**It gives two reasons** (seven hours at the desk, a stiff back) and **two facts that make a yes easy** (the cost, and two people already have one).","**One next step:** Riley will fill out the form today.","**There are no apologies or stacked hedges.** “Could you” is polite enough, and “Thanks” keeps it warm."]}
      ]},
      {h:"Compare your two versions", body:[
        "Your version may be different from the model and still work well. Check it against the rubric, not against the model.",
        "Open your final request in the lab and tap **⇄ Before and after** at the top of the task. **Both texts** shows your two versions, with the word counts and the text checks for both. **Changes marked** shows what you added and cut. Then answer in notes or on paper:",
        {ol:["Where is the request in each version?","What did you add, cut and move?","If you listened in lesson 3, what did reading aloud catch?","If you wrote a checklist, which line found the most?","If Sam had ten seconds, which version would get a yes? Why?","What will you do differently next time you revise?"]},
        "**What many people notice:** the starting version often kept Riley’s order and only softened the words. The final version usually moves the request to the top, adds the deadline, and cuts the apologies. It often ends up shorter, even with two reasons added.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Using AI where your own work is required","Check the rules first, and say how you used it"],["A note that says only “I used AI”","Say what the tool did, and what you did"],["Copying a 2023 format from an old guide","Check the style guide’s current page"],["Listing the tool as the author","In APA, the company is the author; in MLA, there is no author"],["Judging your final version against the model","Check it against the rubric and your first draft"]]}
      ]},
      {h:"Key words", body:[
        {terms:["ai-disclosure","ai-citation"]},
        "Also useful: [[hallucination]] and [[ai-assistant|AI assistant]] (lesson 5)."
      ]}
    ],
    try:[
      {id:"w1u6-l5-x8", after:0, type:"mcq", q:"Dalia isn’t sure whether her evening course allows AI tools for editing. What should she do first?", options:[
        {t:"Use them and say nothing unless someone asks", why:"Hiding use breaks the honesty rule."},
        {t:"Check the course rules or ask the teacher", ok:true, why:"The rules come first."},
        {t:"Run her own work through an AI detector", why:"A detector doesn’t tell her the rules, and detectors make mistakes."},
        {t:"Stop using spell-checkers as well", why:"Spell-checkers are usually fine. She needs to know the rule on AI."}]},
      {id:"w1u6-l6-x1", after:1, type:"mcq", q:"Which disclosure note is most useful?", options:[
        {t:"I used WordWren for this report.", why:"It names the tool, but not what the tool did."},
        {t:"AI helped me a little with some parts.", why:"The reader can’t tell which parts, or how the tool helped."},
        {t:"I used AI.", why:"It is too vague: it says nothing about what the tool did."},
        {t:"An AI assistant suggested two headings; I wrote the text.", ok:true, why:"It says what the tool did and what the writer did."}]},
      {id:"w1u6-l5-x6", after:4, type:"mcq", q:"In APA Style (2025 guidance), who is the author of a reference to AI-generated text?", options:[
        {t:"The company that made the tool", ok:true, why:"APA names the company as the author: its name comes first, then the year."},
        {t:"The AI tool itself", why:"APA says AI can’t be an author."},
        {t:"The person who typed the prompt", why:"The writer describes their use in the text; the reference names the company."},
        {t:"Nobody: AI text is never cited", why:"APA gives a reference format for it."}]},
      {id:"w1u6-l6-x3", after:4, type:"mcq", q:"A library guide shows how to cite AI with a 2023 example. What should you do?", options:[
        {t:"Use it: any guide from a library is up to date", why:"Many library guides still show the 2023 formats."},
        {t:"Leave the AI use out of your citations", why:"Hiding use breaks the rules."},
        {t:"Check the style guide’s own current page and your course rules", ok:true, why:"APA and MLA both changed their advice in 2025."},
        {t:"Cite the library guide instead of the AI tool", why:"The guide isn’t the source of the text."}]},
      {id:"w1u6-l5-x7", after:5, type:"mcq", q:"In MLA style (2025 guidance), where does the name of the AI tool go?", options:[
        {t:"In the author position", why:"MLA says not to treat the tool as the author."},
        {t:"Only in a footnote", why:"MLA uses a works-cited entry and a short in-text form."},
        {t:"Nowhere, because only the company is named", why:"The tool and the company both appear."},
        {t:"In the container position, after the description", ok:true, why:"The tool is the container, like a website that holds a page."}]},
      {id:"w1u6-l6-x2", after:5, type:"order", q:"Put the parts of an MLA entry for AI-made text in order.", items:[
        {t:"What was made, with the prompt", why:"It takes the title position."},
        {t:"The tool", why:"The container comes next."},
        {t:"The model", why:"The model gives the version, as exactly as you can."},
        {t:"The company", why:"The company is the publisher."},
        {t:"The date", why:"The date says when the content was made."},
        {t:"The link", why:"The location comes last."}]}
    ],
    apply:{intro:"Use the rules on real writing this week. You can do it at any time and come back to the lesson later.", tasks:[
      {t:"Find your rules", how:["Look up the AI rules of your course, workplace or a publication you write for.","Note in one line what is allowed and what you must say."]},
      {t:"Write a note you could use", how:["Think of one piece of writing where you might use a tool.","Write the disclosure note you would add, in one or two sentences."]},
      {t:"Reflect", how:["Where would a disclosure note be needed in your own life?","What changed most between your two requests to Sam?","Don’t paste private or work-confidential text into online tools."]}
    ], proof:"A disclosure note and an MLA entry for Alma, and Riley’s request, revised again and compared with your first version in the Writing Lab."},
    read:[{book:"twe2", where:"Section 1.4 “Gen AI and Technical Writing”"}],
    sources:[{t:"APA Style: How to cite generative AI references (September 9, 2025)", url:"https://apastyle.apa.org/blog/cite-generative-ai-references"},{t:"MLA Style Center: Citing generative AI (updated and revised, August 13, 2025)", url:"https://style.mla.org/citing-generative-ai-updated-revised/"}]
  }
  ],
  bank:[
    {id:"w1u6-q01", lesson:"w1u6-l1", level:1, q:"What does a **revision** pass look at?", options:[
      {t:"Spelling, punctuation and capital letters in each sentence", why:"That is proofreading, the last pass."},
      {t:"The whole text: purpose, content and order", ok:true, why:"Revising checks whether the whole text does its job."},
      {t:"The font and the layout", why:"Layout matters, but it isn’t revision."},
      {t:"Only the first sentence", why:"Revision looks at the whole text."}]},
    {id:"w1u6-q02", lesson:"w1u6-l1", level:1, q:"Which revision question comes first?", options:[
      {t:"Does each paragraph do one job?", why:"This is the last of the five."},
      {t:"Is the point first?", why:"Order comes after purpose, reader and content."},
      {t:"Is anything missing?", why:"You can only judge what is missing once you know the purpose."},
      {t:"What should the text do?", ok:true, why:"Purpose comes first: everything else depends on it."}]},
    {id:"w1u6-q03", lesson:"w1u6-l1", level:2, q:"Why do writers often miss problems in their own drafts?", options:[
      {t:"They know what they meant, so their mind fills the gaps", ok:true, why:"That is why fresh eyes help."},
      {t:"They usually don’t read their own drafts at all", why:"Most writers reread; they just read what they meant."},
      {t:"Their spelling is weaker than other people’s spelling", why:"Everyone misses errors in their own text, whatever their spelling."},
      {t:"Drafts are always too long to read with care", why:"Even short drafts hide errors from their writers."}]},
    {id:"w1u6-q04", lesson:"w1u6-l1", level:3, q:"Ravi’s report has one typo on page 1, and its main recommendation is on page 6. He has ten minutes. What should he do first?", options:[
      {t:"Fix the typo, then send it", why:"The typo matters less than the hidden recommendation."},
      {t:"Run the spell-checker on every page", why:"Spelling isn’t the main problem."},
      {t:"Move the recommendation near the start", ok:true, why:"With little time, fix the biggest problem first. Here that is the point."},
      {t:"Add a longer introduction on page 1", why:"That pushes the recommendation even further away."}]},
    {id:"w1u6-q05", lesson:"w1u6-l1", level:1, q:"What is a **revision plan**?", options:[
      {t:"A short list of the changes you will make, biggest first", ok:true, why:"It keeps you on the big changes before the small ones."},
      {t:"A schedule of the days when you will write each part of the text", why:"That is a writing schedule, not a revision plan."},
      {t:"A checklist of spelling errors", why:"Spelling is proofreading."},
      {t:"A note of who will read the text", why:"The reader is one question; the plan lists changes."}]},
    {id:"w1u6-q06", lesson:"w1u6-l1", level:2, q:"Which gives you fresh eyes on a draft when you have no time for a break?", options:[
      {t:"Reading it again at once", why:"The text still looks familiar."},
      {t:"Making the font smaller so the whole text fits on one screen", why:"Smaller text is harder to read closely."},
      {t:"Reading only the headings", why:"It is useful for structure, but you miss the rest."},
      {t:"Printing it, or reading it on another screen", ok:true, why:"A new form makes the words less familiar."}]},
    {id:"w1u6-q07", lesson:"w1u6-l1", level:2, q:"Which change is **editing**, not revising?", options:[
      {t:"Adding a missing deadline", why:"Adding content is revising."},
      {t:"Cutting a paragraph about history", why:"Cutting content that doesn’t serve the purpose is revising."},
      {t:"Splitting a 40-word sentence into two", ok:true, why:"Working on a sentence is editing."},
      {t:"Moving the main request up to the very first line", why:"Changing the order is revising."}]},
    {id:"w1u6-q08", lesson:"w1u6-l2", level:1, q:"What is a **filler phrase**?", options:[
      {t:"Several words doing the job of one, like “in order to”", ok:true, why:"“In order to” can become “to.”"},
      {t:"A word or phrase that adds a new and useful fact to the sentence", why:"That is content, not filler."},
      {t:"A short polite word, such as “please”", why:"Polite words do a job."},
      {t:"A sentence that opens a paragraph", why:"That is a topic sentence."}]},
    {id:"w1u6-q09", lesson:"w1u6-l2", level:2, q:"Which is a **redundant pair**?", options:[
      {t:"salt and pepper", why:"They are two different things."},
      {t:"black and white", why:"They are opposites; they don’t mean the same thing."},
      {t:"first and foremost", ok:true, why:"Both words mean the same: “first” is enough."},
      {t:"rain or shine", why:"They are two different kinds of weather."}]},
    {id:"w1u6-q10", lesson:"w1u6-l2", level:2, q:"Which version cuts only what does no work? “It is important to note that the pool may close early on Friday.”", options:[
      {t:"The pool closes early on Friday.", why:"It dropped the honest “may,” so a possibility reads as a fact."},
      {t:"Pool may close early Fri.", why:"This cut goes too far: it reads like a telegram."},
      {t:"Note: pool closes Friday.", why:"It lost “may” and “early.”"},
      {t:"The pool may close early on Friday.", ok:true, why:"The filler went; the meaning, including the hedge, stayed."}]},
    {id:"w1u6-q11", lesson:"w1u6-l2", level:1, q:"What is a **stacked hedge**?", options:[
      {t:"A list of several reasons that support one main request", why:"That is support, not a hedge."},
      {t:"Several doubt words together: “might possibly”", ok:true, why:"One word of doubt is enough."},
      {t:"A polite opening line such as “I hope you are well”", why:"That is a greeting."},
      {t:"A short summary at the end", why:"That is an ending."}]},
    {id:"w1u6-q12", lesson:"w1u6-l2", level:3, q:"Selin cut her 300-word email to seven words: “Meeting moved. Room 4. Thurs 2pm. Reply.” What went wrong?", options:[
      {t:"She cut things the reader needs, like a reason and “please”", ok:true, why:"Concision keeps what the reader needs."},
      {t:"Nothing much: she just didn’t cut quite enough of the extra words", why:"She cut too much, not too little."},
      {t:"She should have added a few filler phrases to sound friendlier", why:"Filler doesn’t help; full sentences and a reason do."},
      {t:"Nothing: a shorter email is always better for a busy reader", why:"Shorter isn’t always better."}]},
    {id:"w1u6-q13", lesson:"w1u6-l2", level:2, q:"Which cut usually saves the most words?", options:[
      {t:"Single filler words such as “just,” “really” and “very” in each line", why:"It is useful, but each saves only a word."},
      {t:"A paragraph that repeats an earlier one", ok:true, why:"Whole repeated parts save the most."},
      {t:"Removing commas", why:"Commas aren’t words."},
      {t:"Removing the greeting", why:"A greeting is short and does a job."}]},
    {id:"w1u6-q14", lesson:"w1u6-l2", level:2, q:"Why keep a scraps file when you cut?", options:[
      {t:"Because readers usually like to see the parts that you cut", why:"Readers never see it; it is for you."},
      {t:"It makes the final text longer", why:"The scraps are kept outside the text."},
      {t:"Cutting is easier when nothing is lost forever", ok:true, why:"You can cut boldly and bring something back if needed."},
      {t:"Style guides require one", why:"It is a habit, not a rule."}]},
    {id:"w1u6-q15", lesson:"w1u6-l3", level:1, q:"What does a **read-aloud check** catch best?", options:[
      {t:"Wrong numbers", why:"A wrong number sounds fine aloud."},
      {t:"A file that you forgot to attach to the email", why:"That is a pass 5 check, not something you hear."},
      {t:"Missing words and very long sentences", ok:true, why:"You hear gaps, and you run out of breath."},
      {t:"Wrong facts", why:"Facts need checking against a source."}]},
    {id:"w1u6-q16", lesson:"w1u6-l3", level:1, q:"Why doesn’t a spell-checker catch “form” typed for “from”?", options:[
      {t:"The checker is switched off for short words", why:"Checkers do check short words."},
      {t:"Both are real words, spelled correctly", ok:true, why:"A real-word error passes a word list."},
      {t:"“Form” is a name", why:"It is a common word."},
      {t:"Spell-checkers only check the first word of a sentence", why:"They check every word."}]},
    {id:"w1u6-q17", lesson:"w1u6-l3", level:2, q:"Elif proofreads a notice by reading it once, quickly, looking for every kind of error. What would help most?", options:[
      {t:"Reading it once more, faster", why:"Speed makes the mind fill gaps."},
      {t:"Running the spell-checker again with its grammar check turned on", why:"Checkers miss real-word errors, names and dates."},
      {t:"Changing the font color", why:"A small change of form helps a little, but passes help more."},
      {t:"Proofreading in passes, one kind of error at a time", ok:true, why:"A narrow search finds more."}]},
    {id:"w1u6-q18", lesson:"w1u6-l3", level:3, q:"A notice says “Saturday, June 6” at the top and “See you on Sunday!” at the end. Which pass catches this?", options:[
      {t:"Names, numbers, dates and days", ok:true, why:"Check every day and date against the others."},
      {t:"Missing words and doubled words", why:"No word is missing or doubled."},
      {t:"Punctuation and format", why:"The punctuation is fine."},
      {t:"Spelling and look-alike words", why:"Both days are spelled correctly."}]},
    {id:"w1u6-q19", lesson:"w1u6-l3", level:2, q:"What can **autocorrect** do to your text?", options:[
      {t:"Check that your facts are true", why:"Autocorrect knows nothing about facts."},
      {t:"Change a name or rare word into a common one", ok:true, why:"Check names and unusual words yourself."},
      {t:"Reorder your paragraphs", why:"It works on single words as you type."},
      {t:"Find the attachment you forgot and add it to the email", why:"That is your pass 5 check."}]},
    {id:"w1u6-q20", lesson:"w1u6-l3", level:2, q:"Which line is most useful on a personal error list?", options:[
      {t:"Check all the grammar and spelling carefully in every sentence", why:"It is too general to act on quickly."},
      {t:"Be careful", why:"It is not a check you can do."},
      {t:"Write better", why:"It is not a check you can do."},
      {t:"“the” before groups (“the committee”)", ok:true, why:"It is exact, so you can search for it in seconds."}]},
    {id:"w1u6-q21", lesson:"w1u6-l3", level:3, q:"Tomás goes through his checklist. Line 6 says “its” and “it’s.” What should he do?", options:[
      {t:"Search the email for “its” and “it’s,” and check each one", ok:true, why:"A search finds every case in seconds."},
      {t:"Skip it if the spell-checker is on", why:"Both forms are real words, so the checker may miss them."},
      {t:"Delete every “its” in the email", why:"Some may be correct."},
      {t:"Read the whole email again quickly from top to bottom one more time", why:"A quick read misses the pattern he is looking for."}]},
    {id:"w1u6-q22", lesson:"w1u6-l4", level:1, q:"What is **reader-response feedback**?", options:[
      {t:"Correcting the writer’s grammar", why:"That is editing someone else’s text."},
      {t:"Rewriting the text for the writer so they can just copy your version", why:"That takes the text away from the writer."},
      {t:"Telling the writer what happened as you read, such as where you got lost", ok:true, why:"Only a reader can give this."},
      {t:"A score out of ten", why:"A score says nothing about where or why."}]},
    {id:"w1u6-q23", lesson:"w1u6-l4", level:1, q:"What should a feedback request include?", options:[
      {t:"The reader, the purpose, the stage, a few questions and a date", ok:true, why:"It tells the reader what to look for."},
      {t:"Only the text", why:"Without questions, you often get “Looks good!”"},
      {t:"An apology for the bother", why:"A thank-you is enough."},
      {t:"A list of everything you think might be wrong, so they can check each one", why:"Two or three questions work better."}]},
    {id:"w1u6-q24", lesson:"w1u6-l4", level:2, q:"Which comment is the most useful to a writer?", options:[
      {t:"Nice!", why:"It is kind, but it doesn’t say what works."},
      {t:"I am not really sure about it, but maybe it could be a bit better somehow.", why:"It gives no place and no reason."},
      {t:"In paragraph 2, I couldn’t tell which room you meant.", ok:true, why:"It says where and what happened."},
      {t:"Needs work.", why:"It doesn’t say what work, or where."}]},
    {id:"w1u6-q25", lesson:"w1u6-l4", level:2, q:"Ngozi’s friend sends 25 comments on her short notice, mostly about commas. What would have helped more?", options:[
      {t:"Even more comments on the commas", why:"Comments on small things bury the big ones."},
      {t:"A fully rewritten version of the notice in the friend’s own words", why:"That takes the text away from Ngozi."},
      {t:"No comments at all", why:"Feedback helps when it is focused."},
      {t:"Two or three comments on the points that matter most", ok:true, why:"Fewer, bigger points are easier to use."}]},
    {id:"w1u6-q26", lesson:"w1u6-l4", level:3, q:"Two readers say they couldn’t find the deadline in Arash’s email. What should he do?", options:[
      {t:"Decline: two readers are not enough", why:"Two readers with the same problem is a strong sign."},
      {t:"Act: make the deadline easy to find", ok:true, why:"A pattern across readers means a real problem."},
      {t:"Test: wait for a third reader", why:"There is no need to wait; the problem is clear."},
      {t:"Ignore it: he knows where it is", why:"He knows, but his readers don’t."}]},
    {id:"w1u6-q27", lesson:"w1u6-l4", level:2, q:"What does it mean to **decline** a comment?", options:[
      {t:"You decide not to act on it, for a reason", ok:true, why:"For example, it doesn’t fit your reader or purpose."},
      {t:"You delete the reader’s message", why:"You keep it; you just don’t act on it."},
      {t:"You ask the reader not to send you any more feedback in the future", why:"Declining one comment isn’t refusing all feedback."},
      {t:"You make the text shorter", why:"That is cutting."}]},
    {id:"w1u6-q28", lesson:"w1u6-l4", level:2, q:"Which comment talks about the text, not the person?", options:[
      {t:"Sorry, but you’re a confusing writer.", why:"It is about the person."},
      {t:"You never think about readers.", why:"It is about the person, and it is too general."},
      {t:"As usual, you write too much.", why:"It is about the person."},
      {t:"This sentence is hard to follow.", ok:true, why:"It is about one part of the text."}]},
    {id:"w1u6-q29", lesson:"w1u6-l5", level:1, q:"What does a readability formula such as Flesch–Kincaid measure?", options:[
      {t:"Whether the facts in the text are true and up to date", why:"It can’t check facts."},
      {t:"Sentence length and word length", ok:true, why:"That is all it counts."},
      {t:"Whether the reader will act", why:"It knows nothing about the reader."},
      {t:"The order of ideas", why:"It can’t see order."}]},
    {id:"w1u6-q30", lesson:"w1u6-l5", level:2, q:"A checker suggests changing “The test may show a problem” to “The test will show a problem.” The result isn’t known yet. What should you do?", options:[
      {t:"Accept it: sounding confident is always better", why:"It isn’t always better: here it would make a guess sound like a fact."},
      {t:"Delete the sentence", why:"The sentence is fine as it is."},
      {t:"Ignore it: “may” is honest here", ok:true, why:"Keep a hedge when you aren’t sure."},
      {t:"Change it to “will possibly perhaps”", why:"It is a stacked hedge, and it is still unclear."}]},
    {id:"w1u6-q31", lesson:"w1u6-l5", level:2, q:"Which is the safest way to use an AI assistant on a work email?", options:[
      {t:"Remove names and private details, ask for options, and check every change", ok:true, why:"It protects privacy, and you stay the writer."},
      {t:"Paste the whole email, with the client’s name, and ask it to rewrite everything", why:"Private details may be stored, and a full rewrite can change facts."},
      {t:"Send whatever it writes without reading it", why:"It may add false details."},
      {t:"Ask it to add facts to make the email stronger", why:"It may invent them."}]},
    {id:"w1u6-q32", lesson:"w1u6-l5", level:1, q:"What is an AI **hallucination**?", options:[
      {t:"A tool that refuses to answer because the question is too long or unclear", why:"That is a refusal, not a hallucination."},
      {t:"A spelling mistake", why:"Hallucinations are false content, not typos."},
      {t:"Confident, fluent text that is false, such as an invented source", ok:true, why:"It sounds right and isn’t."},
      {t:"A slow answer", why:"Speed has nothing to do with it."}]},
    {id:"w1u6-q33", lesson:"w1u6-l6", level:1, q:"What is an **AI disclosure**?", options:[
      {t:"A warning at the top of a page that AI tools can be dangerous", why:"It describes your use, not AI in general."},
      {t:"A short note saying which AI tool you used, for what, and how you checked it", ok:true, why:"It tells readers what the tool did."},
      {t:"A list of all your prompts, kept in a secret file", why:"A disclosure is shared, not secret."},
      {t:"The long terms of service that you agree to when you first open the tool", why:"Those are the company’s rules, not your note."}]},
    {id:"w1u6-q34", lesson:"w1u6-l5", level:3, q:"Wen asks an AI tool for sources for a newsletter article. It gives three book titles, with authors and page numbers. What should Wen do?", options:[
      {t:"Cite them: the tool gave page numbers", why:"Invented sources often come with exact details."},
      {t:"Find each book and check the pages before citing them", ok:true, why:"Check and cite the original; it may not exist."},
      {t:"Cite the AI tool as the author of the books, instead of the books themselves", why:"The tool didn’t write the books, and the books may not exist."},
      {t:"Use the ideas without citing anything", why:"That hides the sources and doesn’t check them."}]},
    {id:"w1u6-q35", lesson:"w1u6-l6", level:2, q:"Under MLA’s 2025 guidance, what goes in the title position of an AI citation?", options:[
      {t:"The name of the company that made and runs the AI tool", why:"The company is the publisher, later in the entry."},
      {t:"The name of the person who wrote the prompt", why:"That is you; you aren’t the source."},
      {t:"The word “Anonymous”", why:"MLA doesn’t use that here."},
      {t:"A description of what was made, including the prompt", ok:true, why:"For example, the title position could hold “Suggest a clearer title…” prompt."}]},
    {id:"w1u6-q36", lesson:"w1u6-l6", level:1, q:"When should you check the rules on using AI for a piece of writing?", options:[
      {t:"After you hand in the work", why:"It is too late: you may already have broken a rule."},
      {t:"Only if a teacher or manager asks", why:"The rules apply whether or not anyone asks."},
      {t:"Before you use the tool", ok:true, why:"Rules differ, so check first, and ask if you aren’t sure."},
      {t:"Never, because editing tools are always allowed", why:"Some courses and workplaces limit AI, even for editing."}]},
    {id:"w1u6-q37", lesson:"w1u6-l6", level:2, q:"Under APA’s 2025 guidance, where do you describe how you used an AI tool?", options:[
      {t:"In the text, for example in the Method section", ok:true, why:"The reference names the tool; the text says how you used it."},
      {t:"Only in the reference list", why:"APA also asks for a description in the text."},
      {t:"Nowhere, because the reference is enough", why:"APA asks writers to describe their use."},
      {t:"In the title of your paper", why:"The title is about your topic, not your tools."}]},
    {id:"w1u6-q38", lesson:"w1u6-l6", level:2, q:"Which detail belongs in an MLA entry for AI-made text?", options:[
      {t:"Your own name, in the author position", why:"MLA leaves the author out; you are not the source."},
      {t:"The date the content was made", ok:true, why:"The date comes after the company."},
      {t:"The tool’s name, in the author position", why:"MLA says not to treat the tool as the author."},
      {t:"The number of words in your prompt", why:"That is not part of the entry."}]},
    {id:"w1u6-q39", lesson:"w1u6-l6", level:3, q:"Kemal’s workplace says: “You may use AI to check grammar, but never paste client documents into it.” Which use breaks the rule?", options:[
      {t:"Asking a tool whether “fewer” or “less” fits a sentence he wrote", why:"It is a grammar question with no client text, so it is allowed."},
      {t:"Running a grammar check on his own blog post", why:"It is his own text and a grammar check, so it is allowed."},
      {t:"Asking for three subject lines, with no client details", why:"No client text is pasted."},
      {t:"Pasting a client’s contract to make it shorter", ok:true, why:"The rule bans pasting client documents into the tool."}]},
    {id:"w1u6-q40", lesson:"w1u6-l5", level:2, q:"In a notice for staff, a checker marks “The office is cleaned on Monday evenings” as passive. What is the best decision?", options:[
      {t:"Change it to “Someone cleans the office on Monday evenings”", why:"It is longer and vaguer. The office is the topic, and who cleans it doesn’t matter here."},
      {t:"Delete “on Monday evenings”", why:"The day and time are the useful part."},
      {t:"Add “by a cleaning company” at the end", why:"That adds words the reader doesn’t need."},
      {t:"Ignore it: the office is the topic, and the sentence is clear", ok:true, why:"It is a real passive, and a good one: the reader doesn’t need to know who cleans. A checker’s mark is a question, not an order."}]}
  ],
  cpBank:[
    {id:"w1u6-cp01", lesson:"w1u6-l1", level:2, q:"Which problem is a **higher-order concern**?", options:[
      {t:"A typo in the sign-off", why:"A typo is a lower-order concern."},
      {t:"The request is in the last paragraph", ok:true, why:"Order and purpose are big things: revise them first."},
      {t:"A missing comma", why:"Punctuation is a lower-order concern."},
      {t:"An extra space between two words in the second paragraph", why:"It is a proofreading detail."}]},
    {id:"w1u6-cp02", lesson:"w1u6-l1", level:2, q:"Ines can’t take a break before she revises. What will help her see the draft freshly?", options:[
      {t:"Reading it again faster", why:"Speed makes the mind fill gaps."},
      {t:"Rereading the same lines twice", why:"The text still looks the same."},
      {t:"Reading it in a bigger font on another screen", ok:true, why:"A new form makes the words less familiar."},
      {t:"Running the spell-checker first", why:"That finds misspellings, not big problems."}]},
    {id:"w1u6-cp03", lesson:"w1u6-l1", level:3, q:"Ahmed is writing a public notice about a road closure. How much revision does it need?", options:[
      {t:"All five questions, a break and a second reader", ok:true, why:"Many people rely on it, so the stakes are high."},
      {t:"A quick reread to check that the point is clear and near the top", why:"That is enough for a chat message, but not for a public notice."},
      {t:"Only a spell-check", why:"A spell-check can’t find a missing date or a buried point."},
      {t:"None, because notices are short", why:"Short texts with high stakes still need revising."}]},
    {id:"w1u6-cp04", lesson:"w1u6-l2", level:2, q:"Which sentence has a **redundant modifier**?", options:[
      {t:"The new sign is on the door.", why:"“New” adds meaning."},
      {t:"The work is now completely finished.", ok:true, why:"“Finished” already means complete."},
      {t:"The short meeting ended at noon.", why:"“Short” adds meaning."},
      {t:"The blue folder is on my desk.", why:"“Blue” adds meaning."}]},
    {id:"w1u6-cp05", lesson:"w1u6-l2", level:2, q:"You cut “I just wanted to ask if you could maybe please send the file.” Which word should stay?", options:[
      {t:"just", why:"It only softens; the question is polite without it."},
      {t:"maybe", why:"It only softens."},
      {t:"wanted to ask", why:"It is throat-clearing, so ask directly."},
      {t:"please", ok:true, why:"It is a polite word that does a job: “Could you please send the file?”"}]},
    {id:"w1u6-cp06", lesson:"w1u6-l3", level:2, q:"Which error is a spell-checker most likely to miss?", options:[
      {t:"“manger” typed for “manager”", ok:true, why:"“Manger” is a real word, so it passes."},
      {t:"“recieve” typed for “receive”", why:"It is not a real word, so the checker marks it."},
      {t:"“teh”", why:"It is not a real word, so the checker marks it."},
      {t:"“definately” typed for “definitely”", why:"It is not a real word, so the checker marks it."}]},
    {id:"w1u6-cp07", lesson:"w1u6-l3", level:2, q:"What belongs on an editing checklist?", options:[
      {t:"Every grammar rule you know, in the order you learned them", why:"It is too long to use."},
      {t:"Your revision questions and your own common errors", ok:true, why:"It is short, personal and in order from big to small."},
      {t:"Only the spell-checker’s settings", why:"A checker is one tool, not a checklist."},
      {t:"Other people’s common errors", why:"Your own patterns matter most."}]},
    {id:"w1u6-cp08", lesson:"w1u6-l4", level:2, q:"Which request will get the most useful feedback?", options:[
      {t:"Can you read this?", why:"The reader doesn’t know what to look for."},
      {t:"Please correct everything you find, from the grammar to the layout.", why:"It is too broad, and it hands over the writing."},
      {t:"It’s for new tenants, a second draft. Is the order clear?", ok:true, why:"It gives the reader, the stage and a specific question."},
      {t:"Any thoughts?", why:"Vague questions get vague answers."}]},
    {id:"w1u6-cp09", lesson:"w1u6-l4", level:3, q:"A reader tells Carmen to make her formal complaint letter “funnier.” What should she do?", options:[
      {t:"Add jokes to every paragraph", why:"Jokes don’t fit a formal complaint."},
      {t:"Ask a third reader before deciding anything", why:"There is no need: the comment doesn’t fit the reader or purpose."},
      {t:"Decline it, with a short note of why", ok:true, why:"She decides, and a reason helps her later."},
      {t:"Stop asking this reader for feedback", why:"One comment she declines doesn’t make the reader useless."}]},
    {id:"w1u6-cp10", lesson:"w1u6-l5", level:2, q:"A grammar checker marks “The museum was founded in 1850” as passive. What should you do?", options:[
      {t:"Keep it: the museum is the topic, and who founded it isn’t the point", ok:true, why:"The passive fits here."},
      {t:"Change it to the active, because the passive is always wrong in clear writing", why:"That is a myth: the passive fits when the doer doesn’t matter."},
      {t:"Delete the date", why:"The date is the useful part."},
      {t:"Add “by people” at the end", why:"That adds nothing."}]},
    {id:"w1u6-cp11", lesson:"w1u6-l6", level:2, q:"Who decides whether you may use AI tools for a course assignment?", options:[
      {t:"The AI company", why:"Its terms don’t set your course rules."},
      {t:"Your classmates", why:"They don’t set the rules."},
      {t:"An AI detector", why:"A detector doesn’t make rules, and it can be wrong."},
      {t:"The course or the teacher", ok:true, why:"Check the rules, or ask."}]},
    {id:"w1u6-cp12", lesson:"w1u6-l5", level:3, q:"An AI rewrite of your email adds “as agreed last week.” Nothing was agreed. What do you do?", options:[
      {t:"Keep it: it sounds professional", why:"It is false, and you would be responsible for it."},
      {t:"Change it to “as agreed last month”", why:"It is still false."},
      {t:"Send it and correct it later if asked", why:"A false claim can cause real problems."},
      {t:"Remove it, and check every other change too", ok:true, why:"An invented detail means the whole rewrite needs checking."}]}
  ],
  codex:[
    {id:"revision-strategies", title:"Revising a draft: the big questions first", aka:["how to revise","revising vs editing","revision plan","fresh eyes"], tags:["writing","revision","process"], summary:"How to read your own draft as a stranger would, the five revision questions, and how much revision a text needs.",
      levels:{
        starter:["**Revising** means looking again at the whole text and asking whether it does its job. It comes before editing (sentences and words) and proofreading (errors). If you polish sentences first, you may polish something you later cut.","Your own draft is hard to see, because you know what you meant. Get **fresh eyes**: take a break, change the form (print it, use a bigger font or another screen), listen to it, or imagine the real reader opening it.","Then ask five questions, biggest first: **purpose** (what should it do?), **reader** (what do they need?), **content** (is anything missing, extra or wrong?), **order** (is the point first?) and **paragraphs** (does each one do one job?)."],
        builder:["**A revision plan.** Write the three changes you will make, biggest first. Make the biggest change before you look at the others: moving the point to the top often makes later changes unnecessary.","**Revision often sends you back.** A missing date means you must find it. A text with no clear purpose may need a new plan. This is the normal loop of the writing process.","**Match the effort to the stakes.** A chat message needs one reread. An email to a company needs the five questions. An application, report or public notice needs the five questions, a break and a second reader.","**When time is short,** ask the questions in order and stop when time runs out. A clear point with one typo works better than polished sentences with no point."],
        pro:["**What experienced writers do.** In a 1980 study of revision, Nancy Sommers reported that the student writers she studied mostly changed words and phrases, while experienced adult writers added, cut and moved larger parts. Writing centers call purpose, content and order **higher-order concerns**, and sentence-level and surface matters **lower-order concerns**.","**Tools for the big questions.** A reverse outline (one line per paragraph: what it says and what it does) shows the shape that is really on the page. A purpose sentence (“After reading this, my reader will…”) tests every part: any paragraph that doesn’t serve it is a candidate to cut or move.","**Keep versions.** Save the draft before you revise, so you can compare and go back. The Writing Lab’s Versions and Compare tools do this on your device."]},
      related:["writing-process","writing-outlines","cutting-words","proofreading-techniques","revision-feedback"],
      read:[{book:"wordcrw", where:"“Revising”: “Higher Order Concerns”"},{book:"twe2", where:"Section 3.5 “Revision Strategies”"}],
      sources:[{t:"The Word on College Reading and Writing: Higher Order Concerns", url:"https://openoregon.pressbooks.pub/wrd/chapter/higher-order-concerns/"},{t:"Technical Writing Essentials, expanded 2nd edition (2026)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"}],
      checked:"2026-12"},
    {id:"cutting-words", title:"Cutting: words that do no work", aka:["concise writing","omit needless words","wordiness","cut 10%"], tags:["writing","revision","style"], summary:"Five kinds of words to cut, bigger cuts of sentences and paragraphs, and the words you should keep.",
      levels:{
        starter:["Every word costs the reader a little time. Cutting gives that time back, and it makes the important words easier to find.","Five kinds of words often do no job: **filler phrases** (“due to the fact that” instead of “because”), **redundant pairs** (“each and every” instead of “each”), **redundant modifiers** (“completely finished” instead of “finished”), **stacked hedges** (“might possibly perhaps” instead of “might”) and **throat-clearing** (“I am writing to let you know that…”).","But shorter isn’t always better. Keep polite words, honest hedges, reasons, linking words and what a new reader needs."],
        builder:["**Cut big first.** Whole sentences and paragraphs save the most: repeats (“As mentioned above…”), the obvious (“Email is an important way to communicate”), and parts that don’t serve the purpose. Then cut single words.","**A 10% target.** Cutting 10% of a draft is a useful exercise: it makes you find the weakest parts. The novelist Stephen King describes the rule “second draft = first draft minus 10%” in his book *On Writing* (2000). It is a target, not a law.","**Keep a scraps file.** Paste what you cut into another file. Cutting is easier when nothing is lost forever.","**Check after cutting.** Read the new version once. If you cut a reason, a name, a date or a “please,” put it back."],
        pro:["**Guidance.** The *Federal Plain Language Guidelines* (2011) have a section “Omit unnecessary words” (III.a.3.ii). GOV.UK’s writing guidance suggests splitting sentences over 25 words.","**Over-cutting.** Telegram style (“Elevator broken. Stairs till Fri.”) forces readers to rebuild the grammar, which is harder in a second language, and it can turn a hedge into a promise. Concision means no more words than clarity needs, not as few words as possible.","**Hedges.** One honest hedge (“may,” “about,” “usually”) is accurate writing. A stack of them (“it might possibly perhaps be the case”) sounds unsure and wastes words. Cut the stack to one word, not to none."]},
      related:["concise-writing","revision-strategies","point-first-openings","sentence-length-rhythm"],
      read:[{book:"fplg", where:"Section III.a.3.ii “Omit unnecessary words”"}],
      sources:[{t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/wp-content/uploads/2025/12/FederalPLGuidelines.pdf"},{t:"Writing to GOV.UK standards: Use clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"}],
      checked:"2026-12"},
    {id:"proofreading-techniques", title:"Proofreading: read aloud, read in passes, use a checklist", aka:["proofreading tips","read aloud","editing checklist","real-word errors"], tags:["writing","proofreading","editing"], summary:"Why your own errors hide, how reading aloud and proofreading in passes find them, what spell-checkers miss, and how to build your own checklist.",
      levels:{
        starter:["In your own writing, your mind sees what you meant to write. So it slides over a missing word, a doubled “the,” or “form” typed for “from.”","Read differently. **Read aloud**, or let a computer voice read to you: you hear missing words, doubled words and sentences too long for one breath. **Proofread in passes**: look for one kind of error at a time. **Change the form**: a bigger font, a printout or another screen.","Proofread last, after revising and editing."],
        builder:["**Five passes.** Pass 1 checks names, numbers, dates and days: does the day match the date? Pass 2 finds missing and doubled words, so read aloud. Pass 3 checks spelling and look-alike words; read slowly, and try the last sentence first. Pass 4 checks punctuation and format. Pass 5 comes just before you send: check the links, the attachments and who it goes to.","**What checkers miss.** A spell-checker compares words with a word list, so it misses **real-word errors**: “there” for “their,” “manger” for “manager.” **Autocorrect** can change a name or a rare word into a common one as you type. Check names, places and technical words yourself.","**An editing checklist.** Keep it to six to ten lines, from big to small: the revision questions, your editing points and your own errors. Keep it where you write."],
        pro:["**A personal error list.** Collect your own patterns from feedback, from a checker’s marks and from errors you find. Writers whose first language isn’t English often have patterns linked to their first language, such as articles or plural endings; these are normal. Make each line searchable (“informations,” or “its” and “it’s”) and use Find to check every case.","**House style.** Workplaces, schools and publishers often have a style guide for numbers, dates, capitals and spelling. Add its main rules to your checklist.","**Limits.** Proofreading catches surface errors. It can’t fix a missing point or a wrong order: those are revision problems, and they come first."]},
      related:["editing-proofreading","revision-strategies","style-guides-house-style","ai-language-tools"],
      read:[{book:"wordcrw", where:"“Revising”: “Editing”"},{book:"bcs", where:"Chapter 7, “Revising and Presenting Your Writing”: “Proofreading and Design Evaluation”"}],
      sources:[{t:"The Word on College Reading and Writing: Editing", url:"https://openoregon.pressbooks.pub/wrd/chapter/editing/"}],
      checked:"2026-12"},
    {id:"feedback-on-writing", title:"Feedback on writing: ask, give, use", aka:["peer feedback","peer review of drafts","reader-response feedback","writing workshop"], tags:["writing","feedback","revision"], summary:"How to ask for feedback that helps, how to give comments that are exact and kind, and how to decide what to do with each comment.",
      levels:{
        starter:["Another reader can read your text without knowing what you meant, so they find problems you can’t see.","**Ask well.** Say who the text is for, what it should do and how finished it is. Ask two or three questions, and say when you need the answers. “Can you look at this?” usually gets “Looks good!”","**Give well.** Answer the writer’s questions first. Say exactly what works. Describe your reading: “I got lost here,” “I expected the date earlier.” Choose two or three points, and fit the stage: on an early draft, comment on purpose and order, not commas."],
        builder:["**Two kinds of comment.** **Reader-response feedback** describes what happened as you read. Only a reader can give it, and it is hard to argue with. **Directive feedback** suggests a change (“Move the date to the first line”). It is useful when you are sure and the writer asked for suggestions.","**About the text, not the person.** “This sentence is hard to follow” helps; “You write confusingly” hurts and doesn’t say where.","**Using feedback.** Read all the comments once. Then decide for each: **act** (you agree, or two readers say the same), **test** (you aren’t sure: try both) or **decline** (it doesn’t fit the reader or purpose). Note a reason. Thank your readers and tell them what changed."],
        pro:["**Patterns matter more than fixes.** If two readers stumble in the same place, there is a real problem there, even if they suggest different fixes and you choose a third.","**Choosing readers.** The best reader is like the real reader. Someone outside your field is good for public texts; a club member is good for a club notice. An honest friend who reads carefully is worth more than a busy expert.","**Logs.** For long texts with many comments, a feedback log (comment, who said it, decision, reason) keeps track. Writing groups and workshops use the same steps, in person or online."]},
      related:["feedback-conversations","revision-feedback","revision-strategies","receiving-design-feedback"],
      read:[{book:"bcs", where:"Chapter 8, “Feedback in the Writing Process”"},{book:"twe2", where:"Section 4.6 “Peer Review Strategies”"}],
      sources:[{t:"Business Communication for Success (University of Minnesota Libraries, 2015)", url:"https://open.lib.umn.edu/businesscommunication/"},{t:"Technical Writing Essentials, expanded 2nd edition (2026)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"}],
      checked:"2026-12"},
    {id:"ai-writing-honest-use", title:"Writing tools and AI assistants, used honestly", aka:["AI writing assistant","citing AI","AI disclosure","grammar checkers"], tags:["writing","AI","integrity"], summary:"What checkers and AI assistants can and can’t do for a writer, the risks, and the 2025 APA and MLA rules for saying how you used AI.",
      levels:{
        starter:["**Checkers** (spelling, grammar, style, readability) catch things you miss, but they guess. Treat each suggestion as a question: does it keep my meaning and fit my reader? Accept, change or ignore it.","**AI assistants** produce likely words from patterns in huge amounts of text. They can help with ideas, options (“three shorter subject lines”), a check against your list, explanations and practice questions. You stay the writer: you choose and check.","**The risks** are invented facts and sources, changed meaning, a flat voice, privacy (don’t paste private or confidential text) and rules (some courses and workplaces don’t allow AI for some tasks)."],
        builder:["**Four rules.** Follow the rules of your course, employer or publication first; ask if you aren’t sure. Say what the tool did. Check every fact and source yourself. Don’t present AI text as your own where your own work is expected.","**Disclosure.** A disclosure is a short note that says which tool you used, what for, and how you checked its work. “I used an AI assistant to suggest three subject lines. I wrote and checked the email myself.”","**Checking a rewrite.** List every change. Reject invented details, lost hedges (“may” changed to “will”), added pressure or promises, and general phrases that replace your exact details. Ask for one job (“Check for errors only. Don’t change the meaning.”) rather than “make it better.”"],
        pro:["**APA (September 9, 2025).** The AI company is the author; AI can’t be an author. The reference gives the company, the date, a title for the chat (marked [Generative AI chat]), the tool and model, and a link to the chat where there is one. Describe how you used the tool in the text (for example, the Method section). Prompts go in the text or an appendix, not the reference.","**MLA (August 13, 2025, updated October 2025).** Don’t treat the tool as the author. The title position describes what was made, including the prompt; the tool is the container; then the model, the company, the date and a link. Say how you used AI even when you quote none of its text, and follow any source the AI names back to the original.","**Chicago (18th edition, 2024, §14.112).** Chicago usually uses a note or a mention in the text with the prompt, the tool, the developer and the date; chats are usually not listed in the bibliography. Many library guides still show the 2023 formats, so check the style guide itself. AI detectors make mistakes, so a detector score is not proof."]},
      related:["ai-language-tools","prompting-well","ai-privacy-disclosure","ai-chatbot-accuracy","ai-research-policies"],
      read:[{book:"twe2", where:"Section 1.4 “Gen AI and Technical Writing”"},{book:"caw", where:"Section 6.1 “Emailing”: “Using AI to Help Write Emails”"}],
      sources:[{t:"APA Style: How to cite generative AI references (September 9, 2025)", url:"https://apastyle.apa.org/blog/cite-generative-ai-references"},{t:"MLA Style Center: Citing generative AI (updated and revised, August 13, 2025)", url:"https://style.mla.org/citing-generative-ai-updated-revised/"},{t:"Georgetown University Library: Citing generative AI", url:"https://guides.library.georgetown.edu/ai/citing"},{t:"Stanford HAI: AI detectors biased against non-native English writers (2023)", url:"https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers"}],
      checked:"2026-12"}
  ],
  terms:[
    {id:"fresh-eyes", term:"Fresh eyes", def:"A way to read your own draft as if someone else wrote it: after a break, in a new form, aloud, or as the real reader.", codex:"revision-strategies"},
    {id:"revision-plan", term:"Revision plan", def:"A short list of the changes you will make to a draft, biggest first.", codex:"revision-strategies"},
    {id:"filler-phrase", term:"Filler phrase", def:"Several words doing the job of one, such as “due to the fact that” (because) or “in order to” (to).", codex:"cutting-words"},
    {id:"redundant-pair", term:"Redundant pair", def:"Two words joined by “and” or “or” that mean the same thing, such as “each and every” or “first and foremost.”", codex:"cutting-words"},
    {id:"redundant-modifier", term:"Redundant modifier", def:"A describing word that the next word already includes, such as “completely” in “completely finished.”", codex:"cutting-words"},
    {id:"stacked-hedge", term:"Stacked hedge", def:"Several words of doubt piled together, such as “might possibly perhaps.” One honest hedge is enough.", codex:"cutting-words"},
    {id:"read-aloud-check", term:"Read-aloud check", def:"Reading a draft aloud, or listening to a computer voice read it, to hear missing words, long sentences and a wrong tone.", codex:"proofreading-techniques"},
    {id:"proofreading-pass", term:"Proofreading pass", def:"One read of a text that looks for one kind of error, such as names and dates, or missing words.", codex:"proofreading-techniques"},
    {id:"spell-checker", term:"Spell-checker", def:"Software that compares each word with a word list and marks words it doesn’t know. It misses real words in the wrong place.", codex:"proofreading-techniques"},
    {id:"real-word-error", term:"Real-word error", def:"A typo that makes another real word, such as “form” for “from,” so a spell-checker doesn’t mark it.", codex:"proofreading-techniques"},
    {id:"autocorrect", term:"Autocorrect", def:"A feature that changes words as you type. It fixes common typos, but it can also change names and rare words.", codex:"proofreading-techniques"},
    {id:"personal-error-list", term:"Personal error list", def:"A list of the mistakes you often make, collected from feedback and your own checks, so you can look for them on purpose.", codex:"proofreading-techniques"},
    {id:"editing-checklist", term:"Editing checklist", def:"A short list of checks, from big to small, that you use on every draft: revision questions, editing points and your own errors.", codex:"proofreading-techniques"},
    {id:"feedback-request", term:"Feedback request", def:"A message asking someone to read your draft that says who it is for, what it should do, how finished it is, what to look for and by when.", codex:"feedback-on-writing"},
    {id:"peer-feedback", term:"Feedback (on writing)", def:"Comments from another reader on a draft, used to revise it. The writer decides what to act on.", codex:"feedback-on-writing"},
    {id:"reader-response-feedback", term:"Reader-response feedback", def:"Comments that describe what happened as you read, such as “I got lost here” or “I expected the date earlier.”", codex:"feedback-on-writing"},
    {id:"directive-feedback", term:"Directive feedback", def:"Comments that tell the writer what to change, such as “Move the date to the first line.”", codex:"feedback-on-writing"},
    {id:"ai-citation", term:"AI citation", def:"A reference to text or other content made by an AI tool, in a style such as APA or MLA. The 2025 APA and MLA guidance doesn’t treat the tool as the author.", codex:"ai-writing-honest-use"}
  ]
});

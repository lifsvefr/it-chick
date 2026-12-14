/* Writing Craft · Unit 5 · Structure */
ICA.addUnit({
  id:"w1u5", track:"w1", n:5, title:"Structure", icon:"🧱",
  blurb:"Good sentences in the wrong order still confuse people. In this unit you plan the shape of a piece and check it after you write. You put the point first and choose a pattern for the middle. You write headings that help people find things, and you end with what happens next. You start and finish by rewriting the same community garden web page, so you can see what changed.",
  goals:[
    "Write a one-sentence purpose and turn loose notes into an outline in the order the reader needs",
    "Make a reverse outline of a draft and use it to find problems in the structure",
    "Put the main point first, and use the inverted pyramid for news, notices and updates",
    "Choose a pattern for the middle: time order, problem and solution, cause and effect, or comparison",
    "Decide when a list helps, and write numbered and bulleted lists that read well",
    "Write headings that tell readers what each section says, at clear levels",
    "End each kind of writing in a way that tells the reader what happens next"
  ],
  read:[
    {book:"wfs", where:"Chapter 8, Section 8.2 “Outlining”", note:"How to turn a list of ideas into a topic outline or a sentence outline, with a worked example."},
    {book:"fplg", where:"Section II “Organize” (a. Organize to meet your readers’ needs · b. Address one person, not a group · c. Use lots of useful headings · d. Write short sections)", note:"The plain-language view of structure, with before-and-after examples from US government documents."},
    {book:"twe2", where:"Section 3.2 “Headings and Lists”", note:"When to use headings and lists in workplace documents, and how to format them."}
  ],
  sources:[
    {t:"Writing to GOV.UK standards: Create a clear structure for your content (Open Government Licence v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/"},
    {t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},
    {t:"Jakob Nielsen, “How Users Read on the Web” (Nielsen Norman Group, 1997)", url:"https://www.nngroup.com/articles/how-users-read-on-the-web/"}
  ],
  checkpoint:["w1u5-q04","w1u5-q11","w1u5-q19","w1u5-q26","w1u5-q33"],
  lessons:[
  /* ===================== LESSON 1 · Plan the shape: outlines ===================== */
  {id:"w1u5-l1", title:"Plan the shape: outlines and reverse outlines", minutes:60,
   hook:{q:"A friend says, “Once you make an outline, you must follow it exactly.” Is that good advice?", options:["Yes: if you change the plan while you write, the outline was a waste of time","No: an outline is a working plan, and you can change it as you draft","It depends on the length: short pieces must follow the outline, long ones need not"], answer:1,
     reveal:"**No.** An outline is a working plan, not a contract. Drafting often shows you what you really think, and then the plan changes. That is normal. The outline still helps: it gives you a first order to test, and it shows gaps before you have written a lot of sentences. This lesson shows two ways to plan before you write, and one way to check the shape after you write."},
   goals:["Write a one-sentence purpose for a piece of writing","Turn loose notes into a scratch outline in the order the reader needs","Choose between a scratch outline and a sentence outline","Make a reverse outline of a draft and use it to find problems"],
   learn:[
    {h:"Structure: the order of the parts", body:[
      {lead:"Structure is the order of the parts in a piece of writing, and the signs that show that order to the reader."},
      "You can write clear sentences and still lose your reader. If the one thing they need is in the fifth paragraph, many will never find it. If the steps are out of order, they will make mistakes. Structure is about putting each part where the reader expects it and needs it.",
      "Every part of a piece answers a question the reader has, even if they never say it out loud:",
      {table:[["Part","The reader’s question"],["The opening","What is this, and does it matter to me?"],["The middle","What do I need to know or do, and in what order?"],["Headings and sections","Where is the part I need?"],["The ending","What happens now?"]]},
      "This unit takes those parts one at a time. This lesson is about planning the shape before you write and checking it after you write. Lesson 2 is about openings, lesson 3 about patterns for the middle, lesson 4 about headings and sections, and lesson 5 about endings.",
      "Unit 4 looked inside paragraphs. This unit looks at how paragraphs and sections fit together."
    ]},
    {h:"Your starting page", body:[
      "Before you learn anything new, do one rewrite. In lesson 5 you will do the same task again, and the Writing Lab will show the two versions side by side. Don’t study first. Do what feels right today.",
      {lab:"write", tool:"outline", task:"w1u5-l1-s0", start:"webpage-wall", words:[150,330], textLabel:"Your brief", t:"Starting task: a page for new visitors",
       prompt:"Rewrite the community garden page so a new visitor can find what they need. You may change the order, split it into parts, add headings and use lists. Keep every fact. Work quickly and don’t polish. The lab saves automatically, so you can stop at any time.",
       text:"**Starting task: a page for new visitors.**\n\nThe lab opens the welcome page of the Maple Lane Community Garden. It is one long block of text. Many visitors open it on a phone, and most of them want to know one thing: how to join.\n\n**Your job:** rewrite the page so a new visitor can find what they need quickly. You may change the order, split the text into parts, add headings (start a line with ## to make a heading) and use lists. You may also cut repeated words.\n\n**Keep every fact.** Don’t add new facts, and don’t drop any.\n\nThere is no wrong answer. In lesson 5 you will rewrite this page again and compare.",
       rubric:["Every fact from the original page is still there","I added no new facts","A new visitor can see how to join without reading everything","The page has more than one part","I rewrote the page quickly, without polishing"]},
      "The lab saves your page automatically on this device. To keep a named copy too, tap **☆ Save a version**. When you finish, tap **← Back to Unit 5 · Lesson 1**. You will not see a model for this task now. Lesson 5 has one."
    ]},
    {h:"Start with the reader’s questions", body:[
      "Before you outline, answer two questions. Who will read this? What should they know, do or feel at the end?",
      "Write the answer as one sentence. This is a **[[purpose-statement|purpose statement]]**. The reader never sees it. It is a tool for you: every part of the outline should help it come true.",
      {ex:"Topic: the first choir rehearsal.\nPurpose: new choir members know where and when the first rehearsal is, and what to bring.", label:"A topic, then a purpose"},
      "A topic is only a subject. A purpose names the reader and the result. The purpose tells you what to include, and also what to leave out.",
      "The US Federal Plain Language Guidelines (2011) start their section on organizing with the rule “Organize to meet your readers’ needs” (Section II.a). In practice, that means you order the parts by the questions readers bring, not by the order in which you thought of things.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="w5a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="50" y="6" width="240" height="44" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle" font-weight="bold">1. Purpose in one sentence</text><text class="s" x="170" y="42" text-anchor="middle">who reads it, and what for</text><path class="d-ink" d="M170 50 V64" stroke-width="2" marker-end="url(#w5a1)"/><rect class="d-panel" x="50" y="68" width="240" height="44" rx="8" stroke-width="2"/><text x="170" y="88" text-anchor="middle" font-weight="bold">2. All your ideas</text><text class="s" x="170" y="104" text-anchor="middle">in any order, as notes</text><path class="d-ink" d="M170 112 V126" stroke-width="2" marker-end="url(#w5a1)"/><rect class="d-panel" x="50" y="130" width="240" height="44" rx="8" stroke-width="2"/><text x="170" y="150" text-anchor="middle" font-weight="bold">3. Group the notes</text><text class="s" x="170" y="166" text-anchor="middle">by the reader’s questions</text><path class="d-ink" d="M170 174 V188" stroke-width="2" marker-end="url(#w5a1)"/><rect class="d-panel" x="50" y="192" width="240" height="44" rx="8" stroke-width="2"/><text x="170" y="212" text-anchor="middle" font-weight="bold">4. Put the groups in order</text><text class="s" x="170" y="228" text-anchor="middle">what the reader needs first</text><path class="d-ink" d="M170 236 V250" stroke-width="2" marker-end="url(#w5a1)"/><rect class="d-sage" x="50" y="254" width="240" height="40" rx="8" stroke-width="2"/><text x="170" y="279" text-anchor="middle" font-weight="bold">5. Cut what doesn’t help</text></svg>', alt:"Five boxes in a column, joined by arrows. 1. Purpose in one sentence: who reads it, and what for. 2. All your ideas, in any order, as notes. 3. Group the notes by the reader’s questions. 4. Put the groups in order: what the reader needs first. 5. Cut what doesn’t help.", cap:"From loose notes to an outline."},
      "Here is how Amara used these steps. She coordinates volunteers at a food bank and needs to email new volunteers before their first shift.",
      {ex:"history of the food bank (opened 2015)\nparking is behind the building\nshifts are 3 hours\nwear closed shoes\nfirst shift: Saturday 9 a.m.\nwe need help sorting and packing\nask for Joel at the door\nno experience needed\nthank-you lunch in June", label:"Before: Amara’s notes, in the order she thought of them"},
      {ex:"Purpose: new volunteers know when to come, where to go, what they will do and what to wear.\n1. Your first shift: Saturday, 9 a.m. to 12 noon\n2. Where to go: park behind the building; ask for Joel at the door\n3. What you’ll do: sort and pack food; no experience needed\n4. What to wear: closed shoes\n5. Later: a thank-you lunch in June\nCut: the history of the food bank (it is on the website)", label:"After: a scratch outline"},
      "Notice three things. The shift time moved from the middle to the top, because it is the first thing a new volunteer asks. Two notes about the shift became one point. And the history was cut: it is true and interesting, but it doesn’t help the purpose."
    ]},
    {h:"Two kinds of outline", body:[
      "An **[[writing-outline|outline]]** is a plan of the main points of a piece, in order. It can be very short or very detailed. Two kinds cover most everyday writing.",
      {list:["A **[[scratch-outline|scratch outline]]** is a short list of words or phrases, one line per point. It is quick to make, and it is enough for an email, a notice, a short post or a set of instructions.","A **[[sentence-outline|sentence outline]]** gives each main point as a full sentence that says what that part will claim or explain. It takes longer, but it shows whether each part really says something. Use it for reports, proposals, essays and anything with an argument. Each sentence can often become the [[topic-sentence|topic sentence]] of a paragraph."]},
      {table:[["","Scratch outline","Sentence outline"],["Each point","A few words","A full sentence"],["Effort","Quick to make","Takes longer"],["Good for","Messages, notices, short posts","Reports, proposals, essays"],["Shows you","Missing or extra parts","Missing parts and weak ideas"]]},
    ]},
    {h:"A sentence outline in action", body:[
      "Here is a sentence outline. Kenji is writing a short report to his building’s residents’ group about a three-month trial of a bike storage room.",
      {ex:"1. The trial worked: the room was used every day, and no bikes were stolen.\n2. Two problems came up: the door lock broke twice, and the room was full by May.\n3. A better lock and a second rack would fix both problems for about $600.\n4. The group should vote at the June meeting on keeping the room and paying for the changes.", label:"A sentence outline"},
      "Each line makes a claim that the report must support. If Kenji can’t write a full sentence for a point, he doesn’t know yet what that part will say. It is better to find that out now than after two pages.",
      "Some textbooks teach formal outlines with Roman numerals (I, II, III) and letters (A, B, C) for smaller points. *Writing for Success* (section 8.2) shows both topic outlines and sentence outlines in this style. You don’t need the numbering unless a teacher or a style guide asks for it. What matters is the order and the levels.",
      {tip:"Some writers find their ideas by drafting first, and only plan afterward. That is a real way of working, not a mistake. If you write that way, use the reverse outline later in this lesson to check the shape you wrote."}
    ]},
    {h:"Outline a notice", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. The tenants’ group of a building on Linden Street is organizing a cleanup of the shared yard. You are writing the notice for the hallway and the group chat. Here are the notes, in no order:",
      {ex:"Saturday morning, 9 to 12\nwe have some gloves, but bring your own if you have them\nif it rains, same time next Saturday\ntrash bags provided\nthe yard has been messy since the winter storms\nchildren welcome with an adult\ncoffee and snacks\nmeet at the back gate\nlast year’s cleanup was in October", label:"The notes"},
      {ol:["Write a purpose statement in one sentence: who reads the notice, and what should they know or do?","Make a scratch outline of four to six points, in the order a neighbor needs them.","Cut at least one note that doesn’t serve the purpose. Write why."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Purpose: neighbors know when and where the cleanup is, who can come and what to bring.\n1. What and when: yard cleanup, Saturday 9 to 12\n2. Where to meet: the back gate\n3. What to bring: gloves if you have them (we have some; bags provided)\n4. Who can come: everyone; children with an adult\n5. Thank you: coffee and snacks\n6. If it rains: same time next Saturday\nCut: last year’s cleanup in October (it doesn’t help anyone come this year)", label:"A model scratch outline"},
      {list:["**The time and place come first**, because that is what a neighbor asks first.","**Related notes are grouped:** gloves and bags are both “what to bring.”","**The rain plan is last**, but it is still there. Some writers put it in point 1 instead. Both are fine.","**The note about the winter storms** could stay as a short reason (“The yard needs help after the winter storms”), or go. A reason can help people want to come. Last year’s date doesn’t help anyone this year."]},
      "If your order is a little different, ask one question: would a neighbor find the time, the place and what to bring in the first few lines? If yes, your outline works."
    ]},
    {h:"Reverse outlines: check the shape you wrote", body:[
      {lead:"An outline plans the shape before you write. A reverse outline checks the shape after you write."},
      "A **[[reverse-outline|reverse outline]]** is an outline made from a draft. You don’t plan it; you read it off what you wrote. It shows the structure you actually have, which is often different from the one you meant.",
      {ol:["Number the paragraphs of your draft.","For each paragraph, write one short line: what it **says**.","Next to that, write what the paragraph **does** in the whole piece: gives the main point, gives background, gives an example, answers a worry, asks for action.","Read only your lines, from top to bottom. Is the main point early? Do two paragraphs do the same job? Does one paragraph do two jobs? Is anything missing?"]},
    ]},
    {h:"Bilal’s reverse outline", body:[
      "Bilal wrote an email to his team about a new expense form. Here is his reverse outline:",
      {table:[["¶","What it says","What it does"],["1","The old form had problems","Background"],["2","Finance made a new form after a review","Background"],["3","Some people still use the old form, and payments are late","The problem"],["4","Use the new form from June 1 (link)","The request: the main point"]]},
      "The reverse outline shows two problems. The request, which is the reason for the email, is in the last paragraph. And paragraphs 1 and 2 do the same job. So Bilal moved the request to the top and turned the two background paragraphs into one sentence:",
    ]},
    {h:"The fix: the request first", body:[
      {ex:"Subject: Please use the new expense form from June 1\n\nHi all,\n\nFrom June 1, please use the new expense form (link below) for all claims. Claims on the old form take longer to pay, and some are paid late.\n\nFinance made the new form after a review of the old one. It asks for fewer details and has a box for receipts.\n\nThanks,\nBilal", label:"After: the request first"},
      "*The Word on College Reading and Writing* describes reverse outlining in its chapter on revising. Unit 6 comes back to it as part of revision.",
      {tip:"The Writing Lab’s **Outline** tool shows the first sentence of each paragraph and gives you a line to write your own summary. You can also drag paragraphs into a new order there."}
    ]},
    {h:"Reverse-outline a report", body:[
      {h:"Your turn 2"},
      "Now try it in the lab on a short report. Don’t fix the sentences yet; just look at the shape.",
      {lab:"write", tool:"outline", task:"w1u5-l1-s2", start:"report-dense", textLabel:"Your brief", t:"Your turn 2: reverse-outline a report",
       prompt:"Make a reverse outline of the library report. For each paragraph, write what it says and, in parentheses, what it does. Then, on paper, write two sentences: where the main point for the board is now, and what order would help a busy board member.",
       text:"**Reverse-outline a report.**\n\nThe lab opens a short report about a library’s evening-hours pilot. The readers are the members of the library board. They are busy, and they must make a decision.\n\n**In the Outline tool:**\nFirst, for each paragraph, write a summary line: what it says, in 10 words or fewer.\nThen add what the paragraph does, in parentheses, in the same box. For example: “Rooms were full after 7 p.m. (a result).”\nFinally, on paper or in your notes (not in the lab), write two sentences. Where is the main point for the board now? What order would help a busy board member?\n\nDon’t rewrite the report’s sentences in this task.",
       rubric:["I wrote one summary line for each of the three paragraphs","Each summary line has 10 words or fewer","I named what each paragraph does","I said where the main point is now","I suggested an order that puts the board’s decision earlier"]},
      "A model reverse outline is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["¶","What it says","What it does"],["1","Study rooms were often full after 7 p.m.","A result"],["2","Users liked the quiet; some missed children’s programs","A result, and a cost"],["3","The board should decide whether to continue, after looking at costs and funding","The recommendation and the request"]]},
      {list:["**The main point for the board is at the very end**, in the last sentence of the report. A busy reader who stops after the first paragraph never learns that a decision is needed.","**A better order:** the recommendation first, such as “We recommend that the board decide whether to keep the evening hours.” Then the results, the cost to children’s programs, and what the board needs to look at.","Your summary lines may use different words. What matters is that each line is short and that you named the job of each paragraph."]},
    ]},
    {h:"Shape first, sentences later", body:[
      "In the library report, you probably also noticed that the sentences are long and full of heavy nouns (“the implementation of,” “the utilization of”). That is a sentence problem, not a structure problem. Unit 2 shows how to fix it. Fix the structure first: there is no point polishing a sentence you may move or cut."
    ]},
    {h:"Reverse-outline your own writing", body:[
      {h:"Your turn 3"},
      "Choose something you wrote in the last few months that has at least four paragraphs: an email, a report, a post, an essay for a class. Use something you are allowed to look at again, and don’t share anything private or confidential.",
      {ol:["On paper or in notes, number the paragraphs.","Write one line per paragraph: what it says and what it does.","Circle the main point. Is it in the first two paragraphs?","Mark any two paragraphs that do the same job, and any paragraph that does two jobs.","Write one change you would make to the structure."]},
      "What people often find is at the start of the next part."
    ]},
    {h:"Common mistakes", body:[
      "**What people often find in Your turn 3.** The main point is near the end, because the writer wrote in the order they thought it through. Background takes two or three paragraphs before anything new. One paragraph covers two topics, often joined by “also.” None of these is a sign of bad writing. They are normal in a first draft, and a reverse outline makes them easy to see.",
      {table:[["Mistake","Better"],["Starting to write with no idea of the purpose","Write one sentence first: who reads it, and what for"],["Ordering points in the order you thought of them","Order them by the questions the reader asks first"],["Keeping every note because it is true","Cut what doesn’t serve the purpose"],["Treating the outline as a rule you can’t change","Change the outline when drafting shows you something better"],["Polishing sentences before checking the shape","Check the shape with a reverse outline, then polish"]]}
    ]},
    {h:"Key words", body:[{terms:["purpose-statement","writing-outline","scratch-outline","sentence-outline","reverse-outline"]}]}
   ],
   try:[
    {id:"w1u5-l1-x1", after:0, type:"mcq", q:"Which question does the **ending** of a piece usually answer for the reader?", options:[
      {t:"What is this, and does it matter to me?", why:"That is the opening’s question."},
      {t:"Where is the part I need?", why:"Headings and sections answer that one."},
      {t:"What happens now?", ok:true, why:"The ending tells the reader what comes next: a step, a decision or a final thought."}]},
    {id:"w1u5-l1-x2", after:2, type:"mcq", q:"Which of these is a **purpose statement**?", options:[
      {t:"The first choir rehearsal of the year", why:"This names a topic, but no reader and no result."},
      {t:"I will write a friendly, clear email to the new members this week", why:"This is about style. It doesn’t say what the reader should know or do."},
      {t:"New members know when and where to come, and what to bring", ok:true, why:"It names the readers and what they should know at the end."},
      {t:"Our choir has rehearsed in the same hall since 2019", why:"This is a fact that might go in the email, not the purpose of the email."}]},
    {id:"w1u5-l1-x3", after:2, type:"order", q:"Put these planning steps in the order the lesson showed.", items:[
      {t:"Write one sentence: who reads this, and what for", why:"The purpose comes first, because it decides what to include."},
      {t:"Note all your ideas, in any order", why:"Next you collect everything you might say."},
      {t:"Group the notes by the reader’s questions", why:"Then notes that answer the same question go together."},
      {t:"Put the groups in the order the reader needs them", why:"Last, the groups are ordered: what the reader needs first goes first."}]},
    {id:"w1u5-l1-x4", after:4, type:"sort", q:"Is each line about a **scratch outline** or a **sentence outline**?", buckets:["Scratch outline","Sentence outline"], items:[
      {t:"“Parking: behind the building”", b:0, why:"It uses a few words per point, so it belongs to a scratch outline."},
      {t:"“Most users want quiet rooms, so the library should keep two rooms free of bookings.”", b:1, why:"It is a full sentence that makes a claim, so it belongs to a sentence outline."},
      {t:"Quick enough for a short notice", b:0, why:"A scratch outline is quick to make."},
      {t:"Shows whether each part really says something", b:1, why:"If you can’t write the sentence, you don’t know yet what that part will say."},
      {t:"“Costs: staff, heating”", b:0, why:"It uses short phrases, so it belongs to a scratch outline."},
      {t:"Each point can become a topic sentence", b:1, why:"Each line is already a full sentence that states a point."}]},
    {id:"w1u5-l1-x5", after:9, type:"mcq", q:"Bilal’s reverse outline shows background in paragraphs 1 and 2, and his request in paragraph 4. What is the best fix?", options:[
      {t:"Move the request to the start, and shorten the background to a sentence or two", ok:true, why:"The request is the main point, so it goes first. The two background paragraphs did one job, so they can become one short part."},
      {t:"Keep the order, and make all four paragraphs shorter", why:"Shorter paragraphs help, but the request would still come last."},
      {t:"Add more background so readers understand why the form changed", why:"More background pushes the request even further down."},
      {t:"Use the subject line “Update” so people open it", why:"“Update” doesn’t tell readers what to do. The request is still at the end."}]},
    {id:"w1u5-l1-x6", after:9, type:"match", q:"Match what a reverse outline shows with a fix.", pairs:[
      ["Two paragraphs do the same job","Merge them into one","If they do one job, one paragraph is enough."],
      ["One paragraph does two jobs","Split it into two paragraphs","Each paragraph then has one clear job."],
      ["The main point is in the last paragraph","Move it to the start","Readers who stop early still get the point."],
      ["A paragraph doesn’t help the purpose","Cut it, or put it somewhere else","True but unneeded parts slow the reader down."]]},
    {id:"w1u5-l1-x7", after:11, type:"spot", q:"Ana is writing to her landlord. Her purpose: “The landlord agrees to fix the heater this week.” Tap the lines in her reverse outline that don’t serve this purpose.", ask:"doesn’t serve the purpose", parts:[
      {t:"¶1 The heater in apartment 4 stopped working on Monday.", flag:false, why:"This says what is wrong. The landlord needs it."},
      " ",
      {t:"¶2 It is 14 °C (57 °F) inside at night.", flag:false, why:"This shows why the repair is urgent."},
      " ",
      {t:"¶3 My cousin is visiting next month.", flag:true, why:"This has nothing to do with the heater or this week."},
      " ",
      {t:"¶4 The hallway paint looks much better since the spring.", flag:true, why:"It is a kind comment, but it doesn’t help the purpose. It could go in another message."},
      " ",
      {t:"¶5 Could someone repair it by Friday? I am home after 4 p.m.", flag:false, why:"This is the request, with a time that makes the repair easy to plan."}]},
    {id:"w1u5-l1-x8", after:11, type:"mcq", q:"In a reverse outline, why do you write what each paragraph **does**, not only what it says?", options:[
      {t:"To count how many words each paragraph has", why:"Word counts don’t show the job of a paragraph."},
      {t:"To check the grammar of the topic sentence", why:"A reverse outline is about structure, not grammar."},
      {t:"To have a first draft of the next paragraph ready, so you can keep writing without stopping to plan again", why:"A reverse outline looks at what you already wrote."},
      {t:"To see each part’s job, so repeats, gaps and a late point show up", ok:true, why:"The jobs show the shape: two “background” lines in a row, or a “main point” at the end."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Outline before your next real message", how:["Choose a message you really need to write this week: an email, a notice, a post or a short report.","Before you write, write a purpose statement in one sentence.","Make a scratch outline of three to six points, in the order the reader needs them.","Write the message from the outline. Change the outline if you find a better order."]},
      {t:"Reverse-outline it", how:["When the draft is done, write one line per paragraph: what it says and what it does.","Check: is the main point in the first two paragraphs? Is there a paragraph you can cut?"]},
      {t:"Reflect", how:["Did the outline save time, or cost time?","What did the reverse outline show that you didn’t see while writing?"]}
     ],
     proof:"A starting page and a reverse outline in the Writing Lab, a scratch outline for the yard cleanup notice, and a purpose statement and outline for one real message."},
   read:[
    {book:"wfs", where:"Chapter 8, Section 8.2 “Outlining”", note:"Topic outlines and sentence outlines, with a worked example."},
    {book:"wordcrw", where:"Part “Revising,” section “Reverse Outlining”", note:"Optional. A short how-to for checking the shape of a draft."}
   ]
  },
  /* ===================== LESSON 2 · Openings: the point first ===================== */
  {id:"w1u5-l2", title:"Openings: the point first", minutes:65,
   hook:{q:"In a 1997 study of how people read web pages, what share of the test users read a new page word by word?", options:["About 1 in 6","About half","Almost all of them"], answer:0,
     reveal:"**About 1 in 6.** In Jakob Nielsen’s 1997 study, 16% of the test users read word by word, and 79% always scanned a new page first. The study is old, but later work by the same research group still finds that people scan first and read closely only when a page seems worth it. So the first lines of anything you write carry the most weight."},
   goals:["Explain why the first lines of a piece matter most","Put the main point at the start of messages, notices and reports","Use the inverted pyramid for news, notices and updates","Choose a fitting opening for other kinds of writing, and cut openings that only warm up"],
   learn:[
    {h:"Readers decide in the first lines", body:[
      {lead:"Most readers look at the first lines and decide: read on, skim, or stop."},
      "In 1997, Jakob Nielsen of the Nielsen Norman Group tested how people read web pages. Of his test users, 79% always scanned a new page, and only 16% read word by word. In the same study, a version of a web page with about half the words scored 58% better for usability than the original. Usability was measured by time, errors, memory and other tests.",
      "Later eye-tracking studies by the same group (Kara Pernice, 2017) found several ways of scanning. One is the **[[f-pattern|F-pattern]]**: two sweeps across the top of the page, then down the left side. It appears most on pages with weak formatting. One fix the group suggests is to put the most important points in the first two paragraphs.",
      {warn:"**A myth:** “People don’t read online at all.” They do. Pernice’s article also describes the **commitment pattern**, where a reader reads everything. It is less common, and it happens when the reader is highly motivated and interested in the content. Scanning comes first; careful reading comes when the text earns it."},
      "This is not only about web pages. A colleague with 80 new emails, a neighbor passing a notice in a hallway and a manager opening a report all do the same thing. They read the first lines and decide."
    ]},
    {h:"Put the point first", body:[
      "The point is the one thing the reader must know or do. In a message, a notice or a report, put it in the first one or two sentences. Background, reasons and details come after.",
      "This is often called **[[bluf|BLUF]]**: “bottom line up front,” a phrase that comes from US military writing. The Federal Plain Language Guidelines give a sentence-level version of the same idea: “Place the main idea before exceptions and conditions” (Section III.b.4).",
      "Lucía manages a small clinic team. Compare her two drafts:",
      {ex:"Subject: Office update\n\nHi everyone,\n\nAs some of you know, the building owners have been checking the heating system since the cold weather started. Last week they found a problem with the boiler. They brought in a company to look at it, and the company says it needs a new part. The part arrives on Monday. Because of this, we will close the office on Tuesday, and everyone will work from home.", label:"Before: the point is last"},
      {ex:"Subject: Office closed Tuesday: please work from home\n\nHi everyone,\n\nThe office will be closed on Tuesday, and everyone will work from home. A new boiler part is being installed that day.\n\nThe building owners found the boiler problem last week. The part arrives on Monday.", label:"After: the point is first"},
      "The facts are the same. In the second version, a person who reads only the subject line already knows what to do. The reasons are still there for people who want them.",
      {tip:"Write the subject line or title last. When the message is done, ask: what is the point? Then put that point, in a few words, in the subject line."}
    ]},
    {h:"The inverted pyramid", body:[
      "News writers have used the same shape for a very long time. They call it the **[[inverted-pyramid|inverted pyramid]]**: the most important information first, then the important details, then background. The pyramid is “inverted,” or upside down, because the widest, heaviest part is at the top.",
      {fig:'<svg viewBox="0 0 340 250"><path class="d-lup" d="M20 10 H320 L170 240 Z" stroke-width="2"/><path class="d-ink" d="M66 80 H274 M112 150 H228" stroke-width="1.5" stroke-dasharray="5 4"/><text x="170" y="34" text-anchor="middle" font-weight="bold">The main point</text><text class="s" x="170" y="52" text-anchor="middle">what happened, or what to do;</text><text class="s" x="170" y="68" text-anchor="middle">who, when, where</text><text x="170" y="104" text-anchor="middle" font-weight="bold">Important details</text><text class="s" x="170" y="122" text-anchor="middle">how, why, what it means</text><text class="s" x="170" y="138" text-anchor="middle">for the reader</text><text x="170" y="176" text-anchor="middle" font-weight="bold">Background</text><text class="s" x="170" y="194" text-anchor="middle">history,</text><text class="s" x="170" y="210" text-anchor="middle">extras</text></svg>', alt:"An upside-down triangle in three bands. Top, widest band: the main point (what happened, or what to do; who, when, where). Middle band: important details (how, why, what it means for the reader). Bottom, narrow tip: background (history, extras).", cap:"The inverted pyramid: most important at the top."},
      "The shape has two benefits. A reader can stop at any point and still have the most important part. And an editor who needs a shorter text can cut from the bottom without losing the point. Nielsen’s 1997 article also recommends this shape for web pages.",
      "Oluwaseun writes the newsletter for his neighborhood association. Compare two openings for the same news:",
      {ex:"For many years, residents have asked the city to do something about the old pool on Park Street. It was built in 1971 and needed many repairs. After two years of planning and a long building project, we are happy to say that the work is nearly done.", label:"Before: background first"},
      {ex:"The Park Street pool reopens on Saturday, June 6, with free entry all weekend. Swimming lessons start the next week, and you can sign up at the front desk. The pool was built in 1971, and the repairs took two years of planning and building.", label:"After: the inverted pyramid"},
      "The second version answers the reader’s first questions (what, when, how much) in one sentence. The history is still there, at the end, where a reader can skip it."
    ]},
    {h:"Rewrite a notice", body:[
      {h:"Your turn 1"},
      "Now put the point first in a real notice. The lab opens a notice from a building’s management. It hides the one thing residents need to know.",
      {lab:"write", tool:"draft", task:"w1u5-l2-s1", start:"notice-unclear", words:[50,130], textLabel:"Your brief", t:"Your turn 1: put the point first",
       prompt:"Rewrite the building notice as an inverted pyramid: the main point first, then what residents should do, then the background and the contact. Keep every fact, and give it a title that states the point.",
       text:"**Put the point first.**\n\nThe lab opens a notice for residents of an apartment building. Residents will read it on the notice board by the elevator, often in a hurry.\n\n**Your job:** rewrite the notice so a resident who reads only the title and the first sentence knows what is happening and when.\n\nFirst, write a title that states the point (start the line with #).\nThen put what, when and how long in the first sentence or two.\nNext, say what residents should do.\nFinally, add the background and who to ask. (A short reason, in a few words, can also go in the first paragraph.)\n\nKeep every fact. Shorter sentences are welcome. If **Check** marks “maintenance” or “inspection” as heavy nouns, you can keep them: they are the normal names for these things.",
       rubric:["My title states the point, not only the topic","What, when and how long are in the first two sentences","What residents should do is easy to see","The background and the contact come after the main point","I kept every fact and added none"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"# Water off on the 14th, from 9 a.m., for about six hours\n\nThe water will be off on the 14th, starting at 9 a.m. Contractors are replacing the main water pipe. The work should take about six hours, but it may take longer if there are problems.\n\n**Please store some water before 9 a.m.**\n\nThe work is part of the building’s maintenance program and follows the recent inspection of the plumbing. If you have questions, please ask at the office. We’re sorry for the trouble.", label:"A model notice"},
      {list:["**The title states the point.** A resident who reads nothing else still knows what, when and how long.","**The first sentence gives the details** the title can’t hold. The reason (a new pipe) comes right after, in a few words.","**The one action is bold**, on its own line, so it stands out.","**The background is last.** The original’s “Any inconvenience … is regretted” became a plain “We’re sorry for the trouble.”"]},
      "If your title was “Water notice” or “Important information,” look again: those name a topic. A title that states the point does more work."
    ]},
    {h:"Openings for other kinds of writing", body:[
      "The point first is right for most practical writing. Other kinds of writing open in other ways, because the reader wants something else.",
      {table:[["Kind of writing","A good opening"],["Email or message","The request or the news"],["Report or proposal","The main finding or the recommendation"],["Instructions","What the reader will be able to do, and what they need"],["Web page","What the page is for, and who it is for"],["Personal essay","A scene, a detail or a question; the point can wait a little"],["Story","A moment close to the change, not a long warm-up"]]},
      "In a personal essay or a story, readers come for the experience, not only for the information. A small, exact scene can pull them in: “The bus driver knew my name before I knew his.” The essay’s point may come later. Unit 12 says more about this. *Writing for Success* (section 9.4) also shows ways to open an essay.",
      "A short, true, surprising fact can also open an essay or a talk. Check it first. A made-up or exaggerated “fact” in the first line makes readers doubt everything after it.",
      {h:"When the point can wait a moment"},
      "Point-first is a strong default, not a law. When the news is bad, many writers give one short line of context or thanks first, then the news. In some workplaces and cultures, readers expect a greeting and a little relationship talk before business, and a very direct opening can feel cold. Unit 7 looks at this. Even then, keep the warm-up short. The point should still come in the first few lines."
    ]},
    {h:"Openings to avoid", body:[
      "Many first sentences only warm up. They tell the reader that something is coming, without saying what. Editors call this **[[throat-clearing]]**, like the small cough before someone speaks.",
      {table:[["Throat-clearing","Point first"],["I am writing this email to let you know that the meeting has moved.","The meeting has moved to Thursday at 2 p.m."],["As you may know, there have been some changes to parking.","From May 1, visitor parking is behind Building C."],["In today’s busy world, everyone needs a good night’s sleep.","Most adults need seven or more hours of sleep a night."],["Sorry to bother you, I know you are very busy, but I was wondering…","Could you check my budget draft by Friday? It is two pages."]]},
      "A short greeting is not throat-clearing. “Hi Sam, I hope your week is going well” is normal and friendly in many places. Keep it to one line, then give the point.",
      "Two other openings to avoid in essays: the very large opening (“Since the beginning of time, people have…”) and the dictionary definition (“The dictionary defines *home* as…”). Both delay the point and sound like many other essays."
    ]},
    {h:"Three openings", body:[
      {h:"Your turn 2"},
      "Use paper or notes. A neighborhood group is starting a monthly **repair café**: people bring broken things, and volunteers fix them for free. You write a short post for the group’s page. The facts:",
      {list:["first Sunday of every month, 2 to 5 p.m.","community hall on Birch Road","free; volunteers fix lamps, clothes, bikes and small electronics","the group started it because so many things get thrown away"]},
      {ol:["Write an opening (one or two sentences) that puts the point first.","Write an opening that starts with a question.","Write an opening that starts with a small scene.","Choose the one you would use for a post that people read on their phones, and write one sentence about why."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Point first: Bring your broken lamp, jacket or bike to the new repair café: first Sunday of every month, 2 to 5 p.m., at the community hall on Birch Road. Volunteers fix things for free.\n\nA question: How many things in your home are waiting for a small repair?\n\nA scene: The lamp had been in the closet for a year, with a loose wire and a broken switch. Twenty minutes and one volunteer later, it was on again.", label:"Three model openings"},
      {list:["**For a phone post, the point-first opening is usually the best choice.** The reader learns what, when, where and how much before they scroll past.","**The question** invites the reader in, but it says nothing about the event. If you use it, put the facts in the very next sentence.","**The scene** is warm and memorable. It works well in a longer newsletter article, followed by the facts.","Your choice may be different. A good reason names the reader and the place where they read."]}
    ]},
    {h:"Fix three openings", body:[
      {h:"Your turn 3"},
      "Rewrite the first sentence or two of each piece so the point comes first. Keep the facts. Use paper or notes.",
      {ex:"A. An email to all staff: “I am writing this email in order to let you know that, as you may already be aware, the parking lot will be repainted, so it will be closed on Tuesday.”\n\nB. A post for a cooking class: “Since the beginning of time, humans have needed to eat. Our cooking class for beginners starts on March 3.”\n\nC. A message to a coworker: “Sorry to bother you, and I know you are very busy, but I was wondering if maybe you might have time to look at my budget draft before Friday?”", label:"Three openings to fix"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"A. “The parking lot will be closed on Tuesday for repainting.”\n\nB. “Our cooking class for beginners starts on March 3. In six evenings, you learn ten simple dishes.” (The second sentence is new; add it only if it is true.)\n\nC. “Could you look at my budget draft before Friday? It is two pages, and I mainly need a check of the totals.” (The second sentence is new too; add it only if it is true.)", label:"Models"},
      {list:["**A** keeps only the news. “I am writing this email” and “as you may already be aware” add nothing.","**B** drops the very large opening. If you want something warmer than the date, use a true detail about the class, not a sentence about all of human history.","**C** asks directly and politely. The question form (“Could you…?”) is already polite, so the long apology isn’t needed. A short “Thanks!” at the end is enough."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Telling the story in the order it happened","Put the news or the request first, then the story"],["A title or subject line that names only a topic (“Update”)","A title that states the point (“Office closed Tuesday”)"],["Warming up before the point (“I am writing to…”)","Start with the point"],["Opening an essay with “Since the beginning of time”","Open with a true, exact detail or scene"],["Thinking point-first means rude","A greeting and a polite question can still come first; the point follows at once"]]}
    ]},
    {h:"Key words", body:[{terms:["bluf","inverted-pyramid","throat-clearing","f-pattern"]}]}
   ],
   try:[
    {id:"w1u5-l2-x1", after:0, type:"mcq", q:"In Nielsen’s 1997 study, what did 79% of the test users do with a new web page?", options:[
      {t:"They read it word by word", why:"Only 16% did that."},
      {t:"They always scanned it first", ok:true, why:"Most users scanned, picking out words and sentences."},
      {t:"They left it without reading anything", why:"The study found scanning, not leaving. People do read; they scan first."},
      {t:"They printed it to read on paper", why:"The study was about reading on screen."}]},
    {id:"w1u5-l2-x2", after:1, type:"mcq", q:"Which opening of an email to a team puts the point first?", options:[
      {t:"Last month we tried a new schedule, and many of you shared your views.", why:"This is background. The reader still doesn’t know what is changing."},
      {t:"There has been a lot of discussion about the schedule recently.", why:"This names a topic but gives no news."},
      {t:"I wanted to write to you all about something to do with our schedule.", why:"This only warms up."},
      {t:"From May 4, our team meeting moves from Monday to Wednesday.", ok:true, why:"The news, with the date, is in the first sentence."}]},
    {id:"w1u5-l2-x3", after:2, type:"order", q:"Put the parts of this library news item in inverted-pyramid order, from most to least important.", items:[
      {t:"The Central Library closes for roof repairs from May 1 to May 15.", why:"It gives what, where and when, which is the main point."},
      {t:"Books due in that time can go in the return box by the front door.", why:"It says what the reader should do, which is an important detail."},
      {t:"The repairs will stop leaks in the reading room.", why:"The reason is useful, but readers need the dates first."},
      {t:"The library building opened in 1962.", why:"History is background. It goes last and can be cut."}]},
    {id:"w1u5-l2-x4", after:2, type:"mcq", q:"Why can an editor shorten an inverted-pyramid text by cutting from the bottom?", options:[
      {t:"Because the last paragraphs are always badly written", why:"They may be well written; they are simply less important."},
      {t:"Because the least important information is at the end", ok:true, why:"The point and key details are at the top, so cutting the end loses the least."},
      {t:"Because readers never reach the end of any text", why:"Some readers do. The shape just makes sure that those who stop early still get the point."},
      {t:"Because the end repeats the beginning", why:"An inverted pyramid doesn’t repeat; it moves from the most to the least important."}]},
    {id:"w1u5-l2-x5", after:5, type:"sort", q:"Does each piece of writing usually suit an **inverted pyramid**, or **another kind of opening**?", buckets:["Inverted pyramid","Another opening"], items:[
      {t:"A notice that the water will be off tomorrow", b:0, why:"Readers need what and when at once."},
      {t:"A short story about a long train journey", b:1, why:"A story pulls readers in with a moment, not a summary."},
      {t:"An email saying a meeting has moved", b:0, why:"The new time is the point; put it first."},
      {t:"A personal essay about learning to cook", b:1, why:"An essay can open with a scene or detail; the point can come later."},
      {t:"A news item about a pool reopening", b:0, why:"News uses the inverted pyramid, with what, when and where first."},
      {t:"A poem about the sea", b:1, why:"A poem doesn’t open with a summary of its facts."}]},
    {id:"w1u5-l2-x6", after:5, type:"match", q:"Match each kind of writing with a good opening.", pairs:[
      ["A report for a busy board","The recommendation","The board must decide, so the recommendation goes first."],
      ["Instructions","What you will be able to do, and what you need","Readers check that they have the right page and everything ready."],
      ["A personal essay","A small, exact scene","Essay readers come for the experience; a scene pulls them in."],
      ["An email asking for help","The request","The reader learns at once what you need."]]},
    {id:"w1u5-l2-x7", after:5, type:"mcq", q:"Mateo must tell a long-time client that an order of chairs will arrive two weeks late. Which opening fits best?", options:[
      {t:"Please see the attached updated delivery schedule for this month’s orders.", why:"The news is hidden in an attachment."},
      {t:"Thank you for your order. I’m sorry: the chairs will arrive two weeks late, on June 12.", ok:true, why:"It gives one short line of thanks, then the news and the new date, all in the first two sentences."},
      {t:"This spring has been very hard for our suppliers and for the whole furniture trade, for many different reasons.", why:"This starts a long story before the news."},
      {t:"Your chairs are late, and we will send them as soon as they are ready.", why:"It gives no new date and no apology to a long-time client."}]},
    {id:"w1u5-l2-x8", after:6, type:"spot", q:"Tap the parts of this email that are throat-clearing.", ask:"throat-clearing", parts:[
      {t:"Hi Ines,", flag:false, why:"A short greeting is fine."},
      " ",
      {t:"I am writing this email to let you know about something.", flag:true, why:"It says a message is coming but not what it is."},
      " ",
      {t:"As you may already be aware,", flag:true, why:"This phrase adds nothing. If she knows, she doesn’t need it; if she doesn’t, it isn’t true."},
      " ",
      {t:"the training on Friday is canceled.", flag:false, why:"This is the news. It should be the first sentence."},
      " ",
      {t:"We will send a new date next week.", flag:false, why:"This is a useful next step."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Point first in a real message", how:["Before you send your next email or message that asks for something, read its first two sentences.","If the request or the news is not there, move it there.","Rewrite the subject line so it states the point."]},
      {t:"Look at three notices", how:["Find three notices, signs or announcements around you: at work, in a store window, in a building, or on a website.","For each one, ask: can I tell the point from the title and the first line?","Rewrite the title of the weakest one."]},
      {t:"Reflect", how:["Did putting the point first change any replies you got?","Which kind of writing in your life needs a different opening, and why?"]}
     ],
     proof:"A point-first building notice in the Writing Lab, three openings for the repair café post, three fixed openings, and one real message with the point first."},
   read:[
    {book:"wfs", where:"Chapter 9, Section 9.4 “Writing Introductory and Concluding Paragraphs”", note:"Ways to open an essay, and what an introduction should do."},
    {book:"fplg", where:"Section III.b.4 “Place the main idea before exceptions and conditions”", note:"Optional. The same idea at the size of a sentence."}
   ],
   sources:[
    {t:"Jakob Nielsen, “How Users Read on the Web” (Nielsen Norman Group, 1997)", url:"https://www.nngroup.com/articles/how-users-read-on-the-web/"},
    {t:"Kara Pernice, “F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Even on Mobile)” (Nielsen Norman Group, 2017)", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"}
   ]
  },
  /* ===================== LESSON 3 · Patterns for the middle, and lists ===================== */
  {id:"w1u5-l3", title:"Patterns for the middle, and lists", minutes:70,
   hook:{q:"Which of these is better as a numbered list than as a paragraph?", options:["How to restart a home internet router","Why you changed jobs last year","A thank-you note to a neighbor"], answer:0,
     reveal:"**Restarting a router.** The steps happen in a fixed order, and the reader does them one at a time, often looking away and coming back. Numbers help them keep their place. A story about changing jobs and a thank-you note work better in sentences, because the links between the ideas (because, but, so) matter more than separate steps. This lesson shows the main patterns for the middle of a piece, and when a list helps."},
   goals:["Choose a pattern for the middle of a piece: time order, problem and solution, cause and effect, or comparison","Write clear step-by-step instructions","Compare options point by point, or in a table","Decide when a list helps, and write numbered and bulleted lists that read well"],
   learn:[
    {h:"Patterns readers already know", body:[
      {lead:"A pattern is an order that readers already know, so they can guess what comes next."},
      "When a reader sees “First,” they expect a second step. When they read “The problem is…” they wait for a solution. A familiar pattern makes the middle of a piece easier to follow, because the reader’s guesses come true.",
    ]},
    {h:"Four patterns for the middle, and one for the opening", body:[
      {table:[["Pattern","Use it for","Signal words"],["Time order","Steps, events, a history","first, next, after that, by May"],["Problem and solution","Proposals, complaints, requests","the problem is, one way to fix this"],["Cause and effect","Explaining why something happened, or what will happen","because, as a result, so, this means"],["Comparison","Choosing between options","both, but, while, unlike, instead"],["Most important first","News, updates, lists of reasons","most of all, also, finally"]]},
      "The first four are patterns for the middle. The last one, most important first, is the opening idea from lesson 2; it also works for a list of reasons. Most practical pieces use one main pattern for the middle. A long piece can use a different pattern inside each section. The same patterns work for talks: see {{organizational-patterns}}."
    ]},
    {h:"Time order and steps", body:[
      "**Time order**, also called the [[chronological-pattern|chronological pattern]], is the right pattern for instructions and for telling what happened. For instructions, five habits help:",
      {ol:["List what the reader needs **before** the first step.","Put **one action** in each step.","Start each step with a verb: *Open*, *Tap*, *Pour*.","Put a **condition before the action**: “If the light is red, press Reset.” A reader who reads “Press Reset if the light is red” may press it before reaching the condition.","Say what the reader should **see** when a step works, and what “done” looks like."]},
      "Here is a paragraph from a community center’s website, then a rewrite.",
      {ex:"To book the community room, you should fill out the online form, but first make sure the date is free by checking the calendar on the website, and you will need your member number, which is on your card. After you send the form you will get an email within two days, and you pay the $20 fee at the front desk when you pick up the key.", label:"Before: steps hidden in a paragraph"},
      {ex:"**You need:** your member number (it is on your card).\n\n1. Check the calendar on the website to make sure the date is free.\n2. Fill in the online booking form and send it.\n3. Wait for an email. It comes within two days.\n4. Pick up the key at the front desk, and pay the $20 fee.", label:"After: numbered steps"},
      "The rewrite has the same facts. The reader can now see that there are four steps, do them one by one, and find their place again."
    ]},
    {h:"Put the steps in order", body:[
      {h:"Your turn 1"},
      "The lab opens a short how-to with its paragraphs out of order.",
      {lab:"write", tool:"outline", task:"w1u5-l3-s1", start:"instructions-jumbled", words:[80,200], textLabel:"Your brief", t:"Your turn 1: steps in time order",
       prompt:"Put the cold brew instructions in time order. Then turn them into a “You need” line and numbered steps, one action per step, each starting with a verb. Keep every fact.",
       text:"**Steps in time order.**\n\nThe lab opens instructions for making cold brew coffee. The paragraphs are in the wrong order.\n\nFirst, in the **Outline** tool, drag the paragraphs (or use the move buttons) into time order.\nThen, in **Draft**, rewrite them: a **You need:** line first, then numbered steps (start a line with 1., 2. and so on).\nPut one action in each step, and start each step with a verb.\nFinally, put the storage advice at the end. (Careful: one paragraph also hides a step.)\n\nKeep every fact: amounts, times and tips.",
       rubric:["The steps are in the order a person does them","What you need comes before the first step","Each numbered step has one action (a tiny second action, such as “then close the lid,” is fine)","Each step starts with a verb","I kept every amount, time and tip"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"# How to make cold brew coffee\n\n**You need:** coarsely ground coffee, cold water, a large jar with a lid and a paper filter.\n\n1. Put one cup of ground coffee in the jar.\n2. Pour in four cups of cold water.\n3. Stir gently so all the coffee gets wet, then close the lid.\n4. Leave the jar on the counter or in the fridge for 12 to 18 hours. Longer gives a stronger taste.\n5. Pour the coffee slowly through a paper filter into a clean jar. This takes a few minutes, so be patient.\n6. Before you drink it, mix it with an equal amount of water or milk.\n\nYou can keep the cold brew in the fridge for about a week.", label:"A model"},
      {list:["**The things you need come first**, in one line, so the reader can gather them.","**Step 1 and step 2 were one paragraph** in the original. Splitting them gives one action per step.","Step 3 has two verbs (*stir*, *close*). That is fine when the second action is tiny and follows at once.","**Step 6 starts with “Before you drink it”**: the condition comes before the action.","**The storage advice is last.** It isn’t a step, so it is a sentence after the list."]}
    ]},
    {h:"Problem and solution, cause and effect", body:[
      "When you ask someone to change something, the **[[problem-solution-pattern|problem–solution pattern]]** is often the clearest. A common shape has four parts:",
      {fig:'<svg viewBox="0 0 340 266"><defs><marker id="w5a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="40" y="6" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="27" text-anchor="middle" font-weight="bold">The problem</text><text class="s" x="170" y="45" text-anchor="middle">what is wrong, with a fact or number</text><path class="d-ink" d="M170 56 V70" stroke-width="2" marker-end="url(#w5a3)"/><rect class="d-panel" x="40" y="74" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="95" text-anchor="middle" font-weight="bold">The cause</text><text class="s" x="170" y="113" text-anchor="middle">why it happens (if you know)</text><path class="d-ink" d="M170 124 V138" stroke-width="2" marker-end="url(#w5a3)"/><rect class="d-sage" x="40" y="142" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="163" text-anchor="middle" font-weight="bold">The solution</text><text class="s" x="170" y="181" text-anchor="middle">what would fix it, and its cost</text><path class="d-ink" d="M170 192 V206" stroke-width="2" marker-end="url(#w5a3)"/><rect class="d-lup" x="40" y="210" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="231" text-anchor="middle" font-weight="bold">The next step</text><text class="s" x="170" y="249" text-anchor="middle">who decides or acts, and by when</text></svg>', alt:"Four boxes in a column, joined by arrows: The problem (what is wrong, with a fact or number); The cause (why it happens, if you know); The solution (what would fix it, and its cost); The next step (who decides or acts, and by when).", cap:"A problem–solution shape for a request or proposal."},
    ]},
    {h:"Priya’s email", body:[
      "In Priya’s apartment building, packages keep going missing. Her first draft to the residents’ group told the story of her own lost package, with how angry she felt. Her second draft used the pattern, with her request in the first line:",
      {ex:"Subject: Vote on May 12: fix the front door and add package boxes?\n\nHi all,\n\nI’d like us to vote at the May 12 meeting on two changes to stop package theft.\n\n**The problem:** at least 12 packages have gone missing from the lobby since March.\n**The likely cause:** the front door often doesn’t close by itself, so anyone can walk in.\n**The solution:** a new door closer (about $150) and four locking package boxes (about $400).\n**Next step:** please read the two quotes (attached) before the meeting.\n\nThanks,\nPriya", label:"A problem–solution email"},
    ]},
    {h:"Cause and effect", body:[
      "The **[[cause-effect-pattern|cause-and-effect pattern]]** explains why something happened, or what a change will do. You can start with the effect the reader cares about (“The bus now takes 20 minutes longer”), then give the causes. Be careful with causes. If there are several, say so. If you are not sure, write “one likely reason” instead of “the reason.” Priya wrote “the likely cause,” because she didn’t see the thefts herself."
    ]},
    {h:"Comparing options", body:[
      "When readers must choose, compare the options on the same points. There are two ways to do it in prose:",
      {list:["**[[block-comparison|Block comparison]]:** everything about option A, then everything about option B. It is easy to write, but the reader must remember A while reading B.","**[[point-by-point-comparison|Point-by-point comparison]]:** price for both, then size for both, then location for both. It is easier for the reader to weigh."]},
      "When you compare more than two options, or more than three points, a table is often clearest. The Federal Plain Language Guidelines say: “Use tables to make complex material easier to understand” (Section III.d.3).",
      "Sione is helping his family choose a hall for his grandmother’s 80th birthday. He puts his recommendation first, then the table:",
      {ex:"I suggest the Riverside Hall: it is the only one with a kitchen and step-free entry, and it fits everyone.", label:"The recommendation first"},
      {table:[["","Riverside Hall","Oak Street Center"],["Price for an evening","$240","$180"],["Fits","90 people","60 people"],["Kitchen","Yes","No"],["Step-free entry","Yes","No (three steps)"]]},
      "The table lets the family check his reasons in a few seconds. Notice that the cheaper hall is not hidden. A fair comparison shows the points against your choice too."
    ]},
    {h:"Choose a pattern", body:[
      {h:"Your turn 2"},
      "Use paper or notes. For each brief, choose the main pattern for the middle: time order, problem and solution, cause and effect, or comparison.",
      {ol:["You ask your manager for a second computer screen, because you often switch between two large files.","You explain to new members how to sign up for the shared car and book their first trip.","You help your family choose between two phone plans.","A café owner explains to customers why prices go up next month: coffee beans cost more, and so does rent."]},
      "Then choose one brief and write a three-line scratch outline for it. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Brief","Main pattern"],["1. A second screen","Problem and solution"],["2. Signing up for the shared car","Time order"],["3. Two phone plans","Comparison"],["4. Higher café prices","Cause and effect"]]},
      {ex:"Request: Could I have a second screen? It costs about $150.\nProblem: I switch between two large files many times an hour, and I lose my place.\nSolution and next step: a second screen would show both files at once. I can send three options by Friday.", label:"A model scratch outline for brief 1"},
      "Notice that the outline still puts the request first, then the problem. The pattern shapes the middle; the opening still gives the point. If you chose “cause and effect” for brief 1, that can work too: the cause (two files) and its effect (lost time). The problem–solution pattern fits better because you want a decision."
    ]},
    {h:"Lists: when they help", body:[
      {lead:"A list helps when items are separate, parallel and easy to scan. It hurts when the links between ideas matter."},
      "The Federal Plain Language Guidelines advise “Use lists” (Section III.d.2), and *Technical Writing Essentials* (section 3.2) explains how. Use a **[[numbered-list|numbered list]]** when the order matters or when you will refer to the items by number. Use a **[[bulleted-list|bulleted list]]** when the order doesn’t matter.",
      {table:[["A list helps","A paragraph is better"],["Steps the reader follows","An argument where each reason builds on the last"],["Things to bring, buy or check","A story"],["Options or features the reader compares","Ideas linked by because, but or so"]]},
    ]},
    {h:"Four habits for lists", body:[
      "Four habits make a list easy to read:",
      {list:["**A lead-in.** Start with a [[list-lead-in|lead-in]]: a short sentence or phrase that says what the list is. It often ends with a colon.","**Parallel items.** Give every item the same grammatical form: all verbs, or all nouns. This is [[parallel-structure|parallel structure]].","**Short items.** One idea per item. If an item needs three sentences, it may belong in a paragraph.","**The same punctuation.** Either all full sentences with periods, or all short phrases with no periods."]},
    ]},
    {h:"A list, before and after", body:[
      {ex:"What to bring:\n• Your ID card\n• Water bottle\n• You should wear comfortable shoes\n• Lunch is provided.", label:"Before: a list that doesn’t match"},
      {ex:"Please bring:\n• your ID card\n• a water bottle\n• comfortable shoes\n\nWe provide lunch.", label:"After: parallel items, and one sentence"},
      "In the first list, the items change form: a noun, a sentence, a statement about lunch. The rewrite keeps only the things to bring, all as nouns, and moves lunch out of the list. Lunch isn’t something to bring, so it doesn’t belong there.",
      {warn:"Don’t turn everything into bullets. A page of bullets loses the *because* and *so* that show how ideas connect. Keep reasons and arguments in sentences."}
    ]},
    {h:"Turn a paragraph into a list", body:[
      {h:"Your turn 3"},
      "Rewrite this paragraph from a course email as a short sentence plus a list. Decide what belongs in the list and what doesn’t. Use paper or notes.",
      {ex:"For the first-aid course, you will need to bring a pen, and also it would be good to have a notebook. Lunch is not provided, so please bring your own lunch, and water. The course starts at 9 a.m. and finishes at 4 p.m. on both days. Wear clothes you can kneel in, because we practice on the floor.", label:"The paragraph"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"The course runs from 9 a.m. to 4 p.m. on both days.\n\nPlease bring:\n• a pen and a notebook\n• your own lunch and water\n• clothes you can kneel in (we practice on the floor)", label:"A model"},
      {list:["**The times are a sentence, not a list item.** They are not something to bring.","**The lead-in “Please bring:”** tells the reader what the list is, so each item can be short.","**Every item is a noun phrase**, so the list is parallel.","**The reason (“we practice on the floor”) stays**, in parentheses after its item. Short reasons help people follow a request."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Mixing patterns, so the reader can’t guess what comes next","Choose one main pattern for the middle"],["Putting a condition after the action (“Press Reset if the light is red”)","Condition first: “If the light is red, press Reset”"],["Two or three actions in one step","One action per step"],["Comparing options on different points","Compare every option on the same points"],["A list with no lead-in, or with items in different forms","A lead-in, and parallel items"],["Turning an argument into bullets","Keep reasons linked in sentences"]]}
    ]},
    {h:"Key words", body:[{terms:["chronological-pattern","problem-solution-pattern","cause-effect-pattern","block-comparison"]}]},
    {h:"More key words", body:[{terms:["point-by-point-comparison","numbered-list","bulleted-list","list-lead-in","parallel-structure"]}]}
   ],
   try:[
    {id:"w1u5-l3-x1", after:1, type:"match", q:"Match each piece of writing with the pattern that fits its middle best.", pairs:[
      ["How to set up a new printer","Time order","The reader does steps in a fixed order."],
      ["A request to fix a broken door","Problem and solution","You show what is wrong and what would fix it."],
      ["Why a bus route now takes longer","Cause and effect","You explain what led to the change."],
      ["Choosing between two gyms","Comparison","The reader weighs options on the same points."]]},
    {id:"w1u5-l3-x2", after:2, type:"mcq", q:"Which step is written best for a reader who follows it while holding a router?", options:[
      {t:"Press and hold Reset for 10 seconds if the light is red.", why:"The condition comes last. The reader may press Reset before reading it."},
      {t:"If the light is red, press and hold Reset for 10 seconds.", ok:true, why:"The condition comes first, and there is one clear action with a verb."},
      {t:"The Reset button can be pressed when the light is red, for 10 seconds.", why:"It doesn’t start with a verb, and it is unclear what to do for 10 seconds."},
      {t:"Check the light, press Reset, and wait for the router to restart.", why:"It puts three actions in one step and gives no condition, so the reader may reset the router when there is no problem."}]},
    {id:"w1u5-l3-x3", after:2, type:"order", q:"Put these instructions for joining an online meeting in time order.", items:[
      {t:"Open the email invitation.", why:"The link is in the invitation, so this comes first."},
      {t:"Tap the meeting link.", why:"The link opens the meeting app or page."},
      {t:"Type your name and tap Join.", why:"You join once the meeting page is open."},
      {t:"Wait for the host to let you in.", why:"This happens only after you tap Join."}]},
    {id:"w1u5-l3-x4", after:6, type:"mcq", q:"Priya’s email uses the problem–solution pattern. Why does her request still go in the first line?", options:[
      {t:"Because the pattern always starts with the solution", why:"The pattern starts with the problem. The request comes before the pattern."},
      {t:"Because the opening gives the point, and the pattern shapes the middle", ok:true, why:"Busy readers learn at once what she wants; the middle then explains why."},
      {t:"Because a request is too long to put at the end", why:"Length isn’t the reason. Position is about what readers need first."},
      {t:"Because residents’ groups only read subject lines", why:"Some readers will read more. The point first helps everyone, including those who read all of it."}]},
    {id:"w1u5-l3-x5", after:8, type:"sort", q:"Is each description about **block** or **point-by-point** comparison?", buckets:["Block","Point by point"], items:[
      {t:"Everything about Hall A, then everything about Hall B", b:0, why:"Each option is one block."},
      {t:"The price of both halls, then the size of both halls", b:1, why:"Each point covers both options."},
      {t:"The reader must remember option A while reading option B", b:0, why:"The details of A come long before the details of B."},
      {t:"Easier for the reader to weigh the options on each point", b:1, why:"The two options are side by side on every point."},
      {t:"A table with one row per point does this", b:1, why:"A table puts every option next to each other on each point."}]},
    {id:"w1u5-l3-x6", after:13, type:"mcq", q:"Which list is parallel?", options:[
      {t:"Before you leave: • lock the door • the lights • windows should be closed", why:"The items are a verb phrase, a noun and a sentence, which are three different forms."},
      {t:"Before you leave: • lock the door • turn off the lights • close the windows", ok:true, why:"Every item starts with a verb, in the same form."},
      {t:"Before you leave: • locking the door • turn off the lights • the windows closed", why:"“Locking,” “turn” and “the windows” are three different forms."},
      {t:"Before you leave: • door locked • turn off the lights • you should close the windows", why:"The forms change from item to item."}]},
    {id:"w1u5-l3-x7", after:13, type:"sort", q:"Does each piece of content work better as a **list** or as a **paragraph**?", buckets:["List","Paragraph"], items:[
      {t:"Steps to set up a new phone", b:0, why:"The reader follows steps in order."},
      {t:"Things to pack for a weekend camping trip", b:0, why:"They are separate items that the reader checks off."},
      {t:"Why you changed your mind about a decision", b:1, why:"The reasons depend on each other; the links matter."},
      {t:"How two neighbors became friends", b:1, why:"A story needs sentences."},
      {t:"Three dates and rooms for a training", b:0, why:"They are separate, parallel items that readers scan."},
      {t:"An argument where each reason builds on the last", b:1, why:"Bullets would lose the “because” and “so” between the reasons."}]},
    {id:"w1u5-l3-x8", after:13, type:"spot", q:"Tap the items that don’t fit this list.", ask:"doesn’t fit the list", parts:[
      "Before the course, please:",
      " ",
      {t:"• bring a pen", flag:false, why:"It is a verb phrase about what to do, so it fits."},
      " ",
      {t:"• bring water", flag:false, why:"It has the same form as the other items."},
      " ",
      {t:"• lunch", flag:true, why:"It is a noun alone, while the other items start with a verb. It also doesn’t say whether to bring lunch or whether lunch is provided."},
      " ",
      {t:"• wear closed shoes", flag:false, why:"It is a verb phrase, so it fits."},
      " ",
      {t:"• parking is behind the hall", flag:true, why:"This is information, not something to do before the course. Put it in a sentence."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Write real instructions", how:["Choose something you often explain to people: how to use a shared printer, how to get to your home from the bus stop, how to make a dish.","Write it as a “You need” line and numbered steps, one action per step, each starting with a verb.","Give it to someone and watch them use it, or ask them where they got stuck."]},
      {t:"A real comparison", how:["Next time you or your family must choose between options (two phone plans, two dates, two products), put them in a small table on the same points.","Write your recommendation in one sentence above the table."]},
      {t:"Reflect", how:["Which pattern do you use most in your own writing?","Where did a list help, and where did it lose the links between ideas?"]}
     ],
     proof:"Cold brew instructions in time order in the Writing Lab, patterns chosen for four briefs with one scratch outline, a paragraph turned into a list, and one real set of instructions."},
   read:[
    {book:"twe2", where:"Section 3.2 “Headings and Lists”", note:"The part on lists: when to use numbered and bulleted lists, and how to make them parallel."},
    {book:"wfs", where:"Chapter 9, Section 9.3 “Organizing Your Writing”", note:"Time order, order of importance and spatial order, with examples and transition words."}
   ]
  },
  /* ===================== LESSON 4 · Headings and sections ===================== */
  {id:"w1u5-l4", title:"Headings and sections", minutes:55,
   hook:{q:"A reader is scanning a city website on a phone. Which heading helps them most?", options:["Overview","How to pay your water bill online","A few words about billing"], answer:1,
     reveal:"**“How to pay your water bill online.”** It tells the reader what the section says before they read it, and its first words carry the meaning. “Overview” could be above anything. “A few words about billing” starts with words that say nothing. This lesson is about headings that tell, and sections short enough to use."},
   goals:["Explain how headings help readers who scan","Write question and statement headings, with the meaning in the first words","Use heading levels to show the structure of a document","Split long sections and merge tiny ones"],
   learn:[
    {h:"Why headings help", body:[
      {lead:"Headings let a reader see the whole structure at a glance and jump to the part they need."},
      "The Federal Plain Language Guidelines put it in four words: “Use lots of useful headings” (Section II.c). Headings help in three ways:",
      {list:["**They help readers who scan.** Eye-tracking studies by the Nielsen Norman Group describe a **[[layer-cake-pattern|layer-cake pattern]]**: the eyes jump from heading to heading and read the text only in the parts that matter to them. This works only when the headings say something.","**They help readers come back.** People return to instructions, policies and reports to find one detail. Headings are the signs on the road.","**They help people who use screen readers.** Screen readers can jump from heading to heading, but only when the headings are made as real headings, not just bold text."]},
      {warn:"**A myth:** “Headings are only for long documents.” A long email with three parts can use three short bold labels, such as **What changes**, **What you need to do** and **Who to ask**. Readers find their part in seconds."}
    ]},
    {h:"Headings that tell", body:[
      "There are three common kinds of heading:",
      {table:[["Kind","Example"],["[[question-heading|Question heading]]","How do I apply?"],["[[statement-heading|Statement heading]]","Apply by May 30"],["[[topic-heading|Topic heading]]","Applications"]]},
      "The Federal Plain Language Guidelines describe these three kinds. They call question headings the most useful, when you know what readers will ask, and statement headings the next best. Topic headings can be too vague. Question headings work well when readers come with questions, as on help pages. Statement headings work well when you want to give the main point of each section in the heading itself.",
      "Topic headings are not always wrong. Short, familiar labels such as “Opening hours” or “Prices” are clear, because readers search for those exact words. Empty labels such as “Introduction,” “Information,” “General” and “Other” are the problem.",
    ]},
    {h:"Put the meaning in the first words", body:[
      "Readers who scan often see only the first words of a heading or link. In a 2009 test by Jakob Nielsen, 80 users saw 20 links cut to their first 11 characters. The link that started “Gift Cards” was understood by 85% of them; the one that started “Introducing…” by none. Nielsen’s advice: put the words that carry the meaning first. This is called **[[front-loading]]**.",
      {table:[["Weak","Better"],["Information about the costs of membership","Membership costs: $30 a year"],["Things to know before your visit","Before your visit: parking and tickets"],["Introduction","What the garden is for"],["A note on safety","Safety: stay on the marked paths"]]}
    ]},
    {h:"Levels: a heading map", body:[
      "Long documents need more than one **[[heading-level|level]]** of heading. The title is level 1. Main sections are level 2. Parts inside a section are level 3. Together, the headings make a **heading map** of the document.",
      {fig:'<svg viewBox="0 0 340 264"><rect class="d-lup" x="8" y="6" width="200" height="36" rx="6" stroke-width="2"/><text x="20" y="29" font-weight="bold">Night buses</text><text class="s" x="332" y="29" text-anchor="end">level 1</text><path class="d-soft" d="M24 42 V230 M24 66 H44 M24 106 H44 M24 230 H44 M60 130 V196 M60 156 H80 M60 196 H80" stroke-width="2"/><rect class="d-panel" x="44" y="50" width="200" height="32" rx="6" stroke-width="2"/><text x="56" y="71">Where the buses go</text><text class="s" x="332" y="71" text-anchor="end">level 2</text><rect class="d-panel" x="44" y="90" width="200" height="32" rx="6" stroke-width="2"/><text x="56" y="111">Tickets and prices</text><text class="s" x="332" y="111" text-anchor="end">level 2</text><rect class="d-sage" x="80" y="140" width="176" height="32" rx="6" stroke-width="2"/><text x="92" y="161">Pay by phone</text><text class="s" x="332" y="161" text-anchor="end">level 3</text><rect class="d-sage" x="80" y="180" width="176" height="32" rx="6" stroke-width="2"/><text x="92" y="201">Pay with cash</text><text class="s" x="332" y="201" text-anchor="end">level 3</text><rect class="d-panel" x="44" y="214" width="200" height="32" rx="6" stroke-width="2"/><text x="56" y="235">Staying safe at night</text><text class="s" x="332" y="235" text-anchor="end">level 2</text><text class="s" x="170" y="260" text-anchor="middle">Read only the headings: is it a summary?</text></svg>', alt:"A heading map drawn as a tree. Level 1: Night buses. Under it, three level 2 headings: Where the buses go; Tickets and prices; Staying safe at night. Under Tickets and prices, two level 3 headings: Pay by phone; Pay with cash. A note at the bottom: Read only the headings: is it a summary?", cap:"A heading map for a guide to night buses."},
      "A few rules keep the map clear:",
      {list:["**Don’t skip a level.** A level 3 heading goes inside a level 2 section, not straight under the title.","**Headings at one level do the same kind of job**, and they often share a form: all questions, or all statements. This is [[parallel-structure|parallel structure]] again.","**Use real heading styles.** In a word processor, use Heading 1, Heading 2 and so on, not bold text in a bigger size. Then the contents list, the navigation pane and screen readers all work. (In an email, short bold labels are fine. In a document, use heading styles.) See {{styles-headings}}.","**Not every paragraph needs a heading.** In a short text, a heading over every paragraph is clutter."]},
      "In the Writing Lab, a line that starts with # is a level 1 heading, ## is level 2 and ### is level 3. The **Outline** tool shows them as a heading map."
    ]},
    {h:"Add headings to an article", body:[
      {h:"Your turn 1"},
      "The lab opens a short article about four-day school weeks. It has a title, but no other headings.",
      {lab:"write", tool:"outline", task:"w1u5-l4-s1", start:"summary-source", textLabel:"Your brief", t:"Your turn 1: headings that tell",
       prompt:"Add a level 2 heading (##) above each of the four paragraphs of the article. Make each heading tell the reader what the paragraph says, with the meaning in the first words. Then read only the headings: do they work as a summary?",
       text:"**Headings that tell.**\n\nThe lab opens a short news article. Its readers are parents and teachers who want to know quickly what a four-day school week means.\n\nFirst, add a level 2 heading above each of the four paragraphs. Start the line with ## and a space.\nUse statement headings or question headings, and use the same kind for all four.\nPut the words that carry the meaning first.\nThen open the **Outline** tool and read only the heading map. Could a parent learn the main points from the headings alone?\n\nDon’t change the paragraphs themselves.",
       rubric:["Each of the four paragraphs has a level 2 heading","Each heading says what its paragraph says, not only its topic","All four headings are the same kind: all questions or all statements","The meaning is in the first few words of each heading","Read alone, the headings work as a short summary"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"# Small towns try four-day school weeks\n## Some rural districts now teach Monday to Thursday\n## Districts switch mainly to hire and keep teachers\n## Effects on learning are mixed\n## Families are divided", label:"A model heading map: statement headings"},
      {ex:"# Small towns try four-day school weeks\n## What is a four-day school week?\n## Why do districts switch?\n## Does learning suffer?\n## How do families feel?", label:"Another model: question headings"},
      {list:["**The statement headings give the main points.** A parent who reads only them learns the whole story in five lines.","**The question headings** are friendly and match what readers ask, but they don’t give the answers. They work well on help pages, where readers come with a question.","**Weak headings to avoid:** “Background,” “Reasons,” “Results,” “Families.” They name topics, but say nothing about them.","If your headings mixed questions and statements, choose one kind and change the others. (A label with a colon, such as “Learning: results are mixed,” counts as a statement.)"]}
    ]},
    {h:"Short sections", body:[
      "The Federal Plain Language Guidelines also say “Write short sections” (Section II.d). A long section with one heading hides its parts. Very short sections, one or two lines each, break the text into crumbs.",
      {list:["**Split a section** when it covers two or more topics, or when readers need only one part of it.","**Merge sections** when two short ones answer the same reader question.","**Keep paragraphs short too.** The UK government’s writing guidance says paragraphs should have no more than five sentences each. Unit 4 says more about paragraph length on screens and on paper."]},
      "The same guidelines advise “Address one person, not a group” (Section II.b). Write “you” for the reader, as if to one person. A section that talks to “all applicants” is harder to use than one that talks to “you.”",
    ]},
    {h:"Fatima’s club page", body:[
      "Fatima runs a small sports club. Its web page had one long section called “Membership.” She split it:",
      {ex:"## Membership\n(one long section: fees, how to join, the rules for members and how to cancel, all in four paragraphs)", label:"Before: one section, four topics"},
      {ex:"## Join the club: $30 a year\n## How to join\n## Club rules\n## How to cancel", label:"After: four sections, one topic each"},
      "Most visitors want only one of those four things. Now they find it in a second."
    ]},
    {h:"Fix weak headings", body:[
      {h:"Your turn 2"},
      "Use paper or notes. These are the headings on a community swimming pool’s web page. Rewrite each one so it tells the reader what the section says. If you think a heading is fine as it is, keep it and say why. If a heading should go, say what you would do instead.",
      {ol:["Introduction","Information","Things you should know about the costs of swimming","Hours","Rules","Miscellaneous"]},
      "Here is what the sections contain:",
      {list:["**1:** the pool is for everyone over 4; children under 8 swim with an adult.","**2:** how to book a lane online.","**3:** $4 a swim, or $30 a month.","**4:** the opening hours.","**5:** shower before you swim; caps for long hair.","**6:** lost and found, parking and the café."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Before","A model"],["Introduction","Who can swim: everyone over 4"],["Information","How to book a lane"],["Things you should know about the costs of swimming","Prices: $4 a swim, $30 a month"],["Hours","Opening hours (fine as it is)"],["Rules","Pool rules: showers and caps"],["Miscellaneous","Split into “Lost and found,” “Parking” and “The café”"]]},
      {list:["**“Introduction” and “Information”** could be above anything. The new headings name what the section is for.","**The prices heading** gives the facts themselves. Many readers need nothing more.","**“Opening hours”** is a short topic heading, and that is fine: it is exactly what readers look for.","**“Miscellaneous”** means “other things.” It is a sign that the section holds several topics. Split it, or move each part to where it belongs."]}
    ]},
    {h:"Map a real document", body:[
      {h:"Your turn 3"},
      "Choose a document you use, with at least five headings: a manual, a help page, a public website, a school or club handbook. Use something public, not private.",
      {ol:["On paper or in notes, copy its headings as a heading map. Indent each level a little more than the one above.","Mark any skipped levels.","Mark the headings that name only a topic and say nothing about it.","Read only the headings. Do they work as a summary? Write yes or no, and why.","Rewrite the weakest heading."]},
      "What people often find is at the start of the next part."
    ]},
    {h:"Common mistakes", body:[
      "**What people often find in Your turn 3.** Many real documents mix kinds of heading in one level: a question, then a topic, then a statement. Many use “Overview,” “General” or “Other.” Some web pages jump from a level 1 heading straight to level 3 because the writer chose the size they liked. And many manuals have headings named after parts of the product, while readers come with tasks (“How do I…?”). None of these is hard to fix once you see it.",
      {table:[["Mistake","Better"],["Empty headings: “Introduction,” “Information,” “Other”","Headings that say what the section says"],["Starting a heading with words that carry no meaning","Put the meaning in the first words"],["Mixing questions, statements and topics at one level","One kind of heading per level"],["Making headings with bold text only","Use real heading styles"],["One long section for many topics","One topic per section"],["A heading over every short paragraph","Use headings where readers need to find or skip parts"]]}
    ]},
    {h:"Key words", body:[{terms:["question-heading","statement-heading","topic-heading","front-loading","heading-level","layer-cake-pattern","heading-style"]}]}
   ],
   try:[
    {id:"w1u5-l4-x1", after:0, type:"mcq", q:"What does a reader do in the layer-cake pattern of scanning?", options:[
      {t:"Reads every word from top to bottom", why:"That is the commitment pattern, which is less common."},
      {t:"Reads two lines across the top, then down the left side", why:"That describes the F-pattern."},
      {t:"Jumps from heading to heading, and reads the text only where it matters", ok:true, why:"The headings are the layers; the reader stops at the ones they need."},
      {t:"Reads only the last paragraph", why:"That isn’t a pattern the research describes."}]},
    {id:"w1u5-l4-x2", after:1, type:"sort", q:"What kind of heading is each one?", buckets:["Question","Statement","Topic"], items:[
      {t:"How do I cancel my order?", b:0, why:"It asks the reader’s question."},
      {t:"Cancel within 14 days for a full refund", b:1, why:"It states the main point of the section."},
      {t:"Cancellations", b:2, why:"It names the topic only."},
      {t:"Who can use the study rooms?", b:0, why:"This is a question heading."},
      {t:"Study rooms are free for members", b:1, why:"This is a statement heading."},
      {t:"Study rooms", b:2, why:"This is a topic heading."}]},
    {id:"w1u5-l4-x3", after:2, type:"mcq", q:"Which heading puts the meaning in the first words?", options:[
      {t:"Some useful information about parking for visitors", why:"The first four words carry no meaning; “parking” comes late."},
      {t:"Visitor parking: free behind Building C", ok:true, why:"The first two words say what the section is about, and the rest gives the main fact."},
      {t:"A note for visitors who plan to come by car", why:"“A note for” tells the reader nothing; the topic comes late."},
      {t:"Here is what you should know about parking", why:"“Here is what you should know” is a warm-up."}]},
    {id:"w1u5-l4-x4", after:2, type:"mcq", q:"In Nielsen’s 2009 test, users saw links cut to their first 11 characters. What does the result suggest for headings?", options:[
      {t:"Headings should be no longer than 11 characters", why:"The test cut links to 11 characters to see what users understood from the start; it didn’t set a length rule."},
      {t:"Headings should start with a friendly word such as “Introducing”", why:"The link that started “Introducing…” was understood by no one."},
      {t:"Readers ignore headings, so they don’t matter", why:"The test showed that the first words of a heading or link carry a lot of meaning."},
      {t:"The words that carry the meaning should come first", ok:true, why:"“Gift Cards” was understood by 85% because its first words said what it was."}]},
    {id:"w1u5-l4-x5", after:3, type:"spot", q:"Tap the heading that breaks the rules for heading levels.", ask:"breaks a level rule", mono:true, parts:[
      {t:"# Night buses", flag:false, why:"This is the title, so it goes at level 1."},
      "\n",
      {t:"## Where the buses go", flag:false, why:"This is a main section, so it goes at level 2."},
      "\n",
      {t:"#### Bus stops near the station", flag:true, why:"It jumps from level 2 to level 4. It should be level 3 (###)."},
      "\n",
      {t:"## Tickets and prices", flag:false, why:"This is a main section, so it goes at level 2."},
      "\n",
      {t:"### Pay by phone", flag:false, why:"This is a part inside a level 2 section, so it goes at level 3."}]},
    {id:"w1u5-l4-x6", after:3, type:"mcq", q:"Dmitri makes his headings by typing them in bold, 16-point text. What is the main problem?", options:[
      {t:"Bold text is hard to read", why:"Bold is fine for short headings. The problem is what the software can’t see."},
      {t:"Software and screen readers can’t tell they are headings", ok:true, why:"Real heading styles mark the text as a heading at a level."},
      {t:"Headings should never be bigger than the body text, because size changes distract readers from the words", why:"Headings are usually bigger; that is fine."},
      {t:"Bold headings are not allowed in reports", why:"There is no such rule."}]},
    {id:"w1u5-l4-x7", after:7, type:"match", q:"Match each problem with a fix.", pairs:[
      ["A section covers fees, joining, rules and canceling","Split it into one section per topic","Readers who need one topic find it at once."],
      ["Two tiny sections answer the same question","Merge them","One section per reader question is enough."],
      ["A three-paragraph email has a heading over every paragraph","Remove the headings, or use short bold labels","Short texts don’t need full heading levels."],
      ["A heading says “Prices” but the section is about booking","Rewrite the heading to match the section","A heading must tell the truth about its section."]]},
    {id:"w1u5-l4-x8", after:7, type:"mcq", q:"Which section of a library’s web page should be split?", options:[
      {t:"“Opening hours”: the hours for each day of the week, and holiday closures", why:"It is one topic that readers look for, so it can stay as it is."},
      {t:"“Using the library”: borrowing, printing, rooms and fines", ok:true, why:"It puts four topics under one heading. Most readers need only one of them, so give each its own section."},
      {t:"“Book a study room”: three short steps, with a link to the booking form", why:"It is one task in one section, and the steps belong together."},
      {t:"“Printing”: the price of a page in black and white, and in color", why:"It is one topic. Two prices are not two topics."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Add headings to a real document", how:["Choose a document you are writing or keep updating: a guide for a club, notes for a coworker, a house manual for guests.","Add headings that tell, with the meaning first. Use your app’s heading styles.","Open the navigation pane or contents list, if your app has one, and read the heading map."]},
      {t:"Bold labels in a long email", how:["Next time you write an email with more than one part, start each part with a short bold label, such as **What changes** or **What I need from you**."]},
      {t:"Reflect", how:["Did the headings change the order of your document?","Which kind of heading suited your readers: questions, statements or topics?"]}
     ],
     proof:"Headings added to an article in the Writing Lab, six fixed headings for the pool page, a heading map of one real document, and one document or email of your own with headings."},
   read:[
    {book:"fplg", where:"Section II.c “Use lots of useful headings” and Section II.d “Write short sections”", note:"With before-and-after examples of question, statement and topic headings."},
    {book:"twe2", where:"Section 3.2 “Headings and Lists”", note:"The part on headings: levels, wording and formatting."}
   ],
   sources:[
    {t:"Jakob Nielsen, “First 2 Words: A Signal for the Scanning Eye” (Nielsen Norman Group, 2009)", url:"https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/"},
    {t:"Writing to GOV.UK standards: Use clear language (Open Government Licence v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"}
   ]
  },
  /* ===================== LESSON 5 · Endings, and the whole shape ===================== */
  {id:"w1u5-l5", title:"Endings, and the whole shape", minutes:65,
   hook:{q:"A long email about a project ends: “Let me know your thoughts.” What is it missing?", options:["A summary of everything the email said","A clear next step: who does what, by when","A warmer sign-off"], answer:1,
     reveal:"**A clear next step.** “Let me know your thoughts” doesn’t say what kind of thoughts, about what, or by when. Many readers will do nothing. An ending such as “Could you tell me by Friday whether option A or B works for your team?” gets an answer. A summary helps only in long documents, and a friendly sign-off is nice but doesn’t replace the next step."},
   goals:["End each kind of writing in a way that fits it","Avoid endings that repeat, wander or apologize","Check the whole shape of a piece with a short checklist","Rewrite the starting page and compare it with your first version"],
   learn:[
    {h:"What an ending does", body:[
      {lead:"An ending answers the reader’s last question: what happens now?"},
      "The answer depends on the kind of writing:",
      {table:[["Kind of writing","A good ending"],["Email or request","The next step: who does what, by when"],["Report or proposal","The recommendation and the decision needed"],["Instructions","What success looks like, and what to do if it fails"],["Notice","Who to ask, and how"],["Web page","The next action, such as a link or a button"],["Personal essay","A thought or an image that stays with the reader"],["Story","A moment of change, not a moral spelled out"]]},
      "For practical writing, the ending is often a **call to action**: one clear thing for the reader to do. Name the action, the person and the time. “Please reply by Wednesday if you can come on Thursday” works better than “Please reply soon.”",
      "For an essay, one strong ending is an **[[echo-ending|echo ending]]**: it comes back to an image, a person or a question from the opening, now seen differently. The reader feels the piece close like a circle.",
      {warn:"**A myth:** “A conclusion must repeat the introduction.” Many school essay formats teach a restatement, and some teachers expect it. In most real writing, a full repeat wastes the reader’s time. A short summary helps at the end of a long report. A one-page email needs a next step, not a summary. *Writing for Success* (section 9.4) gives more ways to conclude an essay."}
    ]},
    {h:"Endings to avoid", body:[
      {table:[["Weak ending","Why it is weak","Better"],["In conclusion, as I said above, the meeting has moved to Thursday, it is in Room 3B, and please reply.","Repeats the whole email","Please reply by Wednesday if you can come on Thursday."],["Oh, and also, the budget report is due tomorrow.","A new topic at the end","Send it as its own message, or move it to the top."],["Let me know your thoughts.","Vague: what, and by when?","Could you tell me by Friday whether option A or B works for your team?"],["Sorry for the long email!","Apologizes instead of fixing","Cut the email, or drop the apology."],["And that day taught me that kindness matters most.","Spells out a moral the story already showed","End on the image, and trust the reader."]]},
      "A friendly closing line is not a weak ending. “Thanks, and have a good weekend” is fine after the next step. The problem is a closing line **instead of** the next step."
    ]},
    {h:"Fix three endings", body:[
      {h:"Your turn 1"},
      "Use paper or notes. Rewrite the end of each piece.",
      {ex:"A. An email to a painter. You want a price for painting two rooms, by May 10. The email ends: “Anyway, let me know what you think about all this.”\n\nB. A personal essay about learning to swim as an adult. It opens with “the cold blue tiles at the edge of the pool.” It ends: “In conclusion, learning to swim taught me that it is never too late to learn something new, and that we should all try new things.”\n\nC. Instructions for a coffee machine end after step 6, “Press Start.” There is nothing after it. (When the coffee is ready, a light turns green. A flashing red light means the water tank is empty.)", label:"Three endings to fix"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"A. “Could you send me a price for painting the two rooms by May 10? I’m home most afternoons if you want to see them first.”\n\nB. “Last week I stood on the cold blue tiles again. This time I didn’t wait at the edge.”\n\nC. “7. Wait for the light to turn green. Your coffee is ready.\nIf the light flashes red, fill the water tank and press Start again.”", label:"Models"},
      {list:["**A** names the action (send a price), the time (by May 10) and makes it easy (when to visit).","**B** is an echo ending. It returns to the tiles from the opening, and shows the change instead of stating a lesson.","**C** says what success looks like (a green light) and what to do if something goes wrong. Instructions that stop at the last button leave the reader unsure if it worked."]}
    ]},
    {h:"Check the whole shape", body:[
      {lead:"Before you send or publish, check the shape of the whole piece, not only the sentences."},
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="20" y="6" width="150" height="288" rx="8" stroke-width="2"/><rect class="d-inkf" x="34" y="20" width="110" height="10" rx="2"/><rect class="d-lup" x="34" y="38" width="122" height="26" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="34" y="78" width="80" height="7" rx="2"/><path class="d-soft" d="M34 94 H156 M34 104 H150 M34 114 H140" stroke-width="3"/><rect class="d-inkf" x="34" y="130" width="80" height="7" rx="2"/><path class="d-soft" d="M34 146 H156 M34 156 H148" stroke-width="3"/><circle class="d-inkf" cx="38" cy="168" r="2.5"/><circle class="d-inkf" cx="38" cy="178" r="2.5"/><path class="d-soft" d="M46 168 H120 M46 178 H112" stroke-width="3"/><rect class="d-inkf" x="34" y="194" width="80" height="7" rx="2"/><path class="d-soft" d="M34 210 H156 M34 220 H144 M34 230 H150" stroke-width="3"/><rect class="d-sage" x="34" y="246" width="122" height="34" rx="3" stroke-width="1.5"/><path class="d-ink" d="M176 25 H190 M176 51 H190 M176 82 H190 M176 263 H190" stroke-width="1.5"/><text x="196" y="29" font-weight="bold">Title</text><text x="196" y="47" font-weight="bold">Opening</text><text class="s" x="196" y="62">the point, first</text><text x="196" y="86" font-weight="bold">Headings</text><text class="s" x="196" y="102">tell, not only name</text><text class="s" x="196" y="140">One pattern</text><text class="s" x="196" y="156">for the middle;</text><text class="s" x="196" y="172">lists where</text><text class="s" x="196" y="188">items are separate</text><text class="s" x="196" y="214">Short sections,</text><text class="s" x="196" y="230">one topic each</text><text x="196" y="259" font-weight="bold">Ending</text><text class="s" x="196" y="275">the next step</text></svg>', alt:"A sketch of a page on the left, with labels on the right. Title. Opening: the point, first. Headings: tell, not only name. One pattern for the middle; lists where items are separate. Short sections, one topic each. Ending: the next step.", cap:"The shape of a clear practical text."},
    ]},
    {h:"Six checks and two tests", body:[
      {ol:["**Purpose:** can you say in one sentence who reads this and what for?","**Opening:** is the point in the title and the first two sentences?","**Middle:** does it follow one clear pattern? Are lists used only for separate, parallel items?","**Headings:** read only the headings. Do they work as a summary?","**Sections:** does each section cover one topic?","**Ending:** does it say what happens next?"]},
      "Two quick tests help. The **headings-only test**: read only the headings, top to bottom. The **first-lines test**: read only the first sentence of each section. If either reading gives you the main points in order, the structure works. The Writing Lab’s **Outline** tool shows both: the heading map, and the first sentence of each paragraph.",
      "For a story, an essay or a poem, the checklist is different. Units 12 to 14 look at the shapes of creative writing."
    ]},
    {h:"Your final page", body:[
      "Now rewrite the community garden page again, using everything from this unit. The lab can show your starting version beside the new one: tap the **⇄ Before and after** button at the top of the task. Try not to look at it until you finish.",
      {h:"Your turn 2"},
      {lab:"write", tool:"outline", task:"w1u5-l1-s0-after", start:"webpage-wall", words:[150,330], textLabel:"Your brief", t:"Final task: a page for new visitors",
       prompt:"Rewrite the community garden page again. Write a purpose first, put the point at the top, add headings that tell, use lists where items are separate, and end with the next step. Keep every fact. When you finish, tap ⇄ Before and after to compare with your starting page.",
       text:"**Final task: a page for new visitors.**\n\nThe lab opens the welcome page of the Maple Lane Community Garden again. It is one long block of text. Many visitors open it on a phone, and most of them want to know one thing: how to join.\n\n**Your job:** rewrite the page so a new visitor can find what they need quickly. Keep every fact. Don’t add new facts, and don’t drop any.\n\n**This time:**\nFirst, write a purpose statement for yourself on paper, so it doesn’t become part of the page.\nThen put the point at the top: what the garden is and who is welcome.\nNext, add a level 2 heading (##) for each part, with the meaning in the first words.\nUse a numbered list for the steps to join.\nFinally, end with the next step for a new visitor.",
       rubric:["Every fact from the original page is still there, and I added none","The first two sentences say what the garden is and who is welcome","The steps to join are a numbered list","Each heading tells what its section says","The headings alone work as a summary of the page","The page ends with a clear next step"]},
      "A model page is at the start of the next part."
    ]},
    {h:"A model page", body:[
      {ex:"# Maple Lane Community Garden\n\nA volunteer-run garden at the corner of Maple Lane and Fourth Avenue, where vegetables, herbs and flowers now grow on an old parking lot. New members of every age and skill level are welcome, whether you have never planted a seed or have been gardening for years.\n\n## How to join\n\n1. Get a form. Pick one up at the garden shed on a Saturday morning, or ask for one by email.\n2. Come to a welcome session: the first Saturday of every month, at 10 a.m. It lasts about an hour.\n\n## Plots: a small yearly fee, or free if you can’t pay\n\nThe fee covers water and tools. A few plots are free for people who can’t pay. Please ask.", label:"A model page (top)"},
      {ex:"## What members do\n\nMembers help with shared jobs, such as weeding the paths and turning the compost, for two hours each month. We also hold workdays every second Sunday.\n\n## Free workshops, open to everyone\n\nLearn about composting, saving seeds and growing food in small spaces. You don’t need to be a member.\n\n## Opening hours and dogs\n\nOpen every day from 7 a.m. until dusk, March to November. Dogs are welcome on a leash, on the paths only.\n\n**Next step:** pick up a form at the garden shed, then come to a welcome session on the first Saturday of the month at 10 a.m.", label:"A model page (continued)"}
    ]},
    {h:"Why the model works", body:[
      {list:["**The opening** says what the garden is and who is welcome, in two sentences.","**“How to join” is the first section**, because it is what most visitors came for. Its two steps are numbered.","**The headings tell.** Read alone, they summarize the page: how to join, the fee, members’ jobs, workshops, hours.","**Every fact is still there**: the location, the old parking lot, the fee and free plots, the two hours a month, the workdays, the workshops, the hours, the dogs.","**The ending** is one clear next step for a new visitor.","Your page may be quite different and still work well. Check it against the rubric, not against this model."]}
    ]},
    {h:"Compare your two pages", body:[
      {h:"Your turn 3"},
      "Open your final page in the lab and tap **⇄ Before and after** at the top of the task. **Both texts** shows your starting page and your new page, with numbers for both. **Changes marked** shows each word you changed. Then answer on paper or in notes:",
      {ol:["What did you move? Write the two biggest moves.","What did you add: headings, lists, a next step?","What did you cut or join?","Read only the headings of the new page. Do they work as a summary?","If a visitor on a phone had ten seconds, which version would help them more? Why?"]},
      "What many people notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What many people notice in Your turn 3.**",
      {list:["The starting page often kept the original order, with small changes. The final page usually moves “how to join” near the top.","Headings and a numbered list make the final page look longer on the screen, even when it has the same number of words or fewer. It is still faster to use.","Some starting pages lost a fact, such as the free plots or the dogs. The final page’s rubric made people check every fact.","Many people find their first headings were topics (“Membership,” “Rules”), and their final headings tell (“How to join,” “What members do”)."]},
      "Whatever you found, you now have a way to plan, check and fix the shape of anything you write. Unit 6 goes on to revising and editing, where you use the reverse outline again. Unit 11 uses headings and the inverted pyramid for writing on screens."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Ending with “Let me know your thoughts”","Ask for one action, from one person, by a date"],["Repeating the whole message at the end","End with the next step; summarize only long documents"],["Adding a new topic in the last line","Put it in its own message or section"],["Spelling out a moral at the end of a story","End on an image or a moment, and trust the reader"],["Checking only the sentences before sending","Check the shape too: headings only, then first lines only"]]}
    ]},
    {h:"Key words", body:[{terms:["echo-ending","purpose-statement","inverted-pyramid","front-loading"]}]}
   ],
   try:[
    {id:"w1u5-l5-x1", after:0, type:"match", q:"Match each kind of writing with a good ending.", pairs:[
      ["Instructions","What success looks like, and what to do if it fails","Readers need to know if it worked."],
      ["A request by email","Who does what, by when","A clear next step gets an answer."],
      ["A personal essay","An image from the opening, seen in a new way","An echo ending closes the circle."],
      ["A report to a committee","The recommendation and the decision needed","The committee must decide."]]},
    {id:"w1u5-l5-x2", after:0, type:"mcq", q:"Hana writes a one-page email asking her team to choose a date for training. Which ending fits best?", options:[
      {t:"In conclusion, as I said, training is important, and there are three dates.", why:"This repeats the email and still doesn’t ask for anything clear."},
      {t:"Let me know what you think about the training.", why:"It is vague: it doesn’t say what kind of reply Hana wants, or by when."},
      {t:"I hope this email was not too long.", why:"It is an apology, not a next step."},
      {t:"Please choose a date in the poll by Thursday at 5 p.m.", ok:true, why:"It gives one action, a place to do it and a deadline."}]},
    {id:"w1u5-l5-x3", after:1, type:"spot", q:"Tap the weak parts in the end of this email to a coworker.", ask:"is a weak ending", parts:[
      {t:"Could you send me the final numbers by Tuesday noon?", flag:false, why:"This is a clear next step: it says what, who and when."},
      " ",
      {t:"Oh, and also, the office party is moving to Friday.", flag:true, why:"It adds a new topic at the end. It needs its own message, or its own line at the top."},
      " ",
      {t:"Sorry for the long email!", flag:true, why:"It is an apology instead of a fix. Cut the email, or drop the apology."},
      " ",
      {t:"Thanks, Ravi", flag:false, why:"A short, friendly sign-off is fine after the next step."}]},
    {id:"w1u5-l5-x4", after:1, type:"mcq", q:"An essay about a grandmother’s kitchen opens with the smell of cardamom in her old tin box. Which is an echo ending?", options:[
      {t:"Today the tin box is on my shelf. When I open it, the kitchen is there again.", ok:true, why:"It returns to the tin box from the opening, now seen years later."},
      {t:"In conclusion, my grandmother taught me that family is the most important thing.", why:"This states a moral and repeats nothing from the opening."},
      {t:"Cardamom is a spice from the ginger family, grown in several countries.", why:"It adds a new fact at the end instead of echoing the essay’s image."},
      {t:"I hope you enjoyed reading about my grandmother and her kitchen.", why:"This talks about the essay instead of ending it."}]},
    {id:"w1u5-l5-x5", after:5, type:"mcq", q:"Tomás reads only the headings of his guide: “Introduction,” “Details,” “Other information.” What does this headings-only test tell him?", options:[
      {t:"The guide is too short", why:"The test says nothing about length."},
      {t:"The guide needs more sections", why:"It may not; the problem is what the headings say."},
      {t:"The headings say nothing; rewrite them so they tell", ok:true, why:"If the headings alone don’t summarize the guide, they don’t help readers find their part."},
      {t:"The guide is fine, because it has headings, and any heading helps a reader more than none at all", why:"Headings that say nothing don’t pass the test."}]},
    {id:"w1u5-l5-x6", after:5, type:"mcq", q:"What does the first-lines test check?", options:[
      {t:"Whether the first sentence of each section, read alone, gives the main points in order", ok:true, why:"If the first lines carry the points, readers who skim still follow the piece."},
      {t:"Whether the first line of the piece is grammatically correct", why:"It is a check of structure, not grammar."},
      {t:"Whether every paragraph starts with a different word", why:"Variety of first words isn’t the point of the test."},
      {t:"Whether the first line is shorter than 10 words", why:"The test looks at what the first lines say, not their length."}]},
    {id:"w1u5-l5-x7", after:5, type:"sort", q:"Does each check belong to the **opening** or to the **ending** of a practical text?", buckets:["Opening","Ending"], items:[
      {t:"The point is in the title and the first two sentences", b:0, why:"The point comes first, at the top."},
      {t:"It says who does what, by when", b:1, why:"The next step closes a practical text."},
      {t:"No “I am writing to let you know” before the point", b:0, why:"Throat-clearing is a problem at the start."},
      {t:"No new topic in the last line", b:1, why:"A new topic at the end is an ending problem."},
      {t:"Instructions say what success looks like", b:1, why:"After the last step, the reader learns if it worked."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"End with a next step", how:["Look at the last three emails or messages you sent that asked for something.","For each, write the ending you would use now: one action, one person, one date.","Use that kind of ending in your next real request."]},
      {t:"Check a whole piece", how:["Choose one piece you are writing this week: a report, a guide, a post, a notice.","Run the six checks from this lesson: purpose, opening, middle, headings, sections, ending.","Do the headings-only test and the first-lines test. Fix one thing."]},
      {t:"Reflect", how:["What is the biggest change between your starting page and your final page?","Which part of structure do you want to practice more: planning, openings, patterns, headings or endings?"]}
     ],
     proof:"Three fixed endings, a final community garden page in the Writing Lab compared with your starting page, notes on what changed, and one real piece checked with the six-point checklist."},
   read:[
    {book:"wfs", where:"Chapter 9, Section 9.4 “Writing Introductory and Concluding Paragraphs”", note:"The part on conclusions: what they do, and what to avoid."},
    {book:"govukw", where:"Writing guidelines: “Create a clear structure for your content”", note:"The UK government’s guidance on structuring content for the people who use it."}
   ]
  }
  ],
  cpBank:[
    {id:"w1u5-cp01", lesson:"w1u5-l1", level:2, q:"Esi plans a notice for her apartment building’s book swap. What should she write before anything else?", options:[
      {t:"The title", why:"A title is easier to write last."},
      {t:"One sentence: who reads it, and what for", ok:true, why:"The purpose statement guides everything else."},
      {t:"A list of every book she will bring to the swap", why:"Details come after the purpose and the outline."},
      {t:"A thank-you to the readers", why:"That isn’t a planning step."}]},
    {id:"w1u5-cp02", lesson:"w1u5-l1", level:3, q:"A reverse outline of a report shows: ¶1 result, ¶2 result and a new idea about staffing, ¶3 recommendation. What does it suggest?", options:[
      {t:"The report is too short", why:"Length isn’t what the reverse outline shows here."},
      {t:"¶2 does two jobs; the recommendation is last", ok:true, why:"Split paragraph 2, and think about moving the recommendation to the top."},
      {t:"Paragraph 1 should be cut", why:"Results are needed; the problem is elsewhere."},
      {t:"Nothing: every paragraph has a job", why:"One paragraph has two jobs, and the main point is last."}]},
    {id:"w1u5-cp03", lesson:"w1u5-l1", level:1, q:"Which kind of outline suits a long proposal best?", options:[
      {t:"A sentence outline", ok:true, why:"Full sentences show whether each part makes a real claim."},
      {t:"No outline: proposals are too formal to plan", why:"Long, formal pieces benefit most from planning."},
      {t:"A list of single words", why:"That may be too thin for a long argument."},
      {t:"A reverse outline before drafting", why:"A reverse outline is made from a draft."}]},
    {id:"w1u5-cp04", lesson:"w1u5-l2", level:2, q:"Which first sentence follows the inverted pyramid for a news item about a market?", options:[
      {t:"Markets have been part of town life for centuries.", why:"This is background, not news."},
      {t:"Many people have been asking about the market.", why:"This is a warm-up with no facts."},
      {t:"The Saturday farmers’ market moves to Station Square from June 1.", ok:true, why:"It gives what, where and when in one sentence."},
      {t:"There is some news about the market this month.", why:"It says there is news without giving it."}]},
    {id:"w1u5-cp05", lesson:"w1u5-l2", level:1, q:"In Nielsen’s 1997 study, about what share of test users read a new web page word by word?", options:[
      {t:"16%", ok:true, why:"79% always scanned; 16% read word by word."},
      {t:"50%", why:"Far fewer read word by word."},
      {t:"79%", why:"79% always scanned."},
      {t:"95%", why:"Most users scanned instead."}]},
    {id:"w1u5-cp06", lesson:"w1u5-l2", level:2, q:"Why is “I am writing to inform you that” a weak opening?", options:[
      {t:"It is grammatically wrong", why:"The grammar is fine."},
      {t:"It is too informal", why:"It is quite formal; the problem is that it says nothing."},
      {t:"It is rude", why:"It isn’t rude, only empty."},
      {t:"It delays the point without adding anything", ok:true, why:"That is throat-clearing."}]},
    {id:"w1u5-cp07", lesson:"w1u5-l3", level:2, q:"Which pattern fits an email explaining why a train line will be slower for three months?", options:[
      {t:"Comparison", why:"Nothing is being compared."},
      {t:"Cause and effect", ok:true, why:"It explains what causes the change and what it means for riders."},
      {t:"Time order", why:"Some dates may help, but the main job is to explain why."},
      {t:"A bulleted list of feelings", why:"That isn’t a pattern for this job."}]},
    {id:"w1u5-cp08", lesson:"w1u5-l3", level:2, q:"What is a lead-in to a list?", options:[
      {t:"The first item in the list", why:"The lead-in comes before the items."},
      {t:"A short line before the list that says what it is", ok:true, why:"An example is “Please bring:”"},
      {t:"A number or a dot in front of each item in the list", why:"That is the list marker, not a lead-in."},
      {t:"The longest item in the list", why:"Length isn’t what a lead-in is."}]},
    {id:"w1u5-cp09", lesson:"w1u5-l4", level:2, q:"Which heading is front-loaded?", options:[
      {t:"Everything you need to know about returns", why:"The key word comes last."},
      {t:"A short guide to how returns work here", why:"“A short guide to” carries no meaning."},
      {t:"Some information for customers about returns", why:"The key word comes last."},
      {t:"Returns: free within 30 days", ok:true, why:"The key word is first, followed by the main fact."}]},
    {id:"w1u5-cp10", lesson:"w1u5-l4", level:3, q:"A clinic’s web page has the level 2 headings “Introduction,” “Information,” “Other.” Patients can’t find how to book. What is the best first step?", options:[
      {t:"Rewrite the headings to tell, such as “How to book”", ok:true, why:"Headings that tell let patients find their task at once."},
      {t:"Make the headings larger", why:"Bigger empty headings are still empty."},
      {t:"Add more text under “Information” so that every detail patients might need is there", why:"More text under an empty heading makes it harder to find things."},
      {t:"Remove all headings", why:"Patients would then have to read everything."}]},
    {id:"w1u5-cp11", lesson:"w1u5-l5", level:2, q:"Which ending fits instructions for resetting a password?", options:[
      {t:"I hope these steps were helpful.", why:"It is friendly, but it doesn’t say whether it worked."},
      {t:"You can now sign in. No email after 10 minutes? Check your spam folder.", ok:true, why:"It says what success looks like and what to do if it fails."},
      {t:"In conclusion, these were the steps for resetting a password.", why:"A repeat adds nothing."},
      {t:"Computer passwords have a long history, going back many decades before smartphones.", why:"Background at the end doesn’t help the reader."}]},
    {id:"w1u5-cp12", lesson:"w1u5-l5", level:3, q:"Laleh reads only the headings of her report and gets a clear summary. Then she reads only its last paragraph: a list of three new topics she “also wanted to mention.” What should she change?", options:[
      {t:"Nothing: the headings passed the test", why:"The headings are fine, but the ending wanders."},
      {t:"Add a fourth heading called “Other”", why:"An empty heading doesn’t fix a wandering ending."},
      {t:"Move or cut the new topics; end with the next step", ok:true, why:"An ending should close the piece, not open new topics."},
      {t:"Make the last paragraph longer", why:"Length doesn’t fix the problem."}]}
  ],
  codex:[
    {id:"writing-outlines", title:"Outlines and reverse outlines", aka:["outlining","scratch outline","sentence outline","reverse outline","purpose statement","planning a piece of writing"], tags:["writing","structure","planning"],
     summary:"How to plan the shape of a piece before you write, and check the shape after you write.",
     levels:{
      starter:["An **outline** is a plan of the main points of a piece of writing, in order. It helps you see the shape before you spend time on sentences. It is a working plan: you can change it when drafting shows you a better order.","Start with a **purpose statement**: one sentence, for you only, that says who will read the piece and what they should know or do at the end. Then note all your ideas, group the notes by the reader’s questions, and put the groups in the order the reader needs them. Cut what doesn’t serve the purpose.","A **reverse outline** checks the shape after you write. Write one line per paragraph: what it says and what it does. Then read only the lines.",{key:"Plan with an outline; check with a reverse outline."}],
      builder:["A **scratch outline** has a few words per point. It is quick to make, and it is enough for an email, a notice or a short post. A **sentence outline** gives each point as a full sentence that says what that part will claim or explain. It is slower, but it shows whether each part really has something to say, and each sentence can become a topic sentence. Use it for reports, proposals and essays.","For a reverse outline, number the paragraphs of a draft. For each, write what it **says** in ten words or fewer, and what it **does**: gives the main point, gives background, gives an example, answers a worry, asks for action. Then look for four common problems: the main point comes late; two paragraphs do the same job; one paragraph does two jobs; a part is missing.","Fix the shape before you polish sentences. There is no point improving a sentence you will later move or cut."],
      pro:["Formal outlines number levels with Roman numerals, capital letters and numbers (I, A, 1). Some teachers and style guides require this, and *Writing for Success* (section 8.2) shows topic and sentence outlines in that style. In most workplace writing, the levels and the order matter more than the numbering.","Not every writer plans first. Some find their ideas by drafting, then outline afterward. A reverse outline serves both kinds of writer: it shows the structure that is actually on the page, which is often different from the plan.","Two refinements make reverse outlines more useful. First, keep the “does” column in a small set of words (background, point, example, evidence, objection, request), so repeats stand out. Second, compare the reverse outline with the purpose statement: any line that doesn’t help the purpose is a candidate to cut or move. The same method works on someone else’s draft when you give feedback, because it describes the structure without judging the sentences."]},
     related:["point-first-openings","writing-patterns","headings-and-sections","revision-feedback","note-making"],
     read:[{book:"wfs", where:"Chapter 8, Section 8.2 “Outlining”"},{book:"wordcrw", where:"Part “Revising,” section “Reverse Outlining”"}],
     sources:[{t:"Writing for Success, 8.2 Outlining (University of Minnesota Libraries, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/writingforsuccess/"},{t:"The Word on College Reading and Writing: Reverse Outlining (Open Oregon, CC BY-NC 4.0)", url:"https://openoregon.pressbooks.pub/wrd/chapter/reverse-outlining/"}],
     checked:"2026-12"},
    {id:"point-first-openings", title:"Openings: the point first and the inverted pyramid", aka:["BLUF","bottom line up front","inverted pyramid","main point first","throat-clearing","how to start an email"], tags:["writing","structure","openings"],
     summary:"Why the first lines matter most, how to put the point first, and when another kind of opening fits better.",
     levels:{
      starter:["Most readers look at the first lines and decide whether to read on. In a 1997 study by Jakob Nielsen, 79% of test users always scanned a new web page, and only 16% read word by word. Busy readers of email and notices do the same.","So in practical writing, put the **point** (the one thing the reader must know or do) in the title or subject line and the first one or two sentences. Background and reasons come after. This is often called BLUF, “bottom line up front.”","Avoid **throat-clearing**: sentences such as “I am writing to let you know that…” that only warm up. A short greeting is fine; then give the point.",{key:"Put the point first and the reasons after it."}],
      builder:["News writers use the **inverted pyramid**: the main point (what, who, when, where) first, then important details (how, why, what it means), then background. A reader who stops early still has the most important part, and an editor can cut from the bottom. Nielsen’s 1997 article recommends it for web pages too.","Different kinds of writing open differently. An email opens with the request or the news; a report with the main finding or recommendation; instructions with what the reader will be able to do and what they need; a web page with what it is for and who it is for. A personal essay or a story can open with a scene or detail, and let the point come later.","A title or subject line should state the point, not only name a topic: “Office closed Tuesday: please work from home,” not “Office update.” Write it last, when you know the point."],
      pro:["The Federal Plain Language Guidelines (2011) give a sentence-level version: “Place the main idea before exceptions and conditions” (III.b.4). Nielsen Norman Group’s later work on scanning (Kara Pernice, 2017) found that the F-pattern appears mostly on pages with weak formatting. It recommends putting the most important points in the first two paragraphs.","Point-first is a strong default, not a law. In bad news, many writers give one short line of thanks or context first. In some workplaces and cultures, readers expect a greeting and some relationship talk before business, and a very blunt opening can seem cold. The warm-up should still be short, with the point in the first few lines.","A common myth says people don’t read online at all. The research describes scanning first and reading closely when the text matters; Pernice calls the second the commitment pattern. Another trap is the “surprising fact” opening: check it, because one exaggerated claim in the first line makes readers doubt the rest."]},
     related:["writing-outlines","headings-and-sections","endings-in-writing","spoken-updates","reading-paths-evidence"],
     read:[{book:"wfs", where:"Chapter 9, Section 9.4 “Writing Introductory and Concluding Paragraphs”"},{book:"fplg", where:"Section III.b.4 “Place the main idea before exceptions and conditions”"}],
     sources:[{t:"Jakob Nielsen, How Users Read on the Web (Nielsen Norman Group, 1997)", url:"https://www.nngroup.com/articles/how-users-read-on-the-web/"},{t:"Kara Pernice, F-Shaped Pattern of Reading on the Web (Nielsen Norman Group, 2017)", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"}],
     checked:"2026-12"},
    {id:"writing-patterns", title:"Patterns for the middle, and lists", aka:["organizational patterns in writing","time order","problem and solution","cause and effect","comparison","numbered list","bulleted list","when to use a list"], tags:["writing","structure","lists"],
     summary:"The common orders for the middle of a piece, how to write instructions and comparisons, and when a list helps.",
     levels:{
      starter:["A pattern is an order readers already know, so they can guess what comes next. Four cover most practical writing: **time order** (steps, events), **problem and solution** (requests, proposals), **cause and effect** (why something happened), and **comparison** (choosing between options).","Use a **numbered list** when order matters, as in steps. Use a **bulleted list** when it doesn’t, as in things to bring. Keep reasons and arguments in sentences: bullets lose the “because” and “so” between ideas.",{key:"Use one main pattern for the middle, and use lists only for separate, parallel items."}],
      builder:["**Instructions.** List what the reader needs before step 1. Put one action in each step, and start each step with a verb. Put a condition before the action (“If the light is red, press Reset”), and say what success looks like.","**Problem and solution.** Give the problem (with a fact or number), the cause if you know it, the solution and its cost, and the next step. The request itself still goes in the opening. **Cause and effect.** Start with the effect the reader cares about. If there are several causes, say so, and if you are not sure of a cause, say “one likely reason.”","**Comparison.** Compare every option on the same points. A point-by-point comparison is easier to weigh than a block comparison. With more than two options or three points, use a table (Federal Plain Language Guidelines, III.d.3). Put your recommendation first, and show the points against it too.","**Lists.** Give each list a lead-in, and make the items parallel (all verbs or all nouns). Keep one idea per item, and use the same punctuation for every item."],
      pro:["Long documents often use one pattern overall and others inside sections: a report may move from problem to solution, while its method section uses time order and its options section uses comparison. Signal words (first, as a result, in contrast) tell the reader which pattern is in use.","The Federal Plain Language Guidelines advise “Use lists” (III.d.2) and tables for complex material (III.d.3); *Technical Writing Essentials* (3.2) gives formatting advice for lists in workplace documents. Two practical limits: a very long list is hard to scan, so group it under small headings; and a list of full sentences can often be a short paragraph instead.","Fair comparison is part of structure. Leaving out the points against your choice may win the decision once, but readers who notice stop trusting your tables. The same patterns organize spoken talks; see the Codex entry on organizational patterns for talks."]},
     related:["writing-outlines","headings-and-sections","organizational-patterns","paragraph-structure"],
     read:[{book:"wfs", where:"Chapter 9, Section 9.3 “Organizing Your Writing”"},{book:"twe2", where:"Section 3.2 “Headings and Lists”"}],
     sources:[{t:"Federal Plain Language Guidelines (2011), III.d “Other aids to clarity” (copy kept by the Center for Plain Language)", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Technical Writing Essentials, expanded 2nd edition (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"}],
     checked:"2026-12"},
    {id:"headings-and-sections", title:"Headings and sections", aka:["writing headings","question headings","statement headings","heading levels","front-loading","short sections","scannable text"], tags:["writing","structure","headings"],
     summary:"How headings help readers who scan, how to write headings that tell, and how to use levels and short sections.",
     levels:{
      starter:["Headings let readers see the structure of a document and jump to the part they need. The Federal Plain Language Guidelines say: “Use lots of useful headings.”","A useful heading tells what its section says. “How to pay your water bill online” helps; “Overview” could be above anything. Put the words that carry the meaning first, because scanning readers often see only the first words. This is called front-loading.","A quick test: read only the headings. If they work as a summary, they are doing their job.",{key:"Headings should tell, not only name."}],
      builder:["Three kinds of heading are common: **question headings** (“How do I apply?”), **statement headings** (“Apply by May 30”) and **topic headings** (“Applications”). Question and statement headings usually help readers more. Short, familiar topic labels (“Opening hours,” “Prices”) are fine; empty ones (“Introduction,” “Information,” “Other”) are not.","Use **levels**: level 1 for the title, level 2 for main sections, level 3 for parts inside. Don’t skip a level, and keep headings at one level in the same form. In a word processor, use real heading styles, so the contents list, the navigation pane and screen readers work.","Keep **sections short**, with one topic each (Federal Plain Language Guidelines, II.d). Split a section that covers several topics; merge tiny sections that answer the same question. Even a long email can use two or three short bold labels."],
      pro:["Evidence for front-loading comes from Jakob Nielsen’s 2009 test: 80 users saw 20 links cut to their first 11 characters. The link starting “Gift Cards” was understood by 85%, and one starting “Introducing…” by none, and 35% of the links gave users no idea where they led. Nielsen Norman Group’s eye-tracking work also describes a layer-cake pattern, in which readers move from heading to heading, which works only when headings carry meaning.","Headings are also structure for machines. Screen-reader users often move by headings, and search engines and contents lists read heading levels. A heading made with bold text alone is invisible to all of them. On the web, a page normally has one level 1 heading.","Headings should be honest summaries. When a heading promises one thing and its section delivers another, readers stop trusting the headings. When the structure changes in revision, check the heading map again: headings written for an earlier draft often no longer fit."]},
     related:["point-first-openings","writing-patterns","styles-headings","reading-paths-evidence"],
     read:[{book:"fplg", where:"Section II.c “Use lots of useful headings” and II.d “Write short sections”"},{book:"twe2", where:"Section 3.2 “Headings and Lists”"}],
     sources:[{t:"Jakob Nielsen, First 2 Words: A Signal for the Scanning Eye (Nielsen Norman Group, 2009)", url:"https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/"},{t:"Writing to GOV.UK standards: Create a clear structure for your content (OGL v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/"}],
     checked:"2026-12"},
    {id:"endings-in-writing", title:"Endings, and checking the whole shape", aka:["how to end an email","conclusions","call to action","echo ending","structure checklist","headings-only test"], tags:["writing","structure","endings"],
     summary:"How to end different kinds of writing, which endings to avoid, and a short checklist for the shape of a whole piece.",
     levels:{
      starter:["An ending answers the reader’s last question: what happens now? In an email or request, that is the next step: who does what, by when. “Please reply by Wednesday noon so I can order lunch” works; “Let me know your thoughts” often gets nothing.","Avoid four weak endings: repeating the whole message, adding a new topic in the last line, apologizing (“Sorry for the long email!”) and a vague request. A friendly sign-off is fine after the next step.",{key:"End with what happens next."}],
      builder:["Endings depend on the kind of writing. A report ends with the recommendation and the decision needed; instructions with what success looks like and what to do if it fails; a notice with who to ask; a web page with the next action. A personal essay can use an **echo ending**, returning to an image from the opening; a story can end on a moment of change instead of a moral.","Before you send, check the whole shape. Can you state the purpose in one sentence? Is the point in the title and the first lines? Does the middle follow one pattern? Do the headings tell? Are the sections short? Does the ending give the next step? Two quick tests: read only the headings, then read only the first sentence of each section. Either reading should give the main points in order."],
      pro:["“A conclusion must repeat the introduction” is a school rule, not a general one. Some essay formats and some teachers expect a restatement, and in a long report a short summary helps a reader who has forgotten the start. In a one-page message, a repeat only delays the next step.","A strong call to action names one action, one person and one time, and makes the action easy (a link, a reply option, a time to visit). Several requests at the end compete with each other; if there are several, number them and say which matters most.","For creative writing the rules change: readers often value an ending that trusts them to draw the meaning. Spelling out the moral can flatten a story that already showed it. The shape check above is for practical writing; story and essay shapes need their own questions."]},
     related:["point-first-openings","writing-outlines","calls-to-action","speech-closings"],
     read:[{book:"wfs", where:"Chapter 9, Section 9.4 “Writing Introductory and Concluding Paragraphs”"},{book:"govukw", where:"Writing guidelines: “Create a clear structure for your content”"}],
     sources:[{t:"Writing for Success, 9.4 Writing Introductory and Concluding Paragraphs (University of Minnesota Libraries, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/writingforsuccess/"},{t:"Writing to GOV.UK standards: Create a clear structure for your content (OGL v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"purpose-statement", term:"Purpose statement", def:"One sentence, for the writer only, that says who will read a piece and what they should know, do or feel at the end. It decides what to include and what to cut.", codex:"writing-outlines"},
    {id:"writing-outline", term:"Outline (in writing)", def:"A plan of the main points of a piece of writing, in order. It can be a few words per point or a full sentence per point, and it can change as you draft.", codex:"writing-outlines"},
    {id:"scratch-outline", term:"Scratch outline", def:"A quick outline of a few words or a phrase per point, enough to plan an email, a notice or a short post.", codex:"writing-outlines"},
    {id:"sentence-outline", term:"Sentence outline", def:"An outline that gives each main point as a full sentence saying what that part will claim or explain. It suits reports, proposals and essays.", codex:"writing-outlines"},
    {id:"inverted-pyramid", term:"Inverted pyramid", def:"A shape for news and updates: the most important information first, then important details, then background. Readers can stop early, and editors can cut from the bottom.", codex:"point-first-openings"},
    {id:"throat-clearing", term:"Throat-clearing", def:"Opening sentences that only warm up, such as “I am writing to let you know that…” before the writer gets to the point.", codex:"point-first-openings"},
    {id:"numbered-list", term:"Numbered list", def:"A list with numbers, used when the order matters, as in steps, or when people will refer to items by number.", codex:"writing-patterns"},
    {id:"bulleted-list", term:"Bulleted list", def:"A list with a dot or other mark before each item, used when the order of the items doesn’t matter.", codex:"writing-patterns"},
    {id:"list-lead-in", term:"Lead-in (to a list)", def:"A short sentence or phrase before a list that says what the list is, such as “Please bring:”", codex:"writing-patterns"},
    {id:"point-by-point-comparison", term:"Point-by-point comparison", def:"Comparing options one point at a time: the price of each, then the size of each, and so on. A table is one form of it.", codex:"writing-patterns"},
    {id:"block-comparison", term:"Block comparison", def:"Comparing options one at a time: everything about the first option, then everything about the second.", codex:"writing-patterns"},
    {id:"question-heading", term:"Question heading", def:"A heading written as the reader’s question, such as “How do I apply?”", codex:"headings-and-sections"},
    {id:"statement-heading", term:"Statement heading", def:"A heading that states the main point of its section, such as “Apply by May 30.”", codex:"headings-and-sections"},
    {id:"topic-heading", term:"Topic heading", def:"A heading that names only the subject of a section, such as “Applications.” Short familiar ones are clear; empty ones such as “Information” are not.", codex:"headings-and-sections"},
    {id:"heading-level", term:"Heading level", def:"The rank of a heading in a document: level 1 for the title, level 2 for main sections, level 3 for parts inside a section.", codex:"headings-and-sections"},
    {id:"front-loading", term:"Front-loading", def:"Putting the words that carry the meaning at the start of a heading, link, sentence or list item, where scanning readers see them.", codex:"headings-and-sections"},
    {id:"echo-ending", term:"Echo ending", def:"An ending that comes back to an image, person or question from the opening, now seen in a new way.", codex:"endings-in-writing"}
  ],
  bank:[
    {id:"w1u5-q01", lesson:"w1u5-l1", level:1, q:"What is a purpose statement?", options:[
      {t:"The first sentence the reader sees at the top of an email or a page", why:"A purpose statement is for the writer; the reader usually never sees it."},
      {t:"A planning sentence naming the reader and the result", ok:true, why:"It names the reader and the result, and guides what to include."},
      {t:"A list of the main points in the order you will write them", why:"That is an outline."},
      {t:"The subject line of an email", why:"A subject line states the point for the reader; a purpose statement is a planning tool."}]},
    {id:"w1u5-q02", lesson:"w1u5-l1", level:1, q:"What is the main difference between a scratch outline and a sentence outline?", options:[
      {t:"A scratch outline is for fiction; a sentence outline is for reports", why:"Both are used for many kinds of writing."},
      {t:"A scratch outline must use Roman numerals", why:"Neither kind needs special numbering."},
      {t:"Scratch: a few words per point. Sentence: a full sentence per point", ok:true, why:"The full sentences show whether each part really says something."},
      {t:"A sentence outline is written after the draft", why:"That is a reverse outline."}]},
    {id:"w1u5-q03", lesson:"w1u5-l1", level:2, q:"Nadia’s notes for an email to new club members include: meeting time, where to park, what to bring, the club’s history since 1988, and who to ask at the door. Her purpose: “New members know when and where to come and what to bring.” Which note should she cut or move?", options:[
      {t:"The club’s history since 1988", ok:true, why:"It is true, but it doesn’t help new members come to the first meeting. It could go on the website."},
      {t:"The meeting time", why:"New members need it first."},
      {t:"Where to park", why:"This helps people arrive."},
      {t:"Who to ask at the door", why:"This helps new members on their first visit."}]},
    {id:"w1u5-q04", lesson:"w1u5-l1", level:3, q:"Jae-won makes a reverse outline of his four-paragraph proposal. The “does” column reads: background, background, example, request. What should he change first?", options:[
      {t:"Add a fifth paragraph of background, so that the request makes more sense to readers who don’t know the history", why:"More background pushes the request even later."},
      {t:"Cut the example, because examples make proposals too long", why:"Examples often help. The bigger problem is the order."},
      {t:"Rewrite every sentence to be shorter", why:"Shorter sentences help, but the shape problem would remain."},
      {t:"Move the request to the start and merge the two background paragraphs", ok:true, why:"The request is the point, so it goes first; two paragraphs doing one job can become one."}]},
    {id:"w1u5-q05", lesson:"w1u5-l1", level:2, q:"Which outline step comes right after writing a purpose statement, in the method from this lesson?", options:[
      {t:"Write the title", why:"The title is easier to write last, when you know the point."},
      {t:"Note all your ideas, in any order", ok:true, why:"First you collect everything; grouping and ordering come next."},
      {t:"Check the grammar", why:"Grammar comes much later, after the shape is set."},
      {t:"Choose the headings", why:"Headings come from the groups, which you don’t have yet."}]},
    {id:"w1u5-q06", lesson:"w1u5-l1", level:1, q:"When is a reverse outline made?", options:[
      {t:"Before you write anything", why:"That is an ordinary outline."},
      {t:"Only by a teacher", why:"Anyone can make one, of their own draft or someone else’s."},
      {t:"After you have a draft", ok:true, why:"It reads the structure off what you actually wrote."},
      {t:"Only for stories", why:"It works for any piece with several paragraphs."}]},
    {id:"w1u5-q07", lesson:"w1u5-l1", level:2, q:"Halfway through drafting a report from her outline, Leilani sees that point 4 should come before point 2. What should she do?", options:[
      {t:"Keep the outline order, because changing it wastes the outline", why:"An outline is a working plan; it is meant to change."},
      {t:"Start the outline again from the beginning", why:"She only needs to move one point."},
      {t:"Stop and write a sentence outline instead", why:"The kind of outline isn’t the problem."},
      {t:"Move point 4, and change the outline to match", ok:true, why:"Drafting often shows a better order. Change the plan."}]},
    {id:"w1u5-q08", lesson:"w1u5-l2", level:1, q:"What does BLUF stand for?", options:[
      {t:"Bottom line up front", ok:true, why:"Put the main point at the start of a message."},
      {t:"Background leads, unless faster", why:"This isn’t what the letters stand for."},
      {t:"Brief lines, useful facts", why:"This isn’t what the letters stand for."},
      {t:"Best layout for users first", why:"This isn’t what the letters stand for."}]},
    {id:"w1u5-q09", lesson:"w1u5-l2", level:1, q:"In the inverted pyramid, what goes at the top?", options:[
      {t:"Background and history", why:"Background goes at the bottom."},
      {t:"A question to interest the reader", why:"A question may open an essay, but the pyramid starts with the main point."},
      {t:"A summary of the whole piece at the end", why:"That isn’t the top."},
      {t:"The main point: what, who, when, where", ok:true, why:"The most important information comes first."}]},
    {id:"w1u5-q10", lesson:"w1u5-l2", level:2, q:"Which subject line states the point?", options:[
      {t:"Update about the training schedule for the spring term", why:"It names a topic but not what changed."},
      {t:"Training moved to May 9", ok:true, why:"The reader knows what changed from the subject line alone."},
      {t:"Important: please read", why:"It tells the reader nothing about the content."},
      {t:"A quick note from the training team about next month", why:"This is a warm-up, not the point."}]},
    {id:"w1u5-q11", lesson:"w1u5-l2", level:3, q:"Kofi’s notice starts with a paragraph about the building’s maintenance program. The second paragraph describes an inspection. The last sentence says the elevator will be off on Monday from 8 a.m. to noon. What is the best fix?", options:[
      {t:"Make the maintenance paragraph shorter", why:"Shorter background helps, but the news would still be last."},
      {t:"Add a sentence at the very start that tells residents the notice is important and that they should read all of it carefully", why:"Saying it is important is not the same as giving the news."},
      {t:"Put the elevator news in the title and first sentence; move the background to the end", ok:true, why:"That is the inverted pyramid: the point comes first and the background last."},
      {t:"Make the last sentence bold", why:"Bold helps readers see it, but many will stop before they reach it."}]},
    {id:"w1u5-q12", lesson:"w1u5-l2", level:2, q:"Which opening is throat-clearing?", options:[
      {t:"The library will close at 5 p.m. on Friday.", why:"This gives the news at once."},
      {t:"Could you check the totals in my budget by Friday?", why:"This is a direct request."},
      {t:"Hi Amir, I hope your week is going well and the move went smoothly.", why:"A short greeting is fine in many places."},
      {t:"I am writing to tell you about a change.", ok:true, why:"It says a message is coming without saying what it is."}]},
    {id:"w1u5-q13", lesson:"w1u5-l2", level:2, q:"Which kind of writing can usually open with a scene and let the point come later?", options:[
      {t:"A notice about a water shutoff", why:"Residents need the point first."},
      {t:"A personal essay", ok:true, why:"Essay readers come for the experience; a scene can pull them in."},
      {t:"An email asking for a quote", why:"The request should come first."},
      {t:"A report for a busy board", why:"The board needs the recommendation first."}]},
    {id:"w1u5-q14", lesson:"w1u5-l2", level:3, q:"Elif must tell a supplier she has worked with for years that her company is ending their contract. Which opening fits best?", options:[
      {t:"Thank you for five good years together. Sadly, we will end our contract on March 31.", ok:true, why:"One short line of thanks, then the news and the date, in the first two sentences. (A short signal such as “I have difficult news” is also fine here: unlike throat-clearing, it tells the reader what kind of news is coming.)"},
      {t:"Contract ended March 31.", why:"The news is first, but it is cold for a long relationship, and it gives no context."},
      {t:"As you know, our market has changed a great deal over the last few years, for many reasons, and we have had to look closely at every one of our costs.", why:"This starts a long story before the news."},
      {t:"Please see the attached letter from our purchasing department about next year.", why:"The news is hidden in an attachment."}]},
    {id:"w1u5-q15", lesson:"w1u5-l3", level:1, q:"Which pattern fits instructions for setting up a printer?", options:[
      {t:"Comparison", why:"Nothing is being compared."},
      {t:"Cause and effect", why:"The reader needs steps, not reasons."},
      {t:"Time order", ok:true, why:"The steps happen in a fixed order."},
      {t:"Problem and solution", why:"Setting up isn’t a problem to argue about; it is a sequence of steps."}]},
    {id:"w1u5-q16", lesson:"w1u5-l3", level:2, q:"Which step is written best?", options:[
      {t:"The cover should be opened if paper is stuck.", why:"No verb at the start, and the condition comes last."},
      {t:"Open the cover, remove the paper, close the cover and print again.", why:"It puts four actions in one step."},
      {t:"Open the cover if the paper is stuck.", why:"The condition comes after the action."},
      {t:"If paper is stuck, open the cover.", ok:true, why:"The condition comes first, then one action that starts with a verb."}]},
    {id:"w1u5-q17", lesson:"w1u5-l3", level:1, q:"When should you use a numbered list instead of a bulleted list?", options:[
      {t:"When the order of the items matters", ok:true, why:"Numbers show order, and let people refer to item 3."},
      {t:"When the items are long", why:"Length doesn’t decide it; order does."},
      {t:"When there are more than three items", why:"The number of items doesn’t decide it."},
      {t:"Whenever the list is important", why:"Bulleted lists can be just as important."}]},
    {id:"w1u5-q18", lesson:"w1u5-l3", level:2, q:"Ravi compares three phone plans on price, data, contract length and coverage. What is the clearest format?", options:[
      {t:"One paragraph per plan", why:"Block comparison makes the reader remember each plan while reading the next."},
      {t:"A table with the plans side by side, and his recommendation above it", ok:true, why:"Many options and points are easiest to compare in a table."},
      {t:"A bulleted list of everything he knows", why:"An unordered list doesn’t line the plans up on the same points."},
      {t:"Only his recommendation, with no details", why:"The family can’t check his reasons."}]},
    {id:"w1u5-q19", lesson:"w1u5-l3", level:3, q:"Amaru writes to the building group: “At least 9 bikes were stolen this year. The bike room lock is easy to open. A new lock costs $120. Please vote at Monday’s meeting.” Which pattern is he using?", options:[
      {t:"Time order", why:"The parts aren’t steps or events in sequence."},
      {t:"Comparison", why:"Only one option is described."},
      {t:"Problem and solution", ok:true, why:"He gives the problem, the cause, a solution with a cost, and the next step."},
      {t:"The inverted pyramid", why:"The request is last, so it isn’t the most-important-first shape. He might move the vote request to the top."}]},
    {id:"w1u5-q20", lesson:"w1u5-l3", level:2, q:"Which list has parallel items?", options:[
      {t:"Please bring: • a towel • you should bring a swimsuit • goggles are useful", why:"It has a noun, then a sentence, then another sentence."},
      {t:"Please bring: • a towel • swimming • your goggles, if you have them, which help", why:"“Swimming” isn’t a thing to bring, and the last item is long and different."},
      {t:"Please bring: • bring a towel • a swimsuit • goggles", why:"The first item repeats the verb; the others are nouns."},
      {t:"Please bring: • a towel • a swimsuit • goggles", ok:true, why:"It has three noun phrases after a lead-in."}]},
    {id:"w1u5-q21", lesson:"w1u5-l3", level:3, q:"Ngozi turns an argument for a later school start into five bullets. A reader says it now feels like a list of separate claims. Why?", options:[
      {t:"Bullets removed the links (“because,” “so”) between reasons", ok:true, why:"Arguments depend on links between ideas; paragraphs keep them."},
      {t:"Five bullets is too many for any list, so readers lose track of how the points fit together", why:"The number isn’t the problem; the kind of content is."},
      {t:"Bullets should always be numbered", why:"Numbers wouldn’t restore the links between ideas."},
      {t:"The bullets have no lead-in", why:"A lead-in helps, but the links between reasons would still be missing."}]},
    {id:"w1u5-q22", lesson:"w1u5-l4", level:1, q:"Which is a statement heading?", options:[
      {t:"Refunds", why:"That is a topic heading."},
      {t:"Can I get a refund?", why:"That is a question heading."},
      {t:"Refunds take up to 10 days", ok:true, why:"It states the main point of the section."},
      {t:"About refunds", why:"That is a topic heading with an extra word."}]},
    {id:"w1u5-q23", lesson:"w1u5-l4", level:1, q:"What is front-loading?", options:[
      {t:"Putting all the headings at the top of the document", why:"That would be a contents list."},
      {t:"Putting the meaning-carrying words first", ok:true, why:"Scanning readers often see only the first words."},
      {t:"Writing the longest section first", why:"Length isn’t the point."},
      {t:"Loading a page’s images before its text", why:"That is about web performance, not writing."}]},
    {id:"w1u5-q24", lesson:"w1u5-l4", level:2, q:"A help page goes: level 1 “Using the app,” then straight to level 3 “Change your password.” What is wrong?", options:[
      {t:"Help pages should not use headings", why:"Headings help a lot on help pages."},
      {t:"“Change your password” should be a question", why:"A statement heading is fine here."},
      {t:"Level 3 headings must be in capitals", why:"There is no such rule."},
      {t:"It skips level 2", ok:true, why:"A level 3 heading should be inside a level 2 section."}]},
    {id:"w1u5-q25", lesson:"w1u5-l4", level:2, q:"Which heading is the weakest for a reader who scans?", options:[
      {t:"Opening hours", why:"It is a short, familiar label that readers search for."},
      {t:"Miscellaneous", ok:true, why:"It says nothing about what is in the section, and often hides several topics."},
      {t:"How to book a lane", why:"It tells the reader what the section is for."},
      {t:"Prices: $4 a swim", why:"It gives the facts themselves."}]},
    {id:"w1u5-q26", lesson:"w1u5-l4", level:3, q:"Sun-hee’s club handbook has one section called “Membership” with fees, joining, rules and canceling in six paragraphs. Members keep emailing to ask how to cancel. What is the best fix?", options:[
      {t:"Make the “Membership” heading bold and bigger", why:"The heading still hides four topics."},
      {t:"Add “(including canceling)” to the heading", why:"It is better, but readers still have to search one long section."},
      {t:"Split it into four sections with headings such as “How to cancel”", ok:true, why:"One topic per section lets members find what they need at once."},
      {t:"Move the whole section to the end of the handbook", why:"Moving it doesn’t make the canceling part easier to find."}]},
    {id:"w1u5-q27", lesson:"w1u5-l4", level:2, q:"Why use your word processor’s heading styles instead of bold text?", options:[
      {t:"Software, and screen readers, can then find the headings", ok:true, why:"The software then knows each heading and its level."},
      {t:"Bold text can’t be printed", why:"Bold text prints fine."},
      {t:"Heading styles always use a nicer typeface and spacing, which makes a document look more professional to readers", why:"The look can be changed; what matters is the structure."},
      {t:"Bold text is not allowed in headings", why:"Many heading styles are bold."}]},
    {id:"w1u5-q28", lesson:"w1u5-l4", level:2, q:"Which set of level 2 headings is consistent?", options:[
      {t:"How do I join? · Fees · Cancel any time", why:"It mixes a question, a topic and a statement."},
      {t:"Joining · How much does it cost? · Rules for members are strict", why:"It mixes three different kinds."},
      {t:"How do I join? · How much does it cost? · How do I cancel?", ok:true, why:"They are all question headings, in the same form."},
      {t:"Join now! · Fees · What are the rules?", why:"It mixes an instruction, a topic and a question."}]},
    {id:"w1u5-q29", lesson:"w1u5-l5", level:1, q:"What should the ending of an email request usually say?", options:[
      {t:"A summary of the whole email", why:"A short email doesn’t need a summary."},
      {t:"An apology for the email’s length", why:"An apology isn’t a next step."},
      {t:"A new topic you forgot", why:"New topics need their own place."},
      {t:"Who does what, by when", ok:true, why:"A clear next step gets an answer."}]},
    {id:"w1u5-q30", lesson:"w1u5-l5", level:1, q:"What is an echo ending?", options:[
      {t:"An ending that repeats the introduction word for word, so readers remember the main point when they finish", why:"An echo returns to an image or idea, seen in a new way, not a word-for-word repeat."},
      {t:"An ending that returns to an image from the opening, seen anew", ok:true, why:"It closes the piece like a circle."},
      {t:"An ending read aloud twice", why:"This isn’t what the term means."},
      {t:"An ending that asks the reader to reply", why:"That is a call to action."}]},
    {id:"w1u5-q31", lesson:"w1u5-l5", level:2, q:"Instructions for a new washing machine end with “7. Press Start.” What is missing?", options:[
      {t:"What success looks like, and what to do if it fails", ok:true, why:"Readers need to know it worked, and what to do if it didn’t."},
      {t:"A summary of steps 1 to 7", why:"A repeat doesn’t help someone standing at the machine."},
      {t:"A thank-you to the reader", why:"It is polite, but not what the reader needs."},
      {t:"The history of the machine’s design", why:"Background doesn’t belong at the end of instructions."}]},
    {id:"w1u5-q32", lesson:"w1u5-l5", level:2, q:"Which ending is strongest for a short story about a girl who finally talks to her new neighbor?", options:[
      {t:"And that taught her that it is always good to be friendly.", why:"It spells out a moral the story already showed."},
      {t:"In conclusion, the girl and her neighbor became friends.", why:"It is a school-style summary, not a story ending."},
      {t:"That evening, there were two cups on the balcony instead of one.", ok:true, why:"An image shows the change and trusts the reader."},
      {t:"The end. I hope you liked this story.", why:"This talks about the story instead of ending it."}]},
    {id:"w1u5-q33", lesson:"w1u5-l5", level:3, q:"Before publishing a guide, Pita reads only its headings: “Start here,” “More,” “Next,” “Last things.” Then he reads only the first sentence of each section, and the main points come through clearly. What should he do?", options:[
      {t:"Nothing: the first-lines test passed, so the guide is finished, and headings matter less than first lines", why:"The headings-only test failed; readers who scan headings will be lost."},
      {t:"Rewrite the headings so they tell what each section says", ok:true, why:"The first sentences give him good material for headings that tell."},
      {t:"Remove the headings completely", why:"A guide needs headings; they just need to say something."},
      {t:"Add more sections", why:"The problem is what the headings say, not how many sections there are."}]},
    {id:"w1u5-q34", lesson:"w1u5-l5", level:2, q:"Which is a myth about endings?", options:[
      {t:"A long report can end with a short summary", why:"That is true: a summary helps in long documents."},
      {t:"An email request should end with a clear next step", why:"That is good advice."},
      {t:"Every conclusion must repeat the introduction", ok:true, why:"Some school formats ask for it, but in most real writing a full repeat wastes time."},
      {t:"A story can end on an image instead of a moral", why:"That is a common, strong way to end a story."}]},
    {id:"w1u5-q35", lesson:"w1u5-l5", level:3, q:"A team email ends: “Also, the parking rules change next month. Anyway, let me know your thoughts on the budget.” What two changes would help most?", options:[
      {t:"Add an apology for the length, and a summary", why:"Neither gives the reader a clear next step."},
      {t:"Make the email longer, and bold the last line", why:"Length and bold don’t fix a vague request or a stray topic."},
      {t:"Move the closing lines to the start of the email, and add a friendly greeting so the request feels warmer and less sudden", why:"The problem is what the ending says, not where the greeting is."},
      {t:"Send the parking news separately; ask one clear budget question, with a date", ok:true, why:"That removes the new topic and makes the request clear."}]}
  ]
});

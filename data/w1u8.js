/* Writing Craft · Unit 8 · Plain language and instructions */
ICA.addUnit({
  id:"w1u8", track:"w1", n:8, title:"Plain language and instructions", icon:"🧭",
  blurb:"Some writing has one job: to help people do something. In this unit you write so that readers can find, understand and use what they need the first time. You talk to the reader as “you,” say clearly who must do what, and write for readers in a second language or using a translation app. You write step-by-step instructions, forms, notices and letters, and you test your writing with real readers. You start and finish by writing the same short guide, so you can see what changed.",
  goals:[
    "Explain what plain language is, and who it helps",
    "Use “you” and “we,” and use must, need and can to say who must do what",
    "Replace legal and official style with everyday words, and keep the terms readers need",
    "Write dates, numbers and words that readers in many countries, and translation apps, understand the same way",
    "Write step-by-step instructions with one action per step, clear warnings and a way out when something goes wrong",
    "Write form questions, notices and letters that people can act on",
    "Test your writing with real readers and fix what the test shows"
  ],
  read:[
    {book:"fplg", where:"Section I “Think about your audience” and Section III “Write your document”", note:"The core of the US government’s plain language rules, with many before-and-after examples."},
    {book:"twe2", where:"Section 7.8 “Instructions”", note:"How to plan and write instructions in the workplace, with examples."},
    {book:"govukw", where:"Writing guidelines: “Use clear language”", note:"The UK government’s short rules for plain words, short sentences and active verbs."}
  ],
  sources:[
    {t:"Federal Plain Language Guidelines (PLAIN, March 2011, Revision 1, May 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},
    {t:"Digital.gov: Plain language guide series (US General Services Administration, 2025)", url:"https://digital.gov/guides/plain-language"},
    {t:"Writing to GOV.UK standards: Use clear language (Open Government Licence v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"}
  ],
  checkpoint:["w1u8-q04","w1u8-q11","w1u8-q18","w1u8-q25","w1u8-q32"],
  lessons:[
  /* ===================== LESSON 1 · Plain language ===================== */
  {id:"w1u8-l1", title:"Plain language: writing people can use", minutes:65,
   hook:{q:"A city rewrites its letters about local taxes in plain language. Who is the new version for?", options:["Mainly people who find reading hard","Mainly lawyers and officials, who must check it","Everyone who gets the letter, experts included"], answer:2,
     reveal:"**Everyone who gets the letter.** Plain language is often described as writing for people with low reading skills. It does help them, but it is written for every reader. A tax adviser with 40 letters to read also wants to find the deadline fast. Plain language is about the reader’s time and the reader’s task, not about making ideas smaller."},
   goals:["Explain what plain language is, and why it helps every reader","Find the reader and the task before you write","Talk to the reader with “you” and “we”","Use must, need and can to say who must do what, and replace legalese with everyday words"],
   learn:[
    {h:"What plain language is", body:[
      {lead:"Plain language is writing that its readers can find, understand and use the first time they read it."},
      "Plain language is measured by what the reader can do, not by a list of banned words. Plain-language groups often describe it in three steps. Readers can **find** what they need. They can **understand** what they find. And they can **use** it: pay the bill, fill out the form, follow the steps.",
      {fig:'<svg viewBox="0 0 340 262"><defs><marker id="w8a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="30" y="8" width="280" height="62" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle" font-weight="bold">1. Find</text><text class="s" x="170" y="54" text-anchor="middle">Can readers find what they need?</text><path class="d-ink" d="M170 72 V94" stroke-width="2" marker-end="url(#w8a1)"/><rect class="d-gold" x="30" y="98" width="280" height="62" rx="8" stroke-width="2"/><text x="170" y="122" text-anchor="middle" font-weight="bold">2. Understand</text><text class="s" x="170" y="144" text-anchor="middle">Do they understand it the first time?</text><path class="d-ink" d="M170 162 V184" stroke-width="2" marker-end="url(#w8a1)"/><rect class="d-sage" x="30" y="188" width="280" height="62" rx="8" stroke-width="2"/><text x="170" y="212" text-anchor="middle" font-weight="bold">3. Use</text><text class="s" x="170" y="234" text-anchor="middle">Can they act on it, without help?</text></svg>', alt:"Three boxes, one under another, joined by arrows. 1. Find: can readers find what they need? 2. Understand: do they understand it the first time? 3. Use: can they act on it, without help?", cap:"Plain language is judged by what readers can do with the text."},
      "In the United States, the **Plain Writing Act of 2010** asks federal agencies to write documents for the public in plain language. The *Federal Plain Language Guidelines* (2011) explain how, with many before-and-after examples. The UK government and the International Organization for Standardization (ISO) publish similar rules. The Codex entry and the sources for this lesson have the details.",
      "This unit uses these guides. The words in them are American and British, but the ideas work in any language."
    ]},
    {h:"Your starting guide", body:[
      "Before you learn anything new, write one short guide. In lesson 5 you will write the same guide again, and the Writing Lab will show the two versions side by side. Don’t study first. Do what feels right today.",
      {lab:"write", tool:"draft", task:"w1u8-l1-s0", textLabel:"Your brief", words:[120,250], t:"Starting task: a guide to the tool library",
       prompt:"Write a short guide for new members of a tool library, using the facts in the brief. Work quickly. Don’t polish or check. The lab saves automatically.",
       text:"**Starting task: a guide to the tool library.**\n\nYou help run the Northside Tool Library, a volunteer group that lends tools to its members. New members keep asking the same questions. Many of them read English as a second language, and some read it on a phone with a translation app.\n\n**The facts, in no order:**\n\n• Opening hours: Tuesday and Thursday, 5 to 8 p.m.; Saturday, 9 a.m. to 1 p.m.\n\n• You need a membership card to borrow. A card costs $10 a year. You get it at the front desk.\n\n• You can borrow up to 3 tools at a time, for up to 7 days.\n\n• Late returns cost $1 a day for each tool.\n\n• Before you borrow a power tool for the first time, you must watch a 10-minute safety video at the library. You only watch it once.\n\n• Return tools clean. If a tool breaks, tell a volunteer. Don’t try to repair it yourself.\n\n• You can reserve a tool on the library’s website.\n\n• To borrow: choose your tools, bring them to the desk with your card, and a volunteer records them.\n\n**Your job:** write a short guide (120 to 250 words) that a new member could use on their first visit. In lesson 5 you will write the same guide again and compare.",
       rubric:["I wrote between 120 and 250 words","A new member could borrow a tool using my guide","I kept every fact from the brief and added none","I wrote it quickly, the way I would today"]},
      "In the lab, type in the big box. Your writing stays on your device. When you finish, check only the rubric points that are true, then tap **← Back to Unit 8 · Lesson 1**."
    ]},
    {h:"Start with the reader and the task", body:[
      "The *Federal Plain Language Guidelines* begin with the reader: “Identify and write for your audience” (Section I.a). Digital.gov calls writing for your audience the first rule of plain language. Before you write, answer three questions:",
      {ol:["**Who reads this?** What do they already know, and what is their first language?","**What must they do after reading?** Pay, sign, bring something, choose, come at a time, or nothing at all.","**Where and how will they read?** On a phone on the bus, on a notice board, at a desk with time to think."]},
      "Ines works for a public library. She writes letters about late books. Compare two versions of her letter:",
      {ex:"Please be advised that, pursuant to the terms and conditions of membership, items not returned by the due date shall incur a late fee of $0.25 per day, up to a maximum of $5.00 per item. Failure to remit payment may result in the suspension of borrowing privileges.", label:"Before: written for the file"},
      {ex:"Your book *The Garden Year* was due back on May 3. Please return it as soon as you can.\n\nThe late fee is 25 cents a day, up to $5. You can pay at any branch or online. Until you pay, you can’t borrow other books.", label:"After: written for the reader"},
      "Both letters are polite, and both are correct. The second one starts with the reader’s situation and the action. It speaks to the reader as “you.” It uses everyday words: *pay* instead of *remit payment*, *can’t borrow* instead of *suspension of borrowing privileges*. And it is specific: it names the book and the date."
    ]},
    {h:"Who reads it, and what must they do?", body:[
      {h:"Your turn 1"},
      "Use paper or notes. For each text, write three short lines: who reads it, what they must do, and one change that would help them most.",
      {ex:"A. A sign on a gym door: “Members are reminded that the utilization of the facilities is restricted to the hours of operation.”\n\nB. An email to new volunteers at a food bank: two paragraphs about the history of the food bank, then, in the last line, “Please arrive at 8:30 on your first day and wear closed shoes.”\n\nC. A text message from a dentist: “Appt confirmed. Pls arrive 15 min early for paperwork. Reply C to cancel.”", label:"Three texts"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"A. Readers: gym members walking past the door. Task: know when they can use the gym. Change: give the hours themselves (“Open 6 a.m. to 10 p.m. every day”) instead of a rule about “hours of operation.”\n\nB. Readers: new volunteers, before their first day. Task: arrive at 8:30 in closed shoes. Change: put the time and the shoes first; move the history to the end or to a link.\n\nC. Readers: patients, on a phone. Task: arrive 15 minutes early, or cancel. Change: very little. It is short and clear for most readers. Writing “appointment” and “please” in full would help readers in a second language.", label:"Models"},
      {list:["**A** hides a simple fact behind official words. The reader needs a time, not a reminder that a rule exists.","**B** is in the wrong order for its reader. The history is nice to know, but the time and the shoes are what volunteers need to know.","**C** is close to plain already. Plain language doesn’t mean long. Short abbreviations are fine when every reader knows them, but “Appt” and “Pls” can stop a reader in a second language or a translation app. Lesson 2 says more about this."]}
    ]},
    {h:"Talk to the reader: “you” and “we”", body:[
      "The guidelines say: “Address one person, not a group” (Section II.b) and “Use pronouns to speak directly to readers” (Section III.a.2.ii). In practice, this means **[[direct-address|direct address]]**: call the reader “you,” and call your organization “we.”",
      {table:[["Before","After"],["Applicants are required to submit two photographs.","You must send two photos."],["The Department will notify the applicant of its decision.","We will tell you our decision."],["Residents wishing to park overnight should obtain a permit.","If you want to park overnight, you need a permit."]]},
      "Direct address does three things. It makes sentences shorter. It makes it clear who does what: “you” send, “we” decide. And it makes the reader feel spoken to, not processed.",
      "Direct address has two limits. When a text has several kinds of readers, say who “you” is at the start (“If you are a tenant…”), or use separate sections. And in some formal settings, such as a contract, writers define “you” and “we” once, at the start, so the meaning is exact."
    ]},
    {h:"Must, need, can: who must do what", body:[
      "Readers of official writing always want to know one thing: *Do I have to?* Many texts make this hard to see. They use *shall*, *should*, *are required to*, *are expected to* and *may* in one paragraph, with no clear difference between them.",
      "The guidelines say: “Use ‘must’ to indicate requirements” (Section III.a.1.iv). Old legal writing uses *shall*, but the guidelines call it imprecise: readers can take it as a rule (*must*) or a prediction (*will*). So plain-language editors replace it. The UK’s GOV.UK guidance gives a simple set of **[[requirement-words|requirement words]]**:",
      {table:[["Word","Use it for","Example"],["must","A legal or firm requirement","You must show photo ID."],["need to","A step in a process","You need to fill out a form."],["can","A choice the reader has","You can pay online or at the desk."]]},
      "Be careful with *should*. It sounds like advice, so some readers treat it as optional. If something is required, write *must*. If it is a good idea but optional, say so, with “We recommend that you…” or “It’s a good idea to…”",
      "*May* has two meanings: permission (“You may leave early”) and possibility (“The bus may be late”). When it could be read both ways, use *can* for permission and *might* for possibility. For the grammar of *must*, *have to* and the other modal verbs, see {{modal-verbs-english}}."
    ]},
    {h:"Rewrite four sentences", body:[
      {h:"Your turn 2"},
      "Rewrite each sentence for the reader. Use “you” and “we,” and choose *must*, *need to* or *can*. Use paper or notes.",
      {ex:"1. Tenants shall ensure that all balconies are kept free of stored items.\n\n2. Passengers are expected to present a valid ticket upon request.\n\n3. Payment may be made by card or by bank transfer.\n\n4. Prior to the commencement of the course, participants should complete the online safety module.", label:"Four sentences"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. You must keep your balcony clear. Don’t store things on it.\n\n2. You must show a valid ticket if staff ask for it.\n\n3. You can pay by card or by bank transfer.\n\n4. Before the course starts, you need to complete the online safety module.", label:"Models"},
      {list:["**1** replaces *shall ensure that* with *must*. The second sentence gives the plain action.","**2** turns *are expected to* into *must*, because a ticket check is a rule, not a hope.","**3** is a choice, so *can* fits. *May* would also be understood here, but *can* is clearer.","**4** uses *need to*, a step in a process. If the module is a firm rule (no module, no course), *must* is better. Only the writer knows, so ask the person who makes the rule."]}
    ]},
    {h:"Legalese and official style", body:[
      "**[[legalese|Legalese]]** is the style of old legal documents: long sentences, Latin and French words, and phrases such as *hereby*, *pursuant to* and *the aforementioned*. Many offices copy it because it sounds official. The guidelines say: “Avoid legal, foreign, and technical jargon” (Section III.a.3.v).",
      {table:[["Official style","Everyday words"],["prior to","before"],["commence","start"],["pursuant to","under"],["in lieu of","instead of"],["remit payment","pay"],["the aforementioned form","this form"],["should you have any questions","if you have questions"]]},
      "Unit 3 looked at plain words and jargon in general ({{plain-words-jargon-cliches|plain words, jargon and clichés}}). Unit 2 looked at hidden verbs, such as *make a decision* for *decide* ({{hidden-verbs}}). Both matter a lot in official writing, because it often stacks them: “the submission of the application is required prior to the commencement of the program.” Rewritten: “Send your application before the program starts.”",
      {warn:"**A myth:** “Plain language is dumbing down.” It isn’t. Plain language keeps every fact, every condition and the technical terms readers need, and it explains each term once. A doctor’s letter can still say *biopsy*, if it also says what a biopsy is. What plain language removes is the extra work: long words where short ones do, and sentences that hide who does what."}
    ]},
    {h:"Rewrite an official letter", body:[
      {h:"Your turn 3"},
      "Now rewrite a whole letter. The lab opens it for you.",
      {lab:"write", tool:"check", task:"w1u8-l1-s3", start:"letter-official", textLabel:"Your brief", words:[50,130], t:"Your turn 3: a plain renewal letter",
       prompt:"Rewrite the pool’s renewal letter in plain language. Put the action and the deadline first. Use “you” and “we,” must and can, and everyday words. Keep every fact. Then run Check: it marks long sentences, passives and heavy nouns, but it can’t check facts or must and can, so use the rubric for those.",
       text:"**A plain renewal letter.**\n\nThe Riverside Community Pool sends this letter to every member a month before their membership ends. Members read it at home, often quickly. The lab opens the letter.\n\n**Your job:** rewrite it so a member knows in a few seconds what to do, by when, and what happens if they don’t. Keep every fact and add none.",
       rubric:["The first two sentences say what to do and by when","I used “you” and “we”","I used must for what is required and can for choices","I replaced official words (shall, remit, prior to, aforementioned) with everyday words","I kept every fact: $120, March 31, $25, and the three ways to renew"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Dear Member,\n\nPlease renew your pool membership before March 31. The fee is $120 for a year.\n\nYou can renew online, by mail or at the front desk. You need to fill out the renewal form and pay the fee.\n\nIf you renew on March 31 or later, you must fill out a new application and pay a $25 joining fee as well as the $120.\n\nQuestions? Please contact the membership office.", label:"A model letter"},
      {list:["**The action and the deadline come first.** A member who reads one line knows what to do.","**“You,” must and can** make clear who does what, what is required (the new application) and what is a choice (three ways to renew).","**The cost of being late is specific:** $25, plus the $120.","**It is about 70 words instead of about 110**, with the same facts."]},
      "If the checks flagged a sentence in your version, look at it again. A flag is a question, not a mistake. A long sentence can be fine if it is easy to follow."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Writing for the file or the boss","Write for the person who must act"],["“Applicants,” “residents,” “the customer”","“You,” and “we” for your organization"],["*Shall*, *should* and *are required to* mixed together","*Must* for rules, *need to* for steps, *can* for choices"],["Official phrases (*prior to*, *pursuant to*)","Everyday words (*before*, *under*)"],["Cutting facts or conditions to make a text short","Keep every fact; cut extra words"],["Thinking plain means childish","Keep the terms readers need, and explain them once"]]}
    ]},
    {h:"Key words", body:[{terms:["plain-language","direct-address","requirement-words","legalese"]}]}
   ],
   try:[
    {id:"w1u8-l1-x1", after:0, type:"mcq", q:"Which description of plain language fits this lesson best?", options:[
      {t:"Writing that uses only words from a list of the 1,000 most common English words", why:"Plain language isn’t a word list. Technical terms can stay if readers need them."},
      {t:"Writing that readers can find, understand and use the first time they read it", ok:true, why:"Plain language is judged by what the reader can do with the text."},
      {t:"Writing with no sentence longer than ten words", why:"Short sentences help, but there is no fixed limit, and length alone doesn’t make a text clear."},
      {t:"Writing in an informal, chatty style", why:"Plain language can be formal. A plain contract is still a contract."}]},
    {id:"w1u8-l1-x2", after:2, type:"mcq", q:"Kofi must write a notice about new recycling rules for his apartment building. What should he decide first?", options:[
      {t:"Which font and colors to use", why:"Design helps, but it comes after Kofi knows what the notice must say."},
      {t:"How to explain the history of the recycling program and why the rules are changing now", why:"History is background. Kofi first needs to know what residents must do."},
      {t:"Who will read the notice and what they must do after reading it", ok:true, why:"The guidelines start here: identify and write for your audience."},
      {t:"How many words the notice should have", why:"Length follows from the reader and the task, not the other way around."}]},
    {id:"w1u8-l1-x3", after:2, type:"spot", q:"Tap the parts of this letter that are written for the file, not for the reader.", ask:"written for the file", parts:[
      {t:"Your book was due back on May 3.", flag:false, why:"It is specific and direct, about the reader’s situation."},
      " ",
      {t:"Pursuant to the terms and conditions of membership,", flag:true, why:"These official words add nothing the reader can use."},
      " ",
      {t:"failure to remit payment may result in the suspension of borrowing privileges.", flag:true, why:"It uses hidden verbs and official words. A plain version: “Until you pay, you can’t borrow other books.”"},
      " ",
      {t:"You can pay at any branch or online.", flag:false, why:"This is a clear choice, spoken to the reader."}]},
    {id:"w1u8-l1-x4", after:6, type:"match", q:"Match each word with what it tells the reader, as in the GOV.UK guidance.", pairs:[
      ["You must show photo ID.","It is a firm requirement","Must is for rules."],
      ["You need to fill out a form.","It is a step in a process","Need to is for steps."],
      ["You can pay online or at the desk.","The reader has a choice","Can is for options."]]},
    {id:"w1u8-l1-x5", after:6, type:"mcq", q:"A gym requires everyone to sign a safety form before their first class. Which sentence says this most clearly?", options:[
      {t:"Members should sign the safety form.", why:"*Should* sounds like advice, so some readers will think it is optional."},
      {t:"Members shall sign the safety form.", why:"*Shall* is old legal style; readers can take it as must, will or should."},
      {t:"It is expected by the management that the safety form will be signed by all members.", why:"It is passive and vague. Who signs, and is it required?"},
      {t:"You must sign the safety form before your first class.", ok:true, why:"“You” and “must” make the rule and the person clear."}]},
    {id:"w1u8-l1-x6", after:9, type:"sort", q:"Is each phrase **official style** or an **everyday word**?", buckets:["Official style","Everyday word"], items:[
      {t:"prior to", b:0, why:"Use *before*."},
      {t:"start", b:1, why:"This is the everyday word for *commence*."},
      {t:"in lieu of", b:0, why:"Use *instead of*."},
      {t:"pay", b:1, why:"This is the everyday word for *remit payment*."},
      {t:"the aforementioned", b:0, why:"Use *this* or *that*, or name the thing again."},
      {t:"under", b:1, why:"This is the everyday word for *pursuant to*."}]},
    {id:"w1u8-l1-x7", after:9, type:"mcq", q:"A clinic wants its letters in plain language. A nurse worries: “Then we can’t use the word *biopsy*.” What is the best answer?", options:[
      {t:"Keep *biopsy*, and explain it once in everyday words", ok:true, why:"Patients will hear the word again, so it helps to learn it. A short explanation makes it usable."},
      {t:"That’s right: plain language never uses medical words", why:"Plain language keeps terms readers need."},
      {t:"Replace it with “a small test,” so readers aren’t worried", why:"That loses meaning, and patients may not connect it with what the doctor says."},
      {t:"Keep it and don’t explain it, because patients can search for it", why:"The letter should be usable without a search."}]},
    {id:"w1u8-l1-x8", after:4, type:"order", q:"Put the parts of Ines’s plain library letter in the order she used.", items:[
      {t:"Your book The Garden Year was due back on May 3.", why:"The reader’s situation comes first."},
      {t:"Please return it as soon as you can.", why:"The action comes next."},
      {t:"The late fee is 25 cents a day, up to $5.", why:"This is the detail the reader needs to understand the cost."},
      {t:"You can pay at any branch or online.", why:"How to pay is a choice."},
      {t:"Until you pay, you can’t borrow other books.", why:"What happens if they don’t pay comes last."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Find the task in a real text", how:["Find one letter, email, notice or web page from an organization: a bank, a school, a landlord, a city office.","Write one sentence: what must the reader do after reading it?","Check whether that action is in the first two sentences. If not, write a new opening."]},
      {t:"Must, need, can", how:["In the next rule or request you write (at work, in a club, at home), look at every *should*, *shall* and *are required to*.","Replace each one with *must*, *need to* or *can*, or with “we recommend.”","Ask yourself whether the reader can now tell what is required and what is optional."]},
      {t:"Reflect", how:["Which official phrases do you use without thinking? Write down two, with plain words to use instead.","Who in your life reads what you write in a second language? What would help them?"]}
     ],
     proof:"A starting guide for the tool library in the Writing Lab, notes on three texts and their readers, four rewritten sentences, a plain renewal letter, and one real text checked for its task."},
   sources:[
    {t:"Federal Plain Language Guidelines (PLAIN, 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},
    {t:"Digital.gov: Principles of plain language (2025)", url:"https://digital.gov/guides/plain-language/principles"},
    {t:"Writing to GOV.UK standards: Use clear language (OGL v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"}
   ],
   read:[
    {book:"fplg", where:"Section I “Think about your audience” (a. Identify and write for your audience · b. Address separate audiences separately)", note:"Who your readers are, and how to write for several kinds of reader."},
    {book:"fplg", where:"Section III.a.1.iv “Use ‘must’ to indicate requirements” and Section III.a.3.v “Avoid legal, foreign, and technical jargon”", note:"Optional. Short sections with examples."},
    {book:"dgpl", where:"Guide 1: “Principles of plain language”", note:"A short, current overview: write for your reader, organize, keep it short and simple, avoid jargon."}
   ]
  },
  /* ===================== LESSON 2 · Every reader ===================== */
  {id:"w1u8-l2", title:"Writing for every reader, and for translation", minutes:65,
   hook:{q:"A team email says: “The clean-up is on 05/08/2027.” Which day is that?", options:["May 8","August 5","It depends on where the reader learned to write dates"], answer:2,
     reveal:"**It depends on the reader.** In the United States, 05/08 means May 8: the month comes first. In much of the world, 05/08 means 5 August: the day comes first. Some readers will come three months early, or three months late. Writing the month as a word (“May 8, 2027” or “8 May 2027”) removes the problem. This lesson is about small choices like this one, which decide whether readers everywhere get the same message."},
   goals:["Write dates, times, numbers and money so that every reader reads them the same way","Replace idioms and unclear phrasal verbs for readers in a second language","Use one word for one thing, define abbreviations, and avoid slashes and double negatives","Write text that translation apps and screen readers handle well"],
   learn:[
    {h:"Readers you may not picture", body:[
      {lead:"Your reader may be reading in their third language, through a translation app, with a screen reader, or at the end of a 12-hour shift."},
      "When you write, it is easy to picture a reader like you. Real readers are more varied. English is used every day by many people who learned it as a second or third language. Some readers paste your text into a **[[machine-translation|translation app]]**. Some listen to it with a screen reader. Some find reading hard: GOV.UK’s guidance notes that about 1 in 6 adults in England have very poor literacy skills. And almost everyone reads some texts when they are tired, worried or in a hurry.",
      "The same choices help all of these readers. Clear dates, common words, one word for one thing and short sentences help a reader in a second language. They also help the translation app, the screen reader and the tired expert.",
      {tip:"If English is your second language, you already know which words and phrases slowed you down when you learned. That is useful knowledge for a writer. Clear, simple English is not a weaker English."}
    ]},
    {h:"Dates and times", body:[
      "Numbers look international, but the ways we write them are not. Dates are the most common trap.",
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-panel" x="90" y="8" width="160" height="44" rx="8" stroke-width="2"/><text x="170" y="36" text-anchor="middle" font-weight="bold">05/08/2027</text><path class="d-ink" d="M140 54 L80 92 M200 54 L260 92" stroke-width="2"/><rect class="d-lup" x="8" y="94" width="152" height="64" rx="8" stroke-width="2"/><text x="84" y="118" text-anchor="middle" font-weight="bold">May 8</text><text class="s" x="84" y="138" text-anchor="middle">month first</text><text class="s" x="84" y="152" text-anchor="middle">(United States)</text><rect class="d-rose" x="180" y="94" width="152" height="64" rx="8" stroke-width="2"/><text x="256" y="118" text-anchor="middle" font-weight="bold">5 August</text><text class="s" x="256" y="138" text-anchor="middle">day first</text><text class="s" x="256" y="152" text-anchor="middle">(much of the world)</text><rect class="d-sage" x="40" y="176" width="260" height="52" rx="8" stroke-width="2"/><text x="170" y="198" text-anchor="middle" font-weight="bold">May 8, 2027</text><text class="s" x="170" y="218" text-anchor="middle">clear everywhere: write the month as a word</text></svg>', alt:"The date 05/08/2027 at the top splits into two readings. Left: May 8, month first, as in the United States. Right: 5 August, day first, as in much of the world. Below: May 8, 2027, clear everywhere, because the month is written as a word.", cap:"One date, two meanings. A month written as a word has only one."},
      "For data, such as file names and spreadsheets, many people use the international date format, year-month-day: 2027-05-08. It sorts in the right order, and it is the same in every country. In a sentence for people, write the month as a word.",
      "For times, say the time zone when readers are in different places. Some readers use the 24-hour clock (15:00), and some use a.m. and p.m. Both are fine; choose the one most of your readers use, and be consistent."
    ]},
    {h:"Numbers, money and units", body:[
      "Numbers, prices and measurements have traps too. Each row shows a risky version and a clearer one.",
      {table:[["Risky","Clearer"],["The call is at 3:00.","The call is at 3 p.m. New York time."],["1.500 people (in many European countries, this means one thousand five hundred, and 1,500 means one and a half)","1500 people, with no period or comma"],["It costs $40.","It costs US$40. (Many countries use the $ sign.)"],["The box weighs 10 pounds.","The box weighs 10 pounds (about 4.5 kg)."]]},
      "When you are not sure how your readers write numbers, choose the form that can’t be misread, or give both."
    ]},
    {h:"Idioms, phrasal verbs and jokes", body:[
      "An **[[idiom]]** is a phrase whose meaning is different from its words: *a piece of cake* means *easy*. Idioms are colorful, but a reader who doesn’t know one may read it word by word, and a translation app often does the same.",
      {table:[["Idiom","Plain version"],["Let’s touch base next week.","Let’s talk next week."],["Can you give me a ballpark figure?","Can you give me a rough estimate?"],["We need all hands on deck.","We need everyone to help."],["Let’s take this offline.","Let’s discuss this after the meeting."],["She hit the ground running.","She started work quickly and well."]]},
      "Many idioms come from sports or from one country’s culture: *a home run*, *drop the ball*, *a sticky wicket*. Readers from other places may never have heard them.",
      "**Phrasal verbs** (a verb plus a small word, such as *put off* or *pick up*) are a special case. They are short and common, so plain-language guides don’t ban them. But many have several meanings. *Put off* can mean *delay* or *make someone dislike something*. *Pick up* has many more. When a phrasal verb could be read two ways, choose a one-word verb that is just as common: *delay*, *collect*, *find*. Keep the clear, fixed ones, such as *log in*, *sign up* and *fill out*. They are often the exact words on the button or the form.",
      "Jokes, sarcasm and wordplay rarely survive translation. In a message to readers you don’t know well, keep the warmth and lose the joke."
    ]},
    {h:"Rewrite five sentences", body:[
      {h:"Your turn 1"},
      "Rewrite each sentence so a reader anywhere, or a translation app, reads it the same way. Use paper or notes. Invent nothing that is not in the sentence, except where a note says so.",
      {ex:"1. The deadline is 04/06. (The writer means June 4.)\n\n2. Don’t worry, the setup is a piece of cake.\n\n3. Can you pick up the boxes on Friday? (The writer means collect them from the office.)\n\n4. The training is at 10:00. (The trainer is in Mexico City; the team is in several countries.)\n\n5. The new chairs were a home run with everyone.", label:"Five sentences"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. The deadline is June 4.\n\n2. Don’t worry, the setup is easy.\n\n3. Can you collect the boxes from the office on Friday?\n\n4. The training is at 10 a.m. Mexico City time.\n\n5. Everyone liked the new chairs very much.", label:"Models"},
      {list:["**1:** “04/06” is April 6 in the United States and 4 June in many other places. A month written as a word has one meaning.","**2** and **5** replace idioms with plain words. The feeling stays; the puzzle goes.","**3:** *pick up* could mean *collect*, *lift* or even *buy*. *Collect from the office* has one meaning.","**4:** with readers in several countries, a time needs a time zone. Some readers would also add the time in their own city, or a link to a time zone converter."]}
    ]},
    {h:"One word, one meaning", body:[
      "The guidelines say: “Use the same term consistently for a specific thought or object” (Section III.a.3.iv). This is **[[term-consistency|term consistency]]**. Unit 4 called the opposite habit **[[elegant-variation|elegant variation]]**: using different words for the same thing so you don’t repeat yourself. In a story, variety is pleasant. In instructions or a form, it makes readers wonder whether you mean different things.",
      {ex:"Fill in the application and send it to the office. If the form is late, the paperwork goes to the back of the line. Keep a copy of your document.", label:"Before: one thing, four names"},
      "Is “the paperwork” the same as “the form”? A reader in a second language may look up all four words. A translation app may translate them four different ways. Choose one word (*application*) and use it every time.",
      {h:"Abbreviations, slashes and double negatives"},
      "**[[abbreviation|Abbreviations]]**: the guidelines say “Minimize abbreviations” (Section III.a.2.iii). Write a term in full the first time, with the short form after it in parentheses: “personal identification number (PIN).” If you use a term only once or twice, don’t abbreviate it at all. Very common ones (*a.m.*, *US*, *PDF*) are fine.",
      "**Slashes**: “Don’t use slashes” (Section III.a.3.vi). *Students/staff* could mean *students and staff*, *students or staff*, or *students who are also staff*. Write what you mean.",
      "**[[double-negative|Double negatives]]**: the guidelines also say “Avoid double negatives and exceptions to exceptions” (Section III.b.3). “Visitors may not enter unless they have not been asked to wait” makes readers stop and count the *nots*. Rewrite it with one simple condition: “Visitors can enter unless staff have asked them to wait.”"
    ]},
    {h:"Writing for translation apps", body:[
      "Many readers paste English text into a translation app. These tools are good and getting better, but they work best on clear input. The same habits help:",
      {list:["**Short sentences with one idea each.** A long sentence with several clauses gives the app more ways to go wrong.","**Full sentences.** Notes such as “Room 4, ASAP, bring ID” lose their meaning more easily than “Please come to Room 4 as soon as you can. Bring your ID.”","**Keep small words that show structure.** “Make sure *that* the door is locked” can be easier for an app than “Make sure the door is locked,” because *that* shows where the second part starts.","**Clear pronouns.** “Put the cover on the box and close it”: close the cover or the box? Name the thing.","**One word for one thing.** Avoid idioms and wordplay too."]},
      "Some industries go further and use a **[[controlled-language|controlled language]]**: a fixed list of approved words, each with one meaning, and rules for sentence length. The best-known example is Simplified Technical English (ASD-STE100), first developed for aircraft maintenance manuals. You don’t need a controlled language for an email. Its main idea, one word with one meaning, works everywhere.",
      {tip:"A rough check: translate your text into another language with an app, then translate it back into English. If the meaning changed, look at that sentence again. This catches some problems, not all of them, and you should not paste private or confidential text into an online tool."}
    ]},
    {h:"Rewrite an email for a team", body:[
      {h:"Your turn 2"},
      "Rewrite a friendly but puzzling email for a team of volunteers from many countries. The lab opens it for you.",
      {lab:"write", tool:"draft", task:"w1u8-l2-s2", start:"email-idioms", textLabel:"Your brief", words:[50,130], t:"Your turn 2: an email for every reader",
       prompt:"Rewrite the clean-up email so every volunteer reads it the same way, including readers in a second language and readers using a translation app. Keep it friendly. Use only the facts in the brief.",
       text:"**An email for every reader.**\n\nSam organizes a park clean-up. The volunteers come from many countries. Some read English as a second or third language, and several use a translation app. The lab opens Sam’s email.\n\n**The facts:** the clean-up is on Saturday, May 8, even if it rains. It starts at 9 a.m. at the north gate of Lakeview Park. Volunteers should bring gloves and water. If they can’t come, they should tell Sam by Thursday, May 6, so Sam can plan food for the barbecue lunch after the clean-up.\n\n**Your job:** rewrite the email. Keep the friendly tone. Remove every idiom, every unclear abbreviation and the slash, and write the date and time so no one can misread them.\n\nThe lab’s **Check** tool can’t see idioms, number dates or slashes, so use the rubric for those.",
       rubric:["The date has the month as a word, and the start time has a.m. or p.m.","The place is named exactly, not “the usual spot”","I replaced every idiom (heads-up, kick off, all hands on deck, ballpark, piece of cake, pitches in)","I removed the unclear abbreviations (ASAP, poss, BBQ) and the slash","The email is still friendly, and every fact from the brief is there"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Subject: Park clean-up: Saturday, May 8, 9 a.m.\n\nHi everyone,\n\nThe park clean-up is on Saturday, May 8, even if it rains. We start at 9 a.m. at the north gate of Lakeview Park. Please come on time, because we need everyone’s help.\n\nPlease bring gloves and water.\n\nIf you can’t come, that’s fine. Please tell Sam by Thursday, May 6, so we can plan food for the barbecue lunch after the clean-up.\n\nThank you, and see you there!\nSam", label:"A model email"},
      {list:["**The subject line gives the event, the day and the time.** A reader who opens nothing else still knows when to come.","**Every idiom became plain words.** “All hands on deck” became “we need everyone’s help,” which says the same thing.","**The date and time can’t be misread**, and the place has a real name.","**“Gloves/water” became “gloves and water.”** The slash could have meant *or*.","**It is still warm.** “That’s fine,” “Thank you” and “see you there” keep the friendly tone without idioms."]}
    ]},
    {h:"Every reader: links, color and position", body:[
      "Some readers use a screen reader, which reads the text aloud. Some can’t see colors the way you do. Some read on a small screen where your layout looks different. Three habits help them all.",
      {list:["**Links that say where they go.** A screen reader can list all the links on a page. A list of “click here, click here, read more” tells the user nothing. Write “Read the parking rules,” not “Click here for the parking rules.”","**Don’t rely on color alone.** “The required fields are in red” doesn’t help a reader who can’t tell red from green. Add a word or a mark: “Required fields are marked *required*.”","**Don’t rely on position or shape alone.** “Press the button on the right” fails when a phone puts the button below. Use the button’s label: “Press **Send**.”"]},
      "For pictures, write a short text description, the **[[alt-text|alt text]]**, so the picture’s message reaches readers who can’t see it. Unit 11 covers alt text and writing for screens in more detail, and {{accessibility-in-practice}} covers accessible design."
    ]},
    {h:"Fix a club notice", body:[
      {h:"Your turn 3"},
      "This notice from a chess club has six problems from this lesson. Find them, then rewrite the notice. Use paper or notes.",
      {ex:"Spring tournament: 03/04, 18:00 till late! Players/parents welcome. Sign-up forms are in red on our website, click here. Entry is not free for players who are not members. Bring your ID & the registration document (the form you signed up with). Don’t drop the ball: sign up ASAP!", label:"A club notice"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Spring tournament: April 3, from 6 p.m.\n\nPlayers and parents are welcome.\n\nMembers play for free. Players who are not members pay an entry fee.\n\nSign up with the form on our website: [Spring tournament sign-up form].\n\nPlease bring photo ID and a copy of your sign-up form.\n\nPlease sign up by March 27.", label:"A model notice"},
      {list:["**The date:** 03/04 could be March 4 or 3 April. The model uses April 3; check which date the writer meant. Then add the day (“Saturday, April 3”) as a second check.","**The slash:** *players/parents* became *players and parents*.","**Color and “click here”:** the link now says what it opens.","**The double negative:** “not free for players who are not members” became two positive sentences.","**Two names for one thing:** *registration document* and *the form* became *sign-up form* every time.","**The idiom and ASAP:** “Don’t drop the ball … ASAP” became a real deadline. The model’s date is invented; use the club’s real one."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Dates in numbers only (05/08)","Write the month as a word: May 8"],["A time with no time zone, for readers in several places","Add the zone: 3 p.m. New York time"],["Idioms and sports metaphors","Plain words with the same meaning"],["Different words for the same thing","Choose one term and keep it"],["Abbreviations without explanation","Write the term in full first, or skip the short form"],["Slashes and double negatives","Write *and* or *or*; turn negatives into positives"],["“Click here” and “the red fields”","Links that say where they go; words, not only color"]]}
    ]},
    {h:"Key words", body:[{terms:["idiom","term-consistency","abbreviation","double-negative","controlled-language","machine-translation"]}]}
   ],
   try:[
    {id:"w1u8-l2-x1", after:1, type:"mcq", q:"Arjun writes to a team in Brazil, Germany and the United States: “Reports are due on 06/07.” He means July 6. What should he write?", options:[
      {t:"06/07 (day first)", why:"Readers who write the month first will read June 7."},
      {t:"07/06 (month first)", why:"Readers who write the day first will read 7 June."},
      {t:"July 6", ok:true, why:"With the month as a word, everyone reads the same date."},
      {t:"6/7, with a note asking readers to check", why:"That moves the problem to the reader."}]},
    {id:"w1u8-l2-x2", after:2, type:"mcq", q:"A price list for customers in several countries says “Delivery: $15.” What is the clearest fix?", options:[
      {t:"Delivery: US$15", ok:true, why:"Many countries use the dollar sign, so naming the currency removes the doubt."},
      {t:"Delivery: 15", why:"Without a currency, the number means nothing."},
      {t:"Delivery: fifteen dollars", why:"Writing the number as a word doesn’t say which dollars."},
      {t:"Delivery: $15.00", why:"The cents don’t say which country’s dollar it is."}]},
    {id:"w1u8-l2-x3", after:3, type:"match", q:"Match each idiom with a plain version.", pairs:[
      ["Let’s touch base on Monday.","Let’s talk on Monday.","*Touch base* comes from baseball; the meaning is simply to talk."],
      ["Give me a ballpark figure.","Give me a rough estimate.","*Ballpark* means rough, not exact."],
      ["It was a piece of cake.","It was easy.","The idiom has nothing to do with cake."],
      ["We need all hands on deck.","We need everyone to help.","It is a ship idiom that means every person is needed."]]},
    {id:"w1u8-l2-x4", after:3, type:"mcq", q:"Which phrasal verb is most likely to confuse a reader in a second language or a translation app?", options:[
      {t:"“Log in with your email address.”", why:"*Log in* is fixed and clear, and it matches the word on the screen."},
      {t:"“Sign up for the newsletter.”", why:"*Sign up* is common and has one clear meaning here."},
      {t:"“Fill in the form below.”", why:"*Fill in* is the usual phrase for forms, and readers know it."},
      {t:"“Please put off the meeting.”", ok:true, why:"*Put off* can mean *delay* or *make someone dislike something*. *Delay* or *move* is clearer."}]},
    {id:"w1u8-l2-x5", after:6, type:"spot", q:"Tap the words that name the same thing in different ways. A reader might think they are different things.", ask:"same thing, different word", parts:[
      "Please complete the ",
      {t:"application", flag:false, why:"This is the first name for it. Keep this one and use it every time."},
      " by Friday. If the ",
      {t:"form", flag:true, why:"This is a second name for the application. Is it the same thing?"},
      " is late, the ",
      {t:"paperwork", flag:true, why:"This is a third name, so a reader may wonder if it is something else."},
      " goes to the back of the line. Send it to the ",
      {t:"office", flag:false, why:"The office is a different thing, so a different word is right."},
      "."]},
    {id:"w1u8-l2-x6", after:6, type:"mcq", q:"A sign says: “Staff/visitors must sign in.” What is the problem with the slash?", options:[
      {t:"Slashes are always grammatically wrong, so they should never appear in any kind of writing", why:"Slashes have uses, such as in web addresses. The problem here is meaning."},
      {t:"It could mean staff and visitors, staff or visitors, or people who are both", ok:true, why:"The guidelines advise against slashes because they hide which meaning you want."},
      {t:"It makes the sign too long", why:"The slash makes it shorter, but less clear."},
      {t:"Translation apps can’t read slashes", why:"They can read them; they just can’t know what you meant either."}]},
    {id:"w1u8-l2-x7", after:6, type:"mcq", q:"Which sentence says the same thing as “Refunds will not be given unless the item is not damaged”?", options:[
      {t:"You can get a refund only if the item is damaged.", why:"This reverses the meaning. Count the *nots* again."},
      {t:"Damaged items can’t be refunded unless you ask.", why:"This adds a condition that isn’t in the original."},
      {t:"No refunds will be given for any item.", why:"The original allows some refunds."},
      {t:"You can get a refund only if the item is not damaged.", ok:true, why:"Two negatives (*not … unless … not*) become one plain condition. Keep “only”: without it, the sentence no longer says that damaged items get no refund."}]},
    {id:"w1u8-l2-x8", after:7, type:"sort", q:"Does each habit usually help a **translation app** get it right, or make **mistakes more likely**?", buckets:["Helps","Makes mistakes more likely"], items:[
      {t:"One idea per sentence", b:0, why:"Short sentences give the app fewer ways to go wrong."},
      {t:"Wordplay and jokes", b:1, why:"Puns and jokes rarely survive translation."},
      {t:"Using the same word for the same thing", b:0, why:"The app translates it the same way each time."},
      {t:"Notes such as “Rm 4 ASAP w/ ID”", b:1, why:"Abbreviated notes lose meaning; full sentences translate better."},
      {t:"Naming the thing instead of using “it”", b:0, why:"Clear reference means the app can’t attach *it* to the wrong noun."},
      {t:"Idioms such as “drop the ball”", b:1, why:"Apps often translate idioms word by word."}]},
    {id:"w1u8-l2-x9", after:10, type:"mcq", q:"Which link text helps a screen reader user most?", options:[
      {t:"Click here", why:"Out of context, this says nothing about where the link goes."},
      {t:"Read more", why:"A page may have ten “Read more” links, all the same."},
      {t:"Download the 2027 bus schedule (PDF)", ok:true, why:"It says what the link opens and the file type."},
      {t:"www.example.org/files/tt27-v2.pdf", why:"A web address is hard to understand and slow to hear read aloud."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Check your dates and times", how:["Look at the next three messages you write that include a date or a time.","Write each date with the month as a word, and add a time zone when readers are in different places.","Notice whether anyone asks fewer questions."]},
      {t:"Your idiom list", how:["For one week, write down idioms you use, hear or read at work or in your community.","Next to each one, write a plain version.","Use the plain version in your next message to someone who reads English as a second language."]},
      {t:"Reflect", how:["Which choice from this lesson would most help the people you write to?","Have you ever misread a date, an idiom or an abbreviation? What happened?"]}
     ],
     proof:"Five rewritten sentences, a clean-up email for every reader in the Writing Lab, a fixed club notice, and three real messages with clear dates and times."},
   read:[
    {book:"fplg", where:"Section III.a.2.iii “Minimize abbreviations” and Section III.a.3 “Other word issues” (iv. Use the same term consistently for a specific thought or object · vi. Don’t use slashes)", note:"Short rules with examples."},
    {book:"fplg", where:"Section III.b.3 “Avoid double negatives and exceptions to exceptions”", note:"Optional. How to turn negatives into clear conditions."},
    {book:"govukw", where:"Writing guidelines: “Use clear language”", note:"Plain words, short sentences and who reads government websites."}
   ],
   sources:[
    {t:"Writing to GOV.UK standards: Use clear language (OGL v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},
    {t:"Federal Plain Language Guidelines (PLAIN, 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"}
   ]
  },
  /* ===================== LESSON 3 · Step-by-step instructions ===================== */
  {id:"w1u8-l3", title:"Step-by-step instructions", minutes:70,
   hook:{q:"Tomás has used the projector in his community center for years. He offers to write the instructions for new volunteers. Is his experience a help or a risk?", options:["Only a help: experts write the best instructions","A help and a risk: he may skip steps that feel obvious to him","Only a risk: beginners should write instructions for beginners"], answer:1,
     reveal:"**Both.** Tomás knows what works, so his steps will be correct. But he does many small things without thinking: he knows where the remote is kept and which button to press twice. Those are the steps a new volunteer needs most, and the steps an expert forgets to write. The fix is to do the task slowly while writing, and then to test the steps with a beginner."},
   goals:["Plan instructions by doing the task yourself and noting every action","Use the parts of a good how-to: title, what you need, numbered steps, result and what to do if it fails","Write steps with one action each, starting with a verb, with conditions and warnings first","Add pictures, tables and a troubleshooting section where they help"],
   learn:[
    {h:"Instructions are for doing", body:[
      {lead:"People don’t read instructions the way they read a story. They read a step, do it, look back, and find their place again."},
      "A reader of instructions has one hand on the task and one eye on the text. They may be standing at a machine, holding a phone or cooking. Every time they look back, they must find their place. So instructions need short steps, numbers and the same words as the thing in front of them.",
      "In Unit 5 you met the basics in {{writing-patterns|patterns for the middle}}. List what the reader needs. Write one action per step, and start each step with a verb. Put a condition before the action, and say what success looks like. This lesson goes further: planning, writing each step, long procedures, warnings, and what to do when something goes wrong.",
      "A set of numbered steps that does one task is called a **[[procedure]]**. *Technical Writing Essentials* (section 7.8) covers instructions for the workplace, if you want to read more."
    ]},
    {h:"Before you write: do the task", body:[
      "Most bad instructions are written from memory. The writer knows the task so well that they skip what feels obvious. This is the **[[curse-of-knowledge|curse of knowledge]]**.",
      "Before you write, do the task once, slowly, from the very start. Write down every action, every button name exactly as it appears, and everything you check or wait for. If you can, watch a beginner do it, and note where they stop or ask a question.",
      {ex:"Turn on the projector. Connect your laptop.", label:"Written from memory"},
      {ex:"Take the remote from the drawer under the desk.\nPress Power on the remote. Wait about 30 seconds: the light turns blue.\nConnect the HDMI cable on the desk to your laptop.\nPress Source until “HDMI 1” appears on the wall.", label:"Written while doing the task"},
      "The first version is true, but a new volunteer would be stuck at once: where is the remote? Which cable? Why is nothing on the wall? The second version answers those questions in the order they come up.",
      "Also decide who the reader is. A first-time user needs every step. A regular user may only need a short list of reminders. If you have both, write for the first-time user, and use bold step openings so regular users can skim."
    ]},
    {h:"The parts of a how-to", body:[
      "Most good instructions have the same five parts.",
      {fig:'<svg viewBox="0 0 340 334"><rect class="d-lup" x="20" y="6" width="300" height="44" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle" font-weight="bold">1. Title: the task</text><text class="s" x="170" y="42" text-anchor="middle">How to set up the projector</text><rect class="d-panel" x="20" y="60" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="80" text-anchor="middle" font-weight="bold">2. Before you start</text><text class="s" x="170" y="96" text-anchor="middle">what it does, how long it takes,</text><text class="s" x="170" y="110" text-anchor="middle">what you need</text><rect class="d-gold" x="20" y="126" width="300" height="100" rx="8" stroke-width="2"/><text x="170" y="146" text-anchor="middle" font-weight="bold">3. Numbered steps</text><text class="s" x="40" y="168">1. One action, starting with a verb</text><text class="s" x="40" y="186">2. Warning first, then the action</text><text class="s" x="40" y="204">3. What the reader sees next</text><text class="s" x="40" y="220">…</text><rect class="d-sage" x="20" y="236" width="300" height="40" rx="8" stroke-width="2"/><text x="170" y="254" text-anchor="middle" font-weight="bold">4. The result</text><text class="s" x="170" y="270" text-anchor="middle">what success looks like</text><rect class="d-rose" x="20" y="286" width="300" height="40" rx="8" stroke-width="2"/><text x="170" y="304" text-anchor="middle" font-weight="bold">5. If something goes wrong</text><text class="s" x="170" y="320" text-anchor="middle">problems and fixes</text></svg>', alt:"Five boxes from top to bottom. 1. Title: the task, for example How to set up the projector. 2. Before you start: what it does, how long it takes, what you need. 3. Numbered steps: one action starting with a verb; warning first, then the action; what the reader sees next. 4. The result: what success looks like. 5. If something goes wrong: problems and fixes.", cap:"The five parts of a how-to, in the order the reader needs them."},
      {list:["**A title that names the task**, often “How to…” Readers check that they have the right page.","**Before you start:** one line on what the steps do and how long they take, and a list of what the reader needs. Nobody wants to find out at step 6 that they need a screwdriver.","**Numbered steps**, one action each.","**The result:** “Your laptop screen now shows on the wall.” Without it, readers don’t know if they are finished.","**If something goes wrong:** the common problems and their fixes. Short tasks may need only one line."]}
    ]},
    {h:"Writing each step", body:[
      "Start each step with a verb in the **[[imperative-mood|imperative]]**, the form for giving instructions: *Press*, *Open*, *Pour*. Don’t write “You should press” or “The user presses.” The imperative is not rude in instructions; it is the normal, expected form, and it is the shortest.",
      {fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="6" y="10" width="128" height="52" rx="8" stroke-width="2"/><text x="70" y="32" text-anchor="middle">If the light</text><text x="70" y="50" text-anchor="middle">is red,</text><rect class="d-gold" x="140" y="10" width="76" height="52" rx="8" stroke-width="2"/><text x="178" y="41" text-anchor="middle" font-weight="bold">press</text><rect class="d-panel" x="222" y="10" width="112" height="52" rx="8" stroke-width="2"/><text x="278" y="41" text-anchor="middle">Reset.</text><text class="s" x="70" y="80" text-anchor="middle">condition first</text><text class="s" x="178" y="80" text-anchor="middle">verb</text><text class="s" x="278" y="80" text-anchor="middle">exact label</text><rect class="d-sage" x="40" y="98" width="260" height="40" rx="8" stroke-width="2"/><text x="170" y="123" text-anchor="middle">The light turns green.</text><text class="s" x="170" y="154" text-anchor="middle">the result: what the reader sees next</text></svg>', alt:"A step split into parts. First box: If the light is red, labeled condition first. Second box: press, labeled verb. Third box: Reset, labeled exact label. Below: The light turns green, labeled the result, what the reader sees next.", cap:"One step: the condition, the action, then the result."},
      "Follow two small rules. Use numbers, not bullets, so readers can say “I’m stuck at step 4.” And put the names of buttons and menus in **bold**, spelled exactly as they appear, so the reader can match text to screen."
    ]},
    {h:"Five habits for steps", body:[
      {table:[["Habit","Before","After"],["One action per step","Open the lid, remove the filter and rinse it.","1. Open the lid. 2. Remove the filter. 3. Rinse it under warm water."],["Condition first","Press Reset if the light is red.","If the light is red, press Reset."],["Place first","Press the small button on the back.","On the back, press the small button."],["Exact names","Go to the settings for the screen.","Tap **Settings**, then **Display**."],["Say the result","Press Start.","Press **Start**. The machine beeps twice."]]},
      "The last habit is the **[[step-result|result]]** of a step: what the reader should see, hear or feel next. It tells them the step worked, and it helps them find their place when they look back. You don’t need one after every step; add it after steps where something changes or where readers often wait and wonder."
    ]},
    {h:"Fix five steps", body:[
      {h:"Your turn 1"},
      "Rewrite these steps for a new coffee machine. Use paper or notes. You may split a step into several.",
      {ex:"1. The power button should then be pressed.\n\n2. Open the water tank, fill it to the line, put it back and close the lid.\n\n3. Press the cleaning button if the orange light is on.\n\n4. Press the big button. (Make sure there is a cup under the spout first!)\n\n5. Go to the menu and change the strength thing.", label:"Five steps to fix"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Press **Power**. The display lights up.\n\n2. Open the water tank.\n3. Fill it to the MAX line.\n4. Put the tank back.\n5. Close the lid.\n\n6. If the orange light is on, press **Clean**.\n\n7. Put a cup under the spout.\n8. Press the large **Brew** button.\n\n9. To change the strength, press **Menu**, then **Strength**.", label:"Models (the labels are examples; use the machine’s real ones)"},
      {list:["**Step 1** starts with the verb, and adds a result.","**Step 2** became four steps: open the tank, fill it, put it back and close the lid. Each one is a single action.","**The condition** (“if the orange light is on”) now comes first, so the reader checks before acting.","**The cup** was a warning in parentheses after the action. It is now its own step, before the action. A reader who has already pressed the button can’t go back.","**“The strength thing”** became exact menu names. If you don’t know the real labels, check the machine; don’t guess."]}
    ]},
    {h:"Long procedures and choices", body:[
      "Long lists of steps are hard to follow. Readers lose their place, and a mistake at step 4 may only show at step 19. When a procedure has more than about ten steps, split it into parts with headings: “Part 1: Set up the account,” “Part 2: Add your first item.” Each part ends at a point where the reader can stop and check.",
      "Choices need care. Don’t hide a decision inside a step. Put the condition at the start, and send the reader somewhere clear:",
      {ex:"3. If you already have an account, go to step 6.\n4. Tap **Create account**.\n5. Enter your email address and choose a password.\n6. Sign in.", label:"A choice inside a procedure"},
      "Keep jumps like this to a minimum. The guidelines say “Minimize cross-references” (Section III.d.6), because every “see step 6” or “see page 12” makes the reader leave and come back. If two kinds of reader need very different steps, write two short procedures instead of one long one with many jumps.",
      "If readers must choose between settings or options, a small table is often clearer than sentences. The guidelines advise tables “to make complex material easier to understand” (Section III.d.3)."
    ]},
    {h:"Warnings: before the step, never after", body:[
      "A warning after the step comes too late: the reader has already done it. Put each warning just before the step it belongs to, and make it stand out.",
      {ex:"5. Unplug the projector.\n(Note: wait until the fan stops first, or the lamp may be damaged.)", label:"Before: the warning comes too late"},
      {ex:"5. Wait until the fan stops. This takes about two minutes.\n**NOTICE:** Don’t unplug the projector while the fan is running. This can damage the lamp.\n6. Unplug the projector.", label:"After: the warning comes first"},
      "A good warning says three things: what the danger is, what could happen, and how to avoid it. Many product manuals start a warning with a **[[safety-signal-word|signal word]]** that shows how serious it is. In the United States these words often follow a set of safety standards called ANSI Z535:",
      {table:[["Signal word","What it means"],["DANGER","Will cause death or serious injury if not avoided"],["WARNING","Could cause death or serious injury"],["CAUTION","Could cause minor or moderate injury"],["NOTICE","Important, but not related to personal injury, for example damage to equipment"]]},
      "The projector example uses NOTICE because the risk is to the lamp, not to a person. Use warnings only where they matter. If every step has a warning, readers stop reading them, and they will miss the one that counts."
    ]},
    {h:"Pictures and tables", body:[
      "Some things are easier to show than to say: where a small button is, which way a part fits, what a screen should look like. *Technical Writing Essentials* (section 3.3) covers figures and tables in workplace writing. For instructions, three habits matter most:",
      {list:["**Put the picture next to the step it shows**, and mention it in the step: “Press the Reset button (see the picture).”","**Label what matters.** An arrow or a circle on the button is clearer than a photo of the whole machine.","**Keep words in the steps.** A picture helps, but some readers can’t see it, and a screen reader can’t describe a photo without alt text. Each step must make sense without the picture."]},
      "Screenshots go out of date when an app changes. If you use them, check them when the app updates, and keep the exact button names in the text too."
    ]},
    {h:"Write a how-to", body:[
      {h:"Your turn 2"},
      "Write instructions for a task you know well, for someone doing it for the first time. Choose something short (5 to 10 steps): cooking a simple dish, making a video call, planting seeds, setting an alarm, cleaning a filter. Don’t use a process from your work that is private or confidential.",
      {lab:"write", tool:"draft", task:"w1u8-l3-s2", textLabel:"Your brief", words:[80,300], t:"Your turn 2: a how-to",
       prompt:"Write a how-to for a short task you know well, for a first-time reader. Use a title, a line about what they need, numbered steps with one action each, and the result at the end. Then use Read aloud to listen to it, and fix any step that sounds unclear.",
       text:"**A how-to.**\n\nChoose a short task you know well (5 to 10 steps). Your reader has never done it, but they have everything they need in front of them.\n\nWrite:\n\n• a title that names the task (start the line with # to make a heading)\n\n• one line on what the steps do, and what the reader needs before they start\n\n• numbered steps (1., 2., 3.), one action each\n\n• the result: how the reader knows it worked\n\n• one line on what to do if it fails, if you know a common problem\n\nDo the task in your head, step by step, as you write.",
       rubric:["The title names the task, and before step 1 the reader learns what they need","Each step is numbered and starts with a verb or a condition","Each step has one action (a pair done together, such as “stir, then pour,” is fine)","Conditions and warnings come before the action they belong to","At least two steps say what the reader should see or hear next","The end says what success looks like"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"# How to cook white rice in a pot\n\nThese steps make about 3 bowls of rice in 30 minutes. You need 1 cup of long-grain white rice, 1½ cups of water, a pot with a lid and a fork.\n\n1. Put the rice in a bowl and cover it with cold water.\n2. Stir the rice with your hand, then pour the water away. Repeat until the water is almost clear.\n3. Put the rice and 1½ cups of fresh water in the pot.\n4. Heat the pot on high until the water boils.\n5. Turn the heat to low and put the lid on.\n6. Cook for 15 minutes. Don’t lift the lid: the steam cooks the rice.\n7. Turn off the heat. Leave the lid on for 10 more minutes.\n8. Take off the lid and stir the rice gently with a fork.\n\nThe rice is ready when it is soft and the water is gone. If there is still water in the pot, cook it on low for 3 more minutes.\n\nOther kinds of rice need different amounts of water. Check the package.", label:"A model how-to"},
      {list:["**The title and the first line** tell readers they have the right page, how long it takes and what to get ready.","**Every step starts with a verb** and has one action. Step 2 has two actions, but they are done together and repeated as one.","**Steps 2 and 4 say what to look for** (clear water, boiling water), so the reader knows when to go on.","**Step 6 explains why** in a few words. A short reason helps readers follow a rule that feels strange.","**The end says what success looks like** and gives one fix. The last line is honest about a limit of the instructions."]},
      "Did you use **Read aloud** in the lab? Instructions that sound clear when heard are usually clear when read."
    ]},
    {h:"When something goes wrong", body:[
      "Even good instructions can’t prevent every problem. A short **[[troubleshooting]]** section helps readers find the cause of a problem and fix it. It saves them from giving up or calling for help. Put it after the steps, or as a separate page for long procedures.",
      "The clearest form is a table with the problem as the reader sees it, and the fix as steps:",
      {table:[["If this happens","Do this"],["The display says “Descale”","Run the cleaning program (see “How to descale”)."],["No water comes out","Check that the tank is full and pushed in all the way."],["The coffee is too weak","Press **Strength** and choose a higher number."]]},
      "Write the problem in the reader’s words, the way they would describe it: “No water comes out,” not “Water flow failure.” Readers scan this column for their problem, so start each line with what they see."
    ]},
    {h:"A troubleshooting table", body:[
      {h:"Your turn 3"},
      "Write a troubleshooting table for the community center projector. Use paper or notes. Here are the facts a long-time volunteer gave you:",
      {list:["If the wall shows “No signal,” the projector is on the wrong input. Press **Source** until “HDMI 1” appears.","A flashing red light means the projector is too hot. It turns itself off. Wait 10 minutes, then turn it on again.","If the remote does nothing, the batteries may be empty. New batteries are in the drawer under the desk.","If the picture is blurry, turn the focus ring next to the lens."]},
      "Write two columns: what the volunteer sees, and what to do. Start each problem with what they see.",
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {table:[["If you see this","Do this"],["The wall says “No signal”","Press **Source** until “HDMI 1” appears."],["The light flashes red, and the projector turns off","It is too hot. Wait 10 minutes, then press **Power**."],["The remote does nothing","Put in new batteries. They are in the drawer under the desk."],["The picture is blurry","Turn the focus ring next to the lens."]]},
      {list:["**Each problem starts with what the volunteer sees**, in their words: “The remote does nothing,” not “Remote battery failure.”","**Each fix is an action**, with exact button names in bold.","**The flashing light** includes the cause in a few words, so the volunteer doesn’t worry that they broke it."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Writing from memory","Do the task while you write, or watch a beginner"],["Several actions in one step","One action per step"],["“You should press” or “The user presses”","“Press”"],["A condition or warning after the action","Put it first"],["“The settings thing”","Exact names, in bold, as they appear"],["No result and no ending","Say what the reader sees, and what success looks like"],["A warning on every step","Warnings only where they matter"]]}
    ]},
    {h:"Key words", body:[{terms:["procedure","imperative-mood","step-result","safety-signal-word","curse-of-knowledge","troubleshooting"]}]}
   ],
   try:[
    {id:"w1u8-l3-x1", after:0, type:"mcq", q:"Why do instructions need short, numbered steps more than most other writing?", options:[
      {t:"Because readers move between the text and the task, and must find their place again", ok:true, why:"Numbers and short steps make it easy to look back and continue."},
      {t:"Because instructions are always read on small screens", why:"They are read on paper, screens and labels. The reason is how people use them."},
      {t:"Because numbered lists look more professional", why:"Looks are not the reason. Numbers help readers keep their place and refer to a step."},
      {t:"Because readers of instructions read more slowly and carefully than readers of other kinds of text", why:"Speed isn’t the point. They switch between reading and doing."}]},
    {id:"w1u8-l3-x2", after:1, type:"mcq", q:"Nia must write instructions for the new copier at her office. She has used it for a week. What should she do first?", options:[
      {t:"Copy the steps from the manufacturer’s 80-page manual", why:"The manual covers everything; her readers need the few tasks they do."},
      {t:"Do a common task slowly, noting every action and button name, or watch a new user", ok:true, why:"This catches the steps an experienced user does without thinking."},
      {t:"Write the steps from memory, then ask her manager to read and approve them before she shares them", why:"Writing from memory is how steps get skipped. Approval doesn’t test them."},
      {t:"Start with a paragraph about the copier’s features", why:"Readers want to do a task, not learn the features."}]},
    {id:"w1u8-l3-x3", after:2, type:"order", q:"Put the parts of a how-to in the order the reader needs them.", items:[
      {t:"A title that names the task", why:"Readers check they have the right page."},
      {t:"What the steps do and what you need", why:"Readers get ready before they start."},
      {t:"Numbered steps", why:"This is the task itself."},
      {t:"The result: what success looks like", why:"Readers learn that they are finished."},
      {t:"What to do if something goes wrong", why:"Help for readers who didn’t succeed comes last."}]},
    {id:"w1u8-l3-x4", after:4, type:"mcq", q:"Which step is written best?", options:[
      {t:"The user should then press the green button.", why:"It is wordy, and it talks about “the user” instead of to the reader."},
      {t:"Press **Start**. The light turns green.", ok:true, why:"It has a verb first, the exact label, and the result."},
      {t:"Pressing the green button is the next thing that needs to happen.", why:"The action is hidden in a noun phrase."},
      {t:"You might want to press the green button now.", why:"It sounds optional. If the step is needed, say so."}]},
    {id:"w1u8-l3-x5", after:4, type:"spot", q:"Tap the steps that break a habit from this lesson.", ask:"needs fixing", parts:[
      {t:"1. Open the app.", flag:false, why:"It has one action, and it starts with a verb."},
      " ",
      {t:"2. Tap Settings, choose Profile, change your photo and save it.", flag:true, why:"This step has four actions. Split it."},
      " ",
      {t:"3. Tap Save if you changed your email address.", flag:true, why:"The condition comes after the action. Write: “If you changed your email address, tap Save.”"},
      " ",
      {t:"4. Tap Done. A green check mark appears.", flag:false, why:"It gives one action and its result."}]},
    {id:"w1u8-l3-x6", after:4, type:"mcq", q:"Why should button names in instructions be spelled exactly as they appear, often in bold?", options:[
      {t:"So readers can match the text with the words on the screen", ok:true, why:"Readers look for the same word. A different word makes them stop and guess."},
      {t:"Because bold text is easier to translate", why:"Bold doesn’t help translation. The point is matching text to the screen."},
      {t:"So the instructions look more technical", why:"Exact names are there to help readers, not to look technical."},
      {t:"Because every word in a step should be bold, so that readers see all of it", why:"Only the names readers must find are bold; bolding everything means nothing stands out."}]},
    {id:"w1u8-l3-x7", after:7, type:"mcq", q:"Pavel’s instructions for setting up a new laptop have 26 steps in one list. Readers get lost. What is the best fix?", options:[
      {t:"Cut the instructions to 10 steps by leaving out the steps that experienced users don’t need", why:"Readers still need every step; cutting them causes new problems."},
      {t:"Turn the list into paragraphs so it looks shorter", why:"Paragraphs make steps harder to find."},
      {t:"Use bullets instead of numbers", why:"Without numbers, readers lose their place more easily."},
      {t:"Split the steps into parts with headings, each ending where readers can check their work", ok:true, why:"Short parts with headings help readers keep their place and catch mistakes early."}]},
    {id:"w1u8-l3-x8", after:8, type:"mcq", q:"Where should a warning go in a list of steps?", options:[
      {t:"In a list of all warnings at the end of the document", why:"Readers may never reach it, and by then it is too late."},
      {t:"Right after the step it applies to", why:"The reader has already done the step."},
      {t:"Just before the step it applies to", ok:true, why:"The reader sees the warning before acting."},
      {t:"In small print at the bottom of the page", why:"Warnings need to stand out, not hide."}]},
    {id:"w1u8-l3-x9", after:8, type:"match", q:"Match each signal word with its usual meaning in product manuals.", pairs:[
      ["DANGER","Will cause death or serious injury if not avoided","It is the most serious level."],
      ["WARNING","Could cause death or serious injury","The harm is serious, but not certain."],
      ["CAUTION","Could cause minor or moderate injury","This is a lower risk to people."],
      ["NOTICE","Important, but not related to personal injury, for example damage to equipment","It is not used for risks to people."]]},
    {id:"w1u8-l3-x10", after:12, type:"sort", q:"Is each line written the way a reader would describe the problem, or in technical words the reader may not use?", buckets:["Reader’s words","Technical words"], items:[
      {t:"No water comes out", b:0, why:"This is what the reader sees."},
      {t:"Water flow failure", b:1, why:"A reader is unlikely to look for these words."},
      {t:"The screen stays black", b:0, why:"This is exactly what the reader notices."},
      {t:"Display initialization error", b:1, why:"It is technical; write what the reader sees instead."},
      {t:"The remote does nothing", b:0, why:"This is the reader’s description of the problem."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Fix real instructions", how:["Find one set of instructions you have used recently: a recipe, a product manual, a sign by a machine, a help page.","Mark one step with two actions, one condition or warning that comes too late, and one missing result.","Rewrite those steps."]},
      {t:"Write steps someone needs", how:["Think of something people often ask you how to do: at home, at work or in a club.","Do the task slowly and write the steps as you go.","Give the steps to the next person who asks, and notice where they stop."]},
      {t:"Reflect", how:["Which habit from this lesson was hardest: one action per step, conditions first, or saying the result?","What is the most confusing instruction you have ever followed? What would have fixed it?"]}
     ],
     proof:"Five fixed coffee machine steps, a how-to in the Writing Lab, a troubleshooting table for the projector, and one real set of instructions improved."},
   read:[
    {book:"twe2", where:"Section 7.8 “Instructions”", note:"How to plan and write instructions, with the parts of a full set of instructions."},
    {book:"twe2", where:"Section 3.3 “Figures and Tables”", note:"Optional. How to label and place figures and tables in workplace writing."},
    {book:"fplg", where:"Section III.d “Other aids to clarity” (2. Use lists · 3. Use tables to make complex material easier to understand · 6. Minimize cross-references)", note:"Optional. Short sections with examples."}
   ]
  },
  /* ===================== LESSON 4 · Forms, notices and letters ===================== */
  {id:"w1u8-l4", title:"Forms, notices and letters", minutes:65,
   hook:{q:"A sign on a door says: “Do not use this door.” What would help readers most?", options:["Larger letters","A line saying which door to use instead","The date the sign was put up"], answer:1,
     reveal:"**A line saying which door to use.** A sign that only says *don’t* leaves the reader standing there, wondering what to do. “Please use the side door” gives them an action. A few words of reason (“The main door is being repaired”) also help people accept it. This lesson is about short, practical texts like this one: forms, notices, signs and letters that people must act on."},
   goals:["Write form questions that ask only what you need, in plain words, with a reason where it helps","Write error messages that say how to fix the problem","Write notices and signs that say what to do, not only what not to do","Order a letter about a decision: the news, the reason, what the reader can do, and where to get help"],
   learn:[
    {h:"Short texts that people must act on", body:[
      {lead:"Forms, notices, signs and letters are short, but readers must act on them, often in a hurry or under stress."},
      "A wrong answer on a form can delay a payment for weeks. A sign that people misread can send them the wrong way, or into danger. A letter about a decision can worry someone for days if they can’t tell what it means for them. These texts are short, so every word matters.",
      "Everything from lessons 1 to 3 applies: write for the reader and their task, use “you” and “we,” be clear about must and can, and write for every reader. This lesson adds what is special about each kind of text.",
      "For the design of forms on screens (labels, fields and buttons), see {{forms-and-navigation}} in the Design track. This lesson is about the words."
    ]},
    {h:"Forms: ask like a person", body:[
      "A form is a conversation in writing. You ask; the reader answers. Good forms sound like a polite person asking clear questions.",
      {list:["**Ask only what you need.** Every question costs the reader time, and some feel private. If you collect personal information, collect only what you need for a clear purpose. This idea is called **[[data-minimization|data minimization]]**, and some privacy laws require it.","**Say why you ask**, when the reason isn’t obvious: “We ask for your phone number so we can text you if a class is canceled.”","**Ask one thing at a time.** “Phone/email” is two questions with a slash.","**Use plain questions or clear labels**, not codes: *Date of birth*, not *DOB*.","**Give answer options that fit everyone**, including “Other” or “I’d rather not say” where it makes sense.","**Show the format you need** in a short **[[hint-text|hint]]**: “For example, March 27, 1990.”"]},
      {table:[["Before","After"],["DOB:","Are you 18 or older? (Yes / No)"],["Marital status:","(cut: the class doesn’t need it)"],["Tel/email:","How should we contact you if a class is canceled? (Text message / Email)"],["Dietary restrictions? Y/N","Is there any food you can’t eat? Tell us, so we can plan the menu."],["Have you not attended before? Y/N","Is this your first class with us? (Yes / No)"]]},
      "The first row shows a useful trick: if you only need to know whether someone is an adult, ask that, not their full date of birth."
    ]},
    {h:"Error messages: say how to fix it", body:[
      "When a reader makes a mistake on a form, the message they see should tell them how to fix it. It should not blame them or use codes.",
      {table:[["Before","After"],["Invalid input.","Enter your phone number using only numbers, for example 5550142."],["Error 402: required field.","Enter your email address, so we can send your ticket."],["You entered an invalid date.","Enter a date in the future, such as June 15, 2027."]]},
      "Good error messages follow the same rules as instructions: start with a verb, use the reader’s words, and give an example when the format is strict. The Design track’s lesson on forms ({{forms-and-navigation}}) shows where to place them on a screen."
    ]},
    {h:"Rewrite a sign-up form", body:[
      {h:"Your turn 1"},
      "Rewrite the questions on a sign-up form for a community cooking class. The lab opens the form for you.",
      {lab:"write", tool:"draft", task:"w1u8-l4-s1", start:"form-questions", textLabel:"Your brief", words:[40,180], t:"Your turn 1: a sign-up form",
       prompt:"Rewrite the cooking class sign-up form. Cut questions the kitchen doesn’t need, write each question in plain words, give answer options, and add a short reason where it helps.",
       text:"**A sign-up form.**\n\nThe Westside Community Kitchen runs free cooking classes for adults. The lab opens its sign-up form, with eight questions.\n\n**What the kitchen really needs to know:** the person’s name; whether they are 18 or older; how to contact them if a class is canceled; any food they can’t eat, so the cook can plan; whether this is their first class (new people get a free apron); and an emergency contact (the kitchen’s insurance requires this).\n\n**Your job:** rewrite the form. Cut what the kitchen doesn’t need. Write the rest as plain questions with answer options.",
       rubric:["I cut the questions the kitchen doesn’t need","I asked “18 or older?” instead of the full date of birth","Each question asks one thing, with no slash and no Y/N codes","The food question lets people say what they can’t eat","The first-class question has no double negative","At least one question says why we ask"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Sign up for a cooking class\n\n1. What is your name?\n2. Are you 18 or older? (Yes / No) Our classes are for adults.\n3. How should we contact you if a class is canceled? (Text message / Email) Your number or email:\n4. Is there any food you can’t eat? Tell us, so we can plan the menu.\n5. Is this your first class with us? (Yes / No) New students get a free apron.\n6. Who should we contact in an emergency? Name and phone number (our insurance requires this):", label:"A model form"},
      {list:["**Marital status and occupation are gone.** The kitchen doesn’t use them, so asking is a cost with no benefit.","**“Are you 18 or older?”** gives the kitchen what it needs and asks for less personal information.","**Each question asks one thing**, offers clear choices and, where a question might feel personal, says why.","**“Full legal name of applicant”** became “What is your name?” If the kitchen needed a legal name, it would say why."]}
    ]},
    {h:"Notices and signs", body:[
      "A notice or a sign is read in passing: in a hallway, by an elevator, on a door. Most readers give it a few seconds. So the most important words must be first and largest.",
      {fig:'<svg viewBox="0 0 340 268"><rect class="d-panel" x="10" y="6" width="320" height="256" rx="10" stroke-width="2"/><text x="170" y="38" text-anchor="middle" font-weight="bold">Please use the side entrance</text><text class="s" x="170" y="58" text-anchor="middle">1. Title: what to do</text><path class="d-ink" d="M30 70 H310" stroke-width="1" stroke-dasharray="4 4"/><text x="170" y="94" text-anchor="middle">From June 2 to June 20</text><text class="s" x="170" y="112" text-anchor="middle">2. When and where</text><path class="d-ink" d="M30 124 H310" stroke-width="1" stroke-dasharray="4 4"/><text x="170" y="148" text-anchor="middle">The main door is being repaired.</text><text class="s" x="170" y="166" text-anchor="middle">3. Why, in a few words</text><path class="d-ink" d="M30 178 H310" stroke-width="1" stroke-dasharray="4 4"/><text x="170" y="202" text-anchor="middle">Need step-free access?</text><text x="170" y="222" text-anchor="middle">Call 555-0142 and we will help.</text><text class="s" x="170" y="242" text-anchor="middle">4. Help for people who can’t follow it</text></svg>', alt:"A notice in four parts, separated by dashed lines. Title, labeled what to do: Please use the side entrance. Then, labeled when and where: From June 2 to June 20. Then, labeled why in a few words: The main door is being repaired. Last, labeled help for people who can’t follow it: Need step-free access? Call 555-0142 and we will help.", cap:"A notice in four parts: the action, when, why, and help."},
      {list:["**A title that says what to do or what is happening**, like the {{headings-and-sections|statement headings}} in Unit 5: “Water off on Tuesday,” not “Notice” or “Important information.”","**When and where**, as exact as possible.","**Why**, in a few words. People often follow a rule more easily when they know the reason.","**Help** for people who can’t follow the instruction: someone who can’t use stairs, someone who needs the water for medical reasons."]},
      "Write a **[[positive-instruction|positive instruction]]** where you can: say what to do, not only what not to do. “Please use the side entrance” works better than “Do not use this door,” because it gives the reader somewhere to go. Keep *do not* for real dangers, where the forbidden action is the message: “Do not touch: hot surface.”"
    ]},
    {h:"Write an elevator sign", body:[
      {h:"Your turn 2"},
      "Write a sign for the door of an elevator that is out of service. Use 40 words or fewer. Use paper or notes.",
      {list:["Elevator B, near the mailboxes, is out of service from Monday, October 4, to Friday, October 8.","A new motor is being installed.","Residents can use Elevator A, at the other end of the hall, or the stairs.","Anyone who needs help, for example with heavy items or because they can’t use the stairs, can call the building office at 555-0164."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Please use Elevator A or the stairs\n\nElevator B is closed from Monday, October 4, to Friday, October 8, for a new motor. Elevator A is at the other end of the hall.\n\nNeed help? Call the building office: 555-0164.", label:"A model sign (40 words)"},
      {list:["**The title is the action.** A resident who reads only the first line knows what to do.","**The dates have days and months as words.** No one has to guess.","**The reason is a few words**: “for a new motor.”","**Help is short and specific.** It doesn’t list every kind of need; it gives one number for all of them.","**“Out of service”** is common on signs, but “closed” is shorter and every reader knows it. Either is fine."]}
    ]},
    {h:"Letters about decisions", body:[
      "Letters from organizations often carry a decision: an application approved or refused, a fee that changes, a service that ends. Readers want four things, usually in this order:",
      {ol:["**The decision or the news.** What happened?","**The reason**, in plain words.","**What the reader can do**, with a deadline: ask for a review, send a missing document, choose another option.","**Where to get help**, with real contact details and times."]},
      "Leila works for a city parking office. Her old letters started with three sentences about the permit program and gave the decision in paragraph three. Her new letters start with the decision. Bad news is still bad, but a reader who knows at once where they stand can start to deal with it.",
      "In a letter with bad news, many writers add one short, sincere line before or after the decision: “Thank you for your application.” Keep it to one line. A long warm-up only makes the reader search for the news. Unit 7 covers hard messages, such as saying no and apologizing, in more detail.",
      {tip:"If a letter has a deadline, put it in the letter twice. Give it once where you explain what the reader can do. Give it again in bold, near the top or in the subject line."}
    ]},
    {h:"Put a letter in order", body:[
      {h:"Your turn 3"},
      "These four paragraphs come from Leila’s letter about a parking permit, but they are in the wrong order. Use paper or notes.",
      {ex:"A. If you think we made a mistake, you can ask us to look at your application again. Send us a copy of a bill or bank statement that shows your name and your address on Elm Street by June 30.\n\nB. We could not approve your application for a residential parking permit.\n\nC. If you have questions, call us at 555-0175, Monday to Friday, 9 a.m. to 5 p.m.\n\nD. This is because the lease you sent does not show your current address. The permit is only for people who live on Elm Street.", label:"Four paragraphs"},
      {ol:["Write the letters A to D in the order the reader needs them.","Write a subject line or title for the letter that states the point."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Order: B, D, A, C.\n\nTitle: Your parking permit application: not approved yet. You can send a new document by June 30.", label:"Model"},
      {list:["**B** is the decision, so it comes first.","**D** gives the reason. Without it, the reader can’t know what to fix.","**A** says what the reader can do, with a clear deadline and an exact list of what to send.","**C** is help: a number and the times someone answers.","**The title** gives the decision and the deadline. “Not approved yet” is honest: the reader still has a chance. A shorter title (“Parking permit: please send a new document by June 30”) also works."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Asking for information you don’t need","Ask only what you need, and say why"],["Codes and slashes on forms (DOB, Y/N, tel/email)","Plain questions, one thing at a time"],["“Invalid input”","Say what to enter, with an example"],["A notice titled “Notice”","A title that says what to do or what is happening"],["Signs that say only what not to do","Say what to do instead"],["The decision in paragraph three","The decision first, then the reason, the options and help"]]}
    ]},
    {h:"Key words", body:[{terms:["data-minimization","positive-instruction","hint-text","statement-heading"]}]}
   ],
   try:[
    {id:"w1u8-l4-x1", after:1, type:"mcq", q:"A book club’s online sign-up form asks for name, email, marital status and the book genres people like. Which question should it cut?", options:[
      {t:"Name", why:"The club needs to know who is joining."},
      {t:"Email", why:"The club needs a way to send news."},
      {t:"Marital status", ok:true, why:"A book club has no use for it. Asking costs time and feels private."},
      {t:"Book genres", why:"This helps the club choose books, so it has a purpose."}]},
    {id:"w1u8-l4-x2", after:1, type:"mcq", q:"A sports club must check that players are at least 16. Which form question is best?", options:[
      {t:"DOB (MM/DD/YYYY):", why:"It uses a code and a strict format, and it asks for more information than the club needs."},
      {t:"Please state your exact date of birth for our records.", why:"The club only needs to know about the age limit."},
      {t:"Are you 16 or older? (Yes / No)", ok:true, why:"It asks for exactly what the club needs, in plain words."},
      {t:"Age/DOB:", why:"It uses a slash and a code. It asks two questions in one, and neither is clear."}]},
    {id:"w1u8-l4-x3", after:1, type:"sort", q:"A swimming class for children collects information from parents. Does the class **need** each item, or should it **cut** it?", buckets:["Needs it","Cut it"], items:[
      {t:"The child’s name", b:0, why:"Teachers need to know who is in the class."},
      {t:"A parent’s phone number for emergencies", b:0, why:"This is a clear safety reason."},
      {t:"Whether the child can already swim", b:0, why:"It decides which group the child joins."},
      {t:"The parent’s job", b:1, why:"It has nothing to do with the class."},
      {t:"The family’s income", b:1, why:"A class doesn’t need it, and it is very private. (A class with reduced fees could ask a simple yes-or-no question and say why.)"}]},
    {id:"w1u8-l4-x4", after:2, type:"mcq", q:"A reader types a date in the wrong format. Which error message helps most?", options:[
      {t:"Invalid date.", why:"It says something is wrong but not how to fix it."},
      {t:"Error 17: date format mismatch.", why:"It gives a code and technical words, but no fix."},
      {t:"You made a mistake. Please try again.", why:"It blames the reader and doesn’t say what to change."},
      {t:"Enter the date like this: June 15, 2027.", ok:true, why:"It starts with a verb and shows the format with an example."}]},
    {id:"w1u8-l4-x5", after:5, type:"mcq", q:"Which sign gives a positive instruction?", options:[
      {t:"Do not park here.", why:"It says only what not to do. Where should drivers go?"},
      {t:"Please park in the lot behind the building.", ok:true, why:"It tells drivers what to do instead."},
      {t:"Parking here is not permitted at any time.", why:"It still says only what not to do, in more words."},
      {t:"No parking.", why:"It is short and common, but it gives no alternative."}]},
    {id:"w1u8-l4-x6", after:5, type:"order", q:"Put the parts of this notice in the order from the lesson.", items:[
      {t:"Water off on Tuesday", why:"The title says what is happening."},
      {t:"Tuesday, March 9, from 9 a.m. to 1 p.m.", why:"This says when, as exactly as possible."},
      {t:"A broken pipe is being repaired.", why:"This gives the reason in a few words."},
      {t:"Need water for medical reasons? Call the office at 555-0131.", why:"Help for people who can’t simply wait."}]},
    {id:"w1u8-l4-x7", after:5, type:"spot", q:"Tap the parts of this notice that need fixing.", ask:"needs fixing", parts:[
      {t:"NOTICE", flag:true, why:"This title says nothing. Use the action: “Gym closed Saturday.”"},
      " ",
      {t:"The gym will be closed on Saturday, May 15.", flag:false, why:"This gives clear news and an exact date."},
      " ",
      {t:"Do not come to the gym.", flag:true, why:"This says only what not to do. Say what members can do instead, for example “The pool is open as usual.”"},
      " ",
      {t:"The floor is being replaced.", flag:false, why:"This is a short reason."}]},
    {id:"w1u8-l4-x8", after:8, type:"mcq", q:"A letter tells someone that their request for a later payment date was refused. What should come first?", options:[
      {t:"The decision, perhaps after one short line of thanks", ok:true, why:"The reader learns at once where they stand."},
      {t:"The phone number for questions", why:"Help is useful, but the reader first needs to know the decision."},
      {t:"Three sentences about the history of the payment rules", why:"Background delays the news the reader is waiting for."},
      {t:"A list of all the options the reader has", why:"Options make sense only after the reader knows the decision and the reason."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Look at a form", how:["Find a form you have filled out recently, on paper or online: a sign-up, an order, an appointment.","For each question, ask: does the organization need this? Is it one question? Is it in plain words?","Rewrite the two weakest questions."]},
      {t:"Fix a sign or notice", how:["Find a sign or notice that only says what not to do, or one titled “Notice” or “Important.”","Rewrite it with a title that says what to do, when, why and where to get help.","If it is your sign (at home, at work, in a club), put up the new one."]},
      {t:"Reflect", how:["Which forms make you stop and wonder what they want? What would fix them?","When you write a letter with bad news, where do you usually put the news?"]}
     ],
     proof:"A rewritten sign-up form in the Writing Lab, an elevator sign, the parking letter in order with a title, and one real form or notice improved."},
   read:[
    {book:"fplg", where:"Section III.d “Other aids to clarity” (1. Use examples · 5. Use emphasis to highlight important concepts · 7. Design your document for easy reading)", note:"How examples, emphasis and layout help readers act."},
    {book:"dgpl", where:"Guide 3: “Design for understanding”", note:"Optional. How layout and design support plain words."}
   ]
  },
  /* ===================== LESSON 5 · Test with readers ===================== */
  {id:"w1u8-l5", title:"Test with readers, and your final guide", minutes:70,
   hook:{q:"A readability tool says Dmitri’s instructions are at a grade 5 level: very easy. Does that show that readers can follow them?", options:["Yes: a low grade means the text is clear","No: the score counts word and sentence length, not whether readers can do the task","No: grade 5 is too simple for adults"], answer:1,
     reveal:"**No.** A readability formula counts how long the sentences are and how long the words are. It can’t see whether the steps are in the right order, whether a step is missing, or whether the reader knows what “the hub” is. Only a reader can show you that. This lesson is about testing your writing with real people, and then using what you learn in your final guide."},
   goals:["Explain what readability scores can and can’t tell you","Run a paraphrase test: ask a reader to say a text in their own words","Watch a reader use your instructions, and note where they stop","Fix what a test shows, and compare your final guide with your starting guide"],
   learn:[
    {h:"Why test your writing?", body:[
      {lead:"You can’t read your own writing as a stranger. A tester can."},
      "When you read your own text, you already know what it means, so you can’t see where it is unclear. Lesson 3 called this the curse of knowledge. The only way around it is to give the text to someone who doesn’t know what you meant, and watch what happens.",
      "The *Federal Plain Language Guidelines* end with a section called “Test” (Section V). It describes three ways to test: **paraphrase testing**, **usability testing** and **controlled comparative studies**. It also gives examples of testing that worked, from the Veterans Benefits Administration and the National Cancer Institute. Digital.gov’s newer guides also end with a guide on testing for understanding.",
      "Testing sounds like something for big organizations, but the simplest tests need only one reader and a pen. This lesson shows how."
    ]},
    {h:"Readability scores: a rough flag", body:[
      "In Unit 2 you met the **[[readability-formula|readability formula]]**, such as Flesch–Kincaid. It gives a grade level from two numbers: average sentence length and average word length (in syllables). The Writing Lab shows an estimate like this.",
      {warn:"**A myth:** “A low readability score means a text is clear.” It doesn’t. The formulas were made to rate texts for groups of readers, such as schoolchildren or, for Flesch–Kincaid (1975), US Navy enlisted personnel. They can’t see meaning, order, layout, missing steps or the reader’s background. In a 2000 article, the usability expert Janice Redish argued that the formulas have even more limits than the researcher George Klare had described, and that testing with real users is better."},
      "Look at two versions of the same instruction:",
      {ex:"Turn off the power. Wait. Open the cover. Pull the tab. Close it.", label:"A very low score, but unclear"},
      {ex:"Turn off the power and wait until the fan stops. Then open the cover, pull the green tab toward you, and close the cover.", label:"A higher score, but clearer"},
      "The first version gets a very easy score because its sentences and words are short. But wait for what? Which tab? Close what? The second version is longer and scores harder, but a reader can follow it.",
      "So use a readability score as a rough flag: if the grade is very high, look for long sentences and long words. Never cut a text just to lower the score. Shortening can remove the words that make it clear, such as *because*, *until* and the names of things."
    ]},
    {h:"Paraphrase testing", body:[
      "In a **[[paraphrase-testing|paraphrase test]]**, a reader reads part of your text, then tells you in their own words what it means and what they would do. You compare their words with what you meant.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="w8a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="60" y="6" width="220" height="44" rx="8" stroke-width="2"/><text x="170" y="33" text-anchor="middle">1. A reader reads it once</text><path class="d-ink" d="M170 52 V72" stroke-width="2" marker-end="url(#w8a2)"/><rect class="d-gold" x="60" y="76" width="220" height="58" rx="8" stroke-width="2"/><text x="170" y="100" text-anchor="middle">2. They say it in</text><text x="170" y="120" text-anchor="middle">their own words</text><path class="d-ink" d="M170 136 V156" stroke-width="2" marker-end="url(#w8a2)"/><rect class="d-panel" x="60" y="160" width="220" height="58" rx="8" stroke-width="2"/><text x="170" y="184" text-anchor="middle">3. You compare it</text><text x="170" y="204" text-anchor="middle">with what you meant</text><path class="d-ink" d="M170 220 V240" stroke-width="2" marker-end="url(#w8a2)"/><rect class="d-sage" x="60" y="244" width="220" height="44" rx="8" stroke-width="2"/><text x="170" y="271" text-anchor="middle">4. You fix the gaps</text><path class="d-ink" d="M58 266 H22 V28 H56" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#w8a2)"/><text class="s" x="14" y="150" text-anchor="middle" transform="rotate(-90 14 150)">test again</text></svg>', alt:"Four boxes in a loop. 1. A reader reads it once. 2. They say it in their own words. 3. You compare it with what you meant. 4. You fix the gaps. A dashed arrow labeled test again goes from box 4 back to box 1.", cap:"A paraphrase test, repeated with a new reader after each fix."},
      {ol:["Choose a short part that matters: a rule, a deadline, a warning.","Ask the reader to read it once, the way they normally would.","Ask: “In your own words, what does this say? What would you do now?”","Listen and write down their words. Don’t correct them, and don’t explain.","Where their words differ from what you meant, the text needs work. It is never the reader’s fault."]},
      "A paraphrase test is quick and needs no equipment. It is good for letters, notices, rules and anything with a condition or a deadline."
    ]},
    {h:"Watching someone use it", body:[
      "For instructions and forms, the best test is to watch someone use them. This is a **[[usability-test|usability test]]**. Give the reader a real task (“Use these steps to connect your laptop to the projector”), then watch.",
      {list:["**Don’t help.** If you explain, you are testing yourself, not the text. If the reader is really stuck, note where, then help, and move on.","**Ask them to think aloud**: to say what they are looking for and what they expect as they go. This is a **[[think-aloud-test|think-aloud]]** test.","**Note where they stop, read again, go back or make a mistake.** Each of those is a place to fix.","**Afterward, ask one or two questions**: “What was hardest?” “Was anything missing?”"]},
      "One or two readers already find many problems. The Design track’s lesson on testing ({{small-budget-testing}}) shows how to plan a small test. Large organizations also run a **[[controlled-comparison|controlled comparison]]**. They give two versions of a text to two groups of readers, and measure which version works better. That needs many readers and careful planning, so it is mostly used for forms and letters that go to thousands of people."
    ]},
    {h:"Run a quick test", body:[
      {h:"Your turn 1"},
      "Test one text from this unit with a real reader: your how-to from lesson 3, your sign-up form from lesson 4 or your elevator sign. Choose a reader who hasn’t seen it: a friend, a family member or a coworker.",
      {ol:["For a how-to or a form, ask them to do the task, or to talk you through how they would do it. For a sign or a letter, run a paraphrase test.","Watch and listen. Don’t help or explain. Write down every place where they stop, ask or go wrong.","Ask: “What was hardest?”","Write down two changes you will make."]},
      "If no one is available, use the **Read aloud** tool in the Writing Lab and listen to your text the next day, as if you were a stranger. It is not as good as a real reader, but it is better than no test. If you can’t test now, do it later: you can go on with the lesson.",
      "Notes on what people often find are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What testers often find.** Compare your notes with this list.",
      {list:["**A step that the writer does without thinking is missing**: taking the remote from the drawer, or pressing a button twice.","**A word that the writer knows and the reader doesn’t**: a name for a part, an abbreviation, a menu label that has changed.","**A condition the reader didn’t notice**, because it came after the action or in the middle of a long sentence.","**The reader stops at the end and asks, “Is that it?”** because the text doesn’t say what success looks like.","**On a form, a question that the reader can’t answer**, because none of the options fits them."]},
      "If your tester found nothing, that is good news, but try one more reader. One person can’t show every problem."
    ]},
    {h:"From test to fix", body:[
      "Each kind of problem has a usual fix. Most of them come from earlier lessons in this unit.",
      {table:[["What you saw","A likely fix"],["The reader skipped or missed a step","Split the step so each step has one action, and number every step"],["The reader asked, “Where is it?”","Add the place first: “On the back, press…”"],["The reader did something, then read the warning","Move the warning before the step"],["The reader misread a word or a date","Use a plainer word or define it once, and write the month as a word"],["The reader asked, “Do I have to?”","Use must, need to or can"],["The reader finished but wasn’t sure","Add the result: what success looks like"]]},
      "After you fix the text, test it again with a new reader. A reader who has already seen the text can’t test it a second time: they know too much now, just like the writer."
    ]},
    {h:"Your final guide", body:[
      "In lesson 1 you wrote a guide for new members of the Northside Tool Library. Now write it again, using everything from this unit. When you finish, tap **⇄ Before and after** at the top of the task to see your starting guide and your final guide. Try not to look at your starting guide until you finish.",
      {h:"Your turn 2"},
      {lab:"write", tool:"draft", task:"w1u8-l1-s0-after", textLabel:"Your brief", words:[120,250], t:"Final task: a guide to the tool library",
       prompt:"Write the tool library guide again, using this unit: the task first, “you” and “we,” must and can, clear dates and times, numbered steps, and the warning before the step it belongs to. When you finish, tap ⇄ Before and after to compare it with your starting guide.",
       text:"**Final task: a guide to the tool library.**\n\nYou help run the Northside Tool Library, a volunteer group that lends tools to its members. Many new members read English as a second language, and some read it on a phone with a translation app.\n\n**The facts, in no order:**\n\n• Opening hours: Tuesday and Thursday, 5 to 8 p.m.; Saturday, 9 a.m. to 1 p.m.\n\n• You need a membership card to borrow. A card costs $10 a year. You get it at the front desk.\n\n• You can borrow up to 3 tools at a time, for up to 7 days.\n\n• Late returns cost $1 a day for each tool.\n\n• Before you borrow a power tool for the first time, you must watch a 10-minute safety video at the library. You only watch it once.\n\n• Return tools clean. If a tool breaks, tell a volunteer. Don’t try to repair it yourself.\n\n• You can reserve a tool on the library’s website.\n\n• To borrow: choose your tools, bring them to the desk with your card, and a volunteer records them.\n\n**Your job:** write a guide (120 to 250 words) that a new member could use on their first visit. Don’t look at your starting guide until you have finished.",
       rubric:["The title names the task, and the hours and the card come before the steps","Borrowing is a numbered list, one action per step","I used must for the safety video and can for choices","The power tool rule comes before the step where it matters","I used “you” and “we,” everyday words and no idioms","Every fact is there, in 120 to 250 words"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"# How to borrow tools from the Northside Tool Library\n\nYou can borrow up to 3 tools at a time, for up to 7 days.\n\n## Opening hours\nTuesday and Thursday: 5 p.m. to 8 p.m.\nSaturday: 9 a.m. to 1 p.m.\n\n## Before you borrow\nYou need a membership card. It costs $10 a year. You can get one at the front desk.\n\n**Power tools:** before you borrow a power tool for the first time, you must watch a 10-minute safety video at the library. You only need to watch it once.\n\n## How to borrow\n1. Choose your tools. (You can also reserve tools on our website.)\n2. Bring the tools and your card to the desk.\n3. A volunteer records your tools. You can now take them home.\n\n## How to return tools\nPlease return tools clean, within 7 days. Late returns cost $1 a day for each tool.\nIf a tool breaks, tell a volunteer. Please don’t try to repair it yourself.", label:"A model guide (about 170 words)"},
      {list:["**The first line answers the main question**: what can I borrow, and for how long?","**Clear headings** let a member find the hours or the return rules at once.","**The power tool rule comes before the steps**, with *must*, because a member who reaches the desk without the video can’t borrow.","**The steps are numbered and short.** Step 3 ends with the result: “You can now take them home.”","**Must and can** separate the rule (the video) from the choice (reserving online).","**The times use a.m. and p.m.**, and there are no idioms or abbreviations to confuse a translation app."]}
    ]},
    {h:"Compare your two guides", body:[
      {h:"Your turn 3"},
      "Open your final guide in the lab and tap **⇄ Before and after** at the top of the task. **Both texts** shows your two guides, easy to read one after the other. **Changes marked** shows every word you added or cut. Then answer on paper or in notes:",
      {ol:["Count the facts in each guide. Did either one lose a fact?","Find the first line that tells a member what they can do. How far down is it in each guide?","Mark every *must*, *need to*, *should* and *can*. Which guide makes the rules clearer?","Read the borrowing part of each guide aloud. Which one could a new member follow while standing at the desk?","Write two sentences: the biggest change, and one thing you still want to practice."]},
      "Notes on what many learners notice are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What many learners notice.**",
      {list:["The starting guide often follows the order of the facts in the brief. The final guide follows the order of the visit: hours, card, video, borrow, return.","Many starting guides put the safety video at the end, as a note. In the final guide it comes before the steps, with *must*.","Final guides often have more lines but feel shorter to use, because of headings and numbered steps.","Some starting guides wrote “should” for the video, or “you have to” and “you must” for the same kind of rule. The final guides are more consistent."]},
      "You now have a way to write texts people can use: plain words, clear rules, steps that work and a test with a real reader. Unit 9 uses the same skills for summaries and reports, and Unit 11 for writing on screens."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Trusting a readability score","Use it as a rough flag; test with a reader"],["Cutting words only to lower a score","Keep the words that make the text clear"],["Explaining while the reader tests","Stay quiet; note where they stop"],["Blaming the reader for a misunderstanding","Fix the text"],["Testing again with the same reader","Use a new reader each time"],["Skipping the test because there is no time","A short test with one reader still finds problems"]]}
    ]},
    {h:"Key words", body:[{terms:["paraphrase-testing","usability-test","think-aloud-test","controlled-comparison","readability-formula"]}]}
   ],
   try:[
    {id:"w1u8-l5-x1", after:0, type:"mcq", q:"Why can’t a writer fully test their own text by reading it again?", options:[
      {t:"Writers are usually too tired after writing", why:"Rest helps, but even a rested writer still knows what they meant."},
      {t:"They already know what it means, so they can’t see where it is unclear", ok:true, why:"The writer’s knowledge fills every gap without them noticing."},
      {t:"Writers read too fast", why:"Speed is not the main problem."},
      {t:"Only trained editors can find problems in a text, so writers should always pay for one", why:"Any reader who doesn’t know the text can find problems; no payment is needed."}]},
    {id:"w1u8-l5-x2", after:1, type:"mcq", q:"What does a readability formula such as Flesch–Kincaid measure?", options:[
      {t:"Whether readers understand the text", why:"It never asks a reader anything."},
      {t:"Whether the steps are in the right order", why:"It can’t see order or meaning."},
      {t:"Average sentence length and average word length", ok:true, why:"Only these two counts go into the formula."},
      {t:"How many words are technical terms", why:"It counts syllables, not whether a word is technical."}]},
    {id:"w1u8-l5-x3", after:1, type:"mcq", q:"Wei’s notice gets a hard readability score. He wants a better score before Friday. What is the best plan?", options:[
      {t:"Split every sentence in two, whatever it says, until the tool shows an easy grade", why:"This can remove words such as *because* and *until* that make the text clear."},
      {t:"Replace all words of three syllables or more", why:"Some long words, such as *application*, may be the clearest word."},
      {t:"Ignore the score completely", why:"A very high score is a useful flag to look for long sentences."},
      {t:"Fix the longest sentences that are hard to follow, then test it with a reader", ok:true, why:"The score points to places to check; a reader shows whether the notice works."}]},
    {id:"w1u8-l5-x4", after:2, type:"order", q:"Put the steps of a paraphrase test in order.", items:[
      {t:"Choose a short part that matters, such as a rule or a deadline", why:"Test what readers must understand."},
      {t:"Ask the reader to read it once, as they normally would", why:"Normal reading shows normal problems."},
      {t:"Ask them to say in their own words what it says and what they would do", why:"Their words show what they understood."},
      {t:"Compare their words with what you meant", why:"Each difference points to a problem in the text."},
      {t:"Fix the text, then test it with a new reader", why:"A new reader shows whether the fix worked."}]},
    {id:"w1u8-l5-x5", after:2, type:"mcq", q:"In a paraphrase test, a reader says a notice means “the pool is closed all week.” The writer meant “closed on Tuesday only.” What should the writer conclude?", options:[
      {t:"The reader didn’t read carefully enough", why:"Readers read in their normal way. If one reader got it wrong, others may too."},
      {t:"The notice needs to be clearer about the day", ok:true, why:"A difference between the reader’s words and the writer’s meaning is a problem in the text."},
      {t:"Paraphrase tests don’t work for notices", why:"They work well for notices and rules."},
      {t:"The notice is fine, because the date is in it somewhere", why:"Being in the text isn’t enough if readers miss it."}]},
    {id:"w1u8-l5-x6", after:3, type:"mcq", q:"Rosa watches her neighbor follow her instructions for the new washing machine. Her neighbor stops at step 4 and looks confused. What should Rosa do first?", options:[
      {t:"Note where her neighbor stopped, and ask what she is looking for", ok:true, why:"The note marks a place to fix; the answer shows what is missing."},
      {t:"Explain step 4 at once, so the test can go on without wasting her neighbor’s time", why:"Then she learns nothing about where the text failed."},
      {t:"End the test, because it has failed", why:"A stop is a result, not a failure of the test."},
      {t:"Tell her neighbor to read step 4 more slowly", why:"That puts the problem on the reader instead of the text."}]},
    {id:"w1u8-l5-x7", after:3, type:"match", q:"Match each method with what it tells you.", pairs:[
      ["Paraphrase test","Whether a reader understands what a passage means","The reader’s own words show their understanding."],
      ["Usability test","Whether a reader can do the task with the text","You watch them try."],
      ["Controlled comparison","Which of two versions works better across many readers","Two groups read two versions, and you measure the results."],
      ["Readability formula","How long the sentences and words are","It only counts; no reader takes part."]]},
    {id:"w1u8-l5-x8", after:6, type:"match", q:"Match what a tester did with a likely fix.", pairs:[
      ["Did the step, then read the warning","Move the warning before the step","The warning came too late."],
      ["Asked, “Where is the switch?”","Add the place first: “On the back, …”","The reader needed a location."],
      ["Finished, then asked, “Is that it?”","Add what success looks like","The text had no result."],
      ["Asked, “Do I have to?”","Use must or can","The rule wasn’t clear."]]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Test something real", how:["Choose one text you will really send or post this week: instructions, a notice, a form, an email with a rule or a deadline.","Ask one person who hasn’t seen it to read it and tell you, in their own words, what it says and what they would do.","Fix what they missed, before you send it."]},
      {t:"Watch instructions in use", how:["Next time someone uses instructions you wrote (or any instructions), watch quietly.","Note where they stop, go back or ask.","Write one change that would have helped."]},
      {t:"Reflect", how:["What is the biggest difference between your starting guide and your final guide?","Which habit from this unit will you use most: plain words, must and can, clear dates, numbered steps or testing?"]}
     ],
     proof:"Notes from one test with a real reader, a final tool library guide in the Writing Lab compared with your starting guide, notes on what changed, and one real text tested before you sent it."},
   read:[
    {book:"fplg", where:"Section V “Test” (a. Paraphrase Testing · b. Usability Testing · c. Controlled Comparative Studies · d. Testing Successes)", note:"The three methods, with two examples from US government agencies."},
    {book:"dgpl", where:"Guide 4: “Test for understanding”", note:"Optional. A short, current guide to testing plain language."}
   ],
   sources:[
    {t:"Janice Redish, “Readability formulas have even more limitations than Klare discusses,” ACM Journal of Computer Documentation 24(3), 2000", url:"https://doi.org/10.1145/344599.344637"},
    {t:"Digital.gov: Test for understanding (2025)", url:"https://digital.gov/guides/plain-language/test"}
   ]
  }
  ],
  cpBank:[
    {id:"w1u8-cp01", lesson:"w1u8-l1", level:2, q:"Which sentence says most clearly that something is required?", options:[
      {t:"Members should bring a towel.", why:"*Should* sounds optional."},
      {t:"Members shall bring a towel.", why:"*Shall* is old legal style, read in different ways."},
      {t:"You must bring a towel.", ok:true, why:"“You” and “must”: the person and the rule are clear."},
      {t:"A towel may be brought.", why:"Passive, and *may* sounds like a choice."}]},
    {id:"w1u8-cp02", lesson:"w1u8-l1", level:1, q:"What is the plain version of “prior to the commencement of the course”?", options:[
      {t:"preceding the course’s initiation", why:"It still uses official words."},
      {t:"before the course starts", ok:true, why:"These are everyday words with the same meaning."},
      {t:"at the course", why:"The meaning changed."},
      {t:"after the course", why:"The meaning reversed."}]},
    {id:"w1u8-cp03", lesson:"w1u8-l1", level:3, q:"A clinic’s letter must use the word *anesthetic*. What is the plain-language approach?", options:[
      {t:"Use it, and explain it once: medicine that stops you from feeling pain", ok:true, why:"Keep the term readers need, and make it usable."},
      {t:"Replace it with “something to help you”", why:"It is too vague; patients will hear the real word from staff."},
      {t:"Use it without explanation, because it is a medical letter", why:"Readers need to understand it without searching."},
      {t:"Leave the topic out of the letter", why:"Plain language keeps every fact."}]},
    {id:"w1u8-cp04", lesson:"w1u8-l2", level:2, q:"Which date can’t be misread by readers in different countries?", options:[
      {t:"07/08/2027 (month first)", why:"July 8 or 7 August? Many readers ignore the note, or never see it."},
      {t:"8/7/27", why:"Also ambiguous, and the year is short."},
      {t:"August 7, 2027", ok:true, why:"The month is a word, so there is one meaning."},
      {t:"2027-08-07 or 2027-07-08", why:"Two dates: the reader can’t tell which one you mean."}]},
    {id:"w1u8-cp05", lesson:"w1u8-l2", level:2, q:"Which sentence is clearest for a translation app?", options:[
      {t:"Put the lid on the jar and shake it.", why:"Shake the lid or the jar? *It* is unclear."},
      {t:"Lid on jar, shake.", why:"Notes lose meaning in translation."},
      {t:"Pop the lid on and give it a good shake.", why:"It uses idioms and an unclear *it*."},
      {t:"Put the lid on the jar. Then shake the jar.", ok:true, why:"Short sentences, and the thing is named."}]},
    {id:"w1u8-cp06", lesson:"w1u8-l2", level:1, q:"What do the plain-language guidelines say about slashes, as in “students/staff”?", options:[
      {t:"Use them to save space, since short texts are easier to read", why:"The guidelines advise against them."},
      {t:"Avoid them; write *and* or *or*", ok:true, why:"A slash hides which meaning you want."},
      {t:"Use them only in titles and headings, where space is short", why:"The problem is the same in titles."},
      {t:"Use them, but add a space on each side for clarity", why:"That doesn’t make the meaning clear."}]},
    {id:"w1u8-cp07", lesson:"w1u8-l3", level:2, q:"Which is the best order for these parts of a how-to?", options:[
      {t:"Steps, then title, then what you need", why:"Readers need the title and the list first."},
      {t:"What you need, then steps, then title", why:"The title tells readers they have the right page, so it comes first."},
      {t:"Title, then steps, then what you need", why:"Readers find out too late what they need."},
      {t:"Title, then what you need, then steps", ok:true, why:"Check the page, get ready, then do the task."}]},
    {id:"w1u8-cp08", lesson:"w1u8-l3", level:3, q:"A step says: “Pour the hot water into the cup and add the tea bag, then wait three minutes and remove it.” What is the main problem?", options:[
      {t:"It doesn’t start with a verb", why:"It does: *Pour*."},
      {t:"It has four actions in one step", ok:true, why:"Split it so each step has one action."},
      {t:"It uses the imperative", why:"The imperative is right for instructions."},
      {t:"It gives a time", why:"The time is helpful."}]},
    {id:"w1u8-cp09", lesson:"w1u8-l4", level:2, q:"What should a notice about a closed entrance include, besides the closure?", options:[
      {t:"Which door to use, when, why, and who can help", ok:true, why:"It gives the action, the time, the reason and help."},
      {t:"A long apology for the trouble, from the building manager", why:"One short line is enough."},
      {t:"The names of the workers who are repairing the door", why:"Readers don’t need them."},
      {t:"Only the word NOTICE in large letters", why:"That says nothing about what to do."}]},
    {id:"w1u8-cp10", lesson:"w1u8-l4", level:3, q:"A sign-up form for a free walking group asks for home address, income and job. The group only sends news by email. What should change?", options:[
      {t:"Nothing; more information is always useful", why:"Every question costs time and privacy."},
      {t:"Add a question about marital status", why:"That adds another question the group doesn’t need."},
      {t:"Move the three questions to the end", why:"They are still not needed."},
      {t:"Cut the three questions and ask for an email address", ok:true, why:"Ask only what the group needs, for a clear purpose."}]},
    {id:"w1u8-cp11", lesson:"w1u8-l5", level:2, q:"What does a readability formula NOT show?", options:[
      {t:"The average sentence length", why:"That is one of its two counts."},
      {t:"Average word length", why:"That is the other count."},
      {t:"Whether a step is missing", ok:true, why:"Formulas can’t see meaning, order or gaps."},
      {t:"A grade-level number", why:"That is what it produces."}]},
    {id:"w1u8-cp12", lesson:"w1u8-l5", level:3, q:"During a test, Ravi’s reader asks, “Do I have to sign it?” What should Ravi change?", options:[
      {t:"Say if signing is required, with *must* or *can*", ok:true, why:"Clear requirement words answer “Do I have to?”"},
      {t:"Nothing; the reader should ask the office", why:"The text should answer the question."},
      {t:"Add more background about the form and what it is for", why:"Background doesn’t answer the question."},
      {t:"Make the form shorter, so it feels less difficult", why:"Length isn’t the issue."}]}
  ],
  codex:[
    {id:"plain-language-principles", title:"Plain language", aka:["plain English","plain writing","Plain Writing Act","Federal Plain Language Guidelines","must, need and can","legalese","official style"], tags:["writing","plain language"],
     summary:"What plain language is, the main principles, and how to say clearly who must do what.",
     levels:{
      starter:["**Plain language** is writing that its readers can find, understand and use the first time they read it. It is judged by what the reader can do with the text: pay the bill, fill out the form, follow the steps.","Plain language is for every reader, not only for people who find reading hard. A busy expert also wants the deadline in the first lines. It is not “dumbing down”: plain texts keep every fact, every condition and the technical terms readers need, and explain each term once.","Four habits do most of the work: start with the reader and what they must do; talk to them as “you” and to your organization as “we”; use *must* for rules and *can* for choices; and use everyday words instead of official ones (*before*, not *prior to*).",{key:"Write for the person who must act, in words they use."}],
      builder:["The US *Federal Plain Language Guidelines* (2011) are organized in five parts: think about your audience, organize, write your document (words, sentences, paragraphs and other aids to clarity), write for the web, and test. Their main advice, in short:",{list:["Identify your readers and write for them (I.a).","Organize around what readers need to do; put the main idea before exceptions and conditions (II.a, III.b.4).","Address one person, and use pronouns (II.b, III.a.2.ii).","Use useful headings and short sections (II.c, II.d).","Use active voice and the simplest verb form, and don’t hide verbs in nouns (III.a.1, III.a.2.i).","Use short, everyday words, the same term for the same thing, and few abbreviations (III.a.2–3).","Write short sentences and paragraphs (III.b, III.c); use lists, tables and examples (III.d).","Test with real readers (V)."]},"For requirements, the guidelines advise *must* (III.a.1.iv). GOV.UK’s guidance adds a simple set: *must* for legal requirements, *need to* for steps in a process, *can* for options. Avoid *shall* (readers take it as must, will or should) and be careful with *should*, which sounds optional."],
      pro:["**History and sources.** The US Plain Writing Act of 2010 asks federal agencies to write public documents in plain language. The Plain Language Action and Information Network (PLAIN) wrote the 2011 guidelines. In 2025 plainlanguage.gov was taken down and its address now goes to Digital.gov’s shorter *Plain language guide series* (September 2025); the Center for Plain Language keeps a copy of the 2011 guidelines. The UK’s *Writing to GOV.UK standards* covers the same ground for UK public services. ISO 24495-1 (2023) is an international standard for plain language; summaries describe its principles in terms of readers getting what they need and being able to find, understand and use it. It is a paid standard, so check the official text before quoting it.","**Precision.** A common worry is that plain language is less exact than legal style. In practice, precision comes from defined terms, clear conditions and clear structure, not from *hereby* and *aforementioned*. Contracts and laws can define “you” and “we” once, then use them throughout.","**Limits.** Plain language is a method, not a style sheet. Some readers need technical terms; some genres expect a formal tone. The test is always the same: can these readers find, understand and use it? Only testing with real readers answers that question."]},
     related:["writing-for-every-reader","writing-instructions","forms-notices-letters","testing-with-readers","plain-words-jargon-cliches","hidden-verbs","point-first-openings"],
     read:[{book:"fplg", where:"Section I “Think about your audience” and Section III “Write your document”"},{book:"dgpl", where:"Guide 1: “Principles of plain language”"},{book:"govukw", where:"Writing guidelines: “Use clear language”"}],
     sources:[{t:"Federal Plain Language Guidelines (PLAIN, 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Digital.gov: Principles of plain language (2025)", url:"https://digital.gov/guides/plain-language/principles"},{t:"Writing to GOV.UK standards: Use clear language (OGL v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},{t:"International Plain Language Federation: ISO plain language standard", url:"https://www.iplfederation.org/iso-standard/"}],
     checked:"2026-12"},
    {id:"writing-for-every-reader", title:"Writing for every reader and for translation", aka:["writing for international readers","writing for second-language readers","global English","writing for translation","date formats","idioms","abbreviations","Simplified Technical English","controlled language"], tags:["writing","plain language","translation"],
     summary:"Dates, numbers, idioms, consistent terms and other choices that help readers in a second language, translation apps and screen readers.",
     levels:{
      starter:["Your readers may read English as a second or third language, use a translation app, listen with a screen reader, or simply be tired. The same choices help all of them.","**Write dates with the month as a word.** 05/08/2027 is May 8 in the United States and 5 August in much of the world; “May 8, 2027” is clear everywhere. Add a time zone when readers are in different places.","**Replace idioms** with plain words: write *easy* for *a piece of cake*, and *talk* for *touch base*.","**Use one word for one thing.** If you call it an *application*, don’t later call it a *form* or *paperwork*.",{key:"Choose words and numbers that every reader reads the same way."}],
      builder:["**Numbers and money.** In many European countries, 1.500 means one thousand five hundred, and 1,500 means one and a half. For international readers, write 1500, with no period or comma. Many countries use the $ sign, so write US$40 when readers are international. Give a second unit when readers use different systems: 10 pounds (about 4.5 kg).","**Phrasal verbs** are common and short, but many have several meanings (*put off*, *pick up*). Choose a one-word verb when it is just as common (*delay*, *collect*). Keep fixed ones such as *log in*, *sign up* and *fill out*, which match buttons and forms.","**Abbreviations, slashes and double negatives.** The Federal Plain Language Guidelines advise: minimize abbreviations (III.a.2.iii), don’t use slashes (III.a.3.vi), and avoid double negatives and exceptions to exceptions (III.b.3). Write a term in full first; write *and* or *or* instead of a slash; turn “not … unless … not” into a positive condition.","**For translation apps,** write one idea per sentence, and use full sentences instead of notes. Keep small structure words such as *that*, make every pronoun clear, and avoid wordplay.","**For screen readers and other readers,** write links that say where they go (not “click here”). Don’t let information depend on color alone, and use button names instead of positions (“Press **Send**,” not “the button on the right”)."],
      pro:["**Formats for data.** For file names and spreadsheets, the international year-month-day format (2027-05-08) sorts correctly and reads the same everywhere. For sentences, the month as a word is friendlier.","**Controlled languages.** Some industries restrict vocabulary and grammar so texts are easier to read and translate. Simplified Technical English (ASD-STE100), first developed for aircraft maintenance manuals, is the best-known: approved words with one meaning each, and limits on sentence length. Most writers don’t need the full system, but its main rule, one word with one meaning, is useful everywhere.","**Contractions.** The guidelines say “Use contractions when appropriate” (III.a.1.v), because they sound natural. Some writers for international readers spell out *do not* in warnings so the negative is hard to miss. Both views are reasonable; be consistent.","**Checking.** Translating a text into another language with an app and back into English is a rough check: if the meaning changes, the sentence may be unclear. It can’t prove a text is clear, and online tools are not a place for private or confidential text.","**Varieties of English.** US and UK English differ in spelling, dates and some phrases (*fill out* and *fill in* a form). Choose one variety for a document, and don’t treat either as the only correct one."]},
     related:["plain-language-principles","inclusive-language-writing","accessibility-in-practice","plain-words-jargon-cliches"],
     read:[{book:"fplg", where:"Section III.a.2 “Nouns and pronouns” and III.a.3 “Other word issues”"},{book:"govukw", where:"Writing guidelines: “Use clear language”"}],
     sources:[{t:"Federal Plain Language Guidelines (PLAIN, 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Writing to GOV.UK standards: Use clear language (OGL v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},{t:"Microsoft Writing Style Guide: Global communications, writing tips", url:"https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips"}],
     checked:"2026-12"},
    {id:"writing-instructions", title:"Writing instructions", aka:["how-to","step-by-step instructions","procedures","writing steps","warnings in instructions","signal words","troubleshooting table"], tags:["writing","instructions"],
     summary:"How to plan, write and check step-by-step instructions: the parts of a how-to, writing each step, warnings, pictures and troubleshooting.",
     levels:{
      starter:["People read instructions while they do the task: read a step, do it, look back. So instructions need short, numbered steps.","A good how-to has five parts: a **title** that names the task; **before you start** (what it does, how long it takes, what you need); **numbered steps**; the **result** (what success looks like); and **what to do if something goes wrong**.","Write each step with one action, starting with a verb: “Press **Start**.” Put a condition first: “If the light is red, press **Reset**.”",{key:"One action per step; conditions and warnings first; say what success looks like."}],
      builder:["**Plan by doing.** Do the task slowly while you write, noting every action and every button name exactly. Experts skip steps that feel obvious; doing the task, or watching a beginner, catches them.","**Write each step** in the imperative (*Press*, not “You should press”), with one action. Put the place before the action (“On the back, press…”), write exact names in bold, and add a result after steps where something changes (“The machine beeps twice”). Use numbers, not bullets, so readers can say “I’m stuck at step 4.”","**Long procedures:** if there are more than about ten steps, split them into parts with headings. End each part at a point where readers can check. Put choices at the start of a step (“If you already have an account, go to step 6”), and keep jumps few: the guidelines say “Minimize cross-references” (III.d.6). Use a table for settings or options.","**Pictures:** put each one next to its step, label what matters, and keep the words in the step complete without the picture."],
      pro:["**Warnings** go before the step they belong to. A good warning says the danger, what could happen and how to avoid it. Many manuals use signal words, often following the US ANSI Z535 standards: DANGER (will cause death or serious injury), WARNING (could cause death or serious injury), CAUTION (could cause minor or moderate injury) and NOTICE (important, but not related to personal injury, such as damage to property). Too many warnings teach readers to skip them.","**Troubleshooting** works best as a table: the problem in the reader’s words (“No water comes out”), then the fix as actions. Readers scan the first column for what they see.","**Maintenance.** Screenshots and button names go out of date when software changes; check instructions after updates. Translated interfaces change button labels too, so instructions for international users may need the label in each language.","**Testing** is the final step: watch a first-time user follow the instructions without help, and note where they stop. The entry on testing with readers shows how."]},
     related:["writing-patterns","testing-with-readers","plain-language-principles","demonstrations-how-to","headings-and-sections"],
     read:[{book:"twe2", where:"Section 7.8 “Instructions”"},{book:"twe2", where:"Section 3.3 “Figures and Tables”"}],
     sources:[{t:"Technical Writing Essentials, expanded 2nd edition (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"},{t:"Federal Plain Language Guidelines (PLAIN, 2011), III.d “Other aids to clarity” (copy kept by the Center for Plain Language)", url:"https://centerforplainlanguage.org/learning-training/tools-training/"}],
     checked:"2026-12"},
    {id:"forms-notices-letters", title:"Forms, notices and letters", aka:["form questions","writing forms","error messages","signs","notices","decision letters","data minimization","positive instructions"], tags:["writing","plain language","forms"],
     summary:"How to write form questions, error messages, notices, signs and letters about decisions that people can act on.",
     levels:{
      starter:["Forms, notices, signs and letters are short, but people must act on them, often in a hurry.","**Forms:** ask only what you need, one thing at a time, in plain questions (*Date of birth*, not *DOB*), and say why you ask when it isn’t obvious.","**Notices and signs** need a title that says what to do or what is happening, then when, why and where to get help. Say what to do, not only what not to do: “Please use the side door.”","**Letters about decisions** give the decision first, then the reason, what the reader can do (with a deadline) and where to get help.",{key:"People read these short texts in a hurry, so put the action and the key facts first."}],
      builder:["**Ask for less.** If you only need to know that someone is an adult, ask “Are you 18 or older?” instead of their date of birth. Collecting only what you need for a clear purpose is called data minimization, and some privacy laws require it.","**Answer options** should fit everyone: add “Other” or “I’d rather not say” where it makes sense. Show strict formats in a hint: “For example, March 27, 1990.”","**Error messages** say how to fix the problem, not only that there is one: “Enter your phone number using only numbers, for example 5550142,” not “Invalid input.” Don’t blame the reader, and don’t use codes.","**Notices:** a few words of reason help people accept a rule. Give one contact for everyone who can’t follow it. Keep *do not* for dangers where the forbidden action is the message (“Do not touch: hot surface”).","**Letters:** in bad news, one short sincere line of thanks is fine; a long warm-up is not. Put any deadline twice: in the options and near the top."],
      pro:["Forms are where plain language and design meet. The words (questions, hints, errors) and the layout (labels above fields, one column, visible errors) work together; the Design track’s entry {{forms-and-navigation}} covers the layout.","Every question has a cost: time, privacy and the chance of a wrong answer. Asking “why do we need this?” for each one often removes questions nobody uses. Questions about sensitive topics (health, income, identity) need a clear reason, a clear way to skip, and care with the wording; a paraphrase or usability test with a few real users shows how people read them.","Letters about decisions carry legal and emotional weight. The plain order (decision, reason, options, help) makes them easier to act on without making them less exact: the rights and deadlines stay, in words the reader understands. When letters go to thousands of people, organizations often test new versions against old ones with real readers before they switch."]},
     related:["forms-and-navigation","plain-language-principles","headings-and-sections","testing-with-readers"],
     read:[{book:"fplg", where:"Section III.d “Other aids to clarity”"},{book:"dgpl", where:"Guide 3: “Design for understanding”"}],
     sources:[{t:"Federal Plain Language Guidelines (PLAIN, 2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Digital.gov: Plain language guide series (2025)", url:"https://digital.gov/guides/plain-language"}],
     checked:"2026-12"},
    {id:"testing-with-readers", title:"Testing writing with readers", aka:["paraphrase test","usability testing for documents","think-aloud","readability scores","controlled comparative study","plain language testing"], tags:["writing","plain language","testing"],
     summary:"Why writers need testers, what readability scores can’t show, and three ways to test a text with real readers.",
     levels:{
      starter:["You can’t read your own writing as a stranger, because you already know what it means. A tester can.","**Paraphrase test:** a reader reads a short part, then says in their own words what it means and what they would do. Where their words differ from what you meant, fix the text.","**Usability test:** a reader uses your instructions or form to do a real task while you watch quietly and note where they stop.",{key:"If a reader gets it wrong, the text needs work."}],
      builder:["The *Federal Plain Language Guidelines* end with “Test” (Section V): paraphrase testing, usability testing and controlled comparative studies, with examples from the Veterans Benefits Administration and the National Cancer Institute.","**Running a test:** choose a reader who hasn’t seen the text; give a real task or a short passage; don’t help or explain; ask them to think aloud; write down where they stop, re-read, go back or make a mistake; ask what was hardest. Fix, then test with a new reader, because a reader who has seen the text knows too much.","**Common fixes:** If readers skip a step, split the steps and number them. If they ask “Where is it?”, put the place first. If they read a warning too late, move it before the step. If they ask “Do I have to?”, use *must* or *can*. If they ask “Is that it?”, add the result."],
      pro:["**Readability formulas** (Flesch Reading Ease, 1948; Flesch–Kincaid Grade Level, 1975, fitted on US Navy enlisted personnel and Navy training passages) count sentence length and syllables only. They can’t see meaning, order, layout or what readers already know. Janice Redish (2000) argued that formulas have even more limits than George Klare described and that usability testing is better. Use a score as a rough flag; cutting text to improve a score can remove the words that make it clear.","**Controlled comparisons** give two versions to two groups and measure results: errors, time, calls to a help line, correct answers. They need enough readers and careful planning, so they suit forms and letters that reach thousands of people.","**Small tests still count.** One or two readers often find the biggest problems. For planning a small test, see {{small-budget-testing}} in the Design track."]},
     related:["plain-language-principles","writing-instructions","small-budget-testing","sentence-length-rhythm"],
     read:[{book:"fplg", where:"Section V “Test”"},{book:"dgpl", where:"Guide 4: “Test for understanding”"}],
     sources:[{t:"Federal Plain Language Guidelines (PLAIN, 2011), Section V “Test” (copy kept by the Center for Plain Language)", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Janice Redish, Readability formulas have even more limitations than Klare discusses (ACM Journal of Computer Documentation, 2000)", url:"https://doi.org/10.1145/344599.344637"},{t:"J. P. Kincaid et al., Derivation of New Readability Formulas … for Navy Enlisted Personnel (1975), DTIC", url:"https://apps.dtic.mil/sti/pdfs/ADA006655.pdf"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"plain-language", term:"Plain language", def:"Writing that its readers can find, understand and use the first time they read it. It is judged by what readers can do with it, not by a list of words.", codex:"plain-language-principles"},
    {id:"legalese", term:"Legalese", def:"The style of old legal documents: long sentences and phrases such as *hereby*, *pursuant to* and *the aforementioned*. Plain language replaces it with everyday words.", codex:"plain-language-principles"},
    {id:"requirement-words", term:"Requirement words (must, need to, can)", def:"Words that show how strong a rule is. In plain language, *must* is for a firm requirement, *need to* for a step in a process and *can* for a choice.", codex:"plain-language-principles"},
    {id:"direct-address", term:"Direct address", def:"Writing to the reader as “you,” and calling your organization “we,” instead of “the applicant” or “the Department.”", codex:"plain-language-principles"},
    {id:"idiom", term:"Idiom", def:"A phrase whose meaning is different from the meanings of its words, such as *a piece of cake* (easy). Idioms can confuse readers in a second language and translation apps.", codex:"writing-for-every-reader"},
    {id:"term-consistency", term:"Term consistency", def:"Using the same word every time for the same thing, so readers don’t think you mean different things.", codex:"writing-for-every-reader"},
    {id:"abbreviation", term:"Abbreviation", def:"A short form of a word or phrase, such as *PIN* for *personal identification number*. In plain language, write the term in full the first time, and use few abbreviations.", codex:"writing-for-every-reader"},
    {id:"double-negative", term:"Double negative", def:"Two negative words in one statement, such as “not … unless … not.” Readers must stop and count them; a positive sentence is clearer.", codex:"writing-for-every-reader"},
    {id:"controlled-language", term:"Controlled language", def:"A limited form of a language, with a fixed list of approved words (each with one meaning) and rules for sentences. Simplified Technical English is one example.", codex:"writing-for-every-reader"},
    {id:"procedure", term:"Procedure", def:"A set of numbered steps that does one task, such as setting up a projector or resetting a password.", codex:"writing-instructions"},
    {id:"imperative-mood", term:"Imperative", def:"The verb form for instructions and requests: *Press*, *Open*, *Pour*. In instructions it is the normal form, and it is not rude.", codex:"writing-instructions"},
    {id:"step-result", term:"Step result", def:"What the reader should see, hear or feel after a step, such as “The light turns green.” It shows that the step worked.", codex:"writing-instructions"},
    {id:"safety-signal-word", term:"Signal word (safety)", def:"A word at the start of a safety message that shows how serious the risk is, such as DANGER, WARNING, CAUTION or NOTICE.", codex:"writing-instructions"},
    {id:"data-minimization", term:"Data minimization", def:"Collecting only the personal information you need for a clear purpose, and no more.", codex:"forms-notices-letters"},
    {id:"positive-instruction", term:"Positive instruction", def:"An instruction that says what to do, such as “Please use the side door,” instead of only what not to do.", codex:"forms-notices-letters"},
    {id:"paraphrase-testing", term:"Paraphrase testing", def:"A test in which a reader reads part of a text and then says in their own words what it means and what they would do.", codex:"testing-with-readers"},
    {id:"controlled-comparison", term:"Controlled comparison", def:"A test in which two versions of a text go to two groups of readers, and the results show which version works better.", codex:"testing-with-readers"}
  ],
  bank:[
    /* lesson 1 */
    {id:"w1u8-q01", lesson:"w1u8-l1", level:1, q:"How is plain language judged?", options:[
      {t:"By what readers can do with it: find, understand and use it", ok:true, why:"The test is the reader’s success, not a rule about words."},
      {t:"By whether every sentence has fewer than 15 words and every word fewer than three syllables", why:"Short sentences help, but no word count makes a text plain."},
      {t:"By how informal it sounds", why:"A plain text can be formal."},
      {t:"By whether it avoids all technical terms", why:"Plain texts keep the terms readers need and explain them."}]},
    {id:"w1u8-q02", lesson:"w1u8-l1", level:1, q:"Which word does GOV.UK’s guidance suggest for a choice the reader has?", options:[
      {t:"must", why:"*Must* is for requirements."},
      {t:"shall", why:"*Shall* is old legal style, and readers take it in different ways."},
      {t:"can", ok:true, why:"“You can pay online or at the desk.”"},
      {t:"need to", why:"*Need to* is for a step in a process."}]},
    {id:"w1u8-q03", lesson:"w1u8-l1", level:2, q:"Which sentence uses direct address?", options:[
      {t:"Applicants must send two photos.", why:"It talks about “applicants,” not to the reader."},
      {t:"Two photos must be sent with the application.", why:"It is passive, with no person at all."},
      {t:"You must send two photos with your application.", ok:true, why:"It speaks to the reader as “you.”"},
      {t:"The Department requires photos.", why:"It names the organization, not the reader, and doesn’t say who sends them."}]},
    {id:"w1u8-q04", lesson:"w1u8-l1", level:3, q:"A housing office’s letter says: “Tenants should submit the inspection form prior to the 15th.” Tenants who don’t send it lose their deposit. What is the best rewrite?", options:[
      {t:"Tenants are kindly requested to submit the completed inspection form prior to the 15th of the month.", why:"It still uses official words, and it sounds even more optional."},
      {t:"You must send us the inspection form before the 15th, or you lose your deposit.", ok:true, why:"“You,” “must,” everyday words and the cost of not doing it."},
      {t:"You should send the form soon.", why:"*Should* sounds optional, and the deadline is gone."},
      {t:"Inspection forms received after the 15th shall not be processed.", why:"It uses *shall* and the passive voice, and it doesn’t mention the deposit."}]},
    {id:"w1u8-q05", lesson:"w1u8-l1", level:2, q:"Which phrase is legalese?", options:[
      {t:"before", why:"This is an everyday word."},
      {t:"if you have questions", why:"This is plain and direct."},
      {t:"instead of", why:"This is an everyday phrase."},
      {t:"pursuant to", ok:true, why:"Old legal style; *under* or *following* is plain."}]},
    {id:"w1u8-q06", lesson:"w1u8-l1", level:2, q:"Kemal says plain language is “dumbing down.” Which reply fits this lesson?", options:[
      {t:"It keeps every fact and needed term, and removes extra work", ok:true, why:"It changes how things are said, not what is said."},
      {t:"He’s right, but simple texts are still useful for people who find reading hard", why:"Plain language doesn’t remove ideas or facts."},
      {t:"Plain language is only for children’s books", why:"It is used for laws, letters, forms and instructions for adults."},
      {t:"Plain language means no rules at all", why:"Rules stay; they are stated more clearly."}]},
    {id:"w1u8-q07", lesson:"w1u8-l1", level:1, q:"Which question should a writer answer first, according to the plain-language guidelines?", options:[
      {t:"Who will read this, and what must they do?", ok:true, why:"The guidelines start with the audience: identify and write for your readers."},
      {t:"How formal should this sound?", why:"Tone matters, but it follows from the reader."},
      {t:"How long is it allowed to be?", why:"Length follows from the reader and the task."},
      {t:"Which template or earlier letter should I copy?", why:"A template can help later; the reader comes first."}]},
    /* lesson 2 */
    {id:"w1u8-q08", lesson:"w1u8-l2", level:1, q:"Why is “The meeting is on 02/03” risky in an email to people in several countries?", options:[
      {t:"Some readers will read February 3, others 2 March", ok:true, why:"Countries order day and month differently."},
      {t:"Numbers are hard to translate", why:"Numbers translate easily; the order is the problem."},
      {t:"It doesn’t give the year", why:"That may matter, but the bigger risk is two different dates."},
      {t:"Slashes are not allowed in emails that go to people outside your company", why:"They are allowed; the meaning is the problem."}]},
    {id:"w1u8-q09", lesson:"w1u8-l2", level:2, q:"Which version of this sentence is clearest for readers in a second language: “Let’s touch base about the budget next week”?", options:[
      {t:"Let’s circle back on the budget next week.", why:"This is another idiom."},
      {t:"Let’s talk about the budget next week.", ok:true, why:"It uses plain words with the same meaning."},
      {t:"Let’s touch base re: budget, next wk.", why:"The idiom stays, and abbreviations make it harder."},
      {t:"Let’s have a ballpark chat about the budget.", why:"It adds a new idiom, and the meaning changed."}]},
    {id:"w1u8-q10", lesson:"w1u8-l2", level:2, q:"In one email, Mira writes “the agreement,” “the contract” and “the document” for the same thing. What is the risk?", options:[
      {t:"Readers may think there are three different things", ok:true, why:"In practical writing, a new word suggests a new thing. Use one term."},
      {t:"The email becomes too long", why:"Length isn’t the main problem."},
      {t:"It breaks a grammar rule", why:"It is grammatical; it is just unclear."},
      {t:"There is no risk, because using different words is good style", why:"Variety helps in stories, not in practical writing."}]},
    {id:"w1u8-q11", lesson:"w1u8-l2", level:3, q:"Rewrite this rule without the double negative: “Bags may not be left unless they are not in the hallway.”", options:[
      {t:"Bags may not be left in the hallway unless asked.", why:"This adds a condition that isn’t in the rule."},
      {t:"Bags can be left anywhere.", why:"This drops the rule about the hallway."},
      {t:"Bags must be left in the hallway.", why:"This reverses the meaning."},
      {t:"You can leave bags anywhere except the hallway.", ok:true, why:"It has the same meaning, as one positive rule with one exception."}]},
    {id:"w1u8-q12", lesson:"w1u8-l2", level:1, q:"How should you usually handle an abbreviation readers may not know, such as *PIN*?", options:[
      {t:"Write the term in full the first time, with the short form after it", ok:true, why:"“personal identification number (PIN)” teaches the short form once."},
      {t:"Use only the short form, because it is shorter", why:"Readers who don’t know it are stuck."},
      {t:"Put it in capital letters so readers notice it", why:"Capitals don’t explain anything."},
      {t:"Add a list of all the abbreviations at the end of the document, in alphabetical order", why:"That makes readers search; explain it where it first appears."}]},
    {id:"w1u8-q13", lesson:"w1u8-l2", level:2, q:"Which habit makes a text harder for a translation app?", options:[
      {t:"One idea per sentence", why:"This helps the app."},
      {t:"Naming the thing instead of writing “it”", why:"Clear reference helps the app."},
      {t:"Puns and wordplay", ok:true, why:"Wordplay depends on one language and rarely translates."},
      {t:"Keeping “that” in “Make sure that…”", why:"Small structure words can help the app see the sentence shape."}]},
    {id:"w1u8-q14", lesson:"w1u8-l2", level:2, q:"Which link text is best for a screen reader user?", options:[
      {t:"Click here", why:"It says nothing about where the link goes."},
      {t:"Here", why:"It gives even less information."},
      {t:"Read the parking rules", ok:true, why:"The link says what it opens."},
      {t:"More", why:"It doesn’t say more of what."}]},
    /* lesson 3 */
    {id:"w1u8-q15", lesson:"w1u8-l3", level:1, q:"Which step uses the imperative?", options:[
      {t:"You should fill the tank.", why:"It sounds like advice, and it is longer and less direct."},
      {t:"Filling the tank comes next.", why:"The action is hidden in a noun phrase."},
      {t:"The tank is filled to the line.", why:"This is a description, not an instruction."},
      {t:"Fill the tank to the line.", ok:true, why:"It starts with the verb, the normal form for instructions."}]},
    {id:"w1u8-q16", lesson:"w1u8-l3", level:2, q:"Which step puts the condition in the right place?", options:[
      {t:"Press Reset if the light flashes.", why:"The reader may press Reset before reading “if.”"},
      {t:"Press Reset. Only if the light flashes.", why:"The condition still comes after the action."},
      {t:"If the light flashes, press Reset.", ok:true, why:"The reader checks first, then acts."},
      {t:"Reset should be pressed when flashing occurs.", why:"It is passive, and the condition is unclear."}]},
    {id:"w1u8-q17", lesson:"w1u8-l3", level:1, q:"What is a step result?", options:[
      {t:"The last step of a procedure", why:"A result can follow any step."},
      {t:"What the reader sees or hears after a step, such as “The light turns green”", ok:true, why:"It shows the step worked and helps readers keep their place."},
      {t:"A short summary at the end of the instructions that repeats all of the steps in a few words", why:"That is the overall result, not a step result."},
      {t:"A warning about a step", why:"A warning comes before the step."}]},
    {id:"w1u8-q18", lesson:"w1u8-l3", level:3, q:"Chen’s instructions say: “6. Remove the cover. (WARNING: unplug the heater first, or you may get an electric shock.)” Readers sometimes get a shock. What is the best fix?", options:[
      {t:"Make the warning bold and red, so readers can’t miss it", why:"It still comes after the action."},
      {t:"Add a step before it, “Unplug the heater,” with the warning", ok:true, why:"The warning and the safe action now come before the risky one."},
      {t:"Move the warning to a list of safety notes at the end", why:"Readers may never reach it."},
      {t:"Delete the warning, because unplugging first is obvious", why:"Readers are getting shocks, so it isn’t obvious to them."}]},
    {id:"w1u8-q19", lesson:"w1u8-l3", level:2, q:"Instructions for a new app have 24 steps in one list. Readers get lost around step 15. What helps most?", options:[
      {t:"Split the list into parts with headings, each ending where readers can check", ok:true, why:"Short parts are easier to follow and catch mistakes early."},
      {t:"Use smaller text so the whole list fits on one screen and readers never need to scroll", why:"Smaller text is harder to read."},
      {t:"Remove the numbers", why:"Numbers help readers keep their place."},
      {t:"Add “see step 3” notes to many steps", why:"Cross-references make readers jump; the guidelines say to minimize them."}]},
    {id:"w1u8-q20", lesson:"w1u8-l3", level:2, q:"Which troubleshooting line uses the reader’s words?", options:[
      {t:"Paper feed malfunction", why:"Technical words the reader may not use."},
      {t:"Error state E4", why:"A code, unless it is exactly what the screen shows."},
      {t:"Input path obstruction", why:"These are technical words that readers don’t use."},
      {t:"The paper gets stuck", ok:true, why:"This is what the reader sees and would look for."}]},
    {id:"w1u8-q21", lesson:"w1u8-l3", level:1, q:"Why should an expert do the task slowly while writing instructions for it?", options:[
      {t:"To catch steps that feel obvious to them but not to a beginner", ok:true, why:"Experts skip steps without noticing; doing the task shows them."},
      {t:"To check the task still works the same way", why:"That helps, but it isn’t the main reason."},
      {t:"To make the instructions longer", why:"Length isn’t the goal."},
      {t:"Because readers want to know how long the task took the writer, so they can plan their time", why:"Readers need the steps, not the writer’s time."}]},
    /* lesson 4 */
    {id:"w1u8-q22", lesson:"w1u8-l4", level:1, q:"What is data minimization?", options:[
      {t:"Making a form as short as possible by replacing questions with codes and abbreviations", why:"Codes make forms harder, and that isn’t what the term means."},
      {t:"Deleting all data after one day", why:"That is a storage rule, not minimization."},
      {t:"Collecting only the personal information you need for a clear purpose", ok:true, why:"Ask for less, and only for a reason."},
      {t:"Using small fonts on forms", why:"Font size has nothing to do with what information you collect."}]},
    {id:"w1u8-q23", lesson:"w1u8-l4", level:2, q:"Which form question is clearest?", options:[
      {t:"Tel/email:", why:"It joins two questions with a slash."},
      {t:"Contact info (pref.), and best time to reach you:", why:"It is vague, and it uses an abbreviation."},
      {t:"If the event is canceled, how should we tell you? (Text / Email)", ok:true, why:"It asks one question in plain words, with a reason and clear options."},
      {t:"Your communication preferences for all future events:", why:"It is a vague label. Preferences for what?"}]},
    {id:"w1u8-q24", lesson:"w1u8-l4", level:2, q:"Which sign is a positive instruction?", options:[
      {t:"Do not enter.", why:"It says only what not to do."},
      {t:"No waiting.", why:"Only what not to do, and unclear."},
      {t:"Entry is forbidden to all persons at all times.", why:"It says only what not to do, in more words."},
      {t:"Please wait here until your name is called.", ok:true, why:"It tells people what to do."}]},
    {id:"w1u8-q25", lesson:"w1u8-l4", level:3, q:"Sione writes a letter refusing a request for a refund. Which order fits the lesson best?", options:[
      {t:"The rules for refunds, the history of the store, then the decision, and the phone number at the end", why:"The decision is hidden after background."},
      {t:"The phone number, the decision, the options, the reason", why:"The reason should come right after the decision."},
      {t:"The decision, the reason, what the reader can do and by when, where to get help", ok:true, why:"The reader learns where they stand, why, and what to do next."},
      {t:"An apology, a second apology, the options, the decision", why:"A long warm-up delays the news."}]},
    {id:"w1u8-q26", lesson:"w1u8-l4", level:2, q:"Which error message helps the reader most?", options:[
      {t:"Invalid entry.", why:"It doesn’t say what to fix."},
      {t:"Enter your postal code, for example 90210.", ok:true, why:"It says what to do and shows the format."},
      {t:"Error: field 7.", why:"A code and a number readers can’t use."},
      {t:"Wrong! Please check what you typed and try again.", why:"It blames the reader and gives no help."}]},
    {id:"w1u8-q27", lesson:"w1u8-l4", level:1, q:"What should the title of a notice do?", options:[
      {t:"Say “NOTICE” so people know it is official", why:"That says nothing about what is happening."},
      {t:"Say what to do or what is happening", ok:true, why:"“Water off on Tuesday” works even if people read nothing else."},
      {t:"Name the organization that wrote it", why:"That is useful lower down, but it is not the point."},
      {t:"Give the date the notice was written", why:"Readers need the date of the event, not of the notice."}]},
    {id:"w1u8-q28", lesson:"w1u8-l4", level:2, q:"A yoga class must check that students are adults. What should the form ask?", options:[
      {t:"Your full date of birth", why:"It asks for more than the class needs."},
      {t:"A copy of your passport", why:"That is far more than a yoga class needs."},
      {t:"Your age and your parents’ names", why:"That is far more than needed, and it is private."},
      {t:"Are you 18 or older? (Yes / No)", ok:true, why:"Exactly what the class needs to know."}]},
    /* lesson 5 */
    {id:"w1u8-q29", lesson:"w1u8-l5", level:1, q:"What does a readability formula count?", options:[
      {t:"Sentence length and word length", ok:true, why:"Flesch–Kincaid uses words per sentence and syllables per word."},
      {t:"How many readers understood the text", why:"It never asks readers."},
      {t:"The number of headings", why:"Formulas ignore layout."},
      {t:"Whether the facts are correct", why:"Formulas can’t check truth."}]},
    {id:"w1u8-q30", lesson:"w1u8-l5", level:2, q:"In a paraphrase test, what do you ask the reader to do?", options:[
      {t:"Correct the spelling and grammar, and mark any sentences that seem too long", why:"That is proofreading, not a paraphrase test."},
      {t:"Rate the text from 1 to 10", why:"A rating doesn’t show what they understood."},
      {t:"Say in their own words what it means and what they would do", ok:true, why:"Their words show what reached them."},
      {t:"Read it aloud as fast as they can", why:"Speed doesn’t show understanding."}]},
    {id:"w1u8-q31", lesson:"w1u8-l5", level:2, q:"During a usability test, a reader can’t find the switch mentioned in step 3. What does this most likely tell you?", options:[
      {t:"The reader needs more practice with this kind of device", why:"Testers show where the text fails; it isn’t the reader’s fault."},
      {t:"Step 3 should start with where the switch is", ok:true, why:"“On the back, …” helps readers find it before they act."},
      {t:"The test was badly planned, so its results don’t count", why:"The test worked: it found a problem."},
      {t:"Step 3 should be deleted, because readers can find the switch alone", why:"The reader still needs the step."}]},
    {id:"w1u8-q32", lesson:"w1u8-l5", level:3, q:"Amara fixes her notice after a paraphrase test with her neighbor. How should she check the fix?", options:[
      {t:"Ask the same neighbor to read the new version and say whether it is better now", why:"The neighbor now knows what it means, so they can’t test it fairly."},
      {t:"Run a readability formula", why:"A score can’t show whether the misunderstanding is gone."},
      {t:"Read it herself one more time", why:"She knows what she meant, so she can’t see the gap."},
      {t:"Test the new version with a reader who hasn’t seen it", ok:true, why:"A new reader shows whether the fix works."}]},
    {id:"w1u8-q33", lesson:"w1u8-l5", level:2, q:"Why can cutting a text just to lower its readability score make it worse?", options:[
      {t:"Shorter texts always confuse readers", why:"Many shorter texts are clearer. The problem is cutting without thinking."},
      {t:"It can remove words such as *because*, *until* and the names of things", ok:true, why:"Those words carry the meaning the reader needs."},
      {t:"Readability formulas only measure length, so a shorter text always gets a worse score", why:"A shorter text usually gets an easier score. The problem is what gets lost."},
      {t:"Readers prefer long texts", why:"Readers prefer clear texts."}]},
    {id:"w1u8-q34", lesson:"w1u8-l5", level:1, q:"What is a controlled comparison?", options:[
      {t:"Comparing your text with a style guide", why:"That is an edit check, not a test with readers."},
      {t:"Comparing readability scores of two texts", why:"Scores alone don’t involve readers."},
      {t:"Asking one reader to read two drafts and say which one they like better, and why", why:"It is useful, but a controlled comparison uses groups and measures."},
      {t:"Two versions, each given to a different group of readers, with results measured", ok:true, why:"It shows which version works better, with enough readers."}]},
    {id:"w1u8-q35", lesson:"w1u8-l5", level:3, q:"Joaquín has no time for a full test of his instructions before tomorrow. What is the best plan?", options:[
      {t:"Send them untested, because testing is only for big organizations with time and money", why:"Even a very small test finds problems."},
      {t:"Check the readability score and send them if it is low", why:"A score can’t show missing steps or unclear words."},
      {t:"Ask one new reader to follow them for ten minutes, then fix what they stumble on", ok:true, why:"One reader and ten minutes still find the biggest problems."},
      {t:"Add “Contact me if anything is unclear” at the end", why:"It is useful, but it moves the testing to every reader."}]}
  ]
});


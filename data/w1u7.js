/* Writing Craft · Unit 7 · Messages and emails */
ICA.addUnit({
  id:"w1u7", track:"w1", n:7, title:"Messages and emails", icon:"✉️",
  blurb:"Most of the writing people do every day is messages: emails, chats and texts. In this unit you write subject lines that say what an email is about, put the point first and find a tone that is clear and warm. You make requests that are easy to answer, reply well, and handle the hard ones: saying no, apologizing and complaining. You also write for chat and for readers from other places. You start and finish with the same email, so you can see what changed.",
  goals:[
    "Write subject lines and first lines that tell the reader what an email is about and what you need",
    "Keep to one topic per message, and know when to start a new email",
    "Choose words that sound clear and warm, and check your tone before you send",
    "Write requests that are easy to answer, and replies that answer every question",
    "Say no, apologize and complain in writing in a way that is clear, honest and kind",
    "Write chat messages and texts that people can act on, and write for readers from other cultures"
  ],
  read:[
    {book:"caw", where:"Section 6.1 “Emailing”", note:"An email, part by part: subject line, opening, body, closing and the checks before you send. It also has a part on using AI to help write emails."},
    {book:"twe2", where:"Section 7.1 “Correspondence: Emails and Letters”", note:"Workplace emails and letters, with examples."},
    {book:"bcs", where:"Chapter 17, “Delivering a Negative News Message”", note:"How to give bad news in writing at work."}
  ],
  sources:[
    {t:"Communication at Work, 2nd edition (2026), 6.1 Emailing (eCampusOntario, CC BY 4.0)", url:"https://ecampusontario.pressbooks.pub/communicationatwork/chapter/6-1-emailing/"},
    {t:"Business Communication for Success (University of Minnesota Libraries Publishing, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/businesscommunication/"},
    {t:"Purdue OWL: Professional, Technical Writing", url:"https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/index.html"}
  ],
  checkpoint:["w1u7-q04","w1u7-q11","w1u7-q18","w1u7-q26","w1u7-q33"],
  lessons:[
  /* ===================== LESSON 1 · Subject lines and the point first ===================== */
  {id:"w1u7-l1", title:"Subject lines and the point first", minutes:60,
   hook:{q:"Leilani looks at her inbox on her phone. Before she opens an email, what can she usually see?", options:["Only the name of the sender","The sender, the subject line and the first few words","The whole message, in small type"], answer:1,
     reveal:"**The sender, the subject line and the first few words.** Most email apps show a short preview of the first line under the subject. How much depends on the app and the screen. So the subject and the first line do most of the work: many readers decide from them whether to open the email now, later or never. This lesson is about those two lines."},
   goals:["Write a subject line that says what the email is about and what you need","Put the point of an email in the first two lines","Keep to one topic per email, and know when to start a new one"],
   learn:[
    {h:"What the reader sees first", body:[
      {lead:"An email is read in two steps: first in the inbox list, then (maybe) opened."},
      "In the inbox, the reader sees the sender, the [[subject-line|subject line]] and the first words of the message. That short text is the **[[email-preview-line|preview line]]**. Busy readers scan the list and choose what to open. If the subject and the first words say nothing, the email waits.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="20" y="6" width="300" height="288" rx="14" stroke-width="2"/><text x="40" y="32" font-weight="bold">Inbox</text><rect class="d-rose" x="32" y="44" width="276" height="70" rx="6" stroke-width="1.5"/><text x="44" y="63" font-weight="bold">Ravi Menon</text><text class="s" x="298" y="63" text-anchor="end">unclear</text><text x="44" y="82">Question</text><text class="s" x="44" y="101">Hi, I hope you had a good weekend…</text><rect class="d-sage" x="32" y="122" width="276" height="70" rx="6" stroke-width="1.5"/><text x="44" y="141" font-weight="bold">Lucía Ortiz</text><text class="s" x="298" y="141" text-anchor="end">clear</text><text x="44" y="160">Room 4 on Thu 2–4 p.m.: OK?</text><text class="s" x="44" y="179">Can you confirm by Wednesday noon?</text><rect class="d-sage" x="32" y="200" width="276" height="70" rx="6" stroke-width="1.5"/><text x="44" y="219" font-weight="bold">Building office</text><text class="s" x="298" y="219" text-anchor="end">clear</text><text x="44" y="238">Water off Tue 9–11 a.m.</text><text class="s" x="44" y="257">No action needed. Fill a kettle…</text><text class="s" x="170" y="286" text-anchor="middle">subject + first words = what the reader sees</text></svg>', alt:"A phone inbox with three emails. The first, from Ravi Menon, has the subject “Question” and the preview “Hi, I hope you had a good weekend…,” marked unclear. The second, from Lucía Ortiz, has the subject “Room 4 on Thu 2–4 p.m.: OK?” and the preview “Can you confirm by Wednesday noon?” This one is marked clear. The third, from the building office, has the subject “Water off Tue 9–11 a.m.” and the preview “No action needed. Fill a kettle…,” marked clear.", cap:"In the inbox list, the subject and the first words are all the reader sees."},
      "Ravi’s email may be important, but the reader can’t tell. Lucía’s and the building office’s emails tell the reader what they are about before anyone opens them.",
      "The Digital Foundations track has a short lesson on emails that get answered: {{email-writing}}. This unit goes further into the writing itself: subject lines, openings, tone, requests, replies and hard messages."
    ]},
    {h:"Your starting email", body:[
      "Before you learn anything new, write one email. In lesson 5 you will write the same email again, and the Writing Lab will show the two versions side by side. Don’t study first. Write what feels right today.",
      {lab:"write", tool:"draft", task:"w1u7-l1-s0", words:[80,200], textLabel:"Your brief", t:"Starting task: a double booking",
       prompt:"Write the email to Mr. Adeyemi, the hall manager. Use the facts in the brief. Write a subject line too. Work quickly and don’t polish. The lab saves automatically.",
       text:"**Starting task: a double booking.**\n\nYou run a free drawing class for children. In January you booked the main room of the Riverside Community Hall for **Saturday, March 14, from 10 a.m. to 1 p.m.** You paid a **$60 deposit** (receipt number **2207**).\n\nYesterday the hall manager, Mr. Adeyemi, sent you one line: “There seems to be a double booking on the 14th. We will sort it out.” You have heard nothing since.\n\nToday is Thursday, March 5. Eighteen families have signed up for the class. If the room or the date changes, you must tell the families by **Wednesday, March 11**.\n\n**Your job:** write an email to Mr. Adeyemi. Write a subject line first, on its own line (start it with “Subject:”).\n\nThere is no wrong answer. In lesson 5 you will write this email again and compare.",
       rubric:["My email has a subject line","Mr. Adeyemi can tell what I want from the first two sentences","I asked for one clear thing, with a date","I used the facts from the brief: date, time, deposit, receipt","I wrote it quickly, the way I would today"]},
      "The lab saves your email automatically on this device. When you finish, tap **← Back to Unit 7 · Lesson 1**. You will not see a model now. Lesson 5 has one."
    ]},
    {h:"Subject lines that do the work", body:[
      {lead:"A good subject line says what the email is about and, if you need something, what and by when."},
      "*Communication at Work* (2nd edition, 2026) gives the subject line its own section (6.1.3). Its advice comes down to this: be specific, so the reader knows what the email is about before opening it. A subject line also helps both of you find the email again months later.",
      {table:[["Before","After"],["Question","Can you take the 9 a.m. shift on May 3?"],["Meeting","Budget meeting moved to Thu 2 p.m."],["Important!!!","Office closed Monday for repairs"],["Hi from Kwame","Kwame Mensah: application for the driver job"]]},
    ]},
    {h:"What goes into a subject line", body:[
      "Three things often go into a subject line:",
      {list:["**The topic**, in specific words: “budget meeting,” not “meeting.”","**The news or the action**: “moved to Thursday,” “please confirm,” “can you…?”","**A date**, if one matters: “by Friday,” “on May 3.”"]},
      "Not every subject needs all three. “Lunch menu for the June 6 party” is fine on its own. Keep it short enough to read in the inbox list. On a phone, long subjects are often cut off at the end, so put the important words first.",
      {tip:"Write the subject line **last**, when you know what the email says. If you can’t write it, you may not know yet what you want from the reader."}
    ]},
    {h:"Labels, and subjects that change", body:[
      "Some workplaces start the subject with a short **[[subject-label|label]]** that tells the reader what kind of email it is:",
      {table:[["Label","What it tells the reader"],["Action needed:","You must do something"],["Decision:","Something has been decided, or must be"],["FYI:","For your information; no reply needed"],["Reminder:","A repeat of an earlier message or deadline"]]},
      "Use labels only if your readers know them, and use them honestly. If every email says “Action needed,” readers stop noticing the label. *FYI* means “for your information.” It is common in workplaces, but some readers may not know it, so in a message to the public, write “No reply needed.”",
      "**Change the subject when the topic changes.** A long [[thread]] called “Re: Re: lunch” that is now about next year’s budget is hard to find and easy to ignore. Start a new email, or edit the subject: “Budget for next year (was: lunch).”"
    ]},
    {h:"Write subject lines", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Write a better subject line for each email.",
      {ol:["Tomás asks his team to read a budget draft and send comments by Friday, May 8. His subject: **“Budget”**.","A yoga teacher tells students that Tuesday’s class (May 5) is canceled. The next class is Thursday. Subject: **“Important information!!!”**.","Hana sends notes from the April 28 planning meeting. Nobody needs to do anything. Subject: **“Notes”**.","Seo-yeon asks her landlord to repair the leaking kitchen faucet in apartment 3B. Subject: **“Problem”**."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Please comment on the budget draft by Fri, May 8\n2. Tuesday class canceled (May 5); next class Thursday\n3. FYI: notes from the April 28 planning meeting\n4. Apt 3B: kitchen faucet is leaking; please repair", label:"Model subject lines"},
      {list:["**1** has the topic, the action and the date. A reader knows what to do without opening the email.","**2** gives the news. The students who only read the inbox list still won’t come on Tuesday.","**3** uses “FYI” for a team that knows it. For readers outside a workplace, “Notes from the April 28 meeting (no reply needed)” works too.","**4** starts with the apartment number, so the landlord knows at once whose faucet it is."]},
      "Your subjects may use other words. Check two things: does each one name the topic in specific words, and does it show what the reader must do, if anything?"
    ]},
    {h:"The point in the first two lines", body:[
      {lead:"Put the point of the email in the first one or two sentences, after a short greeting."},
      "The point is the one thing the reader must know or do. Unit 5 called this putting the point first ({{point-first-openings}}). In emails it is sometimes called **[[bluf|BLUF]]**, “bottom line up front.” The preview line then carries the point too, so the reader gets it even before opening the email.",
      {ex:"Subject: Saturday\n\nHi everyone,\n\nI hope you’re all well and enjoying the warmer weather. As some of you know, we’ve been talking for a while about how to make the Saturday sessions work better for everyone, and there have been a few different ideas. After a lot of discussion with the coaches, and with the parents who came to the meeting last week, we’ve decided to try something new. From May 9, Saturday training will start at 9:30 instead of 9:00.\n\nPriya", label:"Before: the point in the last sentence"},
      {ex:"Subject: Saturday training starts at 9:30 from May 9\n\nHi everyone,\n\nFrom May 9, Saturday training will start at 9:30 instead of 9:00. The end time stays the same.\n\nWe made the change after talking with the coaches and with parents at last week’s meeting.\n\nPriya", label:"After: the point first"},
      "The “after” version is shorter, but that is not the main change. The main change is the **order**: the news first, the reason second.",
      {tip:"A short warm line before the point is fine, and in some workplaces and cultures it is expected: “I hope your week is going well.” Keep it to one line. Then give the point."}
    ]},
    {h:"What counts as the point", body:[
      "Different emails have different points. Ask yourself: what is the one thing the reader must know or do?",
      {table:[["Kind of email","The point that goes first"],["A request","What you need, and by when"],["News or a change","What changed, and when"],["A reply to a question","The answer: yes, no, or the information"],["An update on a project","Where things stand, and any problem"]]},
      "The reasons, the background and the details come after the point. Many writers put them first because that is the order in which they thought it through. Readers need the opposite order.",
      "In a reply, the first word can be the answer: “Yes, I can lead Thursday’s meeting.” “No, the room isn’t free on Friday, but Monday is.”"
    ]},
    {h:"Write an email from notes", body:[
      {h:"Your turn 2"},
      "Now write a whole email in the lab from someone else’s notes.",
      {lab:"write", tool:"draft", task:"w1u7-l1-s2", words:[50,130], textLabel:"Your brief", t:"Your turn 2: the book swap moves",
       prompt:"Write Mariam’s email to the book swap group from her notes. Write a subject line that gives the news, and put the change in the first two lines. Ask for helpers once, with a date.",
       text:"**Write an email from notes.**\n\nMariam runs a monthly book swap for her neighborhood. She writes to the group’s email list. Here are her notes, in the order she thought of them:\n\n- the park has a festival on Saturday, June 6\n- so the swap moves to **Sunday, June 7**\n- same time: 2 to 4 p.m.\n- same place: the library garden\n- need 2 people to carry tables at 1:30 p.m., reply by Thursday\n- bring up to 5 books\n- children’s books welcome\n\n**Your job:** write Mariam’s email. Start with a “Subject:” line. Put the change first. Keep every fact.",
       rubric:["The subject line gives the news, not only the topic","The new date is in the first two sentences","The time and place are clear","The request for helpers says what, when and reply by when","The reason for the change comes after the news","Every fact from the notes is there"]},
      "A model email is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Subject: Book swap moves to Sunday, June 7 (same time and place)\n\nHi everyone,\n\nThis month’s book swap moves to Sunday, June 7, from 2 to 4 p.m. It is still in the library garden. We moved it because the park has a festival on Saturday.\n\nCan you help? I need two people to carry tables at 1:30 p.m. If you can, please reply by Thursday.\n\nAs always, bring up to five books. Children’s books are welcome.\n\nSee you there,\nMariam", label:"A model email"},
      {list:["**The subject gives the news**, so people who never open the email still know the date.","**The change comes first**, with the time and place. The reason is one short sentence after it.","**The request has its own paragraph**, so it doesn’t get lost. It says what, when, and reply by when.","**The usual details come last**, because regular members already know them."]},
      "Your email may be longer or shorter. Check it against the rubric, not against the model."
    ]},
    {h:"One message, one topic", body:[
      {lead:"When an email has one topic, it is easier to answer, forward and find."},
      "If you ask three unrelated things in one email, the reader often answers the easiest one and forgets the others. A **[[one-topic-message|one-topic message]]** avoids this. Separate topics also go to the right people: the question about the printer goes to the person who fixes printers, not to your whole team.",
      {table:[["Send separate emails when…","One email is fine when…"],["The topics are unrelated","The topics are parts of one project"],["Different people must act on each","The same person acts on all of them"],["Someone may need to find one topic later","The reader will deal with them together"]]},
      "If one email has several points, number them. The reader can then answer “1. Yes. 2. No. 3. Friday.” Lesson 3 shows how."
    ]},
    {h:"Untangle a thread", body:[
      {h:"Your turn 3"},
      "Ibrahim volunteers at a community garden. A long email thread has the subject **“Re: Re: Fwd: Saturday”**. It started as a message about Saturday’s volunteer shifts. Now it has three topics:",
      {list:["Who works which shift this Saturday (all volunteers need to know)","Whether the group can spend $80 on paint for the shed (the treasurer decides)","Who has the key to the tool storeroom (one person needs to answer)"]},
      "On paper or in notes:",
      {ol:["Decide which topic can stay in this thread and which need new emails.","Write a new subject line for each email.","For each email, write the first sentence."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Email 1 (reply in the old thread, with a new subject):\nSubject: Saturday shifts: final list (was: Fwd: Saturday)\nHere is the final list of shifts for this Saturday.\n\nEmail 2 (new, to the treasurer):\nSubject: Can we spend $80 on paint for the shed?\nCould we spend $80 on paint for the shed this month?\n\nEmail 3 (new, or a direct message):\nSubject: Who has the tool storeroom key?\nDoes anyone have the key to the tool storeroom?", label:"A model"},
      {list:["**The shifts stay in the old thread**, because that is where everyone expects them. The subject changes to say what it is now.","**The paint question goes only to the treasurer**, who decides. Others don’t need it.","**The key question** needs one quick answer. A short email, a chat message or a text all work."]},
      "If you kept two topics together, ask: do the same people need both, and will they answer both at the same time? If yes, one email with numbered points is fine."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A subject that only names a topic: “Meeting”","Add the news or the action: “Meeting moved to Thu 2 p.m.”"],["Three paragraphs of background before the point","The point first, then the background"],["“URGENT!!!” in capitals","Say what is needed and by when: “Please confirm by noon today”"],["A thread whose subject no longer matches the topic","Edit the subject, or start a new email"],["Several unrelated requests in one email","One email per topic, or numbered points for one reader"]]}
    ]},
    {h:"Key words", body:[{terms:["subject-line","email-preview-line","subject-label","bluf","one-topic-message","thread"]}]}
   ],
   try:[
    {id:"w1u7-l1-x1", after:0, type:"mcq", q:"In most email apps, what does the reader see in the inbox list before opening an email?", options:[
      {t:"The sender, the subject and the first words", ok:true, why:"That is why the subject and the first line matter so much: the reader decides from them."},
      {t:"The name of the sender and the time it arrived, with nothing about what is inside", why:"Most apps show more than that: the subject and a short preview too."},
      {t:"The whole message in smaller type", why:"The list shows only a short preview. The reader must open the email to see the rest."},
      {t:"Only the subject line", why:"Most apps also show the sender and a preview of the first line."}]},
    {id:"w1u7-l1-x2", after:3, type:"sort", q:"Is each subject line **unclear** or **clear**?", buckets:["Unclear","Clear"], items:[
      {t:"“Hi”", b:0, why:"It says nothing about the topic or what the writer needs."},
      {t:"“Room 4 booked Thu 2–4 p.m.: OK?”", b:1, why:"Topic, time and the question are all there."},
      {t:"“Quick question”", b:0, why:"The reader can’t tell what the question is about."},
      {t:"“Invoice 3318 paid on May 2”", b:1, why:"The reader knows the news without opening the email."},
      {t:"“Update”", b:0, why:"It doesn’t say what the update is about."},
      {t:"“Please sign the lease renewal by June 1”", b:1, why:"The action and the date are both in the subject."}]},
    {id:"w1u7-l1-x3", after:4, type:"match", q:"Match each subject label with what it tells the reader.", pairs:[
      ["Action needed:","You must do something","The label warns the reader that a task is inside."],
      ["FYI:","For information; no reply needed","FYI means “for your information.”"],
      ["Reminder:","A repeat of an earlier message or deadline","It points back to something the reader already got."],
      ["Decision:","Something has been decided, or must be","The reader knows a choice is the topic."]]},
    {id:"w1u7-l1-x4", after:4, type:"mcq", q:"A long thread called “Re: Re: lunch order” is now about the date of the team trip. What should Carmen do when she replies?", options:[
      {t:"Keep the subject, so everyone can find the thread", why:"Nobody will look for the team trip under “lunch order.”"},
      {t:"Add “URGENT” to the start of the subject", why:"That makes the email louder, not clearer. The subject still says “lunch order.”"},
      {t:"Change the subject, for example “Team trip: choose a date by Friday”", ok:true, why:"The subject now matches the topic, so people can see it and find it later."},
      {t:"Put the trip date in the last line of her reply, where people will see it after reading the lunch messages", why:"The topic is still hidden under the old subject, and the point is at the end."}]},
    {id:"w1u7-l1-x5", after:7, type:"spot", q:"Tap the parts of this opening that only warm up and delay the point.", ask:"delays the point", parts:[
      {t:"Hi Ms. Okoro,", flag:false, why:"A greeting is fine."},
      " ",
      {t:"I hope you are well.", flag:false, why:"One short warm line is fine, and in many workplaces it is expected."},
      " ",
      {t:"I am writing this email to let you know that", flag:true, why:"This only says that an email is coming. The reader already knows."},
      " ",
      {t:"as you may or may not know,", flag:true, why:"This adds nothing. Cut it and give the news."},
      " ",
      {t:"the library closes at 5 p.m. on Friday, June 5.", flag:false, why:"This is the point."},
      " ",
      {t:"Please return your books by Thursday.", flag:false, why:"This is a clear request with a date."}]},
    {id:"w1u7-l1-x6", after:8, type:"mcq", q:"Sunil asks, “Can you lead Thursday’s meeting?” Which reply puts the point first?", options:[
      {t:"Thanks for thinking of me. I’ve been looking at my calendar, and…", why:"The reader has to read on to learn the answer."},
      {t:"Yes, I can. I’ll send the agenda by Wednesday.", ok:true, why:"The answer is the first word, and the next step follows."},
      {t:"Great question! Let me check a few things and get back to you.", why:"This is a possible holding reply, but it gives no answer and no time."},
      {t:"Leading meetings is something I really enjoy doing, so…", why:"The answer is hidden behind a sentence about the writer."}]},
    {id:"w1u7-l1-x7", after:8, type:"order", q:"Put the parts of a point-first email in order.", items:[
      {t:"A subject line that gives the point", why:"The subject comes first: the reader sees it in the inbox."},
      {t:"A short greeting", why:"Then comes a greeting, and maybe one warm line."},
      {t:"The point: the request, the news or the answer", why:"The point comes right after the greeting."},
      {t:"The reasons and details the reader needs", why:"Background and details support the point, so they come after it."},
      {t:"The next step and your name", why:"The email ends with what happens next."}]},
    {id:"w1u7-l1-x8", after:11, type:"mcq", q:"João needs three things: a day off on May 20 and the name of a new client (both from his manager), and help with a broken printer. What is the best plan?", options:[
      {t:"One long email to his manager, with all three requests in one paragraph", why:"The manager may answer the easiest one and miss the others, and the printer isn’t the manager’s job."},
      {t:"A chat message to his manager that says only “Got a minute?”", why:"The manager still doesn’t know what João needs."},
      {t:"One email to his manager with the subject “A few things” and all three requests in the last line", why:"The subject says nothing, and the requests are at the end."},
      {t:"One numbered email to his manager, and a separate question about the printer", ok:true, why:"The manager acts on the day off and the client, so one email with numbered points works. The printer question goes to the person who can fix it."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Look at your inbox", how:["Look at the last ten emails you received. Don’t open them.","Which ones can you understand from the subject and preview alone? Which ones can’t you?","Write down one subject line you liked. What made it clear?"]},
      {t:"Fix your next three emails", how:["For the next three emails you send, write the subject line last.","Check that the point is in the first two sentences.","If an email has more than one topic, decide: split it, or number the points?"]},
      {t:"Reflect", how:["Did anyone answer faster than usual?","Which is harder for you: the subject line or the first line?"]}
     ],
     proof:"A starting email in the Writing Lab, four better subject lines, the book swap email, a plan for an untangled thread, and three real emails with the point first."},
   read:[
    {book:"caw", where:"Section 6.1 “Emailing”: 6.1.3 “Subject Line Title” and 6.1.5 “Message Opening”", note:"How to write a specific subject line and an opening that gets to the purpose."},
    {book:"twe2", where:"Section 7.1 “Correspondence: Emails and Letters”", note:"Optional. Workplace emails, with examples."}
   ]
  },
  /* ===================== LESSON 2 · Tone: clear and warm ===================== */
  {id:"w1u7-l2", title:"Tone: clear, warm and polite", minutes:60,
   hook:{q:"Ines asks a friend, “Can we meet at 8 instead of 7?” The friend replies: “Fine.” How does Ines read it?", options:["As friendly","As annoyed","She can’t be sure"], answer:2,
     reveal:"**She can’t be sure.** Said with a smile, “Fine” is friendly. Said with a sigh, it is annoyed. In writing there is no voice and no face, so the reader has to guess. This lesson is about the words that carry tone in writing, and how to check your tone before you send."},
   goals:["Explain why tone is easy to misread in writing","Replace cold or blaming words with clear, warm ones","Be polite without hiding the request","Check the tone of a message before you send it"],
   learn:[
    {h:"Tone without a voice", body:[
      {lead:"When we speak, our voice and face carry much of the tone. In writing, only the words are left."},
      "**[[writing-tone|Tone]]** is the attitude a text shows toward its reader: friendly, cold, patient, annoyed. In a conversation, the listener hears your voice and sees your face. In a message, they have only your words, and they fill in the rest themselves.",
      "So there is often a **[[tone-gap|tone gap]]**: the tone you meant is not the tone the reader hears. Research on email suggests that writers expect readers to recognize their tone more often than readers really do. In a set of studies published in 2005, Justin Kruger and colleagues found that email writers were too confident that readers would tell a joking message from a serious one.",
      {ex:"“Noted.”\n“As I said in my last email…”\n“Per my previous message, the form is attached.”\n“Why wasn’t this done?”", label:"Short lines that many readers hear as cold"},
      "None of these is rude on purpose. A writer in a hurry may mean “Thanks, I have it.” But a reader who is tired or worried often hears the worst version. Clear, warm wording costs a few extra words and saves a lot of trouble."
    ]},
    {h:"Three dials: warmth, directness, formality", body:[
      "It helps to think of tone as three separate dials. You set each one for the reader and the situation.",
      {fig:'<svg viewBox="0 0 340 250"><text x="20" y="24" font-weight="bold">Warmth</text><rect class="d-panel" x="20" y="34" width="300" height="14" rx="7" stroke-width="1.5"/><rect class="d-sage" x="170" y="34" width="110" height="14" rx="7" stroke-width="1.5"/><text class="s" x="20" y="66">cold</text><text class="s" x="320" y="66" text-anchor="end">gushing</text><text x="20" y="102" font-weight="bold">Directness</text><rect class="d-panel" x="20" y="112" width="300" height="14" rx="7" stroke-width="1.5"/><rect class="d-sage" x="160" y="112" width="120" height="14" rx="7" stroke-width="1.5"/><text class="s" x="20" y="144">hints only</text><text class="s" x="320" y="144" text-anchor="end">blunt order</text><text x="20" y="180" font-weight="bold">Formality</text><rect class="d-panel" x="20" y="190" width="300" height="14" rx="7" stroke-width="1.5"/><rect class="d-lup" x="60" y="190" width="220" height="14" rx="7" stroke-width="1.5"/><text class="s" x="20" y="222">very casual</text><text class="s" x="320" y="222" text-anchor="end">very formal</text><text class="s" x="170" y="244" text-anchor="middle">shaded: the usual safe range</text></svg>', alt:"Three horizontal bars. Warmth runs from cold to gushing; the safe range is shaded on the warm half but before gushing. Directness runs from hints only to blunt order; the safe range is shaded from the middle toward direct, but before blunt. Formality runs from very casual to very formal; a wide middle range is shaded, because the right level depends on the reader.", cap:"Clear and warm is a safe setting for most messages. The right formality depends on the reader."},
    ]},
    {h:"Setting each dial", body:[
      {list:["**Warmth**: how friendly the message feels. Aim for warm but not gushing. “Thanks for sending this so quickly” is warm. Three exclamation marks and “You’re amazing!!!” in a work email may feel like too much.","**Directness**: how plainly you say what you want. Aim for clear. “Could you send the form by Friday?” is direct and polite. “I was wondering if at some point it might be possible…” hides the request.","**Formality**: how close or distant the language is (its **[[register]]**). This one depends most on the reader: a close coworker, a new client, a government office. Unit 3 covered register in detail ({{tone-register-connotation-writing}})."]},
      "These dials are separate. A message can be informal and still cold (“k.”), or formal and still warm (“Thank you for your patience while we fixed this.”)."
    ]},
    {h:"Cold words and warmer swaps", body:[
      "Some words and phrases make a message sound cold or blaming, even when you don’t mean it. Here are common ones, with warmer versions that say the same thing.",
      {table:[["Can sound cold","Warmer, and just as clear"],["Noted.","Thanks, that’s clear."],["As I said in my last email…","As I mentioned on Monday, …"],["You failed to attach the file.","I don’t see the file. Could you send it again?"],["Please advise.","Could you tell me which date works?"],["ASAP","by Thursday at noon"],["Obviously, …","(cut it)"]]},
      "Notice what the warmer versions do. They describe the problem, not the person (“I don’t see the file,” not “You failed”). They replace vague pressure (“ASAP,” which means “as soon as possible”) with a clear date. And they cut words like *obviously* and *simply*, which can make the reader feel slow.",
      {tip:"Blame often hides in **“you” followed by a negative verb**: “you forgot,” “you didn’t,” “you failed.” Try “I” or “it” instead: “I haven’t received it yet,” “It looks like the file didn’t attach.”"}
    ]},
    {h:"Make four lines warmer", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Rewrite each line so it is clear and warm. Keep the same meaning.",
      {ol:["“You didn’t answer my question about the parking permit.”","“Send me the photos ASAP.”","“As I already explained, the deadline is Friday.”","“Wrong file. Try again.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. “I may have missed your answer about the parking permit. Could you let me know if it’s ready?”\n2. “Could you send me the photos by Wednesday evening?”\n3. “Just a reminder: the deadline is Friday.”\n4. “Thanks! I think this is the March file. Could you send the April one?”", label:"Model rewrites"},
      {list:["**1** describes the problem from the writer’s side (“I may have missed”) and repeats the question, so it is easy to answer.","**2** replaces ASAP with a clear time. The reader can plan, and the writer gets the photos when needed.","**3** drops “As I already explained,” which sounds like a complaint about the reader. The deadline is still clear.","**4** thanks the sender for trying, says exactly what is wrong and asks for the right file."]},
      "Your lines may be different. Check: does each one still say exactly what is needed? Does it describe the problem, not blame the person?"
    ]},
    {h:"Polite and clear at the same time", body:[
      {lead:"Polite words should make the request kinder, not harder to find."},
      "A **[[softener]]** is a word or phrase that makes a request or a criticism gentler: *could you*, *would you mind*, *please*, *I think*, *maybe*. One softener is polite. Five in a row hide the request.",
      {ex:"I was just wondering if maybe it might be possible to perhaps move the meeting at some point?", label:"Before: too many softeners"},
      {ex:"Could we move the meeting to Thursday?", label:"After: one softener, a clear request"},
      "Many learners of English are taught that longer means more polite. Sometimes it does. But too many softeners can make the reader unsure what you want, or make the request sound unimportant. For most requests, **one** polite form plus a clear verb and a date is enough: “Could you…by Friday?” The grammar unit on modal verbs has more on polite forms ({{obligation-politeness-english}}).",
      {table:[["Too soft","Clear and polite","Too blunt"],["I was wondering if you might possibly look at it…","Could you look at it by Friday?","Look at it."],["Sorry to bother you, but just maybe…","Would you mind checking the total?","Check the total."]]}
    ]},
    {h:"Match the reader’s style", body:[
      "When you write to someone for the first time, start a little more formal. When they reply, notice how they write, and move a little toward their style. This is **[[style-mirroring|mirroring]]**. If a new client writes “Hi Ana” and signs “Kenji,” you can write “Hi Kenji.” If they write “Dear Ms. Silva,” stay a little more formal.",
      "Mirroring also helps with small marks of tone:",
      {list:["**Exclamation marks** can add warmth (“Thanks!”). One per message is usually plenty in a work email.","**Capital letters** in whole words (“PLEASE REPLY”) read as shouting to many readers. Use **bold** or a clear date instead.","**Emoji** can be friendly with people who use them too. Leave them out of a first contact, a complaint or bad news, and take your lead from the reader."]},
      {tip:"There is no one correct level of formality. It depends on the workplace, the country, the relationship and the person. Lesson 5 looks at writing for readers from other cultures."}
    ]},
    {h:"Make a request clear", body:[
      {h:"Your turn 2"},
      "Ama needs the monthly sales figures from her coworker Jonas two days earlier. Her draft is so soft that the request almost disappears. Rewrite it in the lab.",
      {lab:"write", tool:"check", task:"w1u7-l2-s2", words:[30,100], textLabel:"Your brief", t:"Your turn 2: a request that is polite and clear",
       prompt:"Rewrite Ama’s email so the request is clear and still polite. Use one softener, not five. Cut the apologies. Keep it short and warm.",
       text:"**A request that is polite and clear.**\n\nAma writes a monthly report. Her coworker Jonas sends her the sales figures on the 5th of each month, and her report is due on the 6th. One day is not enough, so she would like the figures by the 3rd. Here is her draft:\n\n“Hi Jonas,\nI’m so sorry to bother you, and I know you are really busy, but I was just wondering if maybe it might possibly be OK to get the monthly sales figures a little bit earlier at some point? I kind of need them for my report, I think. Only if it’s not too much trouble, of course! Sorry again.\nThanks,\nAma”\n\n**Your job:** rewrite it so Jonas knows at once what Ama wants.\n\nFirst, tap **Copy the text from the brief**, then run the **Check** tool and look at the hedges and filler it marks.\nThen put the request in the first sentence, with one polite form (“Could you…?” or “Would it be possible…?”) and the date.\nNext, keep one short reason (the report is due on the 6th).\nFinally, end with a next step that makes the answer easy.",
       rubric:["The request and the date are in the first sentence","I used one polite form, not a stack of softeners","The email gives one clear reason","I cut the apologies (“Sorry to bother you,” “Sorry again”)","The email ends with an easy next step","It still sounds warm, not cold"]},
      "A model email is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hi Jonas,\n\nCould you send me the monthly sales figures by the 3rd, instead of the 5th? My report is due on the 6th, and one day isn’t enough to finish it.\n\nIf the 3rd is hard for you, let me know and we can find another day.\n\nThanks,\nAma", label:"A model email"},
      {list:["**The request comes first**, with one polite form and the date: “Could you send me… by the 3rd?”","**One reason** is enough for a small request. Unit 10 shows how to build a case for a bigger one.","**The last line** makes it easy for Jonas to answer, even if the answer is no.","**The apologies are gone.** Asking for something reasonable is not a bother. “Thanks” does the polite work instead."]},
      "Run the Check tool on your new version. The hedges and filler should be almost gone. If the tool still marks “just” or “really,” ask whether you need them."
    ]},
    {h:"Read it as the reader before you send", body:[
      "Most tone problems can be caught before you press Send. These habits help:",
      {ol:["**Read it as the reader, on a bad day.** Imagine they are tired and worried. Which words could they read as cold or blaming?","**Read it aloud**, or let the Writing Lab’s **Read aloud** tool read it to you. Words that sound sharp in a voice are sharp on the page too.","**Check the first and last lines.** They carry the most tone. A warm first line and a clear, friendly close help a lot.","**Wait if you are angry.** Write the draft, but don’t put the reader’s address in the To line yet. Read it again later. Often you will cut half of it.","**Ask someone you trust** to read an important message. Ask: “How does this sound to you?”"]},
      "AI writing tools can suggest a calmer or more polite version of a draft. *Communication at Work* (6.1) has a short section on using AI to help write emails. If you try one, read the result carefully: it may change your meaning, add things you didn’t say, or sound unlike you. Don’t paste private or confidential details into an online tool, and follow your workplace’s rules."
    ]},
    {h:"Reply to a tense message", body:[
      {h:"Your turn 3"},
      "Write a calm reply in the lab, then listen to it with the Read aloud tool.",
      {lab:"write", tool:"aloud", task:"w1u7-l2-s3", words:[40,120], textLabel:"Your brief", t:"Your turn 3: a calm reply",
       prompt:"Write a short, calm reply to Mr. Halvorsen. Use the facts in the brief. Then let the Read aloud tool read it to you, and change any word that sounds sharp.",
       text:"**A calm reply.**\n\nMr. Halvorsen chairs the residents’ group in your building. He sends you this message:\n\n“I noticed the recycling room was a mess again after your party on Saturday. This keeps happening. Please make sure it’s cleaned up.”\n\n**The facts:** You had six guests on Saturday. You took your recycling down on **Sunday at 9 a.m.**, sorted into the right bins. The room was already messy then: someone had left flattened boxes on the floor. You are happy to help tidy up this week.\n\n**Your job:** write a short reply. Thank him, say calmly what you did, and offer something useful.\n\nThen open **Read aloud**, listen, and fix any word that sounds sharp or defensive.",
       rubric:["I thanked him or showed I understand why he cares","I stated the facts calmly, without blame words","There is no “you” followed by a negative verb (“you assumed,” “you didn’t check”)","I offered a useful next step","When I listened to it, nothing sounded sharp","It is 120 words or fewer"]},
      "A model reply is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Hi Mr. Halvorsen,\n\nThanks for letting me know. I agree the recycling room has been a mess lately.\n\nI took my recycling down on Sunday at 9 a.m. and sorted it into the bins. By then there were already flattened boxes on the floor, so I don’t think they were ours.\n\nI’m happy to help tidy the room this week. Would Wednesday evening work?\n\nBest,\n(your name)", label:"A model reply"},
      {list:["**It starts by agreeing** with the part that is true: the room is a mess. That lowers the heat.","**The facts are calm and specific**: Sunday, 9 a.m., and sorted into the bins. “I don’t think they were ours” is honest without accusing anyone.","**There is no blame word.** The reply doesn’t say “You assumed” or “You should check before you write.”","**The offer to help** turns a complaint into a plan."]},
      "What did you change after listening? Many people find they cut a defensive word, such as “obviously” or “actually,” or a sentence that explains too much."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Short replies like “Noted.” or “Fine.”","Add a few warm words: “Thanks, that’s clear.”"],["“You failed to…” or “You didn’t…”","Describe the problem: “I don’t see…” or “It looks like…”"],["Five softeners before the request","One polite form, a clear verb and a date"],["“ASAP” and “URGENT” in capitals","A clear time, and the reason if it helps"],["Sending an angry draft at once","Wait, read it as the reader, then send"],["Copying an AI rewrite without reading it","Check the meaning and the facts, and keep your own voice"]]}
    ]},
    {h:"Key words", body:[{terms:["writing-tone","tone-gap","softener","style-mirroring","register"]}]}
   ],
   try:[
    {id:"w1u7-l2-x1", after:0, type:"mcq", q:"Why is tone easier to misread in an email than in a conversation?", options:[
      {t:"The reader has no voice or face to help, so they guess", ok:true, why:"Without voice and face, only the words carry the tone, and readers fill in the rest."},
      {t:"Emails are always more formal than conversations, so tone is lost", why:"Many emails are informal. Formality is not the reason."},
      {t:"People read emails more slowly than they listen", why:"Reading speed doesn’t explain why tone gets lost."},
      {t:"Email apps remove punctuation that shows feeling", why:"They don’t. The problem is what writing can’t carry: voice and face."}]},
    {id:"w1u7-l2-x2", after:2, type:"match", q:"Match each tone dial with a message that is at the far end of it.", pairs:[
      ["Very cold","“k.”","It is one letter with no greeting, so it has very little warmth."],
      ["Very indirect","“I was wondering if at some point it might be possible…”","The request is hidden in hints."],
      ["Very formal","“We hereby acknowledge receipt of your correspondence.”","The wording is distant and old-fashioned."],
      ["Gushing","“You’re amazing!!! Best team EVER!!!”","The warmth is turned up so far that it may not sound sincere."]]},
    {id:"w1u7-l2-x3", after:3, type:"mcq", q:"Which line describes the problem without blaming the reader?", options:[
      {t:"You forgot to sign the second page. Please do it now.", why:"“You forgot” blames the reader."},
      {t:"Obviously, the second page needs a signature too, like the first.", why:"“Obviously” suggests the reader should have known."},
      {t:"The second page still needs a signature. Could you sign it?", ok:true, why:"It describes the problem and asks for the fix, with no blame."},
      {t:"As I said before, both pages need a signature. Sign them, please.", why:"“As I said before” sounds like a complaint about the reader."}]},
    {id:"w1u7-l2-x4", after:3, type:"spot", q:"Tap the words in this message that may sound cold or blaming.", ask:"may sound cold or blaming", parts:[
      {t:"Hi Aiko,", flag:false, why:"This is a normal greeting."},
      " ",
      {t:"As per my last email,", flag:true, why:"Many readers hear this as “you didn’t read my email.” Name the date instead, or just give the information."},
      " ",
      {t:"the report is due on Friday.", flag:false, why:"The fact itself is clear and neutral."},
      " ",
      {t:"You failed to include the March numbers.", flag:true, why:"“You failed” blames. Try “I don’t see the March numbers.”"},
      " ",
      {t:"Could you add them by Thursday?", flag:false, why:"This is a clear, polite request with a date."},
      " ",
      {t:"Thanks, Daniel", flag:false, why:"This is a friendly close."}]},
    {id:"w1u7-l2-x5", after:6, type:"mcq", q:"Which request is polite **and** clear?", options:[
      {t:"I was just wondering if maybe you could possibly look at it sometime?", why:"It has too many softeners, so the reader can’t tell what or when."},
      {t:"Look at the draft.", why:"It is clear, but blunt for most work emails, and there is no date."},
      {t:"Sorry to bother you again, I know you’re busy, but maybe if you have time…", why:"The apology and hints bury the request."},
      {t:"Could you look at the draft by Friday?", ok:true, why:"It uses one polite form, a clear action and a date."}]},
    {id:"w1u7-l2-x6", after:7, type:"mcq", q:"Fatima writes to a new client for the first time. The client replies: “Hi Fatima, thanks! Cheers, Tom.” What should Fatima do in her next email?", options:[
      {t:"Move a little toward his style, for example “Hi Tom”", ok:true, why:"This is mirroring: the client has shown that first names and a friendly style are fine."},
      {t:"Stay very formal, with “Dear Mr. Tom,” to show respect", why:"Tom chose a casual style. “Dear Mr. Tom” is also not a correct form."},
      {t:"Use emoji and many exclamation marks to match his warmth", why:"Tom used one exclamation mark and no emoji. Mirroring means a small move, not a big jump."},
      {t:"Write in capital letters so the important parts stand out", why:"Whole words in capitals read as shouting to many readers."}]},
    {id:"w1u7-l2-x7", after:10, type:"order", q:"Mateo is angry about an email from a coworker. Put his steps in a sensible order.", items:[
      {t:"Write the draft without the coworker’s address in the To line", why:"He can write freely, with no risk of sending it by accident."},
      {t:"Wait a while, then read it again as the coworker would", why:"Time and the reader’s view show which words are too sharp."},
      {t:"Cut blame words and anything he would regret", why:"Now he edits the tone."},
      {t:"Add the address and send", why:"He sends it only at the end, when the message is calm and clear."}]},
    {id:"w1u7-l2-x8", after:10, type:"mcq", q:"An AI tool rewrites Mateo’s angry draft into a calm, polite email. What should he do next?", options:[
      {t:"Send it at once, because the tool has fixed the tone", why:"The tool may have changed the meaning or added things he didn’t say."},
      {t:"Read it carefully and check the meaning, the facts and the voice", ok:true, why:"The words go out under his name, so he must check them."},
      {t:"Paste the coworker’s private details in, so the tool understands the situation better", why:"Don’t paste private or confidential details into online tools."},
      {t:"Never use the result: AI text is always wrong", why:"That is too strong. A suggestion can help, if he checks it."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Check your sent messages", how:["Open five messages you sent recently: emails or chat.","Read each one as the reader, on a bad day. Mark any word that could sound cold, blaming or too soft.","Rewrite one line from each."]},
      {t:"Before you send", how:["For the next important message you write, read it aloud before you send it (or use the lab’s Read aloud tool).","Check the first and last lines for warmth.","Check that the request is clear: one polite form, a verb and a date."]},
      {t:"Reflect", how:["Do you tend to write too softly, too bluntly, or about right?","Which swap from this lesson will you use most?"]}
     ],
     proof:"Four warmer lines, Ama’s request rewritten in the lab, a calm reply that you listened to, and one real message checked for tone before sending."},
   read:[
    {book:"bcs", where:"Chapter 9, “Text, E-mail, and Netiquette”", note:"Short guidance on tone and courtesy in texts and emails at work."},
    {book:"caw", where:"Section 6.1 “Emailing”: the part “Using AI to Help Write Emails”", note:"Optional. How AI tools can help with an email draft, and what to check."},
    {book:"govukw", where:"Writing guidelines: “Use the right tone”", note:"Optional. How the UK government writes in a direct, human tone."}
   ]
  },
  /* ===================== LESSON 3 · Requests and replies ===================== */
  {id:"w1u7-l3", title:"Requests that get answers, and replies that help", minutes:60,
   hook:{q:"Which request is most likely to get a quick, useful answer?", options:["Any thoughts on the schedule for next month’s shifts at the store?","Can you take the 9 a.m. shift on May 3? Please tell me by Wednesday.","Can you look at the new schedule when you have time and let me know?"], answer:1,
     reveal:"**“Can you take the 9 a.m. shift on May 3? Please tell me by Wednesday.”** The reader knows exactly what you need, can answer yes or no, and knows when. The other two are easy to put off: the first doesn’t say what kind of thoughts are needed, and the third doesn’t say what to report or by when. This lesson shows how to write requests like the second one, and how to reply well when you are the one being asked."},
   goals:["Write a request that says what, who, by when and why","Make a request easy to answer, including easy to say no to","Ask several questions in one email so none gets lost","Reply by answering first, in the order the questions were asked, and send a short holding reply when you need time"],
   learn:[
    {h:"What makes a request easy to answer", body:[
      {lead:"A request is easy to answer when the reader knows exactly what to do, and how to reply."},
      "A **[[direct-request|direct request]]** says plainly what you need. It is not rude. For most readers, it is kinder than a hint, because they don’t have to guess. A clear request usually has five parts, though short ones can leave some out.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-lup" x="20" y="6" width="300" height="50" rx="8" stroke-width="2"/><text x="34" y="28" font-weight="bold">1. The ask</text><text class="s" x="34" y="46">Could you check the room booking?</text><rect class="d-panel" x="20" y="64" width="300" height="50" rx="8" stroke-width="2"/><text x="34" y="86" font-weight="bold">2. The details</text><text class="s" x="34" y="104">Room 4, Thursday, 2 to 4 p.m.</text><rect class="d-panel" x="20" y="122" width="300" height="50" rx="8" stroke-width="2"/><text x="34" y="144" font-weight="bold">3. By when</text><text class="s" x="34" y="162">by Wednesday noon</text><rect class="d-panel" x="20" y="180" width="300" height="50" rx="8" stroke-width="2"/><text x="34" y="202" font-weight="bold">4. Why (short)</text><text class="s" x="34" y="220">so I can send the invitations</text><rect class="d-sage" x="20" y="238" width="300" height="56" rx="8" stroke-width="2"/><text x="34" y="260" font-weight="bold">5. How to answer</text><text class="s" x="34" y="280">A yes or no is enough.</text></svg>', alt:"Five boxes in a column. 1. The ask: Could you check the room booking? 2. The details: Room 4, Thursday, 2 to 4 p.m. 3. By when: by Wednesday noon. 4. Why, short: so I can send the invitations. 5. How to answer: A yes or no is enough.", cap:"Five parts of a clear request. Short requests can leave out the why."},
      "Put together, that is three short sentences: “Could you check that Room 4 is booked for Thursday, 2 to 4 p.m.? Please tell me by Wednesday noon, so I can send the invitations. A yes or no is enough.”",
      "Give a **real deadline** with a day and time, and a reason if it helps. “By Wednesday noon, so I can send the invitations” is more likely to be met than “soon,” because the reader can see why it matters."
    ]},
    {h:"Make the answer easy, even a no", body:[
      "The easier it is to answer, the sooner you get an answer. Some ways to help:",
      {list:["**Ask a question with a short answer.** “Can you come on Tuesday?” is easier than “What are your thoughts on the timing?”","**Offer choices.** “Would Tuesday at 10 or Thursday at 2 work better?” The reader picks one.","**Give the reader everything they need** in the email: the date, the file, the link, the number. Don’t make them search.","**Make no easy to say.** “If you can’t, that’s fine. Just let me know by Wednesday, so I can ask someone else.”"]},
      "The last point matters. A request that allows a no is a real request; one that doesn’t is a demand. When people know they can say no, they often answer faster, and you can plan.",
      {ex:"Hi Arjun,\n\nAre you free to help at the information table on Saturday, May 16, from 10 a.m. to noon? It would be you and Yuki.\n\nIf you can’t make it, no problem. Just let me know by Wednesday so I can find someone else.\n\nThanks,\nSofia", label:"A request that is easy to answer"}
    ]},
    {h:"Rewrite three requests", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Rewrite each request so it is easy to answer. Invent any details you need (dates, times, names).",
      {ol:["“Let me know your thoughts on the flyer.”","“We need to find a time to meet at some point.”","“Can someone deal with the projector?”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. “Could you look at the flyer (attached) and tell me by Friday if anything is wrong? A short list is fine.”\n2. “Can we meet for 30 minutes next week? Tuesday at 10 a.m. or Thursday at 2 p.m. both work for me.”\n3. “Ana, could you check that the projector in Room 2 works before Monday’s talk at 6 p.m.?”", label:"Model requests"},
      {list:["**1** says what to look for, where the flyer is, how to answer and by when.","**2** gives two choices, so the reader can answer with one word.","**3** names one person. “Can someone…?” often means nobody does it, because everyone thinks someone else will."]},
      "Check your versions: could the reader answer each one in a sentence or less?"
    ]},
    {h:"Several questions in one email", body:[
      "Sometimes you need several answers from the same person about the same topic. Then one email is fine, but **number the questions** and put each on its own line.",
      {ex:"Hi Pedro,\n\nI have some questions about the June workshop. I’m wondering about the room size, and also whether we can have coffee, and I’m not sure how many people have signed up so far, or if there’s parking for the speaker.\n\nThanks,\nBongani", label:"Before: four questions in one sentence"},
    ]},
    {h:"Number the questions", body:[
      {ex:"Hi Pedro,\n\nHere are four quick questions about the June workshop. I need the answers by Friday to finish planning:\n\n1. How many people can the room hold?\n2. Can we have coffee?\n3. How many people have signed up so far?\n4. Is there parking for the speaker?\n\nThanks,\nBongani", label:"After: numbered questions"},
      "In the “before” version, Pedro will probably answer one or two questions. In the “after” version, he can reply “1. 40. 2. Yes. 3. 22. 4. Yes, two spaces.” The lead-in line also says why the answers matter, and when."
    ]},
    {h:"Replying: answer first, in the same order", body:[
      {lead:"When you reply, start with the answer, and answer every question."},
      "Many replies begin with background, or answer only the question the writer found easiest. Good replies do three things:",
      {ol:["**Answer first.** The first words are the answer: “Yes,” “No,” “Thursday works,” “The total is $412.”","**Answer every question, in the same order.** If the email had numbered questions, use the same numbers.","**Say what happens next**, if anything: “I’ll send the list on Monday.”"]},
      "For a long email with many questions, you can write an **[[inline-reply|inline reply]]**: you copy each question into your reply, then write your answer under it. Say at the top that you have done this: “My answers are below each question.” Don’t rely on colors to show which text is yours: some apps and screen readers don’t show them.",
      {tip:"If someone asks two questions and you can answer only one now, say so: “1. Yes. 2. I don’t know yet. I’ll find out and tell you by Friday.” A missing answer looks like a forgotten one."}
    ]},
    {h:"When you can’t answer yet", body:[
      "Sometimes you need time: to check with someone, to find a file, to think. A short **[[holding-reply|holding reply]]** tells the writer that you got the message and when they will hear from you.",
      {ex:"Thanks, Lerato. I need to check the budget with Sam. I’ll reply by Thursday.", label:"A holding reply"},
      "A holding reply is only useful if it has a time, and if you keep to it. “I’ll get back to you” with no time is easy to forget, for both of you.",
      "If you are the one waiting, and the deadline has passed, a short, friendly reminder in the same thread is normal. The Digital Foundations lesson {{email-writing}} shows how to write one."
    ]},
    {h:"Reply to four questions", body:[
      {h:"Your turn 2"},
      "Write a reply in the lab. Answer every question, in order, with the answer first.",
      {lab:"write", tool:"draft", task:"w1u7-l3-s2", words:[40,130], textLabel:"Your brief", t:"Your turn 2: reply to four questions",
       prompt:"Reply to Nkechi’s email. Answer all four questions, in her order, with the answer first. Say clearly what you can’t do, and offer something else. End with what happens next.",
       text:"**Reply to four questions.**\n\nYou offered to run the craft table at a community center’s spring fair. The organizer, Nkechi, writes:\n\n“Hi, thanks so much for offering to run the craft table! A few questions:\n1. Can you be there at 9:30 a.m. to set up?\n2. How many tables do you need?\n3. Do you need power for a glue gun?\n4. Can we list your name in the printed program?\nThanks, Nkechi”\n\n**Your answers:**\n1. You can’t come at 9:30. You can arrive at **10 a.m.** The fair opens at 11.\n2. You need **two tables**.\n3. You don’t need power: you use cold glue.\n4. Yes, but **first name only**.\n\n**Your job:** write your reply.",
       rubric:["I answered all four questions","The answers are in the same order as her questions","Each answer starts with the answer itself","I said clearly that 9:30 doesn’t work, and offered 10 a.m.","I said what happens next, or thanked her","The reply is 130 words or fewer"]},
      "A model reply is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hi Nkechi,\n\nThanks! Here are my answers:\n\n1. I can’t be there at 9:30, but I can arrive at 10 a.m. That gives me an hour to set up before the fair opens. Is that OK?\n2. Two tables, please.\n3. No power needed: I use cold glue.\n4. Yes, please list me by my first name only.\n\nSee you at the fair,\nYour name", label:"A model reply"},
      {list:["**The numbers match Nkechi’s**, so she can check each answer against her list.","**Each answer starts with the answer**: “I can’t… but I can,” “Two tables,” “No,” “Yes.”","**The one problem comes with a solution** (10 a.m.) and a short question, so Nkechi can confirm it.","**Nothing extra.** There is no long story about why 9:30 doesn’t work. A short reply is not a rude one."]},
      "If you wrote a paragraph instead of a numbered list, check whether Nkechi could find each answer quickly. If she could, your reply works."
    ]},
    {h:"Asking someone you don’t know well", body:[
      "A request to a stranger, or to someone much busier or more senior than you, needs a little more care. The reader owes you nothing, so make the request small, clear and easy to say no to.",
      {ol:["**Who you are**, in one line, and how you are connected, if you are.","**The request**, specific and as small as possible.","**Why them**, in one line, if it isn’t obvious.","**What it takes**: time, effort, a date.","**An easy no**, and thanks."]},
    ]},
    {h:"A request to a stranger", body:[
      {ex:"Subject: Could I leave 20 flyers for a free poetry reading?\n\nHello,\n\nI organize a free poetry reading at the Elm Street library on June 12. Could I leave about 20 flyers on your counter next week?\n\nYour customers love books, so I think some of them might enjoy it. I can drop the flyers off any day and collect any that are left after the event.\n\nIf it isn’t possible, I understand. Thank you for reading this.\n\nAmaru Quispe", label:"A request to a bookstore owner the writer has never met"},
      "Notice what is not there: no long story, no flattery, no pressure. The request is in the second sentence, and the reader knows exactly what saying yes would involve."
    ]},
    {h:"Write a request to a stranger", body:[
      {h:"Your turn 3"},
      "On paper or in notes, write a short email (5 to 8 lines) with a subject line. Choose one situation:",
      {list:["You want to ask a local café if your walking group (eight people) can meet there before its walk on Sunday mornings at 8:30.","You want to ask the author of a free online guide if you may print 15 copies of one page for a community class."]},
      "Use the five parts from this lesson. Then check: is the request in the first two sentences? Is saying no easy?",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Subject: Could our walking group meet at your café on Sundays?\n\nHello,\n\nI lead a small walking group (eight people) that starts near your café on Sunday mornings. Could we meet inside at 8:30 for about 15 minutes before we leave? Most of us would buy a coffee.\n\nIf Sunday mornings are too busy, I understand. A short reply either way would help us plan.\n\nThank you,\nGulnara", label:"A model email"},
      {list:["**One line says who** is writing, and the request follows at once.","**The size of the request is clear**: eight people, 15 minutes, Sundays at 8:30.","**There is something in it for the café**, said briefly and honestly.","**Saying no is easy**, and the writer asks for a reply either way."]},
      "For the printing request, the same parts work: who you are, the exact page and number of copies, what the copies are for, a promise to credit the author, and an easy no."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Let me know your thoughts.”","Ask a question with a short answer, and a date"],["“Can someone…?” to a group","Name one person"],["“ASAP” or “soon”","A day and time, and a short reason"],["Four questions in one long sentence","Numbered questions, one per line"],["Answering only the easy question","Answer every question, in the same order"],["“I’ll get back to you.”","A holding reply with a time: “I’ll reply by Thursday.”"]]}
    ]},
    {h:"Key words", body:[{terms:["direct-request","inline-reply","holding-reply"]}]}
   ],
   try:[
    {id:"w1u7-l3-x1", after:0, type:"sort", q:"Which part of a clear request is each phrase?", buckets:["The ask","By when","Why"], items:[
      {t:"Could you send the photos?", b:0, why:"This is what the writer needs."},
      {t:"by Friday at 5 p.m.", b:1, why:"This is a day and a time."},
      {t:"so I can print them on Monday", b:2, why:"This is the reason the deadline matters."},
      {t:"Can you lead the first session?", b:0, why:"This is the request itself."},
      {t:"before Wednesday noon", b:1, why:"This is the deadline."},
      {t:"because the printer needs two days", b:2, why:"This is a short reason."}]},
    {id:"w1u7-l3-x2", after:1, type:"mcq", q:"Which request makes it easiest to say no?", options:[
      {t:"I really need you to do this for me on Friday. Nobody else can.", why:"This puts pressure on the reader and makes no very hard to say."},
      {t:"I hope you won’t mind covering for me on Friday, since you were free the last time I asked.", why:"It sounds polite, but it assumes a yes and gives no way to answer."},
      {t:"You’ll cover my shift on Friday, right? I already told the manager.", why:"This assumes a yes."},
      {t:"Could you cover my Friday shift? If not, that’s fine: tell me by Wednesday.", ok:true, why:"The reader knows a no is fine, and when to answer."}]},
    {id:"w1u7-l3-x3", after:1, type:"mcq", q:"Which question is easiest to answer quickly?", options:[
      {t:"What are your thoughts on the timing of the event?", why:"An open question about “thoughts” takes time to answer."},
      {t:"Could we talk about the event at some point?", why:"It gives no time and no topic, so it is easy to put off."},
      {t:"Would Saturday at 3 p.m. or Sunday at 11 a.m. be better for the event?", ok:true, why:"It gives two choices, so the reader can answer with one word."},
      {t:"Do you have any ideas about the event, the date, the food or the music?", why:"It asks several open questions at once."}]},
    {id:"w1u7-l3-x4", after:5, type:"mcq", q:"Bongani needs four answers from Pedro about one workshop. What is the best way to ask?", options:[
      {t:"One email with a short lead-in and the four questions numbered", ok:true, why:"Pedro can answer each one by number, and none gets lost."},
      {t:"Four separate emails, one for each question", why:"They are about one topic for one person, so one email is better."},
      {t:"One email with the four questions in one long sentence", why:"Questions in one sentence are easy to miss."},
      {t:"A phone call, then no email at all", why:"A call can help, but the answers then exist nowhere in writing."}]},
    {id:"w1u7-l3-x5", after:6, type:"spot", q:"Mi-rae asked: “1. Can you come on Tuesday? 2. Can you bring the projector?” Tap the parts of this reply that make it harder to use.", ask:"makes the reply harder to use", parts:[
      {t:"Hi Mi-rae,", flag:false, why:"This is a normal greeting."},
      " ",
      {t:"I’ve had such a busy week, with two deadlines and a visit from my sister,", flag:true, why:"This is background before the answer. Mi-rae has to read on to learn anything."},
      " ",
      {t:"but yes, I can come on Tuesday.", flag:false, why:"This is a clear answer to question 1."},
      " ",
      {t:"Not sure about the other thing, we’ll see.", flag:true, why:"Question 2, the projector, gets no clear answer. Mi-rae still doesn’t know whether to find another one."},
      " ",
      {t:"See you then!", flag:false, why:"A friendly close is fine."},
      " ",
      {t:"Ezra", flag:false, why:"Signing with a name is fine."}]},
    {id:"w1u7-l3-x6", after:7, type:"mcq", q:"Lerato asks Tariq a question he can’t answer until he talks to his manager on Thursday. What should he send today?", options:[
      {t:"Nothing, until he has the full answer", why:"Lerato doesn’t know he got the message, and may ask again or wait."},
      {t:"“I’ll get back to you.”", why:"With no time, this is easy for both of them to forget."},
      {t:"A long email explaining every step of the decision", why:"He doesn’t know the answer yet. A short note is enough."},
      {t:"“Thanks. I need to check with my manager. I’ll reply by Friday.”", ok:true, why:"It is a holding reply with a time, so she knows he has the message and when to expect an answer."}]},
    {id:"w1u7-l3-x7", after:10, type:"order", q:"Put the parts of a request to a stranger in a good order.", items:[
      {t:"Who you are, in one line", why:"The reader first needs to know who is writing."},
      {t:"The request, specific and small", why:"Then comes the request, early in the message."},
      {t:"What saying yes would involve", why:"Next comes the time or effort it takes."},
      {t:"An easy way to say no, and thanks", why:"The close makes no easy and thanks the reader."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"One real request", how:["Choose a request you really need to make this week: at work, at home, in a club or a class.","Write it with the five parts: the ask, the details, by when, why, how to answer.","Add an easy no if the reader is free to refuse.","Send it, and note how long the answer takes."]},
      {t:"One careful reply", how:["Find an email or message with more than one question that you need to answer.","Reply with the answers first, in the same order. Number them if the questions were numbered.","If you can’t answer something yet, say when you will."]},
      {t:"Reflect", how:["Did the clear request get a faster or better answer than usual?","Which do you find harder: asking clearly, or saying no?"]}
     ],
     proof:"Three rewritten requests, a reply to Nkechi in the Writing Lab, a request to a stranger, and one real request and one real reply sent this week."},
   read:[
    {book:"caw", where:"Section 6.1 “Emailing”: 6.1.6 “Message Body” and 6.1.11 “Before Sending Your Email”", note:"What goes in the body of an email, and a checklist for before you send."},
    {book:"purdueowl", where:"“Professional, Technical Writing” (Subject-Specific Writing)", note:"Optional. Pages on workplace email and memos."}
   ]
  },
  /* ===================== LESSON 4 · Hard messages ===================== */
  {id:"w1u7-l4", title:"Hard messages: saying no, apologizing and complaining", minutes:70,
   hook:{q:"Chen runs a small print shop. He must tell a customer that her order of wedding invitations will be a week late. What does the customer most need from his email?", options:["A long explanation of what went wrong with the supplier","The new date, and what Chen will do to help","Many apologies, so she can see that he feels bad"], answer:1,
     reveal:"**The new date, and what Chen will do to help.** A short explanation and a real apology matter too, but the customer has to plan. Bad news is easier to take when the reader learns early what happens next. Hard messages have more feeling in them than everyday ones, but the same rule applies: say the important thing clearly, then help the reader."},
   goals:["Choose a direct or an indirect order for bad news","Say no in writing clearly and kindly","Write an apology that names the mistake, takes responsibility and offers a fix","Write a complaint that states the facts and asks for a specific fix"],
   learn:[
    {h:"What makes a message hard", body:[
      {lead:"Saying no, apologizing and complaining feel different, but good versions share one shape."},
      "A **[[bad-news-message|bad-news message]]** tells the reader something they don’t want to hear: a no, a delay, a mistake, a problem. Hard messages are where tone matters most, and where writers most often hide the point. They hope that if the news is soft enough, it won’t hurt. Usually the reader just gets confused, and then upset.",
    ]},
    {h:"One shape for three messages", body:[
      {table:[["Part","Saying no","Apologizing","Complaining"],["Be clear early","The no","What went wrong","The problem"],["Give a short reason","Why not","How it happened","The facts"],["Look forward","What you can do","The fix","The fix you want"],["Stay kind","Thanks","Respect","Calm words"]]},
      "In all three, the reader should finish the message knowing exactly what happened and what happens next."
    ]},
    {h:"Direct or indirect order?", body:[
      "Business writing textbooks often describe two orders for bad news. *Business Communication for Success* (chapter 17) covers how to deliver negative news.",
      {fig:'<svg viewBox="0 0 340 290"><text x="85" y="22" text-anchor="middle" font-weight="bold">Direct</text><text x="255" y="22" text-anchor="middle" font-weight="bold">Indirect</text><rect class="d-rose" x="14" y="34" width="142" height="46" rx="8" stroke-width="2"/><text x="85" y="54" text-anchor="middle">The news</text><text class="s" x="85" y="71" text-anchor="middle">“We can’t…”</text><rect class="d-panel" x="14" y="88" width="142" height="46" rx="8" stroke-width="2"/><text x="85" y="108" text-anchor="middle">Short reason</text><text class="s" x="85" y="125" text-anchor="middle">one or two lines</text><rect class="d-sage" x="14" y="142" width="142" height="46" rx="8" stroke-width="2"/><text x="85" y="162" text-anchor="middle">What you can do</text><text class="s" x="85" y="179" text-anchor="middle">an option, a date</text><rect class="d-panel" x="14" y="196" width="142" height="46" rx="8" stroke-width="2"/><text x="85" y="223" text-anchor="middle">Kind close</text><rect class="d-lup" x="184" y="34" width="142" height="46" rx="8" stroke-width="2"/><text x="255" y="54" text-anchor="middle">Buffer</text><text class="s" x="255" y="71" text-anchor="middle">one honest line</text><rect class="d-panel" x="184" y="88" width="142" height="46" rx="8" stroke-width="2"/><text x="255" y="108" text-anchor="middle">Short reason</text><text class="s" x="255" y="125" text-anchor="middle">one or two lines</text><rect class="d-rose" x="184" y="142" width="142" height="46" rx="8" stroke-width="2"/><text x="255" y="162" text-anchor="middle">The news</text><text class="s" x="255" y="179" text-anchor="middle">said plainly</text><rect class="d-sage" x="184" y="196" width="142" height="46" rx="8" stroke-width="2"/><text x="255" y="216" text-anchor="middle">What you can do</text><text class="s" x="255" y="233" text-anchor="middle">and a kind close</text><text class="s" x="170" y="268" text-anchor="middle">Both: the news is plain and early,</text><text class="s" x="170" y="284" text-anchor="middle">and the message looks forward.</text></svg>', alt:"Two columns of boxes. Direct: the news (“We can’t…”), then a short reason, then what you can do, then a kind close. Indirect: a buffer (one honest line), then a short reason, then the news said plainly, then what you can do and a kind close. A note under both says: the news is plain and early, and the message looks forward.", cap:"Two orders for bad news. In both, the news is plain and comes early."},
      {list:["The **[[direct-bad-news-pattern|direct order]]** gives the news first. Use it when the news is small or expected, or when the reader wants it fast, as in most messages inside a team. Use it also when the reader must not miss the news, such as a safety problem or a deadline.","The **[[indirect-bad-news-pattern|indirect order]]** opens with a short **[[buffer-statement|buffer]]**: one honest, neutral line, such as thanks or a point you agree on. Then comes a short reason, then the news. Use it when the news is big or personal, such as a refused job application or a canceled contract."]},
      {warn:"A buffer is one line, not a paragraph, and it must be true. Don’t praise something you are about to reject in a way that raises hopes (“Your idea is excellent and exciting!”). And in both orders, the news must be said plainly. “We are exploring other options at this time” is not a clear no."}
    ]},
    {h:"Saying no clearly and kindly", body:[
      "A written no has four short parts: a line of thanks or context, the no itself, a reason (optional), and what you can do instead. The Speaking track’s lesson on saying no explains why a clear no protects relationships better than a vague one ({{saying-no-limits}}).",
      {ex:"Hi Lars,\n\nThanks so much for thinking of me for the fundraiser committee. I’ve been looking at my calendar and I’m not sure how much time I’ll have this spring, with everything going on, so I don’t know. Maybe I could see how things go and get back to you at some point?\n\nThandiwe", label:"Before: a no that sounds like a maybe"},
      {ex:"Hi Lars,\n\nThanks for thinking of me for the fundraiser committee. I can’t join it this spring: I don’t have the time to do it well.\n\nI could help with one thing, though: I’m happy to design the poster, if that’s useful.\n\nGood luck with it,\nThandiwe", label:"After: a clear, kind no"},
      {list:["**The no is plain**: “I can’t join it this spring.” Lars doesn’t have to guess or ask again.","**The reason is short.** Each extra reason is one more thing to argue with. You don’t owe a long explanation.","**The offer is real.** Thandiwe offers only what she is willing to do. William Ury calls this pattern a **[[positive-no|positive no]]**: yes to your own needs (“I don’t have the time to do it well”), a clear no, then a proposal (the poster)."]}
    ]},
    {h:"Write a clear no", body:[
      {h:"Your turn 1"},
      "On paper or in notes, write a short email (4 to 7 lines).",
      "Your neighbor Gabriel runs the building’s summer party. He asks if you can be in charge of the food again this year, as you were last year. You can’t: you will be away for two of the four weeks before the party. You are happy to bring a dish and help set up that day.",
      "Use the four parts: thanks or context, the no, a short reason (or none), and what you can do.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Hi Gabriel,\n\nThanks for asking, and I’m glad the food went well last year! I can’t be in charge of it this time: I’ll be away for two of the weeks before the party.\n\nI’d be happy to bring a dish and help set up that day.\n\nSee you there,\nYour name", label:"A model no"},
      {list:["**The no is in the second sentence**, after one warm line.","**The reason is one short clause.** It is true and needs no more detail.","**The offer is specific**: a dish and help with setup, not “let me know if I can help.”"]},
      "If your version said “I’m not sure” or “maybe,” Gabriel might still count on you. Check that your no can’t be read as a yes or a maybe."
    ]},
    {h:"Apologizing in writing", body:[
      {lead:"A good apology names the mistake, takes responsibility, shows you understand the effect, and offers a fix."},
      "The Speaking track has a full lesson on apologies ({{apologizing-well}}). It describes a 2016 study by Roy Lewicki and colleagues, in which taking responsibility mattered most and an offer of repair came second. In writing, those two parts often decide whether an apology works.",
      {ol:["**Say what went wrong**, specifically: “I sent the wrong file,” not “there was an issue.”","**Take responsibility** with *I* or *we*: “That was my mistake.”","**Name the effect on the reader**: “You had to wait an hour.”","**Offer the fix**, and what you will do so it doesn’t happen again.","**Stop.** One “sorry” is enough. Don’t ask for forgiveness or make your own feelings the topic."]},
      {ex:"Hi Amira,\n\nI’m sorry. Mistakes were made with your order, and we apologize if this caused any inconvenience. Unfortunately our supplier was very late, but we are doing our best.\n\nChen", label:"Before: an apology that avoids responsibility"},
      {ex:"Hi Amira,\n\nI’m sorry: your order is a week late, and I didn’t tell you early enough. That was my mistake, and I know it left you without the invitations you planned to send this week.\n\nThe invitations will arrive on Tuesday, May 12. I’ve refunded the shipping cost ($12), and from now on I’ll email you as soon as a supplier is late.\n\nChen", label:"After: a full apology"},
      "The “before” version uses three common **[[non-apology|non-apologies]]**: the passive “mistakes were made” (by whom?), “if this caused any inconvenience” (it did), and “but” followed by an excuse. Unit 2 showed how the passive can hide who did something; here it hides responsibility."
    ]},
    {h:"Sorry, or thank you?", body:[
      "Some writers apologize for things that are nobody’s fault: answering a day later, asking a question, writing a long email. This **[[over-apologizing|over-apologizing]]** can make you sound less sure of yourself, and it uses up the word *sorry* for when you really need it.",
      {table:[["Over-apologizing","Try instead"],["Sorry for the late reply!","Thanks for waiting."],["Sorry to bother you, but…","(start with the request)"],["Sorry for the long email.","(shorten it, or add a summary at the top)"],["Sorry, quick question.","Quick question:"]]},
      "Keep *sorry* for real mistakes, and for sympathy (“I’m sorry to hear about your father”). When you were late with a reply because of a real mistake, a short apology is right.",
      {tip:"Some workplaces have rules about what staff may write in an apology, for example in health care or insurance, where an apology may have legal effects. If you write for an organization, follow its rules."}
    ]},
    {h:"Write an apology", body:[
      {h:"Your turn 2"},
      "Write an apology email in the lab.",
      {lab:"write", tool:"draft", task:"w1u7-l4-s2", words:[50,140], textLabel:"Your brief", t:"Your turn 2: an apology to a book club",
       prompt:"Write the apology to the book club. Name the mistake, take responsibility, say how it affected the members and give the fix. One apology, no excuses.",
       text:"**An apology to a book club.**\n\nYou run an online book club with 14 members. It meets by video call on the first Tuesday of each month, at 7 p.m. You send the meeting link on the morning of each meeting.\n\nYesterday you forgot to send the link. Twelve members waited, some for half an hour, and then gave up. Two of them sent you messages asking what happened.\n\n**The fix:** you have booked a new meeting for **next Tuesday at 7 p.m.**, and you will put the link in this email. From now on, you will send the link the day before, and set a reminder.\n\n**Your job:** write the apology email to the group. Write a subject line too. Write (link) where the meeting link goes.",
       rubric:["It says what went wrong in the first two sentences","It takes responsibility with “I”","It names the effect on the members","It gives the fix: the new date and the link","There is no “if,” no “but” and no excuse","It apologizes once, not again and again"]},
      "A model email is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Subject: Sorry about last night: new meeting next Tuesday at 7 p.m.\n\nHi everyone,\n\nI’m sorry: I forgot to send the link for last night’s meeting. That was my mistake, and I know many of you waited for half an hour before giving up.\n\nWe’ll meet next Tuesday at 7 p.m. instead. Here is the link: (link)\n\nFrom now on, I’ll send the link the day before each meeting.\n\nSee you on Tuesday,\nYour name", label:"A model apology"},
      {list:["**The subject gives both the apology and the fix**, so members who only read the inbox still know the new date.","**“I forgot”** is plain and owns the mistake. There is no story about a busy day.","**The effect** (“you waited for half an hour”) shows the writer understands what it cost the members.","**The fix and the change** are concrete: a date, a link, a new habit."]},
      "If your apology was longer, look for sentences about your own feelings (“I feel terrible”) or your reasons (“It was a very busy week”). They usually can go."
    ]},
    {h:"Complaints that get things fixed", body:[
      {lead:"A good complaint describes the problem, gives the facts and asks for a specific fix."},
      "When something goes wrong, it is natural to feel angry. But an angry message rarely gets a fast fix. The person who reads it is often not the person who caused the problem, and they need facts, not feelings, to act. A **[[complaint-message|complaint message]]** works best when it does four things:",
      {ol:["**Says the problem in the subject and the first line**, with a reference such as an order or account number.","**Gives the facts in order**: what, when, what you have already done.","**Asks for a specific fix**, the **[[requested-remedy|requested remedy]]**: a refund, a repair, a replacement, by a date.","**Stays calm and polite.** Describe the problem, not the person. The Speaking track calls this the difference between a complaint and a criticism ([[complaint-vs-criticism]])."]},
      {ex:"Subject: Order 58214: lamp not delivered, please refund $45\n\nHello,\n\nI ordered a desk lamp on April 2 (order 58214, $45). It was due on April 9 but has not arrived. I called your help line on April 15 and April 18, but nobody answered.\n\nPlease refund the $45 to my card by April 30. If the lamp is already on its way, please tell me the tracking number instead.\n\nThank you,\nMei Lin", label:"A clear complaint"},
      "If the first reply doesn’t solve the problem, write again in the same thread. Repeat the facts in one line, say what you asked for, and ask who else can help. Keep each message calm: if the complaint goes further, to a manager or an outside body, these messages are your record."
    ]},
    {h:"Fix an angry complaint", body:[
      {h:"Your turn 3"},
      "Roya’s gym showers have been broken for weeks, and she is right to complain. But her angry email is unlikely to get a fast fix. The lab opens it. On paper or in notes first:",
      {ol:["List the words that attack people instead of describing the problem.","List the facts that are there, and one useful fact that is missing.","Write what Roya actually wants."]},
      {lab:"write", tool:"check", task:"w1u7-l4-s3", start:"complaint-angry", words:[50,140], textLabel:"Your brief", t:"Your turn 3: fix an angry complaint",
       prompt:"Rewrite Roya’s complaint so the gym can act on it: the problem in the subject line and the first line, the facts in order, one specific fix with a date, and no attacks on people.",
       text:"**Fix an angry complaint.**\n\nThe lab opens Roya’s email to her gym. It is angry, and the facts are hard to find.\n\nFirst, run **Check** and look at what it marks.\nThen write a subject line that names the problem and the fix you ask for.\nNext, give the facts in order: what is wrong, since when, and what Roya has already done.\nFinally, ask for one specific fix, by a date.\n\nKeep every fact. Where Roya would add something she knows but the email doesn’t say (a date, her membership number), write it in brackets, such as [date].",
       rubric:["The subject line names the problem and the fix","The first line says what is wrong","The facts are in order: what, since when, what Roya already did","I ask for one specific fix, by a date","No words attack people, and there are no capitals for shouting","I added no facts; anything only Roya knows is in brackets"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {list:["**Words that attack:** “absolutely furious,” “clearly doesn’t care,” “Your staff are useless,” the capitals and the threat. They describe Roya’s anger, not the problem.","**Facts that are there:** the women’s showers, broken for three weeks, $40 a month, two reports to the front desk. **What is missing:** the dates she reported it, and her membership number.","**What she wants:** the showers fixed by a clear date, and maybe a partial refund for the weeks without them."]},
      {ex:"Subject: Women’s showers broken for 3 weeks: please fix by May 20\n\nHello,\n\nThe showers in the women’s locker room have not worked since April 22. I reported this at the front desk on April 24 and May 2 (membership number 30917).\n\nCould you fix them by May 20? Until then, I’d like a partial refund for the weeks without showers.\n\nThank you,\nRoya", label:"A model rewrite"},
      "Roya adds what she knows but the angry email left out: the dates and her membership number. In your version, brackets are fine. The anger is understandable, and the rewrite still says the problem is serious. It is just easier for the gym to act on. Notice that the firm part is the request with a date, not the adjectives."
    ]},
    {h:"Before you send a hard message", body:[
      {ol:["**Is the news, the apology or the request clear in the first lines?** Hard messages are where writers bury the point most.","**Would a call be better first?** Very bad or very personal news, such as a cancellation that affects someone’s job or plans, is often better said by voice or face to face, then written down. Writing then gives both of you a record.","**Wait if you are angry or upset.** Read it again later, as the reader.","**Check the facts**: dates, numbers, names. In a hard message, one wrong number can start a second problem.","**Read it aloud**, or use the lab’s Read aloud tool."]},
      "AI tools can suggest a calmer version of an angry draft. If you use one, check that it kept your facts and your request, and remove private details first."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A no that sounds like a maybe","A plain no, then what you can do"],["A long list of reasons for a no","One short reason, or none"],["“Mistakes were made.” “Sorry if…”","“I made a mistake.” “I’m sorry.”"],["Apologizing five times","Apologize once, then fix it"],["A complaint full of anger and no facts","Dates, numbers, what you did, what you want"],["No fix requested","A specific fix, by a date"]]}
    ]},
    {h:"Key words", body:[{terms:["bad-news-message","direct-bad-news-pattern","indirect-bad-news-pattern","buffer-statement","positive-no"]}]},
    {h:"More key words", body:[{terms:["non-apology","over-apologizing","complaint-message","requested-remedy","complaint-vs-criticism"]}]}
   ],
   try:[
    {id:"w1u7-l4-x1", after:2, type:"sort", q:"Would you usually use the **direct** or the **indirect** order for each piece of bad news?", buckets:["Direct","Indirect"], items:[
      {t:"Telling your team the printer is broken until Monday", b:0, why:"It is small, practical news, and people want it fast."},
      {t:"Telling a job applicant they didn’t get the job", b:1, why:"It is big, personal news, so a short, honest buffer can help."},
      {t:"Telling neighbors the water will be off on Tuesday", b:0, why:"People need to plan, and if you bury the news, some will miss it."},
      {t:"Telling a long-time supplier you are ending the contract", b:1, why:"It is a big change in a long relationship, so a line of thanks first is natural."},
      {t:"Telling a coworker the meeting is canceled", b:0, why:"The news is small and expected, so say it at once."}]},
    {id:"w1u7-l4-x2", after:2, type:"mcq", q:"Which is a good buffer for a letter that turns down a grant application?", options:[
      {t:"Thank you for applying to the Riverside Arts Fund this year.", ok:true, why:"It is short, true and neutral. It doesn’t raise false hopes."},
      {t:"Your project is brilliant and exactly what our city needs!", why:"High praise before a no raises hopes and feels false."},
      {t:"Unfortunately, we have some bad news for you.", why:"This is not a buffer. It announces bad news without saying it."},
      {t:"We received a record number of applications this year from many excellent and talented artists in every part of the region.", why:"It is too long, and it is about the fund, not the reader."}]},
    {id:"w1u7-l4-x3", after:3, type:"mcq", q:"Which sentence is a clear no?", options:[
      {t:"I’m not sure I’ll have time, but maybe.", why:"This sounds like a maybe. The reader may still count on you."},
      {t:"I’ll see how things go and get back to you.", why:"It gives no time and no answer, so it is easy to read as a possible yes."},
      {t:"I can’t take this on in June.", ok:true, why:"It is plain and short. The reader knows where they stand."},
      {t:"That might be a little difficult for me right now.", why:"Some readers will hear a no; others will hear a maybe."}]},
    {id:"w1u7-l4-x4", after:6, type:"spot", q:"Tap the parts of this apology that avoid responsibility.", ask:"avoids responsibility", parts:[
      {t:"Hi Mr. Petrov,", flag:false, why:"This is a normal greeting."},
      " ",
      {t:"We apologize if you were inconvenienced", flag:true, why:"“If” suggests the problem might not be real. He was inconvenienced."},
      " ",
      {t:"by the late delivery of your sofa.", flag:false, why:"This names the problem specifically. That part is good."},
      " ",
      {t:"Mistakes were made in scheduling,", flag:true, why:"The passive hides who made the mistake."},
      " ",
      {t:"but our drivers are very busy at this time of year.", flag:true, why:"“But” followed by an excuse cancels the apology."},
      " ",
      {t:"Your sofa will arrive on Friday between 9 and 11 a.m.", flag:false, why:"This is a clear fix with a date and time, so that part works."}]},
    {id:"w1u7-l4-x5", after:7, type:"match", q:"Match each over-apology with a better line.", pairs:[
      ["Sorry for the late reply!","Thanks for waiting.","Nobody did anything wrong; thank the reader instead."],
      ["Sorry to bother you, but could you…","Could you…","Start with the request. Asking is not a bother."],
      ["Sorry for the long email.","A short summary at the top","Fix the problem instead of apologizing for it."],
      ["Sorry, quick question.","Quick question:","Just ask it."]]},
    {id:"w1u7-l4-x6", after:10, type:"mcq", q:"Which complaint opening is most likely to get a quick fix?", options:[
      {t:"I can’t believe how bad your service is. I’ve paid you for 6 years and nobody cares.", why:"It has anger but no facts, so the reader doesn’t know what to fix."},
      {t:"To whom it may concern, I am writing to express my deep disappointment with your company.", why:"It is formal, but it still gives no facts and no request."},
      {t:"My internet has been down since June 3 (account 44120). Please send a technician by Friday.", ok:true, why:"It gives the problem, a reference number, a date and a specific fix."},
      {t:"Please fix the problem with my account as soon as you can, today if possible.", why:"It is polite, but the reader doesn’t know which problem or which account."}]},
    {id:"w1u7-l4-x7", after:10, type:"sort", q:"Does each sentence **describe the problem** or **attack people**?", buckets:["Describes the problem","Attacks people"], items:[
      {t:"The heater in Room 12 has not worked since Monday.", b:0, why:"This is a fact with a place and a date."},
      {t:"Your staff are completely useless.", b:1, why:"This attacks people and gives nobody anything to fix."},
      {t:"I reported it at the desk on Tuesday at 9 a.m.", b:0, why:"This is a fact about what the writer already did."},
      {t:"You obviously don’t care about your customers.", b:1, why:"This is a guess about feelings, not a fact."},
      {t:"I would like a refund of $20 for the week.", b:0, why:"This is the fix the writer wants."}]},
    {id:"w1u7-l4-x8", after:13, type:"mcq", q:"Ioana must tell a volunteer that the project they have led for three years is ending. What is the best plan?", options:[
      {t:"A short chat message, so the news is quick", why:"Very personal news in a short chat can feel careless."},
      {t:"Talk to the volunteer first, then send a short email with the details", ok:true, why:"Big personal news is often better said first, then written down, so both have a record."},
      {t:"A long email that explains every reason before the news", why:"The news would be buried, and the reader would feel it coming for paragraphs."},
      {t:"Wait and say nothing, until the volunteer hears the news from someone else", why:"That is the least kind way for them to find out."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"A no you have been putting off", how:["Think of a request you need to refuse, or a “maybe” you gave that should be a no.","Write the no in four parts: thanks or context, the no, a short reason (or none), what you can do.","Send it, or keep it as practice if the moment has passed."]},
      {t:"Count your sorries", how:["Look at ten messages you sent recently. Count how many times you wrote “sorry.”","For each one, ask: was it a real mistake? If not, rewrite the line with “thanks” or with the request itself."]},
      {t:"A complaint, if you need one", how:["If something has gone wrong with a product or service, write a complaint: the problem in the subject, the facts, the fix you want and a date.","Keep a copy of every message you send about it."]},
      {t:"Reflect", how:["Which hard message is hardest for you to write: a no, an apology or a complaint?","What will you check before you send the next one?"]}
     ],
     proof:"A clear no to Gabriel, an apology to the book club in the Writing Lab, a calm rewrite of Roya’s complaint, and one real hard message written with the shape from this lesson."},
   read:[
    {book:"bcs", where:"Chapter 17, “Delivering a Negative News Message”", note:"How to give bad news at work, and what to avoid."},
    {book:"caw", where:"Section 6.1 “Emailing”: 6.1.11 “Before Sending Your Email”", note:"Optional. A checklist that helps most with hard messages."}
   ]
  },
  /* ===================== LESSON 5 · Chat, texts and readers everywhere ===================== */
  {id:"w1u7-l5", title:"Chat, texts and readers from other cultures", minutes:65,
   hook:{q:"Which of these is true about emoji in messages at work?", options:["They are always unprofessional","Their meaning can change between people, apps and groups","They mean the same thing everywhere, so they are safer than words"], answer:1,
     reveal:"**Their meaning can change between people, apps and groups.** A thumbs-up can mean “great!” to one reader and feel curt to another. Many teams use emoji every day, and that is fine. The skill is to know your readers. This lesson is about chat and texts, and about writing for readers whose habits differ from yours."},
   goals:["Write chat messages that people can act on without a back-and-forth","Use abbreviations, emoji and short replies with care","Write texts to people outside your team that are complete and well timed","Write messages that work for readers from other cultures and other first languages"],
   learn:[
    {h:"Chat is writing too", body:[
      {lead:"Chat feels like talking, but it is still writing: the reader has only your words."},
      "Team chat, text messages and messaging apps are fast and informal. That is their strength. But the same rules about the point, tone and requests still apply, just in shorter form.",
      {table:[["","Email","Chat and texts"],["Speed","Hours or days","Minutes, often"],["Length","Paragraphs","A few lines"],["Formality","Varies","Usually informal"],["Good for","Requests, decisions, records","Quick questions, updates, coordination"]]},
    ]},
    {h:"A record that people read later", body:[
      "Chat is still a record. Messages can be saved, searched and forwarded. The Digital Foundations track explains how channels, threads and mentions work ({{chat-tools}}). This lesson is about the writing.",
      "Chat is often **[[async-communication|asynchronous]]**: people read and reply when they can, not at the same moment. So a chat message should make sense to someone who reads it two hours later."
    ]},
    {h:"One full message, not five pieces", body:[
      "A common chat habit is to send a greeting, wait, then send the question in pieces. This **[[message-burst|message burst]]** pings the reader five times, and they can’t answer until the last piece arrives.",
      {fig:'<svg viewBox="0 0 340 290"><text x="85" y="20" text-anchor="middle" font-weight="bold">Before: 5 pings</text><rect class="d-rose" x="14" y="32" width="70" height="28" rx="12" stroke-width="1.5"/><text x="24" y="51">Hi!</text><rect class="d-rose" x="14" y="66" width="120" height="28" rx="12" stroke-width="1.5"/><text x="24" y="85">you there?</text><rect class="d-rose" x="14" y="100" width="140" height="28" rx="12" stroke-width="1.5"/><text x="24" y="119">quick question</text><rect class="d-rose" x="14" y="134" width="140" height="28" rx="12" stroke-width="1.5"/><text x="24" y="153">about tomorrow</text><rect class="d-rose" x="14" y="168" width="140" height="28" rx="12" stroke-width="1.5"/><text x="24" y="187">the 3 p.m. thing</text><text x="255" y="20" text-anchor="middle" font-weight="bold">After: 1 ping</text><rect class="d-sage" x="180" y="32" width="148" height="164" rx="12" stroke-width="1.5"/><text x="192" y="54">Hi Zainab, is</text><text x="192" y="74">tomorrow’s 3 p.m.</text><text x="192" y="94">call still on? I</text><text x="192" y="114">need to know by</text><text x="192" y="134">noon to book the</text><text x="192" y="154">room. Thanks!</text><text class="s" x="170" y="226" text-anchor="middle">The reader can answer at once,</text><text class="s" x="170" y="244" text-anchor="middle">even hours later.</text></svg>', alt:"Left, five short chat bubbles sent one after another: “Hi!” “you there?” “quick question,” “about tomorrow,” and “the 3 p.m. thing.” Right, one bubble: “Hi Zainab, is tomorrow’s 3 p.m. call still on? I need to know by noon to book the room. Thanks!” A note says the reader can answer at once, even hours later.", cap:"Put the greeting and the whole question in one message."},
      {list:["**Put the greeting and the question together.** “Hi Zainab, is tomorrow’s call still on?” is friendly and complete. A “Hi” alone makes the reader wait and wonder. Some teams ask for this in their chat guidelines.","**Write the whole thought, then send.** Read it once before you press Enter.","**Reply in the thread**, so the answer stays with the question.","**Mention (@) only the people who need to act.** Everyone else can read it when they choose."]}
    ]},
    {h:"Short is fine; unclear is not", body:[
      "Chat messages can be very short. But short replies, abbreviations and emoji carry tone, and some readers will read them differently from you.",
      {list:["**Abbreviations** ([[chat-abbreviation|chat abbreviations]]) such as FYI, ASAP, EOD (end of day), TBD (to be decided) and BRB (be right back) save time for people who know them. Readers with English as a second language, and readers outside your team, may not. When in doubt, write the words. “End of day” also depends on the time zone: “by 5 p.m. Lagos time” is clearer.","**One-word replies** like “k” or “Fine.” can sound cold, especially with a period. In a 2016 study by Danielle Gunraj and colleagues, readers rated one-word text replies such as “Okay.” as less sincere when they ended with a period. “OK, thanks!” is only two words.","**Emoji and reactions.** A quick reaction (an **[[emoji-reaction|emoji reaction]]**) such as 👍 or ✅ can say “seen” or “done” without a new message. But meanings vary: a thumbs-up feels warm to some readers and dismissive to others. Follow your team’s habits, and use words for anything important."]},
      {tip:"Never put important news only in an emoji. “✅” on a message about a contract doesn’t say whether you agree, have read it, or have signed it."}
    ]},
    {h:"Turn a burst into one message", body:[
      {h:"Your turn 1"},
      "On paper or in notes, rewrite this burst of chat messages as one clear message.",
      {ex:"hey\nu around?\nso the client called\nthey want the slides earlier\nlike tomorrow\nby 10?\ncan u do the charts part\nlmk", label:"Olu’s messages to Ana"},
      "Write in full words. Make sure Ana can answer with one reply.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Hi Ana, the client called: they want the slides earlier, by 10 a.m. tomorrow. Could you do the charts part before then, so I have time to put it all together? Let me know if that doesn’t work.", label:"A model message"},
      {list:["**It is one message, so Ana gets one ping.** She can answer “Yes, I’ll do it tonight.”","**The news and the request are together**, with exact times.","**It has no abbreviations** such as “u” and “lmk.” A reader who doesn’t know them, or a translation tool, won’t stumble.","**It ends with an easy no**, so Ana can say if the time is a problem."]}
    ]},
    {h:"Texts to people outside your team", body:[
      "Messages to a landlord, a teacher, a client or a delivery driver often go by text or a messaging app. Some habits help:",
      {list:["**Say who you are** if they may not have your number saved: “Hi, this is Kenji from apartment 4B.”","**Make it complete.** Send one message with the what, where and when.","**Think about the time.** A non-urgent message at 11 p.m. can wake someone, and in some places and workplaces it is seen as rude. Many phones and apps let you schedule a message for the morning.","**Choose the channel.** For a long or hard message, email or a call is often better. A voice message suits some readers and situations; the Speaking track covers them ({{voice-and-video-messages}})."]},
      {ex:"Hi, this is Kenji from apartment 4B. The light in the hallway on the 4th floor has been out since yesterday. Could someone change it this week? Thanks!", label:"A complete text to a building manager"}
    ]},
    {h:"Writing for readers from other cultures", body:[
      {lead:"There is no single correct way to write an email. Habits differ between countries, workplaces, generations and people."},
      "Readers differ in how formal they expect you to be, how direct a request should be, and how much relationship talk comes before business. The anthropologist Edward T. Hall described **[[high-context-communication|high-context]]** styles, where much of the meaning is carried by the situation and the relationship, and **[[low-context-communication|low-context]]** styles, where more is in the explicit words. These are tendencies, not rules for a whole country, and every country has both kinds of writers.",
      "The Speaking track looks at these differences in detail ({{working-across-cultures}}). For writing, the safest rule is: **meet the person, not the stereotype.** Don’t guess someone’s preferences from their name or where they live. Notice how they write to you, and mirror it (lesson 2).",
      "Some things help readers almost everywhere:",
      {list:["**A clear point and a clear request.** Even readers who expect a warm opening can read “Could you send the form by May 9?” Hints are harder across cultures than plain words.","**One short line of relationship talk**, if the reader uses it: “I hope the conference went well.”","**Names as the person writes them**, spelled exactly. Family names come first in some languages. If you’re not sure which name to use, copy the reader’s own signature or ask."]}
    ]},
    {h:"Habits that travel well", body:[
      "These habits help readers who use English as a second language, readers in other time zones and readers who use translation tools. They also help everyone else.",
      {table:[["Instead of","Write"],["11/12 (11 December or November 12?)","Friday, December 11 or 2026-12-11"],["“by EOD”","“by 5 p.m. Toronto time”"],["“Let’s touch base”","“Let’s talk”"],["“That’s a bit of a long shot”","“That is unlikely”"],["A joke or sarcasm","A plain sentence, maybe a friendly one"]]},
      {list:["**Short sentences**, one idea each.","**Common words** instead of idioms and phrasal verbs that are hard to look up.","**The same word for the same thing.** If you call it “the form,” don’t later call it “the document” and “the application.”","**No jokes or sarcasm** with readers you don’t know well. Humor is one of the hardest things to translate."]},
      {tip:"If you write in English as a second language, clear, simple English is a strength, not a weakness. Many readers, including native speakers, prefer it."}
    ]},
    {h:"Your final email", body:[
      "Now write the email from lesson 1 again, using everything from this unit. When you finish, tap **⇄ Before and after** at the top of the task. The lab shows your starting email and the new one. Try not to look at it until you finish.",
      {h:"Your turn 2"},
      {lab:"write", tool:"draft", task:"w1u7-l1-s0-after", words:[80,200], textLabel:"Your brief", t:"Final task: a double booking",
       prompt:"Write the email to Mr. Adeyemi again. Write a subject line that gives the point, put your request in the first two sentences, keep the tone firm and polite, ask for one clear thing with a date, and include the key facts. When you finish, tap ⇄ Before and after to compare with your starting email.",
       text:"**Final task: a double booking.**\n\nYou run a free drawing class for children. In January you booked the main room of the Riverside Community Hall for **Saturday, March 14, from 10 a.m. to 1 p.m.** You paid a **$60 deposit** (receipt number **2207**).\n\nYesterday the hall manager, Mr. Adeyemi, sent you one line: “There seems to be a double booking on the 14th. We will sort it out.” You have heard nothing since.\n\nToday is Thursday, March 5. Eighteen families have signed up for the class. If the room or the date changes, you must tell the families by **Wednesday, March 11**.\n\n**Your job:** write an email to Mr. Adeyemi. Write a subject line first, on its own line (start it with “Subject:”).\n\n**This time, check:**\nThe subject line gives the topic and what you need.\nThe request is in the first two sentences.\nThe facts are there: date, time, deposit, receipt.\nYou say what you need by when, and why.\nYou say what you will accept if the room can’t be yours.\nThe tone is firm and polite: no blame words, no capitals, no threats.",
       rubric:["The subject line gives the topic and what I need","My request is in the first two sentences","The date, time, deposit and receipt number are all there","I asked for an answer by a date, and said why","I said what I would accept if the room isn’t free","The tone is firm and polite"]},
      "A model email is at the start of the next part."
    ]},
    {h:"A model email", body:[
      {ex:"Subject: March 14 double booking: please confirm the main room by Wed, March 11\n\nDear Mr. Adeyemi,\n\nThank you for letting me know about the double booking on Saturday, March 14. Could you confirm by Wednesday, March 11, that my group still has the main room from 10 a.m. to 1 p.m.?\n\nI booked the room in January and paid a $60 deposit (receipt 2207). Eighteen families have signed up for my free children’s drawing class, and I need to tell them by Wednesday if anything changes.\n\nIf the main room isn’t free that morning, could you tell me which other rooms or dates are available? If none are, please let me know how the deposit will be returned.\n\nThank you for your help,\nYour name", label:"A model email"}
    ]},
    {h:"Why the model works", body:[
      {list:["**The subject line gives the topic, the action and the date.** Mr. Adeyemi knows what this is before he opens it.","**It gives one warm line, then the request.** The thanks is short and true. The request is the second sentence.","**The facts are in one paragraph**: when you booked, the deposit, the receipt, the families and your deadline.","**The reason for the deadline is clear**: the families need to know.","**It plans for a no.** It asks for other rooms or dates, and then the deposit. It doesn’t threaten.","Your email may be quite different and still work well. Check it against the rubric, not against this model."]}
    ]},
    {h:"Compare your two emails", body:[
      {h:"Your turn 3"},
      "Open your final email in the lab and tap **⇄ Before and after** at the top of the task. **Both texts** shows your starting email and the new one, with the word counts and the text checks for both. **Changes marked** shows every word you added or cut. Some numbers may go up, such as repeated words: that can be fine when the repeats are key words like “room” or “March 14.” Then answer on paper or in notes:",
      {ol:["How did your subject line change?","Where is the request in each version: which sentence?","Did your tone change? Find one word or sentence that changed.","What facts did you add or drop?","If you were Mr. Adeyemi, which email would you answer first? Why?"]},
      "What many people notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What many people notice in Your turn 3.**",
      {list:["Starting subject lines are often a topic only (“Double booking” or “March 14”). Final ones usually add the action and the date.","In the starting email, the request often comes in the last paragraph, after the story. In the final one, it moves to the top.","Some starting emails were angry (“This is unacceptable”) or very soft (“Sorry to bother you, but I was wondering…”). The final ones are often firm and calm at the same time.","Many final emails plan for a no: another room, another date, or the deposit back. That makes the reply easier to write."]},
      "Whatever you found, you now have a way to write the messages most people write every day. Unit 8 goes on to plain language and instructions."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Hi” in chat, then waiting","The greeting and the whole question in one message"],["A burst of five short messages","Write the whole thought, then send"],["“by EOD” or 11/12","A time with a time zone; a date with the month in words"],["Idioms, jokes and sarcasm with new readers","Plain words and short sentences"],["Guessing a reader’s style from their name or country","Mirror how they write to you, or ask"],["Important news only as an emoji","Say it in words"]]}
    ]},
    {h:"Key words", body:[{terms:["async-communication","message-burst","chat-abbreviation","emoji-reaction","high-context-communication","low-context-communication"]}]}
   ],
   try:[
    {id:"w1u7-l5-x1", after:1, type:"mcq", q:"Why should a chat message make sense to someone who reads it two hours later?", options:[
      {t:"Because chat apps delete messages after two hours, so readers must be quick", why:"They don’t. Chat is usually saved and searchable."},
      {t:"Because chat at work must always be formal and complete", why:"Chat is usually informal. That is a different question."},
      {t:"Because long messages load faster than a burst of short ones", why:"Loading speed isn’t the issue."},
      {t:"Because people often read and reply later, when they have time", ok:true, why:"Chat is often asynchronous, so a message should stand on its own."}]},
    {id:"w1u7-l5-x2", after:2, type:"mcq", q:"What is the best first chat message to a coworker?", options:[
      {t:"Hi", why:"The coworker has to reply and wait to learn what you need."},
      {t:"Hi! Are you there? I have a quick question for you about this afternoon.", why:"It still asks no question. The coworker must wait for another message."},
      {t:"Hi Rosa, do you have the key to room 4? I need it at 2 p.m.", ok:true, why:"It puts the greeting, the question and the time in one message, so Rosa can answer at once."},
      {t:"URGENT!!! Please answer as soon as you see this", why:"It is loud, and it says nothing about what is needed."}]},
    {id:"w1u7-l5-x3", after:3, type:"match", q:"Match each abbreviation with its meaning.", pairs:[
      ["FYI","For your information","A message to read, usually with no reply needed."],
      ["EOD","End of day","It depends on the time zone, so a clock time is clearer."],
      ["TBD","To be decided","Something isn’t fixed yet."],
      ["BRB","Be right back","This is an informal chat phrase."]]},
    {id:"w1u7-l5-x4", after:3, type:"mcq", q:"Wei sends a contract to a client in chat. The client replies only with a thumbs-up emoji (👍). What is the best next step for Wei?", options:[
      {t:"Ask in words: “Thanks! Have you signed it, or will you read it first?”", ok:true, why:"Important things need words. A friendly question clears up the meaning."},
      {t:"Treat it as a signed contract", why:"A thumbs-up doesn’t say whether the client read, agreed or signed."},
      {t:"Reply with “👍” too", why:"Now neither of them has said anything clear."},
      {t:"Tell the client that emoji are not professional enough for a contract like this", why:"The emoji isn’t the problem. The meaning is unclear, so ask."}]},
    {id:"w1u7-l5-x5", after:6, type:"spot", q:"Tap the parts of this text to a new landlord that need fixing.", ask:"needs fixing", parts:[
      {t:"hey", flag:true, why:"A new landlord may not have the number saved. Say who you are: “Hi, this is Lena from apartment 2A.”"},
      " ",
      {t:"the kitchen sink is blocked", flag:false, why:"The problem is clear."},
      " ",
      {t:"since Sunday.", flag:false, why:"This is a useful fact: it says how long the problem has lasted."},
      " ",
      {t:"can u send sm1 asap", flag:true, why:"It uses abbreviations and ASAP. Try: “Could someone come by Thursday?”"},
      " ",
      {t:"(sent at 11:40 p.m.)", flag:true, why:"This is a non-urgent text late at night. Send it in the morning, or schedule it."}]},
    {id:"w1u7-l5-x6", after:7, type:"mcq", q:"What does the lesson say about high-context and low-context styles?", options:[
      {t:"Every person from one country writes in the same style, so you can plan your email for it", why:"No. They are tendencies, and every country has both kinds of writers."},
      {t:"Low-context writing is always better", why:"Neither is better. Readers differ."},
      {t:"They describe tendencies, so you should meet the person and mirror how they write", ok:true, why:"Notice how this reader writes, instead of guessing from their name or country."},
      {t:"You should guess a reader’s style from their name", why:"Names say very little about how someone writes."}]},
    {id:"w1u7-l5-x7", after:8, type:"sort", q:"Does each line **travel well** to readers from other places, or might it **confuse** them?", buckets:["Travels well","Might confuse"], items:[
      {t:"Please reply by Friday, May 8.", b:0, why:"It gives a day and a date with the month in words, which is clear everywhere."},
      {t:"Let’s touch base next week.", b:1, why:"It is an idiom. “Let’s talk next week” is clearer."},
      {t:"The call is at 3 p.m. Nairobi time.", b:0, why:"The time zone removes the guesswork."},
      {t:"Meeting on 05/06.", b:1, why:"It could mean May 6 or June 5, depending on the reader’s country."},
      {t:"Great, another Monday meeting. Just what I needed.", b:1, why:"This is sarcasm. Many readers, and translation tools, will take it literally."},
      {t:"Could you send the form by Wednesday?", b:0, why:"This is a plain, polite request."}]},
    {id:"w1u7-l5-x8", after:8, type:"mcq", q:"Elif writes English as her second language. A coworker says her emails are “very simple.” What does this lesson suggest?", options:[
      {t:"She should add idioms so she sounds more natural", why:"Idioms make messages harder for many readers."},
      {t:"Simple, clear English is a strength; she can keep it", ok:true, why:"Clear, simple English works for more readers, including native speakers."},
      {t:"She should write longer sentences to sound more expert", why:"Long sentences make messages harder to read."},
      {t:"She should only write emails in her first language", why:"Her readers need English, and her English is clear."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"One-message chat", how:["For one day, send every chat question as one complete message: greeting, question and any deadline together.","Notice if you get faster answers."]},
      {t:"Write for a reader far away", how:["The next time you write to someone in another country or time zone, check: dates with the month in words, times with the time zone, no idioms or sarcasm.","Notice how they write back, and mirror it."]},
      {t:"Reflect", how:["Compare your starting and final emails to Mr. Adeyemi. What is the biggest change?","Which part of this unit will you use most: subject lines, the point first, tone, requests, replies or hard messages?"]}
     ],
     proof:"A chat burst rewritten as one message, a final double-booking email in the Writing Lab compared with your starting email, and a day of one-message chat."},
   read:[
    {book:"bcs", where:"Chapter 18, “Intercultural Communication” and “International Communication and the Global Marketplace”", note:"How culture shapes communication at work, and what helps across borders."},
    {book:"bcs", where:"Chapter 9, “Text, E-mail, and Netiquette”", note:"Optional. Texting and email habits at work."}
   ]
  }
  ],
  cpBank:[
    {id:"w1u7-cp01", lesson:"w1u7-l1", level:2, q:"Kofi asks his team to choose a date for training by Thursday. Which subject line is best?", options:[
      {t:"Training", why:"It names a topic only. The team can’t see the action or the deadline."},
      {t:"A few things for everyone to think about over the next few weeks", why:"It is vague: the reader can’t tell what is inside."},
      {t:"IMPORTANT – PLEASE READ", why:"It is loud, but it says nothing about what to do."},
      {t:"Please pick a training date by Thursday", ok:true, why:"It shows the topic, the action and the deadline, all visible in the inbox."}]},
    {id:"w1u7-cp02", lesson:"w1u7-l1", level:1, q:"What is the preview line of an email?", options:[
      {t:"The first words of the message, shown under the subject", ok:true, why:"Readers see it in the inbox before they open the email, so the point should be there."},
      {t:"The signature at the end of the email, with your name and job title", why:"The signature is at the end, not in the preview."},
      {t:"A short line the reader adds at the top when they reply to you", why:"That is part of a reply, not the preview."},
      {t:"The list of people in the Cc line", why:"The Cc line shows who gets a copy, not the content."}]},
    {id:"w1u7-cp03", lesson:"w1u7-l1", level:3, q:"A thread called “Re: Re: picnic” now has three topics: the picnic menu (everyone), a budget question (the treasurer) and a lost jacket (one person). What should Halima do?", options:[
      {t:"Keep the menu in the thread and send the other two to the people who need them", ok:true, why:"Each topic goes to the right people, with its own clear subject."},
      {t:"Keep everything in the picnic thread, so that nothing gets lost or forgotten", why:"The treasurer and the jacket owner may never see their topics there."},
      {t:"Send one new email to everyone with all three topics", why:"Everyone gets topics that don’t concern them, and the subject still can’t name all three."},
      {t:"Ask everyone in the thread to stop writing about anything except the picnic", why:"The other topics still need answers."}]},
    {id:"w1u7-cp04", lesson:"w1u7-l2", level:2, q:"Which line is clear and warm?", options:[
      {t:"Per my last email, the form is attached.", why:"“Per my last email” can sound like “you didn’t read it.”"},
      {t:"Here’s the form again. It’s due on Friday.", ok:true, why:"It is friendly and clear, with no hint of blame."},
      {t:"Noted. Form attached.", why:"Very short replies can sound cold."},
      {t:"You didn’t read the form I sent before, did you?", why:"It is a blaming question."}]},
    {id:"w1u7-cp05", lesson:"w1u7-l2", level:3, q:"Andrés writes to a new client for the first time. She replies: “Dear Mr. Ruiz, Thank you for your message. Kind regards, Dr. Helena Novak.” How should Andrés open his next email?", options:[
      {t:"Hey Helena!", why:"Much more casual than she is. Mirroring means moving toward her style."},
      {t:"Hi Lena", why:"A nickname she didn’t use. Use her name as she writes it."},
      {t:"Dear Dr. Novak,", ok:true, why:"It mirrors her formal style and uses her name and title as she gave them."},
      {t:"To whom it may concern,", why:"He knows her name, so this is cold and odd."}]},
    {id:"w1u7-cp06", lesson:"w1u7-l2", level:2, q:"What is the problem with “I was just wondering if maybe it might be possible to perhaps meet next week?”", options:[
      {t:"It is too direct, so the reader may find it rude", why:"The opposite: it is so soft that the request is hard to find."},
      {t:"Nothing: longer is always more polite", why:"Longer is not always more polite. Here it hides the request."},
      {t:"It should put the date in capital letters so that it stands out", why:"Capitals read as shouting. The problem is the softeners."},
      {t:"It uses too many softeners, so the request is buried", ok:true, why:"One polite form is enough: “Could we meet next week?”"}]},
    {id:"w1u7-cp07", lesson:"w1u7-l3", level:2, q:"Which request is easiest to answer?", options:[
      {t:"Can you help with the event sometime next month, if you’re free?", why:"It gives no task and no exact time."},
      {t:"Any thoughts on the event and how we could make it better?", why:"It is open and vague, so it is easy to put off."},
      {t:"Can someone help with the ticket table at the event?", why:"Nobody in particular is asked, so nobody may answer."},
      {t:"Could you run the ticket table on June 7, 2–4 p.m.? Reply by Friday.", ok:true, why:"The task, the time and the reply date are all clear."}]},
    {id:"w1u7-cp08", lesson:"w1u7-l3", level:3, q:"Rhys gets an email with three numbered questions. He knows the answers to 1 and 3, but not 2. What should he reply?", options:[
      {t:"Answer 1 and 3, and say when he will answer 2", ok:true, why:"Every question gets a reply, and the missing one has a time."},
      {t:"Wait until he knows all three answers", why:"The writer gets nothing, and may think the email was lost."},
      {t:"Answer 1 and 3 and leave 2 out", why:"A missing answer looks like a forgotten one."},
      {t:"Call the writer instead, then don’t write anything down", why:"A call can help, but the answers should also be in writing."}]},
    {id:"w1u7-cp09", lesson:"w1u7-l4", level:2, q:"Which sentence is a clear, kind no?", options:[
      {t:"I’ll try, but I can’t promise anything.", why:"It sounds like a maybe. The reader may still count on you."},
      {t:"Thanks for asking. I can’t do it this month, but I could help in July.", ok:true, why:"It gives a plain no, with thanks and a real alternative."},
      {t:"No.", why:"It is clear, but cold for most situations."},
      {t:"That might be difficult this month, so let me see what I can do.", why:"Many readers will hear a maybe."}]},
    {id:"w1u7-cp10", lesson:"w1u7-l4", level:3, q:"A café owner writes: “We’re sorry if you felt the service was slow, but Saturdays are always busy.” What is wrong with it?", options:[
      {t:"It is too short to count as a real apology to a customer", why:"Length isn’t the problem."},
      {t:"It names the problem too specifically", why:"It isn’t specific at all. That is part of the problem."},
      {t:"“If” doubts the problem, and “but” adds an excuse", ok:true, why:"Both avoid responsibility. A real apology names the problem and owns it."},
      {t:"It should use the passive: “mistakes were made”", why:"The passive would hide responsibility even more."}]},
    {id:"w1u7-cp11", lesson:"w1u7-l5", level:2, q:"Which chat message is easiest to act on?", options:[
      {t:"Hi", why:"The reader must reply and wait to learn what you need."},
      {t:"you there? quick q about the file for later", why:"It still asks no question, and it uses abbreviations."},
      {t:"Hi Malik, could you send me the March sales file by 2 p.m.?", ok:true, why:"It has the greeting, the request and the time in one message."},
      {t:"Need the file ASAP!!! The client is waiting for it.", why:"It doesn’t say which file or exactly when, and it sounds stressed."}]},
    {id:"w1u7-cp12", lesson:"w1u7-l5", level:3, q:"Priyanka writes to a supplier in another country: “Can we touch base EOD on 04/03?” What would make it clear to more readers?", options:[
      {t:"Add a smiley so it sounds friendly", why:"It is friendly, but the date, the time and the idiom are still unclear."},
      {t:"Write it in capital letters so it stands out", why:"Capitals read as shouting, and the meaning is still unclear."},
      {t:"Nothing: these are standard business phrases everyone knows", why:"Idioms, abbreviations and number-only dates are not clear to every reader."},
      {t:"“Can we talk on Friday, April 3, at 4 p.m. your time?”", ok:true, why:"It uses plain words, the month in words and a time zone. “04/03” is April 3 in the US, but 4 March in many other countries: if you aren’t sure which the writer meant, ask."}]}
  ],
  codex:[
    {id:"subject-lines-point-first", title:"Subject lines and the point first in emails", aka:["email subject line","how to write a subject line","preview text","BLUF in email","one topic per email","email labels FYI"], tags:["writing","email","messages"],
     summary:"How to write a subject line that says what an email is about, put the point in the first lines, and keep to one topic per message.",
     levels:{
      starter:["Most email apps show the sender, the **subject line** and the first words of the message in the inbox list. Many readers decide from these lines whether to open an email now, later or never.","So make the subject specific. Name the topic, and add the news or the action, and a date if one matters: “Budget meeting moved to Thu 2 p.m.,” not “Meeting.” Then, after a short greeting, put the **point** (the request, the news or the answer) in the first one or two sentences.",{key:"Make the subject say what the email is about and what you need. Put the point in the first line."}],
      builder:["A useful subject has the topic in specific words, the news or action, and a date when it matters. Write it last, when you know what the email says. Put the important words first, because long subjects are often cut off on a phone.","Some workplaces use **labels** at the start of a subject: “Action needed,” “Decision,” “FYI” and “Reminder,” each followed by a colon. They help only if readers know them and they are used honestly. For the public, “No reply needed” is clearer than FYI.","The point depends on the email. In a request, it is what you need and by when. In news, it is what changed. In a reply, it is the answer, and in an update, it is where things stand. Reasons and background come after. A short warm line before the point is fine, and in some workplaces it is expected.","**One topic per email** makes an email easier to answer, forward and find. Split unrelated topics, especially if different people act on them. If one reader must answer several questions about one topic, number them."],
      pro:["*Communication at Work* (2nd edition, 2026, section 6.1) treats the subject line and the message opening as separate steps, and stresses being specific. The same idea is often called BLUF (bottom line up front), a phrase that comes from US military writing.","Change the subject when a thread changes topic, for example “Budget for next year (was: lunch).” A matching subject keeps the thread searchable months later.","Point-first is a strong default, not a law. In some relationships and cultures, readers expect a line of greeting or relationship talk before business. Keep it to one line; the point still goes in the first few sentences. Very bad or very personal news may need a short, honest buffer before it; see the entry on hard messages."]},
     related:["point-first-openings","email-writing","tone-in-messages","requests-and-replies","hard-messages-writing"],
     read:[{book:"caw", where:"Section 6.1 “Emailing”: 6.1.3 “Subject Line Title” and 6.1.5 “Message Opening”"},{book:"twe2", where:"Section 7.1 “Correspondence: Emails and Letters”"}],
     sources:[{t:"Communication at Work, 2nd edition (2026), 6.1 Emailing (eCampusOntario, CC BY 4.0)", url:"https://ecampusontario.pressbooks.pub/communicationatwork/chapter/6-1-emailing/"}],
     checked:"2026-12"},
    {id:"tone-in-messages", title:"Tone in emails and messages", aka:["email tone","how to sound polite in email","softeners","passive-aggressive email phrases","mirroring formality","exclamation marks in email"], tags:["writing","email","tone"],
     summary:"Why tone is easy to misread in writing, how to sound clear and warm, how to be polite without hiding the request, and how to check tone before sending.",
     levels:{
      starter:["In writing there is no voice or face, so the reader guesses the tone from the words alone. Short replies like “Noted.” or “Fine.” can sound cold, even when the writer only meant “OK.”","Describe the problem, not the person: “I don’t see the file. Could you send it again?” instead of “You failed to attach the file.” Replace “ASAP” with a time. Before you send something important, read it as the reader, on a bad day.",{key:"Clear and warm: say what you need plainly, and add a few kind words."}],
      builder:["Think of three dials: **warmth** (cold to gushing), **directness** (hints to blunt orders) and **formality** (very casual to very formal). Aim for warm and clear; set formality for the reader. The dials are separate: a message can be formal and warm, or casual and cold.","A **softener** (could you, would you mind, please) makes a request gentler. One is polite; a stack (“I was just wondering if maybe…”) hides the request. Remove apologies that aren’t needed: asking for something reasonable is not a bother.","**Mirror** the reader: start a little formal with someone new, then move toward the style they use. Capitals in whole words read as shouting; one exclamation mark can add warmth; emoji suit people who use them, and are best left out of first contacts, complaints and bad news.","Before you send, read it as the reader, read it aloud, check the first and last lines, and wait if you are angry."],
      pro:["Writers tend to overestimate how clearly their tone comes across. In studies published in 2005, Justin Kruger and colleagues found that email writers were too confident that readers would tell a joking message from a serious one.","Phrases such as “as per my last email” or “please advise” are not rude in themselves, and in some workplaces they are normal. The risk is that a stressed reader hears them as criticism. Naming the date (“as I mentioned on Monday”) or asking a direct question keeps the meaning and lowers the risk.","AI writing tools can suggest calmer or more polite versions of a draft. *Communication at Work* (6.1) includes a short section on using AI to help write emails. Check that a suggested version keeps your meaning and facts, doesn’t add claims, and still sounds like you, and don’t paste private or confidential details into online tools."]},
     related:["tone-register-connotation-writing","obligation-politeness-english","subject-lines-point-first","hard-messages-writing","chat-texts-cultures"],
     read:[{book:"bcs", where:"Chapter 9, “Text, E-mail, and Netiquette”"},{book:"govukw", where:"Writing guidelines: “Use the right tone”"}],
     sources:[{t:"Communication at Work, 2nd edition (2026), 6.1 Emailing (eCampusOntario, CC BY 4.0)", url:"https://ecampusontario.pressbooks.pub/communicationatwork/chapter/6-1-emailing/"},{t:"Writing to GOV.UK standards: Use the right tone (OGL v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/right-tone/"},{t:"APA Monitor: Egocentrism over e-mail (on Kruger, Epley, Parker & Ng, 2005)", url:"https://www.apa.org/monitor/feb06/egos"}],
     checked:"2026-12"},
    {id:"requests-and-replies", title:"Requests and replies", aka:["how to ask for something by email","clear requests","replying to emails","inline reply","holding reply","numbered questions"], tags:["writing","email","requests"],
     summary:"How to write a request that is easy to answer, how to ask several questions, and how to reply so that every question gets an answer.",
     levels:{
      starter:["A clear request says what you need, by when, and how to answer: “Could you check that Room 4 is booked for Thursday, 2 to 4 p.m.? Please tell me by Wednesday noon. A yes or no is enough.”","When you reply, start with the answer (“Yes, I can,” “The total is $412”) and answer every question. If you can’t answer yet, say when you will.",{key:"Ask so the answer is easy. Reply with the answer first."}],
      builder:["A **direct request** has up to five parts: the ask, the details, the deadline, a short reason, and how to answer. A real deadline (a day and time, with a reason) is met more often than “soon” or “ASAP.” Name one person instead of “Can someone…?”","Make answering easy: ask questions with short answers, offer two choices, include everything the reader needs, and make **no** easy to say (“If you can’t, just let me know by Wednesday”). Several questions on one topic go in one email, numbered, one per line.","In a reply, answer first, in the same order as the questions, and say what happens next. For long emails, an **inline reply** puts each answer under its question; say at the top that you did this, and don’t rely on colors. A **holding reply** (“I’ll reply by Thursday”) helps when you need time, if it has a time and you keep to it."],
      pro:["Requests to strangers or very busy readers work best when they are small and easy to refuse. Say who you are in one line, and put the request early. Say why you are asking this person and what it takes, and end with an easy no and thanks. Flattery and long stories usually make them weaker.","A request that doesn’t allow a no is a demand. The Speaking track’s lesson on Nonviolent Communication describes this idea. In writing, an explicit “If you can’t, that’s fine” often brings a faster, more honest reply, and lets you plan.","Follow-ups belong in the same thread, after a fair wait, and should repeat the ask and the deadline without blame. The Digital Foundations entry on email writing has a worked example."]},
     related:["email-writing","subject-lines-point-first","i-statements-nvc","hard-messages-writing"],
     read:[{book:"caw", where:"Section 6.1 “Emailing”: 6.1.6 “Message Body” and 6.1.11 “Before Sending Your Email”"},{book:"purdueowl", where:"“Professional, Technical Writing” (Subject-Specific Writing)"}],
     sources:[{t:"Communication at Work, 2nd edition (2026), 6.1 Emailing (eCampusOntario, CC BY 4.0)", url:"https://ecampusontario.pressbooks.pub/communicationatwork/chapter/6-1-emailing/"},{t:"Purdue OWL: Professional, Technical Writing", url:"https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/index.html"}],
     checked:"2026-12"},
    {id:"hard-messages-writing", title:"Hard messages: saying no, apologizing and complaining in writing", aka:["bad news email","how to say no by email","written apology","complaint email","buffer","direct and indirect order"], tags:["writing","email","bad news"],
     summary:"The shared shape of hard messages, when to use a direct or an indirect order, and how to write a clear no, a real apology and a complaint that gets a fix.",
     levels:{
      starter:["Saying no, apologizing and complaining share one shape: be clear early, give a short reason or the facts, look forward (what you can do, the fix, the fix you want), and stay kind.","A clear no sounds like this: “Thanks for asking. I can’t join the committee this spring. I could design the poster, though.” A real apology says what went wrong, owns it with “I” or “we,” names the effect and gives the fix. A good complaint gives the problem and a reference number, then the facts, and asks for a specific fix by a date.",{key:"Hard messages need the point most, not least."}],
      builder:["Business writing textbooks describe two orders for bad news. The **direct order** gives the news first; use it for small or expected news, inside teams, and when readers must not miss it. The **indirect order** starts with a short, honest **buffer** (thanks, or a point of agreement), then a reason, then the news; use it for big or personal news. In both, the news is said plainly.","**Saying no.** Give one line of thanks or context, a plain no, one short reason or none, and what you can do. Each extra reason is something to argue with.","**Apologizing:** avoid non-apologies (“sorry if,” “mistakes were made,” “sorry, but”). Apologize once, then fix it. Keep “sorry” for real mistakes; “thanks for waiting” works when nobody did anything wrong.","**Complaining:** describe the problem, not the person; give dates, numbers and what you already did; ask for one specific fix by a date; keep copies."],
      pro:["Research on apologies (Lewicki, Polin and Lount, 2016) found that acknowledging responsibility mattered most and an offer of repair came second; see the Speaking track’s entry on apologizing. In writing, these two parts are where weak apologies usually fail.","Some organizations limit what staff may write in an apology, for example in health care or insurance, where an apology may have legal effects. Writers for an organization should follow its rules.","Very bad or very personal news is often better given by voice first and then written down, so both sides have a record. For complaints that go further, a calm, factual series of messages is the strongest record. A buffer must be true and short; praise that raises false hopes makes the no hurt more."]},
     related:["apologizing-well","saying-no-limits","tone-in-messages","subject-lines-point-first"],
     read:[{book:"bcs", where:"Chapter 17, “Delivering a Negative News Message”"}],
     sources:[{t:"Business Communication for Success, Chapter 17 (University of Minnesota Libraries Publishing, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/businesscommunication/"}],
     checked:"2026-12"},
    {id:"chat-texts-cultures", title:"Chat, texts and readers from other cultures", aka:["chat etiquette","no hello in chat","text message to landlord","emoji at work","abbreviations EOD FYI","writing for international readers","global English"], tags:["writing","chat","culture"],
     summary:"How to write chat messages and texts that people can act on, and how to write for readers from other cultures and other first languages.",
     levels:{
      starter:["Chat is fast and informal, but it is still writing. Put the greeting and the whole question in one message (“Hi Zainab, is the 3 p.m. call still on?”) instead of “Hi” and waiting. Write the whole thought, then send.","For readers in other places: write dates with the month in words, give times with a time zone, and avoid idioms, jokes and sarcasm with people you don’t know well.",{key:"Send one complete message, in plain words that travel well."}],
      builder:["A **message burst** (several short messages in a row) pings the reader again and again before they can answer. Reply in threads, and mention only the people who need to act.","Abbreviations (FYI, EOD, TBD, BRB) save time only for readers who know them. “End of day” depends on the time zone. One-word replies can sound cold. Emoji reactions can say “seen” or “done,” but their meaning varies between readers and teams; use words for anything important.","In texts to people outside your team, say who you are, make the message complete, think about the time of day, and choose email or a call for long or hard messages."],
      pro:["Edward T. Hall’s high-context and low-context styles describe tendencies, not rules for a whole country; every country has both kinds of writers. Erin Meyer’s scales (see the Speaking track’s entry on working across cultures) add detail, and stress that positions are relative.","In practice, meet the person, not the stereotype. Mirror how a reader writes to you, use their name as they write it, keep one short line of relationship talk if they use it, and keep the request clear. Clear, simple English is a strength for writers with English as a second language, and it also suits translation tools."]},
     related:["chat-tools","working-across-cultures","communication-competence-cultures","tone-in-messages","voice-and-video-messages"],
     read:[{book:"bcs", where:"Chapter 18, “Intercultural Communication” and “International Communication and the Global Marketplace”"},{book:"bcs", where:"Chapter 9, “Text, E-mail, and Netiquette”"}],
     sources:[{t:"Business Communication for Success, Chapters 9 and 18 (University of Minnesota Libraries Publishing, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/businesscommunication/"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"email-preview-line", term:"Preview line (email)", def:"The first words of an email, shown in the inbox under the subject line before the reader opens it.", codex:"subject-lines-point-first"},
    {id:"subject-label", term:"Subject label", def:"A short word or two at the start of a subject line, such as “Action needed:” or “FYI:” that tells the reader what kind of email it is.", codex:"subject-lines-point-first"},
    {id:"one-topic-message", term:"One-topic message", def:"An email or message about one topic only, so it is easy to answer, forward and find. Unrelated topics go in separate messages.", codex:"subject-lines-point-first"},
    {id:"tone-gap", term:"Tone gap", def:"The difference between the tone a writer means and the tone a reader hears. It is common in writing, where there is no voice or face.", codex:"tone-in-messages"},
    {id:"softener", term:"Softener", def:"A word or phrase that makes a request or criticism gentler, such as “could you,” “would you mind” or “please.” One is polite; too many hide the request.", codex:"tone-in-messages"},
    {id:"style-mirroring", term:"Mirroring (in writing)", def:"Moving your style a little toward the reader’s: their level of formality, how they greet you and how they sign.", codex:"tone-in-messages"},
    {id:"direct-request", term:"Direct request", def:"A request that says plainly what you need, from whom and by when, so the reader doesn’t have to guess.", codex:"requests-and-replies"},
    {id:"inline-reply", term:"Inline reply", def:"A reply that copies each question from the email and puts the answer right under it.", codex:"requests-and-replies"},
    {id:"holding-reply", term:"Holding reply", def:"A short reply that says you got the message and when you will answer fully, for example “I’ll reply by Thursday.”", codex:"requests-and-replies"},
    {id:"bad-news-message", term:"Bad-news message", def:"A message that tells the reader something they don’t want to hear, such as a no, a delay, a mistake or a problem.", codex:"hard-messages-writing"},
    {id:"direct-bad-news-pattern", term:"Direct order (bad news)", def:"Giving bad news first, then a short reason, then what you can do. It suits small or expected news, and news readers must not miss.", codex:"hard-messages-writing"},
    {id:"indirect-bad-news-pattern", term:"Indirect order (bad news)", def:"Opening with a short, honest buffer, then a reason, then the news said plainly. It suits big or personal news.", codex:"hard-messages-writing"},
    {id:"buffer-statement", term:"Buffer", def:"One honest, neutral line before bad news, such as thanks or a point of agreement. It must be short and must not raise false hopes.", codex:"hard-messages-writing"},
    {id:"complaint-message", term:"Complaint message", def:"A message that describes a problem with a product or service, gives the facts and asks for a specific fix.", codex:"hard-messages-writing"},
    {id:"requested-remedy", term:"Requested remedy", def:"The specific fix a complaint asks for, such as a refund, a repair or a replacement, ideally with a date.", codex:"hard-messages-writing"},
    {id:"message-burst", term:"Message burst", def:"Several short chat messages sent one after another for a single thought. It pings the reader many times before they can answer.", codex:"chat-texts-cultures"},
    {id:"chat-abbreviation", term:"Chat abbreviation", def:"A short form used in messages, such as FYI (for your information), EOD (end of day) or TBD (to be decided). Clear only to readers who know it.", codex:"chat-texts-cultures"}
  ],
  bank:[
    {id:"w1u7-q01", lesson:"w1u7-l1", level:1, q:"Why do the subject line and the first line of an email matter so much?", options:[
      {t:"They are the only parts that spam filters read", why:"Spam filters read much more. The reason is the human reader."},
      {t:"Readers see them first, in the inbox, and decide from them", ok:true, why:"The subject and preview are what the reader sees before opening."},
      {t:"They are printed in bold in every email app", why:"How they look varies. What matters is that they are seen first."},
      {t:"They decide which folder of the inbox the email is sorted into", why:"Folders and filters are a different topic."}]},
    {id:"w1u7-q02", lesson:"w1u7-l1", level:2, q:"Which subject line gives the news without the reader opening the email?", options:[
      {t:"Update", why:"It doesn’t say what the update is about."},
      {t:"Something you should know", why:"It promises news but doesn’t give it."},
      {t:"Pool closed Saturday for cleaning", ok:true, why:"The place, the news and the day are all in the subject."},
      {t:"Pool", why:"It gives a topic only."}]},
    {id:"w1u7-q03", lesson:"w1u7-l1", level:1, q:"When is the best time to write the subject line?", options:[
      {t:"Last, when you know what the email says", ok:true, why:"Then the subject can state the real point."},
      {t:"First, before you think about the reader", why:"You may not know the point yet."},
      {t:"Never: the email app writes it for you", why:"Apps don’t write subjects. A blank subject is easy to ignore."},
      {t:"Only when the email is longer than a page", why:"Every email needs a clear subject."}]},
    {id:"w1u7-q04", lesson:"w1u7-l1", level:2, q:"Kalani’s email starts: “I hope you’re well. As you know, we’ve been discussing the schedule for a while, and after a lot of thought…” The point, a change of meeting day, comes in the last line. What should she do?", options:[
      {t:"Make the greeting longer, so the reader feels welcome", why:"The problem is the order, not the greeting."},
      {t:"Move the change of day to the first sentence after the greeting", ok:true, why:"It puts the point first, then the reasons."},
      {t:"Cut the email to one line with no greeting", why:"A greeting is fine. The point just needs to come first."},
      {t:"Put “PLEASE READ” in the subject line so the team opens the email at once", why:"It is loud, but the point is still at the end."}]},
    {id:"w1u7-q05", lesson:"w1u7-l1", level:2, q:"Which first sentence puts the point first in a reply to “Is the hall free on Friday?”", options:[
      {t:"No, Friday is booked, but Saturday morning is free.", ok:true, why:"The answer comes first, with a useful option."},
      {t:"Thanks for asking about the hall. I checked the calendar this morning.", why:"The reader still doesn’t know the answer."},
      {t:"The hall is very popular, especially in spring.", why:"It gives background, not an answer."},
      {t:"Let me tell you a bit about how bookings work here.", why:"This delays the answer."}]},
    {id:"w1u7-q06", lesson:"w1u7-l1", level:3, q:"Dmitri sends one email to his whole team about three things: the new holiday dates, a broken coffee machine, and a question for the manager only about his own pay. What is wrong?", options:[
      {t:"Nothing: one email is faster to write and to send than three separate emails", why:"Faster to send, but harder to answer, and a private question goes to everyone."},
      {t:"It is too short", why:"Length isn’t the problem."},
      {t:"It mixes unrelated topics, and the pay question shouldn’t go to everyone", ok:true, why:"Each topic needs its own message to the right people."},
      {t:"It should use “FYI:” in the subject", why:"A label won’t fix three topics in one email."}]},
    {id:"w1u7-q07", lesson:"w1u7-l1", level:1, q:"What does the subject label “FYI:” usually tell the reader?", options:[
      {t:"Reply immediately", why:"That would be “Action needed” or a deadline."},
      {t:"This is a complaint", why:"FYI isn’t about complaints."},
      {t:"The email has an attachment", why:"FYI doesn’t mean that."},
      {t:"It is for information; no reply is needed", ok:true, why:"FYI means “for your information.”"}]},
    {id:"w1u7-q08", lesson:"w1u7-l2", level:1, q:"What is a tone gap?", options:[
      {t:"The difference between the tone you mean and the tone the reader hears", ok:true, why:"Without voice or face, readers often hear a different tone."},
      {t:"A space between paragraphs", why:"That is layout, not tone."},
      {t:"The time that passes between sending a message and getting the first reply", why:"That is response time."},
      {t:"A gap in a sentence where a word is missing", why:"That is an error, not tone."}]},
    {id:"w1u7-q09", lesson:"w1u7-l2", level:2, q:"Which is the warmest way to say the same thing?", options:[
      {t:"You failed to include the invoice.", why:"“You failed” blames the reader."},
      {t:"Invoice missing.", why:"It is very short and cold."},
      {t:"Obviously the invoice should be included.", why:"“Obviously” can make the reader feel slow."},
      {t:"I don’t see the invoice. Could you send it?", ok:true, why:"It describes the problem and asks for the fix."}]},
    {id:"w1u7-q10", lesson:"w1u7-l2", level:2, q:"Why is “by Thursday at noon” better than “ASAP”?", options:[
      {t:"It is shorter", why:"It isn’t shorter."},
      {t:"It gives the reader a clear time, without vague pressure", ok:true, why:"The reader can plan, and the writer gets it when needed."},
      {t:"ASAP is a rude word", why:"It isn’t rude, but it is vague and can feel like pressure."},
      {t:"Readers ignore all abbreviations, so ASAP is never read at all", why:"Many readers know ASAP. The problem is that it gives no time."}]},
    {id:"w1u7-q11", lesson:"w1u7-l2", level:3, q:"Sana writes to a busy manager: “I’m so sorry to bother you, I know you’re really busy, I was just wondering if maybe there’s any chance you could possibly look at my leave request?” What is the best advice?", options:[
      {t:"Add more apologies and softeners, so the manager sees that she is even more polite", why:"More softening buries the request further."},
      {t:"Use one polite form and a date: “Could you look at my leave request by Friday?”", ok:true, why:"It is polite and clear. The manager knows what to do and when."},
      {t:"Write “LOOK AT MY REQUEST” so it stands out", why:"Capitals read as shouting."},
      {t:"Don’t send it: managers don’t like requests", why:"Asking for something reasonable is normal."}]},
    {id:"w1u7-q12", lesson:"w1u7-l2", level:2, q:"Which of these can add warmth to a work email without much risk?", options:[
      {t:"Whole sentences in capital letters", why:"Capitals read as shouting to many readers."},
      {t:"Three exclamation marks after every sentence", why:"Too many can feel gushing or stressed."},
      {t:"One “Thanks!” near the end", ok:true, why:"One exclamation mark can add warmth."},
      {t:"A joke about the reader’s mistake", why:"Jokes about mistakes can hurt, and tone is hard to read."}]},
    {id:"w1u7-q13", lesson:"w1u7-l2", level:2, q:"Joon is angry about a coworker’s email. What should he do with his reply?", options:[
      {t:"Write it without an address in the To line, wait, then reread it as the reader", ok:true, why:"He can write freely, then fix the tone before sending."},
      {t:"Send it at once, before he calms down", why:"Angry replies sent at once are often regretted."},
      {t:"Copy the whole team into the reply, so that everyone can see what really happened", why:"That adds an audience and raises the heat."},
      {t:"Never reply to anything that annoys him", why:"Some messages need an answer. Wait, then reply calmly."}]},
    {id:"w1u7-q14", lesson:"w1u7-l2", level:2, q:"The three tone dials are separate. Which message is **formal** and still **warm**?", options:[
      {t:"Your request has been processed in line with our current maintenance policy.", why:"It is formal, but distant: there is no thanks and nothing about the reader."},
      {t:"yay, the elevator works again!! thanks for waiting, everyone 🎉", why:"It is warm, but very casual."},
      {t:"Elevator repaired. Contact the office with any further issues.", why:"It is short and cool: there are no kind words."},
      {t:"Thank you for your patience while we repaired the elevator.", ok:true, why:"The wording is formal, and the thanks makes it warm."}]},
    {id:"w1u7-q15", lesson:"w1u7-l3", level:1, q:"Which is part of a clear request?", options:[
      {t:"A deadline with a day and time", ok:true, why:"The reader knows when the answer is needed."},
      {t:"A long story about how the need came up", why:"A short reason helps; a long story delays the request."},
      {t:"The word “URGENT” in capitals", why:"Capitals add pressure, not clarity."},
      {t:"A question to “someone” in the group", why:"Name one person, or nobody may act."}]},
    {id:"w1u7-q16", lesson:"w1u7-l3", level:2, q:"Which question gives the reader choices that are easy to pick from?", options:[
      {t:"When are you free?", why:"It is open: the reader must work out a whole schedule."},
      {t:"Can we meet at some point?", why:"It gives no time and no choices."},
      {t:"What do you think about meeting?", why:"It is an open question that is easy to put off."},
      {t:"Would Monday at 9 or Wednesday at 3 suit you?", ok:true, why:"The reader can answer in one word."}]},
    {id:"w1u7-q17", lesson:"w1u7-l3", level:2, q:"Why add “If you can’t, that’s fine; just tell me by Wednesday” to a request?", options:[
      {t:"It makes the request sound less important, so the reader may take longer to answer", why:"The request stays clear. Only the pressure goes."},
      {t:"It makes no easy to say, so you get an honest answer in time to plan", ok:true, why:"People answer faster and more honestly when no is allowed."},
      {t:"It is required in all business emails", why:"It isn’t required. It is a helpful habit."},
      {t:"It means the reader doesn’t need to reply", why:"It asks for a reply by Wednesday either way."}]},
    {id:"w1u7-q18", lesson:"w1u7-l3", level:3, q:"Femi received four numbered questions. Which reply is best?", options:[
      {t:"A paragraph that answers questions 2 and 4", why:"Questions 1 and 3 look forgotten."},
      {t:"“Will reply soon.”", why:"It gives no time and no answers."},
      {t:"Answers numbered 1 to 4, each starting with the answer", ok:true, why:"Every question is answered in order, and easy to check."},
      {t:"A long story about his week, then the answers at the end", why:"The answers are buried."}]},
    {id:"w1u7-q19", lesson:"w1u7-l3", level:1, q:"What is a holding reply?", options:[
      {t:"A reply you write but never send", why:"That is an unsent draft."},
      {t:"A short reply that says you got the message and when you will answer", ok:true, why:"It tells the writer what to expect."},
      {t:"A reply sent to everyone in the thread", why:"That is Reply All."},
      {t:"An automatic reply that your email app sends while you are away on vacation", why:"That is an out-of-office reply."}]},
    {id:"w1u7-q20", lesson:"w1u7-l3", level:2, q:"When you write an inline reply, what should you do?", options:[
      {t:"Show your answers only in a different color", why:"Some apps and screen readers don’t show colors."},
      {t:"Delete the questions so the reply is shorter", why:"Then the reader can’t see which answer goes with which question."},
      {t:"Say at the top that your answers are under each question", ok:true, why:"The reader knows where to look."},
      {t:"Answer only the questions you agree with", why:"Every question needs an answer."}]},
    {id:"w1u7-q21", lesson:"w1u7-l3", level:3, q:"Valentina wants to ask a busy author she has never met to speak at her small book club. Which email is most likely to get a reply?", options:[
      {t:"Two pages about the book club’s history and its members, with the request at the very end", why:"The request is buried, and the author owes her nothing."},
      {t:"“Hi, can we talk?”", why:"It has no request and no details."},
      {t:"Lots of praise for the author, then “Can you come?”", why:"Flattery doesn’t replace a clear request with details."},
      {t:"Who she is in one line, the request (30 minutes by video in May), and an easy no", ok:true, why:"The request is small, clear and easy to answer, even with a no."}]},
    {id:"w1u7-q22", lesson:"w1u7-l4", level:1, q:"In the direct order for bad news, what comes first?", options:[
      {t:"The news itself", ok:true, why:"Direct means the news first, then a short reason and what you can do."},
      {t:"A long list of reasons", why:"Reasons come after the news, and they should be short."},
      {t:"A buffer of praise", why:"A buffer belongs to the indirect order."},
      {t:"An apology for writing", why:"That isn’t part of either order."}]},
    {id:"w1u7-q23", lesson:"w1u7-l4", level:2, q:"Which is a good buffer before turning down a job applicant?", options:[
      {t:"Thank you for your interest in the assistant role and for coming to the interview.", ok:true, why:"It is short, true and neutral."},
      {t:"You were clearly the best person we met!", why:"High praise before a no raises false hopes."},
      {t:"We regret to inform you of bad news.", why:"This announces the news without being a buffer or the news."},
      {t:"Our company was founded in 1998 and has grown a lot since then, in every part of the region.", why:"About the company, not the reader, and it delays the news."}]},
    {id:"w1u7-q24", lesson:"w1u7-l4", level:2, q:"Why is it often better to give one short reason, or none, when you say no?", options:[
      {t:"Reasons are rude, so a polite no never gives one", why:"A short, true reason is fine."},
      {t:"Each extra reason is one more thing to argue with", ok:true, why:"A long list invites the reader to answer each reason."},
      {t:"The reader never wants to know why you said no", why:"Sometimes a reason helps. The point is to keep it short."},
      {t:"It makes the no sound like a maybe", why:"Fewer reasons make the no clearer, not weaker."}]},
    {id:"w1u7-q25", lesson:"w1u7-l4", level:1, q:"Which sentence is a non-apology?", options:[
      {t:"I’m sorry I missed our call.", why:"This names the mistake and owns it."},
      {t:"I sent the wrong file. Here is the right one.", why:"This owns the mistake and fixes it."},
      {t:"I made a mistake with the dates. I’m sorry.", why:"This takes responsibility."},
      {t:"I’m sorry if anyone was upset by the delay.", ok:true, why:"“If” suggests the problem might not be real, and avoids responsibility."}]},
    {id:"w1u7-q26", lesson:"w1u7-l4", level:3, q:"Oskar’s team missed a delivery date for a client. Which apology is strongest?", options:[
      {t:"“Mistakes were made, but our supplier was very late, and we have had a very busy month.”", why:"The passive hides who, and “but” adds an excuse."},
      {t:"“Sorry, sorry, sorry! We feel terrible about everything.”", why:"It says sorry many times but gives no facts and no fix."},
      {t:"“We missed the March 3 date. That was our error, and we’re sorry. The order ships Monday.”", ok:true, why:"It names the mistake, owns it, and gives a fix with a date."},
      {t:"“We apologize for any inconvenience.”", why:"It is vague: it doesn’t say what happened or what happens now."}]},
    {id:"w1u7-q27", lesson:"w1u7-l4", level:2, q:"Which line is a requested remedy in a complaint?", options:[
      {t:"I am very unhappy with your company and its service.", why:"It states a feeling, not a fix."},
      {t:"The washing machine I bought from you leaks.", why:"It states the problem, not the fix."},
      {t:"I have been a loyal customer for ten years.", why:"It gives background, not the fix."},
      {t:"Please send a technician by May 15, or refund the $300.", ok:true, why:"It asks for a specific fix with a date."}]},
    {id:"w1u7-q28", lesson:"w1u7-l4", level:2, q:"Which reply is best when a coworker writes, “Sorry for the late reply!” about an email that was not urgent?", options:[
      {t:"Don’t mention the delay; just answer the email", ok:true, why:"Nothing went wrong, so there is nothing to forgive or discuss."},
      {t:"“Yes, it was very late.”", why:"It is unkind, and the email wasn’t urgent anyway."},
      {t:"“Sorry for making you feel you had to reply quickly!”", why:"It is another unneeded apology."},
      {t:"A long message about response times", why:"It is out of proportion to a small, non-urgent delay."}]},
    {id:"w1u7-q29", lesson:"w1u7-l5", level:1, q:"What is a message burst?", options:[
      {t:"A very long email with many topics in it", why:"That is a long email, not a burst."},
      {t:"A message sent to many people at once", why:"That is a group message."},
      {t:"Several short chat messages in a row for one thought", ok:true, why:"It pings the reader again and again before they can answer."},
      {t:"An automatic reply sent while you are away", why:"That is an auto-reply."}]},
    {id:"w1u7-q30", lesson:"w1u7-l5", level:2, q:"Why can “by EOD” cause problems with readers in other places?", options:[
      {t:"End of day depends on the time zone, and some readers don’t know EOD", ok:true, why:"A clock time with a time zone is clearer."},
      {t:"EOD is a rude abbreviation", why:"It isn’t rude."},
      {t:"Readers in other places don’t work at the end of their day, so they never see it", why:"That isn’t the issue."},
      {t:"EOD only works in emails, not in chat", why:"The problem is the same in both."}]},
    {id:"w1u7-q31", lesson:"w1u7-l5", level:2, q:"Which date format is clearest for readers in many countries?", options:[
      {t:"03/04", why:"It could mean March 4 or April 3, depending on the country."},
      {t:"3.4.", why:"It is also unclear."},
      {t:"Tuesday, March 3", ok:true, why:"The month in words can’t be misread."},
      {t:"the third", why:"It doesn’t say which month."}]},
    {id:"w1u7-q32", lesson:"w1u7-l5", level:3, q:"Laila texts a new landlord at 11:30 p.m.: “hey sink broken pls fix asap.” Which change helps most?", options:[
      {t:"Add more exclamation marks, so the landlord can see that the problem is really urgent", why:"Still unclear who is writing and what is needed when."},
      {t:"Send it as five shorter texts", why:"A burst makes it worse."},
      {t:"Use capital letters for SINK", why:"Capitals read as shouting."},
      {t:"Say who she is, describe the problem, ask for a time, and send it in the morning", ok:true, why:"Complete, polite and well timed (unless water is flooding: then call)."}]},
    {id:"w1u7-q33", lesson:"w1u7-l5", level:2, q:"Which habit helps readers who use English as a second language and translation tools?", options:[
      {t:"Using idioms like “touch base” and “ballpark figure”", why:"Idioms are hard to look up and translate."},
      {t:"Short sentences and the same word for the same thing", ok:true, why:"Clear structure and consistent words are easier to read and translate."},
      {t:"Sarcasm, to keep the message friendly", why:"Sarcasm is often read literally."},
      {t:"Writing the date as numbers only", why:"Number-only dates are read differently in different countries."}]},
    {id:"w1u7-q34", lesson:"w1u7-l5", level:2, q:"How should you use Edward T. Hall’s idea of high-context and low-context styles?", options:[
      {t:"As a rule: everyone from one country writes in the same way, so you can predict it", why:"They are tendencies, not rules, and every country has both kinds of writers."},
      {t:"To decide how to write to someone from their name", why:"Names say little about how a person writes."},
      {t:"As a reminder that habits differ, while you mirror how each reader writes", ok:true, why:"Meet the person, not the stereotype."},
      {t:"Never: it has no use", why:"It can help you notice differences, if you don’t use it as a stereotype."}]},
    {id:"w1u7-q35", lesson:"w1u7-l5", level:3, q:"A coworker reacts to Tunde’s question “Can you take the Friday client call?” with only a ✅. What should Tunde do if the call is important?", options:[
      {t:"Assume the check mark means yes, and tell the client that the call is now arranged", why:"A check mark might mean “seen,” not “yes, I’ll take it.”"},
      {t:"Ask the coworker to stop using emoji", why:"The emoji is fine for many things. Here he just needs a clear answer."},
      {t:"React with a ✅ too", why:"Now nobody has said anything clear."},
      {t:"Ask in words: “Thanks! Just to confirm: you’ll take the call at 2 p.m. Friday?”", ok:true, why:"For important things, confirm in words."}]}
  ]
});

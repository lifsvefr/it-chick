/* Track 1 · Unit 11 · Email, calendars and working together */
ICA.addUnit({
  id:"t1u11", track:"t1", n:11, title:"Email, calendars and working together", icon:"✉️",
  apps:{ms:"Outlook", google:"Gmail", libre:"Thunderbird (Mozilla)", apple:"Apple Mail"},
  blurb:"Write emails people answer, and send them to the right people. Keep an inbox under control without guilt. Put events in a calendar, convert times between countries and run meetings worth having. Work on one shared copy of a file, and use chat without drowning in notifications. Eleven short lessons, and almost every practice task works on a phone.",
  goals:[
    "Write clear emails with a useful subject line, one ask and a deadline, and follow up politely",
    "Choose To, Cc and Bcc, Reply, Reply All and Forward, and an attachment or a share link",
    "Keep an inbox manageable with archiving, labels or folders, search, filters and a routine you can keep",
    "Add events and reminders, send and answer invitations, and convert times between time zones, including daylight-saving changes",
    "Decide whether a meeting is needed, write an agenda, and run a video call people can follow, with consent before recording",
    "Share one copy of a file with the right roles, edit with suggestions and version history, and know who owns it",
    "Choose between email, chat, a meeting and a document, and use chat without needing instant replies"
  ],
  read:[
    {book:"wss", where:"Chapter 2, “Essentials of Software Applications for Business”, Section 2.3 “Communication and Calendar Applications”", note:"Covers email fields (To, Cc, Bcc, Reply All, Forward), business-writing basics, chat apps and calendars. Screenshots show 2023 versions; menus have moved since."},
    {book:"wss", where:"Chapter 2, Section 2.6 “Collaboration”", note:"Meeting etiquette, the ethics of recording, file sharing and collaborative editing."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Emails that get answered ===================== */
  {id:"t1u11-l1", title:"Emails that get answered", minutes:80,
   hook:{q:"You need a quick answer from someone busy. Which change to your email makes a reply most likely?", options:["Making it longer, to show the effort you put in","Putting one clear ask and a deadline near the top","Writing URGENT in capitals in the subject line","Copying in as many people as possible"], answer:1, reveal:"**One clear ask and a deadline near the top.** This lesson starts from the view that most unanswered emails aren’t ignored on purpose: the reader opened them, couldn’t tell what was needed, and moved on. You will write subject lines, a whole short email and a polite follow-up, and check each one against a model answer."},
   goals:[
     "Write a subject line and an opening that tell the reader what you need",
     "Structure an email around one clear ask, in a tone that fits the reader",
     "Follow up politely when an email gets no answer",
     "Check an email before it goes, and know what Undo Send can and can’t do"
   ],
   learn:[
    {h:"Why some emails get answered", body:[
      {lead:"Most unanswered emails aren’t ignored on purpose. The reader opened them, couldn’t tell what was needed, and moved on."},
      "**Time for this lesson:** about 80 minutes in all: about 15 minutes of reading and about 65 minutes of practice. The practice is three Your turn tasks, the Try and check questions, and the Apply tasks. All three Your turns **work on a phone**. Writing on a phone keyboard is slower than it feels, so allow extra time.",
      "Email is closer to a letter than to a chat. The reader may open it hours later, on a phone, between other tasks. They may also forward it to people you never meant to write to.",
      "You read and write email in an [[email-client]]: an app or website such as Gmail, Outlook, Apple Mail or Thunderbird (a free email app from Mozilla). The client is only the window. Your address and your messages are kept by an [[email-provider]], the company that runs your email account. That is why you can see the same inbox on a laptop and on a phone.",
      "Think about what the reader sees first in the inbox: the sender’s name, the subject line and the first line or two. If those answer “What is this, and what do you need from me?”, the email usually gets a reply.",
      {key:"Write for a busy reader who skims. Put what you need, and by when, where they will see it first."}
    ]},
    {h:"Subject lines and one clear ask", body:[
      "A [[subject-line]] is the short title of the email. It helps the reader decide whether to open it now. It also helps both of you find it again months later. A good subject names the topic and, where it helps, the action and the date.",
      {table:[
        ["Weak subject","Better subject"],
        ["Hi","Garden schedule for November: can you take 14 Nov?"],
        ["Question","Invoice 0147: is the delivery charge correct?"],
        ["Meeting","Choose a time for the budget call (reply by Fri 13 Nov)"],
        ["URGENT!!!","Shift swap needed for Tue 17 Nov night shift"]
      ]},
      "Then keep to **one ask per email**. If you ask three unrelated things, people often answer the easiest one. Separate topics deserve separate emails: they are easier to answer, forward and find.",
      "Make the ask specific: what you need, from whom, and by when. “Any thoughts?” is easy to put off. “Could you confirm the hall booking for Saturday 21 November by Wednesday?” is easy to answer.",
      {tip:"Write dates so nobody can misread them. 11/12 means 11 December in many countries and November 12 in others. “Thursday 12 November” or 2026-11-12 is clear everywhere."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open your phone’s notes app, or start an email draft to yourself. Write a better subject line for each of these three emails. Each one should name the topic and the action.",
      {ol:[
        "Lucía asks her neighbor to water her plants while she is away from 3 to 10 December. Her draft subject: **“Favor”**.",
        "Kenji asks his manager whether he can work from home on Friday 11 December. Draft subject: **“Question”**.",
        "Amara tells a club that the 8 December meeting moves from the café to the library. Draft subject: **“Update!!!”**."
      ]}
    ]},
    {h:"Answer to Your turn 1", body:[
      "Your words will differ. Check that each subject names the topic and the action, and has a date where the date matters.",
      {table:[
        ["Email","A model subject line"],
        ["Lucía","Can you water my plants 3–10 Dec?"],
        ["Kenji","Working from home on Fri 11 Dec: is that OK?"],
        ["Amara","8 Dec meeting moves to the library"]
      ]},
      "If your subject is still a single word, add what you want the reader to do. If it is longer than about ten words, cut it: the inbox on a phone shows only the first few words."
    ]},
    {h:"A structure that works", body:[
      "Most good emails follow the same shape. It works for a job inquiry, a note to a teacher, a complaint to a supplier or a message to a volunteer team:",
      {ol:[
        "**A greeting** that fits the reader (more on tone later in this lesson).",
        "**One line saying why you’re writing**, ideally with the ask: “I’m writing to ask whether you can cover the 14 November shift.”",
        "**Only the context the reader needs** to answer. Short paragraphs; a list if there are several items.",
        "**The ask again, with a deadline**, if the email is longer than a few lines.",
        "**A close and your name**, plus a [[signature|signature]]: a short block with how to reach you, which the app can add for you."
      ]},
      {ex:"Subject: Garden schedule for November: can you take 14 Nov?\n\nHi Sione,\n\nCould you take the watering shift on Saturday 14 November, 9:00–11:00? Fatima is away that weekend.\n\nThe gate key is in the usual box and the hose is fixed. If you can’t, just reply “no” and I’ll ask someone else.\n\nPlease let me know by Wednesday 11 November.\n\nThanks,\nAna\nOakfield Community Garden · schedule coordinator · 555-0123", label:"Worked example: one ask, easy to answer"},
      "Notice what makes it easy. The ask is in the subject and the first line. The context is two sentences. Saying no is easy, and there is a deadline.",
      "Keep your signature short: name, role or group, and one or two ways to reach you. Leave out big images and details you wouldn’t want forwarded to strangers, such as a home address.",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Write the whole email in a draft to yourself (don’t send it to anyone else). The situation: you are Priya. The heater in your apartment (Apartment 4) stopped working on Monday. You want the landlord, Mr. Okafor, to send someone to fix it, and you are home every weekday after 17:00. Use the five parts of the structure: a greeting, why you’re writing, the context, the ask with a deadline, and a close with your name."
    ]},
    {h:"Answer to Your turn 2", body:[
      {ex:"Subject: Heater broken in Apartment 4: can someone fix it this week?\n\nDear Mr. Okafor,\n\nCould you send someone to fix the heater in Apartment 4 this week? It stopped working on Monday, and the apartment is getting cold.\n\nI’m home every weekday after 17:00, so any evening is fine.\n\nCould you let me know by Thursday when someone can come?\n\nThank you,\nPriya Shah\nApartment 4 · 555-0146", label:"A model answer"},
      "Compare yours with five questions:",
      {list:[
        "Does the subject name the problem and the action?",
        "Is the ask in the first line?",
        "Is the context short (what broke, when, when you are home)?",
        "Is there a deadline, with a day the landlord can’t misread?",
        "Is there one ask only? If you also wanted to ask about the rent, that is a second email."
      ]}
    ]},
    {h:"Tone and formality across cultures", body:[
      "How formal to be depends on many things: the workplace or school, the country, the relationship, the reader’s age and their role. There is no single correct level. It also isn’t safe to guess someone’s preferences from their name or where they live, because people differ more than stereotypes suggest.",
      "Some habits work almost everywhere:",
      {list:[
        "**When you don’t know the reader, start a little more formal**, then **mirror** them. If they reply “Hi Kenji” and sign with a first name, you can do the same.",
        "**Use the name the person uses** in their own signature, spelled exactly as they spell it. If you don’t know someone’s title, write their full name (“Dear Sam Okafor”) or a role (“Dear admissions team”) rather than guessing “Sir” or “Madam”.",
        "**Write plainly for readers who may use a second language** (and for translation tools). Use short sentences. Avoid idioms (“touch base”, “ballpark figure”), sarcasm, and jokes that need a shared culture.",
        "**Polite but direct is kind.** “Could you send the form by Friday?” is clearer than three sentences of hinting.",
        "**Capitals and exclamation marks read as shouting** in many places. Emoji can be friendly with people you know, but leave them out of a first contact or a complaint."
      ]},
      "Email has no tone of voice. A reply that feels efficient to you may feel cold to the reader. Read anything tense as if you were the receiver, on a bad day.",
      {tip:"If an email conversation is getting heated, stop writing and suggest a short call. Text strips out the warmth and pauses that keep a disagreement calm."}
    ]},
    {h:"When nobody answers: a polite follow-up", body:[
      "Sometimes a clear email still gets no reply. The reader may be away, busy, or may have seen it on a phone and forgotten. A short, friendly reminder is normal and usually welcome.",
      {list:[
        "**Wait a fair time.** If you gave a deadline, wait until it has passed. If you didn’t, two or three working days is usual for a work email.",
        "**Reply to your own email** rather than starting a new one. Then your reminder stays in the same [[thread]]: an email and all the replies to it, shown together. The reader can see your first message underneath.",
        "**Keep it short and kind.** Don’t blame (“You didn’t answer…”). Repeat the ask and, if needed, a new deadline.",
        "**After a second reminder, change the channel.** Phone, send a chat message, or ask someone else who can help."
      ]},
      {ex:"Subject: Re: Invoice 0147: is the delivery charge correct?\n\nHi Mei,\n\nJust checking whether you saw my email below. Could you confirm the delivery charge by Friday 11 December? Then I can pay the invoice on time.\n\nThanks,\nTomás", label:"Worked example: a follow-up in the same thread"},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In your notes or draft, write a follow-up to the heater email from Your turn 2. It is now the next Monday, and Mr. Okafor hasn’t replied. Keep it to three or four lines, and give a new deadline."
    ]},
    {h:"Answer to Your turn 3", body:[
      {ex:"Subject: Re: Heater broken in Apartment 4: can someone fix it this week?\n\nDear Mr. Okafor,\n\nI’m following up on my email below about the broken heater. Could you let me know by Wednesday when someone can come to fix it? It is still not working.\n\nThank you,\nPriya", label:"A model answer"},
      "Check: it is a reply in the same thread (the subject starts with “Re:”), it is short, it doesn’t blame, and it gives a new deadline. If there is still no answer by Wednesday, Priya can phone."
    ]},
    {h:"Before you press Send", body:[
      "A last check takes thirty seconds and catches most embarrassing mistakes:",
      {ol:[
        "**Recipients:** right people? [[autocomplete|Autocomplete]], the list of suggested addresses that appears as you type a name, often offers the wrong Kenji.",
        "**Subject:** does it still describe the email?",
        "**The ask:** clear, with a deadline?",
        "**Attachments and links:** attached, the right version? (Lesson 2 covers this.)",
        "**Tone:** would you be comfortable if this email were forwarded?"
      ]},
      "A useful habit: **add the recipients last**. Then a half-written email can’t be sent by accident.",
      "Many apps also offer [[undo-send]]: a short delay before the email really leaves, with an **Undo** button. Gmail lets you choose 5 to 30 seconds; Outlook on the web and the new Outlook for Windows let you choose a delay too (Microsoft says up to 30 seconds in current versions); Apple Mail offers 10, 20 or 30. Thunderbird has no built-in Undo Send. Once the delay is over, the email has gone.",
      "Outlook also has **recall**, which tries to remove a sent email from the reader’s inbox. It works only between Microsoft 365 work or school accounts in the same organization, and only before the email is opened. Personal accounts can’t use it. Don’t rely on it.",
      {h:"Common misconceptions"},
      {list:[
        "**“Longer emails look more professional.”** Clear, short emails are easier to act on.",
        "**“A reminder is rude.”** A short, polite follow-up is normal. Most people are glad of it.",
        "**“Undo Send unsends an email that’s already been delivered.”** It only delays sending for a few seconds."
      ]}
    ]}
   ],
   try:[
    {id:"t1u11-l1-x3", after:2, type:"mcq", q:"Priya needs her landlord to fix a leaking faucet. Which subject line is most likely to get a quick, useful reply?", options:[
      {t:"Leaking kitchen faucet at Apt 4: can someone visit this week?", ok:true, why:"It names the problem, the place and the action needed, so the landlord knows what it is before opening it."},
      {t:"Problem", why:"Too vague. The landlord can’t tell what or how serious it is, so it’s easy to put off."},
      {t:"URGENT!!! PLEASE READ!!!", why:"Capitals and exclamation marks read as shouting and still don’t say what the problem is."},
      {t:"Hello from Priya", why:"Friendly, but it hides the reason for writing. The subject should carry the topic and the ask."}
    ]},
    {id:"t1u11-l1-x4", after:4, type:"order", q:"Put the parts of Kenji’s email to a new client in the order that works best.", items:[
      {t:"Subject: Quote for your café website: please choose an option by 20 Nov", why:"The subject comes first and already carries the topic, the ask and the deadline."},
      {t:"Dear Ms. Mensah,", why:"A greeting that matches a first contact: fairly formal, using the name she signs with."},
      {t:"I’m writing to ask you to choose one of the two website options below.", why:"The first line says why he’s writing and what he needs."},
      {t:"Option A: four pages, ready in two weeks. Option B: four pages plus online ordering, ready in five weeks.", why:"Only the context she needs to decide, kept short and easy to compare."},
      {t:"Could you let me know your choice by Friday 20 November?", why:"The ask again, with a clear deadline, near the end."},
      {t:"Kind regards,\nKenji Watanabe · Web designer · kenji@example.com", why:"A close, his full name and a short signature."}
    ]},
    {id:"t1u11-l1-x7", after:5, type:"mcq", q:"Oluwaseun is writing to a supplier contact in another country for the first time. He doesn’t know their workplace’s habits. What’s the best approach to tone?", options:[
      {t:"Start a little formally, then mirror their style once they reply", ok:true, why:"Be polite, use the name as they write it and keep sentences plain. Then follow the reader’s lead. This works across cultures without guessing."},
      {t:"Look up what people from that country are “like” and write in that style", why:"Ideas about what a whole country is “like” are often wrong, and people and workplaces differ a lot. Following the real person’s style is safer and more respectful."},
      {t:"Be very casual, with jokes and emoji, to seem friendly", why:"Jokes and emoji often don’t survive translation or a first contact, and can look unprofessional."},
      {t:"Write “Dear Sir” because most suppliers are men", why:"Guessing is risky and can offend. Use their full name or role instead."}
    ]},
    {id:"t1u11-l1-x9", after:7, type:"mcq", q:"Hana emailed a school office on Monday asking for a form by Thursday. It is now Friday and nobody has replied. What should she do first?", options:[
      {t:"Reply to her own email with a short, polite reminder and a new deadline", ok:true, why:"The reminder stays in the same thread, so the office sees her first message underneath. Short and kind works best."},
      {t:"Send a new email with the subject “SECOND REQUEST!!!”", why:"Capitals and exclamation marks read as angry. A new email also separates the reminder from the original request."},
      {t:"Wait another month in case they are busy", why:"Her deadline has already passed. A polite reminder now is normal and helpful."},
      {t:"Email the head of the school to complain", why:"Going over someone’s head after one missed reply feels like an attack. Try one polite reminder first, then phone."}
    ]},
    {id:"t1u11-l1-x10", after:8, type:"mcq", q:"Dmitri clicked Send, then saw the wrong attachment. Undo Send is set to 10 seconds, and 3 seconds have passed. What happens if he clicks Undo now?", options:[
      {t:"The email never leaves, and he can fix it and send it again", ok:true, why:"Undo Send holds the email for a short time. Within that time, Undo cancels the sending and opens the draft again."},
      {t:"The email is removed from the reader’s inbox after it arrives", why:"Undo Send can’t reach into someone else’s inbox. It works only because the email hasn’t left yet."},
      {t:"Nothing: Undo works only on work accounts", why:"Undo Send works on personal accounts in Gmail, Outlook.com and Apple Mail. Recall is the Outlook feature limited to work accounts."},
      {t:"The reader gets the email with a note saying it was canceled", why:"No note is sent. Within the delay, the email simply hasn’t been sent yet."}
    ]},
      {id:"t1u11-l1-x8", after:8, type:"explain", q:"Kofi sends an email with the subject “Hi” that ends “Any thoughts?” after mentioning three unrelated topics. Nobody replies. Explain why, and how he could rewrite it so it gets answered.", hint:"What does a busy reader see first? How many asks should one email carry?", model:"Busy readers skim. They see the sender, the subject and the first line or two. If those don’t say what is needed, they move on. “Hi” and “Any thoughts?” give them nothing to act on. With three topics, people tend to answer the easiest one or none. Kofi should send one email per topic, with a subject that names the topic and what he needs. He should put a specific ask near the top: what, from whom and by when. An example is “Could you confirm the hall booking by Wednesday?”", points:["Says readers skim the subject and first lines", "Says one ask per email (separate topics get separate emails)", "Says the subject should name the topic and what is needed", "Says the ask should be specific, with a deadline"]}
   ],
   apply:{intro:"Set up your email app so that good habits happen by themselves. Choose your app with the buttons below. The Gmail and Outlook steps start with the phone app, then the computer. Outlook computer steps are for Outlook on the web (outlook.com, free with a Microsoft account) and the new Outlook for Windows 11.", tasks:[
     {t:"Create a short signature (works on a phone, about 5 minutes)", app:{
       ms:["**On a phone (Outlook app):** tap your profile picture (top left), then the **Settings** gear. Tap **Signature** (on some versions, choose your account first), type a short signature and go back to save.","**On a computer:** select **Settings** (the gear, top right) → **Account** (called **Accounts** in some versions) → **Signatures**. Type your signature and choose it as the default for new messages, then **Save**.","Keep it short: name, role or group, and one way to reach you."],
       google:["**On a phone (Gmail app):** tap the menu **☰** (top left) → **Settings** → your account → **Mobile signature** (on iPhone: **Signature settings**, then turn it on). Type your signature and save it. Names vary by version: if you can’t find it, look for “signature” in your account’s settings.","**On a computer:** select **Settings** (gear) → **See all settings**. On the **General** tab, under **Signature**, select **Create new**, name it and type it. Under **Signature defaults**, choose it for new emails, then **Save Changes** at the bottom.","The phone signature and the computer signature are separate, so set both if you use both."],
       libre:["These steps are for Thunderbird on a computer. Open the menu button (☰) → **Account Settings**.","Select your email account in the left panel.","Type your signature in the **Signature text** box. Each account needs its own."],
       apple:["**On an iPhone:** open **Settings → Apps → Mail → Signature** (on iOS 17 and earlier, **Settings → Mail → Signature**). Type your signature.","**On a Mac:** choose **Mail → Settings → Signatures**. Select your account, click **Add (+)**, name the signature and type it. Choose it in the **Signature** menu below."]
     }},
     {t:"Turn on or lengthen Undo Send (iPhone: works on a phone; Gmail and Outlook: the setting needs a computer, about 5 minutes)", app:{
       ms:["**On a computer:** select **Settings** (gear) → **Mail → Compose and reply**.","Under **Undo send**, choose the longest delay it offers (current versions go up to 30 seconds), then select **Save**.","After you send, an **Undo** notice appears briefly at the bottom of the window."],
       google:["**On a computer** (a library or borrowed computer is fine; the setting is stored in your account): select **Settings** (gear) → **See all settings**.","On the **General** tab, next to **Undo Send**, choose 5, 10, 20 or 30 seconds. Scroll down and select **Save Changes**.","**On a phone:** right after you tap Send, **Undo** appears for a moment at the bottom of the screen. Try it once with an email to yourself."],
       apple:["**On an iPhone:** open **Settings → Apps → Mail** (iOS 17 and earlier: **Settings → Mail**) and set **Undo Send Delay**. Right after sending, tap **Undo Send** at the bottom of the screen.","**On a Mac:** choose **Mail → Settings → Composing** and set **Undo send delay**."]
     }, appNote:"Thunderbird has no built-in Undo Send. To check an email later, choose **File → Send Later** in the message window. The email waits in the **Outbox** until you choose **File → Send Unsent Messages**."},
     {t:"Rewrite one real email you need to send (works on a phone, about 10 minutes)", write:"Subject (topic + action + date): …\nFirst line (my ask): …\nContext the reader needs (2–3 lines): …\nThe ask again, with a deadline: …", how:["Pick an email you need to send this week, or rewrite one you sent recently.","Fill in the four lines below, then turn them into the email.","Do the five-point check from the lesson before you send it."]}
   ], proof:"A signature that appears on new emails, Undo Send set up (or Send Later in Thunderbird), and one real email rewritten with a clear subject, one ask and a deadline."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.3 “Communication and Calendar Applications”: “Essentials of Business Communication” and “Email”"}
   ]
  },
  /* ===================== LESSON 2 (id l6) · Who gets your email ===================== */
  {id:"t1u11-l6", title:"Who gets your email: To, Cc, Bcc, replies and files", minutes:75,
   hook:{q:"Fatima emails 40 parents about a school trip. Everyone can now see everyone’s address, and replies go to all 40. Which address line should she have used?", options:["To","Cc","Bcc","Subject"], answer:2, reveal:"**Bcc.** Addresses in the Bcc line are hidden from the other recipients. This lesson explains the three address lines, what Reply, Reply All and Forward do, and when to attach a file or send a link instead."},
   goals:[
     "Choose To, Cc or Bcc for real situations",
     "Choose Reply, Reply All or Forward, and forward safely",
     "Decide between an attachment and a share link, and say what you are sending"
   ],
   learn:[
    {h:"To, Cc and Bcc", body:[
      {lead:"Every email has three address lines, and each one tells people something different."},
      "**Time for this lesson:** about 75 minutes in all: about 12 minutes of reading and about 60 minutes of practice. All three Your turns **work on a phone**. Allow extra time if you type on a phone.",
      {list:[
        "**To:** the people who must read it and act.",
        "**[[cc|Cc]]** (carbon copy): people who should be kept informed but don’t need to act. Everyone can see who was copied.",
        "**[[bcc|Bcc]]** (blind carbon copy): people who receive a copy, but whose addresses the other recipients can’t see."
      ]},
      {fig:'<svg viewBox="0 0 340 440"><defs><marker id="m111" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="10" y="10" width="320" height="86" rx="9" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Amara sends one email</text><text class="s" x="170" y="52" text-anchor="middle">To: Kenji (must act)</text><text class="s" x="170" y="70" text-anchor="middle">Cc: Lucía (kept informed, visible)</text><text class="s" x="170" y="88" text-anchor="middle">Bcc: Priya (hidden from the others)</text><path class="d-ink" d="M170,97 L170,122" stroke-width="2" marker-end="url(#m111)"/><rect class="d-panel" x="10" y="126" width="320" height="62" rx="9" stroke-width="2"/><text x="170" y="148" text-anchor="middle">Kenji’s copy (To)</text><text class="s" x="170" y="166" text-anchor="middle">shows: To Kenji · Cc Lucía</text><text class="s" x="170" y="182" text-anchor="middle">Priya is not listed</text><rect class="d-panel" x="10" y="198" width="320" height="62" rx="9" stroke-width="2"/><text x="170" y="220" text-anchor="middle">Lucía’s copy (Cc)</text><text class="s" x="170" y="238" text-anchor="middle">shows: To Kenji · Cc Lucía</text><text class="s" x="170" y="254" text-anchor="middle">Priya is not listed</text><rect class="d-gold" x="10" y="270" width="320" height="62" rx="9" stroke-width="2"/><text x="170" y="292" text-anchor="middle">Priya’s copy (Bcc)</text><text class="s" x="170" y="310" text-anchor="middle">shows: To Kenji · Cc Lucía</text><text class="s" x="170" y="326" text-anchor="middle">(some apps also add “bcc: me”)</text><rect class="d-rose" x="10" y="344" width="320" height="86" rx="9" stroke-width="2"/><text x="170" y="366" text-anchor="middle">If Priya clicks Reply All…</text><text class="s" x="170" y="384" text-anchor="middle">her reply goes to Amara, Kenji and Lucía,</text><text class="s" x="170" y="400" text-anchor="middle">so they learn she had a copy.</text><text class="s" x="170" y="418" text-anchor="middle">Reply (to Amara only) keeps it private.</text></svg>', alt:"Amara sends one email: To Kenji, Cc Lucía, Bcc Priya. Three copies go out. Kenji’s and Lucía’s copies both show To Kenji and Cc Lucía, with Priya not listed. Priya’s copy shows the same, and some apps add “bcc: me”. A warning box: if Priya clicks Reply All, her reply goes to Amara, Kenji and Lucía, so they learn she had a copy; Reply keeps it private.", cap:"Bcc hides an address from the other recipients, until the Bcc’d person replies to everyone."},
      {table:[
        ["Situation","Use"],
        ["Your manager asks you to send a report to a client and keep the manager informed","Client in To, manager in Cc"],
        ["An announcement to 60 parents who don’t all know each other","Your own address in To, parents in Bcc (or a proper mailing tool)"],
        ["Introducing two people to each other","Both in To"],
        ["Secretly copying someone into a disagreement","Don’t. If you need a witness, say so openly in Cc"]
      ]},
      "Bcc exists mainly to protect privacy. If everyone is in To or Cc, each recipient sees every address and can reply to all. The UK’s data protection regulator (the ICO) notes that forgetting Bcc often leads to addresses being shown to others by accident. For sensitive groups, Bcc alone isn’t enough, because one slip exposes the whole list. For large or sensitive groups, use a [[mailing-list]]: a service that sends each person their own copy.",
      {warn:"Copying people in is not neutral. Cc’ing someone’s manager into a small problem can feel like a threat. Add people only when they need to know."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Set up (but don’t send) a group announcement in your email app. Start a new email. Show the Bcc line: in the Gmail app, tap the small arrow at the right of **To**; in iPhone Mail, tap the **Cc/Bcc, From** line; in the Outlook app, tap **Cc/Bcc** or the small arrow next to **To** (it varies by version). Put **your own address** in To. Put these two made-up addresses in **Bcc**: `ana@example.com` and `sione@example.com`. Write the subject “Picnic moved to Sunday”. Then delete the draft without sending."
    ]},
    {h:"Answer to Your turn 1", body:[
      "You should have seen three separate lines: To, Cc and Bcc. Your own address was in To, the Cc line was empty, and the two example addresses were in Bcc. If this email were sent, Ana and Sione would each see only your address in To. Neither would see the other.",
      "`example.com` is a name kept aside for examples, so nothing would reach a real person. Still, deleting the draft was the right habit."
    ]},
    {h:"Reply, Reply All and Forward", body:[
      "When an email arrives, you have three ways to respond:",
      {table:[
        ["Button","Who gets your message","Use it when"],
        ["Reply","Only the sender","Your answer matters only to the sender: “Yes, I can do the 14th.”"],
        ["[[reply-all|Reply All]]","The sender plus everyone in To and Cc (not Bcc)","Everyone in the thread needs your answer: a decision, a correction, new information"],
        ["[[forward|Forward]]","Whoever you choose, with the original message included","Someone new needs the information"]
      ]},
      "The classic mistake is Reply All with “Thanks!” to a big list: every recipient gets a pointless message. Before you tap Reply All, ask: does every person on this list need my reply?",
      "The opposite mistake happens too. A group may be deciding something, and you reply only to the sender. Then the group decides without you.",
      "Forwarding needs care, because the whole thread below goes too. It may include earlier comments, phone numbers or someone’s health details. Before forwarding, check the things in the list below.",
      {list:[
        "Scroll down and read the **whole thread** you’re about to send.",
        "Delete anything the new reader doesn’t need, or write a short summary instead of forwarding.",
        "Add one line at the top saying **why** you’re forwarding and what you need: “Priya, see the dates below. Can you book the room?”",
        "Don’t forward something sent to you in confidence without asking first."
      ]},
      {tip:"Forwarding a suspicious email to friends to ask “is this real?” can spread a dangerous link. Use the **Report** option in your email app instead. Unit 3 shows how to recognize these emails: {{phishing}}."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Kenji wants to forward this thread to Hana, a new volunteer, so she can book the hall. Read it, then write (in your notes) what Kenji should delete and the one line he should add at the top.",
      {ex:"From: Mei: The hall is free on Saturday 12 December, 10:00–14:00. Booking code HALL-226.\nFrom: Kenji: Great. Note that Tomás can’t lift heavy tables since his back operation.\nFrom: Mei: OK. The booking must be made by Wednesday 9 December.", label:"The thread", mono:true}
    ]},
    {h:"Answer to Your turn 2", body:[
      "**Delete:** Kenji’s note about Tomás’s back operation. It is private health information, and Hana doesn’t need it to book a hall.",
      "**Keep:** the date, the time, the booking code and the deadline.",
      "**Add at the top**, something like: “Hana, could you book the hall for Saturday 12 December, 10:00–14:00? The code is below. It must be booked by Wednesday 9 December.”",
      "Many people find it easier to write a fresh email with the three facts than to clean up a long thread. That is fine too."
    ]},
    {h:"Attachments or links?", body:[
      "An [[attachment]] is a file sent inside the email. Each recipient gets their **own copy**. A [[share-link]] points everyone to **one copy** stored in cloud storage. The owner decides who can open it, and whether they can view, comment or edit. Unit 2 explains those settings: {{sharing-permissions}}.",
      {table:[
        ["Send an attachment when…","Send a share link when…"],
        ["The file is final and small: a signed form, a ticket, a PDF invoice","People will edit or comment on it together (Lesson 8)"],
        ["The reader needs a permanent copy they control","The file is large: videos, many photos, big presentations"],
        ["The reader may not be able to open your cloud service","It will keep changing and everyone needs the latest version"]
      ]},
      "Links have their own traps. A link set to “specific people” won’t open for someone you forgot to add. A link set to “anyone with the link” works for anyone it’s forwarded to. Check the setting before you paste it.",
      "Mention attachments in the text (“I’ve attached the signed form”). It reminds you to attach it, and many apps warn you if you write “attached” and forget the file. Name files so they make sense to the reader: `2026-12-04_garden-schedule.pdf`, not `scan0003.pdf`.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Ana needs four club members to add comments to a draft newsletter by Friday 11 December. The file is called `Document (3).docx`. Write two things in your notes: a better file name, and the two or three sentences of her email that go with the share link."
    ]},
    {h:"Answer to Your turn 3", body:[
      {ex:"File name: 2026-12_club-newsletter-draft.docx\n\nHi all,\nHere is the link to the December newsletter draft. You can add comments, but not change the text. Could you add your comments by Friday 11 December?\n[link]", label:"A model answer"},
      "Check yours: the file name says what it is and when, without “final” or “(3)”; the email says what the link is, what people can do with it, and by when. It sends a link, not an attachment, because four people will comment on one copy."
    ]}
   ],
   try:[
    {id:"t1u11-l1-x2", after:1, type:"sort", q:"Where should each person go: To, Cc or Bcc?", buckets:["To","Cc","Bcc"], items:[
      {t:"The supplier you’re asking to fix a wrong delivery", b:0, why:"They must act, so they go in To."},
      {t:"Your manager, who asked to be kept informed about this supplier", b:1, why:"They need to see it but not act, and it’s fine for the supplier to know they’re informed, so Cc."},
      {t:"80 volunteers who don’t know each other, getting a schedule update", b:2, why:"Bcc hides their addresses from each other and stops 80-person Reply All chains."},
      {t:"The two colleagues whose approval you need for a budget", b:0, why:"They each must act (approve), so both go in To."},
      {t:"A colleague who covers your desk next week and should see the background", b:1, why:"Openly informed, no action needed yet: Cc."},
      {t:"Parents of a school class receiving a trip reminder", b:2, why:"Many families who may not want their addresses shared. Bcc, or better, the school’s messaging system."}
    ]},
    {id:"t1u11-l1-x5", after:3, type:"mcq", q:"Amara emails the 12 other members of the event team: “Can everyone make Saturday 9:00? I’ll send the result to everyone.” Hana can make it. What should she do?", options:[
      {t:"Tap Reply and tell Amara she can make it", ok:true, why:"Amara is collecting answers and will share the result. The other 11 recipients don’t need Hana’s yes, so Reply keeps their inboxes clear."},
      {t:"Tap Reply All so everyone knows", why:"Eleven people would each get an email they don’t need. If all twelve recipients did this, that’s 12 × 11 = 132 unneeded messages."},
      {t:"Forward the email to Amara with “yes”", why:"Forwarding sends a new copy of the whole message. Reply is simpler and keeps the thread together."},
      {t:"Don’t reply: Amara will assume yes", why:"Amara asked a question, and silence leaves her guessing. A one-line reply is helpful."}
    ]},
    {id:"t1u11-l1-x1", after:3, type:"spot", q:"Tomás is about to send this email to the 42 members of a hiking club. Tap the parts that need fixing before it goes.", ask:"needs fixing", parts:[
      "To: ",{t:"all 42 members’ addresses", flag:true, why:"Everyone would see everyone else’s address, and anyone could Reply All to 42 people. Put the members in Bcc (with his own address in To) or use a mailing tool."},
      "\nSubject: ",{t:"Hi", flag:true, why:"“Hi” says nothing about the topic or the action. Something like “Saturday hike moved to 10:00, reply if you need a ride” works far better."},
      "\n\n",{t:"Hello everyone,", flag:false, why:"A friendly greeting for a club is fine."},
      "\n\n",{t:"Saturday’s hike now starts at 10:00, not 9:00, because the parking lot opens later.", flag:false, why:"Clear and specific: the change, the new time and the reason, in one sentence."},
      " ",{t:"Also, can someone bring a first-aid kit, who wants to organize December, and has anyone seen my blue water bottle?", flag:true, why:"Three unrelated asks in one sentence. People will answer the easiest one. The December question deserves its own email."},
      "\n\nPlease reply ",{t:"by 11/12", flag:true, why:"11/12 means 11 December in many countries and November 12 in others. “by Thursday 12 November” can’t be misread."},
      " if you need a ride.\n\n",{t:"See you there,\nTomás", flag:false, why:"A normal, friendly close with his name."}
    ]},
    {id:"t1u11-l6-x1", after:3, type:"mcq", q:"Sione was in Bcc on an email from the club secretary to the whole committee. He wants to say “Thanks, noted” to the secretary. What should he do?", options:[
      {t:"Tap Reply, so only the secretary gets it", ok:true, why:"Reply goes to the sender only. His Bcc stays private, and the committee isn’t sent a message they don’t need."},
      {t:"Tap Reply All, because Bcc recipients are hidden anyway", why:"Reply All goes to everyone in To and Cc. The committee would see his reply and learn he had a hidden copy."},
      {t:"Forward the email back to the secretary", why:"Forwarding sends the whole message again. A short Reply is simpler."},
      {t:"He can’t reply, because Bcc recipients can only read", why:"Bcc recipients can reply like anyone else. The question is who the reply goes to."}
    ]},
    {id:"t1u11-l1-x6", after:5, type:"match", q:"Match each situation with the best way to send the file.", pairs:[
      ["A signed rental agreement the landlord must keep","Attach a PDF","It’s final, the landlord needs their own permanent copy, and a PDF opens almost anywhere."],
      ["A slide deck five classmates will edit together this week","Share a link with edit access","Everyone works on one copy, so nobody merges five versions."],
      ["A 2 GB video of a family wedding","Share a view-only link","It’s too big to attach, and relatives only need to watch or download it."],
      ["A draft report a manager should comment on but not change","Share a link with comment access","Comment access lets the manager add notes without editing the text."]
    ]}
   ],
   apply:{intro:"Choose your email app with the buttons below. These tasks work on a phone unless a step says otherwise.", tasks:[
     {t:"Send yourself a real Bcc test (works on a phone, about 8 minutes; needs a second email address)", app:{
       ms:["You need a second address: another account of yours, or a friend who agrees to help. If you have neither, skip this task: Your turn 1 already showed the Bcc line.","**Outlook app or outlook.com:** start a new email and tap **Cc/Bcc** or the small arrow next to **To** (on a computer, select **Bcc** at the right of the To line).","Put your own address in To and the second address in Bcc. Send it, then open both copies. Does the second copy show its own address anywhere?"],
       google:["You need a second address: another account of yours, or a friend who agrees to help. If you have neither, skip this task: Your turn 1 already showed the Bcc line.","**Gmail app:** tap **Compose**, then the small arrow at the right of **To** to show Cc and Bcc. (On a computer, select **Bcc** at the right end of the To line.)","Put your own address in To and the second address in Bcc. Send it, then open both copies and compare what each shows."],
       libre:["These steps are for Thunderbird on a computer. Select **New Message** and click **Bcc** above the To field.","Put your own address in To and a second address of yours (or a friend who agrees) in Bcc. Send it and compare both copies."],
       apple:["**iPhone Mail:** tap the new-message button, then tap the **Cc/Bcc, From** line to show separate Cc and Bcc fields.","Put your own address in To and a second address of yours (or a friend who agrees) in Bcc. Send it and compare both copies."]
     }},
     {t:"Find the Reply All button and the Forward button (works on a phone, about 3 minutes)", how:["Open any email in your phone’s email app.","Find **Reply**, **Reply All** and **Forward**. In the Gmail and Outlook apps, Reply is an arrow; Reply All and Forward are often under **⋮** or **⋯**, or at the bottom of the email. Names and places vary by app and version.","Note where each one is, so you never tap Reply All by mistake."]},
     {t:"Send one real file the right way (works on a phone, about 10 minutes)", write:"File: … · Attach or link? … · Why: … · My one-line message: …", how:["Pick a file you need to send to someone this week.","Decide: attachment or share link, using the table in the lesson. Rename the file first if its name doesn’t say what it is.","Write one line in the email saying what the file is and what you need the reader to do."]}
   ], proof:"You have seen the Bcc line (and, if you had a second address, a real Bcc copy). You know where Reply All and Forward are in your app. One real file was sent the right way with a clear message."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.3 “Communication and Calendar Applications”: “Email” (To, Cc, Bcc, Reply, Reply All, Forward)"}
   ]
  },
  /* ===================== LESSON 3 (id l2) · Archive, labels and search ===================== */
  {id:"t1u11-l2", title:"Archive, labels and search", minutes:75,
   hook:{q:"Lucía has 9,000 emails in her inbox. Which first step keeps every email but gives her a clean inbox today?", options:["Delete everything older than a month","Archive everything older than a month","Read them all this weekend","Make a folder for every sender"], answer:1, reveal:"**Archive everything older than a month.** Archived emails leave the inbox but are kept, and search finds them again in seconds. This lesson shows archiving, labels and folders, and the search words that find almost any email."},
   goals:[
     "Choose between archiving and deleting",
     "Use a few folders or labels, and mark emails that need action",
     "Find any email in seconds with search operators",
     "Start fresh with a huge inbox without losing anything"
   ],
   learn:[
    {h:"A big inbox isn’t a failing", body:[
      {lead:"If your inbox has 4,000 unread emails, you are not bad at email. You are receiving more than anyone can read."},
      "**Time for this lesson:** about 75 minutes in all: about 12 minutes of reading and about 60 minutes of practice. The three Your turns **work on a phone**. One Apply task needs a computer, and it is optional.",
      "An inbox is a to-do list that other people write for you. Newsletters, receipts, notifications from apps, group emails and real requests all arrive in the same place. The aim isn’t an empty inbox. It is simpler: **don’t miss the emails that matter, and don’t spend your day on the ones that don’t.**",
      "Some people clear their inbox to zero every day. Others leave thousands of messages and use search. Both can work. What matters is that you can answer three questions quickly: What needs my reply? Where is that email from March? What can I safely ignore?",
      {key:"An inbox is for things that still need you. Everything else can be archived and found again by search."}
    ]},
    {h:"Archive or delete?", body:[
      "**Deleting** moves an email to the **Trash** (called **Deleted Items** in Outlook, or **Bin** in some apps). The Trash is emptied automatically after a while (Gmail: after 30 days), or when you empty it. Then the email is gone.",
      "**[[archive|Archiving]]** takes an email out of the inbox but keeps it. It stays searchable until you delete it. Archiving is the safe choice for anything you’ve dealt with: receipts, finished conversations, confirmations. Most people delete far less than they think they should.",
      {table:[
        ["App","Archive puts mail in…","On a phone"],
        ["Gmail","**All Mail** (archived mail has no Inbox label)","Swipe the email sideways, or open it and tap the archive icon (a box with a down arrow)"],
        ["Outlook","The **Archive** folder","Swipe the email, or open it and tap the archive icon"],
        ["Apple Mail","The **Archive** mailbox","Swipe left and tap **Archive** (some accounts show **Trash** instead)"],
        ["Thunderbird","An **Archives** folder (press [[kbd:A]] on a computer)","The steps in this unit are for Thunderbird on a computer"]
      ]},
      {tip:"In the Gmail and Outlook apps, the swipe action can be set to archive or to delete. Check yours in the app’s settings (in Gmail: **Settings → General settings → Swipe actions**; names vary by version)."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Find one email you have finished with, such as a delivery notice. Archive it. Then find it again: in Gmail, open the menu **☰ → All mail**; in Outlook or Apple Mail, open the **Archive** folder. Write in your notes where it was."
    ]},
    {h:"Answer to Your turn 1", body:[
      "The email left your inbox, and you found it in **All mail** (Gmail) or **Archive** (Outlook, Apple Mail). Nothing was deleted.",
      "If you couldn’t find it there, look in **Trash**: your swipe may be set to delete. Open the email, move it back to the inbox, and change the swipe setting (see the tip in “Archive or delete?”)."
    ]},
    {h:"Folders, labels, stars and flags", body:[
      "A **folder** is like a drawer: an email is in one folder at a time. A **label** is like a sticky note: one email can carry several, such as “Garden” and “Receipts”, and appear under both. Gmail uses labels. Outlook, Apple Mail and Thunderbird use folders, and offer categories or tags that work like labels. See [[label-folder]] for more.",
      "Keep the number small: a handful you use beats forty you never open. Many people find three are enough: **Action** (I need to do something), **Waiting** (someone else needs to reply) and **Reference** (keep, but nothing to do). Everything else gets archived and found by search.",
      "You can also mark one email that needs you. Gmail uses a [[star|star]]: tap the star next to the email, and it appears under **Starred**. Outlook and Apple Mail use a **flag**, which works the same way. A star or flag is a quick “come back to this”. Remove it when you are done.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Pick one email that still needs you to do something. Star it (Gmail: tap the ☆ next to it) or flag it (Outlook: open it, tap **⋯ → Flag**; iPhone Mail: swipe left on it and tap **Flag**). Then open your starred or flagged emails: in Gmail, **☰ → Starred**; in Outlook, the **Flagged** filter at the top of the inbox; in iPhone Mail, the **Flagged** mailbox (if it isn’t in your Mailboxes list, tap **Edit** there and turn it on). Write down how many starred or flagged emails you have."
    ]},
    {h:"Answer to Your turn 2", body:[
      "Your email appears in the starred or flagged list. If the list already had many old ones, that is very common. Stars and flags only help if the list stays short: go through it and remove the star from anything finished.",
      "A good number is under ten. More than that, and the list stops telling you what matters."
    ]},
    {h:"Search instead of sorting", body:[
      "You don’t need to file every email perfectly. You can find almost anything in seconds with a few [[search-operator|search operators]]: short words that tell the search exactly what to look for. Unit 6 introduced operators for web search ({{search-skills}}). Email apps have their own. These are Gmail’s, and they also work in the search box of the Gmail phone app:",
      {table:[
        ["Gmail operator","Finds"],
        ["`from:mei@example.com`","Emails from that address (part of a name works too: `from:mei`)"],
        ["`subject:invoice`","Emails with “invoice” in the subject"],
        ["`has:attachment` · `filename:pdf`","Emails with attachments · with PDF attachments"],
        ["`larger:10M`","Emails bigger than 10 MB, useful when storage is full"],
        ["`older_than:1y` · `after:2026/01/01` · `before:2026/06/01`","Older than a year · received after 1 January 2026 · received before 1 June 2026"],
        ["`\"hall booking\"` · `-newsletter`","That exact phrase · without that word"],
        ["`in:anywhere`","Search everything, including Spam and Trash"]
      ]},
      "You can combine operators: `from:landlord has:attachment after:2026/01/01` finds every attachment your landlord sent this year.",
      "Other apps do the same job in other ways. **Outlook** has a **Filters** button next to the search box (From, Subject, dates, a **Has attachments** box). **Apple Mail** offers suggestions as you type, such as “From: Mei” or “Subject contains: invoice”. **Thunderbird** has a Quick Filter bar for the current folder. If you use one of these, try the same searches with its own buttons.",
      {ex:"Dmitri needs the receipt for a kettle that has broken. He bought it sometime between March and May this year.\nHe doesn’t remember the shop, but he remembers the receipt was a PDF.\n\nHe searches: kettle filename:pdf after:2026/03/01 before:2026/06/01\n\nTwo results. The second is the receipt. Total time: 20 seconds, no folders needed.", label:"Worked example: finding instead of filing"},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "In your email app’s search box, run two searches and write down how many results each one gives:",
      {ol:[
        "Emails from one person or company, with attachments. Gmail: `from:` plus a name, then `has:attachment` (for example `from:bank has:attachment`). Other apps: search for the name, then use the attachments filter.",
        "Your biggest emails. Gmail: `larger:10M`. Other apps: skip this one on a phone."
      ]}
    ]},
    {h:"Answer to Your turn 3", body:[
      "There is no single right number: it depends on your inbox. What matters is that each search returned a short list you could scan in a few seconds.",
      "If a search returned nothing, check the spelling of the name, and try part of the address instead (`from:amazon` rather than the full address). If `larger:10M` found big old emails you no longer need, deleting them frees storage. In a Google account, Gmail shares storage with Google Drive and Google Photos."
    ]},
    {h:"Starting again with a huge inbox", body:[
      "If your inbox is far beyond rescue, you can make a fresh start without losing anything. Archive everything older than a month. It is still there and searchable. Then deal with new mail as it arrives. Anyone with something important will write again.",
      "In Gmail this **needs a computer** (a library or borrowed computer works, because the change is saved in your account):",
      {ol:[
        "Search for `in:inbox older_than:30d`.",
        "Tick the **select** box above the list. This selects only the emails on the first page, usually 50.",
        "Select the link that appears above the list: **Select all conversations that match this search**. Now everything is selected, even thousands.",
        "Select **Archive**."
      ]},
      "If you skip step 3, you archive 50 emails and think it failed. Outlook on the web has a similar **Select all** option at the top of the list. The phone apps can’t select thousands of emails at once.",
      {h:"Common misconceptions"},
      {list:[
        "**“Archiving is the same as deleting.”** Archived mail is kept and searchable; deleted mail is gone once the Trash is emptied.",
        "**“I need a folder for everything.”** Search finds most emails faster than browsing folders.",
        "**“An empty inbox means I’m organized.”** What matters is that you don’t miss what’s important, however many emails remain."
      ]}
    ]}
   ],
   try:[
      {id:"t1u11-l2-x8", after:2, type:"explain", q:"Explain the difference between archiving and deleting an email. Say why archiving is the safe choice for messages you’ve finished with.", size:"2–3 sentences", hint:"Where does each one put the email, and can you find it again later?", model:"Deleting moves an email to the Trash. The Trash is emptied after a while, or when you empty it. Then the email is gone for good. Archiving takes the email out of the inbox but keeps it. It stays searchable until you choose to delete it. So for receipts, confirmations and finished conversations, archiving clears the inbox for things that still need you. It also keeps everything you might need to find again later with search.", points:["Says deleted email goes to the Trash and is eventually gone", "Says archived email leaves the inbox but is kept", "Says archived email can still be found by search", "Says this keeps the inbox for things that still need you"]},
    {id:"t1u11-l2-x3", after:4, type:"mcq", q:"Hana gets an email about the school concert that is also a receipt for tickets. In Gmail, how can she find it under both “School” and “Receipts”?", options:[
      {t:"Apply both labels to the same email", ok:true, why:"Gmail labels work like sticky notes: one email can carry several and appears under each."},
      {t:"Forward it to herself so there are two copies", why:"That creates clutter and two copies to keep track of. Labels do this without copying anything."},
      {t:"It’s impossible: an email can only be in one place", why:"That’s how folders work in many apps, but Gmail labels can be combined."},
      {t:"Archive it, because archived mail appears under every label", why:"Archiving removes it from the inbox; it doesn’t add labels. She still needs to apply both."}
    ]},
    {id:"t1u11-l2-x2", after:6, type:"match", q:"Match each Gmail search with what it finds.", pairs:[
      ["`from:school has:attachment`","Emails from the school that have attachments","`from:` matches the sender and `has:attachment` keeps only messages with files."],
      ["`larger:10M`","Emails bigger than 10 MB","Useful for freeing storage: the big ones are usually old attachments."],
      ["`older_than:2y`","Emails more than two years old","`older_than:` counts back from today in days (d), months (m) or years (y)."],
      ["`\"choir rehearsal\" -canceled`","Emails with that exact phrase but without “canceled”","Quotation marks match an exact phrase; a minus sign leaves out a word."],
      ["`in:anywhere invoice`","“Invoice” emails anywhere, including Spam and Trash","Normal searches skip Spam and Trash; `in:anywhere` includes them."]
    ]},
    {id:"t1u11-l2-x6", after:7, type:"mcq", q:"Lucía has 9,000 emails in her inbox and feels overwhelmed. What’s the most realistic first step?", options:[
      {t:"Archive everything older than a month", ok:true, why:"Then she can deal with new mail as it arrives. Archiving keeps every email searchable, so nothing is lost, and she gets a manageable inbox today instead of spending days sorting."},
      {t:"Delete all 9,000 so she can start fresh", why:"Deleting is permanent once the Trash empties; receipts and important emails could be lost. Archiving gives the same fresh start safely."},
      {t:"Read every email from oldest to newest this weekend", why:"That could take days, and most of the mail no longer needs anything. A fresh start plus search is far more realistic."},
      {t:"Create 30 folders and sort every email into one", why:"Sorting 9,000 emails by hand is slow, and most will never be opened again. Search can find them if needed."}
    ]},
    {id:"t1u11-l2-x9", after:7, type:"mcq", q:"Kemal searched Gmail for `in:inbox older_than:30d`, ticked the select box and chose Archive. Only 50 emails left his inbox, out of 3,000. What did he miss?", options:[
      {t:"The link “Select all conversations that match this search”", ok:true, why:"The select box picks only the emails on the first page. The link above the list then selects every match, and Archive moves them all."},
      {t:"He should have used `older_than:30` without the d", why:"`30d` is correct: d means days. The search found the right emails; only the selection was too small."},
      {t:"Gmail can archive only 50 emails a day", why:"There is no such limit. Selecting all matching conversations archives thousands at once."},
      {t:"He needed to delete them instead", why:"Deleting is permanent once the Trash empties. Archiving was the right choice; he only needed to select them all."}
    ]}
   ],
   apply:{intro:"Choose your email app with the buttons below. Nothing here deletes mail.", tasks:[
     {t:"Find an old email using two conditions (works on a phone, about 5 minutes)", app:{
       ms:["**Outlook app:** tap the search icon and type a person’s name. Then use the filter options under the search box (such as **Attachments**) to narrow the results.","**On a computer:** click in the **Search** box, select **Filters** (the funnel icon), and fill in **From** plus a date range, or check **Has attachments**."],
       google:["**Gmail app or computer:** in the search box, type a search with two operators, for example `from:landlord has:attachment` or `subject:receipt after:2026/01/01`.","On a computer you can also select **Show search options** (the sliders icon) and fill in the form."],
       libre:["These steps are for Thunderbird on a computer. Select the folder, click **Quick Filter** above the message list, type a word and choose **Sender**, **Subject** or **Body**.","To search every folder, use the search box at the top of the window."],
       apple:["**iPhone Mail:** tap the search field (if you don’t see it, pull down on the list of emails), type a name, then pick a suggestion such as a person or **Subject**. Add a second word to narrow it.","**On a Mac:** type in the search field and choose suggestions such as **From:** and **Subject contains:**."]
     }},
     {t:"Set up three labels or folders: Action, Waiting, Reference (works on a phone in some apps; easiest on a computer, about 5 minutes)", how:["**Gmail:** on a computer, scroll down the left list and select **Create new label** (on some screens: **+** next to **Labels**). In the Gmail app, open an email and tap **⋮ → Change labels** to add a label you already made.","**Outlook:** on a computer, right-click your account’s folder list and choose **Create new folder**. In the Outlook app, open an email and tap **⋯ → Move to folder** to use it.","**iPhone Mail:** go back to the **Mailboxes** list, tap **Edit**, then **New Mailbox**.","Move one email into each, so you can see how it works. Then stop: three is enough."]},
     {t:"Optional: a fresh start for a huge inbox (needs a computer, about 5 minutes)", how:["Only if your inbox has hundreds of old emails you will never act on.","Gmail: follow the four steps in the lesson, including **Select all conversations that match this search**.","Outlook on the web: search or sort by date, use **Select all** at the top of the list, then **Archive**.","Check afterward that the emails are in **All Mail** (Gmail) or **Archive** (Outlook)."]}
   ], proof:"You archived an email and found it again, and you know where your starred or flagged emails are. You found an old email with a search that used two conditions. You have a small set of labels or folders (and, if you needed it, a fresh-start inbox)."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.3 “Communication and Calendar Applications”: “Microsoft Outlook” and “Gmail” (folders, junk mail and spam)", note:"The book shows classic Outlook’s ribbon. Outlook on the web and the new Outlook for Windows put these commands in a simpler toolbar."}
   ]
  },
  /* ===================== LESSON 4 (id l7) · Filters, unwanted mail and time away ===================== */
  {id:"t1u11-l7", title:"Filters, unwanted mail and time away", minutes:75,
   hook:{q:"You once signed up for a shop’s newsletter and now you don’t want it. Which button is the right one?", options:["Report spam","Unsubscribe","Block","Delete each one as it arrives"], answer:1, reveal:"**Unsubscribe.** You joined the list, so asking the sender to stop is the honest fix. Report spam is for mail you never asked for. This lesson sorts out the four buttons for unwanted mail, then shows filters that sort mail for you, out-of-office replies and a short daily routine."},
   goals:[
     "Describe a filter (rule) as a condition and an action, and create one",
     "Choose between Unsubscribe, Report spam, Report phishing and Block, and rescue real mail from Spam",
     "Write a safe out-of-office reply",
     "Use notifications and a simple routine so email doesn’t take over your day"
   ],
   learn:[
    {h:"Filters and rules: let the app sort", body:[
      {lead:"Some email is the same every week: newsletters, receipts, app notices. Your email app can sort it for you."},
      "**Time for this lesson:** about 75 minutes in all: about 12 minutes of reading and about 60 minutes of practice. The three Your turns **work on a phone**. Making a real filter **needs a computer** in Gmail and Outlook; it is an Apply task.",
      "An [[email-filter|email filter]] is an instruction that your email app follows by itself for every new email. Outlook and Apple Mail call it a **rule**. It has two parts. The **condition** says which emails it matches. The **action** says what happens to them. **If** an email matches the condition, **then** the app does the action.",
      {fig:'<svg viewBox="0 0 340 352"><defs><marker id="m112" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="10" width="320" height="56" rx="9" stroke-width="2"/><text x="170" y="33" text-anchor="middle">A new email arrives</text><text class="s" x="170" y="53" text-anchor="middle">From: news@bakery.example</text><path class="d-ink" d="M170,67 L170,88" stroke-width="2" marker-end="url(#m112)"/><rect class="d-gold" x="25" y="90" width="290" height="58" rx="9" stroke-width="2"/><text x="170" y="113" text-anchor="middle">The filter checks its condition</text><text class="s" x="170" y="134" text-anchor="middle">Is it from news@bakery.example?</text><path class="d-ink" d="M120,149 L90,182" stroke-width="2" marker-end="url(#m112)"/><path class="d-ink" d="M220,149 L250,182" stroke-width="2" marker-end="url(#m112)"/><text class="s" x="88" y="170" text-anchor="middle">yes</text><text class="s" x="254" y="170" text-anchor="middle">no</text><rect class="d-sage" x="10" y="184" width="152" height="82" rx="9" stroke-width="2"/><text x="86" y="206" text-anchor="middle">Actions run</text><text class="s" x="86" y="226" text-anchor="middle">label: Newsletters</text><text class="s" x="86" y="242" text-anchor="middle">skip the inbox</text><text class="s" x="86" y="258" text-anchor="middle">(kept, searchable)</text><rect class="d-lup" x="178" y="184" width="152" height="82" rx="9" stroke-width="2"/><text x="254" y="206" text-anchor="middle">No match</text><text class="s" x="254" y="226" text-anchor="middle">goes to the</text><text class="s" x="254" y="242" text-anchor="middle">inbox as usual</text><rect class="d-panel" x="10" y="282" width="320" height="60" rx="9" stroke-width="2"/><text x="170" y="305" text-anchor="middle">Nothing is deleted</text><text class="s" x="170" y="325" text-anchor="middle">Read the Newsletters label when you choose</text></svg>', alt:"A new email from news@bakery.example arrives. The filter checks its condition: is it from news@bakery.example? If yes, actions run: add the label Newsletters and skip the inbox; the email is kept and searchable. If no, it goes to the inbox as usual. A note at the bottom: nothing is deleted; read the Newsletters label when you choose.", cap:"A filter is an if-then instruction. Matching emails are sorted before you ever see them."},
      "In Gmail on a computer, you make a filter in five steps: open **Show search options** in the search box; type the sender in **From** (the condition); select **Create filter**; check the actions, such as **Skip the Inbox** and **Apply the label**; select **Create filter** again to save it. The Apply tasks give the steps for each app.",
      "Good first filters move **newsletters and shop offers**, or **automatic notifications** from an app, out of the inbox into a label or folder. Start with move or label actions, not delete, so nothing important disappears.",
      "Some limits: Gmail filters affect only **new** emails unless you check the option to apply them to existing ones. Apple Mail’s rules run only while Mail is open on that Mac.",
      {warn:"People who break into an email account sometimes add a rule that forwards copies of your mail to them, or hides replies. Look through your rules and forwarding settings now and then. Remove any you didn’t create. If you find one, change your password and turn on two-step verification ({{mfa}})."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Before you make a real filter, write three as plain sentences in your notes, in the form “If [condition], then [action]”. Use these three kinds of email: (1) a weekly newsletter from a bookshop, (2) delivery notices from a shop you use, (3) emails from your child’s school, which you must never miss."
    ]},
    {h:"Answer to Your turn 1", body:[
      {table:[
        ["Email","A model filter"],
        ["Bookshop newsletter","If it is from the bookshop’s address, then add the label “Newsletters” and skip the inbox."],
        ["Delivery notices","If it is from the shop and the subject contains “delivery”, then add the label “Orders” and skip the inbox."],
        ["School emails","If it is from the school’s address, then star it (or add the label “School”). Don’t skip the inbox."]
      ]},
      "Check yours: each one has a condition you could type (a sender, a word) and an action that keeps the email. The school filter makes mail stand out instead of hiding it. None of them deletes anything."
    ]},
    {h:"Unsubscribe, spam, phishing and blocking", body:[
      "Four different buttons deal with unwanted mail, and they mean different things:",
      {table:[
        ["Button","Use it for","What happens"],
        ["[[unsubscribe|Unsubscribe]]","Mailing lists you joined and no longer want: a shop, a charity, a club","The sender is asked to stop. Honest senders do."],
        ["Report [[spam]]","Bulk mail you never asked for","It moves to Spam (called Junk in Outlook and Apple Mail), and your provider learns to catch similar mail"],
        ["Report phishing","Fake messages trying to trick you ({{phishing}})","Your provider is warned that it is a scam"],
        ["Block","One sender you never want to hear from","Their future emails go to Spam or Trash. It doesn’t unsubscribe you"]
      ]},
      "Use the email app’s own **Unsubscribe** button. Gmail and Outlook often show it at the top of a newsletter, next to the sender’s name, in the app and on a computer. This is safer than a link inside a suspicious email. Gmail on a computer also has a **Manage subscriptions** page (under **More** on the left), which lists senders who email you often.",
      "Don’t mark a newsletter you signed up for as spam because it’s quicker. Unsubscribing works better: it tells the sender to stop, instead of teaching the filter that ordinary mail is junk.",
      {h:"The Spam folder works both ways"},
      "Spam filters sometimes catch real mail too: a reply from a new contact, a booking confirmation, a password reset. Look in **Spam** (or **Junk**) now and then. If you find a real email, open it and choose **Not spam** (Gmail) or **Not junk** (Outlook). The email returns to your inbox, and the filter learns. Gmail deletes spam automatically after 30 days, so check before then.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Open your Spam or Junk folder. In the Gmail app: **☰ → Spam**. In the Outlook app: open the folder list and tap **Junk Email**. In iPhone Mail: **Mailboxes → Junk**. Look at the newest 20 messages. Write down how many are real mail you wanted. If you find one, mark it **Not spam** (or **Not junk**)."
    ]},
    {h:"Answer to Your turn 2", body:[
      "Most people find zero or one real email. Either answer is fine. If you found one, it is now back in your inbox, and the filter is less likely to catch that sender again.",
      "If you found several, the sender may be new to you, or their emails look like bulk mail. Adding the sender to your contacts often helps."
    ]},
    {h:"Out-of-office replies", body:[
      "An [[out-of-office|out-of-office]] reply answers incoming emails for you while you’re away. Gmail calls it a **vacation responder**, and Outlook calls it **automatic replies**. Gmail, for example, sends it to each sender the first time they write. It sends it again only if they write after four days, or if you edit the message.",
      "A good out-of-office message says three things:",
      {ol:["When you’re back.","Who to contact for urgent matters (with that person’s permission).","That replies will be slower, without a long apology."]},
      {ex:"Subject: Away until Monday 30 November\n\nThanks for your email. I’m away until Monday 30 November and will reply after that.\nFor urgent schedule questions, please contact Mei Chen at schedule@example.org.\n\nAna", label:"A short out-of-office reply"},
      "Leave out where you are and why. An automatic reply goes to anyone who writes, including strangers and scammers. “I’m on vacation abroad for three weeks” tells them your home may be empty. Work accounts often let you send a fuller message inside your organization and a shorter one to outsiders.",
      "Set it in your provider’s app or website, so it works while your devices are off. The Gmail and Outlook phone apps can do it. Thunderbird and Apple Mail on a Mac can only reply while the computer is on and the app is open, so iCloud Mail users set an **Auto-Reply** at icloud.com instead.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Write an out-of-office message for yourself in your notes. You will be away from Monday 21 December to Monday 4 January, and back on Tuesday 5 January. Choose a real or made-up person for urgent questions. Use the three parts: when you’re back, who to contact for urgent matters, and that replies will be slower."
    ]},
    {h:"Answer to Your turn 3", body:[
      {ex:"Subject: Away until Tuesday 5 January\n\nThanks for your email. I’m away until Tuesday 5 January and will reply after that.\nFor anything urgent, please contact Kenji Mori at kenji.mori@example.org.\n\nFatima", label:"A model answer"},
      "Check yours: it gives the return date, an urgent contact, and nothing about where you are or that your home is empty. No personal phone number either: an automatic reply goes to everyone, including spammers."
    ]},
    {h:"Notifications and a routine you can keep", body:[
      "Email notifications are designed to pull you back in. Each ping can break your concentration, even when the email can wait. Unit 5’s {{digital-wellbeing}} entry explains how apps capture attention. For email:",
      {list:[
        "**Turn off new-mail sounds and banners**, or allow them only for a few important people. Many apps call these **VIPs** or priority senders: people whose emails always notify you.",
        "**Check at set times**, for example morning, after lunch and before you finish, instead of all day. If your job needs fast replies, agree with your team what “fast” means.",
        "**Decide once.** Opening an email and leaving it for “later” means reading it twice."
      ]},
      "When you sit down with your email, make one decision about each message. The table below shows the choices.",
      {table:[
        ["Decision","When","Do"],
        ["Do it","It takes about two minutes or less","Reply or act now, then archive"],
        ["Defer it","It needs real time","Star or flag it, or [[snooze|snooze]] it; put time in your calendar"],
        ["Delegate it","Someone else should handle it","Forward with a clear one-line ask"],
        ["Drop it","Nothing to do","Archive (or delete, or unsubscribe)"]
      ]},
      "To **snooze** an email is to hide it until a time you choose, when it comes back to the top of your inbox. Gmail and Outlook offer it in the email’s **⋮** or **⋯** menu, on a phone and a computer. The “two minutes” is a popular rule of thumb, not a law: adjust it to your work. The point is to stop re-reading the same emails.",
      {h:"Common misconceptions"},
      {list:[
        "**“Marking newsletters as spam is the fastest way to unsubscribe.”** It hides the mail but doesn’t ask the sender to stop, and it teaches the spam filter wrongly.",
        "**“Nothing real ever goes to Spam.”** Real mail is sometimes caught. Check the folder now and then.",
        "**“A filter deletes mail.”** Only if you choose a delete action. Labels and folders keep everything."
      ]}
    ]}
   ],
   try:[
    {id:"t1u11-l2-x4", after:1, type:"order", q:"Put the steps for creating a Gmail filter for a club newsletter in order.", items:[
      {t:"In the search box, open Show search options", why:"Gmail builds filters from a search, so you start with the search options."},
      {t:"Type the newsletter’s address in From", why:"This is the condition: which emails the filter should match."},
      {t:"Select Create filter at the bottom of the search window", why:"Once the condition is set, you move on to choosing the actions."},
      {t:"Check Skip the Inbox and Apply the label “Newsletters”", why:"These are the actions: keep the email, but out of the inbox and labeled."},
      {t:"Select Create filter to save it", why:"The filter now applies to new matching emails (check the option for existing ones if you want those sorted too)."}
    ]},
    {id:"t1u11-l2-x7", after:1, type:"mcq", q:"Sione finds a rule in his email settings, created last week, that forwards every message to an address he doesn’t recognize. He didn’t make it. What should he do?", options:[
      {t:"Delete the rule and secure his account", ok:true, why:"He should delete it, change his email password, turn on two-step verification and check other settings such as forwarding and recovery details. An unknown forwarding rule is a common sign someone else got into the account."},
      {t:"Leave it: email apps sometimes create rules automatically", why:"Apps don’t create forwarding rules to unknown addresses by themselves. This is a warning sign that someone has taken over the account."},
      {t:"Just delete the rule", why:"If someone made it, they may still have his password and can add it back. He needs to change the password and secure the account too."},
      {t:"Email the unknown address and ask who they are", why:"That alerts a likely attacker and doesn’t secure anything. Secure the account first."}
    ]},
    {id:"t1u11-l2-x1", after:3, type:"sort", q:"What’s the best thing to do with each email?", buckets:["Archive","Unsubscribe","Report spam","Report phishing"], items:[
      {t:"A delivery confirmation for a package that has already arrived", b:0, why:"Dealt with, but you may need it if something goes wrong. Archive keeps it searchable."},
      {t:"A weekly newsletter from a bookshop you joined years ago and no longer read", b:1, why:"You signed up, so unsubscribing is the honest fix and stops it at the source."},
      {t:"An email from a stranger offering cheap watches, sent to thousands of addresses", b:2, why:"Unwanted bulk mail you never asked for: report it as spam so the filter improves for everyone."},
      {t:"An “account suspended” email from a fake address asking you to sign in through a link", b:3, why:"It’s trying to steal your password, so report it as phishing (not just spam) and don’t click."},
      {t:"A finished conversation with your landlord agreeing the repair date", b:0, why:"You might need it later as a record, so archive rather than delete."},
      {t:"A charity mailing list you joined at an event but don’t want any more", b:1, why:"It’s a real list you joined; unsubscribe through the app’s button or the email’s footer."}
    ]},
    {id:"t1u11-l2-x5", after:5, type:"spot", q:"Kenji is setting up an out-of-office reply that goes to anyone who emails him. Tap the parts he should change.", ask:"should change", parts:[
      {t:"Thanks for your email.", flag:false, why:"A polite, neutral opening."},
      " ",{t:"I’m back on Monday 30 November", flag:false, why:"The return date is the most useful information in an out-of-office reply."},
      " ",{t:"after three weeks backpacking in Peru, so the apartment is empty until then.", flag:true, why:"This tells strangers, including scammers, that his home is empty and for how long. Leave out where and why."},
      "\n",{t:"For urgent invoices, contact Lucía at accounts@example.com.", flag:false, why:"A named contact for urgent matters (with her agreement) helps people and protects his work."},
      "\n",{t:"My personal cell is 555-0146, call any time.", flag:true, why:"An automatic reply goes to everyone, including spammers. Don’t publish a personal number, and “any time” defeats the point of a break."},
      "\n",{t:"Kenji", flag:false, why:"Signing off with his name is fine."}
    ]},
    {id:"t1u11-l7-x1", after:6, type:"mcq", q:"Ana opens an email asking her to check a 30-page report by next Friday. She can’t do it now. Using the routine from the lesson, what should she do?", options:[
      {t:"Defer it: snooze or star it, and put time for the report in her calendar", ok:true, why:"It needs real time, so she defers it. Snoozing or starring keeps it visible, and a calendar slot makes sure the time exists."},
      {t:"Do it now, because every email should be answered at once", why:"The two-minute idea is for small tasks. A 30-page report needs planned time."},
      {t:"Mark it as unread so she remembers", why:"Unread emails get lost among other unread emails. She would read it again and still not plan the time."},
      {t:"Drop it: archive it and hope she remembers", why:"Archiving is for emails that need nothing more. This one still needs her."}
    ]}
   ],
   apply:{intro:"Pick the tasks that would help you most. Nothing here deletes mail. Outlook computer steps are for Outlook on the web and the new Outlook for Windows 11.", tasks:[
     {t:"Make one filter or rule for a newsletter or notification (needs a computer, about 10 minutes)", app:{
       ms:["The Outlook phone app can’t make rules, so use a computer (a library or borrowed one works; the rule is saved in your account).","Right-click an email from the sender, choose **Rules**, then **Create rule** (in some versions: **Advanced actions → Create rule**).","Choose the folder these emails should go to (create a “Newsletters” folder first if you need one), then select **OK**. To review rules later: **Settings → Mail → Rules**."],
       google:["The Gmail phone app can’t make filters, so use a computer (a library or borrowed one works; the filter is saved in your account).","In the search box, select **Show search options** and type the sender’s address in **From**. Select **Create filter**.","Check **Skip the Inbox (Archive it)** and **Apply the label**, then choose or create “Newsletters”.","Check **Also apply filter to matching conversations** if you want existing emails sorted too, then select **Create filter**."],
       libre:["Open an email from the sender, right-click the sender’s address and choose **Create Filter From…**","Under the actions, choose **Move Message to** and pick a folder. Select **OK**.","In **Tools → Message Filters**, select the filter and click **Run Now** to sort mail you already have."],
       apple:["On a Mac: choose **Mail → Settings**, click **Rules**, then **Add Rule**.","Set the condition to **From** · **Contains** · the sender’s address, and the action to **Move Message** to a mailbox. Click **OK**.","Apple Mail rules run only while Mail is open on that Mac. iPhone Mail has no rules."]
     }},
     {t:"Unsubscribe from one list you no longer read (works on a phone, about 3 minutes)", how:["Open a recent email from a mailing list you joined but don’t want.","Look for the app’s own **Unsubscribe** option at the top, near the sender’s name. If there isn’t one, use the unsubscribe link at the bottom of the email, but only for senders you recognize.","Don’t use unsubscribe links in suspicious emails; report those as spam or phishing instead."]},
     {t:"Prepare (and switch off) an out-of-office reply (works on a phone, about 8 minutes)", app:{
       ms:["**Outlook app:** tap your profile picture → **Settings** gear → your account → **Automatic replies**. Turn it on, paste your message from Your turn 3, and set dates if offered.","**On a computer:** **Settings** (gear) → **Account** → **Automatic replies**.","If you’re only practicing, turn it off again and save."],
       google:["**Gmail app:** tap **☰ → Settings** → your account → **Vacation responder** (on some work accounts: **Out of Office AutoReply**). Turn it on, set the first and last day, and paste your message from Your turn 3.","**On a computer:** **Settings** (gear) → **See all settings** → **General** → **Vacation responder**.","If you’re only practicing, turn it off again and save."],
       apple:["For an iCloud Mail address: go to icloud.com/mail in a browser, open **Settings** (at the top of the mailbox list), then **Auto-Reply**. Turn it on and type your message.","For other accounts in iPhone Mail, set the auto-reply in your provider’s own app or website."]
     }, appNote:"Thunderbird’s help pages recommend setting an out-of-office reply on your email provider’s website (for example in Gmail’s or Outlook’s settings). A Thunderbird-based reply works only while your computer is on and Thunderbird is running."},
     {t:"Quiet your email notifications (works on a phone, about 5 minutes)", how:["Open your phone’s **Settings → Notifications** and find your email app (on some Android phones: **Settings → Apps →** your email app **→ Notifications**).","Turn off sounds for new mail, or choose notifications only for important or VIP senders if your app offers it (iPhone Mail: **VIP**; Gmail app: **Settings →** your account **→ Notifications → High priority only**).","Choose two or three set times a day to check email, and write them down."]}
   ], proof:"You have one filter or rule that keeps routine mail out of your inbox without deleting it (or written filters ready for when you’re at a computer). You checked your Spam folder, unsubscribed from at least one list, have an out-of-office message ready, and have quieter email notifications."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.3 “Communication and Calendar Applications”: “Microsoft Outlook” and “Gmail” (folders, junk mail and spam)"}
   ]
  },
  /* ===================== LESSON 5 (id l3) · Calendar events and invitations ===================== */
  {id:"t1u11-l3", title:"Calendar events and invitations", minutes:75,
   hook:{q:"Someone who uses Google Calendar invites you to a meeting, and it appears in your Outlook calendar. How is that possible?", options:["Google and Microsoft share one calendar server","An invitation is an email carrying the event in a standard format both apps understand","Outlook checks Google’s website for new events every hour","Outlook copies your whole Google account each night"], answer:1, reveal:"**An invitation is an email** with the event attached in a standard format that any calendar app can read. This lesson starts with your own events and reminders, then covers repeating events, invitations and finding a time that suits everyone."},
   apps:{ms:"Outlook calendar", google:"Google Calendar", libre:"Thunderbird calendar", apple:"Apple Calendar"},
   goals:[
     "Add an event with a reminder, and a repeating event",
     "Check that your device and calendar use the right time zone",
     "Send and answer calendar invitations, and know what the organizer sees",
     "Find a time with free/busy information or a simple poll"
   ],
   learn:[
    {h:"Your own events and reminders", body:[
      {lead:"A calendar is most useful when it reminds you, so you don’t have to remember."},
      "**Time for this lesson:** about 75 minutes in all: about 12 minutes of reading and about 60 minutes of practice. The three Your turns **work on a phone**, in the calendar app that came with it or in Google Calendar or Outlook.",
      "An **event** is anything with a time: a dentist visit, a class, a call. When you add one, give it a clear title, a start and end time, and a place or a video link. Then add a [[calendar-reminder|reminder]]: an alert your phone or computer shows before the event, such as “30 minutes before” or “1 day before”. Many apps call it a **notification** or an **alert**.",
      "Choose reminders that give you time to act. A reminder 10 minutes before a dentist visit across town is too late. A reminder the day before, plus one an hour before, works better.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Open your phone’s calendar app. Add an event for something real next week, or a practice one called “Test event”. Give it a time, and add **two** reminders: one the day before and one 1 hour before. (Google Calendar app: tap **+** → **Event**, then **Add notification**. iPhone Calendar: tap **+**, then **Alert** and **Second Alert**. Samsung Calendar: tap **+**, then the reminder or alert setting. Names vary by app.)"
    ]},
    {h:"Answer to Your turn 1", body:[
      "Open the event again. You should see the title, the time and two reminders, such as “1 day before” and “1 hour before”.",
      "If you could add only one reminder, your app may allow only one. Choose the one that gives you time to act. If you used “Test event”, you can delete it now, or keep it to check that the reminder really appears."
    ]},
    {h:"Repeating events and your time zone", body:[
      "A [[recurring-event]] repeats on a pattern: every week, every month, every first Monday. You make it once, with the **repeat** setting (Google Calendar: “Does not repeat” → choose a pattern; iPhone: **Repeat**).",
      "When you change or delete one repeat, the app asks what to change. Google Calendar offers three choices:",
      {list:[
        "**This event:** only the copy you opened.",
        "**This and following events:** the copy you opened and every one after it. Earlier copies stay as they were.",
        "**All events:** the whole series, including the past."
      ]},
      "iPhone Calendar uses other words. When you save a change, it offers **Save for This Event Only** or **Save for Future Events**. When you delete, it offers **Delete This Event Only** or **Delete All Future Events**. Other apps use similar words. Read the choice before you tap.",
      "Your calendar can only show the right times if it knows **your** time zone. Phones usually set it automatically from the network. Check it once:",
      {list:[
        "**Android:** **Settings → System → Date & time**, and turn on the automatic time zone (Samsung: **Settings → General management → Date and time**).",
        "**iPhone:** **Settings → General → Date & Time → Set Automatically**.",
        "**Windows 11:** **Settings → Time & language → Date & time**, and turn on **Set time zone automatically**.",
        "**Google Calendar app:** **Settings → General**, and check **Use device time zone** is on."
      ]},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Make a practice event that repeats every week, called “Weekly practice”. Then open next week’s copy only and move it one hour later. On a phone: tap the event, tap **Edit** (or the pencil icon), change the start and end times, and tap **Save** (iPhone: **Done**). When the app asks, choose **This event** (iPhone: **Save for This Event Only**). Finally, check that the week after that is still at the old time."
    ]},
    {h:"Answer to Your turn 2", body:[
      "Next week’s event moved one hour later, and the other weeks stayed at the original time. That is what **This event** (iPhone: **Save for This Event Only**) does.",
      "If every week moved, you chose **All events** or **This and following events** (iPhone: **Save for Future Events**). Open any copy, change it back, and choose again. Delete the practice series when you’re done. Open the **first** copy, tap **Delete**, and choose **All events** (iPhone: **Delete All Future Events**), so no copies are left behind."
    ]},
    {h:"What a calendar invitation really is", body:[
      "When you invite people to an event, your calendar sends each of them a [[calendar-invite]]. This is an email with the event details in a standard format called iCalendar (files that end in `.ics`). Their email or calendar app reads it and shows buttons to answer. Each answer, an [[rsvp]], goes back to the [[event-organizer|organizer]] (the person who sent the invitation), whose calendar keeps count. The people invited are called **guests** or attendees.",
      {table:[
        ["App","Response buttons","Extras"],
        ["Google Calendar","Yes · No · Maybe","Propose a new time"],
        ["Outlook","Accept · Tentative · Decline","Propose new time"],
        ["Apple Calendar","Accept · Maybe · Decline","Answer from the invitation or the event"],
        ["Thunderbird","Accept · Tentative · Decline","Answers by email to the organizer"]
      ]},
      "Good invitation habits:",
      {list:[
        "**A clear title** that works in a crowded week: “Garden committee: December budget” rather than “Meeting”.",
        "**The video link or address in the event**, plus a short description of what it is for (Lesson 7 shows how to write an agenda).",
        "**Answer every invitation you receive**, even with No. Organizers plan rooms, food and agendas around the replies.",
        "**For a repeating invitation**, check whether you are answering one event or the whole series."
      ]},
      {warn:"Invitations can be spam too. Some calendars add invitations from anyone automatically, so a fake “invoice overdue” event with a link can appear in your calendar. Don’t tap links in invitations from people you don’t know. Delete the event and, if your app offers it, report it."}
    ]},
    {h:"Finding a time", body:[
      "Before you invite people, you need a time that suits them. Two tools help:",
      {list:[
        "**[[free-busy|Free/busy]] information.** In many workplaces you can see when colleagues are busy (not what they’re doing). Google Calendar calls the tool **Find a time**; Outlook has a **Scheduling Assistant**.",
        "**A [[scheduling-poll]]** for people outside one organization: offer three or four possible times and ask everyone to mark the ones that work. Many messaging apps, such as WhatsApp, have a **Poll** option in group chats. Free scheduling-poll websites and Outlook’s scheduling poll do the same by email."
      ]},
      "When most people can make one option, send the invitation for that time.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "In your notes, write the invitation for this event. Sione’s book club meets on Thursday 14 January 2027, 19:00–20:30, at the town library, room 2. They will choose the next three books, and members should bring one suggestion. Write the **title**, the **place** and a **description** of two or three lines."
    ]},
    {h:"Answer to Your turn 3", body:[
      {ex:"Title: Book club: choose the next three books\nWhen: Thursday 14 January 2027, 19:00–20:30\nWhere: Town library, room 2\nDescription: We’ll choose the next three books. Please bring one suggestion, with a sentence on why you like it. Reply Yes or No so I know how many chairs to set out.", label:"A model answer"},
      "Check yours: the title says what the meeting is for, the place is exact, and the description says what to bring and asks people to answer."
    ]}
   ],
   try:[
    {id:"t1u11-l3-x9", after:1, type:"mcq", q:"Fatima has a dentist visit across town at 10:00. Which reminders would help her most?", options:[
      {t:"One the day before and one about an hour before", ok:true, why:"The first lets her plan the day; the second leaves time to travel."},
      {t:"One 5 minutes before", why:"Five minutes is too late to travel across town."},
      {t:"No reminder: she will remember", why:"A calendar’s job is to remember for you. Without a reminder it only helps if she looks at it."},
      {t:"A reminder every hour all week", why:"Too many alerts teach you to ignore them, and then the important one gets missed."}
    ]},
    {id:"t1u11-l3-x10", after:3, type:"mcq", q:"Kenji has a weekly class on Tuesdays. Next Tuesday only, it moves to Wednesday. He drags next week’s event to Wednesday, and the app asks what to change. What should he choose?", options:[
      {t:"This event", ok:true, why:"Only next week’s class moves. All the other weeks stay on Tuesday."},
      {t:"All events", why:"That would move every week, including past and future ones, to Wednesday."},
      {t:"This and following events", why:"That would move every class from next week onward. Only one week changes."},
      {t:"Delete the series and make a new one", why:"Too much work, and it loses the past events. “This event” moves one copy."}
    ]},
    {id:"t1u11-l3-x11", after:4, type:"mcq", q:"Amara sent a calendar invitation to six people. Lucía taps **No** in the invitation email. Where does Amara see that?", options:[
      {t:"In her own calendar event, next to Lucía’s name in the guest list", ok:true, why:"Each answer goes back to the organizer’s calendar, which keeps count of yes, no and maybe for every guest."},
      {t:"Nowhere: answers only stay in Lucía’s calendar", why:"The answer is sent back to the organizer. That is why answering every invitation helps."},
      {t:"Only if Lucía also writes a separate email", why:"Tapping No already sends the answer. A short note can be kind, but it isn’t needed for the count."},
      {t:"In every other guest’s inbox", why:"The answer goes to the organizer. Other guests may see the guest list, but nobody gets an email about it."}
    ]},
    {id:"t1u11-l3-x12", after:4, type:"mcq", q:"An event called “Payment overdue: click here” appears in Mei’s calendar, from a sender she doesn’t know. What should she do?", options:[
      {t:"Not tap the link; delete the event and report it if the app offers that", ok:true, why:"Calendar spam uses invitations to deliver dangerous links. Deleting it without tapping is safe."},
      {t:"Tap the link to see what payment it means", why:"That is exactly what the scammer wants. Links in unexpected invitations can lead to fake sign-in pages."},
      {t:"Answer Yes so it goes away", why:"Answering tells the sender her address is real, and keeps the event in her calendar."},
      {t:"Forward it to friends to ask if it’s real", why:"Forwarding spreads the link. Delete and report it instead."}
    ]},
    {id:"t1u11-l3-x13", after:6, type:"sort", q:"Sort these invitation titles.", buckets:["Clear","Unclear"], items:[
      {t:"Garden committee: December budget", b:0, why:"Who, what and which month: clear in a crowded week."},
      {t:"Meeting", b:1, why:"Says nothing about the group or the topic."},
      {t:"Call with Mei: website quote", b:0, why:"Names the person and the topic."},
      {t:"Quick chat", b:1, why:"Doesn’t say with whom or about what."},
      {t:"Book club: choose the next three books", b:0, why:"Names the group and the purpose."},
      {t:"Important!!!", b:1, why:"Shouting, with no topic."}
    ]}
   ],
   apply:{intro:"Choose your calendar app with the buttons below. Each step says whether it works on a phone.", tasks:[
     {t:"Check your calendar’s time zone (works on a phone, about 3 minutes)", app:{
       ms:["**Outlook app:** the app uses your phone’s time zone. Check it in your phone’s settings (see the lesson).","**On a computer:** **Settings** (gear) → **Calendar → View**, and check **Display my calendar in time zone** is your own zone."],
       google:["**Google Calendar app:** tap **☰ → Settings → General** and check **Use device time zone** is on.","**On a computer:** **Settings** (gear) → **Settings → General → Time zone**, and check **Primary time zone**."],
       libre:["Thunderbird’s calendar is a computer app: open **Settings** → **Calendar** and check the **Time zone** setting."],
       apple:["**iPhone:** **Settings → General → Date & Time** and check **Set Automatically** is on.","**On a Mac:** **System Settings → General → Date & Time**."]
     }},
     {t:"Invite someone to a test event and watch the answer arrive (works on a phone, about 8 minutes; needs a second address or a friend who agrees)", app:{
       ms:["**Outlook app:** tap **+** (new event), add a title and time, then add a person under **People**. Save.","Open the invitation in the other inbox and choose **Accept**, **Tentative** or **Decline**. Then open the event in your calendar and look at the guest’s answer."],
       google:["**Google Calendar app:** tap **+ → Event**, add a title and time, then tap **Add people** and type the other address. Save, and choose to send the invitation.","Answer from the other inbox (**Yes**, **No** or **Maybe**). Open your event and look at the guest list."],
       libre:["On a computer: open the calendar, select **New Event**, add a title and time, then **Invite Attendees**. Check **Notify attendees**, then **Save and Close**.","Answer from the other inbox and check the attendee’s status in the event."],
       apple:["**iPhone Calendar:** tap **+**, add a title and time, then tap **Invitees** and add the other address. Tap **Add**.","Answer from the other inbox and look at the invitee’s status in the event."]
     }},
     {t:"Stop strangers adding events to your calendar (Google: needs a computer; about 3 minutes)", app:{
       google:["On a computer: **Settings** (gear) → **Settings → Event settings**.","Under **Add invitations to my calendar**, choose an option such as **Only if the sender is known**. (Wording may vary by version.)"],
       apple:["**iPhone:** if spam invitations appear, open the event and tap **Report Junk** if it is shown, or **Delete Event**. (Options vary by account type.)"]
     }, appNote:"Outlook and Thunderbird add an invitation to your calendar only after you open or answer it, in most setups. If you see unexpected events, don’t tap their links; delete them."}
   ], proof:"An event with two reminders, a repeating event you changed for one week only, a correct time zone, and (if you had a second address) a test invitation with its answer showing."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.3 “Communication and Calendar Applications”: “Calendar Applications”"}
   ]
  },
  /* ===================== LESSON 6 (id l8) · Time zones and daylight saving ===================== */
  {id:"t1u11-l8", title:"Time zones and daylight saving", minutes:80,
   hook:{q:"A webinar starts at 9:00 in New York. Priya lives in Mumbai. Roughly when does it start for her?", options:["9:00 in the morning","Early afternoon","In the evening","The next day"], answer:2, reveal:"**In the evening: 19:30, the same day.** Mumbai’s clocks are ten and a half hours ahead of New York’s in November. This lesson shows how to work that out with a simple two-step method, what to do when the date changes, and why the gap between two places can change during the year."},
   apps:{ms:"Outlook calendar", google:"Google Calendar", libre:"Thunderbird calendar", apple:"Apple Calendar"},
   goals:[
     "Read times on the 24-hour clock, and explain UTC and UTC offsets",
     "Convert a time between two places through UTC, including half-hour offsets and date changes",
     "Explain daylight saving, and why the gap between two places can change",
     "Write meeting times nobody can misread, and check them with a world clock"
   ],
   learn:[
    {h:"Clocks around the world", body:[
      {lead:"When it is noon in Lagos, it is evening in Tokyo. To compare times, the world uses one reference clock."},
      "**Time for this lesson:** about 80 minutes in all: about 15 minutes of reading and about 65 minutes of practice. The three Your turns are small calculations that **work on a phone** with a pen and paper or your notes app. Go slowly: this is the hardest skill in the unit, and every step is shown.",
      "This lesson writes times on the [[24-hour-clock]]. The hours go from 00:00 (midnight) to 23:59. Morning hours look the same as on a 12-hour clock: 09:00 is 9 am. From 13:00 onward, take away 12 to get the afternoon or evening time: 14:00 is 2 pm, and 19:30 is 7:30 pm.",
      "A [[time-zone]] is a region that uses the same clock time. Because the Earth turns, places see the sun at different times. The reference clock is [[utc|UTC]] (Coordinated Universal Time). UTC doesn’t belong to any country, and it never changes for summer.",
      "Every local time has a [[utc-offset]]: how many hours it is ahead of UTC (written +) or behind UTC (written −). Tokyo is UTC+9: its clocks show 9 hours later than UTC. New York in winter is UTC−5: 5 hours earlier. Most offsets are whole hours, but not all: India is UTC+5:30 and Nepal is UTC+5:45.",
      {fig:'<svg viewBox="0 0 340 404"><rect class="d-lup" x="10" y="10" width="320" height="50" rx="9" stroke-width="2"/><text x="170" y="31" text-anchor="middle">One call at 14:00 UTC</text><text class="s" x="170" y="50" text-anchor="middle">Tuesday 17 November 2026</text><text class="s" x="18" y="80">City</text><text class="s" x="200" y="80" text-anchor="middle">Offset</text><text class="s" x="322" y="80" text-anchor="end">Local time</text><rect class="d-panel" x="10" y="88" width="320" height="34" rx="6" stroke-width="1.5"/><text x="18" y="110">Los Angeles</text><text class="s" x="200" y="110" text-anchor="middle">UTC−8</text><text x="322" y="110" text-anchor="end">Tue 06:00</text><rect class="d-panel" x="10" y="126" width="320" height="34" rx="6" stroke-width="1.5"/><text x="18" y="148">New York</text><text class="s" x="200" y="148" text-anchor="middle">UTC−5</text><text x="322" y="148" text-anchor="end">Tue 09:00</text><rect class="d-gold" x="10" y="164" width="320" height="34" rx="6" stroke-width="1.5"/><text x="18" y="186">London</text><text class="s" x="200" y="186" text-anchor="middle">UTC+0</text><text x="322" y="186" text-anchor="end">Tue 14:00</text><rect class="d-panel" x="10" y="202" width="320" height="34" rx="6" stroke-width="1.5"/><text x="18" y="224">Lagos</text><text class="s" x="200" y="224" text-anchor="middle">UTC+1</text><text x="322" y="224" text-anchor="end">Tue 15:00</text><rect class="d-panel" x="10" y="240" width="320" height="34" rx="6" stroke-width="1.5"/><text x="18" y="262">Mumbai</text><text class="s" x="200" y="262" text-anchor="middle">UTC+5:30</text><text x="322" y="262" text-anchor="end">Tue 19:30</text><rect class="d-panel" x="10" y="278" width="320" height="34" rx="6" stroke-width="1.5"/><text x="18" y="300">Tokyo</text><text class="s" x="200" y="300" text-anchor="middle">UTC+9</text><text x="322" y="300" text-anchor="end">Tue 23:00</text><rect class="d-rose" x="10" y="316" width="320" height="34" rx="6" stroke-width="1.5"/><text x="18" y="338">Auckland</text><text class="s" x="200" y="338" text-anchor="middle">UTC+13</text><text x="322" y="338" text-anchor="end">Wed 03:00</text><text class="s" x="170" y="374" text-anchor="middle">Offsets shown are for this date. They change</text><text class="s" x="170" y="392" text-anchor="middle">where clocks move for daylight saving.</text></svg>', alt:"One call at 14:00 UTC on Tuesday 17 November 2026, shown in seven cities. Los Angeles UTC−8, Tuesday 06:00. New York UTC−5, Tuesday 09:00. London UTC+0, Tuesday 14:00 (highlighted). Lagos UTC+1, Tuesday 15:00. Mumbai UTC+5:30, Tuesday 19:30. Tokyo UTC+9, Tuesday 23:00. Auckland UTC+13, Wednesday 03:00 (highlighted: the next day). Offsets are for this date. They change where clocks move for daylight saving.", cap:"The same moment in seven places. Places ahead of UTC show a later time; places behind show an earlier one."}
    ]},
    {h:"Converting in two steps", body:[
      "To convert a time from one place to another, go through UTC in two steps. Use words first:",
      {table:[
        ["Step","If the place is ahead of UTC (+)","If the place is behind UTC (−)"],
        ["1. From the first place to UTC","Take the hours away","Add the hours"],
        ["2. From UTC to the second place","Add the hours","Take the hours away"]
      ]},
      "A memory aid: places ahead of UTC have later clocks, so going **to** UTC moves the clock back.",
      {ex:"Priya is in Mumbai (UTC+5:30). A webinar is at 09:00 in New York (UTC−5) on 17 November.\n\nStep 1, New York to UTC: New York is 5 hours behind UTC, so add 5 hours.\n09:00 + 5 hours = 14:00 UTC.\n\nStep 2, UTC to Mumbai: Mumbai is 5½ hours ahead, so add 5 hours 30 minutes.\n14:00 + 5:30 = 19:30.\n\nThe webinar starts at 19:30 (7:30 pm) Priya’s time, the same evening.", label:"Worked example: converting through UTC"},
      "If you like formulas, the same two steps are: **UTC = local time − offset**, then **other local time = UTC + other offset**. With a minus offset, “− (−5)” means adding 5. The words in the table do the same job.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Amara is in Lagos (UTC+1). She has a call at 15:00 her time. Her colleague Kenji is in Tokyo (UTC+9). Work out the time for Kenji, in two steps. Write both steps in your notes."
    ]},
    {h:"Answer to Your turn 1", body:[
      {ex:"Step 1, Lagos to UTC: Lagos is 1 hour ahead of UTC, so take 1 hour away.\n15:00 − 1 hour = 14:00 UTC.\n\nStep 2, UTC to Tokyo: Tokyo is 9 hours ahead, so add 9 hours.\n14:00 + 9 hours = 23:00.\n\nThe call is at 23:00 (11 pm) for Kenji, the same day.", label:"Answer"},
      "If you got 01:00 or 05:00, check the direction of each step against the table. Tokyo is ahead of Lagos, so Kenji’s time must be later than Amara’s."
    ]},
    {h:"When the date changes", body:[
      "Sometimes a sum goes past midnight. Then the date changes too:",
      {list:[
        "**If your answer is 24:00 or more**, take away 24. It is that time on the **next** day.",
        "**If your answer is below 00:00** (you had to take away more hours than you had), add 24. It is that time on the **day before**."
      ]},
      {ex:"Tomás is in Los Angeles (UTC−8 in November). He wants to call Hana in Tokyo (UTC+9) at 20:00 on Tuesday 17 November, his time.\n\nStep 1, Los Angeles to UTC: 8 hours behind, so add 8.\n20:00 + 8 hours = 28:00. That is 24:00 or more, so take away 24: 04:00 UTC on Wednesday 18 November.\n\nStep 2, UTC to Tokyo: 9 hours ahead, so add 9.\n04:00 + 9 hours = 13:00 on Wednesday 18 November.\n\nFor Hana, the call is at 13:00 (1 pm) on Wednesday, the day after Tomás’s Tuesday evening.", label:"Worked example: a call on the next day"},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Sione is in Auckland (UTC+13 in December). He sends a message at 08:00 on Tuesday 8 December, his time. What time and day is it for Lucía in London (UTC+0)? Write both steps."
    ]},
    {h:"Answer to Your turn 2", body:[
      {ex:"Step 1, Auckland to UTC: 13 hours ahead, so take 13 hours away.\n08:00 − 13 hours: there are only 8 hours to take, so the answer is below 00:00.\n8 − 13 = −5. Add 24: −5 + 24 = 19. That is 19:00 UTC on the day before, Monday 7 December.\n\nStep 2, UTC to London: London is UTC+0 in December, so nothing changes.\n\nFor Lucía it is 19:00 (7 pm) on Monday 7 December.", label:"Answer"},
      "Sione’s Tuesday morning is Lucía’s Monday evening. If you got 21:00 on Tuesday, you added 13 hours instead of taking them away."
    ]},
    {h:"Daylight saving: the clocks that move", body:[
      "[[daylight-saving|Daylight saving time]] (also called summer time) moves clocks forward an hour in spring and back an hour in the fall. That changes a place’s UTC offset twice a year. London is UTC+0 in winter and UTC+1 in summer. New York is UTC−5 in winter and UTC−4 in summer.",
      "Three facts cause most scheduling mistakes:",
      {list:[
        "**Many places don’t use it at all.** Most of Africa and Asia, including Nigeria, Kenya, India, China and Japan, keep the same offset all year. So do some places inside countries that do use it: in the United States, Hawaii and most of Arizona don’t change their clocks.",
        "**Places that use it change on different dates.** The United States changes on the second Sunday of March and the first Sunday of November. The European Union and the UK change on the last Sunday of March and the last Sunday of October.",
        "**The southern half of the world does it in the opposite season.** Places such as New Zealand, Chile and most of south-eastern Australia move clocks forward around September or October and back around April."
      ]},
      {fig:'<svg viewBox="0 0 340 384"><text x="170" y="22" text-anchor="middle">How far is New York behind London?</text><text class="s" x="170" y="40" text-anchor="middle">2026 · segments not to scale</text><rect class="d-sage" x="10" y="54" width="62" height="56" rx="6" stroke-width="2"/><text x="41" y="87" text-anchor="middle">5 h</text><text x="84" y="76">1 Jan – 7 Mar</text><text class="s" x="84" y="96">both on winter time</text><rect class="d-rose" x="10" y="118" width="62" height="56" rx="6" stroke-width="2"/><text x="41" y="151" text-anchor="middle">4 h</text><text x="84" y="140">8 Mar – 28 Mar</text><text class="s" x="84" y="160">US clocks forward; UK not yet</text><rect class="d-sage" x="10" y="182" width="62" height="56" rx="6" stroke-width="2"/><text x="41" y="215" text-anchor="middle">5 h</text><text x="84" y="204">29 Mar – 24 Oct</text><text class="s" x="84" y="224">both on summer time</text><rect class="d-rose" x="10" y="246" width="62" height="56" rx="6" stroke-width="2"/><text x="41" y="279" text-anchor="middle">4 h</text><text x="84" y="268">25 Oct – 31 Oct</text><text class="s" x="84" y="288">UK clocks back; US not yet</text><rect class="d-sage" x="10" y="310" width="62" height="56" rx="6" stroke-width="2"/><text x="41" y="343" text-anchor="middle">5 h</text><text x="84" y="332">1 Nov – 31 Dec</text><text class="s" x="84" y="352">both on winter time</text></svg>', alt:"Five stacked segments for 2026 showing how many hours New York is behind London. Segment 1, 1 January to 7 March: 5 hours, both on winter time. Segment 2, 8 to 28 March: 4 hours, because US clocks have gone forward but UK clocks have not. Segment 3, 29 March to 24 October: 5 hours, both on summer time. Segment 4, 25 to 31 October: 4 hours, because UK clocks have gone back but US clocks have not. Segment 5, 1 November to 31 December: 5 hours, both on winter time.", cap:"Because the US and UK change clocks on different Sundays, the gap is 4 hours for about four weeks a year."},
      "So a weekly call fixed at 10:00 New York time is 15:00 in London most of the year, but 14:00 for those few weeks. People in places without daylight saving see their meetings move by an hour twice a year, because someone else’s clocks moved.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Mei runs a call at 16:00 London time. What time is it in New York on these two days? Use the offsets given, and write both steps for each.",
      {ol:[
        "Wednesday 15 July 2026: London UTC+1, New York UTC−4.",
        "Wednesday 28 October 2026: London UTC+0 (UK clocks went back on 25 October), New York still UTC−4."
      ]}
    ]},
    {h:"Answer to Your turn 3", body:[
      {table:[
        ["Day","Step 1: London to UTC","Step 2: UTC to New York"],
        ["15 July","16:00 − 1 hour = 15:00 UTC","15:00 − 4 hours = 11:00"],
        ["28 October","16:00 − 0 hours = 16:00 UTC","16:00 − 4 hours = 12:00"]
      ]},
      "The call is at 11:00 in July but 12:00 on 28 October. The UK changed its clocks on 25 October, and the US didn’t change until 1 November, so for that week the gap was 4 hours instead of 5."
    ]},
    {h:"Check with a tool, and schedule fairly", body:[
      "The two-step method helps you understand what is happening. In daily life, let a tool check your sums:",
      {list:[
        "**A world clock.** The Clock app on your phone has one (Android: the **Clock** tab or **World clock**; iPhone: **World Clock**), and so does the Clock app in Windows 11. Add the cities you work with. A [[world-clock]] already includes daylight saving.",
        "**A search.** Type “time in Tokyo” into a search engine.",
        "**Your calendar.** Google Calendar and Outlook store each event in UTC and show it in each person’s own time zone. Create the event in the right zone and send an invitation, instead of typing times into an email."
      ]},
      "When you do write a time for people in different places:",
      {list:[
        "**Name the zone with a city or UTC, not an abbreviation.** “CST” can mean US Central Standard Time or China Standard Time, which are 14 hours apart. “16:00 UTC” or “10:00 Mexico City time” can’t be misread.",
        "**Write the date in words** when the date might change: “Wednesday 18 November”.",
        "**Share the early and late slots.** If there’s no comfortable time for everyone, take turns."
      ]},
      {ex:"Mei (Singapore, UTC+8), Tomás (Mexico City, UTC−6, no daylight saving) and Fatima (Berlin, UTC+1 in November) need a monthly call.\n\nTry 14:00 UTC: Tomás 08:00 · Fatima 15:00 · Mei 22:00.\nTry 13:00 UTC: Tomás 07:00 · Fatima 14:00 · Mei 21:00.\n\nNo slot is perfect. 13:00 UTC is early for Tomás and evening for Mei, but nobody has to join in the middle of the night. They choose it. In summer Berlin moves to UTC+2, so Fatima’s time becomes 15:00, while Tomás’s and Mei’s stay the same. After a few months, they ask Tomás and Mei whether the early and late times still work.", label:"Worked example: a fair time across three zones"},
      {h:"Common misconceptions"},
      {list:[
        "**“UTC changes in summer.”** UTC never changes. Local clocks, such as the UK’s, move from UTC+0 to UTC+1.",
        "**“Everyone moves their clocks on the same day.”** Many places never do, and those that do use different dates.",
        "**“The time difference between two cities is fixed.”** It can change by an hour for a few weeks a year."
      ]}
    ]}
   ],
   try:[
    {id:"t1u11-l3-x1", after:2, type:"number", q:"Tomás is in Mexico City (UTC−6). He has a call at 08:00 his time. What time is it in UTC? (Give the hour on the 24-hour clock.)", answer:14, tol:0, unit:"(hour, UTC)", why:"Mexico City is 6 hours behind UTC, so add 6 hours to get UTC: 08:00 + 6 hours = 14:00 UTC.", wrongs:[
      {v:2, tol:0, why:"You took 6 hours away. Mexico City is behind UTC (−6), so UTC is 6 hours later than local time: add the hours."},
      {v:8, tol:0, why:"That’s Tomás’s local time. UTC is a different clock: add the 6 hours his zone is behind."}
    ]},
    {id:"t1u11-l8-x1", after:2, type:"number", q:"Wanjiru is in Nairobi (UTC+3). She sets a call for 16:00 her time. Her colleague is in São Paulo (UTC−3). Neither place uses daylight saving. What time is the call in São Paulo? (Give the hour on the 24-hour clock.)", answer:10, tol:0, unit:"(hour)", why:"Step 1: Nairobi is 3 hours ahead, so take 3 away: 16:00 − 3 = 13:00 UTC. Step 2: São Paulo is 3 hours behind, so take 3 away: 13:00 − 3 = 10:00.", wrongs:[
      {v:16, tol:0, why:"That is Nairobi’s time. Convert to UTC first, then to São Paulo."},
      {v:13, tol:0, why:"That is the UTC time after step 1. Do step 2 as well: São Paulo is 3 hours behind UTC."},
      {v:22, tol:0, why:"You went the wrong way. São Paulo is behind Nairobi, so its time must be earlier, not later."}
    ]},
    {id:"t1u11-l8-x2", after:2, type:"number", q:"Priya in Mumbai (UTC+5:30) starts a class at 18:00. What time is it in Berlin (UTC+1 in winter)? Type the time as four digits with no colon (for 09:45, type 0945).", answer:1330, tol:0, unit:"(time in Berlin)", why:"Step 1: Mumbai is 5 hours 30 minutes ahead, so take that away: 18:00 − 5:30 = 12:30 UTC. Step 2: Berlin is 1 hour ahead, so add 1: 12:30 + 1:00 = 13:30. Type 1330.", wrongs:[
      {v:1300, tol:0, why:"Close, but India’s offset has 30 extra minutes: 18:00 − 5:30 = 12:30 UTC, then + 1 hour = 13:30."},
      {v:1230, tol:0, why:"That is UTC (step 1). Berlin is 1 hour ahead of UTC, so add 1 hour."},
      {v:13, tol:0, why:"If you typed 13:30, your time is right. The box only reads digits, so leave out the colon and type 1330."},
      {v:2230, tol:0, why:"You added Mumbai’s offset instead of taking it away. Mumbai is ahead of UTC, so step 1 takes the hours away."}
    ]},
    {id:"t1u11-l8-x3", after:4, type:"number", q:"Kenji is in New York (UTC−5). He sends a message at 21:00 on Friday. What time is it in Singapore (UTC+8)? Give the hour on the 24-hour clock. (Think about the day too.)", answer:10, tol:0, unit:"(hour, Singapore)", why:"Step 1: New York is 5 hours behind, so add 5: 21:00 + 5 = 26:00. That is 24 or more, so take away 24: 02:00 UTC on Saturday. Step 2: Singapore is 8 hours ahead, so add 8: 02:00 + 8 = 10:00. It is 10:00 on Saturday morning in Singapore.", wrongs:[
      {v:34, tol:0, why:"21 + 5 + 8 = 34 is past 24. Take away 24: 34 − 24 = 10, on the next day."},
      {v:26, tol:0, why:"26:00 isn’t a time on the clock. Take away 24 to get 02:00 UTC on the next day, then add Singapore’s 8 hours."},
      {v:8, tol:0, why:"You went the wrong way in one step. New York is behind UTC (add 5), and Singapore is ahead of UTC (add 8)."}
    ]},
    {id:"t1u11-l3-x2", after:6, type:"number", q:"On Wednesday 28 October 2026, how many hours ahead of New York is London? (UK clocks went back on Sunday 25 October; US clocks go back on Sunday 1 November.)", answer:4, tol:0, unit:"hours", why:"After 25 October, London is back on winter time, UTC+0. New York is still on summer time until 1 November, UTC−4. So the gap is 4 hours, not the usual 5.", wrongs:[
      {v:5, tol:0, why:"5 hours is the usual gap, but this week the UK has changed its clocks and the US hasn’t yet, so the gap is 4."},
      {v:6, tol:0, why:"The gap never reaches 6 hours. In this week London is UTC+0 and New York UTC−4: a difference of 4."}
    ]},
    {id:"t1u11-l3-x3", after:7, type:"mcq", q:"Lucía receives: “Call at 3 pm CST on Thursday.” What’s the problem?", options:[
      {t:"“CST” can mean more than one time zone", ok:true, why:"It can mean US Central Standard Time or China Standard Time, among others. Abbreviations aren’t unique. A city name, a UTC time (“21:00 UTC”), or a calendar invitation avoids the confusion."},
      {t:"Nothing: everyone knows CST", why:"CST means different zones in different places, and US Central and China Standard Time are 14 hours apart."},
      {t:"Times should never include a time zone at all", why:"The opposite: when people are in different places, a time without a clear zone is the problem."},
      {t:"“3 pm” should be written “15:00”", why:"Either form is fine. The real issue is which time zone CST refers to."}
    ]},
      {id:"t1u11-l3-x8", after:7, type:"explain", q:"A weekly call is fixed at 10:00 New York time. Colleagues in London usually join at 15:00, but for a few weeks each year it is at 14:00. Explain why, and how to avoid confusion.", hint:"Do the US and the UK change their clocks on the same day?", model:"Each place’s clock is an offset from UTC, and daylight saving moves that offset by an hour twice a year. New York is UTC−5 in winter and UTC−4 in summer. London is UTC+0 and UTC+1. Most of the year the gap is five hours, so 10:00 in New York is 15:00 in London. But the US and the UK change their clocks on different Sundays. So for about four weeks a year, in March and at the end of October, the gap is only four hours and the call is at 14:00. A proper calendar invitation lets the calendar convert the time for everyone.", points:["Explains times as offsets from UTC", "Says daylight saving changes the offset", "Says the US and UK change on different dates, so the gap is briefly four hours", "Suggests letting the calendar invitation do the conversion"]}
   ],
   apply:{intro:"These tasks help you check time zones without doing sums every time.", tasks:[
     {t:"Add a world clock for the places you deal with (works on a phone, about 3 minutes)", how:["**Android:** open the **Clock** app. On a Google Clock, open the **Clock** tab and tap the globe or **+** to add a city; on a Samsung phone, open **World clock** and tap **+**. Names vary by maker.","**iPhone:** open **Clock → World Clock** and tap **+**.","**Windows 11:** open the **Clock** app, select **World clock**, then **Add a new city** (+).","Add one city you have family, friends or colleagues in, and check its time against your answer to one Your turn."]},
     {t:"Check one of your Your turn answers with a search (works on a phone, about 3 minutes)", how:["Search the web for “time in Tokyo” (or the city from a Your turn).","Compare it with your own clock. Is the difference the number of hours you used?","If not, the place may have changed its clocks for daylight saving. Look at its offset today."]},
     {t:"Show a second time zone in your calendar (needs a computer for Google and Outlook, about 5 minutes)", app:{
       ms:["On a computer: **Settings** (gear) → **Calendar → View**. Under **Time zones**, select **Add time zone**, search for a city and save.","The second zone appears beside the hours in Day and Week view."],
       google:["On a computer: **Settings** (gear) → **Settings → General → Time zone**.","Check **Show additional time zones** and choose a second zone. Optional: under **World clock**, check **Show world clock**."],
       apple:["On a Mac: **Calendar → Settings → Advanced**, and turn on **Turn on time zone support**.","On an iPhone: **Settings → Apps → Calendar → Time Zone Override** lets you view events in one chosen zone (iOS 17 and earlier: **Settings → Calendar**)."]
     }, appNote:"Thunderbird’s calendar shows events in the one time zone set in its settings. Use your phone’s world clock for other places."}
   ], proof:"A world clock with at least one other city, one Your turn answer checked with a search, and (if you have a computer) a second time zone in your calendar."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.3 “Communication and Calendar Applications”: “Challenges of Digitized Collaboration” (scheduling across time zones)"}
   ]
  },
  /* ===================== LESSON 7 (id l9) · Meetings and video calls ===================== */
  {id:"t1u11-l9", title:"Meetings and video calls", minutes:75,
   hook:{q:"A one-hour meeting has six people in it. How much working time does it use?", options:["One hour","Two hours","Six hours","It depends on the agenda"], answer:2, reveal:"**Six hours**: one hour from each of six people. This lesson helps you decide when a meeting is worth it, write an agenda, end with clear actions, run a video call people can follow, and ask before you record."},
   goals:[
     "Decide whether something needs a meeting at all",
     "Write an agenda, and end a meeting with decisions and actions",
     "Use mute, camera, screen sharing and captions in a video call, on a phone or a computer",
     "Ask for consent before recording a call or using an AI note-taker"
   ],
   learn:[
    {h:"Does this need to be a meeting?", body:[
      {lead:"A meeting uses everyone’s time at once. A one-hour meeting with six people is six hours of work."},
      "**Time for this lesson:** about 75 minutes in all: about 12 minutes of reading and about 60 minutes of practice. All three Your turns **work on a phone**.",
      "Before you send an invitation, ask what the meeting is for:",
      {table:[
        ["Need","Usually best as"],
        ["Share information nobody needs to discuss","An email or a short document"],
        ["Get comments on a draft","Comments in a shared document (Lesson 9)"],
        ["A quick question with a quick answer","A chat message (Lesson 10)"],
        ["Decide something that needs discussion","A meeting, with an agenda"],
        ["A sensitive or difficult conversation","A meeting or call, not text"],
        ["Get to know a new team","A meeting"]
      ]}
    ]},
    {h:"An agenda people can use", body:[
      "If it does need to be a meeting, write an [[agenda]]: the purpose, the topics with rough times, any decisions needed, and what to read beforehand. Put it in the invitation. It helps people decide whether they need to come, lets them prepare, and keeps the meeting on track.",
      {ex:"Title: Food bank volunteers: December schedule (30 min)\nPurpose: agree the December schedule and who leads each Saturday.\n1. Changes since November (5 min), Hana\n2. Saturday leads: volunteers needed (15 min)\n3. Holiday opening hours: decision (10 min)\nBefore the call: add your availability to the shared schedule sheet.", label:"An agenda in the invitation"},
      "Invite only people who need to be there. Others can read the notes.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Write an agenda in your notes for this meeting. A neighborhood group has 45 minutes on a video call to plan a street cleanup in January. They must choose a date, decide who brings bags and gloves, and agree how to tell the neighbors. Write a title with the length, a one-line purpose, the topics with times, and what to do before the call."
    ]},
    {h:"Answer to Your turn 1", body:[
      {ex:"Title: Street cleanup planning (45 min)\nPurpose: choose the date, the supplies and how we tell neighbors.\n1. Choose a date in January: decision (15 min)\n2. Bags and gloves: who brings what (15 min)\n3. Telling neighbors: flyer, group chat or both (15 min)\nBefore the call: check which January Saturdays you are free.", label:"A model answer"},
      "Check yours: the times add up to the length, each decision is named, and people know what to prepare. Your topics may be in a different order. That is fine."
    ]},
    {h:"End with decisions and actions", body:[
      "The last minutes of a meeting matter most. Agree two things out loud:",
      {list:[
        "**Decisions:** what the group agreed.",
        "**Actions:** who does what, by when. An [[action-item]] has three parts: a person, a task and a date. “Someone should print flyers” is not an action. “Kenji prints 50 flyers by Friday 8 January” is."
      ]},
      "Then send short notes: a few lines with the decisions and actions. Send them by email, or keep them in a shared document everyone can find (Lesson 10 helps you choose).",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Here is what happened in the cleanup meeting. Write the notes: the decisions, then the actions, each with a person, a task and a date.",
      {ex:"They chose Saturday 16 January, 10:00–12:00. Ana said she would ask the city office for 40 bags by 9 January. Sione offered to bring gloves. They agreed to use both a flyer and the group chat. Fatima will make the flyer by 6 January, and Kenji will post it in the chat.", label:"What happened"}
    ]},
    {h:"Answer to Your turn 2", body:[
      {ex:"Street cleanup: notes\n\nDecisions\n· Cleanup on Saturday 16 January, 10:00–12:00.\n· We tell neighbors with a flyer and in the group chat.\n\nActions\n· Ana: ask the city office for 40 bags, by 9 January.\n· Sione: bring gloves, by 16 January.\n· Fatima: make the flyer, by 6 January.\n· Kenji: post the flyer in the group chat, after 6 January.", label:"A model answer"},
      "Notice that Sione and Kenji had no date in the meeting. A good note-taker adds a sensible one, or asks. Every action needs a person, a task and a date."
    ]},
    {h:"Video calls on a phone and a computer", body:[
      "A [[video-call]] works best when everyone knows a few controls. Find them before the call starts, and test your microphone and camera in the app’s preview. If something doesn’t work, Unit 7 has a checklist: {{audio-video-calls}}.",
      "On a **phone**, the controls are buttons on the screen, usually along the bottom. They may hide after a few seconds: tap the screen to show them again. Less common ones, such as captions, are often under **More** (**⋯**). The first time you join, the app asks for permission to use the microphone and camera. Choose **Allow**, or nobody will hear you.",
      {list:[
        "**[[mute|Mute]]** (a microphone icon) when you’re not speaking, especially in larger calls. Unmute before you talk.",
        "**Camera** (a camera icon). Some teams expect cameras on; in big presentations the organizer may ask you to turn them off. It’s fine to say if you need yours off for a while.",
        "**[[screen-share|Share]]** your screen. On a computer, share one window, not your whole screen, so other windows and notifications stay private. Close private tabs and turn on Do Not Disturb first. On a phone, sharing often shows your whole screen, including notifications, so silence them before you start.",
        "**[[captions|Captions]]** (often **CC**): live text of what people say. Captions help people who are Deaf or hard of hearing, people listening in a second language, and anyone on a bad connection.",
        "**Raise hand** and the **chat** help people take turns in larger calls. On audio only, say your name before you speak."
      ]},
      "On a **computer**, keyboard shortcuts are faster. The table below shows the main ones.",
      {table:[
        ["Control","Zoom (Windows · Mac)","Teams (Windows)","Google Meet (Windows · Mac)"],
        ["Mute or unmute","Alt+A · Cmd+Shift+A","Ctrl+Shift+M","Ctrl+D · Cmd+D"],
        ["Camera on or off","Alt+V · Cmd+Shift+V","Ctrl+Shift+O","Ctrl+E · Cmd+E"],
        ["Captions","CC button","More → captions","C"]
      ]},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Open the video app you use most (Google Meet, Zoom, Microsoft Teams or another) and start a meeting with only yourself. Find four controls: mute, camera, captions and share. Turn captions on, say a sentence, and see whether it appears. Write in your notes where each control was. Then leave the meeting.",
      {list:[
        "**Google Meet app** (free with a Google account, the same account as Gmail): tap **New** → **Start an instant meeting**.",
        "**Zoom app:** tap **New Meeting** → **Start a Meeting**.",
        "**Microsoft Teams app:** look for **Meet now** (often in the **Calendar** tab, under a camera icon).",
        "Menu names change between app versions. If you can’t find these words, look for a **+** or a camera icon, or search the app’s help for “start a meeting”.",
        "**No video app or account?** Install Google Meet if you already have a Google account. If you don’t want to, skip the hands-on part, read the answer, and find the four controls the next time you join a real call."
      ]}
    ]},
    {h:"Answer to Your turn 3", body:[
      "Every app places them a little differently, and apps change their design often. A typical phone layout: mute and camera at the bottom; captions under **More** (**⋯**) or as a **CC** button; share under **More** or as a separate button.",
      "If your sentence didn’t appear as captions, check that the app has permission to use the microphone (in your phone’s **Settings → Apps**), and that the caption language matches the language you spoke. Some apps offer captions only for some languages or account types."
    ]},
    {h:"Recording needs consent", body:[
      "Recording a call, or letting an [[ai-note-taker]] write down what people say, captures everyone’s voice, face and words. An AI note-taker is a tool that joins a call, records it and writes a summary or a full transcript. A transcript is a recording in written form.",
      "OpenStax’s *Workplace Software and Skills* advises that in most business settings you should not record without the clear approval of everyone involved. Laws on recording conversations differ between countries, and even inside them. Workplaces also have their own policies. So [[recording-consent]] means asking, and getting a yes, before anything starts.",
      {ol:[
        "**Ask before you start**, ideally in the invitation (“I’d like to record this for people who can’t attend”).",
        "**Say what happens to it:** where it’s stored, who can see it, and when it will be deleted.",
        "**Give people a real choice.** They can turn off their camera, leave for that part, or ask for it not to be recorded.",
        "**Check your organization’s rules** before you record anyone from outside it."
      ]},
      "Most video apps show a notice or play a message when recording starts. That notice tells people after it has started. It is not the same as asking first.",
      {h:"Common misconceptions"},
      {list:[
        "**“If the app shows a recording banner, I don’t need to ask.”** Ask first; the banner only tells people afterward.",
        "**“More people in the meeting is more inclusive.”** Inviting people who don’t need to be there wastes their time. Share notes instead.",
        "**“Captions are only for people who can’t hear.”** They help anyone with a noisy room, a weak connection or a second language."
      ]}
    ]}
   ],
   try:[
    {id:"t1u11-l3-x4", after:0, type:"sort", q:"Does each of these need a meeting, or would something else work better?", buckets:["Meeting","Email, chat or document"], items:[
      {t:"Telling 20 volunteers the hall’s new opening hours", b:1, why:"Information with nothing to discuss: one clear email (or a channel post) reaches everyone without taking an hour of their time."},
      {t:"Deciding, with three people who disagree, how to split a smaller budget", b:0, why:"A decision with real disagreement benefits from live discussion."},
      {t:"Collecting comments from five reviewers on a draft policy", b:1, why:"Comments in a shared document let each reviewer respond when they can, and keep the feedback next to the text."},
      {t:"Letting a colleague know you’ll be ten minutes late", b:1, why:"A quick chat message or text does the job."},
      {t:"Giving a team member difficult feedback about missed shifts", b:0, why:"Sensitive conversations go better face to face or on a call, where tone and questions can be handled kindly."},
      {t:"Welcoming three new members to the team", b:0, why:"Building relationships is one of the good reasons to meet."}
    ]},
    {id:"t1u11-l3-x5", after:4, type:"order", q:"Put Amara’s steps for a useful one-hour planning meeting in order.", items:[
      {t:"Decide the meeting is needed: there’s a decision to discuss", why:"First check a meeting is the right tool; information-only updates don’t need one."},
      {t:"Send an invitation with the agenda and what to read beforehand", why:"The agenda lets people prepare and decide whether they need to attend."},
      {t:"Start on time and confirm the purpose", why:"Repeating the purpose keeps the discussion focused."},
      {t:"Work through the agenda and agree decisions", why:"The middle of the meeting is for the discussion and decisions the agenda planned."},
      {t:"Agree actions: who does what by when", why:"Decisions without a person and a date tend not to happen."},
      {t:"Share short notes with decisions and actions afterward", why:"Notes inform people who couldn’t attend and are a record to check later."}
    ]},
    {id:"t1u11-l3-x6", after:6, type:"mcq", q:"Kenji is about to share his screen in a call with a client, from his laptop. Which is the best preparation?", options:[
      {t:"Share only the window he needs, close private tabs and turn on Do Not Disturb", ok:true, why:"Sharing one window limits what’s visible, and Do Not Disturb stops private notifications appearing in front of the client."},
      {t:"Share his whole screen so he can switch between apps quickly", why:"Possible, but everything on screen, including notifications and other windows, becomes visible. Share a window when you can."},
      {t:"Turn his camera off so the client can’t see his screen", why:"The camera and screen sharing are separate; turning the camera off doesn’t hide the shared screen."},
      {t:"Mute himself while presenting", why:"He needs to speak while presenting. Muting is for when you’re not talking."}
    ]},
    {id:"t1u11-l3-x7", after:7, type:"mcq", q:"Megumi is on a school parents’ committee. She wants to record a committee call for members who can’t attend. What should she do?", options:[
      {t:"Ask everyone first, and offer an alternative if anyone objects", ok:true, why:"She should ask before the call and explain where the recording will be kept and for how long. Consent comes before recording, and people need a real choice. This also respects laws and policies that differ between places."},
      {t:"Just start recording; the app shows a notice", why:"The notice tells people after the recording has started. Asking first is what makes it consent."},
      {t:"Record secretly so people behave naturally", why:"Secret recording breaks trust and can be illegal in many places."},
      {t:"Record it, then delete the parts where people object afterward", why:"People should be able to say no before they are recorded, not after."}
    ]}
   ],
   apply:{intro:"Practice with your real tools before your next real meeting.", tasks:[
     {t:"Turn on captions in a test call (works on a phone, about 5 minutes)", how:["If you didn’t finish Your turn 3, start a meeting with only yourself in your video app (the steps for Google Meet, Zoom and Teams are in Your turn 3). If you have no video app, do this task the next time you join a real call.","Find **Captions** or **CC** (on a phone often under **More**, **⋯**). Turn them on and check the caption language.","Say two sentences, including a name. Look at how well the captions handled the name: names and special words are where captions most often make mistakes."]},
     {t:"Share a single window (needs a computer, about 5 minutes)", how:["In a meeting with only yourself, select **Share** (or **Present now** in Google Meet).","Choose one window or one browser tab, not the entire screen.","Notice what the app shows to others. Stop sharing when you’re done."]},
     {t:"Write an agenda for your next real meeting (works on a phone, about 10 minutes)", write:"Title (topic + length): …\nPurpose (one sentence): …\nTopics with rough times and who leads: …\nDecisions needed: …\nRead before the meeting: …", how:["Pick a real meeting you’ll run or attend, or one you’d like to suggest.","Fill in the lines below.","If you’re the organizer, paste the agenda into the invitation."]}
   ], proof:"You know where mute, camera, captions and share are in your video app, and you have tried captions. You have a written agenda with a purpose, timings and decisions."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.6 “Collaboration”: “Collaborative Meetings”, “Professional Meeting Etiquette” and “Ethical Considerations for Recording”"}
   ]
  },
  /* ===================== LESSON 8 (id l4) · One shared copy: roles and links ===================== */
  {id:"t1u11-l4", title:"One shared copy: roles and links", minutes:75,
   hook:{q:"Mei emails a draft plan to three people and asks for changes. What is she most likely to have by Friday?", options:["One updated plan","Four different versions to combine by hand","A plan nobody has opened","A locked file"], answer:1, reveal:"**Four versions.** Each attachment is a separate copy, and the copies drift apart. This lesson shows how one shared copy in the cloud avoids that, how to give each person the right access, and how to name shared files so everyone understands them."},
   apps:{ms:"Word + OneDrive", google:"Google Docs + Drive", libre:"LibreOffice Writer", apple:"Pages + iCloud"},
   goals:[
     "Explain why one shared copy beats emailed attachments for work in progress",
     "Give each person the lowest role that does the job",
     "Choose a safe link setting, and check who has access to a file",
     "Name shared files so everyone understands them"
   ],
   learn:[
    {h:"One shared copy, not five attachments", body:[
      {lead:"Mei emails a draft plan to three people. By Friday she has four versions, with different changes, and an afternoon of combining them ahead."},
      "**Time for this lesson:** about 75 minutes in all: about 12 minutes of reading and about 60 minutes of practice. All three Your turns **work on a phone**, using the free Google Docs or Microsoft Word app.",
      "When a file is emailed as an attachment, each person gets their own copy. Their changes happen in separate copies that drift apart. Someone has to combine them by hand, hoping nothing is lost. Names like `plan_v3_Kenji-edits_FINAL2.docx` are the sign.",
      "A [[cloud-editor]] works differently. It is an app that edits a file stored online, such as Google Docs, Sheets and Slides; Word, Excel and PowerPoint with OneDrive; or Pages, Numbers and Keynote with iCloud. There is **one copy** of the file. Everyone opens the same copy, sees each other’s changes within seconds, and the app keeps a history of every version.",
      {fig:'<svg viewBox="0 0 340 402"><defs><marker id="m114" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="22" text-anchor="middle">Emailed attachments</text><rect class="d-panel" x="95" y="32" width="150" height="34" rx="8" stroke-width="2"/><text class="s" x="170" y="54" text-anchor="middle">Mei’s plan.docx</text><path class="d-ink" d="M140,67 L62,92" stroke-width="2" marker-end="url(#m114)"/><path class="d-ink" d="M170,67 L170,92" stroke-width="2" marker-end="url(#m114)"/><path class="d-ink" d="M200,67 L278,92" stroke-width="2" marker-end="url(#m114)"/><rect class="d-gold" x="10" y="94" width="100" height="40" rx="8" stroke-width="2"/><text class="s" x="60" y="118" text-anchor="middle">Kenji’s copy</text><rect class="d-gold" x="120" y="94" width="100" height="40" rx="8" stroke-width="2"/><text class="s" x="170" y="118" text-anchor="middle">Ana’s copy</text><rect class="d-gold" x="230" y="94" width="100" height="40" rx="8" stroke-width="2"/><text class="s" x="280" y="118" text-anchor="middle">Tomás’s copy</text><path class="d-ink" d="M62,135 L140,160" stroke-width="2" marker-end="url(#m114)"/><path class="d-ink" d="M170,135 L170,160" stroke-width="2" marker-end="url(#m114)"/><path class="d-ink" d="M278,135 L200,160" stroke-width="2" marker-end="url(#m114)"/><rect class="d-rose" x="45" y="162" width="250" height="40" rx="8" stroke-width="2"/><text class="s" x="170" y="186" text-anchor="middle">Mei combines 4 versions by hand</text><text x="170" y="240" text-anchor="middle">One shared copy</text><rect class="d-lup" x="10" y="252" width="100" height="36" rx="8" stroke-width="2"/><text class="s" x="60" y="275" text-anchor="middle">Kenji</text><rect class="d-lup" x="120" y="252" width="100" height="36" rx="8" stroke-width="2"/><text class="s" x="170" y="275" text-anchor="middle">Ana</text><rect class="d-lup" x="230" y="252" width="100" height="36" rx="8" stroke-width="2"/><text class="s" x="280" y="275" text-anchor="middle">Tomás</text><path class="d-ink" d="M60,289 L130,318" stroke-width="2" marker-end="url(#m114)" marker-start="url(#m114)"/><path class="d-ink" d="M170,289 L170,318" stroke-width="2" marker-end="url(#m114)" marker-start="url(#m114)"/><path class="d-ink" d="M280,289 L210,318" stroke-width="2" marker-end="url(#m114)" marker-start="url(#m114)"/><rect class="d-sage" x="45" y="320" width="250" height="72" rx="8" stroke-width="2"/><text x="170" y="343" text-anchor="middle">Plan (in the cloud)</text><text class="s" x="170" y="362" text-anchor="middle">one copy, everyone edits it</text><text class="s" x="170" y="380" text-anchor="middle">every version kept in history</text></svg>', alt:"Top: emailed attachments. Mei’s plan.docx is sent to Kenji, Ana and Tomás, making three separate copies; arrows bring them back to a box saying Mei combines 4 versions by hand. Bottom: one shared copy. Kenji, Ana and Tomás each have two-way arrows to a single Plan in the cloud: one copy, everyone edits it, every version kept in history.", cap:"Attachments multiply copies. A share link points everyone at the same one."},
      "Attachments still have their place: a final PDF for a client, a signed form, a file for someone who can’t use your cloud service (Lesson 2). For anything still being worked on, share the file instead."
    ]},
    {h:"Who can do what: roles", body:[
      "When you share, you decide two things: **who** can open the file, and **what** each person can do. What a person can do is their **role**. Unit 2 explains the settings in detail ({{sharing-permissions}}). The roles have different names in each app but the same idea:",
      {table:[
        ["App","Read only","Comment or suggest","Change anything"],
        ["Google Docs, Sheets, Slides","Viewer","Commenter","Editor"],
        ["Word, Excel, PowerPoint (OneDrive)","Can view","Can review (Word; may be work or school accounts only)","Can edit"],
        ["Pages, Numbers, Keynote (iCloud)","View only","No separate role","Can make changes"]
      ]},
      "Choose the **lowest role that does the job**. A reviewer who should only comment doesn’t need Editor. Someone who only needs to read the final version needs Viewer. Sometimes the lowest role is **no access**: someone outside your group who only wants to see the finished result doesn’t need your working document. Send them a PDF of the final version instead.",
      "LibreOffice Writer has no sharing of its own. To work together on a Writer file, save it in a folder that a cloud service keeps in step with the internet (OneDrive, Google Drive or iCloud Drive) and share it from that service. Only one person should edit the file at a time. Or send a copy and ask reviewers to record their changes (Lesson 9).",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "In the Google Docs app (or the Word app), create a new document called “Test: sharing”. Type one sentence in it. Then open the share screen: in Google Docs, tap the **Share** icon (a person with a +) at the top, or **⋮ → Share & export → Share**; in Word, tap the **Share** icon. Find the list of roles, and write down the names your app uses. Don’t add anyone yet."
    ]},
    {h:"Answer to Your turn 1", body:[
      "In Google Docs you should have seen **Viewer**, **Commenter** and **Editor** next to the place where you type a name. In the Word app you may see **Can edit** and **Can view** (and, on some work or school accounts, **Can review**).",
      "If you couldn’t find the Share icon, look in the **⋮** or **⋯** menu. The document only exists in the cloud if you are signed in to a Google or Microsoft account: a file saved only on the phone can’t be shared this way."
    ]},
    {h:"Link settings: who can open it", body:[
      "Besides the named people, every shared file has a link setting. Google calls it [[general-access|General access]]. It has two main choices:",
      {list:[
        "**Restricted:** only the people you added by name can open the file, after signing in.",
        "**Anyone with the link:** anyone who gets the link can open it, even if you never meant them to. Links get forwarded."
      ]},
      "OneDrive and iCloud have the same idea with other names (“Specific people” or “Only invited people” versus “Anyone”). For anything private, use the Restricted (or “specific people”) setting.",
      "Two more things to know. In Google Drive, editors can reshare the file by default, so an Editor can add new people. And every editor can usually open the file’s version history, where deleted text, earlier figures and old comments may still be visible. Before you share a file outside your group, check what is in it. A fresh copy or a PDF may be safer.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Pick one real file you have shared with someone (or your test document). Open its access screen: in the Google Drive app, tap **⋮** next to the file → **Share** or **Manage access**; in the OneDrive app, tap **⋯ → Manage access** (names vary by version). Write down three things: who has access, each person’s role, and the link setting."
    ]},
    {h:"Answer to Your turn 2", body:[
      "A typical result: “Me (Owner), Kenji (Editor), Ana (Viewer). General access: Restricted.”",
      {table:[
        ["What you found","What it means"],
        ["Restricted","Only the named people can open it. Good for most files"],
        ["Anyone with the link","Fine for a public flyer. For anything private, change it to Restricted"],
        ["Someone who no longer needs it","Remove them, or lower their role"],
        ["Many Editors","Check each one needs to change the text. Commenter or Viewer may be enough"]
      ]}
    ]},
    {h:"Names and places everyone understands", body:[
      "In a shared folder, everyone reads the file names. They need to make sense to people who weren’t there when the file was made. Unit 2’s {{file-naming}} entry gives the full recipe. For shared work, three habits matter most:",
      {list:[
        "**Describe the content, not the status.** `2026-11_garden-budget.xlsx` will stay true; `budget_FINAL_final2.xlsx` won’t. Version history does the job that “v2” and “final” try to do.",
        "**Don’t add your name to make your own copy.** `plan_Kenji-edits.docx` creates exactly the mess you’re trying to avoid. Edit the shared copy with suggestions turned on instead (Lesson 9).",
        "**Agree where files go.** A short list of folders everyone uses (for example `01_admin`, `02_working`, `03_final`) and a one-page “read me” note save hours of searching."
      ]},
      {ex:"Before: Document (3).docx · minutes new.docx · Copy of schedule FINAL.xlsx\nAfter: 2026-11-04_committee-minutes.docx · 2026-12_volunteer-schedule.xlsx", label:"Renaming files in a shared folder", mono:true},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Write better names for these four files in a choir’s shared folder. Start each with a date (year first) where a date helps.",
      {ol:[
        "`scan0001.pdf`: the signed hall contract for 2027.",
        "`concert stuff FINAL.docx`: the program for the concert on 12 December 2026.",
        "`Copy of Copy of members.xlsx`: the current member list.",
        "`budget_Ana-edits.xlsx`: Ana’s changes to the 2027 budget."
      ]}
    ]},
    {h:"Answer to Your turn 3", body:[
      {table:[
        ["Old name","A model new name"],
        ["`scan0001.pdf`","`2027_hall-contract-signed.pdf`"],
        ["`concert stuff FINAL.docx`","`2026-12-12_concert-program.docx`"],
        ["`Copy of Copy of members.xlsx`","`choir-members.xlsx` (the current list needs no date, because version history keeps old ones)"],
        ["`budget_Ana-edits.xlsx`","No new name: Ana’s changes belong in `2027_budget.xlsx` as suggestions, not in her own copy"]
      ]},
      "Your names can differ. Check that each one says what the file is, that dates start with the year, and that no name contains “final”, “copy” or a person’s edits."
    ]},
    {h:"When a project ends", body:[
      "Sharing is easy to start and easy to forget. When a project ends:",
      {list:[
        "**Remove people** who no longer need access.",
        "**Switch “Anyone with the link” back to Restricted.**",
        "**Move the final version** to where your group keeps finished work, and tell people where it is."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“Editors can only change the text.”** In many services they can also reshare the file, unless the owner turns that off.",
        "**“A link is private because I only sent it to one person.”** With “Anyone with the link”, it works for whoever they forward it to.",
        "**“Adding the date and ‘v2’ to attachments solves the version problem.”** Better names help you tell copies apart, but you still have several copies to combine."
      ]}
    ]}
   ],
   try:[
    {id:"t1u11-l4-x2", after:0, type:"mcq", q:"Kenji’s team emailed a report back and forth and now has `report_v4_Ana.docx`, `report_v4_Tomas.docx` and `report_v5.docx`, all different. What would have prevented this?", options:[
      {t:"One shared cloud copy, with suggestions or comments", ok:true, why:"With one copy in the cloud, shared with the team, there is nothing to combine: everyone edits the same file and the history records who changed what."},
      {t:"Stricter file names, such as adding the date to each attachment", why:"Better names help people tell copies apart, but there would still be several copies to combine. The cause is the separate copies."},
      {t:"Sending the attachment as a PDF", why:"A PDF stops people editing easily; it doesn’t give them one place to edit together."},
      {t:"Asking only one person to reply", why:"That avoids the problem by leaving people out, not by giving them a better way to work together."}
    ]},
    {id:"t1u11-l4-x1", after:2, type:"match", q:"Match each person with the role they should get on a Google Doc of a grant application.", pairs:[
      ["Fatima, who is co-writing the application with you","Editor","She needs to change the text directly, so Editor is the lowest role that works."],
      ["A board member who should give feedback but not change wording","Commenter","Commenter lets her add comments and suggestions that you accept or reject."],
      ["A volunteer who wants to follow the draft as it develops, without commenting","Viewer","Reading the live document doesn’t need any more access than Viewer."],
      ["Someone from another charity who asked “can I see an example?”","No access: send a PDF of the final version","They don’t need access to your working document. A PDF of the final version shares only what you choose."]
    ]},
    {id:"t1u11-l4-x6", after:4, type:"spot", q:"Amara is sharing a spreadsheet of volunteers’ names, phone numbers and addresses with two coordinators who update the list. Tap the settings that are wrong for this file.", ask:"wrong for this file", parts:[
      "Share with: ",{t:"Kenji (Editor), Lucía (Editor)", flag:false, why:"Both coordinators keep the list up to date, so Editor fits, and they’re named people."},
      "\nGeneral access: ",{t:"Anyone with the link", flag:true, why:"Personal phone numbers and addresses should never be open to anyone the link reaches. Use Restricted, so only named people can open it."},
      "\nRole for link: ",{t:"Editor", flag:true, why:"Anyone with the link could also change or delete the data. With Restricted access this setting disappears."},
      "\nNotify people: ",{t:"On, with a message explaining what the file is", flag:false, why:"A short message tells Kenji and Lucía what they’ve been given and why."},
      "\nFile name: ",{t:"2026-11_volunteer-contacts.xlsx", flag:false, why:"A clear, dated name."}
    ]},
    {id:"t1u11-l4-x3", after:6, type:"sort", q:"Sort these names for files in a shared folder.", buckets:["Clear to everyone","Causes confusion"], items:[
      {t:"`2026-11-04_committee-minutes.docx`", b:0, why:"Date first, year first, then what it is. Anyone can tell what it is, and it sorts by date."},
      {t:"`minutes FINAL (2).docx`", b:1, why:"“FINAL” and “(2)” are statuses that quickly become untrue, and there’s no date or group name."},
      {t:"`plan_Kenji-edits.docx`", b:1, why:"A personal copy of the shared plan: it creates the version mess shared editing avoids. Use suggestions instead."},
      {t:"`2026-12_volunteer-schedule.xlsx`", b:0, why:"Says what it is and which month, without a status word."},
      {t:"`Document (3).docx`", b:1, why:"The default name tells nobody anything."},
      {t:"`2026_grant-application_city-arts-fund.docx`", b:0, why:"Year, topic and funder: clear without opening it."}
    ]},
      {id:"t1u11-l4-x8", after:7, type:"explain", q:"Explain why, for a plan that is still being worked on, sharing one cloud copy is better than emailing it as an attachment.", size:"2–3 sentences", hint:"Think of Mei, who emailed a draft to three people and ended up with four versions.", model:"An attachment gives every person their own copy. Their changes happen in separate copies that drift apart, and someone has to combine them by hand, hoping nothing is lost; names like `plan_v3_Kenji-edits_FINAL2.docx` are the sign. With a share link, everyone opens the same single copy in the cloud, sees each other’s changes within seconds, and the app keeps a history of every version. Attachments still suit finished things, such as a final PDF.", points:["Says attachments create separate copies that drift apart", "Says someone must combine the copies by hand", "Says a shared link means everyone works on one copy", "Mentions seeing changes quickly or version history"]}
   ],
   apply:{intro:"Use a test document with nothing private in it. Word is free with a Microsoft account, Google Docs with a Google account, and Pages on Apple devices. Choose your app with the buttons below.", tasks:[
     {t:"Share a document with one person for comments only (works on a phone, about 8 minutes; needs a second address or a friend who agrees)", app:{
       ms:["**Word app or Word for the web:** open the document and tap **Share**.","Type the person’s email address. Open the permission choice and choose **Can review** if it’s offered (Microsoft documents it for work or school accounts, so a personal account may not show it). Otherwise choose **Can view**, or **Can edit** and ask them to turn on track changes before they change anything.","Add a short message and send. To check or remove access later, use **Manage access**."],
       google:["**Google Docs app:** open the document and tap **Share** (the person with a +). On a computer, select **Share** at the top right.","First check the link setting. On a computer it is under **General access**; in the app, look under **Manage access** or **General access**. It should say **Restricted**.","Then type the person’s email, set their role to **Commenter**, add a message and tap **Send**."],
       libre:["LibreOffice Writer has no built-in sharing. Save the file in a folder synced by OneDrive, Google Drive or iCloud Drive, and share it from that service’s app or website.","Or send a copy and ask the reviewer to turn on **Edit → Track Changes → Record** before editing."],
       apple:["First make sure the document is stored in **iCloud Drive** and you are signed in with your Apple Account. Pages can only share files stored there.","**Pages on iPhone or Mac:** tap or click the **Collaborate** or **Share** button, choose **Collaborate**, then open the sharing options.","Under who can access, choose **Only invited people**. Under permission, choose **View only** or **Can make changes** (Pages has no comment-only role). Send the invitation by Mail or Messages."]
     }},
     {t:"Check who has access to one real file (works on a phone, about 5 minutes)", how:["Pick a file that matters: a schedule, a member list, a budget.","Open its access screen in the Google Drive, OneDrive or Files app (see Your turn 2).","Remove anyone who no longer needs it, lower any role that is higher than needed, and change “Anyone with the link” to Restricted if the file is private."]},
     {t:"Rename one messy file in a shared folder (works on a phone, about 3 minutes)", how:["In the Drive or OneDrive app, tap **⋮** or **⋯** next to a file and choose **Rename**.","Use the recipe from Your turn 3: year first where a date helps, then what it is, with no “final” or “copy”.","If other people use the folder, tell them about the new name in one line."]}
   ], proof:"A test document shared for comments only (or a plan for sharing a LibreOffice file), one real file whose access you checked, and one shared file with a clear name."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.6 “Collaboration”: “Collaborative Work”, “File Sharing and Transferring” and “Sharing a Document”", note:"The book’s sharing screenshots are from 2023. Google’s Share screen now shows General access (Restricted or Anyone with the link) below the people list."}
   ]
  },
  /* ===================== LESSON 9 (id l10) · Editing together ===================== */
  {id:"t1u11-l10", title:"Editing together: suggestions, history and owners", minutes:80,
   hook:{q:"You delete an awkward old figure from a shared document, then give a new colleague Editor access. Could they still find the old figure?", options:["No: deleted text is gone for good","Yes, possibly, through the document’s version history","Only if they ask the cloud company for it","Only if you had printed the document"], answer:1, reveal:"**Yes, possibly.** Cloud editors keep a history of versions, and editors can often look back through it. That same history is also your safety net. This lesson covers comments, suggestions, version history and who owns a shared file."},
   apps:{ms:"Word + OneDrive", google:"Google Docs + Drive", libre:"LibreOffice Writer", apple:"Pages + iCloud"},
   goals:[
     "Use comments, @mentions and suggestions to edit someone else’s text politely",
     "Use version history to see changes and get back lost text",
     "Find out who owns a file, and plan for what happens when someone leaves"
   ],
   learn:[
    {h:"Comments and @mentions", body:[
      {lead:"Editing together works best when people can see what others changed, and talk about it next to the text."},
      "**Time for this lesson:** about 80 minutes in all: about 15 minutes of reading and about 65 minutes of practice. Your turns 1 and 3 **work on a phone**. Your turn 2 **needs a computer** (the phone apps show little or no version history). Unit 8 covers these tools in more depth: {{track-changes-comments}}.",
      "A [[comment]] is a note attached to a piece of text: “Is this the right date?” To add one on a phone, select the text and tap **Comment** (Google Docs: the **+ comment** icon or **⋮ → Add comment**).",
      "In Google Docs and Word, you can type **@** and a person’s name or email in a comment. This [[mention|@mention]] sends them a notification. Google Docs can also assign the comment to that person as a task.",
      "When the point is dealt with, [[resolve-comment|resolve]] the comment instead of deleting it. Resolving hides it from the page but keeps it in the comment history, so you can see later what was decided."
    ]},
    {h:"Suggestions instead of overwriting", body:[
      "A **suggestion** is a proposed edit that appears in color, without replacing the text yet. Someone with edit access (often the author) then accepts it, so it becomes part of the text, or rejects it. Google Docs calls this [[suggesting-mode|Suggesting mode]]: anyone with comment or edit access can suggest. Word and LibreOffice Writer call it [[track-changes|Track Changes]], and so does Pages.",
      "Use suggestions whenever you change someone else’s text, especially wording that matters, such as a policy, a letter or a job ad. The author sees exactly what you propose and can accept it with one tap.",
      {ex:"Hana shares the draft newsletter with Dmitri as a Commenter. Dmitri switches to Suggesting, rewrites one sentence and adds a comment: “Shorter? @hana”.\nHana gets a notification. She sees the change in color, accepts it, replies “Thanks!” and resolves the comment. Nothing was emailed, and the document history shows who did what.", label:"Worked example: suggest, accept, resolve"},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open your “Test: sharing” document from Lesson 8 (or any document of your own). Turn on suggestions: in the Google Docs app, tap **⋮** and turn on **Suggest changes**; in the Word app, open the **Review** tab (on a phone, tap the **✎** or **A** icon first to show the tabs) and turn on **Track Changes**. Change one word. Add a comment on that word: “Is this better?”. Then turn suggestions off, and accept your own change (tap the suggestion and choose **✓** or **Accept**). Resolve the comment."
    ]},
    {h:"Answer to Your turn 1", body:[
      "While suggestions were on, your change appeared in color (often with the old word crossed out) and your name next to it. After you accepted it, the new word became normal text. The resolved comment disappeared from the page.",
      "If your change went straight into the text, suggestions weren’t on yet. Undo, turn them on, and try again. If you can’t see the **Suggest changes** option, check that you are signed in and that the file is stored in Google Drive or OneDrive, not only on the phone."
    ]},
    {h:"Version history: your safety net", body:[
      "Cloud editors save automatically, so every few minutes of work becomes a version you can go back to. Unit 2’s {{version-history}} entry explains how long versions are kept. In shared work, [[version-history]] answers three questions:",
      {list:[
        "**Who changed what, and when?** Most editors highlight each person’s changes in the history view.",
        "**Can we get back what was there before?** You can view an old version and copy text from it, or **restore** it: make that old version the current one again.",
        "**Which version did we send?** In Google Docs, Sheets and Slides you can **name** a version, for example “sent to funder 2026-11-30”. That is cleaner than saving a copy called “final”."
      ]},
      {warn:"Restoring an old version replaces the current one for everyone (the current one stays in the history). Before restoring, tell your collaborators. Or copy just the text you need from the old version, which keeps everyone’s good changes made since."},
      {h:"Your turn 2 · needs a computer · about 8 minutes"},
      "If you are on a phone only today, skip to the next section and come back later. On a computer, open your test document in a browser. In Google Docs choose **File → Version history → See version history**; in Word for the web, **File → Info → Version history**. Find the version from before your Your turn 1 change. Then name the current version (Google Docs: **File → Version history → Name current version**) “practice done”."
    ]},
    {h:"Answer to Your turn 2", body:[
      "You should have seen a list of versions with times and names, and the older version without your change. In Google Docs, your named version “practice done” now appears at the top of the list, and you can show only named versions.",
      "You didn’t restore anything, so nobody’s work changed. That is the safe way to look around."
    ]},
    {h:"Who owns the file?", body:[
      "Every cloud file has a [[file-owner]]: usually the person who created it, in their account. The owner can delete the file and decide who has access. In many services, the file also uses the owner’s storage. That matters most when people leave.",
      {table:[
        ["Situation","What happens"],
        ["Personal Google account","The owner can [[transfer-ownership|transfer ownership]] only to someone the file is already shared with, who must accept. A personal account can’t transfer a file to a work or school account."],
        ["Work or school Google account","Ownership can be moved inside the organization. When someone leaves, an administrator (the person who manages the accounts) can transfer their files before deleting the account."],
        ["Microsoft 365 work or school (OneDrive)","When a user’s account is deleted, their manager gets access to their files for a set time (30 days unless the organization changes it). Then the files are deleted, and shared links stop working."],
        ["Shared drives (Google) and team sites (Microsoft Teams, SharePoint)","Files belong to the organization or team, not one person, so they stay when someone leaves."]
      ]},
      "That last row is the safest home for group files. A [[shared-drive]] is storage that belongs to a team or organization, not one person.",
      {ex:"A neighborhood group keeps its member list, accounts and grant forms in the treasurer’s personal Google Drive. The treasurer moves away. Months later, she closes the account. The files, and every link to them, disappear.\n\nBetter: before handing over, the treasurer transfers ownership of each file to the new treasurer, who accepts. Or the group keeps its files in an account or shared drive that belongs to the group, with at least two people able to manage it.", label:"Worked example: when the owner leaves"},
      "So for anything a group depends on, ask early: **whose account is this in, and what happens if they leave?** Work files belong in your organization’s shared spaces, not a personal account.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "List two or three files your household, team or group depends on. For each one, find the owner. In the Google Drive app, tap **⋮** next to the file → **Details** (on some versions **Details & activity**) and look for **Owner**. In OneDrive, a file is always stored in its owner’s account. If the file is in your own **Files** list, you own it. If someone shared it with you, tap **Shared** at the bottom of the OneDrive app. Each file there shows who shared it, and that is usually the owner. Names vary by version. If you can’t see a name, tap **⋯ → Details** or **Manage access** and look for the owner. Write a line for each: file, owner, what happens if they leave, and one safer step."
    ]},
    {h:"Answer to Your turn 3", body:[
      {table:[
        ["File","Owner","If they leave","Safer step"],
        ["Club member list","Kenji (personal account)","File and links could disappear","Transfer ownership to the new secretary, or move it to a shared drive"],
        ["Family budget","Me","My family loses access if I close the account","Share it with a second adult as Editor"],
        ["Volunteer schedule","Food bank’s shared drive","Stays with the group","Nothing needed"]
      ]},
      "This is an example. Your files and owners will differ. If a file is in your own account and others depend on it, the safer step is usually a second manager or a shared space."
    ]},
    {h:"Editing together politely", body:[
      "Editing at the same time can feel like several people writing on one whiteboard. A few shared habits keep it calm:",
      {list:[
        "**Look for other people’s cursors** before you rearrange a section someone is typing in.",
        "**Suggest, don’t overwrite**, when it’s someone else’s text, and don’t delete other people’s comments.",
        "**Say what you changed** for big edits, in a comment or a short message: “I reorganized section 3 and moved the budget to the end.”",
        "**Keep one copy.** If you must work offline, tell the others."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“Version history is a backup.”** It is kept in the same account as the file. If the account or file is deleted, it goes too. Keep real backups (Unit 2: {{backup}}).",
        "**“Only the owner can accept suggestions.”** Anyone with edit access can accept or reject them.",
        "**“If I made the file at work, it’s mine.”** Files in a work account usually belong to the organization and can be moved or deleted when you leave."
      ]}
    ]}
   ],
   try:[
    {id:"t1u11-l10-x1", after:0, type:"mcq", q:"Ana and Kenji agreed in a comment thread to change a date in a shared plan. Ana has made the change. What should she do with the comment?", options:[
      {t:"Resolve it, so it leaves the page but stays in the comment history", ok:true, why:"Resolving tidies the page and keeps a record of what was decided."},
      {t:"Delete it, so nobody sees it again", why:"Deleting removes the record of the discussion. Resolve it instead."},
      {t:"Leave it open so everyone remembers", why:"Open comments that are already dealt with make it hard to see what still needs attention."},
      {t:"Copy it into an email to Kenji", why:"Kenji already saw the thread. The comment history is the record."}
    ]},
    {id:"t1u11-l4-x7", after:2, type:"mcq", q:"Lucía wants a colleague to propose wording changes to her Google Doc without being able to change the text directly. What should she do?", options:[
      {t:"Share it with the colleague as Commenter", ok:true, why:"In Google Docs, people with comment access can suggest edits. The suggestions stay proposals until someone with edit access, such as Lucía, accepts them."},
      {t:"Share it as Viewer", why:"Viewers can read but can’t comment or suggest, so the colleague couldn’t propose anything."},
      {t:"Share it as Editor and ask them to be careful", why:"Editors can change text directly (and reshare the file by default). Commenter gives exactly the access needed."},
      {t:"Email a copy and ask for a marked-up version back", why:"That works, but brings back the separate-copies problem. Commenter access keeps everything in one place."}
    ]},
    {id:"t1u11-l4-x5", after:4, type:"order", q:"Someone accidentally deleted half of a shared schedule. Put the safe recovery steps in order.", items:[
      {t:"Tell collaborators to pause editing for a moment", why:"Stops new changes piling up while you recover the old content."},
      {t:"Open the file’s version history", why:"Every saved version, with who changed what, is listed there."},
      {t:"Find the last version before the deletion and preview it", why:"Previewing lets you check it’s the right version before changing anything."},
      {t:"Restore that version (or copy back only the missing part)", why:"Restoring replaces the current version; copying the missing part keeps any good changes made since."},
      {t:"Check the schedule and let everyone know it’s fixed", why:"Check the result, then tell people they can continue."}
    ]},
    {id:"t1u11-l4-x4", after:6, type:"mcq", q:"Sione is leaving the choir committee. The choir’s music list and accounts spreadsheets are owned by his personal Google account. What should happen before he goes?", options:[
      {t:"He transfers ownership to a member who is staying", ok:true, why:"The next committee member accepts the request, so the files and their links survive if Sione later deletes his account. For personal accounts the new owner must accept and must already have the file shared with them."},
      {t:"Nothing: anyone with edit access already owns the files", why:"Editors can change the files but don’t own them. If the owner’s account is deleted, the files go with it."},
      {t:"Sione emails everyone copies as attachments", why:"That creates separate copies with no single, up-to-date version, and the live files still depend on his account."},
      {t:"Sione changes the link to “anyone with the link can edit”", why:"That widens access to anyone the link reaches, and he is still the owner, so it doesn’t solve the handover."}
    ]}
   ],
   apply:{intro:"Use your test document from Lesson 8. Choose your app with the buttons below.", tasks:[
     {t:"Suggest a change, then accept it (works on a phone, about 8 minutes)", app:{
       ms:["**Word app:** open the **Review** tab (on a phone, tap the **✎** or **A** icon to show the tabs) and turn on **Track Changes**. **Word for the web:** open the mode menu at the top right and choose **Reviewing**.","Change one sentence. Your edit appears as a tracked change.","Turn tracking off, then accept or reject the change from the **Review** tab."],
       google:["**Google Docs app:** tap **⋮** and turn on **Suggest changes**. On a computer: select **Editing** at the top right and choose **Suggesting**.","Change one sentence and add a comment explaining why.","Turn suggestions off, then accept or reject the suggestion (tap it, then **✓** or **✕**)."],
       libre:["On a computer: choose **Edit → Track Changes → Record**.","Change one sentence. The change is marked in color.","Use **Edit → Track Changes → Manage** to accept or reject it."],
       apple:["**Pages on a Mac:** choose **Edit → Track Changes**. (**Pages on iPhone:** tap the **More** button (…), tap **Change Tracking**, and turn it on.)","Change one sentence; it appears as a tracked change with your name.","Use the review bar at the top of the document to accept or reject it."]
     }},
     {t:"Open version history and name a version (needs a computer, about 8 minutes)", app:{
       ms:["In Word for the web, choose **File → Info → Version history** (or in OneDrive on the web, select the file’s **⋯ → Version history**).","Open an older version to see it. You can restore it or copy text from it."],
       google:["Choose **File → Version history → See version history**.","Pick an older version to see the changes highlighted by person.","Choose **File → Version history → Name current version** and give it a name such as “draft sent for review 2026-12-10”."],
       libre:["Choose **File → Versions**, then **Save New Version**, and type a comment such as “sent for review”.","These versions are stored inside the file itself (in LibreOffice’s own format), not in a cloud history."],
       apple:["In Pages on a Mac, choose **File → Revert To → Browse All Versions**.","Scroll through earlier versions, then click **Done** to leave without changing anything."]
     }},
     {t:"Make your group’s important files safer (works on a phone, about 10 minutes)", write:"File · owner (whose account) · what happens if they leave · next step", how:["Start from your list in Your turn 3.","Do one safer step now: add a second person as Editor, start a transfer of ownership (in Google Drive, from **Share** or **Manage access** on a computer), or move the file to a shared space.","Write down what you did, and what is left to do."]}
   ], proof:"One suggestion or tracked change made and accepted, with a resolved comment. A named version you can find again (or a note to do it at a computer). A list of who owns your group’s important files, with one safer step done."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.6 “Collaboration”: “Collaborative Writing and Editing” and “Sharing a Document”"}
   ]
  },
  /* ===================== LESSON 10 (id l5) · Choosing the channel, and chat basics ===================== */
  {id:"t1u11-l5", title:"Choosing the channel, and chat basics", minutes:75,
   hook:{q:"A message can be clearly written and still cause trouble. What’s a common reason?", options:["It was too polite","It was sent through the wrong channel: chat, email, meeting or document","Slow internet connections","Too many emoji"], answer:1, reveal:"**The wrong channel.** This lesson argues that many communication problems come from the channel, not the writing: a decision lost in chat, a quick question turned into a meeting, a policy lost in an email thread. It helps you choose the right tool, and use chat channels, threads and @mentions so people can find things later."},
   goals:[
     "Choose between email, chat, a meeting and a shared document for a given message",
     "Use channels, threads and @mentions so conversations stay findable",
     "Keep private things out of channels, and move decisions into a lasting record"
   ],
   learn:[
    {h:"Email, chat, meeting or document?", body:[
      {lead:"Many communication problems aren’t about writing badly. They’re about using the wrong channel."},
      "**Time for this lesson:** about 75 minutes in all: about 12 minutes of reading and about 60 minutes of practice. All three Your turns **work on a phone**. One of them uses a group chat in a messaging app such as WhatsApp or Signal, or your team’s chat tool.",
      "Each kind of tool is good at something different:",
      {table:[
        ["Tool","Good for","Weak at"],
        ["Email","Formal or external messages, records, people outside your team","Fast back-and-forth; long threads get messy"],
        ["Chat","Quick questions and updates inside a team","Big decisions, anything that must be found months later"],
        ["Meeting or call","Discussion, disagreement, sensitive topics, relationships","Simple information; it takes everyone’s time at once"],
        ["Shared document","Things many people build or keep: plans, policies, schedules, notes","Urgent questions"]
      ]},
      {fig:'<svg viewBox="0 0 340 352"><defs><marker id="m115" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-gold" x="10" y="10" width="188" height="58" rx="9" stroke-width="2"/><text class="s" x="104" y="34" text-anchor="middle">Disagreement, sensitive,</text><text class="s" x="104" y="52" text-anchor="middle">or needs live discussion?</text><path class="d-ink" d="M199,39 L240,39" stroke-width="2" marker-end="url(#m115)"/><text class="s" x="219" y="31" text-anchor="middle">yes</text><rect class="d-rose" x="244" y="14" width="86" height="50" rx="9" stroke-width="2"/><text class="s" x="287" y="35" text-anchor="middle">Call or</text><text class="s" x="287" y="52" text-anchor="middle">meeting</text><path class="d-ink" d="M104,69 L104,92" stroke-width="2" marker-end="url(#m115)"/><text class="s" x="118" y="85">no</text><rect class="d-gold" x="10" y="94" width="188" height="58" rx="9" stroke-width="2"/><text class="s" x="104" y="118" text-anchor="middle">Quick question or update</text><text class="s" x="104" y="136" text-anchor="middle">for your team?</text><path class="d-ink" d="M199,123 L240,123" stroke-width="2" marker-end="url(#m115)"/><text class="s" x="219" y="115" text-anchor="middle">yes</text><rect class="d-lup" x="244" y="98" width="86" height="50" rx="9" stroke-width="2"/><text class="s" x="287" y="119" text-anchor="middle">Chat, in</text><text class="s" x="287" y="136" text-anchor="middle">a thread</text><path class="d-ink" d="M104,153 L104,176" stroke-width="2" marker-end="url(#m115)"/><text class="s" x="118" y="169">no</text><rect class="d-gold" x="10" y="178" width="188" height="58" rx="9" stroke-width="2"/><text class="s" x="104" y="202" text-anchor="middle">Needs a record, or goes</text><text class="s" x="104" y="220" text-anchor="middle">outside your group?</text><path class="d-ink" d="M199,207 L240,207" stroke-width="2" marker-end="url(#m115)"/><text class="s" x="219" y="199" text-anchor="middle">yes</text><rect class="d-panel" x="244" y="182" width="86" height="50" rx="9" stroke-width="2"/><text class="s" x="287" y="211" text-anchor="middle">Email</text><path class="d-ink" d="M104,237 L104,260" stroke-width="2" marker-end="url(#m115)"/><text class="s" x="118" y="253">no</text><rect class="d-gold" x="10" y="262" width="188" height="58" rx="9" stroke-width="2"/><text class="s" x="104" y="286" text-anchor="middle">Will many people build</text><text class="s" x="104" y="304" text-anchor="middle">or keep it?</text><path class="d-ink" d="M199,291 L240,291" stroke-width="2" marker-end="url(#m115)"/><text class="s" x="219" y="283" text-anchor="middle">yes</text><rect class="d-sage" x="244" y="266" width="86" height="50" rx="9" stroke-width="2"/><text class="s" x="287" y="287" text-anchor="middle">Shared</text><text class="s" x="287" y="304" text-anchor="middle">document</text><text class="s" x="170" y="344" text-anchor="middle">A rule of thumb, not a law: teams agree their own.</text></svg>', alt:"A decision ladder. Is it a disagreement or a sensitive topic, or does it need live discussion? Yes: call or meeting. No: is it a quick question or update for your team? Yes: chat, in a thread. No: does it need a record, or go outside your group? Yes: email. No: will many people build or keep it? Yes: shared document. A note says this is a rule of thumb, not a law; teams agree their own.", cap:"Ask the questions in order. Many messages move between tools: a chat question can end in a decision recorded in a document."},
      "Often the answer is a combination. A chat discussion reaches a decision; someone records it in the shared plan; an email tells the funder. Moving information to the right place is part of the job.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Tomás posted this in his volunteer team’s chat channel: “To the furniture company: you delivered the wrong table on 3 December and nobody answers the phone. I want a refund.” The company isn’t in the chat. Decide which tool he should have used, and write its **subject line** and **first line** in your notes."
    ]},
    {h:"Answer to Your turn 1", body:[
      "**Email.** It is formal, it goes outside the group, and Tomás needs a record.",
      {ex:"Subject: Wrong table delivered on 3 December: refund request\n\nDear customer service team,\nI’m writing to ask for a refund for the table you delivered on Thursday 3 December, which was not the one I ordered.", label:"A model answer"},
      "Check yours: the subject names the problem and the ask (Lesson 1), and the first line makes the request. The team chat could get a short update afterward: “I’ve emailed the furniture company about the wrong table.”"
    ]},
    {h:"How chat tools are organized", body:[
      "Team chat tools, such as Microsoft Teams, Slack, Google Chat and Zoom’s team chat, share the same building blocks with different names:",
      {table:[
        ["Building block","What it is","Names you’ll see"],
        ["[[workspace|Workspace]] or team","Everyone in an organization or group","Workspace (Slack), team (Teams)"],
        ["[[chat-channel|Channel]]","A shared room for one topic, project or group, which people join","Channel (Slack, Teams), space (Google Chat)"],
        ["[[direct-message|Direct message]]","A private conversation with one person or a small group","DM (Slack), chat (Teams), direct message (Google Chat)"],
        ["[[thread|Thread]]","Replies attached to one message, kept together","Thread, reply in thread"]
      ]},
      "Channels make information easy to find. A new volunteer can read the history of #schedule and catch up. They can’t do that with a pile of private messages. As a rule, put work conversations in the right channel. Keep direct messages for personal or sensitive matters.",
      "Small, informal groups (a family, a sports team, a few volunteers) often use messaging apps such as WhatsApp or Signal instead. These apps are simpler, but they have no channels to separate topics. Check who can see your phone number. Signal hides it by default from people who don’t already have it, and lets them contact you by username instead. WhatsApp started adding usernames in 2026, but don’t count on one to hide your number: in an ordinary WhatsApp group, other members can usually see it. Look in the app’s privacy and account settings.",
      {tip:"Free plans have limits. Slack’s free plan shows only the last 90 days of messages and files. (OpenStax’s book, from 2023, describes an older 10,000-message limit.) Don’t rely on a free chat tool as your only record of decisions."}
    ]},
    {h:"Threads and @mentions", body:[
      "In a busy channel, separate conversations get tangled. Someone asks about Saturday’s keys, someone else replies about the budget, and nobody can tell which answer belongs to which question. **Threads** fix this. Reply *in the thread* under the message you’re answering. Then the channel stays a list of topics instead of a pile of replies.",
      "Messaging apps have a simpler version: **Reply**. In WhatsApp and Signal, touch and hold a message (or swipe it sideways) and choose **Reply**. Your answer then shows the message it answers.",
      "An [[mention|@mention]] (type @ and a name) notifies that person even if they don’t follow the group closely. Use it when you need **a specific person** to see or do something, and say what: “@Priya can you confirm the room by Thursday?”",
      "Most team tools also have mentions that notify many people at once. In Slack, **@channel** notifies everyone in the channel, and **@here** notifies only the members who are active right now. Teams has **@team** and **@channel**, and Google Chat has **@all**. Some other apps, such as Discord, use **@everyone**. These interrupt people, often on their phones. Save them for things that people need to know soon: “The hall is closed tomorrow, don’t come in.”",
      {ex:"Channel #food-bank\n\nAna: Saturday shift: we’re short of two people for 10:00–12:00. Can anyone cover? Reply in thread.\n   ↳ Kenji (in thread): I can do 10–12.\n   ↳ Hana (in thread): Me too.\n   ↳ Ana (in thread): Thanks both, you’re on the schedule. ✅\n\nTomás: @Mei the van insurance renewal is due 1 Dec. Can you send me the policy number?", label:"Worked example: threads and a targeted mention", mono:true},
      "Notice the ✅. An [[emoji-reaction]] is a small picture added to someone’s message, such as 👍 or ✅. It says “seen” or “agreed” without adding another message for everyone to read.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Use a real group: your team’s chat tool, or a family or friends group in WhatsApp, Signal or another messaging app. Find a recent message that needs an answer from one person. Reply to **that message** (thread or Reply), and @mention one person with a clear ask and a day. If the group wouldn’t welcome it, write the message in your notes instead."
    ]},
    {h:"Answer to Your turn 2", body:[
      "A model reply, under the message “Who’s bringing the cake on Sunday?”:",
      {ex:"↳ @Lucía could you bring the cake? Tell me by Friday if you can’t, and I’ll ask someone else.", label:"A model answer", mono:true},
      "Check yours: it is attached to the message it answers, it mentions one person, and it says what you need and by when. If you used a messaging app, the reply shows a small copy of the original message above yours."
    ]},
    {h:"Chat is a record: what to keep out, and where decisions go", body:[
      "Chat feels informal, but in a work or school account it is still a record. OpenStax’s book reminds readers that communication on company equipment and accounts may be recorded, and the organization can access it. Messages can be searched, exported, screenshotted and forwarded, sometimes long after you’ve forgotten them.",
      {list:[
        "**Write as if your manager, or the person you’re discussing, could read it.**",
        "**Keep private things out of channels**: passwords, health details, money problems, other people’s personal data. Use a private conversation, a call, or the proper system. A shared password belongs in a password manager ({{password-manager}}).",
        "**Brief is fine; rude isn’t.** A quick “thanks!” or an emoji reaction shows you’ve seen a message.",
        "**Correct mistakes openly.** If you got a fact wrong, say so in a reply instead of deleting the message without a word."
      ]},
      "Decisions made in chat get buried under newer messages, and free plans may hide old ones. When a chat reaches a decision, write it where it lasts (a shared plan or a decisions list), then post a link back in the chat.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "After 40 messages in the #choir channel, the group agreed: rehearsals move from Tuesday to Wednesday, 19:00–21:00, starting 13 January 2027, because the hall is booked on Tuesdays. Write two things in your notes: (1) the line for the choir’s shared decisions list, (2) the short chat message that points people to it."
    ]},
    {h:"Answer to Your turn 3", body:[
      {ex:"(1) Decisions list\n2026-12-16 · Rehearsals move to Wednesdays, 19:00–21:00, from 13 January 2027. Reason: the hall is booked on Tuesdays. Agreed in #choir.\n\n(2) Chat message\nDecision recorded: rehearsals move to Wednesdays from 13 January. Details in the decisions list: [link]", label:"A model answer", mono:true},
      "Check yours: the record has the date of the decision, what changed, from when, and why. The chat message is short and links to the record, so nobody has to scroll through 40 messages.",
      {h:"Common misconceptions"},
      {list:[
        "**“Chat is private.”** In work and school accounts, administrators can usually access and export messages, and anyone in a channel can take a screenshot.",
        "**“@channel makes sure people see it.”** It does, once. Used often, people mute the channel and miss the next important message.",
        "**“Decisions made in chat are recorded.”** They’re easy to lose. Write them in a shared document."
      ]}
    ]}
   ],
   try:[
    {id:"t1u11-l5-x1", after:1, type:"sort", q:"Which tool fits each message best?", buckets:["Chat","Email","Call or meeting","Shared document"], items:[
      {t:"“Is the community hall unlocked yet?” to a teammate who’s already there", b:0, why:"A quick question inside the team that needs a quick answer: chat."},
      {t:"A formal complaint to the company that delivered the wrong furniture", b:1, why:"External, formal and you need a record: email."},
      {t:"Talking through a disagreement about how to spend a grant", b:2, why:"Disagreement and discussion go better live, where tone and questions can be handled."},
      {t:"The volunteer schedule that changes every month", b:3, why:"Something many people use and update: one shared document that is always current."},
      {t:"Telling the team you’re running five minutes late", b:0, why:"A short update with no reply needed: chat."},
      {t:"The running list of decisions the team must be able to find next year", b:3, why:"A lasting list that many people keep and look up belongs in a shared document, not in a scrolling chat or scattered emails."}
    ]},
    {id:"t1u11-l5-x9", after:4, type:"mcq", q:"In a 40-person Slack channel, Kenji needs only Mei to send him a file today. Which message is best?", options:[
      {t:"“@Mei could you send me the van insurance file today?”", ok:true, why:"It notifies only Mei, and says what and by when."},
      {t:"“@channel does anyone have the van insurance file?”", why:"@channel notifies all 40 people for a question only Mei needs to answer."},
      {t:"“@here van insurance file???”", why:"@here still notifies everyone who is active now, and it doesn’t say what he needs or by when."},
      {t:"“Hi Mei” and wait for her to answer", why:"Mei has to reply before she knows what he wants. Put the ask in the first message."}
    ]},
    {id:"t1u11-l5-x4", after:6, type:"spot", q:"Tomás posts this in the 60-person #volunteers channel. Tap the parts that are a problem.", ask:"a problem", parts:[
      {t:"@channel", flag:true, why:"Notifying 60 people, many on their phones, for something only one person (Ana) can do. Mention Ana instead."},
      " ",{t:"Ana, the van booking site wants a login:", flag:false, why:"Saying who and what the message is about is good."},
      " ",{t:"username foodbank-van, password Tulip-2026!", flag:true, why:"A password posted in a 60-person channel is visible to everyone and stays in the history. Share it through a password manager or another private, secure route, and change it afterward ({{password-manager}})."},
      " ",{t:"Can you book the van for Saturday 10:00–14:00?", flag:false, why:"A clear ask with the date and times."},
      " ",{t:"Also, Kenji still owes money for the raffle tickets and hasn’t paid.", flag:true, why:"Discussing one person’s money problem in front of 60 people is unkind and unprofessional. Raise it with Kenji privately."}
    ]},
      {id:"t1u11-l5-x8", after:6, type:"explain", q:"A volunteer team agrees a new Saturday schedule in a busy chat channel. Two weeks later, nobody can find what was decided. Explain what went wrong and what should have happened.", hint:"What is chat good at, and what is it weak at?", model:"Chat is good for quick questions and updates inside a team. It is weak for big decisions or anything that must be found weeks later. Messages get buried under newer ones, and free plans may hide older history. The channel was fine for reaching the decision. But someone should then have recorded it where it lasts, such as the shared schedule document, and posted a link in the channel. If people outside the group needed to know, an email would tell them. Moving information to the right place is part of the job.", points:["Says chat is good for quick discussion but weak for lasting decisions", "Says decisions get lost under newer messages (or hidden on free plans)", "Says the decision should be recorded in a shared document", "Mentions using email or a link to tell people where it is"]}
   ],
   apply:{intro:"Use the chat tool your team, class or group uses. If you don’t use a team tool, a family or friends group in a messaging app works for most tasks.", tasks:[
     {t:"Reply in a thread and mention one person (works on a phone, about 5 minutes)", how:["If you didn’t do it in Your turn 2, do it now in a real group.","**Slack or Teams:** open the message and choose **Reply in thread** (Slack) or **Reply** (Teams). **WhatsApp or Signal:** touch and hold the message, then **Reply**.","Type @ and choose one person from the list. Write what you need and by when."]},
     {t:"Check who can see your phone number in a messaging app (works on a phone, about 5 minutes)", how:["**WhatsApp:** open **Settings → Privacy** and look at who can see your profile photo, about and status, and look in **Settings** (under **Account** or your profile) for a **Username** option, if it has reached you.","**Signal:** open **Settings → Privacy → Phone number** and check **Who can see my number** and **Who can find me by number**.","Write down what you found, and change anything you aren’t comfortable with."]},
     {t:"Move one decision out of a chat (works on a phone, about 10 minutes)", write:"Decision · date · where I recorded it · link posted in the chat? …", how:["Find a decision in one of your group chats that people may need later (a date, a rule, who does what).","Write it in a shared document or note your group can open, with the date and the reason.","Post a short message with the link in the chat."]}
   ], proof:"A real thread reply with an @mention, your phone-number privacy checked in one messaging app, and one decision moved from chat into a shared record."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.3 “Communication and Calendar Applications”: “Instant Chat/Messaging (IM) Applications”, “Microsoft Teams” and “Slack”", note:"Out of date on one point: Slack’s free plan now shows the last 90 days of messages and files rather than a 10,000-message limit."}
   ]
  },
  /* ===================== LESSON 11 (id l11) · Chat that respects people’s time ===================== */
  {id:"t1u11-l11", title:"Chat that respects people’s time", minutes:70,
   hook:{q:"Priya sends “Hi Dmitri, are you there?” to a colleague eight hours behind her. What is the most likely result?", options:["He answers at once","He reads it hours later, replies “yes?”, and she gets that the next day","The app translates the time difference for him","Nothing: “are you there?” is the polite way to start"], answer:1, reveal:"**A whole day lost.** He has to reply before he knows what she wants. This lesson shows how to write messages people can act on whenever they read them, how to schedule messages, and how to use status and notification settings so nobody has to be online all the time."},
   goals:[
     "Write messages that work across time zones without an instant reply",
     "Schedule a message for a better time",
     "Set your status and notifications to protect focus and rest",
     "Agree simple communication norms with a team"
   ],
   learn:[
    {h:"Messages people can answer later", body:[
      {lead:"Chat feels instant, but much teamwork happens with people replying when they can."},
      "**Time for this lesson:** about 70 minutes in all: about 10 minutes of reading and about 60 minutes of practice. All three Your turns **work on a phone**.",
      "In [[async-communication|asynchronous communication]], people read and reply when they can, not at the same moment. Email, chat threads and document comments all work this way. That is normal when people work different hours, live in different time zones, have caring duties, or are concentrating. A call or a meeting is the opposite: **synchronous**, everyone at the same time.",
      "Write each message so the reader can act on it **without having to ask you anything**, even if they read it eight hours later. These habits help.",
      {list:[
        "**Skip the lone “Hi!” or “Got a minute?”** It makes the other person reply and wait before they know what you want. Put the greeting and the question in the same message.",
        "**Include the context, the ask and the deadline**, with the time zone if it matters (Lesson 6).",
        "**Link to the file** instead of describing where it is.",
        "**Say how urgent it is**, and what happens if there’s no answer."
      ]},
      {table:[
        ["Hard to answer later","Easy to answer later"],
        ["Hi Mei, are you there?","Hi Mei, can you check the price in row 12 of the order sheet (link)? I need to place the order by 15:00 UTC Thursday. If it’s right, a 👍 is enough."],
        ["Quick question about the thing","Question about the December schedule: can volunteers swap shifts themselves, or must they ask you first?"]
      ]},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Rewrite these two messages in your notes so they can be answered later without a follow-up question.",
      {ol:[
        "Ana to Kenji, who is in another time zone: “Hey, got a sec?” (She needs him to approve the 2027 budget file, which is in the shared drive, before she sends it on Monday at 09:00 London time.)",
        "Sione to his team: “Did anyone do the thing for Saturday?” (He means: has anyone booked the van for the Saturday 9 January food collection?)"
      ]}
    ]},
    {h:"Answer to Your turn 1", body:[
      {table:[
        ["Original","A model rewrite"],
        ["Hey, got a sec?","Hi Kenji, could you approve the 2027 budget (link)? I’ll send it on Monday at 09:00 London time. If it looks fine, a 👍 is enough."],
        ["Did anyone do the thing for Saturday?","Has anyone booked the van for the food collection on Saturday 9 January? If not, I’ll book it on Thursday."]
      ]},
      "Check yours: each rewrite has the ask, the context or a link, and a deadline, so the reader can answer in one go. The second one also says what happens if nobody answers."
    ]},
    {h:"Scheduling a message", body:[
      "If you write late in the evening, your message may wake someone’s phone at midnight. Many tools let you write now and send later. This [[scheduled-send]] holds the message until the time you choose.",
      {list:[
        "**Gmail app:** while writing, tap **⋮ → Schedule send** and choose a time. Scheduled emails wait in the **Scheduled** folder until then.",
        "**Outlook:** on a computer, open the arrow next to **Send** and choose **Schedule send**. Some versions of the phone app offer it too.",
        "**iPhone Mail:** touch and hold the send arrow to choose **Send Later** options.",
        "**Slack and Teams:** many versions have a schedule option next to the send button."
      ]},
      "Scheduling is a small kindness across time zones: the message arrives in the reader’s morning, and the conversation still moves.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Write an email to yourself (subject: “Scheduled test”) and schedule it for 08:00 tomorrow. Then open the folder of scheduled emails and check it is waiting there. Gmail: **☰ → Scheduled**. iPhone Mail: tap **Mailboxes** (top left) and open **Send Later** (it appears once you have scheduled an email). Outlook: look for a **Scheduled** folder in the folder list. Tomorrow, check that it arrived at 08:00."
    ]},
    {h:"Answer to Your turn 2", body:[
      "Your email should be in the **Scheduled** folder (iPhone Mail: **Send Later**) with tomorrow’s date and 08:00. Until then you can open it, change it, or cancel the scheduling.",
      "If your app had no schedule option, that is fine: not every app has one. Write the message as a draft, and send it in the morning."
    ]},
    {h:"Status, notifications and quiet hours", body:[
      "Chat tools show an [[availability-status]]: a colored dot or label such as Available, Busy, Away or Do not disturb. It helps others guess whether you’ll reply soon. Microsoft Teams, for example, offers Available, Busy, Do not disturb, Be right back, Appear away and Appear offline, and lets you set how long a status lasts. Teams also sets some statuses by itself, such as Busy during a call.",
      "[[do-not-disturb|Do not disturb]] silences notifications while you focus, present or rest. Messages still arrive; you see them when you’re ready. Slack calls the same idea **pausing notifications**. A [[notification-schedule]] goes further: alerts arrive only during the hours you choose, such as 08:00–18:00 on weekdays. Your phone has its own version: **Do Not Disturb** on Android (on newer Android versions it is under **Modes**) and **Focus** on iPhone. Both let calls from a few chosen people come through.",
      {list:[
        "**Put your working hours and time zone in your profile** if your team spans places.",
        "**Agree what “urgent” means** and how to reach someone in a real emergency (often a phone call). Then everyone else can turn notifications off without worry.",
        "**Don’t treat a green dot as a promise.** Someone shown as Available may be busy. A message sent at 22:00 doesn’t need an answer at 22:00."
      ]},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Set quiet hours on your phone for tonight and every night, for example 21:00–07:00. **Android:** **Settings → Notifications → Do Not Disturb** (newer versions: **Settings → Modes**), then **Schedules** or **Bedtime**; Samsung: **Settings → Notifications → Do not disturb → Add schedule**. **iPhone:** **Settings → Focus → Do Not Disturb → Add Schedule**. Then allow calls from a few people, so a real emergency gets through. **iPhone:** in the same Do Not Disturb screen, tap **People** → **Allow Calls From** → **Favorites**. To make someone a favorite, open them in **Contacts** and tap **Add to Favorites**. **Android:** in the Do Not Disturb (or Modes) screen, tap **People** → **Calls** → **Starred contacts**. To star someone, open them in **Contacts** and tap the star ☆. Menu names vary between phones: if you can’t find these, search Settings for “Do Not Disturb” or “Focus”. Write down the hours you chose and who can still reach you."
    ]},
    {h:"Answer to Your turn 3", body:[
      "You should now have a schedule that turns Do Not Disturb (or Focus) on and off by itself, with a few people allowed through. Names vary between phones; if you couldn’t find **Schedules**, search for “Do Not Disturb” in the Settings search box.",
      "Tomorrow evening, check that the schedule turned on. If someone keeps messaging you late, it’s reasonable to say so kindly: “I’ve set quiet hours, so I’ll see messages after 7:00. For emergencies, please call.”"
    ]},
    {h:"Agree how your team communicates", body:[
      "Most chat frustration comes from expectations nobody said out loud: one person expects replies within minutes, another checks twice a day. A short written agreement, made together and kept in a shared document, prevents a lot of it.",
      {ex:"How our volunteer team communicates\n· Chat (#volunteers): quick questions and updates. Reply within a day.\n· Email: anything for funders, partners or the public.\n· Shared drive: schedules, minutes, policies. The latest version is kept there, not in chat.\n· Monthly call: decisions and planning, with an agenda.\n· Urgent on the day (closures, safety): phone the coordinator.\n· Quiet hours: no reply expected 20:00–08:00 or on weekends unless it’s urgent.", label:"A team communication agreement", mono:true},
      {h:"Common misconceptions"},
      {list:[
        "**“A green dot means they should reply now.”** Status is a hint, not a promise; replying later is normal.",
        "**“Do not disturb blocks people from writing to me.”** Messages still arrive; only the alerts are silenced.",
        "**“Asynchronous means slow.”** A complete message answered once is often faster than a quick “Hi?” that needs three rounds."
      ]}
    ]}
   ],
   try:[
    {id:"t1u11-l5-x2", after:1, type:"mcq", q:"Priya needs a file location from Dmitri, who works in another time zone. Which message is best?", options:[
      {t:"“Hi Dmitri, where’s the final grant budget saved? I need to attach it to the application by 17:00 UTC Friday. A link is perfect.”", ok:true, why:"Greeting, question, reason, deadline with time zone and what a good answer looks like, all in one message. Dmitri can answer whenever he reads it."},
      {t:"“Hi Dmitri!”", why:"Dmitri has to reply and wait to find out what Priya wants, which can cost a day across time zones."},
      {t:"“Got a minute?”", why:"It interrupts without saying what it’s about, so Dmitri can’t judge how urgent it is or answer directly."},
      {t:"“@channel does anyone know where the budget is???”", why:"It notifies everyone in the channel for a question Dmitri can answer, and doesn’t say which budget or by when."}
    ]},
    {id:"t1u11-l5-x5", after:3, type:"mcq", q:"Mei works in Singapore (UTC+8). At the end of her day she needs an answer from Tomás in Mexico City (UTC−6), where it’s 4:00. What should she do?", options:[
      {t:"Send a complete question with context and a deadline", ok:true, why:"She can schedule it (or just send it) so he can answer when his day starts. A complete message he can act on in his morning works without waking him."},
      {t:"Call him now, because chat is too slow", why:"It’s 4:00 for Tomás. Unless it’s a real emergency, a complete written message is kinder and works just as well."},
      {t:"Send “ping” and wait for him to reply", why:"He’ll see “ping” hours later and still have to ask what she wants, costing another day."},
      {t:"Post it with @everyone so that someone answers faster", why:"It interrupts the whole team for a question meant for Tomás."}
    ]},
    {id:"t1u11-l5-x3", after:5, type:"match", q:"Match each chat feature with what it’s for.", pairs:[
      ["Thread","Keeping all replies to one message together","Replying in a thread stops separate conversations getting tangled in the channel."],
      ["@mention of one person","Notifying a specific person who needs to see or act","It notifies that person even if they don’t watch the channel."],
      ["@channel or @everyone","Alerting every member about something that affects them all, soon","It interrupts everyone, so it’s for shared news that can’t wait."],
      ["Status set to Do not disturb","Silencing notifications while you focus or rest","Others can still send messages; you see them when you’re ready."],
      ["Channel","A shared room for one topic or group, with a readable history","New members can read back and catch up."]
    ]},
    {id:"t1u11-l5-x7", after:5, type:"mcq", q:"Hana’s team chat sends notifications to her phone late in the evening with questions that aren’t urgent. What is the most effective change?", options:[
      {t:"Set a notification schedule and agree an emergency route", ok:true, why:"A notification schedule or Do not disturb outside her working hours stops the alerts. Agreeing how the team can reach her in a real emergency means nobody worries that urgent things will be missed."},
      {t:"Reply to everything immediately so the questions stop sooner", why:"Instant replies teach people to expect them and make the evenings worse."},
      {t:"Leave the team channel", why:"She would miss important information. Notification settings solve the problem without cutting her off."},
      {t:"Ask everyone to stop using chat", why:"Chat is useful for quick questions; the issue is notifications and expectations, not the tool."}
    ]},
    {id:"t1u11-l5-x6", after:6, type:"order", q:"Put the steps for agreeing team communication norms in a sensible order.", items:[
      {t:"Notice the problems: missed messages, late replies, too many notifications", why:"Start from real problems, so the agreement solves something."},
      {t:"Ask the team what works and what doesn’t for them", why:"People work different hours and in different situations; norms made together get followed."},
      {t:"Write a short agreement: which tool for what, reply times, quiet hours, the urgent route", why:"Writing it down turns unspoken expectations into shared ones."},
      {t:"Keep it in the shared drive and pin a link in the main channel", why:"New members can find it, and nobody has to remember it."},
      {t:"Review it after a month or two and adjust", why:"Norms that don’t fit real work get ignored; look at them again."}
    ]}
   ],
   apply:{intro:"Use the tools you really use. If you don’t use a team chat tool, the phone tasks still apply.", tasks:[
     {t:"Set your status, and a time for it to clear (team tools; works on a phone, about 3 minutes)", how:["**Microsoft Teams:** tap your profile picture, then your current status. Choose a status, or **Duration** to set one that resets at a time you choose.","**Slack:** tap **You** (or your profile picture), then **Update your status**; choose an emoji, a message and when to clear it.","**Google Chat:** open the menu next to your status and choose **Automatic**, **Do not disturb** or **Set as away**.","Add your time zone and working hours to your profile if the tool allows it."]},
     {t:"Stop team-chat notifications outside your hours (works on a phone, about 5 minutes)", how:["**Slack app:** tap **You → Notifications → Notification schedule** and set your hours. To pause now: **You → Pause notifications**.","**Teams and Google Chat:** use **Do not disturb**, and check the app’s notification settings for quiet hours.","**Any app:** your phone’s Do Not Disturb or Focus schedule from Your turn 3 covers every app at once."]},
     {t:"Draft a communication agreement for a group you’re in (works on a phone, about 10 minutes)", write:"Chat is for … · Email is for … · Files go in … · Meetings are for … · Reply times … · Quiet hours … · Urgent route …", how:["Pick a team, class, family group or volunteer group.","Draft the seven short lines below.","If it’s appropriate, share it with the group as a suggestion and ask for changes."]}
   ], proof:"Two messages rewritten so they can be answered later, one scheduled email that arrived on time, quiet hours set on your phone, and a draft communication agreement for a group."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.3 “Communication and Calendar Applications”: “Communication in the Digitized Office” and “Challenges of Digitized Collaboration”"}
   ]
  }
  ],

  checkpoint:["t1u11-q02","t1u11-q05","t1u11-q08","t1u11-q12","t1u11-q15","t1u11-q20","t1u11-q22","t1u11-q25","t1u11-q30","t1u11-q33","t1u11-q39","t1u11-q43"],
  cpBank:[
    {id:"t1u11-cp01", lesson:"t1u11-l6", level:1, q:"Gaby emails her landlord to ask for a broken heater to be fixed. She wants her roommate to see the email, but the roommate doesn’t need to do anything. Where should the roommate go?", options:[
      {t:"Cc", ok:true, why:"Cc is for people who should be kept informed but don’t need to act. Everyone can see who was copied."},
      {t:"To", why:"To is for the people who must read and act, here the landlord."},
      {t:"Bcc", why:"Bcc hides the address from others. There’s no reason to hide the roommate from the landlord."},
      {t:"In a separate forwarded email later", why:"Forwarding later adds work and can split the conversation. Cc keeps her informed from the start."}
    ]},
    {id:"t1u11-cp02", lesson:"t1u11-l2", level:1, q:"Kemal gets an email confirming that his rent deposit was paid. Nothing more needs doing, but he may need it next year. What should he do with it?", options:[
      {t:"Delete it, so his inbox stays tidy", why:"Deleted mail is gone once the Trash is emptied. He may need this one later."},
      {t:"Mark it as spam", why:"It isn’t spam. Marking it trains the filter wrongly and hides real mail."},
      {t:"Forward it to a friend to keep", why:"That spreads private details and doesn’t help him find it later."},
      {t:"Archive it", ok:true, why:"Archiving takes it out of the inbox but keeps it, and search finds it again whenever he needs it."}
    ]},
    {id:"t1u11-cp03", lesson:"t1u11-l5", level:1, q:"In a busy #events channel, Ravi wants to answer a question that someone posted yesterday. How should he reply to keep the channel easy to follow?", options:[
      {t:"Post a new message at the bottom of the channel", why:"A loose reply gets tangled with other conversations, and people can’t tell what it answers."},
      {t:"Reply in the thread under the original question", ok:true, why:"Threads keep a question and its answers together, so the channel stays a list of topics."},
      {t:"Use @channel so everyone sees his answer", why:"@channel interrupts every member. Save it for things everyone needs to know soon."},
      {t:"Send his answer by email instead", why:"Moving to email splits the conversation. A thread keeps the answer next to the question."}
    ]},
    {id:"t1u11-cp04", lesson:"t1u11-l8", level:2, q:"Wairimu is in Nairobi (UTC+3). She sets a call for 10:00 her time. Her colleague is in Tokyo (UTC+9). Neither place uses daylight saving. What time is the call in Tokyo?", options:[
      {t:"13:00", why:"This adds Nairobi’s offset instead of going through UTC. Convert to UTC first."},
      {t:"04:00", why:"This goes the wrong way. Tokyo is ahead of Nairobi, so the time is later, not earlier."},
      {t:"16:00", ok:true, why:"10:00 − 3 h = 07:00 UTC. Then 07:00 + 9 h = 16:00 in Tokyo."},
      {t:"19:00", why:"This adds Tokyo’s offset to Nairobi time without first converting to UTC."}
    ]},
    {id:"t1u11-cp05", lesson:"t1u11-l2", level:2, q:"Wanjiru’s Gmail storage is nearly full, mostly because colleagues email her large videos. Which pair of steps helps most?", options:[
      {t:"Archive all the video emails, and create a new folder for future ones", why:"Archived mail is kept, so it still uses storage. A folder doesn’t free space either."},
      {t:"Mark the videos as spam so they stop arriving", why:"They aren’t spam, and this trains the filter wrongly. Colleagues still need a better way to share big files."},
      {t:"Delete big emails found with `larger:10M`, and ask for share links", ok:true, why:"The search finds the biggest messages fast, so she can delete the ones she no longer needs. A share link points to one copy in cloud storage instead of filling her mailbox."},
      {t:"Turn off new-mail notifications", why:"Notifications affect interruptions, not storage. The large emails are still there."}
    ]},
    {id:"t1u11-cp06", lesson:"t1u11-l10", level:2, q:"Juma wants to share last year’s grant spreadsheet with an outside partner as an editor, so they can reuse the layout. What should he check first?", options:[
      {t:"Nothing, because editors can only ever see the latest version of the file", why:"Editors can often open version history. Earlier figures or deleted text may still be visible there."},
      {t:"Whether its version history still shows old figures; if so, share a fresh copy", ok:true, why:"Deleted text, earlier numbers and comments may be visible to editors through the history. A fresh copy (or a PDF) avoids exposing them."},
      {t:"That the link is set to “anyone with the link”", why:"That would let anyone the link is forwarded to open it. Share with the specific partner instead."},
      {t:"That the file name includes the word “final”", why:"The file name doesn’t affect what is visible in the history."}
    ]},
    {id:"t1u11-cp07", lesson:"t1u11-l1", level:2, q:"Ayumi’s email asks her manager to approve her leave, review a budget and recommend a printer. The manager replies only about the printer. What should Ayumi do differently next time?", options:[
      {t:"Mark the email URGENT in capital letters", why:"Capitals read as shouting and don’t make three asks easier to answer."},
      {t:"Write a longer email that explains each request in more detail", why:"Longer emails are harder to act on. The problem is mixing three asks."},
      {t:"Cc the manager’s manager to add pressure", why:"Copying someone’s manager into a small issue can feel like a threat, and it doesn’t fix the mixed asks."},
      {t:"Send separate emails, each with one clear ask and a deadline", ok:true, why:"With several unrelated asks, people often answer the easiest one. One ask per email is easier to answer and file."}
    ]},
    {id:"t1u11-cp08", lesson:"t1u11-l5", level:2, q:"Volunteers keep sending the coordinator direct messages asking the same question: can they swap shifts themselves? What is the best way to answer?", options:[
      {t:"Answer once in the channel and add the rule to the shared schedule", ok:true, why:"Channels make answers findable for everyone, and the shared document is where rules that people need to keep belong."},
      {t:"Keep answering each direct message privately", why:"Private answers can’t be found by others, so the same question keeps coming."},
      {t:"Post the answer with @everyone every morning so nobody misses it", why:"Repeated @everyone pings make people mute the channel and miss important messages."},
      {t:"Ask volunteers to email instead of using chat", why:"Changing tools doesn’t make the answer findable. Put it where everyone can see it."}
    ]},
    {id:"t1u11-cp09", lesson:"t1u11-l8", level:3, q:"A weekly call is fixed at 10:00 New York time. New York is UTC−5 in winter and UTC−4 in summer. What time is the call in Nairobi (UTC+3, no daylight saving)?", options:[
      {t:"18:00 all year", why:"This ignores daylight saving. When New York’s offset changes, the call moves for Nairobi."},
      {t:"18:00 in winter and 17:00 in summer", ok:true, why:"Winter: 10:00 + 5 h = 15:00 UTC, + 3 h = 18:00. Summer: 10:00 + 4 h = 14:00 UTC, + 3 h = 17:00."},
      {t:"17:00 in winter and 18:00 in summer", why:"This is the wrong way round. In summer New York is closer to UTC, so the call is earlier in Nairobi."},
      {t:"13:00 in winter and 14:00 in summer", why:"This adds only Nairobi’s +3 to New York time and skips New York’s own offset. Go through UTC: in winter 10:00 + 5 h = 15:00 UTC, which is 18:00 in Nairobi."}
    ]},
    {id:"t1u11-cp10", lesson:"t1u11-l3", level:3, q:"Lerato in Johannesburg emails a partner in another country: “Let’s meet Thursday 4/5 at 3 pm.” What is the best way to avoid confusion?", options:[
      {t:"Add “sharp” after the time so the partner arrives promptly", why:"Punctuality isn’t the problem. The date and the time zone can both be misread."},
      {t:"Write the date in words and send an invite set in her time zone", ok:true, why:"“4/5” can mean 4 May or April 5. An invite created in the right zone shows the partner the time in their own zone."},
      {t:"Write “3 pm my time” and let the partner work out what that means", why:"“My time” leaves the partner to guess her zone and do the sums. Name the zone with a city or UTC (“15:00 Johannesburg time”), or send an invite that converts for them."},
      {t:"Add an exclamation mark so it stands out", why:"Exclamation marks don’t fix an unclear date or a missing time zone."}
    ]},
    {id:"t1u11-cp11", lesson:"t1u11-l5", level:3, q:"Three weeks ago, Ines’s team agreed in chat to change the shop’s opening hours. Now nobody can find the decision, and the free chat plan may hide old messages. What should they do from now on?", options:[
      {t:"Repeat important decisions every week with @channel so nobody forgets", why:"Frequent @channel pings make people mute the channel, and the decision is still lost in the scroll."},
      {t:"Screenshot the chat and email it to everyone", why:"Screenshots scatter across inboxes and go out of date. One shared place is easier to find."},
      {t:"Record decisions in the shared plan document, and link it from the channel", ok:true, why:"Chat is good for quick discussion but weak as a record. A shared document keeps decisions findable."},
      {t:"Make all decisions in direct messages instead", why:"Direct messages are even harder for the team to find. Decisions belong in a shared record."}
    ]},
    {id:"t1u11-cp12", lesson:"t1u11-l7", level:3, q:"Bilal misses emails from his daughter’s school among about 50 shop newsletters each day. Some he wants to keep reading; most he doesn’t. Which plan works best?", options:[
      {t:"Mark all the newsletters as spam", why:"He signed up for them, so this hides real mail and trains the filter wrongly. Unsubscribing asks the sender to stop."},
      {t:"Create a rule that deletes every email with “offer” in its subject line", why:"Delete rules can hide something important. Start with label or move actions."},
      {t:"Unsubscribe from most, filter the rest, and star the school’s emails", ok:true, why:"Unsubscribing from the ones he doesn’t read cuts the volume. A filter moves the rest out of the inbox. A star or label makes the important sender stand out."},
      {t:"Make 30 folders and sort every email by hand", why:"Lots of folders take time to maintain. Filters and unsubscribing do the sorting automatically."}
    ]},
    {id:"t1u11-cp13", lesson:"t1u11-l4", level:2, q:"Rosa wants five club members to read the new rules document in Google Docs and leave comments, without changing the wording. Nobody else should open it. Which setup fits?", options:[
      {t:"Share with each member as Commenter, with General access set to Restricted", ok:true, why:"Commenter is the lowest role that lets them comment, and Restricted means only the five named people can open it."},
      {t:"Share with each member as Editor, and ask them not to change anything", why:"Editors can change the text and reshare the file. A request isn’t a setting."},
      {t:"Set General access to “Anyone with the link” as Commenter, and post the link in the club chat", why:"Anyone the link is forwarded to could open it, and Rosa wanted only the five members."},
      {t:"Share with each member as Viewer", why:"Viewers can read but can’t comment, so the members couldn’t give feedback."}
    ]},
  ],
  codex:[
   {id:"email-writing", title:"Writing emails that get answered", aka:["email etiquette","subject lines","professional email","undo send"], tags:["email","communication"],
    summary:"A clear subject, one ask with a deadline, a simple structure and a quick check before sending.",
    levels:{
     starter:[
      "Busy people skim. Most emails that go unanswered weren’t ignored on purpose: the reader couldn’t tell what was needed.",
      {list:["**Subject line:** say the topic and the action. “Schedule for 14 Nov: can you cover?” beats “Hi”.","**One ask per email**, with a deadline: “Could you confirm by Wednesday 11 November?”","**Short structure:** greeting, why you’re writing, the context they need, the ask, your name.","**Dates nobody can misread:** “Thursday 12 November”, not 11/12."]},
      "Before sending, check the recipients, the attachment and the tone. Many email apps have **Undo Send**, which holds an email for a few seconds so you can stop it.",
      {key:"Put what you need, and by when, where the reader will see it first: the subject and the first line."}
     ],
     builder:[
      "A reliable structure: **greeting** → **purpose in one line** (ideally the ask) → **only the context needed** → **the ask again with a deadline** (for longer emails) → **close and signature**.",
      {table:[["Element","Tip"],["Subject","Topic + action + date where useful. Update it if the thread changes topic."],["First line","The ask or the purpose. Don’t open with a long apology."],["Body","Short paragraphs, lists for several items, links instead of long explanations"],["Ask","Specific, with who, what and by when; make “no” easy to say"],["Signature","Name, role or group, one or two contact routes; no home address"]]},
      "**Tone across cultures:** formality depends on workplace, sector, country, relationship and person, so don’t guess from names or nationality. Start a little formal with someone new, use the name as they write it, avoid idioms, sarcasm and jokes that don’t translate, and mirror their style once they reply.",
      "**Undo Send** settings differ: Gmail offers 5, 10, 20 or 30 seconds (Settings → See all settings → General); Outlook on the web and the new Outlook for Windows a chosen delay, up to 30 seconds in current versions (Settings → Mail → Compose and reply); Apple Mail 10, 20 or 30 seconds (Mail → Settings → Composing, or Settings → Apps → Mail on iPhone). Thunderbird has no built-in Undo Send; **Send Later** holds a message in the Outbox."
     ],
     pro:[
      "Undo Send is a **delay**, not a recall: the message is held by your provider and only sent when the timer ends. Once delivered, it can’t be pulled back from another provider’s server. Outlook’s **recall** works only when sender and recipient are both on Microsoft 365 work or school accounts in the same organization, and only if the message hasn’t been opened; Microsoft states personal accounts (Outlook.com, Gmail, Hotmail) can’t use it.",
      "Data-protection regulators treat misdirected email as a common cause of personal-data breaches. The UK ICO suggests organizations consider technical measures such as turning off address autocomplete, alerts that warn senders when they use the Cc field, and a send delay to catch errors. Individuals can copy the cheapest one: **add recipients last**.",
      "For readers using a second language or translation tools, plain-language practice helps everyone: one idea per sentence, active voice, concrete verbs, and numbers and dates in unambiguous formats (ISO 8601 such as 2026-11-12, or the month written out). Avoid ALL CAPS, which reads as shouting and is harder to read.",
      "Emails at work are records. They can be disclosed in disputes or data-access requests (Unit 5: {{data-protection-laws}}), forwarded without your knowledge, and archived for years. Write as if the person discussed might one day read it.",
      {tip:"For anything heated, write the draft, don’t send it, and suggest a call. Text strips out tone; a five-minute conversation often resolves what ten emails escalate."}
     ]
    },
    related:["to-cc-bcc","email-attachments-links","phishing","collaboration-norms"],
    read:[{book:"wss", where:"Section 2.3 “Communication and Calendar Applications”: “Essentials of Business Communication” and “Email”"}],
    sources:[{t:"Gmail Help: Send or unsend Gmail messages", url:"https://support.google.com/mail/answer/2645922?hl=en"},{t:"Microsoft Support: Recall an Outlook email message", url:"https://support.microsoft.com/en-us/office/recall-an-outlook-email-message-35027f88-d655-4554-b4f8-6c0729a723a0"},{t:"Apple Support: Unsend emails with Undo Send in Mail on Mac", url:"https://support.apple.com/guide/mail/unsend-emails-with-undo-send-mlhlbf24d020/15.0/mac/13.0"}], checked:"2026-11"},

   {id:"to-cc-bcc", title:"To, Cc, Bcc, Reply All and Forward", aka:["carbon copy","blind carbon copy","reply all","forwarding"], tags:["email","privacy"],
    summary:"Who must act, who is informed, who is hidden, and who your reply or forward reaches.",
    levels:{
     starter:[
      "An email has three address lines:",
      {list:["**To:** people who must read it and act.","**Cc** (carbon copy): people kept informed. Everyone sees them.","**Bcc** (blind carbon copy): people who get a copy, hidden from everyone else."]},
      "When you answer, **Reply** goes only to the sender; **Reply All** goes to the sender and everyone in To and Cc; **Forward** sends the message, with the thread below it, to someone new.",
      "Use Bcc to protect privacy when emailing a group of people who don’t know each other, so their addresses aren’t shared. Before Reply All, ask whether everyone needs your answer. Before forwarding, read the whole thread you’re passing on.",
      {key:"Each line sends a message of its own: To says “act”, Cc says “know”, Bcc says “hidden”."}
     ],
     builder:[
      {table:[["Action","Reaches","Typical mistake"],["Reply","Sender only","Answering only the sender when the group needed your input"],["Reply All","Sender + all To and Cc (never Bcc)","“Thanks!” to 200 people"],["Forward","Anyone you add, with the thread","Passing on earlier comments or personal data the new reader shouldn’t see"]]},
      "**What Bcc recipients see:** their copy shows the To and Cc lines; some apps add “bcc: me”. If **all** recipients are in Bcc, the To line may show “undisclosed recipients”. If a Bcc recipient clicks **Reply All**, their reply goes to the visible recipients, revealing that they had a copy.",
      "**Showing the Bcc field:** Outlook on the web: **Bcc** at the right of the To line (new Outlook also: Options → Show fields → Show Bcc). Gmail: **Bcc** at the right of the To line. Thunderbird: the **Bcc** button above the To field. Apple Mail on Mac: **Header Fields** button → **Bcc Address Field**.",
      "**Forwarding well:** trim the thread, add one line saying why you’re forwarding and what you need, and ask before forwarding anything sent in confidence.",
      "**Introductions:** when you introduce two people, put both in To and say why they should talk. After they reply, step out of the thread (“Moving myself to Bcc”) so you aren’t copied on every message that follows. **Changing topic:** if a thread drifts to a new subject, start a new email with a new subject line, so each topic can be found later."
     ],
     pro:[
      "Bcc is a client-side convenience: the sending app delivers separate copies and leaves Bcc addresses out of the visible headers. It depends on the sender remembering it every time, which is why the UK ICO says Bcc “is not enough on its own” to protect people’s personal information when bulk emails involve sensitive data, and that forgetting it frequently leads to disclosures. For sensitive groups (patients, service users, survivors), use a bulk-email or mailing-list service that sends individual messages, or a mail merge, and test with internal addresses first.",
      "Reply All storms happen when a large distribution list allows replies to everyone: each “please remove me” triggers more. Administrators prevent them by restricting who can post to big lists. If you’re caught in one, the kindest thing is not to reply at all, not even to ask to be removed.",
      "Cc carries social meaning. Copying a manager can read as escalation; copying many people can diffuse responsibility (“someone else will answer”). Put each person who must act in To and name the action for each one in the body.",
      "Forwarding changes context and control. The original sender didn’t choose the new reader; a forwarded thread may include personal data covered by data-protection law. In regulated work (health, education, social care) follow your organization’s rules on what may be forwarded outside the organization.",
      {tip:"A safe group-announcement pattern: your own address in To, everyone else in Bcc, and a first line that says why they’re receiving it and how to stop."}
     ]
    },
    related:["email-writing","email-attachments-links","data-protection-laws"],
    read:[{book:"wss", where:"Section 2.3 “Communication and Calendar Applications”: “Email” (To, Cc, Bcc, Reply, Reply All, Forward)"}],
    sources:[{t:"Microsoft Support: Show, hide, and view the Bcc field in Outlook for Windows", url:"https://support.microsoft.com/en-US/Outlook/mail/show-hide-and-view-the-bcc-blind-carbon-copy-field-in-outlook-for-windows"},{t:"Mozilla Support: Addressing an Email (Thunderbird)", url:"https://support.mozilla.org/kb/addressing-email"},{t:"ICO: Email and security", url:"https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/email-and-security/"}], checked:"2026-11"},

   {id:"email-attachments-links", title:"Attachments or share links?", aka:["attach a file","send a link","large files by email"], tags:["email","files","sharing"],
    summary:"Attach final, small files people need to keep; share a link for work in progress, large files and anything people edit together.",
    levels:{
     starter:[
      "There are two ways to send a file by email:",
      {list:["**Attach it.** Each person gets their own copy inside the email.","**Share a link.** The file stays in your cloud storage, and the link opens that one copy."]},
      "Attach things that are **final and small**: a signed form, a ticket, a PDF invoice. Share a link when people will **edit together**, when the file is **large** (videos, many photos), or when it keeps changing.",
      "Whichever you choose, say in the email what the file is and what you need the reader to do with it.",
      "Links need care: check who the link works for (only the people you choose, or anyone who has it) and whether they can view, comment or edit. Unit 2 explains the settings: {{sharing-permissions}}.",
      {key:"Attachment = everyone gets a copy. Link = everyone uses the same copy."}
     ],
     builder:[
      {table:[["Choose","When","Watch out for"],["Attachment","Final documents; the reader must keep their own copy; the reader can’t use your cloud service","Copies drift apart if anyone edits; size limits; old versions circulating"],["PDF attachment","You want it to look the same everywhere and not be edited easily","Not suitable for collaboration"],["Share link (specific people)","Work in progress; private material","People you forgot to add can’t open it; they may need an account"],["Share link (anyone with the link)","Public, non-sensitive material such as a flyer","Works for anyone it is forwarded to"]]},
      "Mention attachments in the text (“I’ve attached…”); many apps warn you if you mention one and forget to attach it. Name files so the reader understands them (`2026-11-05_garden-schedule.pdf`). If you send a link, say what it is and what you need (“Comment on section 2 by Friday”).",
      "Email providers limit attachment sizes, and some apps offer to upload a large file and send a link instead. When a reader outside your organization can’t open your link, a PDF export is often the simplest fallback.",
      "**A quick decision test:** Will anyone change this file after today? If yes, share a link. Does the reader need to keep their own copy, whatever happens to your account? If yes, attach it (often as a PDF). Is anything in it private? Then share with named people only, never an anyone-link."
     ],
     pro:[
      "Attachments are the most common way malware arrives by email, which is why many organizations block certain file types and why unexpected attachments, even from known senders, deserve suspicion (Unit 3: {{phishing}}). Links have the mirror risk: a fake “shared document” notification leading to a look-alike sign-in page is a common phishing pattern. If a share notification is unexpected, open the service directly rather than clicking.",
      "Links keep control with the owner: you can change permissions, revoke access, and see the current version. Attachments give up control permanently once sent. A sent attachment can be forwarded, edited and kept indefinitely, and there is no way to withdraw it. For confidential material, a named-people link (with expiry, where your plan supports it) is usually safer than an attachment, because access can be withdrawn and is tied to the recipient’s sign-in.",
      "A link also depends on the owner’s account. If the owner leaves an organization or deletes their account, links can break (see {{shared-file-workflow}}). For records that must survive, such as signed agreements, store a final copy (often PDF, or PDF/A for archiving) in the recipient’s own system.",
      {tip:"For external partners, agree once how you’ll exchange files (a shared folder both sides can reach, or PDFs by email) rather than deciding per email."}
     ]
    },
    related:["sharing-permissions","shared-file-workflow","phishing","file-naming"],
    read:[{book:"wss", where:"Section 2.6 “Collaboration”: “File Sharing and Transferring” and “Sharing a Document”"}],
    sources:[{t:"Google Drive Help: Share files from Google Drive", url:"https://support.google.com/drive/answer/2494822?hl=en"},{t:"Microsoft Support: Share files and folders in Microsoft OneDrive", url:"https://support.microsoft.com/en-us/office/share-files-and-folders-in-microsoft-onedrive-9fcc2f7d-de0c-4cec-93b0-a82024800c07"},{t:"Apple Support: Invite others to collaborate in Pages on Mac", url:"https://support.apple.com/guide/pages/tan1b320e5a8/mac"}], checked:"2026-11"},

   {id:"inbox-management", title:"Keeping an inbox under control", aka:["inbox zero","archive vs delete","labels and folders","email search","unsubscribe"], tags:["email","productivity"],
    summary:"Archive instead of delete, keep few folders or labels, search with operators, unsubscribe, and decide once per email.",
    levels:{
     starter:[
      "A big inbox isn’t a failing: it’s a to-do list other people write. The goal is to not miss what matters.",
      {list:["**Archive** finished emails: they leave the inbox but stay searchable. **Delete** only what you’ll never need.","**Keep few folders or labels**, for example Action, Waiting and Reference.","**Search** instead of sorting: most apps can find an email by sender, words or date in seconds.","**Unsubscribe** from lists you no longer read, and **report spam** you never asked for.","**Decide once:** do it, defer it, delegate it or drop it."]},
      "If the inbox is far beyond rescue, archive everything older than a month. Nothing is lost, and you start fresh.",
      {key:"The inbox is for things that still need you. Everything else can be archived and found again."}
     ],
     builder:[
      {table:[["App","Archive goes to","Organize with"],["Gmail","All Mail (`in:archive`)","Labels (several per email)"],["Outlook","Archive folder","Folders and categories"],["Thunderbird","Archives folder (key A), by year or month","Folders and tags"],["Apple Mail","Archive mailbox","Mailboxes and flags"]]},
      "**Useful Gmail search operators:** `from:` `to:` `subject:` `has:attachment` `filename:pdf` `larger:10M` `older_than:1y` `after:2026/01/01` `before:` `\"exact phrase\"` `-word` `OR` `label:` `in:anywhere` (includes Spam and Trash). Dates for `after:`/`before:` use YYYY/MM/DD (or MM/DD/YYYY).",
      "**Outlook** offers a Filters button (From, To, Subject, dates, attachments) and keywords such as `HasAttachment:yes`. **Thunderbird** has a Quick Filter bar for the current folder and a global search. **Apple Mail** builds searches from suggestions such as “From:” and “Subject contains:”.",
      "**Unsubscribe vs spam vs block:** unsubscribe from lists you joined; report spam for unsolicited bulk mail; report phishing for scams; block a single sender (blocking doesn’t unsubscribe you). Gmail’s **Manage subscriptions** page lists frequent senders with an Unsubscribe button.",
      "**A simple routine:** at set times, go through new mail once and decide for each email: **do** it (if it takes a couple of minutes), **defer** it (flag, star or snooze it and put time in your calendar), **delegate** it (forward with a clear ask, then move it to Waiting), or **drop** it (archive, delete or unsubscribe). Three folders or labels, Action, Waiting and Reference, are enough for most people.",
      "**Fresh start:** search `in:inbox older_than:30d` in Gmail (or sort by date in other apps), tick the select box, then select **Select all conversations that match this search** (on a computer; the box alone selects only one page, usually 50), and archive. Nothing is lost, and the routine applies to new mail from today."
     ],
     pro:[
      "Labels and folders model email differently. A folder is a single location; a label is metadata, so one message can belong to several views. Gmail’s Inbox is itself a label, which is why archiving simply removes it. With IMAP, other email apps show Gmail labels as folders, and one email with two labels may appear in two folders (but is stored once).",
      "Search scales better than filing because the cost of filing is paid on every email, while the cost of searching is paid only for the few you need again. Combining operators (`from:landlord has:attachment after:2026/01/01`) narrows results quickly. Note Gmail’s caveat: negative operators match individual messages first, so excluded terms can still appear in returned conversations.",
      "The “decide once” routine draws on popular productivity methods (the two-minute rule comes from David Allen’s *Getting Things Done*). Treat the thresholds as adjustable; the principle is avoiding repeated re-reading.",
      "Storage matters too: in Google accounts, Gmail shares storage with Drive and Photos. `larger:10M` and `older_than:` find the emails worth deleting when space runs short.",
      "Thunderbird’s archive options can file messages into yearly or monthly subfolders, either on the mail server or in local folders; Mozilla notes that local archives help you stay under the server’s storage quota.",
      {tip:"Notifications drive compulsive checking. Allow alerts only from a few important senders and check at set times; Unit 5’s {{digital-wellbeing}} entry explains why this works."}
     ]
    },
    related:["email-rules-filters","search-skills","digital-wellbeing","phishing"],
    read:[{book:"wss", where:"Section 2.3 “Communication and Calendar Applications”: “Microsoft Outlook” and “Gmail” (folders, junk mail and spam)"}],
    sources:[{t:"Gmail Help: Refine searches in Gmail", url:"https://support.google.com/mail/answer/7190?hl=en"},{t:"Gmail Help: Manage your subscriptions in Gmail", url:"https://support.google.com/mail/answer/15621070?hl=en"},{t:"Mozilla Support: Archived Messages (Thunderbird)", url:"https://support.mozilla.org/kb/archived-messages"}], checked:"2026-11"},

   {id:"email-rules-filters", title:"Filters, rules and automatic replies", aka:["email rules","Gmail filters","inbox rules","out of office","vacation responder","automatic replies"], tags:["email","automation"],
    summary:"If-then instructions that sort new mail automatically, and out-of-office replies that answer while you’re away.",
    levels:{
     starter:[
      "A **filter** (Outlook and Apple Mail call it a **rule**) is an instruction your email app follows for every new email: **if** it matches a condition, **then** do something.",
      {ex:"If the email is from news@bakery.example → add the label “Newsletters” and skip the inbox.", label:"Example filter"},
      "Start with filters that **move or label** mail, not ones that delete it, so nothing important disappears.",
      "Good first filters sort newsletters, shop offers and app notifications out of the inbox.",
      "An **out-of-office reply** (Gmail: vacation responder; Outlook: automatic replies) answers emails while you’re away. Say when you’re back and who to contact for urgent matters. Don’t say where you are or that your home is empty: the reply goes to strangers too.",
      {key:"Let the computer sort the routine mail, so your inbox shows what needs a human."}
     ],
     builder:[
      {table:[["App","Create a filter or rule","Out-of-office"],["Gmail","Search options → From (etc.) → **Create filter** → choose actions","Settings → See all settings → General → **Vacation responder**"],["Outlook (web, new Windows app)","Right-click an email → **Rules → Create rule**; manage in Settings → Mail → Rules","Settings → Account(s) → **Automatic replies**"],["Thunderbird","Right-click the sender → **Create Filter From…**, or Tools → Message Filters","Set it on your provider’s website"],["Apple Mail (Mac)","Mail → Settings → **Rules** → Add Rule","Provider’s website (iCloud Mail: icloud.com → Settings → Auto-Reply)"]]},
      "**When filters run:** Gmail filters apply to new mail unless you check the option to apply them to matching conversations; Thunderbird filters run when mail is checked, with **Run Now** for existing mail; Apple Mail rules run only while Mail is open on that Mac.",
      "**Out-of-office details:** Gmail replies to a sender the first time they write, then again only after four days or if you edit the message, and doesn’t reply to mail in Spam or from mailing lists. Outlook can limit replies to a time period and, for work accounts, send a different message outside the organization.",
      "**Practice safely:** create one filter for a newsletter you receive, check after a week that it caught the right emails and nothing else, then add more. Name each filter by purpose, and look through your rules list a few times a year: delete the ones you no longer need and any you don’t recognize."
     ],
     pro:[
      "Server-side versus client-side matters. Rules stored by the provider (Gmail filters, Outlook mailbox rules) run even when your devices are off. Rules that are stored in a desktop app (Apple Mail rules, Thunderbird filters on most setups) run only when that app is open and checking mail, so they’re unsuitable for out-of-office replies. Mozilla’s help article advises against Thunderbird template-reply filters for vacations for that reason and for safety concerns, and recommends the provider’s own auto-reply.",
      "Attackers who gain access to a mailbox commonly create **forwarding or hiding rules**: forwarding all mail to an outside address, or moving replies from a target’s bank to an obscure folder so a fraud goes unnoticed. Review rules and forwarding settings periodically; an unexplained rule is a sign of account compromise and calls for a password change, two-step verification ({{mfa}}) and a check of recovery details.",
      "Order and conflicts: Outlook processes rules in order and offers **Stop processing more rules**; Thunderbird lets you filter before or after junk classification. Design rules from specific to general.",
      "Automatic replies can leak information: travel plans, absence dates and internal contacts help social engineers. Keep external messages minimal and use the internal-only message option where available.",
      {tip:"Name your filters by purpose (“Newsletters → skip inbox”) so you, or a colleague covering for you, can understand them later."}
     ]
    },
    related:["inbox-management","social-engineering","mfa"],
    read:[{book:"wss", where:"Section 2.3 “Communication and Calendar Applications”: “Microsoft Outlook” and “Gmail”"}],
    sources:[{t:"Gmail Help: Create rules to filter your emails", url:"https://support.google.com/mail/answer/6579?hl=en"},{t:"Microsoft Support: Use rules in new and classic Outlook for Windows", url:"https://support.microsoft.com/office/8400435c-f14e-4272-9004-1548bb1848f2"},{t:"Microsoft Support: Send automatic out of office replies from Outlook.com or Outlook on the web", url:"https://support.microsoft.com/topic/0c193ab0-b9e1-4058-84be-a5b014242290"}], checked:"2026-11"},

   {id:"calendar-invites", title:"Calendar invitations and meetings", aka:["meeting invites","RSVP","agenda","free/busy","scheduling"], tags:["calendar","meetings"],
    summary:"Invitations are emails carrying an event; good ones have a clear title, the link or place, and an agenda, and every guest answers.",
    levels:{
     starter:[
      "A calendar invitation is an email with an event attached. Guests answer **Yes, No or Maybe** (Google) or **Accept, Tentative or Decline** (Outlook, Thunderbird), and the organizer’s calendar counts the replies.",
      {list:["Give the event a **clear title** and put the **video link or address** in it.","Add a short **agenda**: purpose, topics, decisions needed, what to read first.","**Answer every invitation**, even with No.","Before sending, ask whether it needs to be a meeting at all: information can go by email, comments in a shared document, quick questions in chat."]},
      "For a recurring event, check whether a change applies to one event or the whole series before you answer.",
      {key:"A meeting is worth everyone’s time only when people need to discuss or decide something together."}
     ],
     builder:[
      "Invitations use the iCalendar standard (`.ics`), so they work between Google Calendar, Outlook, Thunderbird and Apple Calendar. You can invite anyone with an email address, even if they don’t use Google Calendar; they can answer from the invitation email.",
      {table:[["Task","Google Calendar","Outlook (web / new Windows)"],["Invite","Edit the event → add people under **Guests** → Save → Send","New event → add attendees → Send"],["Find a time","**Find a time** (needs shared calendars or the same organization)","**Scheduling Assistant**"],["Propose another time","Arrow next to **Maybe** → propose a new time","**Propose new time**"]]},
      "Thunderbird’s calendar (built in since Thunderbird 38): New Event → **Invite Attendees** → check **Notify attendees**. Apple Calendar: open the event → **Add Invitees**.",
      "**Recurring events:** responding or editing asks whether the change applies to this event or all events. **Free/busy** sharing lets colleagues see when you’re busy without seeing details; mark private events as private.",
      "End meetings with **decisions and actions** (who, what, by when) and share brief notes.",
      {ex:"Title: Food bank volunteers: December schedule (30 min)\nPurpose: agree the December schedule and Saturday leads\n1. Changes since November (5 min)\n2. Saturday leads (15 min)\n3. Holiday hours: decision (10 min)\nBefore: add your availability to the schedule sheet", label:"An agenda inside an invitation", mono:true}
     ],
     pro:[
      "Calendars store events with a time zone (internally in UTC) and display them in each viewer’s zone, so the organizer’s zone setting matters: an event created in the wrong zone shows at the wrong time for everyone. Google notes that events far in the past or future may not reflect daylight-saving rule changes. See {{time-zones}}.",
      "Calendar spam is a real attack: some calendars add invitations automatically, so scammers send events with links (“Invoice overdue”). Most calendars let you limit automatic adding to known senders; don’t click links in unexpected invitations.",
      "Privacy: shared calendars can reveal more than intended (patient names in titles, home addresses, travel). OpenStax’s *Workplace Software and Skills* recommends adjusting calendar privacy so others see only your availability where appropriate. Use private events for personal appointments on a work calendar.",
      "Meeting cost is real: a one-hour meeting with eight people consumes eight hours of work. Practices that help: default to shorter meetings, publish an agenda with the invitation, invite only decision-makers and contributors (others get notes), and cancel recurring meetings that no longer earn their place. The agenda doubles as a test: if you can’t write one, the meeting probably isn’t ready.",
      {tip:"For groups outside one organization, a simple poll of three or four options is often faster than everyone sharing calendars."}
     ]
    },
    related:["time-zones","video-meetings","collaboration-norms"],
    read:[{book:"wss", where:"Section 2.3 “Communication and Calendar Applications”: “Calendar Applications”"}],
    sources:[{t:"Google Calendar Help: Invite people to your Calendar event", url:"https://support.google.com/calendar/answer/37161?hl=en"},{t:"Google Calendar Help: Respond to event invitations", url:"https://support.google.com/calendar/answer/37135"},{t:"Mozilla Support: Inviting Other People to Events (Thunderbird)", url:"https://support.mozilla.org/en-US/kb/inviting-other-people-events"}], checked:"2026-11"},

   {id:"time-zones", title:"Time zones, UTC and daylight saving", aka:["UTC","GMT","time difference","daylight saving time","summer time","DST"], tags:["calendar","time"],
    summary:"Convert through UTC using each place’s offset, and remember that offsets change where clocks move for daylight saving.",
    levels:{
     starter:[
      "Different places use different clock times. To compare them, the world uses **UTC** (Coordinated Universal Time) as the reference. Each place has an **offset**: how many hours ahead (+) or behind (−) UTC it is. Tokyo is UTC+9; New York is UTC−5 in winter.",
      "To convert, go through UTC in two steps. **Step 1:** if the first place is behind UTC (−), add the hours; if it is ahead (+), take them away. **Step 2:** if the second place is ahead of UTC, add its hours; if it is behind, take them away. As a formula: local time − offset = UTC, then UTC + the other offset = their time. If the answer passes 24:00, take away 24 and it is the next day.",
      {ex:"09:00 in New York (UTC−5) = 14:00 UTC = 19:30 in Mumbai (UTC+5:30).", label:"Example"},
      "**Daylight saving time** moves clocks forward in spring and back in the fall in some places, changing their offset. Many places never do it, and those that do change on different dates.",
      "Your calendar converts times for you, as long as your device’s time zone is set correctly.",
      {key:"Write times with a city or UTC, not an abbreviation, and let calendar invitations do the converting."}
     ],
     builder:[
      "Not all offsets are whole hours: India is UTC+5:30, Nepal UTC+5:45. And a conversion can change the date: 14:00 UTC on a Tuesday is 03:00 on Wednesday in Auckland in November (UTC+13).",
      {table:[["Where","Daylight saving 2026"],["United States (most states)","Second Sunday of March (8 Mar) to first Sunday of November (1 Nov), changing at 02:00 local time. Hawaii and most of Arizona don’t change."],["European Union and UK","Last Sunday of March (29 Mar) to last Sunday of October (25 Oct), at 01:00 UTC"],["Southern hemisphere places that use it (e.g. New Zealand, parts of Australia, Chile)","Roughly September/October to April"],["Many places (e.g. Nigeria, Kenya, India, China, Japan)","No daylight saving"]]},
      "Because the US and Europe change on different dates, the London–New York gap is 4 hours instead of 5 for about four weeks each year (in 2026, 8–28 March and 25–31 October).",
      "**Abbreviations are ambiguous:** CST is used for US Central Standard Time and China Standard Time, among others. Use a city name or UTC. In calendars, set your primary time zone correctly and add a secondary zone or world clock for places you work with.",
      "Google Calendar: Settings → General → Time zone → Show additional time zones. Outlook (web and new Windows app): Settings → Calendar → View → Add time zone. Apple Calendar on Mac: Calendar → Settings → Advanced → Turn on time zone support."
     ],
     pro:[
      "UTC is computed by the BIPM (International Bureau of Weights and Measures) from atomic clocks in more than 80 laboratories worldwide; national labs such as NIST maintain local realizations like UTC(NIST). GMT is often used loosely for UTC+0, but it is the name of a time zone (the UK’s winter time), not the scientific standard; UTC itself never shifts for summer.",
      "Time-zone rules are set by governments and change: countries have abolished, adopted or moved daylight saving, sometimes at short notice. Software uses the IANA time zone database (zone names such as `America/Mexico_City`, `Asia/Kolkata`), updated several times a year; device and app updates carry these changes. Events created before a rule change may display at the wrong time, which Google Calendar’s help warns about.",
      "For data and logs, store timestamps in UTC with an explicit offset (ISO 8601, e.g. `2026-11-17T14:00:00Z` or `2026-11-17T09:00:00-05:00`) and convert only for display. For recurring meetings, decide which zone “owns” the time: a 10:00 New York meeting shifts by an hour for London participants for a few weeks each spring and fall, while an event fixed in UTC moves for everyone who observes daylight saving.",
      "Ambiguous local times exist: when clocks go back, a time such as 01:30 happens twice; when they go forward, some times don’t exist at all. Avoid scheduling in those hours on change days.",
      {tip:"When an important deadline crosses zones, state it three ways: local time with city, UTC, and the date in words, e.g. “17:00 Lagos time (16:00 UTC), Friday 20 November”."}
     ]
    },
    related:["calendar-invites","video-meetings","collaboration-norms"],
    read:[{book:"wss", where:"Section 2.3 “Communication and Calendar Applications”: “Challenges of Digitized Collaboration” (scheduling across time zones)"}],
    sources:[{t:"NIST: Time and Frequency from A to Z, D (Daylight Saving Time)", url:"https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-d"},{t:"Directive 2000/84/EC on summer-time arrangements (legislation.gov.uk)", url:"https://www.legislation.gov.uk/eudr/2000/84/pdfs/eudr_20000084_adopted_en.pdf"},{t:"Google Calendar Help: Use Google Calendar in different time zones", url:"https://support.google.com/calendar/answer/37064?hl=en"}], checked:"2026-11"},

   {id:"video-meetings", title:"Video calls that work", aka:["online meetings","Zoom","Teams meetings","Google Meet","screen sharing","captions","recording"], tags:["meetings","video"],
    summary:"Know mute, camera, screen-share and captions controls; share a window, not your screen; ask before recording.",
    levels:{
     starter:[
      "Before a call, test your microphone and camera in the app’s preview, and find the **mute**, **camera**, **share** and **captions** buttons.",
      {list:["**Mute** when you’re not speaking; unmute before you talk.","**Camera:** follow the organizer’s expectations; it’s fine to say if you need it off.","**Share one window**, not your whole screen, and turn on Do Not Disturb first.","**Turn on captions**: they help people who are Deaf or hard of hearing, people listening in a second language, and anyone on a poor connection.","**Ask before recording**, and say where the recording will go."]},
      "If something doesn’t work, Unit 7 has a checklist: {{audio-video-calls}}.",
      {key:"Everyone in a call should be able to hear, follow and take part, and nobody should be recorded without agreeing."}
     ],
     builder:[
      {table:[["Action","Zoom (Win · Mac)","Teams (Windows)","Google Meet (Win/ChromeOS · Mac)"],["Mute / unmute","Alt+A · Cmd+Shift+A","Ctrl+Shift+M","Ctrl+D · Cmd+D"],["Camera on/off","Alt+V · Cmd+Shift+V","Ctrl+Shift+O","Ctrl+E · Cmd+E"],["Other","Share button","Share screen Ctrl+Shift+E; raise hand Ctrl+Shift+K","Captions C; raise hand Ctrl+Alt+H · Ctrl+Cmd+H"]]},
      "Zoom’s shortcuts work when Zoom is the active window; some can be made global (working even when Zoom isn’t in front) in its keyboard-shortcut settings. Teams sets your status to Do not disturb while you share your screen by default.",
      "**Before an important call:** check the link and time zone in the invitation; test the microphone, speakers and camera in the app’s preview; close apps that might pop up notifications; plug in your laptop; and have a phone number or chat ready in case the connection fails. If you’ll present, open the file you’ll share in its own window.",
      "**Captions:** Google Meet turns captions on with [[kbd:C]]; Teams and Zoom have captions or CC buttons, sometimes under More. Automatic captions make mistakes with names and jargon, so spell out key terms in the chat.",
      "**Etiquette that travels well:** join a minute early, mute in larger calls, use the raise-hand button or chat to take turns, say your name before speaking on audio, and keep side conversations out of the main chat. OpenStax’s *Workplace Software and Skills* adds: check your connection and software beforehand, verify meeting links, use meeting passwords and review security settings."
     ],
     pro:[
      "**Recording and transcription** capture personal data: voices, faces, names, opinions. OpenStax advises avoiding recording in most business settings without the express approval of all parties, warns that some tools can record silently with no indicator, and notes that recording laws vary by location. Some jurisdictions require all parties to consent to recording a conversation; others require only one. Workplace policies (and data-protection law where it applies) add rules on storage, access and deletion. AI note-takers and automatic transcripts are recordings in all but name.",
      "Good practice: announce recording in the invitation, state purpose, storage location, who can access it and the deletion date; offer a way to participate without being recorded (camera off, contribute in writing); start the recording only after asking; and stop it for sensitive discussion.",
      "**Accessibility:** live captions are machine-generated and make mistakes with names, accents and jargon; for formal events consider human captioning (CART) or sign-language interpretation, and share slides beforehand. Describe what you’re showing when you share a screen (“I’m on the second tab, the totals column”).",
      "**Security:** use waiting rooms or lobbies for public events, restrict screen sharing to hosts in large meetings, and don’t post meeting links publicly unless the event is public.",
      {tip:"Share a specific window rather than the whole screen: notifications, other tabs and files on your desktop stay private."}
     ]
    },
    related:["calendar-invites","audio-video-calls","time-zones"],
    read:[{book:"wss", where:"Section 2.6 “Collaboration”: “Collaborative Meetings”, “Professional Meeting Etiquette” and “Ethical Considerations for Recording”"}],
    sources:[{t:"Google Meet Help: Keyboard shortcuts for Google Meet", url:"https://support.google.com/a/users/answer/9896256?hl=en"},{t:"Microsoft Support: Keyboard shortcuts for Microsoft Teams for personal and small business use", url:"https://support.microsoft.com/en-US/accessibility/teams/keyboard-shortcuts-for-microsoft-teams-for-personal-and-small-business-use"},{t:"Microsoft Support: Change your status in Microsoft Teams", url:"https://support.microsoft.com/en-US/teams/notifications-settings/change-your-status-in-microsoft-teams"}], checked:"2026-11"},

   {id:"shared-file-workflow", title:"Working on one shared copy", aka:["co-editing","collaborative editing","file ownership","shared drives","suggesting mode"], tags:["collaboration","files","cloud"],
    summary:"Keep one copy in the cloud, give the lowest role that works, suggest rather than overwrite, and know who owns each file.",
    levels:{
     starter:[
      "Emailing a file to five people creates five copies that drift apart. Sharing a link to **one copy in the cloud** means everyone edits the same file, and the app keeps every version.",
      "Name shared files by what they contain and when, not by status: `2026-11_garden-budget.xlsx`, not `budget_FINAL2.xlsx`.",
      {list:["Give each person the **lowest role** that works: view, comment or edit. Unit 2 explains the settings: {{sharing-permissions}}.","Use **suggestions** (Google Docs: Suggesting; Word: Reviewing; LibreOffice and Pages: Track Changes) when changing someone else’s text.","Use **version history** to see who changed what and to go back ({{version-history}}).","Know **who owns** each important file: if the owner’s account is deleted, the file can go with it."]},
      {key:"One copy, clear roles, visible changes, and an owner who isn’t about to leave."}
     ],
     builder:[
      {table:[["App","Read","Comment/suggest","Edit"],["Google Docs, Sheets, Slides","Viewer","Commenter","Editor"],["Word, Excel, PowerPoint (OneDrive)","Can view","Can review (Word; work or school OneDrive)","Can edit"],["Pages, Numbers, Keynote (iCloud)","View only","(no separate role)","Can make changes"]]},
      "LibreOffice Writer has no built-in sharing; share the file from a cloud service and agree that one person edits at a time, or exchange copies with **Edit → Track Changes → Record** turned on.",
      "**Ownership rules (Google):** personal accounts can transfer ownership only to someone the file is already shared with, who must accept, and not to a work or school account; after transfer the old owner becomes an Editor. Work and school accounts transfer within the organization, and admins can transfer a departing user’s files. **Shared drives** belong to the organization: files people added stay when they leave.",
      "**Microsoft 365:** when a user is deleted, their manager gets access to the OneDrive by default; after the retention period (30 days by default) it is deleted, and shared content stops being available. Team files belong in Teams or SharePoint sites, not a personal OneDrive.",
      "**Suggesting in each app:** Google Docs: Editing menu (top right) → Suggesting (phone app: ⋮ → Suggest changes). Word for the web: mode menu → Reviewing. LibreOffice Writer: Edit → Track Changes → Record. Pages on Mac: Edit → Track Changes. Anyone with edit access (often the author; it doesn’t have to be the owner) can accept or reject suggestions. Unit 8 explains reviewing in depth: {{track-changes-comments}}."
     ],
     pro:[
      "Ownership determines lifecycle. In consumer services a file’s survival is tied to one person’s account: their storage quota, their account security, their decision to delete. Groups that depend on files (charities, clubs, families) should hold them in a group-controlled location, with at least two people able to administer it and the credentials kept in a password manager with two-step verification.",
      "Version history is not a backup: it is kept in the same account and service as the file, and retention is limited. It also preserves deleted content: earlier drafts, removed names or figures remain visible to anyone with edit access. Before sharing externally, share a fresh copy or a PDF.",
      "Concurrency: cloud editors merge simultaneous edits in near real time, but files synced to a desktop folder and opened in desktop apps can produce conflict copies when two people edit offline. Office desktop apps support co-authoring on OneDrive or SharePoint files; LibreOffice does not co-author files stored this way, so agree on locking or turn-taking.",
      "Governance in organizations: apply least privilege, review external sharing regularly, prefer named-person sharing over anyone-links for personal data, and include “transfer files and links” in every leaver checklist.",
      {tip:"When a project ends, tidy up: remove people who no longer need access, set links back to restricted, and move the final version to its long-term home."}
     ]
    },
    related:["sharing-permissions","version-history","track-changes-comments","file-naming","backup"],
    read:[{book:"wss", where:"Section 2.6 “Collaboration”: “Collaborative Work” and “Sharing a Document”"}],
    sources:[{t:"Google Drive Help: Make someone else the owner of your file", url:"https://support.google.com/drive/answer/2494892?hl=en"},{t:"Google Workspace: What are shared drives?", url:"https://support.google.com/a/users/answer/7212025?hl=en"},{t:"Microsoft Learn: OneDrive retention and deletion", url:"https://learn.microsoft.com/en-us/OneDrive/retention-and-deletion"}], checked:"2026-11"},

   {id:"chat-tools", title:"Team chat: channels, threads and mentions", aka:["Slack","Microsoft Teams chat","Google Chat","instant messaging","channels","threads"], tags:["chat","collaboration"],
    summary:"Workspaces hold channels for topics; reply in threads; @mention the person who must act; set your status.",
    levels:{
     starter:[
      "Team chat tools, such as Microsoft Teams, Slack, Google Chat and Zoom’s team chat, are for quick questions and updates inside a group.",
      {list:["**Channels** (Google Chat: spaces) are shared rooms for a topic or group, with a history new people can read.","**Direct messages** are for one person or a small private group.","**Threads** keep replies to one message together.","**@mentions** notify a specific person. @channel (everyone in the channel) or @here (only people active now) notify many people: use them rarely.","**Status** (Available, Busy, Do not disturb…) hints whether you’ll reply soon."]},
      "Small informal groups often use Signal or WhatsApp instead. They’re simpler but have no channels. Check who can see your phone number: Signal hides it by default from people who don’t already have it. WhatsApp started adding usernames in 2026, but in an ordinary WhatsApp group other members can usually still see your number.",
      {key:"Put work talk in the right channel, reply in threads, and mention only the people who need to act."}
     ],
     builder:[
      {table:[["Concept","Teams","Slack","Google Chat"],["Group","Team","Workspace","(organization)"],["Topic room","Channel","Channel","Space"],["Private conversation","Chat","Direct message","Direct message"],["Notify many people","@team, @channel","@channel (all in the channel), @here (only those active now), @everyone (#general only)","@all"]]},
      "**Status:** Teams offers Available, Busy, Do not disturb, Be right back, Appear away and Appear offline, with a **Duration** option; it sets some statuses automatically (Busy in a call, Do not disturb while presenting). Google Chat offers Automatic, Do not disturb and Set as away. Slack lets you set a status message and **pause notifications** or set a **notification schedule**.",
      "**Free plans:** Slack’s free workspaces show only the last 90 days of messages and files (OpenStax’s 2023 description of a 10,000-message limit is out of date), and items older than a year are deleted. Don’t keep decisions only in chat.",
      "**Using threads and mentions well:** reply in the thread under the message you’re answering; mention one person when you need them to see or do something, and say what (“@Priya can you confirm the room by Thursday?”); keep broadcast mentions for news everyone needs soon. Use emoji reactions (👍, ✅) to acknowledge without adding a message.",
      "**Channels or direct messages?** Put work conversations in the relevant channel so others can find and learn from them; keep direct messages for personal or sensitive matters."
     ],
     pro:[
      "Chat in organizational accounts is a business record. Administrators can typically retain, search and export messages for legal or compliance reasons, and OpenStax reminds readers that communication on company equipment may be recorded and accessed by the organization. Treat channels as semi-public: no passwords, health information or performance issues.",
      "Information architecture matters as teams grow: name channels consistently (`#proj-garden`, `#team-volunteers`, `#announce-…`), make announcement channels post-only for most members, archive dead channels, and pin key links (the team agreement, the schedule). Default to public channels over private ones so knowledge stays discoverable, except where confidentiality requires otherwise.",
      "Mentions are the main interrupt mechanism. Broadcast mentions in large channels cost many people’s attention; many organizations restrict who may use them. Encourage emoji reactions as lightweight acknowledgment instead of “thanks” replies.",
      "Consumer messengers for groups carry different privacy trade-offs: phone-number visibility, cloud backups of chats outside end-to-end encryption in some configurations, and admin powers. Signal hides your number by default from people who don’t already have it saved, and offers optional usernames for making contact. Before creating a group on a consumer messenger, ask whether members are comfortable sharing their numbers with each other.",
      {tip:"When a chat discussion reaches a decision, write it in the shared document or plan, and post a link back in the thread."}
     ]
    },
    related:["collaboration-norms","shared-file-workflow","digital-wellbeing"],
    read:[{book:"wss", where:"Section 2.3 “Communication and Calendar Applications”: “Instant Chat/Messaging (IM) Applications”, “Microsoft Teams” and “Slack”"}],
    sources:[{t:"Slack Help Center: Usage limits for free workspaces", url:"https://slack.com/help/articles/115002422943"},{t:"Microsoft Support: Change your status in Microsoft Teams", url:"https://support.microsoft.com/en-US/teams/notifications-settings/change-your-status-in-microsoft-teams"},{t:"Google Chat Help: Change your availability status in Google Chat", url:"https://support.google.com/chat/answer/9093489"}], checked:"2026-11"},

   {id:"collaboration-norms", title:"Choosing channels and team norms", aka:["asynchronous communication","async work","working across time zones","notification boundaries","team agreement"], tags:["collaboration","communication","wellbeing"],
    summary:"Use the right tool for each message, write so people can answer later, and agree reply times, quiet hours and an urgent route.",
    levels:{
     starter:[
      "Pick the tool by what the message needs:",
      {list:["**Call or meeting:** urgent, needs discussion, or sensitive.","**Chat:** quick questions and updates inside a team.","**Email:** formal, external, or needs a record.","**Shared document:** something many people build or keep."]},
      "Much teamwork is **asynchronous**: people reply when they can. Write messages that can be answered without follow-up questions: context, the ask, the deadline (with time zone), a link.",
      "Protect focus and rest with **Do not disturb** or a notification schedule, and agree how to reach someone in a real emergency.",
      "Teams work better when these expectations are written down together: which tool for what, how fast people reply, quiet hours, and the route for genuine emergencies.",
      {key:"Most friction comes from unspoken expectations. Write them down together."}
     ],
     builder:[
      "**A good asynchronous message** contains: greeting and question together (not a lone “Hi”), context, the specific ask, a deadline with time zone, links to files, how urgent it is and what happens if there’s no answer.",
      "**A team communication agreement** (kept in a shared document) usually covers: which tool for what; expected reply times per tool; working hours and time zones; quiet hours; the urgent route (often a phone call); where files and decisions are kept; meeting rules (agenda, notes).",
      {table:[["Tool","Notification setting"],["Slack","Pause notifications; notification schedule (Preferences, Working hours, Allow notifications)"],["Microsoft Teams","Status Do not disturb, with a Duration"],["Google Chat","Status Do not disturb"],["Phone","Focus (iPhone) or Do Not Disturb (Android), with exceptions for a few callers"]]},
      "Many tools can schedule a message for the reader’s morning, a courtesy when you work late.",
      {ex:"Hard to answer: “Hi Mei, are you there?”\nEasy to answer: “Hi Mei, can you check the price in row 12 of the order sheet (link)? I need to order by 15:00 UTC Thursday. If it’s right, a 👍 is enough.”", label:"Rewriting a message for asynchronous work"},
      "When a chat conversation goes round in circles, move it: a short call for the disagreement, then a line in the shared document recording the decision."
     ],
     pro:[
      "Synchronous tools (calls, meetings, instant chat) favor people in the same time zone and with uninterrupted schedules. Asynchronous defaults widen participation: across zones, for carers and part-time staff, and for people who process information better in writing or in a second language. The cost is latency, which good message design minimizes.",
      "Status indicators are weak signals. Presence based on activity (keyboard, calendar) can mislead in both directions, and treating a green dot as availability on demand undermines focus time. Some organizations and jurisdictions have adopted “right to disconnect” policies or laws limiting expectations of out-of-hours contact; check what applies to your workplace.",
      "Decision records prevent re-litigation: record decisions with date, owner and rationale in a durable place (a decisions log in the shared drive), and link to it from chat. Free chat plans with limited history make this essential.",
      "Measure what matters: if people regularly miss information, ask where they expected to find it, and move it there, rather than adding more notifications.",
      "Inclusive norms: write in plain language, avoid culture-specific idioms, rotate meeting times across zones, caption calls, and share agendas and materials in advance so people can prepare in their own time.",
      {tip:"Review the team agreement after a month or two. Norms that don’t fit real work get ignored; norms that are revisited get followed."}
     ]
    },
    related:["chat-tools","calendar-invites","time-zones","digital-wellbeing"],
    read:[{book:"wss", where:"Section 2.3 “Communication and Calendar Applications”: “Communication in the Digitized Office” and “Challenges of Digitized Collaboration”"}],
    sources:[{t:"Slack Help Center: Pause your Slack notifications", url:"https://slack.com/help/articles/214908388"},{t:"Microsoft Support: Change your status in Microsoft Teams", url:"https://support.microsoft.com/en-US/teams/notifications-settings/change-your-status-in-microsoft-teams"},{t:"Google Chat Help: Change your availability status in Google Chat", url:"https://support.google.com/chat/answer/9093489"}], checked:"2026-11"}
  ],
  terms:[
   {id:"email-client", term:"Email client", def:"The app or website you use to read and write email, such as Outlook, Gmail, Thunderbird or Apple Mail. Your messages are stored by your email provider, so several clients can show the same inbox.", codex:"email-writing"},
   {id:"subject-line", term:"Subject line", def:"The short title of an email, shown in the inbox. A good one names the topic and the action needed, so the reader knows what it is before opening it.", codex:"email-writing"},
   {id:"signature", term:"Email signature", def:"A short block added automatically to the end of your emails: your name, role or group, and one or two ways to reach you.", codex:"email-writing"},
   {id:"undo-send", term:"Undo Send", def:"A setting that holds an email for a few seconds after you press Send, with a button to cancel it. Once the delay ends, the email has gone.", codex:"email-writing"},
   {id:"cc", term:"Cc (carbon copy)", def:"The address line for people who should be kept informed but don’t need to act. Every recipient can see who was copied.", codex:"to-cc-bcc"},
   {id:"bcc", term:"Bcc (blind carbon copy)", def:"The address line for people who get a copy without the other recipients seeing their address. Used to protect privacy when emailing groups.", codex:"to-cc-bcc"},
   {id:"reply-all", term:"Reply All", def:"Answering the sender and everyone in the To and Cc lines (not Bcc). Right when everyone needs your answer; noise when only the sender does.", codex:"to-cc-bcc"},
   {id:"forward", term:"Forward", def:"Sending an email you received, including the thread below it, on to someone new. Read the whole thread first.", codex:"to-cc-bcc"},
   {id:"mailing-list", term:"Mailing list", def:"A service or group address that sends one message to many subscribers, each getting their own copy, often with an unsubscribe link. Safer than a long Bcc list for large or sensitive groups.", codex:"to-cc-bcc"},
   {id:"attachment", term:"Attachment", def:"A file sent inside an email. Every recipient gets their own separate copy, unlike a share link, which points everyone to one copy.", codex:"email-attachments-links"},
   {id:"archive", term:"Archive (email)", def:"Moving an email out of the inbox while keeping it, so it stays searchable. Safer than deleting for anything you might need again.", codex:"inbox-management"},
   {id:"label-folder", term:"Label or folder", def:"Two ways to organize email. A folder holds an email in one place, like a drawer; a label is a tag, so one email can carry several (Gmail uses labels).", codex:"inbox-management"},
   {id:"spam", term:"Spam", def:"Unwanted bulk email you never asked for. Reporting it moves it to the Spam folder and helps your provider catch similar mail.", codex:"inbox-management"},
   {id:"unsubscribe", term:"Unsubscribe", def:"Asking a mailing list you joined to stop sending to you, using the app’s Unsubscribe button or the link in the email’s footer (only for senders you trust).", codex:"inbox-management"},
   {id:"email-filter", term:"Email filter (rule)", def:"An if-then instruction your email app follows automatically for new mail, such as “if it’s from this newsletter, label it and skip the inbox”. Outlook and Apple Mail call them rules.", codex:"email-rules-filters"},
   {id:"out-of-office", term:"Out-of-office reply", def:"An automatic reply sent while you’re away, saying when you’re back and who to contact. Gmail calls it a vacation responder; Outlook calls it automatic replies.", codex:"email-rules-filters"},
   {id:"calendar-invite", term:"Calendar invitation", def:"An email carrying an event in a standard format (iCalendar, .ics), with buttons to accept or decline. It works between different calendar apps.", codex:"calendar-invites"},
   {id:"rsvp", term:"RSVP", def:"Your answer to an invitation: Yes, No or Maybe (Google), or Accept, Tentative or Decline (Outlook). From the French “répondez s’il vous plaît”, please reply.", codex:"calendar-invites"},
   {id:"free-busy", term:"Free/busy", def:"Calendar information that shows when someone is busy without showing what they’re doing, used to find a meeting time.", codex:"calendar-invites"},
   {id:"agenda", term:"Agenda", def:"A short plan for a meeting: its purpose, the topics with rough times, decisions needed and anything to read first. Best put in the invitation.", codex:"calendar-invites"},
   {id:"time-zone", term:"Time zone", def:"A region that uses the same clock time. Places in different zones see different local times at the same moment.", codex:"time-zones"},
   {id:"utc", term:"UTC (Coordinated Universal Time)", def:"The world’s reference time, calculated from atomic clocks in many countries. It never changes for summer, so it’s a safe way to state times across zones.", codex:"time-zones"},
   {id:"utc-offset", term:"UTC offset", def:"How many hours (and sometimes minutes) a local time is ahead of (+) or behind (−) UTC, such as UTC+9 for Tokyo or UTC+5:30 for India.", codex:"time-zones"},
   {id:"daylight-saving", term:"Daylight saving time", def:"Moving clocks forward an hour in spring and back in the fall, which changes a place’s UTC offset. Many places don’t use it, and those that do change on different dates.", codex:"time-zones"},
   {id:"video-call", term:"Video call", def:"A live meeting over the internet with sound and, usually, video, using apps such as Zoom, Microsoft Teams or Google Meet.", codex:"video-meetings"},
   {id:"mute", term:"Mute", def:"Turning off your microphone in a call so others can’t hear you. Unmute before you speak.", codex:"video-meetings"},
   {id:"screen-share", term:"Screen sharing", def:"Showing your screen, or one window, to others in a call. Sharing a single window keeps notifications and other files private.", codex:"video-meetings"},
   {id:"recording-consent", term:"Recording consent", def:"Agreement from the people in a call before it is recorded or transcribed. Laws and workplace policies on recording differ between places.", codex:"video-meetings"},
   {id:"file-owner", term:"File owner", def:"The account a cloud file belongs to, usually whoever created it. The owner controls access and can delete it; if their account is deleted, the file may go too.", codex:"shared-file-workflow"},
   {id:"shared-drive", term:"Shared drive", def:"A storage space that belongs to an organization or team rather than one person (Google’s shared drives; in Microsoft 365, team and SharePoint sites). Files stay when people leave.", codex:"shared-file-workflow"},
   {id:"chat-channel", term:"Channel", def:"A shared chat room for one topic, project or group, with a history that members can read back. Google Chat calls them spaces.", codex:"chat-tools"},
   {id:"direct-message", term:"Direct message", def:"A private chat with one person or a small group, outside the shared channels. Called a DM in Slack and a chat in Teams.", codex:"chat-tools"},
   {id:"thread", term:"Thread", def:"An email and all the replies to it, or a chat message and the replies attached to it, shown together so separate conversations don’t get tangled.", codex:"chat-tools"},
   {id:"mention", term:"@mention", def:"Typing @ and a name to notify that person in a chat, comment or document. Mentions for everyone (such as @channel) interrupt every member.", codex:"chat-tools"},
   {id:"availability-status", term:"Availability status", def:"A label or colored dot in chat tools, such as Available, Busy, Away or Do not disturb, that hints whether someone is likely to reply soon.", codex:"chat-tools"},
   {id:"do-not-disturb", term:"Do not disturb", def:"A setting that silences notifications while you focus, present or rest. Messages still arrive; you see them when you’re ready.", codex:"collaboration-norms"},
   {id:"async-communication", term:"Asynchronous communication", def:"Communication where people read and reply when they can, not at the same moment, like email, chat threads and document comments. Normal across time zones.", codex:"collaboration-norms"},
   {id:"email-provider", term:"Email provider", def:"The company that runs your email account and stores your messages, such as Google (Gmail) or Microsoft (Outlook.com). Any email app you sign in to shows the same mail from it.", codex:"email-writing"},
   {id:"autocomplete", term:"Autocomplete", def:"The list of suggested addresses or words that appears as you type. Handy, but it can offer the wrong person with a similar name.", codex:"email-writing"},
   {id:"share-link", term:"Share link", def:"A link to one copy of a file kept in cloud storage. The owner chooses who can open it and whether they can view, comment or edit.", codex:"email-attachments-links"},
   {id:"star", term:"Star or flag (email)", def:"A quick mark on an email that means “come back to this”. Gmail uses a star; Outlook and Apple Mail use a flag. Marked emails can be shown together.", codex:"inbox-management"},
   {id:"snooze", term:"Snooze (email)", def:"Hiding an email until a time you choose. Then it comes back to the top of your inbox.", codex:"inbox-management"},
   {id:"calendar-reminder", term:"Reminder (calendar)", def:"An alert your phone or computer shows before an event, such as 1 day or 30 minutes before. Many apps call it a notification or an alert.", codex:"calendar-invites"},
   {id:"recurring-event", term:"Recurring event", def:"A calendar event that repeats on a pattern, such as every Tuesday. A change can apply to one event, to the following ones, or to the whole series.", codex:"calendar-invites"},
   {id:"event-organizer", term:"Organizer (calendar)", def:"The person who created an event and sent the invitations. Guests’ answers go back to the organizer’s calendar.", codex:"calendar-invites"},
   {id:"scheduling-poll", term:"Scheduling poll", def:"A short list of possible meeting times that people mark as good or bad for them. Useful when people can’t see each other’s calendars.", codex:"calendar-invites"},
   {id:"24-hour-clock", term:"24-hour clock", def:"Writing times from 00:00 (midnight) to 23:59. From 13:00 on, take away 12 to get the afternoon or evening time: 14:00 is 2 pm.", codex:"time-zones"},
   {id:"world-clock", term:"World clock", def:"A clock that shows the time in other cities, such as the world clock in a phone’s Clock app. It includes daylight saving automatically.", codex:"time-zones"},
   {id:"action-item", term:"Action item", def:"A task agreed in a meeting, with three parts: a person, a task and a date. “Kenji prints the flyers by Friday” is one.", codex:"calendar-invites"},
   {id:"captions", term:"Captions (live)", def:"Text of what people say in a video call, shown as they speak. Usually made automatically, so names and special words can come out wrong.", codex:"video-meetings"},
   {id:"ai-note-taker", term:"AI note-taker", def:"A tool that joins a call, records it and writes a transcript or summary. It is a recording, so it needs everyone’s consent first.", codex:"video-meetings"},
   {id:"cloud-editor", term:"Cloud editor", def:"An app that edits a file stored online, such as Google Docs or Word with OneDrive, so several people can work on one copy at the same time.", codex:"shared-file-workflow"},
   {id:"general-access", term:"General access", def:"Google’s name for a shared file’s link setting: Restricted (only people added by name can open it) or Anyone with the link.", codex:"shared-file-workflow"},
   {id:"resolve-comment", term:"Resolve (a comment)", def:"Marking a comment as dealt with. It disappears from the page but stays in the comment history.", codex:"shared-file-workflow"},
   {id:"transfer-ownership", term:"Transfer ownership", def:"Making someone else the owner of a cloud file. With personal Google accounts, the new owner must already have access and must accept.", codex:"shared-file-workflow"},
   {id:"workspace", term:"Workspace (chat)", def:"In a team chat tool, the space for a whole organization or group, with its channels and members. Microsoft Teams calls it a team.", codex:"chat-tools"},
   {id:"emoji-reaction", term:"Emoji reaction", def:"A small picture, such as 👍 or ✅, added to someone’s message to show you have seen it or agree, without writing a new message.", codex:"chat-tools"},
   {id:"scheduled-send", term:"Scheduled send", def:"Writing a message now and choosing a later time for it to be sent, such as the reader’s morning.", codex:"collaboration-norms"},
   {id:"notification-schedule", term:"Notification schedule", def:"A setting that lets alerts through only during the hours you choose. Messages still arrive at other times; they just don’t notify you.", codex:"collaboration-norms"}
  ],
  bank:[
   {id:"t1u11-q01", lesson:"t1u11-l1", level:1, q:"What is the main job of an email’s subject line?", options:[
     {t:"To tell the reader the topic and what you need", ok:true, why:"It tells them this before they open the email. The subject is what people see in a crowded inbox; it decides whether the email is opened and helps both of you find it later."},
     {t:"To greet the reader politely", why:"The greeting belongs in the body. A subject like “Hello” hides what the email is about."},
     {t:"To show how urgent you feel, with capitals and exclamation marks", why:"Capitals read as shouting and still don’t say what the email is about."},
     {t:"Nothing important, because most people ignore it", why:"Most people decide what to open from the sender and subject, so it matters a lot."}
   ]},
   {id:"t1u11-q02", lesson:"t1u11-l6", level:1, q:"Who can see the addresses in the Bcc line?", options:[
     {t:"Nobody except the sender", ok:true, why:"Bcc addresses are hidden from all other recipients, including other Bcc recipients. Each Bcc recipient sees only that they got a copy."},
     {t:"Everyone who receives the email", why:"That describes To and Cc. Bcc exists precisely to hide addresses."},
     {t:"Only the people in the To line", why:"To recipients can’t see Bcc addresses either."},
     {t:"Only people who click Reply All", why:"Reply All never goes to Bcc recipients, and doesn’t reveal their addresses to anyone."}
   ]},
   {id:"t1u11-q03", lesson:"t1u11-l1", level:1, q:"What does Undo Send actually do?", options:[
     {t:"Holds the email for a few seconds so you can cancel it", ok:true, why:"It’s a short delay after you press Send. Once the time is up, the email has gone and can’t be called back."},
     {t:"Deletes an email from the recipient’s inbox at any time", why:"No standard email feature can remove a delivered email from someone else’s inbox."},
     {t:"Recalls an email that has been opened", why:"Even Outlook’s recall (work accounts in one organization only) fails once the email has been opened."},
     {t:"Saves the email as a draft automatically", why:"Drafts are saved separately; Undo Send is about the moments after pressing Send."}
   ]},
   {id:"t1u11-q04", lesson:"t1u11-l1", level:2, q:"Which date is clearest in an email to people in several countries?", options:[
     {t:"Thursday 12 November 2026", ok:true, why:"The weekday and month name can’t be misread, whatever date format the reader is used to."},
     {t:"11/12/26", why:"Many countries read this as 11 December; others as November 12."},
     {t:"12/11", why:"Also ambiguous: 12 November or December 11, and no year."},
     {t:"Next Thursday", why:"“Next” is ambiguous (this week or the following?), and the email may be read days later."}
   ]},
   {id:"t1u11-q05", lesson:"t1u11-l6", level:3, q:"Fatima emails 35 parents about a school trip and puts every address in the To line. What is the main risk?", options:[
     {t:"Every parent can see every other parent’s address", ok:true, why:"Families’ addresses have been shared without consent, and replies can go to all 35 in Reply All chains. Bcc, or the school’s messaging system, avoids both."},
     {t:"The email will be too large to send", why:"35 addresses don’t make an email meaningfully bigger. The problem is privacy."},
     {t:"Parents won’t be able to reply to Fatima", why:"They can reply; the problem is that they can also reply to everyone and see everyone."},
     {t:"There is no risk, as long as the parents are friendly", why:"Sharing personal email addresses without consent is a privacy problem, however friendly people are."}
   ]},
   {id:"t1u11-q06", lesson:"t1u11-l6", level:3, q:"Kenji was in Bcc on an email from his manager to a client. He clicks Reply All to say “Noted”. What happens?", options:[
     {t:"His reply goes to the manager and the client, revealing that he was copied", ok:true, why:"Reply All sends to the visible To and Cc recipients. The client now learns Kenji had a hidden copy. Reply (to the manager only) would have kept it private."},
     {t:"Only his manager gets it, because he was in Bcc", why:"Being in Bcc doesn’t limit Reply All. It goes to everyone visible on the email."},
     {t:"The reply is blocked automatically", why:"Email apps don’t block this; some warn, many don’t."},
     {t:"The client sees his reply but not his name", why:"His reply is sent from his address, so his name shows."}
   ]},
   {id:"t1u11-q07", lesson:"t1u11-l6", level:2, q:"Lucía needs her team to review a draft that will change several times this week. How should she send it?", options:[
     {t:"Share a link to one copy in cloud storage", ok:true, why:"Give the team comment or edit access. Everyone works on the same up-to-date copy, so there are no conflicting versions to merge."},
     {t:"Attach it to an email and ask everyone to reply with their edited copy", why:"That creates several copies that drift apart and must be merged by hand."},
     {t:"Attach a PDF", why:"A PDF is good for final versions but awkward to edit and comment on together."},
     {t:"Paste the whole draft into the email body", why:"Each reply becomes another separate version, with the same merging problem."}
   ]},
   {id:"t1u11-q08", lesson:"t1u11-l1", level:3, q:"Ana’s first email to a new contact abroad began “Dear Mr. Patel”. He replied with “Hi Ana” and signed “Raj”. How should Ana write her next email?", options:[
     {t:"Start with “Hi Raj” and match his friendly, plain style", ok:true, why:"She started a little formally, and he has shown the style he prefers. Following the real reader’s lead is the safest way to get tone right."},
     {t:"Keep writing “Dear Mr. Patel”, because formal is always safer", why:"Staying very formal after he chose first names can feel cold. Mirroring him is more respectful."},
     {t:"Switch to slang, jokes and emoji now that he is friendly", why:"Friendly isn’t the same as very casual. Jokes and slang may not survive a second language or a translation tool."},
     {t:"Write in the style she has read is typical for his country", why:"Ideas about what a whole country is “like” are often wrong. His own reply is the best guide."}
   ]},
   {id:"t1u11-q09", lesson:"t1u11-l6", level:2, q:"Before forwarding a long email thread to a new volunteer, what should Ana do first?", options:[
     {t:"Read the whole thread and remove anything private", ok:true, why:"Forwarding sends everything below; earlier messages may contain details the volunteer shouldn’t see. A one-line note saying why she’s forwarding it says what she needs."},
     {t:"Nothing, because forwarding only sends the latest message", why:"Forwarding includes the thread below the latest message, often many earlier emails."},
     {t:"Change the subject to “FW”", why:"Apps add “Fw:” automatically; it doesn’t make the content safe or clear."},
     {t:"Reply All and add the volunteer", why:"That sends her reply to everyone and still includes the whole thread, without checking it."}
   ]},
   {id:"t1u11-q10", lesson:"t1u11-l2", level:1, q:"What happens to an email when you archive it?", options:[
     {t:"It leaves the inbox but is kept, and stays searchable", ok:true, why:"Archiving is the safe way to clear the inbox without losing anything: you can still find the email by searching."},
     {t:"It is permanently deleted", why:"That’s deleting (and emptying the Trash), not archiving."},
     {t:"It is marked as read but stays in the inbox", why:"Marking as read doesn’t move anything. Archiving takes the email out of the inbox."},
     {t:"It moves to the Spam folder, where it is deleted later", why:"That’s reporting spam, which is for unwanted bulk mail."}
   ]},
   {id:"t1u11-q11", lesson:"t1u11-l2", level:1, q:"What is the main difference between a Gmail label and a folder?", options:[
     {t:"One email can have several labels, but only one folder", ok:true, why:"Labels work like tags, so an email can appear under “School” and “Receipts” at once."},
     {t:"Labels delete emails after 30 days", why:"Labels don’t delete anything; they’re just tags."},
     {t:"Folders are private but labels are visible to the sender", why:"Gmail labels are private: the people you email don’t see them."},
     {t:"There is no difference", why:"The key difference is that labels can be combined; folders can’t."}
   ]},
   {id:"t1u11-q12", lesson:"t1u11-l2", level:2, q:"Which Gmail search finds emails from a landlord that have attachments?", options:[
     {t:"`from:landlord has:attachment`", ok:true, why:"`from:` matches the sender and `has:attachment` keeps only messages with files."},
     {t:"`to:landlord attachment`", why:"`to:` finds emails you sent to the landlord, and “attachment” just searches for the word."},
     {t:"`landlord -attachment`", why:"The minus sign excludes emails containing the word “attachment”."},
     {t:"`subject:landlord larger:10M`", why:"This finds emails with “landlord” in the subject that are over 10 MB, which isn’t the same thing."}
   ]},
   {id:"t1u11-q13", lesson:"t1u11-l7", level:2, q:"A clothing shop you bought from once keeps emailing offers. You did check a box to receive them. What’s the best action?", options:[
     {t:"Unsubscribe, using the app’s button or the shop’s link", ok:true, why:"You signed up, so unsubscribing (with the app’s Unsubscribe button or the shop’s link) is the honest fix, and reputable senders stop."},
     {t:"Report every email as phishing", why:"It isn’t a scam, just marketing you agreed to. Phishing reports are for fraud."},
     {t:"Reply to each email asking them to stop sending offers", why:"Replies often go to an unmonitored address. Unsubscribing is the mechanism built for this."},
     {t:"Delete them one by one forever", why:"That works but costs time every week. Unsubscribing removes the cause."}
   ]},
   {id:"t1u11-q14", lesson:"t1u11-l7", level:1, q:"What is an email filter (or rule)?", options:[
     {t:"An automatic action for new emails that match a condition", ok:true, why:"It’s an instruction the app follows by itself. For example: if it’s from a newsletter, label it and skip the inbox."},
     {t:"A spam blocker you must buy separately", why:"Filters are built into Gmail, Outlook, Thunderbird and Apple Mail, and do much more than block spam."},
     {t:"A way to make emails smaller", why:"Filters sort and act on mail; they don’t compress it."},
     {t:"A list of the only people who are allowed to send you email", why:"That’s closer to an allow list. A filter is an if-then action on incoming mail."}
   ]},
   {id:"t1u11-q15", lesson:"t1u11-l7", level:3, q:"Mei’s out-of-office reply goes to everyone who emails her. Which line should she take out?", options:[
     {t:"“Our whole family is abroad until 4 January.”", ok:true, why:"It tells strangers, including scammers, that her home is empty and for how long. Leave out where you are and why."},
     {t:"“I’m back on Monday 4 January.”", why:"The return date is the most useful line in an out-of-office reply. Keep it."},
     {t:"“For urgent orders, please contact orders@example.com.”", why:"A contact for urgent matters helps people while she is away. Keep it."},
     {t:"“Thanks for your email.”", why:"A short, polite opening does no harm."}
   ]},
   {id:"t1u11-q16", lesson:"t1u11-l7", level:3, q:"Dmitri uses Thunderbird and wants an automatic reply while he’s away for two weeks with his laptop switched off. What should he do?", options:[
     {t:"Set the automatic reply on his email provider’s website", ok:true, why:"The provider’s server sends it even when his laptop is off. Mozilla’s own help recommends this."},
     {t:"Create a Thunderbird filter that replies with a template", why:"That only works while Thunderbird is running, and Mozilla advises against it."},
     {t:"Set Thunderbird to check for new mail less often while he’s away", why:"Thunderbird can’t check or reply at all while the laptop is off. The reply has to come from the provider."},
     {t:"Forward all his email to a friend", why:"That shares his private mail with someone else and doesn’t send replies."}
   ]},
   {id:"t1u11-q17", lesson:"t1u11-l7", level:3, q:"Hana finds a filter she didn’t create that moves every email from her bank to a folder called “zz”. What does it most likely mean?", options:[
     {t:"Someone else has got into her account", ok:true, why:"Hidden rules that divert bank emails are a known sign of account takeover, often to hide fraud. She should remove it, change her password and turn on two-step verification."},
     {t:"The bank set it up to help her", why:"Banks can’t create rules inside your email account."},
     {t:"It’s a normal Gmail or Outlook default", why:"No standard default hides bank emails in an oddly named folder."},
     {t:"It doesn’t matter as long as she can find the folder", why:"The rule may be hiding fraud alerts, and whoever made it may still have access."}
   ]},
   {id:"t1u11-q18", lesson:"t1u11-l2", level:2, q:"Oluwaseun archived every inbox email older than 30 days. A week later he needs a receipt from last year. Where is it?", options:[
     {t:"In All Mail (or the Archive folder), and search finds it", ok:true, why:"Archiving only took it out of the inbox. It is kept and searchable."},
     {t:"Gone: archived mail is deleted after 30 days", why:"That describes the Trash. Archived mail stays until you delete it."},
     {t:"In the Spam folder", why:"Archiving doesn’t move mail to Spam. That only happens when mail is reported as spam or caught by the filter."},
     {t:"Only on the computer where he archived it", why:"Archiving is saved in the account, so the email is archived on every device he uses."}
   ]},
   {id:"t1u11-q19", lesson:"t1u11-l8", level:1, q:"What is UTC?", options:[
     {t:"The world’s reference time, which never changes for summer", ok:true, why:"Local times are described as offsets from UTC, which makes it a safe way to state a time across zones."},
     {t:"The UK’s local time all year round", why:"The UK uses UTC+0 in winter and UTC+1 in summer; UTC itself never changes."},
     {t:"The time zone of the United States", why:"The US has several time zones, all defined as offsets from UTC."},
     {t:"A setting that converts calendar invitations", why:"Calendars use UTC internally, but UTC is the time standard, not a setting."}
   ]},
   {id:"t1u11-q20", lesson:"t1u11-l8", level:2, q:"A webinar starts at 14:00 UTC. Priya is in Mumbai (UTC+5:30). What time is it for her?", options:[
     {t:"19:30", ok:true, why:"UTC + offset = local time: 14:00 + 5:30 = 19:30."},
     {t:"08:30", why:"That subtracts the offset. Mumbai is ahead of UTC, so you add."},
     {t:"19:00", why:"India’s offset is five and a half hours, not five."},
     {t:"14:00", why:"That’s UTC, not Mumbai time."}
   ]},
   {id:"t1u11-q21", lesson:"t1u11-l8", level:1, q:"Which statement about daylight saving time is correct?", options:[
     {t:"Many places don’t use it, and others change on different dates", ok:true, why:"For example, India and Japan don’t change; the US and EU both do, but on different Sundays."},
     {t:"Every country moves its clocks on the same day", why:"Dates differ (US: second Sunday in March; EU: last Sunday in March), and many places never change."},
     {t:"It changes UTC by one hour", why:"UTC never changes; local offsets do."},
     {t:"Southern places that use it move their clocks forward in March, like the north", why:"Where they use it, they move clocks forward around September or October, the start of their summer, and back around April."}
   ]},
   {id:"t1u11-q22", lesson:"t1u11-l8", level:3, q:"A weekly call is set for 10:00 New York time. Normally that’s 15:00 for Ana in London. On Wednesday 11 March 2026, what time is it for her, and why?", options:[
     {t:"14:00, because US and UK clocks change on different dates", ok:true, why:"US clocks went forward on 8 March but UK clocks don’t change until 29 March. For those weeks New York is UTC−4 and London still UTC+0, so the gap is 4 hours."},
     {t:"15:00, because the time difference never changes", why:"The two countries change clocks on different Sundays, so the gap changes for a few weeks."},
     {t:"16:00, because daylight saving adds an extra hour for everyone", why:"Only places that observe it change, and here the US change narrows the gap."},
     {t:"10:00, because calendars show the organizer’s time", why:"Calendars show each person’s local time, so Ana sees London time."}
   ]},
   {id:"t1u11-q23", lesson:"t1u11-l8", level:2, q:"An email says “Call at 9:00 IST on Friday.” IST is used for India Standard Time, Irish Standard Time and Israel Standard Time. What should you do?", options:[
     {t:"Ask which place is meant, or ask for a calendar invitation", ok:true, why:"Abbreviations aren’t unique. A city name, a UTC time or an invitation that converts the time for you removes the doubt."},
     {t:"Assume India, because IST is India Standard Time", why:"It may be, but Ireland and Israel use the same letters. A wrong guess means missing the call by hours."},
     {t:"Treat it as UTC, because that is the world’s reference", why:"IST is not UTC. India and Israel are always ahead of UTC, and Ireland is 1 hour ahead in summer."},
     {t:"Join at 9:00 your own time", why:"That is only right if you happen to be in the same zone as the sender."}
   ]},
   {id:"t1u11-q24", lesson:"t1u11-l9", level:1, q:"What should a meeting agenda include?", options:[
     {t:"The purpose, topics with rough times and decisions needed", ok:true, why:"It should also list anything to read first. That lets people decide whether to come, prepare, and keep the meeting on track."},
     {t:"Only the start time", why:"The invitation already has the time; the agenda says what the meeting is for."},
     {t:"A full written script of what each person is going to say", why:"An agenda is a short plan, not a script."},
     {t:"A list of everyone who declined the invitation", why:"The calendar already shows who answered. The agenda is about what the meeting will cover."}
   ]},
   {id:"t1u11-q25", lesson:"t1u11-l9", level:3, q:"Hana needs comments from four colleagues on a two-page draft by Friday. Nothing needs to be decided together. What’s the best approach?", options:[
     {t:"Share the draft and ask for comments in the document by Friday", ok:true, why:"Each person can comment when they have time, and the comments stay next to the text. No meeting time is needed."},
     {t:"Book a one-hour meeting to read the draft together", why:"Four hours of combined time for comments people can add on their own."},
     {t:"Email the draft as an attachment and combine the four replies", why:"Four separate copies must then be combined by hand."},
     {t:"Ask each colleague to phone her with their comments", why:"Four calls take longer, and the comments aren’t written next to the text."}
   ]},
   {id:"t1u11-q26", lesson:"t1u11-l9", level:2, q:"Ana will share her phone’s screen in a video call. What should she do first?", options:[
     {t:"Turn on Do Not Disturb, because notifications can appear on the shared screen", ok:true, why:"On a phone, sharing often shows the whole screen. Silencing notifications keeps private messages from appearing in front of everyone."},
     {t:"Turn off her camera, so the screen stays private", why:"The camera and screen sharing are separate. Turning the camera off hides nothing on the screen."},
     {t:"Mute her microphone, so nobody sees her notifications", why:"Muting stops sound from the microphone. It doesn’t stop notifications appearing on screen."},
     {t:"Nothing: notifications never appear while sharing", why:"They can. That is why the lesson says to silence them before you start."}
   ]},
   {id:"t1u11-q27", lesson:"t1u11-l9", level:3, q:"Kenji’s team uses an AI note-taker that records and transcribes calls. A new client joins today’s call. What should Kenji do?", options:[
     {t:"Ask the client before it starts, and keep it off if they object", ok:true, why:"He should explain what is recorded and where it goes. A transcript is a recording, so consent comes before it starts, and the client needs a real choice."},
     {t:"Nothing: the tool shows a small icon", why:"A notice isn’t the same as asking. Many people don’t notice icons."},
     {t:"Leave it on but delete the transcript later if the client complains", why:"Consent comes before recording, not after."},
     {t:"Turn it on and mention it at the end of the call", why:"By then the client has been recorded without agreeing. Ask first."}
   ]},
   {id:"t1u11-q28", lesson:"t1u11-l4", level:1, q:"What is the main advantage of sharing one cloud copy instead of emailing attachments?", options:[
     {t:"Everyone works on the same up-to-date file", ok:true, why:"There are no separate versions to merge. One copy plus version history replaces several drifting copies."},
     {t:"Cloud files can never be deleted", why:"Cloud files can be deleted, especially if the owner’s account is deleted."},
     {t:"Attachments can’t be opened on phones", why:"They can; the issue is multiple copies, not devices."},
     {t:"It stops anyone else from reading or copying the file", why:"Sharing gives others access; privacy depends on the settings you choose."}
   ]},
   {id:"t1u11-q29", lesson:"t1u11-l4", level:2, q:"Tomás wants his manager to read a finished report in Google Docs, without changing it or adding comments. Which role fits?", options:[
     {t:"Viewer", ok:true, why:"Viewers can read but not comment or change anything. It is the lowest role that does the job."},
     {t:"Commenter", why:"Commenters can add comments and suggestions, which is more than the manager needs here."},
     {t:"Editor", why:"Editors can change the text directly and usually reshare the file. Far more than needed."},
     {t:"Owner", why:"Ownership gives full control, including deleting the file."}
   ]},
   {id:"t1u11-q30", lesson:"t1u11-l10", level:3, q:"Priya owns her club’s Google Sheet in her personal account. She starts transferring ownership to Ana, who already has Editor access. A day later, Priya is still the owner. What is the most likely reason?", options:[
     {t:"Ana hasn’t accepted the ownership request yet", ok:true, why:"With personal Google accounts, the new owner must accept. Until Ana does, Priya stays the owner."},
     {t:"Only paid accounts can transfer ownership", why:"Personal, free accounts can transfer ownership to someone the file is shared with."},
     {t:"Ana must first be changed to Viewer", why:"Ana already has access, which is what the transfer needs. Her role doesn’t have to be lowered."},
     {t:"Ownership moves only when Priya deletes her account", why:"Deleting the owner’s account can delete the file. Ownership moves only when Ana accepts the request."}
   ]},
   {id:"t1u11-q31", lesson:"t1u11-l10", level:1, q:"In Google Docs, what is Suggesting mode for?", options:[
     {t:"Proposing edits that someone with edit access accepts or rejects", ok:true, why:"Suggested edits show in color until someone with edit access (often the author) accepts or rejects them. So the author sees exactly what changed and decides."},
     {t:"Letting Google suggest words as you type", why:"That’s a different feature; Suggesting mode is about showing your proposed edits."},
     {t:"Suggesting new people that you could share the file with", why:"Sharing is managed on the Share screen, not in Suggesting mode."},
     {t:"Locking the document so nobody else can edit", why:"Suggesting mode doesn’t lock anything; others can keep working."}
   ]},
   {id:"t1u11-q32", lesson:"t1u11-l4", level:2, q:"Which is the clearest name for the photos from a club’s summer picnic on 18 July 2026, in a shared folder?", options:[
     {t:"`2026-07-18_summer-picnic-photos`", ok:true, why:"Year-first date, then what it is. It sorts by date and needs no explanation."},
     {t:"`IMG_4471 to 4530`", why:"Camera numbers say nothing about the content."},
     {t:"`picnic pics FINAL`", why:"“FINAL” is a status that soon becomes untrue, and there’s no date."},
     {t:"`Ana’s picnic photos copy`", why:"A personal copy makes the version mess that one shared folder avoids."}
   ]},
   {id:"t1u11-q33", lesson:"t1u11-l10", level:3, q:"Someone accidentally overwrote a shared schedule an hour ago, and others have added good changes since. What should Mei do?", options:[
     {t:"Use version history to copy back only the lost part", ok:true, why:"Find the version from before the mistake and copy back only the lost part. That keeps the good changes made since; restoring the whole old version would undo them."},
     {t:"Restore the version from yesterday without telling anyone", why:"That throws away everyone’s good changes since then, and surprises collaborators."},
     {t:"Retype the schedule from memory", why:"Slow and error-prone when the old version is still in the history."},
     {t:"Delete the file and start again", why:"That loses everything, including the history that could fix it."}
   ]},
   {id:"t1u11-q34", lesson:"t1u11-l10", level:1, q:"Why isn’t version history a backup?", options:[
     {t:"It is kept with the file, in the same account", ok:true, why:"It’s in the same account and service as the file, and only for a limited time. If the file or account is deleted, its history usually goes too. Backups are separate copies."},
     {t:"It only keeps the first version", why:"It keeps many versions, but they’re still tied to the same file and account."},
     {t:"It is stored on your own computer, not with the file", why:"In cloud editors it’s stored with the file in the cloud."},
     {t:"Nobody can open it", why:"You can open and restore versions; the issue is where they are kept and for how long."}
   ]},
   {id:"t1u11-q35", lesson:"t1u11-l4", level:2, q:"Amara wants classmates to review her Pages document on iCloud. What does Pages offer?", options:[
     {t:"View only or Can make changes, for invited people or a link", ok:true, why:"Pages shares with only invited people or anyone with the link, with View only or Can make changes permission. There isn’t a separate comment-only role."},
     {t:"Viewer, Commenter and Editor roles, exactly the same as Google Docs", why:"Those are Google’s role names. Pages has View only and Can make changes."},
     {t:"No way to collaborate at all", why:"Pages can share a link to collaborate through iCloud."},
     {t:"Collaboration only by emailing attachments", why:"Pages can share one copy through iCloud with a link."}
   ]},
   {id:"t1u11-q36", lesson:"t1u11-l4", level:3, q:"Tomás’s team edits a LibreOffice file stored in a shared cloud folder. Two people opened it at the same time and saved. What has likely happened, and what should they do?", options:[
     {t:"There may be a conflict; they should take turns editing", ok:true, why:"There may be a conflict copy or lost changes. LibreOffice doesn’t co-edit cloud files in real time, so simultaneous saves can clash. They should agree that one person edits at a time, or move to an editor that supports co-editing."},
     {t:"Both sets of changes were merged automatically", why:"That happens in cloud editors such as Google Docs; desktop LibreOffice doesn’t merge simultaneous edits this way."},
     {t:"The file is now corrupted and must be deleted", why:"Corruption is unlikely. Depending on the sync service, one person’s save replaced the other’s or was kept as a separate conflict copy. Deleting the file would lose both."},
     {t:"Nothing could go wrong, because the whole folder is shared", why:"Sharing a folder doesn’t make desktop apps co-edit safely."}
   ]},
   {id:"t1u11-q37", lesson:"t1u11-l5", level:1, q:"What is a thread in a chat tool?", options:[
     {t:"A set of replies kept together under one message", ok:true, why:"Threads stop separate conversations in a channel from tangling."},
     {t:"A private chat with one person", why:"That’s a direct message."},
     {t:"A list of everyone who is a member of the workspace", why:"That’s the member list, not a thread."},
     {t:"An alert that notifies everyone", why:"That’s a broadcast mention such as @channel."}
   ]},
   {id:"t1u11-q38", lesson:"t1u11-l5", level:1, q:"When should you use @channel or @everyone?", options:[
     {t:"Rarely, for urgent news every member needs", ok:true, why:"Use it only for time-sensitive information that every member needs. It interrupts everyone, often on their phones. Overuse teaches people to mute the channel."},
     {t:"Whenever you want a quick answer", why:"Mention the person who can answer instead."},
     {t:"For every message, so nobody misses anything", why:"People will mute the channel and miss the important ones."},
     {t:"Never: it doesn’t do anything", why:"It notifies every member, which is why it should be used sparingly."}
   ]},
   {id:"t1u11-q39", lesson:"t1u11-l11", level:3, q:"It is 18:00 in Tokyo (UTC+9), where Kenji works. He needs Lucía in London (UTC+0) to confirm a delivery address before 09:00 Tokyo time tomorrow. Which message works best?", options:[
     {t:"“Hi Lucía, could you confirm the address in row 3 (link)? I need it by 09:00 Tokyo time tomorrow, which is midnight tonight in London. A 👍 is enough if it’s right.”", ok:true, why:"The ask, a link, and the deadline in both places’ times. Lucía can act on it the moment she reads it."},
     {t:"“Hi Lucía, are you there?”", why:"She has to reply before she knows what he needs. Across time zones that can cost the deadline."},
     {t:"“@channel urgent!!”", why:"It alarms everyone and doesn’t say what is needed or from whom."},
     {t:"“Please confirm the address by 9:00.”", why:"9:00 where? Without a time zone, Lucía may think 9:00 London time, which is too late."}
   ]},
   {id:"t1u11-q40", lesson:"t1u11-l5", level:2, q:"Which belongs in a shared document rather than in chat?", options:[
     {t:"The decisions from this month’s planning meeting", ok:true, why:"Decisions need to be found later; chat scrolls away and free plans may hide old messages."},
     {t:"“Running 5 minutes late”", why:"A quick update like this suits chat."},
     {t:"“Is the hall open yet?”", why:"A quick question for someone on site suits chat."},
     {t:"A 👍 reaction to say you’ve seen a message", why:"Reactions are a chat feature, perfect for acknowledgment."}
   ]},
   {id:"t1u11-q41", lesson:"t1u11-l11", level:2, q:"What does setting your status to Do not disturb do?", options:[
     {t:"Silences notifications; messages still arrive", ok:true, why:"You see the messages later. It protects focus or rest without blocking people from writing."},
     {t:"Deletes any messages that are sent while it’s on", why:"Nothing is deleted; you just aren’t alerted."},
     {t:"Blocks everyone from messaging you", why:"People can still send messages."},
     {t:"Logs you out of the app", why:"You stay signed in; only notifications change."}
   ]},
   {id:"t1u11-q42", lesson:"t1u11-l5", level:3, q:"Hana wants the five volunteers running Saturday’s event to have the hall’s Wi-Fi password. The #volunteers channel has 80 members. What should she do?", options:[
     {t:"Send it privately to the five, or share it through a password manager", ok:true, why:"Only the people who need it get it, and it doesn’t stay in a channel history that 80 people can search."},
     {t:"Post it in the channel, since it’s only the guest Wi-Fi", why:"Anyone of the 80, now or later, can find it in the history. Passwords stay out of channels."},
     {t:"Post it with @channel so the five see it quickly", why:"That spreads it to all 80, with a notification."},
     {t:"Post it, then delete the message after an hour", why:"People may already have seen or copied it, and notifications may show it. Deleting isn’t reliable."}
   ]},
   {id:"t1u11-q43", lesson:"t1u11-l11", level:3, q:"Lucía’s team members keep getting non-urgent chat pings late at night and feel they must reply. What’s the best fix?", options:[
     {t:"Agree quiet hours and an urgent route; set notification schedules", ok:true, why:"Agree team quiet hours and an urgent route (such as a phone call), and have people set notification schedules. Settings stop the pings; the shared agreement removes the pressure to reply and keeps emergencies covered."},
     {t:"Tell everyone to reply faster so conversations finish sooner", why:"That increases pressure and late-night work."},
     {t:"Ban chat and use only email", why:"Chat is useful; the problem is expectations and notifications, not the tool."},
     {t:"Ask members to leave the channel at night and rejoin each morning", why:"This is clumsy and easy to forget. Notification schedules do the same job automatically."}
   ]},
   {id:"t1u11-q44", lesson:"t1u11-l5", level:2, q:"Why should work chat be written as if others might read it later?", options:[
     {t:"Work messages are records that can be searched or exported", ok:true, why:"In work and school accounts, organizations can usually access and export messages. Anyone in a channel can also take a screenshot."},
     {t:"Chat messages are copied to everyone’s email inbox", why:"They aren’t. The point is that they are stored and can be searched, exported or shared."},
     {t:"Chat messages disappear after a minute", why:"Most work chat is stored, often for a long time."},
     {t:"Only managers can read chat", why:"Everyone in a channel can read it, and administrators may have access to more."}
   ]},
   {id:"t1u11-q45", lesson:"t1u11-l5", level:1, q:"Which tool is usually best for a formal message to someone outside your organization?", options:[
     {t:"Email", ok:true, why:"Email suits formal and external communication and leaves a clear record."},
     {t:"Your team’s internal chat channel", why:"Outsiders usually aren’t in your chat workspace, and chat is informal."},
     {t:"A comment in a private document", why:"They may not have access, and a comment isn’t a message."},
     {t:"Your availability status", why:"Status signals availability; it doesn’t carry a message."}
   ]},
   /* ---- New questions for the split lessons (Dec 2026) ---- */
   {id:"t1u11-q46", lesson:"t1u11-l1", level:2, q:"Kenji needs his landlord to say whether he can keep a cat. Which subject line works best?", options:[
     {t:"Can I keep a cat in Apartment 7?", ok:true, why:"It names the topic and the question, so the landlord knows what is needed before opening it."},
     {t:"Hello", why:"A greeting hides the reason for writing."},
     {t:"Question about something", why:"Too vague: the landlord can’t tell what it is about."},
     {t:"PLEASE ANSWER", why:"Capitals read as shouting, and the topic is still missing."}
   ]},
   {id:"t1u11-q47", lesson:"t1u11-l1", level:3, q:"Lucía asked a supplier for a price by Wednesday. It is Friday, with no reply. Which follow-up is best?", options:[
     {t:"A short reply to her own email: “Just checking you saw this. Could you send the price by Tuesday?”", ok:true, why:"It stays in the same thread, so the first email is underneath. It is kind, short and gives a new deadline."},
     {t:"A new email: “Why haven’t you answered me?”", why:"It sounds like blame, and a new email separates the reminder from the request."},
     {t:"The same email again, sent ten times so it can’t be missed", why:"Many copies annoy the reader and may be caught as spam."},
     {t:"Nothing: if they wanted to answer, they would have", why:"People miss emails for many reasons. One polite reminder is normal and usually welcome."}
   ]},
   {id:"t1u11-q48", lesson:"t1u11-l6", level:2, q:"Ana wants to send 300 photos from a family wedding to 20 relatives, who only need to look at them and save a few. What’s the best way?", options:[
     {t:"Share a view-only link to one folder in cloud storage", ok:true, why:"The photos are far too large to attach, and relatives only need to view and download. One link reaches everyone."},
     {t:"Attach all 300 photos to one email", why:"Email attachments are usually limited to about 20–25 MB in total. The email would fail, or fill everyone’s inbox."},
     {t:"Share an edit link so anyone can add or delete photos", why:"Relatives only need to look. Edit access lets someone delete photos by mistake."},
     {t:"Send 300 emails with one photo each", why:"That floods 20 inboxes with 6,000 emails."}
   ]},
   {id:"t1u11-q49", lesson:"t1u11-l2", level:1, q:"In Gmail, what does starring an email do?", options:[
     {t:"Marks it so it appears in the Starred list, as a reminder to come back to it", ok:true, why:"A star is a quick “come back to this”. Remove it when you are done."},
     {t:"Sends it to the top of the sender’s inbox", why:"A star only changes your own mailbox. The sender sees nothing."},
     {t:"Moves it out of the inbox, like archiving", why:"A starred email stays where it is. Archiving is a separate action."},
     {t:"Protects it from ever being deleted", why:"A starred email can still be deleted."}
   ]},
   {id:"t1u11-q50", lesson:"t1u11-l2", level:2, q:"Fatima needs a PDF her bank sent her this year. Which Gmail search finds it fastest?", options:[
     {t:"`from:bank filename:pdf after:2026/01/01`", ok:true, why:"Three conditions: the sender, PDF attachments only, and only this year."},
     {t:"`bank pdf`", why:"This finds every email that mentions those words, including adverts and old emails. It may work, but it is slower to scan."},
     {t:"`to:bank has:attachment`", why:"`to:` finds emails Fatima sent to the bank, not emails from the bank."},
     {t:"`-bank filename:pdf`", why:"The minus sign leaves out every email containing “bank”, so this hides exactly what she wants."}
   ]},
   {id:"t1u11-q51", lesson:"t1u11-l7", level:2, q:"Kenji is waiting for a password-reset email that never arrives in his inbox. What should he check first?", options:[
     {t:"His Spam (or Junk) folder, and mark the email Not spam if it’s there", ok:true, why:"Spam filters sometimes catch real mail. Marking it Not spam brings it back and teaches the filter."},
     {t:"Create a new email account", why:"Too drastic. The email has probably arrived, just in the wrong folder."},
     {t:"Block the sender so the next email arrives faster", why:"Blocking sends future emails from that sender to Spam or Trash, the opposite of what he wants."},
     {t:"Unsubscribe from the website", why:"Unsubscribing stops newsletters; it doesn’t help a reset email arrive."}
   ]},
   {id:"t1u11-q52", lesson:"t1u11-l8", level:3, q:"Mele is in Honolulu (UTC−10, no daylight saving). She calls her brother in London (UTC+0 in December) at 18:00 on Monday, her time. What time and day is it in London?", options:[
     {t:"04:00 on Tuesday", ok:true, why:"Honolulu is 10 hours behind UTC, so add 10: 18:00 + 10 = 28:00. That is past 24, so take away 24: 04:00 on the next day, Tuesday. London is UTC+0, so it is 04:00 Tuesday there."},
     {t:"08:00 on Monday", why:"This takes 10 hours away. Honolulu is behind UTC, so step 1 adds the hours."},
     {t:"28:00 on Monday", why:"There is no 28:00. Take away 24 and move to the next day."},
     {t:"04:00 on Monday", why:"The time is right, but the date changed: 28:00 is past midnight, so it is Tuesday."}
   ]},
   {id:"t1u11-q53", lesson:"t1u11-l9", level:2, q:"Which of these is a complete action item from a meeting?", options:[
     {t:"“Ana books the hall for 16 January by Friday 8 January.”", ok:true, why:"It has a person, a task and a date."},
     {t:"“Someone should book the hall.”", why:"No person and no date, so nobody is sure it is their job."},
     {t:"“Hall booking: important!”", why:"A topic, not an action. Who does what, by when?"},
     {t:"“Ana will look into the hall soon.”", why:"“Look into” and “soon” are too vague to check later."}
   ]},
   {id:"t1u11-q54", lesson:"t1u11-l9", level:1, q:"Who do live captions in a video call help?", options:[
     {t:"People who are Deaf or hard of hearing, people using a second language, and anyone in a noisy place or on a bad connection", ok:true, why:"Captions help many more people than you might expect, so turning them on is a kind default."},
     {t:"Only people who are Deaf", why:"They help Deaf people, and also many others: second-language listeners, noisy rooms, weak connections."},
     {t:"Only the person who is speaking", why:"Captions are for the people listening."},
     {t:"Nobody, because captions are always wrong", why:"Automatic captions make mistakes, especially with names, but they are usually helpful."}
   ]},
   {id:"t1u11-q55", lesson:"t1u11-l3", level:1, q:"What is a recurring event in a calendar?", options:[
     {t:"An event that repeats on a pattern, such as every Tuesday", ok:true, why:"You make it once with a repeat setting, and the calendar shows every copy."},
     {t:"An event that someone else invited you to", why:"That is an invitation. It may or may not repeat."},
     {t:"An event with more than one reminder", why:"Reminders are alerts before an event. They don’t make it repeat."},
     {t:"An event that was moved to a new time", why:"Moving an event changes its time; it doesn’t make it repeat."}
   ]},
   {id:"t1u11-q56", lesson:"t1u11-l3", level:1, q:"Why should you answer a calendar invitation even when the answer is No?", options:[
     {t:"The organizer plans rooms, food and the agenda around the answers", ok:true, why:"Each answer goes back to the organizer’s calendar, which keeps count. A No is as useful as a Yes."},
     {t:"Unanswered invitations are deleted from your calendar after a day", why:"They aren’t deleted. The problem is that the organizer can’t plan."},
     {t:"The organizer can’t send the invitation to anyone else until you answer", why:"Each guest answers separately. Your answer helps the organizer plan."},
     {t:"Answering No blocks the organizer from inviting you again", why:"Declining one event doesn’t block anyone."}
   ]},
   {id:"t1u11-q57", lesson:"t1u11-l3", level:2, q:"After a trip abroad, every event in Dmitri’s phone calendar shows an hour too early. What should he check first?", options:[
     {t:"His phone’s time zone setting, and that automatic time zone is on", ok:true, why:"Calendars show events in the device’s time zone. If the phone is still set to the other place, every event looks shifted."},
     {t:"Delete and recreate every event", why:"The events are fine. Only the zone they are shown in is wrong."},
     {t:"Ask every organizer to send the invitations again", why:"The invitations are stored correctly; his phone is showing them in the wrong zone."},
     {t:"Turn off all reminders", why:"Reminders don’t change event times."}
   ]},
   {id:"t1u11-q58", lesson:"t1u11-l3", level:2, q:"Ana’s weekly yoga class ends after this month. She wants to delete the future classes but keep the past ones in her calendar. In Google Calendar, which option should she choose when deleting next week’s class?", options:[
     {t:"This and following events", ok:true, why:"It removes next week’s class and every one after it, and leaves the past ones untouched."},
     {t:"All events", why:"That deletes the whole series, including the classes she already went to."},
     {t:"This event", why:"That deletes only next week. The classes after it would stay."},
     {t:"She has to delete each class one by one", why:"The repeat options do it in one step."}
   ]},
   {id:"t1u11-q59", lesson:"t1u11-l3", level:1, q:"What does free/busy information in a shared calendar show?", options:[
     {t:"When someone is busy, without showing what they are doing", ok:true, why:"It helps find a meeting time while keeping the details private."},
     {t:"Every event’s title and description", why:"That would be full calendar access. Free/busy shows only the times."},
     {t:"Whether someone is online in chat right now", why:"That is an availability status in a chat tool."},
     {t:"How much free storage someone has", why:"Free/busy is about time, not storage."}
   ]},
   {id:"t1u11-q60", lesson:"t1u11-l3", level:3, q:"Fatima needs a meeting time for eight people from four different organizations. They can’t see each other’s calendars. What’s the best first step?", options:[
     {t:"Send a short poll with three or four possible times", ok:true, why:"Everyone marks the times that work, and she invites people for the best one. Free/busy tools need a shared organization."},
     {t:"Choose a time that suits her and send the invitation", why:"Several people may not be able to come, and the meeting may need to move."},
     {t:"Ask everyone for access to their full calendars", why:"That is far more access than needed, and most people won’t share it."},
     {t:"Email each person separately and compare eight answers by hand", why:"It works, but slowly. A poll collects the same information in one place."}
   ]},
   {id:"t1u11-q61", lesson:"t1u11-l4", level:2, q:"Which file is it fine to share with “Anyone with the link”?", options:[
     {t:"A public flyer for a street festival", ok:true, why:"It is meant for anyone, so it doesn’t matter if the link is forwarded."},
     {t:"A list of club members’ phone numbers", why:"Personal data. Use Restricted, so only named people can open it."},
     {t:"A draft budget with salaries", why:"Private information. Share it only with named people."},
     {t:"Scans of passports for a group trip", why:"Very sensitive. Never “anyone with the link”."}
   ]},
   {id:"t1u11-q62", lesson:"t1u11-l10", level:2, q:"Kenji wants to restore yesterday’s version of a shared plan that five people are editing. What should he do first?", options:[
     {t:"Tell the others, or copy only the text he needs instead", ok:true, why:"Restoring replaces the current version for everyone, which can undo their good changes. Copying just the lost part keeps them."},
     {t:"Restore it quickly before anyone notices", why:"Everyone’s changes since yesterday would disappear from the current version without warning."},
     {t:"Make a copy of the file for himself and edit that", why:"That creates a second copy, the problem shared editing avoids."},
     {t:"Delete the file and start again from the old version", why:"Deleting loses the history and breaks everyone’s link."}
   ]},
   {id:"t1u11-q63", lesson:"t1u11-l10", level:1, q:"Why are shared drives (or team sites) a safe home for a group’s files?", options:[
     {t:"The files belong to the team, so they stay when one person leaves", ok:true, why:"No single person’s account holds them, so closing an account doesn’t delete them."},
     {t:"Files in shared drives can never be deleted", why:"They can be deleted by people with enough access. The point is who owns them."},
     {t:"Shared drives make every file public", why:"Access is still controlled by the team’s settings."},
     {t:"Shared drives are faster than personal storage", why:"Speed isn’t the reason. Ownership is."}
   ]},
   {id:"t1u11-q64", lesson:"t1u11-l11", level:1, q:"What is asynchronous communication?", options:[
     {t:"People read and reply when they can, not at the same moment", ok:true, why:"Email, chat threads and document comments all work this way. It is normal across time zones and working hours."},
     {t:"Everyone talks at the same time, as in a call", why:"That is synchronous communication."},
     {t:"Messages that are deleted after they are read", why:"That describes disappearing messages, which is a different thing."},
     {t:"Messages that are sent only at night", why:"The time doesn’t matter. What matters is that replies don’t have to be immediate."}
   ]},
   {id:"t1u11-q65", lesson:"t1u11-l11", level:2, q:"Priya finishes an email to a colleague at 23:30. The colleague reads email on their phone and lives in the same time zone. What is the kind choice?", options:[
     {t:"Schedule it to send at 08:00 tomorrow", ok:true, why:"It arrives in their morning instead of notifying them near midnight, and Priya doesn’t have to remember to send it."},
     {t:"Send it now with “No need to reply tonight!”", why:"Kinder than nothing, but the notification still arrives near midnight."},
     {t:"Send it now and mark it urgent", why:"Marking something urgent that isn’t makes the late notification worse."},
     {t:"Delete it and rewrite it tomorrow", why:"Unnecessary work. Scheduling keeps the email and fixes the timing."}
   ]},
   {id:"t1u11-q66", lesson:"t1u11-l11", level:3, q:"A team agrees “no replies expected after 20:00”. What else should their agreement include so real emergencies still reach people?", options:[
     {t:"An urgent route, such as phoning the coordinator", ok:true, why:"Then everyone can silence chat at night without worrying, and real emergencies still get through."},
     {t:"A rule that everyone keeps chat notifications on all night", why:"That cancels the quiet hours they just agreed."},
     {t:"Using @channel for anything after 20:00", why:"That wakes everyone for every late message, urgent or not."},
     {t:"Nothing: emergencies never happen at night", why:"They can. A clear urgent route is what makes quiet hours safe."}
   ]}
  ]
});

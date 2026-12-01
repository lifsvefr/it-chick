/* Track 1 · Unit 5 · Privacy, rights and digital wellbeing */
ICA.addUnit({
  id:"t1u5", track:"t1", n:5, title:"Privacy, rights and digital wellbeing", icon:"🛡️",
  blurb:"How your data is collected and traded, and the settings and rights that give you control. You see a cookie and a browser fingerprint with your own eyes in the Web Lab, change real settings on your phone, and write a data request. Then you learn to reuse other people’s work fairly, and to look after your attention and your safety online.",
  goals:[
    "Explain how apps, websites, trackers and data brokers build a picture of you",
    "Use the privacy tools in your browser, your main accounts and your phone, including location and photo settings",
    "Describe the rights data-protection laws give you, find out which law covers you, and make a data access request",
    "Use copyrighted and openly licensed work correctly, and credit Creative Commons work properly",
    "Recognize designs that pull at your attention, and use screen-time tools without guilt",
    "Respond safely to harassment, doxxing and image-based abuse, and support someone else"
  ],
  read:[
    {book:"wss", where:"Chapter 1, “Technology in Everyday Life and Business”, Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”", note:"Read “Internet and Web Privacy”, “Cookies”, “Browsing History”, “Posting on Social Media” and “Ensuring Privacy”. The security parts repeat Unit 3."},
    {book:"ics", where:"Background reading: Chapter 14, Section 14.3 “Governing the Use of Cyber Resources”", note:"Written for computer science students, and mostly about responsible computing in organizations. Skim it for the parts on using data responsibly."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Your digital footprint ===================== */
  {id:"t1u5-l1", title:"Your digital footprint", minutes:70,
   hook:{q:"Kenji has never told a shopping app that he has knee pain. Could the app still have “knee problems” on record about him?", options:["No: an app only knows what you tell it","Yes: it can guess from what he searches for and looks at","Only if he paid with a credit card","Only if a doctor shares his medical records"], answer:1, reveal:"**Yes.** Apps and websites record what you look at, and software can turn that record into guesses about you. A week of searches for knee exercises and knee supports is enough. This lesson shows the three kinds of data that organizations hold about you: what you give them, what they record, and what they guess. It also covers the companies that buy and sell it."},
   goals:[
     "Tell apart your active and your passive digital footprint",
     "Sort what apps collect into provided, observed and inferred data",
     "Read an app’s privacy label on your phone",
     "Explain what data brokers and people-search sites are, and why your footprint matters"
   ],
   learn:[
    {h:"Footprints you leave on purpose, and by accident", body:[
      {lead:"Every time you go online you leave traces. You choose to leave some of them. Many you never see."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. The practice times allow for typing on a phone, which is slower than most people expect.",
      "Imagine walking across a beach. You might write your name in the sand on purpose. But you also leave a footprint with every step, without thinking about it. Someone could follow those footprints and see where you went and where you stopped.",
      "Your [[digital-footprint|digital footprint]] is the same idea online: the record of what you do, and what can be worked out from it. It has two parts, an active one and a passive one.",
      {list:[
        "Your [[active-footprint|active footprint]]: things you share on purpose. A post, a product review, a profile photo, a comment in a community group, a form you fill in.",
        "Your [[passive-footprint|passive footprint]]: things recorded about you as a side effect. Which pages you visited and for how long, where your phone was, which ads you tapped, what device you use, who you message and when."
      ]},
      {table:[
        ["Situation","Active footprint","Passive footprint"],
        ["Amara posts a photo of her new bakery","The photo, the caption and the tags","The time, her phone model, and maybe the location saved inside the photo"],
        ["Kenji searches for knee exercises","Nothing he chose to publish","The searches, the pages he opened, and a guess that his knee hurts"],
        ["Lucía looks at cribs in an online shop but doesn’t buy","Nothing","The products she viewed, how long she looked, and a guess that she is expecting a baby"],
        ["Tomás joins a running club’s chat group","His name, number and messages","Who he talks to, how often, and from where"]
      ]},
      {key:"Your active footprint is what you say. Your passive footprint is what can be seen and guessed. For most people, the passive part is much larger."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Think of three things you did online today or yesterday, for example a message, a search and a video. In a notes app or on paper, write each one with two parts. First, what you **chose** to share (active). Second, what was **recorded** without you choosing (passive). A model answer to compare with comes after the next question."
    ]},
    {h:"What apps and websites collect", body:[
      "**Check your answer to Your turn 1.** Here is a model answer for one activity. “I sent a message to my sister. Active: the words and the photo I sent. Passive: the time, who I sent it to, my phone model, and roughly where I was.” Your passive lists are probably longer than your active lists. For most people they are.",
      "[[personal-data|Personal data]] is any information about a person who can be identified. It includes your name. It also includes your email address, your phone’s location, numbers that identify your device, photos of you, and even a pattern of behavior that points to you. Organizations get it in three ways:",
      {table:[
        ["Kind","Examples","Where it comes from"],
        ["Provided","Name, email, date of birth, posts, messages, uploaded photos","You type or upload it"],
        ["Observed","Pages and products viewed, taps, location, device type, [[ip-address|IP address]], when you use an app","Recorded automatically while you use the service"],
        ["Inferred","“Probably a parent”, “interested in running”, “likely to move soon”","Worked out from the first two kinds, usually by software"]
      ]},
      "The word **inferred** means “worked out from other facts”. The inferred row surprises most people. You never told a shop you were expecting a baby, but a pattern of purchases can suggest it. Inferences can also be wrong, and you usually can’t see them. This is one reason the laws in Lesson 6 let you ask what an organization holds about you.",
      {fig:'<svg viewBox="0 0 340 304"><defs><marker id="t1u5l1b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="8" y="8" width="158" height="86" rx="10" stroke-width="2"/><text x="87" y="32" text-anchor="middle">Provided</text><text class="s" x="87" y="54" text-anchor="middle">you type or upload it</text><text class="s" x="87" y="74" text-anchor="middle">name, posts, photos</text><rect class="d-gold" x="174" y="8" width="158" height="86" rx="10" stroke-width="2"/><text x="253" y="32" text-anchor="middle">Observed</text><text class="s" x="253" y="54" text-anchor="middle">recorded as you use it</text><text class="s" x="253" y="74" text-anchor="middle">pages, taps, location</text><path class="d-ink" d="M87 94 L140 136" stroke-width="2" marker-end="url(#t1u5l1b)"/><path class="d-ink" d="M253 94 L200 136" stroke-width="2" marker-end="url(#t1u5l1b)"/><rect class="d-rose" x="40" y="140" width="260" height="70" rx="10" stroke-width="2"/><text x="170" y="164" text-anchor="middle">Inferred</text><text class="s" x="170" y="186" text-anchor="middle">guesses that software</text><text class="s" x="170" y="202" text-anchor="middle">works out from both</text><path class="d-ink" d="M170 210 L170 236" stroke-width="2" marker-end="url(#t1u5l1b)"/><rect class="d-panel" x="8" y="240" width="324" height="56" rx="10" stroke-width="2"/><text class="s" x="170" y="262" text-anchor="middle">“probably a parent” · “likes running”</text><text class="s" x="170" y="282" text-anchor="middle">can be wrong, and you rarely see them</text></svg>', alt:"Two boxes at the top: Provided data, which you type or upload, such as your name, posts and photos; and Observed data, recorded as you use a service, such as pages, taps and location. Arrows from both lead to a third box: Inferred data, guesses that software works out from both. Below it, examples: “probably a parent”, “likes running”. They can be wrong, and you rarely see them.", cap:"Three kinds of personal data. The guesses at the bottom are made from the other two."},
      {ex:"Priya installs a free fitness app. In one week it records these things.\nProvided: her email address and her age.\nObserved: her step counts, her running routes, and the times she opens the app.\nInferred: she runs early in the morning near one park, and is “likely interested in sports nutrition”.\nThe running routes alone show roughly where she lives, because they start and end at her home.", label:"Worked example: one free app, one week", mono:true},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Both app stores show a short summary of what an app says it collects, called a **privacy label**. Read the label of one app you use every day.",
      {ol:[
        "**iPhone:** open the **App Store** and find the app. Scroll down to **App Privacy** and tap **See Details**. The data is sorted under up to three headings: **Data Used to Track You**, **Data Linked to You** and **Data Not Linked to You**.",
        "**Android:** open **Google Play** and find the app. Scroll down to **Data safety** and tap **See details**. It lists the data the app **shares** with other companies and the data it **collects**.",
        "Write down two kinds of data on the label that surprise you, given what the app does."
      ]},
      "**Expected:** a list of data types such as Location, Contact info, Identifiers, Purchases or Usage data. **Identifiers** include your phone’s **advertising ID**: a number that lets apps link what you do in different apps, to choose ads for you. The app’s developer writes the label, so treat it as a guide, not a guarantee."
    ]},
    {h:"Data brokers and people-search sites", body:[
      "A [[data-broker|data broker]] is a company that collects information about people from many sources, combines it, and sells or shares it. The US Federal Trade Commission (FTC), a government agency that protects consumers, describes where brokers get data. They buy it from other brokers, copy public social media profiles, and use government records such as property, voter and court records.",
      "**People-search sites** are the kind of data broker you can see. Type a name, and they sell a report with addresses, phone numbers and relatives. Most data brokers have no direct relationship with you. You’ve never heard of them, never signed up, and can’t easily see what they hold.",
      "Most people-search sites let you ask them to remove your listing for free (Lesson 11 shows the steps). The FTC warns that listings can come back when public records change, so check again every few months.",
      {h:"Old accounts are part of your footprint too"},
      "A shop or forum you used years ago may still hold your name, email address, password and order history. If that company is hacked, your old details can leak. Closing accounts you no longer use makes your footprint smaller. Download anything you want to keep first.",
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Search for yourself, the way a stranger would. Use a **private window**: a browser window that doesn’t use your history or your sign-ins, so the results aren’t tailored to you. Lesson 3 explains private windows in detail.",
      {ol:[
        "Open a private window. **Chrome:** tap More (⋮ on Android, … on iPhone), then **New Incognito tab**. **Safari on iPhone:** tap More (…), or touch and hold the Tabs button (two squares), then **New Private Tab**.",
        "Search for your full name in quotes, for example `\"Ana Pereira\"`. Then search your name with your town, then your email address.",
        "Switch to **Images** and look at the pictures that come up for your name.",
        "Close the private window when you finish."
      ]},
      "**Expected:** most people find something they had forgotten: an old profile, a photo, a club list, or a listing on a people-search site. Write each one down. Don’t pay a site that offers to “reveal” more about you."
    ]},
    {h:"Why it matters", body:[
      {list:[
        "**Sensitive guesses.** Inferences can touch your health, money worries, religion or sexuality, whether or not they are right.",
        "**Safety.** An address or a daily routine from a data broker can help a stalker or an abusive former partner find someone.",
        "**Scams.** Detailed profiles make scam messages more convincing (see {{phishing}}).",
        "**Breaches.** The more data is collected and kept, the more there is to leak (see {{data-breach}})."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“I have nothing to hide.”** Privacy isn’t about hiding wrongdoing. It is about choosing who knows your address, your health, your money and where your children go to school.",
        "**“Deleting a post deletes it.”** It may already have been copied, screenshotted or shared. Treat anything public as possibly permanent.",
        "**“Only social media collects data.”** Shops, apps, cars, smart TVs and loyalty cards do too.",
        "**“It’s hopeless, so why bother?”** A few settings (Lessons 3 to 5) cut a lot of collection. You don’t need to be perfect to be much better protected."
      ]},
      {key:"You can’t erase your footprint, but you can make it smaller and choose more of what goes into it. The next lesson shows how tracking adds to it, with code you run yourself."}
    ]}
   ],
   try:[
    {id:"t1u5-l1-x1", after:0, type:"sort", q:"Sort each item into Mei’s active or passive digital footprint.", buckets:["Active (she chose to share it)","Passive (recorded as a side effect)"], items:[
      {t:"A review she wrote of a local café", b:0, why:"She wrote and published it on purpose: active."},
      {t:"The time of day she usually opens her banking app", b:1, why:"Recorded automatically as she uses the app: passive."},
      {t:"Her profile photo on a professional networking site", b:0, why:"She chose to upload it: active."},
      {t:"The location stored inside a photo she sent by email", b:1, why:"She chose to send the photo, but the hidden location data came along without her choosing it: passive."},
      {t:"A list of products she looked at but didn’t buy", b:1, why:"Looking isn’t publishing. The shop recorded it as a side effect: passive."},
      {t:"A comment she posted in a parents’ group", b:0, why:"A post she chose to write: active."}
    ]},
    {id:"t1u5-l1-x9", after:1, type:"sort", q:"A cooking app holds these facts about Dmitri. Sort each one by where it came from.", buckets:["Provided (he typed or uploaded it)","Observed (recorded as he used the app)","Inferred (worked out by the app)"], items:[
      {t:"His date of birth, from the sign-up form", b:0, why:"He typed it in himself: provided."},
      {t:"A photo of his soup that he uploaded", b:0, why:"He chose to upload it: provided."},
      {t:"He opens the app every evening around 6 pm", b:1, why:"Nobody asked him. The app recorded the times as he used it: observed."},
      {t:"The 40 recipes he looked at last month", b:1, why:"Viewing is recorded automatically: observed."},
      {t:"“Probably vegetarian”", b:2, why:"He never said this. The app guessed it from the recipes he viewed: inferred."},
      {t:"“Likely cooking for a family of four”", b:2, why:"A guess worked out from the portion sizes he chose: inferred. It could be wrong."}
    ]},
    {id:"t1u5-l1-x6", after:1, type:"spot", q:"This is part of a free flashlight app’s privacy label. Tap the items a flashlight has no real need to collect.", ask:"not needed for a flashlight", parts:[
      "Data collected: ",
      {t:"Precise location", flag:true, why:"A flashlight works the same anywhere. Precise location is valuable to advertisers and data brokers, not to the flashlight."},
      " · ",
      {t:"Crash logs", flag:false, why:"Crash reports help the developer fix bugs. That’s a reasonable thing for almost any app to collect."},
      " · ",
      {t:"Contacts", flag:true, why:"A flashlight has nothing to do with your contacts. This is a classic sign that an app collects too much."},
      " · ",
      {t:"App version", flag:false, why:"Knowing which version you use helps with updates and bug fixes."},
      " · ",
      {t:"Advertising ID", flag:true, why:"The flashlight doesn’t need it. Apps use it to link your activity in different apps, to choose ads for you."},
      " · ",
      {t:"Device model", flag:false, why:"Useful for making the light work properly on different phones, and for crash reports."}
    ]},
    {id:"t1u5-l1-x10", after:2, type:"mcq", q:"Ana searches her name and finds her home address and phone number on a people-search site. She has never used that site. Where did it most likely get them?", options:[
      {t:"From public records and other data brokers", ok:true, why:"Right. People-search sites are data brokers. They combine property, voter and court records, public profiles and data bought from other brokers."},
      {t:"From her phone, which sent them to the site", why:"She never used the site, so her phone had no contact with it. Brokers collect from records and other companies."},
      {t:"Ana must have signed up and forgotten", why:"Brokers don’t need you to sign up. Most have no direct relationship with the people they list."},
      {t:"The site must have hacked her email", why:"There’s no need to hack anything. Addresses and phone numbers are often in public records and in data that brokers buy and sell."}
    ]}
   ],
   apply:{intro:"Make your footprint a little smaller. Both tasks use your own accounts and need nothing new.", tasks:[
     {t:"Close one account you no longer use (works on a phone, about 15 minutes)", how:["In your email, search for words such as **welcome**, **verify your email** or **your new account**. Old sign-up emails show the services you joined.","Choose one service you no longer use. Sign in, and download anything you want to keep, such as photos, messages or receipts.","In the account settings, look for **Delete account** or **Close account**. It is often under **Account**, **Privacy** or **Your data**. If you can’t find it, search the service’s help pages for “delete account”.","**Expected:** a message or email confirming the request. Some services wait a few weeks before they delete everything, so you can change your mind."], write:"The account you closed, or the one you plan to close"},
     {t:"Search for your email address and phone number (works on a phone, about 5 minutes)", how:["In a private window, search for your email address in quotes, then your phone number in quotes.","Note any site that shows them: an old forum, a club list, a people-search site.","If it is your own old profile, sign in and remove the detail. If it is someone else’s site, Lesson 11 shows how to ask them to remove it."], write:"What turned up for your email address and phone number"}
   ], proof:"A private note of what a stranger can find about you online, two surprising items from one app’s privacy label, and one old account closed or planned for closing."},
   read:[
     {book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Internet and Web Privacy” and “Posting on Social Media”"}
   ]
  },
  /* ===================== LESSON 2 · How tracking follows you ===================== */
  {id:"t1u5-l6", title:"How tracking follows you", minutes:85,
   hook:{q:"A shop sends you a marketing email. How can it know whether you opened it?", options:["It can’t know that","A tiny, invisible image in the email reports back when it loads","Your email provider sends the shop a list of readers","Only if you agree to send a read receipt"], answer:1, reveal:"Often through a **tracking pixel**: a tiny, usually invisible image. When your email app downloads it, the shop’s computer learns that this email was opened, and when. It is one of several ways your [[passive-footprint|passive footprint]] grows. In this lesson you set and delete a cookie with two lines of code, and see what your own browser tells every website it visits."},
   goals:[
     "Explain what a tracker is, and how scripts from other companies get onto the pages you visit",
     "Set, read and delete a cookie in the Web Lab, and explain first-party and third-party cookies",
     "Explain tracking pixels, device fingerprinting and sign-ins in plain words",
     "Tell contextual ads from behavioral ads, and follow how tracking leads to a targeted ad"
   ],
   learn:[
    {h:"Trackers, and the code that runs them", body:[
      {lead:"A web page is more than words and pictures. It also contains code: instructions that your browser carries out."},
      "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice: three Your turn tasks in the **Web Lab**, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. Typing code on a phone is slow at first, and the times allow for that.",
      "A small program inside a web page is called a **script**. Most scripts are written in [[javascript|JavaScript]], the programming language that every browser can run. Scripts make pages do things: open a menu when you tap it, check a form, play a video.",
      "Many pages also load scripts from **other companies**. Two kinds are very common. **Analytics** scripts count visitors and record what they do on the site. **Ad network** scripts belong to companies that place ads on thousands of different websites.",
      "A [[tracker]] is anything that records what you do so it can be linked together later, often across many websites and apps. Most trackers are scripts, images or IDs that belong to analytics and advertising companies, not to the site you are visiting.",
      {key:"When you open a page, you also run code from companies you didn’t choose to visit. That code can record what you do."}
    ]},
    {h:"A cookie: a note the site leaves in your browser", body:[
      "Unit 4’s lesson “Cookies, the cache and private windows” introduced the [[cookie]]: a small piece of text that a website asks your [[web-browser|browser]] to store and send back later. It works like a coat-check ticket. The site gives you a ticket, and next time it sees the ticket, it knows you are the same visitor.",
      "You can make a cookie yourself, with a short script of four lines. The **Web Lab** in this app runs real web pages, even on a phone. Your scratch page is the Lab challenge **Your first page**. Its task is a page for a community garden, with a heading and a paragraph. If you keep those two lines at the top, **Check** always shows a ✓, and you can ignore the ticks. The part you want is **Console output**, under the ticks.",
      {code:'<h1>Green Corner Garden</h1>\n<p>We grow vegetables together every weekend.</p>', lang:"html", label:"Keep these two lines at the top", weblab:"wl-first-page"},
      {code:'<script>\ndocument.cookie = "visits=1";\nconsole.log("Cookies: " + document.cookie);\n<\/script>', lang:"html", label:"Type these four lines under them"},
      "Here is what each line does.",
      {ol:[
        "`<script>` starts a script. The words in angle brackets are **tags**: labels that tell the browser what each part of a page is. This one says “JavaScript starts here”.",
        "`document.cookie = \"visits=1\";` asks the browser to store a cookie called `visits` with the value `1`, for this website. The semicolon `;` ends the instruction, like a period ends a sentence.",
        "`console.log(...)` writes a line to the **Console**, a place where scripts can show messages. The Lab shows it under **Console output**. Inside the brackets, `+` joins the words `Cookies: ` and all the cookies this site can read.",
        "`<\/script>` ends the script."
      ]},
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      {lab:"wl-first-page", t:"Open **Your first page**"},
      "If your keyboard types curly quotes “ ”, switch them to straight quotes `\"` or the code won’t run.",
      {ol:[
        "Open **Your first page** (the **Practice in the Web Lab** link just above). If the editor doesn’t already have the garden heading and paragraph, tap **Start again**, then copy or type the two lines.",
        "Under them, **type** the four lines of the script yourself. Use the Lab’s keys for `<`, `/`, `\"`, `=`, `(`, `)` and `;`. The `+` sign is on your keyboard’s symbol page (tap **123** or **?123**).",
        "Press **Check**. Under **Console output** you should see: `Cookies: visits=1`",
        "Now delete line 2 of the script, the one with `= \"visits=1\"`. Keep the other three lines. Before you press **Check** again, guess what you will see. The next card has the answer."
      ]},
      {tip:"Use the Lab’s own `\"` key. With curly quotes, nothing appears under **Console output**, and there is no error message."}
    ]},
    {h:"Why some cookies can follow you", body:[
      "**Check your guess.** You still see `Cookies: visits=1`. Your code no longer makes a cookie, but the browser kept the one from before and gave it back to the page. This is how a site recognizes you on your next visit.",
      "A cookie stays until it expires. A real site usually gives each cookie a lifetime with `max-age`, the number of seconds to keep it. One year is 365 × 24 × 60 × 60 = 31,536,000 seconds, a common choice. A `max-age` of 0 means “delete it now”.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Type this new line just above the `console.log` line, then press **Check**.",
      {code:'document.cookie = "visits=1; max-age=0";', lang:"js", label:"Type this line above console.log"},
      "**Expected:** `Cookies: ` with nothing after it. The browser has deleted the cookie. Clearing cookies in your browser’s settings does the same thing for many sites at once.",
      {h:"First-party and third-party cookies"},
      "The cookie you made belongs to the site in the address bar. That is a [[first-party-cookie|first-party cookie]]. First-party cookies do useful jobs, such as keeping you signed in or remembering your cart.",
      "A [[third-party-cookie|third-party cookie]] is set by a **different** company whose code is on the page, such as an ad network. Suppose the same ad network’s script is on a news site, a shop and a recipe blog. Its cookie goes back to the ad network from all three. So the ad network sees one browser visiting all three sites, and can link the visits into one profile.",
      {fig:'<svg viewBox="0 0 340 400"><defs><marker id="t1u5l1a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="8" y="10" width="140" height="54" rx="10" stroke-width="2"/><text x="78" y="33" text-anchor="middle">News site</text><text class="s" x="78" y="51" text-anchor="middle">loads tracker code</text><rect class="d-lup" x="8" y="84" width="140" height="54" rx="10" stroke-width="2"/><text x="78" y="107" text-anchor="middle">Online shop</text><text class="s" x="78" y="125" text-anchor="middle">loads tracker code</text><rect class="d-lup" x="8" y="158" width="140" height="54" rx="10" stroke-width="2"/><text x="78" y="181" text-anchor="middle">Recipe blog</text><text class="s" x="78" y="199" text-anchor="middle">loads tracker code</text><rect class="d-gold" x="196" y="56" width="136" height="104" rx="10" stroke-width="2"/><text x="264" y="84" text-anchor="middle">Ad network</text><text class="s" x="264" y="108" text-anchor="middle">reads the same</text><text class="s" x="264" y="126" text-anchor="middle">cookie on all</text><text class="s" x="264" y="144" text-anchor="middle">three sites</text><path class="d-ink" d="M148 37 L192 82" stroke-width="2" marker-end="url(#t1u5l1a)"/><path class="d-ink" d="M148 111 L192 111" stroke-width="2" marker-end="url(#t1u5l1a)"/><path class="d-ink" d="M148 185 L192 140" stroke-width="2" marker-end="url(#t1u5l1a)"/><path class="d-ink" d="M264 160 L264 226" stroke-width="2" marker-end="url(#t1u5l1a)"/><rect class="d-rose" x="8" y="232" width="324" height="92" rx="10" stroke-width="2"/><text x="170" y="256" text-anchor="middle">One profile for one browser</text><text class="s" x="170" y="278" text-anchor="middle">read health news · viewed running shoes</text><text class="s" x="170" y="296" text-anchor="middle">and saved vegetarian recipes</text><text class="s" x="170" y="314" text-anchor="middle">guess: “fitness fan, aged 25–34?”</text><path class="d-ink" d="M170 324 L170 350" stroke-width="2" marker-end="url(#t1u5l1a)"/><rect class="d-sage" x="40" y="354" width="260" height="38" rx="10" stroke-width="2"/><text x="170" y="378" text-anchor="middle">Shoe ads follow you to new sites</text></svg>', alt:"Three websites (a news site, an online shop and a recipe blog) each load code from the same ad network. The ad network reads the same cookie on all three sites. It links the visits into one profile for one browser, with a guess about the person’s interests and age. Then it shows shoe ads on other sites.", cap:"One company’s code on many sites can link your visits into a single profile."}
    ]},
    {h:"Pixels, fingerprints and sign-ins", body:[
      "Cookies are only one way to track. Here are three more.",
      {h:"Tracking pixels"},
      "A [[tracking-pixel|tracking pixel]] is a tiny image, usually 1 pixel wide and invisible. Here is one, in the HTML of a marketing email. You don’t need to type it.",
      {code:'<img src="https://shop.example/open.gif?id=8841" width="1" height="1" alt="">', lang:"html", label:"A tracking pixel inside an email"},
      "`<img>` shows an image. `src` says where to download it from. The `?id=8841` part is a label that the shop gave to **this one email**, sent to you. When your email app downloads the image, the shop’s computer records: “email 8841 was opened, at this time, from this [[ip-address|IP address]]”. The width and height of 1 make it a single dot that you never notice.",
      {h:"Device fingerprinting"},
      "[[fingerprinting|Device fingerprinting]] stores nothing on your device. Instead, a script reads many small details that your browser shares with every site anyway: screen size, language, time zone, fonts, browser version. Each detail is shared by millions of people. The **combination** can be unusual enough to pick out one device, like recognizing a person by height, coat, walk and voice together. Clearing cookies doesn’t remove a fingerprint.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "See part of your own fingerprint. In your scratch page, delete the old script (keep the garden heading and paragraph), and type this one instead. Then press **Check**.",
      {code:'<script>\nconsole.log(screen.width);\nconsole.log(screen.height);\nconsole.log(navigator.language);\n<\/script>', lang:"html", label:"Type this script", weblab:"wl-first-page"},
      "`screen.width` and `screen.height` are your screen’s size, measured the way the browser measures it. `navigator.language` is the language your browser asks for. **Expected:** three lines under **Console output**. On a phone that is 390 wide, set to US English, they are:",
      {ex:"390\n844\nen-US", label:"Console output on one phone", mono:true},
      "Your numbers will differ. A computer usually shows larger numbers than a phone. The language is a short code: `en-US` is English as used in the United States, `ja` is Japanese. You read three details with three lines of code. A fingerprinting script reads dozens, without asking.",
      {h:"Signing in"},
      "Whenever you sign in, with an email address or a “Sign in with…” button, the company knows exactly who you are. It can link what you do to your account on every device you use. No cookie trick is needed."
    ]},
    {h:"What tracking is used for: targeted ads", body:[
      "[[targeted-advertising|Targeted advertising]] means choosing which ad to show you, based on information about you. There are two broad kinds:",
      {table:[
        ["Kind","Based on","Example"],
        ["Contextual","What is on the page right now","An ad for tents next to an article about camping"],
        ["Behavioral (personalized)","Your profile: history, location, guesses","An ad for the exact tent you looked at last week, shown on a news site"]
      ]},
      "Behavioral advertising is what tracking feeds. Your visits are linked into a profile, the profile gets guesses added, and the guesses choose the ad. Contextual ads need no profile at all.",
      {h:"Common misconceptions"},
      {list:[
        "**“If I block cookies, I can’t be tracked.”** Fingerprinting, pixels and sign-ins still work.",
        "**“Cookies are viruses.”** A cookie is a short piece of text, like `visits=1`. It can’t run or harm your device. The privacy question is who reads it, and where.",
        "**“Only the site I visit sees me.”** The scripts of every other company on that page can see the visit too."
      ]},
      {key:"Cookies, pixels, fingerprints and sign-ins link your visits into a profile, and the profile chooses your ads. The next lesson shows the browser settings that block some of this."}
    ]}
   ],
   try:[
    {id:"t1u5-l6-x1", after:2, type:"mcq", q:"On a recipe site, a script runs `document.cookie = \"lang=es\";`. The next day, Lucía opens another page on the same site. That page runs `console.log(\"Cookies: \" + document.cookie);`. What appears in the Console?", options:[
      {t:"Cookies: lang=es", ok:true, why:"Right. The browser kept the cookie from yesterday and gives it back to every page on the same site, just like `visits=1` in Your turn 1."},
      {t:"Cookies: (with nothing after it)", why:"That would happen only if the cookie had been deleted, for example with `max-age=0`. A cookie stays until it expires."},
      {t:"Cookies: document.cookie", why:"`document.cookie` isn’t in quotes, so JavaScript reads the cookies instead of showing the words."},
      {t:"An error, because the page didn’t set the cookie itself", why:"Any page on the same site can read that site’s cookies, whichever page set them."}
    ]},
    {id:"t1u5-l1-x2", after:3, type:"match", q:"Match each tracking technique to how it works.", pairs:[
      ["Third-party cookie","An ad company’s code on many sites stores an ID in your browser and reads it back on each site","The cookie belongs to the company whose code is on the page, not the site you’re on, so it can link visits across sites."],
      ["Tracking pixel","A tiny hidden image in an email reports when you open it","Loading the image tells the sender’s server the email was opened, when and on what device."],
      ["Device fingerprinting","Screen size, fonts, time zone and browser details are combined to recognize your device","Nothing is stored on your device, so clearing cookies doesn’t remove it."],
      ["Signing in","You give your email address, so the company knows exactly who you are","Once you’re signed in, the company can link your activity on any device to your account."]
    ]},
    {id:"t1u5-l1-x4", after:3, type:"mcq", q:"Kenji clears all his cookies every evening. Next morning, an ad company still recognizes his laptop on a site he has never visited before. Which technique most likely explains this?", options:[
      {t:"Device fingerprinting, which stores nothing on his laptop", ok:true, why:"It combines details his browser shares with every site. Fingerprinting doesn’t rely on stored data, so clearing cookies has no effect on it."},
      {t:"A third-party cookie from yesterday", why:"He cleared his cookies, so yesterday’s cookies are gone."},
      {t:"His laptop’s battery level", why:"Battery level alone isn’t used to recognize devices across sites in everyday tracking. The combination of many browser details is."},
      {t:"The new site simply guessed at random that it was his laptop", why:"Recognition here isn’t a guess. It comes from a technique that links his device across sites."}
    ]},
    {id:"t1u5-l1-x5", after:4, type:"order", q:"Put the steps of behavioral ad targeting in order, from the first visit to the ad.", items:[
      {t:"Ana reads an article about hiking on a news site", why:"Everything starts with a visit to a site that carries an ad company’s code."},
      {t:"The ad company’s code on that page records her browser’s ID and the topic", why:"The tracker on the page sees the visit and what it was about."},
      {t:"She later looks at walking boots on a shop that uses the same ad company", why:"The same company sees the same ID on another site."},
      {t:"The company adds “interested in hiking boots” to the profile for that ID", why:"Visits are linked and a guess is made."},
      {t:"A boot ad appears when she visits a third, unrelated site", why:"The profile is used to choose the ad: this is behavioral targeting."}
    ]},
    {id:"t1u5-l1-x8", after:4, type:"explain", q:"Rahul looks at running shoes on an online shop. An hour later, ads for the same shoes appear on a news site and a recipe blog. Explain how that can happen.", hint:"Whose code is on all three sites? What does a third-party cookie let it do?", model:"The shop, the news site and the blog all load code from the same ad company, which is a tracker. That company sets a third-party cookie in Rahul’s browser. This is a small piece of text that his browser sends back whenever another page loads the company’s code. So the company recognizes the same browser on all three sites, links the visits into one profile (“interested in running shoes”) and picks the shoe ad to show him. This is part of his passive footprint: he never chose to share it.", points:["Says the same ad or tracking company’s code is on all the sites", "Explains the third-party cookie that lets it recognize the same browser", "Says the visits are linked into a profile used to choose ads"]}
   ],
   apply:{intro:"Use what you learned on your own devices: stop email pixels from reporting back, and look at the cookies one real site has stored.", tasks:[
     {t:"Stop email images loading by themselves (works on a phone, about 10 minutes)", how:{
       phone:["**Gmail app (Android or iPhone):** tap Menu (☰) → **Settings**, then tap your account. Tap **Images** (on Android it is under **Data usage**) and choose the option that asks first, such as **Ask before showing** or **Ask before displaying external images**.","**Mail app on iPhone:** open **Settings → Apps → Mail → Privacy Protection** (on older iOS, **Settings → Mail → Privacy Protection**). Turn on **Protect Mail Activity**. Mail then downloads images privately, so senders can’t see when you open an email.","**Expected (Gmail):** marketing emails now show a link such as **Show pictures** or **Display images** instead of the pictures. Tap it only for senders you trust."],
       win:["**Gmail in a browser:** click Settings (the gear) → **See all settings**. In **Images**, choose **Ask before displaying external images**, then click **Save Changes** at the bottom.","**Expected:** marketing emails show a **Display images below** link instead of the pictures."],
       mac:["**Mail app:** choose **Mail → Settings → Privacy** and turn on **Protect Mail Activity**.","**Gmail in a browser:** click Settings (the gear) → **See all settings**. In **Images**, choose **Ask before displaying external images**, then click **Save Changes**."],
       chromeos:["**Gmail in Chrome:** click Settings (the gear) → **See all settings**. In **Images**, choose **Ask before displaying external images**, then click **Save Changes** at the bottom.","**Expected:** marketing emails show a **Display images below** link instead of the pictures."]
     }, write:"Which email app you changed, and what a marketing email looks like now"},
     {t:"Look at the cookies one site has stored (works on a phone, about 5 minutes)", how:{
       phone:["**Chrome on Android:** open a news or shopping site. Tap the icon at the left of the address bar (**Page info**), then **Cookies and site data**.","**Safari on iPhone:** open **Settings → Apps → Safari → Advanced → Website Data** (on older iOS, **Settings → Safari → Advanced → Website Data**). It lists the sites that have stored data on your phone.","**Expected:** a number of cookies or sites, often more than you would guess. You can delete them there if you want."],
       win:["**Chrome or Edge:** open a news or shopping site. Click the icon at the left of the address bar, then **Cookies and site data** (Edge: **Cookies**).","**Expected:** a count of cookies, often from several companies besides the site you opened."],
       mac:["**Safari:** choose **Safari → Settings → Privacy → Manage Website Data** and search for the site.","**Chrome:** click the icon at the left of the address bar, then **Cookies and site data**."],
       chromeos:["Open a news or shopping site in Chrome. Click the icon at the left of the address bar, then **Cookies and site data**.","**Expected:** a count of cookies, often from several companies."]
     }, write:"The site you checked, and how many cookies or companies you saw"}
   ], proof:"You set, read and deleted a cookie with your own code, and read three fingerprint details from your own browser. Your email no longer loads tracking images without asking."},
   read:[
     {book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Cookies” and “Browsing History”"}
   ]
  },
  /* ===================== LESSON 3 · Your browser’s privacy tools ===================== */
  {id:"t1u5-l7", title:"Your browser’s privacy tools", minutes:70,
   hook:{q:"Adwoa opens a private window and signs in to her online bank. Who can still see what she does in that window?", options:["Nobody: that’s what private windows are for","The bank, and the network she is connected to","Only people who use the same computer later","Only the browser company"], answer:1, reveal:"**The bank, and the network.** A private window only stops **her device** keeping a record after she closes it. The bank knows exactly who she is, because she signed in. This lesson covers three tools that every browser has: tracking protection, cookie banners and private windows. You learn what each one does, and what it doesn’t."},
   goals:[
     "Describe what the main browsers do about third-party cookies, and change the setting in yours",
     "Choose an option on a cookie banner, and know what each button means",
     "Open a private window on your phone and computer, and explain what it does and doesn’t hide"
   ],
   learn:[
    {h:"What your browser does by default", body:[
      {lead:"Your browser decides which cookies and trackers it accepts before you change anything. The browsers don’t all decide the same way."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "Most browsers now have **tracking protection**: settings that block or limit trackers from other companies. As of late 2026, the defaults differ:",
      {table:[
        ["Browser","Third-party cookies, by default"],
        ["Safari (Apple)","**Blocked**. The setting is called **Prevent cross-site tracking**. “Cross-site” means from one website to another."],
        ["Firefox (Mozilla)","**Limited**. Known trackers are blocked, and each website gets its own separate cookie “jar”, so a cookie can’t follow you to the next site."],
        ["Chrome (Google)","**Allowed** in normal windows, and blocked in private (Incognito) windows. You can block them in **Settings**."],
        ["Edge (Microsoft)","**Partly blocked**. The default, **Balanced**, blocks some known trackers. **Strict** blocks more."]
      ]},
      "Chrome is the most used browser in the world, so third-party cookies still work for a large share of people. If you use Chrome, the setting below is worth a minute.",
      {warn:"Blocking third-party cookies helps, but it doesn’t make you invisible. Fingerprinting, pixels and signing in still work (Lesson 2). Think of it as closing one door, not locking the house."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Find your browser’s setting, and write down what it says now.",
      {ol:[
        "**Chrome on Android:** tap More (⋮) → **Settings → Privacy and security → Third-party cookies**. On some versions it is under **Settings → Site settings → Third-party cookies**.",
        "**Safari on iPhone:** open **Settings → Apps → Safari** (on older iOS, **Settings → Safari**) and look at **Prevent Cross-Site Tracking**.",
        "**Chrome on a computer (Windows 10 or 11):** More (⋮) → **Settings → Privacy and security → Third-party cookies**.",
        "Chrome on iPhone doesn’t have this setting. If you use it, look at Safari’s setting instead."
      ]},
      "**Expected:** Chrome shows options such as **Allow third-party cookies** and **Block third-party cookies**, with one selected. Safari shows a switch that is green (on). If you choose to block them in Chrome, a few sites may ask you to allow them again. Chrome lets you add an exception for one site."
    ]},
    {h:"Cookie banners: what to tap", body:[
      "In many countries, the law says a website must ask before it stores cookies it doesn’t need in order to work. That is why so many sites open with a **cookie banner**: a box asking you to choose. Laws in the European Union and the United Kingdom are the best known, so you see these banners most on sites that serve people there.",
      "**Strictly necessary** cookies are the ones a site needs to work at all: keeping your cart, keeping you signed in, remembering your cookie choice. All other cookies are optional, such as those for analytics and advertising. You can say no to them, and the site will normally still work.",
      {table:[
        ["Button","What it usually means"],
        ["**Accept all**","Every cookie the site uses, including advertising and analytics from other companies"],
        ["**Reject all** or **Necessary only**","Only the cookies the site needs to work"],
        ["**Manage**, **Settings** or **Options**","A list of switches, often with some turned on already. Turn off what you don’t want, then tap **Save** or **Confirm choices**."]
      ]},
      "Many banners make **Accept all** big and bright, and hide the other choice behind a small link. That design is on purpose. Lesson 10 shows other designs like it. You can take the small link.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Most sites also let you change your choice later. Open a news or shopping site you use. Scroll to the very bottom of the page and look for a link such as **Cookie settings**, **Privacy choices** or **Manage cookies**.",
      {ol:[
        "Tap the link. A panel opens with your current choices.",
        "Turn off every group except the necessary one, or tap **Reject all**.",
        "Tap **Save** or **Confirm choices**, then use the site for a minute."
      ]},
      "**Expected:** the site still works: you can read, search and use your cart. If a site has no such link, try another; most large sites in Europe and the UK have one."
    ]},
    {h:"Private windows: what they do and don’t do", body:[
      "Unit 4’s lesson “Cookies, the cache and private windows” introduced the [[private-browsing|private window]]: **Incognito** in Chrome, **InPrivate** in Edge, and **Private** windows or tabs in Firefox and Safari. Its job is to protect you from **people who use the same device**, not from the internet.",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-sage" x="8" y="8" width="324" height="104" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Hidden after you close it</text><text class="s" x="170" y="56" text-anchor="middle">from the next person who uses</text><text class="s" x="170" y="74" text-anchor="middle">this phone or computer:</text><text class="s" x="170" y="96" text-anchor="middle">history, cookies, site data</text><rect class="d-rose" x="8" y="128" width="324" height="140" rx="10" stroke-width="2"/><text x="170" y="152" text-anchor="middle">Still see what you do</text><text class="s" x="170" y="178" text-anchor="middle">the websites you visit</text><text class="s" x="170" y="198" text-anchor="middle">any account you sign in to</text><text class="s" x="170" y="218" text-anchor="middle">the network: home, school, work</text><text class="s" x="170" y="238" text-anchor="middle">your internet provider</text><text class="s" x="170" y="258" text-anchor="middle">fingerprinting scripts</text><rect class="d-panel" x="8" y="284" width="324" height="38" rx="10" stroke-width="2"/><text class="s" x="170" y="308" text-anchor="middle">Downloads and bookmarks stay on the device</text></svg>', alt:"Two boxes. Green: hidden after you close a private window, from the next person who uses the same phone or computer: history, cookies and site data. Red: still see what you do: the websites you visit, any account you sign in to, the network at home, school or work, your internet provider, and fingerprinting scripts. A note at the bottom: downloads and bookmarks stay on the device.", cap:"A private window protects you from the next person at your device, not from the internet."},
      {table:[
        ["A private window does","A private window doesn’t"],
        ["Forget the history, cookies and site data from that window when you close it","Hide your visit from the websites you open"],
        ["Start signed out of your accounts","Hide it from the network you use, or your internet provider"],
        ["Block third-party cookies by default in Chrome","Stop fingerprinting, or tracking once you sign in"],
        ["Help on a shared or borrowed computer","Delete files you downloaded or bookmarks you saved"]
      ]},
      "Good uses: checking your email on a library computer, buying a surprise present on a shared family laptop, or seeing search results that aren’t shaped by your own history.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "Open a private tab. **Chrome:** More (⋮ or …) → **New Incognito tab**. **Safari on iPhone:** tap More (…), or touch and hold the Tabs button (two squares), then **New Private Tab**. In Safari the address bar turns dark.",
        "In it, open a site you are normally signed in to, such as your email.",
        "Close the private tab. Then open your normal history (Chrome: More → **History**; Safari on iPhone: tap the Bookmarks button, an open book, then the clock tab)."
      ]},
      "**Expected:** in the private tab, the site asks you to sign in, because the private tab starts without your cookies. Afterwards, the pages you opened in it are **not** in your history."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Incognito makes me anonymous.”** It only stops your own device keeping that session. Sites, networks and any account you sign in to still see you.",
        "**“Reject all will break the site.”** Necessary cookies stay, so the site normally works. At worst, a video or chat box from another company may not load.",
        "**“Safari users can’t be tracked.”** Safari blocks third-party cookies, but fingerprinting, pixels and sign-ins still work.",
        "**“A cookie banner choice lasts forever.”** It is itself stored in a cookie. If you clear cookies, the site asks again."
      ]},
      {key:"Block third-party cookies if your browser allows them, tap the plain choice on cookie banners, and use private windows to protect yourself from other people at your device."}
    ]}
   ],
   try:[
    {id:"t1u5-l1-x3", after:0, type:"mcq", q:"As of late 2026, which statement about third-party cookies is accurate?", options:[
      {t:"Safari blocks them by default, but Chrome still allows them.", ok:true, why:"Right. Safari blocks them by default. Chrome allows them in normal windows, blocks them in Incognito, and has a setting to block them everywhere."},
      {t:"All major browsers removed third-party cookies in 2024.", why:"Chrome still allows them in normal windows by default."},
      {t:"Chrome blocks them by default, but Safari still allows them.", why:"It’s the other way round: Safari blocks them; Chrome allows them unless you change the setting or use Incognito."},
      {t:"Third-party cookies have never been used for tracking.", why:"Linking your visits across sites for advertising is their best-known use. That is exactly why browsers limit them."}
    ]},
    {id:"t1u5-l7-x1", after:1, type:"mcq", q:"A cookie banner on a news site has a big blue **Accept all** button and a small gray **Manage** link. Kenji wants to read the article without advertising cookies. What should he do?", options:[
      {t:"Tap Manage, turn off everything except necessary cookies, and save", ok:true, why:"Right. Necessary cookies let the site work. Turning off the rest refuses analytics and advertising cookies, and he can still read the article."},
      {t:"Tap Accept all, because the site won’t work otherwise", why:"Sites normally work with necessary cookies only. Accept all lets in advertising and analytics cookies too."},
      {t:"Close the banner with the ✕ and assume nothing is stored", why:"What ✕ does depends on the site. Making a clear choice is the only way to know what he agreed to."},
      {t:"Open the article in a private window instead, so the banner doesn’t matter", why:"A private window still accepts cookies while it is open. It only forgets them afterwards, so trackers can still record this visit."}
    ]},
    {id:"t1u5-l2-x2", after:2, type:"sort", q:"Oluwaseun uses Chrome’s Incognito mode on his work laptop. Sort what it does and doesn’t do.", buckets:["Incognito does this","Incognito doesn’t do this"], items:[
      {t:"Stops Chrome keeping a history of the pages he visits in that window", b:0, why:"When the Incognito session ends, Chrome doesn’t keep the history or site data from it."},
      {t:"Hides his browsing from his employer’s network", b:1, why:"Google says organizations that manage the network, such as an employer, can still see activity."},
      {t:"Blocks third-party cookies by default", b:0, why:"Chrome blocks third-party cookies in Incognito by default."},
      {t:"Stops the websites he visits from seeing his visit", b:1, why:"Websites still receive his requests and can record them."},
      {t:"Deletes a file he downloads during the session", b:1, why:"Downloaded files stay on the device until he deletes them."},
      {t:"Starts signed out of his accounts", b:0, why:"Incognito starts without his cookies, so he isn’t signed in to his accounts automatically."}
    ]},
    {id:"t1u5-l2-x8", after:3, type:"explain", q:"Your cousin uses Incognito mode because he thinks it hides what he does online. Explain what private browsing actually protects him from, and what it doesn’t.", size:"2–3 sentences", hint:"Who else can see your browsing: people on your device, or others along the way?", model:"Private browsing protects you from other people who use the same device. When you close the window, it forgets that session’s history, cookies and site data, and it starts signed out of your accounts. It doesn’t hide your activity from the websites you visit, from your school’s or employer’s network, or from your internet provider. It doesn’t stop fingerprinting or tracking once you sign in. Files you download and bookmarks you save are kept too.", points:["Says it protects against other people using the same device", "Says it forgets history and cookies when the window closes", "Says websites, networks or the internet provider can still see the activity", "Mentions that sign-ins, fingerprinting or downloads still give you away"]}
   ],
   apply:{intro:"Do the same on the computer you use, so both your devices make the same choices.", tasks:[
     {t:"Set tracking protection on your computer’s browser (needs a computer, about 10 minutes)", how:{
       win:["These steps work on Windows 10 and Windows 11.","**Chrome:** More (⋮) → **Settings → Privacy and security → Third-party cookies**. Choose **Block third-party cookies** if you want to.","**Edge:** Settings and more (…) → **Settings → Privacy, search, and services → Tracking prevention**. **Balanced** is the default; **Strict** blocks more.","**Firefox:** Menu (☰) → **Settings → Privacy & Security**. Check that **Enhanced Tracking Protection** is **Standard** or **Strict**.","**Expected:** the option you chose stays selected when you open the page again."],
       mac:["**Safari:** **Safari → Settings → Privacy**. Check that **Prevent cross-site tracking** is on.","**Chrome**, **Edge** or **Firefox:** the same steps as on Windows."],
       chromeos:["**Chrome:** More (⋮) → **Settings → Privacy and security → Third-party cookies**, and choose the option you want."],
       phone:["If you have no computer, you did this already in Your turn 1. If you use two browsers on your phone, check the other one too."]
     }, write:"Each browser you use, and its setting now"},
     {t:"Open a private window on your computer (needs a computer, about 5 minutes)", how:{
       win:["**Chrome or Edge:** press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:N]]. **Firefox:** [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:P]].","Notice that you are signed out of your usual sites.","Close the window and check that its pages are not in your normal history ([[kbd:Ctrl]] + [[kbd:H]])."],
       mac:["**Safari or Chrome:** press [[kbd:⌘]] + [[kbd:Shift]] + [[kbd:N]]. **Firefox:** [[kbd:⌘]] + [[kbd:Shift]] + [[kbd:P]].","Notice that you are signed out of your usual sites.","Close the window and check your normal history."],
       chromeos:["Press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:N]].","Notice that you are signed out of your usual sites.","Close the window and check that its pages are not in your normal history ([[kbd:Ctrl]] + [[kbd:H]])."],
       phone:["You practiced this in Your turn 3. To close all private tabs at once in Chrome, open the tab view and close the Incognito tabs there."]
     }}
   ], proof:"You know your browser’s third-party cookie setting on each device, you have changed one cookie choice on a real site, and you can open a private window and say what it hides and what it doesn’t."},
   read:[
     {book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Cookies” and “Browsing History”"}
   ]
  },
  /* ===================== LESSON 4 · Your accounts: privacy checkups and ads ===================== */
  {id:"t1u5-l2", title:"Your accounts: privacy checkups and ads", minutes:80,
   hook:{q:"Which of your accounts usually holds the most information about you?", options:["A shopping site you use once a month","Your main email account, such as a Google, Apple or Microsoft account","A game on your phone","A news site you read"], answer:1, reveal:"**Your main email account.** It is linked to your phone, your searches, your maps, your photos and the other accounts you open with it. It can also reset the passwords of almost everything else. Each big provider has a guided privacy review for it. This lesson walks through those reviews, your saved activity, your ad settings, and who can see your profile."},
   goals:[
     "Run the privacy checkup in your main account and read what it shows",
     "Pause, delete or auto-delete saved activity, and choose what is worth keeping",
     "Turn off ad personalization and remove the advertising ID on your phone",
     "Choose who can see your profile, posts and status in social and messaging apps"
   ],
   learn:[
    {h:"Start with the accounts that know the most", body:[
      {lead:"A handful of big accounts hold most of your data. Each one has a guided privacy review. Twenty minutes in them does more than hours of worrying."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**, except one Apply step for your computer.",
      "Think of these reviews like a home safety check. Walk through each room once, decide what should be locked, and then look again only now and then. Most large providers offer a [[two-step-privacy-checkup|privacy checkup]]: a step-by-step tour of the settings that matter most.",
      {table:[
        ["Account","Where to find the review","What it helps you check"],
        ["Google","**Privacy Checkup**, from **myaccount.google.com → Data & privacy**","Which activity is saved, automatic deletion, ad settings, what others can see"],
        ["Microsoft","**Privacy dashboard** at **account.microsoft.com/privacy**","Browsing, search, location and app activity linked to your account"],
        ["Apple","**Settings → Privacy & Security** on iPhone, with **App Privacy Report** at the bottom","Which apps used your location, camera, microphone and contacts, and how often"],
        ["Meta (Facebook, Instagram)","**Privacy Checkup** in Facebook’s **Settings & privacy**, and **Accounts Center**","Who sees your posts and profile, how people find you, ad preferences"]
      ]},
      "Menu names change often. If a path doesn’t match exactly, search the provider’s help pages for “privacy checkup”, or open the account’s **Privacy** or **Data & privacy** section.",
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "Run the review of your main account. Most people use a Google Account; if yours is Microsoft or Apple, use its row in the table instead.",
      {ol:[
        "Open **myaccount.google.com** in your browser (or, on Android, **Settings → Google → Manage your Google Account**).",
        "Tap **Data & privacy**, then **Privacy Checkup** (it may say **Take Privacy Checkup**).",
        "Go through the cards. For each kind of history (such as **Web & App Activity** and **YouTube History**), note whether it says **On** or **Off**."
      ]},
      "**Expected:** a list of activity types, each marked On or Off (or Paused), with buttons to change them. Don’t change anything yet. The next section helps you decide."
    ]},
    {h:"Saved activity: pause, delete or auto-delete", body:[
      "Many accounts save a history of what you search, watch, say to a voice assistant and where you go. This makes some services more useful: better suggestions, a search box that remembers. It also builds up a long record. For each kind of history you usually have three choices:",
      {table:[
        ["Choice","What happens"],
        ["**Pause** (or turn off)","New activity isn’t saved from now on. Old activity stays until you delete it."],
        ["**Delete**","Old activity is removed. New activity is still saved if the history is on."],
        ["**Auto-delete**","Activity older than a period you choose, such as 3 months, is removed automatically."]
      ]},
      {ex:"Fatima uses Google Maps every day and likes its suggestions, so she keeps Web & App Activity on, with auto-delete after 3 months. She never watches YouTube on her account, so she turns YouTube History off. She doesn’t want a record of where she goes, so she leaves Google Maps Timeline off (Lesson 5). Three histories, three different choices.", label:"Worked example: choosing what is worth keeping"},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "Open the history you use most, for example **Web & App Activity** (from Privacy Checkup, or at **myactivity.google.com**).",
        "Look for **Auto-delete** and choose a period, such as 3 months.",
        "Confirm your choice."
      ]},
      "**Expected:** the page now says that activity older than the period you chose is deleted automatically. If auto-delete was already on, write down its period instead."
    ]},
    {h:"Ads chosen from your profile", body:[
      "Lesson 2 showed how tracking builds a profile that chooses your ads. **Ad personalization** is the setting that lets a company use that profile. You can usually turn it off. Two things to expect:",
      {list:[
        "You see **about the same number of ads**. They just aren’t chosen from your profile any more.",
        "It changes how that company chooses ads. It doesn’t stop other companies’ trackers."
      ]},
      "Phones add one more thing. An [[advertising-id|advertising ID]] is a code that your phone gives to every app. Different apps can read the same ID, so an ad company can link what you do in a game with what you do in a shopping app. You can delete it on Android, and refuse it on iPhone.",
      {table:[
        ["Where","Setting"],
        ["Google Account","**myadcenter.google.com**: turn personalized ads off"],
        ["iPhone","**Settings → Privacy & Security → Tracking**: turn off **Allow Apps to Request to Track**. Apps are then told no without asking you. Also **Apple Advertising → Personalized Ads**."],
        ["Android","**Settings → Privacy → Ads** (on some phones **Settings → Google → Ads**, or **Security & privacy → More privacy settings → Ads**): **Delete advertising ID**"],
        ["Windows 10","**Settings → Privacy → General**: turn off **Let apps use advertising ID**"],
        ["Windows 11","**Settings → Privacy & security → Recommendations & offers**: turn off the advertising ID setting"],
        ["Facebook and Instagram","**Accounts Center → Ad preferences**"]
      ]},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "**iPhone:** open **Settings → Privacy & Security → Tracking** and turn off **Allow Apps to Request to Track**.",
        "**Android:** open **Settings** and search for **Ads**. Open it, tap **Delete advertising ID**, and confirm.",
        "Then open **myadcenter.google.com** (any phone) and turn **Personalized ads** off, if you want to."
      ]},
      "**Expected:** on iPhone, the switch is gray (off). On Android, the Ads page no longer shows an ID to delete; it offers to get a new one instead. In My Ad Center, the personalized ads switch shows **Off**."
    ]},
    {h:"Who can see your profile and posts", body:[
      "The other half of account privacy is your **audience**: who can see what you post and share. Most social and messaging apps let you choose between **Everyone**, **Friends** or **My contacts**, and **Only me** or **Nobody**.",
      {list:[
        "**Social apps:** look in privacy settings for **Audience**, **Who can see your posts** or **Private account**. A private account shows your posts only to followers you accept.",
        "**Messaging apps:** look for who can see your **profile photo**, your **last seen** time and your **status**. In WhatsApp, for example, these are in **Settings → Privacy**.",
        "**Your phone number and birth date** on a public profile help scammers and strangers. Hide them unless you need them there."
      ]},
      {h:"AI chat assistants"},
      "AI chat assistants are accounts too. What you type into them is sent to the company that runs them. Most keep a history, and some use chats to improve their software. Don’t paste other people’s personal details or your own passwords and account numbers. In the assistant’s settings, look for words like **history**, **activity** or **data controls**. Unit 12’s lesson “Using AI tools well” covers AI assistants in more depth."
    ]},
    {h:"Putting it together", body:[
      "You don’t need to switch everything off. Privacy is a set of trade-offs: history makes suggestions useful, and location makes maps work. The goal is that each kind of sharing is **a choice you made**, not a default you never saw.",
      {ol:[
        "Run the privacy checkup on your main email account first. It holds the most, and it can reset your other accounts.",
        "Decide on each saved history: keep with auto-delete, or turn off.",
        "Turn off ad personalization and the advertising ID where you don’t want them.",
        "Set the audience in the two apps where you share most.",
        "Look again once a year, and after you set up a new phone."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“Turning off personalized ads means no ads.”** You see about the same number. They just aren’t chosen from your profile.",
        "**“Pausing a history deletes it.”** Pausing stops new saving. Old activity stays until you delete it.",
        "**“Privacy settings, once set, stay set.”** Apps add features and redesign menus. A yearly check catches changes."
      ]},
      {key:"Check the big accounts, decide what history is worth keeping, switch off the ad profile, and choose your audience."}
    ]}
   ],
   try:[
    {id:"t1u5-l2-x1", after:0, type:"match", q:"Match each worry to the place this lesson says to fix it.", pairs:[
      ["“Google keeps every place I search for in Maps.”","Privacy Checkup, in the Data & privacy section of a Google Account","Privacy Checkup shows which activity is saved, such as Web & App Activity, and lets you change it."],
      ["“Which iPhone apps used my microphone this week?”","App Privacy Report, in Settings → Privacy & Security","App Privacy Report shows how often each app used your location, camera, microphone and contacts."],
      ["“My Bing searches are linked to my Microsoft account.”","The privacy dashboard at account.microsoft.com/privacy","The dashboard shows browsing, search, location and app activity linked to your Microsoft account, and lets you clear it."],
      ["“Facebook shows me ads based on my interests.”","Ad preferences in Accounts Center","Accounts Center holds settings shared across Meta’s apps, including ad preferences."]
    ]},
    {id:"t1u5-l1-x7", after:2, type:"mcq", q:"Hana says: “I turned off personalized ads in my account, so I’m done with tracking.” What’s the most accurate reply?", options:[
      {t:"That helps, but data is still collected, and ads still appear.", ok:true, why:"Ad personalization settings change how that company chooses ads, so they’re no longer chosen from her profile. They don’t stop all collection, and they don’t remove ads."},
      {t:"She’s right: that setting stops all tracking on every site and app.", why:"It applies to that company’s ad choices, not to every tracker on every site or app."},
      {t:"It has no effect at all.", why:"It does have an effect: ads from that company are no longer chosen from her profile."},
      {t:"She’ll now see no ads at all.", why:"The number of ads stays about the same; they’re just less personal."}
    ]},
    {id:"t1u5-l2-x7", after:2, type:"mcq", q:"Dmitri turns off the advertising ID setting on his Windows laptop. What changes?", options:[
      {t:"Apps stop using that ID to personalize ads", ok:true, why:"Microsoft notes that turning it off won’t reduce the number of ads he sees; they just won’t be personalized using the ID."},
      {t:"All ads disappear from Windows and every website", why:"It only affects apps’ use of the Windows advertising ID. Ads themselves remain."},
      {t:"Websites can no longer use cookies", why:"Cookies are controlled in each browser (Lesson 3), not by this Windows setting."},
      {t:"His Microsoft account history is deleted", why:"That’s done separately, in the Microsoft privacy dashboard."}
    ]},
    {id:"t1u5-l2-x9", after:3, type:"sort", q:"Sione wants strangers to see as little as possible, but his friends and family to keep in touch easily. Sort each setting choice.", buckets:["Fits his goal","Shares more than he wants"], items:[
      {t:"WhatsApp profile photo: My contacts", b:0, why:"People who have his number can see it; strangers can’t."},
      {t:"Instagram: Private account turned on", b:0, why:"Only followers he accepts can see his posts."},
      {t:"Phone number shown on his public Facebook profile: Everyone", b:1, why:"Anyone, including scammers, can see and copy it."},
      {t:"WhatsApp last seen: Everyone", b:1, why:"Strangers who get his number could see when he is online."},
      {t:"Facebook posts: Friends", b:0, why:"Only friends see what he posts."},
      {t:"Birth date on his public profile: Everyone", b:1, why:"A full birth date helps strangers guess security answers and pretend to be him."}
    ]},
    {id:"t1u5-l2-x6", after:4, type:"mcq", q:"Fatima has 20 minutes this evening for her privacy. Which job should she do first, and why?", options:[
      {t:"The privacy checkup on her main email account, because it holds the most and can reset her other accounts", ok:true, why:"Right. The main account connects to her phone, searches, maps and photos, and it can reset other passwords. That makes it the biggest single gain."},
      {t:"Turning off ad personalization, because ads are the most visible part of tracking", why:"Useful, but it changes how ads are chosen, not what is collected. It comes after the main account."},
      {t:"Deleting every app she hasn’t opened this week", why:"That may remove apps she needs, and it doesn’t touch the account that holds the most data."},
      {t:"Reading the privacy policy of every app she uses", why:"That would take far more than 20 minutes. The guided checkup in her main account does more in less time."}
    ]}
   ],
   apply:{intro:"Repeat the most useful steps for your second account and your computer.", tasks:[
     {t:"Review a second account (works on a phone, about 15 minutes)", how:["**Microsoft:** go to **account.microsoft.com/privacy** and look at each kind of activity. Clear anything you don’t want kept.","**Meta:** in Facebook, open **Settings & privacy** and run **Privacy Checkup**. In **Accounts Center**, open **Ad preferences**.","**Apple:** on iPhone, open **Settings → Privacy & Security → App Privacy Report**. If it is off, turn it on and look again in a week.","Other providers: look for **Privacy**, **Data & privacy** or **Your data** in the account settings."], write:"The account you reviewed, and one thing you changed"},
     {t:"Turn off the advertising ID on your computer (needs a computer, about 5 minutes)", how:{
       win:["**Windows 10:** open **Settings → Privacy → General**. Turn off **Let apps use advertising ID to make ads more interesting to you based on your app activity**.","**Windows 11:** open **Settings → Privacy & security → Recommendations & offers**. Turn off the advertising ID setting.","**Expected:** the switch shows **Off**. Microsoft says you will see the same number of ads."],
       mac:["Open **System Settings → Privacy & Security → Apple Advertising** and turn off **Personalized Ads**."],
       chromeos:["A Chromebook uses your Google Account’s ad settings. Open **myadcenter.google.com** and choose whether ads are personalized."],
       phone:["If you have no computer, you did the phone version in Your turn 3."]
     }}
   ], proof:"Your main account’s privacy checkup is done, each saved history is set the way you chose, ad personalization is off where you want it, and your profile’s audience is set in the apps you use most."},
   read:[
     {book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Ensuring Privacy”"}
   ]
  },
  /* ===================== LESSON 5 · Location: your phone, your apps and your photos ===================== */
  {id:"t1u5-l8", title:"Location: your phone, your apps and your photos", minutes:75,
   hook:{q:"You switch off Location Services on your phone completely. Can anyone still tell roughly where the phone is?", options:["No: the phone is now untraceable","Yes: the mobile network still knows which cell towers it connects to","Only if Bluetooth is left on","Only the phone’s maker can"], answer:1, reveal:"**Yes, roughly.** Your mobile network still knows which cell towers the phone connects to, and your IP address gives a rough area. Location settings still matter a great deal, though, because they decide which **apps** get your exact position, and which **people** can see it. This lesson shows how to set them, and how to share photos without the location hidden inside them."},
   goals:[
     "Give each app only the location access it needs: while using, approximate, or never",
     "Check which people can see your location, and stop sharing safely",
     "Explain the location metadata inside photos, and share a photo without it"
   ],
   learn:[
    {h:"Location: the most revealing data", body:[
      {lead:"A record of where your phone has been shows where you live, work, worship, get medical care and sleep."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**, except one Apply step for your computer.",
      "Your device’s [[location-services|location services]] work out where you are from GPS satellites, nearby Wi-Fi networks and cell towers. Then they share that position with the apps you allow. For each app you choose:",
      {list:[
        "**When.** **While using the app** shares your location only when the app is open on screen. **Always** shares it in the background too. **Never** shares nothing. Use “always” only for apps that really need it in the background, such as a family-safety app that shows relatives where you are. A navigation app needs only **while using**, because it is open on screen while it gives you directions.",
        "**How exact.** **Precise** location is your exact spot. **Approximate** is a general area of a few kilometers, enough for a weather forecast. iPhone and Android both let you turn precise location off for one app."
      ]},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      {ol:[
        "**iPhone:** open **Settings → Privacy & Security → Location Services**. Each app shows **Never**, **Ask Next Time**, **While Using** or **Always**.",
        "**Android:** open **Settings → Location → App location permissions** (on some phones, **Settings → Location → App permissions**). Apps are grouped under **Allowed all the time**, **Allowed only while in use** and **Not allowed**.",
        "Count the apps allowed **all the time**. For each one, ask: does it need my location when I’m not using it? If not, change it to while using, or never.",
        "For one app that only needs your area, such as weather, turn off **Precise Location** (iPhone) or **Use precise location** (Android)."
      ]},
      "**Expected:** after your changes, few apps (often none) are allowed all the time. The weather app still shows the forecast for your town."
    ]},
    {h:"Who can see where you are", body:[
      "Two more places hold your location, apart from apps.",
      {list:[
        "**Location history.** Phones and accounts can keep a record of where you have been. On iPhone it is under **Settings → Privacy & Security → Location Services → System Services → Significant Locations**. If Google Maps **Timeline** is on, you can review or delete it in Google Maps.",
        "**Sharing with people.** Apple’s **Find My**, **Google Maps location sharing** and family apps let chosen people see where you are. That is useful for safety, but people move out, break up or change jobs, and the sharing keeps going."
      ]},
      "On iPhone, **Safety Check** (in **Settings → Privacy & Security**) shows every person and app you share information with, and lets you stop sharing one at a time. Its **Emergency Reset** stops all sharing at once.",
      {warn:"If you think someone may be secretly tracking your phone or accounts, for example a current or former partner, changing settings can alert them. Organizations that support people facing domestic abuse can help you plan safely first."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "**iPhone:** open the **Find My** app and tap **People**. (Also check **Settings → Privacy & Security → Safety Check → Manage Sharing & Access** if you want a full list.)",
        "**Android:** open **Google Maps**, tap your profile picture, then **Location sharing**.",
        "For each person listed, ask: should they still see where I am?"
      ]},
      "**Expected:** either a list of people who can see your location, or a message that you aren’t sharing with anyone. Write down how many people you share with."
    ]},
    {h:"The hidden location inside your photos", body:[
      "Unit 2 introduced [[metadata]]: data about data. Most phone cameras store the date, time and camera model inside each photo file. If the camera app has location permission, they store the exact GPS position too. This [[metadata-privacy|location metadata]] travels with the file when you send the original. The common format for photo metadata is called **EXIF**.",
      {fig:'<svg viewBox="0 0 340 352"><defs><marker id="t1u5l2a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="20" y="8" width="300" height="194" rx="12" stroke-width="2"/><text class="s" x="170" y="24" text-anchor="middle">one photo file</text><rect class="d-lup" x="36" y="32" width="268" height="54" rx="8" stroke-width="2"/><text x="170" y="64" text-anchor="middle">The picture you see</text><rect class="d-gold" x="36" y="96" width="268" height="96" rx="8" stroke-width="2"/><text x="50" y="117">Hidden metadata (EXIF)</text><text class="s" x="50" y="137">taken: 2026-05-14 08:12</text><text class="s" x="50" y="155">camera: phone model</text><rect class="d-rose" x="44" y="163" width="252" height="22" rx="5" stroke-width="1.5"/><text x="50" y="179">GPS: 51.5007° N, 0.1246° W</text><path class="d-ink" d="M150 202 L96 240" stroke-width="2" marker-end="url(#t1u5l2a)"/><path class="d-ink" d="M190 202 L244 240" stroke-width="2" marker-end="url(#t1u5l2a)"/><rect class="d-rose" x="8" y="244" width="158" height="100" rx="10" stroke-width="2"/><text x="87" y="268" text-anchor="middle">Location ON</text><text class="s" x="87" y="290" text-anchor="middle">GPS goes with the</text><text class="s" x="87" y="307" text-anchor="middle">photo: anyone can</text><text class="s" x="87" y="324" text-anchor="middle">map where it was</text><rect class="d-sage" x="174" y="244" width="158" height="100" rx="10" stroke-width="2"/><text x="253" y="268" text-anchor="middle">Location OFF</text><text class="s" x="253" y="290" text-anchor="middle">GPS removed from</text><text class="s" x="253" y="307" text-anchor="middle">the shared copy;</text><text class="s" x="253" y="324" text-anchor="middle">picture unchanged</text></svg>', alt:"A photo file has two parts: the visible picture and hidden metadata (EXIF) listing the date taken, camera model and GPS position. Shared with location on, the GPS position goes with the photo and anyone can map where it was taken. Shared with location off, the GPS data is removed from the shared copy and the picture is unchanged.", cap:"The picture and its hidden metadata travel together unless you remove the location."},
      "Some large social networks remove this metadata from the public copies of photos you post, but don’t rely on that. Email, cloud-storage links, file transfers and some chat apps send the original file. Three habits help:",
      {list:[
        "**Share without location.** On iPhone, the **Share sheet** is the panel that opens when you tap Share. At its top, tap **Options** and turn off **Location**. In Google Photos, you can turn off **Share photo locations** for shared albums and conversations.",
        "**Stop saving location** in photos you will mostly share. On iPhone: **Settings → Privacy & Security → Location Services → Camera → Never**. On Android, turn off the location option in your Camera app’s settings (often called **Save location** or **Location tags**).",
        "**Remove it on a computer.** Windows 10 and 11: right-click the photo → **Properties → Details → Remove Properties and Personal Information**. Mac **Photos**: select the photos, then **Image → Location → Hide Location**."
      ]},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      {ol:[
        "Take a test photo of something ordinary, like a cup.",
        "Open it in your photo app and look at its details. **iPhone Photos:** swipe up on the photo. **Google Photos:** swipe up. **Samsung Gallery:** swipe up, or tap ⋮ → **Details**.",
        "Look for a map or a place name.",
        "Email the photo to yourself without its location. **iPhone:** tap **Share**, tap **Options** at the top, turn off **Location**, then choose **Mail**. **Android:** turn off your Camera app’s location option (see above), take a second test photo of the same cup, and email that one.",
        "Open the email on your phone, save the attached photo to your photos, then open it and swipe up to see its details."
      ]},
      "**Expected:** if your camera saves location, the original shows a map or place name. The copy you emailed shows no map. If the original already shows no location, your camera isn’t saving it."
    ]},
    {h:"Clues you can see, and common misconceptions", body:[
      {tip:"Metadata isn’t the only clue. A house number, a school uniform, a street sign or the view from a window can show a place just as clearly. Look at the background before you post."},
      {list:[
        "**“Turning off location services makes my phone untraceable.”** Your mobile network still knows which cell towers your phone uses, and your IP address gives a rough area.",
        "**“Social media always removes photo locations.”** Some do for public copies. Many other ways of sharing send the original file.",
        "**“Location sharing stops when we stop talking.”** It keeps going until someone turns it off. Check the list every few months."
      ]},
      {key:"Give apps location only while you use them, check who can see where you are, and share photos without their hidden location."}
    ]}
   ],
   try:[
    {id:"t1u5-l2-x5", after:0, type:"mcq", q:"A weather app asks Sione for location access. Which choice gives the app what it needs with the least exposure?", options:[
      {t:"Allow while using the app, with approximate location", ok:true, why:"Local weather needs your area, not your exact spot, and only when you open the app."},
      {t:"Allow all the time, with precise location", why:"That lets the app record exactly where he is around the clock, which a forecast doesn’t need."},
      {t:"Allow all the time, with approximate location", why:"Better than precise, but background access still lets the app build a history of his movements."},
      {t:"Allow precise location only while using the app", why:"Reasonable for navigation, but more than a forecast needs. An approximate location is enough here."}
    ]},
    {id:"t1u5-l8-x1", after:1, type:"mcq", q:"Two years ago Ana and her roommate turned on location sharing in Google Maps. They moved apart last year and rarely talk now. What should Ana do?", options:[
      {t:"Open Location sharing in Google Maps and stop sharing with the old roommate", ok:true, why:"Right. Sharing with people keeps going until someone turns it off. The list in Google Maps shows who can still see her."},
      {t:"Nothing: location sharing stops by itself after a year", why:"It doesn’t expire unless a time limit was set when sharing started. Ongoing sharing continues."},
      {t:"Turn off Location Services on her phone for good", why:"That would stop maps and other useful apps working. Stopping sharing with one person is enough."},
      {t:"Turn on a private window in Chrome", why:"A private window only affects the browser. It has nothing to do with location sharing in Google Maps."}
    ]},
    {id:"t1u5-l2-x4", after:2, type:"spot", mono:true, q:"Lucía checks a photo’s details panel on her computer. Tap any detail that could reveal where she lives.", ask:"could reveal where she lives", parts:[
      {t:"IMG_2041.jpg", flag:false, why:"The file name is just a number given by the camera."},
      " · ",
      {t:"4032 × 3024 pixels", flag:false, why:"The image size says nothing about a place."},
      " · ",
      {t:"2.8 MB", flag:false, why:"File size reveals nothing about location."},
      " · ",
      {t:"Taken 2026-05-14 08:12", flag:false, why:"This shows when, not where. (A pattern of times could show a routine, but this one detail doesn’t reveal an address.)"},
      " · ",
      {t:"Camera: phone model", flag:false, why:"Thousands of people have the same phone model."},
      " · ",
      {t:"GPS 51.5007, -0.1246", flag:true, why:"GPS coordinates mark the exact spot where the photo was taken. If that’s her home, anyone can put it on a map."}
    ]},
    {id:"t1u5-l2-x3", after:2, type:"mcq", q:"Lucía wants to send a photo of her new apartment’s balcony to a group chat of people she doesn’t know well, but doesn’t want to reveal the address. Her iPhone camera saves location. What’s the most effective step?", options:[
      {t:"Turn off Location in the Share sheet, and check the picture", ok:true, why:"In the Share sheet, tap Options and turn off Location. This removes the GPS position from the shared copy. Checking that nothing in the picture shows the address deals with visual clues such as a street sign."},
      {t:"Send it as normal, because group chats never include location", why:"Some apps remove metadata, but many ways of sharing send the original file with its GPS data. She can’t rely on it."},
      {t:"Turn on private browsing first", why:"Private browsing is a browser feature. It has nothing to do with the metadata inside a photo file."},
      {t:"Lower the photo’s brightness", why:"Editing the picture doesn’t change the hidden GPS position stored in the file."}
    ]}
   ],
   apply:{intro:"Finish the location review on your computer, and make a lasting choice about your camera.", tasks:[
     {t:"Review location access on your computer (needs a computer, about 5 minutes)", how:{
       win:["**Windows 10:** open **Settings → Privacy → Location**. **Windows 11:** open **Settings → Privacy & security → Location**.","Check whether location is on, then which apps can use it. Turn off any that don’t need it.","**Expected:** only apps such as Maps or Weather keep access, if any."],
       mac:["Open **System Settings → Privacy & Security → Location Services**. Review the app list and turn off any that don’t need it."],
       chromeos:["Open **Settings → Privacy and security → Privacy controls** and review **Location access** (wording varies by ChromeOS version)."],
       phone:["If you have no computer, check a tablet or second phone if you have one, using Your turn 1."]
     }},
     {t:"Decide whether your camera saves location (works on a phone, about 5 minutes)", how:{
       phone:["**iPhone:** **Settings → Privacy & Security → Location Services → Camera**. Choose **Never** if you share most photos, or **While Using** if you like seeing your photos on a map and will share without location.","**Android:** open the **Camera** app, tap its settings (often a gear icon), and find **Save location** or **Location tags**. Turn it on or off.","Take a new test photo and check its details, as in Your turn 3."],
       all:["Do this on the phone you take photos with."]
     }, write:"Your camera’s location setting now, and why you chose it"}
   ], proof:"Few or no apps can see your location all the time, you know who can see where you are, and you can share a photo without its hidden location."},
   read:[
     {book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Posting on Social Media”"}
   ]
  },
  /* ===================== LESSON 6 · Your rights under data-protection laws ===================== */
  {id:"t1u5-l3", title:"Your rights under data-protection laws", minutes:75,
   hook:{q:"A sign-up form has a box that is already checked: “Send me offers by email.” Lena doesn’t notice it and signs up. Under Europe’s data-protection law, has she agreed to the emails?", options:["Yes: she could have unchecked it","No: a box checked for you isn’t a clear choice by you","Yes, but only for one year","Only if the company is in Europe"], answer:1, reveal:"**No.** Under the EU’s data-protection law, the GDPR, agreement must be a clear action by the person, and a box that was already checked isn’t one. Rules like this are the subject of this lesson. You learn what data-protection laws do, the rights they give you, and how to find out which law covers you."},
   goals:[
     "Explain what data-protection laws are for, using the EU’s GDPR as the main example",
     "Say what makes consent valid, and withdraw consent to marketing",
     "Describe the main rights (access, correction, erasure, objection) and their limits",
     "Find out which law covers you and which public office enforces it"
   ],
   learn:[
    {h:"Why data-protection laws exist", body:[
      {lead:"Lessons 1 to 5 showed how much is collected about you. Data-protection laws are the rules organizations must follow when they do it, and the rights you can use to check on them."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
      "Imagine a library that lends your diary to strangers. You’d want rules: what it may keep, who it may show, how long it may hold it, and a way for you to see what it has. Data-protection laws do that for [[personal-data|personal data]].",
      "This lesson uses the European Union’s **General Data Protection Regulation** ([[gdpr|GDPR]]) as its main example. It is detailed, many countries copied parts of it, and it affects services used around the world. Other countries’ laws differ, sometimes a lot. This is general information, not legal advice.",
      {h:"Three words to know"},
      {list:[
        "**Data subject:** you, the person the data is about.",
        "[[data-controller|Data controller]]: the organization that decides why and how your data is used, such as the shop, app or employer. You use your rights by contacting the controller.",
        "**Processing:** anything done with data: collecting, storing, using, sharing, deleting."
      ]},
      "The GDPR protects people in the EU. It also applies to organizations outside the EU that offer goods or services to people in the EU, or follow their behavior online. That is why websites far from Europe show cookie choices and offer tools to download your data."
    ]},
    {h:"Lawful reasons, and what real consent means", body:[
      "Under the GDPR, an organization needs one of six legal reasons, called its [[lawful-basis|lawful basis]], for each use of your data:",
      {list:[
        "your **consent**;",
        "a **contract** with you (a shop needs your address to deliver what you bought);",
        "a **legal obligation** (keeping tax records);",
        "protecting someone’s **vital interests**, meaning their life (a medical emergency);",
        "a **public task** (a public office doing its job);",
        "its **legitimate interests**, which must be weighed against your interests."
      ]},
      "So consent is only one of the six, and it is often misunderstood. Valid [[consent|consent]] under the GDPR must pass four tests, shown in the table.",
      {table:[
        ["Consent must be…","Which means","It isn’t valid if…"],
        ["Freely given","A real choice, with no penalty for saying no","You can’t use a service unless you agree to unrelated marketing"],
        ["Specific","Separate for separate purposes","One box covers newsletters, profiling and selling data"],
        ["Informed","You know who wants it and what for","The purpose is hidden in a long document"],
        ["Unambiguous","A clear action from you","The box was already checked for you"]
      ]},
      {key:"You can withdraw consent at any time, and the GDPR says withdrawing must be as easy as giving it."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Withdraw one consent you no longer want. Find a marketing email you didn’t ask for, from a shop or service you know (not a suspicious one).",
      {ol:[
        "Scroll to the very bottom of the email and tap **Unsubscribe** (some say **Manage preferences** or **Email settings**).",
        "If a page opens, confirm. Don’t enter a password: unsubscribing never needs one.",
        "Some email apps show an **Unsubscribe** button at the top of marketing emails. You can use that instead."
      ]},
      "**Expected:** a page or message saying you are unsubscribed. It can take a few days for the emails to stop. If an email looks like a scam, delete it instead: Unit 3 explains why."
    ]},
    {h:"Your rights under the GDPR", body:[
      "The GDPR gives people a set of [[data-subject-rights|data subject rights]]. The European Commission lists them like this:",
      {table:[
        ["Right","What it lets you do","Example"],
        ["To be informed","Know who is using your data, why, for how long and who gets it","A clear privacy notice when you sign up"],
        ["Of access","Get a copy of your data, and how it is used","Kenji asks a gym for everything it holds about him"],
        ["To rectification","Have wrong or incomplete data corrected","A credit agency lists an old debt that Ana paid"],
        ["[[right-to-erasure|To erasure]]","Have data deleted in some cases (“right to be forgotten”)","Tomás closes an account he no longer uses"],
        ["To restrict processing","Pause the use of your data while a dispute is checked","Data is frozen while its accuracy is checked"],
        ["To data portability","Get data you provided in a reusable format, or have it sent to another provider","Moving a playlist history to a new service"],
        ["To object","Object to some uses. For direct marketing, the organization must stop.","Mei objects to marketing based on her profile"],
        ["About automated decisions","Not be subject to some decisions made only by software, and ask for a person","A loan refused by an automated system"]
      ]},
      "The table uses the word [[profiling]]: building a profile of a person to predict what they like or do. Choosing ads from your browsing history is profiling.",
      {h:"The limits"},
      {list:[
        "**Erasure is not absolute.** An organization may keep data it needs for a legal obligation, legal claims, public health, research, or freedom of expression. A bank must keep some records for years.",
        "**Objection** to most uses is weighed against the organization’s reasons. Objection to **direct marketing** must always be respected.",
        "**Time limit.** Organizations must reply within **one month**. Lesson 7 shows the details.",
        "**Cost.** Using your rights is normally free."
      ]}
    ]},
    {h:"Which law covers me?", body:[
      "Many countries have their own data-protection law. The United Nations trade body UNCTAD counts 137 of 194 countries with such a law. To find yours:",
      {ol:[
        "If you live in the EU, the GDPR covers you. In the UK, the **UK GDPR** does, which is closely based on it.",
        "Anywhere else, search for **data protection authority** plus the name of your country.",
        "Open the official site (often a government address). Its pages for the public explain your rights in your language, and many have template letters and a complaint form."
      ]},
      "A [[data-protection-authority|data-protection authority]] is the public office that enforces the law. It answers questions from the public and takes complaints when an organization ignores your rights. Inside organizations, the person who handles data-protection questions is often called the [[data-protection-officer|Data Protection Officer]] (DPO). The privacy policy usually gives their contact details.",
      {fig:'<svg viewBox="0 0 340 352"><defs><marker id="t1u5l3b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="40" y="8" width="260" height="52" rx="10" stroke-width="2"/><text x="170" y="31" text-anchor="middle">Do you live in the</text><text x="170" y="49" text-anchor="middle">EU or the UK?</text><path class="d-ink" d="M110 60 L76 92" stroke-width="2" marker-end="url(#t1u5l3b)"/><path class="d-ink" d="M230 60 L264 92" stroke-width="2" marker-end="url(#t1u5l3b)"/><text class="s" x="76" y="78" text-anchor="middle">yes</text><text class="s" x="268" y="78" text-anchor="middle">no</text><rect class="d-sage" x="8" y="96" width="150" height="70" rx="10" stroke-width="2"/><text x="83" y="122" text-anchor="middle">GDPR or</text><text x="83" y="142" text-anchor="middle">UK GDPR</text><rect class="d-lup" x="174" y="96" width="158" height="92" rx="10" stroke-width="2"/><text class="s" x="253" y="118" text-anchor="middle">search:</text><text class="s" x="253" y="138" text-anchor="middle">“data protection</text><text class="s" x="253" y="156" text-anchor="middle">authority” + your</text><text class="s" x="253" y="174" text-anchor="middle">country</text><path class="d-ink" d="M83 166 L83 226" stroke-width="2" marker-end="url(#t1u5l3b)"/><path class="d-ink" d="M253 188 L253 226" stroke-width="2" marker-end="url(#t1u5l3b)"/><rect class="d-panel" x="8" y="230" width="324" height="114" rx="10" stroke-width="2"/><text x="170" y="254" text-anchor="middle">Your authority’s website</text><text class="s" x="170" y="278" text-anchor="middle">your rights in plain words</text><text class="s" x="170" y="298" text-anchor="middle">template letters</text><text class="s" x="170" y="318" text-anchor="middle">a complaint form</text><text class="s" x="170" y="336" text-anchor="middle">if an organization ignores you</text></svg>', alt:"A short decision chart. Do you live in the EU or the UK? If yes, the GDPR or UK GDPR covers you. If no, search for “data protection authority” plus your country. Both paths lead to your authority’s website, which explains your rights in plain words, has template letters, and has a complaint form for when an organization ignores you.", cap:"Finding the law and the authority that apply to you."},
      {table:[
        ["Place","Law (examples)","Notes"],
        ["United States","No single national law; state laws such as California’s CCPA","Californians can ask to know, delete and correct data, and to opt out of its sale. Many other states have their own laws."],
        ["Brazil","LGPD","Rights similar to the GDPR’s"],
        ["India","Digital Personal Data Protection Act 2023","Rules published in November 2025; most duties and people’s rights apply from May 2027"],
        ["Japan","Act on the Protection of Personal Information (APPI)","Rights to ask to see and correct your data"],
        ["Canada","PIPEDA, plus provincial laws","Rights to see and correct your data"]
      ]},
      {tip:"Even where no strong law covers you, large international services often offer the same download and deletion tools everywhere. Building one system is simpler than building many."},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Find the data-protection authority for the country where you live, using the steps above. Open its website.",
      "**Expected:** an official site (often with a government address) with pages for the public. Write down the authority’s name, and whether it has a complaint form or template letters. If your country has no authority, write down the name of its consumer-protection office instead.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "A shop keeps sending Mei marketing texts. Write two or three sentences she could send to object to direct marketing. Don’t name a law, so the message works in any country. A model answer comes after the next two questions."
    ]},
    {h:"Common misconceptions", body:[
      "**Check your answer to Your turn 3.** A model answer: “Please stop using my personal data for direct marketing, and stop sending me marketing messages. My phone number is (number). Please confirm when this is done.” Yours should say **what** to stop (marketing), give enough detail to **find** her (her number), and ask for **confirmation**.",
      {list:[
        "**“Data rights only apply in Europe.”** Many countries have similar laws, and big services often offer the same tools everywhere.",
        "**“Companies can do anything if it’s in the terms.”** Under the GDPR, consent hidden in long terms isn’t informed, and simply using a service isn’t valid consent to marketing.",
        "**“I need a lawyer to use my rights.”** You can write to the organization yourself, for free. The authority helps if it ignores you.",
        "**“The right to erasure deletes everything.”** Data needed for a legal duty, such as tax records, can be kept."
      ]},
      {key:"Data-protection laws give you rights over your data. Find your law and your authority once, and you know where to turn."}
    ]}
   ],
   try:[
    {id:"t1u5-l3-x2", after:1, type:"sort", q:"Under the GDPR, which of these sign-up designs collect valid consent for marketing emails?", buckets:["Valid consent","Not valid consent"], items:[
      {t:"An unchecked box: “Send me offers by email”, which Priya checks herself", b:0, why:"A clear action by her, for one specific purpose, with no pressure: valid."},
      {t:"A box for marketing that is already checked when the page loads", b:1, why:"Pre-checked boxes aren’t a clear action by the person."},
      {t:"“By using this site you agree to marketing emails”", b:1, why:"Simply using a service isn’t a clear, specific choice."},
      {t:"An account can only be created if you accept marketing emails, which the service doesn’t need", b:1, why:"Not freely given: there’s a penalty (no account) for saying no to something unrelated."},
      {t:"Separate unchecked boxes for “newsletter” and “partner offers”, with a link explaining each", b:0, why:"Specific, informed and requiring action: valid."},
      {t:"One box covering marketing, profiling and selling data to partners", b:1, why:"Putting different purposes into one box isn’t specific consent."}
    ]},
    {id:"t1u5-l3-x8", after:1, type:"explain", q:"A website’s sign-up form has one box, already checked, that says “I agree to newsletters, profiling and sharing my data with partners.” Explain why this wouldn’t count as valid consent under the GDPR.", hint:"Valid consent must be freely given, specific, informed and unambiguous.", model:"Under the GDPR, valid consent must be freely given, specific, informed and unambiguous. This box fails in two clear ways. A pre-checked box isn’t unambiguous, because consent needs a clear action from you, not a choice made for you. And one box covering newsletters, profiling and sharing isn’t specific, because separate purposes need separate consent. If you couldn’t sign up without agreeing, it wouldn’t be freely given either.", points:["Names the conditions for valid consent (freely given, specific, informed, unambiguous)", "Says a pre-checked box is not a clear action from you", "Says one box for several purposes is not specific", "Says that making agreement a condition of signing up would mean it isn’t freely given"]},
    {id:"t1u5-l3-x1", after:2, type:"match", q:"Match each situation to the GDPR right that fits it best.", pairs:[
      ["Kenji wants to see everything a gym holds about him","Right of access","Access gives him a copy of his data and how it’s used."],
      ["A credit agency lists a debt Ana already paid","Right to rectification","Rectification is for correcting wrong data."],
      ["Tomás wants an old account’s data deleted","Right to erasure","Erasure applies when data is no longer needed, among other grounds."],
      ["Mei is tired of a shop using her data for marketing emails","Right to object","Objection to direct marketing must always be respected."],
      ["Hana wants her listening history moved to a new music service","Right to data portability","Portability covers the data she provided. She gets it in a reusable format, or it is sent to another provider."]
    ]},
    {id:"t1u5-l3-x5", after:2, type:"mcq", q:"Fatima asks a social network to erase all her data. It deletes her profile and posts but keeps her payment records for several years. Under the GDPR, is that allowed?", options:[
      {t:"It can be: erasure has exceptions, such as legal obligations", ok:true, why:"Data needed to meet a legal obligation, such as tax records, can be kept. The GDPR lists exceptions to erasure, including legal obligations and legal claims. The company should explain this to her."},
      {t:"No: the right to erasure means every piece of data must go immediately", why:"The right to erasure has exceptions. Records kept for a legal obligation are one."},
      {t:"Yes, companies can keep anything they like after an erasure request", why:"They need a specific reason, such as a legal obligation. Otherwise data should be erased."},
      {t:"No, because payment records aren’t personal data", why:"Payment records linked to her are personal data. The question is whether an exception applies."}
    ]},
    {id:"t1u5-l3-x7", after:3, type:"mcq", q:"Lucía lives in a country without a strong data-protection law. A large international app she uses has a “Download your data” button. What’s the best way to think about it?", options:[
      {t:"She can use it: many services offer the same tools worldwide", ok:true, why:"Big services often build one set of tools for everyone, whatever local law requires. Using them costs nothing."},
      {t:"It must be fake, because only people in the EU have data rights", why:"Many countries have data-protection laws. Many services also offer tools worldwide anyway."},
      {t:"She must pay a lawyer before using it", why:"Built-in download tools are self-service and free."},
      {t:"Downloading her data deletes it from the service", why:"Download and deletion are separate. Downloading gives her a copy."}
    ]},
    {id:"t1u5-l3-x9", after:3, type:"mcq", q:"Kwame lives outside the EU and the UK. A shop has ignored his request to delete his account for three months. Where should he look first for help?", options:[
      {t:"The website of his country’s data-protection authority", ok:true, why:"Right. The authority enforces the law where he lives. Its site explains his rights, and many have a complaint form for organizations that ignore requests."},
      {t:"The European Commission, because the GDPR covers everyone", why:"The GDPR covers people in the EU. Outside it, his own country’s law and authority apply, if there is one."},
      {t:"The shop’s Data Protection Officer, by paying a fee to speed things up", why:"Using rights is normally free. He has already asked the shop; now he needs the office that enforces the law."},
      {t:"A website that offers to delete his data for him for a fee", why:"Paid services aren’t needed to use your own rights, and some are scams."}
    ]}
   ],
   apply:{intro:"Keep what you found today where you can find it again.", tasks:[
     {t:"Save your authority’s details (works on a phone, about 10 minutes)", how:["On your authority’s website, find the page for the public about your rights.","Save the link, the complaint form’s link, and any template letters.","Read the page about one right you might use: access, correction or erasure. Note one thing that is different from the GDPR, or say that it is similar."], write:"Your authority’s name, its website, and one right it explains"}
   ], proof:"You withdrew one marketing consent, you know which data-protection law and authority apply to you, and you wrote an objection to direct marketing."},
   read:[
     {book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Ensuring Privacy” (including “Minimal Data Collection from Customers”)"},
     {book:"ics", where:"Background reading: Section 14.3 “Governing the Use of Cyber Resources” (the parts on using data responsibly)"}
   ]
  },
  /* ===================== LESSON 7 · Privacy policies and data requests ===================== */
  {id:"t1u5-l9", title:"Privacy policies and data requests", minutes:80,
   hook:{q:"Under Europe’s data-protection law, the GDPR, you can ask a company for a copy of the personal data it holds about you. What can it normally charge for that first copy?", options:["Nothing: it’s free","A small admin fee","A fee based on how much data it holds","You must pay a lawyer to ask for you"], answer:0, reveal:"**Nothing.** The first copy is free, the company normally has one month to reply, and you don’t need a lawyer, special wording or a reason. This lesson shows how to read a privacy policy in five minutes, how to download your data yourself, and how to write a request when there is no download button."},
   goals:[
     "Read a privacy policy quickly for the six things that matter",
     "Download a copy of your data from a big account",
     "Write a data access request, with or without naming a law",
     "Say how long an organization has to reply, and what to do if it doesn’t"
   ],
   learn:[
    {h:"Reading a privacy policy in five minutes", body:[
      {lead:"Privacy policies are long, but you don’t need to read every word."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**. A data download can take a few hours or days to arrive.",
      "A [[privacy-policy|privacy policy]] (or privacy notice) is the document where an organization says what personal data it collects and why. Look for the answers to six questions:",
      {ol:[
        "**Who** is responsible, and how do I contact them (or their Data Protection Officer)?",
        "**What** do they collect, and from where (from me, from my device, from other companies)?",
        "**Why** do they use it?",
        "**Who else** gets it: “partners”, advertisers, data brokers? Do they **sell** or **share** it?",
        "**How long** do they keep it? Policies call this **retention**.",
        "**How** do I use my rights: download, delete, opt out?"
      ]},
      "Search the page instead of scrolling. On a phone, open the browser menu and choose **Find in page**. On a computer, press [[kbd:Ctrl]] + [[kbd:F]] (Mac: [[kbd:⌘]] + [[kbd:F]]). Search for **sell**, **share**, **partners**, **advertising**, **retain** and **delete**.",
      {ex:"“We share information with our trusted partners for advertising and analytics.”\n→ Who are the partners? Look for a list or a link.\n“We retain your data for as long as necessary.”\n→ Vague. Look for a table of how long each kind is kept.\n“You can download or delete your data at Settings → Your data.”\n→ Useful: note where.\n“By using this app you consent to all processing described here.”\n→ Under the GDPR, simply using a service isn’t valid consent for things like marketing.", label:"Worked example: decoding four sentences", mono:true},
      {h:"Your turn 1 · works on a phone · about 12 minutes"},
      "Open the privacy policy of an app or site you use every day. It is usually linked at the bottom of the website, or in the app’s settings under **Privacy** or **About**. Use **Find in page** for the six search words, and write one line for each of the six questions.",
      "**Expected:** most large services answer at least questions 1, 2, 4 and 6 clearly: a contact, a list of what they collect, who gets it, and a link to download or delete. Question 5 (how long) is the one most often left vague."
    ]},
    {h:"Download your data yourself", body:[
      "A [[subject-access-request|data access request]] asks an organization for a copy of your personal data and how it is used. It is often called a subject access request, or **SAR**. Under the GDPR it is your **right of access** (Lesson 6).",
      "Many large services have a download tool, so you can do it yourself in a few taps:",
      {list:[
        "**Google:** **Google Takeout**, at takeout.google.com",
        "**Apple:** **Data and Privacy**, at privacy.apple.com",
        "**Meta (Facebook, Instagram):** **Download your information** (or **Export your information**) in Accounts Center",
        "**Microsoft:** the **privacy dashboard**, at account.microsoft.com/privacy"
      ]},
      "These tools are quick, but they may not include everything, such as the guesses made about you or the list of companies your data went to. A written request can ask for those.",
      {h:"Your turn 2 · works on a phone · about 10 minutes, then a wait"},
      {ol:[
        "Open the download tool for one of your accounts. With Google Takeout, tap **Deselect all**, then choose one or two products, such as **Maps** or **YouTube**, so the file stays small.",
        "Choose to receive a download link by email, and create the export.",
        "When the email arrives, download the file and open one or two parts of it."
      ]},
      "**Expected:** a message that your export is being prepared, then an email with a link, usually within hours, sometimes days. The download is often a **.zip** file, a single file that holds many files packed together. Most phones open it when you tap it."
    ]},
    {h:"Writing a data access request", body:[
      "When there is no download tool, or you want more than it gives, write a short request. No special form or reason is needed.",
      {ol:[
        "Find the contact in the privacy policy: a privacy email address, a web form, or the Data Protection Officer.",
        "Ask for a copy of your data, and also: why they use it, who they shared it with, how long they will keep it, and where it came from if not from you.",
        "Give enough detail to find you: your name and your account email or customer number. Send ID only if they ask, through their official channel.",
        "Note the date you sent it, and keep a copy."
      ]},
      "Here are two versions. Use the first if the GDPR or the UK GDPR covers you. Use the second anywhere else: it names no law, so it works in any country.",
      {ex:"Subject: Data access request\n\nHello,\nI am making a request under Article 15 of the GDPR. Please send me a copy of the personal data you hold about me. Please also tell me why you use it, who it has been shared with, how long it will be kept, and its source.\nAccount email: priya@example.com\nThank you,\nPriya", label:"Version 1: GDPR or UK GDPR", mono:true},
      {ex:"Subject: Request for a copy of my personal data\n\nHello,\nUnder the data-protection law that applies to me, please send me a copy of the personal data you hold about me. Please also tell me why you use it, who it has been shared with, how long it will be kept, and its source.\nAccount email: priya@example.com\nThank you,\nPriya", label:"Version 2: any country", mono:true},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Write a request of your own, in a notes app or as an email draft. Choose a smaller organization that has your data, such as a gym, a club, a school or a shop. Use version 2 if you aren’t sure which law applies. Change the details so they fit you. A checklist to compare with comes after the next question."
    ]},
    {h:"What happens next", body:[
      "**Check your answer to Your turn 3.** Your request should have all five: a clear **subject line**; a request for a **copy** of your data; the four extras (**why**, **who** it was shared with, **how long**, **where from**); details to **find you**; and a **date** noted for your records. Send it only if you really want the data.",
      {fig:'<svg viewBox="0 0 340 482"><defs><marker id="t1u5l3a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="20" y="8" width="300" height="58" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">1. You send a request</text><text class="s" x="170" y="52" text-anchor="middle">to the organization or its DPO</text><path class="d-ink" d="M170 66 L170 86" stroke-width="2" marker-end="url(#t1u5l3a)"/><rect class="d-gold" x="20" y="90" width="300" height="74" rx="10" stroke-width="2"/><text x="170" y="114" text-anchor="middle">2. One month from receipt</text><text class="s" x="170" y="134" text-anchor="middle">the clock can pause while</text><text class="s" x="170" y="152" text-anchor="middle">they check who you are</text><path class="d-ink" d="M170 164 L170 184" stroke-width="2" marker-end="url(#t1u5l3a)"/><rect class="d-gold" x="20" y="188" width="300" height="58" rx="10" stroke-width="2"/><text x="170" y="212" text-anchor="middle">3. Complex? Up to 2 more months</text><text class="s" x="170" y="232" text-anchor="middle">they must tell you why, in month one</text><path class="d-ink" d="M130 246 L90 286" stroke-width="2" marker-end="url(#t1u5l3a)"/><path class="d-ink" d="M210 246 L250 286" stroke-width="2" marker-end="url(#t1u5l3a)"/><rect class="d-sage" x="8" y="290" width="158" height="92" rx="10" stroke-width="2"/><text x="87" y="314" text-anchor="middle">Answer</text><text class="s" x="87" y="334" text-anchor="middle">a copy of your data</text><text class="s" x="87" y="351" text-anchor="middle">and how it’s used;</text><text class="s" x="87" y="368" text-anchor="middle">first copy free</text><rect class="d-rose" x="174" y="290" width="158" height="92" rx="10" stroke-width="2"/><text x="253" y="314" text-anchor="middle">Refusal</text><text class="s" x="253" y="334" text-anchor="middle">with reasons, and</text><text class="s" x="253" y="351" text-anchor="middle">your right to</text><text class="s" x="253" y="368" text-anchor="middle">complain</text><path class="d-ink" d="M253 382 L253 412" stroke-width="2" marker-end="url(#t1u5l3a)"/><rect class="d-gold" x="20" y="416" width="300" height="58" rx="10" stroke-width="2"/><text x="170" y="440" text-anchor="middle">Ignored or unhappy?</text><text class="s" x="170" y="460" text-anchor="middle">complain to your data-protection authority</text></svg>', alt:"A flow chart of a data access request under the GDPR. Step 1: you send a request to the organization or its Data Protection Officer. Step 2: they have one month from when they receive it; the clock can pause while they check who you are. Step 3: if the request is complex, they can take up to two more months, but must tell you why within the first month. The result is either an answer with a copy of your data, first copy free, or a refusal with reasons and your right to complain. If you are ignored or unhappy, complain to your data-protection authority.", cap:"A data access request under the GDPR, step by step."},
      {list:[
        "**One month.** Under the GDPR, the organization must reply within one month of receiving your request.",
        "**Two more months, at most.** For complex or many requests it can extend by two further months, but it must tell you, with reasons, within the first month. That makes three months in total at the very most.",
        "**Free.** The first copy is free. A reasonable fee is allowed only for extra copies, or for requests that are clearly unfounded or excessive.",
        "**Ignored?** Complain to your data-protection authority (Lesson 6). Other countries’ laws set their own deadlines; your authority’s website gives them."
      ]},
      {warn:"Scammers sometimes pose as “data removal” or “data recovery” services. You never need to pay someone else to use your own rights, or give anyone your password. Send requests yourself, to contact details found on the organization’s own website."}
    ]}
   ],
   try:[
    {id:"t1u5-l3-x4", after:0, type:"spot", q:"Here are five sentences from a made-up app’s privacy policy. Tap the ones that deserve a closer look before you agree.", ask:"deserve a closer look", parts:[
      {t:"“You can download or delete your data in Settings → Your data.”", flag:false, why:"This tells you exactly how to use your rights. That’s good practice."},
      " ",
      {t:"“We may sell your information to partners.”", flag:true, why:"Selling data is a key thing to find. Check who the partners are and whether you can opt out."},
      " ",
      {t:"“We keep your data for as long as we consider useful.”", flag:true, why:"Vague retention. Under the GDPR, data should be kept no longer than necessary, and good policies give periods."},
      " ",
      {t:"“Our Data Protection Officer can be reached at privacy@example.com.”", flag:false, why:"A clear contact for rights requests is exactly what you want to find."},
      " ",
      {t:"“By opening the app you consent to all processing in this policy.”", flag:true, why:"Using an app isn’t clear, specific consent. This is a sign the company may not take consent seriously."}
    ]},
    {id:"t1u5-l9-x1", after:2, type:"mcq", q:"Hiro wants a copy of his data from a small gym. He doesn’t know which data-protection law applies where he lives. Which opening sentence is the best choice?", options:[
      {t:"“Under the data-protection law that applies to me, please send me a copy of the personal data you hold about me.”", ok:true, why:"Right. It asks clearly for a copy, and it works in any country, because it doesn’t name a law that may not apply."},
      {t:"“Under Article 15 of the GDPR, send me my data.”", why:"The GDPR covers people in the EU. If Hiro lives elsewhere, the gym may reply that the law doesn’t apply. It also doesn’t say what “my data” includes."},
      {t:"“Could you tell me roughly what kind of information you might have?”", why:"Too vague. He should ask for a copy of the data itself, plus why it’s used, who got it, how long it’s kept and where it came from."},
      {t:"“I will pay a fee if you send me my data quickly.”", why:"Using your rights is normally free. Offering money isn’t needed, and it doesn’t make the request clearer."}
    ]},
    {id:"t1u5-l3-x3", after:3, type:"number", q:"Amara sends a GDPR data access request. Within the first month, the company tells her that her request is complex and it is extending the deadline as far as the GDPR allows. How many months from receiving her request does the company have in total?", answer:3, tol:0, unit:"months", why:"The basic deadline is one month. It can be extended by two further months for complex or numerous requests: 1 + 2 = 3 months in total.", wrongs:[
      {v:1, tol:0, why:"One month is the normal deadline, but the GDPR allows an extension of two further months when the organization explains why within the first month."},
      {v:2, tol:0, why:"Two months is the length of the extension itself. Add the original month: 1 + 2 = 3."},
      {v:6, tol:0, why:"There’s no six-month period in the GDPR’s rules on access requests. The maximum is one month plus two."}
    ]},
    {id:"t1u5-l3-x6", after:3, type:"order", q:"Put Sione’s data access request in a sensible order.", items:[
      {t:"Find the privacy contact or Data Protection Officer in the company’s privacy policy", why:"He needs the official contact before anything else, to avoid fakes."},
      {t:"Send a short request for a copy of his data, the purposes, who got it and how long it’s kept", why:"No special form is needed; a clear email or web form is enough."},
      {t:"Note the date and keep a copy of what he sent", why:"The one-month clock starts when they receive it, so he needs a record."},
      {t:"Provide proof of identity if they ask, through their official channel", why:"Organizations may check it’s really him before handing over data. The clock can pause while they check."},
      {t:"If there’s no reply after the deadline, complain to the data-protection authority", why:"The authority is the next step if the organization ignores the request."}
    ]}
   ],
   apply:{intro:"Use your right of access on one real service.", tasks:[
     {t:"Look through your downloaded data (works on a phone, about 15 minutes)", how:["When your export from Your turn 2 arrives, open it.","Look at two or three files or folders. Many exports include an **index** or **archive_browser** page that you can open in a browser.","Note one thing you didn’t expect to find, and one thing you expected but didn’t find."], write:"One surprise in your data, and one thing that was missing"}
   ], proof:"Six one-line answers about a real privacy policy, a downloaded copy of some of your data, and a written data access request that you could send."},
   read:[
     {book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Ensuring Privacy”"}
   ]
  },
  /* ===================== LESSON 8 · Copyright and the public domain ===================== */
  {id:"t1u5-l4", title:"Copyright and the public domain", minutes:70,
   hook:{q:"Beethoven’s symphonies are in the public domain, free for anyone to use. Can you freely post a recording of one made by a modern orchestra?", options:["Yes: the music belongs to everyone now","Not necessarily: the new recording can have its own copyright","Yes, as long as you credit Beethoven","Yes, if you use less than 30 seconds"], answer:1, reveal:"**Not necessarily.** The music itself is free, but a modern orchestra’s recording, like a new translation of an old novel, can have its own copyright. This lesson explains what copyright protects, how long it lasts, when you may use other people’s work without asking, and where everyday images and music really come from."},
   goals:[
     "Explain how copyright works: it is automatic, it protects expression, and it differs between countries",
     "Work out the year a work enters the public domain, from the year its author died",
     "Describe fair use and fair dealing as country-specific exceptions, not a free pass",
     "Check the license of a stock photo, an AI image or a piece of music before you use it"
   ],
   learn:[
    {h:"Copyright in plain words", body:[
      {lead:"Almost everything you find online, from photos and songs to articles and the written steps of a recipe, belongs to someone. Being able to download it doesn’t mean you may reuse it."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
      "[[copyright|Copyright]] is a set of legal rights that the creator of an original work gets over it. The main rights are to copy it, share it, change it, and perform or show it in public. Other people need permission to do those things, unless the law makes an exception.",
      "Think of it like a house you built. You can live in it, rent it out, or let friends stay. Other people need your permission to move in, even if your door happens to be open.",
      {h:"Three facts that surprise people"},
      {list:[
        "**It’s automatic.** Most countries have signed an international agreement, the **Berne Convention**. Under it, protection can’t depend on any formality. You don’t have to register, pay or add a © symbol. Your vacation photo is protected the moment you take it.",
        "**It protects expression, not ideas.** The idea of a story about a wizard school isn’t owned, and neither is a list of ingredients. A particular written text, photo or novel is.",
        "**It differs between countries.** How long it lasts, who owns work made at a job, and the exceptions all vary."
      ]},
      {key:"Online and free to view doesn’t mean free to reuse. Assume a work is protected unless you find a clear reason it isn’t."}
    ]},
    {h:"How long copyright lasts", body:[
      "The Berne Convention sets a minimum of the author’s life plus 50 years for most works. Many countries go further. EU countries, the UK and Japan use **life plus 70 years** for most works, and so does the US for works made since 1978. Older US works follow different rules.",
      "In countries that count from the author’s death, protection usually runs **to the end of the last year**. The work enters the public domain on **1 January** of the next year. So the method has two steps:",
      {ol:[
        "Add the term to the year the author died.",
        "Add one more year. The work becomes free on 1 January of that year."
      ]},
      {ex:"An author died in 1955. The country uses life plus 70 years.\nStep 1: 1955 + 70 = 2025. The work is protected until the end of 2025.\nStep 2: 2025 + 1 = 2026. It enters the public domain on 1 January 2026.", label:"Worked example: one author, one country", mono:true},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="t1u5l4a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="40" y="8" width="260" height="54" rx="10" stroke-width="2"/><text x="170" y="31" text-anchor="middle">The author dies</text><text class="s" x="170" y="50" text-anchor="middle">in 1955</text><path class="d-ink" d="M170 62 L170 88" stroke-width="2" marker-end="url(#t1u5l4a)"/><rect class="d-rose" x="40" y="92" width="260" height="88" rx="10" stroke-width="2"/><text x="170" y="116" text-anchor="middle">Still protected</text><text class="s" x="170" y="138" text-anchor="middle">for 70 more years:</text><text class="s" x="170" y="158" text-anchor="middle">to the end of 2025</text><path class="d-ink" d="M170 180 L170 206" stroke-width="2" marker-end="url(#t1u5l4a)"/><rect class="d-sage" x="40" y="210" width="260" height="70" rx="10" stroke-width="2"/><text x="170" y="234" text-anchor="middle">Public domain</text><text class="s" x="170" y="256" text-anchor="middle">from 1 January 2026</text></svg>', alt:"A timeline from top to bottom. The author dies in 1955. The work is still protected for 70 more years, to the end of 2025. It is in the public domain from 1 January 2026.", cap:"In a life-plus-70 country, a 1955 death means public domain on 1 January 2026."},
      {h:"Your turn 1 · works on a phone · about 3 minutes"},
      "A poet died in 1950. Her country uses life plus 70 years. In which year did her poems enter the public domain? Work it out with the two steps, on paper or with a calculator.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "A novelist died in 1980. Work out the public-domain year twice: once for a country that uses life plus 50 years, and once for a country that uses life plus 70 years. The next card has both answers."
    ]},
    {h:"The public domain", body:[
      "**Check your answers to Your turns 1 and 2.** Your turn 1: 1950 + 70 = 2020, so the poems were protected to the end of 2020 and entered the public domain on **1 January 2021**. Your turn 2: life plus 50 gives 1980 + 50 + 1 = **2031**; life plus 70 gives 1980 + 70 + 1 = **2051**. One book, two dates, depending on the country.",
      "Works in the [[public-domain|public domain]] are not protected by copyright, so anyone may use them for any purpose. Works get there in three main ways:",
      {list:[
        "**Copyright has ended**, as in your calculations. Because terms differ, a work can be public domain in one country and not yet in another.",
        "**The owner gave up their rights.** Creators can use a tool called **CC0** to do this as far as the law allows (Lesson 9).",
        "**It was never protected.** For example, works made by US federal government employees as part of their jobs aren’t protected by copyright in the United States."
      ]},
      {tip:"Be careful with new versions of old works. Beethoven’s symphonies are public domain, but a modern orchestra’s recording, a new translation of an old novel or a modern edition’s notes can have their own copyright."}
    ]},
    {h:"Exceptions: fair use and fair dealing", body:[
      "Every copyright system has **exceptions**: situations where you may use part of a work without asking. Their names and rules depend on the country, so for anything important, get advice. This is a general picture, not legal advice.",
      {list:[
        "**[[fair-use|Fair use]]** (the United States and a few other countries) is a flexible test. A court asks four questions. What is the use for, and does it add something new? What kind of work is it? How much was used? Does the use harm the market for the original?",
        "**[[fair-dealing|Fair dealing]]** (the UK, Canada, Australia, India and others) allows use only for listed purposes, such as research, private study, criticism, review, quotation and news reporting, and only if the use is fair. It usually needs credit to the source.",
        "**Other listed exceptions** (EU countries and many others) are written into the law, for example for quotation, teaching, or people with disabilities."
      ]},
      "The US Copyright Office stresses that there is **no formula**: no number of words, seconds or percent that is automatically fair. Each case depends on its facts.",
      {warn:"Two myths cause most trouble. **“I gave credit, so it’s fine.”** Credit is polite and sometimes required, but on its own it isn’t permission. **“It’s non-profit, so it’s fine.”** Non-commercial use can help in a fair use decision, but it isn’t an automatic exception."}
    ]},
    {h:"Where everyday images and music come from", body:[
      "Most people don’t take images from museums. They take them from stock photo sites, design apps, AI tools and the music library of a video app. Each has its own rules.",
      {list:[
        "**Stock photo sites** often have their **own license**, not a Creative Commons one. For example, the Unsplash license lets you use its photos for free, including in business, and doesn’t require credit. It doesn’t let you collect its photos to build a similar site. Other sites have different rules, and some photos on “free” sites are paid. Read the license page of the site you use.",
        "**Design apps** with ready-made templates, images and fonts license them for use **inside** that app. Their terms say what you may do with the finished design.",
        "**AI-generated images.** In January 2025 the US Copyright Office said that material made purely by AI isn’t protected by copyright, and that typing prompts alone doesn’t make you the author. Your own creative changes to it can be protected. The AI tool’s terms still apply, and an image that copies a real artist’s work or a brand can still cause problems.",
        "**Music in videos.** Video and social apps offer a **sound library** of music licensed for use on that app. A song taken from elsewhere may be found by the app’s automatic matching system, and then muted, blocked, or its money given to the song’s owner."
      ]},
      {h:"Plagiarism is a different problem"},
      "**Plagiarism** means presenting someone else’s work or ideas as your own. It is about honesty, and schools and employers set the rules. Copyright is about permission, and the law sets the rules. You can break one without the other. Copying a public-domain poem into your essay without credit is plagiarism, even though no copyright is broken. Crediting a photographer while using their photo without permission still breaks copyright.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Open the license page of one stock photo site you might use (for example, search for **Unsplash license**). Write down three things: may you use the photos in business, must you give credit, and one thing the license doesn’t allow.",
      "**Expected for Unsplash:** business use is allowed; credit isn’t required, though it is appreciated; you may not collect the photos to build a similar or competing service. Another site’s answers may be different, which is the point of checking."
    ]}
   ],
   try:[
    {id:"t1u5-l4-x10", after:2, type:"number", q:"A songwriter died in 1960. Her country protects works for the author’s life plus 70 years. In which year do her songs enter the public domain (on 1 January)?", answer:2031, tol:0, unit:"", why:"1960 + 70 = 2030, so the songs are protected to the end of 2030. They enter the public domain on 1 January of the next year: 2031.", wrongs:[
      {v:2030, tol:0, why:"2030 is the last year of protection. The work becomes free on 1 January of the year after: 2031."},
      {v:2011, tol:0, why:"That is the answer for a life-plus-50 country. This country uses life plus 70."},
      {v:2010, tol:0, why:"That uses 50 years instead of 70, and also forgets that the work becomes free on 1 January of the following year."}
    ]},
    {id:"t1u5-l4-x4", after:2, type:"sort", q:"Sort each work: free for anyone to reuse, or does it still need permission (or a license or an exception)?", buckets:["Free to reuse (public domain or CC0)","Needs permission, a license or an exception"], items:[
      {t:"A novel whose author died in 1850", b:0, why:"Copyright terms are counted from the author’s death and have long ended for this work in practically every country."},
      {t:"A photo marked CC0 by its photographer", b:0, why:"CC0 gives up the creator’s rights as far as the law allows."},
      {t:"A song released last year by a band", b:1, why:"It’s under copyright for many decades."},
      {t:"A recipe blog’s photos, with no © symbol shown", b:1, why:"Copyright is automatic; no symbol is needed."},
      {t:"A friend’s photo posted publicly on social media", b:1, why:"Public to view isn’t the same as free to reuse. Ask your friend."},
      {t:"A report written by a US federal government agency, used in the United States", b:0, why:"Works by US federal government employees as part of their jobs aren’t protected by copyright in the US. (Other countries’ governments often keep copyright.)"}
    ]},
    {id:"t1u5-l4-x5", after:3, type:"mcq", q:"Kenji uses a 20-second clip from a film in his video and writes “all credit to the studio, no copyright infringement intended”. Is that enough to make the use lawful?", options:[
      {t:"No. Credit and good intentions don’t give permission.", ok:true, why:"Whether it’s allowed depends on his country’s exceptions and the facts. Fair use, fair dealing and similar exceptions depend on purpose, amount, effect on the market and local law, not on a note in the description."},
      {t:"Yes, crediting the owner always makes it fair use", why:"Credit is a separate matter. It doesn’t make a use fair or licensed."},
      {t:"Yes, anything under 30 seconds is automatically allowed", why:"There’s no fixed length that is automatically fair; the US Copyright Office says there is no formula."},
      {t:"No, using any part of a film is always illegal", why:"Exceptions such as fair use or fair dealing can allow limited use, for example for criticism or review, depending on the facts."}
    ]},
    {id:"t1u5-l4-x9", after:4, type:"sort", q:"Sort each plan: fine as described, or not fine as described?", buckets:["Fine as described","Not fine as described"], items:[
      {t:"A bakery uses an Unsplash photo on its menu, without a credit line", b:0, why:"The Unsplash license allows business use and doesn’t require credit."},
      {t:"A shop adds a hit song from the radio to its video ad, with the singer credited", b:1, why:"Credit isn’t permission. Music in an ad needs a license from the owners."},
      {t:"Mei adds a track from a video app’s own sound library to a video she posts on that app", b:0, why:"The library’s music is licensed for use on that app."},
      {t:"Tomás copies a photo from a news website into his club’s newsletter", b:1, why:"The photo is protected. He needs permission, or an image with a license that allows it."},
      {t:"Ana hands in her friend’s essay as her own, with her friend’s permission", b:1, why:"Permission doesn’t fix plagiarism. Presenting someone else’s work as your own is dishonest, whatever the copyright position."},
      {t:"Hana quotes two lines of a novel in her book review, with the author and title", b:0, why:"Short quotation for review, with credit, is a typical exception (fair dealing, fair use, or a quotation exception)."}
    ]}
   ],
   apply:{intro:"Check the images you already use.", tasks:[
     {t:"Check where three of your images came from (works on a phone, about 15 minutes)", how:["Pick three images you have used in a post, a flyer, a presentation or a profile, and that you didn’t take yourself.","For each, find where it came from: a stock site, a design app, an AI tool, a friend, or a web search.","Decide: do you know its license, or did you have permission? If not, plan a replacement: your own photo, or one with a clear license (Lesson 9 shows how to find them)."], write:"Your three images, where each came from, and whether you had permission"}
   ], proof:"You can work out when a work enters the public domain, you know what one stock site’s license allows, and you know where three of your own images came from."},
   read:[
     {book:"wss", where:"Background reading: Section 6.4 “Adding Visuals and Features to Microsoft PowerPoint Slides”: “Adding Images” (copyright and licensing of stock photos)", note:"A short practical mention only. Being a stock photo doesn’t make an image public domain; always check its license."}
   ]
  },
  /* ===================== LESSON 9 · Creative Commons and giving credit ===================== */
  {id:"t1u5-l10", title:"Creative Commons and giving credit", minutes:75,
   hook:{q:"A photo of fresh bread online is labeled “CC BY-NC 4.0”. Can a bakery use it on the menu it hands to paying customers?", options:["Yes, as long as the bakery credits the photographer","No: NC means non-commercial, and a business menu is commercial","Yes, because CC means free for everything","Only if the bakery changes the colors first"], answer:1, reveal:"**No.** NC stands for NonCommercial, so a business can’t use it to sell bread without the photographer’s separate permission. Creative Commons licenses are permissions given in advance, each with its own conditions. This lesson shows how to read the four parts of a license, find openly licensed work, and credit it correctly."},
   goals:[
     "Read the four Creative Commons elements (BY, SA, NC, ND) and say what a license allows",
     "Find an openly licensed image and check its license on its own page",
     "Write a correct credit using title, author, source and license (TASL)",
     "Use open textbooks and other openly licensed material with confidence"
   ],
   learn:[
    {h:"Creative Commons licenses", body:[
      {lead:"A license is permission given in advance. Creative Commons licenses let you reuse work without asking, as long as you follow the conditions."},
      "**Time for this lesson:** about 12 minutes of reading and about 60 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
      "[[creative-commons|Creative Commons]] (CC) is a non-profit organization. It publishes free, standard licenses that creators attach to their work, saying “you may already do these things, on these conditions”. A CC license is an [[open-license|open license]]: you don’t need to ask, as long as you follow the conditions. The current version is 4.0.",
      "Every CC license is built from four elements, each with a short code such as **BY**.",
      {table:[
        ["Element","Meaning"],
        ["**BY**","**Attribution:** give credit to the creator. Every CC license includes this."],
        ["**SA**","**[[share-alike|ShareAlike]]:** if you change the work, share your version under the same license."],
        ["**NC**","**[[non-commercial|NonCommercial]]:** only uses that aren’t mainly for business or money."],
        ["**ND**","**[[no-derivatives|NoDerivatives]]:** you may share only unchanged copies, not changed versions."]
      ]},
      "Put together, they make six licenses. Creative Commons lists them from the most free to the least free. A separate tool, **[[cc0|CC0]]**, lets creators give up their rights altogether.",
      {fig:'<svg viewBox="0 0 340 388"><text class="s" x="170" y="18" text-anchor="middle">↑ more freedom for people reusing the work</text><rect class="d-sage" x="8" y="30" width="324" height="34" rx="8" stroke-width="2"/><text x="18" y="52">CC0</text><text class="s" x="132" y="52">rights given up</text><rect class="d-lup" x="8" y="72" width="324" height="34" rx="8" stroke-width="2"/><text x="18" y="94">CC BY</text><text class="s" x="132" y="94">any use, with credit</text><rect class="d-lup" x="8" y="114" width="324" height="34" rx="8" stroke-width="2"/><text x="18" y="136">CC BY-SA</text><text class="s" x="132" y="136">credit; share changes alike</text><rect class="d-lup" x="8" y="156" width="324" height="34" rx="8" stroke-width="2"/><text x="18" y="178">CC BY-ND</text><text class="s" x="132" y="178">credit; no changed versions</text><rect class="d-gold" x="8" y="198" width="324" height="34" rx="8" stroke-width="2"/><text x="18" y="220">CC BY-NC</text><text class="s" x="132" y="220">credit; non-commercial only</text><rect class="d-gold" x="8" y="240" width="324" height="34" rx="8" stroke-width="2"/><text x="18" y="262">CC BY-NC-SA</text><text class="s" x="132" y="262">non-commercial; share alike</text><rect class="d-gold" x="8" y="282" width="324" height="34" rx="8" stroke-width="2"/><text x="18" y="304">CC BY-NC-ND</text><text class="s" x="132" y="304">non-commercial; no changes</text><rect class="d-rose" x="8" y="324" width="324" height="34" rx="8" stroke-width="2"/><text x="18" y="346">Copyright ©</text><text class="s" x="132" y="346">ask permission first</text><text class="s" x="170" y="380" text-anchor="middle">↓ more conditions on reuse</text></svg>', alt:"A ladder of eight rows, from most to least freedom for people reusing the work. CC0: rights given up. CC BY: any use, with credit. CC BY-SA: credit, and share changes alike. CC BY-ND: credit, no changed versions. CC BY-NC: credit, non-commercial only. CC BY-NC-SA: non-commercial, share alike. CC BY-NC-ND: non-commercial, no changes. Normal copyright: all rights reserved, so ask permission first.", cap:"CC0 and the six Creative Commons licenses, from most to least free, compared with normal copyright."},
      {list:[
        "**CC licenses can’t be taken back** from people who already received the work under them. A creator can stop offering the license, but copies already shared under it keep their permission.",
        "**Exceptions still apply.** A CC license adds permissions. It doesn’t remove fair use, fair dealing or other exceptions (Lesson 8).",
        "**Check the license on the work itself**, not on the website in general. One site can hold works under many different licenses."
      ]}
    ]},
    {h:"Reading a license: may I use it this way?", body:[
      "Ask three questions about your plan, then check the letters:",
      {ol:[
        "**Will I change it?** (crop with new text, translate, combine with other images) If yes, it must not have **ND**. If it has **SA**, your changed version must use the same license.",
        "**Is my use commercial?** (an ad, a product for sale, a business website) If yes, it must not have **NC**.",
        "**Can I give credit?** Every license except CC0 needs it."
      ]},
      {ex:"Workplace Software and Skills, one of this course’s textbooks, is licensed CC BY-NC-SA 4.0. So a community group could:\n✓ print a chapter for a free study session, with credit to its publisher, OpenStax (BY, NC).\n✓ add local examples to a chapter, if they share the result under CC BY-NC-SA too (SA).\n✗ sell printed copies for profit without permission (NC).", label:"Worked example: what an open textbook’s license allows", mono:true},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      {ol:[
        "Open a search tool for openly licensed work: **Openverse** (openverse.org) or **Wikimedia Commons** (commons.wikimedia.org).",
        "Search for something you might need, such as “bicycle” or “harvest”.",
        "Tap one result and open the image’s **own page**. Find its license, and write it down exactly, with its version."
      ]},
      "**Expected:** a license such as **CC BY 4.0**, **CC BY-SA 4.0** or **CC0**, shown near the image. Also write down its title, its author and the page’s address. You need them in the next section."
    ]},
    {h:"Giving credit: TASL", body:[
      "Every CC license requires [[attribution]]: credit in a reasonable form. Creative Commons recommends four things, remembered as **TASL**: **T**itle, **A**uthor, **S**ource and **L**icense.",
      {fig:'<svg viewBox="0 0 340 300"><circle class="d-rose" cx="30" cy="40" r="20" stroke-width="2"/><text x="30" y="45" text-anchor="middle">T</text><text x="60" y="34">“Creative Commons 10th Birthday</text><text x="60" y="52">Celebration San Francisco”</text><text class="s" x="60" y="70">Title (optional in 4.0, but helpful)</text><circle class="d-lup" cx="30" cy="110" r="20" stroke-width="2"/><text x="30" y="115" text-anchor="middle">A</text><text x="60" y="108">by Timothy Vollmer</text><text class="s" x="60" y="126">Author, as they want to be named</text><circle class="d-gold" cx="30" cy="180" r="20" stroke-width="2"/><text x="30" y="185" text-anchor="middle">S</text><text x="60" y="178">title linked to the photo’s page</text><text class="s" x="60" y="196">Source: the work’s own page</text><circle class="d-sage" cx="30" cy="250" r="20" stroke-width="2"/><text x="30" y="255" text-anchor="middle">L</text><text x="60" y="242">is licensed under CC BY 4.0</text><text x="60" y="260">(linked to the license)</text><text class="s" x="60" y="278">License: exact name and version</text></svg>', alt:"The four parts of an ideal credit, using Creative Commons’ own example. T, title: “Creative Commons 10th Birthday Celebration San Francisco” (optional under version 4.0 but helpful). A, author: by Timothy Vollmer, named as they wish. S, source: the title is linked to the photo’s own page. L, license: is licensed under CC BY 4.0, linked to the license.", cap:"TASL, using the example from Creative Commons’ recommended practices for attribution."},
      {table:[
        ["Credit","Verdict"],
        ["“Creative Commons 10th Birthday Celebration San Francisco” by Timothy Vollmer is licensed under CC BY 4.0 (with links)","Ideal: all four parts"],
        ["Photo by Timothy Vollmer / CC BY","Fair: author and license, but no title, no source link and no version"],
        ["Photo: Creative Commons","Wrong: no title, author, source or license. Creative Commons is an organization, not a license."]
      ]},
      "**If you changed the work**, say so. For a crop, add “cropped from the original”. A bigger change, such as adding text or combining images, makes a new version. Credit the original with TASL and say what you did. Remember SA (share your version under the same license) and ND (don’t share a changed version at all).",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Write a TASL credit for the image you found in Your turn 1, in this pattern: **“Title” by Author is licensed under CC BY 4.0**. Use your image’s real license. If you write it online, link the title to the image’s page and the license to its page.",
      "**Expected:** one sentence with all four parts. Check it against the “Ideal” row of the table above.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Lucía wrote “Photo: Google Images” under a picture on her club’s website. The image’s own page says: title **Bicycle by the canal**, author **Sana Iqbal**, license **CC BY 4.0**. Lucía changed the photo to black and white. Write the correct credit. A model answer comes after the next three questions."
    ]},
    {h:"Open textbooks, and common misconceptions", body:[
      "**Check your answer to Your turn 3.** A model answer: **“Bicycle by the canal” by Sana Iqbal, changed to black and white, is licensed under CC BY 4.0.** Online, the title links to the image’s own page (the source) and “CC BY 4.0” links to the license. Google Images was only where she found it, not the source.",
      "An [[open-textbook|open textbook]] is a textbook published under an open license, so anyone can read it free and, depending on the license, copy, share or change it. OpenStax, which publishes several of this course’s books, prints each book’s license in its preface. Its current edition of *Workplace Software and Skills* says **CC BY-NC-SA 4.0**. Other OpenStax books use other licenses, such as **[[cc-by|CC BY]] 4.0**. Always read the license on the copy you are using.",
      {list:[
        "**“No © symbol means no copyright.”** Copyright is automatic (Lesson 8).",
        "**“The search engine is the source.”** The source is the work’s own page, not the place where you found it.",
        "**“I changed 10%, so it’s mine.”** Changing a work doesn’t remove the creator’s rights. It makes a changed version, which the license may or may not allow.",
        "**“Creative Commons means free for anything.”** Each license has conditions, and NC or ND may rule out your plan."
      ]},
      {key:"Check the license on the work’s own page, match it to your plan, and credit it with TASL."}
    ]}
   ],
   try:[
    {id:"t1u5-l4-x1", after:0, type:"match", q:"Match each license to what it lets you do.", pairs:[
      ["CC BY","Any use, including business use and changed versions, as long as you give credit","CC BY has only the attribution condition."],
      ["CC BY-SA","Changes allowed, but your changed version must use the same or a compatible license","SA (ShareAlike) is the condition about how changed versions are shared."],
      ["CC BY-ND","Business use allowed, but only unchanged copies may be shared","ND (NoDerivatives) forbids sharing changed versions; without NC, commercial use is fine."],
      ["CC BY-NC","Changes allowed, but only for non-commercial purposes","NC limits the purpose; without ND or SA, changed versions are allowed with no license condition on them."],
      ["CC0","No conditions at all, not even credit (though credit is still kind)","CC0 gives up the creator’s rights as far as the law allows."]
    ]},
    {id:"t1u5-l4-x2", after:1, type:"mcq", q:"Tomás runs a small bicycle repair business. He finds a perfect photo for his paid advertising flyer, licensed CC BY-NC 4.0. Can he use it under that license?", options:[
      {t:"No: an ad for his business is commercial use", ok:true, why:"NC allows only non-commercial use, and an ad is aimed at making money. He can ask the photographer for separate permission, or find a CC BY or CC0 image."},
      {t:"Yes, as long as he credits the photographer", why:"Every CC license requires credit, but credit doesn’t override the NC condition."},
      {t:"Yes, because small businesses don’t count as commercial", why:"The license is about the purpose of the use, not the size of the business."},
      {t:"Yes, if he changes the colors first", why:"Changing the photo doesn’t remove the NC condition. It makes a changed version, which is still limited to non-commercial use."}
    ]},
    {id:"t1u5-l4-x7", after:2, type:"mcq", q:"Ana adds her community garden’s name and dates to a CC BY-SA 4.0 photo to make a poster. What does the license require when she shares the poster?", options:[
      {t:"Credit the original (TASL), say she changed it, and share the poster under CC BY-SA or a compatible license", ok:true, why:"BY requires credit, and a change should be noted. SA requires changed versions to be shared under the same or a compatible license."},
      {t:"Nothing, because adding text makes it her own work", why:"Adding text makes a changed version. The photographer’s rights and the license conditions still apply."},
      {t:"She may not change it at all", why:"That would be ND. BY-SA allows changes."},
      {t:"She must make the poster non-commercial only", why:"BY-SA has no NC condition, so commercial use is allowed (with credit and ShareAlike)."}
    ]},
    {id:"t1u5-l4-x3", after:2, type:"spot", q:"Hana wrote this credit under a photo on her club’s website. Tap the parts that are wrong or missing information.", ask:"wrong or misleading", parts:[
      {t:"“Morning market, Accra”", flag:false, why:"The title is a correct part of TASL."},
      " ",
      {t:"by A. Mensah", flag:false, why:"Naming the author is correct (ideally as the author asks to be named)."},
      " · Source: ",
      {t:"Google Images", flag:true, why:"A search engine isn’t the source. The source is the photo’s own page, ideally linked."},
      " · License: ",
      {t:"Creative Commons", flag:true, why:"Creative Commons is an organization with several licenses. She must name the license and version, such as CC BY 4.0."},
      " · ",
      {t:"free to use", flag:true, why:"This isn’t a license and may mislead others: some CC licenses forbid commercial use or changes."}
    ]},
    {id:"t1u5-l4-x6", after:2, type:"order", q:"Mei crops a photo for her club’s website. The photo’s page says: title “Harbor at dawn”, by Mei Lin, license CC BY 4.0. Put the pieces of her credit in order, to make one correct sentence.", items:[
      {t:"“Harbor at dawn” (linked to the photo’s page)", why:"T and S: the title comes first, and linking it to the photo’s own page gives the source."},
      {t:"by Mei Lin,", why:"A: the author, named as on the page."},
      {t:"cropped from the original,", why:"She changed the photo, so the credit says how, straight after the author."},
      {t:"is licensed under CC BY 4.0 (linked to the license).", why:"L: the exact license and version end the sentence."}
    ]},
    {id:"t1u5-l4-x8", after:3, type:"explain", q:"Ana finds a photo through a search engine. It has no © symbol, so she plans to use it on her club’s poster and credit the photographer. Explain why that may still not be allowed, and how she could find an image she can use.", hint:"Is copyright automatic? Does giving credit give you permission?", model:"Copyright is automatic, so a photo is protected the moment it is made, with or without a © symbol. Being online doesn’t make it free to reuse. Giving credit is polite, but on its own it isn’t permission. Ana needs a license or a clear exception. A better route is to search a tool with license filters, such as Openverse or Wikimedia Commons, for public-domain or Creative Commons images. She should check the license on the image’s own page, and credit it with TASL: title, author, source and license.", points:["Says copyright is automatic and doesn’t need a © symbol", "Says giving credit is not the same as permission", "Suggests finding public-domain or Creative Commons work and checking its license", "Mentions crediting with TASL (title, author, source, license)"]}
   ],
   apply:{intro:"Use what you learned on something you are making.", tasks:[
     {t:"Replace or credit one image you use (works on a phone, about 15 minutes)", how:["Take one image from the Apply task in Lesson 8 that had no clear permission, or one you plan to use soon.","Find a replacement on Openverse or Wikimedia Commons whose license fits your plan, using the three questions.","Write its TASL credit and put it next to the image, or in a credits list at the end of your slides or document."], write:"The image, its license, and your TASL credit"},
     {t:"Check an open textbook’s license (works on a phone, about 5 minutes)", how:["Open one of this course’s textbooks (for example, OpenStax’s Workplace Software and Skills).","Find its license on the book’s details page or in the preface.","Write one thing the license lets you do, and one thing it doesn’t."], write:"The license, one thing it allows and one it doesn’t"}
   ], proof:"An image you could legally reuse, with a correct TASL credit, and one sentence each on what an open textbook’s license allows and forbids."},
   read:[
     {book:"wss", where:"Background reading: Section 6.4 “Adding Visuals and Features to Microsoft PowerPoint Slides”: “Adding Images” (copyright and licensing of stock photos)", note:"A short practical mention only."}
   ]
  },
  /* ===================== LESSON 10 · Attention by design ===================== */
  {id:"t1u5-l5", title:"Attention by design", minutes:70,
   hook:{q:"You open an app to check one thing and look up forty minutes later. What’s a big part of the reason?", options:["Weak willpower","Designs built to hold your attention, like endless feeds and autoplay","A slow phone","Simple boredom"], answer:1, reveal:"**Design**, in large part, and it isn’t a personal failing. Many free apps earn more the longer you look, so features like endless feeds, autoplay and notifications are tested and tuned to keep you there. They work on everyone. This lesson shows how to spot those designs, and the tricks called dark patterns, and how to add your own stopping points with tools your phone already has."},
   goals:[
     "Recognize designs that hold attention: infinite scroll, autoplay, notifications and badges",
     "Name common dark patterns and respond to them calmly",
     "Use the screen-time, notification and focus tools on your devices",
     "Build healthier habits without guilt"
   ],
   learn:[
    {h:"Your attention is the product", body:[
      {lead:"If you’ve ever opened an app to check one thing and looked up forty minutes later, that isn’t a personal failing. Many apps are carefully designed to keep you there."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
      "Many free apps earn money from advertising, and advertising earns more when people look for longer. So teams test designs on millions of users and keep the ones that hold attention. None of this is secret, and some of it is convenient. Knowing the techniques makes them easier to notice, and easier to choose about.",
      {table:[
        ["Design","What it does","Why it holds you"],
        ["[[infinite-scroll|Infinite scroll]]","New posts load as you reach the bottom","The page never ends, so there is no natural moment to stop"],
        ["[[autoplay|Autoplay]]","The next video starts by itself","Stopping takes an action; carrying on takes none"],
        ["[[notification|Notifications]] and badges","Buzzes, banners and red dots with numbers","They interrupt what you are doing and pull you back in"],
        ["Pull to refresh, likes and streaks","Something new might be waiting; don’t break the streak","Rewards that come at random are hard to walk away from, a bit like a slot machine"]
      ]},
      {fig:'<svg viewBox="0 0 340 348"><defs><marker id="t1u5l5a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-rose" x="44" y="10" width="288" height="54" rx="10" stroke-width="2"/><text x="188" y="33" text-anchor="middle">1. A notification arrives</text><text class="s" x="188" y="52" text-anchor="middle">a buzz, a banner or a red dot</text><path class="d-ink" d="M188 64 L188 84" stroke-width="2" marker-end="url(#t1u5l5a)"/><rect class="d-gold" x="44" y="88" width="288" height="54" rx="10" stroke-width="2"/><text x="188" y="111" text-anchor="middle">2. You open the app</text><text class="s" x="188" y="130" text-anchor="middle">maybe something new is there</text><path class="d-ink" d="M188 142 L188 162" stroke-width="2" marker-end="url(#t1u5l5a)"/><rect class="d-lup" x="44" y="166" width="288" height="72" rx="10" stroke-width="2"/><text x="188" y="189" text-anchor="middle">3. The feed never ends</text><text class="s" x="188" y="208" text-anchor="middle">infinite scroll and autoplay:</text><text class="s" x="188" y="226" text-anchor="middle">no natural place to stop</text><path class="d-ink" d="M188 238 L188 258" stroke-width="2" marker-end="url(#t1u5l5a)"/><rect class="d-panel" x="44" y="262" width="288" height="54" rx="10" stroke-width="2"/><text x="188" y="285" text-anchor="middle">4. You finally put it down</text><text class="s" x="188" y="304" text-anchor="middle">likes and badges build up again</text><path class="d-ink" d="M44 289 L18 289 L18 37 L40 37" stroke-width="2" marker-end="url(#t1u5l5a)"/><text class="s" x="188" y="338" text-anchor="middle">…and the loop starts again</text></svg>', alt:"A loop of four steps. A notification arrives (a buzz, banner or red dot). You open the app, hoping something new is there. The feed never ends because of infinite scroll and autoplay, so there is no natural place to stop. You finally put it down while likes and badges build up again. An arrow leads back to the first step.", cap:"The attention loop. Each step is designed, and each is also a place where you can add a stopping point."},
      "One result many people know is [[doomscrolling]]: scrolling on and on through bad or upsetting news, feeling worse but finding it hard to stop.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "**iPhone:** open **Settings → Screen Time** and tap **See All App & Website Activity** (some versions name it differently; open the report of your app use).",
        "**Android:** open **Settings → Digital Wellbeing & parental controls** (on some phones just **Digital Wellbeing**). The circle shows today’s screen time.",
        "Write down your daily average (or today’s total), your three most-used apps, and how many notifications you got."
      ]},
      "**Expected:** a total in hours and minutes, and a list of apps with the time spent in each. If the report is off, turn it on and come back tomorrow. There is no right or wrong number here."
    ]},
    {h:"Dark patterns: designs that trick", body:[
      "Some designs go further than holding attention. A [[dark-pattern|dark pattern]] (also called a deceptive design) is a design that tricks or pressures you into choices you wouldn’t otherwise make. A 2022 report by the US Federal Trade Commission grouped them into designs that create false beliefs, hide important information, lead to unwanted charges, and make privacy choices confusing.",
      {table:[
        ["Pattern","Example"],
        ["Hard to cancel","Signing up takes one tap; canceling needs a phone call during office hours"],
        ["Confirmshaming","The “no” button says “No thanks, I don’t like saving money”"],
        ["Nagging","Asking again and again, with “Not now” instead of a real “No”"],
        ["Pre-checked boxes","Marketing or extras already selected for you"],
        ["Hidden costs","Fees appear only at the last step of checkout"],
        ["False urgency","A countdown that restarts, or “Only 1 left!” that is never true"],
        ["Unequal choices","A big bright “Accept all” and a small gray “Manage settings”"]
      ]},
      "Laws are catching up. In the EU, a law called the **Digital Services Act** (Article 25) says online platforms must not design their screens to deceive or manipulate users. It names examples, such as making canceling harder than signing up, and asking again and again for a choice you already made. Regulators elsewhere, including the FTC, have also acted against such designs.",
      {tip:"When a screen makes you feel rushed, guilty or confused, slow down. That feeling is often the design working. Look for the plain option. If a company makes canceling unreasonably hard, take a screenshot: it helps if you need to complain."}
    ]},
    {h:"Screen-time tools you already have", body:[
      "Every major system has built-in tools to see how you use your device and to add limits. The names change between versions, so if a menu doesn’t match, search the Settings app for “screen time”, “wellbeing” or “focus”.",
      {table:[
        ["Device","Tool","What it offers"],
        ["Android","**Digital Wellbeing** (often listed as **Digital Wellbeing & parental controls**)","Screen time, times opened and notifications per app; **App timers**; **Bedtime mode** (can turn the screen gray and silence the phone); **Focus mode** to pause chosen apps. Steps vary by phone maker."],
        ["iPhone, iPad and Mac","**Screen Time** (iPhone: **Settings → Screen Time**; Mac: **System Settings → Screen Time**)","Weekly reports, limits for apps, scheduled time away from the screen, and apps that are always allowed. Names vary by version: many versions call the limits **App Limits** and the quiet time **Downtime**. iOS 27 added **Screen Time Schedules** and **Time Allowances** for children’s accounts."],
        ["Windows 10 and 11","**Focus** or **Focus assist**, and **Do not disturb**; **Microsoft Family Safety** for families","Quiet times that silence notifications. Family Safety (at account.microsoft.com/family) sets screen-time limits for family members."],
        ["ChromeOS","**Focus** (select the time at the bottom right, then **Focus**); **Google Family Link** for children","A focus timer with Do Not Disturb. Family Link manages children’s accounts."]
      ]},
      "Often the most useful tool is the plainest: the **notification settings** for each app. Allow notifications from people and things that need you. Switch off the rest, or let them arrive silently.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Pick one app whose notifications you don’t need, such as a shopping app or a game. Turn its notifications off.",
      {ol:[
        "**iPhone:** **Settings → Notifications**, tap the app, and turn off **Allow Notifications**.",
        "**Android:** **Settings → Notifications → App notifications** (on some phones **Settings → Apps**, then the app, then **Notifications**), and turn the app off."
      ]},
      "**Expected:** the app’s switch is off. Over the next day, no banners or sounds come from it, and its red badge stops growing."
    ]},
    {h:"Healthy habits, without the guilt", body:[
      "There is no single “right” number of hours. A video call with a grandparent, an online course and an hour of upsetting news all count as [[screen-time|screen time]], but they aren’t the same. A more useful question than “how long?” is: **“Did that time leave me better or worse off?”**",
      {list:[
        "**Notifications for people, not apps.** Keep messages from people you care about. Silence promotions, badges and “you might like” alerts.",
        "**Add stopping points.** Turn off autoplay where the app allows it. Set an app timer as a gentle reminder, not a punishment.",
        "**Move the most tempting apps** off your home screen or into a folder, so opening them is a choice.",
        "**Make the screen less bright and shiny.** A **grayscale** (black and white) display, in Android’s Bedtime mode and in iPhone’s accessibility settings, makes feeds less appealing for some people.",
        "**Protect sleep.** Charge your phone away from your bed if you can, and use bedtime or quiet-time features.",
        "**Decide before you open.** “I’m checking the bus time” is easier to stop after than “just a quick look”."
      ]},
      {ex:"Oluwaseun’s weekly report shows 5 hours a day, and he feels bad about it. Looking closer: 2 hours are video calls with family abroad and study videos, which he values. 2 hours are short videos late at night, after which he sleeps badly. He keeps the first, sets a 20-minute app timer and Bedtime mode for the second, and turns off autoplay. No guilt, one change at a time.", label:"Worked example: looking at what, as well as how long"},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Choose the one app that most often leaves you feeling worse. Give it one stopping point:",
      {ol:[
        "**Android:** **Settings → Digital Wellbeing**, tap the app in the list, then **App timer**, and choose a time such as 20 minutes.",
        "**iPhone:** **Settings → Screen Time**, then the limits for apps (**App Limits** in many versions). Add a limit for that app. If you can’t find it, search Settings for **limit**.",
        "Or, inside a video app, open its settings and turn **Autoplay** off."
      ]},
      "**Expected:** the app now shows the limit you chose (Android shows a small timer next to it), or the next video no longer starts by itself.",
      {tip:"If screen use is tangled up with feeling low, anxious or alone, that deserves care in its own right. Talking to someone you trust, or to a health professional, is a strong step."},
      {key:"These designs work on everyone. Noticing them isn’t about blaming yourself. It is about putting a few stopping points back in."}
    ]}
   ],
   try:[
    {id:"t1u5-l5-x1", after:0, type:"sort", q:"Sort each feature: does it mainly help you stop and choose, or is it mainly designed to keep you going?", buckets:["Helps you stop and choose","Designed to keep you going"], items:[
      {t:"The next episode starts automatically after a 5-second countdown", b:1, why:"Autoplay makes carrying on the default; stopping requires action."},
      {t:"An app timer that grays out an app after 30 minutes", b:0, why:"A timer adds a stopping point you chose."},
      {t:"A feed that loads more posts every time you reach the bottom", b:1, why:"Infinite scroll removes the natural end of the page."},
      {t:"Bedtime mode that silences notifications at 11 pm", b:0, why:"It protects time you’ve chosen for sleep."},
      {t:"A red badge showing 47 unread items", b:1, why:"Badges create a feeling of unfinished business that pulls you back."},
      {t:"A weekly screen-time report", b:0, why:"It gives you information to make your own choices."}
    ]},
    {id:"t1u5-l5-x2", after:1, type:"match", q:"Match each dark pattern to an example.", pairs:[
      ["Confirmshaming","The decline button says “No thanks, I prefer paying full price”","It uses guilt or shame to push you toward the option the company wants."],
      ["Hard to cancel","Joining takes one click, but leaving needs a phone call in office hours","Making canceling harder than signing up is named in the EU’s Digital Services Act."],
      ["Hidden costs","A booking fee appears only on the final payment screen","Important information is held back until you’ve already put in effort."],
      ["Nagging","An app asks for your contacts every day, offering only “Not now”","Repeated requests wear you down; there’s no way to say a final no."],
      ["False urgency","A “sale ends in 10:00” timer that restarts every time you reload","Fake deadlines push you to decide before you’ve thought it through."]
    ]},
    {id:"t1u5-l5-x5", after:1, type:"spot", q:"Ana tries to cancel a streaming subscription. Tap the parts of this screen that are dark patterns.", ask:"dark patterns", parts:[
      "Cancel your plan? ",
      {t:"Your price is locked in until 30 June.", flag:false, why:"Plain, useful information about her current price."},
      " ",
      {t:"[ Keep my plan ] (large, bright button)", flag:true, why:"Making the company’s preferred option big and bright, while the other is hard to see, is an unequal-choice pattern."},
      " ",
      {t:"(small gray link) I don’t care about my favorite shows, cancel anyway", flag:true, why:"Confirmshaming: guilt-laden wording on the option she actually wants."},
      " ",
      {t:"You can restart at any time.", flag:false, why:"A fair, true statement that helps her decide."},
      " ",
      {t:"To finish canceling, call us Monday–Friday, 9–5.", flag:true, why:"Making canceling harder than signing up online is a classic dark pattern, named in the EU’s Digital Services Act."}
    ]},
    {id:"t1u5-l5-x6", after:2, type:"mcq", q:"Priya wants her Android phone to turn gray and go quiet at 11 pm so she stops scrolling in bed. Which built-in feature fits best?", options:[
      {t:"Bedtime mode in Digital Wellbeing", ok:true, why:"Bedtime mode runs on a schedule and can turn the screen gray and silence the phone."},
      {t:"Incognito mode in Chrome", why:"Incognito only stops the browser keeping history from a session; it doesn’t change the screen or silence anything."},
      {t:"Google Play Protect", why:"Play Protect scans for harmful apps; it’s a security tool, not a wellbeing one."},
      {t:"Deleting her advertising ID", why:"That affects ad personalization, not her screen or notifications at night."}
    ]},
    {id:"t1u5-l5-x8", after:3, type:"explain", q:"Explain to a friend why it is so hard to stop scrolling some apps, why that isn’t a personal failing, and one change that helps.", hint:"How do many free apps make money? What do infinite scroll and autoplay take away?", model:"Many free apps earn money from advertising, and advertising earns more the longer people look, so teams test designs that hold attention. Infinite scroll means the page never ends, so there is no natural place to stop. Autoplay starts the next video, so carrying on takes no action. Notifications and red dots pull you back in, and likes work like a slot machine’s random rewards. These designs work on everyone, so it isn’t about willpower. The fix is to put stopping points back, such as turning off autoplay or most notifications.", points:["Links the design to advertising and time spent", "Explains at least one design, such as infinite scroll or autoplay", "Says the designs work on everyone, so it isn’t a personal failing", "Suggests adding a stopping point, such as turning off autoplay or notifications"]}
   ],
   apply:{intro:"Give your changes a week, then look again. Be kind to yourself: this is a check, not a judgment.", tasks:[
     {t:"Compare two weeks (works on a phone, about 10 minutes, one week later)", how:{
       phone:["One week after Your turn 1, open your screen-time report again (**Settings → Screen Time** on iPhone, **Digital Wellbeing** on Android).","Compare the time in the app you limited, and the number of notifications, with what you wrote down before.","Decide: keep the change, adjust it, or try a different one."],
       win:["These steps are for Windows 10 and 11. Windows doesn’t show a detailed personal screen-time report. Open **Settings → System → Notifications** and turn off notifications for apps that don’t need them.","Windows 11: try a session in **Settings → System → Focus**. Windows 10: set quiet hours in **Settings → System → Focus assist**."],
       mac:["Open **System Settings → Screen Time → App & Website Activity** (turn it on if needed) to see time per app.","Note one app you value and one you’d like to use less, and add a limit if you want."],
       chromeos:["Select the time at the bottom right, then **Focus**, and try a 25-minute session.","Review notifications in **Settings → Apps → Notifications** (wording varies by version)."]
     }, write:"Before and after: time in the app you limited, and how you feel about the change"}
   ], proof:"You know your screen-time pattern without judging it, one app no longer sends notifications, and one app has a stopping point you chose."},
   read:[
     {book:"wss", where:"Background reading: Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Posting on Social Media”"}
   ]
  },
  /* ===================== LESSON 11 · Safety with other people ===================== */
  {id:"t1u5-l11", title:"Safety with other people", minutes:70,
   hook:{q:"Someone keeps sending you abusive messages. What should you do before you block them?", options:["Reply once to tell them to stop","Save evidence: screenshots that show the messages, the account name and the date","Delete the messages so you don’t have to see them","Forward them to friends so they know what’s happening"], answer:1, reveal:"**Save evidence first.** On some apps, blocking hides the messages, and reports to a platform or the police are much stronger with screenshots, links and dates. This lesson covers the steps that official guidance agrees on, what to do if someone posts your personal details or threatens to share intimate images, and how to support someone else."},
   goals:[
     "Name online harassment, cyberbullying, doxxing and impersonation",
     "Respond in a safe order: safety, evidence, block, report, support",
     "Reduce what strangers can find about you, including people-search listings",
     "Respond to image-based abuse and sextortion, and support someone else"
   ],
   learn:[
    {h:"When other people cause harm", body:[
      {lead:"Online spaces bring other people, and sometimes people cause harm. Knowing the words helps you name what is happening and get the right help."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
      {table:[
        ["Term","What it is","Example"],
        ["Online harassment","Repeated or serious unwanted contact meant to frighten, threaten or upset","Abusive messages from new accounts after each block"],
        ["[[cyberbullying|Cyberbullying]]","Bullying through phones, messages, games or social media, often among people who know each other","A group chat that mocks one classmate, or an embarrassing edited photo shared at work"],
        ["[[doxxing|Doxxing]]","Finding someone’s personal details and publishing them to harm them","Posting a person’s home address and workplace after an online argument"],
        ["Impersonation","Pretending to be someone else online","A fake profile using Mei’s photos, sending messages to her friends"]
      ]},
      "None of this is the target’s fault. It isn’t caused by “posting too much” or “being too sensitive”, and you don’t have to deal with it alone.",
      {key:"The person causing harm is responsible for it, not the person receiving it."}
    ]},
    {h:"What to do: safety, evidence, block, report, support", body:[
      "Official guidance from several countries agrees on the same core steps. The US government’s StopBullying.gov says not to reply to or forward cyberbullying messages, to keep evidence, to block the person, and to report to the platform. It says to contact the police when there are threats of violence, stalking or hate crimes. Australia’s eSafety Commissioner gives similar advice.",
      {fig:'<svg viewBox="0 0 340 422"><defs><marker id="t1u5l5b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-rose" x="8" y="8" width="324" height="52" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">1. In danger? Get help now</text><text class="s" x="170" y="49" text-anchor="middle">call your local emergency number</text><path class="d-ink" d="M170 60 L170 78" stroke-width="2" marker-end="url(#t1u5l5b)"/><rect class="d-gold" x="8" y="82" width="324" height="52" rx="10" stroke-width="2"/><text x="170" y="104" text-anchor="middle">2. Don’t reply or retaliate</text><text class="s" x="170" y="123" text-anchor="middle">and don’t forward the messages</text><path class="d-ink" d="M170 134 L170 152" stroke-width="2" marker-end="url(#t1u5l5b)"/><rect class="d-lup" x="8" y="156" width="324" height="52" rx="10" stroke-width="2"/><text x="170" y="178" text-anchor="middle">3. Save evidence</text><text class="s" x="170" y="197" text-anchor="middle">screenshots, links, usernames, dates</text><path class="d-ink" d="M170 208 L170 226" stroke-width="2" marker-end="url(#t1u5l5b)"/><rect class="d-lup" x="8" y="230" width="324" height="52" rx="10" stroke-width="2"/><text x="170" y="252" text-anchor="middle">4. Block, mute or restrict</text><text class="s" x="170" y="271" text-anchor="middle">after you’ve saved the evidence</text><path class="d-ink" d="M170 282 L170 300" stroke-width="2" marker-end="url(#t1u5l5b)"/><rect class="d-lup" x="8" y="304" width="324" height="52" rx="10" stroke-width="2"/><text x="170" y="326" text-anchor="middle">5. Report it</text><text class="s" x="170" y="345" text-anchor="middle">platform; police if threats or stalking</text><path class="d-ink" d="M170 356 L170 374" stroke-width="2" marker-end="url(#t1u5l5b)"/><rect class="d-sage" x="8" y="378" width="324" height="36" rx="10" stroke-width="2"/><text x="170" y="401" text-anchor="middle">6. Get support from people you trust</text></svg>', alt:"Six steps for responding to online harassment. First, if you are in danger, call your local emergency number. Second, don’t reply, retaliate or forward the messages. Third, save evidence: screenshots, links, usernames and dates. Fourth, block, mute or restrict after saving the evidence. Fifth, report it to the platform, and to police if there are threats or stalking. Sixth, get support from people you trust.", cap:"Responding to harassment. Safety comes first; evidence comes before blocking."},
      {list:[
        "**Safety first.** If you are in immediate danger, or someone has posted your address with threats, contact your local emergency number.",
        "**Save evidence.** Take screenshots that show the content, the account name and the date. Copy the web addresses. Note when and where you found each item. Act quickly, because content may be deleted, but only collect evidence when it is safe for you.",
        "**Block, mute or restrict.** [[blocking|Blocking]] stops the account contacting you. **Muting** or **restricting** hides it without the other person being told, which can feel safer. Do it after saving evidence, because some apps hide content once you block.",
        "**Report.** [[reporting-content|Reporting]] tells the platform that content breaks its rules. Use the report option on the post, message or profile. Workplaces, schools and clubs have their own procedures too.",
        "**Get support.** Tell someone you trust. Many countries have official online-safety services and helplines; search your government’s website for online abuse support."
      ]},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In the app you use most for messages or social media, find the safety tools without using them. Open any profile or chat (a friend’s is fine) and tap its menu (⋮ or …).",
      "**Expected:** options such as **Block**, **Report**, and often **Mute** or **Restrict**. Write down where they are, so you can find them quickly when you are upset.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Practice a screenshot that would work as evidence. Open one ordinary chat message and take a screenshot (most Android phones: **Power + Volume down**; iPhone with Face ID: **side button + Volume up**; iPhone with a Home button: **side button + Home button**). Then open the screenshot.",
      "**Expected:** the picture shows three things: the **words**, the sender’s **name**, and the **date or time**. If the date isn’t visible, scroll so that it is, and take the screenshot again."
    ]},
    {h:"If someone posts your details", body:[
      "The US Department of Homeland Security’s guidance on doxxing suggests these steps. Ask the platform to take the content down. Keep evidence. Report threats to the police. Then reduce what is exposed: remove your address, birth date and phone number from your profiles, turn off location sharing you don’t need (Lesson 5), and secure your accounts with two-step verification (see {{mfa}}).",
      {h:"Asking a people-search site to remove you"},
      "Lesson 1 showed that people-search sites list addresses taken from public records. Most let you ask for removal for free:",
      {ol:[
        "Find your listing on the site and copy its web address.",
        "Look at the bottom of the site for a link such as **Opt out**, **Remove my information** or **Do not sell my info**.",
        "Fill in the form with the listing’s address. Use an email address you check, and confirm the email the site sends.",
        "Check again in a few months, because listings can come back when records change."
      ]},
      {warn:"Don’t pay a site to remove a listing that it published itself, and don’t send more ID than the listing already shows. Some “removal services” are useful, but check what they cover and what they cost first."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "See your public profile the way a stranger does. Open a **private window** (Lesson 3), go to your profile on one social site, and look at it while signed out.",
      "**Expected:** you see only what you made public. If your phone number, birth date, workplace or town is visible, sign in normally and hide it, then check again in the private window. If the site shows only a sign-in page, look for a preview option in its privacy settings (for example **View as** on Facebook), or ask someone who doesn’t follow you to look."
    ]},
    {h:"Image-based abuse and sextortion", body:[
      "**Image-based abuse** means sharing intimate images of someone without their consent, or threatening to. **Sextortion** is blackmail with such images: “pay me, or I’ll send this to your friends”. Sometimes the images are fake or edited. These are crimes in many countries, and the person targeted is never to blame.",
      "Official advice agrees on the steps. The US Federal Trade Commission and Australia’s eSafety Commissioner both say:",
      {list:[
        "**Don’t pay**, and don’t send more images. Paying usually leads to more demands.",
        "**Stop contact.** Block the person. Don’t delete your own accounts, because you may lose evidence.",
        "**Keep evidence** of every message, demand and threat, and anything you know about the person.",
        "**Report** to the platform and to the police. Tell someone you trust."
      ]},
      "Help exists. In the US, a 2025 law (the Take It Down Act) requires online platforms to remove intimate images within 48 hours of the person’s request, and the FTC says to report a platform that doesn’t. Young people under 18 in the US can get help from the National Center for Missing & Exploited Children. In Australia, eSafety takes reports directly. Elsewhere, search your government’s website for online abuse help.",
      {warn:"Be careful with companies that offer to remove images for a fee. The FTC warns that some use pressure and false promises. Check them out first, and use the free official routes."}
    ]},
    {h:"Supporting someone else", body:[
      {list:[
        "Believe them, and ask what would help. Don’t take over.",
        "Don’t share, like or reply to the harmful content, even to defend them. That spreads it further.",
        "Offer practical help: taking screenshots, finding the report button, going with them to talk to a manager, a teacher or the police.",
        "Check in again a few days later."
      ]},
      {key:"Safety, evidence, block, report, support. And remember: the person causing harm is responsible for it, not the person receiving it."}
    ]}
   ],
   try:[
    {id:"t1u5-l5-x3", after:1, type:"mcq", q:"After an online argument, someone posts Fatima’s home address and writes that people should “pay her a visit”. What should she do first?", options:[
      {t:"Treat it as a safety threat: contact police and save evidence", ok:true, why:"An address together with a threat is a safety issue first. She should contact local police (the emergency number if she feels in immediate danger) and save screenshots with the date and link. Evidence helps police and the platform act."},
      {t:"Reply publicly to correct the record", why:"Replying can make things worse and draw more attention to the post. Safety and evidence come first."},
      {t:"Block the account right away, then delete her own profile too", why:"Blocking first can hide the evidence she needs, and the threat to her physical safety still needs dealing with."},
      {t:"Ignore it; online threats are never serious", why:"Threats that include someone’s address must be taken seriously. Official guidance says to report threats of violence to police."}
    ]},
    {id:"t1u5-l5-x4", after:1, type:"order", q:"Kenji is receiving abusive messages from an account in a gaming community. He is not in physical danger. Put his steps in the order this lesson recommends.", items:[
      {t:"Don’t reply or forward the messages", why:"Not replying avoids making things worse and keeps the situation calmer."},
      {t:"Take screenshots showing the messages, the account name and the dates", why:"Save evidence before you block, report or delete anything, because content can disappear."},
      {t:"Report the account with the platform’s report tool, and block or mute it", why:"With evidence safe, he can report and cut off contact. Official guides differ on which of these comes first, and either works; his screenshots support the report."},
      {t:"Tell a friend or someone he trusts how it’s affecting him", why:"Support matters, and he doesn’t have to deal with it alone. (He can reach out earlier too; this lesson lists it as the last step of the routine.)"}
    ]},
    {id:"t1u5-l11-x1", after:3, type:"mcq", q:"Someone Dmitri met online says they will send an intimate photo of him to his family unless he pays $500 today. What should he do?", options:[
      {t:"Not pay, stop contact, keep the messages, and report to the platform and the police", ok:true, why:"Right. Official advice says paying usually leads to more demands. Blocking stops contact, the saved messages are evidence, and reports start the removal and the investigation."},
      {t:"Pay quickly, because then the photo will be deleted", why:"There is no way to make sure it is deleted, and paying usually leads to more demands."},
      {t:"Delete all his social media accounts at once", why:"That may lose evidence. eSafety suggests pausing (deactivating) accounts if needed, not deleting them."},
      {t:"Reply and argue, so the person knows he isn’t scared", why:"Replying keeps contact open and gives the person more chances to pressure him."}
    ]},
    {id:"t1u5-l5-x7", after:4, type:"mcq", q:"Sione’s friend says she’s being mocked in a group chat. What’s the most helpful first response?", options:[
      {t:"Listen, believe her, and ask what would help", ok:true, why:"Support starts with believing her and letting her lead. Offering practical help to save evidence and use the report tools comes next."},
      {t:"Post in the chat defending her loudly", why:"Well meant, but replying can make things worse and spread the content further. Ask her first."},
      {t:"Tell her to leave the internet for good", why:"That punishes the person being harmed. She can choose to step back, but it shouldn’t be the price of safety."},
      {t:"Forward the messages to everyone so people see what’s happening", why:"Sharing the content spreads the harm further. Evidence should be saved, not passed around."}
    ]}
   ],
   apply:{intro:"Prepare now, while things are calm, so you know where to go if you or a friend ever need help.", tasks:[
     {t:"Make a short safety note (works on a phone, about 15 minutes)", how:["Search your government’s website for its official online safety or online abuse service. Note its name and how to contact it.","Note your local emergency number and, if there is one, a domestic abuse helpline.","Add where the block, mute and report tools are in your two most-used apps (from Your turn 1).","Name one person you would ask for help, and tell them you’d do the same for them."], write:"Your safety note: the official service, emergency number, where the tools are, and your trusted person"}
   ], proof:"You know where the block, mute and report tools are, you can take a screenshot that works as evidence, your public profile shows only what you chose, and you have a short safety note."},
   read:[
     {book:"wss", where:"Background reading: Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Posting on Social Media”"}
   ]
  }
  ],
  checkpoint:["t1u5-q07","t1u5-q05","t1u5-q03","t1u5-q11","t1u5-q17","t1u5-q15","t1u5-q21","t1u5-q25","t1u5-q29","t1u5-q33","t1u5-q40","t1u5-q44"],
  cpBank:[
    {id:"t1u5-cp01", lesson:"t1u5-l1", level:1, q:"A grocery app notices that Wen buys diapers every week and labels her “likely a parent of a baby”. She never told the app this. What kind of data is that label?", options:[
      {t:"Provided data", why:"Provided data is what you type or upload yourself. Wen never told the app she has a baby."},
      {t:"Inferred data", ok:true, why:"Inferred data is calculated from what you provided and what was observed. The app guessed from her shopping pattern."},
      {t:"Observed data", why:"Her weekly purchases are observed data. The label is a guess worked out from them, which makes it inferred."},
      {t:"Public-domain data", why:"Public domain is a copyright idea about works anyone may reuse. It has nothing to do with this label."}
    ]},
    {id:"t1u5-cp02", lesson:"t1u5-l10", level:1, q:"A photo is licensed **CC BY-ND 4.0**. Kai wants to crop it, add text and share the result as a poster. Which part of the license stops him?", options:[
      {t:"BY", why:"BY means he must credit the creator. It doesn’t stop adaptations on its own."},
      {t:"SA", why:"This license has no SA. ShareAlike would allow adaptations under the same terms."},
      {t:"NC", why:"This license has no NC. NonCommercial limits commercial use, not changes."},
      {t:"ND", ok:true, why:"NoDerivatives means adapted versions may not be shared. He may share only unchanged copies."}
    ]},
    {id:"t1u5-cp03", lesson:"t1u5-l5", level:1, q:"A ticket site says “Your seats are held for 10:00”. Liang lets the timer run out, reloads the page, and the same seats are held for 10:00 again. Which dark pattern is this?", options:[
      {t:"Hidden costs", why:"Hidden costs are fees that appear only at the last step of checkout. Nothing here is about extra fees."},
      {t:"Nagging", why:"Nagging asks you again and again, with “Not now” instead of a real “No”. This timer pressures you instead."},
      {t:"False urgency", ok:true, why:"A countdown that simply starts again shows the time limit was never real. It is there to rush you into paying."},
      {t:"Confirmshaming", why:"Confirmshaming words the “no” option to make you feel guilty. Here the pressure comes from a fake time limit."}
    ]},
    {id:"t1u5-cp04", lesson:"t1u5-l7", level:2, q:"Lerato plans a surprise trip on the family’s shared laptop, in a private window. She downloads the booking PDF, then closes the window. What will her husband be able to find?", options:[
      {t:"Nothing at all; private windows remove every trace", why:"Private browsing forgets history, cookies and site data from the session. Files you download stay on the device."},
      {t:"Her full browsing history, because private windows still save it", why:"A private window doesn’t keep the history of that session after you close it."},
      {t:"The booking PDF, but not the history from that window", ok:true, why:"Private browsing protects against other people using the same device, but downloaded files are kept. She should move or delete the PDF."},
      {t:"Only the cookies from the travel site", why:"Cookies from the private session are deleted when the window closes. The downloaded file is what remains."}
    ]},
    {id:"t1u5-cp05", lesson:"t1u5-l3", level:2, q:"Kerstin suspects a shopping site has guessed things about her that she never told it. Under the GDPR, which right lets her find out what it holds and how it uses it?", options:[
      {t:"The right of access", ok:true, why:"Access gives her a copy of her personal data and information about how it is used. Self-service downloads may miss inferences, so a written request can help."},
      {t:"The right to data portability", why:"Portability covers data she provided, in a reusable format. Guesses the site made about her are not data she provided."},
      {t:"The right to object", why:"Objecting asks the site to stop some uses. First she wants to find out what it holds."},
      {t:"The right to erasure", why:"Erasure asks for deletion in certain cases. Kerstin first wants to see what the site holds."}
    ]},
    {id:"t1u5-cp06", lesson:"t1u5-l6", level:2, q:"Esi opens a marketing email from a clothing shop but doesn’t click anything. An hour later the shop emails again: “Still thinking about it?” How did the shop most likely know she opened the first email?", options:[
      {t:"Her email provider sold the shop a list of opened emails", why:"The shop doesn’t need anyone’s help. Its own email can report back when it is opened."},
      {t:"A hidden tracking pixel in the email loaded when she opened it", ok:true, why:"A tracking pixel is a tiny, usually invisible image. When it loads, it tells its owner the email was opened, on which device and when."},
      {t:"Device fingerprinting read her inbox", why:"Fingerprinting combines details a browser reveals to recognize a device. It can’t read your inbox."},
      {t:"A third-party cookie on her phone told the shop", why:"Cookies are stored by websites in a browser. Opening an email is reported by a tracking pixel inside it."}
    ]},
    {id:"t1u5-cp07", lesson:"t1u5-l4", level:2, q:"Femi wants a piece by a composer who died over 200 years ago in his video. The only recording he likes was made last year by a modern orchestra. Which plan avoids a copyright problem?", options:[
      {t:"Use last year’s recording, because the music is in the public domain", why:"The composition is old enough to be public domain, but a new recording of it can have its own copyright."},
      {t:"Use last year’s recording, as long as he credits the orchestra", why:"Credit alone doesn’t give permission. He would need a license from whoever owns the recording."},
      {t:"Find a recording of the piece that is openly licensed or in the public domain", ok:true, why:"The music itself is free to use, but each recording can be protected. A recording that is openly licensed (or old enough to be public domain) solves the problem."},
      {t:"Choose different music, because old music is always still protected", why:"Copyright on the composition has expired, so the music itself is free to use. Only this particular recording is the problem."}
    ]},
    {id:"t1u5-cp08", lesson:"t1u5-l5", level:2, q:"Tanvir keeps picking up his phone because of shopping alerts, red badges and “you might like” messages. He still needs to hear from his children’s school. Which change helps most?", options:[
      {t:"Turn off notifications for shopping apps only", ok:true, why:"Per-app notification settings let him silence the shopping apps and keep alerts from people and the school. This removes most of the interruptions."},
      {t:"Turn on airplane mode for the whole day", why:"Airplane mode cuts off everything, including the school. He needs a more selective change."},
      {t:"Delete his phone’s advertising ID", why:"That changes how ads are personalized. It doesn’t stop apps sending notifications."},
      {t:"Use private browsing for all of his online shopping", why:"Private browsing affects what the device keeps after a session. It doesn’t stop app notifications."}
    ]},
    {id:"t1u5-cp09", lesson:"t1u5-l7", level:3, q:"Adwoa blocks third-party cookies and opens a private window. Then she signs in to her account on a shopping site and browses for an hour. Can the shop link what she viewed to her?", options:[
      {t:"No, because private browsing hides her from websites", why:"Private browsing only stops her device keeping the session. Websites still see what she does."},
      {t:"No, because blocking third-party cookies stops all tracking", why:"Blocking third-party cookies closes one door. Signing in still tells the site exactly who she is."},
      {t:"Only if she buys something", why:"Once she is signed in, the shop can record what she views on its own site, whether she buys or not."},
      {t:"Yes, because signing in tells the shop who she is", ok:true, why:"Signing in identifies her on any device, so the shop can record what she views on its own site. Private windows and cookie blocking don’t hide that."}
    ]},
    {id:"t1u5-cp10", lesson:"t1u5-l3", level:3, q:"Imani signs up to a pharmacy app. A marketing box is already checked and says: “You must accept marketing emails to get home delivery.” What is true under the GDPR?", options:[
      {t:"This is valid consent, because she can uncheck the box", why:"Valid consent needs a clear action from her. A box checked in advance doesn’t count."},
      {t:"Not valid: it is pre-checked, and delivery is tied to marketing", ok:true, why:"Consent must be unambiguous and freely given. These are also dark patterns: pre-checked boxes and pressure."},
      {t:"It’s fine, because the pharmacy needs her address to deliver anyway", why:"Delivery can rely on the contract with her. Marketing is a separate purpose and needs its own freely given consent."},
      {t:"It’s fine if the rule is written in the privacy policy", why:"Hiding a condition in a policy doesn’t make consent informed or freely given. Simply using a service isn’t valid consent to marketing."}
    ]},
    {id:"t1u5-cp11", lesson:"t1u5-l10", level:3, q:"An infographic is licensed **CC BY-NC-ND 4.0**. Which use does the license allow?", options:[
      {t:"Printing unchanged copies, with credit, for a free workshop", ok:true, why:"BY is met by the credit, NC by the free workshop, and ND by leaving it unchanged. All conditions are followed."},
      {t:"Translating it and sharing the translation free of charge online", why:"A translation is an adaptation. ND means adapted versions may not be shared."},
      {t:"Using it unchanged in a paid ad for a business", why:"An ad is commercial use, which NC doesn’t allow without the creator’s permission."},
      {t:"Sharing it unchanged on a free website without any credit", why:"Every CC license includes BY, so credit is required. Use TASL: title, author, source and license."}
    ]},
    {id:"t1u5-cp12", lesson:"t1u5-l11", level:3, q:"After an online argument, someone posts Hiro’s home address. He is safe now, has saved evidence and reported the post. Where did his address probably come from, and what should he do next?", options:[
      {t:"From his browser cookies; he should clear them every day", why:"Cookies don’t publish home addresses. Addresses are often found on people-search sites built from public records."},
      {t:"From his phone’s Wi-Fi; he should change his router password", why:"Nothing suggests his network was involved. Data brokers and public profiles are the likely sources."},
      {t:"From a people-search site; he should ask it to remove his data", ok:true, why:"Data brokers sell addresses gathered from public records. Removal requests (and taking his address off his own profiles) reduce what’s exposed, and may need repeating."},
      {t:"It doesn’t matter; he should reply to the poster to explain himself", why:"Replying can make things worse. Guidance says don’t respond, keep evidence, report, and reduce what’s exposed."}
    ]},
  ],
  codex:[
   {id:"digital-footprint", title:"Digital footprint", aka:["online footprint","data trail","active footprint","passive footprint"], tags:["privacy","basics"],
    summary:"The record of what you do online, both what you share on purpose and what is collected or guessed about you.",
    levels:{
     starter:[
      "Your **digital footprint** is the trail you leave online. Like footprints on a beach, some you make on purpose (writing your name in the sand) and many you leave without noticing (every step you take).",
      {list:[
        "**Active footprint:** what you choose to share: posts, reviews, photos, comments, forms.",
        "**Passive footprint:** what’s recorded as a side effect: pages visited, location, device details, who you message and when."
      ]},
      "On top of both, companies make **guesses** (inferences) about you, such as “probably a parent” or “interested in running”. You usually can’t see these guesses, and they can be wrong.",
      "Your footprint matters because it can be searched, sold, leaked in a breach, used to target ads and scams, or seen by an employer or someone you’d rather not find you.",
      {key:"You can’t erase your footprint, but you can make it smaller and choose more of what goes into it."}
     ],
     builder:[
      {table:[
        ["Layer","Examples","How to shrink it"],
        ["Provided","Profiles, posts, sign-up forms","Share less; review old posts and profiles; use privacy settings for audience"],
        ["Observed","Browsing, app use, location, device IDs","Browser tracking protection, location “while using”, fewer permissions, delete advertising ID"],
        ["Inferred","Interests, life events, “segments”","Turn off ad personalization; ask for your data under privacy laws"],
        ["Held by others","Data brokers, people-search sites, friends’ posts, public records","Opt-out requests; ask friends before tagging; data-protection rights"]
      ]},
      "A quick footprint audit: search your name (in a private window) with and without your town, and search your email address and phone number. Check image results too. Then run the privacy checkup in your main accounts (see {{privacy-settings}}).",
      "Old accounts are a hidden part of your footprint. A forum or shop you used years ago still holds your details, and could be breached (see {{data-breach}}). Closing accounts you no longer use, after downloading anything you want to keep, reduces that risk.",
      "Children have footprints before they can choose: photos and stories shared by parents, schools and clubs. Asking before posting about others, especially children, is a simple courtesy that protects them.",
      "Your footprint also grows through other people: friends tag you in photos, colleagues mention you, and organizations publish lists that include your name. You can ask people not to tag you, and most platforms let you review tags before they appear on your profile."
     ],
     pro:[
      "Privacy professionals separate **identifiers** (name, email, phone, device and advertising IDs, IP addresses, cookie IDs) from **attributes** and **inferences**. Linking happens when two datasets share an identifier, or when enough quasi-identifiers (postal code, birth date, gender) combine to single someone out. Removing names alone rarely makes data anonymous.",
      "**Identity resolution** services specialize in linking a person’s email, phone, devices and household into one profile across companies, which is why data shared with one firm can reappear elsewhere.",
      "Inferences are often more sensitive than raw data: health conditions inferred from purchases, or location history revealing religion or a medical clinic visit. Under the GDPR, inferences about an identifiable person are themselves personal data, and access requests can cover them, though organizations sometimes resist.",
      {tip:"For people at higher risk (survivors of abuse, journalists, public-facing workers), the priorities are: location exposure, people-search listings, photo metadata, and account security. Specialist support organizations can help plan changes safely."},
      "Shrinking a footprint is about **reducing collection** (settings, fewer apps and accounts), **reducing retention** (auto-delete, closing accounts) and **reducing linkage** (separate emails for different purposes, limiting sign-in with large accounts, blocking third-party tracking).",
      "Measuring progress is hard, so focus on high-value changes: location history off or short, people-search opt-outs done, old accounts closed, and audiences on social profiles set deliberately."
     ]
    },
    related:["tracking-data-brokers","privacy-settings","location-privacy","data-protection-laws"],
    read:[{book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Internet and Web Privacy” and “Posting on Social Media”"}],
    sources:[{t:"FTC Consumer Advice: What To Know About People Search Sites That Sell Your Information", url:"https://www.consumer.ftc.gov/articles/what-know-about-people-search-sites-sell-your-information"},{t:"European Commission: Information for individuals (data protection)", url:"https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en"}], checked:"2026-11"},

   {id:"tracking-data-brokers", title:"Online tracking and data brokers", aka:["third-party cookies","tracking pixels","fingerprinting","data brokers","people-search sites"], tags:["privacy","web"],
    summary:"How trackers link your activity across sites and apps, what browsers do about it today, and how data brokers trade the results.",
    levels:{
     starter:[
      "A **tracker** records what you do so it can be linked up later, often across many websites. The main kinds, in plain words:",
      {list:[
        "**Third-party cookies:** a note stored in your browser by an ad company whose code is on many sites, so it recognizes you on each.",
        "**Tracking pixels:** tiny hidden images that report when a page or email is opened.",
        "**Fingerprinting:** recognizing your device from many small details it reveals, like screen size and fonts. Nothing is stored, so clearing cookies doesn’t remove it.",
        "**Advertising IDs:** a phone-wide ID apps can use to link your activity."
      ]},
      "A **data broker** is a company that collects information about people from many sources and sells or shares it. People-search sites are one kind. You probably never signed up with them.",
      {key:"Blocking third-party cookies helps, but it’s one door, not the whole house."}
     ],
     builder:[
      {h:"Browsers and third-party cookies (late 2026)"},
      {table:[
        ["Browser","Default"],
        ["Safari","Blocks all third-party cookies (since 2020)"],
        ["Firefox","Standard Enhanced Tracking Protection: blocks known cross-site tracking cookies and isolates the rest with Total Cookie Protection"],
        ["Chrome","Allows them in normal windows; blocks them in Incognito; you can block them in Settings → Privacy and security → Third-party cookies"],
        ["Edge","Tracking prevention “Balanced” by default; “Strict” blocks more"]
      ]},
      "Google announced in 2024 that it would no longer phase out third-party cookies in Chrome, said in April 2025 that it wouldn’t add a new standalone prompt, and in October 2025 retired most of its Privacy Sandbox replacement technologies. So in Chrome, third-party cookies remain a working tracking tool unless you block them.",
      {h:"Data brokers"},
      "The US FTC explains that brokers compile data from other brokers, public social media and government records (property, voter, court records) and sell reports. Most people-search sites offer free opt-outs, but the FTC warns that listings can reappear, so check again periodically. Some laws now help: California’s **DROP** platform lets California residents ask registered data brokers to delete their data in one request.",
      {warn:"Be wary of paid “data removal” services that pressure you. Many opt-outs are free to do yourself, and you should never need to send more ID than the original listing already shows."}
     ],
     pro:[
      "**Cookie partitioning** (Firefox’s Total Cookie Protection, and CHIPS in Chromium browsers) keys a third-party cookie to the top-level site, so an embedded service gets a separate jar on each site and can’t link them. Safari’s Intelligent Tracking Prevention goes further, blocking third-party cookies and limiting some first-party storage set by script.",
      "Trackers have adapted: **first-party tracking** via code served from the site’s own domain (or CNAME-cloaked subdomains), **server-side tagging**, **link decoration** (identifiers added to URLs, which some browsers now strip), and **email-based identifiers** created from a hashed email address when you sign in or subscribe. These survive third-party cookie blocking.",
      "**Fingerprinting** uses high-entropy signals: canvas and WebGL rendering differences, audio processing, fonts, screen and time zone, plus the IP address. Browsers counter it by reducing exposed detail, adding noise, or presenting a standardized configuration.",
      "Real-time bidding shares information about the user and page with many bidders in each ad auction, which regulators in Europe have criticized as hard to reconcile with data-protection principles.",
      {tip:"Practical stack for most people: a browser with strong default protection (or Chrome with third-party cookies blocked), fewer browser extensions, signing out of large accounts when you don’t need them, deleting the mobile advertising ID, and periodic people-search opt-outs."}
     ]
    },
    related:["digital-footprint","ad-personalisation","cookies-cache","private-browsing"],
    read:[{book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Cookies”"}],
    sources:[{t:"Chrome Help: Delete, allow and manage cookies in Chrome", url:"https://support.google.com/chrome/answer/95647?hl=en"},{t:"Privacy Sandbox: Update on Plans for Privacy Sandbox Technologies (October 2025)", url:"https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies"},{t:"WebKit: Full Third-Party Cookie Blocking and More", url:"https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/"}], checked:"2026-11"},

   {id:"ad-personalisation", title:"Targeted ads and ad personalization settings", aka:["targeted advertising","personalized ads","advertising ID","App Tracking Transparency","My Ad Center"], tags:["privacy","settings"],
    summary:"How behavioral advertising works and where to switch off ad personalization on accounts and devices.",
    levels:{
     starter:[
      "**Targeted advertising** means choosing which ad to show you using information about you. **Contextual** ads match the page you’re on (tents on a camping article). **Behavioral** or personalized ads use your profile: what you looked at, where you’ve been, what you’re guessed to like.",
      "Most big platforms and devices let you turn ad personalization off. Two things to expect:",
      {list:[
        "You’ll see **about the same number of ads**. They just won’t be chosen from your profile.",
        "It changes how ads are chosen; it doesn’t stop all data collection."
      ]},
      "Places to look: your Google Account’s **My Ad Center**, iPhone’s **Tracking** and **Apple Advertising** settings, Android’s **Ads** settings (to delete the advertising ID), Windows’ **advertising ID** setting, and Meta’s **Ad preferences** in Accounts Center."
     ],
     builder:[
      {table:[
        ["Where","Setting"],
        ["Google Account","myadcenter.google.com: personalized ads on/off; limit sensitive topics"],
        ["iPhone/iPad","Settings → Privacy & Security → Tracking: Allow Apps to Request to Track off. Apple Advertising → Personalized Ads off"],
        ["Android","Settings → Security & privacy → More privacy settings → Ads, or Settings → Google → Ads (varies): Delete advertising ID"],
        ["Windows 11","Settings → Privacy & security → Recommendations & offers (older: General): advertising ID setting off"],
        ["Mac","System Settings → Privacy & Security → Apple Advertising → Personalized Ads off"],
        ["Meta","Accounts Center → Ad preferences"]
      ]},
      "**App Tracking Transparency** on Apple devices (since iOS 14.5) requires apps to ask before tracking you across other companies’ apps and websites. Apple defines tracking as linking data from the app with data from other companies for targeted ads or measurement, or sharing it with data brokers. Turning off **Allow Apps to Request to Track** means apps are automatically told no.",
      "Deleting the Android advertising ID (available on recent versions) gives apps a string of zeros instead of an ID. Resetting gives a new random ID, breaking the link with the old profile.",
      "Microsoft notes that turning off its advertising ID setting won’t reduce the number of ads you see.",
      "Expect to repeat these settings on each device and account: a phone, a tablet and a laptop can each have their own advertising settings."
     ],
     pro:[
      "Ad personalization settings act on **one company’s use** of data for ad selection. They don’t necessarily stop collection for measurement, fraud prevention or product improvement, and they don’t govern other companies’ trackers on the sites you visit. Combine them with browser tracking protection and permission reviews.",
      "Platforms now allow advertisers to upload **customer lists** (hashed emails or phone numbers) to find you on their platforms. Under the GDPR you can object to direct marketing, including related profiling, and the organization must stop. In California, the CCPA gives a right to opt out of sale or **sharing** for cross-context behavioral advertising, and businesses must honor an opt-out preference signal such as **Global Privacy Control**, which some browsers and extensions can send.",
      "**Sensitive categories** (health, religion, sexuality, finances) are restricted in many ad policies and laws, but inference can still approximate them. My Ad Center lets you limit some sensitive ad topics.",
      {tip:"After turning off personalization, ads based on what you’re viewing (contextual) will continue. That’s expected, and generally less privacy-invasive."},
      "For accounts shared by a family (a smart TV, a shared tablet), check ad and history settings on the device itself as well as on each person’s account.",
      "Resetting rather than deleting an ID is a weaker step, since a new ID can be relinked through sign-ins."
     ]
    },
    related:["tracking-data-brokers","privacy-settings","digital-footprint"],
    sources:[{t:"My Ad Center Help: Customize your ads experience", url:"https://support.google.com/My-Ad-Center-Help/answer/12155451?hl=en"},{t:"Apple Support: Control personalized ads on the App Store, Apple News and Stocks", url:"https://support.apple.com/en-gb/105131"},{t:"Microsoft Support: General privacy settings in Windows", url:"https://support.microsoft.com/windows/7c7f6a09-cebd-5589-c376-7f505e5bf65a"}], checked:"2026-11"},

   {id:"privacy-settings", title:"Privacy checkups in your main accounts", aka:["Privacy Checkup","Safety Check","privacy dashboard","Accounts Center","App Privacy Report"], tags:["privacy","settings","accounts"],
    summary:"Where to find the guided privacy reviews in Google, Apple, Microsoft and Meta accounts, and what to look at.",
    levels:{
     starter:[
      "Big accounts hold the most data about you, and each has a guided review: a **privacy checkup**. Think of it as a once-a-year walk through the house checking which doors are locked.",
      {list:[
        "**Google:** Privacy Checkup, from myaccount.google.com → Data & privacy.",
        "**Apple:** Safety Check on iPhone (Settings → Privacy & Security), and App Privacy Report in the same menu.",
        "**Microsoft:** the privacy dashboard at account.microsoft.com/privacy.",
        "**Meta:** Privacy Checkup in Facebook’s Settings & privacy, and Accounts Center for settings across Facebook and Instagram."
      ]},
      "In each, look at: what activity is saved, who can see your profile and posts, which apps are connected, and ad settings. Start with your main email account.",
      {key:"Twenty minutes in the right places beats hours of worrying."}
     ],
     builder:[
      {h:"Google"},
      "Privacy Checkup walks through activity controls (such as Web & App Activity and YouTube History), auto-delete options, what others can see on your profile, and ad personalization in My Ad Center. Pausing a history type stops new saving; deleting removes past items.",
      {h:"Apple"},
      "**Safety Check** (iOS 16 or later, with two-factor authentication on the Apple Account) has **Manage Sharing & Access**, to review people and apps one at a time, and **Emergency Reset**, which immediately stops sharing with all people and apps. **App Privacy Report** shows how often apps accessed location, photos, camera, microphone and contacts. **privacy.apple.com** lets you get a copy of your data.",
      {h:"Microsoft"},
      "The privacy dashboard shows browsing (Edge), search (Bing), location, and app and service activity linked to your Microsoft account; you can clear each. Ad settings are linked from the same page.",
      {h:"Meta"},
      "Facebook’s Privacy Checkup covers who can see what you share, account security, how people can find you, and data settings for apps you logged into with Facebook. Accounts Center holds settings shared across Meta apps, including ad preferences and downloading your information.",
      {tip:"Menus change. If a path doesn’t match, search the provider’s help pages for “privacy checkup”."},
      "A good rhythm: a full review once or twice a year, and a quick look after any new phone, new app with broad access, or change in who you live with."
     ],
     pro:[
      "Order of priority for a privacy review: (1) main email and identity accounts (Google, Apple, Microsoft), since they connect to everything; (2) accounts with location or photos; (3) social media visibility; (4) connected third-party apps and “Sign in with” grants, which can keep reading data long after you stopped using them; (5) ad settings.",
      "**Connected apps** deserve special attention: an app granted access to your contacts, calendar, email or drive via OAuth keeps that access until revoked. Each provider lists these under security or connected apps.",
      "**Auto-delete** reduces retention without losing convenience entirely. Shorter periods reduce what a breach or a person with access to your account could see, at the cost of less personalization.",
      "After stopping all sharing, Emergency Reset walks you through reviewing the devices signed in to your Apple Account, the phone numbers used to verify you, your Apple Account password and your emergency contacts. Apple designed it for people whose safety is at risk from someone with past access. If you’re in that position, consider the safety impact of changes being noticed, and contact a specialist support service.",
      "For families, review child accounts too: Google Family Link, Apple Family Sharing and Screen Time, and Microsoft Family Safety each include privacy-related controls.",
      "Keep a short private note of what you changed and when, so you can undo something that broke a feature you need."
     ]
    },
    related:["ad-personalisation","location-privacy","digital-footprint","app-permissions"],
    sources:[{t:"Google Account Help: Take a Privacy Checkup", url:"https://support.google.com/accounts/answer/12629483"},{t:"Apple Personal Safety User Guide: How Safety Check works", url:"https://support.apple.com/guide/personal-safety/how-safety-check-works-ips2aad835e1/web"},{t:"Microsoft Support: View your data on the privacy dashboard", url:"https://support.microsoft.com/windows/03d3e27f-1981-5ff4-ba1c-d6b1031ae433"}], checked:"2026-11"},

   {id:"location-privacy", title:"Location services and photo location data", aka:["location services","GPS","geotag","EXIF","photo metadata"], tags:["privacy","phones","photos"],
    summary:"How devices work out where you are, how to limit which apps know, and how to remove location from photos you share.",
    levels:{
     starter:[
      "Your phone works out where you are using GPS satellites, nearby Wi-Fi and cell towers. That’s **location services**. Apps you allow can then use it.",
      "Location is the most revealing data: it shows where you live, work, worship and sleep. Three habits protect it:",
      {list:[
        "Give apps location **only while using** them, and **approximate** where possible.",
        "Check **who** can see your location in find-my and family sharing features.",
        "Share photos **without location**: most cameras save GPS coordinates inside each photo (a **geotag**), which travel with the file."
      ]},
      "On iPhone, tap **Options** in the Share sheet and turn off **Location** before sending. On Android, check your camera app’s location setting, and in Google Photos turn off **Share photo locations** for shared albums and links.",
      {key:"Look at the background too: a street sign or house number can reveal as much as GPS."}
     ],
     builder:[
      {table:[
        ["Device","Location settings"],
        ["iPhone","Settings → Privacy & Security → Location Services: per app While Using / Never; Precise Location on/off; System Services for system history"],
        ["Android","Settings → Location → App location permissions: Allow only while using / Don’t allow; Use precise location (names vary)"],
        ["Windows 11","Settings → Privacy & security → Location"],
        ["Mac","System Settings → Privacy & Security → Location Services"],
        ["ChromeOS","Settings → Privacy and security → Privacy controls → Location access (varies)"]
      ]},
      {h:"Photos"},
      "Photo files carry **EXIF metadata**: date, time, camera model and often GPS. To stop saving location on iPhone: **Settings → Privacy & Security → Location Services → Camera → Never**. To remove it from an existing iPhone photo: open it, tap More (…), **Adjust Info → Adjust Location → No Location**. On a Mac in Photos: **Image → Location → Hide Location**. On Windows: right-click → **Properties → Details → Remove Properties and Personal Information**.",
      "Google Photos can’t remove the location your camera saved inside the file, but you can turn off **Share photo locations** for shared albums and conversations. Photos downloaded and sent outside Google Photos keep their original location.",
      "Family and friends’ location sharing (Find My, Google Maps location sharing, Life360-style apps) is often useful for safety. Review the list every few months and remove anyone who no longer needs to see where you are. Also check smartwatches and fitness apps, which may publish routes."
     ],
     pro:[
      "EXIF GPS tags store latitude, longitude, often altitude and direction. Some large social platforms strip EXIF from public copies, but originals sent by email, cloud links, file transfer or some messengers keep it. Don’t rely on a platform’s behavior; remove location yourself when it matters.",
      "Location can also leak from: Wi-Fi and Bluetooth scanning (used to improve location even when Wi-Fi is “off” on some devices), IP addresses (city-level), mobile networks (the operator always knows which cell tower you use), fitness apps with public route maps, and smart-home devices.",
      "Phones offer **approximate location** permissions (iOS 14+, Android 12+), which give apps only a general area, not an exact spot. Android can auto-reset permissions for unused apps; iPhone’s App Privacy Report shows actual access frequency.",
      {warn:"Unwanted tracking can involve shared accounts (a partner who knows your Apple or Google password), family-sharing features, or item trackers. Apple’s Safety Check, Google’s location-sharing list in Maps, and Android’s and iPhone’s alerts for unknown trackers traveling with you are the starting points. Changing settings can alert the other person; support services can help plan."},
      "For high-risk people, consider a separate account and device for public activity, and turning off location history entirely.",
      "Location data is often collected by software development kits inside apps and sold onward, which is why limiting app access matters more than any single setting."
     ]
    },
    related:["privacy-settings","digital-footprint","app-permissions","online-harassment"],
    sources:[{t:"Apple Personal Safety User Guide: Manage location metadata in Photos", url:"https://support.apple.com/guide/personal-safety/ips0d7a5df82/web"},{t:"Google Photos Help: Understand, find & edit your photos’ locations", url:"https://support.google.com/photos/answer/6153599?hl=en"}], checked:"2026-11"},

   {id:"private-browsing", title:"Private browsing (Incognito, InPrivate)", aka:["Incognito","InPrivate","private window"], tags:["privacy","web","browsers"],
    summary:"What private browsing modes actually hide, from whom, and when they’re useful.",
    levels:{
     starter:[
      "Every major browser has a private mode: **Incognito** (Chrome), **InPrivate** (Edge), **Private Window** (Firefox, Safari).",
      "Private browsing hides your activity from **other people using the same device**. When you close the window, the browser forgets the history, cookies and site data from that session, and you start signed out.",
      "It does **not** hide your activity from the websites you visit, your employer’s or school’s network, or your internet provider. If you sign in to an account, that account knows it’s you.",
      {ex:"Chrome/Edge (Windows, ChromeOS): Ctrl + Shift + N\nChrome/Safari (Mac): ⌘ + Shift + N\nFirefox: Ctrl + Shift + P (Mac ⌘ + Shift + P)", label:"Shortcuts", mono:true},
      {key:"Private browsing is about the device, not the internet."},
      "It’s handy on shared computers, but it isn’t a shield against tracking or a substitute for good settings."
     ],
     builder:[
      {table:[
        ["Does","Doesn’t"],
        ["Forget history, cookies and site data from the session","Hide you from websites, including sign-ins"],
        ["Start signed out of your accounts","Hide you from the network owner or internet provider"],
        ["Block third-party cookies by default (Chrome Incognito)","Stop fingerprinting"],
        ["Keep a borrowed or shared computer clean","Delete downloads or bookmarks, which are kept"]
      ]},
      "Google’s help page says Incognito doesn’t make you invisible: organizations that manage your network can see activity, and websites (including Google sites) can observe your activity during the session.",
      "Good uses: signing in on a shared or library computer; buying a surprise gift on a family laptop; checking how search results look without your personal history; testing a website while signed out. For hiding the sites you visit from a local network, a trusted VPN is the relevant tool (see {{public-wifi-https}}).",
      "When you close the private window, close **all** private windows: in most browsers they share one session until the last one closes. Remember to sign out of any accounts first on a shared computer.",
      "Private browsing is also useful for troubleshooting. If a site misbehaves in a normal window but works in a private one, the problem is often a stored cookie, cached file or browser extension (see {{cookies-cache}})."
     ],
     pro:[
      "Private modes use a separate, temporary storage partition: cookies, local storage and cache are held in memory or discarded at session end. Some browsers add extra protections in private mode, such as stricter tracker blocking in Firefox private windows and third-party cookie blocking in Chrome Incognito.",
      "Limits: extensions may run in private mode if allowed; the operating system may still record DNS lookups, downloads and recent files; and websites can sometimes detect that a private mode is in use. Fingerprinting and IP-based identification work as usual.",
      "Private browsing doesn’t defend against malware or keyloggers on the device, so it isn’t a substitute for a trusted computer when handling sensitive accounts.",
      {tip:"On a shared computer, private browsing plus signing out and closing all private windows is the habit. Don’t let the browser save the password."},
      "For persistent separation (for example, work and personal), browser profiles or containers are more useful than private windows, because each keeps its own cookies and sign-ins over time.",
      "Mobile browsers behave similarly: Safari and Chrome on phones can lock private tabs behind Face ID, Touch ID, a fingerprint or the device passcode in recent versions, which helps if someone else picks up your unlocked phone.",
      "Private browsing doesn’t change your IP address; a VPN or a privacy relay service does that, moving trust to its operator."
     ]
    },
    related:["tracking-data-brokers","privacy-settings","public-wifi-https"],
    sources:[{t:"Chrome Help: How Chrome Incognito keeps your browsing private", url:"https://support.google.com/chrome/answer/9845881?hl=en"},{t:"Chrome Help: Browse in Incognito mode", url:"https://support.google.com/chrome/answer/95464"}], checked:"2026-11"},

   {id:"data-protection-laws", title:"Data-protection laws and your rights", aka:["GDPR","UK GDPR","CCPA","LGPD","privacy law","data subject rights"], tags:["privacy","law","rights"],
    summary:"What data-protection laws do, the GDPR’s rights and lawful bases, and examples of laws around the world. General information, not legal advice.",
    levels:{
     starter:[
      "Data-protection laws set rules for organizations that use **personal data**, and give people rights to check and control that use. The EU’s **GDPR** is the best-known example, and it applies to organizations outside the EU that serve or monitor people in the EU.",
      "Key GDPR rights: to be **informed**; to **access** your data; to have it **corrected**; to have it **erased** in some cases; to **restrict** its use; to **data portability**; to **object** (always respected for direct marketing); and protections about **automated decisions**.",
      "Organizations must reply within **one month** (extendable by two more for complex requests), normally free of charge.",
      "Many other places have their own laws, such as the UK GDPR, California’s CCPA, Brazil’s LGPD, India’s DPDP Act, Japan’s APPI, South Africa’s POPIA and Kenya’s Data Protection Act.",
      {key:"This is general information, not legal advice. Your national data-protection authority explains what applies to you."}
     ],
     builder:[
      {h:"Lawful bases"},
      "Under the GDPR every use of personal data needs a lawful basis: consent, contract, legal obligation, vital interests, public task, or legitimate interests. Consent must be freely given, specific, informed and unambiguous, and withdrawing it must be as easy as giving it.",
      {h:"Limits on rights"},
      "Erasure isn’t absolute: data needed for legal obligations, legal claims, public health, research or freedom of expression can be kept. Objections to most processing are balanced against the organization’s reasons; objections to direct marketing must be followed.",
      {h:"If an organization won’t comply"},
      "It must give reasons and tell you about your right to complain. You can complain to your national Data Protection Authority, go to court, or have a qualifying non-profit act for you. The European Commission notes the authority should update you within three months.",
      {table:[
        ["Place","Example law"],
        ["UK","UK GDPR + Data Protection Act 2018 (amended by the Data (Use and Access) Act 2025)"],
        ["California, US","CCPA: know, delete, correct, opt out of sale/sharing, limit sensitive data, equal treatment"],
        ["Brazil","LGPD"],
        ["India","Digital Personal Data Protection Act 2023 (phased in)"],
        ["Canada","PIPEDA plus provincial laws"]
      ]},
      "Data protection authorities also publish clear guides for the public, often with template letters. Searching for your country’s authority is a good starting point."
     ],
     pro:[
      "Scope: the GDPR applies to processing by organizations established in the EU, and to non-EU organizations offering goods or services to, or monitoring the behavior of, people in the EU (Article 3). The **ePrivacy Directive** separately requires consent for storing or reading information on a device, such as most non-essential cookies, which is why cookie banners appear.",
      "Principles (Article 5): lawfulness, fairness and transparency; purpose limitation; data minimization; accuracy; storage limitation; integrity and confidentiality; accountability. Special categories (health, religion, sexual orientation, biometrics and others) need extra conditions.",
      "Rights articles: 13–14 information, 15 access, 16 rectification, 17 erasure, 18 restriction, 20 portability, 21 objection, 22 automated decision-making. Article 12 sets the one-month deadline and the two-month extension, and allows a fee or refusal only for manifestly unfounded or excessive requests.",
      "In the US, sector laws (health, children’s data, credit reports) exist alongside a growing set of state comprehensive privacy laws modeled partly on the CCPA. California also requires businesses to honor opt-out preference signals and runs the DROP platform for data-broker deletion requests.",
      {tip:"Laws change. In November 2025 the European Commission proposed “digital omnibus” amendments touching the GDPR and cookie rules; in late 2026 they were still being negotiated and were not yet law. The UK was implementing its 2025 Act. Check your regulator’s website for the current position."}
     ]
    },
    related:["data-access-request","privacy-policies","digital-footprint","ad-personalisation"],
    read:[{book:"ics", where:"Background reading: Section 14.3 “Governing the Use of Cyber Resources” (the parts on using data responsibly)"}],
    sources:[{t:"European Commission: Information for individuals (your rights)", url:"https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en"},{t:"GDPR Chapter III, Rights of the data subject (legislation.gov.uk copy)", url:"https://www.legislation.gov.uk/eur/2016/679/chapter/III/adopted/data.html"},{t:"California Privacy Protection Agency: Rights under the CCPA", url:"https://privacy.ca.gov/california-privacy-rights/rights-under-the-california-consumer-privacy-act/"}], checked:"2026-11"},

   {id:"privacy-policies", title:"Reading a privacy policy quickly", aka:["privacy notice","privacy statement","terms"], tags:["privacy","skills"],
    summary:"Six questions and a handful of search words that let you get the useful parts of a privacy policy in five minutes.",
    levels:{
     starter:[
      "A **privacy policy** (or privacy notice) is where an organization explains what personal data it collects, why, who gets it and how you can use your rights. You don’t need to read every word. Look for answers to six questions:",
      {ol:[
        "Who is responsible, and how do I contact them?",
        "What do they collect, and from where?",
        "Why do they use it?",
        "Who else gets it? Do they sell or share it?",
        "How long do they keep it?",
        "How do I download, delete or opt out?"
      ]},
      "Use Find (Ctrl + F, Mac ⌘ + F, or Find in page on a phone) for: **sell**, **share**, **partners**, **advertising**, **retain**, **delete**.",
      {key:"Five minutes with the right questions tells you most of what matters."},
      "If a policy is impossible to understand, that tells you something too."
     ],
     builder:[
      {table:[
        ["Phrase","What to check"],
        ["“Trusted partners”","Is there a list? Are they advertisers or data brokers?"],
        ["“As long as necessary”","Is there a table of retention periods?"],
        ["“Legitimate interests”","Which uses rely on it? You can usually object."],
        ["“Sell” or “share for cross-context advertising”","Is there an opt-out link (often “Do Not Sell or Share”)?"],
        ["“Transfers outside your country”","What safeguards are used?"]
      ]},
      "Good signs: plain language, a named contact or Data Protection Officer, specific retention periods, clear links to download and delete tools, and separate choices for marketing.",
      "Warning signs: “by using this service you consent to everything”, vague retention, no contact, and selling data with no opt-out. Under the GDPR, simply using a service isn’t valid consent for things like marketing.",
      "App-store summaries (App Privacy, Data safety) are a quick preview, but they’re written by the developer; the policy is the more complete statement.",
      "A worked approach for a new app: read the app-store label, open the policy, search for the six keywords, and check whether account deletion is offered inside the app. If the answers worry you, look for an alternative app with a clearer approach before you hand over data.",
      "For children’s apps, also look for a section on children’s data: many laws set special rules, including parental consent below certain ages."
     ],
     pro:[
      "GDPR Articles 13 and 14 list what a privacy notice must contain: controller identity and contact, DPO contact, purposes and lawful bases, legitimate interests relied on, recipients, international transfers and safeguards, retention periods or criteria, the rights available, the right to withdraw consent, the right to complain to a regulator, whether providing data is required, and any automated decision-making with meaningful information about the logic.",
      "Layered notices (a short summary linking to detail) and just-in-time notices (explanations at the moment of collection) are encouraged by regulators. A policy that buries key uses in long text may fall short of the transparency principle.",
      "Policies change. Many services notify you of changes by email or banner; the old version is often archived. Comparing versions can reveal new data uses, such as using content to train AI models.",
      {tip:"For a quick comparison of several apps, look at the same three things in each: whether data is sold or shared for advertising, retention, and how to delete your account."},
      "A privacy policy is a statement of practice, not proof. Regulators enforce against policies that misdescribe practices, so inaccurate statements carry legal risk for the company.",
      "Cookie notices are separate from privacy policies but linked: the cookie policy lists cookies and trackers by purpose and duration, which shows how much third-party tracking a site uses."
     ]
    },
    related:["data-protection-laws","data-access-request","ad-personalisation"],
    read:[{book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Ensuring Privacy”"}],
    sources:[{t:"European Commission: Information for individuals (right to be informed)", url:"https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en"},{t:"GDPR Chapter III, Rights of the data subject (legislation.gov.uk copy)", url:"https://www.legislation.gov.uk/eur/2016/679/chapter/III/adopted/data.html"}], checked:"2026-11"},

   {id:"data-access-request", title:"Making a data access request", aka:["subject access request","SAR","DSAR","right of access","download your data"], tags:["privacy","rights","skills"],
    summary:"How to get a copy of the personal data an organization holds about you, by self-service download or by writing a request.",
    levels:{
     starter:[
      "Under the GDPR and many similar laws, you can ask an organization for a **copy of your personal data** and information about how it’s used. This is often called a **subject access request** (SAR).",
      "Try self-service first: **Google Takeout** (takeout.google.com), **privacy.apple.com**, **Download your information** (or **Export your information**) in Meta’s Accounts Center, and Microsoft’s **privacy dashboard**.",
      "Otherwise, write a short email or use the organization’s web form. No special words or reason are needed. Ask for your data, the purposes, who it’s shared with, how long it’s kept and where it came from.",
      "Under the GDPR, they must reply within **one month** (up to three months in total if complex), and the first copy is free.",
      {key:"Never pay a third party to use your own rights, and only send ID through the organization’s official channel if they ask."}
     ],
     builder:[
      {ol:[
        "Find the privacy contact or Data Protection Officer in the privacy policy.",
        "Send a short request; keep a copy and note the date.",
        "Provide identity proof only if asked, and only as much as needed.",
        "Expect a reply within one month, or a notice of extension with reasons.",
        "Check the response is complete: data, purposes, recipients, retention, source.",
        "If ignored or refused without good reason, complain to your data protection authority."
      ]},
      {ex:"Subject: Data access request\nI am making a request under Article 15 of the GDPR for a copy of the personal data you hold about me, the purposes, the recipients, the retention period and the source.\nAccount email: (your email)\nThank you.", label:"Short template", mono:true},
      "Self-service downloads may not include everything, such as inferred interests, internal notes or a list of companies data was shared with. A written request can ask for those.",
      "Keep it polite and short. You don’t need to say why you want the data, and an organization shouldn’t ask for your reasons before answering.",
      "If you only want certain data (for example, call recordings from a particular month), saying so can speed things up. Keep the reply somewhere safe: it may contain sensitive information.",
      "If you’re helping an older relative or someone with a disability, many organizations accept requests made on someone’s behalf with their written permission."
     ],
     pro:[
      "Article 15 covers: confirmation of processing; a copy of the data; purposes; categories; recipients (especially in third countries); retention period or criteria; the existence of other rights; the right to complain; the source if not collected from you; and the existence of automated decision-making with meaningful information about the logic.",
      "Controllers may extend by two months for complex or numerous requests, must tell you within the first month, and may charge a reasonable fee or refuse only for manifestly unfounded or excessive requests, which they must justify. They may ask for information needed to confirm identity, which can pause the clock in some regimes.",
      "Other laws differ: California’s CCPA has a **right to know** with its own deadlines and verification rules; the UK’s regime has been adjusted by the Data (Use and Access) Act 2025; other countries set their own timelines. Check the regulator’s guidance where you live.",
      {tip:"Access requests are useful in disputes (employment, insurance, a closed account), but stay factual and keep records. For legal disputes, seek advice."},
      "Responses arrive in many formats (JSON, CSV, HTML, PDF). Portability (Article 20) is narrower: data you provided, processed by consent or contract, by automated means, in a structured, commonly used, machine-readable format."
     ]
    },
    related:["data-protection-laws","privacy-policies","privacy-settings"],
    sources:[{t:"European Commission: Information for individuals (exercising your rights)", url:"https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en"},{t:"GDPR Chapter III, Rights of the data subject (legislation.gov.uk copy)", url:"https://www.legislation.gov.uk/eur/2016/679/chapter/III/adopted/data.html"}], checked:"2026-11"},

   {id:"copyright-basics", title:"Copyright basics, fair use and the public domain", aka:["copyright","fair use","fair dealing","public domain","©"], tags:["copyright","law"],
    summary:"How copyright arises automatically, how long it lasts, the country-specific exceptions, and how works enter the public domain. General information, not legal advice.",
    levels:{
     starter:[
      "**Copyright** gives the creator of an original work rights to copy, share, adapt and perform it. Others need permission, unless an exception applies.",
      {list:[
        "It’s **automatic**: no registration, fee or © symbol needed.",
        "It protects **expression**, not ideas or facts.",
        "It lasts a long time: at least the author’s life plus 50 years under the Berne Convention, and life plus 70 years in many countries.",
        "It **varies by country**."
      ]},
      "**Exceptions** let you use parts of works without permission in some situations: **fair use** in the United States, **fair dealing** in the UK, Canada, Australia, India and others, and listed exceptions elsewhere.",
      "The **public domain** holds works anyone can use: those whose copyright has expired, those whose creators waived rights (CC0), and some never protected.",
      {key:"Online and free to view isn’t free to reuse. Credit is good manners, not permission."}
     ],
     builder:[
      {h:"Fair use (US)"},
      "Courts weigh four factors: purpose and character of the use (including whether commercial or non-profit educational, and whether it’s transformative); nature of the work; amount and substantiality used; and effect on the market. The US Copyright Office says there is no formula and each case is decided on its facts.",
      {h:"Fair dealing (UK and others)"},
      "Allowed only for listed purposes, such as research and private study, criticism, review and quotation, news reporting, parody, caricature and pastiche, or illustration for teaching, and only if the dealing is fair. Usually requires sufficient acknowledgment.",
      {h:"How long"},
      "The UK government notes that in most countries copyright lasts at least life plus 50 years for most written, dramatic and artistic works, and at least 25 years for photographs. Many countries go further. Because terms differ, a work can be public domain in one country but not another.",
      {warn:"Common traps: “I credited it”, “it’s under 30 seconds”, “it’s non-profit”, “there was no © symbol”, “I changed it a bit”. None of these alone makes a use lawful."},
      "Ideas, facts, short phrases and names generally aren’t protected by copyright, though names and logos may be trademarks, which is a different area of law.",
      "When in doubt, ask: many creators are happy to grant permission if you explain the use and offer credit."
     ],
     pro:[
      "Berne Convention principles: national treatment (foreign works protected as domestic ones), automatic protection without formalities, and independence of protection from the country of origin. Minimum terms: life + 50 years generally; 50 years for anonymous works and cinematographic works; 25 years for photographic works and applied art.",
      "Ownership: employers often own works made by employees in the course of employment; commissioned work depends on contract and country. **Moral rights** (to be named and to object to derogatory treatment) exist in many countries and can survive a sale of the copyright.",
      "Related rights protect performances, sound recordings and broadcasts separately from the underlying work. A public-domain composition can still be in a protected recording.",
      "Public domain subtleties: US federal government works have no US copyright, but may be protected abroad; faithful photographs of public-domain 2D artworks are treated differently in different countries; and databases can have their own protection in the EU.",
      {tip:"For anything with real stakes (a book, an ad, a product), get permission or professional advice. For everyday learning projects, prefer CC0, CC BY or public-domain material and credit it."},
      "Platforms run automated systems that match uploads against rights holders’ files and may block or monetize matches regardless of whether an exception applies; disputes go through each platform’s process."
     ]
    },
    related:["creative-commons","attribution-tasl"],
    sources:[{t:"WIPO: Summary of the Berne Convention", url:"https://www.wipo.int/en/web/treaties/ip/berne/summary_berne"},{t:"U.S. Copyright Office: Fair Use Index", url:"https://www.copyright.gov/fair-use/"},{t:"GOV.UK: How copyright protects your work (ownership and duration)", url:"https://www.gov.uk/copyright/ownership-and-duration"}], checked:"2026-11"},

   {id:"creative-commons", title:"Creative Commons licenses and CC0", aka:["CC BY","CC BY-SA","CC BY-NC","CC BY-ND","CC0","open license"], tags:["copyright","open"],
    summary:"The four license elements, the six Creative Commons licenses, CC0, and what each lets you do.",
    levels:{
     starter:[
      "**Creative Commons** licenses are standard permissions creators attach to their work in advance, so you can reuse it without asking, as long as you follow the conditions.",
      {table:[
        ["Element","Meaning"],
        ["BY","Credit the creator (every CC license)"],
        ["SA","Share adaptations under the same terms"],
        ["NC","Non-commercial use only"],
        ["ND","No adaptations shared; unchanged copies only"]
      ]},
      "The six licenses, from most to least permissive: **CC BY**, **CC BY-SA**, **CC BY-ND**, **CC BY-NC**, **CC BY-NC-SA**, **CC BY-NC-ND**. **CC0** is a separate tool that waives rights altogether, putting the work as close to the public domain as the law allows.",
      {key:"Always check the license on the work itself, then follow its conditions."},
      "Every license includes BY, so crediting the creator is always required except under CC0."
     ],
     builder:[
      "Creative Commons defines **non-commercial** as “not primarily intended for or directed toward commercial advantage or monetary compensation.” An ad for a business is commercial; a free community event usually isn’t; gray areas exist.",
      {table:[
        ["License","Commercial use?","Share adaptations?"],
        ["CC BY","Yes","Yes"],
        ["CC BY-SA","Yes","Yes, under same or compatible license"],
        ["CC BY-ND","Yes","No"],
        ["CC BY-NC","No","Yes"],
        ["CC BY-NC-SA","No","Yes, under same or compatible license"],
        ["CC BY-NC-ND","No","No"]
      ]},
      "Key points: the current version is 4.0; licenses are non-revocable for people who already received the work under them; they don’t limit exceptions such as fair use or fair dealing; and they cover only the rights the licensor holds. A photo of a person or a trademark may need separate permissions.",
      "**CC0** works in layers: a waiver of rights; where a waiver isn’t legally effective, a fallback license; and a promise not to assert rights. The separate **Public Domain Mark** labels works already free of known copyright.",
      "Licenses are attached to individual works, often with a badge (such as “CC BY 4.0”) linking to a short summary called the license deed and the full legal code. If you can’t find a license on the work’s own page, assume normal copyright applies."
     ],
     pro:[
      "Version 4.0 (2013) is international: no country “ports” are needed, it covers sui generis database rights, automatically restores your rights if you fix a violation within 30 days of discovering it, and makes title optional in attribution. Older 2.0, 2.5 and 3.0 licenses are still in use on many works; their attribution rules differ slightly.",
      "**ShareAlike compatibility:** CC BY-SA 4.0 adaptations can be licensed under later BY-SA versions and certain approved compatible licenses. Combining BY-SA and BY-NC-SA material in one adaptation is generally not possible, because their conditions conflict.",
      "**ND nuance:** under 4.0, you may make adaptations for private use, but may not share them. Format shifting (e.g., PDF to print) isn’t an adaptation.",
      "Licenses apply to **copyright and similar rights**, not to privacy, publicity or trademark rights, so a CC BY photo of an identifiable person doesn’t automatically clear use in an ad.",
      {tip:"When choosing a license for your own work, consider what you want: CC BY maximizes reuse; SA keeps adaptations open; NC and ND restrict reuse and can block inclusion in projects such as Wikipedia, which needs free licenses."},
      "A licensor can offer the same work under several licenses, or sell separate permission for uses a CC license doesn’t cover (for example, commercial use of NC material)."
     ]
    },
    related:["attribution-tasl","copyright-basics"],
    sources:[{t:"Creative Commons: About CC Licenses", url:"https://creativecommons.org/share-your-work/cclicenses/"},{t:"Creative Commons: CC0 (No Rights Reserved)", url:"https://creativecommons.org/publicdomain/zero/"},{t:"Creative Commons Wiki: CC0", url:"https://wiki.creativecommons.org/wiki/CC0"}], checked:"2026-11"},

   {id:"attribution-tasl", title:"Giving attribution: TASL", aka:["attribution","credit","TASL","how to credit an image"], tags:["copyright","open","skills"],
    summary:"How to credit openly licensed work properly: title, author, source and license, plus what to do if you changed it.",
    levels:{
     starter:[
      "Every Creative Commons license requires **attribution**: giving credit. Creative Commons recommends four parts, remembered as **TASL**:",
      {list:[
        "**Title** of the work",
        "**Author**, named the way they ask",
        "**Source**: a link to the work’s own page",
        "**License**: its exact name and version, linked"
      ]},
      {ex:"“Creative Commons 10th Birthday Celebration San Francisco” by Timothy Vollmer is licensed under CC BY 4.0", label:"Ideal (with links on the title and license)"},
      "“Photo: Creative Commons” is wrong: Creative Commons is an organization, not a license, and there’s no title, author or source.",
      {key:"T-A-S-L. If you changed it, say so."},
      "If you changed the work, add what you did, such as “cropped” or “adapted”. Put the credit near the work or in a credits list, so readers can find the original."
     ],
     builder:[
      {table:[
        ["Situation","How to attribute"],
        ["Used unchanged","“Title” by Author is licensed under CC BY 4.0"],
        ["Cropped or resized","Add: “cropped from original”"],
        ["Adapted (new text, combined, translated)","“This [work] is adapted from ‘Title’ by Author, used under CC BY 4.0. [Your work] is licensed under …”"],
        ["Offline (print, slides)","Write out the source and license addresses, or put credits on a final slide"],
        ["CC0 or public domain","Not legally required, but credit the creator and source if you can"]
      ]},
      "Place the credit near the work or in a clear credits section. For videos, use the description or end credits. Keep a working list of TASL details as you collect images; it’s far easier than reconstructing them later.",
      "The source is the work’s own page, not the search engine where you found it.",
      "Example for a slide deck: on the final slide, list each image as “Slide 3: ‘Harbor at dawn’ by Mei Lin, from the photo’s page address, CC BY 4.0.”",
      "Example for a cropped image: “‘Harbor at dawn’ by Mei Lin, cropped from original, is licensed under CC BY 4.0.”",
      "For printed work, a short web address or the words “licensed under CC BY 4.0” with the license’s web address is enough to let readers find both."
     ],
     pro:[
      "Under 4.0, attribution must include: the creator and any others designated, a copyright notice if supplied, a notice referring to the license and the disclaimer, a URI or hyperlink to the material where reasonably practicable, and an indication of whether you modified it. It may be satisfied “in any reasonable manner based on the medium, means, and context.” Title is optional in 4.0; earlier versions ask for it when the licensor supplied one.",
      "If the licensor asks you to remove attribution, 4.0 requires you to do so to the extent reasonably practicable. Attribution must not imply endorsement by the creator.",
      "**Collections** (a slide deck with many images) should credit each item; a credits slide listing TASL per image is acceptable. **Adaptations** of SA material must carry the SA license; adaptations of BY material can use any license for your contribution, but the original’s attribution stays.",
      {tip:"For open textbooks, OpenStax and similar publishers often provide a ready-made attribution statement on the book’s page or in its preface. Use it as written."},
      "Get the license version right (CC BY 2.0 vs 4.0), since conditions differ; copy it from the work’s page rather than from memory.",
      "Under 4.0 you may also satisfy attribution by linking to a page that contains the required information."
     ]
    },
    related:["creative-commons","copyright-basics"],
    sources:[{t:"Creative Commons Wiki: Recommended practices for attribution", url:"https://wiki.creativecommons.org/Best_practices_for_attribution"},{t:"OpenStax Help: Licensing information of OpenStax textbooks", url:"https://help.openstax.org/s/article/Licensing-information-of-OpenStax-textbooks"}], checked:"2026-11"},

   {id:"digital-wellbeing", title:"Screen-time and focus tools", aka:["Digital Wellbeing","Screen Time","Focus","Bedtime mode","Family Safety","Family Link"], tags:["wellbeing","settings"],
    summary:"Built-in tools on Android, Apple devices, Windows and ChromeOS for seeing and shaping how you use your devices, used without guilt.",
    levels:{
     starter:[
      "Every major system has tools to see how you use your device and to add gentle limits:",
      {list:[
        "**Android:** Digital Wellbeing: screen time per app, App timers, Bedtime mode, Focus mode.",
        "**iPhone, iPad, Mac:** Screen Time: weekly reports, limits for apps, scheduled time away.",
        "**Windows 11:** Focus sessions and Do not disturb; Microsoft Family Safety for families.",
        "**ChromeOS:** Focus (a timer with Do Not Disturb); Google Family Link for children."
      ]},
      "A better question than “how many hours?” is “did that time leave me better or worse off?”. A video call with family and late-night scrolling aren’t the same.",
      {key:"Use the tools as nudges you chose, not as punishments."},
      "The tools work best when you choose one small change, such as an app timer or turning off one app’s notifications."
     ],
     builder:[
      {table:[
        ["Device","Where","Highlights"],
        ["Android","Settings → Digital Wellbeing (often “Digital Wellbeing & parental controls”)","Usage overview (screen time, times opened, notifications), App timers that reset at midnight, Bedtime mode (grayscale, silence), Focus mode with schedules and breaks"],
        ["iPhone/iPad","Settings → Screen Time","Reports, limits, schedules, Always Allowed; names vary by version (many versions call them App Limits and Downtime; iOS 27 added Screen Time Schedules and Time Allowances for children’s accounts)"],
        ["Mac","System Settings → Screen Time","App & Website Activity, limits, schedules"],
        ["Windows 11","Settings → System → Focus; Notifications","Focus timer that silences notifications; Family Safety at account.microsoft.com/family"],
        ["ChromeOS","Select the time → Focus","Timer plus Do Not Disturb; Family Link for child accounts"]
      ]},
      "Changes many people find useful: switch off non-essential notifications; turn off autoplay; move tempting apps off the home screen; set an app timer for the one app that most often leaves you feeling worse; protect sleep with Bedtime or scheduled downtime.",
      "For families, the same tools can set limits on children’s devices. Talking together about why the limits exist often helps more than limits alone.",
      "If a limit keeps being ignored, that’s information: maybe the app is meeting a real need (connection, rest) that could be met another way, or the limit is set too tight.",
      "Reports are estimates: background audio and screens left on can inflate totals."
     ],
     pro:[
      "App timers and limits are deliberately soft: you can usually ignore or extend them. That’s a feature for adults, since the goal is a pause for a decision, not a lock. For children, parent-managed versions (Family Link, Apple Family Sharing and Screen Time, Microsoft Family Safety) add PINs and approvals.",
      "Data from screen-time reports stays on the device or within the platform account, but think about shared family accounts: reports can reveal what someone used and when.",
      "Notification channels on Android and notification summaries on iPhone let you keep important alerts while batching others. Focus or Do Not Disturb modes can allow named people through.",
      {tip:"Grayscale display is available in Android Bedtime mode and in iPhone accessibility settings (color filters). Many people find it reduces the pull of feeds."},
      "Version differences are large: Apple added new Screen Time features for children’s accounts in iOS 27, and Android makers (Samsung, Xiaomi and others) ship their own variants. Describe the goal (limit an app, schedule quiet time), then find that version’s menu.",
      "Focus modes on Apple devices and Android can automatically switch on by time, place or app, and can filter which notifications break through.",
      "Wellbeing data is personal too: think about who else uses a shared device or family account before turning on detailed reporting."
     ]
    },
    related:["attention-design","privacy-settings"],
    sources:[{t:"Android Help: Manage how you spend time on your Android phone with Digital Wellbeing", url:"https://support.google.com/android/answer/9346420?hl=en"},{t:"Chromebook Help: Enable Focus mode", url:"https://support.google.com/chromebook/answer/15642977?hl=en"},{t:"Microsoft Support: Set up Microsoft Family Safety", url:"https://support.microsoft.com/en-au/family-safety/set-up-microsoft-family-safety"}], checked:"2026-11"},

   {id:"attention-design", title:"Attention design and dark patterns", aka:["dark patterns","deceptive design","infinite scroll","autoplay","doomscrolling","confirmshaming"], tags:["wellbeing","design","consumer"],
    summary:"How apps are designed to hold attention, the tricks known as dark patterns, and the laws starting to restrict them.",
    levels:{
     starter:[
      "Many free apps earn money from advertising, so they’re designed to keep you looking. Common techniques: **infinite scroll** (no end to the page), **autoplay** (the next video starts by itself), **notifications and badges** (pulling you back), and unpredictable rewards like new likes.",
      "A **dark pattern** goes further: a design that tricks or pressures you into choices you wouldn’t otherwise make. Examples: canceling is much harder than signing up; a guilt-trip button (“No thanks, I don’t like saving money”); pre-checked boxes; fees revealed at the last step; fake countdown timers.",
      {key:"If a screen makes you feel rushed, guilty or confused, slow down. That feeling is often the design working."},
      "These designs work on everyone; noticing them is a skill, not a sign of weakness."
     ],
     builder:[
      "The US FTC’s 2022 staff report, *Bringing Dark Patterns to Light*, describes dark patterns as design practices that trick or manipulate users into choices they would not otherwise have made. It groups them as designs that:",
      {list:[
        "induce false beliefs (fake urgency, disguised ads);",
        "hide or delay material information (drip pricing, buried limits);",
        "lead to unauthorized charges (hard-to-cancel subscriptions, children’s in-app purchases);",
        "obscure or subvert privacy choices (confusing or pre-set privacy options)."
      ]},
      "It also lists **autoplay** and **nagging** (repeated requests with “Not now” instead of “No”).",
      "In the EU, Article 25 of the **Digital Services Act** bans online platforms from interfaces that deceive or manipulate users, naming practices such as giving more prominence to certain choices, repeatedly asking for a choice already made, and making canceling harder than subscribing.",
      {tip:"Screenshots of a dark pattern (with the date) help if you complain to the company, a consumer body or a regulator."},
      "Practical counter-moves: turn off autoplay where the app allows it, switch off non-essential notifications, decide before you open an app what you came for, and pause when a screen makes you feel rushed or guilty. When canceling a subscription, look for the account or billing page on the website as well as in the app."
     ],
     pro:[
      "Attention design draws on behavioral research: variable rewards, loss aversion (streaks), social proof (counts of likes and viewers), defaults and friction. Defaults are powerful because many people never change them, which is why regulators focus on default privacy settings and the relative ease of “accept” versus “reject”.",
      "Taxonomies of deceptive design include sneaking (hidden costs, sneak into cart), urgency, misdirection (visual interference, trick questions), social proof, scarcity, obstruction (roach motel, hard cancellation), forced action (forced registration, privacy zuckering) and nagging.",
      "Regulation is spreading across consumer protection (unfair practices), data protection (consent must be freely given; withdrawing as easy as giving), platform regulation (DSA Article 25) and subscription rules in several jurisdictions.",
      "For individuals, the most practical counters are changes to your setup: turn off autoplay and non-essential notifications, add timers or grayscale, and keep payment details out of apps where impulse purchases are designed in.",
      {tip:"Designers can choose ethical alternatives: clear stopping points, equal-weight choices, honest scarcity, and cancellation as easy as sign-up."},
      "Measurement matters: A/B testing lets companies compare designs on millions of users and keep whichever increases engagement or revenue, which is how manipulative patterns can spread without anyone deciding to manipulate.",
      "For children, many regulators now treat engagement-maximizing features as a specific risk, and some laws set design codes for services likely to be used by children."
     ]
    },
    related:["digital-wellbeing","privacy-policies"],
    sources:[{t:"FTC Staff Report: Bringing Dark Patterns to Light (2022)", url:"https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf"},{t:"Android Help: Digital Wellbeing (autoplay alternatives: timers, Focus, Bedtime)", url:"https://support.google.com/android/answer/9346420?hl=en"}], checked:"2026-11"},

   {id:"online-harassment", title:"Online harassment, cyberbullying and doxxing", aka:["cyberbullying","doxxing","doxing","trolling","block","report"], tags:["safety","wellbeing"],
    summary:"What harassment, cyberbullying and doxxing are, and the steps official guidance recommends: safety, evidence, block, report, support.",
    levels:{
     starter:[
      "**Online harassment** is unwanted contact meant to intimidate, threaten or upset. **Cyberbullying** is bullying through phones, messages, games or social media. **Doxxing** is gathering someone’s personal information and publishing it to harm them.",
      "It is never the target’s fault. Steps that official guidance agrees on:",
      {ol:[
        "If you’re in danger, contact your local emergency number.",
        "Don’t reply, retaliate or forward the messages.",
        "Document: screenshots showing content, account name and date; links.",
        "Block, mute or restrict, after saving evidence.",
        "Report to the platform; to police if there are threats or stalking.",
        "Get support from people you trust."
      ]},
      {key:"Safety, evidence, block, report, support."},
      "Many countries have official online-safety services or helplines; search your government’s website for online abuse support.",
      "You can also ask someone you trust to help with screenshots and reports."
     ],
     builder:[
      "StopBullying.gov (US) advises not responding to or forwarding cyberbullying messages; recording dates, times and descriptions and saving screenshots; blocking; reporting to platforms and, where relevant, schools; and reporting to police for threats of violence, sexual content involving children, recording in private places, stalking and hate crimes.",
      "Australia’s eSafety Commissioner advises taking screenshots, printing pages so the web address shows, noting the date, time and where each item was found, acting quickly in case content is removed, collecting evidence only when safe, and storing it securely.",
      "Police Scotland describes doxxing as sharing someone’s information online without consent, and advises reporting to the platform, saving posts, blocking the sender, and noting what was shared, where, when and by whom if reporting to police.",
      {h:"Supporting someone"},
      "Believe them and ask what helps; don’t share or reply to the content; help collect evidence and find the report tools; check in again later.",
      "Platform tools besides blocking: mute (you stop seeing them, they aren’t told), restrict (their comments are hidden unless you approve them), limit replies to people you follow, filter keywords, and turn off messages from strangers. Use whichever makes you feel safest.",
      "Workplaces, schools, universities and clubs usually have their own procedures, and online harassment linked to them often falls under those rules."
     ],
     pro:[
      "The US Department of Homeland Security defines doxing as gathering an individual’s personally identifiable information and releasing it publicly for malicious purposes. Its guidance for individuals: before an incident, limit what you share, remove address, birth date and phone from profiles, review followers, ask public-records and people-search sites to remove your data, delete unneeded apps and extensions, turn off location tracking, and use unique passwords with two-step verification; after an incident, request takedowns, preserve evidence, report threats to police and platforms, and report online crime to the FBI’s IC3 in the US.",
      "Evidence quality matters: capture the full screen with the URL and timestamp, keep original files and message exports where possible, and keep a log. Some platforms remove content after blocking or reporting, so capture first.",
      "Escalation routes beyond platforms include workplace or school procedures, national online-safety regulators (such as Australia’s eSafety Commissioner, which can act on serious cyberbullying of children and adult cyber abuse), police, and civil remedies. Laws on harassment, stalking, threats and image-based abuse differ by country.",
      {warn:"Image-based abuse (sharing or threatening to share intimate images) and sextortion are crimes in many countries. Don’t pay, save evidence, report to the platform and police, and seek specialist help."},
      "Self-care is part of the response: limit exposure by asking a trusted person to monitor reports, mute keywords, and take breaks."
     ]
    },
    related:["location-privacy","digital-footprint","privacy-settings"],
    sources:[{t:"StopBullying.gov: How to Report Cyberbullying", url:"https://www.stopbullying.gov/cyberbullying/how-to-report"},{t:"US DHS: Resources for Individuals on the Threat of Doxing", url:"https://www.dhs.gov/sites/default/files/2024-01/24_0117_ope_resources-for-individuals-on-the-threat-of-doxing-508.pdf"},{t:"eSafety Commissioner: Collecting evidence", url:"https://www.esafety.gov.au/key-issues/domestic-family-violence/help-support/collecting-evidence"}], checked:"2026-11"}
  ],
  terms:[
   {id:"digital-footprint", term:"Digital footprint", def:"The record of what you do online: what you share on purpose, what is collected as you go, and what is guessed about you.", codex:"digital-footprint"},
   {id:"active-footprint", term:"Active footprint", def:"The part of your digital footprint you create deliberately, such as posts, reviews, comments and profile photos.", codex:"digital-footprint"},
   {id:"passive-footprint", term:"Passive footprint", def:"The part of your digital footprint collected as a side effect, such as pages visited, location, device details and app usage.", codex:"digital-footprint"},
   {id:"personal-data", term:"Personal data", def:"Any information relating to an identifiable person: a name, an email address, location, device ID, photo or a pattern of behavior that points to you.", codex:"data-protection-laws"},
   {id:"tracker", term:"Tracker", def:"Code or a technique (cookie, pixel, fingerprinting, ID) that records what you do so it can be linked together, often across many sites and apps.", codex:"tracking-data-brokers"},
   {id:"first-party-cookie", term:"First-party cookie", def:"A cookie set by the website shown in your address bar, used for things like keeping you signed in or remembering your cart.", codex:"tracking-data-brokers"},
   {id:"third-party-cookie", term:"Third-party cookie", def:"A cookie set by a different company whose code is embedded in the page, such as an ad network. It can recognize your browser on every site that uses that company.", codex:"tracking-data-brokers"},
   {id:"tracking-pixel", term:"Tracking pixel", def:"A tiny, usually invisible image or snippet in a web page or email that reports to its owner when it is loaded, by which device and when.", codex:"tracking-data-brokers"},
   {id:"fingerprinting", term:"Device fingerprinting", def:"Recognizing a device from the combination of many small details it reveals, such as screen size, fonts, time zone and browser version. Nothing is stored, so clearing cookies doesn’t remove it.", codex:"tracking-data-brokers"},
   {id:"advertising-id", term:"Advertising ID", def:"A device-wide identifier on phones (and Windows) that apps can use to link your activity for advertising. You can reset it, delete it (on recent Android) or turn its use off.", codex:"ad-personalisation"},
   {id:"data-broker", term:"Data broker", def:"A company that collects information about people from many sources, combines it and sells or shares it. People-search sites are one kind.", codex:"tracking-data-brokers"},
   {id:"targeted-advertising", term:"Targeted advertising", def:"Choosing which ad to show someone based on information about them. Behavioral (personalized) ads use a profile; contextual ads use the page being viewed.", codex:"ad-personalisation"},
   {id:"two-step-privacy-checkup", term:"Privacy checkup", def:"A guided, step-by-step review of the most important privacy settings in an account, such as Google’s Privacy Checkup or Facebook’s Privacy Checkup.", codex:"privacy-settings"},
   {id:"location-services", term:"Location services", def:"The device feature that works out where you are using GPS, Wi-Fi and cell towers, and shares it with apps you allow.", codex:"location-privacy"},
   {id:"metadata-privacy", term:"Location metadata (geotag)", def:"GPS coordinates stored inside a photo or video file by the camera. They travel with the original file unless removed.", codex:"location-privacy"},
   {id:"private-browsing", term:"Private browsing", def:"A browser mode (Incognito, InPrivate, Private Window) that forgets the session’s history and cookies when closed. It hides activity from other users of the device, not from websites or networks.", codex:"private-browsing"},
   {id:"privacy-policy", term:"Privacy policy", def:"An organization’s statement of what personal data it collects, why, who gets it, how long it’s kept and how you can use your rights. Also called a privacy notice.", codex:"privacy-policies"},
   {id:"consent", term:"Consent (data protection)", def:"Agreement to a use of your data. Under the GDPR it must be freely given, specific, informed and unambiguous, and as easy to withdraw as to give.", codex:"data-protection-laws"},
   {id:"gdpr", term:"GDPR", def:"The EU’s General Data Protection Regulation: rules for using personal data and rights for people, applying in the EU and to organizations elsewhere that serve or monitor people in the EU.", codex:"data-protection-laws"},
   {id:"data-subject-rights", term:"Data subject rights", def:"The rights a data-protection law gives you over your personal data, such as access, correction, erasure, portability and objection.", codex:"data-protection-laws"},
   {id:"data-controller", term:"Data controller", def:"The organization that decides why and how personal data is used. It is responsible for following the law and answering your requests.", codex:"data-protection-laws"},
   {id:"lawful-basis", term:"Lawful basis", def:"One of the six legal reasons the GDPR allows for using personal data: consent, contract, legal obligation, vital interests, public task or legitimate interests.", codex:"data-protection-laws"},
   {id:"subject-access-request", term:"Data access request", def:"A request to an organization for a copy of your personal data and how it’s used. Often called a subject access request (SAR).", codex:"data-access-request"},
   {id:"right-to-erasure", term:"Right to erasure", def:"The GDPR right to have personal data deleted in certain cases, also called the “right to be forgotten”. It has exceptions, such as legal obligations.", codex:"data-protection-laws"},
   {id:"copyright", term:"Copyright", def:"Legal rights a creator automatically gets over an original work, mainly to copy, share, adapt and perform it. Others need permission unless an exception applies.", codex:"copyright-basics"},
   {id:"fair-use", term:"Fair use", def:"A US copyright exception that allows some uses without permission, decided case by case using four factors (purpose, nature, amount and market effect).", codex:"copyright-basics"},
   {id:"fair-dealing", term:"Fair dealing", def:"A copyright exception in the UK, Canada, Australia, India and other countries that allows some uses of a work without permission, only for listed purposes (such as research, criticism, review or quotation) and only if the use is fair.", codex:"copyright-basics"},
   {id:"public-domain", term:"Public domain", def:"Works not protected by copyright, which anyone may use: because protection expired, was waived, or never applied.", codex:"copyright-basics"},
   {id:"creative-commons", term:"Creative Commons", def:"A non-profit organization that publishes free, standard licenses creators can use to give the public permission to reuse their work on stated conditions.", codex:"creative-commons"},
   {id:"cc-by", term:"CC BY", def:"The Creative Commons Attribution license: anyone may copy, adapt and use the work, including commercially, as long as they credit the creator.", codex:"creative-commons"},
   {id:"cc0", term:"CC0", def:"A Creative Commons tool with which a creator waives their rights, placing the work as close to the public domain as the law allows.", codex:"creative-commons"},
   {id:"share-alike", term:"ShareAlike (SA)", def:"A Creative Commons condition: if you adapt the work, you must share your version under the same or a compatible license.", codex:"creative-commons"},
   {id:"non-commercial", term:"NonCommercial (NC)", def:"A Creative Commons condition allowing only uses not primarily intended for commercial advantage or money.", codex:"creative-commons"},
   {id:"no-derivatives", term:"NoDerivatives (ND)", def:"A Creative Commons condition: you may share only unchanged copies, not adapted versions.", codex:"creative-commons"},
   {id:"attribution", term:"Attribution", def:"Credit given to the creator of a work. For Creative Commons work, include title, author, source and license (TASL).", codex:"attribution-tasl"},
   {id:"open-license", term:"Open license", def:"A license that gives everyone permission in advance to use, share and often adapt a work, such as the Creative Commons licenses.", codex:"creative-commons"},
   {id:"open-textbook", term:"Open textbook", def:"A textbook published under an open license, free to read and, depending on the license, to copy, share or adapt. OpenStax books are examples.", codex:"attribution-tasl"},
   {id:"screen-time", term:"Screen time", def:"Time spent using screens. Also the name of Apple’s tool for viewing and limiting device use.", codex:"digital-wellbeing"},
   {id:"notification", term:"Notification", def:"An alert from an app: a sound, vibration, banner or badge. You can control which apps may send them, and how.", codex:"digital-wellbeing"},
   {id:"infinite-scroll", term:"Infinite scroll", def:"A design where new content loads automatically as you reach the bottom, so the page never ends.", codex:"attention-design"},
   {id:"autoplay", term:"Autoplay", def:"A feature that starts the next video or episode automatically, so carrying on takes no action.", codex:"attention-design"},
   {id:"doomscrolling", term:"Doomscrolling", def:"Scrolling on and on through bad or upsetting news or posts, feeling worse but finding it hard to stop.", codex:"attention-design"},
   {id:"dark-pattern", term:"Dark pattern", def:"A design that tricks or pressures people into choices they wouldn’t otherwise make, such as making canceling much harder than signing up. Also called deceptive design.", codex:"attention-design"},
   {id:"cyberbullying", term:"Cyberbullying", def:"Bullying using phones, messages, games or social media, such as repeated mocking, threats or sharing embarrassing content.", codex:"online-harassment"},
   {id:"doxxing", term:"Doxxing", def:"Gathering someone’s personal information, such as their address or workplace, and publishing it to harm or intimidate them. Also spelled doxing.", codex:"online-harassment"},
   {id:"blocking", term:"Blocking", def:"A platform feature that stops an account contacting you or seeing your content. Save evidence first, as blocking can hide messages.", codex:"online-harassment"},
   {id:"profiling", term:"Profiling", def:"Building a profile of a person from their data to predict what they like or do, for example choosing ads from someone’s browsing history.", codex:"data-protection-laws"},
   {id:"data-protection-authority", term:"Data-protection authority", def:"The public office that enforces a country’s data-protection law. It explains your rights and takes complaints when an organization ignores them.", codex:"data-protection-laws"},
   {id:"data-protection-officer", term:"Data Protection Officer (DPO)", def:"The person in an organization who handles data-protection questions and requests. The privacy policy usually gives their contact details.", codex:"data-access-request"},
   {id:"reporting-content", term:"Reporting", def:"Telling a platform that a post, message or account breaks its rules, using its report option, so it can review and remove it.", codex:"online-harassment"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"t1u5-q01", lesson:"t1u5-l1", level:1, q:"Which of these is part of your passive digital footprint?", options:[
     {t:"The record of which pages you visited on a shopping site", ok:true, why:"It was collected as a side effect of browsing, not shared deliberately."},
     {t:"A review you wrote of a restaurant", why:"You chose to publish it, so it’s part of your active footprint."},
     {t:"Your profile photo on a social network", why:"You uploaded it on purpose: active footprint."},
     {t:"A comment you posted on a video", why:"A deliberate post is active footprint."}
   ]},
   {id:"t1u5-q02", lesson:"t1u5-l6", level:1, q:"What makes a cookie “third-party”?", options:[
     {t:"It’s set by a company other than the site you’re visiting", ok:true, why:"Its code is embedded in the page, but it isn’t the site in the address bar. That’s why one company can recognize you across many sites."},
     {t:"It’s the third cookie a site sets", why:"The name refers to who sets it, not how many there are."},
     {t:"It’s stored on a third device", why:"Cookies are stored in the browser on your device; “third-party” refers to the company setting it."},
     {t:"It’s always a piece of malicious software hidden in a web page", why:"Third-party cookies are mostly used for advertising and analytics. They are a privacy concern, not malware."}
   ]},
   {id:"t1u5-q03", lesson:"t1u5-l7", level:2, q:"As of late 2026, what does Chrome do with third-party cookies by default in a normal (non-Incognito) window?", options:[
     {t:"Allows them, unless you block them in Settings", ok:true, why:"Chrome allows them in normal windows, with a setting to block them. Incognito windows block them by default."},
     {t:"Blocks them, like Safari", why:"Safari blocks them by default; Chrome doesn’t in normal windows."},
     {t:"Asks you on every site whether to allow them", why:"Chrome doesn’t ask site by site. The choice is one setting, in Privacy and security."},
     {t:"Deletes them every time you close a tab", why:"Cookies stay until they expire or you clear them, whichever tab set them."}
   ]},
   {id:"t1u5-q04", lesson:"t1u5-l1", level:1, q:"What is a data broker?", options:[
     {t:"A company that collects data about people and sells it", ok:true, why:"It gathers information from many sources and sells or shares it. The FTC describes brokers compiling data from other brokers, social media and public records."},
     {t:"A bank that stores your data securely", why:"Banks hold data, but brokers specifically trade information about people."},
     {t:"A government office that protects your data", why:"That would be a data-protection authority, not a broker."},
     {t:"A cable or device that connects your router to the internet", why:"That’s hardware; a data broker is a business."}
   ]},
   {id:"t1u5-q05", lesson:"t1u5-l6", level:3, q:"Tomás blocks third-party cookies and clears his cookies every evening. Yet a shopping site greets him with “Recommended for you, Tomás”, based on what he viewed last week. What explains it best?", options:[
     {t:"He signs in to the site, so it links his visits to his account", ok:true, why:"Signing in tells the site exactly who he is, on any device, whatever happens to his cookies."},
     {t:"A third-party cookie from last week", why:"He blocks third-party cookies and clears all cookies every evening, so last week’s cookies are gone."},
     {t:"Device fingerprinting by an ad network", why:"Fingerprinting can recognize a device, but it can’t tell the site his name. His account can."},
     {t:"The site worked out his name from his IP address", why:"An IP address gives a rough area, not a person’s name."}
   ]},
   {id:"t1u5-q06", lesson:"t1u5-l6", level:2, q:"Which example is contextual rather than behavioral advertising?", options:[
     {t:"An ad for hiking boots on an article about mountain trails", ok:true, why:"The ad matches the page content, not a profile of the reader."},
     {t:"An ad for the exact boots you viewed last week, shown on a news site", why:"That uses your history: behavioral."},
     {t:"An ad based on a guess that you’re a new parent", why:"An inference from your profile: behavioral."},
     {t:"An ad shown because you visited a shop yesterday", why:"Based on your past behavior: behavioral."}
   ]},
   {id:"t1u5-q07", lesson:"t1u5-l1", level:3, q:"Amara never told a website she was pregnant, but she starts seeing baby-product ads after browsing vitamins and loose clothing. What does this show?", options:[
     {t:"Companies can infer sensitive facts she never shared", ok:true, why:"They work them out from patterns of behavior. Inferred data is calculated from observed data; it can be sensitive and sometimes wrong."},
     {t:"Someone at the company must have read her private messages", why:"No need: browsing patterns are enough to make the inference."},
     {t:"It’s random; ads are never targeted", why:"Behavioral targeting uses exactly this kind of pattern."},
     {t:"Her phone’s camera recognized her", why:"The more ordinary explanation is inference from her browsing and shopping."}
   ]},
   {id:"t1u5-q08", lesson:"t1u5-l1", level:2, q:"Ana asked a people-search site to remove her listing last year. Now her listing is back. What is the most likely reason?", options:[
     {t:"New or updated public records added her details again", ok:true, why:"Brokers keep collecting from public records and other brokers, so listings can come back. That is why you should check again every few months."},
     {t:"Opt-outs legally expire after one year in every country", why:"There’s no such general rule. The listing came back because new data arrived."},
     {t:"Her request only removed the listing from search engines", why:"She asked the site itself, and the site removed it. The new listing was built from new records."},
     {t:"Data brokers can’t remove listings, so it was never really gone", why:"Most people-search sites do remove listings on request. Hers was rebuilt from new data."}
   ]},
   {id:"t1u5-q09", lesson:"t1u5-l1", level:3, q:"Priya’s free running app publicly shares her route maps. Why is this a particular privacy risk?", options:[
     {t:"Her routes reveal roughly where she lives and when she’s out", ok:true, why:"Routes that start and end at the same place point to her home. Location patterns reveal home, routine and times away: useful to stalkers and burglars."},
     {t:"Running routes take up too much storage", why:"Storage isn’t the privacy issue."},
     {t:"Maps make her phone battery drain", why:"Battery use isn’t a privacy risk."},
     {t:"Route maps are too rough to identify anyone or where they live", why:"Repeated start and end points are highly identifying."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"t1u5-q10", lesson:"t1u5-l2", level:1, q:"Where do you start Google’s Privacy Checkup?", options:[
     {t:"myaccount.google.com, in the Data & privacy section", ok:true, why:"Privacy Checkup is part of your Google Account, under Data & privacy."},
     {t:"In Chrome’s Settings, under Privacy and security", why:"Those are settings for the browser on one device. Privacy Checkup reviews your Google Account itself."},
     {t:"In the Play Store app’s settings", why:"The Play Store’s settings are about apps and downloads, not your account’s saved activity."},
     {t:"At myadcenter.google.com", why:"My Ad Center covers ads only. Privacy Checkup covers saved activity, ads and what others can see."}
   ]},
   {id:"t1u5-q11", lesson:"t1u5-l7", level:2, q:"What does private browsing (such as Chrome’s Incognito) actually protect against?", options:[
     {t:"Others on the same device seeing that session’s history", ok:true, why:"It forgets your history and cookies from that session on the device. It doesn’t hide you from sites or networks."},
     {t:"Websites recording your visit", why:"Websites still see your requests in private mode."},
     {t:"Your employer’s or school’s network seeing your activity", why:"Google says organizations that manage the network can still see activity."},
     {t:"Malware on the computer", why:"Private browsing has no effect on malware or keyloggers."}
   ]},
   {id:"t1u5-q12", lesson:"t1u5-l8", level:2, q:"On an iPhone, how can you send a photo without its GPS location?", options:[
     {t:"In the Share sheet, tap Options and turn off Location", ok:true, why:"This removes the GPS position from the copy you send. The picture itself is unchanged."},
     {t:"Turn on Airplane Mode before sharing so GPS is switched off", why:"Airplane Mode doesn’t change the location already stored in the photo file."},
     {t:"Crop the photo", why:"Cropping changes the picture, not the hidden GPS metadata."},
     {t:"Send it by email instead of a chat app", why:"Email sends the original file, with its location, unless you turn location off."}
   ]},
   {id:"t1u5-q13", lesson:"t1u5-l2", level:1, q:"What does turning off “Allow Apps to Request to Track” on an iPhone do?", options:[
     {t:"Apps that ask to track you across other apps are told no", ok:true, why:"App Tracking Transparency makes apps ask permission before they track you across other companies’ apps and websites. With this setting off, those requests are refused automatically."},
     {t:"It switches off GPS", why:"Location is controlled separately in Location Services."},
     {t:"It deletes all the data your apps have collected about you", why:"It doesn’t delete data; it controls cross-app tracking permission."},
     {t:"It blocks all ads", why:"Ads still appear; they just can’t use cross-app tracking."}
   ]},
   {id:"t1u5-q14", lesson:"t1u5-l8", level:2, q:"Lucía uses a navigation app for turn-by-turn directions when she drives. Which location setting fits it best?", options:[
     {t:"While using the app, with precise location", ok:true, why:"Directions need her exact position, and only while she is using the app to navigate."},
     {t:"Never", why:"The app couldn’t give directions without knowing where she is."},
     {t:"While using the app, with approximate location", why:"A general area of a few kilometers can’t tell which turn she is at."},
     {t:"Always, with precise location", why:"She needs it only while she is navigating. “Always” lets the app record her movements all day."}
   ]},
   {id:"t1u5-q15", lesson:"t1u5-l8", level:3, q:"Ana posts a photo of her child’s first school day, with location turned off when sharing. The photo shows the school’s name on the gate. What’s the remaining risk?", options:[
     {t:"The school’s name still shows where her child goes", ok:true, why:"The background reveals the location, so strangers could still find the school. Visual clues can reveal as much as GPS. Check backgrounds before posting."},
     {t:"None: removing GPS removes all location information", why:"GPS is only one clue; signs, uniforms and landmarks are others."},
     {t:"The photo’s file size reveals the school", why:"File size reveals nothing about place."},
     {t:"Turning off location also hides the picture", why:"The picture itself is unchanged; only GPS metadata is removed."}
   ]},
   {id:"t1u5-q16", lesson:"t1u5-l8", level:1, q:"Which Apple feature can immediately stop sharing your information with all people and apps?", options:[
     {t:"Safety Check’s Emergency Reset", ok:true, why:"Emergency Reset is an immediate, universal reset of sharing and access."},
     {t:"App Store Data safety", why:"Data safety is Google Play’s label, and it doesn’t change any sharing."},
     {t:"Private Browsing in Safari", why:"Private browsing only affects one browser session."},
     {t:"Low Power Mode", why:"Low Power Mode saves battery; it doesn’t change sharing."}
   ]},
   {id:"t1u5-q17", lesson:"t1u5-l2", level:2, q:"Mei turns off personalized ads in My Ad Center. What should she expect?", options:[
     {t:"About as many ads, chosen without her profile", ok:true, why:"Personalization changes how ads are chosen, not how many there are. Her Google profile is no longer used to choose them."},
     {t:"No more ads on any website", why:"Ads continue; they’re just less personalized."},
     {t:"All her Google search and activity history is deleted", why:"Deleting data is done separately, in activity controls."},
     {t:"Her account is closed", why:"Ad settings don’t close accounts."}
   ]},
   {id:"t1u5-q18", lesson:"t1u5-l8", level:3, q:"Hana suspects her ex-partner, who once knew her passwords, can still see her location. What’s the most careful approach?", options:[
     {t:"Check who she shares with, and plan with a support service", ok:true, why:"Checking sharing, for example with Safety Check on an iPhone, is the right step. But the other person may notice changes, so safety planning with a support service matters."},
     {t:"Do nothing; location sharing always stops when a relationship ends", why:"Shared accounts and family-sharing features can continue indefinitely."},
     {t:"Post publicly that she’s changing all her settings", why:"That could alert the person and increase risk."},
     {t:"Turn on private browsing", why:"Private browsing doesn’t affect location sharing."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"t1u5-q19", lesson:"t1u5-l3", level:1, q:"Under the GDPR, which right lets you get a copy of the personal data an organization holds about you?", options:[
     {t:"The right of access", ok:true, why:"Access gives you a copy, plus information about purposes, recipients and how long data is kept."},
     {t:"The right to erasure", why:"Erasure is about deletion, not getting a copy."},
     {t:"The right to restrict processing", why:"Restriction pauses use; it doesn’t give you a copy."},
     {t:"The right to object", why:"Objection asks them to stop some uses."}
   ]},
   {id:"t1u5-q20", lesson:"t1u5-l9", level:1, q:"How long does an organization normally have to answer a GDPR access request?", options:[
     {t:"One month, with a possible extension of two more months", ok:true, why:"Article 12(3) sets one month, extendable by two further months for complex requests, with the extension explained within the first month."},
     {t:"Two weeks, with no extension", why:"The GDPR gives one month, and allows an extension for complex requests."},
     {t:"Three months in every case", why:"Three months is the longest possible time, only for complex requests. The normal deadline is one month."},
     {t:"As long as it needs, if it replies eventually", why:"There is a deadline: one month as a rule."}
   ]},
   {id:"t1u5-q21", lesson:"t1u5-l3", level:2, q:"A sign-up form has a marketing box that is already checked. Under the GDPR, is that valid consent?", options:[
     {t:"No: a pre-checked box isn’t a clear action", ok:true, why:"Valid consent must be unambiguous: a clear action by the person."},
     {t:"Yes, as long as the user doesn’t uncheck it", why:"Doing nothing isn’t valid consent."},
     {t:"Yes, if the privacy policy explains the marketing", why:"Explaining it doesn’t turn a box someone else checked into a clear action by the person."},
     {t:"Only if the company is based inside the EU", why:"The GDPR can apply to companies outside the EU too, and a pre-checked box isn’t valid either way."}
   ]},
   {id:"t1u5-q22", lesson:"t1u5-l3", level:2, q:"A furniture shop keeps Kenji’s address so it can deliver the sofa he bought. Which lawful basis is that?", options:[
     {t:"Contract", ok:true, why:"The shop needs his address to do what it agreed with him: deliver the sofa."},
     {t:"Consent", why:"He didn’t need to tick a box for this. Delivering what he bought is part of the contract."},
     {t:"Vital interests", why:"Vital interests means protecting someone’s life, as in a medical emergency."},
     {t:"Public task", why:"Public task is for public offices doing their official work, not a shop’s delivery."}
   ]},
   {id:"t1u5-q23", lesson:"t1u5-l3", level:3, q:"Kenji objects to a shop using his data for direct marketing. The shop says it has a “legitimate interest” in marketing and will continue. Under the GDPR, who is right?", options:[
     {t:"Kenji: objections to direct marketing must always be respected", ok:true, why:"Article 21(3) says once you object to direct marketing, the data must no longer be used for it."},
     {t:"The shop: legitimate interests always override objections", why:"For direct marketing, the objection is absolute."},
     {t:"Neither; objections only apply to government bodies", why:"The right to object applies to companies too."},
     {t:"The shop, if it sends fewer emails", why:"Reducing marketing isn’t enough; it must stop for that purpose."}
   ]},
   {id:"t1u5-q24", lesson:"t1u5-l9", level:2, q:"When skimming a privacy policy, which search word is most useful for finding out whether your data is sold?", options:[
     {t:"sell", ok:true, why:"Searching for “sell” (and “share”) finds the sections on selling or sharing data."},
     {t:"consent", why:"Consent sections explain what you agree to, but selling is usually described under selling or sharing."},
     {t:"cookies", why:"Cookie sections describe trackers on the site, not whether the company sells your data."},
     {t:"security", why:"Security sections say how data is protected, not who it is sold to."}
   ]},
   {id:"t1u5-q25", lesson:"t1u5-l9", level:3, q:"Fatima receives an email offering to “recover all your data from Facebook” for a fee, asking for her password and ID. What should she do?", options:[
     {t:"Ignore it and use Meta’s own free download tool", ok:true, why:"Meta’s Download your information tool is free. You never need to pay a third party or give your password to use your own rights."},
     {t:"Pay the fee, since data requests always cost money", why:"Using your rights is normally free, and self-service downloads are free."},
     {t:"Send her password but not her ID", why:"Sharing her password gives control of her account to a likely scammer."},
     {t:"Forward it to all her contacts", why:"That spreads a probable scam."}
   ]},
   {id:"t1u5-q26", lesson:"t1u5-l3", level:2, q:"Which example shows that the right to erasure is not absolute?", options:[
     {t:"After an account closes, a bank keeps records the law requires", ok:true, why:"The law requires it to keep some transaction records. Legal obligations are an exception to erasure."},
     {t:"A gym deletes an unused account when the member asks", why:"That’s erasure working normally."},
     {t:"A shop sends a copy of a customer’s data", why:"That’s the right of access, not erasure."},
     {t:"A company corrects a wrong address", why:"That’s rectification."}
   ]},
   {id:"t1u5-q27", lesson:"t1u5-l9", level:3, q:"Oluwaseun’s access request is ignored for two months with no extension notice. What’s the appropriate next step under the GDPR?", options:[
     {t:"Complain to his national data protection authority", ok:true, why:"The one-month deadline passed without an extension; the regulator is the route for complaints."},
     {t:"Send the same request again every day until it answers", why:"That isn’t necessary and may be treated as excessive; escalation to the regulator is the proper route."},
     {t:"Assume he has no rights", why:"He does; the organization failed to meet its deadline."},
     {t:"Pay a fee to speed it up", why:"Access requests are normally free; paying isn’t the remedy."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"t1u5-q28", lesson:"t1u5-l4", level:1, q:"When does a photo you take become protected by copyright?", options:[
     {t:"Automatically, as soon as you take it", ok:true, why:"Under the Berne Convention, protection can’t depend on formalities like registration."},
     {t:"Only after you register it", why:"Registration isn’t required in Berne countries."},
     {t:"Only if you add a © symbol", why:"No notice is needed."},
     {t:"Only after it is published online or shared", why:"Publication isn’t required."}
   ]},
   {id:"t1u5-q29", lesson:"t1u5-l4", level:2, q:"Which statement about fair use (US) is accurate?", options:[
     {t:"It’s judged case by case, with no fixed safe amount", ok:true, why:"The US Copyright Office says there is no formula; courts weigh four factors: purpose, nature, amount and market effect."},
     {t:"Anything under 10% of a work is automatically fair use", why:"There’s no percentage rule."},
     {t:"Giving credit makes any use fair", why:"Credit doesn’t by itself make a use fair."},
     {t:"Fair use applies identically in every country", why:"It’s a US doctrine; other countries have fair dealing or listed exceptions."}
   ]},
   {id:"t1u5-q30", lesson:"t1u5-l10", level:1, q:"What does the “NC” element in a Creative Commons license mean?", options:[
     {t:"Non-commercial use only", ok:true, why:"NC limits use to purposes not primarily intended for commercial advantage or money."},
     {t:"No credit needed", why:"Every CC license requires credit (BY)."},
     {t:"No changes allowed", why:"That’s ND (NoDerivatives)."},
     {t:"New copies must use the same license", why:"That’s SA (ShareAlike)."}
   ]},
   {id:"t1u5-q31", lesson:"t1u5-l10", level:1, q:"What does TASL stand for in attribution?", options:[
     {t:"Title, Author, Source, License", ok:true, why:"Creative Commons’ recommended parts of an attribution."},
     {t:"Text, Audio, Software, Link", why:"These aren’t the parts of an attribution."},
     {t:"Title, Address, Signature, Logo", why:"An attribution doesn’t need an address, signature or logo."},
     {t:"Time, Author, Size, Location", why:"Size and time aren’t attribution elements."}
   ]},
   {id:"t1u5-q32", lesson:"t1u5-l10", level:2, q:"Which attribution is the most complete?", options:[
     {t:"“Harbor at dawn” by Mei Lin is licensed under CC BY 4.0 (title linked to the photo’s page, license linked)", ok:true, why:"It includes title, author, source link and license with version."},
     {t:"Photo: Creative Commons", why:"Creative Commons is an organization, not a license, and nothing else is given."},
     {t:"Image from Google", why:"A search engine isn’t the source, and author and license are missing."},
     {t:"Photo by Mei Lin", why:"Author only; no source or license."}
   ]},
   {id:"t1u5-q33", lesson:"t1u5-l10", level:3, q:"A charity wants to use a CC BY-NC photo on posters for its paid-ticket fundraising dinner. What is the safest plan?", options:[
     {t:"Ask the photographer for permission, or choose a CC BY or CC0 photo", ok:true, why:"Selling tickets to raise money may count as commercial, which NC doesn’t allow. Asking, or picking a license without NC, removes the doubt."},
     {t:"Use it: charities are always non-commercial", why:"NC is about the purpose of the use, not the kind of organization. A paid event can be commercial."},
     {t:"Use it, as long as the poster credits the photographer", why:"Credit is required, but it doesn’t override the NC condition."},
     {t:"Use it, if they change the photo slightly", why:"Changing it makes a new version, which is still limited by NC."}
   ]},
   {id:"t1u5-q34", lesson:"t1u5-l4", level:2, q:"Which work is in the public domain in practically every country?", options:[
     {t:"A play by an author who died more than 300 years ago", ok:true, why:"Copyright terms based on the author’s life have long expired for such works."},
     {t:"A film released this year", why:"It’s protected for decades."},
     {t:"A friend’s blog post from last week", why:"Protected automatically."},
     {t:"A song by a living musician", why:"Protected during the musician’s life and long after."}
   ]},
   {id:"t1u5-q35", lesson:"t1u5-l10", level:2, q:"What does CC0 do?", options:[
     {t:"Lets a creator give up their rights as far as the law allows", ok:true, why:"The work becomes as close to the public domain as the law allows. CC0 is a waiver, with a fallback license where a waiver isn’t effective."},
     {t:"Means the work costs zero but can’t be changed", why:"CC0 imposes no conditions, including on changes."},
     {t:"Means “credit zero times”, but for non-commercial use only", why:"CC0 has no NC condition."},
     {t:"Is the strictest CC license", why:"It’s the most permissive option."}
   ]},
   {id:"t1u5-q36", lesson:"t1u5-l10", level:3, q:"Lucía translates a CC BY-SA 4.0 article into Spanish for a community website. What must she do?", options:[
     {t:"Credit it, say it’s a translation, and share it under BY-SA", ok:true, why:"Credit the original (TASL) and note that it’s a translation. A translation is an adaptation, so SA requires CC BY-SA or a compatible license."},
     {t:"Nothing; translations are new works with no conditions attached", why:"Translations are adaptations of the original and inherit its conditions."},
     {t:"She can’t translate it, because SA forbids changes", why:"SA allows changes; ND is the condition that forbids sharing adaptations."},
     {t:"Make it non-commercial only", why:"BY-SA has no NC condition."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"t1u5-q37", lesson:"t1u5-l5", level:1, q:"Why does infinite scroll make it hard to stop?", options:[
     {t:"It removes the natural end of the page", ok:true, why:"New content keeps loading, so there is no stopping point. Stopping always needs a decision."},
     {t:"The posts are chosen to match your interests", why:"That makes posts appealing, but the reason it is hard to stop is that the page never ends."},
     {t:"It hides the phone’s clock while you scroll", why:"Infinite scroll doesn’t hide the clock. It removes the end of the page."},
     {t:"It turns off notifications so nothing interrupts you", why:"Notifications are a different design. Infinite scroll is about the page never ending."}
   ]},
   {id:"t1u5-q38", lesson:"t1u5-l5", level:2, q:"Which of these is a dark pattern?", options:[
     {t:"A decline button saying “No, I don’t care about my health”", ok:true, why:"That’s confirmshaming: using guilt to push a choice."},
     {t:"A reminder email three days before a free trial ends", why:"An honest reminder helps you decide. It doesn’t trick you."},
     {t:"A “Sale ends Sunday” banner for a sale that really ends on Sunday", why:"A real deadline isn’t false urgency. False urgency is a deadline that isn’t true."},
     {t:"An app asking once for notifications, with Allow and Don’t Allow", why:"One clear question with a real “no” isn’t nagging."}
   ]},
   {id:"t1u5-q39", lesson:"t1u5-l5", level:2, q:"In the EU, what does the Digital Services Act say about how online platforms design their screens?", options:[
     {t:"They must not be designed to deceive or manipulate users", ok:true, why:"Article 25 names examples such as making canceling harder than subscribing."},
     {t:"They may use any design, as long as the price is shown", why:"The law forbids deceptive designs even when prices are shown."},
     {t:"They must let users turn off all ads for free", why:"That isn’t what this rule says. It is about deceptive and manipulative designs."},
     {t:"The rules apply only to shopping sites, not social media", why:"The rule covers online platforms, which include social media."}
   ]},
   {id:"t1u5-q40", lesson:"t1u5-l5", level:2, q:"On an Android phone, which built-in tool sets a daily limit for one app?", options:[
     {t:"App timers in Digital Wellbeing", ok:true, why:"App timers set a daily limit per app, resetting at midnight."},
     {t:"Google Play Protect", why:"A security scanner, not a time limit."},
     {t:"Chrome Incognito", why:"A private browsing mode, unrelated to app limits."},
     {t:"Advertising ID settings", why:"These affect ad personalization."}
   ]},
   {id:"t1u5-q41", lesson:"t1u5-l5", level:3, q:"Dmitri’s weekly report shows 6 hours a day and he feels ashamed. Which response best fits a healthy, nonjudgmental approach?", options:[
     {t:"See which time he valued, and change one thing about the rest", ok:true, why:"Look at which time he valued and which left him feeling worse, then change one thing about the second. Not all screen time is equal; small targeted changes work better than guilt."},
     {t:"Delete every app on his phone right away so he can’t use it", why:"Drastic and likely to remove things he values, such as calls with family."},
     {t:"Ignore the report forever", why:"The report is useful information when used without judgment."},
     {t:"Assume he has no self-control", why:"These designs work on everyone; blame doesn’t help."}
   ]},
   {id:"t1u5-q42", lesson:"t1u5-l11", level:1, q:"What is doxxing?", options:[
     {t:"Publishing someone’s personal information to harm them", ok:true, why:"Collecting someone’s personal information and publishing it to harm them fits the US DHS definition."},
     {t:"Sending someone a large folder of documents by email at once", why:"The word sounds like “docs”, but it means exposing personal information maliciously."},
     {t:"Blocking an account", why:"Blocking is a protective tool."},
     {t:"Backing up your files", why:"Backing up is a protective habit, not a form of harassment."}
   ]},
   {id:"t1u5-q43", lesson:"t1u5-l11", level:2, q:"Why should you save evidence before blocking someone who is harassing you?", options:[
     {t:"Blocking can hide the messages you need for a report", ok:true, why:"Evidence is needed for reports to platforms or police. Official guidance stresses keeping screenshots, links and dates."},
     {t:"Blocking is illegal without evidence", why:"You can block anyone at any time; the point is preserving evidence."},
     {t:"The platform deletes your own account if you block someone first", why:"Blocking doesn’t delete your account."},
     {t:"Evidence isn’t needed at all", why:"Evidence makes reports far more effective."}
   ]},
   {id:"t1u5-q44", lesson:"t1u5-l11", level:2, q:"Which of these does official guidance say to report to the police, as well as to the platform?", options:[
     {t:"A message saying “I know where you live and I’m coming tonight”", ok:true, why:"A threat of violence is a matter for the police. StopBullying.gov and DHS guidance both say so."},
     {t:"Strangers leaving rude comments on a public post", why:"Report and block them on the platform. Rude comments alone usually aren’t a police matter."},
     {t:"A friend posting an unflattering photo of you", why:"Ask your friend to remove it, or report it to the platform if needed."},
     {t:"Spam messages selling sunglasses", why:"Report them as spam and block the account."}
   ]},
   {id:"t1u5-q45", lesson:"t1u5-l11", level:2, q:"Ana’s friend is being harassed and asks Ana to help with evidence. Which is the best help?", options:[
     {t:"Help her take screenshots that show the messages, the account name and the dates, and keep them safe", ok:true, why:"Good evidence shows what was said, by whom and when. Keeping it safe lets her report it."},
     {t:"Reply to the harasser from Ana’s own account to warn them", why:"Replying can make things worse. Saving evidence and reporting work better."},
     {t:"Share the messages in a group so more people can report them", why:"Sharing spreads the harm further. Evidence should be saved, not passed around."},
     {t:"Delete the messages so her friend doesn’t have to see them again", why:"Deleting loses the evidence she needs for a report."}
   ]},
   {id:"t1u5-q46", lesson:"t1u5-l1", level:2, q:"Hiro still has an account on a forum he last used in 2015. Why does closing it help his privacy?", options:[
     {t:"The forum still holds his details, which could leak if it is hacked", ok:true, why:"Old accounts keep his name, email and password. Closing them makes his footprint smaller."},
     {t:"Closing it removes his name from search engines at once", why:"Search results can take time to update, and copies may exist elsewhere."},
     {t:"Closing it deletes every copy of what he posted, everywhere", why:"Posts may already have been copied or archived elsewhere."},
     {t:"Forums sell old accounts after five years by law", why:"There’s no such law. The risk is that the details are still stored."}
   ]},
   {id:"t1u5-q47", lesson:"t1u5-l6", level:2, q:"Esi wants shops to stop learning when she opens their marketing emails. Which setting helps most?", options:[
     {t:"Make her email app ask before showing images from outside the email", ok:true, why:"Tracking pixels report back only when the image loads. If images don’t load, the pixel can’t report."},
     {t:"Block third-party cookies in her browser", why:"The pixel loads in her email app, so a browser cookie setting doesn’t stop it."},
     {t:"Delete her phone’s advertising ID", why:"That stops apps linking ad activity. It doesn’t stop an image in an email loading."},
     {t:"Read her email in a private window", why:"The image still loads in a private window, and the shop still learns that the email was opened."}
   ]},
   {id:"t1u5-q48", lesson:"t1u5-l6", level:1, q:"A script sets a cookie with `max-age=0`. What happens to that cookie?", options:[
     {t:"The browser deletes it straight away", ok:true, why:"`max-age` is how many seconds to keep the cookie. Zero means remove it now."},
     {t:"The browser keeps it forever", why:"Zero seconds means the opposite: the browser removes it now."},
     {t:"It is kept until the phone restarts", why:"The browser removes it at once, without waiting for a restart."},
     {t:"It is sent to every website you visit", why:"Cookies go back only to the site that set them. And this one is deleted at once."}
   ]},
   {id:"t1u5-q49", lesson:"t1u5-l6", level:1, q:"Which job is a typical use of a first-party cookie?", options:[
     {t:"Keeping you signed in on the site you are using", ok:true, why:"First-party cookies belong to the site in the address bar and do jobs like sign-ins and carts."},
     {t:"Letting an ad network recognize you on thousands of sites", why:"That is what a third-party cookie does."},
     {t:"Reading your screen size and language", why:"That is fingerprinting, done by a script. It stores nothing."},
     {t:"Reporting that you opened a marketing email", why:"That is a tracking pixel."}
   ]},
   {id:"t1u5-q50", lesson:"t1u5-l7", level:2, q:"Kenji taps **Reject all** on a cookie banner. What happens to the cookies the site needs to work, such as his cart?", options:[
     {t:"They are still used, so the site keeps working", ok:true, why:"Reject all refuses the optional cookies. Strictly necessary cookies stay."},
     {t:"They are all deleted, so his cart stops working", why:"Necessary cookies aren’t part of the choice. The cart keeps working."},
     {t:"The site closes his account", why:"Refusing optional cookies doesn’t affect his account."},
     {t:"Nothing changes, because Reject all only hides the banner", why:"It records his choice, and the site should then not set optional cookies."}
   ]},
   {id:"t1u5-q51", lesson:"t1u5-l7", level:1, q:"Which browser blocks third-party cookies by default, with a setting called Prevent cross-site tracking?", options:[
     {t:"Safari", ok:true, why:"Safari blocks third-party cookies by default. The switch is Prevent cross-site tracking."},
     {t:"Chrome", why:"Chrome allows them in normal windows unless you change the setting."},
     {t:"Edge", why:"Edge’s default, Balanced, blocks some known trackers, not all third-party cookies."},
     {t:"Firefox", why:"Firefox limits them with separate cookie “jars”. The Safari setting has this name."}
   ]},
   {id:"t1u5-q52", lesson:"t1u5-l7", level:2, q:"In a private tab, Lucía opens a site she is normally signed in to. Why does it ask her to sign in?", options:[
     {t:"The private tab starts without her cookies, so the site doesn’t recognize her", ok:true, why:"Her sign-in is kept in a cookie in her normal browser. The private tab starts with none."},
     {t:"Private tabs block every cookie, even while open", why:"They accept cookies while open and forget them when closed."},
     {t:"The site has deleted her account", why:"Her account is fine. Only her browser’s note (the cookie) is missing."},
     {t:"Private tabs hide her visit from the site", why:"The site still sees the visit. It just has no cookie to tell it who she is."}
   ]},
   {id:"t1u5-q53", lesson:"t1u5-l7", level:3, q:"Sione blocks third-party cookies in Chrome. Which tracking can still work on him?", options:[
     {t:"Fingerprinting, and anything he does while signed in", ok:true, why:"Blocking third-party cookies closes one door. Fingerprinting needs no cookies, and signing in identifies him."},
     {t:"None: blocking them stops all tracking", why:"Pixels, fingerprinting and sign-ins still work."},
     {t:"Only third-party cookies in Incognito windows", why:"Incognito blocks third-party cookies too."},
     {t:"Only tracking by the sites he has never visited", why:"Sites he visits and signs in to can track him most easily."}
   ]},
   {id:"t1u5-q54", lesson:"t1u5-l2", level:2, q:"Amara pauses YouTube History in her Google Account. What happens to the videos she watched last year?", options:[
     {t:"They stay in her history until she deletes them or auto-delete removes them", ok:true, why:"Pausing stops new saving. Old activity stays until it is deleted."},
     {t:"They are deleted at once", why:"Deleting is a separate choice from pausing."},
     {t:"They are moved to her phone", why:"Pausing doesn’t move anything. The history stays in her account."},
     {t:"They become visible to other people", why:"Pausing doesn’t change who can see her history."}
   ]},
   {id:"t1u5-q55", lesson:"t1u5-l2", level:2, q:"Kenji wants only people who have his number to see his WhatsApp profile photo. Which choice fits?", options:[
     {t:"My contacts", ok:true, why:"Only people in his contacts can see it. Strangers can’t."},
     {t:"Everyone", why:"Anyone who gets his number, including strangers, could see it."},
     {t:"Nobody", why:"Then his contacts couldn’t see it either."},
     {t:"Turn on a private window", why:"A private window is a browser feature. It has nothing to do with WhatsApp’s audience settings."}
   ]},
   {id:"t1u5-q56", lesson:"t1u5-l2", level:2, q:"Before pasting text into an AI chat assistant, what should Priya remove?", options:[
     {t:"Her bank account number and her friend’s home address", ok:true, why:"What you type is sent to the company that runs the assistant. Account numbers and other people’s details don’t belong there."},
     {t:"The question she wants answered", why:"The assistant needs the question to help."},
     {t:"The tone she wants, such as friendly and short", why:"Instructions about tone are useful and not personal."},
     {t:"The general topic, such as “a birthday message”", why:"The topic isn’t personal data, and the assistant needs it."}
   ]},
   {id:"t1u5-q57", lesson:"t1u5-l8", level:2, q:"Hana’s camera app has location permission. She uploads the original photo file of her garden to a forum that keeps files unchanged. What can other people find?", options:[
     {t:"The GPS position in the file, which points to her home", ok:true, why:"The original file keeps its location metadata, and anyone who downloads it can map it."},
     {t:"Nothing, because forums always remove metadata", why:"Some sites remove it, but this forum keeps files unchanged."},
     {t:"Only the date, not the place", why:"The camera had location permission, so the GPS position is stored too."},
     {t:"Her phone number", why:"Photo metadata doesn’t include your phone number."}
   ]},
   {id:"t1u5-q58", lesson:"t1u5-l3", level:1, q:"What is a data-protection authority?", options:[
     {t:"The public office that enforces the data-protection law and takes complaints", ok:true, why:"It answers the public’s questions and acts when organizations ignore people’s rights."},
     {t:"The person inside a company who answers data questions", why:"That is a Data Protection Officer (DPO)."},
     {t:"A company that sells reports about people", why:"That is a data broker."},
     {t:"A court that hears only criminal cases", why:"The authority isn’t a criminal court. It enforces the data-protection law."}
   ]},
   {id:"t1u5-q59", lesson:"t1u5-l9", level:2, q:"Ana downloaded her data with a download tool. Why might she still write a data access request?", options:[
     {t:"Download tools may leave out the guesses made about her and the companies her data went to", ok:true, why:"A written request can ask for those too: why the data is used, who got it and where it came from."},
     {t:"Download tools are illegal in some countries", why:"They aren’t illegal. They just may not include everything."},
     {t:"A written request is the only way to get a free copy", why:"Download tools are free too."},
     {t:"Download tools delete the data after it is downloaded", why:"Downloading gives a copy and deletes nothing."}
   ]},
   {id:"t1u5-q60", lesson:"t1u5-l9", level:2, q:"Tomás writes a data access request. Which detail must he include so the organization can find his data?", options:[
     {t:"His name and his account email or customer number", ok:true, why:"Enough detail to find him is all that’s needed."},
     {t:"His reason for wanting the data", why:"No reason is needed, and the organization shouldn’t ask for one."},
     {t:"A copy of his passport, sent before they ask", why:"Send ID only if they ask, through their official channel, and only as much as needed."},
     {t:"The name of his lawyer", why:"No lawyer is needed to use your own rights."}
   ]},
   {id:"t1u5-q61", lesson:"t1u5-l4", level:2, q:"Kenji downloads a photo from a free stock photo site for his shop’s website. What should he check?", options:[
     {t:"That site’s own license page, because stock sites set their own rules", ok:true, why:"Many stock sites use their own license, not Creative Commons. It says what business use and credit it needs."},
     {t:"Nothing: free stock photos are in the public domain", why:"Free to download isn’t public domain. The photos are licensed under the site’s rules."},
     {t:"Only whether it shows a © symbol", why:"Copyright is automatic. A missing symbol tells him nothing."},
     {t:"Whether it has a Creative Commons badge, because all stock sites use CC", why:"Many stock sites use their own licenses instead."}
   ]},
   {id:"t1u5-q62", lesson:"t1u5-l4", level:2, q:"Lucía makes an image by typing one short prompt into an AI tool. What did the US Copyright Office say in January 2025 about material like this?", options:[
     {t:"Material made purely by AI isn’t protected, and prompts alone don’t make her the author", ok:true, why:"Only enough human creative input can be protected. Her own creative changes could be."},
     {t:"Whoever types the prompt owns full copyright in the image", why:"The Office said prompts alone aren’t enough for authorship."},
     {t:"It is protected once she adds a © symbol", why:"A symbol never creates copyright. Protection depends on human authorship."},
     {t:"It is protected only if she uses it commercially", why:"How she uses it doesn’t decide whether it is protected."}
   ]},
   {id:"t1u5-q63", lesson:"t1u5-l4", level:2, q:"Amir copies a poem by a poet who died in 1850 into his essay, as if he wrote it himself. Which is true?", options:[
     {t:"It is plagiarism, even though no copyright is broken", ok:true, why:"The poem is public domain, so copyright isn’t the problem. Presenting it as his own is dishonest."},
     {t:"It breaks copyright, because all poems are protected", why:"Copyright on this poem ended long ago."},
     {t:"It is fine, because the poem is in the public domain", why:"Public domain means no permission is needed, but he must still say who wrote it."},
     {t:"It breaks copyright only if he publishes the essay online", why:"Copyright isn’t the issue here. Plagiarism is, wherever he hands it in."}
   ]},
   {id:"t1u5-q64", lesson:"t1u5-l5", level:2, q:"Dmitri’s app timer for a video app runs out, and his phone offers to ignore the limit for today. What is the timer for?", options:[
     {t:"A pause, so he can decide on purpose whether to keep watching", ok:true, why:"Timers for adults are gentle reminders, not locks. The point is a moment to choose."},
     {t:"A lock that only a parent can open", why:"That is how parent-managed controls work, not an adult’s own app timer."},
     {t:"A punishment for using the app too much", why:"The lesson treats timers as reminders you chose, not punishments."},
     {t:"A way to make the app show fewer ads", why:"Timers limit time in the app. They don’t change the ads."}
   ]},
   {id:"t1u5-q65", lesson:"t1u5-l11", level:2, q:"Someone makes a fake profile with Mei’s name and photos, and messages her friends asking for money. What should she do?", options:[
     {t:"Save screenshots, report the profile as impersonation, and warn her friends not to send money", ok:true, why:"Evidence supports the report, the platform can remove the fake profile, and warning friends protects them."},
     {t:"Message the fake profile and ask them to stop", why:"Contacting the person rarely helps and gives them attention. Report instead."},
     {t:"Delete her own real account", why:"That doesn’t remove the fake profile, and she may lose evidence."},
     {t:"Pay a small amount so they go away", why:"Paying doesn’t stop impersonation and may lead to more demands."}
   ]},
   {id:"t1u5-q66", lesson:"t1u5-l11", level:1, q:"Which of these is sextortion?", options:[
     {t:"Someone threatens to send intimate images to your family unless you pay", ok:true, why:"Sextortion is blackmail with intimate images, real or fake."},
     {t:"A shop pressures you with a countdown that keeps restarting", why:"That is false urgency, a dark pattern."},
     {t:"Someone posts your home address after an argument", why:"That is doxxing."},
     {t:"A fake profile uses your photos and name", why:"That is impersonation."}
   ]}
  ]
});

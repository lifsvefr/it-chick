/* Track 1 · Unit 7 · Troubleshooting and getting help */
ICA.addUnit({
  id:"t1u7", track:"t1", n:7, title:"Troubleshooting and getting help", icon:"🛠️",
  blurb:"A calm, step-by-step method for fixing problems yourself, in eleven lessons. You practice it on devices that won’t start, run slowly or won’t connect, on apps and files that misbehave, and on accessories, cables and printers. Then you learn to ask for help well, spot fake support, and prepare for repairs.",
  goals:[
    "Use the six-step method that IT staff learn, in everyday words",
    "Find the cause when a device won’t start, runs slowly, drains its battery or can’t reach the internet",
    "Fix crashing apps, files that won’t open, sync errors and full storage",
    "Work through accessory problems: Bluetooth, sound and microphones, monitors, cables and printers",
    "Search errors, write a clear help request, spot tech-support scams, and prepare for a repair or factory reset"
  ],
  read:[
    {book:"wss", where:"Chapter 2, “Essentials of Software Applications for Business”, Section 2.1 “Software Basics”: “Installing and Maintaining Software”", note:"Short. It covers updates, troubleshooting, Help menus and contacting a software company for support."},
    {book:"wss", where:"Chapter 1, “Technology in Everyday Life and Business”, Section 1.2 “Computer Hardware and Networks”", note:"Background for Lessons 3 to 5, 8 and 9: how the parts of a computer and a network fit together."},
    {book:"ics", where:"Background reading: Chapter 2, “Computational Thinking and Design Reusability”, Section 2.1 “Computational Thinking”", note:"Written for computer science students. The parts on decomposition, pattern recognition and “Testing and Debugging” are the thinking behind a troubleshooting method."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Symptoms, causes and the six steps ===================== */
  {id:"t1u7-l1", title:"Symptoms, causes and the six steps", minutes:95,
   hook:{q:"IT support staff learn a six-step method for fixing problems. In which step does most of the work usually happen?", options:["Working out exactly what the problem is","Applying the fix","Swapping in new parts","Writing notes at the end"], answer:0, reveal:"**Working out exactly what the problem is.** What happens, where, since when, and what changed just before: a clear picture like that often points straight at the cause. This lesson shows the six steps and practices the first one, so you can stop trying things at random."},
   goals:[
     "Tell a symptom apart from its root cause",
     "Name the six steps of the troubleshooting method in everyday words",
     "Describe a problem clearly: what, where, when, what changed, and the exact message"
   ],
   learn:[
    {h:"Symptom and cause", body:[
      {lead:"Unit 1 gave you first aid: [[reboot|restart]], update, free some storage. That fixes a lot. This unit is for the problems that survive it."},
      "**Time for this lesson:** about 95 minutes in all: about 15 minutes of reading and about 80 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. Typing answers on a phone takes about 15 to 35 percent longer than most people expect, so allow for that.",
      "When first aid fails, people often try things at random. Sometimes it works. Often nobody knows which change helped, and sometimes things get worse.",
      "[[troubleshooting|Troubleshooting]] is a better way: a step-by-step search for the cause of a problem, and a fix that lasts. A good doctor works like this. They don’t give you the first medicine they think of. They ask about your symptoms and what happened recently, form an idea, test it, treat you, and then check that you got better.",
      "The doctor’s first job is to separate the [[symptom]] from the [[root-cause|root cause]]. The symptom is what you notice. The root cause is what is really wrong. A cough is a symptom. It can come from a cold, an allergy or something more serious, and each needs a different treatment. Tech problems work the same way:",
      {table:[
        ["Symptom you notice","Possible root causes"],
        ["“The internet is slow”","A weak Wi-Fi signal, a problem at the provider, one app downloading a huge update, too many browser tabs"],
        ["“My laptop won’t charge”","A damaged cable, a charger that’s too weak, a dirty port, a worn-out battery, a power strip that’s switched off"],
        ["“Nobody can hear me on calls”","Muted in the app, the wrong microphone chosen, a blocked permission, a headset mute switch, a dead headset battery"]
      ]},
      {key:"Fixing a symptom without finding its cause is guessing. A method turns guessing into a short, orderly search."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Write two possible root causes for each of these symptoms. Use a notes app or paper. Then read on.",
      {ol:["“My phone’s battery is empty by lunchtime.”","“The printer says it’s offline.”","“My photos don’t appear on my other phone.”"]},
      {h:"Answer to Your turn 1"},
      {table:[
        ["Symptom","Possible root causes (any two)"],
        ["Battery empty by lunchtime","An app running all the time in the background; an old, worn battery; weak mobile signal, so the phone searches for a network; very bright screen"],
        ["Printer says offline","The printer is switched off; it joined a different Wi-Fi network; a stuck print job; a loose USB cable"],
        ["Photos missing on the other phone","Syncing is turned off or paused; the cloud storage is full; one phone is signed in to a different account; no internet connection"]
      ]},
      "If your causes are different but could really produce the symptom, they count. One symptom almost always has several possible causes. That is why you need a method."
    ]},
    {h:"The six steps", body:[
      "IT support staff around the world learn the same method. CompTIA, an organization that writes widely used IT exams, lists it in six steps. Its wording is formal, so here it is in everyday words:",
      {fig:'<svg viewBox="0 0 340 412"><defs><marker id="m71" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="10" y="10" width="226" height="46" rx="9" stroke-width="2"/><text x="123" y="29" text-anchor="middle">1 · Identify the problem</text><text class="s" x="123" y="46" text-anchor="middle">symptoms, what changed, reproduce</text><path class="d-ink" d="M123,57 L123,76" stroke-width="2" marker-end="url(#m71)"/><rect class="d-rose" x="10" y="78" width="226" height="46" rx="9" stroke-width="2"/><text x="123" y="97" text-anchor="middle">2 · Theory of probable cause</text><text class="s" x="123" y="114" text-anchor="middle">question the obvious, research</text><path class="d-ink" d="M123,125 L123,144" stroke-width="2" marker-end="url(#m71)"/><rect class="d-gold" x="10" y="146" width="226" height="46" rx="9" stroke-width="2"/><text x="123" y="165" text-anchor="middle">3 · Test the theory</text><text class="s" x="123" y="182" text-anchor="middle">one change at a time</text><path class="d-ink" d="M123,193 L123,212" stroke-width="2" marker-end="url(#m71)"/><rect class="d-sage" x="10" y="214" width="226" height="46" rx="9" stroke-width="2"/><text x="123" y="233" text-anchor="middle">4 · Plan and fix</text><text class="s" x="123" y="250" text-anchor="middle">check side effects, or escalate</text><path class="d-ink" d="M123,261 L123,280" stroke-width="2" marker-end="url(#m71)"/><rect class="d-lup" x="10" y="282" width="226" height="46" rx="9" stroke-width="2"/><text x="123" y="301" text-anchor="middle">5 · Verify, then prevent</text><text class="s" x="123" y="318" text-anchor="middle">does everything work now?</text><path class="d-ink" d="M123,329 L123,348" stroke-width="2" marker-end="url(#m71)"/><rect class="d-panel" x="10" y="350" width="226" height="46" rx="9" stroke-width="2"/><text x="123" y="369" text-anchor="middle">6 · Document</text><text class="s" x="123" y="386" text-anchor="middle">what you found, did, learned</text><path class="d-ink" d="M237,171 L316,171 L316,103 L240,103" stroke-width="2" fill="none" marker-end="url(#m71)"/><text class="s" x="276" y="124" text-anchor="middle">not</text><text class="s" x="276" y="139" text-anchor="middle">confirmed?</text><text class="s" x="276" y="154" text-anchor="middle">new theory</text></svg>', alt:"Six boxes stacked from top to bottom, with arrows. First, identify the problem (symptoms, what changed, reproduce). Second, theory of probable cause (question the obvious, research). Third, test the theory (one change at a time). Fourth, plan and fix (check side effects, or escalate). Fifth, verify, then prevent. Sixth, document. An arrow loops from step 3 back to step 2, labeled: not confirmed? new theory.", cap:"The six steps. If a test doesn’t confirm your idea, go back to step 2 with a new one."},
      {table:[
        ["Step (CompTIA’s name)","In everyday words"],
        ["1 Identify the problem","What exactly is happening, where, since when, and what changed just before?"],
        ["2 Establish a theory of probable cause","What is the most likely cause? Start with the obvious and the cheap to check."],
        ["3 Test the theory","Check that one idea with one small change, and watch the result."],
        ["4 Plan and implement the fix","Decide on the fix, think about what it might break, then do it."],
        ["5 Verify, and prevent","Does everything work now? Can you stop it happening again?"],
        ["6 Document","Write down what you found and did, so next time is faster."]
      ]},
      "A **theory** here just means your best guess at the cause, one you can test. If a test shows the guess was wrong, you haven’t failed: you have ruled something out. Go back to step 2 with the next guess.",
      "This lesson practices step 1. The next lesson covers steps 2 to 6."
    ]},
    {h:"Step 1 up close: describe it exactly", body:[
      "Most of the work happens in step 1. A clear picture of the problem often points straight at the cause. Ask yourself five questions, and write down the answers:",
      {list:[
        "**What exactly happens?** Not “it’s broken” but “the photo app closes as soon as I open an album”.",
        "**Where does it happen?** One app or all apps? One website or every site? One device or every device at home? This is the problem’s **scope**: how far it reaches.",
        "**When did it start?** Today, after a trip, slowly over months?",
        "**What changed just before?** An update, a new app, a new charger, a moved router, a dropped phone. Problems very often follow changes.",
        "**Is there an exact message?** Copy the [[error-message|error message]] word for word, including any [[error-code|error code]] (a short number or code such as `0x80070070`), or take a [[screenshot]]."
      ]},
      "Then try to [[reproduce]] the problem: can you make it happen again on purpose? If you can, you can test fixes, because you can check whether the problem goes away. Problems that come and go are harder. For those, note the time and what you were doing each time. Look for a pattern: only on battery, only in one room, only when one app is open.",
      {ex:"Kenji’s video freezes during online meetings.\n\nWhat exactly? The picture freezes for a few seconds; the sound keeps going.\nWhere? Only in meetings, and only on his laptop. His phone is fine on the same Wi-Fi.\nWhen? For about a week.\nWhat changed? He moved his desk to the spare room last week.\nReproduce? Yes: it happens in every meeting in that room, never in the kitchen.\n\nThe scope (only the laptop, only one room) and the change (the move) point to a weak Wi-Fi signal in the new room, not a broken laptop or meeting app.", label:"Worked example: describing a problem"},
      {tip:"Start your notes before you change anything. Once you start fixing, it’s easy to forget what the problem looked like at the start."},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Mei says: “My tablet is broken.” When you ask questions, you learn these facts, in no particular order: the tablet is fine on Wi-Fi at home; she installed a new keyboard app on Saturday; since Sunday, typing in every app is slow and letters appear late; her phone types normally; there is no error message.",
      "Write Mei’s step 1 description under the five headings: What exactly, Where, When, What changed, Exact message. Then write one sentence: which cause does it point to?",
      {h:"Answer to Your turn 2"},
      {table:[
        ["Heading","Mei’s answer"],
        ["What exactly","Typing is slow and letters appear late"],
        ["Where","In every app on the tablet; her phone is fine"],
        ["When","Since Sunday"],
        ["What changed","A new keyboard app on Saturday"],
        ["Exact message","None"]
      ]},
      "It points to the new keyboard app. The problem appears in every app (so it isn’t one app), only on the tablet, and it started the day after the change. “Fine on Wi-Fi at home” is not a clue here: typing doesn’t need the internet. Leaving out facts that don’t matter is part of the skill."
    ]},
    {h:"Your own problem, described", body:[
      "A good description is short. Five lines are enough. It is also the start of the help request you will learn to write in Lesson 10, so the effort is not wasted.",
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Pick a small problem you have had with any device in the last few months. It can be solved already. Write the five step 1 lines for it, as you did for Mei. Then check your lines:",
      {list:[
        "**What exactly** describes something you could see or hear, not a feeling such as “it’s weird”.",
        "**Where** says one app or all, one device or several.",
        "**When** gives a day or a time, even a rough one.",
        "**What changed** names one thing, or says “nothing I know of”.",
        "**Exact message** is copied word for word, or says “none”."
      ]},
      "If a line fails its check, rewrite it. Keep this note: you will use it again in the next lesson and in Lesson 10."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Troubleshooting is for technical people.”** The method is mostly careful looking and changing one thing at a time.",
        "**“If it’s fixed, it doesn’t matter what fixed it.”** If you don’t know the cause, you can’t prevent it, and the problem may return at a worse time.",
        "**“The error message is just noise.”** Its exact words are often the fastest route to the answer.",
        "**“It happens randomly, so there’s nothing to find.”** Problems that come and go usually have a pattern. Notes reveal it."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l1-x2", after:0, type:"sort", q:"Sort each statement: is it a symptom (what someone notices) or a root cause (what is really wrong)?", buckets:["Symptom","Root cause"], items:[
      {t:"“My phone dies by lunchtime.”", b:0, why:"This is what the person notices. The cause could be an old battery, an app running all the time, or a weak signal."},
      {t:"A video app is stuck running in the background and using the processor all the time.", b:1, why:"This explains why the battery drains and the phone feels warm. It’s a cause you can fix."},
      {t:"“The printer says it’s offline.”", b:0, why:"A message the user sees. Causes include the printer being on a different Wi-Fi network, being switched off, or a stuck print job."},
      {t:"The printer joined the neighbor’s guest Wi-Fi instead of the home network.", b:1, why:"This explains the “offline” message: the laptop and printer are on different networks."},
      {t:"“Everything is really slow today.”", b:0, why:"A symptom with many possible causes, from a big update downloading to a nearly full drive."},
      {t:"The USB-C cable only supports slow charging, so the laptop uses power faster than it charges.", b:1, why:"A specific cause you can test: swapping the cable would confirm it."}
    ]},
    {id:"t1u7-l1-x1", after:1, type:"order", q:"Put the six steps of the troubleshooting method in order.", items:[
      {t:"Identify the problem", why:"First, find out exactly what is happening, where, and what changed. Everything else depends on this."},
      {t:"Form a theory of the likely cause (question the obvious)", why:"Second, form a guess you can test, starting with the obvious and cheap to check."},
      {t:"Test the theory", why:"Third, check the guess. If it isn’t confirmed, go back and form a new one."},
      {t:"Plan the fix and carry it out", why:"Fourth, once the cause is confirmed, plan the fix (and what it might break), then do it."},
      {t:"Verify that everything works, and prevent a repeat", why:"Fifth, check that everything works, not only the original symptom."},
      {t:"Document what you found and did", why:"Last, record what you found and did, so the next fix is faster."}
    ]},
    {id:"t1u7-l1-x9", after:2, type:"mcq", q:"Sione’s laptop speakers crackle. Which of these facts tells him the most about the problem’s scope?", options:[
      {t:"The crackle happens in every app, but not through his headphones", ok:true, why:"Scope means how far the problem reaches. “Every app” rules out one app; “not through headphones” points at the speakers or their settings. Two clues in one fact."},
      {t:"The laptop is three years old", why:"Age can matter, but it says nothing about where the problem reaches."},
      {t:"He thinks it started some time last month", why:"That is the “when” question, not the scope. It is useful, but less specific."},
      {t:"He has already restarted the laptop once", why:"That is something he tried. It belongs in his notes, but it doesn’t describe the scope."}
    ]},
    {id:"t1u7-l1-x7", after:3, type:"mcq", q:"Which note about a phone problem would help a helper the most?", options:[
      {t:"“Phone, Android 15. Since Tuesday the camera app closes when I switch to video. Photos work. Started after installing a new filter app. Restarted twice; no change.”", ok:true, why:"It has the device and system, the exact symptom and its scope (video only), when it started, what changed, and what was already tried. A helper can go straight to testing the new filter app."},
      {t:"“My phone is broken again, please help as soon as possible.”", why:"It gives no device details, no symptom, no timing and nothing tried. Anyone helping must start from zero."},
      {t:"“Camera not working. Tried everything.”", why:"“Not working” and “tried everything” hide the useful details: what exactly fails and which steps were taken."},
      {t:"“I think it’s a virus. Can you reinstall Android?”", why:"It jumps to a guess and a drastic fix without the facts that would let anyone test it."}
    ]}
   ],
   apply:{intro:"Get the facts that every helper asks for, and start a place to keep your notes.", tasks:[
     {t:"Find your device’s exact model and system version (works on a phone; the Windows steps need a computer; about 10 minutes)", how:{
       win:["Windows 10 and 11: open **Settings → System → About**. (Windows 10 reached end of support in October 2025. Home PCs get security updates only if they are enrolled in Extended Security Updates, which Microsoft says runs until October 12, 2027 at the time of writing; Unit 3 explains how to enroll. If your PC still runs Windows 10, plan to move to Windows 11 or another supported system. Menus in this unit can have other names on Windows 10. If a path doesn’t match, type the word in bold into the search box in Settings.)","Write down the **Edition** and **Version** under Windows specifications, and the processor and installed RAM.","Expected: something like “Windows 11 Home, version 24H2” (on an older PC, “Windows 10 Home, version 22H2”)."],
       mac:["Choose **Apple menu → About This Mac**.","Write down the model name, the chip or processor, and the macOS version."],
       chromeos:["Open **Settings → About ChromeOS**.","Write down the ChromeOS version. The model is usually printed on the bottom of the Chromebook or its box."],
       phone:["iPhone: **Settings → General → About** shows the model name and iOS version.","Android: **Settings → About phone** shows the model and the Android version (sometimes under **Software information**). Names vary by maker; if you can’t find it, search Settings for “Android version”.","Expected: something like “Pixel 8, Android 16” or “Galaxy A54, Android 15”."]
     }},
     {t:"Start a troubleshooting log (works on a phone, about 10 minutes)", write:"Date · Device and system · What exactly · Where · When it started · What changed · Exact message", how:["Make a note called “Troubleshooting log” in a notes app that syncs to your account, so you can reach it from another device if this one breaks.","Type seven headings into it, one per line. First **Date** and **Device and system** (from task 1). Then the five step 1 headings from this lesson:**What exactly**, **Where**, **When it started**, **What changed**, **Exact message**.","Add the problem from Your turn 3 as the first entry. The next lesson adds the rest of the headings: tests, fix and result."]}
   ], proof:"Your device’s model and system version written down, and a log with one entry under the seven headings (date, device and system, and the five step 1 headings)."},
   read:[
     {book:"ics", where:"Background reading: Chapter 2, Section 2.1 “Computational Thinking”: “Decomposition”, “Logical Thinking and Pattern Recognition” and “Testing and Debugging”"},
     {book:"wss", where:"Chapter 2, Section 2.1 “Software Basics”: “Installing and Maintaining Software” (troubleshooting as part of being a software user)"}
   ]
  },
  /* ===================== LESSON 2 · Test one change at a time ===================== */
  {id:"t1u7-l6", title:"Test one change at a time, then write it down", minutes:95,
   hook:{q:"Hana’s laptop wouldn’t connect to Wi-Fi. She changed four settings at once, and now it works. What did she lose?", options:["Nothing: it works","The chance to know which change fixed it","Her Wi-Fi password","Her files"], answer:1, reveal:"**She can’t tell which change fixed it.** So she can’t prevent it next time, and she may have left changes behind that weren’t needed. This lesson covers steps 2 to 6: guessing well, testing one change at a time, fixing safely, and writing it down."},
   goals:[
     "Order your guesses by how likely and how cheap to check they are",
     "Use a swap test, and change one thing at a time",
     "Verify a fix, prevent a repeat, and know when to hand the problem on",
     "Write a complete troubleshooting note"
   ],
   learn:[
    {h:"Guess well: likely and cheap first", body:[
      {lead:"In step 2 you choose what to test first. A good order saves a lot of time."},
      "**Time for this lesson:** about 95 minutes in all: about 15 minutes of reading and about 80 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. Allow extra time if you type on a phone.",
      "A [[hypothesis-tech|theory of probable cause]] is your best guess at the root cause, one you can test. Order your guesses by two things: how **likely** each one is, and how **cheap** it is to check. A loose cable is both likely and quick to check. So it comes before “the laptop’s main circuit board has failed”.",
      "CompTIA’s step 2 says **question the obvious**. Professionals check the obvious first because it is so often the answer. Is it plugged in and switched on? Is the volume up? Is airplane mode on? Is the monitor set to the right input? Is the app muted? Nobody is too experienced to check these.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Tomás’s laptop won’t charge. Write three guesses about the cause, in the order you would test them. Next to each, write the quickest test. Then read on.",
      {h:"Answer to Your turn 1"},
      {table:[
        ["Guess, in order","Quickest test"],
        ["1. The outlet or power strip is off","Plug a lamp or phone charger into the same outlet"],
        ["2. The cable or charger is faulty","Try another charger and cable that work"],
        ["3. The laptop’s charging port is dirty or damaged","Look inside the port with a light; try another port if it has two"],
        ["Later: the battery is worn out","Check the battery health in the system’s settings, or ask a repair shop"]
      ]},
      "Your exact order may differ a little. What matters is that the cheap checks (outlet, cable, charger) come before the expensive ones (battery, repair)."
    ]},
    {h:"Swap tests: one change at a time", body:[
      "The most useful test is a [[swap-test|swap test]]. Change one part for one you know works, and see whether the problem follows it.",
      {table:[
        ["Swap test","If the problem goes away","If the problem stays"],
        ["A different cable or charger","The first cable or charger is likely faulty","The cable wasn’t the cause; look elsewhere"],
        ["The accessory on another device","Your first device or its settings are likely the cause","The accessory itself is likely the cause"],
        ["Mobile data instead of Wi-Fi","The home network or provider is likely the cause","The device is likely the cause"],
        ["Another app or browser","That app, or its settings, is likely the cause","The cause is shared: the system, the account or the network"]
      ]},
      "Make **one change at a time**, then test. If you change three settings at once and the problem disappears, you don’t know which one fixed it. If a change makes no difference, undo it before you try the next one. That way you don’t leave behind changes nobody can explain.",
      {warn:"Before any change that could lose data (resetting an app, reinstalling, a factory reset), make sure your important files are backed up. Unit 2 shows how: {{backup}}."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Do a real swap test. On your phone, open any website on Wi-Fi. Then turn Wi-Fi off, so the phone uses mobile data, and open the same site. Turn Wi-Fi back on afterward. (No mobile data? Use two different websites instead.) Write one line: what changed, and what the result tells you.",
      ]},
    {h:"Answer to Your turn 2", body:[
      {table:[
        ["What you saw","What it tells you"],
        ["The site opened both ways","Both paths work. If a problem appears later on only one path, you know where to look"],
        ["It opened on mobile data, not on Wi-Fi","The phone is fine. The home network or the provider is the suspect"],
        ["It failed both ways","The phone or the website is the suspect, not the home network"]
      ]},
      "You changed one thing (the network) and kept everything else the same. That is what makes the result mean something."
    ]},
    {h:"Plan, fix, verify, prevent", body:[
      "Once a test confirms the cause, **plan** the fix before you do it. Ask: what could this fix break or delete? Do I need a password or an administrator account? Is this a work or school device, where IT staff should make the change?",
      "If the answer is beyond you, [[escalation|escalate]]. That means handing the problem, with your notes, to someone with more skill or access: a help desk, a repair shop, or a friend who knows more. Escalating is part of the method, not a failure.",
      "After the fix, **verify**. That means more than “the error is gone”. Do the original task again. Check that related things still work: if you reinstalled a printer, print from two apps; if you changed Wi-Fi settings, check that other devices still connect.",
      "Then think about **prevention**. If a full drive caused the problem, turn on automatic cleanup. If a cheap cable caused it, label it or throw it out. If an update fixed it, make sure updates are automatic.",
      {ex:"Amara’s printer stopped printing from her laptop. Other laptops at home print fine, so the scope is her laptop.\nGuess: a stuck job in the print queue (the list of documents waiting to print). Test: she opens the queue and sees one job marked “Error”. Guess confirmed.\nPlan and fix: canceling that job loses nothing. She cancels it.\nVerify: she prints a test page, then a document from another app. Both work.\nPrevent: the error happened when the printer ran out of paper in the middle of a job, so she now checks the paper before long print jobs.\nDocument: one entry in her log, with the date.", label:"Worked example: all six steps in five minutes"}
    ]},
    {h:"Write it down", body:[
      "Step 6 feels optional, but it turns one lucky fix into a skill. A short note helps when the problem returns, helps anyone you ask, and can support a warranty claim.",
      {ex:"Date: 2026-11-05\nDevice: laptop, Windows 11 Home 24H2\nWhat exactly: video freezes in meetings; sound continues\nWhere: laptop only, spare room only\nWhen: since last week\nWhat changed: desk moved to spare room\nExact message: none\nTests: phone fine on same Wi-Fi; laptop fine in kitchen\nCause: weak Wi-Fi signal in spare room\nFix: moved the router to the hallway\nVerified: two meetings without freezing", label:"A troubleshooting note", mono:true},
      "Capture evidence while the problem is visible: a screenshot of the error, a photo of the screen if you can’t take a screenshot, or a short screen recording. Devices also keep their own records of events and errors, called [[log-file|log files]]. Support staff may ask for them. On Windows 10 and 11, **Reliability Monitor** (search Start for “reliability history”) shows a timeline of crashes and updates.",
      {h:"Your turn 3 · works on a phone · about 12 minutes"},
      "Go back to the log entry you started in the last lesson. Add four headings: **Tests**, **Cause**, **Fix**, **Verified**. Fill them in for your problem. If you never solved it, write what you would test first, and “not yet” under the others.",
      "Check: every test changed only one thing; **Verified** says how you checked, not only “yes”. Compare the shape with the note above: eleven short lines."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Checking the obvious is insulting.”** Professionals do it first, because loose cables, mute buttons and airplane mode cause so many problems.",
        "**“Changing several things at once is faster.”** It feels faster, but you end up not knowing the cause.",
        "**“Reinstalling everything is the thorough option.”** It’s the drastic option. It can lose data, and it can’t fix a bad cable or a weak signal.",
        "**“Asking for help means I failed.”** Escalating with good notes is step 4 of the method."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l1-x3", after:0, type:"mcq", q:"Tomás’s desktop computer shows a black screen this morning. The power light is on and he can hear the fan. Using “question the obvious”, what should he check first?", options:[
      {t:"That the monitor is on, plugged in and set to the right input", ok:true, why:"The computer seems to be running, so the obvious, cheap checks are on the display side: the monitor’s power, its cable and its input setting. These take a minute and are common causes."},
      {t:"Reinstall the operating system", why:"That’s drastic, slow and risky for his data, and nothing yet suggests the system is the problem. Obvious checks come first."},
      {t:"Order a new graphics card (the part that draws the picture)", why:"Possible, but expensive and far less likely than a loose cable or the wrong input. Test cheap guesses before expensive ones."},
      {t:"Search online for “black screen” and follow the first fix he finds", why:"Without describing the problem first, a random fix may not match his situation and could make it worse."}
    ]},
    {id:"t1u7-l1-x5", after:2, type:"match", q:"Match each swap test with what it tells you when the problem goes away.", pairs:[
      ["Headphones work fine when plugged into a different phone.","The first phone or its settings are the likely cause","The headphones worked elsewhere, so they aren’t the problem. Look at the first phone’s settings, port or permissions."],
      ["The laptop charges normally with a friend’s charger and cable.","The original charger or cable is the likely cause","Swapping the power parts fixed it, so the original charger or cable is suspect."],
      ["A website loads on mobile data but not on home Wi-Fi.","The home network or provider is the likely cause","The device and the website both work; the break is in the home network path."],
      ["A document opens in a different app but not in the usual one.","The usual app or its settings are the likely cause","The file is readable, so the original app (or its version or settings) is the suspect."]
    ]},
    {id:"t1u7-l1-x4", after:2, type:"mcq", q:"Hana’s laptop wouldn’t connect to Wi-Fi. She updated the Wi-Fi software, turned off a security app, changed a network setting and restarted the router, all at once. Now it works. What’s the main problem with her approach?", options:[
      {t:"She can’t tell which change fixed it", ok:true, why:"Right. Changing one thing at a time tells you the real cause. Now she doesn’t know which of the four changes mattered, so she can’t prevent a repeat, and she may have left changes behind that weren’t needed."},
      {t:"Nothing: the problem is fixed, so the method worked", why:"It’s fixed for now, but without knowing the cause she can’t prevent it, and next time she’ll have to guess again."},
      {t:"She should have reinstalled Windows instead", why:"That’s far more drastic and would also hide the cause. The issue is changing several things at once."},
      {t:"Restarting a router can never fix Wi-Fi problems", why:"Restarting the router fixes many connection problems. It may well have been the fix, but she can’t know."}
    ]},
    {id:"t1u7-l1-x6", after:3, type:"order", q:"Lucía’s laptop has no sound from its speakers. Put her troubleshooting in a sensible order.", items:[
      {t:"Note exactly what happens: no sound from any app, since this morning, after an update installed overnight.", why:"Identify the problem first: the scope (all apps) and the change (an overnight update) are useful clues."},
      {t:"Check the obvious: volume level, mute key, and which output device is chosen.", why:"Question the obvious before deeper guesses. A changed output device or mute is common and quick to check."},
      {t:"Test one guess: plug in headphones to see whether sound works through them.", why:"A swap test. If headphones work, the speakers or their settings are suspect; if not, the problem is shared, such as the sound software."},
      {t:"Apply the fix she planned (for example, removing the overnight update), after checking it won’t delete files.", why:"Only after a test points to a cause does she plan and apply a fix, checking what it might break."},
      {t:"Play sound in two different apps and restart to check it stays fixed, then write a short note.", why:"Verify and document. Testing more than one app confirms the fix is complete."}
    ]},
    {id:"t1u7-l1-x8", after:4, type:"explain", q:"Your laptop’s sound has stopped working. Explain why you should change one thing at a time and test after each change, rather than trying several fixes at once.", hint:"If the sound comes back after three changes, which one fixed it?", model:"Each change is a test of one guess about the root cause. Suppose I turn up the volume, swap the headphones and reinstall the sound software all at once, and the sound comes back. I don’t know which change fixed it, so I can’t prevent it or fix it quickly next time. I may also have changed things that didn’t need changing. Changing one thing and testing tells me clearly whether that guess was right. If a change makes no difference, I undo it before the next one.", points:["Says each change tests one guess about the cause", "Says several changes at once hide which one worked", "Mentions undoing a change that made no difference", "Uses an example such as the sound problem"]}
   ],
   apply:{intro:"Practice the steps on something real, and set up quick ways to capture evidence.", tasks:[
     {t:"Capture evidence (works on a phone, about 10 minutes)", how:{
       win:["Windows 10 and 11: press [[kbd:Win]] + [[kbd:Shift]] + [[kbd:S]] to take a screenshot of part of the screen. Windows 11’s Snipping Tool can also record the screen; on Windows 10, the Xbox Game Bar ([[kbd:Win]] + [[kbd:G]]) can record one app window.","Take a screenshot of **Settings → System → About** and save it in your log."],
       mac:["Press [[kbd:Shift]] + [[kbd:Cmd]] + [[kbd:5]]. The toolbar lets you take a screenshot or record the screen.","Take a screenshot of **About This Mac** and save it in your log."],
       chromeos:["Press [[kbd:Shift]] + [[kbd:Ctrl]] + the Show windows key (top row, a rectangle with two lines beside it). The toolbar lets you take a screenshot or record the screen.","Take a screenshot of **Settings → About ChromeOS**."],
       phone:["Take a screenshot of your phone’s **About** page (from the last lesson) and add it to your log.","Find screen recording too: on iPhone it is a control in Control Center (you may need to add it in Control Center’s edit view); on most Android phones it is a **Screen record** tile in Quick Settings. Record five seconds, then delete it."]
     }},
     {t:"Run a full case (works on a phone, about 15 minutes)", how:["Choose a small, safe problem you have now: a slow app, a Bluetooth speaker that connects late, a website that loads badly.","Write step 1 (the five lines), then three guesses in order of likely and cheap.","Test the first guess with one change. Write the result. Undo the change if it made no difference.","Keep going until something works or you run out of guesses. Then fill in Cause, Fix and Verified, or write “escalate” and who you would ask."], write:"Your full log entry for the case"}
   ], proof:"A complete log entry with all eleven headings, and a screenshot saved with it."},
   read:[
     {book:"ics", where:"Background reading: Chapter 2, Section 2.1 “Computational Thinking”: “Testing and Debugging”"}
   ]
  },
  /* ===================== LESSON 3 · Won’t turn on or start ===================== */
  {id:"t1u7-l2", title:"When it won’t turn on or start", minutes:85,
   hook:{q:"Your laptop’s fan spins and a light comes on, but the screen stays black. Which kind of “won’t turn on” is this?", options:["No power at all","Power, but no picture","A failed startup","A dead battery"], answer:1, reveal:"**Power, but no picture.** Lights and a fan mean power is reaching the laptop. So you check the display side first, not the charger. “It won’t turn on” can mean three different problems, and each has its own first checks."},
   goals:[
     "Tell apart no power, no picture and a failed startup, and check each one",
     "Force a stuck device to restart",
     "Explain what safe mode tells you, and what recovery tools are for",
     "Know when to stop and get help to avoid losing data"
   ],
   learn:[
    {h:"Three kinds of “won’t turn on”", body:[
      {lead:"“It won’t turn on” can mean three quite different things. Working out which one you have saves a lot of time."},
      "**Time for this lesson:** about 85 minutes in all: about 15 minutes of reading and about 70 minutes of practice. Your turns 1 and 2 **work on a phone**; Your turn 3 **needs a computer** (Windows, Mac or Chromebook). Allow extra time if you type on a phone.",
      {table:[
        ["What you see","What it suggests","First checks"],
        ["Nothing at all: no lights, no fan, no sound, no vibration","No power is reaching the device, or the battery is completely empty","Outlet, cable, charger, power strip switch; charge for a while; hold the power button"],
        ["Lights, fan or sounds, but a black screen","The device runs but you can’t see it","Brightness, external monitor power, cable and input"],
        ["It starts, then stops, freezes or restarts again and again","Something goes wrong while the system loads","Unplug accessories, then safe mode or recovery tools (below)"]
      ]},
      "For **no power**, check the power chain one link at a time: the outlet (try a lamp in it), the power strip’s switch, the cable, the charger, the port. Swap in ones you know work. A completely empty battery may need time. Apple advises charging an iPhone that won’t turn on for an hour before trying again.",
      "Next, try a [[forced-restart|forced restart]]. This turns a stuck device off without the usual shutdown. Holding the power button for about 10 seconds turns off most stuck computers. Phones have their own button combinations, and they differ by model: an iPhone with Face ID uses volume up, volume down, then a long press of the side button. On Android it varies by maker; often you hold the power button, or power and a volume button, for up to a minute. Your maker’s support site has the exact steps for your model.",
      "For a **black screen**, question the obvious: is the brightness all the way down? Is an external monitor switched on, firmly cabled and set to the right input? On Windows, pressing [[kbd:Win]] + [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:B]] restarts the graphics software and can bring a picture back.",
      {warn:"Stop and get help if there is a burning smell, smoke, a swollen battery, liquid damage, or a device too hot to hold. Unplug it only if that is safe. Unit 1’s {{device-first-aid}} entry explains what to do."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "For each case, write which kind of “won’t turn on” it is, and the first thing you would check.",
      {ol:["Priya’s phone shows nothing and doesn’t vibrate. It was at 3% last night and she forgot to charge it.","Dmitri’s desktop shows the maker’s logo, then restarts, again and again.","Ana’s laptop light is on and the keyboard lights up, but the screen is black."]},
      {h:"Answer to Your turn 1"},
      {table:[
        ["Case","Kind","First check"],
        ["Priya","No power (empty battery)","Charge it for up to an hour with a charger and cable that work, then try again"],
        ["Dmitri","A failed startup","Unplug accessories (USB drives, printers), then try again; next, safe mode or recovery tools"],
        ["Ana","Power, but no picture","Turn up the brightness; if a monitor is attached, check its power, cable and input"]
      ]}
    ]},
    {h:"Safe mode: start with only the essentials", body:[
      "When a device starts but misbehaves, the cause may be something extra that loads with it: an app that starts automatically, a [[driver]] (the small program that lets the system use a piece of hardware), or a browser extension. [[safe-mode|Safe mode]] starts the system with only its essential parts. It is like a restaurant opening with only the core kitchen staff, to see whether the problem is the kitchen or one of the extra helpers.",
      {key:"If a problem **disappears** in safe mode, something extra that loads at startup is the likely cause. If it **stays**, look at the core system or the hardware."},
      "Safe mode doesn’t delete your files. To leave it, restart normally. How you get there depends on the device:",
      {table:[
        ["Device","How to start in safe mode"],
        ["Windows 10 and 11","From the recovery tools (next section): **Troubleshoot → Advanced options → Startup Settings → Restart**, then press **4** for Safe Mode"],
        ["Mac","Apple silicon: shut down, hold the power button until startup options appear, select your disk, hold [[kbd:Shift]] and click **Continue in Safe Mode**. Intel: start up and hold [[kbd:Shift]] until the login window appears. On both kinds of Mac, **Safe Boot** then shows in the menu bar of the login window (not after you sign in)"],
        ["Android","Varies by maker. First open the power-off menu: on some phones, hold the power button; on Pixel and newer Samsung phones, press the power button and a volume button together, or tap the power icon in Quick Settings. Then touch and hold **Power off** (or **Restart**) until a safe mode message appears. “Safe mode” then shows at the bottom of the screen"],
        ["iPhone and Chromebook","No safe mode you can choose. On a Chromebook, turn off browser extensions one at a time; on an iPhone, update iOS and remove recently added apps"]
      ]},
      {tip:"On Android, safe mode can remove some Home screen widgets. Take a screenshot of your Home screen first, so you can put them back."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Oluwaseun’s laptop shows error pop-ups a minute after every sign-in. He starts it in safe mode, and the pop-ups don’t appear. Write two sentences: what this result tells him, and what he should test next.",
    ]},
    {h:"Answer to Your turn 2", body:[
      {table:[
        ["Question","Model answer"],
        ["What it tells him","Something extra that loads at startup causes the pop-ups, such as an app that starts automatically. The hardware and the core system are probably fine"],
        ["What to test next","Restart normally, then turn off startup apps one at a time (and remove recently installed software), testing after each, until the pop-ups stop"]
      ]}
    ]},
    {h:"Recovery tools, and when to stop", body:[
      "A [[recovery-environment|recovery environment]] is a separate set of repair tools that can run even when the main system won’t start. On Windows, if startup fails several times in a row, Windows opens it by itself. You can also open it from Windows: **Settings → Update & Security → Recovery** on Windows 10 (**Settings → System → Recovery** on Windows 11), then **Advanced startup → Restart now**.",
      "Its most useful tools are **Startup Repair**, **Uninstall Updates** (for problems that began straight after an update), **System Restore**, safe mode, and **Reset this PC** (Lesson 11).",
      "Some of these tools may ask for a [[bitlocker-key|BitLocker recovery key]]. BitLocker (on some PCs called **device encryption**) scrambles everything on the drive, so a thief can’t read it. The recovery key is a long number that unlocks the drive if Windows can’t. If you sign in with a Microsoft account, the key is usually saved in that account online. Find out where yours is **before** you need it: Apply task 2 shows how.",
      {warn:"Stop and ask a repair shop before you try more fixes if: the computer makes clicking or grinding sounds, it keeps asking to repair the disk, it was dropped or got wet, or files you need have no backup. Each extra attempt can make lost data harder to recover."},
      {h:"Your turn 3 · needs a computer · about 8 minutes"},
      "Find the recovery tools on your computer, but **don’t press any restart or reset button**. Windows 10: **Settings → Update & Security → Recovery**. Windows 11: **Settings → System → Recovery**. Mac: choose **Apple menu → About This Mac** and write whether it lists a **Chip** (Apple silicon) or a **Processor** (Intel). Chromebook: open **Settings → About ChromeOS**. Write down every option or fact you see.",
      {h:"Answer to Your turn 3"},
      {table:[
        ["Device","Expected"],
        ["Windows 10","**Reset this PC** and **Advanced startup**, and sometimes **Go back to the previous version**"],
        ["Windows 11","**Reset this PC** and **Advanced startup**, and sometimes **Go back** or a fix-problems option"],
        ["Mac","Either “Chip” (for example Apple M2) or “Processor” (Intel). That tells you which safe mode steps above are yours"],
        ["Chromebook","The ChromeOS version, and a **Check for updates** button"]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Safe mode deletes things.”** It loads less, but it doesn’t remove your files. (Android may remove some Home screen widgets, which you can add back.)",
        "**“A black screen means it won’t turn on.”** If lights or a fan come on, it has power; check the display side.",
        "**“If it won’t start, reinstall everything.”** Gentler recovery tools, such as Startup Repair or removing a recent update, come first.",
        "**“Trying again and again can’t hurt.”** With a clicking drive or a wet device, it can. Stop and get help."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l2-x7", after:0, type:"mcq", q:"Kenji’s Mac won’t turn on at all: no sound, no light, nothing on screen. What should he try first?", options:[
      {t:"Check the power cable, adapter and outlet", ok:true, why:"He should swap in ones that work, then press and hold the power button for about 10 seconds. These are Apple’s first steps for a Mac that doesn’t turn on, and they test the cheapest, most likely causes. Unplugging accessories is next."},
      {t:"Start the Mac in safe mode", why:"Safe mode needs the Mac to start. With no power or response at all, he must check power first."},
      {t:"Erase the Mac and reinstall macOS from the start", why:"Drastic, and impossible without power anyway. Nothing yet suggests a software problem."},
      {t:"Buy a new Mac", why:"Most “won’t turn on” problems have cheap causes. Test those first, and get it checked by a repair shop before replacing it."}
    ]},
    {id:"t1u7-l2-x9", after:0, type:"sort", q:"Sort each description into the kind of “won’t turn on” it shows.", buckets:["No power","Power, but no picture","A failed startup"], items:[
      {t:"The phone doesn’t vibrate or show anything, even when plugged in for a minute.", b:0, why:"No sign of life at all: start with the power chain and a longer charge."},
      {t:"The laptop’s keyboard lights up, but the screen stays black.", b:1, why:"The keyboard light shows power is reaching it. Check brightness and the display."},
      {t:"The desktop’s fan spins, but the monitor says “No signal”.", b:1, why:"The computer runs; the picture isn’t reaching the monitor. Check its cable and input."},
      {t:"The logo appears, then the laptop restarts and shows the logo again.", b:2, why:"It gets partway through loading, then fails: a startup problem."},
      {t:"A tablet freezes on a spinning circle every time it starts.", b:2, why:"It has power and a picture, but loading never finishes."}
    ]},
    {id:"t1u7-l2-x3", after:1, type:"mcq", q:"Oluwaseun’s Windows laptop keeps showing error pop-ups a minute after every sign-in. In safe mode, the pop-ups don’t appear. What does that suggest?", options:[
      {t:"Something that loads at startup is the likely cause", ok:true, why:"Safe mode loads only the essentials. The problem disappearing there points to an extra app, service or driver that normally starts with Windows. Next: check startup apps and recently installed software."},
      {t:"The hardware is failing", why:"Hardware faults usually stay in safe mode, because the same hardware is used. The problem vanishing in safe mode points away from hardware."},
      {t:"He should stay in safe mode from now on", why:"Safe mode is a tool for finding causes. Many features are missing there. Use it to find the cause, then fix the cause and start normally."},
      {t:"Windows itself is damaged and must be reinstalled from scratch", why:"If core Windows were damaged, problems would usually appear in safe mode too. The test points to an extra, which is a much smaller fix."}
    ]},
    {id:"t1u7-l2-x8", after:3, type:"explain", q:"Explain what safe mode does, and what it tells you if a problem disappears in safe mode compared with if it stays.", size:"2–3 sentences", hint:"Think of a restaurant opening with only the core kitchen staff.", model:"Safe mode starts the system with only its essential parts. It leaves out extras such as startup apps, extra drivers and extensions, like a restaurant opening with only the core kitchen staff. If the problem disappears in safe mode, something extra that loads at startup is the likely cause, so that is where to look next. If the problem stays even in safe mode, the extras are probably innocent, and the cause is more likely the core system or the hardware.", points:["Says safe mode loads only the essential parts", "Says a problem that disappears points to something extra that loads at startup", "Says a problem that stays points to the core system or hardware"]}
   ],
   apply:{intro:"Get to know these tools while everything works, so you aren’t learning them in a panic. You don’t need to restart into safe mode.", tasks:[
     {t:"Write down your phone’s forced restart (works on a phone, about 10 minutes)", how:["Search your phone maker’s official support site for “force restart” and your model.","Write the exact button steps in your log.","Don’t try it now unless your phone is backed up. Expected for an iPhone with Face ID: volume up, volume down, then hold the side button until the Apple logo appears."]},
     {t:"Find out whether your drive is encrypted, and where the key is (needs a computer, about 10 minutes)", how:{
       win:["In Settings, search for “encryption”. Windows 10 shows **Device encryption** under **Update & Security** on PCs that have it; Windows 11 shows it under **Privacy & security**. Some PCs show **BitLocker drive encryption** in Control Panel instead.","If encryption is on, sign in at `account.microsoft.com/devices/recoverykey` on any device and check that a key is listed for this PC.","Write in your log: encryption on or off, and where the key is. If nothing is listed and encryption is on, ask someone who knows more before you change anything."],
       mac:["Open **System Settings → Privacy & Security** and scroll to **FileVault** (Apple’s drive encryption). Note whether it is on. (Older macOS: **System Preferences → Security & Privacy → FileVault**.)","If it is on, note how you would unlock it: your Apple Account or a recovery key you saved."],
       chromeos:["Chromebooks encrypt your data automatically and unlock it with your Google Account. Write in your log that your Google Account password is what you need."],
       phone:["This task needs a computer. On a phone, check instead that you know your Apple Account or Google Account password, because a reset or a new phone asks for it."]
     }}
   ], proof:"Your phone’s forced restart steps in your log, and a note on whether your computer’s drive is encrypted and where its key is."},
   read:[
     {book:"ics", where:"Background reading: Chapter 6, Section 6.1 “What Is an Operating System?”"}
   ]
  },
  /* ===================== LESSON 4 · Slow device, draining battery ===================== */
  {id:"t1u7-l7", title:"A slow device or a draining battery", minutes:85,
   hook:{q:"Your laptop has become really slow, and an ad offers a free “speed booster” app. What’s the best move?", options:["Install it: it’s free, so there’s nothing to lose","Buy the paid version, since paid tools are safer","Skip it, and use the built-in tools to find out why it’s slow","Install it, then restart the laptop"], answer:2, reveal:"**Skip it.** Some of these apps are scams or come with unwanted software, and the built-in tools already do the useful parts. “Slow” has many possible causes, and this lesson shows how to read the clues before you fix anything. It also covers phones that drain fast, get hot or won’t charge."},
   goals:[
     "Read the clues that point to each cause of slowness",
     "Find and turn off unneeded startup apps",
     "Find what is using a phone’s battery, and check a phone that won’t charge",
     "Know what to do when problems start after an update"
   ],
   learn:[
    {h:"Why is it slow? Read the clues", body:[
      {lead:"“Slow” is a symptom with many causes. Buying a new device without checking is like buying new tires when the parking brake is on."},
      "**Time for this lesson:** about 85 minutes in all: about 15 minutes of reading and about 70 minutes of practice. Your turns 1 and 3 **work on a phone**; Your turn 2 **needs a computer**. Allow extra time if you type on a phone.",
      {table:[
        ["Clue","Likely cause","How to check"],
        ["Slow for the first few minutes after you sign in","Too many [[startup-apps|startup apps]] (apps that open by themselves when you sign in)","The startup list (Your turn 2)"],
        ["Slow all the time; one app near the top of the list","One app using lots of processor or memory","Windows: **Task Manager** (press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]]). Mac: **Activity Monitor** (in **Applications → Utilities**). Select the **CPU** column heading (Mac: the **CPU** tab) to put the busiest apps at the top, then do the same for **Memory**. Codex page: {{task-manager}}"],
        ["Slow, and storage almost full","No room for temporary files and updates","Storage settings. Codex page: {{storage-full}}"],
        ["Fan loud, device hot, slows during long tasks","Heat: the device slows itself down to cool off","Vents blocked by a bed or lap? Dust? Use it on a hard surface"],
        ["Slow for hours after a big update","Normal background work, such as indexing (making a list of your files so search is fast)","Leave it on and plugged in for a while, then check again"],
        ["Only websites are slow; other apps are fine","The network, not the device","Lesson 5"]
      ]},
      {ex:"Priya’s three-year-old laptop takes ten minutes to become usable after she signs in. The startup list shows 14 apps set to start by themselves, including two game launchers, a printer tool and a chat app she never uses on this laptop. She turns off the ones she doesn’t need at sign-in. This doesn’t uninstall them. After a restart, the laptop is usable in about a minute. Verify: her security app and cloud storage app still start, because she left those on.", label:"Worked example: a slow start"},
      {warn:"Avoid “PC cleaner”, “speed booster” and “driver updater” apps from ads or pop-ups. The built-in tools do the useful parts, and some of these apps are scams or bring unwanted software."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Write the most likely cause and your first check for each case.",
      {ol:["Fatima’s laptop is fine in the morning but slows down during a two-hour video call. The bottom gets very hot. She uses it on her bed.","Kenji’s laptop is slow only on the day after a big system update.","Ana’s phone is slow and the camera says there isn’t enough space for new photos."]},
      {h:"Answer to Your turn 1"},
      {table:[
        ["Case","Likely cause","First check"],
        ["Fatima","Heat: the bed blocks the vents","Use it on a table and see whether it stays fast"],
        ["Kenji","Normal background work after the update","Leave it on and plugged in for a few hours, then check again"],
        ["Ana","Storage almost full","Open storage settings and see what uses the most space"]
      ]}
    ]},
    {h:"Startup apps", body:[
      "Many apps ask to start automatically when you sign in. Each one is small, but fifteen of them loading together make the first minutes slow. Turning one off doesn’t uninstall it: you can still open it when you need it.",
      "Leave security software and anything you don’t recognize alone. Look up unfamiliar names on official sites first.",
      {h:"Your turn 2 · needs a computer · about 8 minutes"},
      {list:[
        "**Windows 10 and 11:** press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]] to open Task Manager. If you see a small window, select **More details**. Open the **Startup** tab (Windows 11: **Startup apps**).",
        "**Mac:** open **Apple menu → System Settings → General → Login Items** (newer versions: **Login Items & Extensions**).",
        "**Chromebook:** Chromebooks start few apps by themselves. Instead, open Chrome’s **⋮** menu → **Extensions → Manage Extensions** and count the extensions."
      ]},
      "Write down how many items are set to start (or are switched on), and the names of any marked **High** in the **Startup impact** column on Windows. Turn off one you are sure you don’t need at sign-in, restart, and note whether sign-in feels faster.",
      {h:"Answer to Your turn 2"},
      {table:[
        ["What you might see","What it means"],
        ["3 to 8 items","Normal for most computers"],
        ["10 or more, several marked High","A likely cause of a slow start. Turn off the ones you don’t need at sign-in, one at a time"],
        ["Names you don’t recognize","Leave them on until you’ve looked them up on an official site"]
      ]}
    ]},
    {h:"Phones: battery, heat and charging", body:[
      "Phones have the same kinds of problems, with phone-sized clues:",
      {table:[
        ["Symptom","Likely causes","What to check"],
        ["Battery drains fast","One app running in the background; weak signal; very bright screen; an old battery","**Settings → Battery**: which apps used the most? On iPhone, **Battery Health** shows how worn the battery is"],
        ["Phone gets hot","Charging while gaming or filming; sun; a heavy case; an app stuck running","Stop the heavy task, take off the case, let it cool in the shade"],
        ["Won’t charge, or charges only at an angle","Lint in the charging port; a damaged cable; a weak charger","Look into the port with a light; try another cable and charger"],
        ["Slow or freezing","Storage almost full; many apps open; out-of-date system","Storage settings; restart; install updates"]
      ]},
      {warn:"Never push metal into a charging port. To clean lint, turn the phone off and use a wooden toothpick gently, or ask a repair shop. If the phone’s back is bulging or the battery smells, stop using it."},
      "**When problems start after an update:** first wait a day, because phones and computers often do background work after updates. Then restart, and check for a second update that fixes the first. On Windows, you can remove a recent update: in Settings, search for “update history”, then choose **Uninstall updates**. Note the update’s name in your log in case you need help.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Open **Settings → Battery** on your phone (on some Android phones: **Battery and device care → Battery**). Write the three apps that used the most battery in the last day, with their percentages. Circle any app you hardly opened.",
      "Expected: a list such as “Screen or display 25%, a video app 18%, Messages 9%”. An app with a high percentage that you hardly opened is working in the background. Check its settings, or remove it if you don’t need it. On iPhone, also write the **Maximum Capacity** under **Battery Health**: below about 80% means the battery is worn."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A slow computer needs more memory.”** Sometimes. But startup apps, full storage, heat or a slow network are just as common, and cost nothing to fix.",
        "**“Closing every app on my phone saves battery.”** Phones manage background apps themselves. One badly behaved app matters more.",
        "**“A cleaner app will speed it up.”** The built-in tools do the useful parts, and some cleaner apps are harmful.",
        "**“An update made it worse, so I’ll stop updating.”** Updates also fix security problems. Remove one bad update if needed, but keep updating."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l2-x4", after:0, type:"match", q:"Match each clue to the most likely cause of slowness.", pairs:[
      ["Slow for several minutes after signing in, then fine","Too many apps set to start automatically","A slow start that settles down points to startup apps. Check the startup list."],
      ["Fan roaring, bottom of the laptop hot, slows during long video exports","Heat: the device is slowing itself down to cool off","Devices reduce speed when they get too hot. Check the vents and use a hard surface."],
      ["Only web pages are slow; apps that don’t use the internet are quick","The network, not the computer","If the device is fast offline, the problem is the connection."],
      ["Storage shows 1 GB free; updates keep failing","Storage almost full","With no free space, temporary files and updates have nowhere to go."],
      ["Slow for an afternoon right after a major update","Normal background work, such as indexing files","Systems often do background work after a big update. Waiting is usually the fix."]
    ]},
    {id:"t1u7-l7-x1", after:1, type:"mcq", q:"Priya turns off a game launcher in her startup list. What happens to the game launcher?", options:[
      {t:"It stays installed, but no longer opens by itself at sign-in", ok:true, why:"Turning off a startup item only stops it opening automatically. She can still open it herself."},
      {t:"It is uninstalled", why:"Uninstalling is a separate action. The startup list only controls what opens at sign-in."},
      {t:"Her saved games are deleted", why:"Nothing is deleted. The app simply waits until she opens it."},
      {t:"It can never be opened again", why:"She can open it any time from the Start menu or app list."}
    ]},
    {id:"t1u7-l7-x2", after:2, type:"sort", q:"Sort each phone problem into its most likely cause.", buckets:["Battery or charging","Background app","Storage"], items:[
      {t:"The phone charges only when the cable is held at an angle.", b:0, why:"A port full of lint or a damaged cable is the usual cause. Look into the port with a light."},
      {t:"Battery settings show a weather app used 30% of the battery, but she opened it once.", b:1, why:"The app works in the background. Check its settings or remove it."},
      {t:"The camera says “not enough storage” and apps open slowly.", b:2, why:"Almost no free space slows the phone and blocks new photos."},
      {t:"Battery Health on an iPhone shows Maximum Capacity of 71%.", b:0, why:"The battery is worn; a battery replacement is the fix."},
      {t:"The phone gets warm in a pocket while the screen is off, and a music app shows high battery use.", b:1, why:"An app running in the background explains both the heat and the drain."}
    ]},
    {id:"t1u7-l7-x3", after:2, type:"mcq", q:"Since yesterday’s update, Mei’s laptop has been slow. Nothing else changed. What should she try first?", options:[
      {t:"Leave it on and plugged in for a few hours, then restart and check for another update", ok:true, why:"Systems often do background work after an update, and makers sometimes release a quick second update to fix the first. If it’s still slow after a day, she can uninstall the update."},
      {t:"Turn off automatic updates for good", why:"Updates also fix security problems. Removing one bad update is fine; stopping all updates is risky."},
      {t:"Install a speed booster app", why:"Built-in tools do the useful parts; these apps can be scams."},
      {t:"Factory reset the laptop", why:"Far too drastic. Waiting, then removing the update, come long before a reset."}
    ]}
   ],
   apply:{intro:"Fix the slowness and battery drain you already have, using the built-in tools.", tasks:[
     {t:"Shorten your startup list (needs a computer, about 10 minutes)", how:{
       win:["Windows 10 and 11: open Task Manager ([[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]]; select **More details** if the window is small) → **Startup** (Windows 11: **Startup apps**).","Turn off (select it, then **Disable**) any app you don’t need the moment you sign in. Leave security software and names you don’t recognize alone.","Restart and compare: how long until the computer is usable?"],
       mac:["Open **Apple menu → System Settings → General → Login Items** (newer versions: **Login Items & Extensions**).","Select any item you don’t need and click the **−** (Remove) button. This only stops it opening automatically."],
       chromeos:["Open Chrome’s **⋮** menu → **Extensions → Manage Extensions** and turn off extensions you don’t use."],
       phone:["Phones manage startup themselves. Do the battery check in Your turn 3 instead, and remove one app you don’t use."]
     }},
     {t:"Check your phone’s charging port and cable (works on a phone, about 5 minutes)", how:["Turn the phone off. Look into the charging port with a flashlight. Lint looks like gray fluff pressed flat at the back.","If you see some, remove it gently with a wooden toothpick, or ask a repair shop.","Write in your log which cable and charger came with your phone, and label them."]}
   ], proof:"A shorter startup list or fewer extensions (phone only: the battery check from Your turn 3), and a checked charging port."},
   read:[
     {book:"wss", where:"Background reading: Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Operating Systems”"}
   ]
  },
  /* ===================== LESSON 5 · No internet ===================== */
  {id:"t1u7-l8", title:"No internet: find the break", minutes:85,
   hook:{q:"Your phone shows full Wi-Fi bars, but no website loads. What do the full bars tell you?", options:["The internet works, so the websites must be down","The phone has a strong link to the router, and nothing more","The phone’s Wi-Fi is broken","The provider has a fault"], answer:1, reveal:"**Only the link to the router is strong.** Bars measure the signal between your device and the router. The router’s own link to the internet can still be down. This lesson shows how to find where the break is, one part at a time."},
   goals:[
     "Name the parts of the chain from your device to a website",
     "Use four questions to find which part is broken",
     "Restart a router and modem in the right order",
     "Know which fixes belong to the device, the network and the provider"
   ],
   learn:[
    {h:"A chain with five links", body:[
      {lead:"To reach a website, your request travels through a chain. A break anywhere looks the same: “no internet”."},
      "**Time for this lesson:** about 85 minutes in all: about 15 minutes of reading and about 70 minutes of practice. Everything **works on a phone**. Allow extra time if you type on a phone.",
      "The chain is: your **device**, its **Wi-Fi** link, the [[router]] (the box that makes your home Wi-Fi), the [[modem]] (the box that connects your home to the provider; often in the same box as the router) and your [[isp|internet service provider]], the company you pay for internet. (Codex page from Unit 4: {{home-network}}.) Good questions rule out whole parts of the chain at once.",
      {fig:'<svg viewBox="0 0 340 392"><defs><marker id="m72" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="10" y="10" width="186" height="52" rx="9" stroke-width="2"/><text x="103" y="41" text-anchor="middle">Just one site or app?</text><rect class="d-sage" x="236" y="10" width="96" height="52" rx="9" stroke-width="2"/><text class="s" x="284" y="32" text-anchor="middle">That site may</text><text class="s" x="284" y="48" text-anchor="middle">be down: wait</text><path class="d-ink" d="M197,36 L233,36" stroke-width="2" marker-end="url(#m72)"/><text class="s" x="215" y="28" text-anchor="middle">yes</text><path class="d-ink" d="M103,63 L103,90" stroke-width="2" marker-end="url(#m72)"/><text class="s" x="112" y="81">no</text><rect class="d-lup" x="10" y="92" width="186" height="52" rx="9" stroke-width="2"/><text x="103" y="114" text-anchor="middle">Other devices on this</text><text x="103" y="132" text-anchor="middle">Wi-Fi working?</text><rect class="d-sage" x="236" y="92" width="96" height="52" rx="9" stroke-width="2"/><text class="s" x="284" y="114" text-anchor="middle">Fix this</text><text class="s" x="284" y="130" text-anchor="middle">device first</text><path class="d-ink" d="M197,118 L233,118" stroke-width="2" marker-end="url(#m72)"/><text class="s" x="215" y="110" text-anchor="middle">yes</text><path class="d-ink" d="M103,145 L103,172" stroke-width="2" marker-end="url(#m72)"/><text class="s" x="112" y="163">no</text><rect class="d-lup" x="10" y="174" width="186" height="52" rx="9" stroke-width="2"/><text x="103" y="196" text-anchor="middle">Works after restarting</text><text x="103" y="214" text-anchor="middle">router and modem?</text><rect class="d-sage" x="236" y="174" width="96" height="52" rx="9" stroke-width="2"/><text class="s" x="284" y="196" text-anchor="middle">Fixed: note</text><text class="s" x="284" y="212" text-anchor="middle">what worked</text><path class="d-ink" d="M197,200 L233,200" stroke-width="2" marker-end="url(#m72)"/><text class="s" x="215" y="192" text-anchor="middle">yes</text><path class="d-ink" d="M103,227 L103,254" stroke-width="2" marker-end="url(#m72)"/><text class="s" x="112" y="245">no</text><rect class="d-lup" x="10" y="256" width="186" height="52" rx="9" stroke-width="2"/><text x="103" y="278" text-anchor="middle">Provider reports</text><text x="103" y="296" text-anchor="middle">an outage?</text><rect class="d-sage" x="236" y="256" width="96" height="52" rx="9" stroke-width="2"/><text class="s" x="284" y="278" text-anchor="middle">Wait for the</text><text class="s" x="284" y="294" text-anchor="middle">provider’s fix</text><path class="d-ink" d="M197,282 L233,282" stroke-width="2" marker-end="url(#m72)"/><text class="s" x="215" y="274" text-anchor="middle">yes</text><path class="d-ink" d="M103,309 L103,336" stroke-width="2" marker-end="url(#m72)"/><text class="s" x="112" y="327">no</text><rect class="d-rose" x="10" y="338" width="322" height="46" rx="9" stroke-width="2"/><text x="171" y="357" text-anchor="middle">Contact the provider</text><text class="s" x="171" y="374" text-anchor="middle">with your notes and test results</text></svg>', alt:"A vertical decision tree. Question 1: Just one site or app? Yes: that site may be down, wait. No: question 2: Other devices on this Wi-Fi working? Yes: fix this device first. No: question 3: Works after restarting router and modem? Yes: fixed, note what worked. No: question 4: Provider reports an outage? Yes: wait for the provider’s fix. No: contact the provider with your notes and test results.", cap:"A no-internet decision tree. Each answer rules out part of the chain."},
      {list:[
        "**Just one site or app?** If everything else works, the problem is probably that service, or your device can’t look up its address. Try again later, or check the service’s official status page.",
        "**Other devices on the same Wi-Fi working?** If your phone works but your laptop doesn’t, the network is fine and the problem is the laptop.",
        "**Works after restarting the router and modem?** If no device can connect, restart the network boxes in the right order (next section).",
        "**Provider reports an outage?** Use mobile data to check your provider’s status page or app. If there’s an outage, waiting is the fix. If not, contact the provider with your notes."
      ]},
      {tip:"“Connected, no internet” is a useful clue. Your device reached the router over Wi-Fi, but the router isn’t reaching the internet. Look past the Wi-Fi link: the router, the modem, the provider."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Follow the tree for this case and write each question with its answer, then where the break is. Sione’s laptop can’t open any website. His phone, on the same Wi-Fi, opens them fine.",
      ]},
    {h:"Answer to Your turn 1", body:[
      {table:[
        ["Question","Answer"],
        ["Just one site or app?","No: every site fails on the laptop"],
        ["Other devices on this Wi-Fi working?","Yes: the phone works"],
        ["Where is the break?","The laptop itself. The router, modem and provider are fine, because the phone uses them"]
      ]}
    ]},
    {h:"Fixes for each part of the chain", body:[
      {table:[
        ["Where the break is","What to try"],
        ["This device","Turn airplane mode off and Wi-Fi on. **Forget** the network and join it again (you’ll need the Wi-Fi password). Restart. Install updates. Check the date and time are correct"],
        ["Wi-Fi signal","Move closer to the router to test. Thick walls, floors and some appliances weaken the signal. Unit 4’s {{wifi-mobile-data}} explains why"],
        ["Router and modem","[[power-cycle|Power-cycle]] them: turn them fully off, wait, and turn them on in order (below)"],
        ["Provider","Check for an outage using mobile data; check the cables into the modem; contact the provider"]
      ]},
      "Microsoft gives this order for restarting the boxes. The modem goes first because the router needs a working modem behind it:",
      {ol:[
        "Unplug the router’s power cable, then the modem’s.",
        "Wait at least 30 seconds.",
        "Plug the modem back in and wait until its lights stop blinking.",
        "Plug the router back in and wait a few minutes.",
        "Test on one device, and write the result in your log."
      ]},
      {ex:"Sione’s whole home lost internet. Two phones and a laptop all show “connected, no internet”, so the devices and the Wi-Fi link are fine. He power-cycles the modem and router in Microsoft’s order. Still nothing. On mobile data he opens his provider’s status page: a fault is listed in his area, with an estimated fix time. He stops changing settings, notes the time, and uses his phone as a [[hotspot]] (a phone sharing its mobile data over Wi-Fi) for an urgent email.", label:"Worked example: following the tree"},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Get ready for an outage before you have one. Turn Wi-Fi off on your phone, so it uses mobile data. Find your internet provider’s official status or outage page, or its app. Bookmark it. Write its address in your log. Turn Wi-Fi back on.",
      "Expected: an address on your provider’s own website, or the provider’s app installed from the app store. If your provider has no status page, write its support phone number from your bill or contract instead. Don’t use a number from a search ad: Lesson 11 explains why."
    ]},
    {h:"Last resort, and mobile data", body:[
      "**Resetting network settings** on one device is a last resort. It removes saved Wi-Fi networks and passwords, so you have to join them again. Use it only when one device fails and the others work, after the easier device fixes. Paths change between versions, so the easiest way is to search Settings for “reset network”:",
      {list:[
        "**Windows 10:** **Settings → Network & Internet → Status → Network reset**. Windows 11: **Settings → Network & internet → Advanced network settings → Network reset**.",
        "**iPhone:** **Settings → General → Transfer or Reset iPhone → Reset → Reset Network Settings**.",
        "**Android:** usually under **Settings → System → Reset options**. Newer phones show **Reset Bluetooth & Wi-Fi** and a separate item for mobile networks; older phones show one item for both. Samsung: **General management → Reset**."
      ]},
      "**When mobile data doesn’t work** but Wi-Fi does, check: airplane mode off; **mobile data** switched on; data not used up for the month (your provider’s app shows this); and, when abroad, **roaming** (using another country’s networks). If the phone says “No SIM” or shows no signal anywhere, restart it. Then turn it off, take out the SIM card (the small chip from your provider) and put it back. Phones with an eSIM have no card to remove; contact the provider.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "From memory, write the five steps for restarting a router and modem, in order. Then compare with the answer on the next card. Fix any step you had in the wrong place, and copy the correct order into your log, next to your provider’s status page."
    ]},
    {h:"Answer to Your turn 3", body:[
      {ol:[
        "Unplug the router’s power cable, then the modem’s.",
        "Wait at least 30 seconds.",
        "Plug the modem back in and wait until its lights stop blinking.",
        "Plug the router back in and wait a few minutes.",
        "Test on one device, and write the result in your log."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Full Wi-Fi bars means the internet works.”** Bars only show the signal between you and the router.",
        "**“Resetting network settings is a quick fix.”** It wipes saved Wi-Fi passwords. It is a last step for one device, not a first step.",
        "**“If my phone works, the router is broken.”** If your phone works on the same Wi-Fi, the router is fine. Look at the other device.",
        "**“I should keep changing settings during an outage.”** If the provider has a fault, nothing at home fixes it. Wait, and note the time."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l2-x1", after:1, type:"order", q:"Mei’s laptop says “No internet”. Put the questions of the decision tree in the order that rules things out most quickly.", items:[
      {t:"Is it just one website or app?", why:"First check the scope. If only one service fails, the problem is that service, not the network."},
      {t:"Do other devices on the same Wi-Fi work?", why:"Next, separate the device from the network. If others work, focus on Mei’s laptop."},
      {t:"Does it work after restarting the router and modem?", why:"If no device works, restart the network boxes, which fixes many home network faults."},
      {t:"Does the provider report an outage?", why:"If restarting doesn’t help, check (on mobile data) whether the provider has a fault."},
      {t:"Contact the provider with notes on what was tested", why:"Last, hand it on with evidence. Your notes save time on the support call."}
    ]},
    {id:"t1u7-l2-x2", after:1, type:"sort", q:"Where in the chain is each problem most likely to be?", buckets:["This device","Home network (Wi-Fi, router, modem)","Provider or the website"], items:[
      {t:"Ana’s phone can’t load anything at home, but her partner’s phone on the same Wi-Fi works fine.", b:0, why:"Another device works on the same network, so the network is fine. Ana’s phone (or its Wi-Fi settings) is the suspect."},
      {t:"Every device at home shows “connected, no internet”, and restarting the router and modem fixes it.", b:1, why:"All devices failed and restarting the network boxes fixed it, so the home network equipment was the cause."},
      {t:"One shopping site won’t load on any device, on Wi-Fi or mobile data. Other sites work.", b:2, why:"Only one site fails, everywhere. The site itself is the likely problem."},
      {t:"No device works; restarting the router doesn’t help; the provider’s app shows a fault in the area.", b:2, why:"The provider has reported an outage. Waiting for their fix is the answer."},
      {t:"Dmitri’s laptop works in the living room but loses Wi-Fi in the back bedroom; his phone does too.", b:1, why:"Both devices drop in the same room, so the Wi-Fi signal (router placement or range) is the issue."},
      {t:"A laptop is in airplane mode after a flight.", b:0, why:"A setting on this one device. Turning airplane mode off fixes it."}
    ]},
    {id:"t1u7-l2-x5", after:1, type:"mcq", q:"Every device in Fatima’s apartment shows “connected, no internet”. What does “connected” tell her?", options:[
      {t:"The devices reached the router; the problem is further along", ok:true, why:"Right. “Connected” describes the Wi-Fi link to the router. “No internet” means the router isn’t getting through, so the problem is the router, modem or provider. She should power-cycle them, then check for an outage."},
      {t:"All the devices have broken Wi-Fi hardware", why:"Several devices failing in the same way at once points to something they share: the router, modem or provider."},
      {t:"She should reset the network settings on every one of her devices", why:"That’s a last resort for one device that fails while others work, and it wipes saved Wi-Fi passwords. Here the break is past the Wi-Fi link."},
      {t:"The Wi-Fi password has been changed", why:"With a wrong password the devices wouldn’t show “connected” at all."}
    ]},
    {id:"t1u7-l2-x6", after:2, type:"order", q:"Put Microsoft’s steps for restarting a modem and router in order.", items:[
      {t:"Unplug the router’s power cable, then the modem’s.", why:"Both boxes need to be fully off so they start fresh."},
      {t:"Wait at least 30 seconds.", why:"This gives the equipment time to clear completely."},
      {t:"Plug the modem back in first and wait for its lights to stop blinking.", why:"The modem connects to the provider. It needs to be ready before the router asks it for a connection."},
      {t:"Plug the router back in and wait a few minutes.", why:"The router then connects through the ready modem and starts serving your devices."},
      {t:"Test the connection on one device and note the result.", why:"Verify, and document. If it still fails, check for a provider outage next."}
    ]},
    {id:"t1u7-l8-x1", after:3, type:"mcq", q:"Hana’s phone works on Wi-Fi at home but loads nothing on mobile data in town. Airplane mode is off. What should she check next?", options:[
      {t:"That mobile data is switched on and her monthly data isn’t used up", ok:true, why:"Wi-Fi working shows the phone itself is fine. The mobile-data path has its own switch and its own limit, so those are the cheap checks."},
      {t:"Reset her home router", why:"The home router works. The problem is on the mobile path, away from home."},
      {t:"Factory reset the phone", why:"Far too drastic. Simple settings come first."},
      {t:"Reset network settings straight away", why:"That wipes saved Wi-Fi networks. Check the mobile data switch and data balance first."}
    ]}
   ],
   apply:{intro:"Prepare for the next outage while your internet works.", tasks:[
     {t:"Map your home network (works on a phone, about 10 minutes)", how:["Find your router and modem (they may be one box). Take a photo of the cables at the back, so you know what goes where.","Write in your log: the provider’s name, the status page or app from Your turn 2, and the restart order.","Look at the lights on the front while everything works, and take a photo. Next time, you can compare."]},
     {t:"Check your phone’s mobile data settings (works on a phone, about 5 minutes)", how:["iPhone: **Settings → Cellular** (called **Mobile Service** in some countries). Android: search Settings for “mobile data”.","Write down: mobile data on or off, how much data you used this month, and whether roaming is on.","If you travel, note your provider’s roaming prices from its official site or app."]}
   ], proof:"Your provider’s status page bookmarked, the restart order and a photo of your router in your log, and your mobile data settings checked."},
   read:[
     {book:"wss", where:"Background reading: Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Networks” (including “Network Hardware”)"}
   ]
  },
  /* ===================== LESSON 6 · Apps that crash or freeze ===================== */
  {id:"t1u7-l3", title:"Apps that crash or freeze", minutes:85,
   hook:{q:"You’re halfway through a long document when the app freezes: a spinning wheel, and clicks do nothing. What should you do first?", options:["Force it to quit right away","Wait a minute: it may be busy, and recover with your work","Restart the whole device","Uninstall and reinstall the app"], answer:1, reveal:"**Wait a minute first.** A frozen app may be busy saving a large file or waiting for a slow connection, and it can come back with your work. Force quitting loses anything unsaved, so it comes next, not first. This lesson gives you a numbered list of fixes, from gentlest to most drastic."},
   goals:[
     "Tell a crash from a freeze, and force an app to quit",
     "Work through seven fixes for a misbehaving app, gentlest first",
     "Choose between repair, clear cache, reset or clear storage, offload and reinstall, knowing what each deletes"
   ],
   learn:[
    {h:"Crashes, freezes and force quitting", body:[
      {lead:"Apps go wrong in two main ways. Telling them apart tells you what to try."},
      "**Time for this lesson:** about 85 minutes in all: about 15 minutes of reading and about 70 minutes of practice. Your turns 1 and 2 **work on a phone**; Your turn 3 **needs a computer** (Windows). Allow extra time if you type on a phone.",
      "A [[crash]] is when an app closes suddenly by itself, often with a message such as “the app quit unexpectedly”. A [[freeze]] (also called a hang) is when the app stays on screen but stops responding: taps or clicks do nothing, or a spinning wheel or “Not responding” appears.",
      "With a freeze, **wait a minute** first. The app may be busy and may recover with your work. If it doesn’t, [[force-quit|force it to quit]]:",
      {table:[
        ["Device","How to force an app to quit"],
        ["Windows 10 and 11","Press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]] to open Task Manager, select the app, choose **End task**"],
        ["Mac","Press [[kbd:Option]] + [[kbd:Cmd]] + [[kbd:Esc]], select the app, click **Force Quit**"],
        ["Chromebook","Press [[kbd:Search]] + [[kbd:Esc]] to open Task Manager, select the app or tab, and end it"],
        ["iPhone","Swipe up from the bottom of the screen and pause (on an iPhone with a Home button, double-click it), then swipe the app up and off the screen"],
        ["Android","Open the recent-apps view and swipe the app away. If it keeps misbehaving: **Settings → Apps →** the app **→ Force stop**"]
      ]},
      {warn:"Force quitting loses anything you hadn’t saved in that app. Many apps offer to recover an unsaved document the next time you open them, so look for that before you start again."},
      "If one app crashes now and then, that’s normal life with software. If it crashes again and again, or at the same point every time, use the method from Lessons 1 and 2. What exactly triggers it? What changed (often an update)? Can you reproduce it?"
    ]},
    {h:"Seven fixes, gentlest first", body:[
      "Work through these fixes in order, starting at 1. Each later step fixes more problems but risks more of your data and settings. So only go on to the next step when the one before hasn’t worked.",
      {fig:'<svg viewBox="0 0 340 394"><defs><marker id="m73" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-sage" x="10" y="22" width="252" height="42" rx="9" stroke-width="2"/><text x="136" y="41" text-anchor="middle">1 · Close and reopen the app</text><text class="s" x="136" y="58" text-anchor="middle">nothing lost if your work is saved</text><rect class="d-sage" x="10" y="72" width="252" height="42" rx="9" stroke-width="2"/><text x="136" y="91" text-anchor="middle">2 · Restart the device</text><text class="s" x="136" y="108" text-anchor="middle">clears stuck memory and drivers</text><rect class="d-sage" x="10" y="122" width="252" height="42" rx="9" stroke-width="2"/><text x="136" y="141" text-anchor="middle">3 · Update the app and system</text><text class="s" x="136" y="158" text-anchor="middle">many bugs are already fixed</text><rect class="d-sage" x="10" y="172" width="252" height="42" rx="9" stroke-width="2"/><text x="136" y="191" text-anchor="middle">4 · Repair, or clear the cache</text><text class="s" x="136" y="208" text-anchor="middle">keeps your data and settings</text><rect class="d-gold" x="10" y="222" width="252" height="42" rx="9" stroke-width="2"/><text x="136" y="241" text-anchor="middle">5 · Reset, or clear storage</text><text class="s" x="136" y="258" text-anchor="middle">deletes the app’s data on this device</text><rect class="d-gold" x="10" y="272" width="252" height="42" rx="9" stroke-width="2"/><text x="136" y="291" text-anchor="middle">6 · Uninstall and reinstall</text><text class="s" x="136" y="308" text-anchor="middle">back up local data first</text><rect class="d-lup" x="10" y="322" width="252" height="42" rx="9" stroke-width="2"/><text x="136" y="341" text-anchor="middle">7 · Contact the app’s maker</text><text class="s" x="136" y="358" text-anchor="middle">with your notes and error message</text><text class="s" x="302" y="17" text-anchor="middle">gentle</text><path class="d-ink" d="M302,24 L302,364" stroke-width="2" marker-end="url(#m73)"/><text class="s" x="302" y="384" text-anchor="middle">drastic</text></svg>', alt:"Seven numbered fixes in a column, from gentle at the top to drastic at the bottom. 1, close and reopen the app. 2, restart the device. 3, update the app and system. 4, repair or clear the cache (this keeps data). 5, reset or clear storage (this deletes the app’s data on this device). 6, uninstall and reinstall (back up local data first). 7, contact the app’s maker.", cap:"Start at step 1. Steps 5 and 6 can delete data that is stored only inside the app."},
      "Steps 4 to 6 have names that sound alike but do very different things:",
      {table:[
        ["Option","What it does","What you lose"],
        ["**Repair** (Windows)","Checks and fixes the app’s files","Nothing: data is kept"],
        ["**Clear cache** (Android)","Deletes temporary files the app can rebuild","Nothing important; the app may be slower once"],
        ["**Reset** (Windows) or **Clear storage** (Android)","Returns the app to how it was when first installed","The app’s data and settings on this device, including sign-ins"],
        ["**Offload App** (iPhone)","Removes the app but keeps its documents and data","Nothing: reinstalling it brings your data back"],
        ["**Uninstall and reinstall**","A completely fresh copy","Anything stored only inside the app on this device"]
      ]},
      {key:"Before step 5 or 6, ask: “Is this app’s data stored only on this device?” Data synced to an account (most email, notes and cloud photo apps) comes back when you sign in again. Data stored only on the device may not."},
      "Always reinstall from an official source: the app store, or the maker’s own website (Codex page from Unit 1: {{installing-apps}}). Microsoft advises trying **Repair** first and using **Reset** only if Repair isn’t offered or doesn’t help.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open your phone’s settings for one app you use. **Android:** **Settings → Apps →** the app **→ Storage** (or **Storage & cache**). **iPhone:** **Settings → General → iPhone Storage →** the app. **Don’t tap any button.** Write the names of the two buttons you see, and what each one would delete.",
      ]},
    {h:"Answer to Your turn 1", body:[
      {table:[
        ["Phone","Buttons","What each deletes"],
        ["Android","**Clear cache** and **Clear storage** (or **Clear data**)","Clear cache: only temporary files. Clear storage: the app’s data and sign-ins on this phone"],
        ["iPhone","**Offload App** and **Delete App**","Offload: the app only; your data stays. Delete: the app and its data on this phone"]
      ]}
    ]},
    {h:"Using the steps on real cases", body:[
      {ex:"Mei’s notes app on Android crashes when she opens it.\n1. Close and reopen: still crashes.\n2. Restart the phone: still crashes.\n3. Update the app and Android: no update for the app; Android is up to date.\n4. Clear cache: still crashes.\nBefore step 5 she checks: her notes sync to her account (she can see them on the app’s website). So clearing storage is safe.\n5. Clear storage, then sign in again: the app opens, and her notes download again.\nVerify: she creates a test note and sees it on the website. Document: one entry in her log.", label:"Worked example: working through the steps"},
      "**When an app won’t install or update from the store:** check free storage first, because the download needs room. Then check the connection, restart the phone, and make sure the system is up to date: some apps need a newer system version. If the store says your device isn’t supported, the app’s maker has stopped supporting it on your device, and no setting will change that.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "For each case, write the number of the next step to try.",
      {ol:["A banking app shows a blank screen. Chen has closed it, restarted the phone and updated everything.","A drawing app on a tablet crashed once yesterday, for the first time.","After clearing its cache, Ana’s music app still crashes. All her songs are downloaded only to this phone, not from an account."]},
      {h:"Answer to Your turn 2"},
      {table:[
        ["Case","Next step"],
        ["Chen","Step 4: repair or clear cache. It keeps his sign-in"],
        ["Drawing app","Step 1: close and reopen. One crash is normal; only go further if it happens again"],
        ["Ana","Not step 5 yet. Her songs are stored only on this phone, so first back them up or make sure she can download them again. Then step 5"]
      ]}
    ]},
    {h:"Repair and Reset on Windows", body:[
      "On Windows, apps from the Microsoft Store have **Repair** and **Reset** buttons. They are a good example of step 4 and step 5 side by side.",
      {h:"Your turn 3 · needs a computer · about 6 minutes"},
      "Windows 10: open **Settings → Apps → Apps & features**. Windows 11: **Settings → Apps → Installed apps**. Find **Calculator**, select it (Windows 11: the **⋯** button), then **Advanced options**. Scroll to the **Reset** section. **Don’t press any button.** Write what Windows says each button does.",
      "Expected: **Repair** (not every app has it) says the app’s data won’t be affected. **Reset** says the app’s data will be deleted. That matches steps 4 and 5. On a Mac or Chromebook, open the force-quit tool from the table above instead, look at the list of open apps, and close it without quitting anything."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Clear cache and clear storage are the same thing.”** Clearing the cache removes temporary files; clearing storage wipes the app’s data and sign-ins on that device.",
        "**“Reinstalling an app always deletes my stuff.”** Not if your data syncs to an account. It can, if the data is stored only in the app on that device.",
        "**“Force quit straight away.”** Wait a minute first; the app may recover with your work.",
        "**“A cache-cleaner app will help.”** Phones and computers have the tools built in; cleaner apps from ads can be harmful."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l3-x1", after:2, type:"order", q:"A note-taking app on Mei’s Android phone keeps crashing. Put these fixes in order, from gentlest to most drastic.", items:[
      {t:"Close the app and reopen it", why:"The gentlest fix: nothing to lose, and it clears a one-off glitch."},
      {t:"Restart the phone", why:"Clears stuck memory and background tasks for everything, still without touching data."},
      {t:"Update the app and Android", why:"The crash may already be fixed in a newer version."},
      {t:"Clear the app’s cache", why:"Removes temporary files the app can rebuild. Notes and sign-in stay."},
      {t:"Clear the app’s storage, after checking her notes sync to her account", why:"Resets the app completely and deletes its data on the phone, so she checks her notes are safe elsewhere first."},
      {t:"Uninstall and reinstall from the app store", why:"A fresh copy of the app. Go this far only when the steps above haven’t worked."}
    ]},
    {id:"t1u7-l3-x2", after:2, type:"mcq", q:"Priya’s banking app on Android won’t load past the opening screen. She has already restarted the phone and updated the app and Android. Which should she try next, and why?", options:[
      {t:"Clear the app’s cache, because it keeps her data and sign-in", ok:true, why:"Clearing the cache removes temporary files without deleting her data or sign-in, so it’s the next gentle step. Temporary files can become damaged, and the app rebuilds them. Clearing storage would also remove her sign-in and settings, so it comes later."},
      {t:"Clear the app’s storage first, because it’s the same as clearing the cache", why:"They’re different. Clearing storage resets the app and deletes its data on the phone, including sign-ins. Try the cache first."},
      {t:"Factory reset the phone", why:"Far too drastic for one misbehaving app. It erases everything on the phone."},
      {t:"Install a cache-cleaning app from an ad", why:"Android has this built in. Cleaner apps from ads are unnecessary and some are harmful."}
    ]},
    {id:"t1u7-l3-x9", after:3, type:"mcq", q:"Ana’s phone says an app “can’t be installed”. Which check comes first?", options:[
      {t:"Whether the phone has enough free storage for the download", ok:true, why:"An install needs room. It’s quick to check and a very common cause."},
      {t:"Whether the app’s maker has gone out of business", why:"Possible but unlikely. Check the cheap, common causes first."},
      {t:"Whether a factory reset would help", why:"Far too drastic for a failed install."},
      {t:"Whether a different store from a website would let her install it", why:"Apps from unofficial sources are a common malware route. Stay with the official store."}
    ]},
    {id:"t1u7-l3-x8", after:4, type:"explain", q:"A notes app keeps crashing and Chen is about to reinstall it. Explain why he should first ask “Is this app’s data stored only on this device?”", hint:"Which of the seven steps delete the app’s data? What comes back when you sign in again?", model:"Fixes for a misbehaving app go from gentle to drastic. The later steps (resetting, clearing storage, reinstalling) fix more problems, but they delete the app’s data and settings on the device. If Chen’s notes sync to an account, they come back when he signs in again after reinstalling. If they are stored only on this device, reinstalling could lose them for good. So he should check first, back up anything stored only on the device, and try the gentler steps, such as updating or Repair, before reinstalling.", points:["Says resetting or reinstalling can delete the app’s data on the device", "Says data synced to an account comes back after signing in", "Says data stored only on the device may be lost", "Suggests backing up first or trying gentler fixes before reinstalling"]}
   ],
   apply:{intro:"Practice the gentle steps on a real app, and check where your app data is kept.", tasks:[
     {t:"Check which apps keep data only on your phone (works on a phone, about 10 minutes)", how:["List five apps you use every week: notes, photos, messages, a game, a fitness app.","For each, write whether its data is saved to an account (you could sign in on another device and see it) or only on this phone.","For any app that keeps data only on this phone, write how you would back it up before step 5 or 6 (an export option in the app, or the phone’s own backup)."], write:"Five apps, where each one’s data is kept, and how to back up the ones kept only on this phone"},
     {t:"Clear one app’s cache (works on a phone, about 5 minutes)", how:["Android: pick an app that has felt slow. **Settings → Apps →** the app **→ Storage → Clear cache**. Note the cache size before and after.","iPhone: there’s no clear-cache button for most apps. Look at **Settings → General → iPhone Storage** and note which app uses the most **Documents & Data**. Some apps, such as browsers, let you clear their data in their own settings."]}
   ], proof:"A list of where five apps keep their data, and one app’s cache cleared or checked."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.1 “Software Basics”: “Installing and Maintaining Software”"}
   ]
  },
  /* ===================== LESSON 7 · Files ===================== */
  {id:"t1u7-l9", title:"Files that won’t open, sync or fit", minutes:95,
   hook:{q:"A friend sends you `photo.heic`, and your laptop can’t open it. You rename it to `photo.jpg`. What happens?", options:["It opens: the file is now a JPEG","It still won’t open properly, because only the label changed","The photo is deleted","The laptop converts it automatically"], answer:1, reveal:"**Only the label changed.** The data inside is still in the HEIC format. To change a format you export or save it as the new one. This lesson covers files that won’t open, copies that won’t sync, and messages that say storage is full."},
   goals:[
     "Work out why a file won’t open, and fix it",
     "Change which app opens a type of file",
     "Fix common sync errors, including a sync conflict",
     "Tell device storage, cloud storage and a mailbox apart when one is full"
   ],
   learn:[
    {h:"When a file won’t open", body:[
      {lead:"A file that won’t open is a symptom with a few common causes. Check them in roughly this order."},
      "**Time for this lesson:** about 95 minutes in all: about 15 minutes of reading and about 80 minutes of practice. Everything **works on a phone**. Allow extra time if you type on a phone.",
      "Every file name ends in a [[file-extension|file extension]], the letters after the last dot, such as `.pdf` or `.jpg`. It tells the system the file’s [[file-format|format]]: how the data inside is arranged.",
      {table:[
        ["Cause","Clue","Fix"],
        ["No app for it, or the wrong [[default-app|default app]] (the app your system opens it with)","The file opens in an odd app, or the system asks which app to use","Open it from inside the right app, or change the default (below)"],
        ["An unfamiliar or newer format","An extension such as `.pages`, `.heic` or `.odt`, or “made with a newer version”","Install a [[compatibility|compatible]] app (one that can read it), or ask the sender for a common format such as PDF"],
        ["Not fully downloaded","A size of 0 KB, a cloud icon, or a name ending in `.crdownload` or `.part`","Download it again; wait for the cloud copy to finish. Codex page: {{files-on-demand|Online-only files}}"],
        ["Damaged (corrupted)","“File is damaged” in every app; garbled content","Get a fresh copy from the source; restore an earlier version or a backup. Codex page: {{version-history}}"],
        ["No access","“You need permission”, “access denied” or a password prompt","Ask the owner for access, through a channel you trust"]
      ]},
      {warn:"Never “force” open a file you weren’t expecting. A name like `invoice.pdf.exe` is a program pretending to be a PDF: the real extension is the last one. An unexpected `.html` or `.htm` attachment, such as a “delivery label”, is also a common trick: it opens as a web page, often a fake sign-in page. Unit 3’s {{malware}} entry explains why."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open your phone’s files app (**Files** on iPhone; **Files** or **My Files** on Android). Open **Downloads** and pick three files. Write each full name, including its extension, and which app would open it. If the app hides extensions, open the file’s details to see them. iPhone: touch and hold the file, then tap **Get Info**. Android: tap **⋮** next to the file, then **File info** or **Details**.",
      "Expected: names such as `ticket.pdf` (a PDF reader or browser), `IMG_2041.jpg` (a photo app) or `notes.docx` (a word processor). If you see an extension you don’t know, that is a file your phone may not have an app for."
    ]},
    {h:"Changing the default app", body:[
      "Changing the default app tells your system which app should open a type of file:",
      {list:[
        "**Windows 10 and 11:** **Settings → Apps → Default apps**, then choose by file type (Windows 10: **Choose default apps by file type**; Windows 11: type `.pdf` in the search box). Or right-click the file and choose **Open with**.",
        "**Mac:** select the file in Finder, choose **File → Get Info**, pick an app under **Open with**, then click **Change All**.",
        "**Chromebook:** in the Files app, right-click the file, choose **Open with**, then **Change default**.",
        "**iPhone and Android:** defaults are set for kinds of apps, such as browser and email, in Settings (search for “default”). For other files, use the share button and choose the app."
      ]},
      {h:"Sync errors"},
      "Cloud storage apps keep copies of your files the same on every device (Codex page from Unit 2: {{sync}}). When they can’t, you may see a warning icon, changes that don’t appear on other devices, or two files with nearly the same name. That last one is a [[sync-conflict|sync conflict]]: the file was changed in two places before the copies could match, so the service kept both.",
      {table:[
        ["Common cause","What to do"],
        ["You’re offline, or syncing is paused or signed out","Reconnect, resume syncing, or sign in again"],
        ["Your cloud [[storage-quota|storage quota]] (the space your account allows) is full","Free space in the cloud account, or buy more; until then, changes can’t upload"],
        ["The file is open on another device","Close it everywhere, then let sync finish"],
        ["The same file was edited on two devices before syncing","Open both copies, copy the changes into one, delete the other"],
        ["A name, or a chain of folder names, that is too long or uses unusual characters","Rename it with simple letters and numbers, or move it into a folder nearer the top"]
      ]},
      {tip:"Tap or click the sync app’s icon. It usually lists exactly which files have a problem and why."}
    ]},
    {h:"Storage full: which “full”?", body:[
      "There are three different kinds of “full”, and each message means something different:",
      {table:[
        ["What’s full","Typical message","Where to look"],
        ["The device’s own storage","“iPhone storage full”, “Low disk space”, “Not enough space to install this update”","The device’s storage settings"],
        ["Your cloud account’s quota","“Your iCloud storage is full”, “Your Google storage is full”, “OneDrive is full”","The cloud provider’s storage page"],
        ["One mailbox","“Mailbox full”, emails bouncing back","Your email account’s storage"]
      ]},
      "Deleting apps from your phone won’t fix a full cloud account, and buying cloud storage won’t fix a full phone. Read the message: it says which one it means. A Google account’s storage is shared between Gmail, Google Drive and Google Photos, so a full Drive can stop email arriving.",
      "Common hidden space users: videos, photos and videos saved by messaging apps, offline downloads in streaming apps, installers in the Downloads folder, and a Recycle Bin or Trash that hasn’t been emptied. (Codex page: {{recycle-bin}}.)",
      {warn:"Before you delete photos or videos to make room, check that they’re backed up somewhere else, and that the backup opens (Codex page: {{restore-test}})."},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Open your phone’s storage page (iPhone: **Settings → General → iPhone Storage**; Android: search Settings for “storage”). Write the space used and the total. Work out the percentage used: used ÷ total × 100. Then do the same for your main cloud account (in its app or on its website).",
      ]},
    {h:"Answer to Your turn 2", body:[
      {table:[
        ["Example","Working","Result"],
        ["Phone: 108 GB used of 128 GB","108 ÷ 128 × 100","about 84% used; 20 GB free"],
        ["Cloud: 13.2 GB used of 15 GB","13.2 ÷ 15 × 100","88% used; 1.8 GB free"]
      ]},
      "Your numbers will differ. Whichever percentage is higher is the one to tidy first. In this example the cloud account is closer to full, so deleting things from the phone wouldn’t help it."
    ]},
    {h:"Read the message, find the cause", body:[
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "For each message, write the cause (from this lesson’s tables) and the fix.",
      {ol:["`budget.numbers` won’t open on a Windows laptop.","“You need permission to access this item.”","“Your Google storage is full. You may not be able to send or receive email.”","A file in Downloads is called `report.pdf.part`."]},
      ]},
    {h:"Answer to Your turn 3", body:[
      {table:[
        ["Message","Cause","Fix"],
        ["`budget.numbers`","An Apple format (from the Numbers app) with no app on Windows","Ask for an `.xlsx` or PDF copy"],
        ["“You need permission”","No access","Ask the owner to share it with your account"],
        ["Google storage full","The cloud quota, shared with Gmail","Free space in Drive, Photos or Gmail, or buy more"],
        ["`report.pdf.part`","The download didn’t finish","Download it again"]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If a file won’t open, it’s corrupted.”** The wrong default app, an unfamiliar format and an unfinished download are all more common.",
        "**“Renaming the extension converts a file.”** Changing `.heic` to `.jpg` only changes the label. To convert, export or save as the new format.",
        "**“Two copies of a file mean a virus.”** A copy with a device name added is the usual sign of a sync conflict.",
        "**“Deleting photos from my phone frees cloud space.”** Only if the photos are deleted from the cloud too; check which storage the message means."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l3-x3", after:0, type:"match", q:"Match each situation to the most likely reason the file won’t open.", pairs:[
      ["Tomás on Windows receives `budget.numbers` from a colleague who uses a Mac.","An app-specific format his computer has no app for","`.numbers` is the Mac spreadsheet app’s own format. He can ask for an `.xlsx` or PDF copy."],
      ["A downloaded file is called `report.pdf.crdownload`.","The download didn’t finish","The extra `.crdownload` ending marks an unfinished browser download. Download it again."],
      ["Every PDF opens in a photo app, which shows an error.","The wrong default app for PDFs","The file is fine; the system is sending it to the wrong app. Change the default for `.pdf`."],
      ["A shared file shows “You need permission” when Ana opens the link.","She doesn’t have access to it","The owner hasn’t shared it with her account. She asks the owner for access."],
      ["A file shows “damaged” in every app, and a fresh download opens fine.","The first copy was corrupted","Another copy works, so the first copy was damaged in transfer or storage."]
    ]},
    {id:"t1u7-l3-x5", after:0, type:"spot", q:"Lucía’s Downloads folder has these files. She isn’t expecting any parcel deliveries. Tap the ones she shouldn’t open (risky, suspicious or unfinished).", ask:"shouldn’t be opened", mono:true, parts:[
      {t:"vacation-photos.zip (from her sister, as promised)", flag:false, why:"A normal compressed folder she was expecting. Extract it to see the photos (Unit 2)."},
      "\n", {t:"invoice_0423.pdf.exe", flag:true, why:"The real extension is `.exe`: a Windows program pretending to be a PDF. Delete it; opening it could install malware."},
      "\n", {t:"schedule.pdf", flag:false, why:"An ordinary PDF. Nothing suspicious in the name."},
      "\n", {t:"recipe-book.epub.part", flag:true, why:"`.part` marks an unfinished download. It won’t open properly; download it again."},
      "\n", {t:"scan_2026-11-02.jpg", flag:false, why:"A normal image file with a sensible date in the name."},
      "\n", {t:"delivery_label.html", flag:true, why:"She isn’t expecting a parcel, and an unexpected `.html` “label” is a common trick: it opens as a web page, often a fake sign-in page. Delete it."}
    ], why:"Check the real extension at the very end of the name, and turn on file extensions if your system hides them (Unit 2)."},
    {id:"t1u7-l3-x7", after:1, type:"mcq", q:"Hana edited a document on her laptop and on her tablet while both were offline. Now her cloud folder has `plan.docx` and `plan (Hana’s tablet).docx`. What happened, and what should she do?", options:[
      {t:"A sync conflict: she should combine the two copies into one", ok:true, why:"The service couldn’t know which edits to keep, so it saved both rather than lose either. Opening both, copying the changes into one file, then deleting the extra copy keeps all her work."},
      {t:"Malware has copied her files", why:"A second copy named after one of her devices is the usual sign of a sync conflict, not malware."},
      {t:"Delete the tablet copy right away, since it’s a duplicate", why:"That would throw away the edits she made on the tablet. Check both copies first."},
      {t:"Her cloud storage is full", why:"A full quota stops uploads; it doesn’t create a named duplicate."}
    ]},
    {id:"t1u7-l3-x4", after:3, type:"sort", q:"Which storage is full? Sort each message.", buckets:["The device’s own storage","A cloud account’s quota"], items:[
      {t:"“Not enough space to download this update. Free up space on your phone.”", b:0, why:"The update needs room on the phone itself, so device storage is full."},
      {t:"“Your Google storage is full. You may not be able to send or receive email.”", b:1, why:"A Google account’s storage is shared between Gmail, Drive and Photos; this is the cloud quota."},
      {t:"“Low disk space on Local Disk (C:)”", b:0, why:"C: is the computer’s own drive."},
      {t:"“iCloud storage is full. Photos and files aren’t uploading.”", b:1, why:"The iCloud account is out of space; deleting apps from the phone won’t fix it."},
      {t:"“Cannot take photo: there is not enough available storage.”", b:0, why:"New photos are saved on the device first, so the device is full."},
      {t:"“OneDrive is full. Files can’t sync.”", b:1, why:"The OneDrive account’s quota is used up, so changes can’t upload."}
    ]}
   ],
   apply:{intro:"Set up your files so the common problems are easy to spot.", tasks:[
     {t:"Show file extensions (needs a computer, about 5 minutes)", how:{
       win:["Windows 10: open File Explorer, choose the **View** tab and tick **File name extensions**. Windows 11: **View → Show → File name extensions**.","Open Downloads and check one file name: you should now see `.pdf`, `.jpg` and so on."],
       mac:["In Finder, choose **Finder → Settings** (older: **Preferences**) **→ Advanced** and tick **Show all filename extensions**."],
       chromeos:["The Files app shows extensions already. Open Downloads and check one file name."],
       phone:["Phones show extensions in the file’s info. You did this in Your turn 1."]
     }},
     {t:"Tidy the fuller storage (works on a phone, about 15 minutes)", how:["Take the storage you found closer to full in Your turn 2.","Find its three biggest space users (the storage page lists them).","Delete or move one thing you don’t need, after checking it is backed up. Note the new percentage in your log."]}
   ], proof:"File extensions visible on your computer, and your fuller storage a little emptier, with the before and after percentages in your log."},
   read:[
     {book:"wss", where:"Background reading: Chapter 2, Section 2.1 “Software Basics”"}
   ]
  },
  /* ===================== LESSON 8 · Bluetooth, sound and calls ===================== */
  {id:"t1u7-l4", title:"Bluetooth, sound and video calls", minutes:85,
   hook:{q:"On a video call, nobody can hear you. How many different switches and settings could be causing the silence?", options:["Just one: the call’s mute button","Two: the mute button and your volume","Three or four at most","About six, in a chain from the microphone to the app"], answer:3, reveal:"**About six.** Your voice passes through the microphone itself, its cable or Bluetooth link, the system’s choice of microphone, the system’s privacy permission, the app or browser permission, and finally the mute button in the call. A break in any link means silence. This lesson shows how to check each link in turn."},
   goals:[
     "Trace an accessory problem along its chain, from the device to the app",
     "Fix Bluetooth pairing problems by understanding what pairing stores",
     "Get a microphone, camera and speakers working in calls, including permissions"
   ],
   learn:[
    {h:"Think in a chain", body:[
      {lead:"Every accessory works through a chain of links. A break in any one gives the same symptom: “it doesn’t work”."},
      "**Time for this lesson:** about 85 minutes in all: about 15 minutes of reading and about 70 minutes of practice. Everything **works on a phone**. Allow extra time if you type on a phone.",
      "A [[peripheral]] is any device you connect to a computer or phone: headphones, a mouse, a printer, a monitor. Take a microphone in a video call. Your voice passes through the microphone itself, then a cable or wireless link, then the system’s choice of input device, then the system’s privacy permission for the app. Next come the app’s or website’s own permission and microphone choice. Finally, it reaches the call’s mute button. Each link is a different setting in a different place.",
      {fig:'<svg viewBox="0 0 340 436"><defs><marker id="m74" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="10" y="26" width="252" height="46" rx="9" stroke-width="2"/><text x="136" y="45" text-anchor="middle">1 · Microphone itself</text><text class="s" x="136" y="62" text-anchor="middle">mute switch, plugged in, charged</text><path class="d-ink" d="M136,73 L136,86" stroke-width="2" marker-end="url(#m74)"/><rect class="d-lup" x="10" y="88" width="252" height="46" rx="9" stroke-width="2"/><text x="136" y="107" text-anchor="middle">2 · Connection</text><text class="s" x="136" y="124" text-anchor="middle">cable, adapter or Bluetooth link</text><path class="d-ink" d="M136,135 L136,148" stroke-width="2" marker-end="url(#m74)"/><rect class="d-rose" x="10" y="150" width="252" height="46" rx="9" stroke-width="2"/><text x="136" y="169" text-anchor="middle">3 · System input setting</text><text class="s" x="136" y="186" text-anchor="middle">right mic chosen, level up</text><path class="d-ink" d="M136,197 L136,210" stroke-width="2" marker-end="url(#m74)"/><rect class="d-rose" x="10" y="212" width="252" height="46" rx="9" stroke-width="2"/><text x="136" y="231" text-anchor="middle">4 · System privacy setting</text><text class="s" x="136" y="248" text-anchor="middle">the app may use the mic</text><path class="d-ink" d="M136,259 L136,272" stroke-width="2" marker-end="url(#m74)"/><rect class="d-gold" x="10" y="274" width="252" height="46" rx="9" stroke-width="2"/><text x="136" y="293" text-anchor="middle">5 · Browser or app permission</text><text class="s" x="136" y="310" text-anchor="middle">site allowed, right mic picked</text><path class="d-ink" d="M136,321 L136,334" stroke-width="2" marker-end="url(#m74)"/><rect class="d-gold" x="10" y="336" width="252" height="46" rx="9" stroke-width="2"/><text x="136" y="355" text-anchor="middle">6 · Mute button in the call</text><text class="s" x="136" y="372" text-anchor="middle">you are unmuted</text><text class="s" x="300" y="16" text-anchor="middle">your voice</text><path class="d-ink" d="M300,24 L300,388" stroke-width="2" marker-end="url(#m74)"/><rect class="d-sage" x="10" y="394" width="322" height="30" rx="9" stroke-width="2"/><text x="171" y="414" text-anchor="middle">Heard by everyone in the call</text></svg>', alt:"A vertical chain of six boxes that your voice passes through, from top to bottom. First, the microphone itself (mute switch, plugged in, charged). Second, the connection (cable, adapter or Bluetooth link). Third, the system input setting (right mic chosen, level up). Fourth, the system privacy setting (the app may use the mic). Fifth, the browser or app permission (site allowed, right mic picked). Sixth, the mute button in the call. At the bottom: heard by everyone in the call.", cap:"The path from your voice to a video call. Check each link in turn; a break anywhere means silence."},
      "This is the method from Lessons 1 and 2. Find the scope (every app or one? every device or this one?). Then use swap tests to find the broken link:",
      {table:[
        ["If it works…","…then the problem is probably"],
        ["on another device","this device’s settings, port or permissions"],
        ["in another app","the first app’s own settings or permissions"],
        ["with another cable or adapter","the original cable or adapter"],
        ["in another port","the first port (dirt, damage, or a port that doesn’t support that use)"]
      ]}
    ]},
    {h:"Bluetooth pairing problems", body:[
      "[[bluetooth|Bluetooth]] devices must be [[pairing|paired]] before they connect. Pairing is like two people being introduced and swapping phone numbers. Each device stores a record of the other, so that later connections happen automatically. Most Bluetooth problems come from that introduction going wrong, or from a device that’s busy with someone else.",
      {table:[
        ["Problem","Why it happens","Fix"],
        ["The accessory doesn’t appear in the list","It isn’t in **pairing mode** (ready to be found)","Follow its manual: often hold a button until a light flashes"],
        ["It connects to your phone instead","It reconnects to the last device it knew","Turn Bluetooth off on the other device, or disconnect it there"],
        ["It connected yesterday, not today","A low battery, or out of range","Charge it; move closer; turn it off and on"],
        ["It drops out or crackles","Distance, walls or interference","Move closer; move away from other wireless devices"],
        ["It shows as paired but won’t connect","The stored pairing record is broken","**Remove** or **forget** it, then pair again from the start"]
      ]},
      "To remove a device: on Windows 10, **Settings → Devices → Bluetooth & other devices**, select the device, **Remove device** (Windows 11: **Settings → Bluetooth & devices → Devices**, then **⋯ → Remove device**). On a Mac or iPhone, open Bluetooth settings, tap the info button next to the device, then **Forget This Device**. On Android, open Bluetooth settings (often under **Connected devices**), tap the settings icon next to the device, then **Forget** or **Unpair**.",
      {tip:"AirPods are different from most accessories. Apple notes that when you forget AirPods on an iPhone or iPad, they are removed from all your devices signed in to the same Apple Account. Most other Bluetooth accessories are paired with each device separately."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open your phone’s Bluetooth settings. Count the devices in the paired list and write the number. Then remove one you no longer own or use, following the steps above. If every device is still in use, write which one you would remove first and why.",
      "Expected: most phones list between 2 and 15 devices: old cars, rental speakers, headphones you gave away. A shorter list means fewer accessories trying to connect to the wrong device."
    ]},
    {h:"Microphone and camera in calls", body:[
      "When people can’t hear or see you, work down the chain. The most common causes, roughly in order of how often they catch people out:",
      {ol:[
        "**Muted somewhere.** The call’s mute button, a mute switch on the headset, or a microphone key on the keyboard. A camera may have a physical cover.",
        "**The wrong device chosen.** The app uses the laptop’s built-in microphone while you speak into a headset, or the other way round. Every call app has audio and video settings where you choose the microphone, speaker and camera.",
        "**A permission blocked for the whole device.** Phones and computers let you block apps from the microphone and camera completely ([[app-permissions]] in Unit 3). An app without permission hears only silence.",
        "**A permission blocked in the browser.** If the call runs in a web browser, the website also needs permission. Look for a camera or microphone icon in or next to the address bar, or tap the icon at the left of the address, and set both to **Allow**.",
        "**The hardware or its connection.** An empty headset battery, a loose plug, a headset paired to another device."
      ]},
      {table:[
        ["Device","Where the microphone permission is"],
        ["Windows 10","**Settings → Privacy → Microphone**: turn on access for the device, for apps, and for desktop apps. Test it in **Settings → System → Sound → Input**"],
        ["Windows 11","**Settings → Privacy & security → Microphone**; test it in **Settings → System → Sound → Input**"],
        ["Mac","**System Settings → Privacy & Security → Microphone**"],
        ["iPhone","**Settings → Privacy & Security → Microphone**"],
        ["Android","**Settings → Apps →** the app **→ Permissions → Microphone**. Many phones also have a **Microphone access** tile in Quick Settings that blocks the mic for every app"]
      ]},
      "The camera has a matching setting in the same places, called **Camera**.",
      {ex:"Amara joins a call in her browser. Others see her but can’t hear her.\nCall mute? Off. Headset mute switch? Off.\nWrong device? In the call’s audio settings the microphone is “Headset”, which is right.\nSystem test: in the sound input settings, the level bar moves when she speaks, so the system hears her.\nBrowser permission: the address bar shows a crossed-out microphone. She taps it and chooses **Allow** for this site, then reloads.\nVerify: the call’s mic test shows her voice. Document: “Site had mic blocked; allowed it.”", label:"Worked example: working down the chain"},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Pick one call or video app on your phone. Check its microphone and camera permission (iPhone: **Settings → Privacy & Security → Microphone**, then **Camera**; Android: **Settings → Apps →** the app **→ Permissions**). Write: allowed or not allowed, for each. Don’t change anything you don’t want to change.",
      "Expected: for an app you use for calls, both should be allowed (on Android, often “Allow only while using the app”). If one is blocked, that app hears or sees nothing, whatever else you fix."
    ]},
    {h:"No sound coming out", body:[
      "Sound going **out** has its own chain, in the other direction: the app’s volume, the system volume and mute, the chosen **output device** (speakers, headphones, a Bluetooth speaker, a TV), the connection, and the speaker or headphones themselves.",
      "The most common surprise is the output device. Sound goes to a Bluetooth speaker in another room, or to headphones you aren’t wearing, because the device connected to them by itself. On a phone, the output appears in Control Center (iPhone) or the media controls in Quick Settings (Android). On Windows 10 and 11, select the speaker icon near the clock to choose the output.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Abebe’s phone plays no sound from a video. The volume is up. His Bluetooth speaker in the kitchen is switched on. Write the link you would check first, and how.",
      {h:"Answer to Your turn 3"},
      {table:[
        ["Link","Why first","How"],
        ["Output device","The kitchen speaker is on and may have connected by itself, so the sound is going there","Open Control Center (iPhone) or the media controls (Android) and choose the phone’s own speaker, or turn Bluetooth off for a moment as a test"]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If others can’t hear me, my microphone is broken.”** A mute button, a blocked permission or the wrong device chosen are far more common.",
        "**“Forgetting a Bluetooth device breaks it.”** It only deletes the stored pairing record; pair again to make a new one.",
        "**“Allowing the microphone for the browser allows it for every site.”** Each website needs its own permission too.",
        "**“No sound means the speakers are broken.”** Check which output device is chosen first."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l4-x2", after:1, type:"mcq", q:"Sione’s wireless earbuds won’t show up when he tries to add them to his laptop. They work with his phone, which is in his pocket with Bluetooth on. What’s the most likely problem?", options:[
      {t:"The earbuds are still connected to his phone", ok:true, why:"So they aren’t available for a new pairing. Many accessories connect automatically to the last device they knew. He should turn off Bluetooth on the phone, put the earbuds in pairing mode, then add them on the laptop."},
      {t:"The laptop needs a new Bluetooth part fitted", why:"Possible but unlikely. The earbuds being busy with the phone explains the symptom without any faulty part."},
      {t:"Earbuds can only ever pair with one device", why:"Most can be paired with several devices; they usually connect to one at a time."},
      {t:"He needs to reset his laptop", why:"Much too drastic. Freeing the earbuds from the phone is the obvious first test."}
    ]},
    {id:"t1u7-l4-x7", after:1, type:"order", q:"Ana’s Bluetooth speaker shows as “paired” on her laptop but never connects. Put the fix in order.", items:[
      {t:"Remove the speaker from the laptop’s Bluetooth device list", why:"“Paired but won’t connect” points to a broken stored pairing record, so delete it first."},
      {t:"Put the speaker into pairing mode, following its manual", why:"It must be ready to be found before the laptop can see it again. Pairing mode usually switches off after a short time, so turn it on just before adding it."},
      {t:"Add it again on the laptop and connect", why:"A fresh pairing creates a new, working record on both devices."},
      {t:"Play sound to verify, then note what fixed it", why:"Verify and document, as in Lesson 2."}
    ]},
    {id:"t1u7-l4-x1", after:2, type:"order", q:"In a browser-based call, nobody can hear Kenji. Put these checks in a sensible order, starting with the quickest and most common.", items:[
      {t:"Check he isn’t muted in the call or on his headset", why:"Mute is the most common cause and takes seconds to check: question the obvious."},
      {t:"Check the call’s audio settings use the right microphone", why:"Choosing the wrong input is very common, especially with a headset and a built-in mic."},
      {t:"Check permissions: the address bar’s microphone icon for the site, then the system’s microphone settings for the browser", why:"Next, permissions. The crossed-out icon in the address bar is the quickest to see; the system setting comes after it."},
      {t:"Swap in another headset, or try his on another device", why:"If settings all look right, a swap test checks the hardware."}
    ]},
    {id:"t1u7-l4-x4", after:2, type:"sort", q:"Lucía’s microphone problem could be in a setting for the whole device or in a setting inside one app or website. Sort each setting.", buckets:["Whole-device (system) setting","Inside one app or website"], items:[
      {t:"Windows: Settings → Privacy → Microphone → microphone access for this device", b:0, why:"This system switch affects every app on the computer."},
      {t:"The microphone chosen in a video app’s audio settings", b:1, why:"Each app keeps its own choice of microphone."},
      {t:"Android’s Microphone access tile in Quick Settings", b:0, why:"It blocks the microphone for every app on the phone."},
      {t:"A website’s microphone permission in the browser", b:1, why:"This applies only to that website."},
      {t:"The mute button inside the call", b:1, why:"It mutes you in that call only."},
      {t:"Mac: System Settings → Sound → Input", b:0, why:"It sets the default input device for the whole Mac."}
    ]},
    {id:"t1u7-l4-x8", after:3, type:"explain", q:"Abebe’s headset microphone works in a voice-recorder app but nobody can hear him in a browser video call. Explain how thinking in a chain helps him find the problem.", hint:"List the links your voice passes through. Which links has the recorder app already proved are working?", model:"His voice passes through a chain: the microphone, the cable or Bluetooth link, the system’s choice of input device, the system’s privacy permission, the browser’s or website’s permission and microphone choice, and the call’s mute button. A break anywhere gives the same symptom: silence. The mic works in another app, so the microphone, the connection and the system’s input choice are probably fine. The break is in the links that belong to the browser and the call. He should check whether the system lets the browser use the microphone, whether the site is allowed, whether the call has the headset chosen, and whether he is muted.", points:["Describes the chain of links from microphone to call", "Says a break in any link gives the same symptom", "Uses the working recorder app to rule out the earlier links", "Points to the browser or call’s own permission, device choice or mute"]}
   ],
   apply:{intro:"Check your call setup and your accessories while nothing is urgent.", tasks:[
     {t:"Test your microphone before a call (works on a phone; the computer steps need a computer; about 10 minutes)", how:{
       win:["Windows 10: **Settings → Privacy → Microphone** (Windows 11: **Settings → Privacy & security → Microphone**). Check that access is on, and which apps are allowed. Then do the same for **Camera**.","Open **Settings → System → Sound**. Under **Input**, choose your microphone and speak: the level bar should move."],
       mac:["Open **System Settings → Privacy & Security → Microphone**, then **Camera**, and check which apps are allowed.","Open **System Settings → Sound → Input**, pick your microphone and watch the input level as you speak."],
       chromeos:["In Chrome, visit a site you use for calls, select the icon at the left of the address bar, and check **Microphone** and **Camera**."],
       phone:["Open your call app and find its test or preview option (most have one in settings). Use it and check that your voice is heard and your picture appears.","Expected: a moving level bar or a recording you can play back."]
     }},
     {t:"Tidy your Bluetooth list on a second device (works on a phone or computer, about 5 minutes)", how:["Do Your turn 1 again on another device you own: a tablet, laptop or computer.","Remove devices you no longer use. Write in your log which accessories are paired with which devices."]}
   ], proof:"A microphone test that worked, and shorter Bluetooth lists with a note of what is paired where."},
   read:[
     {book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Personal Computers and Devices” (peripherals)"}
   ]
  },
  /* ===================== LESSON 9 · Screens, cables and printers ===================== */
  {id:"t1u7-l10", title:"Screens, cables, keyboards and printers", minutes:85,
   hook:{q:"Two USB-C cables look identical. One charges your laptop fast and shows a picture on your monitor; the other only charges slowly. How?", options:["One of them must be fake","USB-C is only the plug shape; what a cable can carry differs","The slow one is plugged in upside down","Laptops accept only one cable each"], answer:1, reveal:"**USB-C is only the shape of the plug.** Cables with the same plug can carry different amounts of power and data, and only some carry video. This lesson covers monitors, cables, keyboards, drivers and printers: the accessories that usually need a computer."},
   goals:[
     "Check an external display from the screen back to the computer",
     "Explain why two USB-C cables can behave differently, and read a charger’s label",
     "Fix a keyboard that types the wrong symbols, and get drivers safely",
     "Follow a print job from the app to the printer"
   ],
   learn:[
    {h:"External displays", body:[
      {lead:"When a monitor or TV shows nothing, or the wrong thing, check the chain from the screen back to the computer."},
      "**Time for this lesson:** about 85 minutes in all: about 15 minutes of reading and about 70 minutes of practice. Your turns 1 and 3 **work on a phone**; Your turn 2 **needs a computer**. Allow extra time if you type on a phone.",
      {list:[
        "**The display:** switched on, brightness up, and set to the **right input** (the socket the cable is in, such as HDMI 1, HDMI 2 or USB-C). Use the monitor’s own buttons. This is one of the most common causes.",
        "**The cable and adapter:** firmly connected at both ends. Try another cable. With USB-C, the port, the cable and any adapter must **all** be able to carry video. Look next to the port for a small screen symbol (video) or the **Thunderbolt** symbol: a lightning bolt with an arrowhead at the bottom. Thunderbolt is a fast kind of USB-C port that always carries video. A plain lightning bolt or a battery symbol usually means the port charges, which says nothing about video. If there is no symbol, check the computer’s manual. (Apple’s **Lightning** cable for older iPhones is something else, and is not used for monitors.)",
        "**The computer’s settings:** on Windows 10 and 11, press [[kbd:Win]] + [[kbd:P]] and choose **Extend** or **Duplicate**, or open **Settings → System → Display** and select **Detect**. On a Mac, open **System Settings → Displays**.",
        "**Hubs and docks** (boxes that add extra ports): connect the display directly to test, because hubs often cause problems."
      ]},
      "On Windows, if the picture flickers, Microsoft suggests a quick test: open Task Manager. If Task Manager flickers along with everything else, the display [[driver]] is the likely cause. If everything except Task Manager flickers, an app is the likely cause."
    ]},
    {h:"Cables and chargers", body:[
      "[[usb-c|USB-C]] is the name of a **plug shape**, not a promise of what the cable can do. Two cables that look the same can differ in three ways:",
      {table:[
        ["What it carries","What varies"],
        ["Power","Measured in watts (W). Certified USB-C cables are labeled 60 W or 240 W; older cables may say 100 W. The charger has its own wattage too"],
        ["Data","How fast files copy. Some cables copy slowly (the old USB 2.0 speed); faster cables show a speed such as 10 or 40 Gbps"],
        ["Video","Only some ports and cables carry a picture to a monitor"]
      ]},
      {table:[
        ["Symptom","Likely cable or charger cause"],
        ["Laptop charges slowly or says “slow charger”","A charger with too few watts, or a cable not rated for the power"],
        ["External drive copies very slowly","A cable or port limited to the slow USB 2.0 speed"],
        ["Monitor says “no signal” over USB-C","The cable, adapter or port can’t carry video"],
        ["Phone charges, but the computer doesn’t see it","A charge-only cable, or the phone hasn’t allowed file transfer (Android: choose **File transfer** in the USB notification; iPhone: tap **Trust**)"]
      ]},
      {key:"When a USB-C accessory misbehaves, swap the cable first. Use the cable that came with the device, or one whose label lists the power and speed you need."},
      "A charger’s label gives its output as volts (V) and amps (A). Watts = volts × amps. For example, “5V⎓3A” means 5 volts at 3 amps, which gives 5 × 3 = 15 W. (The ⎓ symbol, a line over a dashed line, just means direct current, the kind of power chargers give. It is not a minus sign.) Many chargers list several outputs; the biggest watt figure is what it can give a device that asks for it.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Find the small print on two chargers you own (a phone charger and any other). For each, write the output lines and work out the watts. Some chargers print the watts directly, such as “20W”.",
      {h:"Answer to Your turn 1"},
      {table:[
        ["Label","Working","Watts"],
        ["5V⎓2A","5 × 2","10 W: a basic phone charger"],
        ["5V⎓3A, 9V⎓2.22A","5 × 3 = 15; 9 × 2.22 = about 20","about 20 W: a fast phone charger"],
        ["20V⎓3.25A","20 × 3.25","65 W: a typical laptop charger"]
      ]},
      "A 10 W phone charger can charge a laptop that expects 65 W very slowly, or not at all. That is the “slow charger” message."
    ]},
    {h:"Keyboards, mice and drivers", body:[
      "For wireless keyboards and mice, check batteries first, then the connection: a Bluetooth link (Lesson 8) or a small USB receiver (try another port, plugged in directly). For a mouse that skips, try another surface.",
      "For a keyboard that types the wrong symbols, such as `@` where you expect `\"`, the **keyboard layout** (which symbol each key types) has usually changed. A shortcut can switch layouts by accident: on Windows, [[kbd:Win]] + [[kbd:Space]] switches between installed layouts, shown by a short language name near the clock. On a Mac, look for the input menu in the menu bar.",
      "A [[driver]] is the small program that lets the system use one piece of hardware. A [[driver-update|driver update]] can fix a problem, and now and then cause one:",
      {list:[
        "**Windows 10 and 11:** Windows Update installs most drivers automatically. Extra ones appear under **optional updates** (in Settings, search for “optional updates”). If there are none, use the device maker’s official website. If a problem began right after a driver update, Device Manager can go back to the old version (**Roll Back Driver**).",
        "**Mac, Chromebook, iPhone and Android:** drivers come with system updates.",
        "**Never** install drivers from pop-ups, ads or “driver updater” tools."
      ]},
      {h:"Your turn 2 · needs a computer · about 6 minutes"},
      "Look at the sides and back of your laptop or computer. Write every port you see and any symbol next to it. Then decide which ones could carry video to a monitor. Check against the manual or the maker’s specification page for your model (Lesson 1’s Apply task gave you the model).",
      "Expected: for example “2 × USB-A (rectangular), 1 × USB-C with a Thunderbolt symbol, 1 × HDMI, headphone socket”. HDMI always carries video. A USB-C port carries video only if the maker says so; a Thunderbolt symbol (a bolt with an arrowhead) or a screen symbol means it does. A plain bolt or battery symbol on its own only tells you it charges. USB-A ports don’t carry video."
    ]},
    {h:"Printing: follow the print job", body:[
      "A print job travels through a chain, like an internet request. The **app** sends it to the [[print-queue|print queue]], the list of documents waiting on your device. The queue passes it through the printer’s driver, over a **connection** (a USB cable or the network), to the **printer**. Check the chain in this order:",
      {ol:[
        "**The printer itself:** turn it off, unplug it, wait 30 seconds, plug it in and turn it on. Check paper, ink or toner, jams and open covers.",
        "**The connection:** for a USB printer, check the cable. For a wireless printer, make sure it is on the **same Wi-Fi network** as your device. After a new router, a printer often needs to join the new network from its own screen or app.",
        "**The queue:** open it and cancel any job marked with an error; one stuck job can block all the others. Windows 10: **Settings → Devices → Printers & scanners →** your printer **→ Open queue**. Windows 11: **Settings → Bluetooth & devices → Printers & scanners →** your printer **→ Open print queue**.",
        "**Remove and add the printer again**, which also refreshes the driver.",
        "**The driver:** get it through Windows Update or the printer maker’s official site."
      ]},
      "Phones and Chromebooks usually print over Wi-Fi without a separate driver. If the printer doesn’t appear, the same-network check is the first one.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Fatima got a new router yesterday. Today her wireless printer shows “offline” on every laptop at home. Write the link in the print chain that is most likely broken, and the fix.",
      ]},
    {h:"Answer to Your turn 3", body:[
      {table:[
        ["Link","Why","Fix"],
        ["The connection","Every laptop fails in the same way, and the change was the router. The printer is still trying to join the old Wi-Fi network","Join the printer to the new Wi-Fi from its own screen or app, then print a test page"]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“All USB-C cables are the same.”** They share a plug shape, not power, speed or video support.",
        "**“A bigger charger can damage my phone.”** A device takes only the power it asks for; a good charger with more watts is fine.",
        "**“The printer is broken.”** Most printing problems are a stuck queue, a different network or a missing driver.",
        "**“Driver updater apps keep my computer healthy.”** Windows Update and the maker’s site are the safe sources."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l4-x5", after:0, type:"mcq", q:"Fatima connects her laptop to a monitor through a USB-C hub. The monitor says “no signal”. Which test finds the problem fastest?", options:[
      {t:"Connect the monitor directly to the laptop, without the hub", ok:true, why:"Use a cable known to carry video. This swap test removes the hub: if the direct cable works, the hub (or its cable) is the weak link. Both Microsoft and Apple suggest connecting directly to test."},
      {t:"Update every driver on the laptop, then restart it and test again", why:"A broad change that doesn’t test a specific guess. The hub is the most likely suspect; test it first."},
      {t:"Replace the monitor’s power cable", why:"The monitor shows a “no signal” message, so it has power. The picture isn’t arriving; test the hub first."},
      {t:"Turn off Bluetooth", why:"Bluetooth has nothing to do with a wired monitor connection."}
    ]},
    {id:"t1u7-l4-x3", after:1, type:"match", q:"Match each USB-C problem to the most likely reason.", pairs:[
      ["A monitor shows “no signal” through a cheap USB-C cable, but works with the cable that came with it.","The cheap cable can’t carry video","Video over USB-C needs every part of the path, cable included, to carry video."],
      ["Copying photos to an external drive takes far longer than its box promises.","The cable or port is limited to the slow USB 2.0 speed","A faster cable and port fix it."],
      ["A laptop warns “slow charger connected” with a small phone charger.","The charger doesn’t supply enough watts","Laptops need much more power than phones. The charger’s wattage is too low."],
      ["An Android phone charges from the computer, but no files appear.","File transfer hasn’t been allowed on the phone","Android starts in charging mode; choose File transfer in the USB notification."]
    ]},
    {id:"t1u7-l4-x6", after:2, type:"mcq", q:"Since this morning, Tomás’s keyboard types `@` when he presses the key that usually gives `\"`, and some other symbols have moved too. Letters are fine. What’s most likely?", options:[
      {t:"The keyboard layout or input language has changed", ok:true, why:"Swapped symbols with correct letters are the usual sign of a different layout (for example, a US layout instead of a UK one). A keyboard shortcut can switch layouts by accident. He can check the language name near the clock on Windows, or the input menu on a Mac."},
      {t:"The keyboard is broken", why:"A broken key would fail or type nothing; consistent swapped symbols point to a setting."},
      {t:"He needs a new keyboard driver from a download site", why:"Layouts are a system setting. Drivers from download sites are also a malware risk."},
      {t:"Num Lock is on", why:"Num Lock affects the number pad, not which symbols the main keys produce."}
    ]},
    {id:"t1u7-l3-x6", after:4, type:"mcq", q:"Dmitri’s Windows laptop says it sent a document to the printer, but nothing prints. Other laptops in the house print fine. What is the best first check?", options:[
      {t:"Open the print queue and cancel any job showing an error", ok:true, why:"Other laptops print, so the printer and network are working. The problem is on his laptop, and a stuck job in the queue is the most common cause. It’s quick to check and loses nothing."},
      {t:"Buy a new printer", why:"The printer works for everyone else, so it isn’t the cause."},
      {t:"Reset Windows", why:"Far too drastic. The scope (one laptop) points first to his print queue, printer settings or driver."},
      {t:"Replace the ink cartridges", why:"Other laptops print fine through the same printer, so the ink isn’t the problem."}
    ]}
   ],
   apply:{intro:"Sort out the cables and printers you have now.", tasks:[
     {t:"Sort your cables (works anywhere, about 15 minutes)", how:["Gather your USB-C cables and chargers. Look for printed ratings (such as 60W, 100W or 240W, or a speed such as 10Gbps) on the cable, plug or packaging.","Write each charger’s watts, using Your turn 1.","Label the cable that came with each device, and put aside any that only charge slowly or don’t copy files."]},
     {t:"Print a test page and find the queue (needs a computer and a printer; about 10 minutes)", how:{
       win:["Windows 10: **Settings → Devices → Printers & scanners →** your printer **→ Manage → Print a test page**, then **Open queue**. Windows 11: **Settings → Bluetooth & devices → Printers & scanners →** your printer **→ Print test page**, then **Open print queue**.","Note in your log where the queue is, for next time."],
       mac:["Open **System Settings → Printers & Scanners**, select the printer, and open the print queue. Note where it is."],
       chromeos:["Print any page from Chrome, then open the **Print jobs** app from the launcher to see the queue."],
       phone:["No printer? Write the five-link print chain from this lesson in your log instead, so it is ready when you need it."]
     }}
   ], proof:"Your chargers’ watts written down, your cables labeled, and the print queue’s location in your log."},
   read:[
     {book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Personal Computers and Devices” (peripherals)"}
   ]
  },
  /* ===================== LESSON 10 · Getting help well ===================== */
  {id:"t1u7-l5", title:"Getting help well", minutes:95,
   hook:{q:"An AI chatbot gives you confident, step-by-step instructions for fixing an error on your laptop. What’s the sensible next step?", options:["Follow them exactly: it sounds sure","Check them against the maker’s official help before acting","Ignore them: chatbots are never useful","Ask again until two answers match, then follow them"], answer:1, reveal:"**Check them against official help first.** Chatbots can help explain an error in plain words or suggest guesses to test. But they can be confidently wrong about menu names and steps, especially for new versions. This lesson shows how to search well, judge the advice you find, and ask for help in a way people can act on."},
   goals:[
     "Search for an error message so the right pages come up",
     "Judge forum answers and help pages",
     "Write a help request that someone can act on right away",
     "Know what support staff will ask, and when remote access is safe"
   ],
   learn:[
    {h:"Search like a technician", body:[
      {lead:"Almost every problem you meet has happened to someone before. The skill is finding their answer quickly and judging whether it fits your situation."},
      "**Time for this lesson:** about 95 minutes in all: about 15 minutes of reading and about 80 minutes of practice. Everything **works on a phone**. Allow extra time if you type on a phone: Your turn 2 is a lot of typing.",
      "Start from the error message, copied exactly. The exact wording is what other people searched for and what official help pages contain. Then build your search in layers:",
      {table:[
        ["Layer","Example"],
        ["The exact message or code, in quotation marks","`\"0x80070070\"`"],
        ["The product and its version","`Windows 11 update`"],
        ["What you were doing, if there is no code","`camera closes when switching to video Android 15`"],
        ["The maker’s name, if results are noisy","add the words `Microsoft support` to your search"]
      ]},
      "Remove anything personal before searching: your name, email address, file names and account numbers. They don’t help the search and can end up in places you didn’t intend.",
      {ex:"Too vague: printer not working\nBetter: printer offline Windows 11\nBest: \"Printer in error state\" Windows 11 Wi-Fi printer\n\nThe best search uses the exact status text, the system, and the detail that matters (a Wi-Fi printer, not a USB one).", label:"Worked example: building a search", mono:true},
      "Prefer the **official help pages** of whoever makes the device, system or app. Many keep a [[knowledge-base|knowledge base]], a searchable collection of articles about known problems. These are written for current versions and won’t suggest something unsafe.",
      {tip:"AI chatbots can be useful for explaining an error in plain words or suggesting guesses to test. Check what they suggest against official help before you act on it (Unit 6 covers why)."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Kenji’s iPhone 15 shows: Cannot take photo. There is not enough available storage. Write the best search for this, using the layers above. Then read on.",
      {h:"Answer to Your turn 1"},
      {table:[
        ["Part","In the search"],
        ["Exact message, in quotes","`\"Cannot take photo\"` (and possibly `\"not enough available storage\"`)"],
        ["Product and version","`iPhone 15`"],
        ["Full search","`\"Cannot take photo\" \"not enough available storage\" iPhone 15`"]
      ]}
    ]},
    {h:"Reading forums and help pages carefully", body:[
      "A [[forum]] is an online discussion board where people ask and answer questions. Forums, including the official community sites many companies run, are full of solutions, and also of outdated, wrong or risky advice. Ask five questions:",
      {list:[
        "**Does it match your situation?** Same device, same system version, same error? An answer about Windows 11 may not apply to Windows 10.",
        "**How recent is it?** Menus and features change. Prefer answers from the last year or two.",
        "**Who answered?** Many official forums mark staff and answers that the person who asked says worked.",
        "**Do you understand what it does?** If a step involves typed commands or system files you don’t understand, stop and look for an official page that explains it.",
        "**Does it ask you to weaken security?** “Turn off your antivirus”, “stop updates” or “install this tool from my link” are warning signs."
      ]},
      {table:[
        ["Advice you might find","Verdict"],
        ["“Restart, check for updates, then try again.”","Safe and often right"],
        ["“Microsoft’s article for this error says to free up 10 GB. Here’s the link.”","Good: it points to an official source you can check"],
        ["“Download FixAllErrors.exe from my site.”","Unsafe: unknown software from a stranger"],
        ["“Just turn off your antivirus permanently.”","Unsafe: it removes your protection"],
        ["“Reinstall Windows, it’s quicker.”","Drastic: try the gentler steps first, and back up"]
      ]}
    ]},
    {h:"Write a help request people can act on", body:[
      "Whether you post in a forum, email a help desk or open a [[support-ticket|support ticket]] (a numbered request in a company’s support system), the reader can’t see your screen. A good request gives them your log notes, in an order they can scan:",
      {ol:[
        "**A one-line summary** naming the device and the problem.",
        "**Device and versions:** model, system and version, app and version.",
        "**What you were doing, what you expected and what happened.**",
        "**The exact error message**, with a screenshot if you can.",
        "**When it started and what changed** just before.",
        "**What you’ve already tried**, and what happened each time.",
        "**What you need:** a fix, advice, or a decision such as whether it’s worth repairing."
      ]},
      {ex:"Subject: Laptop won’t print after router change (Windows 11)\n\nDevice: [laptop model], Windows 11 Home 24H2\nPrinter: [printer model], connected by Wi-Fi\nProblem: Since Monday, printing shows “Printer offline”. The other two laptops at home print fine.\nWhat changed: we got a new router on Monday.\nTried: restarted laptop and printer (no change); cleared the print queue (no change); the printer’s own network report shows the old network name.\nQuestion: how do I move the printer onto the new Wi-Fi network?", label:"Worked example: a clear help request", mono:true},
      {warn:"Never include passwords, full card numbers or one-time codes in a help request. Real support staff don’t need them in writing, and anyone who asks for a code you’ve been sent should be treated as a scammer (Codex page from Unit 3: {{social-engineering}})."},
      {h:"Your turn 2 · works on a phone · about 15 minutes"},
      "Take the log entry you wrote in Lessons 1 and 2. Turn it into a help request with the seven parts above. Remove personal details you wouldn’t show a stranger. Then read it as the helper: could you start testing right away? Check it against this list:",
      {list:[
        "The summary names the device **and** the problem.",
        "There is a system version, not only a model.",
        "The error is copied exactly, or the request says there is none.",
        "“Tried” lists each step and its result, not “everything”.",
        "No password, code or card number appears anywhere."
      ]}
    ]},
    {h:"What support staff will ask, and why", body:[
      "Support staff follow the same method you learned in Lessons 1 and 2, so their questions are predictable. Having the answers ready makes the conversation shorter.",
      {table:[
        ["They ask","Why"],
        ["“Have you restarted it?”","It clears many problems. On Windows, say you used **Restart**, not Shut down: Shut down can keep some stuck state (Unit 1)"],
        ["“What model and version?”","Fixes differ between versions"],
        ["“Can you make it happen again?”","They need to reproduce it to test a fix"],
        ["“Does it happen in safe mode, another account or another network?”","Swap tests narrow down where the problem is"],
        ["“What’s the serial number?”","A unique number for your device, used to check the warranty and the exact hardware"],
        ["“May I connect to your device?”","[[remote-access|Remote access]] lets them see and control your screen over the internet"]
      ]},
      "**Remote access can be safe**, for example when your workplace IT team or a company you contacted through its official website helps you. It’s reasonable when **you** started the contact through a channel you found yourself, you can watch everything they do, and you can end the session. It is not reasonable when a stranger contacted **you** first. If a caller says they are from your workplace IT, hang up and call the IT desk on the number you already have.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Find your device’s serial number, and its maker’s official support page. iPhone: **Settings → General → About**. Android: **Settings → About phone** (sometimes under **Status**). Windows: often on a label underneath, or in the maker’s support app. Then type the maker’s support address yourself (don’t use an ad), and bookmark it. Write both in your log.",
      "Expected: a serial number of letters and digits, usually 10 to 15 characters long, and a support page on the maker’s own website, such as support.apple.com or the support section of your Android maker’s site."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The first search result is the answer.”** Check that it matches your device, version and error, and that it’s recent.",
        "**“More detail in a help request is annoying.”** The right details, in order, make it faster to answer.",
        "**“Remote access is always a scam.”** It’s safe when you started the contact through an official channel and stay in control.",
        "**“A chatbot’s steps are official.”** Check them against the maker’s help pages."
      ]}
    ]}
   ],
   try:[
    {id:"t1u7-l5-x4", after:0, type:"mcq", q:"Kenji’s iPhone 15 says “Cannot take photo: there is not enough available storage”. Which search is most likely to find a useful answer quickly?", options:[
      {t:"`\"Cannot take photo\" \"not enough available storage\" iPhone 15`", ok:true, why:"It uses the exact message in quotation marks plus his device model, so the results are pages about this message on this device."},
      {t:"`my phone camera is broken help`", why:"Vague words match millions of unrelated pages, and “broken” isn’t even the problem."},
      {t:"`Kenji photo error kenji.t@example.com`", why:"Personal details don’t help the search and shouldn’t be pasted into search boxes or forums."},
      {t:"`best new phone 2026`", why:"It jumps to replacing the phone. The message says storage is full, which is usually fixable."}
    ]},
    {id:"t1u7-l5-x5", after:1, type:"sort", q:"Hana finds these answers in a forum thread about her error. Sort each one.", buckets:["Reasonable to try","Risky: don’t follow"], items:[
      {t:"“Restart, run Windows Update, then try again.”", b:0, why:"Safe, simple and often works."},
      {t:"“Here’s the official support article for this error code, with the steps.”", b:0, why:"It points to a source she can check, written by the maker."},
      {t:"“Download my free FixPro tool from this link.”", b:1, why:"Unknown software from a stranger’s link is a common malware route."},
      {t:"“Turn off your antivirus permanently, it causes this.”", b:1, why:"Even if security software is involved, turning protection off for good creates a bigger problem."},
      {t:"“Check whether it happens in a new user account.”", b:0, why:"A swap test that changes nothing permanent and narrows the cause."},
      {t:"“Paste this long command into an admin prompt” (with no explanation)", b:1, why:"Unexplained commands with administrator rights can change or delete system settings. Find an official explanation first."}
    ]},
    {id:"t1u7-l5-x9", after:2, type:"explain", q:"Explain why a help request that says only “My laptop is broken, please help!” gets a slow answer. What does a request that someone can act on right away contain (and leave out)?", hint:"The helper can’t see your screen. What would they have to ask you first?", model:"The person reading can’t see your screen. A vague request forces them to ask question after question before they can start, which slows everything down. A good request has a one-line summary naming the device and problem. It gives the model, system and versions. It says what you did, expected and saw, and includes the exact error message, with a screenshot. It says when the problem started and what changed, lists what you’ve already tried, and says what you need. It never includes passwords or one-time codes.", points:["Says the helper can’t see your screen, so vague requests need many follow-up questions", "Includes the device and system version and the exact error message", "Includes what changed and what you’ve already tried", "Says never to include passwords or codes"]},
    {id:"t1u7-l5-x7", after:3, type:"match", q:"Match each question a support person asks with the reason they ask it.", pairs:[
      ["“What model and system version is it?”","Fixes and menus differ between versions","The right answer for one version can be wrong for another."],
      ["“Can you make it happen while I watch?”","To reproduce it, so a fix can be tested","A problem you can reproduce can be tested before and after a change."],
      ["“Does it happen in safe mode?”","To see whether something that loads at startup is involved","Safe mode is a swap test that removes extras."],
      ["“What’s the serial number?”","To check the warranty and exact hardware","Serial numbers identify the specific device and its cover."],
      ["“What did you already try?”","To avoid repeating steps and to learn from the results","Your earlier tests are evidence that narrows the cause."]
    ]},
    {id:"t1u7-l5-x8", after:3, type:"mcq", q:"In which situation is letting someone have remote access to your computer reasonable?", options:[
      {t:"You opened a support request on your workplace’s IT website, a technician asks to connect, and you can watch and end the session", ok:true, why:"You started the contact through a channel you know is official, and you stay in control. That’s how safe remote support works."},
      {t:"A caller says your computer is sending out viruses and offers to fix it remotely for free", why:"An unexpected call claiming a problem is the usual tech-support scam opening (Lesson 11)."},
      {t:"A pop-up tells you to call a number, and the person who answers asks to connect", why:"Real security pop-ups never ask you to call a number, so whoever answered is part of the scam."},
      {t:"A “refund department” calls to return money you didn’t know you were owed and needs to connect to process it", why:"The contact came from them, about money you didn’t expect: a known scam pattern."}
    ]}
   ],
   apply:{intro:"Prepare your help kit now, so it’s ready when something breaks.", tasks:[
     {t:"Send or save your help request (works on a phone, about 5 minutes)", how:["Take the help request from Your turn 2.","If the problem is still real, send it to the right place: the maker’s official support, your workplace or school IT desk, or a friend who helps you.","If not, save it in your log as a template for next time."], write:"Summary · Device and versions · What I did, expected, got · Exact message · When it started and what changed · What I tried · What I need"},
     {t:"Check your warranty (works on a phone, about 10 minutes)", how:["On the maker’s support page you bookmarked, find the warranty or coverage check. Many need the serial number.","Write the warranty end date in your log, or “ended” with the date.","Find your country’s official consumer rights organization and bookmark it: Lesson 11 explains why."]}
   ], proof:"A complete help request, your serial number and maker’s support page in your log, and your warranty date checked."},
   read:[
     {book:"wss", where:"Chapter 2, Section 2.1 “Software Basics”: “Installing and Maintaining Software” (Help menus and contacting the software company for support)"}
   ]
  },
  /* ===================== LESSON 11 · Scams, repairs, last resort ===================== */
  {id:"t1u7-l11", title:"Scams, repairs and the last resort", minutes:85,
   hook:{q:"While you browse, a full-screen warning with a loud alarm says your computer is infected and gives a phone number for “Microsoft Support”. What is it?", options:["A real warning from Windows","A scam: real warnings never ask you to call a number","A warning from your internet provider","A test from your antivirus"], answer:1, reveal:"**A scam.** Real security warnings never ask you to call a phone number. This lesson shows how fake support works, what to do if you have already been caught, and how repairs, warranties and a factory reset fit at the end of the troubleshooting method."},
   goals:[
     "Recognize tech-support scams, using official warnings",
     "Know what to do if you’ve already let a scammer in, paid, or shared a password",
     "Back up before a repair, and know your warranty and legal rights",
     "Treat a factory reset as the last resort, and prepare for one"
   ],
   learn:[
    {h:"Tech-support scams", body:[
      {lead:"Real support doesn’t find you. You find it."},
      "**Time for this lesson:** about 85 minutes in all: about 15 minutes of reading and about 70 minutes of practice. Everything **works on a phone**. Allow extra time if you type on a phone.",
      "A [[tech-support-scam|tech-support scam]] is a fraud where criminals pretend to be technical support. They contact you, or trick you into contacting them, and claim your device has a problem. Then they ask for remote access, payment for a fake fix, or both. Common openings: a full-screen browser warning with alarms and a phone number; a call “from Microsoft” or your internet provider; fake support numbers in search ads; and “refund” calls claiming you were overcharged.",
      "Official warnings are clear:",
      {list:[
        "The US Federal Trade Commission (FTC) says **real tech companies won’t contact you by phone, email or text to tell you there’s a problem with your computer**, and **real security pop-up warnings will never ask you to call a phone number**.",
        "The FTC also warns that these scammers often ask for payment by **gift cards, bank transfer, cryptocurrency or a payment app**. That money is hard to get back.",
        "Microsoft says **its genuine error messages never include a phone number to call**.",
        "In “refund” versions, the caller claims to have paid you too much and asks you to send the difference back."
      ]},
      "Fake warnings also copy real things to look convincing: a real product name in the title (“Windows Security Alert”), a real logo, an error code like the ones in Lesson 10. Anyone can type those, so on their own they prove nothing either way. Judge a warning by the signs above: a phone number to call, a locked screen, threats, a deadline, a request for payment.",
      {fig:'<svg viewBox="0 0 340 428"><defs><marker id="m75" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="6" y="6" width="328" height="200" rx="12" stroke-width="2"/><text x="170" y="28" text-anchor="middle">Safe: you start the contact</text><rect class="d-sage" x="18" y="40" width="304" height="44" rx="9" stroke-width="2"/><text x="170" y="59" text-anchor="middle">You notice a problem</text><text class="s" x="170" y="76" text-anchor="middle">you decide to get help</text><path class="d-ink" d="M170,85 L170,94" stroke-width="2" marker-end="url(#m75)"/><rect class="d-sage" x="18" y="96" width="304" height="44" rx="9" stroke-width="2"/><text x="170" y="115" text-anchor="middle">You find official support yourself</text><text class="s" x="170" y="132" text-anchor="middle">maker’s site or app, or a shop you chose</text><path class="d-ink" d="M170,141 L170,150" stroke-width="2" marker-end="url(#m75)"/><rect class="d-sage" x="18" y="152" width="304" height="44" rx="9" stroke-width="2"/><text x="170" y="171" text-anchor="middle">Help through that channel</text><text class="s" x="170" y="188" text-anchor="middle">you can watch and end any remote session</text><rect class="d-panel" x="6" y="220" width="328" height="200" rx="12" stroke-width="2"/><text x="170" y="242" text-anchor="middle">Scam: they start the contact</text><rect class="d-rose" x="18" y="254" width="304" height="44" rx="9" stroke-width="2"/><text x="170" y="273" text-anchor="middle">A pop-up, call or message finds you</text><text class="s" x="170" y="290" text-anchor="middle">“Your device is infected!”</text><path class="d-ink" d="M170,299 L170,308" stroke-width="2" marker-end="url(#m75)"/><rect class="d-rose" x="18" y="310" width="304" height="44" rx="9" stroke-width="2"/><text x="170" y="329" text-anchor="middle">Pressure to act right now</text><text class="s" x="170" y="346" text-anchor="middle">“Call this number. Don’t restart.”</text><path class="d-ink" d="M170,355 L170,364" stroke-width="2" marker-end="url(#m75)"/><rect class="d-rose" x="18" y="366" width="304" height="44" rx="9" stroke-width="2"/><text x="170" y="385" text-anchor="middle">Remote access, then payment</text><text class="s" x="170" y="402" text-anchor="middle">gift cards, crypto, transfers: stop</text></svg>', alt:"Two panels. Safe: you start the contact. You notice a problem. You find official support yourself (maker’s site or app, or a shop you chose). You get help through that channel, where you can watch and end any remote session. Scam: they start the contact. A pop-up, call or message finds you and says your device is infected. They pressure you to act right now (call this number, don’t restart). Then they ask for remote access, and payment by gift cards, crypto or transfers. Stop.", cap:"The main difference is who started the contact."},
      "**If a scary pop-up appears**, don’t call the number. Close the browser tab or the browser. If it won’t close, force the browser to quit (Lesson 6), and when you reopen it, don’t restore the previous pages. If you’re worried, run your built-in security scan yourself.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Read this email. Write every warning sign you can find, and one sentence on what Oluwaseun should do.",
      {ex:"From: Account Security <alerts@secure-device-help.net>\nSubject: Your device license expires today: renew for $249\n\nHello, we hope you are well. To stop the payment, call our support team on 1-877-555-0172 today. Your order number is DS-48817.", label:"The email", mono:true},
      {h:"Answer to Your turn 1"},
      {table:[
        ["Warning sign","Why"],
        ["An unknown company and address","He has never used this service"],
        ["A large surprise charge","Made to alarm him into acting fast"],
        ["A phone number to call","Calling leads to requests for remote access or payment"],
        ["A same-day deadline","Pressure, so he doesn’t stop to check"]
      ]},
      "What to do: don’t call. Check his real bank or card statement himself, in the bank’s app. No matching payment means it is a scam. Delete the email."
    ]},
    {h:"If you’ve already been caught", body:[
      "Scams work on careful, clever people too. If it happened, act quickly, and don’t blame yourself.",
      {table:[
        ["If you already…","Do this"],
        ["Let them connect to your device","Disconnect from the internet. Uninstall any remote-access app they had you install, and run a full security scan. From another, trusted device, change important passwords"],
        ["Gave a password","Change it right away, and anywhere you reused it; turn on two-step verification"],
        ["Paid, or gave card or bank details","Contact your bank or card company immediately, using the number on your card or in its app"],
        ["Any of these","Report it. In the US, use ReportFraud.ftc.gov. Elsewhere, use your country’s official fraud reporting service (Codex page from Unit 3: {{incident-response}})"]
      ]},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Twenty minutes ago, Ana let a caller “from her internet provider” connect to her laptop. Now she is suspicious. Write her first three actions, in order, from memory. Then compare with the answer below.",
      {h:"Answer to Your turn 2"},
      {table:[
        ["Order","Action"],
        ["1","Hang up and disconnect the laptop from the internet, so the caller loses access"],
        ["2","On the laptop: uninstall the remote-access app they had her install, and run a full security scan"],
        ["3","From another, trusted device: change important passwords and check her bank accounts. Then report it"]
      ]},
      "If your steps 2 and 3 were in the other order, that is fine: both matter, and step 3 happens on a different device. Disconnecting must come first."
    ]},
    {h:"Repairs, warranties and your rights", body:[
      "Before anyone repairs your device, including you, **back up** your files and check that the backup opens (Codex pages: {{backup}} and {{restore-test}}). Repairs can end with a wiped or replaced drive. The repair shop may ask you to turn off **Find My** (Apple) or remove your Google Account. Do that only when they ask, following their written instructions.",
      "A [[warranty]] is a promise to repair or replace faulty goods for a set time. Know which kinds you have:",
      {list:[
        "**The maker’s warranty:** check it on the maker’s official support site, usually with the serial number (Lesson 10).",
        "**Your legal rights:** many countries give buyers rights over faulty goods for longer than the maker’s warranty, whatever the warranty says. In the European Union, for example, the seller must give at least two years. Your country’s official consumer rights organization explains yours.",
        "**Extended warranties and insurance:** read what they cover (accidental damage? batteries?) before paying."
      ]},
      "Go to a repair shop for physical damage, a swollen battery, liquid, or a failing drive, or when the method has run out of guesses. The shop can be the maker’s, one the maker approves, or an independent one with good reviews."
    ]},
    {h:"Factory reset: the last resort", body:[
      "A [[factory-reset|factory reset]] erases your data, settings and apps and returns the device to how it left the factory. It fixes stubborn software problems and is essential before you sell or give away a device. But it is the **last resort**, after every gentler step.",
      "Before you sell or give a device away, also sign out of your accounts on it, following the maker’s instructions: your Apple Account (this also turns off **Find My**) or your Google Account. If you skip this, the new owner can be locked out by your account after the reset.",
      {table:[
        ["Device","Where it is"],
        ["Windows 10","**Settings → Update & Security → Recovery → Reset this PC**. **Keep my files** removes apps and settings; **Remove everything** also removes files"],
        ["Windows 11","**Settings → System → Recovery → Reset PC**, with the same two choices"],
        ["Mac (from about 2018, macOS Ventura or later)","**System Settings → General → Transfer or Reset → Erase All Content and Settings**"],
        ["iPhone","**Settings → General → Transfer or Reset iPhone → Erase All Content and Settings**"],
        ["Android","Usually **Settings → System → Reset options → Erase all data (factory reset)**; names vary by maker"],
        ["Chromebook","**Powerwash**: sign out, press and hold [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Shift]] + [[kbd:R]], then **Restart** and **Powerwash**"]
      ]},
      {warn:"Before a reset: back up and test the backup. Know the passwords for the accounts on the device. Google says an Android phone asks for its Google Account after a reset, and suggests waiting 24 hours after changing that password. Have your BitLocker recovery key for an encrypted Windows PC (Lesson 3), and charge the device. Work or school devices: ask IT first."},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Do a readiness check for your phone, without resetting it. Write the answers in your log:",
      {list:[
        "When was the last backup? (iPhone: **Settings →** your name **→ iCloud → iCloud Backup**. Android: search Settings for “backup”.)",
        "Do you know your Apple Account or Google Account password without looking it up? (Yes or no.)",
        "Are your photos stored somewhere other than this phone?",
        "Which apps keep data only on this phone (from Lesson 6’s Apply task)?"
      ]},
      "Expected: a backup date within the last week, “yes” to the password, and a plan for any app whose data is only on the phone. Any “no” is something to fix before you ever need a reset."
    ]}
   ],
   try:[
    {id:"t1u7-l5-x1", after:0, type:"spot", q:"While browsing, Mei’s screen fills with this warning and a loud alarm. Tap the warning signs that it’s a scam.", ask:"is a scam sign", parts:[
      {t:"Windows Security Alert", flag:false, why:"A title naming a real product isn’t proof either way: anyone can type it. The other signs give it away."},
      "\n", {t:"Your computer has been BLOCKED due to a virus.", flag:true, why:"Real security software doesn’t lock your whole screen inside a web page. This is a browser page pretending to be a system message."},
      "\n", {t:"Call Microsoft Support now: +1-800-555-0199", flag:true, why:"Microsoft says its genuine error messages never include a phone number. The FTC says real security pop-ups never ask you to call."},
      "\n", {t:"Do not restart or close this window, or your files will be deleted.", flag:true, why:"A threat made to stop her doing the right thing: closing the browser."},
      "\n", {t:"Error code: 0x80070005", flag:false, why:"Real error codes look like this, and scammers copy them to seem convincing. A code alone isn’t a sign either way."},
      "\n", {t:"A technician will guide you through the payment of the unlock fee.", flag:true, why:"Payment to “unlock” a device is the scammer’s goal."}
    ], why:"Close the browser (force quit it if needed), don’t restore the pages, and run a scan with her built-in security app if she’s worried."},
    {id:"t1u7-l5-x2", after:0, type:"spot", q:"Oluwaseun receives this email. He doesn’t recognize the company and doesn’t remember buying any protection plan. Tap the warning signs.", ask:"is a warning sign", parts:[
      "From: ", {t:"Tech Support Billing <billing@pc-careplus-renew.com>", flag:true, why:"A company he’s never heard of, on a domain unrelated to any service he uses."},
      "\nSubject: ", {t:"Your 3-year protection plan has renewed: $399.99", flag:true, why:"A large, surprise charge is designed to alarm him into calling. If he never bought it, it’s bait."},
      "\n\nDear customer, ", {t:"thank you for being a valued member.", flag:false, why:"Polite filler appears in real and fake emails alike. It isn’t a sign by itself."},
      " ", {t:"To cancel and get a refund, call 1-888-555-0143 within 24 hours.", flag:true, why:"The phone number in the message plus a deadline: the refund scam pattern. Calling leads to a request for remote access."},
      " ", {t:"The charge will appear on your statement.", flag:false, why:"A real receipt might say this too. The safe move is to check his actual bank or card statement himself."}
    ], why:"The FTC advises: don’t call the number in the message; check your bank or card account yourself. No matching transaction means it’s a scam."},
    {id:"t1u7-l5-x3", after:1, type:"sort", q:"Twenty minutes ago, Tomás let a caller “from his internet provider” connect to his laptop. Sort each step by where he should do it.", buckets:["On the laptop, after disconnecting it","From another, trusted device"], items:[
      {t:"Uninstall the remote-access app he was told to install", b:0, why:"Remove their way back in, on the laptop itself, while it is offline."},
      {t:"Run a full scan with his built-in security software", b:0, why:"Check the laptop for anything else they may have installed."},
      {t:"Change his important passwords", b:1, why:"The caller may still see what he types on the laptop. Use a device they didn’t touch."},
      {t:"Check his bank accounts for payments he didn’t make", b:1, why:"Use a trusted device and the bank’s own app or website."},
      {t:"Report the scam to his country’s official fraud reporting service", b:1, why:"Reporting helps protect others; do it from a trusted device."}
    ]},
    {id:"t1u7-l5-x6", after:3, type:"mcq", q:"Priya is about to factory reset her Android phone. She has backed it up. What else must she check first?", options:[
      {t:"That she knows her Google Account password", ok:true, why:"The phone will ask for it after the reset. Google says that after a reset you must sign in to your Google Account, and suggests waiting 24 hours after a password change. Without it, she can be locked out of her own phone."},
      {t:"That she has turned off the screen lock", why:"Not needed. Google asks you to know your screen lock, not to turn it off. The Google Account password is what the phone asks for after the reset."},
      {t:"That she has deleted all her photos by hand", why:"The reset erases them anyway. What matters is that they’re backed up first."},
      {t:"Nothing else: a backup is all she needs", why:"A backup is essential, but without the Google Account password she may not be able to set up the phone again. Charging it is also wise."}
    ]}
   ],
   apply:{intro:"Make sure a scam or a broken device would cost you as little as possible.", tasks:[
     {t:"Write your scam plan (works on a phone, about 10 minutes)", how:["In your log, write your bank’s phone number from your card or its app.","Write your country’s official fraud reporting address.","Write one sentence you will say to any caller who offers tech support: for example, “I don’t accept support calls; I’ll contact the company myself.”"]},
     {t:"Make a factory-reset readiness check for your computer (needs a computer; don’t reset; about 10 minutes)", how:{
       win:["Windows 10: find **Settings → Update & Security → Recovery → Reset this PC** but don’t press it. Windows 11: **Settings → System → Recovery → Reset PC**.","Check your backup is recent and opens, and that you know where your BitLocker recovery key is (Lesson 3)."],
       mac:["Find **System Settings → General → Transfer or Reset** but don’t erase.","Check Time Machine or your cloud backup is recent, and that you know your Apple Account password."],
       chromeos:["Check your important files are in Google Drive, not only in Downloads.","Write the Powerwash steps from this lesson in your log."],
       phone:["Do Your turn 3 again for any tablet you own."]
     }}
   ], proof:"A scam plan in your log, and a written check that you could reset your phone and computer without losing anything."},
   read:[
     {book:"ncsc", where:"Background reading: the “Top tips for staying secure online” collection, for securing accounts after a scam (strong separate email password and 2-step verification)"}
   ]
  }

  ],
  checkpoint:["t1u7-q02","t1u7-q06","t1u7-q17","t1u7-q52","t1u7-q14","t1u7-q21","t1u7-q24","t1u7-q29","t1u7-q35","t1u7-q37","t1u7-q41","t1u7-q44"],
  cpBank:[
    {id:"t1u7-cp01", lesson:"t1u7-l6", level:1, q:"Nikolai fixed a printing problem by reinstalling the printer. Now he prints a page from two different apps and checks his scanner still works. Which troubleshooting step is he doing?", options:[
      {t:"Identify the problem", why:"Identifying comes first: what happens, since when and what changed. Nikolai has already fixed the problem."},
      {t:"Test the theory to determine the cause", why:"Testing checks an idea about the cause before the fix. He is checking after the fix."},
      {t:"Verify full system functionality", ok:true, why:"Verifying means checking that everything works now, not just the thing that was broken, such as printing from more than one app."},
      {t:"Document findings, actions and outcomes", why:"Documenting is writing down what he found and did. Checking that things work is the step before."}
    ]},
    {id:"t1u7-cp02", lesson:"t1u7-l3", level:1, q:"Ama’s drawing app is still on screen, but a spinning wheel appears and clicks do nothing. What is this, and what should she do first?", options:[
      {t:"A freeze; wait a minute before forcing it to quit", ok:true, why:"The app stays on screen but stops responding, so it’s a freeze. It may be busy saving, and waiting can keep her work."},
      {t:"A crash; uninstall and reinstall the app right away", why:"A crash is when the app closes by itself. Hers is still open, and reinstalling is a drastic step."},
      {t:"A freeze; factory reset the device", why:"A factory reset erases everything and is the last resort. Waiting, then force quitting, comes first."},
      {t:"A crash; force quit immediately", why:"This isn’t a crash, because the app is still on screen. Waiting a minute first may save her drawing."}
    ]},
    {id:"t1u7-cp03", lesson:"t1u7-l4", level:1, q:"Diego switches on his new Bluetooth keyboard, but it doesn’t appear in his laptop’s list of devices to add. What is the most likely reason?", options:[
      {t:"The laptop needs a new USB-C cable", why:"Bluetooth is a wireless link, so a cable isn’t involved in pairing."},
      {t:"The keyboard layout is set to the wrong language", why:"The layout affects which symbols appear when you type. It doesn’t stop the keyboard appearing in the list."},
      {t:"The keyboard isn’t in pairing mode yet", ok:true, why:"A Bluetooth device must be discoverable before it appears. Its manual usually says to hold a button until a light flashes."},
      {t:"The laptop’s Wi-Fi is switched off", why:"Bluetooth works separately from Wi-Fi, so Wi-Fi being off doesn’t hide a Bluetooth keyboard."}
    ]},
    {id:"t1u7-cp04", lesson:"t1u7-l6", level:2, q:"Jonas’s USB mouse stops working on his laptop. He plugs the same mouse into a different USB port on the same laptop, and it works. What does this swap test suggest?", options:[
      {t:"The mouse is broken and needs replacing", why:"The mouse works in the other port, so the mouse itself is fine."},
      {t:"The laptop’s operating system needs reinstalling", why:"The mouse works in another port on the same system, so the system is coping. Reinstalling would be drastic."},
      {t:"The laptop needs more RAM", why:"RAM has nothing to do with whether one port works. The swap points to that port."},
      {t:"The first port is the likely problem", ok:true, why:"Changing only the port fixed it, so the problem follows the port (dirt or damage, for example). That is what a one-change swap test tells you."}
    ]},
    {id:"t1u7-cp05", lesson:"t1u7-l7", level:2, q:"Right after a big system update, Leila’s laptop feels slow for a few hours. Nothing else has changed. What is the best first response?", options:[
      {t:"Leave it on and plugged in for a while, then check", ok:true, why:"After a big update, the system often does normal background work, such as indexing files. This usually settles on its own."},
      {t:"Install a “speed booster” app that an ad recommends", why:"Guidance says to avoid these apps. Some are scams, and the built-in tools do the useful parts."},
      {t:"Buy more RAM immediately", why:"Slowness that follows an update for a few hours is usually background work, not a lack of memory. Diagnose before you spend."},
      {t:"Reset the laptop to factory settings", why:"A factory reset erases everything and is the last resort. Waiting is the sensible first step here."}
    ]},
    {id:"t1u7-cp06", lesson:"t1u7-l3", level:2, q:"A note-taking app on Hamza’s Windows laptop won’t open. Restarting and updating didn’t help. In the app’s Advanced options he sees **Repair** and **Reset**. What does Microsoft advise?", options:[
      {t:"Reset first, because it fixes more problems than Repair", why:"Reset returns the app to how it was when first installed and removes its data and settings on this device. It comes after Repair."},
      {t:"Uninstall Windows and reinstall it", why:"That is far more drastic than needed. The app’s own Repair option comes first."},
      {t:"Try Repair first, because it keeps the app’s data", ok:true, why:"Repair checks and fixes the app’s files without losing data. Use Reset only if Repair isn’t offered or doesn’t help."},
      {t:"Neither; the only fix is to buy a different app", why:"Repair and Reset exist exactly for this. Work through the gentler fixes before giving up."}
    ]},
    {id:"t1u7-cp07", lesson:"t1u7-l5", level:2, q:"Bea writes to her help desk: “Laptop problem. Spreadsheet app crashes when I open a big file. I restarted.” What would help the helper most if she added it?", options:[
      {t:"Her account password, so they can sign in and look for themselves", why:"Never put passwords in a help request. Real support staff don’t need them in writing."},
      {t:"The exact error, the app and system versions, and what changed recently", ok:true, why:"These are the Lesson 1 notes a helper needs. Exact messages, versions and recent changes point toward the cause."},
      {t:"A sentence saying it is very urgent", why:"Urgency doesn’t help them find the cause. Specific details do."},
      {t:"The names of everyone in her team", why:"That doesn’t help diagnose the problem, and it shares personal details for no reason."}
    ]},
    {id:"t1u7-cp08", lesson:"t1u7-l4", level:2, q:"In a video-call app, Selam’s camera shows only a black box. Her system’s own Camera app shows her picture clearly. Where should she look next?", options:[
      {t:"Buy a new webcam, because the camera is broken", why:"The camera works in the Camera app, so the hardware is fine."},
      {t:"Run a network reset on her laptop", why:"A camera picture doesn’t depend on network settings. This also removes saved Wi-Fi networks."},
      {t:"Reinstall the operating system", why:"Far too drastic. The camera works in another app, so the call app’s settings are the place to look."},
      {t:"The call app’s camera setting and its permission", ok:true, why:"Working in another app means the hardware is fine. The likely cause is the call app’s settings, such as the camera it uses or its permission."}
    ]},
    {id:"t1u7-cp09", lesson:"t1u7-l11", level:3, q:"A caller says Bilal’s internet provider refunded him too much by mistake. He asks to connect to Bilal’s laptop “to fix it”, then wants the difference sent back in gift cards. What should Bilal do?", options:[
      {t:"Let him connect but watch carefully, then pay only the difference", why:"This is a refund scam. Never give remote access to someone who contacted you first, and gift-card payment is a strong scam signal."},
      {t:"Ask for the caller’s staff number, then do what he asks", why:"Scammers can invent staff numbers and fake caller ID. The contact came from them, so it can’t be trusted."},
      {t:"Pay with a bank transfer instead of gift cards", why:"Any payment to the caller goes to the scammer. The safe step is to hang up."},
      {t:"Hang up, and contact the provider on a number he already knows", ok:true, why:"Calls about an overpaid refund that ask for remote access and money back are a known scam. Don’t allow access; check through a channel he trusts."}
    ]},
    {id:"t1u7-cp10", lesson:"t1u7-l9", level:3, q:"A colleague sends Zainab `budget.numbers`, made in Apple’s Numbers app. It won’t open on her Windows laptop. She renames it to `budget.xlsx`, and Excel says the file is damaged. What is the best fix?", options:[
      {t:"Keep the new name; the error means the file was corrupt all along", why:"The file is probably fine. Renaming changed only the label, so Excel was given data it doesn’t understand."},
      {t:"Rename it back and ask for an `.xlsx` or PDF export", ok:true, why:"`.numbers` is an unfamiliar format on Windows. Converting means exporting from an app that can read it (here, the colleague’s Numbers), not renaming."},
      {t:"Change her default app for `.xlsx` files to a web browser", why:"The default app isn’t the issue. The data inside is still in Numbers format."},
      {t:"Clear Excel’s cache and try again", why:"Clearing a cache won’t help, because the problem is the file format, not Excel."}
    ]},
    {id:"t1u7-cp11", lesson:"t1u7-l2", level:3, q:"Since last night’s update, Sven’s Windows laptop crashes a few minutes after every sign-in. The crashes also happen in Safe Mode. Which next step fits best?", options:[
      {t:"Turn off startup apps one by one", why:"Safe Mode already loads without them, and the crashes continue. So startup apps are unlikely to be the cause."},
      {t:"Choose **Reset this PC → Remove everything** right away", why:"A full reset is the last resort. A gentler option targets the likely cause first."},
      {t:"Use the recovery environment’s **Uninstall updates**", ok:true, why:"The timing points to the update, and Safe Mode rules out startup extras. Uninstalling updates is the recovery option made for this."},
      {t:"Buy a new laptop, because the hardware must have failed overnight", why:"The problem began exactly when the update installed, so the update is a much more likely cause."}
    ]},
    {id:"t1u7-cp12", lesson:"t1u7-l6", level:3, q:"Ebru’s laptop Wi-Fi drops “sometimes”. Her notes show it happens at different times of day, but always while the microwave next to the router is running. Which theory and test fit best?", options:[
      {t:"Her laptop is failing, so she should replace it before it gets worse", why:"The drops follow the microwave, not the laptop. Replacing hardware before testing is guessing."},
      {t:"Her provider has outages in the evenings, so she should call them", why:"The drops happen at different times of day, always with the microwave on. That pattern points inside the home."},
      {t:"The drops are random, so there is nothing she can usefully test", why:"Her notes already show a clear pattern. That makes a testable theory possible."},
      {t:"The microwave disturbs the Wi-Fi; move them apart and watch", ok:true, why:"The drops follow the microwave, and microwaves crowd the 2.4 GHz Wi-Fi band (Unit 4). Making one change, such as moving the router away or using 5 GHz, then watching the result, tests the theory."}
    ]},
  ],
  codex:[
   {id:"troubleshooting-method", title:"The troubleshooting method", aka:["CompTIA troubleshooting methodology","six steps","problem solving"], tags:["troubleshooting","basics"],
    summary:"Six steps for finding the real cause of a problem and fixing it for good: identify, theorize, test, plan and fix, verify, document.",
    levels:{
     starter:[
      "When something goes wrong with a device, it’s tempting to try random fixes. A method is faster and safer. IT professionals learn six steps:",
      {ol:["**Identify the problem:** what exactly happens, where, since when, and what changed.","**Think of the most likely cause**, starting with the obvious.","**Test that idea** with one small change.","**Plan the fix and do it**, checking what it might delete or break.","**Check everything works**, and stop it happening again.","**Write down** what you found and did."]},
      "It’s like a doctor: symptoms and history first, then a diagnosis, a test, the treatment and a follow-up. The most important habit is changing **one thing at a time**, so you know what worked.",
      {key:"Symptom first, cause second, fix third. Never the other way round."}
     ],
     builder:[
      "CompTIA’s current Tech+ (FC0-U71) exam objectives list the methodology as objective 1.4. The wording (the A+ objectives use almost the same steps) is: identify the problem; establish a theory of probable cause (question the obvious; research a knowledge base or the internet if applicable); test the theory to determine the cause; establish a plan of action to resolve the problem and implement the solution; verify full system functionality and, if applicable, implement preventive measures; document findings, lessons learned, actions and outcomes.",
      {table:[["Step","Key questions"],["Identify","What exactly? Where (scope)? When? What changed? Can I reproduce it? What’s the exact error?"],["Theory","What’s most likely and cheapest to check? What’s obvious (power, cables, mute, airplane mode)?"],["Test","What single change will confirm or rule out this theory? If ruled out, what’s next?"],["Plan and fix","What could this delete or break? Do I need a key, password or admin rights? Should I escalate?"],["Verify","Does the original task work? Do related things still work? How do I prevent a repeat?"],["Document","Date, device, symptom, error, tests, cause, fix, result"]]},
      "**Swap tests** are the workhorse of step 3: replace one part with a known-good one (cable, charger, accessory, network, app, user account) and see whether the problem follows it.",
      "If a test doesn’t confirm the theory, return to step 2. If you run out of theories, or the fix needs skills or permissions you lack, escalate with your notes."
     ],
     pro:[
      "Professionals add structure to step 1. They separate **multiple problems** and tackle them one at a time, define the **scope** (one user or many, one device or all), and look for **recent changes**: updates, new software, configuration changes, moved equipment. A CompTIA article on the method also lists gathering information from log files and error messages, questioning users and duplicating the problem.",
      {list:["**Bisection:** when many things could be at fault, test half of them at once (for example, disable half the browser extensions). Whichever half contains the fault gets halved again. This finds one culprit among many in very few tests.","**Layered approaches:** for networks, work from the bottom up (cable, Wi-Fi link, address, router, DNS, website) or from the top down. Either way, test layers in order rather than jumping around.","**Backups before changes:** any change that might lose data comes after a confirmed backup.","**Change control:** in organizations, fixes that affect many people are planned, approved and scheduled, with a way to roll back.","**Root-cause analysis:** after an incident, ask “why?” repeatedly until you reach a cause you can prevent (the update failed → the disk was full → a log file grew without limit)."]},
      "Documentation is what makes a team better over time: a searchable knowledge base of past problems and fixes means the next person solves it in minutes.",
      {tip:"Keep notes even for problems you solve alone. Your own past notes are often the fastest search you can do."}
     ]
    },
    related:["device-first-aid","getting-help","safe-mode-recovery","task-manager"],
    read:[{book:"ics", where:"Background reading: Section 2.1 “Computational Thinking”: “Decomposition” and “Testing and Debugging”"}],
    sources:[{t:"CompTIA Tech+ (FC0-U71) Certification Exam Objectives, v1.2 (PDF)", url:"https://lecbyo.files.cmp.optimizely.com/download/61a4296ef29311eea8adea242fd2debe"},{t:"CompTIA: Use a troubleshooting methodology for more efficient IT support", url:"https://www.comptia.org/blog/troubleshooting-methodology"}], checked:"2026-11"},

   {id:"wont-turn-on", title:"A device that won’t turn on", aka:["no power","black screen","dead device","forced restart"], tags:["troubleshooting","hardware"],
    summary:"Tell no power from no picture from a failed startup, then check power, force a restart, and check the display.",
    levels:{
     starter:[
      "“It won’t turn on” can mean three things:",
      {list:["**No power at all:** no lights, fan, sound or vibration.","**Power but a black screen:** lights or fan come on, but you see nothing.","**It starts, then stops**, freezes or restarts in a loop."]},
      "For **no power**, check the outlet, the power strip switch, the cable and the charger, swapping in ones you know work. Let a dead battery charge for a while: Apple suggests an hour for an iPhone that won’t turn on. Then hold the power button for about 10 seconds and press it again.",
      "For a **black screen**, check brightness and, for a monitor, its power, cable and input setting.",
      {warn:"Stop if there’s smoke, a burning smell, a swollen battery or liquid damage. Unplug it if it’s safe to, and get it repaired."}
     ],
     builder:[
      {table:[["Device","Forced restart"],["Mac","Hold the power button (or Touch ID) for about 10 seconds, release, then press it normally"],["iPhone (Face ID models, iPhone 8 or later, SE 2nd gen or later)","Volume up (press, release), volume down (press, release), then hold the side button until the Apple logo"],["Android","Varies by maker: usually hold power (or power and a volume button) until it restarts, which can take up to a minute; check the maker’s site"],["Chromebook","Hard reset: turn off, hold Refresh, tap Power; release Refresh when it starts"],["Windows PC","Hold the power button until it turns off, wait, then turn it on"]]},
      "Apple also advises unplugging accessories (printers, drives, hubs, phones) and trying again, because a faulty accessory can block startup. For a Mac with no built-in display, check that the external display has power, is connected and is turned on.",
      "If Windows runs but the screen is black or flickering, Microsoft suggests [[kbd:Win]] + [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:B]], which resets the graphics driver. If startup begins and then fails, see {{safe-mode-recovery}}.",
      "Google says a Chromebook hard reset can delete some files in the Downloads folder, so try it after other fixes.",
      "A device showing a charging or low-battery symbol but refusing to start usually just needs longer on the charger. If it still won’t start, swap in a different cable and charger with enough power before suspecting the device itself."
     ],
     pro:[
      "Think of startup as a sequence: power reaches the board; [[firmware]] runs its self-test; the firmware finds a startup disk; the operating system loads drivers and services; you sign in. The symptom tells you how far it got.",
      {list:["**No signs of life:** power path or battery. Try a known-good charger with enough wattage, a different outlet, and a long charge. Some laptops have a battery-reset pinhole or a documented button combination; check the maker’s support site.","**Fans spin, nothing else:** possibly display, memory or board faults; external display tests help separate the screen from the computer.","**Mac shows a question mark or a circle with a line through it:** the Mac is on but can’t find or use a startup disk. Apple has specific articles for each symbol.","**Intel Macs:** Apple documents an SMC reset for some older Intel models; Apple says Macs with Apple silicon don’t need it.","**Startup loops on Windows:** Windows should open its recovery environment after repeated failed starts; from there, Startup Repair or Uninstall updates often help."]},
      "If a device has been dropped or got wet, don’t keep trying to power it on: that can turn a repairable fault into a dead board. Get it to a repair shop, and say what happened.",
      {tip:"Write down exactly what you see and hear during startup (lights, sounds, logos, how far it gets). Repairers use this pattern to diagnose."}
     ]
    },
    related:["device-first-aid","safe-mode-recovery","peripherals-problems","getting-help"],
    sources:[{t:"Apple Support: If your Mac doesn’t turn on", url:"https://support.apple.com/en-in/102623"},{t:"Apple Support: If your iPhone won’t turn on or the screen is black", url:"https://support.apple.com/116940"},{t:"Chromebook Help: Reset your Chromebook hardware", url:"https://support.google.com/chromebook/answer/3227606?hl=en"}], checked:"2026-11"},

   {id:"safe-mode-recovery", title:"Safe mode and recovery tools", aka:["safe mode","Windows Recovery Environment","WinRE","safe boot","startup settings"], tags:["troubleshooting","system"],
    summary:"Start a device with only its essentials to see whether an add-on is to blame, and use built-in recovery tools when it won’t start properly.",
    levels:{
     starter:[
      "[[safe-mode|Safe mode]] starts your computer or phone with only the parts it really needs. Extra apps, some drivers and add-ons stay switched off.",
      "It’s a test, not a fix. If a problem **disappears** in safe mode, something extra that normally starts with the device is the likely cause, such as an app or a driver. If the problem **stays**, the cause is more likely the core system or the hardware.",
      "Safe mode doesn’t delete your files. To leave it, restart normally. (On Android, safe mode can remove some Home screen widgets, so take a screenshot of your Home screen first.)",
      "Windows also has a [[recovery-environment|recovery environment]]: a separate set of repair tools you can open even when Windows won’t start properly."
     ],
     builder:[
      {table:[["Device","Getting there"],["Windows 11","**Settings → System → Recovery → Advanced startup → Restart now** (or [[kbd:Shift]] + Restart). Then **Troubleshoot → Advanced options → Startup Settings → Restart**; press 4/F4 (Safe Mode) or 5/F5 (with Networking)"],["Mac, Apple silicon","Shut down; hold power until “Loading startup options”; select the disk; hold [[kbd:Shift]] and click **Continue in Safe Mode**"],["Mac, Intel","Start up and immediately hold [[kbd:Shift]] until the login window"],["Android","Varies. Pixel 6 and later: hold power and volume up, touch and hold **Power off** or **Restart**, tap OK"],["iPhone, Chromebook","No user safe mode; remove recent apps or extensions one at a time"]]},
      "On a Mac, “Safe Boot” appears in the menu bar of the login window; after signing in, hold Option and choose Apple menu → System Information → Software, which shows **Boot Mode: Safe**. On Android, “Safe mode” appears at the bottom of the screen, and Pixel phones turn on airplane mode automatically.",
      "To find a problem app on Android, Google suggests removing recently downloaded apps one at a time, restarting normally after each, until the problem goes away.",
      "Windows’ recovery environment offers **Startup Repair**, **Uninstall updates**, **System Restore**, **Startup Settings**, **Command Prompt** and **Reset this PC**. Some tools ask for your BitLocker recovery key if the drive is encrypted.",
      "Use safe mode for testing, not for everyday work: some drivers, display settings and network features are missing there, so things may look or behave oddly. Once you’ve found the culprit, restart normally and fix it."
     ],
     pro:[
      {list:["**Automatic entry:** Microsoft says that if Windows fails to start correctly several times, it opens the recovery environment automatically. You can also reach it from a USB recovery drive or installation media.","**Stuck in safe mode on Windows:** Microsoft says a restart should be enough; if not, open `msconfig`, choose the **Boot** tab and clear **Safe boot**.","**What safe mode loads:** Windows loads a minimal set of drivers and services; Safe Mode with Networking adds network drivers so you can download a fix. macOS safe mode starts the Mac without some of the software that normally loads at startup, which is how it shows whether that software is the cause.","**Clean boot (Windows):** a related technique that starts Windows normally but with third-party services and startup apps disabled, then re-enables them in halves to find the culprit.","**Mac recovery:** macOS Recovery (from the same startup options screen on Apple silicon) can reinstall macOS, run Disk Utility or restore from Time Machine.","**Android maker differences:** Samsung, Motorola and others use different button combinations; always check the maker’s own instructions."]},
      "Treat safe mode results as evidence. If the problem vanishes, list what normally loads at startup (startup apps, drivers installed recently, browser extensions) and re-enable them one at a time, or in halves."
     ]
    },
    related:["wont-turn-on","troubleshooting-method","slow-device","factory-reset"],
    sources:[{t:"Microsoft Support: Windows startup settings", url:"https://support.microsoft.com/help/4026206"},{t:"Apple Support: Start up your Mac in safe mode", url:"https://support.apple.com/en-gb/guide/mac-help/mh21245/"},{t:"Android Help: Find problem apps by rebooting to safe mode", url:"https://support.google.com/android/answer/7665064?hl=en"}], checked:"2026-11"},

   {id:"slow-device", title:"A slow device", aka:["slow computer","lag","slow startup","startup apps"], tags:["troubleshooting","performance"],
    summary:"Diagnose slowness from its clues (startup, one busy app, full storage, heat, network) before trying a fix.",
    levels:{
     starter:[
      "“Slow” is a symptom, not a cause. Before buying anything, look for clues:",
      {list:["Slow just after you sign in? Too many apps start automatically.","Slow all the time? One app may be using lots of the processor or memory ({{task-manager}}).","Storage almost full? The system has no room to work.","Hot and noisy? The device slows itself down to cool off.","Only websites slow? It’s the internet, not the device."]},
      "Fix the cause you find, then check whether it helped. Restarting and updating (Unit 1) come first, because they fix many slow devices.",
      "Change one thing, then see whether it helped, so you know which fix worked.",
      {warn:"Avoid “speed booster” and “cleaner” apps from ads or pop-ups. Built-in tools do the useful parts."}
     ],
     builder:[
      {table:[["Cause","Where to check"],["Startup apps","Windows: **Settings → Apps → Startup** or Task Manager’s **Startup apps** tab. Mac: **System Settings → General → Login Items & Extensions**"],["A busy app","Task Manager or Activity Monitor: select the CPU or Memory column heading (on a Mac, the tab) to put the busiest apps at the top"],["Full storage","Storage settings ({{storage-full}})"],["Heat","Feel the vents; avoid soft surfaces; clean dust carefully"],["Background work after updates","Leave the device on and plugged in for a while"],["Browser overload","Close tabs; remove unused extensions"],["Network","Test speed on another device; Unit 4’s {{bandwidth-latency}}"]]},
      "Turning a startup app off doesn’t uninstall it; it just stops it opening when you sign in. Leave security software alone, and look up unfamiliar names on official sites before switching them off. On a Mac, Apple notes you can hold [[kbd:Shift]] while logging in to skip login items once, which is a quick test.",
      "Phones manage background apps themselves. On phones, the **Battery** screen is the best clue: an app using lots of battery in the background is also using processor time.",
      {ex:"Clue: the laptop is fine for ten minutes, then crawls while exporting a video, and the fan roars.\nTheory: heat. Test: use it on a desk, not a duvet, with the vents clear.\nResult: the export runs at full speed. Prevention: keep it on hard surfaces and clean the vents.", label:"Worked example"}
     ],
     pro:[
      {list:["**Thermal throttling:** processors reduce their speed when they get too hot. Laptops on beds, dusty fans and very hot rooms cause it. A device that is fast for a minute and then slows during a long task is the classic pattern.","**Memory pressure:** when RAM is full, the system moves data to storage (swapping or paging), which is far slower. macOS’s Memory Pressure graph and Windows’ committed memory figures show this better than raw usage.","**Storage health:** an old hard disk at 100% “Disk” in Task Manager makes everything wait. A failing drive can also be slow; back up before investigating.","**Battery aging on phones:** some phones manage performance when an aging battery can’t supply peak power. iPhone shows battery health in **Settings → Battery**.","**Malware:** possible but rarer than the causes above. A full scan with the built-in security tool rules it out.","**Measure before and after:** time the startup or a task before a change and after it. Otherwise “it feels faster” may just be a fresh restart."]},
      "When nothing is wrong and the device is simply old, the honest answer may be that today’s apps need more memory or a faster drive than it has. Upgrading RAM or storage (where possible) or replacing the device can then be the right call."
     ]
    },
    related:["task-manager","storage-full","device-first-aid","no-internet"],
    sources:[{t:"Microsoft Support: Configure startup applications in Windows", url:"https://support.microsoft.com/en-us/windows/configure-startup-applications-in-windows-115a420a-0bff-4a6f-90e0-1934c844e473"},{t:"Apple Support: Open items automatically when you log in on Mac", url:"https://support.apple.com/guide/mac-help/open-items-automatically-when-you-log-in-mh15189/26/mac"}], checked:"2026-11"},

   {id:"no-internet", title:"No internet: finding the break", aka:["no connection","connected no internet","Wi-Fi not working","network reset"], tags:["troubleshooting","networks"],
    summary:"A decision tree that tells you whether an internet problem is in one service, your device, your home network or your provider.",
    levels:{
     starter:[
      "Your connection is a chain: your device, the Wi-Fi link, the [[router]], the [[modem]] and your [[isp|provider]]. To find the broken link, ask:",
      {ol:["Is it just one website or app? Then that service may be down.","Do other devices on the same Wi-Fi work? Then the problem is your device.","Does restarting the router and modem fix it?","Does your provider report an outage? Check on mobile data."]},
      "If everything says “connected, no internet”, your devices reach the router but the router can’t reach the internet. Look at the router, modem or provider, not your device.",
      "Write down what you tested. If you end up calling the provider, “every device says connected, no internet, and restarting the router didn’t help” saves a lot of time.",
      {tip:"Save your provider’s status page on your phone, so you can check it on mobile data during an outage."}
     ],
     builder:[
      {table:[["Where","Fixes"],["Device","Airplane mode off, Wi-Fi on; forget and rejoin the network; restart; update; check the date and time; network reset as a last resort"],["Wi-Fi signal","Test closer to the router; walls, floors and distance weaken it ({{wifi-mobile-data}})"],["Router and modem","Unplug router, then modem; wait at least 30 seconds; modem in first, wait for its lights; then router, wait a few minutes"],["Provider","Check its status page or app; check cables into the modem; contact support"]]},
      "Microsoft’s Windows 11 advice starts with the quick checks (Wi-Fi on, airplane mode off), then the **Network and Internet troubleshooter** in the **Get Help** app, and ends with **Network reset** (**Settings → Network & internet → Advanced network settings → Network reset**). Microsoft calls network reset the last step: it removes and reinstalls network adapters, and you may need to reinstall VPN software afterwards.",
      "On an iPhone, the equivalent is **Settings → General → Transfer or Reset iPhone → Reset → Reset Network Settings**, which also forgets saved Wi-Fi passwords.",
      "Another device working on the same network is the strongest single clue, because it clears the router, modem and provider in one go.",
      "Mobile data is a useful second network for swap tests: if a phone loads a site on mobile data but not on home Wi-Fi, the home network or provider is the suspect."
     ],
     pro:[
      "Microsoft documents a few command-line checks for Windows (Command Prompt, run as administrator):",
      {list:["`ipconfig` shows your device’s address and its **default gateway** (the router’s address).","`ping` followed by the gateway address tests the link to the router. Microsoft says replies with no internet suggest a modem or provider problem; no replies suggest the problem is between the device and the router.","`netsh winsock reset`, `netsh int ip reset`, `ipconfig /release`, `ipconfig /renew` and `ipconfig /flushdns` reset the network stack, renew the address and clear the [[dns]] cache. Restart afterwards."]},
      "Layered thinking helps: physical link (cables, signal) → network address (does the device have a valid address from the router?) → name lookup (does DNS turn names into addresses? If an address works but names don’t, suspect DNS) → the service itself. Unit 4’s {{dns}} and {{ip-addresses}} entries explain these layers.",
      {list:["A self-assigned address (on Windows, one starting 169.254) means the device didn’t get an address from the router.","Wired Ethernet straight to the modem, if available, bypasses the router as a swap test.","Mesh systems and extenders can create separate networks; make sure devices joined the right one.","A VPN or security app that filters traffic can block connections; turning it off briefly is a fair test, as long as you turn it back on."]}
     ]
    },
    related:["home-network","wifi-mobile-data","dns","troubleshooting-method"],
    sources:[{t:"Microsoft Support: Fix Wi-Fi connection issues in Windows", url:"https://support.microsoft.com/en-us/help/10741"}], checked:"2026-11"},

   {id:"app-crashes", title:"Apps that crash or freeze", aka:["force quit","not responding","repair app","reset app","clear cache","offload app"], tags:["troubleshooting","apps"],
    summary:"Force a frozen app to quit, then climb a ladder of fixes from gentle to drastic, knowing what each one deletes.",
    levels:{
     starter:[
      "A [[crash]] is when an app closes by itself. A [[freeze]] is when it stays on screen but stops responding. With a freeze, wait a minute: it may recover.",
      "If it doesn’t, [[force-quit|force it to quit]]: Task Manager’s **End task** on Windows ([[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]]); [[kbd:Option]] + [[kbd:Cmd]] + [[kbd:Esc]] on a Mac; swipe it away from the recent-apps view on a phone. Anything unsaved in that app is lost.",
      "If it keeps happening, work up a ladder of fixes, gentlest first: reopen it, restart the device, update the app and system, then (only if needed) repair, reset or reinstall it.",
      {key:"Before resetting or reinstalling, check whether the app’s data is stored only on this device."}
     ],
     builder:[
      {table:[["Option","Effect on your data"],["Windows **Repair** (Settings → Apps → Installed apps → ⋯ → Advanced options)","Kept"],["Windows **Reset** (same place)","The app’s data on this PC is deleted"],["Android **Clear cache** (Settings → Apps → app → Storage & cache)","Kept; temporary files removed"],["Android **Clear storage**","The app’s data and sign-ins on this phone are deleted"],["Android **Force stop**","Kept; the app is stopped"],["iPhone **Offload App** (Settings → General → iPhone Storage → app)","Documents and data kept; reinstalling restores them"],["iPhone **Delete App**","The app and its data on the phone are removed"],["Reinstall on any system","Anything stored only inside the app on this device is lost"]]},
      "Microsoft’s advice for Windows apps is Repair first, Reset only if Repair isn’t listed or doesn’t help. Older desktop programs may offer **Repair** or **Change** in **Control Panel → Programs → Programs and Features**.",
      "On a Mac, if Finder itself stops responding, Apple says to select Finder in the Force Quit window and click **Relaunch**.",
      "Reinstall only from official sources: the app store or the developer’s own website ({{installing-apps}}).",
      "Before the drastic rungs, check where the app keeps its data. Mail, cloud notes, cloud photos and most messaging apps sync to an account, so the data returns after you sign in again. Offline games, some note apps and apps that store files locally may not, so export or back them up first."
     ],
     pro:[
      {list:["**Reproduce and isolate:** does it crash with one file, one account, one setting? A crash on one document suggests that document is damaged; a crash for every user suggests the installation.","**Crash reports:** macOS shows a report you can send to Apple and view in the Console app; Windows records application errors in Reliability Monitor and Event Viewer. The faulting module name in a report can point to a plug-in or driver rather than the app.","**Plug-ins and extensions:** many apps (browsers, office suites, photo editors) have a safe or no-add-ons start option. Use it the same way as system safe mode.","**Corrupt settings:** resetting preferences often fixes crashes without touching documents. Many apps let you reset settings inside the app.","**Version rollbacks:** if an update introduced the crash, check the developer’s known issues page; rolling back may not be possible from official stores, so report it and wait for a fix.","**Report well:** developers need the app version, system version, steps to reproduce and any crash report. Lesson 10’s help request template fits."]},
      "If every app crashes, the problem isn’t the apps. Look at the system: storage, updates, memory, or hardware faults (a memory test is a reasonable next step on a computer)."
     ]
    },
    related:["task-manager","installing-apps","troubleshooting-method","file-wont-open"],
    sources:[{t:"Apple Support: How to force an app to quit on Mac", url:"https://support.apple.com/en-ie/HT201276"},{t:"Microsoft Support: Repair apps and programs in Windows", url:"https://support.microsoft.com/en-au/windows/repair-apps-and-programs-in-windows-e90eefe4-d0a2-7c1b-dd59-949a9030f317"}], checked:"2026-11"},

   {id:"file-wont-open", title:"A file that won’t open", aka:["can’t open file","wrong app","default app","corrupted file","unsupported format"], tags:["troubleshooting","files"],
    summary:"The usual causes are the wrong default app, an unfamiliar format, an unfinished download or sync, a damaged copy, or no permission.",
    levels:{
     starter:[
      "When a file won’t open, check these in order:",
      {ol:["**The app.** Is it opening in the wrong app? Change the [[default-app|default app]], or open the file from inside the right app.","**The format.** Is the [[file-extension|extension]] unusual, like `.pages` or `.heic`? You may need a different app, or ask the sender for a common format such as PDF.","**The download.** Did it finish? Names ending in `.crdownload` or `.part` mean it didn’t. A cloud icon may mean the file isn’t on your device yet.","**The copy.** Is it damaged? Download or copy it again, or restore an earlier version.","**Access.** Does it say you need permission? Ask the owner."]},
      {warn:"A file called something like `invoice.pdf.exe` is a program in disguise. Delete it."}
     ],
     builder:[
      {table:[["System","Change the default app"],["Windows","**Settings → Apps → Default apps**; search for the extension (such as `.pdf`) and choose an app. Or right-click the file → **Open with**"],["Mac","Select the file → **File → Get Info** → **Open with** → choose an app → **Change All**"],["Chromebook","Files app: right-click → **Open with** → **Change default**"],["iPhone","**Settings → Apps → Default Apps** for categories such as browser, email and messaging; otherwise use the share button"],["Android","**Settings → Apps → Default apps** (names vary)"]]},
      "Renaming the extension doesn’t convert a file: it only changes the label, and can make the file harder to open. To convert, open the file in an app that understands it and use **Save as** or **Export** (Unit 2: {{file-formats}}).",
      "For files in cloud storage, an online-only placeholder needs an internet connection to download when opened ({{files-on-demand|Online-only files}}). For shared links, permission is set by the owner ({{sharing-permissions}}).",
      {ex:"Problem: a `.docx` from a colleague opens as gibberish in a text editor.\nTheory: wrong default app. Test: right-click → Open with → a word processor. It opens correctly.\nFix: set the word processor as the default for `.docx`. Verify: double-click opens it properly.", label:"Worked example"},
      "If no app on your device can open a format, a web app from the same maker often can, or the sender can export a copy in a common format."
     ],
     pro:[
      {list:["**Check the real type:** the extension is only a hint. Apps can look at the file’s first bytes (its signature) to see what it really is. If a “PDF” opens in a text editor as gibberish starting with `PK`, it’s actually a ZIP-based file such as a `.docx`.","**Version mismatches:** files made in newer app versions may use features older versions can’t read. Ask the sender to save in an older or open format.","**Damaged files:** the cause can be an interrupted save, a crash mid-write (the ICS textbook’s Section 6.6 explains why file systems use journaling to limit this), a failing drive or an incomplete transfer. Try the app’s own repair option (many office apps have **Open and Repair**), then version history or a backup.","**Encryption and rights management:** some workplace files can only be opened by signed-in members of the organization.","**Blocked by the system:** Windows may block files downloaded from the internet, and macOS may block apps from unidentified developers. These are security features; only override them for files you trust."]},
      {tip:"If a file won’t open for you but opens for the sender, ask them to export a PDF. It’s the most widely readable format for documents you only need to read."}
     ]
    },
    related:["file-extensions","file-formats","files-on-demand","version-history"],
    sources:[{t:"Microsoft Support: Change default apps in Windows", url:"https://support.microsoft.com/Windows/apps/change-default-apps-in-windows"},{t:"Apple Support: Change your default apps for features on iPhone and iPad", url:"https://support.apple.com/en-asia/121430"}], checked:"2026-11"},

   {id:"storage-full", title:"Storage full", aka:["out of space","low disk space","storage almost full","quota full"], tags:["troubleshooting","storage"],
    summary:"Work out whether the device, a cloud account or a mailbox is full, then find what’s really using the space.",
    levels:{
     starter:[
      "There are three different “fulls”:",
      {list:["**The device’s own storage**: “iPhone storage full”, “Low disk space”.","**A cloud account’s quota**: “Your iCloud storage is full”, “Your Google storage is full”, “OneDrive is full”.","**A mailbox**: emails bounce back as “mailbox full”."]},
      "Read the message: it tells you which one. Deleting apps won’t help a full cloud account, and buying cloud storage won’t help a full phone.",
      "Unit 1 showed where to see device storage and what is safe to remove. Before deleting photos or videos, make sure they’re backed up somewhere else.",
      "If a cloud account is full, the fix is in that account: delete or move files there, empty its own trash, or upgrade the plan.",
      {warn:"Never delete system files or folders you don’t recognize to make space."}
     ],
     builder:[
      "Common hidden space users on a device:",
      {list:["Videos, especially long or high-resolution ones.","Media saved automatically by messaging apps.","Offline downloads in streaming, podcast and map apps.","Old phone backups stored on a computer.","Installers and duplicates in the Downloads folder.","A Recycle Bin or Trash that hasn’t been emptied ({{recycle-bin}})."]},
      "For cloud accounts, check what counts against the quota. Google says a Google Account’s storage is shared across Gmail, Google Drive and Google Photos, so a full Drive can stop new email arriving. Apple’s iCloud storage holds iCloud Photos, iCloud Drive and device backups, among other things; Apple’s **Manage your iCloud storage** page explains how to see and reduce each. Deleting something from a synced folder or photo library usually deletes it everywhere, so move anything you want to keep to another location first.",
      "Device storage is also reported differently on different systems. Apple explains that its devices show capacity in decimal units, and that the system itself and preinstalled apps use part of the advertised capacity (Unit 1: {{file-size-units}}).",
      "Clean up in order of size and safety: empty the trash, remove big videos you’ve backed up, clear offline downloads you’ve finished with, then uninstall apps you don’t use. Check the storage screen after each step so you can see what made the difference."
     ],
     pro:[
      {list:["**System data / Other:** caches, logs, temporary files and app data appear under labels like “System Data”. Some of it shrinks on its own when space runs low; a restart can also release temporary files.","**Free-space headroom:** systems need working space for updates, virtual memory and temporary files. Updates can need several gigabytes free, so keep a comfortable margin rather than running to zero.","**Files-on-demand:** cloud apps can keep files online-only to save space ({{files-on-demand|Online-only files}}). Freeing up space this way doesn’t delete the cloud copy.","**Large-file hunts:** sort a folder by size in File Explorer or Finder to find the biggest files fast.","**Phone photo optimization:** settings such as storing full-resolution originals only in the cloud save device space but depend on the cloud copy, so the cloud quota and backups matter more."]},
      "**Mailboxes:** large attachments in old email are a common cause of a full mailbox or account. Search for messages with big attachments and delete or save them elsewhere.",
      "Shared family or team plans pool one quota between several people, so one person’s large backup can fill everyone’s space; the plan’s storage page usually shows who uses what.",
      {tip:"If a device fills up again quickly after cleaning, look for a cause: a messaging app saving every video, an app writing logs, or a backup that keeps growing."}
     ]
    },
    related:["device-first-aid","cloud-storage","files-on-demand","backup"],
    sources:[{t:"Google One Help: How your storage works", url:"https://support.google.com/googleone/answer/9312312?hl=en"},{t:"Apple Support: Manage your iCloud storage", url:"https://support.apple.com/en-us/108922"},{t:"Apple Support: How storage capacity is measured on Apple devices", url:"https://support.apple.com/102119"}], checked:"2026-11"},

   {id:"printing-problems", title:"Printing problems", aka:["printer offline","print queue","stuck print job","printer error state"], tags:["troubleshooting","peripherals"],
    summary:"Follow the print job through the app, the queue, the driver, the connection and the printer to find where it stops.",
    levels:{
     starter:[
      "A print job travels from your app to the [[print-queue|print queue]] on your device, then over a cable or the network to the printer. Check each stop:",
      {ol:["**The printer:** turn it off, unplug it for 30 seconds, turn it on. Check paper, ink, jams and open covers.","**The connection:** USB cable firmly in, or the printer on the **same Wi-Fi network** as your device.","**The queue:** open it and cancel any job showing an error; one stuck job blocks the rest.","**Remove and add the printer again** in your device’s printer settings."]},
      "If other devices can print, the problem is on your device (queue, settings or driver). If no device can print, look at the printer or the network. Change one thing at a time and print a test page after each."
     ],
     builder:[
      {table:[["Device","Printer settings"],["Windows","**Settings → Bluetooth & devices → Printers & scanners**; select the printer for **Open print queue**, **Remove**, or **Add device**"],["Mac","**System Settings → Printers & Scanners**"],["Chromebook","**Settings → Device → Printers and scanners** (or search Settings for “printers”)"],["Phones","Printing is done from the share or print option in an app; the printer must be compatible and on the same network"]]},
      "Microsoft’s Windows advice, in order: run the printer troubleshooter in the **Get Help** app; power-cycle the printer; check the cable or wireless connection (and that a wireless printer is on the same network, especially if you have extenders or more than one router); remove and reinstall the printer; install the latest driver from the maker.",
      "“Printer in error state” usually means a physical issue: paper, ink, a jam or an open cover. “Offline” usually means the device can’t reach it: switched off, asleep, or on a different network.",
      "On a Mac, if a printer is paused, its queue window shows a **Resume** button; on any system, a printer set as the wrong **default** sends jobs somewhere you don’t expect, so check which printer is selected in the print dialog.",
      "If one document won’t print but others do, try printing it to PDF first, or from another app. A damaged document or an unusual font can stall a job without anything being wrong with the printer."
     ],
     pro:[
      {list:["**Print spooler (Windows):** the service that manages the queue. Microsoft documents stopping the **Print Spooler** service, deleting the files in `%WINDIR%\\system32\\spool\\PRINTERS`, then restarting the service, to clear a queue that won’t empty. This needs administrator rights.","**Driverless printing:** many modern printers support standard network printing (Apple’s AirPrint, IPP Everywhere, Mopria), so phones and Chromebooks can print without a maker’s driver. Older printers may need the maker’s driver or app.","**Printer addresses:** a printer that gets a new network address after a router restart can appear offline to devices that remember the old one. Reserving an address for it in the router, or re-adding it, fixes that.","**Printer firmware:** printers have their own firmware and settings pages; the maker’s app or the printer’s screen can show its network name and status. A network configuration page printed from the printer itself shows which network it has joined."]},
      "Scanning problems follow the same chain, with one extra link: many printers scan through the maker’s app, which needs to be installed and allowed on the network.",
      {tip:"After a new router, printers are a common casualty: they still look for the old network name. Reconnect the printer to the new Wi-Fi from its own screen or app."}
     ]
    },
    related:["peripherals-problems","troubleshooting-method","home-network"],
    sources:[{t:"Microsoft Support: Fix printer connection and printing problems in Windows", url:"https://support.microsoft.com/en-us/windows/fix-printer-connection-and-printing-problems-in-windows-fb830bff-7702-6349-33cd-9443fe987f73"}], checked:"2026-11"},

   {id:"peripherals-problems", title:"Accessory problems: Bluetooth, displays, keyboards", aka:["Bluetooth not connecting","pairing","external monitor","no signal","keyboard layout","drivers"], tags:["troubleshooting","peripherals"],
    summary:"Trace an accessory along its chain, re-pair Bluetooth devices properly, get external displays working, and know when drivers matter.",
    levels:{
     starter:[
      "Every [[peripheral]] works through a chain: the accessory itself, its connection (cable, adapter, port or wireless link), the system’s settings and [[driver]], and the app. Use swap tests: try it on another device, try another cable or port, try another app.",
      {list:["**Bluetooth:** make sure the accessory is charged and in pairing mode, and isn’t already connected to another device. If it’s “paired” but won’t connect, remove it and pair again.","**External display:** check its power, cable and **input** setting; on Windows press [[kbd:Win]] + [[kbd:P]] and choose Extend.","**Keyboard typing wrong symbols:** the keyboard layout or language setting has probably changed."]},
      {tip:"Use the cable that came with the accessory when testing. It’s the one most likely to support everything the accessory needs."}
     ],
     builder:[
      "[[pairing|Pairing]] stores a record of each device on the other. When the record breaks, remove it and start again:",
      {table:[["System","Remove a Bluetooth device"],["Windows","**Settings → Bluetooth & devices → Devices** → **More options → Remove device**"],["Mac","**System Settings → Bluetooth** → info button → **Forget This Device**"],["iPhone","**Settings → Bluetooth** → info button → **Forget This Device**"],["Android","**Settings → Connected devices** (names vary) → settings icon → **Forget** or **Unpair**"]]},
      "Microsoft’s Windows checks also include airplane mode off, any physical wireless switch on laptops, keeping the device close, and moving it away from USB 3.0 devices, which can interfere. Apple notes that forgetting AirPods on an iPhone or iPad removes them from all devices signed in to the same Apple Account. Most other Bluetooth accessories are paired with each device separately.",
      "For displays, Apple’s checks include cables at both ends, adapters that support the resolution, connecting directly rather than through a dock, and in **System Settings → Displays**, holding [[kbd:Option]] to show **Detect Displays**. A display can stay dark if you exceed the number of external displays your Mac supports.",
      "On Windows, press [[kbd:Win]] + [[kbd:P]] to choose **Extend** or **Duplicate**, and use **Settings → System → Display → Multiple displays → Detect** if a connected monitor isn’t found. For wireless mice and keyboards, try fresh batteries and another USB port for the receiver, plugged in directly rather than through a hub."
     ],
     pro:[
      {list:["**Drivers on Windows:** Windows Update installs most drivers; optional ones appear in **Settings → Windows Update → Advanced options → Optional updates**. Microsoft says to check the maker’s site if Windows Update has none. **Device Manager** can update, roll back or uninstall a driver.","**Isolating a flicker:** Microsoft’s test: if Task Manager flickers along with the screen, suspect the display driver; if only other windows flicker, suspect an app.","**Bluetooth discovery on Windows:** **Settings → Bluetooth & devices → Devices → Device settings → Bluetooth devices discovery → Advanced** shows all device types if one isn’t appearing.","**Bluetooth profiles:** headsets switch to a lower-quality mode when the microphone is in use; that’s why music can sound worse during a call on some headsets.","**Firmware:** many accessories (headsets, docks, mice) get firmware updates through the maker’s app, fixing connection bugs.","**Docks and hubs:** they add their own chips and sometimes need their own firmware or drivers. Direct connection is the decisive swap test."]},
      "Keyboard layouts deserve a mention because they fool people: a keyboard shortcut can switch input languages by accident, swapping symbols such as `@` and `\"`. Check the language indicator near the clock on Windows or the input menu on a Mac, and remove layouts you don’t use.",
      {warn:"Avoid “driver updater” utilities. Use Windows Update, Device Manager or the device maker’s official support site."}
     ]
    },
    related:["ports-peripherals","audio-video-calls","usb-c-cables","printing-problems"],
    sources:[{t:"Microsoft Support: Fix Bluetooth problems in Windows", url:"https://support.microsoft.com/en-gb/windows/fix-bluetooth-problems-in-windows-723e092f-03fa-858b-5c80-131ec3fba75c"},{t:"Apple Support: If your external display is dark or low resolution", url:"https://support.apple.com/en-au/102501"},{t:"Microsoft Support: Automatically get recommended drivers and updates for your hardware", url:"https://support.microsoft.com/en-gb/windows/automatically-get-recommended-drivers-and-updates-for-your-hardware-0549a8d9-4842-8acb-75fa-a6faadb62507"}], checked:"2026-11"},

   {id:"audio-video-calls", title:"Microphone and camera in video calls", aka:["can’t hear me","mic not working","camera not working","microphone permission"], tags:["troubleshooting","peripherals","privacy"],
    summary:"Work down the chain from the microphone to the call: mute switches, device choice, system permission, browser permission and the app’s mute.",
    levels:{
     starter:[
      "When people in a call can’t hear or see you, check in this order:",
      {ol:["**Mute:** the call’s mute button, a switch on the headset, a microphone key on the keyboard. For cameras, a privacy cover.","**Which device:** in the call app’s settings, is the right microphone, speaker and camera chosen?","**System permission:** is the app allowed to use the microphone and camera in your device’s privacy settings?","**Browser permission:** for calls in a browser, is the website allowed? Look for a microphone or camera icon near the address bar.","**Hardware:** headset charged, plugged in, not connected to another device?"]},
      "Swap tests help here too: if your headset works in another app or on another device, the problem is in this app’s settings or permissions.",
      {tip:"Use the app’s test or preview a few minutes before an important call."}
     ],
     builder:[
      {table:[["System","Permission","Choose and test input"],["Windows 11","**Settings → Privacy & security → Microphone** (Microphone access; Let apps access; Let desktop apps access)","**Settings → System → Sound → Input**; select the mic and use **Start test**"],["Mac","**System Settings → Privacy & Security → Microphone**","**System Settings → Sound → Input**"],["iPhone","**Settings → Privacy & Security → Microphone**","The call app’s own settings"],["Android","**Settings → Apps → app → Permissions**; or **Security & privacy → Privacy → Permission manager** (names vary)","The call app’s own settings"]]},
      "Cameras have matching **Camera** settings in the same places. On Android 12 and later, Google describes **camera access** and **microphone access** tiles in Quick Settings that block them for every app; a green indicator at the top right shows when an app is using them. A Mac shows a recording indicator in Control Center when the microphone is in use.",
      "Microsoft’s other microphone checks: make sure a headset’s mute button isn’t on, adjust the input volume, and run the sound troubleshooter (**Settings → System → Sound → Troubleshoot common sound problems → Input devices**).",
      "For calls in a browser, the site’s permission is separate from the system one. Select the site information icon at the left of the address bar, set **Microphone** and **Camera** to **Allow**, then reload the page. If you once clicked **Block** on the browser’s prompt, it won’t ask again until you change this."
     ],
     pro:[
      {list:["**Exclusive or competing use:** two call apps open at once can fight over the same device. Close the other one.","**Bluetooth headsets:** using the headset’s microphone switches many headsets to a lower-quality call mode. If audio quality drops when the mic is on, that’s expected behavior, not a fault; a wired or USB headset avoids it.","**Echo and feedback:** speakers too close to the microphone feed the other person’s voice back. Headphones fix it.","**Drivers:** if Windows doesn’t detect a microphone at all, Microsoft suggests uninstalling the audio device in Device Manager (with **Attempt to remove the driver for this device**), restarting, and using **Scan for hardware changes**.","**Work and school devices:** organizations can block microphones or cameras by policy. If a permission is grayed out, ask IT.","**Privacy:** the permission system exists to protect you. Grant access only to apps that need it, and review the list now and then ({{app-permissions}})."]},
      "**Hardware switches and keys:** some laptops have a microphone mute key with its own light, and some webcams have a physical shutter or switch that no setting can override.",
      {tip:"If others hear you faintly or robotically, check the input volume and move closer to the microphone before suspecting the network. If they hear you breaking up while video freezes too, the network is the more likely cause."}
     ]
    },
    related:["app-permissions","peripherals-problems","troubleshooting-method"],
    sources:[{t:"Microsoft Support: Fix microphone problems", url:"https://support.microsoft.com/windows/hardware/drivers/fix-microphone-problems"},{t:"Apple Support: Control access to the microphone on Mac", url:"https://support.apple.com/en-gb/guide/mac-help/mchla1b1e1fe/mac"},{t:"Android Help: Check if your Android camera or microphone is on or off", url:"https://support.google.com/android/answer/13532937?hl=en"}], checked:"2026-11"},

   {id:"usb-c-cables", title:"USB-C cables and adapters", aka:["USB-C","Thunderbolt","DisplayPort Alt Mode","charging cable","240W"], tags:["hardware","peripherals"],
    summary:"USB-C is a connector shape. Cables that look the same can differ in data speed, power rating and video support.",
    levels:{
     starter:[
      "[[usb-c|USB-C]] is the small oval plug that fits either way up. It’s just the **shape**. What a USB-C cable can actually do varies a lot:",
      {list:["**Data:** some only manage old USB 2.0 speeds; others are dozens of times faster.","**Power:** cables are rated for different maximum power (watts).","**Video:** only some ports, cables and adapters can carry a picture to a monitor."]},
      "So when a USB-C accessory misbehaves (slow charging, slow copying, a monitor with “no signal”), swap the cable first, preferably for the one that came with the device.",
      "The charger matters too. A small phone charger may charge a laptop very slowly, or not at all, even with a good cable.",
      {tip:"Label your cables. A strip of tape saying “fast data” or “charge only” saves a lot of guessing."}
     ],
     builder:[
      {table:[["Capability","What to look for"],["Data speed","USB 2.0 is 480 Mbit/s. Faster cables are labeled 5, 10, 20, 40 or 80 Gbps"],["Power","Certified USB-C to USB-C cables are labeled **60W** or **240W** (older cables may say 100W). The charger must also supply enough watts"],["Video","DisplayPort Alt Mode or Thunderbolt support in the port, cable and adapter"],["Thunderbolt","Thunderbolt 3, 4 and 5 use the USB-C shape; look for the lightning symbol on ports and cables"]]},
      "The USB Implementers Forum (USB-IF) certifies cables. Its rules require every certified USB-C to USB-C cable to carry a power label (60 W or 240 W), and every cable faster than USB 2.0 to show its data rate. Uncertified cables may have no reliable labels at all.",
      "Apple notes that a USB-C or Thunderbolt adapter for a display must be compliant with DisplayPort Alt Mode, Thunderbolt 3 or Thunderbolt 4, and must support the display’s resolution and refresh rate.",
      "Ports can be marked too: a lightning bolt with an arrowhead for Thunderbolt, a plain bolt, battery or plug symbol for charging, a display symbol for video. Not every maker marks them, so the specification sheet is the reliable check.",
      "Practical rule: when something works with the original cable but not another, the other cable is missing a capability. Keep the original cables with their devices, and buy replacements whose packaging lists the speed and wattage you need."
     ],
     pro:[
      {list:["**USB Power Delivery (USB PD):** chargers and devices negotiate voltage and current. USB PD 3.1 (2021) added Extended Power Range, allowing up to 240 W; cables above 60 W need an electronic marker chip (e-marker) to identify themselves.","**Ports differ too:** one laptop may have USB-C ports with different abilities (only one may charge, or only some carry video). Look for symbols next to ports or check the specification sheet.","**Phone connections:** an Android phone usually starts in charging-only mode; choose File transfer in the USB notification. An iPhone asks whether to trust the computer before sharing data.","**Hubs and docks:** they split one port’s bandwidth and power across many devices. High-resolution displays plus fast drives through one hub can exceed what the port provides.","**Safety:** damaged or very cheap cables and chargers can overheat. Replace frayed cables, and buy chargers from reputable sellers."]},
      "Microsoft’s **Fix USB-C problems in Windows** page explains the notifications Windows shows when a USB-C connection can’t do what you asked (for example, a slow charger or a display that needs a different cable).",
      "USB-A to USB-C cables are limited by the USB-A end: they can’t use USB Power Delivery, so a laptop usually charges slowly or not at all through one, and their data speed tops out well below the fastest USB-C to USB-C cables (USB-A ports go up to 10 Gbit/s)."
     ]
    },
    related:["ports-peripherals","peripherals-problems","wont-turn-on"],
    sources:[{t:"USB-IF: Cables and Connectors compliance program", url:"https://usb.org/node/596"},{t:"Apple Support: If your external display is dark or low resolution", url:"https://support.apple.com/en-au/102501"},{t:"Microsoft Support: Fix USB-C problems in Windows", url:"https://support.microsoft.com/en-au/windows/fix-usb-c-problems-in-windows-f4e0e529-74f5-cdae-3194-43743f30eed2"}], checked:"2026-11"},

   {id:"getting-help", title:"Getting help well", aka:["searching errors","help request","support ticket","forums","warranty","repair shop"], tags:["troubleshooting","help"],
    summary:"Search the exact error, judge forum answers, write a request people can act on, and know your warranty and repair options.",
    levels:{
     starter:[
      "Good help starts with good information. Before you search or ask:",
      {list:["Copy the **exact** error message or code, or take a [[screenshot]].","Know your device model and system version.","Write down when it started, what changed and what you’ve tried."]},
      "Search the exact message in quotation marks plus your device or system, such as `\"Printer in error state\" Windows 11`. Prefer the official help pages of the maker. Treat [[forum]] answers carefully: check they match your version, and never download “fix tools” from strangers.",
      "When you ask a person or a help desk, give them the same details. Never send passwords or one-time codes.",
      "Use the support contacts on the maker’s own website or in the device’s settings, not a number from an ad or a pop-up."
     ],
     builder:[
      "A clear help request, whether a forum post, an email or a [[support-ticket|support ticket]], has seven parts: a one-line summary; device and versions; what you did, expected and got; the exact message; when it started and what changed; what you tried; and what you need.",
      {table:[["Source","Use it for","Watch out for"],["Maker’s help pages and knowledge base","Current, safe steps","Make sure the page matches your version"],["App’s Help menu","App-specific features and errors","None; it’s usually the best start"],["Official community forums","Unusual problems others have had","Old threads; unverified answers"],["General forums and videos","Ideas to test","Risky downloads, disabled security, outdated menus"],["AI chatbots","Plain-language explanations, theories","Confident but wrong menu names and steps"]]},
      "The OpenStax *Workplace Software and Skills* text notes that most software has a Help function, and that many programs offer support by email, phone or in-app chat, often linked to registering the software.",
      "If the method runs out, escalate: to the maker’s support, your workplace IT, or a repair shop.",
      "Before contacting support, gather the device’s serial number and proof of purchase. They’re needed for warranty repairs and save a second call.",
      "Answer support staff’s questions directly, even the obvious ones (“have you restarted?”). They follow the same method you do, and each answer rules something out."
     ],
     pro:[
      {list:["**Warranties:** the maker’s warranty is checked on its official site, usually with the serial number. Many countries also give legal rights: in the EU, buyers always have a minimum 2-year legal guarantee from the seller, which extra commercial guarantees can’t reduce, and if a fault appears in the first year the seller must prove it wasn’t there at delivery.","**Choosing a repair shop:** the maker’s service, an authorized provider, or a reputable independent shop. Ask for a quote and an estimate of the time, and whether data is likely to survive.","**Before handing over a device:** back up and test the restore; note what you’ve tried; follow the repair shop’s instructions about passcodes and tracking features rather than sharing account passwords.","**Escalating at work:** use the organization’s ticket system, include your notes, and give a business impact (“can’t take payments”) so it’s prioritized correctly.","**Remote support:** legitimate when you started the contact through a channel you found yourself, you can watch, and you can end the session ({{tech-support-scams}})."]},
      {tip:"Keep a short list of official support links and phone numbers for your devices and accounts, saved before you need them. Then you never have to search for “support number” in a panic, which is exactly where fake support ads wait."}
     ]
    },
    related:["troubleshooting-method","tech-support-scams","factory-reset","backup"],
    read:[{book:"wss", where:"Section 2.1 “Software Basics”: “Installing and Maintaining Software”"}],
    sources:[{t:"OpenStax Workplace Software and Skills, 2.1 Software Basics (LibreTexts mirror)", url:"https://workforce.libretexts.org/Bookshelves/Information_Technology/Computer_Applications/Workplace_Software_and_Skills_(OpenStax)/02%3A_Essentials_of_Software_Applications_for_Business/2.01%3A_Software_Basics"},{t:"Your Europe: Guarantees and returns", url:"https://europa.eu/youreurope/guarantee_en"}], checked:"2026-11"},

   {id:"tech-support-scams", title:"Tech-support scams", aka:["fake support","scam pop-up","Microsoft scam call","refund scam","remote access scam"], tags:["security","scams"],
    summary:"Criminals pose as technical support to get remote access or payment. Real support doesn’t contact you first, and real warnings never ask you to call a number.",
    levels:{
     starter:[
      "A [[tech-support-scam|tech-support scam]] starts with someone telling you your device has a problem: a scary pop-up with an alarm and a phone number, a cold call “from Microsoft” or your internet provider, or an email about a subscription you never bought.",
      "Then they ask you to let them connect to your computer ([[remote-access|remote access]]) and pay for a fake fix, often by gift card, transfer or cryptocurrency.",
      {key:"Real tech companies don’t contact you to say your computer has a problem, and real security warnings never ask you to call a phone number."},
      "If a pop-up appears, close the browser. If someone calls, hang up. If you need help, contact a company using a number or website you found yourself.",
      "If you’ve already let someone in or paid, act fast and don’t be embarrassed: disconnect, call your bank and report it."
     ],
     builder:[
      {list:["The FTC: legitimate tech companies won’t contact you by phone, email or text message to tell you there’s a problem with your computer; real security pop-up warnings will never ask you to call a phone number; scammers often insist on gift cards, wire or bank transfers, cryptocurrency or payment apps.","Microsoft: it never proactively reaches out with unsolicited PC or technical support, and its genuine error messages never include a phone number. Report Microsoft impersonation at microsoft.com/reportascam.","nidirect (Northern Ireland government): callers claiming to be from Microsoft may offer a “refund”, then claim to have overpaid and ask for the difference back. Hang up, block the number and report it to Report Fraud."]},
      {table:[["If you…","Do this"],["Let them connect","Disconnect from the internet; uninstall the remote-access app; run a full scan; change passwords from another device"],["Gave a password","Change it, and anywhere it was reused; turn on two-step verification"],["Paid or shared card details","Call your bank or card company on the number on your card"],["Any of these","Report it (US: ReportFraud.ftc.gov; elsewhere, your national service)"]]},
      "Closing a pop-up that won’t close: force quit the browser (Task Manager on Windows, Force Quit on a Mac), and don’t restore the previous session when you reopen it."
     ],
     pro:[
      {list:["**Fake search results and ads:** scammers buy ads for searches like “printer support number” or “bank helpline”. Get numbers from the company’s own website (typed yourself), the back of your card, or the official app.","**Browser lockers:** the pop-up is a web page using full-screen mode, looping audio and repeated dialog boxes. It can’t harm files by itself; the harm comes from calling the number.","**Remote-access tools are legitimate software** (used daily by real IT teams). The scam lies in who is using them. That’s why the rule is about who started the contact, not which tool appears.","**Refund and overpayment scams:** the scammer uses remote access to make a transfer between your own accounts look like an overpayment, then asks you to “return” money. Your bank balance on your own device, checked after they disconnect, tells the truth.","**Recovery scams:** after a scam, people may be contacted by “recovery services” promising to get money back for a fee. Unit 3 warns these are often the same criminals.","**Victims aren’t careless:** these scams use fear, authority and time pressure. Reporting without embarrassment helps others."]},
      {tip:"Agree a family rule: nobody lets a caller or pop-up connect to a device. Real help is arranged by you, through contacts you already trust."}
     ]
    },
    related:["social-engineering","phishing","incident-response","getting-help"],
    sources:[{t:"FTC: How to spot, avoid, and report tech support scams", url:"https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams"},{t:"Microsoft Support: Avoid tech support scams", url:"https://support.microsoft.com/en-US/security/avoid-tech-support-scams"},{t:"nidirect: Computer problem cold-calling scam", url:"https://nidirect.gov.uk/node/11464"}], checked:"2026-11"},

   {id:"factory-reset", title:"Factory reset: the last resort", aka:["reset this PC","erase all content and settings","Powerwash","wipe device","restore factory settings"], tags:["troubleshooting","system"],
    summary:"Erasing a device back to factory settings fixes stubborn software problems and prepares it for a new owner, but only after a tested backup.",
    levels:{
     starter:[
      "A [[factory-reset|factory reset]] erases your data, settings and apps and returns the device to how it was when new. It can fix problems nothing else fixes, and it’s essential before selling or giving away a device.",
      "It’s the **last** rung of the ladder, because everything stored only on the device is gone afterwards.",
      {ol:["Back up, and check the backup opens.","Make sure you know the passwords for the accounts on the device.","Charge it, or plug it in.","Then reset."]},
      "After the reset, sign in, restore your files from the backup and reinstall the apps you need one at a time. Try the gentler fixes in this unit before you get here: most problems never need a reset.",
      {warn:"On a work or school device, don’t reset it yourself. Ask IT."}
     ],
     builder:[
      {table:[["Device","Where"],["Windows 11","**Settings → System → Recovery → Reset PC** (or from the recovery environment: **Troubleshoot → Reset this PC**)"],["Mac (from about 2018, macOS Ventura or later; on Monterey the same option is in the System Preferences menu)","**System Settings → General → Transfer or Reset → Erase All Content and Settings**"],["iPhone","**Settings → General → Transfer or Reset iPhone → Erase All Content and Settings**"],["Android","Usually **Settings → System → Reset options → Erase all data (factory reset)**; varies by maker"],["Chromebook","Powerwash: sign out, hold [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Shift]] + [[kbd:R]], **Restart**, then **Powerwash**"]]},
      "Windows offers **Keep my files** (reinstalls Windows and removes apps and settings, keeping personal files) or **Remove everything**, and **Cloud download** (a fresh copy with the latest updates) or **Local reinstall** (faster on a slow connection). Microsoft warns the screen may stay black for over 15 minutes and that restarting it yourself during the reset could make it fail.",
      "Google says a Chromebook Powerwash erases everything on the device, including the Downloads folder, while files in Google Drive or on external storage are kept. Work or school Chromebooks can’t be reset this way.",
      "Apple says erasing a Mac removes your data, settings and apps but keeps the installed macOS, and asks for your Mac login password and Apple Account password during the process."
     ],
     pro:[
      {list:["**Account locks:** Android phones ask for the Google Account that was on them after a reset; Google suggests confirming you know the username and password and waiting 24 hours after changing it. Apple devices use Activation Lock tied to the Apple Account. Without the right credentials, a reset device may not be usable.","**Encryption keys:** an encrypted Windows PC may ask for its BitLocker recovery key during recovery or reset; know where it’s stored.","**Mac before macOS Monterey, or without T2/Apple silicon:** erasing uses macOS Recovery and Disk Utility instead.","**Data erasure for disposal:** Microsoft notes that **Remove everything** with **Clean data** makes recovery harder but doesn’t meet government or industry data-erasure standards. For sensitive data, follow your organization’s rules.","**After a reset:** restore files from your backup, but reinstall apps one at a time rather than restoring everything at once, or you may restore the problem too.","**Apple silicon and repairs:** Apple mentions a **Repair Assistant** check for previously repaired Macs before erasing on recent macOS versions."]},
      "Charge or plug in the device first: Google suggests at least 70% battery for an Android reset.",
      {tip:"If a reset is to fix a problem rather than to sell, try a reset that keeps files (Windows) or a reinstall of the system first, where available."}
     ]
    },
    related:["backup","restore-test","safe-mode-recovery","getting-help"],
    sources:[{t:"Microsoft Support: Reset your PC", url:"https://support.microsoft.com/en-us/windows/rejuvenate-your-pc-0ef73740-b927-549b-b7c9-e6f2b48d275e"},{t:"Apple Support: Erase your Mac and reset it to factory settings", url:"https://support.apple.com/102664"},{t:"Android Help: Reset your Android device to factory settings", url:"https://support.google.com/android-one/answer/6088915?hl=en"}], checked:"2026-11"}
  ],
  terms:[
   {id:"troubleshooting", term:"Troubleshooting", def:"A methodical search for the cause of a problem and a fix that lasts, rather than trying things at random.", codex:"troubleshooting-method"},
   {id:"symptom", term:"Symptom", def:"What you notice when something is wrong, such as “the laptop is slow”. One symptom can have many possible causes.", codex:"troubleshooting-method"},
   {id:"root-cause", term:"Root cause", def:"The underlying reason a problem happens. Fixing it stops the problem coming back; fixing only the symptom doesn’t.", codex:"troubleshooting-method"},
   {id:"hypothesis-tech", term:"Theory of probable cause", def:"Your best testable guess at what is causing a problem, chosen because it is likely and quick to check. Also called a hypothesis.", codex:"troubleshooting-method"},
   {id:"reproduce", term:"Reproduce", def:"To make a problem happen again on purpose, so you can test whether a change fixes it.", codex:"troubleshooting-method"},
   {id:"escalation", term:"Escalation", def:"Handing a problem, with your notes, to someone with more skill, tools or permissions, such as a help desk or repair shop.", codex:"troubleshooting-method"},
   {id:"safe-mode", term:"Safe mode", def:"A way of starting a device with only its essential parts. If a problem disappears in safe mode, something extra that loads at startup is the likely cause.", codex:"safe-mode-recovery"},
   {id:"recovery-environment", term:"Recovery environment", def:"A separate set of repair tools that can run even when the main system won’t start, such as the Windows Recovery Environment (WinRE) or macOS Recovery.", codex:"safe-mode-recovery"},
   {id:"startup-apps", term:"Startup apps", def:"Apps set to open automatically when you sign in. Too many of them make a device slow to become usable.", codex:"slow-device"},
   {id:"power-cycle", term:"Power-cycle", def:"To turn a device fully off, unplug it, wait (often 30 seconds) and turn it back on, so it starts from a clean state. Common for routers, modems and printers.", codex:"no-internet"},
   {id:"error-message", term:"Error message", def:"Text a device or app shows when something fails. Its exact wording is one of the best clues for searching and asking for help.", codex:"getting-help"},
   {id:"error-code", term:"Error code", def:"A number or code attached to an error, such as `0x80070070`. Searching the exact code with the product name often finds the official explanation.", codex:"getting-help"},
   {id:"crash", term:"Crash", def:"When an app or system stops working and closes suddenly by itself.", codex:"app-crashes"},
   {id:"freeze", term:"Freeze", def:"When an app or device stays on screen but stops responding to clicks, taps or keys. Also called a hang.", codex:"app-crashes"},
   {id:"force-quit", term:"Force quit", def:"Closing an app that has stopped responding, using Task Manager on Windows, Force Quit on a Mac, or the recent-apps view on a phone. Unsaved work in it is lost.", codex:"app-crashes"},
   {id:"reboot", term:"Reboot", def:"Another word for restarting a device: shutting it down and starting it again so everything loads fresh.", codex:"device-first-aid"},
   {id:"default-app", term:"Default app", def:"The app your system uses automatically to open a type of file or link, such as the app that opens every PDF when you double-click it.", codex:"file-wont-open"},
   {id:"compatibility", term:"Compatibility", def:"Whether two things work together: an app and a system version, a file format and an app, or an accessory and a port.", codex:"file-wont-open"},
   {id:"print-queue", term:"Print queue", def:"The list of documents waiting to be printed on your device. One stuck job can block all the others until you cancel it.", codex:"printing-problems"},
   {id:"pairing", term:"Pairing", def:"Introducing two Bluetooth devices so each stores a record of the other. After pairing, they can reconnect automatically.", codex:"peripherals-problems"},
   {id:"driver-update", term:"Driver update", def:"A new version of the software that lets the system talk to a piece of hardware. Get them through system updates or the maker’s official site.", codex:"peripherals-problems"},
   {id:"usb-c", term:"USB-C", def:"A small, reversible connector shape used for charging, data and video. Cables with the same plug can differ in speed, power rating and video support.", codex:"usb-c-cables"},
   {id:"log-file", term:"Log file", def:"A record a system or app keeps of events and errors, with times. Support staff use logs to see what went wrong and when.", codex:"troubleshooting-method"},
   {id:"screenshot", term:"Screenshot", def:"A picture of what’s on your screen, saved as an image. A quick way to capture an exact error message.", codex:"getting-help"},
   {id:"knowledge-base", term:"Knowledge base", def:"A searchable collection of help articles about known problems and their fixes, kept by a company or an IT team.", codex:"getting-help"},
   {id:"forum", term:"Forum", def:"An online discussion board where people ask and answer questions. Useful for ideas, but answers can be outdated, wrong or unsafe.", codex:"getting-help"},
   {id:"support-ticket", term:"Support ticket", def:"A numbered help request in a support system, which tracks the problem until it’s solved.", codex:"getting-help"},
   {id:"warranty", term:"Warranty", def:"A promise to repair or replace faulty goods for a set time. Many countries also give buyers legal rights that apply regardless of any warranty.", codex:"getting-help"},
   {id:"tech-support-scam", term:"Tech-support scam", def:"A fraud where criminals pose as technical support, claim your device has a problem, and ask for remote access or payment.", codex:"tech-support-scams"},
   {id:"remote-access", term:"Remote access", def:"Software that lets someone else see and control your device over the internet. Legitimate when you contacted official support yourself; dangerous when they contacted you.", codex:"tech-support-scams"},
   {id:"bitlocker-key", term:"BitLocker recovery key", def:"A long number that unlocks a Windows drive scrambled by BitLocker (device encryption) when Windows can’t unlock it itself. It is often saved in your Microsoft account online.", codex:"safe-mode-recovery"},
   {id:"swap-test", term:"Swap test", def:"A test where you change one part (a cable, a charger, a network, an app) for one you know works, and see whether the problem follows it.", codex:"troubleshooting-method"},
   {id:"forced-restart", term:"Forced restart", def:"Turning a stuck device off and on with a button press or button combination, without the usual shutdown. Unsaved work may be lost.", codex:"wont-turn-on"},
   {id:"factory-reset", term:"Factory reset", def:"Erasing a device’s data, settings and apps to return it to how it was when new. A last resort, done only after a tested backup.", codex:"factory-reset"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   /* ---- New questions for the split lessons (Dec 2026) ---- */
   {id:"t1u7-q46", lesson:"t1u7-l1", level:2, q:"Amara says: “My laptop is acting weird.” Which follow-up question gives the most useful step 1 information?", options:[
     {t:"“What exactly happens, and in which apps?”", ok:true, why:"It asks for the exact symptom and its scope, the first two step 1 questions. “Weird” could mean anything."},
     {t:"“How much did the laptop cost?”", why:"The price doesn’t describe the problem or point to a cause."},
     {t:"“Have you thought about buying a new one?”", why:"That jumps to a drastic fix before anyone knows what is wrong."},
     {t:"“Which shop did you buy it from?”", why:"The shop doesn’t describe the problem. Step 1 asks what happens, where, when and what changed."}
   ]},
   {id:"t1u7-q47", lesson:"t1u7-l1", level:3, q:"Dmitri’s tablet shows an error when he opens a shared photo album. Which note captures the error best?", options:[
     {t:"The message copied word for word, with any code, or a screenshot of it", ok:true, why:"The exact wording and code are what official help pages and other people’s reports contain, so they make searching and asking for help much faster."},
     {t:"“Some error about photos”", why:"A vague summary loses the exact words that would find the answer."},
     {t:"Nothing: error messages are too technical to be useful", why:"Even technical messages are useful clues, especially when searched exactly."},
     {t:"A description of how he felt when it appeared", why:"Understandable, but it doesn’t help anyone find the cause."}
   ]},
   {id:"t1u7-q48", lesson:"t1u7-l6", level:3, q:"Chen’s phone won’t connect to his car’s Bluetooth. Which first guess fits “likely and cheap to check” best?", options:[
     {t:"Bluetooth is switched off on the phone, or the phone is connected to his earbuds", ok:true, why:"Both are common and take seconds to check. Question the obvious first."},
     {t:"The car’s computer needs replacing", why:"Possible, but expensive and unlikely. It comes much later in the list."},
     {t:"The phone needs a factory reset", why:"Drastic, and it tests nothing specific. Cheap checks come first."},
     {t:"The phone’s operating system has a rare fault that only a technician can find", why:"Rare causes come after the common ones have been ruled out."}
   ]},
   {id:"t1u7-q49", lesson:"t1u7-l2", level:2, q:"Tomás’s laptop shows lights and the fan spins, but the screen is black. Which check comes first?", options:[
     {t:"The brightness, and any external monitor’s power, cable and input", ok:true, why:"Lights and a fan mean it has power. The problem is the picture, so check the display side first."},
     {t:"A different outlet and charger", why:"Power checks are for a device with no sign of life. This one has lights and a fan."},
     {t:"Start it in safe mode", why:"He can’t use safe mode without seeing the screen. Check the display first."},
     {t:"Reset the laptop", why:"Far too drastic before the cheap display checks."}
   ]},
   {id:"t1u7-q50", lesson:"t1u7-l2", level:3, q:"Fatima’s old laptop makes a clicking sound, then shows “repairing disk” every time it starts. Her photos have no backup. What should she do?", options:[
     {t:"Stop trying and take it to a repair shop, saying the photos matter most", ok:true, why:"Clicking and repeated disk repairs are signs the drive may be failing. Each new attempt can make data harder to recover, so stop and get help."},
     {t:"Restart it ten more times until it works", why:"With a failing drive, repeated attempts can make lost data harder to recover."},
     {t:"Run a factory reset to fix the disk", why:"A reset erases the photos she wants to keep."},
     {t:"Install a free disk-repair app from an ad", why:"Apps from ads can be harmful, and running them on a failing drive adds risk."}
   ]},
   {id:"t1u7-q51", lesson:"t1u7-l7", level:2, q:"Ana’s phone gets warm in her pocket with the screen off, and the battery drains fast. Where should she look first?", options:[
     {t:"The battery settings, to see which app used the most battery", ok:true, why:"Heat and drain with the screen off point to an app working in the background. The battery page names it."},
     {t:"The phone’s wallpaper settings", why:"The wallpaper doesn’t use the phone while the screen is off."},
     {t:"A new charger", why:"The problem happens while the phone is in her pocket, not charging."},
     {t:"Factory reset the phone", why:"Far too drastic before checking which app is using the battery."}
   ]},
   {id:"t1u7-q52", lesson:"t1u7-l7", level:3, q:"Kenji’s laptop is fast at a desk but slows down after twenty minutes on the sofa, and the fan gets loud. What is the most likely cause and test?", options:[
     {t:"Heat: the sofa blocks the vents; use it on a hard surface and compare", ok:true, why:"Devices slow themselves down when they get hot. The clue is that it depends on where he uses it. Moving it to a hard surface changes one thing and tests the guess."},
     {t:"Too many startup apps; turn them off", why:"Startup apps slow the first minutes after sign-in, not after twenty minutes on the sofa."},
     {t:"The Wi-Fi on the sofa is weak; move the router", why:"Weak Wi-Fi would slow websites, not the whole laptop, and wouldn’t make the fan loud."},
     {t:"The laptop needs more memory", why:"Memory doesn’t depend on where he sits. The pattern points to heat."}
   ]},
   {id:"t1u7-q53", lesson:"t1u7-l7", level:2, q:"Mei’s phone charges only when she holds the cable at an angle. What should she check first?", options:[
     {t:"The charging port for lint, with a light, and then another cable", ok:true, why:"Lint pressed into the port and a worn cable are the common causes. Both are cheap to check."},
     {t:"Whether the phone needs a factory reset", why:"Charging problems at an angle are physical, not a software fault."},
     {t:"Whether an app is using too much battery", why:"That would drain the battery, but wouldn’t stop charging at certain angles."},
     {t:"Push a metal pin into the port to clean it", why:"Metal can damage the port or cause a short circuit. Use a wooden toothpick with the phone off, or a repair shop."}
   ]},
   {id:"t1u7-q54", lesson:"t1u7-l7", level:2, q:"Priya turns off a chat app in her laptop’s startup list. What changes?", options:[
     {t:"The app no longer opens by itself at sign-in, but stays installed", ok:true, why:"The startup list only controls what opens automatically. She can still open the app when she wants."},
     {t:"The app and its messages are deleted", why:"Turning off a startup item deletes nothing."},
     {t:"She can never open the app again", why:"She can open it any time from the app list."},
     {t:"The laptop stops receiving updates", why:"Updates aren’t controlled by the startup list."}
   ]},
   {id:"t1u7-q55", lesson:"t1u7-l7", level:3, q:"A day after a big update, Dmitri’s Windows laptop is still slow, and nothing else changed. He has restarted and there is no newer update. What is a sensible next step?", options:[
     {t:"Uninstall that update from Windows Update’s update history, then check again", ok:true, why:"The timing points to the update, and waiting and restarting haven’t helped. Removing the one update tests that guess without touching his files."},
     {t:"Turn off all updates permanently", why:"Updates also fix security problems. Remove one bad update if needed, but keep updating."},
     {t:"Reset the PC with Remove everything", why:"Far too drastic when one update is the likely cause."},
     {t:"Install a speed booster from a pop-up", why:"These apps can be scams; the built-in tools are enough."}
   ]},
   {id:"t1u7-q56", lesson:"t1u7-l8", level:2, q:"Ana’s phone works on Wi-Fi but shows “No SIM” and no signal for mobile data. What should she try first?", options:[
     {t:"Restart the phone; then turn it off and take out and put back the SIM card", ok:true, why:"These are the cheap first steps for “No SIM”. If the phone uses an eSIM, or the problem stays, she contacts her provider."},
     {t:"Restart her home router", why:"Wi-Fi works. The problem is the mobile network side."},
     {t:"Reset network settings straight away", why:"A last resort that wipes saved Wi-Fi networks. Try the simple steps first."},
     {t:"Buy a new phone", why:"Far too drastic before the simple checks."}
   ]},
   {id:"t1u7-q57", lesson:"t1u7-l8", level:3, q:"No device at Sione’s home can load anything. He restarted the router and modem in the right order, and nothing changed. What is his next step?", options:[
     {t:"Check the provider’s status page or app using mobile data", ok:true, why:"The next question in the tree: is there an outage? Mobile data lets him check while the home connection is down."},
     {t:"Reset the network settings on every device", why:"All devices fail together, so the devices aren’t the problem. Resetting them only wipes saved passwords."},
     {t:"Restart the router and modem again, many times", why:"He already tested that guess. Repeating it doesn’t test anything new."},
     {t:"Buy a new router", why:"He hasn’t yet ruled out a provider outage, which is common and costs nothing to check."}
   ]},
   {id:"t1u7-q58", lesson:"t1u7-l3", level:2, q:"Tomás’s photo-editing app on Windows won’t open. Restarting and updating didn’t help. Which step comes next?", options:[
     {t:"Repair in the app’s Advanced options, because it keeps data", ok:true, why:"Repair is step 4: it fixes the app’s files and keeps data. Reset, which deletes the app’s data, comes after."},
     {t:"Reset the whole PC", why:"Far too drastic for one app."},
     {t:"Reset the app first, because it fixes more", why:"Reset deletes the app’s data and settings, so it comes after Repair."},
     {t:"Uninstall the app and reinstall it from a download site found in an ad", why:"Reinstalling comes later, and only from an official source."}
   ]},
   {id:"t1u7-q59", lesson:"t1u7-l3", level:3, q:"Ana’s game app keeps crashing. Her game progress is saved only on this phone. Before clearing the app’s storage, what should she do?", options:[
     {t:"Find a way to back up or save her progress, such as linking the game to an account", ok:true, why:"Clearing storage deletes the app’s data on the phone. Progress stored only on the phone would be lost unless she backs it up first."},
     {t:"Nothing: clearing storage never deletes data", why:"Clearing storage deletes the app’s data and sign-ins on that phone."},
     {t:"Factory reset the phone instead, since it is safer", why:"A factory reset deletes far more, including the game data."},
     {t:"Clear storage twice, to make sure", why:"Doing it twice doesn’t protect anything. The data question comes first."}
   ]},
   {id:"t1u7-q60", lesson:"t1u7-l9", level:2, q:"Every PDF on Lucía’s laptop opens in a photo app, which shows an error. What is the fix?", options:[
     {t:"Change the default app for `.pdf` files to a PDF reader or browser", ok:true, why:"The files are fine; the system sends them to the wrong app. Changing the default fixes every PDF at once."},
     {t:"Rename each file to `.jpg`", why:"Renaming changes only the label. The photo app still can’t read PDF data."},
     {t:"Delete the PDFs and ask for them again", why:"The files aren’t damaged; the default app is wrong."},
     {t:"Clear the photo app’s storage", why:"The photo app isn’t broken. It just isn’t the right app for PDFs."}
   ]},
   {id:"t1u7-q61", lesson:"t1u7-l9", level:3, q:"Hana gets an unexpected email with `parcel_label.htm` attached, saying a delivery failed. What should she do?", options:[
     {t:"Not open it; check any real delivery on the carrier’s own website or app", ok:true, why:"An unexpected `.htm` or `.html` attachment opens as a web page, often a fake sign-in page. Checking through the carrier’s own site is safe."},
     {t:"Open it, since web pages can’t harm anything", why:"A web page can ask for passwords or card details. That is how these tricks work."},
     {t:"Rename it to `.pdf` so it opens safely", why:"Renaming doesn’t change what the file contains."},
     {t:"Forward it to friends to ask whether it’s real", why:"That spreads the risk. Check through the carrier’s own site instead."}
   ]},
   {id:"t1u7-q62", lesson:"t1u7-l4", level:2, q:"Diego’s phone plays no sound from videos, but the volume is up and nothing is muted. His Bluetooth speaker in another room is on. What is the most likely cause?", options:[
     {t:"The sound is going to the Bluetooth speaker", ok:true, why:"Speakers often connect by themselves to the last device they knew. Check the output device in the phone’s media controls."},
     {t:"The phone’s speaker is broken", why:"Possible, but the speaker that is switched on nearby is a much more likely explanation. Check it first."},
     {t:"The videos are damaged", why:"Every video is silent, so the cause is shared: the output device."},
     {t:"The phone needs a factory reset", why:"Far too drastic before checking the output device."}
   ]},
   {id:"t1u7-q63", lesson:"t1u7-l4", level:3, q:"Selam can be heard in her call app but not in a browser call. In the browser, the address bar shows a crossed-out microphone. What should she do?", options:[
     {t:"Tap the icon and allow the microphone for that site, then reload", ok:true, why:"The crossed-out icon means this website is blocked from the microphone. The call app working shows the hardware and system are fine."},
     {t:"Buy a new microphone", why:"The microphone works in the call app, so the hardware is fine."},
     {t:"Turn off the microphone permission for the call app too", why:"That would break the app that works and doesn’t fix the browser."},
     {t:"Restart the router", why:"The network isn’t the problem; the site’s permission is."}
   ]},
   {id:"t1u7-q64", lesson:"t1u7-l5", level:2, q:"Which forum answer should Kenji trust most for his Windows 10 error?", options:[
     {t:"A recent answer marked as solved, which links to the maker’s official article for his exact error", ok:true, why:"It is recent, it matches his error, and it points to an official source he can check."},
     {t:"An answer from eight years ago about a different version of Windows", why:"Menus and fixes change. Old answers for another version may not apply."},
     {t:"An answer saying “download my tool from this link”", why:"Unknown software from a stranger is a common malware route."},
     {t:"The longest answer in the thread", why:"Length says nothing about whether the advice is right, recent or for his version."}
   ]},
   {id:"t1u7-q65", lesson:"t1u7-l5", level:2, q:"Ana writes a help request: “Phone camera broken. Tried everything.” Which change would help the helper most?", options:[
     {t:"Add the model and system version, the exact symptom, when it started, and each step she tried with its result", ok:true, why:"These are the parts of a request someone can act on. “Tried everything” hides which steps were taken."},
     {t:"Add “URGENT” to the subject line", why:"Urgency doesn’t help anyone find the cause. Details do."},
     {t:"Add her account password so they can check", why:"Never put passwords in a help request."},
     {t:"Make it shorter", why:"It is already too short to act on."}
   ]},
   {id:"t1u7-q66", lesson:"t1u7-l11", level:2, q:"Bilal wants to sell his old phone. What should he do before the factory reset?", options:[
     {t:"Back up, check the backup opens, and sign out of his accounts as the maker describes", ok:true, why:"The reset erases everything, so the backup comes first. Signing out stops the buyer being locked out by his account."},
     {t:"Nothing: the reset takes care of everything", why:"The reset erases his data, so without a backup it is gone. Account locks can also block the buyer."},
     {t:"Delete his photos one by one, then sell it without a reset", why:"Other data would remain on the phone. A factory reset is the right step before selling."},
     {t:"Give the buyer his account password", why:"Never share account passwords. Sign out instead."}
   ]},
   {id:"t1u7-q01", lesson:"t1u7-l1", level:1, q:"What is the first step of the CompTIA troubleshooting methodology?", options:[
     {t:"Identify the problem", ok:true, why:"Everything else depends on knowing exactly what is happening, its scope and what changed."},
     {t:"Establish a theory of probable cause", why:"That’s step 2. You need a clear picture of the problem before you can form a good theory."},
     {t:"Implement the solution", why:"Fixing comes in step 4, after you’ve identified the problem and tested a theory."},
     {t:"Document findings", why:"Documenting is the final step, though it helps to take notes throughout."}
   ]},
   {id:"t1u7-q02", lesson:"t1u7-l1", level:1, q:"What is the difference between a symptom and a root cause?", options:[
     {t:"A symptom is what you notice; the root cause is what is actually wrong", ok:true, why:"“The laptop is slow” is a symptom; “a backup app is using all the disk” could be its root cause. One symptom can have many causes."},
     {t:"They mean the same thing", why:"They’re different. Treating a symptom as the cause leads to fixes that don’t last."},
     {t:"A symptom is a hardware fault; a root cause is a software fault", why:"Either can be hardware or software. The difference is between what you observe and why it happens."},
     {t:"A root cause is always the most recent update", why:"Recent changes are a strong clue, but the cause could be anything: a cable, a setting, heat."}
   ]},
   {id:"t1u7-q03", lesson:"t1u7-l6", level:1, q:"What does “question the obvious” mean in troubleshooting?", options:[
     {t:"Check simple, common causes first, like power and cables", ok:true, why:"Simple causes such as power, cables, mute and airplane mode are common and cheap to check, so professionals rule them out first."},
     {t:"Assume the obvious cause is wrong and look for an unusual one", why:"The opposite: obvious causes are checked first because they’re so often right."},
     {t:"Ask the user to prove they’re telling the truth", why:"It’s about checking basic conditions, not doubting people."},
     {t:"Search online before touching anything", why:"Research is useful, but checking the obvious usually takes seconds and comes first."}
   ]},
   {id:"t1u7-q04", lesson:"t1u7-l6", level:2, q:"Why should you change only one thing at a time when testing a fix?", options:[
     {t:"So you know which change fixed the problem", ok:true, why:"With one change per test, the result tells you exactly what worked, so you can prevent a repeat and undo changes that didn’t help."},
     {t:"Because devices can only accept one setting change per restart", why:"Devices accept many changes. The reason is about learning from each test."},
     {t:"Because it’s faster than changing several things at once", why:"It can feel slower, but it’s more reliable: you end up knowing the cause."},
     {t:"Because the CompTIA method forbids restarting", why:"Restarting is a common and valid test. The point is to test one idea at a time."}
   ]},
   {id:"t1u7-q05", lesson:"t1u7-l6", level:2, q:"In step 5 (“Verify, and prevent”), checking that everything works means:", options:[
     {t:"Checking that the original task and related features work", ok:true, why:"It means more than checking that the error is gone: a fix can solve one symptom while breaking something else. Verifying means doing the real task again and checking related things."},
     {t:"Restarting the device once", why:"A restart might be part of it, but verifying means testing that everything works."},
     {t:"Asking the device maker to approve the fix", why:"Verification is your own check that the system works."},
     {t:"Deleting your notes, since the problem is now solved for good", why:"Notes are kept for step 6 and for next time."}
   ]},
   {id:"t1u7-q06", lesson:"t1u7-l6", level:3, q:"Amara’s headphones crackle on her laptop. She tries them on her phone, and they crackle there too. What does this swap test suggest?", options:[
     {t:"The headphones themselves are the likely cause", ok:true, why:"The problem follows the headphones to a second device, so the laptop is probably fine. Next she can test the headphones’ cable, battery or charge."},
     {t:"The laptop’s settings are the likely cause", why:"If the laptop were the cause, the headphones would sound fine on the phone."},
     {t:"Both the laptop and the phone are broken", why:"Two devices failing in the same way at once is unlikely. The shared part, the headphones, is the simpler explanation."},
     {t:"The test tells her nothing", why:"It points at the headphones, which is very useful: the devices are cleared."}
   ]},
   {id:"t1u7-q07", lesson:"t1u7-l1", level:3, q:"Dmitri’s video calls drop “sometimes”. He can’t make it happen on purpose. What’s the most useful next step?", options:[
     {t:"Note when and where it happens, to find a pattern", ok:true, why:"He should note the time, place and what else is running each time. Intermittent problems usually have a pattern (a room, a time of day, another app). Notes reveal it and turn it into something he can test."},
     {t:"Reinstall the call app immediately", why:"Without knowing the cause, a drastic fix may not help and loses settings."},
     {t:"Ignore it, because intermittent problems can’t be fixed", why:"They can, once a pattern is found."},
     {t:"Change several network settings at once and see if it stops", why:"With an intermittent problem, several changes at once make it even harder to know what helped."}
   ]},
   {id:"t1u7-q08", lesson:"t1u7-l6", level:2, q:"When should you escalate a problem?", options:[
     {t:"When you’re out of theories or lack the skills or access", ok:true, why:"Escalate when you’ve run out of good theories, or the fix needs skills, tools or permissions you don’t have. Escalating with your notes is part of the method, not a failure."},
     {t:"Before checking anything yourself", why:"Checking the obvious first usually solves it, and gives a helper useful information if not."},
     {t:"Only after a factory reset has failed", why:"A reset is drastic and may lose data. Escalate long before that if you’re stuck."},
     {t:"Never: you should always fix it yourself, however long it takes", why:"Some problems need specialist tools, admin rights or physical repairs."}
   ]},
   {id:"t1u7-q09", lesson:"t1u7-l1", level:3, q:"Priya’s printing stopped working on Tuesday. Which piece of information is the most valuable clue to note first?", options:[
     {t:"That a new router was installed on Monday", ok:true, why:"Problems very often follow changes. A new router can put the printer on a different network, which explains “offline”."},
     {t:"That the printer is three years old", why:"Age alone doesn’t explain a sudden stop on Tuesday. A change just before it is a much stronger clue."},
     {t:"That she printed a long document last week", why:"Printing worked after that, so it doesn’t explain Tuesday’s failure."},
     {t:"That printers in general often go wrong", why:"A general opinion doesn’t point to a cause you can test."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"t1u7-q10", lesson:"t1u7-l2", level:1, q:"What is safe mode?", options:[
     {t:"A way to start a device with only essential parts", ok:true, why:"Safe mode loads a minimal set of software. If the problem disappears, something extra that starts with the device, such as an add-on, is the likely cause."},
     {t:"A setting that deletes all apps", why:"Safe mode doesn’t delete apps or files; it just doesn’t start the extras."},
     {t:"An antivirus program", why:"It’s a startup mode, not security software."},
     {t:"A mode that makes the device run faster permanently", why:"It’s a diagnostic tool; many features are missing while in it."}
   ]},
   {id:"t1u7-q11", lesson:"t1u7-l2", level:2, q:"A helper tells Mei: “Open the recovery tools, then Troubleshoot → Advanced options → Startup Settings → Restart, and press 4.” Where does this lead, and when would she use it?", options:[
     {t:"Safe Mode: to test whether something that loads at startup causes a problem", ok:true, why:"Pressing 4 in Startup Settings starts Windows in Safe Mode. If the problem disappears there, an extra that loads at startup is the likely cause."},
     {t:"A factory reset: to erase the PC before selling it", why:"Reset this PC is a different option in the recovery tools. Startup Settings and 4 lead to Safe Mode, which deletes nothing."},
     {t:"Task Manager: to close a frozen app", why:"Task Manager opens with Ctrl + Shift + Esc from the desktop. This route leads to Safe Mode."},
     {t:"Network settings: to reset Wi-Fi passwords", why:"Network reset is in Settings, not in Startup Settings. This route leads to Safe Mode."}
   ]},
   {id:"t1u7-q12", lesson:"t1u7-l2", level:1, q:"Hana starts her Mac in safe mode. After she signs in, she can’t see the words “Safe Boot” anywhere. What does that mean?", options:[
     {t:"Nothing is wrong: “Safe Boot” shows in the menu bar of the login window, before signing in", ok:true, why:"Apple shows “Safe Boot” on the login window. After signing in it isn’t shown, so its absence on the desktop doesn’t mean safe mode failed."},
     {t:"Safe mode failed, so her Mac is broken", why:"Not seeing it after sign-in is normal. It appears on the login window."},
     {t:"Safe mode deleted her files", why:"Safe mode doesn’t delete files; it only loads fewer extras."},
     {t:"She must erase the Mac to use safe mode", why:"Safe mode needs no erasing. It is a way of starting up."}
   ]},
   {id:"t1u7-q13", lesson:"t1u7-l7", level:2, q:"Which of these is the most likely cause of a laptop that’s very slow for several minutes after sign-in, then fine?", options:[
     {t:"Too many apps set to start automatically", ok:true, why:"Many startup apps loading at once make the first minutes slow. Turning off unneeded ones in the Startup settings helps."},
     {t:"A full cloud storage account", why:"A full cloud account stops files uploading; it doesn’t slow the first minutes after sign-in."},
     {t:"A weak Wi-Fi signal", why:"That would make websites slow at any time, not just after sign-in."},
     {t:"A website that is down", why:"A website being down affects that site, not how quickly the laptop becomes usable."}
   ]},
   {id:"t1u7-q14", lesson:"t1u7-l8", level:3, q:"Lucía’s laptop can’t load websites at home. Her phone on the same Wi-Fi works fine. Where should she focus?", options:[
     {t:"On the laptop: Wi-Fi settings, airplane mode, restarting", ok:true, why:"Another device works on the same network, which clears the router, modem and provider. The problem is the laptop: try its Wi-Fi settings, airplane mode, forgetting and rejoining the network, and restarting."},
     {t:"On the provider: call them and report an outage in her area", why:"If there were an outage, her phone wouldn’t work on the same Wi-Fi either."},
     {t:"On the router: replace it", why:"The router is working for her phone, so it isn’t the likely cause."},
     {t:"On the websites: they’re all down", why:"Her phone loads them, so they’re up."}
   ]},
   {id:"t1u7-q15", lesson:"t1u7-l8", level:2, q:"Kenji’s laptop says “Connected, no internet”. His phone on the same Wi-Fi can’t load anything either, but works fine on mobile data. Where is the break most likely?", options:[
     {t:"Past the Wi-Fi link: the router, modem or provider", ok:true, why:"Both devices reach the router (“connected”), and the phone works on another path. So the devices are fine; the home connection to the internet is not."},
     {t:"In both devices’ Wi-Fi parts", why:"Two devices failing in the same way points to something they share, not separate faults."},
     {t:"The Wi-Fi password is wrong", why:"With a wrong password, devices wouldn’t show “connected”."},
     {t:"The devices need factory resetting", why:"Far too drastic. The phone works on mobile data, so the devices are fine."}
   ]},
   {id:"t1u7-q16", lesson:"t1u7-l8", level:2, q:"In Microsoft’s instructions for restarting a modem and router, which is plugged back in first?", options:[
     {t:"The modem, waiting for its lights to settle before plugging in the router", ok:true, why:"The modem connects to the provider, so it must be ready before the router tries to use it."},
     {t:"The router, then the modem", why:"Microsoft says modem first, then router."},
     {t:"Both at exactly the same time", why:"The order matters: modem first, then router after it settles."},
     {t:"It doesn’t matter, and there’s no need to wait", why:"Microsoft says to wait at least 30 seconds unplugged and to plug the modem in first."}
   ]},
   {id:"t1u7-q17", lesson:"t1u7-l2", level:3, q:"Since he installed several new apps last week, Tomás’s Windows PC freezes for a minute after every sign-in. In Safe Mode it doesn’t freeze. Which next step fits the method best?", options:[
     {t:"Turn startup apps off one at a time, testing after each", ok:true, why:"Safe mode pointed to something that loads at startup, and the new apps are the change. Turning them off one at a time finds which one."},
     {t:"Replace the hard drive", why:"A hardware fault would usually still appear in safe mode."},
     {t:"Stay in Safe Mode from now on", why:"Safe mode is for diagnosis; many features don’t work there."},
     {t:"Reset the PC with Remove everything, then set it up again", why:"Drastic and unnecessary when the cause can be narrowed to a startup item."}
   ]},
   {id:"t1u7-q18", lesson:"t1u7-l8", level:2, q:"Why is a network reset described as a last resort?", options:[
     {t:"It removes saved Wi-Fi networks and passwords", ok:true, why:"On Windows it also reinstalls network adapters, so VPN software may need reinstalling. It’s effective but disruptive. Microsoft calls it the last step to try."},
     {t:"It erases all your personal files and photos", why:"It affects network settings, not personal files."},
     {t:"It permanently disables Wi-Fi", why:"Wi-Fi works again after you rejoin networks."},
     {t:"It changes your internet provider and your plan", why:"It only affects settings on your device."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"t1u7-q19", lesson:"t1u7-l3", level:1, q:"What’s the difference between a crash and a freeze?", options:[
     {t:"A crash closes the app; a freeze leaves it stuck on screen", ok:true, why:"With a freeze, the app stays on screen but doesn’t respond, so waiting a minute is worth it in case it recovers. With a crash, the app has already closed by itself."},
     {t:"A crash affects the hardware; a freeze affects the software", why:"Both describe app or system behavior, and both can have hardware or software causes."},
     {t:"They are the same thing", why:"They look different and suggest different first steps."},
     {t:"A freeze always deletes your files", why:"A freeze can lose unsaved work if you force quit, but it doesn’t delete saved files."}
   ]},
   {id:"t1u7-q20", lesson:"t1u7-l3", level:1, q:"An app on Ana’s laptop has shown a spinning wheel for five minutes, and clicks do nothing. She has already waited. What comes next, and what is the cost?", options:[
     {t:"Force quit the app; anything unsaved in it may be lost", ok:true, why:"She has waited, so force quitting is the next step. It loses unsaved work, but many apps offer to recover it when reopened."},
     {t:"Factory reset the laptop; nothing is lost", why:"A factory reset erases everything and is the last resort, not a fix for one frozen app."},
     {t:"Uninstall the app while it is frozen; nothing is lost", why:"Uninstalling is a later step, and can delete data stored only in the app."},
     {t:"Wait another full day; nothing is lost", why:"After a few minutes, more waiting rarely helps. Force quitting is the next step."}
   ]},
   {id:"t1u7-q21", lesson:"t1u7-l3", level:2, q:"On Android, what does Clear storage do that Clear cache doesn’t?", options:[
     {t:"It deletes the app’s data on the phone, including sign-ins", ok:true, why:"Clear cache removes temporary files the app rebuilds. Clear storage resets the app completely on that phone, including its settings."},
     {t:"It uninstalls the app", why:"The app stays installed; its data is wiped."},
     {t:"It frees up space in your cloud account as well as the phone", why:"It affects only the phone’s local copy of the app’s data."},
     {t:"Nothing: they are the same", why:"They’re very different in what you lose."}
   ]},
   {id:"t1u7-q22", lesson:"t1u7-l3", level:2, q:"What does Offload App do on an iPhone?", options:[
     {t:"Removes the app but keeps its documents and data", ok:true, why:"The data returns when you reinstall the app, so it frees space while keeping your data. Delete App removes the data too."},
     {t:"Deletes the app and all its data", why:"That’s Delete App."},
     {t:"Moves the app to iCloud so that it runs from there", why:"Apps don’t run from iCloud. Offloading removes the app itself but keeps its data on the phone."},
     {t:"Resets the iPhone", why:"It affects one app only."}
   ]},
   {id:"t1u7-q23", lesson:"t1u7-l9", level:3, q:"Mei can’t open `photo.heic` on an older Windows laptop. Her friend can open it on an iPhone. What’s the most likely reason?", options:[
     {t:"It’s a format the laptop doesn’t have an app or support for", ok:true, why:"HEIC is a photo format used by Apple devices. Older systems may need an extension, a different app, or a converted copy such as JPEG."},
     {t:"The file is definitely corrupted", why:"It opens on the iPhone, so the file is fine."},
     {t:"She needs to rename it to photo.jpg", why:"Renaming only changes the label. To convert, export or save as JPEG."},
     {t:"Her laptop has malware", why:"An unsupported format is a much simpler explanation."}
   ]},
   {id:"t1u7-q24", lesson:"t1u7-l9", level:3, q:"Kenji’s phone shows “iCloud storage is full”. He deletes several apps from the phone. Why doesn’t the message go away?", options:[
     {t:"The message is about iCloud, not the phone’s own storage", ok:true, why:"Deleting apps frees space on the phone, but the iCloud account is separate. He needs to reduce what’s stored in iCloud or upgrade it."},
     {t:"He needs to restart the phone for apps to be deleted", why:"Deleting apps takes effect immediately. The issue is which storage is full."},
     {t:"Apps are stored in iCloud, so deleting them adds space there", why:"Apps themselves don’t count against iCloud storage in this way; backups, photos and files do."},
     {t:"The phone’s storage is broken", why:"Nothing suggests a fault; it’s a different kind of storage."}
   ]},
   {id:"t1u7-q25", lesson:"t1u7-l9", level:2, q:"A file in Downloads is named `report.pdf.crdownload`. What does that tell you?", options:[
     {t:"The download didn’t finish, so the file won’t open properly", ok:true, why:"Browsers add an ending like `.crdownload` or `.part` while downloading. Download it again."},
     {t:"It’s a special kind of PDF", why:"It’s an incomplete download, not a PDF variant."},
     {t:"It’s definitely malware", why:"It’s a normal temporary name for an unfinished download."},
     {t:"It’s a compressed folder", why:"Compressed folders usually end in `.zip`."}
   ]},
   {id:"t1u7-q26", lesson:"t1u7-l9", level:2, q:"After a train trip with no signal, Mei finds `budget.xlsx` and `budget (Mei’s phone).xlsx` in her cloud folder. Which action keeps all of her work?", options:[
     {t:"Open both, copy the changes into one file, then delete the other", ok:true, why:"This is a sync conflict: both copies hold edits. Combining them into one keeps everything; deleting either one first would lose work."},
     {t:"Delete the phone copy, since it is only a duplicate", why:"The phone copy holds the edits she made on the train. Deleting it loses them."},
     {t:"Buy more cloud storage", why:"A full quota stops uploads; it doesn’t create a named copy. This is a sync conflict."},
     {t:"Run a virus scan, then delete both", why:"Named copies are the usual sign of a sync conflict, not a virus, and deleting both loses all her work."}
   ]},
   {id:"t1u7-q27", lesson:"t1u7-l10", level:3, q:"Fatima’s new router went in yesterday. Today her wireless printer shows “offline” on every laptop. What’s the most likely cause?", options:[
     {t:"The printer is still trying to join the old network", ok:true, why:"Printers remember the network name they joined. After a router change they often need reconnecting to the new Wi-Fi from their own screen or app."},
     {t:"Every laptop’s print queue is stuck at the same time", why:"A stuck queue affects one device. All laptops failing points to the printer’s connection."},
     {t:"The ink has run out", why:"Low ink gives an error or poor prints, not “offline” on every device."},
     {t:"The laptops need new drivers", why:"The change was the router, and every laptop is affected the same way: a network cause is far more likely."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"t1u7-q28", lesson:"t1u7-l4", level:1, q:"What does Bluetooth pairing do?", options:[
     {t:"It lets two devices remember each other and reconnect", ok:true, why:"Each device stores a record of the other, creating a trusted link. If that record breaks, removing it and pairing again usually fixes connection problems."},
     {t:"It charges the accessory", why:"Pairing is about the wireless link, not power."},
     {t:"It installs a new operating system", why:"It just creates a link between two devices."},
     {t:"It permanently locks the accessory to just one other device", why:"Most accessories can be paired with several devices and connect to one at a time."}
   ]},
   {id:"t1u7-q29", lesson:"t1u7-l4", level:3, q:"Ana’s colleagues can see her in a browser call but can’t hear her. The system’s sound settings show the microphone level moving when she speaks. What should she check next?", options:[
     {t:"The site’s mic permission and the mic chosen in the call", ok:true, why:"The system hears her, so the microphone and connection work. The break is higher in the chain: the site’s permission, the app’s chosen mic, or the call’s mute button."},
     {t:"Buy a new microphone", why:"The level moving proves the microphone works."},
     {t:"Update the router’s firmware so the call’s audio gets through", why:"Others can see her video, so the network is working."},
     {t:"Restart the router", why:"The connection is fine; the problem is the audio permission or settings."}
   ]},
   {id:"t1u7-q30", lesson:"t1u7-l4", level:1, q:"On Diego’s Windows laptop, the microphone privacy setting that lets apps use the microphone is turned off. He picks the right headset in his call app. What happens?", options:[
     {t:"The call app still hears only silence", ok:true, why:"The system permission blocks every app from the microphone, whatever device the app chooses. He must turn the permission on."},
     {t:"The call works, because he chose the right headset", why:"Choosing the device happens after the permission. A blocked permission means silence."},
     {t:"Only the camera stops working", why:"The camera has its own permission. This one blocks the microphone."},
     {t:"The headset is unpaired", why:"Privacy settings don’t change Bluetooth pairing."}
   ]},
   {id:"t1u7-q31", lesson:"t1u7-l10", level:2, q:"Why can two USB-C cables behave differently with the same laptop?", options:[
     {t:"USB-C is a shape; cables differ in speed, power and video", ok:true, why:"Cables differ in data speed, power rating and video support. The same plug can carry USB 2.0 data or much faster data, 60 W or 240 W, with or without video. That’s why swapping cables is a key test."},
     {t:"One of them must be fake", why:"Both can be genuine and still support different features."},
     {t:"USB-C cables only work properly when plugged in one way round", why:"USB-C plugs are reversible."},
     {t:"Laptops only accept one cable each", why:"Any compatible cable works; the capabilities depend on the cable."}
   ]},
   {id:"t1u7-q32", lesson:"t1u7-l10", level:2, q:"A monitor connected by HDMI shows “No signal”, but the laptop is running. What should you check first?", options:[
     {t:"The monitor’s input setting and the cable at both ends", ok:true, why:"Check that the monitor is set to the input the cable is plugged into, and that the cable is firmly in at both ends. The wrong input and a loose cable are very common and quick to check."},
     {t:"Reinstall the laptop’s operating system to reset the display", why:"Far too drastic for an unconfirmed display connection problem."},
     {t:"Replace the laptop’s battery", why:"The laptop is running, so power isn’t the issue."},
     {t:"Turn off Bluetooth", why:"Bluetooth doesn’t affect a wired HDMI connection."}
   ]},
   {id:"t1u7-q33", lesson:"t1u7-l4", level:3, q:"Sione forgot his AirPods on his iPad so he could pair them with his laptop. Now they’re also missing from his iPhone. Why?", options:[
     {t:"Forgetting them on one Apple device unpairs them on the others", ok:true, why:"Apple documents this for AirPods: forgetting them on an iPhone or iPad removes them from all devices signed in to the same Apple Account. Most other Bluetooth headphones are paired with each device separately. He can pair them again on the iPhone when he needs them there."},
     {t:"The AirPods are broken", why:"Disappearing from the list is explained by the shared Apple Account, not a fault."},
     {t:"The iPhone needs a factory reset", why:"Pairing again is all that’s needed."},
     {t:"AirPods can only be paired once in their lifetime", why:"They can be paired again and again."}
   ]},
   {id:"t1u7-q34", lesson:"t1u7-l10", level:2, q:"Oluwaseun needs a newer driver for his printer on Windows. Where should he get it?", options:[
     {t:"Windows Update’s optional updates, or the printer maker’s official website", ok:true, why:"These are the safe sources Microsoft names. If Windows Update has nothing, the maker’s site is next."},
     {t:"A “driver updater” app advertised in a pop-up", why:"These are unnecessary and sometimes harmful. Use Windows Update or the maker’s site."},
     {t:"A forum post with a download link from a stranger", why:"Unknown downloads are a common malware route."},
     {t:"Any site that appears first in a search ad", why:"Ads can lead to fake download sites. Type the maker’s address yourself."}
   ]},
   {id:"t1u7-q35", lesson:"t1u7-l10", level:3, q:"Since a driver update yesterday, Oluwaseun’s whole Windows screen flickers, including Task Manager. What does Microsoft’s test suggest?", options:[
     {t:"The display driver; rolling it back is a sensible step", ok:true, why:"If Task Manager flickers too, Microsoft points to the display driver. The timing after an update supports rolling it back in Device Manager."},
     {t:"One app is the cause", why:"If an app were the cause, Task Manager itself wouldn’t flicker."},
     {t:"The monitor is failing and must be replaced with a new one", why:"The change (a driver update) and the test both point to software first."},
     {t:"The Wi-Fi is too slow", why:"Network speed doesn’t make the screen flicker."}
   ]},
   {id:"t1u7-q36", lesson:"t1u7-l10", level:2, q:"Hana’s Android phone charges from her computer, but no files appear on the computer. What’s a likely fix?", options:[
     {t:"Choose File transfer on the phone, or try a data cable", ok:true, why:"Choose File transfer in the phone’s USB notification. Android usually starts in charging mode, and some cables are made for charging only."},
     {t:"Factory reset the phone", why:"Much too drastic for a USB mode setting."},
     {t:"Turn on airplane mode", why:"Airplane mode affects wireless connections, not USB file transfer."},
     {t:"Install a driver updater app on the phone and the computer", why:"Not needed: it’s a USB mode or cable issue."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"t1u7-q37", lesson:"t1u7-l5", level:1, q:"Which search is most effective for an error message?", options:[
     {t:"The exact message in quotes, plus product and version", ok:true, why:"Exact wording matches official articles and other people’s reports of the same problem."},
     {t:"A general description of the problem, like “computer broken”", why:"Too vague to find specific answers."},
     {t:"Your name and email address with the error", why:"Personal details don’t help and shouldn’t be shared in searches or posts."},
     {t:"Only the word “error”", why:"Far too general to be useful."}
   ]},
   {id:"t1u7-q38", lesson:"t1u7-l11", level:2, q:"According to the FTC, what’s true of real security pop-up warnings?", options:[
     {t:"They never ask you to call a phone number", ok:true, why:"The FTC says real security pop-ups and messages will never ask you to call a number. A pop-up that does is a scam."},
     {t:"They always include a support phone number", why:"The opposite is true."},
     {t:"They ask you to pay by gift card", why:"Payment by gift card is a classic scam sign."},
     {t:"They lock your whole screen until you call", why:"That’s how scam browser pages behave."}
   ]},
   {id:"t1u7-q39", lesson:"t1u7-l11", level:3, q:"Lucía gets a call: “We’re from Microsoft. Your computer is sending viruses. Let us connect and fix it for free.” What should she do?", options:[
     {t:"Hang up; Microsoft says it never makes unsolicited support contact", ok:true, why:"Unsolicited support calls are the classic tech-support scam opening. If she’s worried about her computer, she can run her own security scan or contact official support herself."},
     {t:"Let them connect, since it’s free", why:"Remote access lets them install malware, steal data or set up a payment scam."},
     {t:"Give them her email password so they can check her account", why:"Never share passwords. Real support doesn’t ask for them."},
     {t:"Call back the number that called her", why:"That number belongs to the scammers. Use contact details she finds herself."}
   ]},
   {id:"t1u7-q40", lesson:"t1u7-l5", level:2, q:"Which piece of information should never go in a help request?", options:[
     {t:"Your password or a one-time code you were sent", ok:true, why:"Real support staff don’t need them in writing, and anyone asking for a code should be treated as a scammer."},
     {t:"Your device model and system version", why:"These are essential: fixes differ between versions."},
     {t:"The exact error message", why:"This is one of the most useful things to include."},
     {t:"What you’ve already tried", why:"This saves time and helps narrow the cause."}
   ]},
   {id:"t1u7-q41", lesson:"t1u7-l11", level:3, q:"Tomás let a scammer connect to his laptop ten minutes ago. What should he do first?", options:[
     {t:"Disconnect the laptop from the internet", ok:true, why:"Cutting the connection stops the scammer doing anything more. Next: uninstall the remote-access app, scan, and change passwords from another device."},
     {t:"Wait to see whether anything bad happens", why:"Waiting gives the scammer more time."},
     {t:"Call the scammer back to ask them to undo it", why:"That gives them another chance to manipulate him."},
     {t:"Change his passwords on the same laptop while it’s still connected", why:"If they still have access, they may see the new passwords. Disconnect first, and use another device for passwords."}
   ]},
   {id:"t1u7-q42", lesson:"t1u7-l5", level:2, q:"Dmitri called his laptop maker using the number on its official website. The agent asks to connect remotely and says Dmitri can watch and end the session. Is this reasonable?", options:[
     {t:"Yes: he started the contact through an official channel and stays in control", ok:true, why:"That is how safe remote support works. He can still end the session if anything seems wrong."},
     {t:"No: remote access is always a scam", why:"Remote access is a normal support tool. Who started the contact, and through which channel, is what matters."},
     {t:"Yes, and he should also tell the agent his account password", why:"Real support staff don’t need his password. He keeps it to himself."},
     {t:"Only if the agent first asks for payment by gift card", why:"Gift-card payment is a scam sign, not a sign of real support."}
   ]},
   {id:"t1u7-q43", lesson:"t1u7-l11", level:1, q:"Ana’s laptop stopped working 14 months after she bought it. The shop says the maker’s one-year warranty has ended. What should she check?", options:[
     {t:"Her country’s legal rights for faulty goods, through its official consumer organization", ok:true, why:"Many countries give buyers rights that last longer than the maker’s warranty, whatever the warranty says. In the EU, for example, the seller must give at least two years."},
     {t:"Nothing: once the warranty ends, she has no rights", why:"Legal rights often continue after the maker’s warranty ends."},
     {t:"The shop’s 30-day return policy", why:"Fourteen months is far past a return period. Her legal rights for faulty goods are a separate thing."},
     {t:"Whether she can buy an extended warranty now to cover this fault", why:"Extended warranties don’t cover faults that already happened."}
   ]},
   {id:"t1u7-q44", lesson:"t1u7-l11", level:3, q:"Mei wants to factory reset her Windows laptop to fix stubborn problems. Which preparation matters most?", options:[
     {t:"A tested backup, and her BitLocker recovery key if needed", ok:true, why:"She should back up her files and check the backup opens, and have her BitLocker recovery key if the drive is encrypted. A reset can remove files, apps and settings. A tested backup and the recovery key prevent losing data or getting locked out."},
     {t:"Delete her browser history", why:"Not necessary; the important step is protecting her data."},
     {t:"Unplug the laptop so it runs on battery", why:"The opposite: keep it plugged in so the reset isn’t interrupted."},
     {t:"Turn it off and on during the reset so that it goes faster", why:"Microsoft warns that restarting during a reset could make it fail."}
   ]},
   {id:"t1u7-q45", lesson:"t1u7-l5", level:2, q:"Hana finds a forum answer telling her to “turn off your antivirus permanently” to fix an error. What’s the best response?", options:[
     {t:"Don’t follow it; find an official help page instead", ok:true, why:"Advice to weaken security permanently is a red flag. Official help pages for the error give safe steps."},
     {t:"Follow it, since forum answers are always tested by others", why:"Forum answers can be wrong, outdated or unsafe."},
     {t:"Follow it and also disable updates", why:"That would make her device even more vulnerable."},
     {t:"Reinstall the operating system instead", why:"Drastic; she should first find an official, safe fix."}
   ]}
  ]
});

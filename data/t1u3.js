/* Track 1 · Unit 3 · Staying safe: security basics */
ICA.addUnit({
  id:"t1u3", track:"t1", n:3, title:"Staying safe: security basics", icon:"🔐",
  blurb:"How real attacks on ordinary people work, and the small set of habits that stop most of them: strong, separate passwords, a password manager, two-step verification and passkeys, reading web addresses, spotting scams, updates, locks and a plan for when something goes wrong. Twelve short lessons, each with hands-on tasks you do on your own phone.",
  goals:[
    "Explain why ordinary people are targeted and name the main threats in plain words",
    "Make a strong passphrase, use a password manager and check your email address for breaches",
    "Turn on two-step verification, keep a way back in, and explain why passkeys resist fake websites",
    "Find the real domain in a web address and spot the signs of phishing and scams",
    "Keep devices updated, locked and encrypted, and use public Wi-Fi with the right expectations",
    "Check your email for an attacker’s rules and follow a written plan if an account is hacked"
  ],
  read:[
    {book:"ncsc", where:"The whole collection: “Top tips for staying secure online” (six short tips: email password, updates, 2-step verification, password managers, backups, three random words)"},
    {book:"ics", where:"Chapter 14, “Cyber Resources Qualities and Cyber Computing Governance”, Section 14.2 “Cybersecurity Deep Dive”", note:"Written for computer science students. Read “What Is Cybersecurity?”, “Common Cyber Threats” and “Authentication and Passwords”; skip the software-attack details."}
  ],
  lessons:[
  /* ===================== LESSON 1 · How attacks happen ===================== */
  {id:"t1u3-l1", title:"How attacks happen", minutes:65,
   hook:{q:"Films show hackers typing fast to break secret codes. In real life, how do attackers usually get into someone’s email account?", options:["They break its secret code in seconds","They sign in with a password that was leaked, reused or guessed","They break into the email company’s building","They hack the person’s Wi-Fi first"], answer:1, reveal:"Usually they just **sign in**. Many problems start with a password that leaked from another website, was used in several places, or was easy to guess. This lesson follows one realistic attack step by step and shows where a few simple habits would have stopped it."},
   goals:[
     "Explain what attackers want from ordinary people",
     "Follow one realistic attack from a data breach to scam messages, and say where it could have been stopped",
     "List the five habits that stop most attacks",
     "Make a private list of your most important accounts"
   ],
   learn:[
    {h:"Why would anyone target me?", body:[
      {lead:"Most people imagine a hacker choosing them personally. Usually nobody chose you at all. You were one address in a list of millions."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. If you type on a phone, allow extra time: typing on a phone takes 15 to 35% longer than most people think. Everything **works on a phone**.",
      "Picture a burglar who walks down a street and tries every door handle. He doesn’t care whose house it is. He is looking for the one door that isn’t locked. Most online attacks work the same way. Computer programs send millions of scam messages, try millions of stolen passwords and check millions of devices for old software. The attacker only needs a small share of them to work.",
      "[[cybersecurity|Cybersecurity]] means protecting devices, accounts and information from that kind of harm. A [[threat]] is anything that could cause the harm: a scam text, a harmful program, a stolen list of passwords.",
      "What does an attacker get from an ordinary person? More than you might think:",
      {table:[
        ["What they want","Example","Why it matters to you"],
        ["Money","A fake “delivery fee” page takes Amara’s card number.","Direct loss, and time spent with the bank."],
        ["Your accounts","Someone signs in to Kenji’s email.","Email can reset the passwords of almost every other account he has."],
        ["Your data","Copies of Lucía’s ID documents in her online storage.","Used to open loans or accounts in her name."],
        ["Your contacts’ trust","Sione’s hacked chat account asks his aunt for money.","People trust messages from you, so your account becomes a scam tool."],
        ["Your device","A harmful program uses Mei’s laptop to attack others.","A slower device, and you become part of someone else’s crime."]
      ]},
      {key:"You aren’t targeted because you are important. You are targeted because attacks are cheap, automatic and only need a few people to fall for them. A few good habits put you out of reach of most of them."}
    ]},
    {h:"How one attack unfolds", body:[
      "Here is a realistic attack, step by step. Nothing in it needs a genius. Each step uses a small, ordinary weakness. Two words first:",
      {list:[
        "A [[data-breach|data breach]] is when information stored by a company, such as its list of customers’ email addresses and passwords, is stolen.",
        "[[credential-stuffing|Credential stuffing]] is when a program takes email and password pairs from a breach and tries them on many other websites. It only works where someone used the same password in more than one place."
      ]},
      {ex:"1. Years ago, Tomás joined a hobby forum. He used the same password as for his email.\n2. The forum has a data breach. Its list of email addresses and passwords is sold online.\n3. A program tries Tomás’s email address and that old password on dozens of popular services. This is credential stuffing.\n4. It works on his email, because the password is the same and there is no second check.\n5. The attacker adds a hidden rule in his email settings that sends copies of his mail to them. Then they use “Forgot password?” to take over his shopping account.\n6. Finally, they message his contacts from his account and ask for urgent help with money.", label:"Worked example: one reused password, five problems"},
      {fig:'<svg viewBox="0 0 340 372"><defs><marker id="t1u3-l1-mk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="20" y="8" width="190" height="40" rx="8" stroke-width="2"/><text x="115" y="33" text-anchor="middle">1–2 Forum breached</text><path class="d-ink" d="M115,49 L115,69" stroke-width="2" marker-end="url(#t1u3-l1-mk)"/><rect class="d-panel" x="20" y="72" width="190" height="40" rx="8" stroke-width="2"/><text x="115" y="97" text-anchor="middle">3 Password tried</text><path class="d-ink" d="M115,113 L115,133" stroke-width="2" marker-end="url(#t1u3-l1-mk)"/><rect class="d-rose" x="20" y="136" width="190" height="40" rx="8" stroke-width="2"/><text x="115" y="161" text-anchor="middle">4 Email opened</text><path class="d-ink" d="M115,177 L115,197" stroke-width="2" marker-end="url(#t1u3-l1-mk)"/><rect class="d-rose" x="20" y="200" width="190" height="40" rx="8" stroke-width="2"/><text x="115" y="225" text-anchor="middle">5 Hidden rule, resets</text><path class="d-ink" d="M115,241 L115,261" stroke-width="2" marker-end="url(#t1u3-l1-mk)"/><rect class="d-rose" x="20" y="264" width="190" height="40" rx="8" stroke-width="2"/><text x="115" y="289" text-anchor="middle">6 Scam to contacts</text><text class="s" x="222" y="90">stopped by a</text><text class="s" x="222" y="106">unique password</text><text class="s" x="222" y="154">stopped by a</text><text class="s" x="222" y="170">second check</text><text class="s" x="222" y="218">found by checking</text><text class="s" x="222" y="234">email settings</text><text class="s" x="222" y="282">stopped by calling</text><text class="s" x="222" y="298">to check</text><text class="s" x="170" y="334" text-anchor="middle">Each habit breaks the chain at one step.</text><text class="s" x="170" y="354" text-anchor="middle">Any one of them helps.</text></svg>', alt:"Six steps in a column: forum breached, password tried, email opened, hidden rule and password resets, scam messages to contacts. Beside the steps: a unique password stops step 3, a second check stops step 4, checking email settings finds step 5, and calling to check stops step 6.", cap:"One reused password leads to five problems. Each habit breaks the chain at a different step."},
      "Look at where the chain could have been broken:",
      {list:[
        "A **separate password** for the forum would have made step 3 fail.",
        "**Two-step verification** on the email would have stopped step 4 even with the right password. This means a second check after the password, such as a code on your phone. Lesson 5 teaches it.",
        "Checking his email settings for rules he didn’t make would have found step 5 early. Lesson 12 shows where to look.",
        "Contacts who **check by calling him** before they send money stop step 6."
      ]},
      {warn:"Your email account opens most of your other accounts, because “Forgot password?” links are sent there. The UK National Cyber Security Centre (NCSC) puts “use a strong and separate password for your email” first in its top tips for this reason."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "On paper or in a private note, list your most important accounts. Write **names only, never passwords**. Use four groups, in this order:",
      {ol:[
        "**Email:** your main email account or accounts. They can reset most others.",
        "**Money:** banking, payment apps, and shops that keep your card.",
        "**Trust:** chat apps and social media, because people trust messages from you there.",
        "**Things you can’t replace:** online photo storage, work or school accounts."
      ]},
      "Expected: most people end up with 8 to 15 accounts. If your email is not at the top, move it there. You will use this list in every lesson of this unit."
    ]},
    {h:"The habits that stop most attacks", body:[
      "Government security agencies publish basic advice for the public, and it is very similar from country to country. In the United States, CISA (the Cybersecurity and Infrastructure Security Agency) runs a campaign called **Secure Our World** with four steps. Use strong passwords and a password manager (an app that remembers them for you). Turn on multifactor authentication (another name for two-step verification). Recognize and report phishing (fake messages that try to trick you; Lesson 2 explains). Update software. Notice what is **not** on the list: changing every password on a schedule, or avoiding public Wi-Fi completely (Lessons 3 and 11 explain why). The UK NCSC’s **Top tips for staying secure online** cover the same ground and add backups and “three random words” for passwords.",
      {table:[
        ["Habit","What it blocks","Lessons"],
        ["A strong, separate password for every account, kept in a password manager","Guessing, and stolen passwords tried on other sites","3 and 4"],
        ["Two-step verification, or passkeys","Stolen and tricked-out passwords","5 and 6"],
        ["A pause to check messages before you click, sign in or pay","Fake messages and scams","7 and 8"],
        ["Installing updates and locking your devices","Harmful programs that use old flaws; lost phones","9 and 10"],
        ["Backups","Lost files, broken or stolen devices","Unit 2"]
      ]},
      "None of these needs technical skill. They are closer to locking your door and checking who is ringing before you open it. The rest of this unit teaches each one, so that you know *why* it works and can adapt when something new appears.",
      {key:"Separate passwords, two-step verification, a pause before acting on messages, updates and backups. Do those five things and you have closed the doors most attacks try."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Go back to your account list. Beside each account, write two marks:",
      {list:[
        "**Same password as another account?** Yes, No or Not sure.",
        "**Second check on?** Yes, No or Not sure. (If a code or a phone prompt is needed when you sign in on a new device, it is on.)"
      ]},
      "Count the accounts with “Yes” or “Not sure” in the first column. Expected: for most people starting this unit, it is at least half. That is normal. Lessons 3 to 6 fix these, one account at a time, starting with email."
    ]},
    {h:"Look at your main account’s security page", body:[
      "Big account providers have a **security page** that shows how you sign in, which devices are signed in, and the phone number and email used to get you back in. Looking at it is a quick health check.",
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Open the security page of your main email account. Use the provider’s own app or type its address yourself:",
      {list:[
        "**Google (Gmail):** open **myaccount.google.com** and tap **Security & sign-in** (older screens say **Security**).",
        "**Microsoft (Outlook, Hotmail):** open **account.microsoft.com** and tap **Security**.",
        "**Apple Account (iCloud Mail):** on iPhone, **Settings → [your name] → Sign-In & Security**.",
        "**Others:** look for **Security**, **Login & security** or **Privacy & security** in the account settings."
      ]},
      "Write down three things: whether two-step verification is on, the recovery phone number shown (only the last digits are shown), and how many devices are listed as signed in.",
      "Expected: you see a sign-in section, a recovery phone or email, and a list of your devices. If you see a device you don’t recognize, or a phone number that isn’t yours, note it. Don’t change anything yet: Lessons 5 and 12 show what to do."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“I have nothing worth stealing.”** You have an email account that resets other accounts, contacts who trust you, and a payment card. That is plenty.",
        "**“Hackers break codes like in films.”** Most real attacks reuse leaked passwords, trick people, or use software that wasn’t updated.",
        "**“Smart people don’t fall for scams.”** Scams work by creating pressure at a busy moment. Anyone can be caught. A habit of pausing works better than trusting yourself to always notice.",
        "**“Security means being afraid of everything.”** It means a few good habits, so you can use the internet calmly."
      ]},
      {tip:"If you ever do fall for something, act quickly and don’t be embarrassed. Fast action limits the damage, and reporting it helps protect other people. Lesson 12 gives you a step-by-step plan."}
    ]}
   ],
   try:[
    {id:"t1u3-l1-x1", after:0, type:"mcq", q:"Ana says: “Nobody would bother hacking me. I’m not rich or famous.” What is the best reply?", options:[
      {t:"Most attacks are automatic, so being ordinary doesn’t make you safe.", ok:true, why:"Right. Most attacks are aimed at huge numbers of people at once. Programs try millions of people, stolen passwords and devices. They don’t need to know or care who you are."},
      {t:"She’s right: attackers only spend their time on rich or famous people.", why:"Attacks on chosen people exist, but most attacks are mass attacks. Thinking you aren’t worth attacking is the gap they use."},
      {t:"She’s safe as long as she has antivirus installed.", why:"Antivirus finds harmful programs, but it can’t stop a fake message or someone signing in with a stolen password."},
      {t:"She’s safe as long as she never shares her password on social media.", why:"Passwords mostly leak through data breaches and fake sign-in pages, not because people post them."}
    ]},
    {id:"t1u3-l1-x4", after:1, type:"order", q:"Put this attack in the order it happens.", items:[
      {t:"A forum Oluwaseun used years ago is breached and its password list leaks.", why:"Everything starts with a data breach at a site that isn’t his main account."},
      {t:"A program tries his email address and that leaked password on many popular sites.", why:"Next comes credential stuffing: automatic tries of leaked pairs on other sites."},
      {t:"It works on his email account, because he reused the password and had no second check.", why:"Reuse plus no two-step verification is what lets the stuffing succeed."},
      {t:"The attacker uses “Forgot password?” to take over his other accounts.", why:"With control of the email, password-reset links can be used to open other accounts."},
      {t:"His contacts get messages from “him” asking for urgent money.", why:"The last stage uses the trust people have in him."}
    ]},
    {id:"t1u3-l1-x5", after:2, type:"mcq", q:"Which of these habits appear in CISA’s and the UK NCSC’s basic advice for the public? Choose all that apply.", options:[
      {t:"Use strong passwords, with a password manager to help", ok:true, why:"Both agencies recommend strong, separate passwords and suggest a password manager."},
      {t:"Turn on two-step verification (multifactor authentication)", ok:true, why:"Both list it: CISA as “Turn on MFA”, the NCSC as “Turn on 2-step verification (2SV)”."},
      {t:"Install software updates promptly", ok:true, why:"Both agencies list updates, because they fix security flaws."},
      {t:"Change all your passwords every 30 days", why:"Neither recommends routine forced changes. Change a password when there is a reason, such as a breach. Lesson 3 explains why."},
      {t:"Avoid the internet on public Wi-Fi completely", why:"This isn’t part of their basic advice. Most connections are scrambled today; Lesson 11 explains what public Wi-Fi does and doesn’t risk."}
    ]},
    {id:"t1u3-l1-x7", after:3, type:"explain", q:"A neighbor says: “Hackers won’t bother with me. I’m nobody important.” Explain why that is mistaken, and why the truth is partly good news.", hint:"Think of the burglar trying every door handle on the street.", model:"Most attacks aren’t aimed at anyone in particular. Programs send millions of scam messages, try millions of leaked passwords and check millions of devices. The attacker only needs a few to work, like a burglar trying every door handle. An ordinary person still has things worth taking: money, and accounts such as email, which can reset almost every other account. Attackers look for the unlocked doors. A few good habits put you out of reach of most attacks: separate passwords, two-step verification, pausing before you act on messages, updates and backups.", points:["Says attacks are automatic and sent to huge numbers of people", "Names something an ordinary person has that is worth stealing", "Says a few basic habits stop most attacks"]}
   ],
   apply:{intro:"Finish your picture of where you stand. You don’t need to fix anything yet; later lessons cover the fixes.", tasks:[
     {t:"Complete your account list (works on a phone, about 10 minutes)", how:["Add any accounts you forgot in Your turn 1: an old shopping site, a streaming service, a school or work account.","Keep email at the top, then money, trust and things you can’t replace.","Do **not** write passwords on this list. It is a list of names only. Keep it somewhere private."], write:"Your account names in the four groups (no passwords)"},
     {t:"Run your main account’s security checkup (works on a phone, about 10 minutes)", how:["Google accounts: on **myaccount.google.com → Security & sign-in** (older screens: **Security**), tap **Security Checkup** and follow it.","Microsoft accounts: on **account.microsoft.com → Security**, read each section.","Apple Account: **Settings → [your name] → Sign-In & Security** on iPhone; on a Mac, **System Settings → [your name] → Sign-In & Security**.","Note anything that looks wrong, such as a device you don’t know or a recovery phone number that isn’t yours."], write:"What the checkup found"},
     {t:"Check your devices too (works on a phone, about 5 minutes)", how:["For your phone and any computer, note: Are updates automatic? Is there a screen lock? To look on a phone: iPhone, **Settings → General → Software Update**; Android, search Settings for **Software update**. If the phone asks for a PIN, pattern, face or fingerprint when you wake it, it has a screen lock. Not sure? Write “Not sure”: Lessons 9 and 10 show where to check.","Note whether your important photos and files have a backup (Unit 2)."]}
   ], proof:"A private list of your key accounts (no passwords), with a note beside each of what is already protected and what isn’t. You will fix the gaps in Lessons 3 to 12."},
   read:[
     {book:"ncsc", where:"“Top tips for staying secure online” (collection overview)"},
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”: “What Is Cybersecurity?” and “Why Is Cybersecurity Important?”"}
   ]
  },
  /* ===================== LESSON 2 · The main threats ===================== */
  {id:"t1u3-l6", title:"The main threats and what they damage", minutes:60,
   hook:{q:"Your family photos suddenly have strange names and won’t open, and a note asks for money. Which word describes this?", options:["Phishing","Ransomware","A data breach","Spam"], answer:1, reveal:"**Ransomware**: a harmful program that locks your files and asks for payment. Security news is full of words like this, but almost all of it fits into a short list. This lesson gives you that list in plain words, and three simple words that describe what an attack damages."},
   goals:[
     "Name the main threats in plain words: phishing, malware, ransomware, scams and social engineering",
     "Explain how they combine into one chain",
     "Use confidentiality, integrity and availability to describe what an attack damages",
     "Check that your phone has a backup"
   ],
   learn:[
    {h:"The main threats, in plain words", body:[
      {lead:"Security news uses many special words. Almost all of them fit into a short list."},
      "**Time for this lesson:** about 15 minutes of reading and about 45 minutes of practice: three Your turn tasks, the Try questions and the check questions. Typing on a phone takes 15 to 35% longer than most people think, so allow for it. Everything **works on a phone**.",
      "Each word below has a pop-up definition. Tap it to see it again later.",
      {table:[
        ["Threat","Plain meaning","Everyday example"],
        ["[[phishing|Phishing]]","A fake message that tricks you into clicking, signing in or paying.","An email “from your bank” links to a copy of its sign-in page."],
        ["[[malware|Malware]]","Any harmful software. A [[virus]] is one kind.","A “free” copy of a paid app that also steals saved passwords."],
        ["[[ransomware|Ransomware]]","Malware that locks your files and asks for payment.","Family photos renamed and unreadable, with a payment note."],
        ["[[scam|Scam]]","Any trick that uses lies to take money or information.","A fake online shop, a fake prize, a fake job that asks for a fee."],
        ["[[social-engineering|Social engineering]]","Tricking people instead of breaking technology.","A caller pretends to be from “IT support” and asks for a code."]
      ]},
      "You met two more words in Lesson 1: a **data breach** (a company’s stored data is stolen) and **credential stuffing** (stolen passwords tried on other sites).",
      "These threats overlap. A phishing email might carry malware. A data breach gives attackers the passwords they use for credential stuffing. A scam usually uses social engineering. Real attacks are usually a chain, not one event.",
      {tip:"[[antivirus|Antivirus]] is software that finds and removes malware. Windows, Macs and Android phones have it built in (Lesson 9). It can’t stop phishing or scams, because those target you, not the device."}
    ]},
    {h:"Find one in your own inbox", body:[
      "Email apps move most fake and unwanted messages to a separate folder automatically. In Gmail it is called **Spam**; in Outlook and Apple Mail it is **Junk**. It is a safe place to see real examples, as long as you only read.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open your email app’s **Spam** or **Junk** folder. In the Gmail app, tap **☰** (the menu at the top left), then **Spam**. Open one message, but **don’t tap any link or attachment** in it. Write two things:",
      {list:[
        "Which threat from the table it is (most will be phishing or a scam).",
        "What it wants you to do: click, sign in, pay, reply or call."
      ]},
      "Expected: most messages there want you to click a link or pay. If your folder is empty, that is good news; use the examples in the table instead. Close the message without replying."
    ]},
    {h:"Confidentiality, integrity, availability", body:[
      "Professionals describe what an attack damages with three words, often called the [[cia-triad|CIA triad]] (nothing to do with any intelligence agency). They give you a quick way to think about any security problem.",
      {list:[
        "**Confidentiality** means only the right people can *see* the information. A stranger reading your private messages breaks confidentiality.",
        "**Integrity** means the information is *correct and unchanged*. Someone editing the bank details on an invoice before you pay it breaks integrity.",
        "**Availability** means you can *use* the information when you need it. Ransomware locking your photos breaks availability."
      ]},
      {fig:'<svg viewBox="0 0 340 386"><text x="170" y="20" text-anchor="middle">Confidentiality</text><text class="s" x="170" y="38" text-anchor="middle">only the right people can see it</text><text class="s" x="170" y="56" text-anchor="middle">broken by: someone reads your email</text><path class="d-ink" d="M170,98 L255,250 L85,250 Z" fill="none" stroke-width="2"/><circle class="d-rose" cx="170" cy="98" r="28" stroke-width="2"/><text x="170" y="103" text-anchor="middle">C</text><circle class="d-lup" cx="85" cy="250" r="28" stroke-width="2"/><text x="85" y="255" text-anchor="middle">I</text><circle class="d-sage" cx="255" cy="250" r="28" stroke-width="2"/><text x="255" y="255" text-anchor="middle">A</text><text x="170" y="196" text-anchor="middle">your</text><text x="170" y="214" text-anchor="middle">information</text><text x="85" y="300" text-anchor="middle">Integrity</text><text class="s" x="85" y="318" text-anchor="middle">it’s correct and</text><text class="s" x="85" y="334" text-anchor="middle">unchanged</text><text class="s" x="85" y="356" text-anchor="middle">broken by: invoice</text><text class="s" x="85" y="372" text-anchor="middle">details altered</text><text x="255" y="300" text-anchor="middle">Availability</text><text class="s" x="255" y="318" text-anchor="middle">you can use it</text><text class="s" x="255" y="334" text-anchor="middle">when needed</text><text class="s" x="255" y="356" text-anchor="middle">broken by:</text><text class="s" x="255" y="372" text-anchor="middle">ransomware</text></svg>', alt:"A triangle with Confidentiality at the top, Integrity at the bottom left and Availability at the bottom right. Each has an example of how it is broken.", cap:"The three things security protects. Most attacks damage at least one."},
      "Different defenses protect different corners. [[encryption|Encryption]], which scrambles information so only someone with the right key can read it, mostly protects confidentiality. Backups protect availability (see {{backup}}). Checking a change of bank details by phoning a number you already know protects integrity. Asking “which corner is at risk?” helps you pick the right defense.",
      {h:"Your turn 2 · on paper or in a notes app · about 6 minutes"},
      "Write one example from your own life for each corner: something that would break confidentiality, something that would break integrity, and something that would break availability. Then compare with the examples in the next section."
    ]},
    {h:"Check your examples, then check your backup", body:[
      {table:[
        ["Corner","Example answers"],
        ["Confidentiality","Someone reads my chats; a shop leaks my address; a colleague sees my bank app over my shoulder."],
        ["Integrity","Someone changes the amount on a shared bill; a fake invoice has different bank details; a club’s shared list is edited wrongly."],
        ["Availability","My phone is stolen with the only copy of my photos; ransomware locks my files; my account is taken over and I can’t sign in."]
      ]},
      "Your answers don’t have to match. Check that each one fits its meaning: **seen** by the wrong people, **changed** so it is wrong, or **can’t be used**.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Availability is the corner most people can protect today, with a backup. Check that your phone has one:",
      {list:[
        "**iPhone:** **Settings → [your name] → iCloud → iCloud Backup**.",
        "**Android:** **Settings → Google → All services → Backup**, or **Settings → System → Backup** (on Samsung phones: **Settings → Accounts and backup**). Names vary by phone maker and Android version; if you can’t find it, search Settings for **Backup**."
      ]},
      "Expected: the screen shows that backup is on and the date and time of the last backup. If it says off, or the date is weeks old, write that down. Unit 2 shows how to fix it."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Macs and phones don’t get viruses.”** Every popular system has malware written for it. Phishing works on any device, because it targets you, not the machine.",
        "**“My antivirus protects me from everything.”** Antivirus blocks a lot of malware, but it can’t stop you typing your password into a fake page or sending money to a scammer.",
        "**“A breach is my fault.”** A data breach happens at the company. What you control is whether the stolen password also opens your other accounts.",
        "**“Security is only about secrets.”** Confidentiality is one corner. A changed invoice (integrity) or locked photos (availability) can hurt just as much."
      ]}
    ]}
   ],
   try:[
    {id:"t1u3-l1-x2", after:0, type:"match", q:"Match each situation to the threat it shows.", pairs:[
      ["A text says your parcel is held and links to a page asking for a small fee and your card details.","Phishing","A fake message that tricks you into entering information or paying is phishing."],
      ["Your files suddenly have strange names and a note demands payment to unlock them.","Ransomware","Locking files and asking for payment is ransomware, a kind of malware."],
      ["A shop you used years ago announces that criminals copied its customer list.","Data breach","Stolen data held by an organization is a data breach. You didn’t do anything wrong, but your details are now out there."],
      ["Someone signs in to your account using a password that leaked from a different website.","Credential stuffing","Trying leaked email and password pairs on other sites is credential stuffing. It only works because the password was reused."],
      ["A caller says they’re from your internet provider’s “security team” and asks you to read out a code you just received.","Social engineering","Tricking a person, using authority and urgency, is social engineering. That code is probably the key to your account."]
    ]},
    {id:"t1u3-l1-x6", after:0, type:"mcq", q:"Dmitri uses a Mac and says he doesn’t need to worry about security because “Macs don’t get viruses.” What is the main flaw in that thinking?", options:[
      {t:"Phishing and scams target the person, not the device.", ok:true, why:"Right. They work on any computer or phone. Even a device with no malware can’t stop him typing his password into a fake page or paying a scammer. (Malware for Macs also exists.)"},
      {t:"Macs get more viruses than any other computer.", why:"There is no basis for that claim. The point is that many attacks don’t need malware at all."},
      {t:"Macs have no built-in malware protection.", why:"They do. The flaw is thinking malware is the only threat."},
      {t:"Mac viruses are the only threat he needs to think about.", why:"Phishing, scams, data breaches and reused passwords affect Mac users as much as anyone."}
    ]},
    {id:"t1u3-l1-x3", after:2, type:"sort", q:"Which corner of the CIA triad does each problem damage most directly?", buckets:["Confidentiality (seen by the wrong people)","Integrity (changed or wrong)","Availability (can’t use it)"], items:[
      {t:"A stranger reads Priya’s private messages after guessing her password.", b:0, why:"Information was seen by someone who shouldn’t see it: confidentiality."},
      {t:"An email changes the bank account number on a supplier’s invoice before Fatima pays it.", b:1, why:"The information was changed, so it is no longer correct: integrity."},
      {t:"Ransomware makes a community group’s member list unreadable.", b:2, why:"The group can’t use its own data: availability. (Some ransomware also steals data, which would add confidentiality.)"},
      {t:"A photo-sharing site leaks users’ private albums.", b:0, why:"Private photos were shown to the wrong people: confidentiality."},
      {t:"Someone edits a shared recipe so the oven temperature is far too high.", b:1, why:"The content was changed without permission and is now wrong: integrity."},
      {t:"A stolen laptop held the only copy of Hana’s family history project.", b:2, why:"Hana can no longer use her work: availability. Backups are the defense here."}
    ]}
   ],
   apply:{intro:"Use the three words on your own accounts.", tasks:[
     {t:"Find the corner at risk for your top three accounts (works on a phone, about 10 minutes)", how:["Take the first three accounts on your list from Lesson 1.","For each, write which corner would hurt most if it were attacked. For example: email, confidentiality and availability; online photos, availability.","Write one defense you already have for each, such as a backup or a separate password."], write:"Three accounts, the corner at risk and one defense each"}
   ], proof:"You can name the main threats in plain words, sort a problem into confidentiality, integrity or availability, and you know whether your phone is backed up."},
   read:[
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Common Cyber Threats”"},
     {book:"ncsc", where:"“Back up your data” (in the Top tips collection)"}
   ]
  },
  /* ===================== LESSON 3 · Passwords and passphrases ===================== */
  {id:"t1u3-l2", title:"Strong passwords and passphrases", minutes:75,
   hook:{q:"Which of these password tricks do attackers’ guessing programs already try automatically?", options:["Swapping letters for symbols, like `P@ssw0rd`","Adding a year to a word, like `Summer2025`","Song lyrics and famous film quotes","All of these"], answer:3, reveal:"**All of these.** Guessing programs are built around the patterns people like, so “clever” changes barely slow them down. What works is length, real randomness, and a different password for every account. In this lesson you make a passphrase and use a few lines of real code to see why it is strong."},
   goals:[
     "Explain the four ways passwords are stolen and what defends against each",
     "Explain what makes a password strong, using current official guidance",
     "Make a passphrase from random words, and choose how many words to use",
     "Use the Python Lab as a calculator to count guesses"
   ],
   learn:[
    {h:"How passwords get stolen", body:[
      {lead:"To choose a good password, it helps to know how attackers get them. It is rarely by sitting and guessing."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice: three Your turn tasks in the Python Lab, the Try questions and the check questions. Typing code on a phone takes 15 to 35% longer than most people think, so the times include that. Everything **works on a phone**.",
      "A [[password]] is a secret you share with a service so it can tell you apart from everyone else. Attackers get passwords in four main ways:",
      {table:[
        ["Method","What happens","What defends you"],
        ["Guessing common passwords","Programs try the most popular passwords (like `123456` or `password1`) on many accounts.","Anything not on a list of common passwords."],
        ["Cracking a stolen password file","After a [[data-breach|breach]], attackers test guesses against the stolen passwords on their own computers. Companies store passwords in a scrambled form, so attackers must guess and check.","Length and real randomness."],
        ["Credential stuffing","Passwords that leaked from one site are tried on other sites.","A **different** password for every account."],
        ["Phishing","You are tricked into typing your password into a fake page.","A password manager, two-step verification and passkeys (Lessons 4 to 6)."]
      ]},
      "There is a big difference between the first two rows. A sign-in page lets an attacker try only a few passwords before it slows them down or locks the account. A stolen file has no such limit: the attacker’s computer can test billions of guesses. That is why a password that is safe from a sign-in page may still fall from a stolen file.",
      "Look at the last two rows too. A password can be long and still fail. If you reuse it, or type it into a fake page, its length doesn’t help.",
      {key:"A strong password is long, unpredictable and used in exactly one place."}
    ]},
    {h:"What makes a password strong", body:[
      "Strength means one thing: how hard the password is to guess, for a person or for a program trying billions of options. Two things matter most:",
      {list:[
        "**Length.** Each extra character multiplies the number of possibilities an attacker must try.",
        "**Unpredictability.** A password built from patterns people like is on attackers’ lists, however long it looks. Examples are a name plus a year, a keyboard row, or a word with `@` instead of `a`."
      ]},
      {table:[
        ["Password","Strong?","Why"],
        ["`Summer2025!`","No","A season, a year and an exclamation mark: one of the most common patterns."],
        ["`P@ssw0rd123`","No","Swapping letters for look-alike symbols is a trick guessing programs try automatically."],
        ["`Xq7#t`","No","Random, but only five characters, so there are too few possibilities."],
        ["`Lucia1987Buenos`","No","Name, birth year and city can often be found online."],
        ["`kettle orbit maple lantern`","Yes","Four randomly chosen words: long, easy to type, and not a phrase anyone would predict."],
        ["`8vR!q2Lm#Wz9tE4p`","Yes","Long and random. Hard to remember, so best made and stored by a password manager."]
      ]},
      {warn:"Never use a famous quote, song lyric, or a line from a book or film. Attackers put those in their guess lists. The words must be chosen by chance, not because they mean something to you."},
      "For years, websites forced people to use capitals, numbers and symbols, and to change passwords every few months. Research showed these rules backfired: people made predictable changes (`Password1!` became `Password2!`). The main US standard for sign-in systems, **NIST SP 800-63B** from the National Institute of Standards and Technology, now tells services the opposite. Its 2025 version says:",
      {list:[
        "A password that is the only way to sign in should have at least **15 characters**; at least **8** when there is also a second check.",
        "Services should allow at least **64 characters**, so long passphrases fit.",
        "Services must **not** demand mixtures such as “one capital, one number, one symbol”, and must **not** force changes on a schedule. They must force a change if the password may have leaked.",
        "Services should reject common passwords and passwords already known from breaches, must let you use a password manager, and should let you paste.",
        "Services must **not** store password hints or ask security questions such as “What was the name of your first pet?” The answers are often easy to guess or find online."
      ]},
      "That guidance is written for the companies that run sign-in pages. For you, it means: **long beats complicated, and you only change a password when there is a reason**. The UK NCSC gives matching advice for the public: make passwords from **three random words**.",
      {tip:"If a site still demands a capital, a number and a symbol, add them in a simple way: `Kettle orbit maple 7!`. The words do the real work."}
    ]},
    {h:"Passphrases and why each word helps", body:[
      "A [[passphrase]] is a password made of several words. Random words are much easier to remember than random characters, and they are long. Three short words are usually already over 15 characters: `kettle orbit maple` has 18, counting the spaces.",
      "The words must be picked by chance, not by you. There are two good ways:",
      {list:[
        "**A generator.** Separate password managers such as Bitwarden and 1Password have a passphrase option. The managers built into phones make random-character passwords instead (Lesson 4).",
        "**Dice and a word list.** The Electronic Frontier Foundation (EFF), a digital-rights group, publishes a free list of **7,776** words. You roll five dice and read the numbers in order, such as 4-3-1-6-2. Each five-number result points to one word on the list. Repeat for each word."
      ]},
      "How many words? Use **three or more** for everyday accounts. Use **four or five** for the few passwords that guard everything else: your password manager and your main email. Here is why each word helps so much:",
      {ex:"A generator picks each word from a list of 7,776 words.\nOne word: 7,776 possibilities.\nTwo words: 7,776 × 7,776 = 60,466,176.\nThree words: × 7,776 again = 470,184,984,576 (about 470 billion).\nFour words: × 7,776 again = 3,656,158,440,062,976 (about 3.7 million billion).\nEvery extra word multiplies the attacker’s work by 7,776.", label:"Worked example: why each word helps"},
      "These numbers only hold if the words are chosen at random. If you pick “my dog loves walks”, a program that tries common phrases will find it far sooner.",
      {h:"How to use the Python Lab"},
      "Long numbers like these are easy to get wrong by hand. You can let a computer do them. The **Python Lab** runs real Python, a programming language, inside this app, so it works on a phone. **Try in Python Lab** above a code sample opens the Lab’s **Scratchpad**, a blank page for trying any code, with that code already in it. Nothing there is checked or marked:",
      {ol:[
        "Tap **Try in Python Lab** above a code sample. The code is already in the editor. You can change it or add lines.",
        "To type, use your keyboard. Above it, the Lab shows keys for symbols such as `( ) \" = * /`. **Clear** empties the editor.",
        "Press **▶ Run**. The result appears under **Output**, and the page scrolls down to it.",
        "Tap **‹ Back to the lesson** at the top to come back here."
      ]}
    ]},
    {h:"Count the guesses with code", body:[
      "In Python, `*` means multiply and `**` means “to the power of”: `7776 ** 3` is 7,776 × 7,776 × 7,776. `print( )` shows the result.",
      {code:['print(7776 ** 3)','print(7776 ** 4)'].join("\n"), lang:"py", label:"words.py", pylab:"pl-hello"},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Tap **Try in Python Lab** above the code. The two lines are already in the Scratchpad. Press **▶ Run**. You should see:",
      {ex:"470184984576\n3656158440062976", label:"Expected output", mono:true},
      "Python doesn’t add commas. Read the first number from the right in groups of three: 470,184,984,576, about 470 billion. The second is about 3.7 million billion. If you see an error, check that each line has both parentheses `( )`.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "How long would a stolen file take to test? Suppose an attacker’s computer can test one billion (1,000,000,000) guesses every second. In code, `/` means divide. Add these two lines under the others and run again:",
      {code:['print(7776 ** 3 / 1000000000 / 60)','print(7776 ** 4 / 1000000000 / 60 / 60 / 24)'].join("\n"), lang:"py", label:"time.py", pylab:"pl-hello"},
      "Before you run, guess: minutes or years? Then check the two new lines of output:",
      {ex:"7.8364164096\n42.31664861184", label:"Expected output (the last two lines)", mono:true},
      "The first line divides by a billion guesses a second, then by 60 seconds: three words take about **8 minutes** to test completely. The second line also divides by 60 minutes and 24 hours: four words take about **42 days**. One extra word turned minutes into weeks. A fifth word would take about 900 years at the same speed. That is why your most important passphrases get four or five words."
    ]},
    {h:"Make a practice passphrase", body:[
      "Python can also count characters. `len( )` gives the length of a piece of text. Text goes inside quotes.",
      {code:'print(len("kettle orbit maple"))', lang:"py", label:"length.py", pylab:"pl-hello"},
      {ex:"18", label:"Output", mono:true},
      {warn:"Never type a real password into the Lab, a quiz, a “how strong is my password?” website you don’t know, or a form someone sent you. Practice only with made-up passphrases that you won’t use."},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Make a **practice** passphrase of four random words. Use a generator, real dice with the EFF list (search for “EFF large wordlist”), or a dice app. Keep the words in the order they came. Then type it into the Lab inside `len( )` and run it.",
      "Expected: four words with spaces between them are almost always over 15 characters, often 20 to 30. If yours is under 15, your words were short: that is fine for a practice run, and adding a fifth word fixes it. You will make your real passphrase in Lesson 4, inside your password manager."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Complex symbols make a password strong.”** Length and randomness matter more. `P@ssw0rd!` is weak.",
        "**“I should change my passwords every month.”** Change a password when there is a reason: a breach, a phishing slip, or someone else knowing it.",
        "**“I’ll pick words that mean something to me, so I remember them.”** Chosen words are easier to predict. Let chance pick, then make up a picture in your head to remember them.",
        "**“Writing passwords down is always wrong.”** A paper note kept safely at home is better than reusing a password. A password manager is better still."
      ]}
    ]}
   ],
   try:[
    {id:"t1u3-l2-x1", after:1, type:"mcq", q:"Which of these passwords is strongest?", options:[
      {t:"`kettle orbit maple lantern` (four words picked at random)", ok:true, why:"It is long, and the words were chosen at random, so it isn’t on any guess list. Length plus randomness is what makes a password strong."},
      {t:"`P@ssw0rd2025!`", why:"It looks complicated, but it is the word “password” with common swaps and a year. Guessing programs try exactly these patterns first."},
      {t:"`Xq7#t`", why:"Random characters, but only five of them. Short passwords have too few possibilities, so they fall quickly."},
      {t:"`Tomas1990Lisbon`", why:"Name, birth year and city are personal details that can often be found online, and this pattern is common."}
    ]},
    {id:"t1u3-l2-x2", after:1, type:"sort", q:"Sort each rule by what NIST SP 800-63B (2025) says services should do.", buckets:["Recommended","Not recommended"], items:[
      {t:"Allow passwords of at least 64 characters", b:0, why:"Long limits let people use passphrases and password-manager passwords."},
      {t:"Check new passwords against lists of breached and common passwords", b:0, why:"Rejecting known-leaked or popular passwords blocks the easiest attacks."},
      {t:"Force everyone to change their password every 90 days", b:1, why:"Scheduled changes lead to predictable tweaks. Changes should be forced only when there is evidence of a leak."},
      {t:"Require at least one capital letter, number and symbol", b:1, why:"These rules produce predictable patterns like `Password1!`, and the guidance says services must not use them."},
      {t:"Let people paste passwords and use password managers", b:0, why:"This makes long, random, separate passwords practical."},
      {t:"Ask “What was the name of your first pet?” as a security question", b:1, why:"Answers to such questions are often guessable or findable online. The guidance says services must not ask security questions."},
      {t:"Force a password change when there is evidence it was leaked", b:0, why:"This is the one time a change is required: when the password may be known to someone else."}
    ]},
    {id:"t1u3-l2-x3", after:3, type:"number", q:"A different generator picks words at random from a smaller list of 2,000 words. How many times more possible passphrases are there with **4** words than with **3** words?", answer:2000, tol:0, unit:"times", why:"Each word is a separate choice from 2,000 options. Three words: 2,000 × 2,000 × 2,000. Four words: one more × 2,000. So four words give exactly 2,000 times as many. As in the worked example with 7,776 words, one extra random word multiplies the attacker’s work by the size of the list.", wrongs:[
      {v:1.33, tol:0.01, why:"That compares the number of words (4 ÷ 3). But possibilities multiply with each word; they don’t just add up."},
      {v:8000, tol:0, why:"That multiplies 2,000 by the number of words (4). The extra word multiplies the total by 2,000 once."},
      {v:2001, tol:0, why:"Close, but possibilities multiply, they don’t add. Every existing combination can be followed by any of the 2,000 words, so it is exactly 2,000 times as many."},
      {v:7776, tol:0, why:"7,776 is the size of the EFF list. This generator uses a list of 2,000 words, so each extra word multiplies by 2,000."}
    ], hint2:"Write the total for 3 words as 2,000 × 2,000 × 2,000, then add one more word."},
    {id:"t1u3-l2-x8", after:4, type:"mcq", q:"Wen is choosing passphrases. For which account should she use **five** random words rather than three?", options:[
      {t:"Her password manager, which protects all her other passwords", ok:true, why:"Right. If this one is cracked, every saved password is exposed. Your turn 2 showed how much each extra word adds."},
      {t:"A recipe website she rarely uses", why:"Three random words, used only there and saved in a manager, are fine for an everyday account."},
      {t:"Every account the same, so she only has to remember one", why:"One passphrase used everywhere is reuse. A leak at one site would open all the others."},
      {t:"None: the number of words makes no difference", why:"Each random word multiplies the possibilities by the size of the word list, as the code showed."}
    ]}
   ],
   apply:{intro:"Practice with made-up passphrases only. Your real one comes in Lesson 4.", tasks:[
     {t:"Find your pattern passwords (works on a phone, about 10 minutes)", how:["Open your account list from Lesson 1. For each account, think about (don’t write down) whether its password is a pattern from this lesson’s table (a name plus a year, a word with symbols swapped in, a keyboard row).","Mark those accounts. Lesson 4 replaces them first, starting with email."], write:"How many of your passwords follow a common pattern"},
     {t:"Try one more word in code (works on a phone, about 5 minutes)", how:["In the Scratchpad, change the last line of Your turn 2 to use `7776 ** 5` and divide by 365 as well: `print(7776 ** 5 / 1000000000 / 60 / 60 / 24 / 365)`.","Run it. Expected: `901.5185194675831`, about 900 years."]}
   ], proof:"You can explain why length and randomness beat symbols, you made a practice passphrase, and you used code to count how many guesses each extra word adds."},
   read:[
     {book:"ncsc", where:"“Three random words”"},
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Authentication and Passwords”"}
   ]
  },
  /* ===================== LESSON 4 · Password managers and breaches ===================== */
  {id:"t1u3-l7", title:"Password managers and data breaches", minutes:75,
   hook:{q:"Nobody can remember a hundred different strong passwords. What do security agencies suggest instead?", options:["Use one very strong password everywhere","Write them all in a note on your phone","Let a password manager create and remember them","Use your birthday with a different ending for each site"], answer:2, reveal:"**A password manager.** It creates a different strong password for each account and fills it in for you. You remember only one strong passphrase. This lesson shows why one strong password everywhere is the riskiest choice, how to find the manager you already have, and how to check whether your email address was in a breach."},
   goals:[
     "Explain why reusing one password is the biggest danger",
     "Describe how a password manager works and why it helps against fake sites",
     "Find the password manager on your phone and read its security check",
     "Check your email address for breaches and decide what to change"
   ],
   learn:[
    {h:"Why reuse is the real danger", body:[
      {lead:"You can’t control whether a company you once used gets breached. You can control what a stolen password opens."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice: three Your turn tasks on your phone, the Try questions, the check questions and the Apply tasks. Typing on a phone takes 15 to 35% longer than most people think. Everything **works on a phone**.",
      "Data breaches happen to big and small organizations all the time. When one happens, lists of email addresses and passwords are sold. Attackers then run credential stuffing: programs that try each leaked pair on hundreds of other services.",
      {fig:'<svg viewBox="0 0 340 312"><defs><marker id="t1u3-l2-mk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="85" y="8" width="170" height="54" rx="10" stroke-width="2"/><text x="170" y="31" text-anchor="middle">Breached site</text><text class="s" x="170" y="50" text-anchor="middle">e.g. an old forum</text><path class="d-ink" d="M170,63 L170,87" stroke-width="2" marker-end="url(#t1u3-l2-mk)"/><rect class="d-panel" x="85" y="90" width="170" height="54" rx="10" stroke-width="2"/><text x="170" y="113" text-anchor="middle">Leaked list</text><text class="s" x="170" y="132" text-anchor="middle">email + password</text><path class="d-ink" d="M170,145 L170,166 M60.4,166 L279.6,166" stroke-width="2" fill="none"/><path class="d-ink" d="M60.4,166 L60.4,189" stroke-width="2" marker-end="url(#t1u3-l2-mk)"/><path class="d-ink" d="M170,166 L170,189" stroke-width="2" marker-end="url(#t1u3-l2-mk)"/><path class="d-ink" d="M279.6,166 L279.6,189" stroke-width="2" marker-end="url(#t1u3-l2-mk)"/><rect class="d-rose" x="9.4" y="192" width="102" height="84" rx="10" stroke-width="2"/><text x="60.4" y="214" text-anchor="middle">Email</text><text class="s" x="60.4" y="234" text-anchor="middle">same</text><text class="s" x="60.4" y="250" text-anchor="middle">password:</text><text class="s" x="60.4" y="266" text-anchor="middle">opened</text><rect class="d-sage" x="119" y="192" width="102" height="84" rx="10" stroke-width="2"/><text x="170" y="214" text-anchor="middle">Bank</text><text class="s" x="170" y="234" text-anchor="middle">different</text><text class="s" x="170" y="250" text-anchor="middle">password:</text><text class="s" x="170" y="266" text-anchor="middle">fails</text><rect class="d-rose" x="228.6" y="192" width="102" height="84" rx="10" stroke-width="2"/><text x="279.6" y="214" text-anchor="middle">Shop</text><text class="s" x="279.6" y="234" text-anchor="middle">same</text><text class="s" x="279.6" y="250" text-anchor="middle">password:</text><text class="s" x="279.6" y="266" text-anchor="middle">opened</text><text class="s" x="170" y="300" text-anchor="middle">Programs try each pair on many sites</text></svg>', alt:"A breached site leaks a list of emails and passwords. The list is tried on an email account and a shop. They open because the same password was reused. It is also tried on a bank, which stays closed because its password was different.", cap:"Credential stuffing: one leak opens every account that shares the password."},
      "Some companies store passwords badly, in a form that can be read directly. Then no cracking is needed at all: the breach hands over the password itself. You can’t know how each company stores yours. So a long, clever password used in five places is weaker in practice than five different ordinary ones. The weakest site you ever joined decides the safety of every account that shares its password.",
      {key:"Reuse turns one company’s breach into your problem. A separate password for every account keeps the damage in one place."}
    ]},
    {h:"How password managers work", body:[
      "A [[password-manager|password manager]] remembers your passwords for you. It is like a locked safe for passwords: you remember **one** strong passphrase, called the **primary password** (some apps say “master password”), and the manager keeps the rest.",
      {list:[
        "**It creates** long random passwords for each new account.",
        "**It stores** them in an encrypted **vault**: a scrambled file that can’t be read without your primary password.",
        "**It fills them in** for you (this is called **autofill**). It fills a password only on the website it was saved for, so on a fake look-alike site it offers nothing. That silence is a useful warning.",
        "**It syncs** across your devices, so your phone and computer both have your passwords.",
        "Many also warn you about reused, weak or leaked passwords, and can store passkeys (Lesson 6)."
      ]},
      {table:[
        ["Kind","Examples","Good to know"],
        ["Built into your phone, computer or browser","Google Password Manager (Android, Chrome); Apple Passwords (iPhone, iPad, Mac); the manager in Microsoft Edge","Free and already there. Works best if most of your devices come from one company."],
        ["Separate apps","Bitwarden, 1Password and others","Work across different browsers and systems, including a mix of Android and Windows. Some are free, some are paid."]
      ]},
      "“Isn’t putting all my passwords in one place risky?” It is a fair question. Reusing a few passwords is much riskier. Protect the manager well: a strong passphrase used only there, two-step verification on it (Lesson 5), and updates on your devices. A sensible order for moving in: set up the manager, give it a strong passphrase used only there, turn on two-step verification for it, then change your main email password, and after that the rest, money and chat accounts first. The NCSC says saving passwords in your browser is fine on your **own** devices, but never on shared or public computers.",
      {warn:"If your email account is also the account that holds your saved passwords (a Google account with Google Password Manager, an Apple Account, or a Microsoft account with Edge), its password opens the safe. Make that one a passphrase of four or five random words **you can remember**, and write it on paper kept safely at home. Don’t let it exist only inside the manager it opens."}
    ]},
    {h:"Find the manager you already have", body:[
      "Most phones already have a password manager. You don’t need to install anything to start.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open the password manager on your phone:",
      {list:[
        "**Android:** open **Chrome**, tap **⋮** (the three dots), then **Settings**, and find **Google Password Manager** (on some versions it is under **Autofill and passwords**, or called **Password Manager**). You can also open **Settings** on the phone and search for “passwords”. Some phone makers add their own manager too, such as Samsung Pass.",
        "**iPhone with iOS 18 or later:** open the **Passwords** app. On older versions: **Settings → Passwords**."
      ]},
      "Your phone asks for your fingerprint, face or screen PIN. Expected: you see a list of websites and apps with saved passwords. Write down how many there are. If the list is empty, that is fine: it fills as you sign in.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Now find its security check:",
      {list:[
        "**Google Password Manager:** tap **Checkup** (or **Password Checkup**).",
        "**Apple Passwords:** tap **Security**."
      ]},
      "Write the numbers it shows for **reused**, **weak** and **compromised** (leaked) passwords. Expected: most people see at least a few reused passwords. Don’t try to fix them all today. Circle the ones that match your top accounts from Lesson 1."
    ]},
    {h:"Has my email been in a breach?", body:[
      "[Have I Been Pwned](https://haveibeenpwned.com/) is a free service that collects data from public breaches. You type your email address and it lists the known breaches that included it. (“Pwned” is internet slang for “taken over”.) The NCSC mentions it as one option, and many password managers offer a similar check.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Type **haveibeenpwned.com** into your browser yourself. Enter your main email address (**never a password**) and read the results.",
      "Expected: many people see one or more breaches, often of sites they forgot they joined. Each one shows the company’s name, the date and what leaked (for example email addresses and passwords). If no breach is found, the page says so.",
      "If your address shows up, don’t panic: it is very common. It means some details you gave that site are out there. Then:",
      {ol:[
        "Change the password for that service if you still use it.",
        "Change it anywhere else you used the **same** password. This is the step that matters most.",
        "Turn on two-step verification for important accounts (Lesson 5).",
        "Expect fake messages that mention that company or details from the leak, and be extra careful with them."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“One really strong password is fine for everything.”** Not if one site leaks it. Separate beats clever.",
        "**“A password manager is a single point of failure, so it’s worse.”** Reuse is a single point of failure at every site you ever joined. A well-protected manager is safer.",
        "**“If autofill doesn’t work, I’ll type the password myself.”** Stop first. The manager may have stayed quiet because the site is fake.",
        "**“Being in a breach means I was hacked.”** It means the company was breached. Your job is to make sure the stolen password opens nothing else."
      ]}
    ]}
   ],
   try:[
    {id:"t1u3-l2-x4", after:0, type:"mcq", q:"Kenji uses one 20-character random password for every account. A small online shop he once used is breached, and the shop had stored passwords in a readable form. What is the real risk?", options:[
      {t:"That exact password now works everywhere he used it.", ok:true, why:"Right. The breach handed over the password itself, so attackers can try it on his email and other accounts. Its length doesn’t matter once it is known."},
      {t:"There is little risk, because a 20-character password can’t be cracked.", why:"No cracking is needed: the shop stored it readably. Length only protects against guessing."},
      {t:"Only his account at that shop is at risk.", why:"That would be true only if the password were used only at the shop. Because it is reused, every account that shares it is exposed."},
      {t:"He should only worry if the shop had his credit card.", why:"Card details matter, but the bigger danger is the reused password opening his email and other accounts."}
    ]},
    {id:"t1u3-l2-x7", after:0, type:"explain", q:"Explain why one long, clever password used on five websites is weaker in practice than five different, ordinary passwords.", hint:"What happens to passwords after a data breach at one of those sites?", model:"You can’t control whether a website gets breached. When one does, lists of email addresses and passwords are sold, and some companies store passwords so badly that they can be read directly. Attackers run credential stuffing: programs that try those same pairs on many other sites. If the clever password is used on all five sites, one leak at the weakest site opens the other four, and its length doesn’t help once it is known. With five different passwords, a breach exposes only that one account.", points:["Mentions a data breach leaking the password", "Explains credential stuffing (trying the leaked pair on other sites)", "Says strength doesn’t help once the password is known", "Says separate passwords limit the damage to one account"]},
    {id:"t1u3-l2-x5", after:1, type:"order", q:"Priya is moving to a password manager. Put the steps in a sensible order.", items:[
      {t:"Choose a manager (built into her phone or a separate app) and set it up.", why:"First, the tool itself."},
      {t:"Create a strong passphrase for the manager that she uses nowhere else, and keep a paper copy safely at home.", why:"The primary passphrase protects everything else, so it comes before any passwords go in. If she forgets it, the paper copy is her way back."},
      {t:"Turn on two-step verification for the manager account.", why:"This protects the vault even if the primary passphrase is ever stolen."},
      {t:"Change her main email password to a new one used nowhere else.", why:"Email resets other accounts, so it is the most important password to make separate first."},
      {t:"Gradually replace reused passwords on other accounts, starting with money and chat accounts.", why:"After email, fix the accounts that could cost money or be used to scam her contacts, then the rest over time."}
    ]},
    {id:"t1u3-l2-x6", after:3, type:"mcq", q:"Hana checks Have I Been Pwned and sees her email address in a breach of a fitness app she used two years ago. What should she do? Choose all that apply.", options:[
      {t:"Change her password on that app if she still uses it", ok:true, why:"The leaked password should no longer work there."},
      {t:"Change the password on any other account where she used the same one", ok:true, why:"This is the most important step, because credential stuffing will try that password elsewhere."},
      {t:"Be extra alert for emails that mention the fitness app or her details", ok:true, why:"Leaked details are often used to make fake messages more convincing."},
      {t:"Delete her email account and start a new one", why:"Not needed. Appearing in a breach is very common. Changing reused passwords and turning on two-step verification is the right response."},
      {t:"Type her current passwords into a website that says it can check whether they leaked", why:"Never type real passwords into unknown sites. Her password manager’s own check can do this safely."}
    ]}
   ],
   apply:{intro:"Make your main email password separate and strong. Never type a real password anywhere except the real sign-in page or your password manager.", tasks:[
     {t:"Give your main email a new, separate password (works on a phone, about 20 minutes)", how:["Open your email provider’s **real** website or app yourself (type the address; don’t use a link from a message) and find the password setting. **Google:** **myaccount.google.com → Security & sign-in → Password**. **Others:** look in the security settings for **Password** or **Change password**.","**If this email account also holds your saved passwords** (a Google, Apple or Microsoft account): make a new passphrase of four or five random words, as in Lesson 3. Write it on paper and keep the paper safely at home. Type it into the new-password box.","**Otherwise:** tap the new-password box and accept the strong password your manager suggests. On Android, do this in Chrome (not inside the Gmail app) and tap **Suggest strong password**; on iPhone, tap **Use Strong Password**. The manager saves it for you.","Finish the change. On your next sign-in, check that it works.","If you used the old email password anywhere else, add those accounts to your list to fix next."], write:"Which accounts still share your old email password"},
     {t:"Fix one more reused password (works on a phone, about 10 minutes)", how:["Pick the money or chat account highest on your list that shares a password with another account.","Change it the same way, letting the manager suggest the new password.","Repeat for one account a day until the reused list is empty."]}
   ], proof:"Your main email account has a password used nowhere else, you know where your password manager is, and you have a short list of reused passwords still to change."},
   read:[
     {book:"ncsc", where:"“Password managers: how they help you secure passwords” and “Protect your email by using a strong and separate password”"},
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Authentication and Passwords”"}
   ]
  },
  /* ===================== LESSON 5 · Two-step verification ===================== */
  {id:"t1u3-l3", title:"Two-step verification", minutes:75,
   hook:{q:"Cash machines use a security idea that many online accounts now copy. What is it?", options:["Needing two different things: your card and your PIN","Changing your PIN every month","Printing a receipt for every action","Only working during the day"], answer:0, reveal:"**Two different kinds of proof**: something you have (the card) and something you know (the PIN). A thief with only one of them gets nothing. Online this is called two-step verification. This lesson shows which second steps are strongest, the two tricks attackers use against them, and how to keep a way back in if you lose your phone."},
   goals:[
     "Explain what two-step verification adds and why it stops most password attacks",
     "Rank text codes, app codes, phone prompts and security keys by strength",
     "Recognize repeated prompts and requests to read out a code as attacks",
     "Set up recovery codes or a recovery contact before you need them"
   ],
   learn:[
    {h:"A second lock on the door", body:[
      {lead:"A password is one key. If someone copies it, they are in. Two-step verification adds a second, different kind of key."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Typing on a phone takes 15 to 35% longer than most people think. Everything **works on a phone**.",
      "To take cash from a machine you need your bank card (something you **have**) and your PIN (something you **know**). Online, the same idea is called [[mfa|multi-factor authentication (MFA)]]. You will also see **two-factor authentication (2FA)** and **2-step verification (2SV)**. For everyday use they mean the same thing: proving it is you in more than one way. Each kind of proof is called a **factor**.",
      {table:[
        ["Kind of factor","Examples"],
        ["Something you know","A password, a passphrase, a PIN"],
        ["Something you have","Your phone, a code app on it, a small security device"],
        ["Something you are","Your fingerprint or face (used to unlock a device you have)"]
      ]},
      "Most account takeovers use a stolen password. With a second step turned on, the stolen password alone isn’t enough. That is why both the UK NCSC and CISA put it in their top few tips. The NCSC recommends it for your most important accounts: email, banking, social media and online shopping. Start with email, because it can reset the others.",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="t1u3-l3-mk2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-rose" x="10" y="10" width="150" height="56" rx="10" stroke-width="2"/><text x="85" y="34" text-anchor="middle">Stolen</text><text x="85" y="54" text-anchor="middle">password</text><rect class="d-sage" x="180" y="10" width="150" height="56" rx="10" stroke-width="2"/><text x="255" y="34" text-anchor="middle">Your phone</text><text class="s" x="255" y="54" text-anchor="middle">stays with you</text><path class="d-ink" d="M85,67 L85,101" stroke-width="2" marker-end="url(#t1u3-l3-mk2)"/><rect class="d-panel" x="10" y="104" width="320" height="40" rx="10" stroke-width="2"/><text x="170" y="129" text-anchor="middle">Step 1: password ✓</text><path class="d-ink" d="M170,145 L170,175" stroke-width="2" marker-end="url(#t1u3-l3-mk2)"/><rect class="d-panel" x="10" y="178" width="320" height="40" rx="10" stroke-width="2"/><text x="170" y="203" text-anchor="middle">Step 2: code or prompt ✗</text><text class="s" x="170" y="240" text-anchor="middle">The thief has step 1 but not your phone.</text></svg>', alt:"A thief has a stolen password and passes step 1. Step 2 asks for a code or a prompt on your phone, which stays with you, so the thief fails.", cap:"A stolen password gets past step 1 only. The second step needs something the thief doesn’t have."},
      {tip:"With most services you won’t be asked for the second step every time. It is usually needed on a new device, a new browser, or when something looks unusual."}
    ]},
    {h:"Not all second steps are equal", body:[
      "Any second step is far better than none. But they differ in how well they resist two big tricks. One is **phishing**: tricking you into handing over the code. The other is taking over your phone number.",
      {table:[
        ["Method","How it works","Main weakness"],
        ["Code by text message (SMS) or voice call","The service sends a short code to your phone number.","Your number can be moved to a criminal’s SIM card (a [[sim-swap|SIM swap]]), and you can be tricked into reading out the code. It is the weakest method, but still far better than nothing."],
        ["Code from an [[authenticator-app|authenticator app]]","An app on your phone shows a 6-digit code that changes about every 30 seconds. Examples: Google Authenticator, Microsoft Authenticator, or one built into a password manager.","No phone number to steal, but a fake site can still ask you to type the code and pass it on quickly."],
        ["Prompt on your phone","Your phone asks “Is this you signing in?” and you tap Approve.","Attackers with your password can send prompt after prompt, hoping you tap Approve by mistake."],
        ["[[security-key|Security key]]","A small device you plug in or tap against your phone to confirm a sign-in.","Very hard to trick. Keep a second key or another method in case you lose it."]
      ]},
      "A **SIM swap** happens when a criminal persuades your mobile company to move your number to their SIM card, often by pretending to be you. Then your calls and text codes go to them. Two defenses: ask your mobile company for an account PIN or a “number transfer lock” (the name varies by company), and use an app or a passkey instead of text codes for your most important accounts.",
      {key:"Any second step beats none. App codes beat text codes. Passkeys and security keys are strongest, because there is no code you could be tricked into giving away (Lesson 6)."}
    ]},
    {h:"How many codes are there?", body:[
      "Why can’t an attacker just guess the code? Count the possibilities, the same way you counted words in Lesson 3. Each digit has 10 choices (0 to 9), and choices multiply. Here is a 4-digit code:",
      {code:'print(10 ** 4)', lang:"py", label:"codes.py", pylab:"pl-hello"},
      {ex:"10000", label:"Output", mono:true},
      "So a 4-digit code has 10,000 possibilities: 10 × 10 × 10 × 10, from 0000 to 9999. Codes also expire quickly, and services allow only a few wrong tries. That is why attackers try to trick you into sharing a code instead of guessing it.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Open the Python Lab and choose **Scratchpad** (or tap any **Try in Python Lab** button and press **Clear**). Type `print(10 ** 4)`. Run it and check you see `10000`. Then change the 4 to 3 and run again. Expected: `1000`. Each extra digit multiplies the possibilities by 10."
    ]},
    {h:"The attacks on second steps, and how to beat them", body:[
      "Because two-step verification works, attackers try to get around it. Two tricks are common, and both depend on you.",
      {h:"Prompts you didn’t ask for"},
      {ex:"At 2 a.m. Sione’s phone shows a prompt: “Approve sign-in?” He didn’t try to sign in. He taps Deny. Another arrives, then another. Half asleep, he is tempted to tap Approve just to make them stop.\n\nWhat this means: someone already has his password. The prompts are their attempt to get past the second step.\n\nWhat to do: keep denying, then change that account’s password from a device he trusts, and check the account’s recent activity.", label:"Worked example: prompts you didn’t ask for"},
      "This is called [[mfa-fatigue|MFA fatigue]] or push bombing. [[number-matching|Number matching]] defeats it: the sign-in screen shows a number, and you must type or pick the same number on your phone. An attacker’s sign-in screen is somewhere else, so you can’t see their number and can’t approve by accident.",
      {h:"“Please read me the code”"},
      "A caller, text or chat says they are from your bank, your phone company or a delivery firm. They say a code is about to arrive and ask you to read it back “to check it’s you”. That code is the key to your account. Whoever asks for it is usually trying to sign in **as you** at that moment.",
      {warn:"A real organization will never ask you to read out or forward a sign-in code. If anyone asks, end the conversation. Then contact the organization using a number or website you already know."},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Check how your main email account does its second step. Open its security page, as in Lesson 1:",
      {list:[
        "**Google:** **myaccount.google.com → Security & sign-in** (older screens: **Security**). Look under **How you sign in to Google**.",
        "**Microsoft:** **account.microsoft.com → Security → Manage how I sign in**. Look under **Additional security**.",
        "**Apple Account:** **Settings → [your name] → Sign-In & Security**. Two-factor authentication is on by default for most accounts."
      ]},
      "Write down whether it is on and which methods are listed. Expected: you see “2-Step Verification” or “Two-step verification” with **On** or **Off**, and a list such as a phone number, an authenticator app or a passkey. If it is off, the Apply task turns it on."
    ]},
    {h:"Keep a way back in", body:[
      "Strong sign-in creates a new risk: locking **yourself** out. Phones get lost, broken or stolen. Plan for that before it happens.",
      {list:[
        "[[recovery-code|Recovery codes]] (also called backup codes) are one-time codes a service gives you for this. Each one works once, in place of your usual second step. Google gives a set of ten; Microsoft gives a single recovery code.",
        "An **Apple Account** has no backup codes. Instead you can add a **recovery contact**: a person you trust who can help you get back in (**Settings → [your name] → Sign-In & Security → Account Recovery**; on some versions it says **Recovery Contacts**).",
        "Store codes where you can reach them **without** the phone you might lose. Print them and keep them at home, or give a printed copy in a sealed envelope to a family member you trust. You can also keep them in your password manager, but not the codes for the password manager itself.",
        "Add a **second method**: a second phone number you control, a second device, or a second security key.",
        "Check your recovery phone number and email once a year. An old number you no longer own is a gift to an attacker."
      ]},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "On the same security page, find your recovery options. Look for **Backup codes**, **Recovery code**, **Recovery phone**, **Recovery email**, **Account Recovery** or **Recovery Contacts**. Write down where you will keep your codes or who your recovery contact will be. Don’t create codes yet if you aren’t ready to store them: the Apply task does that.",
      "Expected: you find at least a recovery phone or email. Check that each one is yours and still in use."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Two-step verification makes my account unhackable.”** It blocks most password attacks, but codes can still be tricked out of you. Pausing before you type or approve anything still matters.",
        "**“Text codes are useless, so I won’t bother.”** They are the weakest option, but they still stop attackers who only have your password. Use something stronger where you can.",
        "**“If I lose my phone I lose all my accounts.”** Not if you saved recovery codes or added a recovery contact beforehand.",
        "**“A prompt I didn’t start is just a glitch.”** Treat it as a sign that someone has your password."
      ]}
    ]}
   ],
   try:[
    {id:"t1u3-l3-x3", after:3, type:"match", q:"Match each sign-in method to its main weakness.", pairs:[
      ["Code by text message","A criminal can move your phone number to their SIM (a SIM swap)","Text codes depend on your phone number, which can be taken over through the mobile company."],
      ["Phone prompt without number matching","Repeated prompts can wear you down until you tap Approve","This is MFA fatigue, also called push bombing."],
      ["Code from an authenticator app","You could still type it into a fake website","The code works for whoever types it in within its short life, including a fake site."],
      ["A single security key","If you lose it without a backup, you could be locked out","Security keys are very hard to trick, so the main risk is losing your only one. Register two."]
    ]},
    {id:"t1u3-l3-x4", after:2, type:"number", q:"An authenticator app shows a 6-digit code, and each digit can be 0–9. How many different codes are possible? Type the number without spaces (commas are fine).", answer:1000000, tol:0, unit:"codes", why:"Each of the 6 positions has 10 choices: 10 × 10 × 10 × 10 × 10 × 10 = 1,000,000 (from 000000 to 999999). In code: `print(10 ** 6)`. Guessing is impractical because the code changes about every 30 seconds and services limit tries. That is why attackers try to trick you into sharing it instead.", wrongs:[
      {v:60, tol:0, why:"That is 6 × 10. Choices multiply for each position; they don’t add up."},
      {v:999999, tol:0, why:"999,999 is the highest code, but 000000 also counts, so there is one more: 1,000,000."},
      {v:900000, tol:0, why:"That assumes the first digit can’t be 0. Codes like 042917 are valid, so all 10 digits are allowed in every position."},
      {v:10000, tol:0, why:"10,000 is for a 4-digit code, as in Your turn 1. Two more digits multiply it by 10 × 10."}
    ]},
    {id:"t1u3-l3-x2", after:3, type:"mcq", q:"Late at night, Sione’s phone shows three “Approve sign-in?” prompts for his email. He isn’t signing in anywhere. What is the best response?", options:[
      {t:"Deny them, then change his email password.", ok:true, why:"The prompts mean someone has his password and is trying to get past the second step. Denying blocks them; changing the password from a trusted device removes what they have. Then he should check recent sign-in activity."},
      {t:"Approve one so the prompts stop, then change his password in the morning.", why:"Approving lets the attacker in at once. They could change his password and recovery details before morning."},
      {t:"Ignore them; it is probably a glitch.", why:"Prompts you didn’t start are a warning sign. Ignoring them leaves the attacker with a working password."},
      {t:"Turn off two-step verification so the prompts stop.", why:"That removes the one thing currently stopping the attacker."}
    ]},
    {id:"t1u3-l3-x7", after:3, type:"mcq", q:"Tomás gets a call: “This is your bank’s fraud team. We’ve blocked a payment. You’ll get a code by text now; please read it to me so we can confirm it’s you.” What should he do?", options:[
      {t:"Refuse, hang up, and call his bank on the number printed on his card or in its official app.", ok:true, why:"A real bank won’t ask you to read out a sign-in or approval code. The caller is almost certainly trying to sign in or approve a payment as him right now."},
      {t:"Read out the code, since the caller already knows his name and bank.", why:"Scammers often have details from data breaches. Knowing his name proves nothing, and the code would let them in."},
      {t:"Ask the caller for their staff number first, then read the code.", why:"A scammer can invent a staff number. No real check involves reading out a code that was sent to you."},
      {t:"Call back on the number the caller gives him.", why:"That number may lead straight back to the scammer. Use a number from the card, a statement or the official app."}
    ]},
    {id:"t1u3-l3-x6", after:4, type:"sort", q:"Amara just turned on two-step verification and got 10 recovery codes. Where is it sensible to keep them?", buckets:["Sensible","Not sensible"], items:[
      {t:"Printed and kept with important papers at home", b:0, why:"Reachable even if her phone is lost, and not online for anyone to steal."},
      {t:"In her password manager (they’re for her email, not for the manager itself)", b:0, why:"Fine, as long as she can open the manager without the account the codes protect."},
      {t:"Only in a note on the phone she uses for the second step", b:1, why:"If she loses that phone, she loses the codes at the same moment she needs them."},
      {t:"In a draft email inside the same email account", b:1, why:"She’d need to get into the account to read the codes that are meant to get her into the account."},
      {t:"On a sticky note on her laptop", b:1, why:"Anyone near the laptop can see them, and they are lost with the laptop."},
      {t:"In a sealed envelope with a trusted family member", b:0, why:"A safe, offline backup she can ask for if she is locked out."}
    ]}
   ],
   apply:{intro:"Turn on stronger sign-in for your most important account, and make sure you can still get in if you lose your phone.", tasks:[
     {t:"Turn on two-step verification for your main email (works on a phone, about 15 minutes)", how:["Sign in to your email provider’s website or app by typing its address yourself.","Google: **myaccount.google.com → Security & sign-in** (older screens: **Security**). Under **How you sign in to Google**, choose **Turn on 2-Step Verification** and follow the steps.","Microsoft: **account.microsoft.com → Security → Manage how I sign in**. Under **Additional security**, find **Two-step verification** and turn it on.","Apple Account: two-factor authentication is on by default for most accounts. Check under **Settings → [your name] → Sign-In & Security**.","Other providers: search their help pages for “2-step verification” or “two-factor”.","Choose the strongest method offered: a passkey or security key, then an authenticator app, then text message."]},
     {t:"Save recovery codes or add a recovery contact (works on a phone, about 10 minutes)", how:["Google: on the 2-Step Verification page, find **Backup codes**, create them, and print them or save them in your password manager.","Microsoft: under **Manage how I sign in**, find **Recovery code** and generate it. Write it on paper at home.","Apple Account: **Settings → [your name] → Sign-In & Security → Account Recovery** (or **Recovery Contacts**), then **Add Recovery Contact**. The person gets a message and accepts it.","Check that every recovery phone number and email listed is yours and still in use."]},
     {t:"Protect your phone number (works on a phone, about 10 minutes)", how:["Open your mobile company’s app or website and search for “account PIN”, “port-out PIN” or “number lock”.","Set it if offered, and store it with your recovery codes.","If your company offers nothing, note it, and prefer an authenticator app or passkey over text codes for email and banking."]}
   ], proof:"Your main email has two-step verification turned on, and you have recovery codes or a recovery contact you can reach without your phone."},
   read:[
     {book:"ncsc", where:"“Turn on 2-step verification (2SV)”"},
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Key Cybersecurity Technologies and Best Practices” (covers multifactor authentication)"}
   ]
  },
  /* ===================== LESSON 6 · Passkeys ===================== */
  {id:"t1u3-l8", title:"Passkeys", minutes:65,
   hook:{q:"A fake sign-in page can trick people into typing a password or a text code. Which of these sign-in methods gives it nothing to take?", options:["A long password","A code sent by text message","A code from an authenticator app","A passkey"], answer:3, reveal:"**A passkey.** Each passkey belongs to one exact website, and your phone checks the address for you. A fake address has no passkey to ask for, and there is nothing for you to type. This lesson explains how that works in plain words, the one warning sign you still need, and how to make your first passkey."},
   goals:[
     "Explain in plain words how a passkey signs you in",
     "Explain why a fake website gets nothing from a passkey, and the one warning sign that remains",
     "Know where passkeys are stored and what happens if you lose a device",
     "Create and test a passkey for one account"
   ],
   learn:[
    {h:"A sign-in with nothing to type", body:[
      {lead:"A passkey lets you sign in without a password. You unlock your phone with your face, fingerprint or screen PIN, and you are in."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Typing on a phone takes 15 to 35% longer than most people think. Everything **works on a phone**; one Apply step **needs a computer** and is optional.",
      "A [[passkey]] replaces a password with a pair of matched digital keys. You never see or type either of them.",
      {list:[
        "The [[private-key|private key]] stays with you, on your device or in your password manager. It can be used only after you unlock your device with your face, fingerprint or screen PIN.",
        "The [[public-key|public key]] is given to the website. It can only *check* an answer, not make one. So it is useless to a thief, even if the website is breached."
      ]},
      "When you sign in, three things happen:",
      {ol:[
        "The website sends your device a fresh puzzle, different every time.",
        "Your device solves it with the private key and sends back the answer. Only the private key can make that answer.",
        "The website checks the answer with the public key. If it fits, you are in."
      ]},
      "No secret travels across the internet. Your face or fingerprint never leaves your device either: it only unlocks the device."
    ]},
    {h:"Why a fake site gets nothing", body:[
      "Each passkey is tied to the **exact website** it was made for. When a page asks for a passkey, your device checks the real address first. Your device does this check, not your eyes. A fake site at a look-alike address simply has no passkey to ask for.",
      {fig:'<svg viewBox="0 0 340 428"><defs><marker id="t1u3-l3-mk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="47.2" y="8" width="245.6" height="84" rx="12" stroke-width="2"/><text x="170" y="30" text-anchor="middle">Real website</text><text class="s" x="170" y="50" text-anchor="middle">northwindbank.com</text><text class="s" x="170" y="68" text-anchor="middle">public key (can only</text><text class="s" x="170" y="84" text-anchor="middle">check an answer)</text><path class="d-ink" d="M113.3,95 L113.3,175" stroke-width="2" marker-end="url(#t1u3-l3-mk)"/><text class="s" x="103.9" y="130" text-anchor="end">1. fresh</text><text class="s" x="103.9" y="146" text-anchor="end">puzzle</text><path class="d-ink" d="M207.8,177 L207.8,97" stroke-width="2" marker-end="url(#t1u3-l3-mk)"/><text class="s" x="217.2" y="118">2. answer</text><text class="s" x="217.2" y="142">3. site checks it:</text><text class="s" x="217.2" y="158">signed in</text><rect class="d-lup" x="47.2" y="180" width="245.6" height="104" rx="12" stroke-width="2"/><text x="170" y="202" text-anchor="middle">Your device</text><text class="s" x="170" y="222" text-anchor="middle">private key (stays here)</text><text class="s" x="170" y="240" text-anchor="middle">used after your face,</text><text class="s" x="170" y="256" text-anchor="middle">fingerprint or PIN</text><text class="s" x="170" y="274" text-anchor="middle">checks the real web address</text><path class="d-ink" d="M170,287 L170,355" stroke-width="2" stroke-dasharray="6 5"/><text class="s" x="160.6" y="318" text-anchor="end">asks for</text><text class="s" x="160.6" y="334" text-anchor="end">a passkey…</text><text class="s" x="179.4" y="310">no passkey for this</text><text class="s" x="179.4" y="326">address: nothing</text><text class="s" x="179.4" y="342">is sent</text><rect class="d-rose" x="47.2" y="358" width="245.6" height="60" rx="12" stroke-width="2"/><text x="170" y="382" text-anchor="middle">Fake look-alike</text><text class="s" x="170" y="402" text-anchor="middle">n0rthwindbank.com</text></svg>', alt:"The real website, at the top, holds the public key; your device, below it, holds the private key. The website sends a puzzle, the device returns an answer and the site checks it. Below the device, a fake look-alike website asks for a passkey, but the device has none for that address, so nothing is sent.", cap:"A passkey answers puzzles only for the exact website it was made for. A fake site gets nothing."},
      "Security agencies call passkeys and security keys **phishing-resistant**, because there is nothing you could be tricked into typing or reading out.",
      {warn:"There is one gap. Most services keep your old password next to the passkey, and a fake page can simply show a password box. **If a page asks for your password when you normally use a passkey, stop.** That is the warning sign. Go to the site or app yourself instead."},
      {h:"Your turn 1 · on paper or in a notes app · about 5 minutes"},
      "Without looking back, write the three steps of a passkey sign-in in your own words, and one sentence on why a fake site gets nothing. Then compare with the steps in the first section. Check that you said the private key **stays on your device** and that your **device checks the address**."
    ]},
    {h:"Where passkeys are kept", body:[
      "Passkeys are stored in a password manager, the same place as your passwords (Lesson 4):",
      {table:[
        ["Where","What happens with a new phone"],
        ["Apple Passwords (iPhone, iPad, Mac)","Synced through your Apple Account, so a new Apple device gets them."],
        ["Google Password Manager (Android, Chrome)","Synced through your Google Account."],
        ["Windows Hello (Windows computers)","Usually saved on that one computer only."],
        ["Separate password managers","Many now store and sync passkeys across systems."],
        ["A security key","Stays on that small device; register a spare."]
      ]},
      "Passkeys that are **synced** move to a new phone with your account, so losing one phone doesn’t lose them. Keep a backup route anyway: recovery codes or a recovery contact (Lesson 5).",
      "Signing in on someone else’s computer? Choose the option to use a phone. The computer shows a QR code; you scan it with your phone, which must be nearby, and approve there.",
      "Not every site offers passkeys yet. Where they don’t, use a separate password and two-step verification.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "See whether your main account offers passkeys. **Google:** **myaccount.google.com → Security & sign-in → How you sign in to Google → Passkeys and security keys** (wording varies). **Microsoft:** **account.microsoft.com → Security → Manage how I sign in**. **Apple Account:** Apple uses your device sign-in already; look in the **Passwords** app for passkeys saved for other sites.",
      "Expected: a page with a **Create a passkey** or **Add a passkey** button, or a list of passkeys you already have, each with a device name and date."
    ]},
    {h:"Make and test your first passkey", body:[
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "On the page from Your turn 2, tap **Create a passkey**. Your phone asks for your face, fingerprint or screen PIN. (If your only account is an Apple Account, use a Google, Microsoft or shopping account for this task.) To test it, open a private tab (**Incognito** in Chrome, **Private** in Safari), go to the same site, and sign in, choosing the passkey option. Some sites, Google among them, ask for your email first and then show a password box. If that happens on a site you typed in yourself, tap **Try another way** and choose your passkey. That is normal here; the warning sign in this lesson is a password box on a page you reached from a link or message. Don’t sign the account out of your phone itself.",
      "Expected: when you create it, the passkey appears in the list with your phone’s name. When you sign in again, you are asked only to unlock your phone, not to type a password. If your phone offers to save the passkey in a different manager, either choice works; pick the one you use for passwords.",
      {h:"Common misconceptions"},
      {list:[
        "**“Passkeys send my fingerprint to the company.”** They don’t. Your face or fingerprint only unlocks your own device.",
        "**“If the website is breached, my passkey is stolen.”** The site holds only the public key, which can’t make answers.",
        "**“With a passkey I can type my password anywhere.”** The password usually still exists. Never type it into a page you reached from a link."
      ]}
    ]}
   ],
   try:[
    {id:"t1u3-l3-x5", after:1, type:"mcq", q:"Lucía taps a link in a convincing email and arrives on `northwind-bank-secure.com`, a copy of her bank’s sign-in page. She normally signs in with a passkey. What happens?", options:[
      {t:"Her device has no passkey for that address to use.", ok:true, why:"Passkeys are tied to the exact website they were made for, and the device checks the address. A look-alike address gets nothing."},
      {t:"The fake site receives her passkey and can use it on the real bank.", why:"The private key never leaves her device or password manager, and it only answers puzzles for the real address."},
      {t:"The fake site receives her fingerprint.", why:"Her fingerprint only unlocks her own device. It is never sent to any website, real or fake."},
      {t:"She is safe only if she notices the address is wrong.", why:"For the passkey, her device checks the address for her, so she doesn’t have to notice. But if the fake page shows a password box instead, she must notice and stop: that is the warning sign."}
    ]},
    {id:"t1u3-l3-x1", after:2, type:"order", q:"Put these sign-in setups in order from **weakest** to **strongest** against fake websites and account takeover.", items:[
      {t:"Password only", why:"Weakest: anyone with the password is in."},
      {t:"Password plus a code sent by text message", why:"Better: a password alone isn’t enough. But text codes can be tricked out of you and are exposed to SIM swaps."},
      {t:"Password plus a code from an authenticator app", why:"Stronger than text codes because there is no phone number to steal, but the code can still be typed into a fake site."},
      {t:"A passkey", why:"Strongest here: it is tied to the real website and gives you nothing to type or read out."}
    ]},
    {id:"t1u3-l3-x8", after:2, type:"explain", q:"Explain why a passkey can’t be tricked out of you, while a sign-in code sent by text can.", hint:"Is there anything you could be tricked into typing or reading out? Who checks the website’s address?", model:"A text code is a secret you can see, so a fake website, or a caller pretending to be your bank, can trick you into typing it in or reading it out. A passkey uses a pair of matched keys. The private key stays on your device or in your password manager. The website only holds a public key, which can check an answer but not make one. Each passkey is tied to the exact website it was made for, and your device checks the address. A look-alike site has no passkey to ask for, so there is nothing to give away.", points:["Says a code is a secret you can be tricked into handing over", "Says the private key stays on your device and the site only has a public key", "Says the passkey is tied to the exact site and the device checks the address", "Concludes there is nothing to type or read out"]}
   ],
   apply:{intro:"Add passkeys where you can, and keep a way back in.", tasks:[
     {t:"Add a passkey to one more account (works on a phone, about 10 minutes)", how:["Pick a money or shopping account from your list. In its app or website, open the security settings and look for **Passkeys**.","Create one and test it by signing out and back in.","If it isn’t offered, skip it: a separate password and two-step verification are fine."]},
     {t:"Add a passkey on your computer too (needs a computer, optional, about 10 minutes)", how:{
       win:["On Windows 10 or 11, open the account’s security settings in your browser and choose **Create a passkey**.","Windows usually offers to save it with **Windows Hello** (face, fingerprint or PIN). Your browser or a separate password manager may offer to save it instead; any of these is fine.","Test it: sign out, then sign in choosing the passkey option. If the site shows a password box first, select **Try another way** and choose your passkey."],
       mac:["In the account’s security settings, choose **Create a passkey** and approve with Touch ID or your Mac password. It is saved in Apple Passwords.","Test it by signing out and back in."],
       chromeos:["In the account’s security settings, choose **Create a passkey**. Chrome saves it in Google Password Manager, or offers to use your phone.","Test it by signing out and back in."],
       phone:["On a phone you already did this in Your turn 3. To sign in on a computer without saving a passkey there, choose the option to use a phone or tablet and scan the QR code with your phone."]
     }}
   ], proof:"You can explain a passkey sign-in in three steps, you know the password-box warning sign, and you have created and tested at least one passkey."},
   read:[
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Key Cybersecurity Technologies and Best Practices”"}
   ]
  },
  /* ===================== LESSON 7 · Reading web addresses ===================== */
  {id:"t1u3-l4", title:"Reading web addresses", minutes:70,
   hook:{q:"Riverside Clinic’s real website is riversideclinic.org. Which of these addresses belongs to the clinic?", options:["`riversideclinic.org.appointments-online.com`","`riverside-clinic.org`","`book.riversideclinic.org`","`secure-forms.net/riversideclinic.org`"], answer:2, reveal:"**`book.riversideclinic.org`.** It ends in `riversideclinic.org`, and `book` is a part the clinic chose. The others only contain the clinic’s name somewhere. This lesson teaches one method that finds the real owner of any address: read the right part, from the right. (Riverside Clinic, Northwind Bank and every address in this lesson are made up.)"},
   goals:[
     "Name the parts of a web address: scheme, host name, domain, subdomain and path",
     "Find the real domain of any address by reading from the right",
     "Spot look-alike addresses, hidden links and short links",
     "See where a link goes on your phone before you open it"
   ],
   learn:[
    {h:"The parts of a web address", body:[
      {lead:"A web address looks like one long string, but it has parts. Only one part tells you who runs the site."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks (one in the Python Lab), the Try questions and the check questions. Typing on a phone takes 15 to 35% longer than most people think. Everything **works on a phone**.",
      "A web address is also called a [[url|URL]]. Here are its parts, using `https://login.northwindbank.com/account/settings`:",
      {list:[
        "The **scheme** is `https://`. It says how your browser connects. It says nothing about who owns the site.",
        "The [[host-name|host name]] is everything after `https://` up to the next single `/`: here, `login.northwindbank.com`.",
        "The [[domain|domain]] is the end of the host name: here, `northwindbank.com`. Someone registered and paid for it. **It tells you who runs the site.**",
        "The **ending** is the last part, such as `.com`, `.org`, `.net` or a country ending like `.de` or `.jp`.",
        "A [[subdomain]] is anything to the left of the domain, such as `login.`. Only the domain’s owner can make these.",
        "The **path** is everything after the first single `/`: `/account/settings`. It is just a page name and can say anything."
      ]},
      {fig:'<svg viewBox="0 0 340 298"><text class="s" x="204" y="20" text-anchor="middle">host name</text><path class="d-ink" d="M100.1,64 L100.1,28 L307.9,28 L307.9,64" fill="none" stroke-width="2"/><text x="231.4" y="50" text-anchor="middle">real domain</text><path class="d-ink" d="M154.9,66 L154.9,58 L306,58 L306,66" fill="none" stroke-width="3"/><rect class="d-panel" x="30.2" y="68" width="68" height="40" rx="6" stroke-width="2"/><text x="64.2" y="93" text-anchor="middle">https://</text><rect class="d-soft" x="98.2" y="68" width="54.8" height="40" rx="6" stroke-width="2"/><text x="125.6" y="93" text-anchor="middle">login.</text><rect class="d-rose" x="153" y="68" width="111.4" height="40" rx="6" stroke-width="2"/><text x="208.7" y="93" text-anchor="middle">northwindbank</text><rect class="d-rose" x="264.4" y="68" width="45.3" height="40" rx="6" stroke-width="2"/><text x="287.1" y="93" text-anchor="middle">.com</text><text class="s" x="64.2" y="126" text-anchor="middle">scheme</text><text class="s" x="125.6" y="126" text-anchor="middle">subdomain</text><text class="s" x="208.7" y="126" text-anchor="middle">name</text><text class="s" x="287.1" y="126" text-anchor="middle">ending</text><rect class="d-lup" x="42.5" y="144" width="141.7" height="40" rx="6" stroke-width="2"/><text x="113.3" y="169" text-anchor="middle">/account/settings</text><rect class="d-sage" x="184.2" y="144" width="113.3" height="40" rx="6" stroke-width="2"/><text x="240.8" y="169" text-anchor="middle">?tab=security</text><text class="s" x="113.3" y="202" text-anchor="middle">path (page)</text><text class="s" x="240.8" y="202" text-anchor="middle">extra details</text><text x="170" y="232" text-anchor="middle">Read the host name from the right,</text><text x="170" y="250" text-anchor="middle">up to the first single “/”:</text><text x="170" y="268" text-anchor="middle">the ending (.com), then the name</text><text x="170" y="286" text-anchor="middle">just before it = who owns the site</text></svg>', alt:"The address https://login.northwindbank.com/account/settings?tab=security split over two rows: scheme, subdomain, domain name and ending, then the path and some extra details after a question mark. The host name is login.northwindbank.com and the real domain is northwindbank.com.", cap:"Only the real domain says who runs the site. Everything to its left, and everything after the first single slash, can say anything."}
    ]},
    {h:"Find the real domain: read from the right", body:[
      "Use these steps on any address:",
      {ol:[
        "Find the **host name**: the part after `https://` and before the next single `/`.",
        "Start at the **right-hand end** of the host name. That is the ending (`.com`, `.net`, `.de`…).",
        "The word just to the **left** of the ending, together with the ending, is the real domain: `northwindbank.com`.",
        "Some countries use two-part endings such as `.co.uk`, `.com.au` or `.co.jp`. Then the real domain has three parts: `northwind.co.uk`.",
        "Ignore everything further left (subdomains) and everything after the first single `/` (the path). Neither proves anything."
      ]},
      {table:[
        ["Address","Real domain","Verdict"],
        ["`https://help.northwindbank.com/cards`","northwindbank.com","The bank’s own site (a help subdomain)."],
        ["`https://northwindbank.com.account-check.net/login`","account-check.net","Not the bank. “northwindbank.com” is only a subdomain someone else made."],
        ["`https://northwind-bank-secure.com`","northwind-bank-secure.com","Not the bank. Extra words make a completely different domain."],
        ["`https://secure.example-pay.com/northwindbank.com`","example-pay.com","Not the bank. The bank’s name is only in the path."]
      ]},
      {h:"Your turn 1 · on paper · about 6 minutes"},
      "Write the real domain of each address. Cover the next section until you finish.",
      {ol:[
        "`https://www.greenleaf-library.org/events`",
        "`https://greenleaf-library.org.events-tickets.info/pay`",
        "`https://tickets.greenleaf-library.org/`",
        "`https://shop.example.co.uk/greenleaf-library.org`"
      ]}
    ]},
    {h:"Check your answers, then let code split an address", body:[
      {table:[
        ["Address","Real domain"],
        ["1","greenleaf-library.org (www is a subdomain)"],
        ["2","events-tickets.info (not the library)"],
        ["3","greenleaf-library.org (tickets is a subdomain)"],
        ["4","example.co.uk (two-part ending; the library’s name is only in the path)"]
      ]},
      "A computer finds the parts the same way: it cuts the text at certain characters. In Python, `.split(\"/\")` cuts a piece of text at every `/` and shows the pieces as a list in square brackets. `.split(\".\")` cuts at every dot.",
      {code:['print("https://northwindbank.com.account-check.net/login".split("/"))','print("northwindbank.com.account-check.net".split("."))'].join("\n"), lang:"py", label:"split.py", pylab:"pl-hello"},
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Tap **Try in Python Lab** above the code and run it. Then try typing the two lines yourself: press **Clear** first. Watch the quotes: use the Lab’s own `\"` key, and put the dot straight after the closing quote. You should see:",
      {ex:"['https:', '', 'northwindbank.com.account-check.net', 'login']\n['northwindbank', 'com', 'account-check', 'net']", label:"Expected output", mono:true},
      "The first line cut at every `/`. The third piece is the host name. (The empty piece `''` is the gap between the two slashes.) The second line cut the host name at every dot. Now read it from the right: `net`, then `account-check`. The real domain is **account-check.net**, not the bank.",
      "Change the text in both lines to `https://help.northwindbank.com/cards` and `help.northwindbank.com`, then run again. Expected: the last list is `['help', 'northwindbank', 'com']`. From the right: `com`, then `northwindbank`. This one is the bank."
    ]},
    {h:"Tricks with addresses", body:[
      {list:[
        "**[[lookalike-domain|Look-alike]] characters.** `rn` looks like `m`, `vv` like `w`, `0` like `o`, `1` or `I` like `l`. Some letters from other alphabets look the same as English ones; browsers sometimes show such addresses in a coded form starting with `xn--`.",
        "**Extra words.** `northwindbank-login.com`, `northwindbank-support.com` and `northwindbank.help` are all different domains, and may belong to anyone.",
        "**Link text vs real link.** The words you tap can show one address while the link goes somewhere else.",
        "**[[url-shortener|Short links]].** Services such as link shorteners turn a long address into a short one. Real organizations use them too, so they aren’t proof of a scam, but you can’t see where they go. Go to the organization’s site or app yourself instead.",
        "**The padlock.** A padlock or `https://` means the connection is scrambled ([[https|HTTPS]]). It does **not** mean the site is honest. Scam sites use HTTPS too."
      ]},
      {tip:"The safest habit doesn’t involve reading links at all: don’t use links in unexpected messages to sign in or pay. Open the app, use a bookmark, or type the address you already know."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "See where a real link goes **without opening it**. Use an email from an organization you know, such as a newsletter.",
      {list:[
        "**Android (Gmail or Chrome):** touch and hold the link. A menu opens with the full address at the top. Tap outside it to cancel.",
        "**iPhone (Mail, Messages or Safari):** touch and hold the link. If a picture of the page appears, tap **Hide preview** (or the small arrow) at its top to show the address. Seeing the preview doesn’t sign you in or send anything; you only go to the page if you tap the preview. Tap outside to cancel."
      ]},
      "Find the host name and read it from the right. Expected: the real domain matches the company that sent the email, or a mailing service it uses (newsletters often send links through a tracking address). If you can’t tell, that is the right moment to go to the company’s site yourself."
    ]}
   ],
   try:[
    {id:"t1u3-l4-x1", after:2, type:"spot", q:"A text links to this address. Tap the parts that are warning signs.", ask:"is a warning sign", mono:true, parts:[
      {t:"https://", flag:false, why:"HTTPS only means the connection is scrambled. Scam sites use it too, so it is neither a warning sign nor proof of safety."},
      {t:"northwindbank.com", flag:true, why:"This looks like the bank’s domain, but here it is only a subdomain on the left. Someone else chose these letters."},
      ".",
      {t:"account-check.net", flag:true, why:"This is the real domain: the end of the host name, just before the first single slash. It has nothing to do with the bank."},
      {t:"/login", flag:false, why:"The path is just a page name. It can say anything, so it doesn’t tell you who runs the site either way."}
    ], why:"Read the host name from the right: `.net`, then `account-check`. That is who owns this site."},
    {id:"t1u3-l4-x2", after:3, type:"mcq", q:"Northwind Bank’s real domain is `northwindbank.com`. Which of these addresses belong to the bank? Choose all that apply.", options:[
      {t:"`https://help.northwindbank.com/lost-card`", ok:true, why:"The host name ends in `northwindbank.com`; `help` is a subdomain the bank chose."},
      {t:"`https://www.northwindbank.com/login`", ok:true, why:"`www` is a common subdomain, and the domain is `northwindbank.com`."},
      {t:"`https://northwindbank.com.help-desk.info/login`", why:"The real domain is `help-desk.info`. “northwindbank.com” is only a subdomain someone else added."},
      {t:"`https://northwind-bank.com/login`", why:"A hyphen makes a completely different domain, which could belong to anyone."},
      {t:"`https://northwlndbank.com/login`", why:"Look closely: an `l` replaces the `i` in “wind”. A look-alike domain is a different domain."},
      {t:"`https://secure-pay.net/northwindbank.com`", why:"The bank’s name appears only in the path. The domain is `secure-pay.net`."}
    ]},
    {id:"t1u3-l4-x10", after:3, type:"sort", q:"Read each host name from the right. Is its real domain `northwindbank.com`?", buckets:["The bank’s domain","A different domain"], items:[
      {t:"`app.northwindbank.com`", b:0, why:"From the right: `com`, then `northwindbank`. `app` is a subdomain the bank chose."},
      {t:"`northvvindbank.com`", b:1, why:"Two `v` letters stand in for a `w`. It is a look-alike, so a different domain."},
      {t:"`northwindbank.co`", b:1, why:"The ending is `.co`, not `.com`. A different ending makes a different domain."},
      {t:"`cards.help.northwindbank.com`", b:0, why:"However many subdomains there are, the end is still `northwindbank.com`."},
      {t:"`northwindbank.com-secure.net`", b:1, why:"The dash after `com` is part of the name `com-secure`. From the right: `net`, then `com-secure`."},
      {t:"`xn--northwndbank-6ok.com`", b:1, why:"`xn--` shows a coded address that uses letters from another alphabet. It is not the bank’s domain."}
    ]}
   ],
   apply:{intro:"Make reading addresses a habit before you tap.", tasks:[
     {t:"Check three links from your inbox (works on a phone, about 10 minutes)", how:["Pick three emails from different companies.","For each, touch and hold one link to see the address (as in Your turn 3) and write its real domain.","Mark each one: the company’s own domain, a mailing service, or something you can’t explain."], write:"Three links and their real domains"},
     {t:"Hover over links on a computer (needs a computer, optional, about 5 minutes)", how:{
       win:["In your browser or mail app, rest the mouse pointer on a link **without clicking**. The real address appears at the bottom-left of the window.","Find its real domain."],
       mac:["Rest the pointer on a link without clicking. In Safari, turn on **View → Show Status Bar** if you don’t see the address at the bottom.","Find its real domain."],
       chromeos:["Rest the pointer on a link without clicking; the address appears at the bottom-left of Chrome.","Find its real domain."],
       phone:["On a phone, touch and hold instead, as in Your turn 3. For a QR code, point the camera at it and read the address that appears **before** you tap it."]
     }}
   ], proof:"You can find the real domain of any address, by hand or with two lines of code, and you can see where a link goes before you open it."},
   read:[
     {book:"ics", where:"Background reading: Section 14.2 “Cybersecurity Deep Dive”, subsection “Common Cyber Threats” (phishing)"}
   ]
  },
  /* ===================== LESSON 8 · Spotting phishing and scams ===================== */
  {id:"t1u3-l9", title:"Spotting phishing and scams", minutes:80,
   hook:{q:"An email shows “From: Your Bank” at the top. How hard is it for a scammer to make that name appear?", options:["Nearly impossible: email checks every sender","It takes serious hacking skills","Easy: anyone can set that name","Possible, but only on very old email apps"], answer:2, reveal:"**Easy.** The name shown is just text the sender types, and anyone can set it to a bank, a delivery company or your manager’s name. The address after the `@` tells you much more. This lesson shows the pressure tricks scams use, how to check a sender, and the pause-and-check habit that beats most scams, whatever the channel."},
   goals:[
     "Recognize the pressure tricks scams use: authority, urgency, emotion, scarcity and current events",
     "Tell a sender’s display name from their real address, and spot risky attachments",
     "Recognize scams by text, phone call, QR code and cloned voices",
     "Use the pause-and-check routine, and report a scam"
   ],
   learn:[
    {h:"Why phishing works", body:[
      {lead:"Phishing doesn’t attack your computer. It attacks your attention, at a busy or stressful moment."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Typing on a phone takes 15 to 35% longer than most people think. Everything **works on a phone**.",
      "A phishing message pretends to come from someone you trust: a bank, a delivery company, a colleague or a relative. It tries to get you to do one thing quickly: click, sign in, open a file, pay, or share a code. The name comes from “fishing”: throw out a lot of bait and see who bites. It comes by many routes, and some have their own names:",
      {table:[
        ["Name","Channel","Typical bait"],
        ["Phishing","Email","“Unusual sign-in detected. Verify your account.”"],
        ["[[smishing|Smishing]]","Text message or chat app","“Your parcel is held. Pay a small fee.”"],
        ["[[vishing|Vishing]]","Phone call","“This is your bank’s fraud team.”"],
        ["[[quishing|Quishing]]","QR code","A sticker over the real code on a parking meter."],
        ["[[spear-phishing|Spear phishing]]","Any, aimed at one person","Uses your name, your manager’s name or a real project."]
      ]},
      "You don’t need to remember the names. The tricks are the same in every channel. The UK NCSC lists five that scammers lean on:",
      {list:[
        "**Authority**: it claims to be from a bank, a government office, a doctor or your boss.",
        "**Urgency**: “within 24 hours”, “immediately”, or a threat of fines or closure.",
        "**Emotion**: it makes you panic, fear, hope or feel curious.",
        "**Scarcity**: something in short supply, such as tickets, a prize or a deal.",
        "**Current events**: tax season, a big news story, a recent data breach, holidays."
      ]},
      {key:"The feeling of “I must act right now” is itself the warning sign. Real organizations can wait while you check."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open your **Spam** or **Junk** folder again (Lesson 2). Pick two messages, open them without tapping anything inside, and write which of the five tricks each one uses. Expected: urgency and authority appear in almost every one."
    ]},
    {h:"Emails: names, addresses and attachments", body:[
      "Every email has a **display name** and an **address**. The display name is just text the sender typed. The address after the `@` shows the domain the email came from. It is much harder to fake convincingly, though it can use a look-alike domain (Lesson 7).",
      {ex:"From: Northwind Bank Security <alerts@northwind-bank-support.com>\nTo: you\nSubject: Unusual sign-in attempt – action required\n\nDear Customer,\nWe detected an unusual sign-in. To avoid suspension, verify your details within 24 hours:\n[ Verify my account ]\nAttachment: Statement_Oct.html", label:"Worked example: what’s wrong here?", mono:true},
      {list:[
        "The display name says the bank, but the address’s domain is `northwind-bank-support.com`, not `northwindbank.com`.",
        "“Dear Customer” is general. (A greeting with your name isn’t proof of safety, though: names leak in breaches.)",
        "Urgency and a threat: 24 hours, suspension.",
        "A button that hides where it goes.",
        "An attachment ending in `.html`, which opens a web page from your device, often a fake sign-in form."
      ]},
      {warn:"Be careful with attachments you didn’t expect: files that open web pages (`.html`, `.htm`), programs (`.exe`, `.msi`, `.apk`, `.dmg`), packed files that hide what is inside (`.zip`, `.iso`), and documents that ask you to “enable editing” or “enable content”. If it is unexpected, check with the sender another way before you open it."},
      "Scams at work often skip links and attachments. A message that seems to come from a manager or supplier asks for an urgent payment, gift cards, or a change of bank details. The defense is a rule: check any payment or bank-detail change by calling a number you already have, never one in the message.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "See a sender’s real address on your phone. Open any email. **Gmail app:** tap the sender’s name or picture. **iPhone Mail:** tap the sender’s name at the top. Expected: the full address appears, such as `news@shop.example.com`. Read its domain from the right."
    ]},
    {h:"Texts, calls, QR codes and cloned voices", body:[
      {list:[
        "**Texts.** Messages about parcels, unpaid tolls or fines, tax refunds or bank alerts, with a link. The same rules apply as for email; the address is just harder to check on a small screen.",
        "**Calls.** A caller claims to be your bank, the police, a tech company or the tax office. The number shown on your screen (**caller ID**) can be faked, so a familiar number proves nothing. Common asks: read out a code, move money to a “safe account”, or install an app that lets them control your device. Real organizations don’t do any of these.",
        "**QR codes.** A QR code is a link you can’t read. Fake stickers on parking meters, posters or restaurant tables can lead to fake payment pages. After scanning, your phone usually shows the address before opening it: check the domain.",
        "**Cloned voices and [[deepfake|deepfakes]].** A short clip of someone’s voice, for example from a video they posted, can be enough for AI tools to copy it. A call that sounds exactly like a relative in trouble may not be them. The US Federal Trade Commission (FTC) advises: don’t trust the voice. Hang up and call the person on a number you know is theirs.",
        "**“New number” messages.** A chat message from an unknown number says “Hi Mom, it’s me. I dropped my phone, this is my new number.” Soon it asks for money for an urgent bill, and says the person can’t talk on the phone. Check by calling your child or relative on their **old, known** number.",
        "**Moving you to another app.** Scams often start on a dating site, a marketplace, a job ad or social media, then push you to a private chat app, away from the platform’s protections. Fake investment and “earn money by rating products” job scams often work this way."
      ]},
      {warn:"Payment by gift card, cryptocurrency, bank transfer or a payment app to someone you haven’t met is a strong scam signal. Scammers choose these because the money is very hard to get back."},
      {tip:"Some families agree on a private check question or code word for urgent calls. A scammer with a cloned voice is unlikely to know it, as long as you never share it online or by message. Calling back on a known number is still the main check."}
    ]},
    {h:"The pause-and-check routine", body:[
      "You don’t need to be an expert to beat scams. You need one habit, every time a message asks you to act:",
      {ol:[
        "**Pause.** Notice the pressure. Urgency is a reason to slow down.",
        "**Don’t use anything in the message:** not its link, phone number, QR code or reply button.",
        "**Check through a route you already trust:** the official app, a bookmark, the number on your card or a past bill, or the person’s known number.",
        "**If it was real, it will still be there.** Your bank, the delivery company or your relative can wait five minutes."
      ]},
      {table:[
        ["If a message says…","Check by…"],
        ["Your bank account has a problem","Opening the bank’s app or calling the number on your card"],
        ["A parcel needs a fee","Using the tracking page from the shop you ordered from"],
        ["Your manager wants an urgent payment","Calling or messaging them on a known number, or in person"],
        ["A relative needs money now","Calling them on the number you already have"],
        ["Your device is infected (pop-up or call)","Closing the page, then running your device’s own security scan (Lesson 9)"]
      ]},
      "Then **report it**. Use your email app’s **Report spam** or **Report phishing** option (the names differ between apps), so the provider can block it for others. Many countries also have an official service, for example:",
      {list:[
        "**UK:** forward scam emails to `report@phishing.gov.uk` and scam texts to **7726**.",
        "**US:** forward scam texts to **7726** (SPAM), and report fraud at ReportFraud.ftc.gov.",
        "**Elsewhere:** search your government’s official website for its scam or cybercrime reporting service."
      ]},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Find your report button and your country’s reporting service. In the **Gmail app** on a phone, open a message, tap **⋮** (at the top right) and find **Report spam**; that is the option to use on a phone. **Report phishing** is in Gmail on a computer: open the message, select **⋮** beside **Reply**, and choose **Report phishing**. If a message pretends to be your bank, you can also forward it to the bank’s official reporting address, which you find on the bank’s own website. In **iPhone Mail**, tap the reply arrow or the folder icon and choose **Move to Junk**. Then search your government’s website for its scam-reporting service and save its address as a bookmark or contact.",
      "Expected: you know which button to press, and you have one saved address or number for reporting."
    ]}
   ],
   try:[
    {id:"t1u3-l4-x3", after:1, type:"spot", q:"Fatima receives this email. Tap every part that is a warning sign.", ask:"is a warning sign", parts:[
      "From: ", {t:"Northwind Bank", flag:false, why:"A display name matching the bank isn’t a warning sign by itself. It just isn’t proof, because anyone can type any display name. Check the address."},
      " <alerts@", {t:"northwind-bank-support.com", flag:true, why:"The sender’s domain isn’t `northwindbank.com`. A look-alike domain is a classic phishing sign."},
      ">\nTo: ", {t:"fatima.k@example.com", flag:false, why:"It is her real address, which is normal. Scammers often have real addresses from breaches, so it proves nothing either way."},
      "\nSubject: ", {t:"Final notice: account suspension", flag:true, why:"Threat plus urgency in the subject line, made to make her act before thinking."},
      "\n\n", {t:"Dear valued customer,", flag:true, why:"A general greeting. Her bank normally knows her name. (A greeting with her name wouldn’t prove it is real, though.)"},
      "\nWe noticed a sign-in from a new device. ", {t:"If this was you, no action is needed.", flag:false, why:"Real security alerts often say this. On its own it isn’t suspicious."},
      " Otherwise ", {t:"confirm your card number and PIN within 12 hours", flag:true, why:"No bank asks for your PIN, and the deadline is pressure. This is the real goal of the email."},
      " using the attached form: ", {t:"Secure_Form.html", flag:true, why:"An `.html` attachment opens a web page from her device, often a fake sign-in or card form."}
    ], why:"Whatever the email says, the safe move is the same: open the bank’s app or call the number on her card."},
    {id:"t1u3-l4-x4", after:2, type:"spot", q:"Mei gets this text. Tap the warning signs.", ask:"is a warning sign", parts:[
      {t:"ParcelPost:", flag:false, why:"A sender name is shown on many real texts. It isn’t a warning sign by itself, though it can be faked, so it isn’t proof either."},
      " Your parcel is on hold ", {t:"due to an unpaid fee of 1.45", flag:true, why:"A tiny fee seems harmless, which is the point: the real aim is your card details."},
      ". ", {t:"Pay within 12 hours", flag:true, why:"A short deadline creates urgency so you don’t stop to check."},
      " or it will be returned: ", {t:"parcelpost.redelivery-fee.top/p/88", flag:true, why:"The real domain is `redelivery-fee.top`, not the delivery company’s. “parcelpost” is only a subdomain."},
      ". ", {t:"Reply STOP to opt out.", flag:false, why:"Real marketing texts include this too, so it isn’t a warning sign. (Don’t reply to a suspected scam, though; replying shows your number is active.)"}
    ], why:"If Mei is expecting a parcel, she can check it on the shop’s or courier’s own site or app, not through this link."},
    {id:"t1u3-l4-x5", after:2, type:"spot", q:"A message arrives in a chat app from an unknown number. Tap the warning signs.", ask:"is a warning sign", parts:[
      {t:"Hi Dad, it’s me!", flag:true, why:"From an unknown number, a greeting that never says who is writing is the usual opening of this scam. Notice that “me” is never named."},
      " ", {t:"I dropped my phone, this is my new number.", flag:true, why:"A “new number” story explains why the message isn’t from the usual contact. It is the opening of a very common family scam."},
      " ", {t:"Can you pay a bill for me today? I’ll pay you back tomorrow.", flag:true, why:"An urgent request for money is the goal."},
      " ", {t:"I can’t talk, the mic is broken.", flag:true, why:"An excuse to stop you checking by voice, which would show the scam."},
      " ", {t:"Love you x", flag:false, why:"Affection is normal and also used by scammers, so on its own it proves nothing."}
    ], why:"The check: call the child on their **old, known** number, or ask a question only they could answer."},
    {id:"t1u3-l4-x7", after:2, type:"mcq", q:"Ana’s phone rings. It sounds exactly like her nephew: he has been in an accident, is scared, and needs money sent now by gift card. What should she do?", options:[
      {t:"Hang up and call her nephew, or another relative, on a number she already has.", ok:true, why:"Voices can be copied from short clips, so the voice proves nothing. Calling a known number is the check the FTC recommends. The gift-card request is another strong scam sign."},
      {t:"Send the money; the voice is definitely his.", why:"AI tools can copy a voice from a short recording. Urgency and gift cards are classic scam signs."},
      {t:"Ask the caller to confirm his birthday before sending money.", why:"Birthdays are often on social media or in breached data, so a scammer may know it. A call to a known number is a far stronger check."},
      {t:"Call back the number that just called her.", why:"Caller ID can be faked, and calling back that number may reach the scammer. Use a number she already has saved."}
    ]},
    {id:"t1u3-l4-x8", after:3, type:"sort", q:"Sort each action: is it a safe way to check a message, or does it rely on the message itself?", buckets:["Safe way to check","Relies on the message (unsafe)"], items:[
      {t:"Calling the number printed on the back of your bank card", b:0, why:"The number came from your bank before this message existed."},
      {t:"Calling the phone number given in the text", b:1, why:"If the text is a scam, so is its number."},
      {t:"Opening the company’s official app yourself", b:0, why:"You chose the route, so the scammer can’t control where it leads."},
      {t:"Tapping the link to “see if it looks real”", b:1, why:"Fake pages can be perfect copies. Visiting can also lead to a fake sign-in form or harmful download."},
      {t:"Typing the website address you already know into the browser", b:0, why:"You know where it goes, so it reaches the real site."},
      {t:"Scanning a QR sticker stuck over a parking meter’s original code", b:1, why:"Stickers can be placed by anyone. Use the payment method printed on the meter or the operator’s official app."}
    ]},
    {id:"t1u3-l4-x9", after:3, type:"explain", q:"Leila gets a text: “Your bank account will be suspended in 24 hours. Verify now:” followed by a link. Explain which pressure tricks it uses and how she should check it safely.", hint:"Name the tricks, then think about the pause-and-check routine.", model:"The text uses authority (it claims to be her bank) and urgency (24 hours, plus a threat of suspension). That feeling of “I must act now” is itself the warning sign. Leila should pause and not use anything in the message: not the link, number or reply. Instead she should check through a route she already trusts, such as opening the bank’s app or calling the number on her card. If there really is a problem, it will still be there in five minutes.", points:["Names authority or urgency as a trick being used", "Says the pressure to act fast is itself a warning sign", "Says not to use the message’s link, number or reply", "Says to check through a trusted route such as the bank’s app or the number on the card"]}
   ],
   apply:{intro:"Set up the people around you, too.", tasks:[
     {t:"Agree a check with family or colleagues (works on a phone, about 15 minutes)", how:["Talk with family about cloned-voice and “new number” scams.","Agree that any urgent money request is always checked by calling a known number. Consider a private code word or question, never written in a message.","At work or in a group, agree that any change of bank details or urgent payment is confirmed by phone on a known number."], write:"Who you talked to and what you agreed"}
   ], proof:"You can name the pressure tricks in a real message, find a sender’s real address, and you know where your report button is and who to report to."},
   read:[
     {book:"ncsc", where:"Background reading: NCSC “Phishing: Spot and report scam emails, texts, websites and calls” (linked from the Top tips collection)"},
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Common Cyber Threats” (phishing and social engineering)"}
   ]
  },
  /* ===================== LESSON 9 · Updates and safe apps ===================== */
  {id:"t1u3-l5", title:"Updates, safe apps and permissions", minutes:75,
   hook:{q:"A lock maker finds that one model of door lock opens with a hairpin, and sends owners a free replacement part. Which owners are now at most risk?", options:["Owners who fitted the new part straight away","Owners who never fitted it, now that the hairpin method is public","Owners of a different lock model","Nobody: the problem is fixed"], answer:1, reveal:"**The owners who never fitted it.** Once a fix is announced, burglars know exactly which locks to try. Software works the same way. This lesson covers updates, what to do if your device no longer gets them (including Windows 10), the protection already built into your devices, and which apps should get to see your location, camera and contacts."},
   goals:[
     "Explain what updates fix and why installing them soon matters",
     "Find out whether your phone and computer still get security updates",
     "Check the built-in protection on your devices and get apps only from safe places",
     "Review app permissions and decide what an app needs"
   ],
   learn:[
    {h:"Updates: fixing the locks", body:[
      {lead:"Every app and operating system has mistakes in it. Some of those mistakes are security holes. Updates are how they get fixed."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Typing on a phone takes 15 to 35% longer than most people think. Your turn 1 and 3 **work on a phone**; Your turn 2 **needs a computer** (skip it if you don’t have one).",
      "A [[vulnerability]] is a flaw in software that an attacker could use. A [[software-update|software update]] is a new version from the maker, and the part that fixes one flaw is called a [[patch]]. It is like the replacement part for the hairpin lock.",
      "Once a fix is published, attackers can study it to work out what the flaw was, then target everyone who hasn’t installed it. A flaw that attackers use before any fix exists is called a [[zero-day]]. Those are rare and usually aimed at important targets. The everyday risk is far more ordinary: devices running months-old software with flaws that were fixed long ago.",
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="t1u3-l5-mk2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M20,40 L320,40" stroke-width="2" marker-end="url(#t1u3-l5-mk2)"/><circle class="d-gold" cx="50" cy="40" r="8" stroke-width="2"/><text class="s" x="50" y="70" text-anchor="middle">flaw found</text><circle class="d-sage" cx="150" cy="40" r="8" stroke-width="2"/><text class="s" x="150" y="70" text-anchor="middle">fix published</text><circle class="d-rose" cx="250" cy="40" r="8" stroke-width="2"/><text class="s" x="250" y="70" text-anchor="middle">attackers study it</text><rect class="d-sage" x="20" y="100" width="300" height="52" rx="10" stroke-width="2"/><text x="170" y="122" text-anchor="middle">Updated soon after the fix:</text><text class="s" x="170" y="142" text-anchor="middle">the hole is closed before most attacks start</text><rect class="d-rose" x="20" y="166" width="300" height="52" rx="10" stroke-width="2"/><text x="170" y="188" text-anchor="middle">“Remind me later” for months:</text><text class="s" x="170" y="208" text-anchor="middle">a known, published hole stays open</text></svg>', alt:"A timeline: a flaw is found, a fix is published, then attackers study the fix. Below: a device updated soon after the fix has the hole closed before most attacks start. A device left for months keeps a known, published hole open.", cap:"Once a fix is public, the flaw is public too. Updating soon closes the gap."},
      {list:[
        "**Turn on automatic updates** for your operating system, browser and apps. The UK NCSC and CISA both list this in their top tips.",
        "**Restart when asked.** Many updates only take effect after a restart.",
        "**Update everything:** phones, computers, tablets, browsers and apps. Your home Wi-Fi router has built-in software too, called [[firmware]]. Many routers update themselves; if yours has an app, or a label with a web address, look there for “Firmware update”."
      ]},
      {warn:"Real updates come from your device’s own settings or official app store. A web page, pop-up, email or text telling you to download an “update” is a common way to spread malware. Close it and check for updates in Settings yourself."}
    ]},
    {h:"When updates stop: end of support", body:[
      "Every device eventually stops receiving security updates. This is called [[end-of-support|end of support]]. After that, new flaws are never fixed, so the device collects known holes over time. It may still work perfectly, which is why people don’t notice.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Find the date of your phone’s last security update:",
      {list:[
        "**Android:** **Settings → About phone → Android version**, then look for **Android security update** (on Samsung: **Settings → About phone → Software information**; names vary).",
        "**iPhone:** **Settings → General → About**, and look at **iOS Version**. Then **Settings → General → Software Update** shows whether a newer version is waiting."
      ]},
      "Expected: Android shows a date such as “November 1, 2026”; iPhone shows a version number. If the Android date is more than about three months old and no update is waiting, your phone may be near or past end of support. Search for your phone’s model name with “security updates” on the maker’s website.",
      {tip:"**Still on Windows 10?** Microsoft ended normal support for Windows 10 on October 14, 2025. Home users can still get security fixes through Microsoft’s Extended Security Updates (ESU) program, but only if they **enroll**. At the time of writing (late 2026), Microsoft says the home ESU program runs until **October 12, 2027**, and one way to enroll is free (back up your PC settings to your Microsoft account). Open **Settings → Update & Security → Windows Update** on that computer. If it shows **Enroll now**, enroll. If it says the PC no longer gets security updates, treat it as **unprotected**: do your banking and email on a phone or computer that still gets updates. Either way, ESU is only a short extension, so plan to move to a newer computer or system."},
      {h:"Your turn 2 · needs a computer · about 8 minutes"},
      "On a Windows laptop, open **Settings → System → About** and write the **Edition** (such as Windows 10 Home) and **Version** (such as 22H2). If it says Windows 10, open **Settings → Update & Security → Windows Update** and read the message at the top. Expected: for a home computer, a message that Windows 10 has reached end of support, plus either an **Enroll now** option, a note that the PC is enrolled in Extended Security Updates, or a note that it no longer gets security updates. Write down what it says. Unless it clearly says your PC still gets security updates, treat this laptop as unprotected: move banking and email to a device that still gets updates."
    ]},
    {h:"Built-in protection, and where apps come from", body:[
      "Every major system now includes malware protection, switched on. You don’t need to buy anything for a good starting point:",
      {table:[
        ["System","Built-in protection","Where to see it"],
        ["Windows 10 and 11","Windows Security, which includes Microsoft Defender Antivirus","Search the Start menu for **Windows Security**"],
        ["Mac","Checks apps before they open, and removes known malware","Runs by itself; keep updates on"],
        ["Android","Google Play Protect, which checks apps","**Google Play → your profile picture → Play Protect**"],
        ["iPhone","Apps are reviewed, and each app runs walled off from the others","Runs by itself; keep updates on"]
      ]},
      "The biggest thing *you* add is where you get software from. Install apps from your device’s official store or the developer’s own website. Avoid “free” copies of paid software and apps sent to you in messages: they are a classic way to deliver [[malware]].",
      {tip:"Fake virus warnings, often called [[scareware]], are web pages that say “Your computer is infected! Call this number.” Your real protection warns you in its own app or in system notifications, never on a web page with a phone number. Close the tab; if it won’t close, close the whole browser."}
    ]},
    {h:"App permissions: who gets what", body:[
      "Apps must ask before using sensitive things: your location, camera, microphone, contacts, photos, files and more. These are [[app-permissions|app permissions]]. Each time you tap Allow, the app keeps that access until you take it back.",
      "The question to ask is simple: **does this app need this to do the thing I use it for?**",
      {table:[
        ["App","Asks for","Sensible?"],
        ["A map app","Location while using the app","Yes: it can’t give directions without it."],
        ["A flashlight app","Contacts and location","No: a flashlight needs neither."],
        ["A video-call app","Camera and microphone","Yes, while in use."],
        ["A weather app","Exact location all the time","Usually no. “While using” and approximate location are enough."],
        ["A photo editor","All your photos","Often “selected photos only” is enough."]
      ]},
      {list:[
        "Prefer **“Allow only while using the app”** over “Always”.",
        "Prefer **approximate location** when an app only needs your town, not your exact address. Both iPhone and Android offer this choice.",
        "Review permissions every few months. Android can also remove permissions from apps you haven’t used for a while."
      ]},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Open your phone’s permission list for **Location**:",
      {list:[
        "**Android:** **Settings → Security & privacy → Privacy → Permission manager → Location** (names vary by phone maker; you can also search Settings for “permission”).",
        "**iPhone:** **Settings → Privacy & Security → Location Services**."
      ]},
      "Find one app set to **Allow all the time** (Android) or **Always** (iPhone) that doesn’t need it. Change it to **Allow only while using the app** or **While Using the App**. Expected: the list shows each app with its setting. Most people find at least one app with more access than it needs."
    ]}
   ],
   try:[
    {id:"t1u3-l5-x7", after:0, type:"sort", q:"Which of these “update” messages are trustworthy, and which are suspicious?", buckets:["Trustworthy","Suspicious"], items:[
      {t:"Settings → Windows Update shows updates ready to install", b:0, why:"Updates found by the system’s own settings come from the real source."},
      {t:"A web page says your browser is out of date and offers `update.exe` to download", b:1, why:"Browsers update themselves through their own settings. Download prompts on web pages are a common malware trick."},
      {t:"Your phone’s official app store lists updates for your installed apps", b:0, why:"App updates from the official store are the normal, safe route."},
      {t:"An email with an attached “security patch” from IT support you don’t recognize", b:1, why:"Patches aren’t sent as email attachments. Check with your organization’s real IT team another way."},
      {t:"A text saying “Update your banking app now” with a link", b:1, why:"Update apps from the official store, not through links in texts."},
      {t:"System Settings → General → Software Update on a Mac shows a macOS update", b:0, why:"That is the Mac’s own built-in update tool."}
    ]},
    {id:"t1u3-l5-x8", after:1, type:"explain", q:"Your friend keeps tapping “Remind me later” on security updates. Explain why installing them soon matters, and how to make that easy.", hint:"What can attackers learn from a fix once it is published?", model:"Every app and operating system has mistakes, and some are security holes. An update (a patch) fixes a flaw the company has found, like a lock maker sending a replacement part for a lock that opens with a hairpin. Once the fix is published, attackers can study it to work out what the flaw was, then target everyone who hasn’t installed it. So every day of delay leaves a known hole open. Turning on automatic updates and restarting when asked closes it quickly.", points:["Says updates fix security holes (flaws) in software", "Says attackers study a published fix to find the flaw", "Says devices that aren’t updated are the ones they target", "Suggests automatic updates or restarting when asked"]},
    {id:"t1u3-l5-x6", after:2, type:"mcq", q:"While reading a news site, Dmitri’s browser fills with a flashing page: “WARNING! Your computer is infected. Call support now on this number.” What is the best action?", options:[
      {t:"Close the tab or browser and don’t call the number.", ok:true, why:"This is scareware, a tech-support scam. Real protection warns through its own app or system notifications, not a web page with a phone number. He can run a scan with his built-in security app if he is worried."},
      {t:"Call the number, since it might be real Microsoft or Apple support.", why:"Real companies don’t put phone numbers in pop-up warnings. The caller would likely ask for payment or for control of his device."},
      {t:"Download the cleaning tool the page offers.", why:"The “tool” is often the malware itself."},
      {t:"Turn the computer off and never use that browser again.", why:"Too much. Closing the browser removes the page. The browser isn’t infected by a page like this."}
    ]},
    {id:"t1u3-l5-x3", after:2, type:"match", q:"Match each device to where you check its built-in protection.", pairs:[
      ["A Windows 10 laptop","The Windows Security app, from the Start menu","Windows Security includes Microsoft Defender Antivirus on both Windows 10 and 11."],
      ["An Android phone","Play Protect, in the Google Play app","Google Play Protect checks apps from Google Play and from other places."],
      ["A Mac","Nothing to open: keep automatic updates on","Macs check apps before they open and remove known malware by themselves; updates keep that protection current."],
      ["Any device showing a pop-up “virus warning” in the browser","Close the page; it isn’t your real protection","Real protection warns in its own app or system notifications, never on a web page."]
    ]},
    {id:"t1u3-l5-x4", after:3, type:"mcq", q:"Sione installs a free flashlight app. It asks for access to his contacts and his exact location. What should he do?", options:[
      {t:"Deny both, because a flashlight doesn’t need either.", ok:true, why:"Permissions should match what the app does. Contacts and location have nothing to do with a flashlight, so the app may be collecting data. If it won’t work without them, he can uninstall it and pick another."},
      {t:"Allow both; apps only ask for what they need.", why:"Apps often ask for more than they need, sometimes to collect and sell data. He decides."},
      {t:"Allow location but deny contacts.", why:"A flashlight needs neither. Location shows where he lives and goes."},
      {t:"Allow both, but only while he is using the app.", why:"“While using” is a good habit for permissions an app needs. A flashlight doesn’t need these at all."}
    ]}
   ],
   apply:{intro:"Check your phone and computer. About 30 minutes; you can do the phone today and the computer tomorrow.", tasks:[
     {t:"Check that updates are automatic", how:{
       win:["**Windows 10:** **Start → Settings → Update & Security → Windows Update**. **Windows 11:** **Start → Settings → Windows Update**.","Select **Check for updates** and install anything waiting. Restart if asked.","On Windows 10: a home computer gets security fixes only if it is enrolled in Extended Security Updates (at the time of writing, Microsoft says the program runs until October 12, 2027). If you see **Enroll now**, enroll. Read the Windows 10 note in this lesson."],
       mac:["Open **Apple menu → System Settings → General → Software Update**. Install any update shown.","Select the info button next to **Automatic Updates**, and make sure security responses and system files install automatically.","On recent macOS versions, also open **System Settings → Privacy & Security → Background Security Improvements** and turn on **Automatically Install**."],
       chromeos:["Open **Settings → About ChromeOS → Check for updates**. Restart when the update arrow appears.","This page also shows if your Chromebook has stopped getting updates."],
       phone:["iPhone: **Settings → General → Software Update**. Turn on **Automatic Updates**.","Android: usually **Settings → System → Software update** (Samsung: **Settings → Software update**; names vary).","Apps: in the App Store or Google Play, turn on automatic app updates."]
     }},
     {t:"Check your built-in protection", how:{
       win:["Search the Start menu for **Windows Security** and open it (Windows 10 and 11).","Look for green check marks. Open **Virus & threat protection** and run a **Quick scan**."],
       mac:["Protection runs by itself. In **System Settings → Privacy & Security**, under **Security**, keep **Allow applications from** set to the App Store, or to the App Store and known developers."],
       chromeos:["Protection is built in. Keep updates on, and install apps only from Google Play or the Chrome Web Store."],
       phone:["Android: open **Google Play**, tap your profile picture, then **Play Protect → Settings**, and check that **Scan apps with Play Protect** is on.","iPhone: keep iOS updated and install apps only from the App Store (in the EU, also from an approved app marketplace you trust)."]
     }},
     {t:"Review camera and microphone permissions", how:{
       win:["**Windows 10:** **Settings → Privacy**, then **Camera** and **Microphone** on the left. **Windows 11:** **Settings → Privacy & security → App permissions**."],
       mac:["Open **System Settings → Privacy & Security**. Check **Camera** and **Microphone**."],
       chromeos:["Open **Settings → Privacy and security → Privacy controls**. The wording varies with the version."],
       phone:["Do what you did in Your turn 3, but for **Camera** and **Microphone**. Turn off any app that has no reason to use them."]
     }}
   ], proof:"Your phone and computer have automatic updates on, you know whether each still gets security updates, built-in protection is active, and you have removed at least one permission an app didn’t need."},
   read:[
     {book:"ncsc", where:"“Install the latest software and app updates”"},
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Malware Detection Methods”"}
   ]
  },
  /* ===================== LESSON 10 · Locks, encryption and a lost phone ===================== */
  {id:"t1u3-l10", title:"Locks, encryption and a lost phone", minutes:70,
   hook:{q:"A thief steals a laptop, takes out its storage drive and plugs it into another computer. What decides whether they can read your files?", options:["Whether the laptop had a screen lock set","Whether the laptop’s storage was encrypted","Whether the laptop was switched off","Which antivirus you had installed"], answer:1, reveal:"**Whether it was encrypted.** A screen lock guards the front door, but taking the drive out walks around it. Device encryption scrambles everything stored, so it can’t be read without your sign-in. On most phones it is already on. This lesson covers locks, encryption and a step-by-step plan for a lost or stolen phone."},
   goals:[
     "Choose a strong screen lock and a short auto-lock time",
     "Explain what device encryption does and check that it is on",
     "Keep a recovery key safely",
     "Follow a plan for a lost or stolen phone"
   ],
   learn:[
    {h:"Screen locks", body:[
      {lead:"Devices get lost and stolen. Two settings decide whether that is an inconvenience or a disaster."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Typing on a phone takes 15 to 35% longer than most people think. Everything **works on a phone** except one Apply task that **needs a computer**.",
      "The first is a [[screen-lock|screen lock]]: the PIN, password, pattern, fingerprint or face that opens your device. Fingerprint and face are quick, but they always fall back to the PIN or password, so that is what really protects you. Two choices matter:",
      {list:[
        "**Length.** A 6-digit or longer PIN, or a password, is much stronger than a 4-digit PIN. A pattern can be watched from over your shoulder or read from finger marks on the screen.",
        "**Auto-lock time.** The device should lock itself after a minute or less without use. A phone left unlocked on a café table has no lock at all."
      ]},
      "How much stronger is 6 digits than 4? Count, as in Lesson 5. In code, `/` divides:",
      {code:['print(10 ** 4)','print(10 ** 6 / 10 ** 4)'].join("\n"), lang:"py", label:"pins.py", pylab:"pl-hello"},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Tap **Try in Python Lab** above the code. Before you run, guess the second number, then press **▶ Run**. You should see:",
      {ex:"10000\n100.0", label:"Expected output", mono:true},
      "A 4-digit PIN has 10,000 possibilities. A 6-digit PIN has 100 times as many. (Python writes `100.0` because dividing with `/` always gives a decimal number.) Phones also slow down or wipe after many wrong tries, so the extra digits buy a lot of time."
    ]},
    {h:"Device encryption", body:[
      "The second setting is **device encryption**. It scrambles everything stored on the device. Without your sign-in, the data can’t be read, even if someone takes out the storage chip or drive.",
      {table:[
        ["Device","Encryption","Good to know"],
        ["iPhone and iPad","Automatic","Turns on when you set a passcode."],
        ["Android","Usually automatic","Recent Android phones encrypt by default once a screen lock is set."],
        ["Windows 10 and 11","**Device encryption** on many laptops, including Home editions; **BitLocker** on Pro editions","Not every computer offers it. With a Microsoft account, the recovery key is saved to that account."],
        ["Mac","**FileVault**","Turn it on in **System Settings → Privacy & Security → FileVault**."],
        ["Chromebook","Automatic","Each user’s data is encrypted."]
      ]},
      "Encryption on a computer comes with a [[recovery-key|recovery key]]: a long code that opens the drive if you forget your password or the computer asks for it after a repair.",
      {warn:"Encryption works both ways. If you lose your password **and** your recovery key, nobody, including the manufacturer, can open your data. Keep the recovery key somewhere other than the device, and keep backups (see {{rule-321}})."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Check your phone’s lock:",
      {list:[
        "**iPhone:** **Settings → Face ID & Passcode** (or **Touch ID & Passcode**). Near the bottom it says **Data protection is enabled**. Then **Settings → Display & Brightness → Auto-Lock**.",
        "**Android:** **Settings → Security** (or **Security & privacy**) **→ Screen lock**. Then **Settings → Display → Screen timeout**."
      ]},
      "Expected: a PIN or password is set, and auto-lock is 1 minute or less. If your PIN has 4 digits, change it to 6 or more now. If auto-lock is longer than a minute, shorten it."
    ]},
    {h:"A plan for a lost or stolen phone", body:[
      "Your phone holds your second step, your password manager and your chat apps. If it goes missing, act in this order:",
      {ol:[
        "**Find, lock or erase it from another device.** Use **Find My** (iPhone) at icloud.com/find, or **Find Hub** (Android) at google.com/android/find. You can show it on a map, lock it with a message, or erase it if it won’t come back.",
        "**Call your mobile company** to block the SIM, so nobody can receive your text codes.",
        "**Change your main email password** from another device, and check that your second step still works (use recovery codes if needed, Lesson 5).",
        "**Sign the lost phone out** of your accounts from another device (Lesson 12 shows where).",
        "**Tell your bank** if banking apps were on the phone."
      ]},
      "This only works if [[find-my-device|Find My or Find Hub]] was on **before** the phone went missing.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Check that finding is on:",
      {list:[
        "**iPhone:** **Settings → [your name] → Find My → Find My iPhone**.",
        "**Android:** **Settings → Security → Find Hub** (on some phones **Security & privacy**, or **Settings → Google → All services → Find Hub**) and check that **Allow device to be located** is on (on Samsung, also **Settings → Security and privacy → Lost device protection**; names vary, so you can also search Settings for “Find”)."
      ]},
      "Expected: the setting is **On**. Then write the two web addresses from the plan on the paper with your recovery codes, because you can’t look them up on a phone you have lost."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“My fingerprint is my lock.”** The PIN or password behind it is the real lock, because the fingerprint always falls back to it.",
        "**“A screen lock protects the data if the drive is taken out.”** Only encryption does that.",
        "**“Encryption slows everything down.”** On modern phones and computers it is built into the hardware and you won’t notice it.",
        "**“If I lose my phone, I’ll just buy a new one.”** The phone is replaceable; the accounts on it need the plan above, quickly."
      ]}
    ]}
   ],
   try:[
    {id:"t1u3-l10-x1", after:0, type:"mcq", q:"Which screen-lock setup protects Kenji’s phone best if it is stolen?", options:[
      {t:"A 6-digit PIN with fingerprint unlock, and auto-lock after 30 seconds", ok:true, why:"Right. The longer PIN is what the fingerprint falls back to, and a short auto-lock means the phone is rarely left open."},
      {t:"A 4-digit PIN with fingerprint unlock, and auto-lock after 10 minutes", why:"A 4-digit PIN has 100 times fewer possibilities, and 10 minutes leaves the phone open for a long time."},
      {t:"A swipe pattern, because it is quick to draw", why:"Patterns can be watched over your shoulder or read from finger marks on the screen."},
      {t:"No lock, but a strong password on every app", why:"An open phone gives the thief your messages, email codes and password manager prompts. The screen lock comes first."}
    ]},
    {id:"t1u3-l10-x2", after:1, type:"sort", q:"Ifeoma turns on FileVault on her Mac and gets a recovery key. Where is it sensible to keep it?", buckets:["Sensible","Not sensible"], items:[
      {t:"Printed and kept with her important papers at home", b:0, why:"She can reach it if the Mac won’t open, and it isn’t stored online."},
      {t:"In her password manager, which she can open on her phone", b:0, why:"Fine: it is away from the Mac and protected by her primary passphrase."},
      {t:"Only in a text file on the Mac’s desktop", b:1, why:"If the Mac is locked, the file is locked inside it. The key must be kept away from the device it opens."},
      {t:"On a sticky note inside the laptop bag", b:1, why:"A thief who takes the bag gets the laptop and the key together."}
    ]},
    {id:"t1u3-l10-x3", after:2, type:"order", q:"Lin’s phone is stolen on the bus. Put her first steps in order.", items:[
      {t:"Lock or erase the phone from another device using Find My or Find Hub", why:"First stop anyone using the phone itself."},
      {t:"Call her mobile company to block the SIM", why:"Next stop text codes going to the thief’s hands."},
      {t:"Change her main email password from another device", why:"Email resets other accounts, so it comes before the rest."},
      {t:"Sign the phone out of her other accounts and tell her bank", why:"Finally remove the phone’s access everywhere else."}
    ]}
   ],
   apply:{intro:"Lock and encrypt your devices. About 20 minutes.", tasks:[
     {t:"Lock your computer too", how:{
       win:["**Windows 10:** **Settings → Accounts → Sign-in options**. **Windows 11:** the same path. Set up a PIN or Windows Hello.","Set the screen to turn off and lock after a few minutes: **Settings → System → Power & sleep** (Windows 10) or **Power & battery** (Windows 11)."],
       mac:["**System Settings → Lock Screen**: require a password soon after sleep or the screen saver starts."],
       chromeos:["**Settings → Privacy and security → Lock screen and sign-in**: require a password or PIN when waking from sleep."],
       phone:["You did this in Your turn 2. If you have a tablet, do the same there."]
     }},
     {t:"Check computer encryption (needs a computer, about 10 minutes)", how:{
       win:["**Windows 10:** **Settings → Update & Security → Device encryption**. **Windows 11:** **Settings → Privacy & security → Device encryption**.","If you only see BitLocker, search the Start menu for **Manage BitLocker**. If neither appears, your computer or edition may not offer it; then keep important files in an encrypted cloud account or on your phone.","Find your recovery key: with a Microsoft account, it is listed at `account.microsoft.com/devices/recoverykey`. Write it on paper and keep it at home."],
       mac:["Open **System Settings → Privacy & Security → FileVault**. Turn it on if it is off, and keep the recovery key away from the Mac."],
       chromeos:["Nothing to do: your data is encrypted automatically."],
       phone:["Phones encrypt automatically once a PIN or password is set (Your turn 2). Do this task on a computer if you have one."]
     }}
   ], proof:"Your phone has a 6-digit or longer PIN, a short auto-lock, encryption and finding turned on, and you have the lost-phone plan written on paper."},
   read:[
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Securing Information and Communication” (encryption)"}
   ]
  },
  /* ===================== LESSON 11 · Public Wi-Fi ===================== */
  {id:"t1u3-l11", title:"Public Wi-Fi, HTTPS and VPNs", minutes:60,
   hook:{q:"Older advice said: “Never use public Wi-Fi.” Is that still the best advice today?", options:["Yes: public Wi-Fi lets anyone read everything you send","No: most sites now scramble the connection, but a few risks remain","No: public Wi-Fi has no risks at all now","Only if you have a VPN"], answer:1, reveal:"**Mostly out of date.** Most websites and apps now scramble the connection all the way to the site, so the network can’t read what you type. But fake hotspots and fake pages still work. This lesson explains HTTPS, fake hotspots and what a VPN really does."},
   goals:[
     "Explain what HTTPS protects on public Wi-Fi, and what the network can still see",
     "Recognize fake hotspots and risky Wi-Fi sign-in pages",
     "Explain what a VPN does and doesn’t do",
     "Check the padlock and your saved networks"
   ],
   learn:[
    {h:"What HTTPS protects", body:[
      {lead:"Cafés, airports, libraries and hotels offer public Wi-Fi. It is usually fine to use, because of three letters: HTTPS."},
      "**Time for this lesson:** about 15 minutes of reading and about 45 minutes of practice: three Your turn tasks, the Try questions and the check questions. Typing on a phone takes 15 to 35% longer than most people think. Your turn 1 and 2 **work on a phone**; Your turn 3 **needs a computer**.",
      "[[public-wifi|Public Wi-Fi]] is a wireless network shared by the public. [[https|HTTPS]] is the secure way a browser talks to a website. The padlock in the address bar means the connection is [[encryption|encrypted]]: scrambled so that only your device and the website can read it. Most websites and apps now use it.",
      "On public Wi-Fi, the network owner, or anyone spying on it, can generally see **which sites** you connect to and when. They can’t see the pages you read, what you type or your passwords. The US Federal Trade Commission’s consumer advice says public Wi-Fi is usually safe to use for this reason.",
      {fig:'<svg viewBox="0 0 340 398"><defs><marker id="t1u3-l5-mk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="18.9" y="8" width="170" height="40" rx="10" stroke-width="2"/><text x="103.9" y="33" text-anchor="middle">Your device</text><path class="d-ink" d="M103.9,49 L103.9,71" stroke-width="2" marker-end="url(#t1u3-l5-mk)"/><rect class="d-gold" x="18.9" y="74" width="170" height="52" rx="10" stroke-width="2"/><text x="103.9" y="96" text-anchor="middle">Café Wi-Fi</text><text class="s" x="103.9" y="115" text-anchor="middle">sees: site name, time</text><path class="d-ink" d="M103.9,127 L103.9,147" stroke-width="2" marker-end="url(#t1u3-l5-mk)"/><rect class="d-panel" x="18.9" y="150" width="170" height="40" rx="10" stroke-width="2"/><text x="103.9" y="175" text-anchor="middle">Internet</text><path class="d-ink" d="M103.9,191 L103.9,213" stroke-width="2" marker-end="url(#t1u3-l5-mk)"/><rect class="d-sage" x="18.9" y="216" width="170" height="40" rx="10" stroke-width="2"/><text x="103.9" y="241" text-anchor="middle">Website</text><path class="d-rose" d="M194.6,28 H209.7 M209.7,28 V236 M194.6,236 H209.7" stroke-width="3"/><text x="219.1" y="100">HTTPS: pages,</text><text x="219.1" y="118">typing and</text><text x="219.1" y="136">passwords are</text><text x="219.1" y="154">encrypted</text><text x="219.1" y="172">end to end</text><text x="13.2" y="286">With a VPN:</text><rect class="d-soft" x="13.2" y="298" width="188.9" height="46" rx="23" stroke-width="2"/><text class="s" x="107.7" y="317" text-anchor="middle">encrypted tunnel:</text><text class="s" x="107.7" y="334" text-anchor="middle">Wi-Fi sees only “VPN”</text><rect class="d-panel" x="213.4" y="300" width="113.3" height="42" rx="8" stroke-width="2"/><text class="s" x="270.1" y="325" text-anchor="middle">VPN company</text><text class="s" x="170" y="368" text-anchor="middle">The VPN company can now see which sites</text><text class="s" x="170" y="386" text-anchor="middle">you visit instead of the Wi-Fi owner.</text></svg>', alt:"Your device connects through café Wi-Fi and the internet to a website. HTTPS encrypts the content all the way from device to website. The Wi-Fi can see only the site name and time. With a VPN, an encrypted tunnel runs from the device to the VPN company. The Wi-Fi then sees only the VPN, but the VPN company can see which sites you visit.", cap:"HTTPS protects what you send. A VPN also hides where you are going from the local network, and moves that view to the VPN company."},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Open any website you use, such as your bank or a news site. Tap the icon at the left of the address bar (a padlock, or a small settings icon in newer Chrome). Expected: a message such as **Connection is secure**. On a page without HTTPS, browsers say **Not secure** instead. Don’t type anything private on such a page."
    ]},
    {h:"The risks that remain", body:[
      {list:[
        "**Fake hotspots.** Anyone can name a network “Airport Free WiFi”. A [[fake-hotspot|fake hotspot]] can show a sign-in page asking for personal or card details. Ask staff for the real network name. Be suspicious of a Wi-Fi sign-in page that wants more than an email address or a room number.",
        "**Sites and apps without HTTPS.** Rare now, but anything sent without encryption can be read on the network. Browsers mark these pages as “Not secure”.",
        "**Sharing on laptops.** Make sure file sharing isn’t open to everyone. On Windows, set any network outside your home to **Public network**, which turns off sharing (Your turn 3 shows how).",
        "**Phishing still works anywhere.** HTTPS protects the connection, not your judgment. A scam site has a padlock too (Lesson 7)."
      ]},
      "A simple alternative on public Wi-Fi is your phone’s own mobile data, or its **hotspot** (sharing your phone’s connection with your laptop).",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Look at the Wi-Fi networks your phone remembers. **iPhone:** **Settings → Wi-Fi**, then tap **Edit** (top right). **Android:** **Settings → Network & internet → Internet** (or **Connections → Wi-Fi**), then **Saved networks**. Remove (**Forget**) any public network you won’t use again. Expected: a list of networks, often with old cafés, hotels or airports. Fewer saved public networks means fewer automatic joins to a network with the same name."
    ]},
    {h:"What a VPN does and doesn’t do", body:[
      "A [[vpn|VPN (virtual private network)]] creates an encrypted tunnel from your device to the VPN company’s servers. Your traffic then goes out to the internet from there.",
      {table:[
        ["A VPN does","A VPN doesn’t"],
        ["Hide which sites you visit from the local Wi-Fi and your internet provider","Stop phishing, scams or fake websites"],
        ["Change the internet address ([[ip-address|IP address]]) that websites see","Protect you from malware you download"],
        ["Help on networks you don’t trust, or when a workplace or school requires one","Make you anonymous: sites you sign in to still know it is you"],
        ["Move your trust to the VPN company","Protect you if the VPN company itself is careless or dishonest"]
      ]},
      "So a VPN is a tool for particular needs, not a must-have shield. If you use one, choose a well-known provider, and be careful with free VPNs when you can’t see how they make money.",
      {h:"Your turn 3 · needs a computer · about 6 minutes"},
      "On a Windows laptop, connect to Wi-Fi, then check the network type. **Windows 10:** **Settings → Network & Internet → Wi-Fi**, select the network name, and look under **Network profile**. **Windows 11:** **Settings → Network & internet → Wi-Fi → [network] properties**. Expected: **Public** for any network outside your home. **Private** is only for your home network. Change it if it is wrong."
    ]}
   ],
   try:[
    {id:"t1u3-l5-x1", after:0, type:"mcq", q:"At an airport, Kofi signs in to his email website over the free Wi-Fi. The page shows a padlock. What can the airport’s network owner generally see?", options:[
      {t:"Which site he connected to, but not his password.", ok:true, why:"HTTPS encrypts the content between his device and the email site. The network can generally see that he connected to that site and roughly when, but not what he typed or read."},
      {t:"Everything, including his password, because public Wi-Fi isn’t encrypted.", why:"Even if the Wi-Fi itself has no password, HTTPS encrypts the connection from his device all the way to the site."},
      {t:"Nothing at all, not even which site he visited.", why:"The site name is usually still visible to the network. Hiding that is what a VPN adds."},
      {t:"Only his password, but not the site name.", why:"It is the other way round: the site name is visible, but the password is encrypted."}
    ]},
    {id:"t1u3-l11-x1", after:1, type:"sort", q:"Femi joins a hotel’s Wi-Fi and sees a sign-in page. Which requests are normal, and which are warning signs?", buckets:["Normal for Wi-Fi sign-in","Warning sign"], items:[
      {t:"Your room number and last name", b:0, why:"Hotels often check that you are a guest this way."},
      {t:"Accept the network’s terms of use", b:0, why:"A common, harmless step on public networks."},
      {t:"Your card number “to confirm you are a guest”", b:1, why:"A Wi-Fi page that wants card details may be a fake hotspot. Ask reception for the real network name."},
      {t:"Your email password", b:1, why:"No Wi-Fi network needs your email password. This is phishing."},
      {t:"An access code printed on your key card", b:0, why:"A code the hotel gave you directly is a normal way to join."}
    ]},
    {id:"t1u3-l5-x2", after:2, type:"sort", q:"Sort each statement about VPNs.", buckets:["A VPN does this","A VPN doesn’t do this"], items:[
      {t:"Hides which sites you visit from the local Wi-Fi network", b:0, why:"The local network sees only an encrypted connection to the VPN company."},
      {t:"Stops you from typing your password into a phishing site", b:1, why:"A VPN protects the route, not your judgment. A fake site works just as well through a VPN."},
      {t:"Makes you completely anonymous online", b:1, why:"Sites you sign in to still know who you are, and the VPN company can see where your traffic goes."},
      {t:"Changes the internet address (IP address) that websites see", b:0, why:"Websites see the VPN server’s address instead of yours."},
      {t:"Protects you from malware in a file you download", b:1, why:"A harmful file arrives just the same through the tunnel. Built-in protection and care about sources help instead."},
      {t:"Means trusting the VPN company with information about your browsing", b:0, why:"You move the view of your traffic from the Wi-Fi owner or internet provider to the VPN company."}
    ]}
   ],
   apply:{intro:"Set up good habits for the next time you are out.", tasks:[
     {t:"Decide your public Wi-Fi rule (works on a phone, about 5 minutes)", how:["Write one sentence for yourself, for example: “On public Wi-Fi I use HTTPS sites and my own apps; for banking I use mobile data.”","If your phone plan has little data, note which places you trust (home, work, a library whose network name you checked)."], write:"Your rule"},
     {t:"Turn off automatic joining for open networks (works on a phone, about 5 minutes)", how:["iPhone: in **Settings → Wi-Fi**, set **Ask to Join Networks** to **Ask** or **Notify**.","Android: in Wi-Fi settings, look for **Connect to public networks** or **Turn on Wi-Fi automatically** and turn off what you don’t want (names vary)."]}
   ], proof:"You can explain what the Wi-Fi owner can and can’t see with HTTPS, you have removed old public networks, and you know what a VPN does and doesn’t do."},
   read:[
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Securing Information and Communication”"}
   ]
  },
  /* ===================== LESSON 12 · When something goes wrong ===================== */
  {id:"t1u3-l12", title:"When something goes wrong", minutes:75,
   hook:{q:"Tariq’s friends say they got a strange message “from him”. He can still sign in to his email. What should he look for in his email settings?", options:["A new profile picture","A rule that sends copies of his mail to an address he doesn’t know","Whether his storage is nearly full","His email signature"], answer:1, reveal:"**A forwarding rule he didn’t make.** Attackers who get into an email account often add one, so they keep reading your mail even after you change the password. This lesson shows where those settings are, how to see every device signed in to your account, and one plan to follow, in order, if something goes wrong."},
   goals:[
     "Recognize the signs of a hacked account",
     "Find forwarding rules, filters and signed-in devices in your email account",
     "Follow one first-hour plan, in order",
     "Know what to do if you clicked, typed a password, paid or shared a code, and how to report it"
   ],
   learn:[
    {h:"Signs of a hacked account", body:[
      {lead:"Everyone can be caught. What matters is noticing early and acting calmly, without embarrassment."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply task. Typing on a phone takes 15 to 35% longer than most people think. Your turn 1 is easiest **on a computer**, and **works on a phone** in the browser’s desktop view.",
      "Signs that someone else is in your account include:",
      {list:[
        "You can’t sign in, or your password or security settings changed without you.",
        "Friends receive messages or posts you didn’t send.",
        "You get alerts about sign-ins from places or devices you don’t know.",
        "Emails you expected never arrive, or replies appear that you didn’t write.",
        "Payments or orders you don’t recognize."
      ]},
      "Attackers try to **stay** in an account after you notice. In email, the two most common ways are rules and sessions:",
      {list:[
        "A [[forwarding-rule|forwarding rule]] is a setting that automatically sends copies of your mail to another address. A **filter** (some apps say **rule**) can do the same, or delete certain emails, such as password-reset messages, before you see them.",
        "A [[sign-in-session|session]] is a device or browser that stays signed in to your account. An attacker’s session can stay signed in even after you change your password, until you sign it out."
      ]}
    ]},
    {h:"Check your email for rules", body:[
      "These settings are often hidden in phone apps, so check them in a browser.",
      {list:[
        "**Gmail:** in a browser, open **mail.google.com**, then **⚙ Settings → See all settings**. Check the **Forwarding and POP/IMAP** tab, then the **Filters and Blocked Addresses** tab.",
        "**Outlook.com:** in a browser, open **outlook.com**, then **⚙ Settings → Mail**. Check **Forwarding**, then **Rules** (wording varies a little).",
        "**iCloud Mail:** in a browser, open **icloud.com/mail**, then the settings menu, and check **Rules** and forwarding."
      ]},
      {h:"Your turn 1 · easiest on a computer; works on a phone · about 10 minutes"},
      "Check your main email for forwarding and filters. On a phone, open your browser, go to the address above, then turn on the desktop view: in **Chrome**, tap **⋮** and tick **Desktop site**; in **Safari**, tap the page menu in the address bar (the **ᴀA** icon, or **⋯** on newer versions) and choose **Request Desktop Website**.",
      "Expected: forwarding says **Disable forwarding** is selected (Gmail) or forwarding is off, and every filter or rule is one you made yourself. Most people have none. If you find forwarding to an address you don’t know, write the address down, then follow the plan in this lesson."
    ]},
    {h:"See who is signed in", body:[
      "Your account’s security page lists every device and browser that is signed in, usually with the place and time it was last used.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {list:[
        "**Google:** **myaccount.google.com → Security & sign-in → Your devices → Manage all devices**. Tap a device to see its details and **Sign out**.",
        "**Microsoft:** **account.microsoft.com → Security**. Open **Sign-in activity** to see recent sign-ins. Microsoft doesn’t list devices to sign out one by one; to sign out everywhere, open **Manage how I sign in** and look for **Sign out everywhere**.",
        "**Apple Account:** **Settings → [your name]**, and scroll down to the list of devices. Tap one to remove it."
      ]},
      "Expected: a list of your phone, your computer and perhaps a tablet or an old phone. Write down any device you don’t recognize, and any old phone you no longer have. Sign out old devices you no longer use."
    ]},
    {h:"Your first-hour plan", body:[
      "If you see the signs, work through this list **in order**. It follows the UK NCSC’s guidance on recovering a hacked account. Use the same list if you only typed your password into a fake page: you can still sign in, so step 1 is quick.",
      {ol:[
        "**Get in.** Sign in on the real site by typing its address yourself. If you are locked out, use the provider’s official account-recovery page. Recovery codes help here.",
        "**Check your email settings.** Remove forwarding rules, filters, and recovery phone numbers or addresses you don’t recognize, so nothing is secretly copied to the attacker.",
        "**Change the password** to a new one used nowhere else, and change it on any other account that used the same password.",
        "**Sign out all other devices and sessions.** Do this after the password change; otherwise someone could sign straight back in with the old password.",
        "**Turn on two-step verification**, or add a passkey.",
        "**Update your devices**, and run a scan with your built-in security software if you think malware was involved.",
        "**Tell your contacts** that recent messages from your account may not be from you.",
        "**Check your bank and shopping accounts** for payments you don’t recognize.",
        "**Report it** if you lost money: to your bank, and to your country’s fraud or cybercrime reporting service."
      ]},
      {tip:"Write this plan on paper now, with your bank’s official phone number (from your card) and where your recovery codes are. In a stressful moment, a list on paper is easier than remembering."}
    ]},
    {h:"If you clicked, typed, paid or shared", body:[
      "Different slips need different first moves. Do what applies to you:",
      {table:[
        ["What happened","Do this now"],
        ["You typed a password into a fake page","Follow the first-hour plan above, starting at step 1."],
        ["You gave card or bank details, or paid","Call your bank or card company right away, using the number on your card or in its app. Fast action gives the best chance of stopping or getting back payments."],
        ["You opened an attachment or installed something","Disconnect from the internet. Run a full scan with your built-in security app. Install updates. Remove any app you installed because someone asked you to. Then follow the plan from a different device."],
        ["You shared a code or let someone control your device","Follow the plan for that account, and tell your bank if money accounts could be involved."]
      ]},
      {warn:"Beware of “recovery” offers afterwards. Someone who contacts you promising to get your money back for a fee is very often the same scammers trying again."},
      {h:"Your turn 3 · on paper · about 10 minutes"},
      "Write your own first-hour plan on one sheet of paper: the nine steps in short words, your bank’s phone number from your card, where your recovery codes are, the Find My or Find Hub address from Lesson 10, and your country’s reporting service from Lesson 8. Keep it with your important papers.",
      "Expected: one page you could follow without your phone. Check it against the list above: is “sign out other devices” after “change the password”?"
    ]}
   ],
   try:[
    {id:"t1u3-l12-x1", after:0, type:"mcq", q:"Which of these are signs that someone else may be in your email account? Choose all that apply.", options:[
      {t:"Friends get messages from you that you didn’t send", ok:true, why:"A classic sign: the attacker is using your account to scam people who trust you."},
      {t:"A sign-in alert from a city you have never been to", ok:true, why:"Unknown sign-ins are worth checking at once in your security page."},
      {t:"Password-reset emails you were expecting never arrive", ok:true, why:"A filter may be deleting them before you see them."},
      {t:"Your inbox has more newsletters than last month", why:"More newsletters usually means you signed up for more, not that someone is in your account."},
      {t:"The email app asks you to update it from the app store", why:"App updates from the official store are normal."}
    ]},
    {id:"t1u3-l4-x6", after:3, type:"order", q:"Kenji realizes he typed his email password into a fake sign-in page five minutes ago. He can still sign in. Put these three steps in the order the plan gives.", items:[
      {t:"Open his email provider’s real site by typing the address himself, and sign in.", why:"Step 1 of the plan: get in through a route he controls, never the link from the fake message."},
      {t:"Change the password to a new one used nowhere else.", why:"This makes the stolen password useless."},
      {t:"Sign out all other devices and sessions.", why:"This has to come after the change. If he signed everyone out first, the attacker could sign straight back in with the old password."}
    ]},
    {id:"t1u3-l5-x5", after:3, type:"order", q:"Lucía’s email account has been taken over and she is locked out. Put these four steps in the order of the first-hour plan.", items:[
      {t:"Use the provider’s official recovery page to get back into the account", why:"Everything else depends on having control of the account."},
      {t:"Remove forwarding rules and recovery details she doesn’t recognize", why:"Attackers add these to keep access. Clear them so nothing is secretly copied to the attacker."},
      {t:"Change the password, and any other account that used the same one", why:"This makes the stolen password useless everywhere."},
      {t:"Tell her contacts that recent messages may not be from her", why:"Once the account is secure, limit the harm to people who may get scam messages."}
    ]},
    {id:"t1u3-l12-x2", after:4, type:"match", q:"Match each slip to the best first move.", pairs:[
      ["Typed card details into a fake parcel page","Call the bank on the number on the card","Speed gives the best chance of blocking the card and stopping payments."],
      ["Opened an unexpected attachment that asked to “enable content”","Disconnect from the internet and run a full scan","Stop anything harmful from sending data, then check the device."],
      ["Typed the email password into a fake sign-in page","Sign in on the real site and follow the first-hour plan","Make the stolen password useless before it is used."],
      ["Got a call offering to recover lost money for a fee","End the call: it is likely the same scammers","Recovery offers after a scam are a common second scam."]
    ]}
   ],
   apply:{intro:"Leave your accounts clean and your plan ready.", tasks:[
     {t:"Clean up your main email account (works on a phone, about 15 minutes)", how:["Sign out every device you don’t recognize or no longer use (Your turn 2).","Remove any forwarding, filter or rule you didn’t make (Your turn 1).","Check that the recovery phone and email are yours (Lesson 5).","Do the same for your second most important account."], write:"What you removed or changed"},
     {t:"Bookmark the help pages (works on a phone, about 5 minutes)", how:["Search your email provider’s help site for its “hacked account” or “account recovery” page and bookmark it.","Do the same for your bank’s fraud page or phone number."]}
   ], proof:"You have checked your email for rules you didn’t make, signed out devices you don’t use, and you have a one-page first-hour plan on paper."},
   read:[
     {book:"ncsc", where:"Background reading: NCSC “Recovering a hacked account” (linked from the Top tips collection)"},
     {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”, subsection “Common Cyber Threats”"}
   ]
  }
  ],
  checkpoint:["t1u3-q02","t1u3-q04","t1u3-q10","t1u3-q15","t1u3-q21","t1u3-q52","t1u3-q28","t1u3-q30","t1u3-q39","t1u3-q43","t1u3-q41","t1u3-q44"],
  cpBank:[
    {id:"t1u3-cp01", lesson:"t1u3-l6", level:1, q:"During exam week, a school’s online schedule system is knocked offline for a whole day. Nobody’s data was read or changed. Which corner of the CIA triad was damaged?", options:[
      {t:"Confidentiality", why:"Confidentiality is broken when the wrong people can see information. Here nobody read anything."},
      {t:"Integrity", why:"Integrity is broken when information is changed or made wrong. Nothing was changed."},
      {t:"Availability", ok:true, why:"Availability means you can use the information when you need it. Students and staff couldn’t reach the schedule."},
      {t:"None, because no data was stolen", why:"An attack doesn’t have to steal data to do harm. Stopping people using a system damages availability."}
    ]},
    {id:"t1u3-cp02", lesson:"t1u3-l3", level:1, q:"Lin signs in to her bank with a password, then types a code from an authenticator app on her phone. Which two kinds of factor is she using?", options:[
      {t:"Something she knows and something she is", why:"Nothing here uses her face or fingerprint. The code comes from the phone she carries."},
      {t:"Something she knows and something she has", ok:true, why:"The password is something she knows. The authenticator app on her phone is something she has."},
      {t:"Two things she knows: a password and a code", why:"She doesn’t memorize the code. It is produced by the app on the phone she has with her."},
      {t:"Two things she has", why:"The password is a secret in her head, so it counts as something she knows."}
    ]},
    {id:"t1u3-cp03", lesson:"t1u3-l10", level:1, q:"Ifeoma’s laptop is stolen from her car. Which setting means the thief can’t read her files, even by taking out the drive?", options:[
      {t:"Device encryption, such as FileVault or BitLocker", ok:true, why:"Encryption scrambles everything on the device. Without her sign-in or recovery key, the data is unreadable."},
      {t:"Built-in antivirus, such as Microsoft Defender", why:"Antivirus finds and blocks malware. It doesn’t stop someone reading a removed drive."},
      {t:"A VPN app that hides her internet traffic", why:"A VPN protects traffic as it travels over a network. It does nothing for files stored on a stolen laptop."},
      {t:"Automatic updates", why:"Updates fix security holes in software. They don’t scramble stored files."}
    ]},
    {id:"t1u3-cp04", lesson:"t1u3-l2", level:2, q:"A generator gives Gaurav the passphrase `violin tundra pepper socket`. He swaps “socket” for “cricket”, because he loves cricket. What is the problem?", options:[
      {t:"No problem; any four words make an equally strong passphrase, whatever they are", why:"The strength math only holds when the words are picked by chance. Chosen words are easier to predict."},
      {t:"The passphrase is now too short", why:"It still has four words. The issue is that one word was chosen for meaning, not at random."},
      {t:"Passphrases must include a symbol to count as strong", why:"Current guidance says length and randomness do the real work. Symbols are optional."},
      {t:"A word chosen for its meaning is less random, so it is easier to guess", ok:true, why:"Words must be kept as the generator chose them. Swapping in a favorite word adds something an attacker might predict."}
    ]},
    {id:"t1u3-cp05", lesson:"t1u3-l7", level:2, q:"Nour taps a link in an email to sign in to her streaming account. Her password manager usually fills in the password, but this time it offers nothing. What is the most sensible conclusion?", options:[
      {t:"The manager is broken, so she should type the password from memory", why:"Typing it in would hand the password to the site if it is fake. The silence is the warning to stop and check."},
      {t:"It may be a look-alike site, so she should open the real app instead", ok:true, why:"A password manager fills only on the site the password was saved for. When it stays quiet, check the address and use a route you trust."},
      {t:"She should copy the password from her vault and paste it in", why:"Copying it by hand gets around the very check that just warned her."},
      {t:"She should turn off the password manager, because it blocks some sites", why:"The manager wasn’t blocking anything. It didn’t recognize the address, which is useful information."}
    ]},
    {id:"t1u3-cp06", lesson:"t1u3-l9", level:2, q:"Joaquín scans a QR sticker on a car-park pay machine. His phone shows the address `parkpay-citycentre.help` before opening it. He doesn’t recognize it. What should he do?", options:[
      {t:"Open it, because QR codes on official pay machines are always safe", why:"Fake stickers can be placed over real codes. A QR code is just a link you can’t read."},
      {t:"Open it but pay only a small amount to test it", why:"Any card details typed into a fake page are at risk, whatever the amount."},
      {t:"Don’t open it; pay at the machine itself or in the official app", ok:true, why:"An address he doesn’t recognize is a warning sign. Use a route he already trusts instead of the sticker."},
      {t:"Open it, and pay only if the page shows a padlock", why:"A padlock means the connection is encrypted, not that the site is honest. Scam sites use HTTPS too."}
    ]},
    {id:"t1u3-cp07", lesson:"t1u3-l5", level:2, q:"Elena’s old tablet still works well, but the maker has stopped sending it security updates. She uses it for recipes and for online banking. What is the best advice?", options:[
      {t:"Keep using it for everything; if it works, it’s safe", why:"Working fine doesn’t mean safe. After end of support, new security flaws are never fixed."},
      {t:"Install a VPN app, and then it is as safe as a device that gets updates", why:"A VPN protects the connection, not the device. It can’t fix the tablet’s unpatched flaws."},
      {t:"Look for update files on websites instead", why:"Updates should come only from the device’s own settings or official store. Download pages are a common way to spread malware."},
      {t:"Move banking to a supported device, because new flaws won’t be fixed", ok:true, why:"An unsupported device collects known, unfixed weaknesses. Keep important accounts on devices that still get updates."}
    ]},
    {id:"t1u3-cp08", lesson:"t1u3-l3", level:2, q:"Ji-woo’s only second step for her email is an authenticator app on her phone. She is about to travel for a month. What should she set up before she leaves?", options:[
      {t:"Save her recovery codes away from the phone, and add a second method", ok:true, why:"If the phone is lost or stolen, recovery codes and a backup method let her back in. Keep them where she can reach them without that phone."},
      {t:"Turn off two-step verification until she gets home", why:"That removes protection exactly when she is more likely to use new networks and devices."},
      {t:"Take a screenshot of her recovery codes and keep it safe on that phone", why:"If she loses the phone, she loses the codes too. Keep them somewhere else."},
      {t:"Nothing; the service can always text her old phone number", why:"An old number she no longer owns is a risk, not a plan. Check recovery details are up to date."}
    ]},
    {id:"t1u3-cp09", lesson:"t1u3-l2", level:3, q:"A website forces Yaw to change his password every 60 days and demands a symbol each time. He changes `Kettle1!` to `Kettle2!`. What does current official guidance say about this?", options:[
      {t:"The site is right; frequent forced changes keep every password fresh and much safer", why:"Research showed scheduled changes backfire. Guidance now says change a password when there is evidence it was compromised."},
      {t:"Yaw is the only problem; he should have added two symbols", why:"More symbols don’t fix a predictable pattern. Length and randomness matter more."},
      {t:"Such rules push people to tiny, guessable tweaks, so services shouldn’t force them", ok:true, why:"NIST guidance tells services not to force scheduled changes or character mixtures. People respond with tiny, guessable edits like this one."},
      {t:"It doesn’t matter, because attackers never guess patterns like this", why:"Cracking programs try common tweaks such as adding or changing a final number. `Kettle2!` is easy to predict."}
    ]},
    {id:"t1u3-cp10", lesson:"t1u3-l11", level:3, q:"In a hotel lobby, Femi joins a network called “Hotel_Guest_Free_Fast”. A page asks for his card number “to confirm you are a guest”. He has a VPN app. What is the best judgment?", options:[
      {t:"It’s safe if he turns on the VPN before typing his card number", why:"A VPN encrypts traffic but can’t stop a fake page collecting what he types. A VPN doesn’t stop fake pages."},
      {t:"It may be a fake hotspot; he should ask reception for the real network name", ok:true, why:"Anyone can give a network a hotel’s name. A Wi-Fi sign-in page that wants card details is a warning sign, and a VPN doesn’t change that. Mobile data is another safe choice."},
      {t:"Public Wi-Fi is never safe, so he should never use any hotel network again", why:"That advice is out of date. With HTTPS, public Wi-Fi is usually fine. The problem here is a suspicious sign-in page."},
      {t:"It’s fine as long as the sign-in page shows a padlock", why:"Scam pages can have padlocks too. HTTPS protects the connection; it doesn’t prove who runs the page."}
    ]},
    {id:"t1u3-cp11", lesson:"t1u3-l8", level:3, q:"Rhys and Mona both tap a phishing link to a copy of their email sign-in page. Rhys uses a password plus an authenticator code. Mona uses a passkey. What is most likely?", options:[
      {t:"Both are safe, because any second step stops phishing", why:"Codes can still be phished. A fake site can ask Rhys to type his code and pass it on quickly."},
      {t:"Both are at equal risk, because the fake page looks identical", why:"Looks don’t matter to a passkey. Mona’s device checks the real address, not how the page looks."},
      {t:"Mona is at more risk, because the fake site can copy her fingerprint as she signs in", why:"A passkey never sends a fingerprint anywhere. It only unlocks her own device."},
      {t:"Rhys’s code can be phished; Mona’s device has no passkey for the fake address", ok:true, why:"Codes can be typed into a fake page and used at once. A passkey is tied to the exact real website, so there is nothing to hand over."}
    ]},
    {id:"t1u3-cp12", lesson:"t1u3-l12", level:3, q:"A friend asks Omar about a strange message “from him”. In his email settings, he finds a rule forwarding all his mail to an address he doesn’t know. What does this mean, and what should he do?", options:[
      {t:"Someone got in: remove the rule, change the password, sign out other sessions", ok:true, why:"Attackers add forwarding rules to keep reading your mail. Remove it, change the password, sign out other sessions and turn on two-step verification."},
      {t:"It’s probably a setting the email provider added during an update; he can ignore it", why:"Providers don’t forward your mail to strangers. An unknown forwarding rule is a classic sign of a hacked account."},
      {t:"He only needs to change his password; the rule will stop by itself", why:"A rule keeps working after a password change. He must remove it as well as change the password."},
      {t:"He should reply to the unknown address and ask them to stop", why:"Contacting the attacker achieves nothing. He should remove the rule and secure the account."}
    ]},
  ],
  codex:[
   {id:"threat-landscape", title:"Threats to ordinary people", aka:["cyber threats","why me?","attack types"], tags:["security","basics"],
    summary:"Why everyday people are targeted, what attackers want, and the main kinds of attack.",
    levels:{
     starter:[
      "Most online attacks aren’t personal. They’re like someone walking down a street trying every door handle: programs send millions of scam messages, try millions of leaked passwords and look for devices that are missing updates. Whoever has an unlocked door gets hit.",
      "Attackers want things almost everyone has: money (card details, bank access), accounts (especially email, which can reset other accounts), personal data (to open loans in your name or make scams more convincing), access to the people who trust you, and sometimes your device’s computing power.",
      "The main threats are [[phishing]] (fake messages), [[malware]] (harmful software), [[ransomware]] (malware that locks files), [[scam|scams]], [[social-engineering|social engineering]] (manipulating people), [[data-breach|data breaches]] and [[credential-stuffing|credential stuffing]] (reusing leaked passwords).",
      {key:"You don’t need to be important to be attacked, and you don’t need to be an expert to be protected. A few habits block most attacks."}
     ],
     builder:[
      "Real incidents are usually chains of small weaknesses. A typical chain: a website you used years ago is breached; your email and password from it are traded; a program tries that pair on popular services; it works on your email because you reused the password and had no second step; the attacker then resets other accounts and messages your contacts.",
      {table:[
        ["Threat","How it usually reaches you","Main defense"],
        ["Phishing and scams","Email, text, calls, chat apps, QR codes","Pause and check through a route you trust"],
        ["Malware","Fake downloads, attachments, cracked software","Official app sources, updates, built-in protection"],
        ["Ransomware","Malware, often via phishing or unpatched systems","Updates, backups, care with attachments"],
        ["Data breaches","A company you use is hacked","Unique passwords, two-step verification"],
        ["Credential stuffing","Leaked passwords tried on other sites","Unique passwords, two-step verification"]
      ]},
      "CISA’s Secure Our World campaign boils the response down to four steps: strong passwords and a password manager, multifactor authentication, recognizing and reporting phishing, and updating software. The UK NCSC’s Top tips add backups and three-random-word passwords. Both lists are short on purpose: these steps close the doors most attacks try.",
      "A quick way to judge any new warning you hear about: ask **what does the attacker need from me?** Usually it’s one of three things: that you click or open something, that you hand over a secret (password, code, card number), or that you skip an update. Each of the core habits takes one of those away."
     ],
     pro:[
      "Security professionals talk about an **attack surface** (all the ways in) and **threat actors** (who attacks, with what motive and skill). For individuals, the dominant actors are financially motivated criminals running high-volume, low-cost operations. Their economics explain their methods: they favor attacks that scale, like mass phishing, credential stuffing against many services, and exploiting known, already-patched vulnerabilities in devices that haven’t updated.",
      "Targeted attacks do happen to ordinary people, usually because of their role (someone who pays invoices at work, an administrator of a community group’s accounts) or their circumstances (a public profile, a domestic abuse situation, a high-value crypto wallet). These raise the stakes but use the same building blocks: social engineering, stolen credentials and malware.",
      "A useful habit is to think in **controls** that break the chain at several points rather than relying on one. Unique passwords limit the damage of a breach; phishing-resistant sign-in (passkeys, security keys) defeats credential theft; updates remove known vulnerabilities; backups make ransomware survivable; and a verification habit (calling back on a known number) defeats most social engineering. This layered idea is often called **defense in depth**.",
      {tip:"When you read about a new scam or attack, ask which link in the chain it targets. Usually one of the habits you already have still breaks it."}
     ]
    },
    related:["cia-triad","phishing","malware","data-breach","social-engineering","passwords"],
    read:[{book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”: “Common Cyber Threats”"}],
    sources:[{t:"CISA: Secure Our World", url:"https://www.cisa.gov/secure-our-world"},{t:"NCSC: Top tips for staying secure online", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online"}], checked:"2026-10"},

   {id:"cia-triad", title:"Confidentiality, integrity and availability", aka:["CIA triad","security goals"], tags:["security","basics"],
    summary:"The three things security protects: information is seen only by the right people, stays correct, and is there when you need it.",
    levels:{
     starter:[
      "Security professionals describe what they protect with three words, called the **CIA triad** (nothing to do with any intelligence agency).",
      {list:[
        "**Confidentiality**: only the right people can see the information. Like a sealed letter.",
        "**Integrity**: the information is correct and hasn’t been changed without permission. Like a signed contract nobody can secretly edit.",
        "**Availability**: you can get to it when you need it. Like having the key to your own filing cabinet."
      ]},
      "Every attack harms at least one of these. Someone reading your messages breaks confidentiality. Someone changing the bank details on an invoice breaks integrity. [[ransomware|Ransomware]] locking your photos breaks availability.",
      "You can use the three words to think about any worry: “Could someone see this? Could someone change it? Could I lose it?” Each answer points to a different defense."
     ],
     builder:[
      "The triad helps you choose the right defense, because each corner has its own tools.",
      {table:[
        ["Goal","Threatened by","Everyday defenses"],
        ["Confidentiality","Breaches, stolen passwords, lost devices, snooping","Unique passwords, two-step verification, encryption, screen locks"],
        ["Integrity","Tampering, fake invoices, malware, mistakes","Verifying changes by phone on a known number, version history, updates"],
        ["Availability","Ransomware, theft, broken devices, locked-out accounts","Backups, recovery codes, updates"]
      ]},
      "Some defenses pull in different directions. Strong sign-in protects confidentiality, but if you lose your only security key and have no recovery codes, it hurts availability: you lock yourself out. Encryption protects confidentiality, but losing the recovery key makes your own data unavailable. Good security balances all three: strong protection **plus** a recovery plan.",
      "Modern ransomware often hits two corners at once: it locks files (availability) and threatens to publish copies (confidentiality). That’s why backups alone don’t solve it, and why preventing infection matters too.",
      "Worked example: Tomás keeps his community group’s membership list in a shared spreadsheet. **Confidentiality**: share it only with named people, not “anyone with the link”. **Integrity**: turn on version history so changes can be seen and undone. **Availability**: keep a backup outside the shared folder. One file, three different protections.",
      "Ask the three questions whenever you set something up, before anything goes wrong."
     ],
     pro:[
      "The CIA triad is a long-standing model in information security, used in standards and textbooks as the basic statement of security objectives. Many frameworks add related properties: **authenticity** (you’re dealing with who you think), **non-repudiation** (someone can’t plausibly deny an action they took, often via digital signatures), and **privacy** (appropriate handling of personal data, which is broader than confidentiality).",
      "Cryptography maps onto the triad unevenly. Encryption provides confidentiality. Hashes and message authentication codes detect changes, supporting integrity. Digital signatures support integrity and authenticity, and are how passkeys prove possession of a private key. Cryptography does little for availability, which depends on redundancy, backups and resilient systems.",
      "In risk assessment, analysts ask for each asset: what would a loss of confidentiality, integrity or availability cost? A family photo archive is mainly an availability concern; medical records are a confidentiality concern; a payroll spreadsheet is strongly an integrity concern. Rating impact this way helps decide where to spend limited effort.",
      {tip:"When something goes wrong, naming the affected corner speeds up the response: confidentiality incidents need password changes and notifications; integrity incidents need checking and correcting data; availability incidents need restoring from backup."},
      "Note that availability failures are often accidental (a broken drive, a lost phone, a forgotten password), which is why recovery planning belongs in security as well as IT support."
     ]
    },
    related:["threat-landscape","device-encryption","ransomware"],
    read:[{book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”: “Securing Information and Communication”"}],
    sources:[{t:"OpenStax Introduction to Computer Science, 14.2 Cybersecurity Deep Dive", url:"https://openstax.org/books/introduction-computer-science/pages/14-2-cybersecurity-deep-dive"}], checked:"2026-10"},

   {id:"phishing", title:"Phishing", aka:["smishing","vishing","quishing","spear phishing","scam emails"], tags:["security","scams"],
    summary:"Fake messages that trick you into clicking, signing in, paying or sharing a code, by email, text, call, chat or QR code.",
    levels:{
     starter:[
      "Phishing is a message pretending to be from someone you trust (your bank, a delivery company, a colleague, a relative) that tries to get you to act fast: click a link, sign in, open a file, pay, or read out a code.",
      "It comes by email, text message ([[smishing]]), phone call ([[vishing]]), chat app or QR code ([[quishing]]). When it’s aimed at a particular person using real details, it’s [[spear-phishing|spear phishing]].",
      "The UK NCSC lists the tricks to watch for: **authority** (claims to be official), **urgency** (act now), **emotion** (fear, hope, curiosity), **scarcity** (limited offer) and **current events**.",
      {key:"Don’t use anything in the message. Check through a route you already trust: the official app, a bookmark, or the number on your card."}
     ],
     builder:[
      "Check a message in this order:",
      {ol:[
        "**Did I expect it?** Unexpected messages that want action deserve suspicion.",
        "**Who sent it?** Look at the address after the `@`, not the display name.",
        "**Where do links go?** Hover (computer) or press and hold (phone) to see the address, then find its real domain. See {{url-anatomy}}.",
        "**What does it want?** Passwords, codes, card details, payment by gift card or crypto, or installing an app are major red flags.",
        "**How does it make me feel?** Pressure is the scammer’s main tool."
      ]},
      "Reporting helps everyone. Use **Report spam** or **Report phishing** in your email app. In the UK, forward suspicious emails to `report@phishing.gov.uk` and texts to 7726. In the US, texts can also go to 7726, and the FTC suggests forwarding phishing emails to `reportphishing@apwg.org` and reporting fraud at ReportFraud.ftc.gov. Elsewhere, look up your national reporting service.",
      {warn:"A padlock or `https://` doesn’t make a site trustworthy; it only means the connection is encrypted. Phishing sites use HTTPS too."},
      "Spear phishing aimed at work often has no link at all: a short, friendly message from a “manager” asking if you’re free for a quick task, followed by a request for gift cards or a payment. The fix is a rule, not a judgment call: payment requests and bank-detail changes are always confirmed by a call to a known number."
     ],
     pro:[
      "Modern phishing increasingly targets the second step of sign-in. **Adversary-in-the-middle** phishing kits stand between you and the real site: you type your password and one-time code into the fake page, which relays them instantly to the real service and captures the resulting session. This is why codes (SMS or authenticator app) are called phishable, and why CISA promotes phishing-resistant methods such as FIDO passkeys and security keys, which bind sign-in to the genuine domain.",
      "Other current patterns: **callback phishing** (an email with no link, only a phone number to call about a fake invoice); **QR codes** in emails, which move the link to a phone that may lack the work computer’s filtering; **HTML attachments** that render fake sign-in pages locally; and **business email compromise**, where a real but hijacked supplier or manager account asks for a change of bank details.",
      "Organizations reduce phishing with email authentication (SPF, DKIM and DMARC let receiving servers check whether a message came from the domain it claims), link scanning, and training. But no filter is perfect, so the durable defenses are process-based: verify payment changes out of band, never share codes, and use sign-in methods that can’t be phished.",
      {tip:"A password manager that refuses to autofill is a strong hint you’re not on the site you think you are."}
     ]
    },
    related:["url-anatomy","social-engineering","passkeys","incident-response"],
    read:[{book:"ncsc", where:"Background reading: NCSC “Phishing: Spot and report scam emails, texts, websites and calls”"}],
    sources:[{t:"NCSC: Spotting scam messages and calls", url:"https://www.ncsc.gov.uk/collection/phishing-scams/spot-scams"},{t:"NCSC: Report a scam email", url:"https://www.ncsc.gov.uk/collection/phishing-scams/report-scam-email"},{t:"FTC: How to recognize and avoid phishing scams", url:"https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"}], checked:"2026-10"},

   {id:"url-anatomy", title:"Reading a web address", aka:["URL","domain name","finding the real domain","subdomain"], tags:["security","web","scams"],
    summary:"How to split a web address into its parts and find the real domain that tells you who runs the site.",
    levels:{
     starter:[
      "A [[url|URL]] is a web address, like `https://login.northwindbank.com/account?tab=security`. It has parts, and only one of them tells you who runs the site: the **real domain**.",
      {ol:[
        "Find the **host name**: the bit between `https://` and the next single `/`. Here: `login.northwindbank.com`.",
        "Read it from the **right**: the ending `.com`, then the name just before it, `northwindbank`. Together, `northwindbank.com` is the real [[domain]].",
        "Anything to the left (`login.`) is a [[subdomain]], chosen by the domain’s owner. Anything after the first `/` is just a page name."
      ]},
      "So `northwindbank.com.account-check.net` belongs to `account-check.net`, not the bank. (All names here are made up.)",
      "You don’t need to understand every part. Learning to spot the real domain is enough to catch most fake links, and it takes only a few seconds once you’ve practiced."
     ],
     builder:[
      {table:[
        ["Part","Example","Can a scammer choose it freely?"],
        ["Scheme","`https://`","Yes: any site can have HTTPS"],
        ["Subdomain","`login.`, `secure.`, `northwindbank.com.`","Yes, on their own domain"],
        ["Domain name + ending","`account-check.net`","Only one they’ve registered"],
        ["Path","`/northwindbank/login`","Yes"],
        ["Query","`?user=you`","Yes"]
      ]},
      "Watch for these tricks:",
      {list:[
        "**Two-part endings**: in `northwind.co.uk`, the ending is `.co.uk`, so the real domain is `northwind.co.uk`.",
        "**Extra words**: `northwindbank-secure.com` is a different domain from `northwindbank.com`.",
        "**Look-alike characters**: `rn` for `m`, `0` for `o`, `l` for `i`.",
        "**Shorteners**: short links hide the destination entirely.",
        "**Link text vs target**: the visible words of a link can differ from where it goes. Hover or press and hold to see the real target."
      ]},
      "How to see a link’s real address before opening it: on a computer, rest the pointer on the link and read the address that appears at the bottom of the window; on a phone, press and hold the link until a preview or menu shows the address. For QR codes, most phone cameras show the address before opening it.",
      "If an address is hard to judge, don’t try to be clever. Close the message, open the organization’s app or a bookmark, or type the address you already know. You never have to decide whether a link is safe if you don’t use it."
     ],
     pro:[
      "Formally, a URL has a scheme, an authority (host and optional port, and historically optional user information), a path, an optional query after `?`, and an optional fragment after `#`. The fragment is never sent to the server. The host is read right to left in the Domain Name System: the top-level domain, then the registered name, then any number of subdomains.",
      "Knowing where the registered part begins requires the **Public Suffix List**, a community-maintained list of endings under which people can register names (`.com`, `.co.uk`, `.github.io` and thousands more). Browsers use it to decide what counts as the same site, and it’s why `.co.uk` behaves like a single ending.",
      "Two more tricks: an `@` in the authority (`https://northwindbank.com@evil.example/`) makes everything before it user information, so the real host is after the `@`; many browsers warn about this form or hide it from the address bar. **Internationalized domain names** allow non-Latin letters; attackers can mix look-alike letters from other scripts (a homograph attack). Browsers defend by showing suspicious mixed-script names in their encoded **punycode** form, which begins with `xn--`.",
      {tip:"Passkeys and password managers check the domain for you, character by character. They’re far more reliable than eyes at catching look-alikes."},
      "Finally, remember that redirects can chain: a link on a legitimate domain may forward to another site, so it’s the address you finally land on that matters when you sign in."
     ]
    },
    related:["phishing","public-wifi-https","passkeys"],
    sources:[{t:"MDN: What is a URL?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL"},{t:"NCSC: Spotting scam messages and calls", url:"https://www.ncsc.gov.uk/collection/phishing-scams/spot-scams"}], checked:"2026-10"},

   {id:"social-engineering", title:"Social engineering and scams", aka:["scams","manipulation","pretexting","impersonation scams"], tags:["security","scams"],
    summary:"Tricking people, rather than computers, into giving access, information or money.",
    levels:{
     starter:[
      "[[social-engineering|Social engineering]] means manipulating people instead of breaking technology. It’s often easier to persuade someone to hand over a code than to break the code.",
      "Common forms: a caller pretending to be your bank’s fraud team; a text from “your child” on a new number asking for money; a fake job that asks for a fee; an online romance that turns to money problems; a pop-up claiming your computer is infected with a number to call.",
      "They all push the same buttons: trust in authority, urgency, fear, kindness or hope. And they usually ask you to do something you wouldn’t normally do: share a code, pay in an unusual way, install an app, or keep it secret.",
      {key:"Any urgent request for money, codes or access gets checked through a route you already trust. Real people and organizations can wait."}
     ],
     builder:[
      {table:[
        ["Scam","The story","The check"],
        ["Bank impersonation","“Your account is at risk, move money to a safe account”","Banks never ask this. Call the number on your card."],
        ["“Hi Mom/Dad” new number","“Lost my phone, can you pay this bill?”","Call their old, known number."],
        ["Voice clone","A relative’s voice in distress","Hang up, call them on a known number."],
        ["Tech support","“Your computer is infected, call us”","Close the page. Real warnings don’t include phone numbers."],
        ["Invoice change","A supplier’s “new bank details”","Confirm by phone on a number you already have."],
        ["Investment or job","Easy profits, tasks for pay, upfront fees","Moving you to a private chat app and asking for crypto or fees is the tell."]
      ]},
      "Payment methods are a strong signal. Requests for gift cards, cryptocurrency, wire transfers or payment-app transfers to strangers are favored by scammers because the money is hard to trace or recover.",
      {warn:"After a scam, beware of “recovery” services that contact you offering to get your money back for a fee. They’re frequently run by the same criminals."},
      "Notice that every check in the table uses a channel the scammer didn’t choose: a number you already had, an official app, or a person you can reach directly. This one technique works against scams that haven’t been invented yet."
     ],
     pro:[
      "Social engineering exploits well-studied features of human decision-making: deference to authority, reciprocity, commitment (small first steps lead to larger ones), social proof, liking, and scarcity. Under time pressure people fall back on fast, intuitive judgments, which is why scams manufacture urgency.",
      "**Pretexting** builds a believable story first, often using details from data breaches or social media: your name, your bank, a recent purchase. **Authorized push payment** fraud, where victims are persuaded to send money themselves, is especially damaging because the payment was technically authorized; rules on refunds differ by country and bank.",
      "AI has lowered the cost of convincing pretexts: fluent messages in any language, cloned voices from short clips, and synthetic video. The US FTC has warned specifically about voice-cloning in family emergency scams. Defenses don’t depend on spotting the fake; they depend on **out-of-band verification** through a channel the attacker doesn’t control, and on pre-agreed processes (call-backs for payment changes, family code words).",
      {tip:"In organizations, the best defense is a rule that makes refusing easy: “We never change bank details by email” or “IT will never ask for your code.” People find it far easier to follow a rule than to judge each case under pressure."},
      "Reporting matters too: it helps platforms and authorities take down scam numbers, accounts and sites quickly."
     ]
    },
    related:["phishing","threat-landscape","incident-response"],
    sources:[{t:"NCSC: Spotting scam messages and calls", url:"https://www.ncsc.gov.uk/collection/phishing-scams/spot-scams"},{t:"FTC: Scammers use AI to enhance their family emergency schemes", url:"https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes"}], checked:"2026-10"},

   {id:"malware", title:"Malware", aka:["virus","trojan","spyware","antivirus","scareware"], tags:["security","devices"],
    summary:"Harmful software, how it gets onto devices, and the built-in protection that stops most of it.",
    levels:{
     starter:[
      "[[malware|Malware]] is short for “malicious software”: any program designed to harm you or your device. A [[virus]] is one kind, but people often use “virus” for all of them.",
      "Malware can steal passwords, spy on what you type, show unwanted ads, lock your files ([[ransomware]]), or use your device to attack others.",
      "It usually gets in because someone is tricked into running it: a fake “update”, a cracked copy of paid software, an attachment, or an app from outside official stores. Sometimes it uses a security hole in software that hasn’t been updated.",
      "Every major system has built-in [[antivirus|protection]]: Windows Security with Microsoft Defender Antivirus, XProtect and Gatekeeper on Macs, Google Play Protect on Android.",
      {key:"Get software from official sources, keep it updated, and leave the built-in protection on."}
     ],
     builder:[
      {table:[
        ["Type","What it does"],
        ["Virus / worm","Spreads by copying itself; worms spread across networks on their own"],
        ["Trojan","Pretends to be something useful while doing harm"],
        ["Spyware / stalkerware","Secretly records activity, location or messages"],
        ["Infostealer","Grabs saved passwords, browser sessions and crypto wallets"],
        ["Ransomware","Locks files and demands payment"],
        ["Adware / scareware","Floods you with ads or fake virus warnings"]
      ]},
      "Signs of infection can include a suddenly slow device, pop-ups, new browser toolbars or a changed home page, unknown apps, or accounts showing activity you didn’t do. If you suspect malware: disconnect from the internet, run a full scan with your built-in security software, update everything, remove unknown apps, and change important passwords **from a different, clean device**.",
      {warn:"Fake virus warnings on web pages with phone numbers are scams. Real protection alerts appear in its own app or as system notifications."},
      "Safe-sources habit: install apps from your device’s official store (Microsoft Store, Mac App Store, Google Play, Apple App Store) or directly from the developer’s own website. Be wary of download sites that bundle extra “offers”, browser extensions you didn’t go looking for, and any app a stranger asks you to install so they can “help” you. Also keep your built-in protection switched on; there’s rarely a good reason to turn it off."
     ],
     pro:[
      "Detection uses several layers. **Signatures** match known malware. **Heuristics and behavior monitoring** flag suspicious actions such as mass file encryption. **Reputation** systems (like Microsoft SmartScreen and Apple notarization) judge files and apps by who signed them and how widely they’re seen. On macOS, Gatekeeper checks code signing and notarization before first launch, and XProtect uses signatures that Apple updates automatically, with a remediation engine to remove known infections.",
      "Mobile systems rely heavily on **sandboxing** and store review: each app runs in its own space and must request permissions. Most mobile malware therefore arrives through sideloaded apps, abused permissions (such as accessibility services on Android) or social engineering. Google Play Protect scans apps from Play and from other sources, and may block installation of unverified apps that request sensitive permissions often abused in financial scams.",
      "Infostealers are a major current problem: they copy browser session cookies, letting attackers skip passwords and two-step verification until the session expires. After an infection, sign out of all sessions and change passwords. Removing the malware alone is not enough.",
      {tip:"Running more than one real-time antivirus at once usually causes conflicts. On a home Windows PC, Microsoft Defender Antivirus switches itself off automatically when another antivirus product is registered."},
      "Stalkerware is a special case: it’s usually installed by someone with physical access, so look for unknown apps with device-administrator or accessibility access, and consider getting specialist support before removing it if your safety may be at risk."
     ]
    },
    related:["ransomware","software-updates","app-permissions","incident-response"],
    read:[{book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”: “Common Cyber Threats” and “Malware Detection Methods”"}],
    sources:[{t:"Apple Platform Security: Protecting against malware in macOS", url:"https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web"},{t:"Google Play Help: Use Google Play Protect", url:"https://support.google.com/googleplay/answer/2812853?hl=en"},{t:"Microsoft Support: Help protect my device with Windows Security", url:"https://support.microsoft.com/en-us/windows/help-protect-my-device-with-windows-security-1a5b8102-c93d-0573-8fd3-b2d33a1e5386"}], checked:"2026-10"},

   {id:"ransomware", title:"Ransomware", aka:["file-locking malware","extortion"], tags:["security","devices","backup"],
    summary:"Malware that encrypts your files and demands payment, and why backups and updates are the real defense.",
    levels:{
     starter:[
      "[[ransomware|Ransomware]] is malware that scrambles your files so you can’t open them, then shows a note demanding payment, usually in cryptocurrency, to unlock them.",
      "Think of someone changing all the locks in your house and selling you the keys. Your photos, documents and work are still there, but useless.",
      "It mostly arrives the same way as other malware: phishing emails, fake downloads, and security holes in software that wasn’t updated.",
      "The best defense is a recent backup kept **separate** from your device, so you can restore your files without paying. Add updates and care with attachments, and ransomware becomes a bad day rather than a disaster.",
      {key:"Backups turn ransomware from a crisis into an inconvenience. Keep at least one copy disconnected or protected from your everyday device."}
     ],
     builder:[
      "CISA describes ransomware as malware designed to encrypt files on a device, with attackers demanding payment for decryption. Many groups also **steal** data first and threaten to leak it, so-called double extortion. That hits confidentiality as well as availability.",
      {ol:[
        "**Prevent:** updates, official software sources, care with attachments and links, built-in protection on.",
        "**Prepare:** follow {{rule-321}}: several copies, different places, one offline or versioned. Cloud sync alone may copy encrypted files over good ones; version history or a separate backup helps.",
        "**Respond:** disconnect the device from networks immediately, don’t plug in backup drives until it’s clean, report it, and restore from backup onto a cleaned or reinstalled system."
      ]},
      {warn:"Paying doesn’t guarantee you get your files back, can mark you as willing to pay, and funds crime. Law enforcement agencies generally advise against paying."},
      "For home users, the most common real-world version is less dramatic but just as painful: a laptop infected through a fake download or attachment, with all its files and any connected drive or synced folder encrypted. A backup drive that’s unplugged between backups, or a cloud backup with version history, is what saves the day.",
      "If it happens, report it: to your employer’s IT team for a work device, or to your national cybercrime reporting service for a personal one."
     ],
     pro:[
      "Modern ransomware is largely run as **ransomware-as-a-service**: developers rent their tools to affiliates who break in and share the proceeds. Initial access often comes from phishing, stolen remote-access credentials, or unpatched internet-facing systems. Attackers commonly spend time inside a network before encrypting, to steal data and find and delete backups.",
      "For backups to survive, at least one copy must be **out of reach** of the infected account: physically disconnected, immutable (cannot be changed for a set period), or protected by separate credentials. File-sync services are not backups by themselves, though their version history can help recover from encryption if it reaches far enough back.",
      "CISA’s #StopRansomware Guide gives a response checklist for organizations: isolate affected systems, preserve evidence, identify the strain, report to authorities, and restore from known-good backups. Sanctions rules in some countries can make paying certain groups illegal. Free decryptors exist for some older strains through law-enforcement and industry projects.",
      {tip:"Test a restore occasionally. A backup you’ve never restored from is a hope, not a plan (see {{restore-test}})."},
      "Signs that encryption is under way include files suddenly getting new extensions, ransom notes appearing in folders, and heavy disk activity. Pulling the network connection (and, if needed, the power) limits how far it spreads, but note that powering off can destroy evidence investigators might want; organizations should follow their incident plan."
     ]
    },
    related:["malware","cia-triad","software-updates","incident-response"],
    sources:[{t:"CISA: Ransomware 101", url:"https://www.cisa.gov/stopransomware/ransomware-101"},{t:"NCSC: Backing up your data", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/always-back-up-your-most-important-data"}], checked:"2026-10"},

   {id:"data-breach", title:"Data breaches and credential stuffing", aka:["breach","leak","credential stuffing","Have I Been Pwned"], tags:["security","passwords"],
    summary:"What happens when a company you use is hacked, why reused passwords turn it into your problem, and what to do.",
    levels:{
     starter:[
      "A [[data-breach|data breach]] happens when information held by an organization is stolen or accessed without permission: emails, passwords, addresses, sometimes card numbers or ID documents.",
      "You can’t prevent other companies being breached. What you control is the damage. The biggest danger is [[credential-stuffing|credential stuffing]]: attackers take leaked email-and-password pairs and try them on other sites. If you reused that password, those accounts open too.",
      "Free services such as Have I Been Pwned (haveibeenpwned.com), and many password managers, can tell you if your email address appears in known breaches.",
      {key:"A unique password for every account means one company’s breach stays one company’s problem."},
      "Being in a breach doesn’t mean you did anything wrong. It does mean you should check that the leaked password isn’t used anywhere else."
     ],
     builder:[
      "The UK NCSC’s advice after a breach:",
      {list:[
        "Check with the organization through its official website, not links in messages.",
        "Change the password for that service, and anywhere you used the same one. A passkey, where available, is even better.",
        "Watch for phishing that uses details from the breach. It may arrive long after the news.",
        "Look for signs of misuse: being locked out, changed settings, sign-ins from odd places, unfamiliar messages.",
        "Use a breach-checking tool to see if your details appear elsewhere."
      ]},
      "If financial details or ID numbers leaked, contact your bank, consider the identity-protection options in your country (for example, credit freezes or alerts where available), and watch statements.",
      {warn:"Never enter your actual passwords into a website you don’t know that claims to check them. Use your password manager’s built-in check instead."},
      "What leaks matters. A leaked email address mainly means more phishing. A leaked password matters wherever it was reused. Leaked card numbers mean contacting your bank. Leaked ID numbers or documents carry identity-fraud risk, so follow your country’s official guidance for identity theft.",
      "Many password managers (including the ones built into Apple, Google and Microsoft products, and several separate apps) can alert you when a saved password appears in a known breach. Turn these alerts on: they tell you exactly which account to fix."
     ],
     pro:[
      "Responsible services store passwords as salted, slow **hashes**, not as text. A hash is a one-way fingerprint: the site can check a password without storing it. After a breach, attackers run offline guessing against the hashes at high speed with no lockouts, so short or common passwords fall quickly while long random ones survive. Some breaches expose plain-text or weakly hashed passwords, in which case any password is exposed regardless of strength.",
      "Credential stuffing is automated with lists of leaked pairs (“combo lists”) and tools that rotate network addresses to evade rate limits. Services defend with breached-password checks (NIST SP 800-63B-4 requires verifiers to compare new passwords against a blocklist that includes compromised values), rate limiting, bot detection and MFA.",
      "Have I Been Pwned’s companion Pwned Passwords service lets password managers check a password against breach corpora using a **k-anonymity** method: only the first few characters of the password’s hash are sent, and matching is completed locally, so the service never learns the password.",
      {tip:"Breach notices are a favorite phishing theme. A real notice won’t need you to click a link to “secure your account”; go to the site yourself."},
      "Breach data circulates for years and gets merged into large compilations, which is why an old breach can still matter today."
     ]
    },
    related:["passwords","password-manager","mfa","threat-landscape"],
    sources:[{t:"NCSC: Data breaches (guidance for individuals)", url:"https://www.ncsc.gov.uk/guidance/data-breaches"},{t:"NIST SP 800-63B-4: Authentication and Authenticator Management", url:"https://csrc.nist.gov/pubs/sp/800/63/b/4/final"}], checked:"2026-10"},
   {id:"passwords", title:"Strong passwords and passphrases", aka:["password","passphrase","three random words","NIST SP 800-63B"], tags:["security","passwords"],
    summary:"What actually makes a password strong, what current NIST and NCSC guidance says, and how to make a passphrase.",
    levels:{
     starter:[
      "A strong [[password]] is **long**, **unpredictable** and **used in only one place**.",
      "Length matters most: each extra character multiplies the guesses an attacker needs. Unpredictable means not built from patterns people like, such as a name plus a year, `Summer2025!`, or `P@ssw0rd` with swapped symbols. Attackers’ programs try those first.",
      "The easiest strong password to remember is a [[passphrase]]: several words picked at random, like `kettle orbit maple lantern`. The UK NCSC recommends **three random words** for passwords you need to remember.",
      "For everything else, let a {{password-manager}} create and remember long random passwords for you.",
      {key:"Long, random, unique. Never reuse a password, however strong."},
      "A good test: if the password could be guessed by someone who knows you, or appears in a list of common passwords, it isn’t strong."
     ],
     builder:[
      "Official guidance changed because old rules backfired. The US standard **NIST SP 800-63B-4** (*Digital Identity Guidelines: Authentication and Authenticator Management*, final version published July 2025) tells services:",
      {table:[
        ["Rule","Current guidance"],
        ["Minimum length","15 characters if the password alone protects the account; 8 if it’s part of multi-factor sign-in"],
        ["Maximum length","Allow at least 64 characters"],
        ["Composition (capitals, symbols…)","Don’t require it"],
        ["Scheduled changes","Don’t require them; do force a change if there’s evidence of compromise"],
        ["Blocklist","Reject common, expected and breached passwords"],
        ["Hints, security questions","Don’t use them"]
      ]},
      "To make a passphrase: use a generator or dice with a word list, take at least three or four words, keep the order they came out in, and add separators or a symbol only if a site insists. Use passphrases for the few secrets you must remember: your device, main email and password manager.",
      {warn:"Song lyrics, quotes and phrases that mean something to you are not random. Attackers include them in guess lists."},
      "Where to put your effort: most of your passwords should be random ones created by a password manager, which you never need to remember. Only a handful need to be memorable passphrases.",
      "When a site’s rules force you to add a symbol, add it at the end of your passphrase; the random words provide the strength."
     ],
     pro:[
      "Password strength is best thought of as **guessing resistance** against a realistic attacker, not as a character-class checklist. For a random choice, the number of possibilities is the list size raised to the number of picks: four words from a 7,776-word dice list give 7,776⁴, about 3.7 × 10¹⁵ combinations (about 51.7 bits of entropy). Human-chosen passwords have far less entropy than their length suggests, which is why blocklists and length minimums work better than composition rules.",
      "SP 800-63B-4 also says verifiers should accept all printing ASCII characters and the space, should accept Unicode, must allow password managers and autofill, should allow paste, and must store passwords using a salted, deliberately slow hashing scheme. It forbids knowledge-based questions when choosing passwords and limits failed attempts to slow online guessing. Note the 15-character minimum applies to passwords used as a single factor; the standard pushes services toward MFA and phishing-resistant authenticators instead of ever-longer passwords.",
      "The **NCSC’s three random words** advice is aimed at memorability for the public; NIST’s is aimed at services. They agree on the essentials: length over complexity, no forced expiry, and unique passwords helped by a manager.",
      {tip:"If a site caps passwords at a short length or bans pasting, that’s a sign its sign-in design is outdated. Use the maximum it allows and turn on two-step verification."}
     ]
    },
    related:["password-manager","data-breach","mfa","passkeys"],
    read:[{book:"ncsc", where:"“Three random words”"},{book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”: “Authentication and Passwords”"}],
    sources:[{t:"NIST SP 800-63B-4: Authentication and Authenticator Management", url:"https://csrc.nist.gov/pubs/sp/800/63/b/4/final"},{t:"NCSC: Three random words", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words"},{t:"NCSC: Protect your email by using a strong and separate password", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/use-a-strong-and-separate-password-for-email"}], checked:"2026-10"},

   {id:"password-manager", title:"Password managers", aka:["password vault","Apple Passwords","Google Password Manager"], tags:["security","passwords"],
    summary:"A tool that creates, stores and fills unique passwords (and passkeys), protected by one strong primary passphrase.",
    levels:{
     starter:[
      "A [[password-manager|password manager]] is like a safe for your passwords. You remember one strong passphrase to open it; it remembers everything else.",
      "It creates long random passwords for new accounts, stores them encrypted, fills them in on the right websites, and syncs them between your phone and computer. Many also warn you about reused or leaked passwords, and store passkeys.",
      "You probably already have one: Apple Passwords on iPhone, iPad and Mac, Google Password Manager in Chrome and Android, or the one in Microsoft Edge. Separate apps such as Bitwarden, 1Password or KeePassXC work across different systems.",
      {key:"A password manager is what makes a unique password for every account realistic."},
      "You still need to remember one strong passphrase, so make it a random-word passphrase you use nowhere else."
     ],
     builder:[
      "Setting one up well:",
      {ol:[
        "Choose a manager that works on all the devices you use.",
        "Protect it with a strong passphrase you use nowhere else, and turn on two-step verification for it.",
        "Set up its recovery option (a recovery code, emergency contact or account recovery) and store that safely.",
        "Change your main email password first, then money and messaging accounts, then the rest over time.",
        "Use its security report to find reused, weak or breached passwords."
      ]},
      "Autofill helps against phishing: a manager fills passwords only on the exact website they were saved for. If it doesn’t offer to fill on a page that looks like your bank, stop and check the address.",
      {warn:"The UK NCSC says saving passwords in your browser is fine on your own devices, but never on shared or public computers."},
      "“All eggs in one basket?” The basket is strongly locked and encrypted, and the alternative, reusing passwords, is far riskier. Protect the manager and the devices it runs on, and keep those devices updated.",
      "Moving in gradually is fine. Each time you sign in to an old account, let the manager generate and save a new unique password. Within a few months most of your accounts will be covered."
     ],
     pro:[
      "Most reputable cloud-syncing managers use **end-to-end encryption**: the vault is encrypted on your device with a key derived from your primary password (using a slow key-derivation function) and sometimes an additional secret key, so the provider stores only ciphertext. A breach of the provider then exposes encrypted vaults, whose safety depends on the strength of each user’s primary password. This is why that one passphrase deserves real length.",
      "Managers built into operating systems tie vault access to the device unlock and the platform account (for example, iCloud Keychain is end-to-end encrypted according to Apple). Separate managers offer cross-platform use, sharing with family or teams, and emergency access features. Offline managers such as KeePassXC keep the vault as a local file you sync yourself.",
      "Risks to manage: malware on a device can capture what you type or read unlocked data, so device hygiene matters; recovery must be planned, as a forgotten primary password with no recovery option can mean permanent loss; and phishing pages sometimes try to persuade you to copy and paste a password manually when autofill refuses, which is precisely the moment to stop.",
      {tip:"Keep a separate, offline record of how to recover your password manager. Don’t store the manager’s own recovery code inside the manager."}
     ]
    },
    related:["passwords","passkeys","mfa","data-breach"],
    read:[{book:"ncsc", where:"“Password managers: how they help you secure passwords”"}],
    sources:[{t:"NCSC: Password managers", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/password-managers"},{t:"CISA: Secure Our World", url:"https://www.cisa.gov/secure-our-world"}], checked:"2026-10"},

   {id:"mfa", title:"Two-step verification (MFA)", aka:["2FA","2SV","multi-factor authentication","two-factor","authenticator app","security key"], tags:["security","accounts"],
    summary:"Proving it’s you in more than one way, the main methods ranked by strength, and the attacks against them.",
    levels:{
     starter:[
      "[[mfa|Multi-factor authentication (MFA)]], also called two-factor authentication (2FA) or 2-step verification (2SV), means signing in needs more than a password: usually something you **have** (your phone, a [[security-key|security key]]) as well as something you **know**.",
      "Like a bank card and PIN, a thief with one isn’t enough. Even if your password leaks in a breach or a phishing page, the attacker is stuck at the second step.",
      "Turn it on first for your email, which can reset your other accounts, then banking, social media and shopping accounts. The UK NCSC names these as your most important accounts.",
      {key:"Any second step is far better than none. Strongest of all are passkeys and security keys."},
      "Usually you won’t be asked for the second step every time; services ask on a new device or when something looks unusual, so it adds little hassle day to day."
     ],
     builder:[
      {table:[
        ["Method","Strength","Watch out for"],
        ["SMS or voice code","Weakest; CISA says last resort","SIM swaps; can be phished"],
        ["Authenticator app code","Good","Can be typed into a fake site"],
        ["Push prompt with number matching","Good","Approve only what you started"],
        ["Push prompt without number matching","Fair","MFA fatigue: repeated prompts"],
        ["Security key or passkey (FIDO)","Strongest: phishing-resistant","Need a backup method"]
      ]},
      "An [[authenticator-app|authenticator app]] shows a 6-digit code that changes about every 30 seconds. It works offline and avoids SIM swap risk.",
      "Two rules defeat most attacks on MFA: **never** read out or forward a code to anyone, and **never** approve a prompt you didn’t start. Unexpected prompts mean someone has your password: deny, then change it.",
      "Plan for losing your phone: save [[recovery-code|recovery codes]], add a second method, and keep recovery phone and email current.",
      "Setting it up: look in the account’s security settings (on Google, **Security & sign-in**) for “2-step verification”, “two-factor authentication” or “sign-in options”. Start with your main email, then your password manager, banking, social media and shopping accounts. When given a choice, prefer passkeys or a security key, then an authenticator app, then text messages.",
      "Keep the second step on the devices you control: avoid using a shared family phone number for your codes where you can."
     ],
     pro:[
      "CISA’s fact sheet on phishing-resistant MFA identifies **FIDO/WebAuthn** as the only widely available phishing-resistant method for most organizations, alongside PKI-based smart cards. FIDO authenticators sign a challenge that includes the website’s origin, so a credential created for one domain cannot be used for another. One-time codes and simple push approvals are “phishing-vulnerable”: adversary-in-the-middle kits relay them in real time. CISA rates app-based codes and push with number matching above SMS and voice, which are exposed to SIM swap and telephone-network attacks.",
      "**Number matching** defeats push bombing because approving requires information shown only on the real sign-in screen. Services also use risk signals (new device, new location) to decide when to ask for a second step at all.",
      "NIST SP 800-63B-4 treats SMS and voice delivery as a restricted option with extra requirements, and requires phishing-resistant options at its higher assurance level. Account recovery is often the weakest link: if a support desk can be talked into resetting MFA, or if recovery falls back to SMS, an attacker will aim there.",
      {tip:"Check each important account’s recovery options as carefully as its sign-in options. Remove old phone numbers and add a second strong method."},
      "Some services let you see and remove the second-step methods registered to your account. Check this list periodically: an unfamiliar authenticator or security key is a sign of takeover."
     ]
    },
    related:["passkeys","passwords","phishing","incident-response"],
    read:[{book:"ncsc", where:"“Turn on 2-step verification (2SV)”"}],
    sources:[{t:"NCSC: Turn on 2-step verification (2SV)", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/activate-2-step-verification-on-your-email"},{t:"CISA: Implementing Phishing-Resistant MFA (fact sheet)", url:"https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf"}], checked:"2026-10"},

   {id:"passkeys", title:"Passkeys", aka:["passwordless sign-in","FIDO","WebAuthn"], tags:["security","accounts"],
    summary:"A sign-in method using a matched pair of keys, used after your face, fingerprint or PIN, that a fake website can’t use.",
    levels:{
     starter:[
      "A [[passkey]] lets you sign in without a password. You unlock your phone or computer with your face, fingerprint or PIN, and you’re in.",
      "Behind the scenes there are two matched keys. The **private key** stays with you, on your device or in your password manager. The **public key** goes to the website. The site sends a fresh puzzle, your device solves it with the private key, and the site checks the answer with the public key.",
      "Each passkey only works for the exact website it was made for. A fake look-alike site gets nothing, because your device won’t use the passkey there. And there’s nothing for you to type or read out, so nothing to trick out of you.",
      "Your fingerprint or face never leaves your device; it only unlocks it.",
      {key:"Passkeys are both easier and safer than passwords. Use them wherever they’re offered."}
     ],
     builder:[
      {table:[
        ["Where passkeys live","Notes"],
        ["Apple Passwords / iCloud Keychain","Syncs across your Apple devices, end-to-end encrypted"],
        ["Google Password Manager","Syncs across Android and Chrome where you’re signed in"],
        ["Windows Hello","Saved on that Windows device"],
        ["Separate password managers","Many now store and sync passkeys across systems"],
        ["Security key","Stays on the physical key; register a spare"]
      ]},
      "Creating one: in an account’s security settings choose **Create a passkey**, then confirm with your screen lock. For a Google account, open myaccount.google.com, choose **Security & sign-in** (older screens say **Security**) and look for **Passkeys**.",
      "Signing in on someone else’s computer: choose the option to use a phone. The computer shows a QR code, you scan it with your phone, which must be nearby, and approve there.",
      "Keep a backup route: passkeys on a second device, recovery codes, or a recovery method with the account.",
      "Common worries answered: a passkey is not your fingerprint (that stays on your device); it doesn’t reveal anything useful if the website is breached (the site only holds the public key); and losing one device doesn’t lose a synced passkey. Where a site supports both passwords and passkeys, the password usually remains, so keep it unique too.",
      "Passkeys are still rolling out, so you’ll use them alongside passwords for some time. Add one whenever a service offers it."
     ],
     pro:[
      "Passkeys are FIDO2 credentials used through the W3C WebAuthn API. At registration the authenticator generates a new key pair scoped to the site’s **relying party ID** (its domain); the public key and a credential ID are stored by the site. At sign-in the browser passes the site’s origin, and the authenticator signs a challenge only if the origin matches. Phishing resistance therefore doesn’t rely on the user reading the address.",
      "**Synced passkeys** are backed up and shared across a user’s devices by a credential manager, giving recoverability; **device-bound passkeys** (typical of hardware security keys) never leave the device, which some high-assurance settings require. NIST SP 800-63B-4 addresses syncable authenticators and sets requirements for them. Cross-device sign-in uses a QR code plus a Bluetooth proximity check, so a remote attacker can’t simply relay the QR code.",
      "Because the server stores only public keys, a breach of the website doesn’t expose reusable secrets. Remaining risks are account recovery flows (often weaker than the passkey itself), malware on an already-unlocked device, and services that still allow password sign-in alongside the passkey.",
      {tip:"After adding a passkey, see whether the service lets you remove or restrict password sign-in. If it doesn’t, keep a unique password and MFA on as well."}
     ]
    },
    related:["mfa","password-manager","url-anatomy","phishing"],
    sources:[{t:"Google Account Help: Sign in with a passkey instead of a password", url:"https://support.google.com/accounts/answer/13548313?hl=en"},{t:"Apple Support: About the security of passkeys", url:"https://support.apple.com/en-us/102195"},{t:"CISA: Implementing Phishing-Resistant MFA (fact sheet)", url:"https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf"}], checked:"2026-10"},

   {id:"software-updates", title:"Software updates and patches", aka:["patch","security update","vulnerability","zero-day","end of support"], tags:["security","devices"],
    summary:"Why updates fix security holes, why installing them promptly matters, and what happens when a device stops getting them.",
    levels:{
     starter:[
      "All software has mistakes, and some are security holes, called **vulnerabilities**. When a company finds one, it releases a fix, called a [[patch]], inside a [[software-update|software update]].",
      "Once the fix is out, attackers can study it and target everyone who hasn’t updated. So the safest time to update is soon.",
      "The UK NCSC calls applying updates one of the most important and quickest things you can do. Turn on automatic updates for your system, browser and apps, and restart when asked.",
      {key:"Turn on automatic updates everywhere, and restart when prompted."},
      {warn:"Real updates come from your device’s settings or official app store, never from a pop-up, email or text link."},
      "Updates often bring new features too, but the security fixes are the important part."
     ],
     builder:[
      {table:[
        ["Device","Where to check"],
        ["Windows 11","Start → Settings → Windows Update (Windows 10: Settings → Update & Security → Windows Update)"],
        ["macOS","System Settings → General → Software Update"],
        ["ChromeOS","Settings → About ChromeOS"],
        ["iPhone / iPad","Settings → General → Software Update"],
        ["Android","Usually Settings → System → Software update (varies by maker)"]
      ]},
      "Don’t forget apps (through their stores), browsers (most update themselves; restart them occasionally), and your home router, whose firmware (built-in software) may need updating through its app or admin page.",
      "Every device eventually reaches **end of support** and stops getting security fixes. The NCSC advises checking the manufacturer’s website to see if a model is still supported, and avoiding buying unsupported phones. An unsupported device is best kept away from banking and email.",
      "Make it painless: install updates at home on Wi-Fi with the device plugged in, as the NCSC suggests, or let them run overnight. Updates can need several gigabytes of free space, so if one keeps failing, check storage first.",
      "Be careful with update prompts that appear inside web pages or emails. Genuine system and browser updates come through the device’s own settings, the official app store or the app’s built-in updater.",
      "If a device says it can no longer update, it has probably reached end of support; plan to replace it for sensitive tasks."
     ],
     pro:[
      "Vulnerabilities are cataloged publicly with **CVE** identifiers, and vendors release fixes on regular cycles (for example Microsoft’s monthly security updates) plus urgent out-of-band patches. CISA maintains a **Known Exploited Vulnerabilities** catalog of flaws seen used in real attacks, which organizations use to prioritize.",
      "A **zero-day** is a flaw exploited before a fix exists. Zero-days are valuable and are mostly used against high-value targets; the far larger risk for most people is **n-day** exploitation of known, already-patched flaws on devices that haven’t updated. The gap between a patch’s release and attackers reverse-engineering it can be short.",
      "Some platforms update security components separately from full system updates: macOS delivers XProtect data automatically (checked daily by default, according to Apple), Android has Google Play system updates, and ChromeOS updates in the background with an A/B partition scheme so a failed update can roll back.",
      {tip:"If an update keeps failing, check free storage space and power first; many updates need several gigabytes free and a charger connected."},
      "Browsers deserve special attention because they face the internet constantly; they release security fixes frequently and usually apply them on restart, so restart your browser when it asks.",
      "For routers and smart-home gadgets, check whether automatic firmware updates are available in their app, and replace devices the maker no longer supports."
     ]
    },
    related:["malware","ransomware","threat-landscape"],
    read:[{book:"ncsc", where:"“Install the latest software and app updates”"}],
    sources:[{t:"NCSC: Install the latest software and app updates", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/install-the-latest-software-and-app-updates"},{t:"Microsoft Support: Windows Update FAQ", url:"https://support.microsoft.com/en-us/windows/windows-update-faq-8a903416-6f45-0718-f5c7-375e92dddeb2"}], checked:"2026-10"},

   {id:"public-wifi-https", title:"Public Wi-Fi, HTTPS and VPNs", aka:["HTTPS","padlock","VPN","café Wi-Fi","hotspot"], tags:["security","networks"],
    summary:"What HTTPS protects on public Wi-Fi, what risks remain, and what a VPN does and doesn’t do.",
    levels:{
     starter:[
      "[[https|HTTPS]] (the padlock in your browser) means your connection to a website is [[encryption|encrypted]]: scrambled so only your device and the website can read it. Most sites and apps use it today.",
      "So on [[public-wifi|public Wi-Fi]] in a café or airport, the network owner can generally see which sites you connect to, but not your passwords, messages or the pages you read. The US FTC says using public Wi-Fi is usually safe for this reason.",
      "Remaining risks: fake hotspots with convincing names, sign-in pages asking for more than they should, the rare site without HTTPS, and, as always, phishing.",
      {key:"The padlock protects the connection, not your judgment. Scam sites have padlocks too."},
      "A good habit is to check the network name with staff before joining, and to avoid entering card details on a Wi-Fi sign-in page."
     ],
     builder:[
      "A [[vpn|VPN]] (virtual private network) sends your traffic through an encrypted tunnel to the VPN company’s servers, then out to the internet.",
      {table:[
        ["A VPN does","A VPN doesn’t"],
        ["Hide which sites you visit from the local network and internet provider","Stop phishing or scams"],
        ["Change the IP address websites see","Block malware"],
        ["Help on untrusted networks or when required by work","Make you anonymous"],
        ["Shift trust to the VPN company","Protect you from a careless or dishonest VPN company"]
      ]},
      "Practical habits on public Wi-Fi: ask staff for the real network name; on Windows choose **Public network**; avoid entering card details on a Wi-Fi sign-in page; keep devices updated; use your phone’s mobile data or hotspot for anything you’d rather keep extra private.",
      {warn:"Be wary of free VPN apps whose business model isn’t clear. A VPN sees a lot about your traffic."},
      "Your phone’s mobile data is usually a good alternative when you’re unsure about a network, because the connection goes directly to your mobile carrier rather than through a shared hotspot.",
      "On a laptop, also make sure file sharing and network discovery are off for public networks. Windows does this automatically when the network is set to **Public network**; macOS keeps sharing services off unless you turn them on in **System Settings → General → Sharing**."
     ],
     pro:[
      "HTTPS is HTTP over **TLS**. TLS encrypts content and authenticates the server with a certificate issued for its domain name. On a shared network, metadata can still leak: the destination IP address, timing and volume, DNS lookups if they aren’t encrypted, and the server name in the TLS handshake (SNI) unless **Encrypted Client Hello** is in use. Encrypted DNS (DNS over HTTPS) is now built into major browsers and systems.",
      "**HSTS** tells browsers to use HTTPS only for a site, defeating attempts to downgrade connections to plain HTTP; many popular sites are preloaded into browsers. Certificate errors on public Wi-Fi are a real warning sign: never click through them for sites where you sign in.",
      "Wi-Fi’s own encryption (WPA2/WPA3) protects the radio link from people nearby, but everyone who knows a shared café password is on the same network. Wi-Fi Enhanced Open (OWE), a companion certification to WPA3, encrypts the radio link even on passwordless networks when both the network and device support it. A VPN adds a layer against local snooping and hides destinations from the network operator; it doesn’t change what the destination site, or the VPN operator, can see.",
      {tip:"A certificate warning on a site you use every day, appearing only on one network, is a reason to disconnect, not to click “continue”."}
     ]
    },
    related:["url-anatomy","device-encryption","phishing"],
    sources:[{t:"FTC: Are public Wi-Fi networks safe? What you need to know", url:"https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know"},{t:"MDN: What is a URL?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL"}], checked:"2026-10"},

   {id:"app-permissions", title:"App permissions", aka:["permissions","privacy settings","permission manager"], tags:["security","privacy","phones"],
    summary:"How apps ask for access to your location, camera, microphone, contacts and files, and how to decide and review.",
    levels:{
     starter:[
      "[[app-permissions|App permissions]] are the questions like “Allow this app to use your location?” Each Allow gives the app access to something sensitive: location, camera, microphone, contacts, photos, files, notifications.",
      "Ask one question: **does this app need this for what I use it for?** A map app needs location. A flashlight app doesn’t need your contacts.",
      "Choose the smallest access that works: **while using the app** rather than always, **approximate** location rather than precise, **selected photos** rather than all.",
      {key:"You can change your mind any time in Settings. Review permissions every few months."},
      "On computers, the same idea applies to camera, microphone, location and screen recording, which is why video-call apps ask for them the first time you use them.",
      "If you’re unsure, deny. Most apps ask again when they need something."
     ],
     builder:[
      {table:[
        ["Device","Where to review"],
        ["iPhone / iPad","Settings → Privacy & Security, then each permission"],
        ["Android","Settings → Security & privacy → Privacy → Permission manager (names vary)"],
        ["Windows 11","Settings → Privacy & security → App permissions"],
        ["macOS","System Settings → Privacy & Security"],
        ["ChromeOS","Settings → Privacy and security → Privacy controls"]
      ]},
      "Android also lets you set an app to lose permissions if it isn’t used for a while (“Pause app activity if unused” on recent versions), and both Android and iPhone show an indicator when the camera or microphone is in use.",
      "Be especially careful with powerful permissions: **accessibility** access on Android (lets an app read and control the screen), **device administrator** rights, permission to install other apps, and screen recording. Scams often ask for these to take over a phone.",
      "Google Play Protect may also send privacy alerts about apps that gain access to personal data.",
      "A quick review routine: open the permission list, look at **Location**, **Camera**, **Microphone**, **Contacts** and **Photos**, and remove access from anything you don’t recognize or no longer use. Then delete apps you haven’t opened in months; an uninstalled app can’t collect anything.",
      "Children’s and older relatives’ devices benefit from the same review, done together."
     ],
     pro:[
      "Mobile operating systems enforce permissions through **sandboxing**: each app runs in isolation and can reach protected resources only through system APIs that check its granted permissions. Runtime prompts, one-time grants, approximate location, limited photo access and auto-reset of unused permissions all exist to keep access minimal: the **principle of least privilege**.",
      "Permissions don’t cover everything. Apps can still collect what you type into them, and software development kits embedded in apps may share data with third parties. Platform privacy labels and data-safety sections in app stores summarize developer-declared practices, but they are self-reported.",
      "Abuse cases: stalkerware that uses accessibility and notification access to spy on a partner; banking-trojan apps on Android that request accessibility to read codes and overlay fake screens; and fake “security” or “cleaner” apps that demand broad access. Google Play Protect may block installation of unverified apps requesting sensitive permissions often abused in financial fraud.",
      {tip:"If someone else has had your unlocked phone, check device administrator apps, accessibility services and unknown apps, and consider your platform’s safety check tools."},
      "On desktops, macOS requires explicit consent for screen recording, camera, microphone and access to protected folders, and Windows 11 lists apps that recently used location, camera and microphone in its privacy settings, which makes unexpected access easier to spot."
     ]
    },
    related:["malware","public-wifi-https","device-encryption"],
    sources:[{t:"Android Help: Change app permissions on your Android phone", url:"https://support.google.com/android/answer/9431959?hl=en"},{t:"Google Play Help: Use Google Play Protect", url:"https://support.google.com/googleplay/answer/2812853?hl=en"}], checked:"2026-10"},

   {id:"device-encryption", title:"Screen locks and device encryption", aka:["BitLocker","Device Encryption","FileVault","encryption","screen lock"], tags:["security","devices"],
    summary:"How a screen lock plus encryption keeps a lost or stolen device’s data unreadable, and where to turn it on.",
    levels:{
     starter:[
      "[[encryption|Encryption]] scrambles data so it can only be read with the right key. **Device encryption** scrambles everything stored on your phone or computer; your sign-in (PIN, password, face or fingerprint) unlocks it.",
      "Without encryption, a thief could remove a laptop’s drive and read your files on another computer. With encryption, they get gibberish.",
      "Most phones and Chromebooks encrypt automatically once you set a screen lock. On computers, check: **Device Encryption** or **BitLocker** on Windows, **FileVault** on a Mac.",
      {key:"A screen lock plus encryption turns a lost device into a lost object, not a lost life."},
      "A strong screen lock matters as much as encryption, because the lock is what protects the key. A 6-digit or longer PIN, or a passphrase, is a good start, with a short auto-lock time.",
      "Also turn on your device’s find-my-device feature so you can lock or erase it remotely."
     ],
     builder:[
      {table:[
        ["Device","How"],
        ["Windows 11","Settings → Privacy & security → Device encryption. BitLocker controls are in Pro, Enterprise and Education editions."],
        ["Mac","System Settings → Privacy & Security → FileVault"],
        ["iPhone / iPad","Automatic when a passcode is set"],
        ["Android","Automatic on most recent phones with a screen lock"],
        ["Chromebook","Automatic for each user"]
      ]},
      "**Recovery keys** matter. On Windows with a Microsoft account, the recovery key is saved to that account. FileVault lets you use your iCloud account or a recovery key; Apple advises storing a recovery key somewhere other than the Mac. If you lose both your password and the recovery key, your data cannot be recovered.",
      "Pair encryption with a good screen lock: 6+ digit PIN or a passphrase, short auto-lock, and **find my device** turned on so you can locate, lock or erase a lost device.",
      "If someone steals an encrypted, locked device, they can usually only erase and resell it; your data stays unreadable. That’s why encryption matters most for laptops, which hold years of documents and saved sign-ins.",
      "Encryption has no noticeable effect on speed on modern devices, so there’s rarely a reason to leave it off. Check it once, store the recovery key, and you’re done."
     ],
     pro:[
      "Full-disk encryption on modern devices uses keys protected by dedicated hardware: a **TPM** on Windows PCs, the **Secure Enclave** on Apple devices, and hardware-backed keystores on Android. The hardware refuses to release keys unless the system boots unmodified and the user authenticates, and it rate-limits PIN guesses, which is why a short PIN can still resist brute force on a phone.",
      "Windows Device Encryption is BitLocker configured automatically on supported hardware; it typically activates when signing in with a Microsoft or work account, and isn’t turned on automatically with a local account. Android uses file-based encryption; data stays encrypted until the first unlock after a restart, which is why a powered-off phone is better protected than one that is merely locked.",
      "Encryption protects data **at rest**. It doesn’t protect a device that’s unlocked and in use, files you’ve shared or synced to the cloud (which depend on the cloud service’s protection), or data already copied by malware.",
      {tip:"Print or securely store the BitLocker or FileVault recovery key before you need it, especially if you sign in with a local account."},
      "Before selling or giving away a device, sign out of accounts and use the system’s reset option; on an encrypted device this destroys the keys, making old data unrecoverable."
     ]
    },
    related:["cia-triad","public-wifi-https","incident-response"],
    sources:[{t:"Microsoft Support: Device encryption in Windows", url:"https://support.microsoft.com/en-us/windows/device-encryption-in-windows-cf7e2b6f-3e70-4882-9532-18633605b7df"},{t:"Apple Support: Protect data on your Mac with FileVault", url:"https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac"}], checked:"2026-10"},

   {id:"incident-response", title:"What to do if you’re hacked or scammed", aka:["hacked account","recovery","report fraud","first hour plan"], tags:["security","response"],
    summary:"A calm, ordered plan for the first hour after an account is hacked, a scam payment or a malware infection.",
    levels:{
     starter:[
      "Anyone can be caught. Acting fast matters far more than how it happened, so skip the embarrassment and start.",
      {ol:[
        "**Get back in** using the service’s official recovery page.",
        "**Remove** forwarding rules and recovery details you don’t recognize.",
        "**Change the password**, and any others that used it.",
        "**Sign out** all other devices.",
        "**Turn on** two-step verification.",
        "**Warn** your contacts and **check** your bank.",
        "**Report** it if you lost money."
      ]},
      "If you paid a scammer or shared card details, call your bank immediately using the number on your card.",
      {key:"Write your plan down now, with your bank’s number and where your recovery codes are."},
      "If you think malware is involved, change passwords from a different device you trust, not the one that may be infected."
     ],
     builder:[
      "The UK NCSC’s guidance on recovering a hacked account goes in this order: contact the provider; check your email account for forwarding rules; change passwords; log all devices and apps out; set up 2SV; update your devices; notify your contacts; check bank statements and shopping accounts; report to Report Fraud if you lost money (Police Scotland on 101 in Scotland).",
      {table:[
        ["Situation","First move"],
        ["Typed a password into a fake page","Change it on the real site, plus anywhere reused"],
        ["Paid or gave card details","Call your bank or card provider now"],
        ["Opened a harmful file","Disconnect, scan, update, then change passwords from a clean device"],
        ["Ransomware","Disconnect, don’t connect backups, get help, restore from backup"],
        ["Can’t recover the account","Create a new one and tell contacts, banks and services the new details"]
      ]},
      "Reporting: UK, forward emails to `report@phishing.gov.uk` and texts to 7726. US, report at ReportFraud.ftc.gov and use IdentityTheft.gov if personal details were stolen. Elsewhere, use your national service.",
      "Signs an account has been hacked, according to the NCSC, include being unable to sign in, changed security settings, messages or notifications you don’t recognize, sign-ins from strange places or times, and unauthorized payments. Checking your account’s recent activity page is the fastest way to confirm."
     ],
     pro:[
      "Responders think in phases: **contain** (stop the bleeding: change credentials, revoke sessions, disconnect infected devices), **eradicate** (remove persistence such as mail rules, OAuth app grants, added recovery methods, malware), **recover** (restore access and data) and **learn** (fix the weakness that allowed it).",
      "Persistence is the commonly missed step. Attackers who take over an email account frequently add forwarding or deletion rules, register their own MFA method or passkey, grant a third-party app access, or change recovery details. Review all of these in the account’s security pages, and look at its recent activity log.",
      "Change passwords from a device you trust. If an infostealer was involved, the infected device may have leaked session cookies and every saved password, so treat all of them as exposed, sign out all sessions, and clean or reinstall the device first.",
      "Keep evidence (screenshots, message headers, transaction references) for your bank and for reports. Watch for follow-up scams: fake “recovery” services and calls claiming to be police or the bank’s fraud team are common after an incident.",
      {tip:"Most providers have a dedicated hacked-account page. Bookmark the ones for your main email and bank now, while you’re calm."},
      "After recovery, review what let the attacker in. Usually it’s a reused password, a missing second step, or a phishing slip; fixing that root cause is what prevents a repeat."
     ]
    },
    related:["mfa","phishing","social-engineering","data-breach"],
    sources:[{t:"NCSC: Recovering a hacked account", url:"https://www.ncsc.gov.uk/guidance/recovering-a-hacked-account"},{t:"NCSC: Report a scam email", url:"https://www.ncsc.gov.uk/collection/phishing-scams/report-scam-email"},{t:"FTC: How to recognize and avoid phishing scams", url:"https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"}], checked:"2026-10"}
  ],
  terms:[
   {id:"cybersecurity", term:"Cybersecurity", def:"Protecting devices, accounts and information from being stolen, changed, damaged or made unavailable.", codex:"threat-landscape"},
   {id:"threat", term:"Threat", def:"Anything that could cause harm to your devices, accounts or information, such as a scam message, malware or a leaked password.", codex:"threat-landscape"},
   {id:"cia-triad", term:"CIA triad", def:"The three goals of security: **confidentiality** (only the right people see it), **integrity** (it stays correct) and **availability** (you can use it when needed).", codex:"cia-triad"},
   {id:"phishing", term:"Phishing", def:"A fake message, pretending to be from someone you trust, that tries to get you to click, sign in, pay or share a code.", codex:"phishing"},
   {id:"spear-phishing", term:"Spear phishing", def:"Phishing aimed at a particular person or group, using real names or details to seem real.", codex:"phishing"},
   {id:"smishing", term:"Smishing", def:"Phishing by text message (SMS) or chat app, such as a fake parcel-fee text.", codex:"phishing"},
   {id:"vishing", term:"Vishing", def:"Phishing by phone call, such as a caller pretending to be your bank’s fraud team.", codex:"phishing"},
   {id:"quishing", term:"Quishing", def:"Phishing through a QR code, for example a fake sticker on a parking meter or a QR code in an email.", codex:"phishing"},
   {id:"scam", term:"Scam", def:"Any trick that uses lies to take your money or information.", codex:"social-engineering"},
   {id:"social-engineering", term:"Social engineering", def:"Tricking people, rather than breaking technology, to get access, information or money. It uses trust, urgency, fear or kindness.", codex:"social-engineering"},
   {id:"deepfake", term:"Deepfake", def:"Fake audio, video or images made with AI to copy a real person, such as a cloned voice asking a relative for money.", codex:"social-engineering"},
   {id:"malware", term:"Malware", def:"Short for malicious software: any program made to harm you or your device, such as viruses, spyware and ransomware.", codex:"malware"},
   {id:"virus", term:"Virus", def:"Malware that spreads by copying itself into other files or programs. People often say “virus” for all malware.", codex:"malware"},
   {id:"ransomware", term:"Ransomware", def:"Malware that scrambles your files so you can’t open them, and asks for payment to unlock them.", codex:"ransomware"},
   {id:"antivirus", term:"Antivirus", def:"Software that finds and removes malware. Windows and Android include it (Microsoft Defender Antivirus, Google Play Protect), and Macs check for known malware automatically.", codex:"malware"},
   {id:"data-breach", term:"Data breach", def:"When information stored by an organization, such as emails and passwords, is stolen or seen without permission.", codex:"data-breach"},
   {id:"credential-stuffing", term:"Credential stuffing", def:"Trying email addresses and passwords leaked from one site on many other sites. It only works where a password was reused.", codex:"data-breach"},
   {id:"password", term:"Password", def:"A secret you share with a service to prove who you are. A strong one is long, unpredictable and used in only one place.", codex:"passwords"},
   {id:"passphrase", term:"Passphrase", def:"A password made of several randomly chosen words, such as `kettle orbit maple lantern`. Long, strong and easier to remember.", codex:"passwords"},
   {id:"password-manager", term:"Password manager", def:"An app or built-in tool that creates, stores and fills in separate passwords (and passkeys), protected by one strong primary passphrase.", codex:"password-manager"},
   {id:"mfa", term:"Multi-factor authentication (MFA)", def:"Signing in with more than one kind of proof, such as a password plus a code or a passkey. Also called two-factor authentication (2FA) or 2-step verification (2SV).", codex:"mfa"},
   {id:"authenticator-app", term:"Authenticator app", def:"A phone app that shows a short sign-in code that changes about every 30 seconds, used as a second step.", codex:"mfa"},
   {id:"security-key", term:"Security key", def:"A small device you plug in or tap against your phone to confirm a sign-in. A fake website can’t use it.", codex:"mfa"},
   {id:"passkey", term:"Passkey", def:"A way to sign in without a password, using a pair of digital keys that your device’s face, fingerprint or PIN lets you use. It only works on the real website, so a fake site can’t use it.", codex:"passkeys"},
   {id:"phishing-resistant", term:"Phishing-resistant MFA", def:"Sign-in methods, such as passkeys and security keys, that check the real website automatically and give you nothing to type or read out, so they can’t be tricked out of you.", codex:"mfa"},
   {id:"mfa-fatigue", term:"MFA fatigue", def:"An attack where someone with your password sends repeated “Approve sign-in?” prompts, hoping you tap Approve. Also called push bombing.", codex:"mfa"},
   {id:"sim-swap", term:"SIM swap", def:"When a criminal persuades a mobile company to move your phone number to their SIM card, so they receive your calls and text codes.", codex:"mfa"},
   {id:"recovery-code", term:"Recovery code", def:"A one-time backup code that lets you sign in if you lose your usual second step. Keep them somewhere you can reach without your phone.", codex:"mfa"},
   {id:"number-matching", term:"Number matching", def:"A safer kind of phone prompt: the sign-in screen shows a number, and you must type or pick the same number on your phone before it approves.", codex:"mfa"},
   {id:"private-key", term:"Private key", def:"The half of a passkey that stays on your device or in your password manager. Only it can answer the website’s puzzle.", codex:"passkeys"},
   {id:"public-key", term:"Public key", def:"The half of a passkey that the website keeps. It can check an answer but can’t make one, so it is useless to a thief.", codex:"passkeys"},
   {id:"url", term:"URL", def:"A web address, such as `https://www.example.com/page`. It has parts: scheme, host name (including the domain), path and sometimes extra details after a `?`.", codex:"url-anatomy"},
   {id:"host-name", term:"Host name", def:"The part of a web address after `https://` and before the next single `/`, such as `login.example.com`. Its right-hand end is the domain.", codex:"url-anatomy"},
   {id:"domain", term:"Domain", def:"The registered name that says who runs a website, such as `example.com`. Find it at the right-hand end of the host name, just before the first single slash.", codex:"url-anatomy"},
   {id:"subdomain", term:"Subdomain", def:"Extra words to the left of a domain, such as `help.` in `help.example.com`. Whoever owns the domain chooses them, so they prove nothing.", codex:"url-anatomy"},
   {id:"lookalike-domain", term:"Look-alike domain", def:"A domain made to look like a real one, using swapped characters (`0` for `o`, `rn` for `m`) or extra words (`example-secure.com`).", codex:"url-anatomy"},
   {id:"url-shortener", term:"Link shortener", def:"A service that turns a long web address into a short one. Useful, but it hides where the link goes.", codex:"url-anatomy"},
   {id:"https", term:"HTTPS", def:"The secure way a browser talks to a website. The padlock means the connection is encrypted, not that the site is honest.", codex:"public-wifi-https"},
   {id:"encryption", term:"Encryption", def:"Scrambling information so only someone with the right key can read it. It protects data being sent (HTTPS) and data stored on devices.", codex:"device-encryption"},
   {id:"public-wifi", term:"Public Wi-Fi", def:"A wireless network shared by the public, such as in a café, hotel or airport. Usually fine for HTTPS sites; watch out for fake hotspots.", codex:"public-wifi-https"},
   {id:"fake-hotspot", term:"Fake hotspot", def:"A Wi-Fi network set up by a criminal with a name that looks real, such as “Airport Free WiFi”, often with a sign-in page that asks for card details.", codex:"public-wifi-https"},
   {id:"vpn", term:"VPN", def:"Virtual private network: an encrypted tunnel from your device to a VPN company’s servers. It hides your traffic from the local network but doesn’t stop phishing or malware.", codex:"public-wifi-https"},
   {id:"vulnerability", term:"Vulnerability", def:"A flaw in software that an attacker could use to get in or cause harm. Updates fix them.", codex:"software-updates"},
   {id:"software-update", term:"Software update", def:"A new version of software from its maker, often including fixes for security holes. Get them from your device’s settings or official app store.", codex:"software-updates"},
   {id:"patch", term:"Patch", def:"A fix for a specific flaw in software, delivered in an update.", codex:"software-updates"},
   {id:"zero-day", term:"Zero-day", def:"A security flaw that attackers use before the maker has released a fix.", codex:"software-updates"},
   {id:"end-of-support", term:"End of support", def:"The date after which a maker stops sending security updates for a device or system. After it, new flaws are never fixed.", codex:"software-updates"},
   {id:"scareware", term:"Scareware", def:"A fake virus warning, usually a web page with a phone number, that tries to scare you into calling, paying or installing something.", codex:"malware"},
   {id:"app-permissions", term:"App permissions", def:"The access you give an app to sensitive things such as your location, camera, microphone, contacts or photos. You can review and change them in Settings.", codex:"app-permissions"},
   {id:"screen-lock", term:"Screen lock", def:"The PIN, password, pattern, fingerprint or face that opens your device. The PIN or password behind it is the real protection.", codex:"device-encryption"},
   {id:"recovery-key", term:"Recovery key", def:"A long code that opens an encrypted computer’s data if you forget your password. Keep it away from the device.", codex:"device-encryption"},
   {id:"find-my-device", term:"Find My / Find Hub", def:"The built-in service (Find My on Apple devices, Find Hub on Android) that shows a lost device on a map and can lock or erase it from another device.", codex:"device-encryption"},
   {id:"forwarding-rule", term:"Forwarding rule", def:"An email setting that automatically sends copies of your mail to another address. Attackers add them to keep reading your mail.", codex:"incident-response"},
   {id:"sign-in-session", term:"Session", def:"A device or browser that stays signed in to your account. You can see and sign out sessions in the account’s security settings.", codex:"incident-response"}
  ],
  bank:[
   /* ---- Lesson 1 (t1u3-l1) · How attacks happen ---- */
   {id:"t1u3-q01", lesson:"t1u3-l1", level:1, q:"What is credential stuffing?", options:[
     {t:"Trying email addresses and passwords leaked from one site on many other sites", ok:true, why:"Attackers take leaked pairs and test them elsewhere. It works wherever a password was reused."},
     {t:"Guessing a password by trying every possible combination of characters", why:"That is guessing. Credential stuffing uses real passwords that have already leaked."},
     {t:"Filling a website’s sign-up form with many fake accounts", why:"That describes spam sign-ups, not credential stuffing."},
     {t:"Storing too many passwords in one password manager", why:"A password manager is a defense against credential stuffing, not a form of it."}
   ]},
   {id:"t1u3-q02", lesson:"t1u3-l1", level:2, q:"Why is your main email account especially valuable to an attacker?", options:[
     {t:"“Forgot password?” links for your other accounts are sent to it", ok:true, why:"If an attacker controls your email, they can use “Forgot password?” to take over many of your other accounts."},
     {t:"Email accounts store your bank card number by default", why:"They don’t. The danger is the power to reset other accounts."},
     {t:"Email passwords are always shorter than other passwords", why:"There is no such rule. Email is valuable for what it opens, not for its password length."},
     {t:"An email account can’t have two-step verification", why:"It can, and should. Email is the first account to protect."}
   ]},
   {id:"t1u3-q06", lesson:"t1u3-l1", level:2, q:"Mei’s friend says she has nothing worth stealing. Which of her things would an attacker most want?", options:[
     {t:"Her email account, which can reset her other accounts", ok:true, why:"Email opens money, shopping and chat accounts, and her contacts trust messages from it."},
     {t:"Her browser history, to sell to advertisers", why:"Data is traded, but access to her email is worth far more to an attacker."},
     {t:"Only her phone’s processing power", why:"Devices can be misused, but her accounts and contacts are the bigger prize."},
     {t:"Nothing, because attacks only hit companies", why:"Most attacks are automatic and aimed at huge numbers of ordinary people."}
   ]},
   {id:"t1u3-q07", lesson:"t1u3-l1", level:2, q:"Which habit would have stopped a credential-stuffing attack on Tomás’s email even though his reused password had leaked?", options:[
     {t:"Two-step verification on the email account", ok:true, why:"With a second step, the leaked password alone isn’t enough to sign in."},
     {t:"Installing antivirus on his laptop", why:"Antivirus finds malware on his device. The attacker signs in from their own computer with the real password."},
     {t:"Using a longer version of the same reused password", why:"If it is reused and leaked, its length doesn’t matter: attackers have the password itself."},
     {t:"Only visiting websites with a padlock", why:"The padlock protects the connection. Credential stuffing uses the real sign-in page."}
   ]},
   {id:"t1u3-q09", lesson:"t1u3-l1", level:3, q:"Oluwaseun’s friends receive loan requests from his account. It started when an old forum leaked the password he also used for his email. Which habit would have stopped the chain at the **earliest** step?", options:[
     {t:"A separate password for the forum", ok:true, why:"Then the leaked password would open nothing else, and credential stuffing fails at once."},
     {t:"Friends calling him before sending money", why:"That stops the last step, but by then his account is already taken over."},
     {t:"Two-step verification on his email", why:"That stops a later step: the password would still be tried, but the second step would block it."},
     {t:"Checking his email settings for unknown rules", why:"That finds the attacker after they are already in."}
   ]},
   {id:"t1u3-q46", lesson:"t1u3-l1", level:1, q:"Which of the five basic habits stops a scam message to your contacts at the very last step?", options:[
     {t:"Contacts checking by calling you on a number they know", ok:true, why:"Even if your account is taken over, a call to your known number shows the request is fake."},
     {t:"Installing updates", why:"Updates fix software flaws. They don’t help once someone is using your account to message people."},
     {t:"Backups", why:"Backups protect your files, not your contacts’ money."},
     {t:"A long password", why:"Once the account is taken over, the password has already failed. The last defense is your contacts checking."}
   ]},
   /* ---- Lesson 2 (t1u3-l6) · The main threats ---- */
   {id:"t1u3-q03", lesson:"t1u3-l6", level:1, q:"In the CIA triad, what does “integrity” mean?", options:[
     {t:"The information is correct and nobody changed it without permission", ok:true, why:"Integrity is about information staying correct."},
     {t:"Only the right people can see the information", why:"That is confidentiality."},
     {t:"You can use the information when you need it", why:"That is availability."},
     {t:"The people who handle the information are honest", why:"Honesty is a good quality, but in the CIA triad integrity refers to the information itself being correct."}
   ]},
   {id:"t1u3-q04", lesson:"t1u3-l6", level:3, q:"Fatima’s small business receives an email from a regular supplier saying their bank details have changed, with new details for the next payment. Which corner is at risk, and what is the right defense?", options:[
     {t:"Integrity: phone the supplier on a number she already has", ok:true, why:"The danger is acting on changed information. A call to a number she already has checks the change through a route the attacker doesn’t control."},
     {t:"Availability: make a backup of the email", why:"A backup keeps a copy, but it doesn’t check whether the new details are real."},
     {t:"Confidentiality: encrypt the email", why:"Encryption hides content from others; it can’t tell her whether the request is real."},
     {t:"Integrity: reply to the email and ask if the change is real", why:"If the supplier’s account was taken over or faked, the attacker will simply reply “yes”."}
   ]},
   {id:"t1u3-q05", lesson:"t1u3-l6", level:1, q:"Which of these is the best description of malware?", options:[
     {t:"Any software made to harm you or your device", ok:true, why:"Malware means malicious software, and includes viruses, spyware and ransomware."},
     {t:"Any software with bugs in it", why:"All software has bugs. Malware is software made to do harm on purpose."},
     {t:"A fake email that asks for your password", why:"That is phishing. Phishing can deliver malware, but they are different things."},
     {t:"Any program you got for free", why:"Many free programs are fine. Malware is defined by the harm it is made to do, not by its price."}
   ]},
   {id:"t1u3-q08", lesson:"t1u3-l6", level:2, q:"A caller says he is from “IT support” and asks Mei to read out a code that just arrived on her phone. Which threat is this?", options:[
     {t:"Social engineering", ok:true, why:"He is tricking a person, using authority and urgency, instead of breaking technology."},
     {t:"Ransomware", why:"Ransomware locks files and asks for payment. Nothing here touches her files."},
     {t:"A data breach", why:"A breach is data stolen from a company. Here a person is being tricked directly."},
     {t:"A virus", why:"No harmful program is involved; the attack is a conversation."}
   ]},
   {id:"t1u3-q47", lesson:"t1u3-l6", level:2, q:"Someone changes a clinic’s booking system so that some appointments show the wrong times. Which corner of the CIA triad is damaged most directly?", options:[
     {t:"Integrity", ok:true, why:"The information has been changed and is now wrong."},
     {t:"Confidentiality", why:"Nothing was shown to the wrong people. The times were changed."},
     {t:"Availability", why:"The system still works and can be used; the problem is that its information is wrong."},
     {t:"None, because no data was stolen", why:"An attack doesn’t have to steal anything. Changing data damages integrity."}
   ]},
   {id:"t1u3-q48", lesson:"t1u3-l6", level:3, q:"Ransomware locks a community club’s member list. Which defense lets the club get its list back without paying?", options:[
     {t:"A backup copy kept separately from the computer", ok:true, why:"Ransomware damages availability. A separate backup restores it."},
     {t:"Encrypting the list", why:"Encryption protects confidentiality. It doesn’t bring back files that are already locked."},
     {t:"A VPN on the club’s computer", why:"A VPN protects the connection. It does nothing for locked files."},
     {t:"Changing the club’s email password", why:"Worth doing if an account was involved, but it doesn’t unlock the files."}
   ]},
   /* ---- Lesson 3 (t1u3-l2) · Passwords and passphrases ---- */
   {id:"t1u3-q10", lesson:"t1u3-l2", level:2, q:"A website refuses passwords longer than 12 characters and won’t let you paste. What does that tell you?", options:[
     {t:"Its rules are out of date: current guidance says services should allow long passwords and pasting", ok:true, why:"NIST SP 800-63B says services should allow at least 64 characters and let you paste and use a password manager."},
     {t:"It is extra secure, because short passwords are harder to steal", why:"Short passwords have fewer possibilities, so they are easier to guess or crack."},
     {t:"You should use the same short password everywhere", why:"That is reuse, the biggest danger. Use a separate password for this site, as long as it allows."},
     {t:"Pasting is unsafe, so the site is right", why:"Blocking paste makes people choose short passwords they can type. The guidance says to allow it."}
   ]},
   {id:"t1u3-q11", lesson:"t1u3-l2", level:2, q:"Ravi’s generator gives him `lantern pebble violin harbor`. Which change keeps it strong or makes it stronger?", options:[
     {t:"Adding a fifth word from the generator", ok:true, why:"Each extra random word multiplies the possibilities by the size of the word list."},
     {t:"Swapping “harbor” for his cat’s name", why:"A word chosen for meaning is easier to predict, and pet names can be found online."},
     {t:"Changing letters to symbols, like `l@ntern`", why:"Guessing programs try these swaps automatically, so they add very little."},
     {t:"Shortening it to the first letters, `lpvh`", why:"Four characters have far too few possibilities."}
   ]},
   {id:"t1u3-q12", lesson:"t1u3-l2", level:1, q:"What does current NIST guidance say about forcing users to change passwords every 90 days?", options:[
     {t:"Services should not force it; a change is needed only when a password may have leaked", ok:true, why:"Scheduled changes produce predictable tweaks. Services should require a change only when there is evidence of a leak."},
     {t:"It is required for all services", why:"The current guidance says the opposite: no forced changes on a schedule."},
     {t:"It is required only for email accounts", why:"There is no such rule. Changes are tied to evidence of a leak, not to account type or a schedule."},
     {t:"Passwords should be changed every 30 days instead of every 90", why:"More frequent forced changes would make the problem worse."}
   ]},
   {id:"t1u3-q16", lesson:"t1u3-l2", level:1, q:"What does the UK NCSC recommend for making a password you need to remember?", options:[
     {t:"Three random words", ok:true, why:"The NCSC says three random words are strong enough and easy enough to remember."},
     {t:"Your pet’s name followed by your birth year", why:"Personal details are often findable, and the pattern is predictable."},
     {t:"A single dictionary word with numbers replacing letters", why:"The NCSC notes criminals know these swaps, so they add little strength."},
     {t:"A different 6-character password each week", why:"Short passwords are weak, and constant changes aren’t recommended."}
   ]},
   {id:"t1u3-q18", lesson:"t1u3-l2", level:2, q:"A learning app has a practice box labeled “Test your password strength here.” What should you type?", options:[
     {t:"A made-up example password, never a real one", ok:true, why:"Never type real passwords into practice tools or sites you don’t fully trust."},
     {t:"Your real email password, to see how strong it is", why:"You can’t know where that box sends what you type. Use made-up examples."},
     {t:"Your real password with one letter changed", why:"A near-copy gives away most of your password."},
     {t:"Your password manager’s primary passphrase", why:"That is your most important secret. Never type it anywhere except the manager itself."}
   ]},
   {id:"t1u3-q49", lesson:"t1u3-l2", level:1, q:"In the Python Lab, what does `print(7776 ** 2)` show?", options:[
     {t:"`60466176`", ok:true, why:"`**` means “to the power of”, so this is 7,776 × 7,776: the number of two-word passphrases from the EFF list."},
     {t:"`15552`", why:"That is 7,776 × 2. One `*` multiplies; two `**` raise to a power."},
     {t:"`77762`", why:"Python doesn’t join the digits together; it calculates."},
     {t:"An error, because `**` isn’t allowed", why:"`**` is Python’s power sign, as in Your turn 1."}
   ]},
   /* ---- Lesson 4 (t1u3-l7) · Password managers and breaches ---- */
   {id:"t1u3-q13", lesson:"t1u3-l7", level:2, q:"How does a password manager help protect you from phishing?", options:[
     {t:"It fills in passwords only on the exact site they were saved for", ok:true, why:"So it offers nothing on a look-alike site. When autofill stays quiet, that is a strong hint you are not on the real site."},
     {t:"It blocks all emails that contain links", why:"Password managers don’t filter email."},
     {t:"It makes fake websites show a red warning screen before they load", why:"That is a browser or security feature, not the password manager’s main protection."},
     {t:"It changes all your passwords every day", why:"Password managers don’t do this, and it wouldn’t stop phishing."}
   ]},
   {id:"t1u3-q14", lesson:"t1u3-l7", level:3, q:"Tomás finds his email address in three breaches. He stopped using two of those sites years ago. Which accounts does he most need to change?", options:[
     {t:"Any account that still uses the same password as those breached sites", ok:true, why:"Credential stuffing tries the leaked passwords everywhere. Accounts sharing them are the ones at risk now."},
     {t:"Only the one breached site he still uses", why:"That one matters, but other accounts with the same password are also exposed."},
     {t:"Only his email account, and nothing else", why:"Email is the most important, but every account sharing a leaked password needs a change."},
     {t:"None, because old breaches no longer matter", why:"Old leaked passwords are still tried for years if they were reused."}
   ]},
   {id:"t1u3-q15", lesson:"t1u3-l7", level:3, q:"Kenji used one long, random password for every account, and a small shop that stored it readably was breached. Which single change would have kept the damage to the shop alone?", options:[
     {t:"A different password for every account", ok:true, why:"Then the leaked password would open nothing else. Reuse is what spread one leak to every account."},
     {t:"An even longer password", why:"Length doesn’t help once the password itself has leaked."},
     {t:"Adding a symbol to the password", why:"A symbol doesn’t change anything once the real password is known."},
     {t:"Changing the password every 90 days", why:"It would still be the same password everywhere between changes, and attackers try leaks quickly."}
   ]},
   {id:"t1u3-q17", lesson:"t1u3-l7", level:2, q:"Priya is setting up a password manager. What should protect the manager itself?", options:[
     {t:"A strong passphrase used nowhere else, plus two-step verification", ok:true, why:"The manager guards everything, so it deserves a separate passphrase and a second step."},
     {t:"The same password she uses for her email, so it is easy to remember", why:"Reusing the email password means one leak could open both."},
     {t:"No password, since it is already encrypted", why:"The encryption depends on her primary passphrase. Without a strong one the vault is weak."},
     {t:"A 4-digit PIN", why:"Far too short to protect a vault holding every password."}
   ]},
   {id:"t1u3-q50", lesson:"t1u3-l7", level:3, q:"Ana’s Google account is her email and also holds all her saved passwords in Google Password Manager. What kind of password should the Google account have?", options:[
     {t:"A passphrase of four or five random words she can remember, also written on paper at home", ok:true, why:"This password opens the safe. If it exists only inside the manager, she could be locked out on a new phone."},
     {t:"A random password stored only in Google Password Manager", why:"She needs this password to open the manager. On a new or reset phone she would be stuck."},
     {t:"The same password as her old email, so she won’t forget it", why:"That is reuse; a leak of the old one would open everything."},
     {t:"Her birthday with a symbol added", why:"Personal details and simple patterns are on attackers’ guess lists."}
   ]},
   {id:"t1u3-q51", lesson:"t1u3-l7", level:1, q:"What do you type into Have I Been Pwned to check for breaches?", options:[
     {t:"Your email address only", ok:true, why:"It lists known breaches that included that address. Never type a password there."},
     {t:"Your email address and password", why:"Never type a real password into a website to check it. The service only needs your address."},
     {t:"Your bank card number", why:"The service checks email addresses, not card numbers."},
     {t:"Your password manager’s primary passphrase", why:"Never type it anywhere except the manager itself."}
   ]},
   /* ---- Lesson 5 (t1u3-l3) · Two-step verification ---- */
   {id:"t1u3-q19", lesson:"t1u3-l3", level:1, q:"Which pair is an example of two different kinds of factor?", options:[
     {t:"A password and a code from an app on your phone", ok:true, why:"A password is something you know and the app code is something you have: two different kinds of proof, so a thief needs both."},
     {t:"A password and a second password you also have to remember", why:"Both are things you know, so one fake page could capture both."},
     {t:"A PIN and a security question", why:"Both are things you know."},
     {t:"Your username and your password", why:"A username isn’t secret, so it isn’t a factor."}
   ]},
   {id:"t1u3-q21", lesson:"t1u3-l3", level:2, q:"Ana keeps getting “Approve sign-in?” prompts at midnight for her work account. Which feature would make it much harder for her to approve one by mistake?", options:[
     {t:"Number matching, where she must type the number shown on the sign-in screen", ok:true, why:"She can’t see the attacker’s sign-in screen, so she can’t match the number."},
     {t:"A longer password", why:"The attacker already has her password; length doesn’t stop the prompts."},
     {t:"Switching to codes by text message", why:"Text codes are weaker, and can be tricked out of her or taken by a SIM swap."},
     {t:"Turning off notifications at night", why:"The prompts would still wait for her in the morning, and the attacker still has her password."}
   ]},
   {id:"t1u3-q23", lesson:"t1u3-l3", level:1, q:"What are recovery codes for?", options:[
     {t:"Signing in if you lose your usual second step", ok:true, why:"For example, if you lose your phone. Each one-time code replaces your second step once."},
     {t:"Recovering deleted files", why:"That is what backups are for."},
     {t:"Unlocking your phone if you forget its PIN", why:"Recovery codes belong to online accounts, not your phone’s screen lock."},
     {t:"Proving your identity to your bank over the phone", why:"Never read out codes on the phone. Recovery codes are only for signing in to the service that gave them."}
   ]},
   {id:"t1u3-q24", lesson:"t1u3-l3", level:2, q:"Which is the main weakness of codes sent by text message?", options:[
     {t:"Your number can be moved to a criminal’s SIM card", ok:true, why:"This is a SIM swap. Text codes depend on your phone number, which can be taken over through the mobile company. They can also be tricked out of you."},
     {t:"They need an internet connection", why:"Text messages arrive over the mobile network; that isn’t their weakness."},
     {t:"They are too long to type", why:"Usually 6 digits. The issue is security, not length."},
     {t:"They don’t work as a second step for most accounts", why:"They do work and are much better than nothing. They are just the weakest option."}
   ]},
   {id:"t1u3-q25", lesson:"t1u3-l3", level:3, q:"Sione gets a text: “Your bank: a code is on its way. Our agent will call to confirm it.” Then someone calls asking for the code. Why does the caller need it?", options:[
     {t:"They already have his password and need the second step to sign in or approve a payment as him", ok:true, why:"The code is the last thing between the scammer and his account. A real bank never asks for it."},
     {t:"To check that his phone is working", why:"No bank checks phones this way. Asking for a code is the scam."},
     {t:"To send him a refund", why:"Refunds never need a sign-in code read out to a caller."},
     {t:"To cancel the code so nobody can use it", why:"Codes expire by themselves. Reading it out would let the caller use it."}
   ]},
   {id:"t1u3-q26", lesson:"t1u3-l3", level:2, q:"Ji-woo uses an iPhone and wants a way back into her Apple Account if she loses her phone. She can’t find any backup codes. What should she set up?", options:[
     {t:"A recovery contact in Settings → [her name] → Sign-In & Security", ok:true, why:"Apple Accounts don’t use backup codes. A trusted recovery contact can help her get back in."},
     {t:"A screenshot of her passcode saved on the phone", why:"If she loses the phone, she loses the screenshot too, and anyone with the phone could read it."},
     {t:"Turn off two-factor authentication", why:"That removes protection. Apple keeps it on for most accounts."},
     {t:"Her password in a note in the same Apple Account", why:"She would need to get into the account to read the note."}
   ]},
   /* ---- Lesson 6 (t1u3-l8) · Passkeys ---- */
   {id:"t1u3-q20", lesson:"t1u3-l8", level:1, q:"Which methods does CISA call phishing-resistant?", options:[
     {t:"Security keys and passkeys", ok:true, why:"They check the real website automatically and give you nothing to type or read out."},
     {t:"Codes sent by text message", why:"Text codes can be tricked out of you and are exposed to SIM swaps. They are the weakest option."},
     {t:"Codes from an authenticator app", why:"Better than text codes, but a fake site can still ask you to type the code."},
     {t:"Security questions", why:"These aren’t a second factor at all; answers can often be found or guessed."}
   ]},
   {id:"t1u3-q22", lesson:"t1u3-l8", level:2, q:"Why can’t a fake look-alike website use your passkey?", options:[
     {t:"Each passkey works only on the exact site it was made for", ok:true, why:"Your device checks the address. The fake address has no passkey to ask for, so nothing is handed over."},
     {t:"Fake websites can’t use HTTPS", why:"Fake websites often use HTTPS. Protection comes from the passkey being tied to the real address."},
     {t:"Your fingerprint is sent to the real site to compare first", why:"Your fingerprint never leaves your device; it only unlocks the device."},
     {t:"Passkeys expire every 30 seconds", why:"That describes authenticator app codes, not passkeys."}
   ]},
   {id:"t1u3-q27", lesson:"t1u3-l8", level:1, q:"When you sign in with a passkey using your fingerprint, what happens to your fingerprint?", options:[
     {t:"It stays on your device and only lets you use the passkey there", ok:true, why:"Your fingerprint unlocks your own device; it is never sent to the website."},
     {t:"It is sent to the website to compare with a stored copy", why:"Websites never receive your fingerprint with passkeys."},
     {t:"The website keeps a copy as a backup", why:"The website keeps only the public key, never your fingerprint."},
     {t:"It is sent only the first time you create the passkey", why:"It is never sent, not even when the passkey is created."}
   ]},
   {id:"t1u3-q52", lesson:"t1u3-l8", level:3, q:"Alana always signs in to her bank with a passkey. Today a page she reached from a text asks for her password instead. What should she do?", options:[
     {t:"Stop, close the page and open the bank’s app herself", ok:true, why:"A password box where she normally uses a passkey is the warning sign. Most banks keep a password next to the passkey, and a fake page can ask for it."},
     {t:"Type the password, because the passkey protects her anyway", why:"The passkey can’t protect a password she types herself. The fake page would get it."},
     {t:"Type the password but not the passkey", why:"Typing the password is exactly what the fake page wants."},
     {t:"Check for the padlock, then type the password", why:"Scam sites have padlocks too. The padlock doesn’t say who runs the page."}
   ]},
   {id:"t1u3-q53", lesson:"t1u3-l8", level:1, q:"Where is the private key of a passkey kept?", options:[
     {t:"On your device or in your password manager", ok:true, why:"It never leaves your side. The website only gets the public key."},
     {t:"On the website’s server", why:"The website keeps only the public key, which can check answers but not make them."},
     {t:"With your mobile company", why:"Mobile companies have nothing to do with passkeys."},
     {t:"In an email the website sends you", why:"Passkeys are never sent by email."}
   ]},
   {id:"t1u3-q54", lesson:"t1u3-l8", level:2, q:"Mateo loses his Android phone. His passkeys were saved in Google Password Manager. What happens to them?", options:[
     {t:"They are synced, so they come back when he signs in to his Google Account on a new phone", ok:true, why:"Synced passkeys move with the account. He should still keep recovery codes in case he can’t sign in."},
     {t:"They are lost forever, and every account is closed", why:"Synced passkeys are backed up with his account."},
     {t:"Whoever finds the phone can use them without unlocking it", why:"Passkeys can only be used after the phone is unlocked with his face, fingerprint or PIN."},
     {t:"The websites delete them automatically", why:"Websites don’t know the phone was lost. He can remove old passkeys himself in each account."}
   ]},
   /* ---- Lesson 7 (t1u3-l4) · Reading web addresses ---- */
   {id:"t1u3-q28", lesson:"t1u3-l4", level:2, q:"What is the real domain in `https://login.northwindbank.co.uk.verify-id.com/start`?", options:[
     {t:"verify-id.com", ok:true, why:"Read the host name from the right: `.com`, then `verify-id`. Everything to the left is a subdomain."},
     {t:"northwindbank.co.uk", why:"Here it is only part of the subdomain. Whoever owns `verify-id.com` chose those letters."},
     {t:"login.northwindbank", why:"These are subdomains on the left; they prove nothing."},
     {t:"start", why:"`/start` is the path, after the first single slash. It is just a page name."}
   ]},
   {id:"t1u3-q29", lesson:"t1u3-l4", level:1, q:"What does the padlock (HTTPS) in a browser tell you?", options:[
     {t:"The connection between your device and the site is encrypted", ok:true, why:"That is all it means. It says nothing about whether the site is honest."},
     {t:"The site is run by a trustworthy company", why:"Scam sites use HTTPS too."},
     {t:"The site has been checked by your government", why:"No such check is implied by the padlock."},
     {t:"The site can’t contain malware", why:"HTTPS protects the connection; it doesn’t vouch for the content."}
   ]},
   {id:"t1u3-q55", lesson:"t1u3-l4", level:1, q:"In `https://shop.greenleaf.org/cart`, which part is the path?", options:[
     {t:"`/cart`", ok:true, why:"The path is everything after the first single slash. It is just a page name."},
     {t:"`shop.`", why:"That is a subdomain, part of the host name."},
     {t:"`greenleaf.org`", why:"That is the domain, which tells you who runs the site."},
     {t:"`https://`", why:"That is the scheme, which says how the browser connects."}
   ]},
   {id:"t1u3-q56", lesson:"t1u3-l4", level:2, q:"Why is the real domain of `www.northwind.co.uk` three parts long (`northwind.co.uk`) instead of two?", options:[
     {t:"`.co.uk` is a two-part ending, so the name before it is the third part", ok:true, why:"Some countries use two-part endings such as `.co.uk`, `.com.au` and `.co.jp`."},
     {t:"All British domains have three parts because of `www`", why:"`www` is a subdomain. The ending `.co.uk` is what makes the domain three parts long."},
     {t:"It is a look-alike domain", why:"Nothing here imitates another name. It is a normal two-part ending."},
     {t:"The domain is only `co.uk`", why:"`co.uk` is the ending, used by many companies. The name before it is what identifies the owner."}
   ]},
   {id:"t1u3-q57", lesson:"t1u3-l4", level:2, q:"In the Python Lab, what does `print(\"www.greenleaf.org\".split(\".\"))` show?", options:[
     {t:"`['www', 'greenleaf', 'org']`", ok:true, why:"`.split(\".\")` cuts the text at every dot and shows the pieces as a list. From the right: `org`, then `greenleaf`."},
     {t:"`['www.greenleaf.org']`", why:"That would be the result with nothing to cut. Here there are two dots, so there are three pieces."},
     {t:"`['www', 'greenleaf.org']`", why:"`.split` cuts at every dot, including the second one."},
     {t:"`greenleaf.org`", why:"`.split` doesn’t find the domain for you; it shows all the pieces. You read the domain from the right."}
   ]},
   {id:"t1u3-q58", lesson:"t1u3-l4", level:2, q:"A text that says it is from your bank contains a short link such as `https://sho.rt/3xYz`. What can you tell about where it goes?", options:[
     {t:"Nothing: you can’t see the destination, so open the bank’s app yourself", ok:true, why:"Short links hide the real address. Real organizations use them too, so the safe move is a route you already trust."},
     {t:"It must go to the bank, because the text says so", why:"Anyone can write “your bank” in a text. The link could go anywhere."},
     {t:"It is certainly a scam, because banks never use short links", why:"Some real organizations use them. You just can’t check where they go."},
     {t:"It is safe if it starts with `https://`", why:"HTTPS only means the connection is encrypted. Scam sites use it too."}
   ]},
   /* ---- Lesson 8 (t1u3-l9) · Spotting phishing and scams ---- */
   {id:"t1u3-q30", lesson:"t1u3-l9", level:3, q:"Hana gets an email from “Northwind Bank” <service@northwind-bank-help.com> saying her account will be closed in 24 hours unless she verifies it. What is the clearest sign it is phishing?", options:[
     {t:"The sender’s domain isn’t the bank’s, and there is a deadline", ok:true, why:"The address after `@` shows a look-alike domain, and the 24-hour deadline is a classic pressure trick."},
     {t:"The display name says “Northwind Bank”", why:"Display names can say anything; that is why you check the address instead. On its own it isn’t a sign either way."},
     {t:"It was sent to her correct email address", why:"Scammers often have real addresses from breaches; this proves nothing."},
     {t:"It shows the bank’s logo", why:"Logos are easy to copy, so a logo proves nothing either way."}
   ]},
   {id:"t1u3-q31", lesson:"t1u3-l9", level:2, q:"A café table has a QR code sticker for paying your bill. What should you check before you pay?", options:[
     {t:"The address your phone shows after scanning, read from the right", ok:true, why:"A QR code is a link you can’t read. Fake stickers can cover real ones, so check the domain before you open it."},
     {t:"That the sticker looks new and clean", why:"A fake sticker can look brand new. Only the address tells you where it goes."},
     {t:"That the payment page has a padlock", why:"Scam pages have padlocks too."},
     {t:"Nothing: QR codes in shops are checked by the shop", why:"Anyone can put a sticker on a table."}
   ]},
   {id:"t1u3-q32", lesson:"t1u3-l9", level:2, q:"Which of the NCSC’s scam tricks are used in “Only 3 tickets left at this price, buy in the next 10 minutes!”?", options:[
     {t:"Scarcity and urgency", ok:true, why:"“Only 3 left” is scarcity; “in the next 10 minutes” is urgency."},
     {t:"Authority", why:"Nothing here claims to be from an official body."},
     {t:"Current events", why:"No news event or season is mentioned."},
     {t:"No trick; it is a normal offer", why:"Real shops can run offers, but this pressure pattern is what scams rely on. Pause and check."}
   ]},
   {id:"t1u3-q33", lesson:"t1u3-l9", level:3, q:"A caller who sounds exactly like Dmitri’s sister asks for money by cryptocurrency, right now. Why do scammers ask for cryptocurrency or gift cards?", options:[
     {t:"The money is very hard to trace or get back", ok:true, why:"That is why these payment methods are a strong scam signal, whoever seems to be asking."},
     {t:"They are faster for family emergencies", why:"A real relative can wait while you call them back on a known number."},
     {t:"Banks require them for urgent payments", why:"Banks don’t require gift cards or cryptocurrency for anything."},
     {t:"They protect the sender from fraud", why:"The opposite: they give the sender almost no protection."}
   ]},
   {id:"t1u3-q35", lesson:"t1u3-l9", level:1, q:"Where do you find your own country’s official scam-reporting service?", options:[
     {t:"On your government’s official website", ok:true, why:"Search the government’s own site for scam, fraud or cybercrime reporting. In the UK and US, scam texts can also be forwarded to 7726."},
     {t:"In a link inside the scam message", why:"Never use anything in the message itself."},
     {t:"By replying STOP to the scam text", why:"Replying shows your number is active and reports nothing."},
     {t:"On a website a caller gives you", why:"A caller’s website may belong to the scammers."}
   ]},
   {id:"t1u3-q36", lesson:"t1u3-l9", level:3, q:"Amara meets someone on a marketplace app who quickly asks to “continue on a private chat app” and then recommends a cryptocurrency investment with guaranteed returns. What does this pattern suggest?", options:[
     {t:"An investment scam that moves her off the platform", ok:true, why:"Moving you off the platform takes you away from its protections. “Guaranteed” returns plus cryptocurrency are classic investment-scam signs."},
     {t:"A normal business contact being efficient", why:"Real contacts rarely push guaranteed-profit investments, especially in cryptocurrency."},
     {t:"Safe, as long as the chat app is encrypted", why:"Encryption protects messages on the way; it can’t make the person honest."},
     {t:"Safe, if they share a screenshot of their profits first", why:"Screenshots are easy to fake and are a common part of the scam."}
   ]},
   /* ---- Lesson 9 (t1u3-l5) · Updates, safe apps and permissions ---- */
   {id:"t1u3-q37", lesson:"t1u3-l5", level:1, q:"What is a patch?", options:[
     {t:"A fix for a flaw in software, delivered in an update", ok:true, why:"Patches close security holes and fix bugs."},
     {t:"A new feature added to an app", why:"Updates may add features too, but a patch is the fix for a flaw."},
     {t:"A type of malware", why:"A patch is the fix, not the threat."},
     {t:"A backup copy of your files", why:"That is a backup."}
   ]},
   {id:"t1u3-q38", lesson:"t1u3-l5", level:2, q:"Why is it important to install updates soon after they are released?", options:[
     {t:"Attackers study the fix and target devices that haven’t updated", ok:true, why:"Once a fix is public, attackers can study it to find the flaw, so devices that aren’t updated become easier targets."},
     {t:"Old updates expire after a week and can’t be installed at all", why:"Updates don’t expire like this; the risk is the time your device stays without the fix."},
     {t:"Updates only work if installed on the day of release", why:"They work whenever installed; delay leaves you exposed longer."},
     {t:"Installing quickly makes the device run faster", why:"Some updates improve speed, but the security reason is the important one."}
   ]},
   {id:"t1u3-q39", lesson:"t1u3-l5", level:2, q:"Lin’s Android phone shows a web page: “Virus found! Install CleanerPro now.” Where should she check her phone’s real protection?", options:[
     {t:"Play Protect, in the Google Play app", ok:true, why:"Android’s built-in protection is Google Play Protect. Real warnings never come as web pages with install buttons."},
     {t:"The install button on the web page", why:"That button is likely to install the malware itself."},
     {t:"A phone number shown on the page", why:"A phone number in a pop-up is a classic tech-support scam."},
     {t:"FileVault", why:"FileVault is Mac disk encryption, not Android protection."}
   ]},
   {id:"t1u3-q42", lesson:"t1u3-l5", level:2, q:"A free photo-filter app asks for contacts, microphone, exact location and photos. Which of these could it reasonably need?", options:[
     {t:"Access to the photos she chooses to edit", ok:true, why:"A photo filter needs photos to work, and “selected photos only” is often enough."},
     {t:"Her contacts", why:"Editing photos doesn’t need her contacts."},
     {t:"Her exact location all the time", why:"A filter doesn’t need to know where she is."},
     {t:"The microphone", why:"Photo editing doesn’t use sound."}
   ]},
   {id:"t1u3-q59", lesson:"t1u3-l5", level:3, q:"It is December 2026. Wei’s home laptop runs Windows 10, and Windows Update says it no longer gets security updates. It still works well. What is the best advice?", options:[
     {t:"Do banking and email on a device that still gets security updates", ok:true, why:"Without updates, new flaws on the laptop are never fixed. Important accounts belong on supported devices."},
     {t:"Install a VPN, and then it is as safe as an updated computer", why:"A VPN protects the connection, not the laptop’s own unfixed flaws."},
     {t:"Turn off Windows Update so it stops showing messages", why:"That makes things worse, and hides any fixes that do arrive."},
     {t:"Download Windows updates from websites instead", why:"Update downloads from websites are a common way to spread malware."}
   ]},
   {id:"t1u3-q60", lesson:"t1u3-l5", level:1, q:"What is a zero-day?", options:[
     {t:"A flaw that attackers use before the maker has released a fix", ok:true, why:"The maker has had “zero days” to fix it. These are rare and usually aimed at important targets."},
     {t:"A day when no updates are released", why:"The term describes a flaw, not a calendar day."},
     {t:"The first day after you buy a device", why:"That isn’t what the term means."},
     {t:"A flaw that has already been fixed", why:"Fixed flaws are the everyday risk on devices that aren’t updated; a zero-day has no fix yet."}
   ]},
   /* ---- Lesson 10 (t1u3-l10) · Locks, encryption and a lost phone ---- */
   {id:"t1u3-q43", lesson:"t1u3-l10", level:2, q:"Kai turns on FileVault on his Mac and is shown a recovery key. What is it for?", options:[
     {t:"Opening the Mac’s data if he forgets his password", ok:true, why:"That is why it must be kept somewhere other than the Mac."},
     {t:"Signing in to his Apple Account on a new phone", why:"The recovery key belongs to the Mac’s encryption, not to his online account."},
     {t:"Unlocking the screen faster", why:"It isn’t used for everyday unlocking."},
     {t:"Removing malware", why:"Encryption keeps stored data unreadable; it doesn’t remove malware."}
   ]},
   {id:"t1u3-q45", lesson:"t1u3-l10", level:2, q:"Why should you store your encryption recovery key somewhere other than the encrypted device?", options:[
     {t:"It is the way back in if you forget your password", ok:true, why:"If it is locked inside the device, you can’t reach it when you need it. Apple advises keeping the FileVault key away from the Mac; the same applies to BitLocker keys."},
     {t:"The recovery key slows down the device if stored on it", why:"Where you keep it doesn’t affect speed. The issue is being able to reach it when locked out."},
     {t:"Recovery keys expire if kept on the device", why:"They don’t expire. They are just unreachable when you are locked out."},
     {t:"So that anyone who finds the device can unlock it", why:"The opposite: it should be kept safely away from the device."}
   ]},
   {id:"t1u3-q61", lesson:"t1u3-l10", level:1, q:"How many times more possible PINs does a 6-digit PIN have than a 4-digit PIN?", options:[
     {t:"100 times", ok:true, why:"10 ** 6 is 1,000,000 and 10 ** 4 is 10,000. Dividing gives 100, as in Your turn 1."},
     {t:"2 times", why:"Two extra digits don’t add; each one multiplies by 10."},
     {t:"20 times", why:"That is 2 × 10. Each extra digit multiplies by 10, so two extra digits multiply by 10 × 10."},
     {t:"1,000,000 times", why:"1,000,000 is the number of 6-digit PINs, not how many times more."}
   ]},
   {id:"t1u3-q62", lesson:"t1u3-l10", level:2, q:"Mia’s phone is stolen. What should she do first?", options:[
     {t:"Lock or erase it from another device with Find My or Find Hub", ok:true, why:"First stop anyone using the phone itself. Then call the mobile company and change her email password."},
     {t:"Change every password on every account, one by one", why:"Important, but slow. Locking the phone and changing her email password come first."},
     {t:"Wait a day to see if it turns up", why:"Waiting gives a thief time. Lock it now; she can unlock it if it comes back."},
     {t:"Buy a new phone with the same number", why:"Blocking the SIM comes soon, but first lock the phone from another device."}
   ]},
   {id:"t1u3-q63", lesson:"t1u3-l10", level:2, q:"Why must Find My or Find Hub be turned on **before** a phone is lost?", options:[
     {t:"It can’t be switched on from another device once the phone is gone", ok:true, why:"The setting is on the phone itself, so check it now (Your turn 3)."},
     {t:"It only works in the first hour after it is turned on", why:"It keeps working as long as it is on."},
     {t:"It slows the phone down if turned on later", why:"Turning it on doesn’t affect speed."},
     {t:"The mobile company turns it on only for new phones", why:"You control the setting, not the mobile company."}
   ]},
   {id:"t1u3-q64", lesson:"t1u3-l10", level:1, q:"Your phone opens with your fingerprint. What is the real lock behind it?", options:[
     {t:"The PIN or password the fingerprint falls back to", ok:true, why:"If the fingerprint fails, the phone asks for the PIN or password, so that is what must be strong."},
     {t:"The fingerprint itself, so the PIN doesn’t matter", why:"Anyone can choose “use PIN” instead, so a weak PIN weakens the whole lock."},
     {t:"The SIM card", why:"The SIM carries your phone number; it doesn’t lock the screen."},
     {t:"Your email password", why:"Your email password protects your email account, not the phone’s screen."}
   ]},
   /* ---- Lesson 11 (t1u3-l11) · Public Wi-Fi ---- */
   {id:"t1u3-q40", lesson:"t1u3-l11", level:2, q:"On café Wi-Fi, Hana opens a page that her browser marks “Not secure”. What is the risk?", options:[
     {t:"What she types or reads on that page could be read on the network", ok:true, why:"Without HTTPS, the connection isn’t encrypted. Don’t type anything private there."},
     {t:"There is no risk; the café’s Wi-Fi protects her", why:"The Wi-Fi itself doesn’t encrypt what she sends to the website."},
     {t:"Only the site’s name can be seen", why:"That is what the network sees **with** HTTPS. Without it, the content can be read too."},
     {t:"Her phone will get a virus just from opening it", why:"The warning is about the connection being readable, not about malware."}
   ]},
   {id:"t1u3-q41", lesson:"t1u3-l11", level:3, q:"Kenji’s VPN is on. He taps a link in a text and types his bank password into the page that opens. Why doesn’t the VPN protect him?", options:[
     {t:"A VPN protects the route, not against fake websites", ok:true, why:"The fake page works just as well through the VPN tunnel. Only checking the address, or using the bank’s app, would help."},
     {t:"VPNs only work on Wi-Fi, not on mobile data", why:"VPNs work on both. The problem is the fake page, not the network."},
     {t:"The VPN company can read his password", why:"With HTTPS, it can’t. The problem is that the fake site gets the password directly."},
     {t:"It does protect him: VPNs block fake sites", why:"Most VPNs don’t, and none can catch every scam."}
   ]},
   {id:"t1u3-q65", lesson:"t1u3-l11", level:1, q:"What is a simple safe alternative to public Wi-Fi when you want to check your bank?", options:[
     {t:"Your phone’s own mobile data", ok:true, why:"It avoids the shared network and any fake hotspot."},
     {t:"Any open network with a strong signal", why:"A strong signal says nothing about who runs the network."},
     {t:"The network with “Free” in its name", why:"Anyone can name a network; that is how fake hotspots work."},
     {t:"Turning off the padlock", why:"You can’t turn off HTTPS, and you wouldn’t want to."}
   ]},
   {id:"t1u3-q66", lesson:"t1u3-l11", level:2, q:"Amara turns on a VPN on café Wi-Fi. What can the café’s network now see?", options:[
     {t:"Only that she is connected to the VPN company", ok:true, why:"The tunnel hides which sites she visits from the café. The VPN company can now see them instead."},
     {t:"Every site she visits and everything she types", why:"The tunnel is encrypted, so the café sees only the connection to the VPN."},
     {t:"Nothing at all, not even that she is online", why:"The café still sees her device connected and sending encrypted data to the VPN."},
     {t:"Her passwords, because VPNs remove HTTPS", why:"A VPN adds a layer; HTTPS still protects her passwords."}
   ]},
   {id:"t1u3-q67", lesson:"t1u3-l11", level:1, q:"Which network type should a Windows laptop use on a café’s Wi-Fi?", options:[
     {t:"Public network", ok:true, why:"Public hides the laptop from other devices on the network. It is the safe default."},
     {t:"Private network", why:"Private is only for your home network, where you trust the other devices."},
     {t:"Shared network", why:"Windows doesn’t have this option, and sharing is what you want to avoid."},
     {t:"It doesn’t matter on Wi-Fi", why:"It matters: the network type controls whether others can see your laptop."}
   ]},
   {id:"t1u3-q68", lesson:"t1u3-l11", level:2, q:"Most websites use HTTPS now. Which risk remains on public Wi-Fi?", options:[
     {t:"A fake hotspot with a sign-in page that asks for card details", ok:true, why:"HTTPS can’t help if you type your details into a page run by the criminal."},
     {t:"The café reading the passwords you type on HTTPS sites", why:"HTTPS encrypts what you type, so the network can’t read it."},
     {t:"The Wi-Fi changing the balance in your bank account", why:"The network can’t change your bank’s records."},
     {t:"Your phone’s encryption being turned off", why:"Joining Wi-Fi doesn’t change your device’s encryption."}
   ]},
   /* ---- Lesson 12 (t1u3-l12) · When something goes wrong ---- */
   {id:"t1u3-q34", lesson:"t1u3-l12", level:2, q:"Lucía typed her card details into a fake parcel-fee page. What should she do first?", options:[
     {t:"Call her bank or card company right away", ok:true, why:"She should use the number on her card. Speed gives the best chance of blocking the card and stopping payments."},
     {t:"Wait to see if any strange payments appear", why:"Waiting gives the scammers time to spend. Act right away."},
     {t:"Reply to the scam text asking for a refund", why:"Replying only shows her number is active and invites more scams."},
     {t:"Call the phone number shown on the fake page", why:"That number belongs to the scammers."}
   ]},
   {id:"t1u3-q44", lesson:"t1u3-l12", level:3, q:"Priya’s email account was hacked, and she has just got back in. Following this lesson’s plan, what should she check before changing the password?", options:[
     {t:"Forwarding rules, filters and recovery details she doesn’t recognize", ok:true, why:"Attackers add these to keep access. Removing them first means nothing is secretly copied to the attacker. (The NCSC lists checking for rules and forwarding before changing passwords; checking recovery details is a sensible addition.)"},
     {t:"Whether her antivirus is up to date", why:"Updating devices matters, but it comes later in the plan. First remove the attacker’s hidden access."},
     {t:"Her social media privacy settings", why:"Worth reviewing another day, but they don’t stop an attacker who set up forwarding on her email."},
     {t:"Whether her new password meets the site’s rules", why:"The new password matters, but if forwarding rules remain, the attacker keeps reading her mail."}
   ]},
   {id:"t1u3-q69", lesson:"t1u3-l12", level:2, q:"Why does the plan say to sign out other devices **after** changing the password, not before?", options:[
     {t:"Otherwise the attacker could sign straight back in with the old password", ok:true, why:"Signing out only helps once the old password no longer works."},
     {t:"Signing out first would delete her emails", why:"Signing out devices doesn’t delete any email."},
     {t:"The provider doesn’t allow sign-outs before a change", why:"You can sign out at any time; the order matters for safety."},
     {t:"It doesn’t matter which comes first", why:"It does: with the old password still working, the attacker could sign back in."}
   ]},
   {id:"t1u3-q70", lesson:"t1u3-l12", level:1, q:"Where do you check for forwarding in Gmail?", options:[
     {t:"In a browser: Settings → See all settings → Forwarding and POP/IMAP", ok:true, why:"These settings are easiest to reach in a browser, or in the desktop view on a phone."},
     {t:"In the phone’s Wi-Fi settings", why:"Wi-Fi settings have nothing to do with email forwarding."},
     {t:"In the Spam folder", why:"The Spam folder holds messages, not settings."},
     {t:"In Google Password Manager", why:"The password manager stores passwords, not email rules."}
   ]},
   {id:"t1u3-q71", lesson:"t1u3-l12", level:2, q:"A week after Ana lost money to a scam, someone contacts her offering to get it back for a fee. What is most likely?", options:[
     {t:"It is another scam, often by the same people", ok:true, why:"Fake “recovery” offers are a common follow-up. Talk only to her bank and the official reporting service."},
     {t:"It is the police, who charge a small fee", why:"Police don’t charge victims to recover money."},
     {t:"It is her bank’s normal recovery service", why:"Her bank won’t ask for a fee by message. She should call the number on her card."},
     {t:"It is safe if they know details of her case", why:"Scammers already know the details, because they ran the first scam."}
   ]},
   {id:"t1u3-q72", lesson:"t1u3-l12", level:3, q:"Omar finds a filter in his email that deletes every message containing “password reset” or “new sign-in”. Why would an attacker add this?", options:[
     {t:"To hide the alerts that would tell him someone is in his account", ok:true, why:"Deleting alerts and reset emails keeps the attacker hidden. Remove the filter and follow the plan."},
     {t:"To save space in his inbox", why:"A filter that hides security alerts isn’t about space. It is a sign of takeover."},
     {t:"Email providers add it automatically", why:"Providers don’t hide security alerts from you."},
     {t:"To block spam", why:"Real security alerts aren’t spam. Deleting them helps only an attacker."}
   ]}
  ]
});

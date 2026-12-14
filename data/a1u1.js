/* Articulation · Unit 1 (a1u1) · How communication works */
ICA.addUnit({
  id:"a1u1", track:"a1", n:1, title:"How communication works", icon:"🗣️",
  blurb:"The map for the whole track. What happens when one person speaks and another listens, and where messages break. Why meaning is built by both people. How purpose, audience, channel and register shape what you say. How voice and body agree or clash with words, how to speak well across cultures, and how to speak ethically. You also meet the Speaking Lab, record a starting sample of how you speak today, and compare it with a second take at the end.",
  goals:[
    "Use the Speaking Lab to record, play back and check your speaking against a rubric",
    "Name the parts of communication and plan around noise",
    "Explain the transactional model and check that meaning is shared",
    "Choose a purpose, read an audience, pick a channel and set a register for a real situation",
    "Make your voice match your words, and see through the 7–38–55 myth",
    "Speak clearly and respectfully across cultures, and honestly in any setting",
    "Review your own recordings and compare a starting take with an after take"
  ],
  read:[
    {book:"commprac", where:"Chapter 1 “What is Communication?”, Chapter 3 “Ethics”, Chapter 5 “Audiences”, Chapter 12 “Nonverbal Communication” and Chapter 15 “Intercultural Communication”", note:"An open textbook that starts from everyday scenes. Each chapter is easier after the matching lesson. You don’t need it to start."},
    {book:"eps", where:"Chapter 1 “The Basics of Public Speaking”, Chapter 2 “Audience Analysis and Listening” and Chapter 3 “Ethics in Public Speaking”", note:"An open public speaking textbook. Useful background for the group-speaking units later in the track."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What happens when we communicate ===================== */
  {id:"a1u1-l1", title:"What happens when we communicate: sender, message, receiver, context and noise", minutes:50,
   hook:{q:"You explain a plan to a colleague. She nods and says “Got it.” The next day she does something different. Where could the message have gone wrong?", options:["Only in the way you spoke: your words were unclear","Only in the way she listened: her mind was elsewhere","At almost any point along the way","Nowhere: she understood you, then simply forgot"], answer:2, reveal:"**Almost anywhere.** A message passes through several parts: the person speaking, the words, the way it travels, the place and moment, and the person listening. Each part can add trouble. This lesson names the parts, so that next time you can see where a message is likely to break, and fix it before it does."},
   goals:[
     "Use the Speaking Lab to record yourself, play the take back and check it against a short list",
     "Record a two-minute starting sample of how you speak today",
     "Name the parts of a message: sender, message, receiver, channel, context, noise and feedback",
     "Sort “noise” into four kinds and plan simple ways to get around each one"
   ],
   learn:[
    {h:"Welcome to Articulation", body:[
      {lead:"This track is about speaking clearly and confidently: with friends, at work and in front of a group."},
      "It is a life-skills course, not an acting class. You won’t need a perfect accent or a big personality. You will need a phone or a computer with a microphone, and a quiet place to record.",
      "Every lesson follows the same pattern:",
      {list:[
        "**Guess first**: a quick question before the lesson, so you can see what you already think.",
        "**The idea**, with a worked example: a short scene, a transcript or a before-and-after script.",
        "**Three “Your turn” tasks.** At least one is spoken and recorded. The answers or a model come at the start of the next part, so you can try first.",
        "**Practice questions**, then **Apply**: one real task to do in your own life this week."
      ]},
      "This first unit gives you the basic map: what happens when people communicate, and why the same words can work in one place and fail in another. Later units build on it, one skill at a time."
    ]},
    {h:"How the Speaking Lab works", body:[
      "The **Speaking Lab** is a recorder with a timer and a checklist. Each spoken task in a lesson has a link to it. Here is how it works:",
      {ol:[
        "Tap the Speaking Lab link in the lesson. The lab opens with the task, how long to speak, a timer and a **self-check** list, also called a [[speaking-rubric|rubric]].",
        "Tap **⏺ Record**. The first time, your browser asks to use the microphone. Choose **Allow**.",
        "Speak. Tap **■ Stop** when you finish.",
        "Play your take in the player that appears. Listen once for what you said and once for how you said it.",
        "Tap **Check yourself ↓**, the button next to ⏺ Record. It takes you down the page to the self-check list. Check off each point you can really hear in the recording, and leave the rest for next time.",
        "Record again if you like. The lab keeps your first take, your best take (tap **☆ Keep as best**) and your 10 latest takes for each task, and it shows an earlier and a later take side by side."
      ]},
      "**⏺ Record** starts the timer for you. **▶ Start timer**, next to it, only times a practice run: nothing is recorded.",
      "To go back to the lesson, use your browser’s or phone’s Back button. The lesson opens at the card you left."
    ]},
    {h:"Where your recordings go", body:[
      {key:"Your recordings stay in this browser on this device. They are never uploaded, synced or added to backups."},
      "Because takes are stored in your browser, clearing your browser’s site data deletes them. Takes also don’t move between devices, so record the lesson 1 and lesson 10 tasks on the same device and browser.",
      "The lab can also show your pace in words per minute. For this it uses your browser’s speech recognition, and some browsers, Chrome for example, send your voice to the browser maker’s servers to turn it into text. On some phones you choose for each take: **⏺ Record** or **📈 Pace**. Choose ⏺ Record for the tasks in this unit. You don’t need the pace meter yet.",
      {tip:"Hold the phone about a hand’s length from your mouth, a little to one side, so your breath doesn’t hit the microphone. A room with curtains or soft furniture sounds clearer than a kitchen or a bathroom."}
    ]},
    {h:"Your starting recording", body:[
      "Before you learn anything new, record how you speak today: a self-introduction of **about two minutes**. Don’t prepare much and don’t judge it yet. In lesson 10 you record the same task again, and the lab plays this take next to the new one.",
      {lab:"speak", task:"a1u1-l1-s1", t:"Starting recording: a two-minute self-introduction", prompt:"Introduce yourself to a new group: a class, a team or a club. Say who you are and what you do. Share one thing you enjoy, with a detail people will remember. Say what you hope to get from the group, and end with a clear closing line. Speak clearly, for about two minutes. You can use made-up details if you prefer.", seconds:120, rubric:["I said who I am in the first few sentences","I gave at least one detail people could remember","I said what I hope to get from the group","I ended with a clear closing line, not a trailing “so… yeah”","On playback, I could understand every word"]},
      "Listen once, tap **Check yourself ↓**, check off what you hear, and move on. If you record more than one take, tap **☆ Keep as best** on the one you want to compare with in lesson 10. Your first take is a fair choice.",
      "Your voice may sound strange to you. That is normal: when you speak, you hear your voice partly through the bones of your head, which makes it sound deeper to you. A recording picks up only the sound that travels through the air."
    ]},
    {h:"The parts of a message", body:[
      {lead:"At a busy bus station, Kofi calls his sister Ama: “I’ll be late. Meet me at the north gate at six.”"},
      "A lot happens in those two sentences. Communication scholars name the parts like this:",
      {list:[
        "The [[comm-sender|sender]] is the person with something to say: Kofi.",
        "The [[comm-message|message]] is what he says: the words, and also his tone of voice.",
        "The [[comm-channel|channel]] is the way the message travels: here, a phone call.",
        "The [[comm-receiver|receiver]] is the person who takes it in and makes sense of it: Ama.",
        "The [[comm-context|context]] is the setting: the place, the time, the relationship, what happened before.",
        "[[comm-noise|Noise]] is anything that gets in the way: the buses, a weak signal, Ama thinking about something else.",
        "[[comm-feedback|Feedback]] is the receiver’s response: Ama says “North gate, six. OK!”"
      ]},
      {fig:'<svg viewBox="0 0 340 300" xmlns="http://www.w3.org/2000/svg"><defs><marker id="a1l1ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="d-inkf"/></marker></defs><rect x="6" y="6" width="328" height="288" rx="14" class="d-panel" stroke-width="1"/><text x="170" y="28" text-anchor="middle" class="s">Context: place, time, relationship</text><rect x="20" y="50" width="110" height="60" rx="10" class="d-sage" stroke-width="2"/><text x="75" y="76" text-anchor="middle">Sender</text><text x="75" y="96" text-anchor="middle" class="s">Kofi</text><rect x="210" y="50" width="110" height="60" rx="10" class="d-lup" stroke-width="2"/><text x="265" y="76" text-anchor="middle">Receiver</text><text x="265" y="96" text-anchor="middle" class="s">Ama</text><path d="M132 72 L206 72" class="d-ink" stroke-width="2" fill="none" marker-end="url(#a1l1ar)"/><text x="170" y="62" text-anchor="middle" class="s">message</text><text x="170" y="92" text-anchor="middle" class="s">by phone</text><path d="M265 114 L265 160 L75 160 L75 116" class="d-ink" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#a1l1ar)"/><text x="170" y="152" text-anchor="middle" class="s">feedback: “North gate, six. OK!”</text><rect x="60" y="196" width="220" height="74" rx="12" class="d-rose" stroke-width="2"/><text x="170" y="220" text-anchor="middle">Noise</text><text x="170" y="240" text-anchor="middle" class="s">bus engines, weak signal,</text><text x="170" y="256" text-anchor="middle" class="s">a busy mind</text></svg>', alt:"Diagram. Inside a box labeled context, an arrow labeled message, by phone, goes from the sender, Kofi, to the receiver, Ama. A dashed arrow labeled feedback goes back from Ama to Kofi. Below, a box labeled noise lists bus engines, a weak signal and a busy mind.", cap:"The parts of one short phone call. Noise can affect every arrow."}
    ]},
    {h:"Four kinds of noise", body:[
      "In everyday speech, noise means loud sound. Here it means **anything that stops the message from arriving as the sender meant it**. Communication textbooks often sort it into four kinds:",
      {table:[["Kind","What it is","Example"],["Physical","Something in the setting","Traffic, a bad microphone, a weak signal"],["Physiological","Something in the body","Hunger, a headache, a hearing problem, a cold"],["Psychological","Something in the mind","Worry, a strong opinion, a daydream"],["Semantic","Words that mean different things to different people","Jargon, an unknown abbreviation, a word with two meanings"]]},
      "Noise doesn’t mean anyone did something wrong. It is part of every real conversation. Good speakers expect it and plan around it.",
    ]},
    {h:"Your turn 1: name the noise", body:[
      "In your notes app, write the kind of noise for each line: **physical**, **physiological**, **psychological** or **semantic**.",
      {ol:[
        "A coffee machine grinds beans during your call.",
        "Your listener didn’t sleep last night and keeps losing focus.",
        "You say “Let’s circle back on this,” and your listener isn’t sure what you mean.",
        "Your listener is upset about an email she got just before the meeting.",
        "The video call freezes every few seconds.",
        "You use the abbreviation “KPI” with a group of new volunteers."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** 1 physical, 2 physiological, 3 semantic, 4 psychological, 5 physical, 6 semantic.",
      "Lines 3 and 6 are worth a second look. The speaker knew exactly what “circle back” and “KPI” meant, so the words felt clear to them. Semantic noise is hard to notice from the inside. It is the listener’s side that matters: a word is only clear if the listener shares it."
    ]},
    {h:"Where the model comes from", body:[
      "The idea of a sender, a channel and noise comes from engineering. In 1948 Claude Shannon, a mathematician at Bell Labs, described how a signal travels from a source to a destination, and how noise on the line can damage it. A 1949 book by Shannon and Warren Weaver brought the idea to a wider audience.",
      "Later researchers borrowed it for human talk. It works well for one question: **what could stop a message from getting through?** It is weaker on another one: how two people build meaning together. You will meet a fuller model in the next lesson.",
      {h:"Your turn 2"},
      "Read the scene. In your notes, name the sender, receiver, channel, context and at least two kinds of noise. Then write one change that would help.",
      {ex:"Lucía, a nurse, finishes a 12-hour night shift. On the bus home, she plays a voice message from her landlord, Mr. Haddad. He speaks fast, with the TV on in the background: “Hi, so the, uh, the plumber, he’s coming Thursday, or maybe Friday, I’ll confirm, anyway he needs access to the unit, OK, thanks.” Lucía arrives home unsure which day to stay in.", label:"Your turn 2: a voice message"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2** (a model; yours may differ): The sender is Mr. Haddad and the receiver is Lucía. The channel is a voice message. The context: she is on a bus after a night shift, and he is her landlord. Physical noise: the TV and the bus. Physiological noise: Lucía is tired. There is also a gap in the message itself: “Thursday, or maybe Friday” gives her no clear day.",
      "One change: Mr. Haddad could turn off the TV, say the main point first and ask for a reply: “Hi Lucía, it’s Mr. Haddad. The plumber needs to come into your apartment on Thursday at ten. Can you text me to say if that works?”"
    ]},
    {h:"Planning around noise", body:[
      "You can’t remove all noise, but you can make your message harder to break. Five habits help in almost any setting:",
      {list:[
        "**Get attention before the important part.** Wait for eye contact or say the person’s name first.",
        "**Put the main point early**, in one short sentence.",
        "**Repeat the detail that matters most**: the time, the place, the number.",
        "**Use words your listener knows.** Explain an abbreviation the first time, or don’t use it.",
        "**Ask for feedback**: “Can you tell me back the time, so I know it came through?”"
      ]},
      {ex:"Before: “OK, so, just a quick thing, there’s been a small change about tomorrow, the clean-up, we were going to start at nine but now it’s, well, the park people said ten-thirty, at the east entrance instead.”\n\nAfter: “Excuse me, everyone. One change for tomorrow’s clean-up. We now start at **ten-thirty**, at the **east entrance**. That’s ten-thirty, east entrance. Any questions?”", label:"Worked example: the same announcement in a noisy room"},
      "The second version is shorter, puts the change first, repeats the two details and invites questions."
    ]},
    {h:"Your turn 3: an announcement in a noisy room", body:[
      "Imagine you are in a busy community hall, a staff room or a team chat on speaker. Record a short announcement of **about 30 seconds** that uses the five habits. Then tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l1-s2", t:"Your turn 3: an announcement in a noisy room", prompt:"Announce a change to a group in a noisy room. Choose one: a meeting has moved to a different room, a class starts later, or a trip leaves from a different place. Invent the details. Use the five habits: get attention first, say the change early, repeat the key detail, use plain words, and ask for questions at the end. Speak for about 30 seconds.", seconds:30, rubric:["I got attention before the main point (a name, “Excuse me, everyone”)","I said the change in my first or second sentence","I repeated the most important detail (time, place or number)","I used no abbreviation or jargon without explaining it","I ended by asking for questions or a reply"], model:"Excuse me, everyone. Our team meeting has moved to Room 12, on the second floor."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different):",
      {ex:"“Excuse me, everyone. Can I have your attention for a moment? One quick change for this afternoon. Our team meeting has moved from Room 4 to Room 12, on the second floor. The heater in Room 4 is broken. The time stays the same: three o’clock. So that’s Room 12, second floor, at three. If you see anyone who isn’t here now, please tell them. Any questions?”", label:"Model announcement"},
      "Said at a calm pace, it takes about 30 seconds. Listen to your take for the moment the main point arrives. If it comes after the 10-second mark, try another take that starts with the change."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“I said it clearly, so it was clear.”","Clear means clear to the listener. Check with a question or a short summary."],["Blaming one person when a message fails","Look at every part: words, channel, setting, noise and the missing check."],["Saving the main point for the end","In a noisy setting, say it early and repeat it."],["Thinking noise only means loud sound","Tiredness, worry and unknown words are noise too."]]}
    ]},
    {h:"Key words", body:[
      {terms:["comm-sender","comm-message","comm-receiver","comm-channel","comm-context","comm-noise","comm-feedback"]}
    ]}
   ],
   try:[
    {id:"a1u1-l1-x1", after:2, type:"mcq", q:"Where are your Speaking Lab recordings kept?", options:[
      {t:"On this device, in your browser", ok:true, why:"The recordings never leave this device. (Speech recognition for the pace meter is a separate thing: some browsers send your voice to their servers for that.)"},
      {t:"On the course’s server, so a teacher can check them", why:"Nothing is uploaded. You check your own takes with the rubric."},
      {t:"In your email, as attachments", why:"The lab doesn’t send anything. Recordings are stored in your browser on this device."},
      {t:"Nowhere: they are deleted as soon as you stop recording", why:"You can play them back and compare takes. They are kept on this device until you clear the browser’s site data."}]},
    {id:"a1u1-l1-x2", after:4, type:"match", q:"Kofi calls Ama from a bus station: “Meet me at the north gate at six.” Match each part to what it is in this call.", pairs:[
      ["Sender","Kofi","He has something to say and starts the call."],
      ["Receiver","Ama","She takes the message in and makes sense of it."],
      ["Channel","The phone call","The channel is the way the message travels."],
      ["Noise","The sound of the buses","Anything that stops the message from arriving as meant is noise."],
      ["Feedback","“North gate, six. OK!”","Feedback is the receiver’s response, which shows the sender what arrived."]]},
    {id:"a1u1-l1-x3", after:5, type:"sort", q:"Sort each example by the kind of noise.", buckets:["Physical","Physiological","Psychological","Semantic"], items:[
      {t:"A lawn mower outside the window", b:0, why:"A sound in the setting is physical noise."},
      {t:"A bad cough during a phone call", b:1, why:"Something in the body is physiological noise."},
      {t:"The listener is angry about an earlier argument", b:2, why:"A feeling or a busy mind is psychological noise."},
      {t:"A doctor says “hypertension” to a patient who doesn’t know the word", b:3, why:"A word the listener doesn’t share is semantic noise."},
      {t:"An echo in a big empty hall", b:0, why:"The room itself makes the sound harder to hear, so it is physical."},
      {t:"The listener is sure the speaker is wrong before she starts", b:2, why:"A strong opinion fixed in advance is in the mind: psychological noise."}]},
    {id:"a1u1-l1-x4", after:5, type:"mcq", q:"Which of these is semantic noise?", options:[
      {t:"A new member doesn’t know that “Q3” means the third quarter of the year", ok:true, why:"The problem is in the words: the listener doesn’t share the meaning of “Q3”."},
      {t:"A siren passes outside just as you give the key number", why:"A sound in the setting is physical noise."},
      {t:"Your listener has a toothache and can’t focus on your words", why:"A problem in the body is physiological noise."},
      {t:"Your listener is worried about a sick child", why:"Worry is psychological noise."}]},
    {id:"a1u1-l1-x5", after:8, type:"mcq", q:"Shannon’s 1948 model came from engineering. What is it most useful for when you think about talk?", options:[
      {t:"Seeing what could stop a message from getting through", ok:true, why:"The model was built to study signals and noise, so it is good at showing where a message can break."},
      {t:"Explaining how two people build meaning together as they talk", why:"That is its weak point. The next lesson’s model handles shared meaning better."},
      {t:"Deciding whether a speaker is honest", why:"The model is about transmission, not ethics."},
      {t:"Measuring how confident a speaker sounds", why:"The model has no part for confidence. It names sender, channel, noise and receiver."}]},
    {id:"a1u1-l1-x6", after:10, type:"order", q:"Put this short announcement in the order the lesson recommends.", items:[
      {t:"“Excuse me, everyone.”", why:"First get attention, so people are listening when the main point comes."},
      {t:"“The bus now leaves at eight, not nine.”", why:"Then comes the main point, early and in one sentence."},
      {t:"“That’s eight o’clock.”", why:"Then repeat the detail that matters most."},
      {t:"“Any questions?”", why:"End by inviting feedback, so you know the message arrived."}]},
    {id:"a1u1-l1-x7", after:10, type:"spot", q:"Tap the parts of this message that make it harder to receive. Tap only those.", ask:"makes it harder to receive", parts:["Hi, ",{t:"so, um, about the thing,",flag:true,why:"A vague opening delays the main point and gives the listener nothing to hold on to."}," the ",{t:"delivery",flag:false,why:"This is a clear, everyday word."}," is coming ",{t:"Thursday or maybe Friday,",flag:true,why:"Two possible days leave the listener unsure. Give one day, or say when you will confirm."}," ",{t:"please be home",flag:false,why:"This is a clear request."},", ",{t:"per the SLA",flag:true,why:"An unexplained abbreviation is semantic noise for most listeners."},". ",{t:"Can you text me back?",flag:false,why:"Asking for a reply is good: it invites feedback."}]},
    {id:"a1u1-l1-x8", after:10, type:"mcq", q:"Sione tells his team: “The new password rule starts Monday.” Which follow-up best checks that the message arrived?", options:[
      {t:"“Can someone tell me back what changes on Monday?”", ok:true, why:"Asking a listener to say it back gives real feedback about what arrived."},
      {t:"“Everyone understands what’s changing on Monday, right?”", why:"Most people say yes to this question even when they are unsure, so it checks very little."},
      {t:"“I’ve explained this very clearly.”", why:"This describes the sender’s view, not what the listeners received."},
      {t:"Saying the same sentence louder", why:"Volume helps with physical noise only. It doesn’t show what people understood."}]}
   ],
   apply:{intro:"Use the map from this lesson on one real message this week. You can do this on another day and come back to finish your notes. Don’t write names or private details in your notes.", tasks:[
     {t:"Plan around noise in one real message", how:[
       "Pick a message you need to give soon: a change of plan, an instruction, a request.",
       "Before you speak, write down the main point in one sentence and the one detail you will repeat.",
       "Think about the channel and the setting. Is there noise you can avoid, for example by moving away from a noisy place or choosing a better time?",
       "Give the message. At the end, ask for feedback: “Can you tell me back the time?”"],
      write:"Main point… · Detail I repeated… · Noise I expected… · What I changed… · What the feedback showed…"},
     {t:"Reflect", how:[
       "Did I get attention before the main point?",
       "Did the main point come early?",
       "Did I repeat the key detail?",
       "Did the feedback show that the message arrived as I meant it?"]}],
    proof:"Notes on one real message: the main point, the noise you planned for, and what the listener’s feedback showed."},
   read:[{book:"commprac", where:"Chapter 1 “What is Communication?”, sections “Four Communication Scenarios” and “Defining Communication”", note:"Optional. A friendly introduction with everyday examples."},
         {book:"eps", where:"Chapter 1 “The Basics of Public Speaking”, section “Understanding the Process of Public Speaking”", note:"Optional. The parts of the process as they apply to giving a talk."}]
  },
  /* ===================== LESSON 2 · Meaning is made together ===================== */
  {id:"a1u1-l2", title:"Meaning is made together: the transactional model", minutes:45,
   hook:{q:"Your manager writes: “Can you send me the report soon?” When does she expect it?", options:["Within the hour","By the end of today","Sometime this week","You can’t tell from the words alone"], answer:3, reveal:"**You can’t tell from the words alone.** “Soon” means ten minutes to one person and three days to another. The meaning depends on the relationship, the workplace, earlier conversations and her tone. This lesson shows why meaning is built by both people, and how one short question can save a day of confusion."},
   goals:[
     "Compare the linear, interactive and transactional models of communication",
     "Explain why two people can hear the same words and take away different meanings",
     "Use perception and metaperception to understand a misunderstanding",
     "Check understanding with a paraphrase or a “tell me back” question"
   ],
   learn:[
    {h:"Three ways to picture a conversation", body:[
      {lead:"Researchers have drawn communication in three main ways. Each picture adds something the one before it left out."},
      {list:[
        "The [[linear-model|linear model]] (Shannon and Weaver, 1949): a message goes one way, from sender to receiver, through a channel with noise. It is like a radio broadcast.",
        "The **interactive model**, linked with Wilbur Schramm in the 1950s, adds feedback. People take turns: I speak, you answer, I speak again. Each person brings their own experience, and meaning travels best where those experiences overlap.",
        "The [[transactional-model|transactional model]], linked with Dean Barnlund (1970), says both people send and receive **at the same time**. While you talk, your listener’s face, posture and small sounds (“mm-hm”) are already changing what you say next."
      ]},
      "In the transactional picture, there isn’t a sender and a receiver. There are two **communicators**. Each one shapes the conversation all the way through."
    ]},
    {h:"The transactional model in a picture", body:[
      {fig:'<svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg"><defs><marker id="a1l2ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="d-inkf"/></marker></defs><rect x="6" y="6" width="328" height="268" rx="14" class="d-panel" stroke-width="1"/><text x="170" y="28" text-anchor="middle" class="s">Shared context (and noise)</text><circle cx="125" cy="140" r="74" class="d-sage" stroke-width="2"/><circle cx="215" cy="140" r="74" class="d-lup" stroke-width="2"/><text x="96" y="110" text-anchor="middle">Person A</text><text x="92" y="130" text-anchor="middle" class="s">experience,</text><text x="92" y="146" text-anchor="middle" class="s">culture,</text><text x="92" y="162" text-anchor="middle" class="s">mood</text><text x="244" y="110" text-anchor="middle">Person B</text><text x="248" y="130" text-anchor="middle" class="s">experience,</text><text x="248" y="146" text-anchor="middle" class="s">culture,</text><text x="248" y="162" text-anchor="middle" class="s">mood</text><text x="170" y="136" text-anchor="middle" class="s">shared</text><text x="170" y="152" text-anchor="middle" class="s">meaning</text><path d="M120 236 Q170 258 220 236" class="d-ink" stroke-width="2" fill="none" marker-end="url(#a1l2ar)"/><path d="M220 226 Q170 206 120 226" class="d-ink" stroke-width="2" fill="none" marker-end="url(#a1l2ar)"/><text x="170" y="270" text-anchor="middle" class="s">both send and receive, all the time</text></svg>', alt:"Diagram. Two overlapping circles, Person A and Person B, each holding experience, culture and mood. The overlap is labeled shared meaning. Two arrows below go in both directions at once, labeled both send and receive, all the time. Everything is inside a box labeled shared context and noise.", cap:"Meaning grows in the overlap between two people. The more they share, the easier it is to understand each other."},
      "Two ideas come out of this picture. First, **meaning is not packed into words and delivered**. Each listener builds it from the words plus their own experience. Second, the overlap can grow: you can make it bigger by explaining, giving examples and checking."
    ]},
    {h:"Shared meaning, and where it breaks", body:[
      "When two people take away the same understanding, we call it [[shared-meaning|shared meaning]]. It is the goal of most everyday talk. It breaks most often in three places:",
      {list:[
        "**Vague words**: soon, a few, a bit late, ASAP, “the usual place”.",
        "**Different backgrounds**: “a casual dinner” means jeans in one family and a jacket in another.",
        "**Unspoken assumptions**: “Book the room” means “and order coffee too” to one person, and only “book the room” to another."
      ]},
      {ex:"Priya (team lead): “Tomás, can you update the client list soon?”\nTomás: “Sure.”\n\n(Priya means before tomorrow’s 9 a.m. meeting. Tomás plans to do it on Friday. On Thursday morning, Priya opens an old list in front of the client.)\n\nThe same talk, with one check:\nPriya: “Tomás, can you update the client list before tomorrow’s 9 a.m. meeting?”\nTomás: “Before nine tomorrow. Do you want the new phone numbers too?”\nPriya: “Yes, please.”", label:"Worked example: “soon”"},
      "The second version adds a clear time, and Tomás says it back. His question also brings out an assumption that neither had spoken aloud."
    ]},
    {h:"Perception and metaperception", body:[
      "[[comm-perception|Perception]] is how you make sense of what you see and hear. Two people at the same meeting can perceive it very differently, because each notices different things and fills the gaps from their own experience.",
      "[[metaperception|Metaperception]] is your idea of **how the other person sees you**. It shapes talk more than people expect. If Tomás thinks Priya sees him as slow, he may avoid asking questions, so he never asks what “soon” means.",
      {tip:"When a conversation goes oddly, ask yourself two questions. What did they perceive? And what do I think they think of me? Either answer may be wrong, so check it gently."},
      {h:"Your turn 1"},
      "Read each line from a conversation. In your notes, write **L** if the speaker treats talk as one-way (linear), or **T** if the speaker treats it as two-way (transactional).",
      {ol:[
        "“I explained it in the email. If they didn’t get it, that’s on them.”",
        "“You look unsure. Which part should I go over again?”",
        "“Just to check, what will you do first?”",
        "“I don’t need to see their faces. I’ll just read my notes.”",
        "“When you say ‘a few changes’, how many are we talking about?”"
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** 1 L, 2 T, 3 T, 4 L, 5 T.",
      "Lines 1 and 4 see the message as finished once it leaves the speaker. Lines 2, 3 and 5 watch the listener and adjust. In line 5, the listener is checking a vague word. That shows the transactional idea: both people work on the meaning."
    ]},
    {h:"Checking understanding without sounding rude", body:[
      "Checking is the most useful habit in this lesson. Many people avoid it because they worry it sounds like a test. These phrases sound natural:",
      {table:[["Goal","What you can say"],["Check your own message","“I’m not sure I explained that well. What will you do first?”"],["Check what you heard","“So you mean… Is that right?”"],["Make a vague word exact","“When you say soon, is that today or this week?”"],["Invite questions","“What questions do you have?” (not “Any questions?”, which many people answer with silence)"]]},
      "Notice the first phrase. It puts the problem on the speaker’s explanation, not the listener’s brain. That makes it easier to answer honestly.",
      "A [[spoken-paraphrase|paraphrase]] is the meaning said back in your own words. It works better than repeating word for word, because it shows what the listener built. Repeating word for word shows only what they heard. You will practice it in depth in Unit 2."
    ]},
    {h:"Your turn 2: rewrite to share meaning", body:[
      "Each message below can easily be misunderstood. In your notes, rewrite each one so the meaning is exact, and add a check at the end.",
      {ol:[
        "“Can you come in a bit early tomorrow?”",
        "“Bring a few things for the picnic.”",
        "“The landlord says the repair will be done shortly.”"
      ]},
      "Model rewrites are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (models; yours will be different):",
      {ol:[
        "“Can you come in at 8:30 tomorrow, half an hour early? Does that work for you?”",
        "“Could you bring drinks for six people and some cups? Let me know what you can bring, so we don’t double up.”",
        "“The landlord says the repair will be done by Friday afternoon. I’ll check with him on Thursday and tell you.”"
      ]},
      "Each rewrite turns a vague word into a number, a time or a list, and adds a way for the other person to respond."
    ]},
    {h:"Your turn 3: explain, then check", body:[
      "Explain a simple task to someone who has never done it, in **about one minute**. Then check their understanding with a question, as if they were in the room. When you finish, tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l2-s1", t:"Your turn 3: explain a task, then check", prompt:"Explain a simple everyday task to a beginner: how to make a good cup of tea or coffee, how to water a houseplant, or how to send a photo from a phone. Give the steps in order, in words a beginner knows. Use exact words (times, amounts, numbers). Talk to them as if they were next to you, and finish with a question that checks what they understood. Speak for about one minute.", seconds:60, rubric:["I used exact words: numbers, times or amounts, not “a bit” or “a while”","I gave the steps in order","I explained or avoided any word a beginner might not know","I ended with a check that asks them to say something back, not “OK?” or “Got it?”","I sounded like I was talking to a person, not reading a list"], model:"If the soil is dry, pour water slowly until a little comes out of the bottom. So, tell me: how do you know when it needs water?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different):",
      {ex:"“Here’s how to water most houseplants. First, check whether it needs water. Push your finger into the soil, about two centimeters deep, up to your first knuckle. If the soil feels damp, don’t water yet. Wait two days and check again. If it feels dry, take the plant to the sink. Pour room-temperature water slowly around the plant, not on the leaves, until a little comes out of the hole at the bottom. Then wait about ten minutes and empty the saucer under the pot, so the roots don’t stay in water. A cup or a small watering can works well. For most plants, that means watering about once a week, and a little less in winter, but always check the soil first. So, tell me: how do you know when it needs water?”", label:"Model explanation with a check"},
      "Said at a calm pace, it takes about one minute. The check question asks for the one fact that matters most. A good check is specific: the listener can’t answer it with “yes”."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“I said it, so they know it.”","Meaning is built by the listener. Check what they built."],["Checking with “OK?” or “Make sense?”","Ask for something they must say back: a time, a first step."],["Repeating the same words louder when someone is confused","Say it a different way, with an example."],["Assuming the other person sees you as you see yourself","Your metaperception may be wrong. Make it easy for them to ask."]]}
    ]},
    {h:"Key words", body:[
      {terms:["linear-model","transactional-model","shared-meaning","comm-perception","metaperception","spoken-paraphrase"]}
    ]}
   ],
   try:[
    {id:"a1u1-l2-x1", after:0, type:"match", q:"Match each model to what it adds.", pairs:[
      ["Linear model","A message goes one way, from sender to receiver, with noise on the way","Shannon and Weaver’s model from 1949 has no return path."],
      ["Interactive model","Feedback: people take turns sending and receiving","Schramm’s version adds the reply and each person’s own field of experience."],
      ["Transactional model","Both people send and receive at the same time, and shape each other","Barnlund’s model treats both people as communicators all the way through."]]},
    {id:"a1u1-l2-x2", after:1, type:"mcq", q:"In the transactional model, why does the overlap between two people matter?", options:[
      {t:"Meaning comes most easily where their experience and background overlap", ok:true, why:"Each listener builds meaning from the words plus their own experience. A bigger overlap makes shared meaning easier."},
      {t:"It shows who is speaking and who is listening", why:"In this model both people speak and listen at the same time, so there is no fixed speaker."},
      {t:"It measures how loud the noise is", why:"Noise surrounds the whole picture. The overlap is about shared experience."},
      {t:"It shows that people with the same background never misunderstand each other", why:"A large overlap helps, but vague words and assumptions still cause trouble."}]},
    {id:"a1u1-l2-x3", after:2, type:"spot", q:"Ana writes to a volunteer: “Thanks for helping. Please come a bit early on Saturday, bring the usual stuff, and park in the lot behind the hall.” Tap the parts that could easily be understood in different ways.", ask:"could be understood in different ways", parts:[{t:"Thanks for helping.",flag:false,why:"This is a clear thank-you."}," Please come ",{t:"a bit early",flag:true,why:"How early? It could mean five minutes to one person and an hour to another. Give a time."}," ",{t:"on Saturday",flag:false,why:"This names one clear day."},", bring ",{t:"the usual stuff",flag:true,why:"This depends on a shared memory the volunteer may not have. Name the items."},", and ",{t:"park in the lot behind the hall",flag:false,why:"This names a specific place."},"."]},
    {id:"a1u1-l2-x4", after:3, type:"mcq", q:"Hana thinks her new coworkers see her as “the one who asks too many questions”, so she stops asking. Which idea from the lesson explains this?", options:[
      {t:"Metaperception: her idea of how others see her", ok:true, why:"Her belief about how others see her changes what she says, whether or not the belief is true."},
      {t:"Semantic noise: words that mean different things to people", why:"Semantic noise is about words that mean different things to different people. Nothing here is about word meaning."},
      {t:"The linear model", why:"The linear model describes one-way messages. It has no part for how people think others see them."},
      {t:"Physical noise", why:"Nothing in the setting is blocking sound here."}]},
    {id:"a1u1-l2-x5", after:5, type:"mcq", q:"Which question best checks that a listener understood your instructions?", options:[
      {t:"“What’s the first thing you’ll do when you get there?”", ok:true, why:"The listener must say something back, so you can see what they understood."},
      {t:"“Make sense?”", why:"Most people say yes to this whether or not they understood."},
      {t:"“Any questions?”", why:"Many people stay silent after this question. It doesn’t show what they understood."},
      {t:"“You understand everything I’ve just explained, don’t you?”", why:"This question pushes the listener toward yes and may embarrass them if the answer is no."}]},
    {id:"a1u1-l2-x6", after:5, type:"sort", q:"Sort each response by what it does.", buckets:["Checks or builds shared meaning","Treats the message as finished"], items:[
      {t:"“So we meet at the side door at 7. Right?”", b:0, why:"A paraphrase shows what the listener understood and lets the speaker correct it."},
      {t:"“When you say ‘cheap’, what price do you have in mind?”", b:0, why:"It makes a vague word exact."},
      {t:"“It’s all in the handout.”", b:1, why:"It assumes the handout was read and understood."},
      {t:"“I’m not sure I explained that well. What will you do first?”", b:0, why:"It checks the message and puts the problem on the explanation, not the listener."},
      {t:"“I already told you.”", b:1, why:"It ends the talk instead of finding out where the meaning broke."}]},
    {id:"a1u1-l2-x7", after:5, type:"mcq", q:"Why does a paraphrase check understanding better than repeating the words exactly?", options:[
      {t:"It shows the meaning the listener built", ok:true, why:"Someone can repeat words they don’t understand. Saying it in their own words shows their understanding."},
      {t:"It is shorter, so the listener remembers it better", why:"A paraphrase can be longer or shorter. Its value is that it shows understanding."},
      {t:"It sounds more formal", why:"Paraphrases are often informal. Formality isn’t the point."},
      {t:"It removes all noise", why:"No technique removes all noise. A paraphrase helps you find where meaning went wrong."}]},
    {id:"a1u1-l2-x8", after:8, type:"order", q:"Put these lines in the order of the improved conversation from the worked example.", items:[
      {t:"Priya asks for the client list before tomorrow’s 9 a.m. meeting.", why:"The request comes first, now with an exact time."},
      {t:"Tomás says back the deadline: “Before nine tomorrow.”", why:"He paraphrases the key detail, which confirms shared meaning."},
      {t:"Tomás asks if she wants the new phone numbers too.", why:"His question brings out an assumption that neither had spoken."},
      {t:"Priya answers: “Yes, please.”", why:"The answer settles the assumption before any work is done."}]}
   ],
   apply:{intro:"Try one check in a real conversation this week. You can come back later to finish your notes. Don’t write names or private details.", tasks:[
     {t:"Catch one vague word", how:[
       "For one day, listen for vague words in requests you give or get: soon, a few, a bit, later, ASAP.",
       "Choose one and ask a friendly question that makes it exact: “When you say soon, is that today?”",
       "Notice the answer. Was it what you expected?"],
      write:"The vague word… · My question… · The answer… · What I had assumed…"},
     {t:"Use a “tell me back” check", how:[
       "Next time you give someone instructions, end with a specific check: “What will you do first?”",
       "Compare what they say with what you meant."]},
     {t:"Reflect", how:[
       "Did the other person’s meaning match mine?",
       "Did my check sound friendly, not like a test?",
       "What would I say differently next time?"]}],
    proof:"Notes on one vague word you made exact, and on one “tell me back” check and what it showed."},
   read:[{book:"commprac", where:"Chapter 1 “What is Communication?”, section “Perception and Metaperception”", note:"Optional. More examples of how people see the same moment differently."},
         {book:"eps", where:"Chapter 1 “The Basics of Public Speaking”, section “Understanding the Process of Public Speaking”", note:"Optional. Models of communication applied to speaking in public."}]
  },
  /* ===================== LESSON 3 · Purpose ===================== */
  {id:"a1u1-l3", title:"Why are you speaking? Inform, persuade, connect, entertain", minutes:45,
   hook:{q:"Your team is moving to a new office next month. You have two minutes at the start of a meeting. What should you decide first?", options:["Your opening joke","How many facts to include","What you want people to know, feel or do when you finish","Whether to use slides"], answer:2, reveal:"**What you want people to know, feel or do when you finish.** That is your purpose. Once it is clear, the other choices get easier: which facts to keep, whether a joke fits, how to end. Without it, even a well-delivered talk can leave people unsure why you spoke. This lesson gives you four common purposes and a one-sentence test you can use before any conversation or talk."},
   goals:[
     "Name four common purposes for speaking: to inform, to persuade, to connect and to entertain",
     "Tell a general purpose from a specific purpose",
     "Write a one-sentence purpose statement that says what listeners will know, feel or do",
     "Notice when one message has more than one purpose, and choose the main one"
   ],
   learn:[
    {h:"Four common purposes", body:[
      {lead:"Most of the time we speak for one of four reasons. Public speaking textbooks call this the [[general-purpose|general purpose]]."},
      {table:[["Purpose","You want listeners to…","Everyday example"],["Inform","understand or remember something","Explaining a new bus route to a neighbor"],["Persuade","believe something or do something","Asking your team to try a new schedule"],["Connect","feel closer, welcome or valued","Thanking a colleague when she leaves"],["Entertain","enjoy the moment","Telling a funny story at a family dinner"]]},
      "Many textbooks list three: to inform, to persuade and to entertain. We add **connect**, because so much everyday talk is about the relationship more than the content. A thank-you, small talk with a neighbor or a welcome to a new colleague all build connection. Speeches for special occasions, like a toast, often mix connect and entertain."
    ]},
    {h:"One news item, three purposes", body:[
      "Here is the same news, the office move, told with three different purposes. Notice what changes.",
      {ex:"**To inform:** “From March 3 we’ll work at 40 Harbor Road, second floor. The move happens over the weekend of March 1. You’ll get a new key card on Friday. Please pack your desk by Thursday evening.”\n\n**To persuade:** “I’d like us to use the move to try shared desks. We’d save the cost of one floor, and the survey showed most of us are in the office only three days a week. Let’s try it for two months and then decide.”\n\n**To connect:** “This building has been home for eleven years. Some of you started your careers here. Before we pack, let’s take a moment to thank Oluwaseun, who organized every single detail of this move.”", label:"Worked example: the office move"},
      "The facts barely change. What changes is **what the speaker wants from the listeners**: understanding, agreement or a feeling. That choice decides what to include, what to leave out and how to end."
    ]},
    {h:"General and specific purpose", body:[
      "The general purpose is the broad type: inform, persuade, connect, entertain. The [[specific-purpose|specific purpose]] says exactly what you want this audience to take away from this talk.",
      "A useful pattern for a specific purpose statement is:",
      {key:"“After I speak, my listeners will know / feel / do …”"},
      {table:[["Weak","Stronger"],["“To talk about recycling.”","“After I speak, my neighbors will know which three items go in the new green bin.”"],["“To tell them about my trip.”","“After I speak, my friends will want to visit the coast in spring, not summer.”"],["“To say goodbye to Hana.”","“After I speak, Hana will feel that her work on the help desk was noticed and valued.”"]]},
      "The stronger versions are about the **listeners**, not about you. They are also small enough to reach in the time you have.",
      {h:"Your turn 1"},
      "In your notes, write the main general purpose (inform, persuade, connect or entertain) for each situation.",
      {ol:[
        "A pharmacist tells a customer how often to take a new medicine.",
        "A student asks classmates to vote for her as class representative.",
        "A grandfather tells a silly story about his first job, just to make everyone laugh.",
        "A manager welcomes a new employee at the start of a team meeting.",
        "A volunteer explains where the fire exits are before an event.",
        "A neighbor asks others to join a petition for a safer crossing."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** 1 inform, 2 persuade, 3 entertain, 4 connect, 5 inform, 6 persuade.",
      "Line 4 could also include some informing (the new person’s role). Line 3 also builds connection in the family. Mixed purposes are normal. The next part shows how to handle them."
    ]},
    {h:"When purposes mix", body:[
      "Real messages often have more than one purpose. A welcome speech informs (“Rahel will lead the design team”) and connects (“We’re so glad you’re here”). A good story can entertain and persuade at the same time.",
      "Mixing is fine, but one purpose should lead. Ask: **if listeners remember only one thing, what should it be?** That is your main purpose. The others support it.",
      "Trouble starts when the main purpose is hidden. A “quick update” that is really a request for money feels like a trick. Listeners trust you more when the real purpose is easy to see.",
      {tip:"If you ever give a talk with slides, {{presentation-planning}} shows how to plan one main message and build the slides around it."},
    ]},
    {h:"Your turn 2: write purpose statements", body:[
      "Write a specific purpose statement for each situation. Use the pattern “After I speak, my listeners will know / feel / do …”.",
      {ol:[
        "You tell your neighbors about a free health check at the community center.",
        "You want your sports club to move practice from Tuesday to Wednesday.",
        "You say a few words at a colleague’s retirement lunch."
      ]},
      "Model statements are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (models; yours will be different):",
      {ol:[
        "“After I speak, my neighbors will know the date, time and place of the free health check, and that they don’t need an appointment.” (inform)",
        "“After I speak, club members will agree to try Wednesday practice for one month.” (persuade)",
        "“After I speak, my colleague will feel that her 20 years of work made a real difference to the people around her.” (connect)"
      ]},
      "Check your own: Is it about the listeners? Is there one main thing? Could you tell afterwards whether you reached it?"
    ]},
    {h:"Your turn 3: one recommendation", body:[
      "A recommendation is a small piece of persuasion that people make every day. Plan your specific purpose first, then record a recommendation of **about 30 seconds**. When you finish, tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l3-s1", t:"Your turn 3: recommend something", prompt:"Recommend something to a friend: a book, a film, a walk, a dish or a useful app. First, say your specific purpose to yourself (“After I speak, my friend will…”). Name the thing early. Give one or two reasons that matter to this friend, stay with that one purpose, and end by asking them to do one small thing. Speak for about 30 seconds.", seconds:30, rubric:["My main purpose was clear: to persuade my friend to try one thing","I named the thing early, in the first two sentences","I gave one or two reasons that matter to this friend, not only to me","I ended with one clear, small action (“Watch the first episode this weekend”)","I didn’t drift into a different purpose, such as a long story about myself"], model:"You should try the free walking tour by the river. Want to come with me on Saturday?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different):",
      {ex:"“You should try the free walking tour by the river. It’s two hours, it starts at ten on weekends, and the guide tells the town’s history in a really funny way. You love old buildings, and this tour goes inside three of them that are usually closed. It costs nothing, and you can leave any time. Want to come with me on Saturday? I’ll meet you at the bridge at quarter to ten.”", label:"Model recommendation"},
      "It takes about 30 seconds. Its purpose statement was: “After I speak, my friend will agree to come on Saturday.” Notice that the reason is about the friend (“You love old buildings”), and the ending asks for one small action."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting to speak before you know your purpose","Say one sentence to yourself first: “After I speak, they will…”"],["A purpose about you: “to show what I know”","A purpose about them: what they will know, feel or do"],["Trying to do everything in one talk","Choose one main purpose. Let the others support it."],["Hiding a request inside an “update”","Say what you are asking for. People trust a clear purpose."]]}
    ]},
    {h:"Key words", body:[
      {terms:["general-purpose","specific-purpose"]}
    ]}
   ],
   try:[
    {id:"a1u1-l3-x1", after:0, type:"sort", q:"Sort each message by its main purpose.", buckets:["Inform","Persuade","Connect","Entertain"], items:[
      {t:"“The library now opens at 9 on Sundays.”", b:0, why:"It gives a fact for listeners to understand and remember."},
      {t:"“Let’s choose the cheaper venue and spend the savings on food.”", b:1, why:"It asks listeners to agree and act."},
      {t:"“I couldn’t have finished this year without your support. Thank you.”", b:2, why:"Its main aim is a feeling: that the listener is valued."},
      {t:"“So there I was, in a wedding suit, chasing a goat across the field…”", b:3, why:"The goal is enjoyment: a funny story."},
      {t:"“Press the green button twice to restart the machine.”", b:0, why:"It explains how to do something."},
      {t:"“Please give one hour a month to the food bank. It makes a real difference.”", b:1, why:"It asks for an action and gives a reason."}]},
    {id:"a1u1-l3-x2", after:1, type:"mcq", q:"In the office-move example, what changed most between the three versions?", options:[
      {t:"What the speaker wanted listeners to know, feel or do", ok:true, why:"The facts barely changed. The purpose decided what to include and how to end."},
      {t:"The date of the move, which was different in each version", why:"The move date is the same news in all three. The purpose is what changed."},
      {t:"The speaker’s accent", why:"The versions differ in content and aim, not in pronunciation."},
      {t:"The length of the sentences only", why:"Sentence length differs a little, but the real change is the purpose behind each version."}]},
    {id:"a1u1-l3-x3", after:2, type:"mcq", q:"Which is the best specific purpose statement for a short talk at a parents’ meeting?", options:[
      {t:"“After I speak, parents will know how to sign up for the new after-school club by Friday.”", ok:true, why:"It is about the listeners, names one outcome and is small enough to reach."},
      {t:"“To talk about the after-school club.”", why:"This is a topic, not a purpose. It doesn’t say what parents should know or do."},
      {t:"“To show the parents how much work I put into the club.”", why:"This purpose is about the speaker, not the listeners."},
      {t:"“After I speak, parents will understand everything about the school’s budget, clubs, staff and rules.”", why:"This is far too much for one short talk. A purpose should be reachable."}]},
    {id:"a1u1-l3-x4", after:2, type:"spot", q:"Tap the weak purpose statements. Tap only those.", ask:"is a weak purpose statement", parts:[{t:"“To talk about saving energy.”",flag:true,why:"This is only a topic. It doesn’t say what listeners will know, feel or do."}," ",{t:"“After I speak, my roommates will agree to turn off the heater when they go out.”",flag:false,why:"It is specific, about the listeners and reachable."}," ",{t:"“To prove I’m the expert on the team.”",flag:true,why:"This is about the speaker’s image, not the listeners."}," ",{t:"“After I speak, new volunteers will know where to find the first-aid kit.”",flag:false,why:"It is clear, small and checkable."}]},
    {id:"a1u1-l3-x5", after:4, type:"mcq", q:"Sofia’s welcome speech for a new colleague both informs and connects. What does the lesson suggest?", options:[
      {t:"Choose one main purpose and let the other support it", ok:true, why:"Mixed purposes are normal, but one should lead: the thing listeners should remember if they remember only one."},
      {t:"Cut the informing part completely", why:"The facts may help. They just need to support the main purpose."},
      {t:"Mixed purposes are a mistake, so give two separate speeches", why:"Most real messages mix purposes. The fix is to choose a lead purpose."},
      {t:"Keep the purposes hidden so the speech sounds natural", why:"A hidden purpose can feel like a trick. Clear purposes build trust."}]},
    {id:"a1u1-l3-x6", after:4, type:"mcq", q:"Dmitri calls a “quick update” meeting. Ten minutes in, it turns out he wants everyone to work on Saturday. Why might people react badly?", options:[
      {t:"The real purpose, a request, was hidden behind “update”", ok:true, why:"When the purpose is hidden, listeners can feel tricked, even if the request is reasonable."},
      {t:"Updates should never include requests", why:"Updates can include requests. The problem is that he didn’t say so from the start."},
      {t:"He spoke for too short a time to explain the plan properly", why:"Length isn’t the issue. The hidden purpose is."},
      {t:"Saturday work is always unfair", why:"The lesson is about purpose, not about whether the request is fair."}]},
    {id:"a1u1-l3-x7", after:9, type:"order", q:"Put the steps for planning a short recommendation in a sensible order.", items:[
      {t:"Decide your specific purpose: what your friend will do", why:"The purpose comes first, because it guides every other choice."},
      {t:"Name the thing you recommend, early", why:"Listeners need to know what you’re talking about before the reasons."},
      {t:"Give one or two reasons that matter to this friend", why:"Reasons persuade best when they fit the listener."},
      {t:"End with one small action", why:"A clear, easy action finishes a persuasive message."}]}
   ],
   apply:{intro:"Use a purpose statement before one real conversation or short talk this week. You can come back later to finish your notes.", tasks:[
     {t:"Plan with one sentence", how:[
       "Choose a real moment coming up: a request, a short update, a thank-you, a toast.",
       "Before you speak, write: “After I speak, they will know / feel / do …”.",
       "Afterwards, ask yourself whether it happened. If you can, ask one listener what they took away."],
      write:"The situation (no names)… · My purpose statement… · What happened… · What I’d change…"},
     {t:"Reflect", how:[
       "Was my purpose about the listeners?",
       "Did one purpose lead?",
       "Did my ending match my purpose (a fact to remember, an action, a feeling)?"]}],
    proof:"A written purpose statement for one real situation and a note on whether you reached it."},
   read:[{book:"eps", where:"Chapter 4 “Developing Topics for Your Speech”", note:"Optional. How speakers move from a general purpose to a specific purpose and one main idea."},
         {book:"commprac", where:"Chapter 6 “Persuasion”", note:"Optional background on everyday persuasion."}]
  },
  /* ===================== LESSON 4 · Audience ===================== */
  {id:"a1u1-l4", title:"Who is listening? Thinking about your audience", minutes:45,
   hook:{q:"A doctor explains the same test result to a patient, to a nurse and to the patient’s ten-year-old daughter. What should stay the same in all three?", options:["The words she uses","How long she talks","The facts","Her tone of voice"], answer:2, reveal:"**The facts.** Everything else can and should change: the words, the length, the examples, the tone, what she says first. Good speakers keep the message true and adapt how they say it to the person in front of them. That is what this lesson is about."},
   goals:[
     "Ask four questions about any audience: who they are, what they know, how they feel about the topic and what the situation is",
     "Adapt words, examples and length to the listener without changing the facts",
     "Use what you know about a group without turning it into a stereotype",
     "Spot when a message doesn’t fit its audience"
   ],
   learn:[
    {h:"Every message has an address", body:[
      {lead:"A letter needs an address. So does a message. If you don’t know who it is for, it is hard to make it land."},
      "[[audience-analysis|Audience analysis]] means thinking about your listeners before and while you speak. Public speakers do it on purpose. Most of us also do it without thinking: you speak one way to a child and another way to your boss.",
      "The goal is not to tell people what they want to hear. It is to tell them the truth in a way **they** can take in. That is a form of respect.",
      {ex:"Fatima, a bus driver, explains a delay three times on one morning.\n\nTo passengers over the speaker: “Sorry, everyone. There’s a road closure ahead, so we’ll take a detour. We’ll be about ten minutes late. Your stops stay the same.”\n\nTo her supervisor by radio: “Route 12, Main Street closed at Fifth. Taking Elm. Estimated ten minutes behind.”\n\nTo a worried child at the front: “The road is closed for a little while, so we’re going a different way. You’ll still get to school, just a bit later.”", label:"Worked example: one delay, three audiences"},
      "The fact is the same each time: a road closure and a ten-minute delay. The words, the detail and the tone change to fit the listener."
    ]},
    {h:"Four questions to ask", body:[
      "Before an important conversation or talk, ask four questions:",
      {table:[["Question","What to think about"],["Who are they?","Age range, role, language background, how many people, how well they know you"],["What do they already know?","Beginners, mixed, or experts? Which words will they share with you?"],["How do they feel about it?","For, against, worried, bored, curious? Was this their idea, or are they here because they must be?"],["What is the situation?","Time, place, channel, what happened just before, how long they can listen"]]},
      "The second question changes your words. The third changes your order and tone. The fourth often decides your length.",
      {tip:"If you can, ask. “How much do you already know about this?” or a quick show of hands takes a few seconds and saves you from guessing."}
    ]},
    {h:"Groups without stereotypes", body:[
      "Facts about a group (age, job, language, culture) can help you prepare. But a group fact is a guess about a person, not a description of them.",
      {table:[["Useful","Risky"],["“Many of the people at this meeting are new to the country, so I’ll avoid idioms.”","“They’re immigrants, so they won’t understand much.”"],["“This is a group of engineers, so I can probably use some technical words. I’ll check.”","“Engineers don’t care about feelings.”"],["“Some listeners may be older and less used to apps, so I’ll show each step.”","“Older people can’t use technology.”"]]},
      "The useful versions make a small, checkable adjustment and stay ready to be wrong. The risky ones decide what a whole group can do or feel. They are often false and they can be insulting.",
      {key:"Prepare for the group. Respond to the people."}
    ]},
    {h:"Your turn 1: plan for an audience", body:[
      "Sione is giving a five-minute talk about a new recycling system at a residents’ meeting in his apartment building. About 40 people will come, on a weekday evening after work. Some are older residents who have lived there for decades. Several families speak other languages at home. Many people were annoyed by the last change to the garbage rules.",
      "In your notes, answer the four questions for Sione’s audience. Then write two changes he should make because of your answers.",
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1** (a model; yours may differ):",
      {list:[
        "**Who:** They are about 40 residents of mixed ages and several language backgrounds. They are neighbors who know each other.",
        "**What they know:** They know the old system well, but probably nothing yet about the new one.",
        "**How they feel:** Some are annoyed or doubtful because of the last change.",
        "**Situation:** It is a weekday evening after work, so people are tired. Sione has five minutes."
      ]},
      "Two changes: (1) Start by recognizing that the last change was hard, and say what is easier this time. (2) Use plain words, show the actual bins or a picture, and repeat the three most important rules. He could also offer a printed sheet in the main languages of the building."
    ]},
    {h:"Adjusting while you speak", body:[
      "Audience analysis doesn’t stop when you start talking. Watch and listen for signals:",
      {list:[
        "**Puzzled faces, or quiet after a question**: give an example, or say it a different way.",
        "**Nods, smiles, people finishing your sentence**: they already know this part. Move on.",
        "**Phones out, side talk**: check the length, ask a question or get to the point.",
        "**Crossed arms and short answers**: maybe they disagree. Ask what worries them."
      ]},
      "These signals are clues, not proof. Crossed arms can mean a cold room. One quick question (“Is this useful so far?”) tells you more than guessing. Unit 5 of this track looks at reading body signals more closely.",
      {h:"Your turn 2: spot the mismatch"},
      "Each speaker below has a mismatch with the audience. In your notes, name the problem in a few words and suggest one fix.",
      {ol:[
        "At a school open day, a teacher tells parents: “Our pedagogy is grounded in formative assessment and differentiated instruction.”",
        "At a staff meeting with five minutes left before lunch, Ana starts a 20-minute history of the company’s software.",
        "A store clerk explains a phone plan to a customer who has said she is an IT technician, starting with “Data is the internet part of your phone.”",
        "A speaker tells a group that has just lost their jobs: “This is an exciting opportunity for all of you!”"
      ]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (models):",
      {ol:[
        "**Knowledge mismatch.** The words are jargon for most parents. The teacher could say: “We often check how each child is doing, and we adjust the teaching for each one.”",
        "**Situation mismatch.** The talk is too long for the time and the moment. Ana could give the one thing people need now and offer the history later.",
        "**Knowledge mismatch the other way.** The explanation is too basic for an expert, which can feel insulting. The clerk could ask what she needs, then talk at her level.",
        "**Feeling mismatch.** The tone ignores how the group feels. The speaker could recognize the loss first, then give practical information."
      ]}
    ]},
    {h:"Your turn 3: one idea, two audiences", body:[
      "Choose one of three topics: why we should back up our photos, how to make a budget for a month, or why it rains. In one take, explain it twice, **about 30 seconds each**: first to a curious 10-year-old, then to an adult who knows the basics. Keep the facts the same. When you finish, tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l4-s1", t:"Your turn 3: the same idea for two audiences", prompt:"Explain one thing twice, about 30 seconds each, with a pause between (about 70 seconds in all): first to a curious 10-year-old, with everyday words and a comparison; then to an adult who knows the basics, skipping what they know and adding detail. Topic: backing up photos, a monthly budget, or why it rains. Keep the facts the same, fit your words and pace to each listener, and end each clearly.", seconds:70, rubric:["The facts were the same in both versions","For the child, I used everyday words and a comparison or example","For the adult, I skipped what they already know and gave more detail","Each version had a clear end, not a fade-out","The two versions really sounded different: words, speed or tone"], model:"Rain starts when tiny drops of water in a cloud join together and get too heavy to float, so they fall."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different):",
      {ex:"For a 10-year-old: “You know how clouds look soft and fluffy? They’re really made of millions of tiny drops of water, too small to see one by one. The drops float because they’re so light, like dust in a sunny room. Inside the cloud, they bump into each other and join up, so they get bigger and bigger. When a drop gets too heavy for the air to hold up, it falls. That’s rain!”\n\nFor an adult: “Clouds form when warm, moist air rises and cools, so the water vapor in it condenses into tiny droplets around specks of dust. At first the droplets are light enough for rising air to hold them up. They grow, often by bumping into each other and joining, and in colder clouds also by forming ice that melts on the way down. Once they are heavy enough that the rising air can no longer hold them up, they fall as rain.”", label:"Model: rain for two audiences"},
      "Each version takes about 30 seconds, and the facts are the same in both. The child’s version starts from something she can picture and uses short words and a comparison. The adult version skips the picture, uses a few science words (“condenses”, “water vapor”) and adds detail an adult can use."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Preparing the content first and thinking about the audience last","Think about who is listening first. It shapes everything else."],["“Simple” meaning wrong or incomplete","Keep the facts true. Change the words and examples."],["Talking down to experts or over the heads of beginners","Ask what they know, then pitch it there."],["Treating a group fact as a fact about each person","Prepare for the group, then respond to the people in front of you."]]}
    ]},
    {h:"Key words", body:[
      {terms:["audience-analysis","comm-context"]}
    ]}
   ],
   try:[
    {id:"a1u1-l4-x1", after:0, type:"mcq", q:"In the bus-delay example, what did Fatima keep the same for all three audiences?", options:[
      {t:"The facts: a closed road and a ten-minute delay", ok:true, why:"She kept the message true and changed only how she said it."},
      {t:"The exact words, so that nobody gets confused", why:"The words changed a lot, from radio codes to child-friendly language."},
      {t:"The length", why:"The radio version was much shorter than the passenger version."},
      {t:"The tone", why:"Her tone was calming for the child and brief for her supervisor."}]},
    {id:"a1u1-l4-x2", after:1, type:"match", q:"Match each fact about an audience to the question it answers.", pairs:[
      ["The listeners have never used the new system","What do they already know?","This is about their knowledge, which shapes your words."],
      ["Many people are upset about the price rise","How do they feel about it?","Their attitude shapes your order and tone."],
      ["It’s a two-minute slot before a fire drill","What is the situation?","Time and setting often decide your length."],
      ["About 200 first-year students, many from other countries","Who are they?","Size, role and background describe who is there."]]},
    {id:"a1u1-l4-x3", after:2, type:"sort", q:"Sort each speaker’s thought: a useful adjustment, or a risky stereotype?", buckets:["Useful adjustment","Risky stereotype"], items:[
      {t:"“Some listeners are new to English, so I’ll avoid idioms and check understanding.”", b:0, why:"It is a small, checkable change that helps everyone."},
      {t:"“Teenagers won’t care about anything serious.”", b:1, why:"It decides what a whole group feels. Many teenagers care a lot."},
      {t:"“This is a medical audience, so I can probably use some technical terms. I’ll check.”", b:0, why:"It is a reasonable guess that stays open to being wrong."},
      {t:"“Women in the room won’t be interested in the budget.”", b:1, why:"It makes a claim about a whole group’s interests, and the claim is false and insulting."},
      {t:"“It’s late in the day, so I’ll keep it short and lively.”", b:0, why:"It adjusts to the situation, not to a group label."}]},
    {id:"a1u1-l4-x4", after:2, type:"mcq", q:"What does “Prepare for the group. Respond to the people.” mean?", options:[
      {t:"Prepare with group facts, then adjust to the real listeners", ok:true, why:"Group facts help you prepare, but the people in front of you may be different, so you keep watching and adjusting."},
      {t:"Treat every listener exactly as people in their group usually behave", why:"That turns a group fact into a stereotype about each person."},
      {t:"Ignore the audience and focus on your content", why:"The lesson says the audience shapes everything you say."},
      {t:"Ask every listener for their background before speaking", why:"Asking can help, but you don’t need personal details from each person."}]},
    {id:"a1u1-l4-x5", after:5, type:"mcq", q:"Halfway through Malik’s explanation, several listeners look puzzled and nobody answers his question. What is the best next step?", options:[
      {t:"Give an example or explain the last point a different way", ok:true, why:"Puzzled faces and silence suggest the point didn’t land. A new example often helps."},
      {t:"Speak faster so you can finish the talk on time", why:"Speeding up makes it harder for listeners who are already lost."},
      {t:"Repeat the same sentence more loudly", why:"Volume fixes physical noise, not a confusing explanation."},
      {t:"Decide they aren’t interested and stop", why:"Puzzled looks usually mean confusion, not lack of interest. Check before deciding."}]},
    {id:"a1u1-l4-x6", after:6, type:"spot", q:"A speaker opens a talk for new parents at a daycare. Tap the parts that don’t fit this audience.", ask:"is a poor fit for this audience", parts:[{t:"“Welcome, and thank you for coming after work.",flag:false,why:"This is a warm opening that recognizes their situation."}," ",{t:"Our EYFS-aligned KPIs drive our pedagogical outcomes.",flag:true,why:"It uses jargon and abbreviations that most new parents won’t know."}," ",{t:"Tonight I’ll explain three things: drop-off, meals and what to do if your child is sick.",flag:false,why:"This is clear, useful and organized for this audience."}," ",{t:"As you all surely know, the 1990s policy reforms changed everything.”",flag:true,why:"It assumes knowledge they probably don’t have, and it isn’t what they came for."}]},
    {id:"a1u1-l4-x7", after:7, type:"mcq", q:"An IT technician asks a store clerk about a phone plan. The clerk starts: “Data is the internet part of your phone.” What kind of mismatch is this?", options:[
      {t:"The explanation is too basic for what the listener already knows", ok:true, why:"Starting far below the listener’s level wastes time and can feel insulting."},
      {t:"The explanation is too technical for a customer to follow", why:"It’s the opposite: the explanation is very basic, and the listener is an expert."},
      {t:"The tone ignores the listener’s feelings", why:"Nothing suggests she is upset. The issue is her level of knowledge."},
      {t:"The setting is too noisy", why:"Nothing in the scene suggests noise. The problem is the content level."}]}
   ],
   apply:{intro:"Use the four questions before one real conversation or talk this week. You can come back later to finish your notes. Describe people by role, not by name.", tasks:[
     {t:"Analyze one real audience", how:[
       "Choose a real moment coming up: a meeting, a family talk, a talk at a club, a call with a customer.",
       "Write short answers to the four questions: who, what they know, how they feel, the situation.",
       "Decide one or two changes because of your answers: a word to explain, a shorter version, a different first sentence.",
       "After the conversation, note whether the changes helped."],
      write:"Who… · What they know… · How they feel… · Situation… · My changes… · What happened…"},
     {t:"Reflect", how:[
       "Did I keep the facts the same while adapting the words?",
       "Did I watch for signals and adjust?",
       "Did I treat people as individuals, not as a group label?"]}],
    proof:"A four-question audience plan for one real situation, the changes you made and a note on how it went."},
   read:[{book:"commprac", where:"Chapter 5 “Audiences”, sections “The Concept of Target Audience” and “Levels of Audience Information: Demographics, Experiences, and Attitudes”", note:"Optional. More on how speakers think about who is listening."},
         {book:"eps", where:"Chapter 2 “Audience Analysis and Listening”, sections “The Importance of Audience Analysis” and “Contextual Factors of Audience Analysis”", note:"Optional."}]
  },
  /* ===================== LESSON 5 · Channels ===================== */
  {id:"a1u1-l5", title:"Choosing the channel: face to face, phone, video, voice message, stage", minutes:45,
   hook:{q:"You need to tell a friend you can’t come to her wedding after all. Which channel is usually the kindest?", options:["A short text message","An email with all the reasons","A call or, if possible, a conversation in person","A voice message left late at night"], answer:2, reveal:"**A call or a conversation in person.** Bad news, strong feelings and anything that might be misunderstood travel best on a channel with a voice, quick replies and room for questions. A text is fast but carries no tone. This lesson compares the channels you speak through every day and gives you a simple way to choose."},
   goals:[
     "Compare channels by how many cues they carry, how fast feedback comes and whether they leave a record",
     "Choose a channel that fits the message: its urgency, complexity and emotion",
     "Adapt your speaking to the phone, video calls, voice messages and the stage",
     "Plan and record a clear voice message"
   ],
   learn:[
    {h:"Same words, different channels", body:[
      {lead:"“We need to talk about your schedule” means one thing in person with a smile, and something worrying in a text with no context."},
      "The [[comm-channel|channel]] is the way a message travels. Speaking channels include face-to-face talk, phone calls, video calls, voice messages, recorded video and speaking to a group from a stage or the front of a room. Each one carries some parts of a message well and drops others.",
      "Three questions help you compare channels:",
      {list:[
        "**Cues:** Can the listener hear your voice? See your face and hands?",
        "**Feedback:** Can they reply at once, or later? Can you see their reaction as you speak?",
        "**Record:** Does it leave a copy that people can check or forward later?"
      ]},
      "Channels can be **synchronous** (both people at the same time, like a call) or **asynchronous** (one speaks, the other listens later, like a voice message)."
    ]},
    {h:"Rich and lean channels", body:[
      "In the 1980s, the management researchers Richard Daft and Robert Lengel proposed [[media-richness|media richness]] theory. A **rich** channel carries many cues (voice, face, gesture) and allows fast feedback. A **lean** channel carries few cues and slow feedback. They argued that complex or unclear situations need richer channels, and simple routine messages work well on lean ones.",
      {fig:'<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg"><defs><marker id="a1l5ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="d-inkf"/></marker></defs><path d="M30 230 L30 22" class="d-ink" stroke-width="2" fill="none" marker-end="url(#a1l5ar)"/><text x="40" y="20" class="s">richer: more cues, faster feedback</text><text x="40" y="244" class="s">leaner</text><rect x="48" y="34" width="270" height="30" rx="8" class="d-sage" stroke-width="2"/><text x="183" y="54" text-anchor="middle">Face to face</text><rect x="58" y="72" width="250" height="30" rx="8" class="d-sage" stroke-width="2"/><text x="183" y="92" text-anchor="middle">Video call</text><rect x="68" y="110" width="230" height="30" rx="8" class="d-lup" stroke-width="2"/><text x="183" y="130" text-anchor="middle">Phone call</text><rect x="78" y="148" width="210" height="30" rx="8" class="d-gold" stroke-width="2"/><text x="183" y="168" text-anchor="middle">Voice message</text><rect x="88" y="186" width="190" height="30" rx="8" class="d-rose" stroke-width="2"/><text x="183" y="206" text-anchor="middle">Text or email</text></svg>', alt:"A vertical scale from leaner at the bottom to richer at the top. From the top: face to face, video call, phone call, voice message, text or email.", cap:"A rough order. A video call with a frozen picture can be leaner than a clear phone call."},
      "Later studies found that people don’t always follow the theory. Habit, what colleagues use and how well people know each other also shape choices. Still, the basic idea is a useful check: **the harder or more emotional the message, the richer the channel should be.**"
    ]},
    {h:"Choosing a channel", body:[
      "Before an important message, think about five things:",
      {table:[["Ask","Leans toward"],["Is it urgent?","A call, not an email that may wait in an inbox"],["Is it complex, or easy to misunderstand?","Face to face or video, where questions are quick"],["Is it emotional or bad news?","Face to face or a call, where tone and care come through"],["Does it need a record?","Something written, or a call followed by a short written summary"],["Where and when is the listener?","Asynchronous if they are busy, asleep or in another time zone"]]},
      "Often the best answer is **two channels**: a call to talk it through, then a short message to confirm the details.",
    ]},
    {h:"Your turn 1: choose a channel", body:[
      "In your notes, choose a channel for each situation and give one reason.",
      {ol:[
        "Telling your team the office printer is fixed.",
        "Telling a colleague that her mistake cost the company an important client.",
        "Agreeing with a supplier on a new price and delivery date.",
        "Reminding a friend in another time zone about her flight tomorrow.",
        "Explaining a complicated change in shift patterns to 30 staff."
      ]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (models; other choices can work with a good reason):",
      {ol:[
        "A short text or chat message. The news is simple, routine and not urgent.",
        "In person, or a video call if you are far apart. Bad news and strong feelings need tone, care and room to respond.",
        "A call to agree, then a written summary. You need to discuss it, and you need a record.",
        "A voice or text message. She can listen when she wakes up.",
        "A meeting (in person or on video) with time for questions. Then send everyone a written copy of the new patterns."
      ]}
    ]},
    {h:"Speaking well on each channel", body:[
      {table:[["Channel","Habits that help"],["Phone","Say who you are and why you’re calling in the first sentence. Pause more, because the listener can’t see you. Repeat numbers."],["Video call","Look at the camera when you make a key point. Put the light in front of you. Say who you are talking to by name, because eye contact doesn’t show who you mean."],["Voice message","Keep it under a minute. Use the pattern who, why, detail, action, repeat. Say numbers slowly."],["Stage or front of a room","Slow down and speak to the back row. Use pauses. Signal the structure: “First… Second…”"]]},
      "Video calls are covered in more depth in Unit 3 (microphones and headsets) and Unit 5 (camera, framing and light) of this track."
    ]},
    {h:"A voice message that works", body:[
      "Voice messages are lean and one-way: the listener can’t stop you to ask “Sorry, which day?”. So they need a clear shape. A simple pattern is **who, why, detail, action, repeat**:",
      {ex:"Before: “Hey, it’s me, um, so, I was thinking about the thing on the weekend, and, well, I don’t know if you got my text, but anyway, Kenji said maybe we could, like, change it, so… call me?”\n\nAfter: “Hi Amara, it’s Rafael. I’m calling about Saturday’s picnic. We’re moving it to Sunday, same time, eleven o’clock, because of the rain forecast. Can you text me by Friday to say if Sunday works? Again: Sunday at eleven. Thanks!”", label:"Worked example: before and after"},
      "The “after” version tells Amara who is calling and why in the first two sentences. It gives the detail once, asks for one action with a deadline and repeats the key detail at the end.",
      {h:"Your turn 2"},
      "Rewrite this voice message in your notes, using who, why, detail, action, repeat. Invent any missing details.",
      {ex:"“Hello, this is, um, about the appointment, I think it was for next week? I can’t make it now because of work, so I need a different one, maybe, if possible. Thanks. Oh, it’s Leila Haddad. Bye.”", label:"Your turn 2: a message to a dental clinic"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2** (a model; yours will be different):",
      {ex:"“Hello, this is Leila Haddad. I’m calling about my dental appointment next Tuesday, the 14th, at 3 p.m. I can’t come because of a work meeting, so I’d like to move it. Mornings next week would work best for me. Please call me back today or tomorrow. Again, that’s Leila Haddad, appointment Tuesday the 14th at 3. Thank you.”", label:"Model voice message"},
      "Name and reason come first, the detail is exact, the request is clear and the key details are repeated. It takes about 25 seconds."
    ]},
    {h:"Your turn 3: record a voice message", body:[
      "Record a voice message of **about 30 seconds** about a change of plan, as if you were leaving it on someone’s phone. Use the pattern from this lesson: who, why, detail, action, repeat. When you finish, tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l5-s1", t:"Your turn 3: a clear voice message", prompt:"Record a voice message to a colleague, neighbor or friend about a change of plan. Invent the details: a meeting moves, a delivery comes on a different day, or a class is canceled. Use who, why, detail, action, repeat: ask for one clear action, with a deadline if it needs one. Say names and numbers slowly. Speak for about 30 seconds.", seconds:30, rubric:["I said who I am and why I’m calling in the first two sentences","I gave the exact detail (day, time, place or number)","I asked for one clear action, with a deadline if it needs one","I repeated the key detail at the end","I said numbers and names slowly enough to catch the first time"], model:"Hi Ngozi, it’s Jonas from the book club. Thursday’s meeting is moving to the café on Park Street, still at seven."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different):",
      {ex:"“Hi Ngozi, it’s Jonas from the book club. I’m calling because this Thursday’s meeting is moving. The library room is closed for repairs, so we’ll meet at the café on Park Street, next to the bakery, still at seven. Could you tell the two new members by Wednesday evening? I don’t have their numbers. Again: Thursday at seven, the café on Park Street. Thanks, bye!”", label:"Model voice message"},
      "It takes about 30 seconds. Listen to your take. Could the listener act on it after hearing it once, in a noisy place? If not, what would you move to the beginning?"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Giving bad news by text because it feels easier","Use the richest channel you can, then follow up in writing if needed."],["Long voice messages that start with “So, um…”","Use who, why, detail, action, repeat, and keep it under a minute."],["Using only a call for something people must remember","Add a short written summary after the call."],["Talking to the screen on video, not the camera, at key moments","Look at the camera when you make your main point."]]}
    ]},
    {h:"Key words", body:[
      {terms:["comm-channel","media-richness"]}
    ]}
   ],
   try:[
    {id:"a1u1-l5-x1", after:0, type:"sort", q:"Sort each channel: synchronous (both people at the same time) or asynchronous (one listens later)?", buckets:["Synchronous","Asynchronous"], items:[
      {t:"A phone call", b:0, why:"Both people are on the line at the same time."},
      {t:"A voice message", b:1, why:"The listener plays it later."},
      {t:"A video call", b:0, why:"Both people take part live."},
      {t:"A recorded video for a team in other time zones", b:1, why:"People watch it when they can."},
      {t:"A talk to a group in a room", b:0, why:"The speaker and the audience are there at the same moment."}]},
    {id:"a1u1-l5-x2", after:1, type:"order", q:"Order these channels from richest (most cues, fastest feedback) to leanest.", items:[
      {t:"Face to face", why:"It carries voice, face and body, and feedback is instant, so it is the richest."},
      {t:"Video call", why:"It carries voice and face, but fewer body cues, and there can be some delay."},
      {t:"Phone call", why:"It carries the voice and gives fast feedback, but the listener can’t see your face."},
      {t:"Voice message", why:"It carries the voice only, and there is no feedback until later."},
      {t:"Text message", why:"It carries words only, with no voice and slow feedback, so it is the leanest of these."}]},
    {id:"a1u1-l5-x3", after:1, type:"mcq", q:"According to media richness theory, which message most needs a rich channel?", options:[
      {t:"Telling a team member that his role is being cut", ok:true, why:"Bad news with strong feelings needs tone, care and room for questions."},
      {t:"Sharing the video link for next Monday’s team meeting", why:"A simple routine message works well on a lean channel."},
      {t:"Confirming that a package arrived", why:"This is simple and clear, so a short text is enough."},
      {t:"Sending the agenda before a meeting", why:"This is routine information that people may want to keep, so writing is fine."}]},
    {id:"a1u1-l5-x4", after:4, type:"match", q:"Match each situation to a good channel choice.", pairs:[
      ["A tricky disagreement with a colleague","Talk in person or on video","It is complex and emotional, so you need tone and quick replies."],
      ["The new opening hours of a store","A short written notice","It is simple, and people may want to check it later."],
      ["Agreeing on a price with a supplier","A call, then a written summary","You need discussion and a record."],
      ["A reminder for a friend who is asleep in another time zone","A voice or text message","An asynchronous message lets her listen when she wakes up."]]},
    {id:"a1u1-l5-x5", after:6, type:"mcq", q:"On a video call with six people, why should you say someone’s name before asking them a question?", options:[
      {t:"Eye contact on video doesn’t show who you are looking at", ok:true, why:"Everyone sees you looking at the camera or the screen, so only a name makes it clear who should answer."},
      {t:"It sounds more formal and polite on a video call", why:"It isn’t about formality. It’s about making clear who should speak."},
      {t:"Video calls don’t transmit voices well", why:"Voices come through. The issue is that your eyes can’t show which person you mean."},
      {t:"It stops background noise", why:"A name doesn’t affect noise. It makes the turn clear."}]},
    {id:"a1u1-l5-x6", after:7, type:"order", q:"Put the parts of a clear voice message in order.", items:[
      {t:"Who: “Hi, it’s Rafael.”", why:"The listener needs to know who is calling first."},
      {t:"Why: “I’m calling about Saturday’s picnic.”", why:"Then comes the reason, so they know what to listen for."},
      {t:"Detail: “We’re moving it to Sunday at eleven.”", why:"The exact information comes next."},
      {t:"Action: “Can you text me by Friday?”", why:"Then comes one clear request."},
      {t:"Repeat: “Again: Sunday at eleven.”", why:"Finish by repeating the key detail, because voice messages can’t be interrupted for questions."}]},
    {id:"a1u1-l5-x7", after:7, type:"spot", q:"Tap the problems in this voice message.", ask:"is a problem", parts:[{t:"“Hi, it’s Dana from the clinic.",flag:false,why:"This is clear: who is calling comes first."}," ",{t:"So, um, there’s a thing we need to sort out, about, well, you’ll see.",flag:true,why:"This is a vague opening. The listener still doesn’t know why she called."}," ",{t:"Your test results are ready.",flag:false,why:"This is the main point, stated clearly."}," ",{t:"Call us back sometime.",flag:true,why:"There is no number and no time frame, so the listener doesn’t know when or where to call."}," ",{t:"Thanks, bye.”",flag:false,why:"This is a normal, polite ending."}]},
    {id:"a1u1-l5-x8", after:6, type:"mcq", q:"You are speaking to 80 people in a hall. Which habit from the lesson helps most?", options:[
      {t:"Slow down, pause and signal the structure (“First… Second…”)", ok:true, why:"Big rooms need a slower pace and clear signposts, because listeners can’t stop you to ask."},
      {t:"Speak at your normal conversation speed so you sound natural and relaxed", why:"In a large room, sound carries less clearly and listeners can’t interrupt, so a slower pace helps."},
      {t:"Look down at your notes to avoid distractions", why:"Looking up helps the room hear and follow you."},
      {t:"Skip the structure and let the talk flow", why:"Listeners in a big room rely on signposts to follow."}]}
   ],
   apply:{intro:"Choose a channel on purpose for one real message this week. You can come back later to finish your notes.", tasks:[
     {t:"Choose, then use, the right channel", how:[
       "Pick a real message you need to send: a change of plan, a request, some news.",
       "Ask the five questions. Is it urgent? Is it complex? Is it emotional? Does it need a record? Where and when is the listener?",
       "Choose the channel (or two channels) and send the message.",
       "If you leave a voice message, use who, why, detail, action, repeat."],
      write:"The message (no names)… · My channel and why… · How it went… · What I’d do differently…"},
     {t:"Reflect", how:[
       "Did the channel fit the feelings and the complexity?",
       "Did the listener get what they needed the first time?",
       "Did I need a second channel for a record?"]}],
    proof:"Notes on one real message: the channel you chose, why, and how well it worked."},
   read:[{book:"commprac", where:"Chapter 18 “Media Part I - How to Think About Communication Technology”", note:"Optional. How channels and media shape what we say."},
         {book:"eps", where:"Appendix C “Public Speaking Online”", note:"Optional. Practical advice for speaking to a camera."}]
  },
  /* ===================== LESSON 6 · Register and switching ===================== */
  {id:"a1u1-l6", title:"Formal, casual and in between: register and switching", minutes:45,
   hook:{q:"Which of these is the “correct” way to ask someone to wait?", options:["“Hang on a sec.”","“Could you wait a moment, please?”","“I would be grateful if you could kindly wait.”","It depends on who you are talking to and where"], answer:3, reveal:"**It depends.** All three are good English. “Hang on a sec” is right with a friend, and odd at a job interview. “I would be grateful if you could kindly wait” is fine in a formal letter and strange at a family dinner. Choosing the level that fits the moment is called choosing your register. Speakers switch register many times a day, often without noticing. This lesson helps you do it on purpose."},
   goals:[
     "Explain what register is, and why no single register is “correct”",
     "Recognize the features that make speech more formal or more casual",
     "Choose a register that fits the relationship, setting, topic and channel",
     "Describe code-switching respectfully, as a normal skill of people who use several languages or varieties"
   ],
   learn:[
    {h:"What register means", body:[
      {lead:"You probably speak differently to your best friend, your doctor and a room of strangers. That is not being fake. It is being skillful."},
      "[[speech-register|Register]] is the level and style of language you choose for a situation: more formal, more casual or somewhere in between. Linguists use the word for the way language changes with its use. A text to a friend, a job interview and a speech at a funeral each have their own register.",
      "In the early 1960s, in a short book called *The Five Clocks*, the linguist Martin Joos described five styles of English. From most to least formal, they are:",
      {list:["**Frozen:** fixed words that don’t change, such as a wedding vow or a pledge","**Formal:** the style of a speech or an official meeting","**Consultative:** everyday talk with someone you don’t know well, such as a store clerk","**Casual:** talk between friends","**Intimate:** talk within a family or between partners"]},
      "Many teachers still use these labels. You don’t need to learn them. The main idea is that register is a **scale**, not two boxes."
    ]},
    {h:"What changes along the scale", body:[
      {fig:'<svg viewBox="0 0 340 236" xmlns="http://www.w3.org/2000/svg"><defs><marker id="a1l6ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="d-inkf"/></marker></defs><path d="M20 30 L320 30" class="d-ink" stroke-width="2" fill="none" marker-end="url(#a1l6ar)"/><text x="20" y="20" class="s">more casual</text><text x="320" y="20" text-anchor="end" class="s">more formal</text><rect x="14" y="48" width="96" height="176" rx="10" class="d-sage" stroke-width="2"/><text x="62" y="72" text-anchor="middle">Friend</text><text x="62" y="98" text-anchor="middle" class="s">“Hang on</text><text x="62" y="114" text-anchor="middle" class="s">a sec.”</text><text x="62" y="146" text-anchor="middle" class="s">first names,</text><text x="62" y="162" text-anchor="middle" class="s">short forms,</text><text x="62" y="178" text-anchor="middle" class="s">slang</text><rect x="122" y="48" width="96" height="176" rx="10" class="d-lup" stroke-width="2"/><text x="170" y="72" text-anchor="middle">Colleague</text><text x="170" y="98" text-anchor="middle" class="s">“Could you</text><text x="170" y="114" text-anchor="middle" class="s">wait a moment?”</text><text x="170" y="146" text-anchor="middle" class="s">polite,</text><text x="170" y="162" text-anchor="middle" class="s">everyday</text><text x="170" y="178" text-anchor="middle" class="s">words</text><rect x="230" y="48" width="96" height="176" rx="10" class="d-gold" stroke-width="2"/><text x="278" y="72" text-anchor="middle">Ceremony</text><text x="278" y="98" text-anchor="middle" class="s">“We kindly ask</text><text x="278" y="114" text-anchor="middle" class="s">you to wait.”</text><text x="278" y="146" text-anchor="middle" class="s">titles,</text><text x="278" y="162" text-anchor="middle" class="s">full forms,</text><text x="278" y="178" text-anchor="middle" class="s">set phrases</text></svg>', alt:"A scale from more casual to more formal with three boxes. Friend: “Hang on a sec”, first names, short forms, slang. Colleague: “Could you wait a moment?”, polite everyday words. Ceremony: “We kindly ask you to wait”, titles, full forms, set phrases.", cap:"Register is a scale. Most daily talk is in the middle."},
      "When speakers move along the scale, several things change together:",
      {table:[["Feature","More casual","More formal"],["Words","get, stuff, kids, a bit","receive, items, children, slightly"],["Grammar","short forms: I’m, gonna, wanna","full forms: I am, going to"],["Directness","“Send it now.”","“Could you possibly send it today?”"],["Names","first names, nicknames","titles: Dr. Osei, Ms. Park"],["Voice","faster, more relaxed","slower, clearer"]]}
    ]},
    {h:"What decides the right register?", body:[
      "Four things usually decide where on the scale you should be:",
      {list:[
        "**Relationship:** how well you know the person, and whether one of you has more power (a manager, a client, a teacher).",
        "**Setting:** where you are, such as a kitchen, an office, a courtroom or a wedding.",
        "**Topic:** a serious topic (a death, a complaint, a diagnosis) pushes toward more care, even with friends.",
        "**Channel:** a group chat is usually more casual than a recorded video for customers."
      ]},
      "Register also differs between workplaces and cultures. In many tech start-ups everyone uses first names, including the boss. In many hospitals, law firms and some countries’ offices, titles are expected. When you are new, listen first, notice how people address each other and copy the level of the people around you. If you are unsure, start a little more formal. It is easier to relax than to recover from being too casual.",
      {h:"Your turn 1"},
      "Order these five requests in your notes from most casual (1) to most formal (5).",
      {list:[
        "A. “Would you be able to send me the file today?”",
        "B. “Send me the file, yeah?”",
        "C. “We would be grateful if you could forward the document at your earliest convenience.”",
        "D. “Can you send me the file?”",
        "E. “Could you send me the file when you get a chance?”"
      ]},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** B, D, E, A, C.",
      "B is very casual (a command plus “yeah?”). D is a plain, friendly question. E adds softness (“when you get a chance”). A is more formal (“Would you be able to”). C uses formal set phrases (“We would be grateful”, “at your earliest convenience”). D and E are close, and many speakers would treat them as equal. Both are safe in most workplaces."
    ]},
    {h:"Too formal is a mistake too", body:[
      "Many learners of English worry about being too casual. Being **too formal** can also cause problems. It can sound cold, distant or even sarcastic.",
      {ex:"Mariam texts her close friend Thabo after his job interview:\n\nToo formal: “Dear Thabo, I hope this message finds you well. I would be most interested to learn the outcome of your interview.”\n\nBetter: “Hey! How did the interview go? Tell me everything!”\n\nThabo writes to the hiring manager the next day:\n\nToo casual: “Hey, thx for today, it was awesome, lmk!!”\n\nBetter: “Dear Ms. Lin, thank you for meeting me today. I enjoyed learning about the role and look forward to hearing from you.”", label:"Worked example: wrong register both ways"},
    ]},
    {h:"Your turn 2: fix the register", body:[
      "Rewrite each message in your notes in a register that fits.",
      {ol:[
        "To a customer you’ve never met: “Hey, your order’s kinda late, sorry, it’ll be there whenever.”",
        "To your sister: “I regret to inform you that I will be unable to attend Sunday’s lunch.”",
        "To a new manager on your first day: “Yo, where do I put my stuff?”"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (models; yours will be different):",
      {ol:[
        "“Hello, I’m sorry your order is late. It should arrive by Thursday. I’ll send you the tracking number today.” (This is polite and clear, and it fixes the vague “whenever”.)",
        "“Hey, I can’t make lunch on Sunday, sorry! Can we do next week?”",
        "“Hi, I’m Elena. Where would you like me to put my things?”"
      ]}
    ]},
    {h:"Switching between languages and varieties", body:[
      "[[code-switching|Code-switching]] means moving between two or more languages, or between varieties of one language, in the same conversation or the same day. A pharmacist may speak Yoruba with a colleague, English with a customer and a mix of both at lunch. A teenager may use one style of English with friends and another in a job interview.",
      "Code-switching is a normal skill of people who use more than one language or variety. It is not a sign of weak language. Studies since the 1970s have found that fluent bilinguals switch in regular, rule-governed ways. In a well-known 1980 study, Shana Poplack recorded 20 Puerto Rican Spanish–English speakers in New York. The most fluent bilinguals switched most often inside sentences, and still followed the grammar of both languages.",
      "Some people also feel they **must** switch to be accepted at work, for example by hiding an accent or a dialect. That pressure can be tiring. In this track, the goal is to be **clear and understood**, not to sound like any one group. Your accent is part of you. Unit 4 of this track looks at clear speech. For the research on being understood, see [[intelligibility]].",
      {tip:"For more on formal and informal choices in written English (contractions, phrasal verbs, vague words), see {{formal-informal-choices}}."}
    ]},
    {h:"Your turn 3: one message, two registers", body:[
      "Say the same piece of news twice in one take, **about 20 seconds each**: once casually to a friend, once more formally to a manager or teacher. When you finish, tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l6-s1", t:"Your turn 3: the same news in two registers", prompt:"You need to leave work or class an hour early on Friday for a family event. Say it twice, about 20 seconds each, with a short pause (about 45 seconds in all): first casually to a close friend at work, then as a polite request to your manager or teacher. Keep the facts the same (Friday, an hour early, the reason). Let your voice change too: slower and clearer for the manager.", seconds:45, rubric:["The facts were the same in both versions (Friday, an hour early, the reason)","The friend version used casual words or short forms","The manager version was more polite: a softer request, fuller forms","The manager version asked rather than announced (“Could I…?”, “Would that be all right?”)","My voice changed too: a little slower and clearer in the second version"], model:"I’d like to ask if I could leave an hour early on Friday, for a family wedding. I’ll finish the weekly report on Thursday."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different):",
      {ex:"To a friend: “Hey, heads-up: I’m leaving an hour early on Friday, at four. My cousin’s getting married, and I’m driving my grandma there! It’s gonna be a long night. Could you cover the phones for that last hour? I owe you one.”\n\nTo a manager: “Do you have a moment? I’d like to ask if I could leave an hour early this Friday, at four, for a family wedding. I’ll finish the weekly report on Thursday, and Wei has agreed to cover the phones. Would that be all right?”", label:"Model: two registers"},
      "Each version takes about 20 seconds. The manager version also offers a plan for the work. The task didn’t ask for that, but it often helps a request succeed. Listen to your two versions. Can you hear the difference without the words? A slower pace and fuller forms usually signal more formality."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking formal English is always “better” English","Choose the register that fits. Too formal can sound cold or sarcastic."],["Using the same register everywhere","Listen to how people around you talk, and match their level."],["Treating code-switching as confusion","It is a skill. Switch when it helps people understand you."],["Being too casual with someone new who has more power","Start a little formal, and relax when they do."]]}
    ]},
    {h:"Key words", body:[
      {terms:["speech-register","code-switching","intelligibility"]}
    ]}
   ],
   try:[
    {id:"a1u1-l6-x1", after:0, type:"mcq", q:"Which statement about register is accurate?", options:[
      {t:"Register is a scale, and the right point depends on the situation", ok:true, why:"No register is correct everywhere. It is chosen to fit the relationship, setting, topic and channel."},
      {t:"Formal English is correct, and casual English is always a mistake to avoid", why:"Casual English is correct in casual situations. Formal speech can sound wrong among friends."},
      {t:"Register only matters in writing", why:"Speech has register too: in the words, grammar, directness and voice."},
      {t:"Native speakers use only one register", why:"All speakers switch register many times a day."}]},
    {id:"a1u1-l6-x2", after:1, type:"sort", q:"Sort these features: do they usually make speech more casual or more formal?", buckets:["More casual","More formal"], items:[
      {t:"“gonna”, “wanna”", b:0, why:"Short spoken forms signal casual speech."},
      {t:"Using a title: “Dr. Osei”", b:1, why:"Titles show respect and distance."},
      {t:"“Could you possibly…”", b:1, why:"Indirect, softened requests are more formal."},
      {t:"“stuff”, “a bit”", b:0, why:"Everyday, general words are casual."},
      {t:"“Send it now.”", b:0, why:"A direct command is casual (and can be rude in a formal setting)."},
      {t:"“children” instead of “kids”", b:1, why:"The fuller, more standard word is more formal."}]},
    {id:"a1u1-l6-x3", after:2, type:"match", q:"Match each factor to an example of how it changes register.", pairs:[
      ["Relationship","Talking to the CEO for the first time","Power difference and distance push toward more formal language."],
      ["Setting","Speaking at a funeral service","The place and occasion set expectations of formality."],
      ["Topic","Telling a close friend about a serious diagnosis","A serious topic calls for more care, even between friends."],
      ["Channel","Posting in a team group chat","Group chats are usually more casual than formal documents."]]},
    {id:"a1u1-l6-x4", after:2, type:"mcq", q:"It’s your first week in a new workplace. You aren’t sure whether to use first names. What does the lesson suggest?", options:[
      {t:"Listen to how others address each other, and start a little formal if unsure", ok:true, why:"Workplaces differ. Listening first and starting slightly formal is safe, and you can relax when others do."},
      {t:"Use first names with everyone from day one, because it seems friendly and modern", why:"In some workplaces this sounds disrespectful, especially with senior people."},
      {t:"Use full titles with everyone forever", why:"In many workplaces this sounds distant. Match the people around you."},
      {t:"Avoid using names at all", why:"Names help conversation. Find out what is usual instead."}]},
    {id:"a1u1-l6-x5", after:4, type:"spot", q:"Elena is writing to a hotel about a booking problem. Tap the parts that are in the wrong register.", ask:"is in the wrong register", parts:[{t:"“Dear Reservations Team,",flag:false,why:"This is a suitable formal greeting."}," ",{t:"my booking is totally messed up lol.",flag:true,why:"This is too casual for a complaint to a business: “lol” and “totally messed up” weaken it."}," ",{t:"I booked a double room for May 12–14, but my confirmation shows a single room.",flag:false,why:"This is clear and specific, in a fitting register."}," ",{t:"Fix it ASAP, k?",flag:true,why:"A direct command with a casual tag sounds rude to a stranger."}," ",{t:"Thank you for your help.”",flag:false,why:"This is a polite ending that fits."}]},
    {id:"a1u1-l6-x6", after:4, type:"mcq", q:"Mariam texts her best friend: “I would be most interested to learn the outcome of your interview.” What is the likely effect?", options:[
      {t:"It may sound cold, distant or even like a joke", ok:true, why:"Language this formal can sound strange or sarcastic to a close friend."},
      {t:"It shows good English, so it is the best choice for any message", why:"Good English fits its situation. This is too formal for a best friend."},
      {t:"It is the normal register for friends", why:"Friends usually use casual language with each other."},
      {t:"It will make the friend feel closer", why:"Formal language usually creates distance, not closeness."}]},
    {id:"a1u1-l6-x7", after:7, type:"mcq", q:"A pharmacist uses Yoruba with a colleague, English with a customer and a mix at lunch. What does the lesson say about this?", options:[
      {t:"It is code-switching, a normal and rule-governed skill", ok:true, why:"Moving between languages to fit the listener and setting is a skill of people who use more than one language."},
      {t:"It shows she hasn’t fully learned English or Yoruba yet", why:"Switching is a choice and a skill, not a gap in knowledge."},
      {t:"It is unprofessional and should be avoided", why:"She uses English with the customer, who needs it. Switching with a colleague is normal."},
      {t:"It only happens in casual speech among teenagers", why:"People of all ages and jobs code-switch."}]},
    {id:"a1u1-l6-x8", after:7, type:"mcq", q:"What is this track’s goal for your accent?", options:[
      {t:"To be clear and understood, not to sound like any one group", ok:true, why:"Clarity is the goal. Accents are part of who people are."},
      {t:"To remove it completely so that everyone can understand you", why:"That isn’t necessary for being understood, and it isn’t the goal here."},
      {t:"To copy one “native” accent", why:"The track aims for clarity, not a particular accent."},
      {t:"To switch accents for every listener", why:"Adjusting for clarity can help, but copying accents isn’t the aim."}]}
   ],
   apply:{intro:"Notice register in your own week, and choose it on purpose once. You can come back later to finish your notes.", tasks:[
     {t:"Notice your switches", how:[
       "For one day, notice three times you change how you speak: with a friend, at a store, at work or school, on the phone.",
       "For each one, write what changed: words, directness, names, voice."],
      write:"Situation 1… what changed… · Situation 2… · Situation 3…"},
     {t:"Choose a register on purpose", how:[
       "Before one conversation with someone new, a client or a senior person, decide where on the scale you want to be.",
       "Afterwards, note how they spoke back. Did they match you, or move up or down?"]},
     {t:"Reflect", how:[
       "Did my register fit the relationship and setting?",
       "Was I ever too formal as well as too casual?",
       "Did I adjust when the other person did?"]}],
    proof:"Notes on three register switches you noticed and one you chose on purpose."},
   read:[{book:"commprac", where:"Chapter 10 “Language”, section “Adapting To Your Audience”", note:"Optional. How word choices change with the listener."},
         {book:"uefap", where:"Speaking section", note:"Optional. Practice with formal and informal spoken English for study."}]
  },
  /* ===================== LESSON 7 · Verbal and nonverbal ===================== */
  {id:"a1u1-l7", title:"Words, voice and body: when they agree and when they clash", minutes:45,
   hook:{q:"You may have heard that “only 7% of communication is words; 38% is tone of voice and 55% is body language.” Is that true?", options:["Yes: a large study proved it","Yes, but only for public speeches to large audiences","No: it comes from small studies about feelings","No: words carry 93%, not 7%"], answer:2, reveal:"**No.** The numbers come from two small 1967 experiments by the psychologist Albert Mehrabian, about how people judge liking from single words, tones and faces. Mehrabian himself says the figures don’t apply unless people are talking about their feelings or attitudes. Words carry most of the content. Voice and body carry a lot of feeling, and they matter most when they clash with the words. That is what this lesson is about."},
   goals:[
     "Tell apart three layers of a message: words (verbal), voice (paralanguage) and body (nonverbal)",
     "Explain what the 7–38–55 figures really measured, and why they are often misused",
     "Name six ways nonverbal signals work with words, including when they contradict them",
     "Make your voice match your words on purpose"
   ],
   learn:[
    {h:"Three layers in every spoken message", body:[
      {lead:"When you speak, you send at least three streams at once."},
      {list:[
        "**Verbal:** the words themselves, and the grammar that joins them.",
        "**Voice:** how the words sound, such as pitch, speed, volume, pauses, sighs and laughter. Researchers call this [[paralanguage|paralanguage]].",
        "**Body:** face, eyes, gestures, posture, distance and touch."
      ]},
      "[[nonverbal-communication|Nonverbal communication]] usually means everything except the words, so it includes voice. In this lesson we treat voice separately, because the Speaking Lab records sound only, and because you can practice it on any phone.",
      {ex:"Sofia’s colleague asks, “How was the meeting with the new client?” She answers, “Fine.”\n\nSaid quickly, with a rising tone and a smile, it means the meeting went well.\nSaid slowly, flat and low, after a pause and while looking away, it means the meeting didn’t go well.\nSaid with a laugh and an eye roll, it means something funny or strange happened.", label:"Worked example: one word, three messages"},
      "The words are identical. The voice and body change the meaning completely."
    ]},
    {h:"The 7–38–55 myth", body:[
      "The popular “rule” comes from two small experiments that Albert Mehrabian and his colleagues published in 1967. In the first, participants heard single words, such as “dear” or “terrible”, said in a liking, neutral or disliking tone. In the second, they heard “maybe” in different tones while looking at a photo of a face. They judged the speaker’s attitude. When the cues disagreed, tone and face counted for more than the word.",
      "Mehrabian later combined the results into a formula for **liking**. On his own website he writes that the equations come from experiments about feelings and attitudes. He adds: “Unless a communicator is talking about their feelings or attitudes, these equations are not applicable.” The textbook *Communication in Practice* adds that the face study had only 17 participants, all women, and warns against using the numbers for anything beyond their original purpose.",
      {key:"Words carry most of the information. Voice and body carry a lot of feeling. When they clash, listeners often trust the voice and body more."},
      "So when a course says “93% of communication is nonverbal”, you can politely explain what the studies really measured."
    ]},
    {h:"Six ways voice and body work with words", body:[
      "Communication textbooks often list six ways that nonverbal signals work with words. The list is often traced back to work by the psychologist Paul Ekman in the 1960s.",
      {table:[["Function","Example"],["**Repeating:** says the same as the words","“Two coffees, please,” holding up two fingers"],["**Complementing:** adds to the words","“I’m sorry” in a soft, low voice"],["**Accenting:** stresses one part","“I said **Tuesday**,” louder on the key word"],["**Substituting:** replaces words","A thumbs-up instead of “Good job”"],["**Regulating:** manages turns","A slightly raised hand to show you want to speak"],["**Contradicting:** says the opposite","“I’m not angry!” shouted with a red face"]]},
      "The meanings of gestures differ between places. A thumbs-up or a head movement that looks like a nod can mean different things in different regions. When you are unsure, use words as well as gestures."
    ]},
    {h:"Your turn 1", body:[
      "Read the scene. In your notes, write which function (repeating, complementing, accenting, substituting, regulating or contradicting) each numbered signal shows.",
      {ex:"Arjun is leading a team meeting. (1) He says, “We have three options,” and holds up three fingers. (2) Min-jun starts to speak while Arjun is still talking; Arjun raises his palm slightly and Min-jun waits. (3) Arjun says, “This deadline is **not** going to move,” leaning hard on the word “not”. (4) A colleague asks if everyone agrees, and Min-jun nods without speaking. (5) Arjun says, “I’m totally relaxed about it,” while tapping his pen fast and frowning.", label:"Your turn 1: a team meeting"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** (1) repeating, (2) regulating, (3) accenting, (4) substituting, (5) contradicting.",
      "Number 5 is a [[mixed-message|mixed message]]: the words say one thing and the body says another. Most of Arjun’s team will probably believe the pen and the frown."
    ]},
    {h:"When words and voice clash", body:[
      "Clashes happen for many reasons. Sometimes we are hiding a feeling. Often we are just tired, nervous or distracted, and our voice sounds bored or annoyed when we aren’t. Either way, listeners notice.",
      "Common clashes in everyday speech:",
      {list:[
        "“I’d love to help,” said in a flat, slow voice.",
        "“Great question!” said quickly, while turning away.",
        "“I’m really excited to be here,” read from a page in a monotone.",
        "“Take your time,” said with a sigh."
      ]},
      "Two fixes help. **Align** the voice with the words: if you say you’re excited, let your pitch rise and your pace lift a little. Or **name the gap**: “Sorry, I sound flat. I’m tired, but I really am glad you asked.” Naming it is honest and often clears the confusion.",
      {warn:"Reading people is not lie detection. In 2006 Charles Bond and Bella DePaulo combined the results of 206 research reports, with more than 24,000 people judging truths and lies. On average, people judged correctly about 54% of the time, where pure guessing gives 50%. A frown can mean worry, confusion or a headache. Treat signals as a reason to ask, not as proof."},
      {h:"Your turn 2"},
      "For each line, write in your notes what the listener will probably believe, and one way to fix the clash.",
      {ol:[
        "A receptionist says, “Welcome! We’re so happy to see you,” without looking up from her screen.",
        "A manager says, “My door is always open,” while sighing and checking his phone.",
        "A speaker says, “This is the most important point today,” in the same flat tone as everything else."
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (models):",
      {ol:[
        "The visitor will probably feel unwelcome. To fix it, she can look up, smile and stop typing for a moment while she greets them.",
        "Staff will probably believe the door is not open. To fix it, he can put the phone away and give a clear time: “Come by any afternoon. I mean it.”",
        "Listeners won’t notice it is important. To fix it, the speaker can pause before the point, slow down and stress the key words."
      ]}
    ]},
    {h:"Your turn 3: make your voice match", body:[
      "This take has two parts and lasts **about 45 seconds**. First, say one short sentence three ways, so it means three different things. Then give a 30-second welcome in which your voice matches your words. When you finish, tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l7-s1", t:"Your turn 3: one sentence, three meanings, then a matching message", prompt:"Part 1 (about 15 seconds): say “That’s a great idea” three ways: sincere, unsure, sarcastic. Use pitch, speed and pauses, not only volume. Part 2 (about 30 seconds): welcome a new person to your team, class or club and say you’re glad they joined. Make your voice sound as glad as your words, and stress one or two key words on purpose.", seconds:45, rubric:["In Part 1, the three versions sound clearly different on playback","I used pitch, speed or pauses (not only volume) to change the meaning","In Part 2, my voice sounded as glad as my words said","I stressed one or two key words on purpose"], model:"Welcome, Nadia! We’re really glad you’ve joined us."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different). For Part 1, sincere usually means a warm, rising pitch; unsure is slower, with a pause before “great”; sarcastic often stretches “great” and drops the pitch at the end. For Part 2:",
      {ex:"“Welcome, Nadia! We’re **really** glad you’ve joined us. We’ve been hoping for someone with your design skills for months, so this is great news for the whole team. You’ll meet everyone at Thursday’s session, and there will be cake. Next week I’ll show you around. My desk is by the window, so come and find me if you get lost, and please ask me anything, any time. Again, **welcome**!”", label:"Model welcome (Part 2, about 30 seconds)"},
      "Play your Part 2 take and close your eyes. Does it sound glad? If not, try again with a smile while you speak. Studies since 1980 have found that listeners can often hear a smile in a voice, even on audio alone."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“93% of communication is body language.”","That figure came from small studies about feelings. Words carry most of the content."],["Reading one signal as proof of a feeling","Treat signals as clues. Ask."],["Assuming a gesture means the same everywhere","Use words too when people come from different places."],["Saying warm words in a flat voice","Align the voice, or name the gap honestly."]]},
      "Unit 3 of this track works on the voice in detail, and Unit 5 covers face, eyes, gestures and space. For how English uses pitch to signal meaning, see {{intonation-english}}."
    ]},
    {h:"Key words", body:[
      {terms:["nonverbal-communication","paralanguage","mixed-message"]}
    ]}
   ],
   try:[
    {id:"a1u1-l7-x1", after:0, type:"sort", q:"Sort each part of a spoken message into its layer.", buckets:["Words (verbal)","Voice (paralanguage)","Body"], items:[
      {t:"Choosing “delighted” instead of “OK”", b:0, why:"Word choice is verbal."},
      {t:"A long pause before answering", b:1, why:"Pauses are part of how speech sounds: paralanguage."},
      {t:"Crossed arms", b:2, why:"Posture is a body signal."},
      {t:"Speaking faster when excited", b:1, why:"Speed is part of the voice."},
      {t:"Looking away while talking", b:2, why:"Eye behavior is a body signal."},
      {t:"A sigh", b:1, why:"A sigh is a sound of the voice without words."}]},
    {id:"a1u1-l7-x2", after:1, type:"mcq", q:"What did Mehrabian’s 1967 experiments actually measure?", options:[
      {t:"How people judged liking from single words, tones and faces", ok:true, why:"The studies were about feelings and attitudes, using single words and photos."},
      {t:"How much information people get from full, everyday conversations", why:"The studies didn’t use conversations. They used single words."},
      {t:"How audiences rate public speeches", why:"No speeches were studied. The rule was later applied to speeches without evidence."},
      {t:"How job interviews are decided", why:"Interviews weren’t part of the studies."}]},
    {id:"a1u1-l7-x3", after:1, type:"mcq", q:"A trainer says, “Remember: 93% of communication is nonverbal.” Which reply is accurate?", options:[
      {t:"“That figure is from small studies about feelings, not all communication.”", ok:true, why:"This states the source and its limits correctly."},
      {t:"“Yes. That’s why the words you choose don’t really matter in a presentation.”", why:"Words carry most of the information. Try explaining directions without them."},
      {t:"“It’s 70%, not 93%.”", why:"Changing the number doesn’t fix the problem: no general figure like this exists."},
      {t:"“It’s only true in English.”", why:"The problem isn’t the language. The figure measured something narrow."}]},
    {id:"a1u1-l7-x4", after:2, type:"match", q:"Match each example to the function of the nonverbal signal.", pairs:[
      ["Pointing left while saying “The exit is on the left”","Repeating","The gesture says the same as the words."],
      ["Waving goodbye without speaking","Substituting","The gesture replaces the words."],
      ["Saying “Well done!” with a big warm smile","Complementing","The smile adds warmth to the words."],
      ["Saying “I’m fine” in a shaky, tearful voice","Contradicting","The voice says the opposite of the words."],
      ["Leaning forward and taking a breath to show you want to speak","Regulating","The signal manages turn-taking."]]},
    {id:"a1u1-l7-x5", after:5, type:"mcq", q:"Your voice sounds flat because you’re tired, but you really are pleased with a colleague’s work. What is a good move?", options:[
      {t:"Name the gap: “Sorry, I’m tired, but this is really good work.”", ok:true, why:"Naming the gap is honest and stops the listener from reading the wrong feeling."},
      {t:"Say nothing, because voices don’t matter", why:"Listeners often trust the voice more than the words when they clash."},
      {t:"Use more formal words to sound serious", why:"Formality doesn’t fix a flat voice. It may sound colder."},
      {t:"Avoid giving praise today and wait until you feel more energetic tomorrow", why:"The praise is useful now. Name the gap instead."}]},
    {id:"a1u1-l7-x6", after:5, type:"mcq", q:"Someone avoids eye contact while answering your question. What does the lesson suggest you conclude?", options:[
      {t:"Nothing certain: it could mean many things, so ask if needed", ok:true, why:"Single signals are clues, not proof. Avoiding eye contact can come from shyness, respect, thinking or culture."},
      {t:"They are probably lying, since people who lie avoid eye contact", why:"Research on spotting lies from body signals finds people do only a little better than chance."},
      {t:"They are bored", why:"Boredom is one possibility among many."},
      {t:"They disagree with you", why:"It is possible, but you can’t tell from one signal."}]},
    {id:"a1u1-l7-x7", after:5, type:"spot", q:"Tap the mixed messages: words and voice or body that clash.", ask:"is a mixed message", parts:[{t:"“Welcome!” said with a wide smile and open arms.",flag:false,why:"Words and body agree."}," ",{t:"“I’m all ears,” said while typing an email.",flag:true,why:"The words promise attention; the action shows it is elsewhere."}," ",{t:"“Take your time,” said with a loud sigh.",flag:true,why:"The sigh suggests impatience, the opposite of the words."}," ",{t:"“I’m so sorry,” said softly, with a pause.",flag:false,why:"The soft voice and pause support the words."}]},
    {id:"a1u1-l7-x8", after:8, type:"mcq", q:"In Part 1 of Your turn 3, what changes the meaning of “That’s a great idea” most clearly?", options:[
      {t:"Pitch, speed and pauses", ok:true, why:"Changing the melody and timing of the voice changes the meaning, even with identical words."},
      {t:"Only the volume", why:"Volume alone changes little. Pitch, speed and pauses carry more meaning."},
      {t:"Changing one of the words", why:"The task keeps the words the same. The voice does the work."},
      {t:"Speaking with a different accent", why:"Accent isn’t what changes the meaning here."}]}
   ],
   apply:{intro:"Listen for the three layers in real talk this week. You can come back later to finish your notes. Describe people by role, not by name.", tasks:[
     {t:"Catch one mixed message", how:[
       "Over a day or two, notice one moment when someone’s words and voice or body didn’t match: on TV, at work, at home, or in your own speech.",
       "Write the words, what the voice or body did, and what you believed."],
      write:"Words… · Voice or body… · What I believed… · What I might ask…"},
     {t:"Align once on purpose", how:[
       "Before one thank-you or welcome this week, decide how your voice should sound.",
       "Say it, and notice the other person’s response."]},
     {t:"Reflect", how:[
       "Did my voice match my words?",
       "Did I treat a signal as a clue, not as proof?",
       "Did I use words as well as gestures with someone from a different background?"]}],
    proof:"Notes on one mixed message you noticed and one moment when you made your voice match your words."},
   read:[{book:"commprac", where:"Chapter 12 “Nonverbal Communication”, sections “The Power of Nonverbal Communication (good and bad)” and “Six Purposes of Nonverbal Communication”", note:"Optional. Includes the textbook’s discussion of the 7–38–55 figures."},
         {book:"eps", where:"Chapter 11 “Delivery”", note:"Optional. Voice and body when speaking to a group."}]
  },
  /* ===================== LESSON 8 · Competence across cultures ===================== */
  {id:"a1u1-l8", title:"Communicating well across cultures", minutes:45,
   hook:{q:"In a meeting, a US manager says, “Let’s table this.” A British colleague starts discussing it at once. What happened?", options:["The colleague wasn’t listening","“Table” can mean “postpone” in US English and “put it up for discussion” in British English","The manager used the wrong word","Nothing: they both understood the same thing"], answer:1, reveal:"**One word, two opposite meanings.** In US meetings, “to table” a topic usually means to set it aside for later. In British meetings it usually means to bring it forward for discussion now. Neither speaker was wrong. They had different expectations, and nobody checked. Across cultures, and even between varieties of English, this happens more than people expect. This lesson looks at what it takes to communicate well when backgrounds differ."},
   goals:[
     "Define communication competence as being both effective and appropriate",
     "Use the three parts of competence (motivation, knowledge and skill) to analyze a misunderstanding",
     "Describe differences such as direct and indirect styles without turning them into stereotypes",
     "Speak in plain international English: fewer idioms, clear structure, regular checks"
   ],
   learn:[
    {h:"What “competent” communication means", body:[
      {lead:"A message can get results and still damage a relationship. Or it can be perfectly polite and achieve nothing."},
      "Researchers such as Brian Spitzberg describe [[communication-competence|communication competence]] as two things together:",
      {list:[
        "**Effective**: you reach your goal. The other person understands, the problem is solved, the plan is agreed.",
        "**Appropriate**: you do it in a way that fits the relationship and the setting, so people feel respected."
      ]},
      "Both matter everywhere. What counts as appropriate, though, changes from one family, workplace, region or country to another. That is why a confident speaker at home can feel clumsy in a new place. It is also why newcomers sometimes think others are rude when they are only following different rules.",
      "In 1984 Spitzberg and William Cupach described three parts of competence. **Motivation** is wanting to communicate well. **Knowledge** is knowing what is expected. **Skill** is being able to do it in the moment. A problem in any one of them can make a conversation fail."
    ]},
    {h:"How styles can differ", body:[
      "Here are some differences that researchers and travelers often notice. Each is a **range**, and people in every culture use both ends at different times.",
      {table:[["Difference","One end","Other end"],["Directness","Say it plainly: “That won’t work.”","Suggest it: “That might be difficult. Shall we look at other options?”"],["Silence","Silence feels awkward; fill it","Silence shows thought or respect"],["Turn-taking","Overlap shows interest","Wait until the other person has fully finished"],["Formality","First names quickly","Titles until invited to change"],["Disagreement in public","Open debate is normal","Disagree in private, not in front of the group"]]},
    ]},
    {h:"High-context and low-context styles", body:[
      "In 1976 the anthropologist Edward T. Hall described cultures as more [[high-context-communication|high-context]] or more [[low-context-communication|low-context]]. In a high-context style, much of the meaning is in the situation, the relationship and what is left unsaid. In a low-context style, more of the meaning is in the explicit words. The idea is widely taught and can be a useful reminder. But when Peter Cardon reviewed 224 research articles in 2008, he found little solid evidence for the model, including for ranking whole countries from high to low context."
    ]},
    {h:"Generalizations without stereotypes", body:[
      "So how can you use these ideas without turning people into labels? A few rules help:",
      {list:[
        "Talk about **tendencies**, not rules: “In many workplaces in …, people tend to…”",
        "Remember that **people differ inside every culture** by age, region, job, family and personality. The person in front of you may not match the pattern at all.",
        "Treat a pattern as a **question to check**, not an answer: “Some teams prefer feedback in private. Is that true here?”",
        "Notice **your own** patterns. What feels “normal” to you is also cultural."
      ]},
    ]},
    {h:"One team, four habits", body:[
      {ex:"Chidi (in Lagos), Camila (in São Paulo), Ji-woo (in Seoul) and Ethan (in Toronto) start a project on video. In the first meeting, Ethan asks, “Any concerns?” and hears silence, so he moves on. Later he learns that Ji-woo had a serious concern about the timeline, and Camila had several ideas. Ji-woo prefers to raise problems one to one. Camila was waiting for a pause that never came.\n\nIn the second meeting, Ethan tries three changes. He sends the agenda a day early. He asks each person by name for one risk. And he adds, “You can also message me after the call.” This time all the concerns come out.", label:"Worked example: one team, four habits"},
      "Ethan didn’t need a theory about each country. He needed to notice that silence didn’t mean agreement, and to give more than one way to speak up."
    ]},
    {h:"Your turn 1: plain international English", body:[
      "Idioms, sports metaphors and slang are hard for many listeners, including people who speak excellent English but learned a different variety. Rewrite each sentence in your notes in plain English that a careful listener anywhere could follow.",
      {ol:[
        "“Let’s touch base next week and see if we’re on the same page.”",
        "“That proposal is a home run. Let’s run it up the flagpole.”",
        "“We need to get our ducks in a row before the client calls.”",
        "“I’ll ping you when I’ve got the ballpark figure.”",
        "“It’s not rocket science. Just wing it.”"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (models):",
      {ol:[
        "“Let’s talk again next week and check that we agree.”",
        "“That proposal is very strong. Let’s show it to the managers and see what they think.”",
        "“We need to prepare everything before the client calls.”",
        "“I’ll send you a message when I have an approximate number.”",
        "“It isn’t difficult. You can do it without much preparation.”"
      ]},
      "Plain doesn’t mean childish. It means choosing words that mean the same thing to everyone. Idioms aren’t wrong, and among close colleagues they can build warmth. Use them when you know the listener shares them."
    ]},
    {h:"Habits for clear international talk", body:[
      "English is now used as a shared language by people with many first languages, and speakers often adjust to each other to make talk easier ({{we-accommodation-theory}}). Some simple habits:",
      {list:[
        "**Slow down a little and pause between ideas.** Don’t speak louder: volume doesn’t help understanding.",
        "**Use one idea per sentence.** Put the main point first.",
        "**Say numbers and names twice**, or write them in the chat.",
        "**Avoid sarcasm and jokes that depend on word play.** They are easy to misread.",
        "**Paraphrase and check**: “So we agree the deadline is the 20th, correct?”",
        "**Make it easy to ask**: “Please stop me if I’m unclear.”"
      ]},
      "Accents are normal. Every speaker of English has one. The goal is to be understood, and research on [[intelligibility]] shows that a strong accent and easy understanding can go together. Listening across accents is also a skill that improves with practice. Unit 2 of this track covers it.",
      {h:"Your turn 2"},
      "Read the case. In your notes, decide which part of competence (motivation, knowledge or skill) failed for Tomasz, and suggest one change for each part.",
      {ex:"Tomasz has just started at a company where meetings begin with ten minutes of friendly talk about weekends and families. He thinks this wastes time, so he joins five minutes late and starts with the agenda. In his first meeting he says, “Your plan has three mistakes,” and lists them. Colleagues seem cold to him afterwards. He knows the language well but doesn’t understand what went wrong.", label:"Your turn 2: Tomasz’s first month"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2** (a model):",
      {list:[
        "**Motivation:** Tomasz sees relationship talk as a waste of time, so he doesn’t want to take part. He could treat the first ten minutes as part of the work, because trust is built there.",
        "**Knowledge:** He doesn’t know the local norms for feedback and meetings. He could watch how respected colleagues disagree, or ask a friendly colleague how feedback is usually given.",
        "**Skill:** He says “three mistakes” bluntly in public. He could start with what works, ask questions, and give detailed criticism in private if that is the norm here."
      ]},
      "His plan may even be correct. The problem was appropriateness, not effectiveness."
    ]},
    {h:"Your turn 3: explain a custom to a newcomer", body:[
      "Explain one everyday custom to someone who has just arrived in a place you know well, in **about one minute**. Use the habits for clear international talk. When you finish, tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l8-s1", t:"Your turn 3: explain a custom in plain English", prompt:"Explain one everyday custom from a place you know well to someone who just arrived: greetings, meals, visiting a home or waiting in line. Describe a tendency (“many people”, “usually”), not a rule for everyone. Use plain English with no idioms, main point first, one idea per sentence. Say why people do it, and end with a check or an invitation to ask. Speak for about one minute.", seconds:60, rubric:["I described a tendency (“many people”, “usually”), not a rule for everyone","I used no idioms or slang, or I explained them","I put the main point first, one idea per sentence","I said why people do it, or what it means to them","I ended with a check or an invitation to ask"], model:"In many homes here, people take their shoes off at the door. It keeps the floors clean, and it’s a sign of respect."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different):",
      {ex:"“Here’s one custom you’ll probably notice. In many homes here, people take their shoes off at the door. Usually there’s a small step or a mat at the entrance, and you leave your shoes there. Some hosts give you slippers. If they don’t, socks are fine, so it helps to wear clean ones when you visit. People do it to keep the floors clean, and it’s also a sign of respect for the home. Not every family does it, so if you’re not sure, look for shoes near the door, or just ask: ‘Should I take my shoes off?’ Nobody will mind the question. And if the host says, ‘Don’t worry, keep them on,’ then it’s fine to keep them on. Does that make sense? What would you like to know about it?”", label:"Model explanation of a custom"},
      "It takes about one minute. Notice the hedges: “in many homes”, “usually”, “not every family”. They keep the explanation honest and avoid a stereotype."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“People from X are always…”","“Many people in X tend to… but people differ.”"],["Speaking louder to someone who doesn’t understand","Slow down, rephrase, and check."],["Treating your own habits as “normal” and others’ as “cultural”","Everyone’s habits are cultural, including yours."],["Thinking a strong accent means unclear speech","Accents are normal. Clarity comes from pace, structure and checking."]]}
    ]},
    {h:"Key words", body:[
      {terms:["communication-competence","high-context-communication","low-context-communication","intelligibility"]}
    ]}
   ],
   try:[
    {id:"a1u1-l8-x1", after:0, type:"mcq", q:"Wei’s blunt email gets the budget approved, but the team is upset for a week. In terms of competence, what happened?", options:[
      {t:"It was effective but not appropriate", ok:true, why:"He reached his goal (effective), but the way he did it hurt the relationship (not appropriate)."},
      {t:"It was appropriate but not effective", why:"The budget was approved, so it was effective. The problem was appropriateness."},
      {t:"It was fully competent, because the goal was reached", why:"Competence needs both effectiveness and appropriateness."},
      {t:"It was neither effective nor appropriate", why:"It did reach the goal, so it was effective."}]},
    {id:"a1u1-l8-x2", after:0, type:"match", q:"Match each part of competence to an example.", pairs:[
      ["Motivation","Carlos wants to build good relationships with his new team","Motivation is wanting to communicate well."],
      ["Knowledge","Aisha has learned that her new office expects titles in emails to senior staff","Knowledge is knowing what is expected."],
      ["Skill","Kenji stays calm and rephrases clearly when a client is confused","Skill is doing it well in the moment."]]},
    {id:"a1u1-l8-x3", after:2, type:"mcq", q:"What does the lesson say about Hall’s high-context and low-context idea?", options:[
      {t:"A useful reminder, but weak as a way to rank countries", ok:true, why:"The idea helps you notice how much meaning is unspoken, but later research questions country rankings."},
      {t:"It proves which countries communicate better than others", why:"It describes styles, not better or worse, and the country evidence is weak."},
      {t:"It was disproved and has no use", why:"It can still prompt useful questions; it just shouldn’t be used to label people."},
      {t:"It applies to every person from a given country", why:"People differ inside every culture. Patterns are tendencies, not rules."}]},
    {id:"a1u1-l8-x4", after:3, type:"sort", q:"Sort these statements: a careful generalization, or a stereotype?", buckets:["Careful generalization","Stereotype"], items:[
      {t:"“In many workplaces there, people tend to give feedback in private.”", b:0, why:"It describes a tendency, with “many” and “tend to”."},
      {t:"“They never say what they really mean.”", b:1, why:"“Never” turns a pattern into a rule about every person."},
      {t:"“Some teams I’ve worked with prefer to discuss problems one to one. I’ll ask what this team prefers.”", b:0, why:"It uses a pattern as a question to check."},
      {t:"“People from that country are rude.”", b:1, why:"It judges a whole group with a negative label."},
      {t:"“My habit of filling silences is cultural too.”", b:0, why:"It recognizes that your own norms are cultural, not neutral."}]},
    {id:"a1u1-l8-x5", after:4, type:"mcq", q:"In the worked example, why did Ethan get more concerns in the second meeting?", options:[
      {t:"He offered several ways to speak up", ok:true, why:"Different people prefer different ways to raise concerns. He offered several."},
      {t:"He learned a theory about each person’s country", why:"He didn’t need country theories. He changed the meeting so more people could take part."},
      {t:"He spoke louder", why:"Volume wasn’t the issue. Silence didn’t mean agreement."},
      {t:"He asked “Any concerns?” more times", why:"Repeating the same open question still favors people who like to speak up in groups."}]},
    {id:"a1u1-l8-x6", after:6, type:"spot", q:"A manager is briefing an international team. Tap the parts that are likely to confuse listeners who learned a different variety of English.", ask:"is likely to confuse", parts:[{t:"“The launch date is March 3.",flag:false,why:"This is a clear fact."}," ",{t:"We’re in the home stretch, so let’s knock it out of the park.",flag:true,why:"These are two sports idioms that many listeners won’t know."}," ",{t:"Please send your final files by Friday at noon, Toronto time.",flag:false,why:"This is clear, and it gives the time zone."}," ",{t:"If anything’s unclear, just holler.”",flag:true,why:"This is regional slang for “contact me”. Plain words are safer."}]},
    {id:"a1u1-l8-x7", after:7, type:"mcq", q:"A listener on a call says, “Sorry, I didn’t catch that.” What is the best response?", options:[
      {t:"Say it again more slowly, in different, simpler words", ok:true, why:"Rephrasing and a slower pace help. The same words again may fail the same way."},
      {t:"Repeat exactly the same sentence, but louder and with more emphasis", why:"Volume doesn’t fix unfamiliar words or a fast pace."},
      {t:"Say “Never mind, it’s not important”", why:"This shuts the listener out of the conversation."},
      {t:"Switch to writing everything from now on", why:"Writing a key number in the chat can help, but you don’t need to stop speaking."}]},
    {id:"a1u1-l8-x8", after:7, type:"mcq", q:"Which statement about accents fits the lesson?", options:[
      {t:"Everyone has an accent, and strong accents can be clear", ok:true, why:"Research on intelligibility shows accent strength and understanding are different things."},
      {t:"Only non-native speakers have accents that listeners notice", why:"Every speaker of every language has an accent."},
      {t:"A clear speaker has no accent", why:"Clarity comes from pace, structure and pronunciation of key sounds, not from having no accent."},
      {t:"Listeners have no role in understanding accents", why:"Listening across accents is a skill that improves with practice. Both sides share the work."}]}
   ],
   apply:{intro:"Use the habits from this lesson in one real conversation with someone whose background differs from yours. You can come back later to finish your notes. Describe people by role, not by name.", tasks:[
     {t:"Plan one international conversation", how:[
       "Choose a real call, meeting or chat with someone from a different country, region or variety of English.",
       "Before it, list two idioms or abbreviations you often use, and plain words to use instead.",
       "During it, paraphrase and check at least once: “So we agree that…”",
       "Afterwards, note anything that surprised you about the other person’s style."],
      write:"Idioms I replaced… · My check… · What surprised me… · A question I’d like to ask next time…"},
     {t:"Reflect", how:[
       "Was I effective and appropriate?",
       "Did I treat patterns as questions, not labels?",
       "Did I make it easy for the other person to ask?"]}],
    proof:"Notes on one conversation across backgrounds: the plain words you chose, your check, and what you learned."},
   read:[{book:"commprac", where:"Chapter 15 “Intercultural Communication”, sections “How To Use Stereotypes” and “Differences in Language: Directness vs. Indirectness”", note:"Optional. A practical look at cultural patterns and their limits."},
         {book:"eps", where:"Appendix A “Cultural Diversity in Public Speaking”", note:"Optional."}]
  },
  /* ===================== LESSON 9 · Ethics ===================== */
  {id:"a1u1-l9", title:"Speaking ethically: honesty, respect and responsibility", minutes:45,
   hook:{q:"Your project is two weeks behind. Your manager asks how it’s going. Every sentence you could say is technically true. Which answer is ethical?", options:["“The team is working really hard!” (true, but it avoids the delay)","“We’ve finished the design phase.” (true, but it leaves out that testing is late)","“We’re two weeks behind. Here’s why, and here’s my plan to catch up.”","Any of them: true sentences can’t be dishonest"], answer:2, reveal:"**The third.** The first two are true sentences that leave a false picture. That is misleading, even without a lie. Ethical speaking means the whole picture your listener takes away must be accurate. True sentences are not enough. This lesson looks at three parts of ethics in speech: honesty, respect and responsibility."},
   goals:[
     "Explain three parts of ethical speaking: honesty, respect and responsibility",
     "Recognize misleading speech that uses only true sentences",
     "Credit the sources of ideas, numbers and quotes when you speak",
     "Give an honest update about a problem without blaming others"
   ],
   learn:[
    {h:"Why ethics belongs in a speaking course", body:[
      {lead:"Speaking well gives you power: to persuade, to comfort, to lead. Ethics is about using that power fairly."},
      "[[communication-ethics|Communication ethics]] asks what is right and wrong in how we speak to and about others. In 1999 the National Communication Association (NCA), a US body of communication teachers and researchers, adopted a **Credo for Ethical Communication**. It reaffirmed it, with edits, in 2024. The Credo asks for truthfulness, accuracy and honesty. It also asks speakers to respect other communicators, to support a good climate for talk and to accept responsibility for the effects of what they say.",
      "This lesson groups them into three questions you can ask before any important conversation:",
      {list:[
        "**Honesty:** Will my listener end up with an accurate picture?",
        "**Respect:** Am I treating every person, present or not, with dignity?",
        "**Responsibility:** Am I ready to stand behind what I say, credit others and deal with the effects?"
      ]}
    ]},
    {h:"Honesty: more than not lying", body:[
      "Most people agree that lying is wrong. But speech can mislead in quieter ways:",
      {table:[["Way to mislead","Example"],["Leaving out the key fact","“Sales rose in March!” (but fell for the whole quarter)"],["Cherry-picking","Quoting the one happy customer out of twenty complaints"],["Vague numbers","“Most people agree” (when it was 21 of 40 people)"],["False certainty","“This will definitely work” (when you hope it will)"],["Hiding behind “technically true”","“I didn’t say the product was safe; I said it was popular.”"]]},
      "A good test: **if the listener later learns everything, will they feel misled?** If yes, add the missing fact.",
      "Honesty also means **saying what you don’t know**. “I’m not sure; I’ll check and tell you by Friday” builds more trust than a confident guess."
    ]},
    {h:"Respect: dignity for everyone", body:[
      "Respect means you can disagree strongly with an idea without attacking the person who holds it. Some habits help:",
      {list:[
        "Criticize the **idea or behavior**, not the person’s character: “This plan misses the budget” and not “You’re careless.”",
        "Use the names and words people use for themselves.",
        "Don’t mock accents, bodies, religions or backgrounds, even “as a joke”.",
        "Speak about absent people as if they could hear you."
      ]},
      "Respect isn’t the same as agreeing or staying quiet. You can say “I disagree” clearly and respectfully. Unit 7 of this track covers difficult conversations, and Unit 11 covers disagreement and debate.",
      {h:"Your turn 1"},
      "Read this short talk from a team meeting. In your notes, list each ethical problem you find and say whether it is about honesty, respect or responsibility.",
      {ex:"Marco: “Quick update on the newsletter. Readers love it: we got some really nice emails. Opening rates are basically fine. The delay last month was the design team’s fault, as usual; you know how slow they are. Anyway, I came up with the idea of a weekly tips section, which should double our readers.”\n\n(Facts Marco knows: there were 3 positive emails and 15 complaints. Opening rates fell from 40% to 25%. The delay happened because Marco sent the text late. The tips idea came from Farah in last week’s meeting.)", label:"Your turn 1: Marco’s update"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** There are six problems:",
      {ol:[
        "“Readers love it… some really nice emails” is an **honesty** problem. It cherry-picks 3 positive emails and hides 15 complaints.",
        "“Opening rates are basically fine” is an **honesty** problem. The vague phrase hides a fall from 40% to 25%.",
        "“The design team’s fault” is a **responsibility** problem. Marco blames others for his own late text.",
        "“As usual; you know how slow they are” is a **respect** problem. It puts down colleagues who aren’t there.",
        "“I came up with the idea” is a **responsibility** problem. Marco takes credit for Farah’s idea.",
        "“Should double our readers” is an **honesty** problem. It shows false certainty: a hope presented as a fact."
      ]}
    ]},
    {h:"Responsibility: credit, consequences and privacy", body:[
      "Responsible speakers stand behind their words. Three habits matter most in everyday life:",
      {list:[
        "**Credit others out loud.** If an idea, number or quote isn’t yours, say where it came from. Using someone’s ideas as your own is [[plagiarism-term|plagiarism]] in speech as well as in writing.",
        "**Own your part.** “I sent the text late, so the issue was delayed” is stronger than blaming. It also makes the fix easier.",
        "**Protect other people’s private information.** Don’t share someone’s health, money, family or personal details without their permission, even in a friendly story."
      ]},
      {ex:"Without credit: “Seventy percent of our customers prefer evening deliveries.”\n\nWith credit: “According to our customer survey in October, which 300 people answered, about 70% prefer evening deliveries.”\n\nCrediting a colleague: “Farah suggested this in last week’s meeting, and I think it’s a strong idea.”", label:"Worked example: crediting sources out loud"},
      "An **oral citation** names the source in a way listeners can follow: who, what kind of source and when. It also makes you more believable.",
      {h:"Your turn 2"},
      "Rewrite each line in your notes so it credits the source out loud. Invent reasonable details.",
      {ol:[
        "“Walking 30 minutes a day lowers the risk of heart disease.” (from a national health agency website)",
        "“Let’s try a four-day schedule for the summer.” (Yuki’s idea)",
        "“Half of the residents want a new playground.” (from a survey the residents’ association ran)"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (models; your details will differ):",
      {ol:[
        "“According to our national health agency’s website, regular walking, about 30 minutes most days, can lower the risk of heart disease.”",
        "“Yuki suggested we try a four-day schedule for the summer, and I’d like to support that.”",
        "“In the residents’ association survey last spring, about half of the 120 households who answered said they want a new playground.”"
      ]},
      "Notice that the first model also softens “lowers the risk” to “can lower the risk”, which is closer to what health agencies usually say. Honest speakers don’t make a source sound more certain than it is."
    ]},
    {h:"Your turn 3: an honest update", body:[
      "This task joins all three parts: tell the truth about a problem, respect the people involved and take responsibility for the next step. Record an update of **about 45 seconds**. When you finish, tap **Check yourself ↓** in the lab and check off the points you can hear.",
      {lab:"speak", task:"a1u1-l9-s1", t:"Your turn 3: an honest update on a problem", prompt:"Give a 45-second update to a manager, teacher or group about something that is behind or went wrong. Invent the details. In your first two sentences, say plainly what happened, including the uncomfortable part. Give the real reason and own your part without blaming anyone. Credit someone who helped, and end with your next step and when.", seconds:45, rubric:["I stated the problem plainly in the first two sentences","I gave an accurate picture, including the uncomfortable part","I took responsibility for my own part and didn’t blame anyone’s character","I credited someone’s help or idea by name or role","I ended with a concrete next step and a time"], model:"The venue booking is two weeks late, and that’s on me. I’ll confirm a new venue by Thursday."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different):",
      {ex:"“I need to give you an update on the spring fair. The venue booking is two weeks late, and we don’t have a hall yet. That’s on me: the city changed its booking form in January, I didn’t check it, and our first request was rejected. I only found out last Friday. Zainab from the parents’ group has already found two other venues, both free on the same date and both a little cheaper. I’ll visit them on Wednesday and confirm one by Thursday. I’ll send everyone the details by Thursday evening.”", label:"Model honest update"},
      "It takes about 45 seconds. It is honest: it says the booking is two weeks late and gives the real reason. It is respectful, because it blames no one. It is responsible, because the speaker owns the mistake, credits Zainab and gives a plan with a time. And it is still short."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Every sentence was true, so I was honest.”","Check the whole picture the listener takes away."],["Hiding bad news until it can’t be hidden","Tell it early, with a plan."],["Presenting others’ ideas or numbers as your own","Credit them out loud: who, what, when."],["Making a source sound more certain than it is","Keep the source’s own level of certainty: “can”, “may”, “about”."]]}
    ]},
    {h:"Key words", body:[
      {terms:["communication-ethics","plagiarism-term"]}
    ]}
   ],
   try:[
    {id:"a1u1-l9-x1", after:0, type:"match", q:"Match each question to the part of ethics it checks.", pairs:[
      ["Will my listener end up with an accurate picture?","Honesty","Honesty is about the whole picture the listener takes away."],
      ["Am I treating everyone, present or not, with dignity?","Respect","Respect covers how we speak to and about people."],
      ["Will I stand behind this, credit others and deal with the effects?","Responsibility","Responsibility is about owning words and their consequences."]]},
    {id:"a1u1-l9-x2", after:1, type:"mcq", q:"A company says, “Our app is used by over a million people!” Only 30,000 people used it last month; a million is the total number of downloads in five years. What is the problem?", options:[
      {t:"A true number gives a misleading picture", ok:true, why:"Listeners will think a million people use the app now. The number is true but misleading."},
      {t:"Nothing: the number is technically true", why:"Ethical speech is judged by the picture the listener takes away."},
      {t:"It is a lack of respect for the people who use the app", why:"Nobody is being insulted. The problem is honesty."},
      {t:"It is plagiarism", why:"No one else’s words or ideas are being used. The issue is a misleading number."}]},
    {id:"a1u1-l9-x3", after:1, type:"sort", q:"Sort each statement: honest, or misleading?", buckets:["Honest","Misleading"], items:[
      {t:"“I’m not sure. I’ll check and tell you by Friday.”", b:0, why:"Admitting uncertainty is honest."},
      {t:"“Customers love the new menu!” (2 compliments, 25 complaints)", b:1, why:"Cherry-picking a few positive responses hides the real picture."},
      {t:"“Sales rose in March but fell for the quarter as a whole.”", b:0, why:"It gives the key context."},
      {t:"“This will definitely fix the problem.” (it’s a guess)", b:1, why:"False certainty misleads listeners."},
      {t:"“Just over half of the 40 people we asked agreed: 21 of them.”", b:0, why:"The exact count and the size of the group give an accurate picture."}]},
    {id:"a1u1-l9-x4", after:2, type:"mcq", q:"Which sentence criticizes the idea, not the person?", options:[
      {t:"“This plan doesn’t include the cost of transport.”", ok:true, why:"It names a specific problem with the plan."},
      {t:"“You’re always so careless.”", why:"This attacks the person’s character."},
      {t:"“Only someone lazy would suggest this.”", why:"This is a personal put-down."},
      {t:"“Typical. You never think things through before you speak.”", why:"“Never” and “typical” attack the person, not the plan."}]},
    {id:"a1u1-l9-x5", after:4, type:"spot", q:"Leon presents a new filing system to his team. His colleague Ines designed it; Leon only tested it. Tap the parts of his talk that break the ethics of responsibility.", ask:"breaks responsibility", parts:[{t:"“Thanks for coming.",flag:false,why:"This is a polite opening."}," ",{t:"I invented this new filing system myself",flag:true,why:"Ines designed the system, so this takes credit for her work."}," ",{t:"and it saves about two hours a week, according to our test in May.",flag:false,why:"This gives a number with its source, which is responsible."}," ",{t:"Oh, and Ravi from accounts told me privately about his divorce, so go easy on him.”",flag:true,why:"It shares a colleague’s private information without permission."}]},
    {id:"a1u1-l9-x6", after:4, type:"mcq", q:"Which is the best oral citation?", options:[
      {t:"“According to a 2025 report by the city’s transport department, bus use rose by about 8%.”", ok:true, why:"It names who, what kind of source and when, so listeners can judge and check it."},
      {t:"“Studies show bus use went up.”", why:"Which studies? Vague sources can’t be checked."},
      {t:"“I read somewhere that bus use rose a lot.”", why:"It gives no source and only a vague number."},
      {t:"“Everyone knows bus use is rising.”", why:"This presents a claim as common knowledge without any source."}]},
    {id:"a1u1-l9-x7", after:6, type:"mcq", q:"A health website says regular exercise “can lower the risk” of an illness. A speaker says, “Exercise prevents this illness.” What is the ethical problem?", options:[
      {t:"The speaker makes the source sound more certain than it is", ok:true, why:"“Can lower the risk” and “prevents” are not the same claim. Honest speakers keep the source’s level of certainty."},
      {t:"There’s no problem: it’s basically the same", why:"“Prevents” promises much more than “can lower the risk”."},
      {t:"The speaker should not mention health at all", why:"Talking about health is fine. The issue is accuracy."},
      {t:"The speaker should use more technical words to sound expert", why:"The problem is certainty, not vocabulary."}]},
    {id:"a1u1-l9-x8", after:8, type:"order", q:"Put the parts of an honest problem update in a sensible order.", items:[
      {t:"State the problem plainly: “The booking is two weeks late.”", why:"Start with the fact, so nothing important is hidden."},
      {t:"Give the real reason and own your part: “I didn’t check the new form.”", why:"Then explain, taking responsibility without blame."},
      {t:"Credit help: “Zainab found two other venues.”", why:"Give credit to the people who helped."},
      {t:"Give the next step and a time: “I’ll confirm by Thursday.”", why:"End with a concrete plan."}]}
   ],
   apply:{intro:"Use the three questions before one real conversation this week. You can come back later to finish your notes. Don’t write other people’s names or private details.", tasks:[
     {t:"Check one message for honesty, respect and responsibility", how:[
       "Choose something you will say soon: an update, a recommendation, a story about other people, a review.",
       "Before you say it, ask the three questions. Will my listener get an accurate picture? Am I treating everyone with dignity? Am I crediting others and owning my part?",
       "Change one thing because of your answers: add a missing fact, credit a source, remove a put-down or a private detail."],
      write:"What I planned to say… · What I changed and why… · How it went…"},
     {t:"Reflect", how:[
       "Would my listener feel misled if they learned everything?",
       "Did I speak about absent people as if they could hear me?",
       "Did I credit ideas and numbers out loud?"]}],
    proof:"Notes on one real message you checked with the three questions and the change you made."},
   read:[{book:"commprac", where:"Chapter 3 “Ethics”, sections “What Is Lying?” and “Specific Ethical Guidelines”", note:"Optional. More on honesty and everyday ethics."},
         {book:"eps", where:"Chapter 3 “Ethics in Public Speaking”", note:"Optional. Includes credibility and how to credit sources in a speech."},
         {book:"susso", where:"Chapter 2 “Ethics Matters: Understanding the Ethics of Public Speaking”, Section 2.2 “Ethics in Public Speaking”", note:"Optional. A speaker’s duties to be truthful, to avoid plagiarism, to respect the audience and to take responsibility for what is said."}]
  },
  /* ===================== LESSON 10 · Listening to yourself ===================== */
  {id:"a1u1-l10", title:"Listening to yourself: review, re-record and compare", minutes:50,
   hook:{q:"You play back a recording of yourself. What is the most useful thing to listen for first?", options:["Every small mistake","Your accent","Whether a listener would understand your main point","How many times you said “um”"], answer:2, reveal:"**Whether your main point would come through.** Small slips, an accent and a few “ums” matter far less than people think. If a listener would know who you are and what you want, the talk works, and you can polish the rest later. This lesson gives you a calm, simple way to review your own recordings. Then you record your self-introduction again and compare it with the one from lesson 1."},
   goals:[
     "Review a recording in three listens: as a listener, with the rubric, and for one change",
     "Recognize fillers and decide which ones to keep, cut or replace with a pause",
     "Use the ideas from this unit as a checklist for any short talk",
     "Record your self-introduction again, compare it with your starting recording and set one specific goal"
   ],
   learn:[
    {h:"Why listen to yourself?", body:[
      {lead:"Most people never hear themselves the way others do. A recording is the closest thing to sitting in your own audience."},
      "Athletes watch videos of their games, and musicians record their practice. Speakers can do the same. A recording shows you things you can’t notice while you are busy talking: where you rushed, where the main point got lost, where your voice went flat.",
      "Many people find it uncomfortable at first. Remember from lesson 1 that your recorded voice really does sound different to you. Other people hear something closer to the recording, and they are used to it. The discomfort usually fades after a few listens.",
      {tip:"Listen with headphones if you can. You will hear more detail, and nobody else needs to hear it."}
    ]},
    {h:"Three listens", body:[
      "Don’t try to catch everything at once. Listen three times, each time for something different:",
      {ol:[
        "**As a listener.** Don’t judge. Afterwards, say in one sentence what the speaker wanted you to know or do. If you can’t, that is the first thing to fix.",
        "**With the rubric.** Go through the points one by one. Check off only what you can really hear, not what you meant to do.",
        "**For one strength and one change.** Name one thing that worked and keep it. Choose one change for the next take, just one."
      ]},
      {key:"Compare your takes with each other, not with famous speakers. The question is: is take two clearer than take one?"},
      "Be as kind to yourself as you would be to a friend, and just as specific. “That was terrible” helps nobody. “My main point came after 40 seconds; next time I’ll say it in the first sentence” is something you can act on."
    ]},
    {h:"Fillers: keep, cut or pause?", body:[
      "**Fillers** are sounds and words that fill a gap while you think: um, uh, like, you know, so, basically, kind of. Every fluent speaker uses some. In a 2002 study, the psychologists Herbert Clark and Jean Fox Tree argued that “uh” and “um” are real words with a job. They tell the listener that a delay is coming: usually a short one after “uh” and a longer one after “um”.",
      "So the goal is not zero fillers. It is **fewer, and in the right places**. Too many fillers can make listeners lose the thread or think you are unsure. A silent pause usually does the same job more calmly.",
      {table:[["Keep","Cut or replace with a pause"],["An occasional “um” while you search for a word","Fillers at the start of almost every sentence"],["“So,” to start a new part","“Like” or “you know” in the middle of key facts"],["“Well,” before a careful answer","A filler right before your main point, which weakens it"]]},
      {h:"Your turn 1"},
      "Read this transcript of the opening of a self-introduction. In your notes, (a) count the fillers, (b) mark the two that do the most damage, and (c) rewrite the opening with pauses (…) in their place.",
      {ex:"“Um, so, hi, I’m, like, Daniel, and, um, I basically work in, you know, logistics, kind of, um, at a warehouse? And, so, yeah, I joined the club because, um, I, like, want to get better at, um, speaking, basically.”", label:"Your turn 1: Daniel’s opening"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** (a) There are 14 fillers: um ×5, so ×2, like ×2, basically ×2, you know, kind of and yeah. If you also counted “and” or “hi”, that’s fine: the exact number matters less than the pattern.",
      "Also notice the rising tone on “at a warehouse?”. It isn’t a filler, but it makes a plain fact sound like a question, as if he weren’t sure.",
      "(b) The most damaging are the fillers inside the key facts: “I’m, like, Daniel” (his name) and “you know, logistics, kind of” (his job). Listeners may miss the very information they need.",
      "(c) A model: “Hi, I’m Daniel. … I work in logistics, at a warehouse. … I joined the club because I want to get better at speaking.”"
    ]},
    {h:"The unit as a checklist", body:[
      "Every lesson in this unit gives you one question to ask about a talk. Together they make a checklist you can use for any short speech, toast, update or introduction:",
      {table:[["Lesson","Question"],["1 Parts and noise","Will the main point survive noise? Did I repeat the key detail?"],["2 Shared meaning","Did I use exact words, and check?"],["3 Purpose","What should listeners know, feel or do?"],["4 Audience","Is it pitched for these listeners?"],["5 Channel","Does it suit the channel?"],["6 Register","Is the level of formality right?"],["7 Voice and words","Does my voice match my words?"],["8 Across cultures","Is it clear to listeners from many backgrounds?"],["9 Ethics","Is it honest, respectful and responsible?"]]},
      "You don’t need all nine every time. For a self-introduction, purpose, audience, register and voice usually matter most."
    ]},
    {h:"Your turn 2: review a model", body:[
      "Read this self-introduction from a new member of a community choir. In your notes, label the parts (opening, who she is, a detail to remember, her purpose, closing). Then use the checklist to find one strength and one change.",
      {ex:"“Hello, everyone. I’m Zainab, and I’m the newest alto, as of last Tuesday. By day I’m a pharmacist, so if you ever have a cough before a concert, I’m your person. I sang in a school choir for years, then stopped for almost a decade, and I’ve really missed it. I joined because I want to sing with other people again, and maybe, one day, be brave enough for a short solo. Thank you for the warm welcome. I’m looking forward to learning from you all.”", label:"Your turn 2: Zainab’s introduction"},
      "A model review is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2** (a model review):",
      {list:[
        "**Opening:** “Hello, everyone.” **Who she is:** “I’m Zainab… the newest alto… a pharmacist.”",
        "**A detail to remember:** “if you ever have a cough before a concert, I’m your person”, and the years away from singing.",
        "**Purpose:** “I want to sing with other people again… a short solo.”",
        "**Closing:** “Thank you for the warm welcome. I’m looking forward to learning from you all.”"
      ]},
      "**Strength:** It has a clear structure and a friendly, memorable detail that fits the audience. **One change:** She could pause and slow down just before her purpose (“I joined because…”), so the most important sentence stands out."
    ]},
    {h:"Your turn 3: your after recording", body:[
      "Now record the same task as in lesson 1: a self-introduction of **about two minutes**. This time, plan for one minute first. Write a purpose statement (“After I speak, the group will know… and…”), think about who is listening and choose your register. Don’t write a full script: a few words on a card is enough.",
      {lab:"speak", task:"a1u1-l1-s1-after", compare:"a1u1-l1-s1", t:"After recording: the same two-minute self-introduction", prompt:"Introduce yourself to a new group: a class, a team or a club. Say who you are and what you do. Share one thing you enjoy, with a detail people will remember. Say what you hope to get from the group, and end with a clear closing line. Speak clearly, for about two minutes. You can use made-up details if you prefer.", seconds:120, rubric:["I said who I am in the first few sentences","I gave at least one detail people could remember","I said what I hope to get from the group","I ended with a clear closing line, not a trailing “so… yeah”","On playback, I could understand every word"]},
      "This lab page also shows **Before and after**: your starting take from lesson 1 (the one you kept as best, or else the latest) next to your new take. Tap **▶ Play both, starting first** and use the three listens for each take. Then tap **Check yourself ↓** and check off the points you can hear in the new take. The comparison questions are at the start of the next part.",
      "The starting take only appears if you recorded it on this device, in this browser. If it isn’t there, compare your new take with your notes from lesson 1."
    ]},
    {h:"Check Your turn 3: comparing your takes", body:[
      "**Answer to Your turn 3.** There is no single right answer. Compare your two takes with these questions, and write a short note on each take:",
      {ol:["Could a listener say my main point in one sentence?","How many rubric points could I really hear?","How soon did my name and my purpose arrive?","Where did fillers do the most damage?","How did the ending sound?"]},
      "If your after-take is only a little better, that is real progress. Change in speaking comes from many small takes, not one big leap."
    ]},
    {h:"Daniel’s after-take: who he is", body:[
      "Here is a model after-take by Daniel, whose opening you edited in Your turn 1. Compare it with his starting opening: “Um, so, hi, I’m, like, Daniel…”",
      {ex:"“Hi, everyone. I’m Daniel. I work in logistics, at a warehouse near the port. That means I spend my days making sure things arrive where they should, on time. Some days it’s furniture, some days it’s bananas. Last week it was two thousand rubber ducks for a charity race, which I think is my favorite delivery so far.\n\nI’ve been there for six years. I started by loading trucks, and now I plan the routes for a team of twenty drivers and packers. I like the job because every day is a small puzzle, and when the puzzle works, people get what they need.”", label:"Model after-take, part 1"}
    ]},
    {h:"Daniel’s after-take: what he enjoys and why he joined", body:[
      {ex:"“Outside work, I cook a lot. My family comes from two different countries, so our kitchen is a mix: rice and beans one night, dumplings the next. Last month I made bread for the first time, and it was… mostly edible. I’m going to try again this weekend.\n\nSo why am I here? At work I often have to explain changes to my team: a new route, a new safety rule, a late delivery. I know what I want to say, but when twenty people are looking at me, I rush, and the main point gets lost. When I explain things well, the whole day goes better for everyone. I joined this club because I want to explain things more clearly and calmly, and maybe one day give a short talk without notes.\n\nI hope to learn from all of you, and to get lots of practice. Thanks for having me. I’m really glad to be here.”", label:"Model after-take, part 2"},
      "Said at a calm pace, with short pauses between the parts, Daniel’s after-take lasts about two minutes. Notice where his name, his job and his purpose arrive, and how the ending sounds."
    ]},
    {h:"One goal, and what comes next", body:[
      "End this unit with **one specific goal**: something you can hear on a recording. Compare:",
      {table:[["Too vague","Specific"],["“Be more confident.”","“Say my main point in the first two sentences.”"],["“Speak better.”","“Pause instead of saying ‘um’ before key facts.”"],["“Stop being boring.”","“Stress two key words in each part.”"]]},
      "Write your goal in your notes. Each unit in this track has a starting and an after recording, so you can test your goal again and again. Unit 14 brings all your recordings together in a speaking portfolio.",
      "Next, Unit 2 turns to the other half of every conversation: listening."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Listening for every mistake at once","Listen three times, each time with one focus."],["Trying to remove every filler","Cut the ones in key facts. Keep a few natural ones. Use pauses."],["Comparing yourself with famous speakers","Compare take two with take one."],["Choosing five goals","Choose one, so you can hear whether it changed."]]}
    ]},
    {h:"Key words", body:[
      {terms:["speaking-baseline","speaking-rubric"]}
    ]}
   ],
   try:[
    {id:"a1u1-l10-x1", after:1, type:"order", q:"Put the three listens in the order the lesson recommends.", items:[
      {t:"Listen as a listener and say the main point in one sentence", why:"First, check the big picture without judging details."},
      {t:"Go through the rubric and check off only what you can really hear", why:"Second, check specific points against the checklist."},
      {t:"Name one strength to keep and one change for the next take", why:"Last, turn what you heard into one action."}]},
    {id:"a1u1-l10-x2", after:1, type:"mcq", q:"Which self-review note is most useful for the next take?", options:[
      {t:"“My main point came after 40 seconds. Next time I’ll say it in the first sentence.”", ok:true, why:"It is specific, kind and tells you exactly what to change."},
      {t:"“That was terrible.”", why:"It’s harsh and gives you nothing to act on."},
      {t:"“I need to sound like a TED speaker.”", why:"Compare your takes with each other, not with famous speakers."},
      {t:"“Everything needs fixing.”", why:"It is too broad. Choose one change you can hear."}]},
    {id:"a1u1-l10-x3", after:2, type:"mcq", q:"What did Clark and Fox Tree (2002) argue about “uh” and “um”?", options:[
      {t:"They are words that signal a coming delay", ok:true, why:"They argued that speakers use “uh” and “um” to tell listeners that a short or longer pause is coming."},
      {t:"They are always a sign that the speaker is nervous", why:"Fluent, calm speakers use them too. They signal a delay."},
      {t:"They should be removed completely", why:"The lesson’s goal is fewer fillers in the right places, not zero."},
      {t:"They only appear in non-native speech", why:"All speakers use fillers."}]},
    {id:"a1u1-l10-x4", after:3, type:"spot", q:"Tap the fillers that do the most damage: the ones inside key facts. Leave the harmless ones.", ask:"does the most damage", parts:[{t:"“So,",flag:false,why:"Starting a new part with “so” is normal and harmless."}," the meeting is on ",{t:"like, Thursday",flag:true,why:"A filler inside the key fact (the day) makes it easy to miss or doubt."}," at ",{t:"um, room, kind of, 14",flag:true,why:"Fillers inside the room number blur the most important detail."},". ",{t:"Well,",flag:false,why:"This is a light, natural opener before the next sentence."}," bring your laptop.”"]},
    {id:"a1u1-l10-x5", after:4, type:"match", q:"Match each checklist question to the lesson it comes from.", pairs:[
      ["What should listeners know, feel or do?","Purpose","Lesson 3 covers four purposes: inform, persuade, connect and entertain."],
      ["Is it pitched for these listeners?","Audience","Lesson 4 asks who they are, what they know and how they feel."],
      ["Is the level of formality right?","Register","Lesson 6 covers the scale from casual to formal."],
      ["Does my voice match my words?","Voice and words","Lesson 7 shows how to avoid mixed messages."],
      ["Is it honest, respectful and responsible?","Ethics","Lesson 9 covers honesty, respect and responsibility."]]},
    {id:"a1u1-l10-x6", after:6, type:"mcq", q:"In Zainab’s introduction, which line gives listeners a detail to remember?", options:[
      {t:"“If you ever have a cough before a concert, I’m your person.”", ok:true, why:"It is a specific, friendly detail that fits a choir audience and is easy to remember."},
      {t:"“Hello, everyone.”", why:"This is the opening, not a memorable detail."},
      {t:"“Thank you for the warm welcome.”", why:"This is part of the closing."},
      {t:"“I’m looking forward to learning from you all.”", why:"This is a polite closing line."}]},
    {id:"a1u1-l10-x7", after:11, type:"sort", q:"Sort these goals: specific enough to hear on a recording, or too vague?", buckets:["Specific","Too vague"], items:[
      {t:"“Say my main point in the first two sentences.”", b:0, why:"You can check this by listening."},
      {t:"“Be more confident.”", b:1, why:"It is too broad. What would you hear?"},
      {t:"“Pause instead of saying ‘um’ before numbers.”", b:0, why:"It is clear and easy to hear."},
      {t:"“Speak better.”", b:1, why:"That is not specific enough to act on."},
      {t:"“End with a clear closing line, not ‘so… yeah’.”", b:0, why:"You can hear whether it happened."}]},
    {id:"a1u1-l10-x8", after:8, type:"mcq", q:"Your after-take is only a little better than your starting take. What does the lesson say?", options:[
      {t:"That is real progress: speaking improves through many small takes", ok:true, why:"Small, steady gains are how speaking skills grow."},
      {t:"The course isn’t working for you", why:"A small gain after one unit is normal and real."},
      {t:"You should stop recording, because recording makes you more nervous", why:"Recording is the best way to see change over time."},
      {t:"You should compare yourself with a professional instead", why:"Compare your own takes; that shows your progress."}]}
   ],
   apply:{intro:"Use the three listens on one real moment of speaking this week. You can come back later to finish your notes. Only record yourself, and only where it is allowed.", tasks:[
     {t:"Record one real moment", how:[
       "Choose a short real piece of speaking: a voice message before you send it, a practice of a toast, a short update you will give.",
       "Record it in the Speaking Lab or with your phone’s voice recorder.",
       "Use the three listens. Then record it once more with your one change."],
      write:"What I recorded… · Main point in one sentence… · Strength to keep… · One change… · Did take two improve?"},
     {t:"Your goal for the next unit", how:[
       "Write one specific goal you can hear on a recording.",
       "Check it again at the end of Unit 2."],
      write:"My goal…"},
     {t:"Reflect", how:[
       "Did I listen kindly and specifically?",
       "Did I choose only one change?",
       "Did take two show it?"]}],
    proof:"Two takes of one real piece of speaking, notes from the three listens, and one specific goal."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”", note:"Optional. Practical advice on voice and delivery that helps when you review recordings."},
         {book:"eps", where:"Chapter 1 “The Basics of Public Speaking”, section “Getting Started in Public Speaking”", note:"Optional. Short tips for building speaking skills over time."}]
  }
  ],
  checkpoint:["a1u1-q02","a1u1-q05","a1u1-q10","a1u1-q16","a1u1-q22","a1u1-q29","a1u1-q33","a1u1-q40","a1u1-q46","a1u1-q50","a1u1-q52","a1u1-q58"],
  cpBank:[
   {id:"a1u1-cp01", lesson:"a1u1-l1", level:2, q:"During a video call, Selin’s connection keeps freezing, and her colleague is worried about a sick parent. Which two kinds of noise affect the call?", options:[
     {t:"Physical and psychological", ok:true, why:"The frozen connection is physical noise; the worry is psychological noise."},
     {t:"Semantic and physiological, because of the frozen screen", why:"Nothing suggests unknown words or a problem in the body."},
     {t:"Only physical", why:"The colleague’s worry is noise too."},
     {t:"Only psychological", why:"The frozen connection is physical noise."}]},
   {id:"a1u1-cp02", lesson:"a1u1-l1", level:1, q:"What is feedback in communication?", options:[
     {t:"The receiver’s response, which shows what arrived", ok:true, why:"Feedback lets the sender see whether the message came through as meant."},
     {t:"Criticism of someone’s work, given by a manager or a teacher", why:"That is another meaning of the word. Here it means any response."},
     {t:"The noise on a phone line", why:"That is physical noise."},
     {t:"The setting of a conversation", why:"That is context."}]},
   {id:"a1u1-cp03", lesson:"a1u1-l2", level:2, q:"A team lead says, “Keep the report short.” One person writes one page; another writes five. What does the transactional model say about this?", options:[
     {t:"Each built a meaning for “short” from experience", ok:true, why:"Meaning isn’t delivered complete; listeners build it, so vague words need checking."},
     {t:"One of them wasn’t listening carefully to the team lead", why:"Both may have listened carefully and still built different meanings."},
     {t:"The channel was wrong", why:"The issue is a vague word, not the channel."},
     {t:"Nothing went wrong: both are short", why:"The team lead probably had one length in mind."}]},
   {id:"a1u1-cp04", lesson:"a1u1-l3", level:2, q:"Which is the best specific purpose for a two-minute talk at a neighborhood meeting about a new bike lane?", options:[
     {t:"“After I speak, my neighbors will know where the new lane runs and when work starts.”", ok:true, why:"It names what these listeners will know, and it is reachable in two minutes."},
     {t:"“To talk about bikes.”", why:"This is a topic, not a purpose."},
     {t:"“To show that I know a lot about city planning.”", why:"This is about the speaker, not the listeners."},
     {t:"“After I speak, my neighbors will understand all of transport policy.”", why:"It is far too big for two minutes."}]},
   {id:"a1u1-cp05", lesson:"a1u1-l4", level:3, q:"Nadia must explain a new safety rule to experienced factory workers who are annoyed about frequent rule changes. What should she do first?", options:[
     {t:"Recognize the frustration, then explain why this rule matters", ok:true, why:"Their feelings and knowledge both shape the order and tone."},
     {t:"Explain basic safety from the start, step by step, so nobody misses anything", why:"Experienced workers already know the basics; this may insult them."},
     {t:"Avoid mentioning that it is a new rule", why:"Hiding the change is misleading."},
     {t:"Speak quickly to get it over with", why:"Rushing ignores how the audience feels."}]},
   {id:"a1u1-cp06", lesson:"a1u1-l5", level:2, q:"Which message is best suited to a lean channel like a text?", options:[
     {t:"“The meeting is in Room 5 today, not Room 3.”", ok:true, why:"It is simple, routine and clear, so a lean channel is enough."},
     {t:"Telling a friend you can’t attend her wedding", why:"Emotional news needs a richer channel."},
     {t:"Resolving a disagreement with a colleague", why:"It is complex and emotional, so a richer channel is better."},
     {t:"Explaining a complicated change to everyone’s work hours", why:"Complex news needs questions and discussion."}]},
   {id:"a1u1-cp07", lesson:"a1u1-l6", level:2, q:"Which reply to a customer’s complaint uses a fitting register?", options:[
     {t:"“I’m sorry about the delay. Your order will arrive on Thursday, and I’ve refunded the delivery fee.”", ok:true, why:"It is polite, clear and professional without being stiff."},
     {t:"“Yeah, sorry, stuff happens, it’ll turn up.”", why:"It is too casual and vague for a customer."},
     {t:"“We hereby acknowledge receipt of your grievance and shall endeavor to remedy it.”", why:"It is so formal that it sounds cold and distant."},
     {t:"“Not our fault, talk to the courier.”", why:"It is rude, and it avoids responsibility."}]},
   {id:"a1u1-cp08", lesson:"a1u1-l7", level:2, q:"A presenter says, “I’m thrilled to share these results,” in a flat, slow voice while looking at the floor. What will many listeners believe?", options:[
     {t:"That he isn’t thrilled: people often trust the voice", ok:true, why:"This is a mixed message; the voice and body usually win."},
     {t:"That he is thrilled, because the words say so clearly", why:"In a clash, many listeners trust voice and body more."},
     {t:"That the results are false", why:"His voice suggests a feeling, not that the results are wrong."},
     {t:"Nothing: voice carries no meaning", why:"Voice carries a lot about feelings."}]},
   {id:"a1u1-cp09", lesson:"a1u1-l8", level:3, q:"Felix gives a clear, correct plan to a new international team but criticizes a colleague’s idea bluntly in front of everyone. The plan is adopted, but the team is tense. What does this show?", options:[
     {t:"He was effective but not appropriate", ok:true, why:"He reached the goal, but the way he did it damaged the relationship."},
     {t:"He was appropriate but not effective", why:"The plan was adopted, so he was effective."},
     {t:"He was fully competent", why:"Competence needs appropriateness too."},
     {t:"The team was too sensitive about honest feedback", why:"What counts as appropriate depends on the group; he didn’t adapt."}]},
   {id:"a1u1-cp10", lesson:"a1u1-l9", level:2, q:"Which version credits a colleague’s idea out loud?", options:[
     {t:"“Amina suggested this in our last meeting, and I think we should try it.”", ok:true, why:"It names who had the idea and when."},
     {t:"“I’ve been thinking we should try this.”", why:"It presents the idea as the speaker’s own."},
     {t:"“Someone mentioned this once.”", why:"It is too vague to give real credit."},
     {t:"“This is my new idea.”", why:"It takes credit for someone else’s idea."}]},
   {id:"a1u1-cp11", lesson:"a1u1-l9", level:3, q:"A speaker says, “This supplement cures colds.” The source says it “may slightly shorten colds in some people.” What has the speaker done?", options:[
     {t:"Made the source sound far more certain than it is", ok:true, why:"Honest speakers keep the source’s level of certainty."},
     {t:"Cited the source correctly and fairly for the audience", why:"The claim is much stronger than the source."},
     {t:"Used too formal a register", why:"The issue is honesty, not formality."},
     {t:"Shared private information", why:"Nothing private is involved."}]},
   {id:"a1u1-cp12", lesson:"a1u1-l10", level:2, q:"On playback, you notice you said “um” five times, and twice it was in the middle of a phone number. Which one change is most useful?", options:[
     {t:"Pause instead of “um” in numbers and key facts", ok:true, why:"Fillers inside key facts do the most damage; fixing that helps most."},
     {t:"Remove every “um” from all your speech, starting today", why:"Zero fillers isn’t the goal, and it’s hard to do at once."},
     {t:"Speak faster so the “ums” are shorter", why:"Speed makes numbers harder to catch."},
     {t:"Stop giving phone numbers aloud", why:"Avoiding the task doesn’t build the skill."}]}
  ],
  codex:[
   {id:"communication-models", title:"Models of communication", aka:["sender and receiver","linear model","transactional model","noise in communication","Shannon and Weaver","Barnlund"], tags:["communication","speaking"],
    summary:"Three ways of picturing communication (linear, interactive and transactional) and the parts they name: sender, message, channel, receiver, context, noise and feedback.",
    levels:{
     starter:[
      "When you speak to someone, a lot happens at once. Communication scholars name the parts so it is easier to see where a message breaks.",
      {list:["**Sender:** the person with something to say.","**Message:** the words and how they are said.","**Channel:** how it travels, for example in person, by phone, on video or in a voice message.","**Receiver:** the person who takes it in and makes sense of it.","**Context:** the place, time, relationship and what happened before.","**Noise:** anything that gets in the way.","**Feedback:** the receiver’s response."]},
      "Noise isn’t only sound. Tiredness, worry and unknown words are noise too.",
      {key:"A message is only clear when it is clear to the listener. Plan for noise and check with feedback."}
     ],
     builder:[
      "**The linear model.** In 1948 Claude Shannon, a mathematician at Bell Labs, described how a signal travels from a source through a channel to a destination, and how noise can damage it. A 1949 book with Warren Weaver brought the idea to a wide audience. Later researchers applied it to human talk. It is good for spotting where a message can fail. It is weak at explaining how people build meaning together.",
      "**The interactive model**, linked with Wilbur Schramm, adds feedback and each person’s field of experience: meaning travels best where those experiences overlap.",
      "**The transactional model**, linked with Dean Barnlund (1970), treats both people as communicators who send and receive at the same time. A listener’s face and small sounds change what the speaker says next.",
      {table:[["Kind of noise","Example"],["Physical","Traffic, a weak signal"],["Physiological","Hunger, a headache, a hearing problem"],["Psychological","Worry, a fixed opinion"],["Semantic","Jargon, an unknown abbreviation"]]}
     ],
     pro:[
      "Each model is a simplification, useful for a different question. Shannon’s model was about engineering, and it measured information without reference to meaning. Its value for speakers is practical. Putting the main point early, repeating key details and checking with feedback all make a message harder to break.",
      "The transactional view explains why a perfectly worded message can still fail. Listeners build meaning from the words plus their experience, and **metaperception** (what each person thinks the other thinks of them) shapes what they dare to ask. Vague words such as “soon” or “a few” are common failure points. A specific “tell me back” check works better than “Any questions?”, which many listeners answer with silence.",
      "Communication textbooks also stress that models leave things out: power, culture and history shape every exchange. Use a model to diagnose a problem, then look at the people involved."
     ]
    },
    related:["purpose-and-audience","channels-and-register"],
    read:[{book:"commprac", where:"Chapter 1 “What is Communication?”"},{book:"eps", where:"Chapter 1 “The Basics of Public Speaking”, section “Understanding the Process of Public Speaking”"}],
    sources:[{t:"Models of Communication (Principles of Public Speaking, SUNY/Lumen Learning)", url:"https://courses.lumenlearning.com/suny-publicspeakingprinciples/?p=354"},{t:"Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}],
    checked:"2026-12"},
   {id:"purpose-and-audience", title:"Purpose and audience", aka:["general purpose","specific purpose","purpose statement","audience analysis","inform persuade entertain"], tags:["communication","speaking","planning"],
    summary:"Deciding what you want listeners to know, feel or do, and shaping the message for the people who will hear it.",
    levels:{
     starter:[
      "Before an important conversation or talk, answer two questions: **Why am I speaking?** and **Who is listening?**",
      "Most speech has one of four general purposes: to **inform**, to **persuade**, to **connect** (build the relationship) or to **entertain**. A specific purpose says exactly what you want: “After I speak, my neighbors will know which three items go in the green bin.”",
      "Then think about your listeners: who they are, what they already know, how they feel about the topic and the situation. Keep the facts the same for every audience; change the words, examples, order and length.",
      {key:"Your purpose is what listeners will know, feel or do. Knowing your audience shows you how to get there."}
     ],
     builder:[
      "A strong specific purpose is about the **listeners**, has **one main outcome** and is **reachable** in the time you have. “To show what I know” is about the speaker. “To talk about recycling” is a topic.",
      "Purposes often mix: a welcome speech informs and connects. Choose the one that leads. A hidden purpose, such as a request disguised as an “update”, damages trust.",
      {table:[["Audience question","What it changes"],["Who are they?","Examples, level of formality"],["What do they know?","Words, how much background"],["How do they feel?","Order, tone, what you say first"],["What is the situation?","Length, channel, pace"]]},
      "Audience analysis continues while you speak: puzzled faces call for an example, and nods mean you can move on."
     ],
     pro:[
      "Public speaking textbooks traditionally list three general purposes: to inform, persuade and entertain. Ceremonial speaking (toasts, tributes) is often treated as a separate kind. Adding **connect** makes room for the large share of everyday talk whose main work is relational.",
      "Group information (age, job, language background) can help preparation, but it is a probability, not a description of a person. Use it to make small, checkable adjustments, such as avoiding idioms or showing each step, and stay ready to be wrong. Claims about what a whole group can do or feel are stereotypes, which are often false and sometimes insulting.",
      "A good practical test of a purpose statement: after the talk, could you find out whether you reached it? If not, make it more specific."
     ]
    },
    related:["communication-models","channels-and-register","presentation-planning"],
    read:[{book:"commprac", where:"Chapter 5 “Audiences”"},{book:"eps", where:"Chapter 2 “Audience Analysis and Listening” and Chapter 4 “Developing Topics for Your Speech”"}],
    sources:[{t:"Exploring Public Speaking (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}],
    checked:"2026-12"},
   {id:"channels-and-register", title:"Channels and register", aka:["media richness","synchronous and asynchronous","formal and informal speech","code-switching","voice messages"], tags:["communication","speaking"],
    summary:"Choosing how a message travels (face to face, phone, video, voice message, stage) and how formal to make it.",
    levels:{
     starter:[
      "The **channel** is how a message travels. Rich channels, such as talking face to face, carry voice, face and quick replies. Lean channels, such as a text, carry only words, and replies come later.",
      "The harder or more emotional the message, the richer the channel should be. Bad news is kinder in person or by phone than by text.",
      "**Register** is how formal you are. “Hang on a sec” and “Could you wait a moment, please?” are both good English for different situations. Being too formal can be a mistake too.",
      {key:"Use a rich channel for a hard message, and choose a register that fits the person and the place."}
     ],
     builder:[
      "Richard Daft and Robert Lengel’s **media richness** theory (1980s) proposed that complex or unclear situations need richer channels and routine messages work on lean ones. Later studies found that habit, colleagues’ choices and familiarity also shape what people use, but the basic idea is a useful check.",
      {table:[["Channel","Habits that help"],["Phone","Say your name and reason first. Pause more. Repeat numbers."],["Video","Look at the camera for key points. Use names to give turns."],["Voice message","Use who, why, detail, action, repeat. Keep it under a minute."],["Stage","Speak more slowly, pause more and use clear signposts."]]},
      "Register changes with the **relationship**, **setting**, **topic** and **channel**. In a new place, listen first and start slightly formal."
     ],
     pro:[
      "In *The Five Clocks* (1962) the linguist Martin Joos described five styles of English, from frozen and formal through consultative and casual to intimate. The labels are still used in teaching. The more useful point is that register is a continuum with several features moving together: vocabulary, contractions, directness, address terms and voice.",
      "**Code-switching** (moving between languages or varieties) is a normal skill. Studies since the 1970s, such as Shana Poplack’s 1980 work with Spanish–English speakers in New York, found that fluent bilinguals switch in regular, rule-governed ways. Pressure to switch in order to be accepted at work is a different matter, and many people find it tiring.",
      "Often the best choice is two channels: a call to discuss, then a short written summary for the record."
     ]
    },
    related:["communication-models","purpose-and-audience","formal-informal-choices"],
    read:[{book:"commprac", where:"Chapter 10 “Language” and Chapter 18 “Media Part I - How to Think About Communication Technology”"},{book:"eps", where:"Appendix C “Public Speaking Online”"}],
    sources:[{t:"Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"},{t:"Exploring Public Speaking (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}],
    checked:"2026-12"},
   {id:"verbal-and-nonverbal", title:"Words, voice and body", aka:["nonverbal communication","paralanguage","mixed messages","7-38-55 rule","Mehrabian myth","body language"], tags:["communication","speaking","nonverbal"],
    summary:"How words, voice and body work together, what the 7–38–55 figures really measured, and what to do when the layers clash.",
    levels:{
     starter:[
      "A spoken message has three layers: the **words**, the **voice** (pitch, speed, volume, pauses, called paralanguage) and the **body** (face, eyes, gestures, posture).",
      "You may have heard that “only 7% of communication is words”. That isn’t true. The figures come from two small 1967 experiments about how people judge feelings from single words and faces. Words carry most of the information. Voice and body carry a lot about feelings.",
      "When the layers clash, such as “I’m fine” in a shaking voice, listeners often believe the voice and body.",
      {key:"Make your voice match your words. If it can’t, say why."}
     ],
     builder:[
      "Albert Mehrabian later combined his results into a formula for **liking**. On his own website he writes that unless a person is talking about their feelings or attitudes, the equations “are not applicable”. The textbook *Communication in Practice* also warns against using the numbers beyond their original purpose.",
      {table:[["Function","Example"],["Repeating","“Two, please,” holding up two fingers"],["Complementing","A soft voice for an apology"],["Accenting","Stressing the key word"],["Substituting","A wave instead of “bye”"],["Regulating","A raised hand to take a turn"],["Contradicting","“I’m not angry!” shouted"]]},
      "Gestures mean different things in different places. When you are unsure, use words too."
     ],
     pro:[
      "Signals are clues, not proof. In a 2006 review of 206 research reports, Charles Bond and Bella DePaulo found that people judged truths and lies correctly about 54% of the time, where guessing gives 50%. Avoiding eye contact, crossed arms or a frown can each have many causes, from culture to a cold room.",
      "For speakers, the practical rules are: align the voice with the words (warm words in a warm voice), stress key words on purpose, and when tiredness or nerves flatten the voice, name the gap honestly. Listeners can often hear a smile in a voice, so smiling while speaking a welcome helps even on the phone.",
      "Voice is trained in Unit 3 of the Articulation track, and face, gesture and space in Unit 5."
     ]
    },
    related:["communication-models","intonation-english"],
    read:[{book:"commprac", where:"Chapter 12 “Nonverbal Communication”"}],
    sources:[{t:"Communication in Practice, “The Power of Nonverbal Communication (good and bad)”", url:"https://open.lib.umn.edu/commpractice/chapter/h1-the-power-of-nonverbal-communication-good-and-bad/"},{t:"Bond & DePaulo (2006), Accuracy of deception judgments (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/16859438/"}],
    checked:"2026-12"},
   {id:"communication-competence-cultures", title:"Communication competence across cultures", aka:["intercultural communication","high-context and low-context","direct and indirect styles","plain international English","communication competence"], tags:["communication","culture","speaking"],
    summary:"What it means to communicate effectively and appropriately when backgrounds differ, and how to use cultural patterns without stereotypes.",
    levels:{
     starter:[
      "Good communication is **effective** (you reach your goal) and **appropriate** (it fits the relationship and setting). What is appropriate changes between families, workplaces and countries.",
      "Styles differ: some people say things directly, others suggest them; some fill silences, others value them. These are tendencies, and people differ inside every culture.",
      "In international English, use plain words instead of idioms, put one idea in each sentence, slow down a little, and check understanding.",
      {key:"Treat a cultural pattern as a question to check, not a label for a person."}
     ],
     builder:[
      "Brian Spitzberg describes competence as interacting well with others, which includes being effective and appropriate. In 1984 Spitzberg and William Cupach described three parts: **motivation**, **knowledge** and **skill**. A failure in any one can derail a conversation.",
      "In 1976 the anthropologist Edward T. Hall described more **high-context** styles (meaning carried by the situation and relationship) and more **low-context** styles (meaning carried by explicit words). The idea is widely taught. Peter Cardon’s 2008 review of 224 articles found little solid evidence for the model, including for ranking whole countries this way.",
      "Some practical habits help: say numbers twice, avoid sarcasm and jokes that depend on word play, paraphrase agreements, and offer more than one way to raise concerns."
     ],
     pro:[
      "Even one language can hide different meanings. In US meetings, to “table” a topic usually means to postpone it; in British meetings it usually means to bring it forward for discussion.",
      "Accents are normal; every speaker has one. Research on intelligibility shows that a strong accent and easy understanding can go together. Clarity depends more on pace, structure, key sounds and checking than on sounding like any one group. Listeners share the work: understanding unfamiliar accents improves with practice.",
      "The accommodation research summarized in the World Englishes track describes how speakers adjust toward each other to make talk easier, and how over-adjusting can sound patronizing."
     ]
    },
    related:["we-accommodation-theory","verbal-and-nonverbal","pronunciation-intelligibility"],
    read:[{book:"commprac", where:"Chapter 15 “Intercultural Communication”"},{book:"eps", where:"Appendix A “Cultural Diversity in Public Speaking”"}],
    sources:[{t:"Communication competence (University of Kentucky communication theory notes)", url:"https://www.uky.edu/~drlane/capstone/commcomp.htm"},{t:"Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}],
    checked:"2026-12"},
   {id:"ethical-communication", title:"Ethical communication", aka:["communication ethics","NCA Credo","honesty in speech","oral citation","misleading speech"], tags:["communication","ethics","speaking"],
    summary:"Speaking with honesty, respect and responsibility: the whole picture accurate, every person treated with dignity, and sources and consequences owned.",
    levels:{
     starter:[
      "Ethical speaking asks three questions:",
      {list:["**Honesty:** will my listener end up with an accurate picture?","**Respect:** am I treating everyone, present or not, with dignity?","**Responsibility:** will I credit others and stand behind what I say?"]},
      "True sentences can still mislead if they leave out the key fact. Say what you don’t know, criticize ideas rather than people, and credit ideas and numbers out loud.",
      {key:"If your listener later learned everything, would they feel misled?"}
     ],
     builder:[
      "The US National Communication Association adopted a **Credo for Ethical Communication** in 1999. It was reaffirmed in 2011 and, with edits, in 2017 and 2024. Its principles include truthfulness, accuracy, honesty and reason; respect for other communicators; a supportive climate; condemning communication that degrades people; and accepting responsibility for the consequences of our communication.",
      {table:[["Way to mislead","Example"],["Leaving out the key fact","“Sales rose in March” (but fell for the quarter)"],["Cherry-picking","One happy customer out of twenty"],["Vague numbers","“Most people agree”"],["False certainty","“This will definitely work”"]]}
     ],
     pro:[
      "An **oral citation** names the source so listeners can judge it: who, what kind of source and when. “According to the city transport department’s 2025 report…” is stronger than “Studies show…”. Keep the source’s level of certainty: “can lower the risk” is not “prevents”.",
      "Responsibility also covers privacy. Other people’s health, money and family details are theirs to share, even in a friendly story.",
      "Ethics doesn’t mean avoiding disagreement. You can disagree firmly and still describe behavior, not character, and speak about absent people as if they could hear you."
     ]
    },
    related:["plagiarism","purpose-and-audience"],
    read:[{book:"commprac", where:"Chapter 3 “Ethics”"},{book:"eps", where:"Chapter 3 “Ethics in Public Speaking”"}],
    sources:[{t:"NCA Credo for Ethical Communication (revised 2024)", url:"https://natcom.org/sites/default/files/Credo%20for%20Ethical%20Communication%20Revised%20Clean%202024.pdf"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"comm-sender", term:"Sender", def:"The person who starts a message because they have something to say. In a conversation, both people take this role, often at the same time.", codex:"communication-models"},
   {id:"comm-message", term:"Message", def:"What is communicated: the words, and also the tone of voice and body signals that go with them.", codex:"communication-models"},
   {id:"comm-receiver", term:"Receiver", def:"The person who takes in a message and builds a meaning from it, using their own experience.", codex:"communication-models"},
   {id:"comm-channel", term:"Channel", def:"The way a message travels: face to face, phone, video, voice message, text or a talk to a group.", codex:"channels-and-register"},
   {id:"comm-noise", term:"Noise", def:"Anything that stops a message from arriving as the sender meant it: sounds, tiredness, worry or words the listener doesn’t share.", codex:"communication-models"},
   {id:"comm-context", term:"Context", def:"The setting of a message: the place, the time, the relationship between the people and what happened before.", codex:"communication-models"},
   {id:"comm-feedback", term:"Feedback", def:"The receiver’s response, in words, sounds or body signals, which shows the sender what arrived.", codex:"communication-models"},
   {id:"linear-model", term:"Linear model", def:"A picture of communication as one-way: a sender sends a message through a channel, with noise, to a receiver. It is based on Shannon and Weaver’s work from 1948–1949.", codex:"communication-models"},
   {id:"transactional-model", term:"Transactional model", def:"A picture of communication in which both people send and receive at the same time and shape each other’s meaning. It is linked with Dean Barnlund (1970).", codex:"communication-models"},
   {id:"shared-meaning", term:"Shared meaning", def:"When the people in a conversation take away the same understanding. Vague words and unspoken assumptions often break it; checking helps build it.", codex:"communication-models"},
   {id:"comm-perception", term:"Perception", def:"How a person notices and makes sense of what they see and hear. Two people at the same event can perceive it differently.", codex:"communication-models"},
   {id:"metaperception", term:"Metaperception", def:"Your idea of how another person sees you. It can shape what you say and what you dare to ask, whether or not it is accurate.", codex:"communication-models"},
   {id:"general-purpose", term:"General purpose", def:"The broad aim of a message or talk: to inform, to persuade, to connect or to entertain.", codex:"purpose-and-audience"},
   {id:"specific-purpose", term:"Specific purpose", def:"Exactly what you want this audience to know, feel or do after you speak, for example: “After I speak, my neighbors will know which items go in the green bin.”", codex:"purpose-and-audience"},
   {id:"audience-analysis", term:"Audience analysis", def:"Thinking about your listeners (who they are, what they know, how they feel, the situation) before and while you speak, so the message fits them.", codex:"purpose-and-audience"},
   {id:"media-richness", term:"Media richness", def:"How many cues a channel carries (voice, face, gesture) and how fast feedback comes. Face to face is rich, and a text is lean. The idea comes from Daft and Lengel’s theory of the 1980s.", codex:"channels-and-register"},
   {id:"speech-register", term:"Register", def:"The level and style of language chosen for a situation, from casual to formal. It changes with the relationship, setting, topic and channel.", codex:"channels-and-register"},
   {id:"nonverbal-communication", term:"Nonverbal communication", def:"Everything in a message except the words: voice, face, eyes, gestures, posture, distance, touch and timing.", codex:"verbal-and-nonverbal"},
   {id:"paralanguage", term:"Paralanguage", def:"How words sound, apart from the words themselves: pitch, speed, volume, pauses, sighs and laughter.", codex:"verbal-and-nonverbal"},
   {id:"mixed-message", term:"Mixed message", def:"A message in which the words say one thing and the voice or body says another. Listeners often trust the voice and body.", codex:"verbal-and-nonverbal"},
   {id:"communication-competence", term:"Communication competence", def:"Communicating in a way that is both effective (you reach your goal) and appropriate (it fits the relationship and setting).", codex:"communication-competence-cultures"},
   {id:"high-context-communication", term:"High-context communication", def:"A style in which much of the meaning is carried by the situation, the relationship and what is left unsaid. The idea comes from Edward T. Hall (1976). It describes a tendency, not a rule for a whole country.", codex:"communication-competence-cultures"},
   {id:"low-context-communication", term:"Low-context communication", def:"A style in which more of the meaning is carried by the explicit words. The idea comes from Edward T. Hall (1976). It describes a tendency, not a rule for a whole country.", codex:"communication-competence-cultures"},
   {id:"communication-ethics", term:"Communication ethics", def:"What is right and wrong in how we speak to and about others: honesty, respect and responsibility for what we say.", codex:"ethical-communication"},
   {id:"speaking-baseline", term:"Starting recording", def:"A short recording of how you speak before a unit begins. You record the same task at the end and compare the two takes."},
   {id:"speaking-rubric", term:"Rubric", def:"A short checklist of points to listen for in a recording. Check off only what you can really hear."}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"a1u1-q01", lesson:"a1u1-l1", level:1, q:"In communication, what is the “channel”?", options:[
     {t:"The way a message travels, such as a phone call or a talk in person", ok:true, why:"The channel is the route: face to face, phone, video, voice message and so on."},
     {t:"The person who starts the message", why:"That is the sender."},
     {t:"The setting of a message: the place, the time and the relationship between the people", why:"That is the context."},
     {t:"Anything that gets in the way", why:"That is noise."}]},
   {id:"a1u1-q02", lesson:"a1u1-l1", level:2, q:"A trainer uses the word “onboarding” with new volunteers who have never heard it. What kind of noise is this?", options:[
     {t:"Semantic", ok:true, why:"A word the listeners don’t share is semantic noise."},
     {t:"Physical", why:"Physical noise is in the setting, such as sound or a bad line."},
     {t:"Physiological", why:"Physiological noise is in the body, such as tiredness or a headache."},
     {t:"Psychological", why:"Psychological noise is in the mind, such as worry or a strong opinion."}]},
   {id:"a1u1-q03", lesson:"a1u1-l1", level:2, q:"Yusuf gives directions on a windy street corner. Which change best reduces the effect of noise?", options:[
     {t:"Say the street name early, repeat it, and ask the listener to say it back", ok:true, why:"Putting the main point early, repeating the key detail and checking with feedback are three habits that make a message harder to break."},
     {t:"Speak faster so the wind doesn’t interrupt", why:"Faster speech is harder to catch in noise."},
     {t:"Add more detail about the history of the street", why:"Extra detail gives noise more to hide the key point in."},
     {t:"Say the street name once, at the very end, so it is the last thing they hear", why:"In noise, the key detail should come early and be repeated."}]},
   {id:"a1u1-q04", lesson:"a1u1-l1", level:1, q:"What happens to your Speaking Lab recordings if you clear your browser’s site data?", options:[
     {t:"They are deleted, because they are stored in your browser", ok:true, why:"Recordings stay on the device in your browser, so clearing site data removes them."},
     {t:"They are restored from the course server", why:"Recordings are never uploaded, so there is no copy on a server."},
     {t:"They are emailed to you", why:"The lab doesn’t send recordings anywhere."},
     {t:"Nothing: they are stored in your phone’s photo gallery", why:"They are stored in the browser, not in your gallery."}]},
   {id:"a1u1-q05", lesson:"a1u1-l1", level:3, q:"Mei explains a new work schedule to her team at 5:55 p.m. on a Friday. Two people are tired and one is upset about an earlier email. Which noises are present?", options:[
     {t:"Physiological and psychological", ok:true, why:"Tiredness is in the body (physiological); being upset is in the mind (psychological)."},
     {t:"Only physical", why:"Nothing in the scene is about sound or the room."},
     {t:"Only semantic", why:"Nothing suggests unknown words."},
     {t:"None: noise only means loud sound", why:"In communication, noise is anything that stops the message arriving as meant."}]},
   {id:"a1u1-q06", lesson:"a1u1-l1", level:1, q:"Why does your own voice often sound strange on a recording?", options:[
     {t:"You also hear your voice through the bones of your head", ok:true, why:"A recording captures only the sound traveling through the air, so it sounds thinner to you."},
     {t:"Phone microphones change the pitch of every voice they record", why:"Microphones aren’t perfect, but the main reason is the missing bone-conducted sound."},
     {t:"Your accent changes when you are recorded", why:"Your accent doesn’t change. What you hear of your own voice does."},
     {t:"Recordings are always played faster", why:"Recordings play at normal speed."}]},
   /* ---- Lesson 2 ---- */
   {id:"a1u1-q07", lesson:"a1u1-l2", level:1, q:"What does the transactional model add that the linear model leaves out?", options:[
     {t:"Both people send and receive at once", ok:true, why:"In Barnlund’s model both are communicators all the way through."},
     {t:"A channel through which the message can travel", why:"The linear model already has a channel."},
     {t:"Noise", why:"Noise is already in Shannon and Weaver’s linear model."},
     {t:"A sender", why:"Every model has someone who starts a message."}]},
   {id:"a1u1-q08", lesson:"a1u1-l2", level:2, q:"Kwame tells a new colleague, “Bring the usual documents tomorrow.” What is the main risk?", options:[
     {t:"It relies on shared experience a newcomer doesn’t have", ok:true, why:"Vague words and unspoken assumptions break shared meaning, especially with someone new."},
     {t:"The sentence is too formal", why:"Register isn’t the issue. The words are vague."},
     {t:"Physical noise in a busy office will block the message", why:"Nothing suggests a noisy setting."},
     {t:"There is no risk: the words are clear", why:"They are clear to Kwame, but not to someone without the same experience."}]},
   {id:"a1u1-q09", lesson:"a1u1-l2", level:1, q:"What is metaperception?", options:[
     {t:"Your idea of how another person sees you", ok:true, why:"It is perception about perception: what you think they think of you."},
     {t:"How you see a situation", why:"That is perception."},
     {t:"How loud the setting is", why:"That is about physical noise."},
     {t:"How quickly feedback arrives after you speak", why:"That is about the channel."}]},
   {id:"a1u1-q10", lesson:"a1u1-l2", level:3, q:"After a training session, Laila asks, “Any questions?” Nobody answers. Later, three people make the same mistake. What would have checked understanding better?", options:[
     {t:"“What’s the first thing you’ll do on Monday?”", ok:true, why:"A specific question that people must answer shows what they understood."},
     {t:"“Everyone clear?”", why:"Most people say yes to this whether or not they understood."},
     {t:"Repeating the whole session again from the beginning", why:"Repetition without a check still doesn’t show what people understood."},
     {t:"“I explained it very clearly, right?”", why:"This invites agreement, not information."}]},
   {id:"a1u1-q11", lesson:"a1u1-l2", level:2, q:"Which rewrite of “Can you finish it soon?” best supports shared meaning?", options:[
     {t:"“Can you finish it by 3 p.m. Thursday? Let me know if that works.”", ok:true, why:"It gives an exact time and invites a reply."},
     {t:"“Can you finish it really soon?”", why:"“Really soon” is still vague."},
     {t:"“Can you finish it ASAP?”", why:"ASAP means different things to different people."},
     {t:"“Can you finish it whenever is best?”", why:"This is even less exact."}]},
   {id:"a1u1-q12", lesson:"a1u1-l2", level:2, q:"Why does the lesson suggest saying “I’m not sure I explained that well” before a check?", options:[
     {t:"It blames the explanation, so people can admit confusion", ok:true, why:"People admit confusion more easily when it isn’t a test of their intelligence."},
     {t:"It makes the speaker sound less confident, which audiences prefer", why:"The point is to make honest answers easier, not to sound unsure."},
     {t:"It is a formal phrase required in meetings", why:"It isn’t a rule. It is a friendly way to check."},
     {t:"It shortens the conversation", why:"It may lengthen it a little, and that is worth it."}]},
   /* ---- Lesson 3 ---- */
   {id:"a1u1-q13", lesson:"a1u1-l3", level:1, q:"Which is a specific purpose statement rather than a topic?", options:[
     {t:"“After I speak, my coworkers will know how to book a meeting room in the new system.”", ok:true, why:"It says what this audience will know after the talk."},
     {t:"“The new booking system.”", why:"This is a topic only."},
     {t:"“To inform.”", why:"This is the general purpose only."},
     {t:"“Something about meeting rooms.”", why:"This is a vague topic."}]},
   {id:"a1u1-q14", lesson:"a1u1-l3", level:2, q:"At a farewell lunch, Tariq gives a short speech for a colleague who is leaving. He has no news to share, he isn’t asking anyone to do anything, and he has no jokes planned. He wants her to feel valued and close to the team. What is his main general purpose?", options:[
     {t:"To connect", ok:true, why:"The aim is a feeling about the relationship."},
     {t:"To inform", why:"He isn’t mainly sharing facts."},
     {t:"To persuade", why:"He isn’t asking anyone to believe or do something."},
     {t:"To entertain", why:"He has no jokes planned. The main aim is to make her feel valued."}]},
   {id:"a1u1-q15", lesson:"a1u1-l3", level:2, q:"Why is “To show the team how much I know about the new software” a weak purpose?", options:[
     {t:"It is about the speaker, not the listeners", ok:true, why:"Strong purposes focus on the listeners."},
     {t:"It is too short", why:"Length isn’t the problem. Focus is."},
     {t:"Software is the wrong kind of topic for a short team talk", why:"Any topic can work with a clear purpose."},
     {t:"It uses the word “team”", why:"The word isn’t the issue. The purpose is self-focused."}]},
   {id:"a1u1-q16", lesson:"a1u1-l3", level:3, q:"Renata calls a meeting “to share some news” but spends most of it asking for volunteers for weekend work. Some people leave annoyed. What went wrong?", options:[
     {t:"Her real purpose, a request, was hidden", ok:true, why:"A hidden purpose can feel like a trick and lowers trust."},
     {t:"She should never ask for volunteers during a regular meeting", why:"Asking is fine. Saying so from the start is better."},
     {t:"The news was not entertaining enough", why:"Entertainment wasn’t the purpose."},
     {t:"She talked to the wrong audience", why:"Nothing suggests the audience was wrong."}]},
   {id:"a1u1-q17", lesson:"a1u1-l3", level:1, q:"Many textbooks list three general purposes. Which one does this lesson add, and why?", options:[
     {t:"Connect: much everyday talk is about the relationship", ok:true, why:"Thanks, welcomes and small talk mainly build connection."},
     {t:"Complain, because people complain often", why:"Complaining can be part of persuading or connecting, but it isn’t the added purpose."},
     {t:"Instruct, because giving instructions differs from informing", why:"Instructions are a kind of informing."},
     {t:"Impress, because speakers want to look good", why:"A purpose about the speaker’s image is the weak kind the lesson warns against."}]},
   {id:"a1u1-q18", lesson:"a1u1-l3", level:2, q:"A welcome speech both informs (the new person’s role) and connects (we’re glad you’re here). What should the speaker do?", options:[
     {t:"Choose a lead purpose; let the other support it", ok:true, why:"Mixed purposes are normal; one should be what listeners remember most."},
     {t:"Give two separate speeches", why:"Real messages often mix purposes. Choose a lead purpose instead."},
     {t:"Remove the information so the speech is purely friendly", why:"The information can support the connection."},
     {t:"Hide the purposes so it sounds natural", why:"Clear purposes build trust."}]},
   /* ---- Lesson 4 ---- */
   {id:"a1u1-q19", lesson:"a1u1-l4", level:1, q:"When you adapt a message for a different audience, what should stay the same?", options:[
     {t:"The facts", ok:true, why:"Words, examples, length and tone can change; the truth shouldn’t."},
     {t:"The exact words", why:"Words are one of the main things to adapt."},
     {t:"The length", why:"Length often changes with the situation."},
     {t:"The examples", why:"Examples should fit what the listener knows."}]},
   {id:"a1u1-q20", lesson:"a1u1-l4", level:2, q:"Before a talk, Olga learns that many listeners were unhappy about the last policy change. Which audience question does this answer?", options:[
     {t:"How do they feel about it?", ok:true, why:"It tells her about their attitude, which shapes her order and tone."},
     {t:"Who are they?", why:"That is about size, role and background."},
     {t:"What do they already know?", why:"That is about knowledge."},
     {t:"What is the situation?", why:"That is about time, place and channel."}]},
   {id:"a1u1-q21", lesson:"a1u1-l4", level:2, q:"Which thought uses group information in a helpful way?", options:[
     {t:"“Many of these listeners are new to the city, so I’ll name the places clearly and check.”", ok:true, why:"It is a small, checkable adjustment that stays open to being wrong."},
     {t:"“They’re all retired, so they won’t understand apps.”", why:"This decides what a whole group can do."},
     {t:"“They’re students, so they won’t take it seriously.”", why:"This is a stereotype about a whole group."},
     {t:"“They’re from the countryside, so they’ll be slow.”", why:"This is an insulting stereotype."}]},
   {id:"a1u1-q22", lesson:"a1u1-l4", level:3, q:"Pedro is explaining a budget to a group of accountants. He notices several people nodding and finishing his sentences. What should he do?", options:[
     {t:"Move on faster: they already know this part", ok:true, why:"Nods and finishing sentences are signs the content is familiar."},
     {t:"Slow down and repeat it, so that nobody is left behind", why:"That would bore listeners who already understand."},
     {t:"Stop and ask everyone to be quiet", why:"Finishing sentences shows understanding, not rudeness."},
     {t:"Switch to a joke", why:"The signal is about pace, not mood."}]},
   {id:"a1u1-q23", lesson:"a1u1-l4", level:1, q:"What is audience analysis?", options:[
     {t:"Thinking about your listeners so the message fits them", ok:true, why:"It covers who they are, what they know, how they feel and the situation."},
     {t:"Counting how many people came", why:"Size is one small part of it."},
     {t:"Telling people what they want to hear", why:"Audience analysis helps you tell the truth in a way they can take in."},
     {t:"Collecting personal details about each listener before you speak", why:"You don’t need personal details. General questions are enough."}]},
   {id:"a1u1-q24", lesson:"a1u1-l4", level:3, q:"A speaker tells a group whose factory is closing, “This is a wonderful chance for a fresh start!” Which mismatch is this?", options:[
     {t:"A feeling mismatch: the tone ignores how the audience feels", ok:true, why:"The cheerful tone ignores the loss. Recognize the loss first, then give practical information."},
     {t:"A knowledge mismatch: the words are too technical for the group", why:"The words are simple. The tone is the problem."},
     {t:"A channel mismatch", why:"Nothing suggests the channel is wrong."},
     {t:"No mismatch: positive messages always help", why:"Cheerful words that ignore people’s feelings usually feel careless."}]},
   /* ---- Lesson 5 ---- */
   {id:"a1u1-q25", lesson:"a1u1-l5", level:1, q:"In media richness theory, what makes a channel “rich”?", options:[
     {t:"It carries many cues and allows fast feedback", ok:true, why:"Face to face is the richest, because it carries voice, face and body, with instant replies."},
     {t:"It is expensive", why:"Cost isn’t part of richness."},
     {t:"It reaches many people at once, across many places", why:"Reach isn’t richness. A broadcast can be lean."},
     {t:"It leaves a written record", why:"Records are useful, but richness is about cues and feedback."}]},
   {id:"a1u1-q26", lesson:"a1u1-l5", level:2, q:"Which message is best sent as a call followed by a short written summary?", options:[
     {t:"Agreeing on new contract terms with a client", ok:true, why:"It needs discussion, which the call gives, and a record, which the written summary gives."},
     {t:"Saying thanks for a birthday card", why:"This is a simple message, so one channel is enough."},
     {t:"Telling a friend you’re running five minutes late for lunch", why:"A quick text is fine."},
     {t:"Sharing a meeting link", why:"This is routine information, so a written message is enough."}]},
   {id:"a1u1-q27", lesson:"a1u1-l5", level:2, q:"Which voice message follows “who, why, detail, action, repeat”?", options:[
     {t:"“Hi Tom, it’s Lena from the garage. Your car is ready. You can collect it until 6 today. Please call 555-0142 if you can’t. Again, it’s ready until 6.”", ok:true, why:"It gives who and why first, then an exact detail and one action, and it repeats the key detail."},
     {t:"“Hi, um, it’s about the car, so, call us back sometime, thanks.”", why:"It gives no name and no detail, and the action is vague."},
     {t:"“Your car is ready. Bye.”", why:"It gives no name, no action and no repeat."},
     {t:"“Hello. This is a message. Please call back.”", why:"It says nothing about who, why or what."}]},
   {id:"a1u1-q28", lesson:"a1u1-l5", level:1, q:"What is an asynchronous channel?", options:[
     {t:"One where the listener hears it later", ok:true, why:"Asynchronous means not at the same time."},
     {t:"One where both people talk at the same time, as in a call", why:"That is synchronous."},
     {t:"One with no sound", why:"Voice messages are asynchronous and have sound."},
     {t:"One used only at work", why:"It describes timing, not setting."}]},
   {id:"a1u1-q29", lesson:"a1u1-l5", level:3, q:"Ines must tell a team member that his position will end next month. He works in the same office. What does the lesson suggest?", options:[
     {t:"Talk in person, then follow up in writing with the details", ok:true, why:"Bad news needs the richest channel; a written follow-up gives a record."},
     {t:"Send a detailed email so he can read it privately and calmly", why:"Email is lean for bad news with strong feelings."},
     {t:"Leave a voice message so he has time to think", why:"A voice message gives him no chance to ask questions."},
     {t:"Mention it briefly in a team meeting", why:"Personal bad news shouldn’t be given in front of the group."}]},
   {id:"a1u1-q30", lesson:"a1u1-l5", level:2, q:"On a phone call, why does the lesson suggest pausing more than face to face?", options:[
     {t:"Without your face, pauses help them follow and reply", ok:true, why:"Without visual cues, pauses mark the ends of ideas and give turns."},
     {t:"Phone lines carry speech more slowly than real conversation", why:"The line isn’t slower; it’s the missing visual cues."},
     {t:"Pauses save phone credit", why:"The reason is clarity, not cost."},
     {t:"Phone calls are always formal", why:"Formality depends on the relationship, not the channel."}]},
   /* ---- Lesson 6 ---- */
   {id:"a1u1-q31", lesson:"a1u1-l6", level:1, q:"What is register?", options:[
     {t:"The level of formality you choose for a situation", ok:true, why:"Register runs from casual to formal and changes with the situation."},
     {t:"A person’s accent", why:"Accent is about pronunciation, not register."},
     {t:"The list of people who signed in at a meeting or event", why:"That is a different meaning of the word."},
     {t:"The volume of your voice", why:"Volume can change with register, but register is much more."}]},
   {id:"a1u1-q32", lesson:"a1u1-l6", level:2, q:"Which request is the most formal?", options:[
     {t:"“We would be grateful if you could confirm your attendance.”", ok:true, why:"Set phrases and full forms make it the most formal."},
     {t:"“Can you let me know if you’re coming?”", why:"This is a friendly, everyday request."},
     {t:"“You coming or what?”", why:"This is very casual."},
     {t:"“Let me know, yeah?”", why:"This is casual, with a tag at the end."}]},
   {id:"a1u1-q33", lesson:"a1u1-l6", level:3, q:"Joon, a new employee, emails the company director: “Hey! Quick q, can u approve my leave? Thx.” What is the best advice?", options:[
     {t:"Be more formal with someone new and senior", ok:true, why:"Start a little formal with new, senior people; match their level later."},
     {t:"It’s fine: all emails are casual now", why:"Norms differ by workplace and relationship. With a director it may sound disrespectful."},
     {t:"Use the most formal language possible in every email to anyone", why:"Too formal can sound cold. Match the situation."},
     {t:"Avoid emailing the director at all", why:"Emailing is fine; the register is the issue."}]},
   {id:"a1u1-q34", lesson:"a1u1-l6", level:2, q:"Which statement about code-switching matches the lesson?", options:[
     {t:"A normal, rule-governed skill", ok:true, why:"Research since the 1970s shows fluent bilinguals switch in regular ways."},
     {t:"It shows a speaker has not learned either language well", why:"Switching is a skill, not a gap."},
     {t:"It only happens in writing", why:"It happens in speech all the time."},
     {t:"It is always unprofessional", why:"Switching to fit listeners can be very professional."}]},
   {id:"a1u1-q35", lesson:"a1u1-l6", level:2, q:"A serious topic, such as a friend’s illness, usually pushes your register…", options:[
     {t:"toward more care and gentleness, even with a close friend", ok:true, why:"Topic is one of the four factors that shape register."},
     {t:"toward slang, to lighten the mood", why:"Slang can sound careless with a serious topic."},
     {t:"toward the most formal level possible, like a legal document", why:"Care doesn’t mean cold formality with a friend."},
     {t:"nowhere: only the relationship matters", why:"Setting, topic and channel matter too."}]},
   {id:"a1u1-q36", lesson:"a1u1-l6", level:1, q:"Why can being too formal be a mistake?", options:[
     {t:"It can sound cold, distant or even sarcastic", ok:true, why:"Register should fit; too formal can damage closeness."},
     {t:"Formal English is grammatically wrong", why:"Formal English is correct, just not in every situation."},
     {t:"Listeners can’t understand most formal words and phrases", why:"Most can; the problem is the effect on the relationship."},
     {t:"It is never a mistake", why:"The lesson shows examples where it is."}]},
   /* ---- Lesson 7 ---- */
   {id:"a1u1-q37", lesson:"a1u1-l7", level:1, q:"What is paralanguage?", options:[
     {t:"How words sound: pitch, speed, volume, pauses, sighs", ok:true, why:"It is the vocal part of a message, apart from the words."},
     {t:"A second language learned as an adult, after the first", why:"That isn’t what the term means."},
     {t:"Hand gestures", why:"Gestures are body signals."},
     {t:"The grammar of a sentence", why:"Grammar is part of the verbal layer."}]},
   {id:"a1u1-q38", lesson:"a1u1-l7", level:2, q:"According to Mehrabian himself, when do his 7–38–55 equations apply?", options:[
     {t:"Only to talk about feelings or attitudes", ok:true, why:"He writes that otherwise the equations “are not applicable”."},
     {t:"To all communication", why:"He says the opposite."},
     {t:"Only to public speeches and presentations at work", why:"Speeches weren’t studied."},
     {t:"Only to written messages", why:"The studies used spoken words and faces."}]},
   {id:"a1u1-q39", lesson:"a1u1-l7", level:2, q:"Aditi says “I’m fine” in a shaking voice with tears in her eyes. Which function is this?", options:[
     {t:"Contradicting", ok:true, why:"The voice and face say the opposite of the words."},
     {t:"Repeating", why:"Repeating would say the same as the words."},
     {t:"Regulating", why:"Regulating manages turns in conversation."},
     {t:"Substituting", why:"Substituting replaces words; here words are used."}]},
   {id:"a1u1-q40", lesson:"a1u1-l7", level:3, q:"An interviewer decides a candidate is lying because he looked away twice. What does research on lie detection suggest?", options:[
     {t:"People spot lies only a little better than chance", ok:true, why:"Bond and DePaulo’s 2006 review found about 54% accuracy, where guessing gives 50%."},
     {t:"Looking away is a reliable sign of lying, according to research", why:"It can mean thinking, shyness, respect or many other things."},
     {t:"Trained interviewers are always right", why:"The research shows most people do only slightly better than chance."},
     {t:"Body signals can’t carry any meaning", why:"They carry meaning, but they are clues, not proof."}]},
   {id:"a1u1-q41", lesson:"a1u1-l7", level:2, q:"Your voice sounds bored because you’re tired, but you mean to welcome a visitor warmly. What is one fix from the lesson?", options:[
     {t:"Align your voice with your words, or name the gap honestly", ok:true, why:"Both stop the listener from reading the wrong feeling."},
     {t:"Use longer, more formal words to sound more serious", why:"Longer words don’t fix a flat voice."},
     {t:"Speak more quietly", why:"Lower volume may sound even less welcoming."},
     {t:"Say nothing and smile", why:"A welcome usually needs words too."}]},
   {id:"a1u1-q42", lesson:"a1u1-l7", level:1, q:"Which layer usually carries most of the information in a message about facts, such as directions?", options:[
     {t:"The words", ok:true, why:"Words carry most of the content. Voice and body carry a lot about feelings."},
     {t:"The face", why:"You can’t give exact directions with your face alone."},
     {t:"The pitch of the voice", why:"Pitch adds meaning but can’t carry facts like street names."},
     {t:"Posture", why:"Posture carries attitude, not facts."}]},
   /* ---- Lesson 8 ---- */
   {id:"a1u1-q43", lesson:"a1u1-l8", level:1, q:"Communication competence means being…", options:[
     {t:"effective and appropriate", ok:true, why:"You reach your goal in a way that fits the relationship and setting."},
     {t:"fluent and fast", why:"Fluency helps, but competence is about effectiveness and appropriateness."},
     {t:"formal and polite in every situation", why:"What is appropriate depends on the situation; formal isn’t always right."},
     {t:"native-like", why:"Competence doesn’t depend on sounding like a native speaker."}]},
   {id:"a1u1-q44", lesson:"a1u1-l8", level:2, q:"Bao knows the norms of his new workplace and wants to fit in, but under pressure he interrupts and speaks too bluntly. Which part of competence needs work?", options:[
     {t:"Skill", ok:true, why:"He has motivation and knowledge; doing it in the moment is the gap."},
     {t:"Motivation", why:"He wants to fit in."},
     {t:"Knowledge", why:"He knows the norms."},
     {t:"None: interrupting is always fine", why:"It isn’t appropriate here, by his own workplace’s norms."}]},
   {id:"a1u1-q45", lesson:"a1u1-l8", level:2, q:"Which sentence is plain international English?", options:[
     {t:"“Let’s meet again on Tuesday to decide.”", ok:true, why:"It uses plain words that mean the same to everyone."},
     {t:"“Let’s circle back Tuesday and land the plane.”", why:"It uses two idioms that many listeners won’t know."},
     {t:"“Let’s touch base Tuesday, ballpark.”", why:"It uses idioms and slang."},
     {t:"“Let’s regroup Tuesday and knock it out.”", why:"It uses idioms that can confuse listeners."}]},
   {id:"a1u1-q46", lesson:"a1u1-l8", level:3, q:"In a video meeting, Grace asks “Any objections?” and hears silence. Later she learns two people disagreed. What would most likely help next time?", options:[
     {t:"Ask each person by name, and offer a way to reply later", ok:true, why:"Different people prefer different ways to raise concerns. Silence may not mean agreement."},
     {t:"Ask the same question again, louder and more slowly", why:"Volume doesn’t change how comfortable people feel disagreeing in a group."},
     {t:"Assume silence always means agreement", why:"That assumption caused the problem."},
     {t:"Stop asking for objections", why:"She needs the concerns; she just needs better ways to hear them."}]},
   {id:"a1u1-q47", lesson:"a1u1-l8", level:1, q:"In Hall’s terms, a high-context style means…", options:[
     {t:"much of the meaning is unspoken, carried by the situation", ok:true, why:"Low-context styles put more meaning in the explicit words."},
     {t:"people talk more loudly", why:"Context isn’t about volume."},
     {t:"people use more technical words", why:"It isn’t about vocabulary level."},
     {t:"every person in a country communicates in exactly the same way", why:"People differ inside every culture, and country rankings have weak support."}]},
   {id:"a1u1-q48", lesson:"a1u1-l8", level:2, q:"A listener says, “Sorry, I didn’t follow.” What does the lesson suggest?", options:[
     {t:"Slow down a little and say it again in simpler words", ok:true, why:"Rephrasing at a slightly slower pace helps more than repeating."},
     {t:"Repeat the same words, but louder and with more emphasis", why:"Volume doesn’t help with unfamiliar words or fast speech."},
     {t:"Switch to a different topic", why:"The listener still needs the information."},
     {t:"Speak only in short single words", why:"Plain doesn’t mean broken English."}]},
   /* ---- Lesson 9 ---- */
   {id:"a1u1-q49", lesson:"a1u1-l9", level:1, q:"Which is an oral citation?", options:[
     {t:"“According to a 2024 survey by our city council…”", ok:true, why:"It names who, the kind of source and when."},
     {t:"“They say that…”", why:"No source is named."},
     {t:"“Everyone knows…”", why:"This avoids naming a source."},
     {t:"“I’ve heard somewhere…”", why:"It is too vague to check."}]},
   {id:"a1u1-q50", lesson:"a1u1-l9", level:2, q:"A seller says, “No customer has ever complained about this car,” but the model went on sale yesterday. What is the ethical problem?", options:[
     {t:"A true statement gives a misleading picture", ok:true, why:"The listener will think the car has a long, clean record."},
     {t:"It is a lie", why:"It may be true; the problem is the misleading picture."},
     {t:"It is disrespectful", why:"Nobody is insulted. The problem is honesty."},
     {t:"Nothing: the statement is technically true, so it is fine", why:"Ethical speech is judged by the whole picture."}]},
   {id:"a1u1-q51", lesson:"a1u1-l9", level:2, q:"Which sentence criticizes behavior, not character?", options:[
     {t:"“The report arrived two days after the deadline.”", ok:true, why:"It describes what happened, not what kind of person someone is."},
     {t:"“You’re so unreliable.”", why:"This puts a label on the person’s character."},
     {t:"“Typical of you.”", why:"This is a personal put-down."},
     {t:"“Only a lazy person misses deadlines.”", why:"This attacks the person’s character."}]},
   {id:"a1u1-q52", lesson:"a1u1-l9", level:3, q:"At a team lunch, Rosa tells a funny story that includes a colleague’s private health problem. The colleague isn’t there. Which part of ethics is she ignoring?", options:[
     {t:"Responsibility: other people’s privacy", ok:true, why:"Sharing someone’s health details without permission breaks their privacy."},
     {t:"Honesty, because the story might not be completely true", why:"The story may be true. Privacy is the issue."},
     {t:"Register", why:"Register is about formality, not ethics."},
     {t:"Nothing, because it was a joke", why:"A joke doesn’t make private information hers to share."}]},
   {id:"a1u1-q53", lesson:"a1u1-l9", level:1, q:"Which of these does the NCA Credo for Ethical Communication ask of speakers?", options:[
     {t:"Truthfulness, accuracy and honesty", ok:true, why:"The Credo puts these first. It also asks speakers to respect others and to take responsibility for what they say."},
     {t:"Agreeing with the audience whenever possible", why:"The Credo asks for respect, not agreement. You can disagree and still speak ethically."},
     {t:"Always using a formal register", why:"Register is a choice that fits the situation. It isn’t an ethical rule."},
     {t:"Never criticizing anyone’s ideas", why:"Criticizing ideas is fine. The Credo asks you to respect the person."}]},
   {id:"a1u1-q54", lesson:"a1u1-l9", level:2, q:"Your project is behind schedule. Which first sentence of an update is most ethical?", options:[
     {t:"“We’re two weeks behind, mainly because I underestimated the testing.”", ok:true, why:"It is honest and takes responsibility."},
     {t:"“Everyone has been working incredibly hard!”", why:"It may be true, but it avoids the main fact."},
     {t:"“The other team slowed us down, as usual.”", why:"It blames others and puts them down."},
     {t:"“Things are basically on track.”", why:"This is misleading."}]},
   /* ---- Lesson 10 ---- */
   {id:"a1u1-q55", lesson:"a1u1-l10", level:1, q:"In the “three listens” method, what do you listen for first?", options:[
     {t:"Whether your main point would come through", ok:true, why:"The first listen is as a listener, for the big picture."},
     {t:"Every filler", why:"Fillers are a detail for later."},
     {t:"Your accent", why:"Accent isn’t the focus; being understood is."},
     {t:"The exact length of the take in seconds and minutes", why:"Length matters less than whether the point came through."}]},
   {id:"a1u1-q56", lesson:"a1u1-l10", level:2, q:"Which filler does the most damage?", options:[
     {t:"“The address is, like, um, 14, kind of, Hill Road.”", ok:true, why:"Fillers inside a key fact make it easy to miss."},
     {t:"“So, let’s start.”", why:"A light “so” to start a part is normal."},
     {t:"“Well, that’s a good question.”", why:"“Well” before a careful answer is natural."},
     {t:"“Um… let me think.”", why:"An occasional um while thinking is fine."}]},
   {id:"a1u1-q57", lesson:"a1u1-l10", level:2, q:"Which is a specific goal you can hear on a recording?", options:[
     {t:"“Pause instead of saying ‘um’ before numbers.”", ok:true, why:"You can check it by listening."},
     {t:"“Be a better speaker.”", why:"It is too vague to check."},
     {t:"“Feel less nervous.”", why:"This is a feeling, not something you can hear."},
     {t:"“Impress everyone.”", why:"That is not specific or checkable."}]},
   {id:"a1u1-q58", lesson:"a1u1-l10", level:3, q:"Hiro compares his two takes. The second has fewer fillers but his main point still comes at the very end. What should his one change for take three be?", options:[
     {t:"Say the main point in the first two sentences", ok:true, why:"The biggest remaining problem is where the main point arrives."},
     {t:"Remove every remaining filler before trying anything else", why:"Fillers are already better; the main point matters more."},
     {t:"Speak with a different accent", why:"Accent isn’t the problem."},
     {t:"Make the talk twice as long", why:"Length doesn’t fix the order."}]},
   {id:"a1u1-q59", lesson:"a1u1-l10", level:1, q:"What should you compare your after recording with?", options:[
     {t:"Your own starting recording from lesson 1", ok:true, why:"Comparing your own takes shows your progress."},
     {t:"A famous speaker’s talk on the same kind of topic", why:"That comparison rarely helps you choose your next step."},
     {t:"Another learner’s recording", why:"Recordings stay on your device; compare your own takes."},
     {t:"Nothing: one take is enough", why:"The comparison is the point of the before-and-after task."}]},
   {id:"a1u1-q60", lesson:"a1u1-l10", level:2, q:"Why is a silent pause often better than “um” before an important point?", options:[
     {t:"It gives thinking time and makes the point stand out", ok:true, why:"A pause signals that something matters, without a distracting sound."},
     {t:"“Um” is grammatically incorrect", why:"It isn’t a grammar error; it just distracts in the wrong place."},
     {t:"Pauses make talks shorter and easier to finish on time", why:"Pauses add a little time; they help clarity."},
     {t:"Listeners can’t hear “um”", why:"They can, which is why too many can distract."}]}
  ]
});

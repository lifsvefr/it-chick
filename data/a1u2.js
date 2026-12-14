/* Articulation · Unit 2 (a1u2) · Listening well */
ICA.addUnit({
  id:"a1u2", track:"a1", n:2, title:"Listening well", icon:"👂",
  blurb:"Listening is half of every conversation, and it can be practiced. The unit starts with a recorded baseline. Then it works through barriers, active and empathic listening, paraphrase and summary, and good questions. After that come critical listening, accents and fast speech, meeting notes, and calls and video. It ends with a 60-second spoken summary and an after-take to compare with your baseline.",
  goals:[
    "Explain the difference between hearing and listening, and find where a listening problem started",
    "Notice and reduce the barriers that block your listening",
    "Show you are listening with attention, reflections, paraphrases, summaries and good questions",
    "Respond to strong feelings with empathy before advice",
    "Judge a spoken argument by its claims, evidence and gaps, fairly on every side",
    "Follow unfamiliar accents and fast speech, ask for repetition precisely, and listen well on calls",
    "Take useful notes from talks and meetings, and summarize a talk aloud in 60 seconds"
  ],
  read:[
    {book:"commprac", where:"Chapter 4 “Listening”", note:"A short, friendly textbook chapter on the listening process, its barriers and how to listen better in class and with friends. Each lesson points to the matching section."},
    {book:"eps", where:"Chapter 2 “Audience Analysis and Listening”, section 2.5 “Listening in Public Speaking Settings”", note:"Listening from the audience’s side: barriers and what helps."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Hearing is not listening ===================== */
  {id:"a1u2-l1", title:"Hearing is not listening", minutes:60,
   hook:{q:"In the 1950s, Ralph Nichols tested thousands of people right after they listened to a short talk. About how much of the talk did the average listener remember?", options:["Almost all of it","About half","About a tenth","Exactly what they wrote down"], answer:1, reveal:"**About half.** Nichols and Leonard Stevens reported this in the *Harvard Business Review* in 1957. Two months later, the average listener remembered only about 25%. These are old tests, and the numbers change with the talk and the listener. The point still stands: hearing every word does not mean you keep the message. This unit is about the work that turns hearing into listening."},
   goals:[
     "Record a one-minute baseline summary of a short talk, to compare with at the end of the unit",
     "Explain the difference between hearing and listening",
     "Name the six steps of listening in the HURIER model and say where a listening problem started",
     "Recognize pseudo-listening and set a purpose before you listen"
   ],
   learn:[
    {h:"Start here: a baseline recording", body:[
      {lead:"Before you learn anything new, record where you are today. At the end of the unit you will do the same task again and hear the difference."},
      "The task is short. You will hear a talk of about one minute, at a community meeting. Then you will tell someone, out loud, what it said. You have 60 seconds.",
      {list:["Play **Clip 1** once. Don’t pause it, and don’t read the transcript yet: it comes after the recording.","You may write a few words while you listen, if you like.","Open the Speaking Lab and record your summary. Speak as if you were telling a friend who missed the meeting.","Save the recording. Don’t try to make it perfect. A baseline is useful because it is honest."]},
      {ex:"Clip 1 plays here. It is a talk by Dalia, who runs a repair café at a community center. Listen once, then record.", label:"Clip 1 (audio)", listen:"a1u2-l1-a1"},
      {lab:"speak", task:"a1u2-l1-s0", prompt:"Baseline. You just heard Dalia’s talk (Clip 1). A friend missed the meeting. Tell them what Dalia said, in 60 seconds or less.", seconds:60, rubric:["I said the main point near the start","I gave the change correctly (the new hours and when they start)","I said what help Dalia needs and why","My numbers were right","I used my own words, not a list of her sentences","I finished within 60 seconds"]},
      "Keep this recording. You will need it in Lesson 11."
    ]},
    {h:"Clip 1: the transcript", body:[
      "Now read the talk you heard. Check what you caught and what you missed. Don’t record again: the first take is your baseline.",
      {ex:"Dalia: Good evening, everyone. I’m Dalia, and I run the Saturday repair café at the Elm Street community center. Since we started last spring, our volunteers have fixed about four hundred things. Lamps, bikes, toasters, jeans, even a cello.\n\nTonight I want to tell you about one change, and ask for one kind of help. The change is our hours. From March, we’ll be open from ten in the morning until two, not one to five, because the center needs the hall in the afternoon.\n\nThe help we need is people who can fix phones and laptops. They’re now about half of what people bring in, and only two of our volunteers can repair them. You don’t need to be an expert. If you’ve ever replaced a phone screen or a laptop battery, we’d love to have you.\n\nOur goal is the same as always: fewer things thrown away, and more people who know how to fix them. If you’re interested, come and talk to me after the meeting. Thank you.", label:"Transcript of Clip 1"},
      "Dalia tells you her plan in one sentence: “one change, and one kind of help”. A listener who catches that sentence has a frame for the rest. Many people remember the cello and forget the new hours. That is normal, and the lessons ahead will help."
    ]},
    {h:"Hearing and listening are not the same", body:[
      "**Hearing** is what your ears and brain do with sound. It happens without effort. You hear the fridge, the traffic and the person at the next table, whether you want to or not.",
      "**Listening** is something you do on purpose. The International Listening Association defines it as “the process of receiving, constructing meaning from, and responding to spoken and/or nonverbal messages”. Notice the three verbs. You take the message in, you work out what it means, and you respond.",
      {ex:"Kofi is cooking. His sister Ama says from the other room: “Can you pick up Grandma on Thursday? My car’s at the garage.”\nKofi: “Mm-hm.”\n\nOn Thursday, Grandma waits at the bus stop. Kofi says, “I heard you, but I didn’t really take it in.”", label:"Worked example: heard, but not listened"},
      "Kofi heard every word. He did not build the meaning (“I need to drive on Thursday”), and his “Mm-hm” was a response to the sound, not to the message. Ama had no way of knowing that.",
      "Listening is the part of [[comm-feedback|feedback]] that the speaker cannot see. Unit 1 described communication as two people building meaning together ([[transactional-model]]). Listening is the listener’s half of that work."
    ]},
    {h:"Six steps in listening", body:[
      "The listening scholar Judi Brownell describes listening as six connected steps. She calls this the **HURIER** model, from the first letter of each step.",
      {table:[["Step","What you do (Kofi’s case)"],["Hearing","Notice the sound and attend to it (he notices Ama is speaking)"],["Understanding","Work out what the words mean (“pick up Grandma Thursday”)"],["Remembering","Keep it long enough to use it (he forgets by Thursday)"],["Interpreting","Read the tone and situation (Ama is worried about her car)"],["Evaluating","Judge it: is it true, fair and possible? (Can he leave work early?)"],["Responding","Show what you understood, or ask (he only says “Mm-hm”)"]]},
      "The steps are not a strict order. They loop and overlap. But the model helps you find **where** a problem started. Kofi failed at understanding and remembering, and his response hid the problem.",
      {h:"Your turn 1"},
      "For each short scene, write which HURIER step broke down first. Write your answers in your notes.",
      {ol:["Rosa’s colleague says the meeting is at 3:15. Rosa writes 3:50 in her calendar.","Jin follows every word of a talk about pension plans. A week later he can’t remember any of the three options.","Fatima’s friend says, “Fine. Do what you want,” in a flat voice. Fatima says, “Great, thanks!” and leaves.","A loud coffee machine starts while the bus driver announces the next stop. Tomás misses it."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** (1) **Hearing or understanding**: 3:15 and 3:50 sound alike in English, so Rosa took in the wrong number. A quick check (“three fifteen, one-five?”) would have caught it. (2) **Remembering**: Jin understood at the time but did nothing to keep it. (3) **Interpreting**: the words say yes, but the tone says something else. Fatima took the words at face value. (4) **Hearing**: the sound never reached Tomás clearly. That problem was outside him, not in his attention."
    ]},
    {h:"Why so much gets lost", body:[
      "In 1957 Ralph Nichols and Leonard Stevens wrote a famous article called “Listening to People”. They had tested many students and company staff. Right after a short talk, the average listener remembered about half of it. Two months later, the figure was about 25%.",
      "They also gave one reason. In their estimate, most Americans spoke at about **125 words per minute**, but people can think much faster than that. So a listener has spare thinking time. Good listeners use it to follow the speaker: to guess where the talk is going, to sum up, to notice what is missing. Poor listeners use it to drift: to plan dinner, check a phone, or prepare a reply. In this unit, that difference between the speed of speech and the speed of thought is called the [[speech-thought-gap]].",
      {tip:"Treat old numbers with care. The 50% and 25% figures come from tests in the 1950s, and they change with the talk, the listener and the test. They are a warning, not a law. Use them as a reason to listen actively, and don’t quote them as exact facts."},
      {warn:"You may hear that we remember “10% of what we hear” or another neat percentage. Many of these figures have no clear study behind them. If someone quotes one, ask where it comes from."}
    ]},
    {h:"Pseudo-listening: looking like you listen", body:[
      "**Pseudo-listening** means looking like you listen while your mind is somewhere else. You nod, you say “yeah”, you look at the speaker. But you are not building the meaning.",
      "People pseudo-listen for understandable reasons: they are tired, they don’t want to be rude, or they think they already know what the speaker will say. The trouble is that the speaker believes the message has arrived. Like Kofi’s “Mm-hm”, it hides the problem until later.",
      "Here are some common signs of pseudo-listening:",
      {list:["Responses that could fit any message: “Yeah, totally”, “Sure, sure”","A reply that answers a different question","Eyes that move to a screen, then back","Asking for information the speaker gave a minute ago"]},
      ]},
    {h:"Practice: spot pseudo-listening", body:[
      {h:"Your turn 2"},
      "Read the conversation. Ines is telling her coworker Dev about a change. Write down **three** signs that Dev is pseudo-listening.",
      {ex:"Ines: The client moved the deadline. It’s now Friday, not Monday, so we lose the weekend.\nDev: (typing) Mm-hm. Yeah.\nInes: So I think we need to drop the extra charts. Is that OK with you?\nDev: Yeah, totally.\nInes: Great. Can you tell Paolo?\nDev: Sure, sure. So… when’s the deadline again?", label:"Your turn 2: Ines and Dev"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.** (1) Dev is typing while Ines speaks, so his attention is split. (2) His responses (“Mm-hm. Yeah.”, “Yeah, totally”, “Sure, sure”) would fit any message. He never mentions charts, Friday or Paolo. (3) At the end he asks for the deadline, which Ines gave in her first sentence. Dev also agreed to drop the charts without thinking about it, so Ines now believes he made a decision he never really made."
    ]},
    {h:"Listening with a purpose", body:[
      "The simplest way to move from hearing to listening is to ask yourself, before the speaker starts: **why am I listening to this?**",
      {table:[["Situation","Your purpose","Listen for"],["A voice message from a clinic","Act on it","Who, what changed, what to do, by when"],["A friend’s bad day","Support them","Feelings, what they need from you"],["A sales pitch","Decide","Claims, evidence, what’s missing"],["A talk at a meeting","Report it","The main point and two or three details"]]},
      "A purpose tells your spare thinking time what to do. Later lessons take each purpose in turn: active and empathic listening for people, critical listening for claims, and notes for meetings.",
      ]},
    {h:"One message, two listeners", body:[
      {ex:"Before: Sione listens to his landlord’s voice message while answering an email. Later he remembers “something about water”.\n\nAfter: Before he presses play, Sione thinks, “Purpose: act on it. Who, what, when.” Then he stops typing and listens. He hears the details: the water will be off on Tuesday from 9 to 12 for pipe repairs, so he should fill a kettle the night before.", label:"Worked example: one message, two listeners"},
      {h:"Your turn 3"},
      "Clip 2 plays below. It is a voice message for Amir, from his dentist’s office. Amir is your roommate and he is out. Listen once with a clear purpose (act on it: who, what, by when). You may replay it only to check the numbers. Then record what you would tell Amir, in 45 seconds or less.",
      {ex:"Clip 2 plays here: a voice message for Amir. Listen once, then record what you would tell him.", label:"Clip 2 (audio)", listen:"a1u2-l1-a2"},
      {lab:"speak", task:"a1u2-l1-s1", prompt:"Your roommate Amir is out. Tell him the message from the dentist’s office (Clip 2), in 45 seconds or less.", seconds:45, rubric:["I said it was the dentist’s office that called","I gave the old and the new day and time correctly","I said what Amir must bring","I said what to do if Thursday doesn’t work, and by when","I said the phone number correctly","I left out anything Amir doesn’t need"], model:"Hey Amir, your dentist’s office called about your appointment. I wrote it all down."},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Hey Amir, your dentist’s office called. Dr. Lin is away on Tuesday, so your appointment on the fourteenth at nine thirty is moved. The new time is Thursday the sixteenth at three fifteen. Bring your new insurance card. If Thursday doesn’t work, call them back by Wednesday. The number is 555-0142.", label:"Model answer to Your turn 3", listen:"a1u2-l1-a3"},
      "This model takes about 25 seconds. Notice what it leaves out: the caller’s name and “thanks, bye”. Amir needs the action, not the whole call. Listening with a purpose made the choice easy.",
      "Compare your take with the rubric in the Speaking Lab. If a number was wrong, which HURIER step slipped: hearing, understanding or remembering?"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Thinking listening is passive: the speaker does the work","Listening is active work: you build the meaning and respond"],["Saying “Mm-hm” to show you heard","Respond to the content: “Thursday, OK, I’ll pick her up”"],["Using spare thinking time to plan your reply","Use it to follow: guess where the talk is going, sum up as you go"],["Quoting neat retention percentages as facts","Say where a figure comes from, or don’t use it"],["Listening to everything the same way","Decide your purpose first: act, support, decide or report"]]}
    ]},
    {h:"Key words", body:[
      {terms:["hearing","listening","hurier-model","speech-thought-gap","pseudo-listening"]}
    ]}
   ],
   try:[
    {id:"a1u2-l1-x1", after:2, type:"mcq", q:"Which situation shows **listening**, not only hearing?", options:[
      {t:"Ana hears her neighbor’s radio through the wall all evening.", why:"The sound reaches her, but she isn’t trying to build any meaning from it. That is hearing."},
      {t:"Ana repeats back the bus times her neighbor gave her, to check them.", ok:true, why:"She takes in the message, builds its meaning and responds to it. Those are the three parts of the ILA definition."},
      {t:"Ana says “Mm-hm” while reading her messages.", why:"That is a response to the sound, not to the message. It may be pseudo-listening."},
      {t:"Ana notices that someone in the café is speaking Portuguese at the next table.", why:"Noticing a sound or a language is hearing. Listening means working out what the message means and responding."}
    ]},
    {id:"a1u2-l1-x2", after:3, type:"match", q:"Match each HURIER step to what the listener does.", pairs:[
      ["Understanding","Works out what “pick up Grandma Thursday” means","Understanding is building the meaning of the words."],
      ["Remembering","Still knows the plan on Thursday","Remembering keeps the message long enough to use it."],
      ["Interpreting","Notices the speaker sounds worried","Interpreting reads tone and situation as well as words."],
      ["Evaluating","Asks himself whether he can leave work early","Evaluating means judging the message: is it true, fair, possible?"],
      ["Responding","Says, “OK, I’ll get her at four”","Responding shows the speaker what you understood."]
    ]},
    {id:"a1u2-l1-x3", after:3, type:"mcq", q:"Hana’s friend says, “Sure, I’d love to help you move,” but she sighs and looks away. Hana thanks her and plans the move around her. Which HURIER step did Hana skip?", options:[
      {t:"Understanding", why:"Hana understood the words. The problem was the sigh and the look away."},
      {t:"Remembering", why:"She remembered the offer well enough to plan around it."},
      {t:"Interpreting", ok:true, why:"The sigh and the look away are part of the message. Interpreting means reading tone and situation, not only the words."},
      {t:"Responding", why:"She did respond (she said thank you). The problem was what she understood before she responded."}
    ]},
    {id:"a1u2-l1-x4", after:5, type:"mcq", q:"According to Nichols and Stevens (1957), why do listeners have “spare thinking time”?", options:[
      {t:"Speakers pause a lot between sentences.", why:"Pauses help, but that was not their point. Their point was about speed."},
      {t:"People can think faster than others speak.", ok:true, why:"They put the average American’s speech at about 125 words per minute, and thought runs much faster. The question is what the listener does with the gap."},
      {t:"Most talks repeat the same idea many times.", why:"Some do, but the gap exists even in a talk with no repetition."},
      {t:"Listeners only need to catch the first sentence.", why:"Nobody claims this. The first sentence often frames a talk, but the details matter too."}
    ]},
    {id:"a1u2-l1-x5", after:5, type:"mcq", q:"A trainer says: “Research proves we remember exactly 10% of what we hear.” What is the best response?", options:[
      {t:"Accept it, because trainers usually check their numbers.", why:"Neat percentages like this are often repeated without a source. Being a trainer doesn’t make a figure true."},
      {t:"Ask which study it comes from.", ok:true, why:"The best-known tests (Nichols, 1950s) gave different, rougher figures that varied with the talk. Asking for the source is fair and polite."},
      {t:"Say that people remember everything they hear.", why:"That goes too far the other way. Studies do show that listeners lose much of a talk."},
      {t:"Say the number must be higher, because Nichols found 50%.", why:"Nichols’s figures were rough, from old tests, and they changed over time (about 25% after two months). Arguing with one exact number by using another misses the point."}
    ]},
    {id:"a1u2-l1-x6", after:6, type:"spot", q:"Mateo is telling Yuki about a problem. Tap each of Yuki’s responses that is a sign of **pseudo-listening**.", ask:"is pseudo-listening", parts:[
      "Mateo: The landlord says the rent goes up in June.\nYuki: ",
      {t:"“Yeah, yeah.”", flag:true, why:"This would fit any message. It shows the sound arrived, not the meaning."},
      "\nMateo: By almost 15%. I don’t think I can stay.\nYuki: ",
      {t:"“Wait, 15%? From June?”", flag:false, why:"Yuki repeats two details and checks them. That is real listening."},
      "\nMateo: So I might move back in with my parents.\nYuki: ",
      {t:"“Cool. Did you watch the game?”", flag:true, why:"The reply ignores a big piece of news. Yuki’s mind was elsewhere."},
      "\nMateo: Never mind.\nYuki: ",
      {t:"“Sorry, I wasn’t listening. Moving back home: how do you feel about that?”", flag:false, why:"Yuki notices the problem, admits it and returns to the message. That repairs the moment."}
    ]},
    {id:"a1u2-l1-x7", after:9, type:"match", q:"Match each situation to the most useful listening purpose.", pairs:[
      ["Your building manager’s voice message about water repairs","Act on it: who, what, when","You need to do something with this message, so listen for the action details."],
      ["A friend telling you about a hard week","Support: feelings and needs","The message is mostly about how your friend feels."],
      ["A salesperson explaining a phone plan","Decide: claims and evidence","You need to judge the offer before you agree to it."],
      ["A talk at a meeting your team lead missed","Report: main point and details","You will pass it on, so you need the frame and a few details."]
    ]},
    {id:"a1u2-l1-x8", after:11, type:"order", q:"Put these listening steps for a voice message in a useful order.", items:[
      {t:"Decide your purpose: “I need to act on this.”", why:"A purpose first tells your attention what to look for."},
      {t:"Stop other tasks and play the message.", why:"Split attention is the most common cause of missed details."},
      {t:"Note who, what changed, what to do and by when.", why:"These are the parts you need in order to act."},
      {t:"Check numbers by playing the message again if you can.", why:"Times and phone numbers are easy to mishear."},
      {t:"Act, or pass the message on in a few clear sentences.", why:"Responding is the last step of listening."}
    ]}
   ],
   apply:{
    intro:"Try purposeful listening in your own week. You can do these tasks on any day and come back to finish your notes. Don’t write down other people’s names or private details.",
    tasks:[
     {t:"One conversation, one purpose", how:["Before one ordinary conversation (at home, at work, on the phone), decide your purpose: act, support, decide or report.","During it, use your spare thinking time to follow, not to plan a reply.","Afterward, write the main point in one sentence."], write:"Situation (no names)… My purpose… The main point… One detail I almost missed…"},
     {t:"Catch yourself pseudo-listening", how:["For one day, notice any time you say “Mm-hm” or “Yeah” without taking in the message.","Each time, say so and ask the person to repeat: “Sorry, I missed that. Could you say it again?”","Notice how people react."], write:"Times I caught it… What I was doing instead… How people reacted…"}
    ],
    proof:"Notes on one conversation with a purpose and a one-sentence main point, and notes on when you caught yourself pseudo-listening. Reflection: Did a purpose change what you noticed? Which HURIER step slips most often for you?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, sections 4.1 “Can You Hear Me Now?” and 4.2 “Components of the Listening Process”", note:"Optional. A friendly introduction to what listening involves."},
    {book:"susso", where:"Chapter 4 “The Importance of Listening”, Section 4.1 “Listening vs. Hearing”", note:"Optional. It describes hearing as an automatic response to sound, and listening as paying attention to meaning."}
   ]
  },
  /* ===================== LESSON 2 · What gets in the way ===================== */
  {id:"a1u2-l2", title:"What gets in the way: barriers to listening", minutes:60,
   hook:{q:"Kenji’s colleague starts to explain a problem. After ten seconds, Kenji is sure he knows what she will say, so he stops listening and waits. What kind of barrier is this?", options:["Noise in the room","An assumption inside the listener","A problem with the speaker’s accent","Bad audio on the call"], answer:1, reveal:"**An assumption inside the listener.** Nothing outside Kenji changed. He decided he knew the ending. The textbook *Communication in Practice* lists “assumptions” among the main barriers to listening. Many barriers are like this one: they start inside the listener’s own head, so the listener can also remove them."},
   goals:[
     "Sort listening barriers into outside, body, mind and between-people barriers",
     "Notice selective listening, defensive listening and reply-rehearsing in a real conversation",
     "Choose a practical fix for each kind of barrier",
     "Make a short listening plan for a situation you face often"
   ],
   learn:[
    {h:"Four places a barrier can start", body:[
      {lead:"Rana is on a video call about her team’s new schedule. The neighbor is drilling. She skipped lunch. Her manager’s first words were “We need to talk about Fridays”, and she is already worried. Ten minutes later, she can’t say what was decided."},
      "Rana met several **barriers** at once. A [[listening-barrier]] is anything that blocks one of the steps of listening. Unit 1 called this [[comm-noise|noise]]. It helps to sort barriers by where they start, because each place needs a different fix.",
      {table:[["Where","Examples","A typical fix"],["Outside","Drilling, bad audio, a busy café, phone alerts","Change the place, the device or the settings"],["Body","Hunger, tiredness, pain, poor hearing","Plan the time; look after your body; use captions"],["Mind","Worry, strong feelings, assumptions, planning a reply","Notice the thought, then return to the speaker"],["Between people","Status, dislike, different language or culture","Separate the person from the message; ask"]]},
      "Rana had an outside barrier (drilling), a body barrier (hunger) and a mind barrier (worry). None of them was her manager’s fault, and none of them was a lack of English."
    ]},
    {h:"Outside and body barriers", body:[
      "Outside barriers are the easiest to see and often the easiest to fix. Move away from the noise. Use a headset. Turn off alerts. Sit where you can see the speaker’s face, because lips help you hear words in noise.",
      "Body barriers are easy to forget. When you are hungry, tired or in pain, your attention runs out sooner. You can’t always choose the time of a conversation. But you can often say, “Can we talk after lunch? I want to give this my full attention.”",
      {tip:"If you often miss words in noise, or people seem to mumble more than they used to, a hearing check is a sensible step at any age. Hearing is the first step of listening, and it can change gradually without you noticing."},
      {h:"Your turn 1"},
      "Write **O** (outside), **B** (body), **M** (mind) or **P** (between people) for each barrier. Write your answers in your notes.",
      {ol:["A child is watching cartoons loudly in the same room.","You stayed up late and your eyes keep closing.","You think the speaker is arrogant, so you look for mistakes.","You are angry about an email you just read.","The video call keeps freezing.","You are sure your colleague’s idea won’t work before she finishes."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** 1 O, 2 B, 3 P, 4 M, 5 O, 6 M. Item 3 is “between people” because the barrier is your view of the speaker, not the message. Item 6 is an assumption, the barrier in the hook. Items 3, 4 and 6 are all inside you, which means you can work on them."
    ]},
    {h:"Barriers in the mind", body:[
      "Most of the hard barriers are in the listener’s mind. These four are common enough to have names.",
      {list:["**Assumptions.** You decide what the speaker means before they finish. Your brain fills the gap with what you expected.","**[[selective-listening|Selective listening]].** You hear only the parts that interest you or agree with you, and let the rest pass.","**[[defensive-listening|Defensive listening]].** You hear an attack where there may be none. “Can we look at the budget?” becomes “You did the budget wrong.”","**[[reply-rehearsing|Reply-rehearsing]].** You plan what you will say next, so your attention leaves the speaker."]},
      "The textbook *Communication in Practice* (Chapter 4) also names **strong emotional reactions** and **failure to see relevance**. A word, a topic or a tone can trigger a feeling. When it does, attention moves inward. And when a talk seems to have nothing to do with you, attention drifts away.",
      {ex:"Paolo: I’ve looked at the sales numbers, and I think—\nLin (thinking): He’s going to blame my region again. I’ll tell him about the delivery delays.\nPaolo: —your region did better than anyone expected, given the delivery delays. I’d like you to present it on Friday.\nLin: Well, the delays weren’t my fault!\nPaolo: …I know. That’s what I said.", label:"Worked example: defensive listening and reply-rehearsing"},
      "Lin expected criticism (assumption), heard an attack (defensive listening) and planned her answer (reply-rehearsing). She missed the compliment and the request."
    ]},
    {h:"Fixing barriers in the mind", body:[
      "You can’t stop thoughts from coming. You can notice them and come back. Use the [[speech-thought-gap]] from Lesson 1 to follow the speaker, not to argue in your head.",
      {table:[["Barrier","Try this"],["Assumption","Wait for the end of the sentence. Then check: “So you’re saying…?”"],["Selective listening","Listen for one thing you don’t expect or don’t like"],["Defensive listening","Ask before you answer: “Do you mean the numbers, or how I made them?”"],["Reply-rehearsing","Write one word to hold your idea, then return to the speaker"],["Strong feelings","Name the feeling to yourself (“I’m annoyed”) and take a breath"],["No relevance","Ask yourself: what in this could I use?"]]},
      {h:"Your turn 2"},
      "Read the meeting transcript. Then answer in your notes: (a) Which line shows that Sam started reply-rehearsing? (b) What did he miss because of it? (c) What one question could he ask now to repair it?",
      {ex:"(1) Aiko: The office will close for two days next month for new wiring.\n(2) Sam (thinking): Two days! I have the client visit that week. I’ll tell her it’s impossible.\n(3) Aiko: Everyone can work from home those days, or use the library meeting rooms. We’ve booked four.\n(4) Aiko: If you have visitors, tell me by Friday and I’ll find you a room.\n(5) Sam: Sorry, but I can’t close the office. I have a client visit.", label:"Your turn 2: the office wiring"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.** (a) Line 2: Sam starts preparing his objection. (b) He missed lines 3 and 4: the library rooms, and the offer to find a room for visitors if he tells Aiko **by Friday**. (c) A repair question: “Sorry, I was thinking about my client visit. What did you say about visitors?” Admitting the slip is better than arguing about something already solved."
    ]},
    {h:"Barriers between people", body:[
      "Some barriers come from the relationship. If you dislike a speaker, you may stop listening to good ideas. If the speaker is your boss, you may agree too fast. If they speak with an accent you are not used to, you may decide too early that you won’t understand. Lesson 8 shows that most listeners get used to a new accent quickly.",
      "Culture can also play a part. In some workplaces people say problems directly. In others they hint at them, and the listener is expected to read the hint. Neither style is better. A listener who knows both can ask: “When you say it might be difficult, do you mean we should change the plan?”",
      {key:"Separate the message from the messenger. Ask “Is this idea useful?” before “Do I like this person?”"},
      {h:"Your turn 3"},
      "Think of one listening situation you meet often: a weekly meeting, phone calls with a relative, a class, a noisy shift at work. Make a short spoken plan and record it.",
      {lab:"speak", task:"a1u2-l2-s1", prompt:"Describe one listening situation you meet often. Name your main barrier, say where it starts, and give two things you will do differently next time. Speak for about one minute.", seconds:75, rubric:["I described the situation clearly, without names","I named one barrier","I said where it starts (outside, body, mind or between people)","I gave two specific actions, not general wishes","I said how I will know if it worked"], model:"My main barrier is in my mind: I plan my own update while others are talking."},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Every Monday we have a team call at eight in the morning. My main barrier is in my mind: I start planning my own update while others are talking, so I miss their news. Next week I’ll write my update the night before, so I don’t need to plan it during the call. And I’ll write one word for each person’s update as they speak. I’ll know it worked if I can say what each person is working on after the call.", label:"Model answer to Your turn 3", listen:"a1u2-l2-a1"},
      "Notice the parts: a situation, one barrier, where it starts, two concrete actions and a check. “I’ll try to concentrate more” is a wish. “I’ll write my update the night before” is an action you can do."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Blaming every miss on your English","Check the other barriers first: noise, tiredness, worry"],["Trying to stop all wandering thoughts","Notice them and come back; that is the skill"],["Fixing only outside barriers","Most hard barriers are in the mind; name them"],["Hearing every request as criticism","Ask what the speaker means before you defend yourself"],["Judging the idea by the person","Ask “Is this useful?” first"]]}
    ]},
    {h:"Key words", body:[
      {terms:["listening-barrier","selective-listening","defensive-listening","reply-rehearsing","comm-noise"]}
    ]}
   ],
   try:[
    {id:"a1u2-l2-x1", after:0, type:"sort", q:"Where does each barrier start?", buckets:["Outside","Body","Mind","Between people"], items:[
      {t:"A neighbor’s lawn mower during a phone call", b:0, why:"The sound comes from the environment, outside the listener."},
      {t:"A headache after a long day", b:1, why:"Pain and tiredness are body barriers: they reduce how long you can pay attention."},
      {t:"Worry about a bill while a friend talks", b:2, why:"The worry is a thought that pulls attention inward."},
      {t:"Ignoring a junior colleague’s idea because she is new", b:3, why:"The barrier is about the relationship (status), not the idea itself."},
      {t:"A frozen video picture", b:0, why:"A technical problem is an outside barrier. Fix the connection or switch to audio."},
      {t:"Planning your answer while someone is still speaking", b:2, why:"Reply-rehearsing is a mind barrier: your attention moves to your own words."}
    ]},
    {id:"a1u2-l2-x2", after:3, type:"match", q:"Match each barrier to an example.", pairs:[
      ["Selective listening","Noor remembers the raise but not the new targets that came with it","She kept the part she liked and let the rest pass."],
      ["Defensive listening","“Could we check the dates?” sounds to Ben like “You got the dates wrong.”","He hears an attack in a neutral request."],
      ["Reply-rehearsing","Ama prepares her counter-argument while Joel is still explaining","Her attention moves to her own next words."],
      ["Assumption","Diego finishes the speaker’s sentence in his head, and gets it wrong","He filled the gap with what he expected."]
    ]},
    {id:"a1u2-l2-x3", after:3, type:"mcq", q:"In the worked example, why did Lin miss Paolo’s compliment?", options:[
      {t:"Paolo spoke too fast for her to follow every word.", why:"Nothing in the example suggests speed. The problem started in Lin’s mind."},
      {t:"She expected criticism and was planning her defense.", ok:true, why:"An assumption led to defensive listening and reply-rehearsing, so she missed what Paolo actually said."},
      {t:"There was too much noise in the room for her to hear him.", why:"The example has no outside barrier. Everything happened in Lin’s thoughts."},
      {t:"Paolo didn’t say it clearly.", why:"Paolo said it clearly: “your region did better than anyone expected”."}
    ]},
    {id:"a1u2-l2-x4", after:4, type:"mcq", q:"Halfway through a talk, Dmitri has an idea he wants to share later. What is the best way to keep it without losing the speaker?", options:[
      {t:"Repeat the idea to himself until the speaker finishes.", why:"That is reply-rehearsing. His attention stays on his idea, not the talk."},
      {t:"Interrupt right away so he doesn’t forget.", why:"Interrupting stops the speaker and may make him miss the rest. A short note keeps the idea safely."},
      {t:"Write one or two words to hold the idea, then return to the speaker.", ok:true, why:"A short note frees his mind to listen again."},
      {t:"Forget it, because ideas that come during a talk are only distractions.", why:"His idea may be useful. The aim is to keep it without stopping listening."}
    ]},
    {id:"a1u2-l2-x5", after:4, type:"spot", q:"Tap each reply that **checks** the speaker’s meaning before reacting, instead of reacting defensively.", ask:"checks meaning first", parts:[
      "Manager: “Can we go through your report together this afternoon?”\n",
      {t:"“Is something wrong with it?”", flag:false, why:"This is a question, but it jumps to a defensive guess that something is wrong."},
      "\n",
      {t:"“Sure. Is there a part you’d like to focus on?”", flag:true, why:"It agrees and asks what the manager means, without assuming criticism."},
      "\n",
      {t:"“I followed the template exactly.”", flag:false, why:"This defends against an attack that hasn’t happened."},
      "\n",
      {t:"“OK. What would you like us to look at?”", flag:true, why:"It checks the purpose of the meeting first."}
    ]},
    {id:"a1u2-l2-x6", after:6, type:"mcq", q:"Grace is in her first week at a company where people often hint at problems. Her lead says, “The timeline might be a little ambitious.” What is the most useful response?", options:[
      {t:"“Thanks!” and continue as planned.", why:"She may miss a real warning. In many workplaces a hint like this means “please change something”."},
      {t:"“Do you mean we should move the deadline, or cut some work?”", ok:true, why:"She checks what the hint means without assuming. This works in direct and indirect cultures alike."},
      {t:"“Why are you criticizing my plan?”", why:"That is defensive listening. The lead hasn’t said what the problem is yet."},
      {t:"Decide that the lead is being vague on purpose to avoid blame.", why:"That is an assumption about the person. Asking is quicker and fairer."}
    ]},
    {id:"a1u2-l2-x7", after:6, type:"mcq", q:"Which statement about barriers is accurate?", options:[
      {t:"If you miss something said in English, the cause is always your own English.", why:"Native speakers miss things too, because of noise, tiredness, worry and assumptions."},
      {t:"Outside barriers are the only ones you can fix.", why:"Mind barriers can be noticed and managed. That is a large part of the skill."},
      {t:"Many barriers start inside the listener, so the listener can work on them.", ok:true, why:"Assumptions, feelings, selective attention and reply-rehearsing all start inside, and all respond to practice."},
      {t:"Good listeners never have wandering thoughts.", why:"Everyone’s mind wanders. Good listeners notice and return."}
    ]},
    {id:"a1u2-l2-x8", after:7, type:"order", q:"Put the parts of a useful listening plan in order, as in the model answer.", items:[
      {t:"Describe the situation", why:"The plan needs a real, repeated situation to work on."},
      {t:"Name your main barrier and where it starts", why:"Where it starts tells you what kind of fix to use."},
      {t:"Choose two specific actions", why:"Specific actions can be done; wishes can’t."},
      {t:"Decide how you will check if it worked", why:"A check tells you whether to keep the plan or change it."}
    ]}
   ],
   apply:{
    intro:"Use your plan from Your turn 3 in real life. You can try it this week and come back later to finish your notes. Don’t write names or private details about other people.",
    tasks:[
     {t:"Try your listening plan once", how:["Before the situation, read your two actions.","During it, notice the moment your barrier appears. Use your fix.","Afterward, do your check: can you say the main point and two details?"], write:"Situation… My barrier… What I did… Did the check work?…"},
     {t:"A one-day barrier diary", how:["For one day, write a mark each time you notice you stopped listening.","Next to each mark, write O, B, M or P for where the barrier started.","In the evening, count them. Which kind is most common for you?"], write:"O… B… M… P… Most common… One change for tomorrow…"}
    ],
    proof:"Notes on one try of your listening plan, and a one-day count of barriers by type. Reflection: Which barrier surprised you? Which fix was easiest to use?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, section 4.3 “Understanding Listening to Become a Better Communicator”", note:"Optional. The textbook’s five barriers, with examples."},
    {book:"eps", where:"Chapter 2 “Audience Analysis and Listening”, section 2.5 “Listening in Public Speaking Settings”", note:"Optional. Barriers to listening in talks and lectures, and what helps."},
    {book:"susso", where:"Chapter 4 “The Importance of Listening”, Section 4.3 “Why Listening Is Difficult”", note:"Optional. It covers kinds of noise, attention, personal bias and the fear of not understanding (receiver apprehension)."}
   ]
  },
  /* ===================== LESSON 3 · Active listening ===================== */
  {id:"a1u2-l3", title:"Active listening: showing you’re with the speaker", minutes:65,
   hook:{q:"The psychologist Carl Rogers and Richard Farson wrote a short paper called “Active Listening” in 1957. What did they say a listener should listen for?", options:["Mistakes in the speaker’s facts","The speaker’s total meaning: the content and the feeling under it","Only the words, so as to stay objective","The best moment to give advice"], answer:1, reveal:"**Total meaning.** Rogers and Farson asked listeners to hear the content *and* the feeling or attitude under it. They also asked them to respond to feelings when they matter most, and to notice all cues, such as hesitation and tone. They wrote for managers at work, not for therapists. That is why the skill is useful at home, at work and with friends."},
   goals:[
     "Describe active listening as Rogers and Farson did: listen for total meaning, respond to feelings and note all cues",
     "Use attending behavior and minimal encouragers without overdoing them",
     "Reflect content and feeling in short, natural sentences",
     "Tell helpful listener responses from ones that block the speaker"
   ],
   learn:[
    {h:"What active listening is", body:[
      {lead:"Lucía tells two friends the same news: “I got the job in Toronto. I start in May.” One friend says, “Wow, great! Can I visit?” The other pauses and says, “Toronto! That’s big. How are you feeling about it?” Lucía talks to the second friend for an hour."},
      "The first reply is friendly. But it answers only the words. The second reply notices that a move is big news, and that Lucía may have mixed feelings. That is the center of [[active-listening]].",
      "In their 1957 paper, Carl Rogers and Richard Farson described three habits:",
      {list:["**Listen for total meaning.** A message has content and a feeling or attitude under it.","**Respond to feelings.** When the feeling matters more than the facts, answer the feeling.","**Note all cues.** Hesitation, tone, pace, a sigh, a face: all of these carry meaning."]},
      "They also said that technique without real interest does not work. People notice when a listener is following a script. Active listening starts with wanting to understand."
    ]},
    {h:"Attending: being there", body:[
      "Before you say anything, your body shows whether you are listening. [[attending-behavior|Attending behavior]] means the signs that your attention is with the speaker.",
      {list:["Face the speaker, or turn your body toward them.","Put your phone face down or away.","Look at the speaker in a way that is comfortable for both of you.","Let your face respond: surprise, concern, a smile.","Allow a short silence before you answer."]},
      "Eye contact needs care. In many English-speaking workplaces, steady eye contact shows attention. In other places and families, too much direct eye contact can feel rude, especially with an older person or a boss. Some people, including many autistic people, listen best without looking at the speaker’s face. So the rule is not “look at their eyes”. The rule is: show attention in a way that fits the person and the place.",
      {tip:"On the phone, attending is all in your voice. Short sounds and quick, relevant questions show you are there. Typing noises show you are not."}
    ]},
    {h:"Small signals: minimal encouragers", body:[
      "[[minimal-encourager|Minimal encouragers]] are tiny signals that say “go on, I’m with you”: *mm-hm, right, I see, really?, and then?, wow*. Repeating one key word as a question (“Tuesday?”) works the same way. They are a kind of [[backchannel]], the short replies listeners give while someone else holds the turn. An encourager hands the turn straight back without asking for anything specific. A full question such as “What happened when you got there?” is an open question, which comes later in this lesson.",
      "How often people use them differs between people and between languages. Japanese, for example, has a common word for these short listener responses: *aizuchi*. A listener used to giving many signals may seem to interrupt in some English conversations. A listener used to giving few may seem cold. If someone seems to want more or fewer signals from you, adjust.",
      {warn:"Encouragers support listening; they don’t replace it. “Mm-hm” said while you read emails is pseudo-listening (Lesson 1). Also avoid the same word every time. Twelve “yeahs” in a row sound automatic."}
    ]},
    {h:"Reflecting content and feeling", body:[
      "To **reflect** means to say back what you heard, briefly and in your own words. You can reflect two things.",
      {table:[["Reflect…","How it sounds","Example"],["Content","“So…”, “You mean…”","“So the train was canceled and you missed the interview.”"],["Feeling","“You sound…”, “That must be…”","“You sound really frustrated.”"],["Both","“…and that’s…”","“You missed the interview because of a canceled train, and that’s so unfair.”"]]},
      "A reflection is short: one sentence, two at most. It is a **guess**, so say it in a way that lets the speaker correct you. If you are wrong, that is useful too. The speaker can then say what they do mean.",
      ]},
    {h:"Reflecting in practice", body:[
      {ex:"Oluwaseun: I’ve been put on the night shift for three months. I asked for days because of my kids, but they said it’s fair, everyone takes a turn.\n\nReflect content: “So you’re on nights for three months, even though you asked for days.”\nReflect feeling: “That sounds hard, with the kids.”\nReflect both: “Three months of nights when you asked for days. That sounds really hard with the kids.”", label:"Worked example: three ways to reflect"},
      ]},
    {h:"Practice: label the listener’s lines", body:[
      {h:"Your turn 1"},
      "Label each of the listener’s lines as **A** (attending or encourager), **C** (reflecting content), **F** (reflecting feeling), **Q** (a question) or **X** (blocks the speaker). Write your answers in your notes.",
      {ex:"Priya: My landlord wants to sell the apartment.\n(1) Listener: Oh no. Mm-hm?\nPriya: I have two months to find somewhere new.\n(2) Listener: So you need to move by the end of March.\nPriya: Yes, and rents have gone up so much.\n(3) Listener: You sound worried about money.\nPriya: I am. I don’t know where to start.\n(4) Listener: What kind of place are you looking for?\nPriya: Something near my daughter’s school.\n(5) Listener: Oh, my cousin had the same thing last year. It was a nightmare.", label:"Your turn 1: Priya’s news"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** (1) A: it is a sound of concern and an encourager. (2) C: it reflects the content in the listener’s own words. (3) F: it guesses at the feeling under her words. (4) Q: it is an open question that helps her think. (5) X: the listener moves the topic to their cousin. It is meant kindly, but Priya’s problem disappears from the conversation. Lesson 6 calls this a “shift response”."
    ]},
    {h:"Responses that block the speaker", body:[
      "Some responses stop the speaker, even when they are meant well. The list is long because everyone uses these sometimes.",
      {table:[["Blocking response","Example","What the speaker hears"],["Advising too soon","“Just look online.”","“Stop talking. Here’s the answer.”"],["Judging","“Well, you should have saved more.”","“You’re wrong.”"],["Taking over","“Same thing happened to me…”","“My story matters more.”"],["Making light of it","“Don’t worry, it’ll be fine!”","“Your feeling is too big.”"],["Asking for detail too early","“Which agency? What’s the budget?”","“Answer my questions.”"]]},
      "None of these responses is always wrong. Advice is welcome when someone asks for it. A shared story can help **after** the speaker feels heard. The problem is timing. A good order is: **attend, reflect, ask, and only then advise**, if you are asked.",
      ]},
    {h:"Practice: rewrite blocking responses", body:[
      {h:"Your turn 2"},
      "Rewrite each blocking response as a helpful one. Write your new versions in your notes. Use a reflection, a question or both.",
      {ol:["Coworker: “I messed up the presentation. My mind went blank.” Response: “Everyone does that. Forget it.”","Friend: “I’m thinking of quitting my course.” Response: “You should finish what you started.”","Neighbor: “The new bus route takes me forty minutes longer.” Response: “Why don’t you just buy a bike?”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answers to Your turn 2** (yours can differ). (1) “Your mind went blank? That sounds awful in the moment. What happened next?” (2) “You’re thinking of quitting. What’s making you think about it?” (3) “Forty minutes longer, every trip? That’s a lot of extra time. How are you managing?” Each one reflects first and asks second. None of them gives advice nobody asked for."
    ]},
    {h:"Practice: listening out loud", body:[
      "Active listening is learned by doing. In this task, you hear a speaker with pauses. At each pause, you say a listener response out loud.",
      {h:"Your turn 3"},
      "Clip 1 plays below. Taini talks about a change at work and stops three times, for about 7 seconds each. At each pause, say a different kind of response out loud. If you need more time, pause the player. Then open the Speaking Lab and record all three responses in order, plus one sentence that sums up her message: about 60 seconds in all.",
      {ex:"Clip 1 plays here. Taini speaks and pauses three times (about 7 seconds each). At each pause, give a different response: (1) an encourager, (2) a reflection of content or feeling, (3) an open question.", label:"Clip 1 (audio)", listen:"a1u2-l3-a1"},
      {lab:"speak", task:"a1u2-l3-s1", textLabel:"Prompt card", prompt:"Taini has told you about the new check-in screens (Clip 1). Record your three responses in order: an encourager, a reflection, and an open question. Then add one sentence that reflects her whole message. About 60 seconds in all.", text:"**At pause 1:** an encourager.\n\n**At pause 2:** a reflection of what she said or how she feels, in your own words.\n\n**At pause 3:** an open question about her situation.\n\n**At the end:** one sentence that sums up her whole message. No advice.", seconds:60, rubric:["My encourager sounded natural, not automatic","My reflection was in my own words and short","My reflection named a feeling or a key fact (the extra training work, not being asked)","My question was open and about her situation","I gave no advice","My final sentence summed up her message"], model:"So you’re training every patient on top of your normal job, and nobody asked you first."},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"(1) “Oh, really? Mm-hm.”\n(2) “So you’re training every patient on top of your normal job, and nobody asked you first.”\n(3) “What would you have said if they had asked the front desk?”\nWhole message: “It sounds like you’re fine with the screens, but frustrated that the people doing the work weren’t asked.”", label:"Model answer to Your turn 3", listen:"a1u2-l3-a2"},
      "Notice the last line. Taini says she is “not against the screens”. A careless listener might reflect “You hate the new screens”, which is wrong. A good reflection keeps her real position: the screens are fine; the process was not."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Parroting: repeating the speaker’s exact words","Use your own words, and keep it short"],["Reflecting after every sentence","Reflect at natural pauses, about once per main point"],["Saying “I understand” without showing it","Show it: reflect a detail or a feeling"],["Telling people what they feel: “You’re angry.”","Make it a guess: “You sound angry. Is that right?”"],["Following one rule for eye contact everywhere","Show attention in a way that fits the person and the place"]]}
    ]},
    {h:"Key words", body:[
      {terms:["active-listening","attending-behavior","minimal-encourager","backchannel"]}
    ]}
   ],
   try:[
    {id:"a1u2-l3-x1", after:0, type:"mcq", q:"According to Rogers and Farson, what does “listening for total meaning” mean?", options:[
      {t:"Remembering every word exactly", why:"Exact memory isn’t the point. Total meaning is about the content and the feeling under it."},
      {t:"Hearing the content and the feeling or attitude under it", ok:true, why:"Their example was a machinist who says he is “finally finished with that damned lathe setup”. The extra words carry a feeling that the plain fact doesn’t."},
      {t:"Checking whether the facts are true", why:"That is critical listening (Lesson 7). It matters, but it isn’t what Rogers and Farson meant here."},
      {t:"Waiting until the speaker has said everything before you react", why:"Waiting helps, but total meaning is about what you listen for, not when."}
    ]},
    {id:"a1u2-l3-x2", after:1, type:"mcq", q:"Wei listens to his manager with his eyes on the table, as he was taught to do with seniors. His new colleague thinks Wei is not listening. What is the best advice?", options:[
      {t:"Wei is being rude, and he must learn to look people in the eye at work.", why:"His habit shows respect where he learned it. The rule is to show attention in a way that fits the person and the place."},
      {t:"Wei can show attention in other ways, such as nods and reflections.", ok:true, why:"Attention can be shown in many ways. Reflecting content shows it more clearly than eye contact does."},
      {t:"The colleague is wrong, so Wei should change nothing.", why:"Wei can’t control the colleague’s view, but he can add other signals so his attention is clear."},
      {t:"Eye contact doesn’t matter in any culture.", why:"It matters a lot to many people. It just doesn’t mean the same thing everywhere."}
    ]},
    {id:"a1u2-l3-x3", after:2, type:"spot", q:"Tap each **minimal encourager** in the listener’s lines.", ask:"is a minimal encourager", parts:[
      "Speaker: So I got to the station, and the train was gone.\nListener: ",
      {t:"“Oh no.”", flag:true, why:"This is a tiny signal of concern that keeps the speaker going."},
      "\nSpeaker: And the next one was in two hours.\nListener: ",
      {t:"“Two hours?”", flag:true, why:"Repeating one surprising detail as a question is a minimal encourager."},
      "\nSpeaker: So I called a taxi, and it cost a fortune.\nListener: ",
      {t:"“You should have checked the schedule first.”", flag:false, why:"That is judging, a blocking response. It doesn’t encourage the speaker to go on."},
      "\nSpeaker: Yeah. Anyway, I got there.\nListener: ",
      {t:"“What happened when you arrived?”", flag:false, why:"This is a full open question that asks for something specific. An encourager like “and then?” only hands the turn back."}
    ]},
    {id:"a1u2-l3-x4", after:3, type:"mcq", q:"Ana: “I’ve applied for eleven jobs and heard nothing back.” Which response reflects **feeling**?", options:[
      {t:"“Eleven applications, and no replies.”", why:"This reflects content: the facts she gave."},
      {t:"“That sounds really discouraging.”", ok:true, why:"It names a likely feeling, and “sounds” makes it a guess she can correct."},
      {t:"“Have you tried changing your résumé?”", why:"This is advice, offered before she has asked for it."},
      {t:"“Which companies?”", why:"This is a closed request for detail. It may come later, but it doesn’t reflect anything yet."}
    ]},
    {id:"a1u2-l3-x5", after:3, type:"mcq", q:"Kemal says: “The new software is OK, I suppose. It just takes me twice as long to do the same reports.” Which reflection is most accurate?", options:[
      {t:"“So the new software is a disaster and you hate using it.”", why:"It is too strong. He says it is “OK”. A reflection must keep the speaker’s real position."},
      {t:"“It’s fine, but the reports take you twice as long now.”", ok:true, why:"It keeps both parts: his mild view of the software and the real problem, time."},
      {t:"“The new software is OK, I suppose.”", why:"That is parroting. It uses his exact words, and only half of them."},
      {t:"“You should ask your manager for some training on it.”", why:"That is advice, not a reflection."}
    ]},
    {id:"a1u2-l3-x6", after:7, type:"match", q:"Match each blocking response to what the speaker may hear.", pairs:[
      ["“Just look online.”","“Stop talking. Here’s the answer.”","Advice given too soon closes the conversation."],
      ["“You should have saved more.”","“You’re wrong.”","Judging turns listening into a verdict."],
      ["“Same thing happened to me…”","“My story matters more.”","Taking over moves the attention to the listener."],
      ["“Don’t worry, it’ll be fine!”","“Your feeling is too big.”","Making light of it can feel like dismissal."]
    ]},
    {id:"a1u2-l3-x7", after:9, type:"order", q:"Put these listener moves in a helpful order for a friend who is upset.", items:[
      {t:"Attend: stop what you’re doing and turn toward them", why:"Attention comes first. Without it, the rest sounds automatic."},
      {t:"Reflect what you heard: content and feeling", why:"Reflecting shows you understood and lets them correct you."},
      {t:"Ask an open question", why:"A question helps them think further about their situation."},
      {t:"Offer advice, if they ask for it", why:"Advice comes last, and only when it is wanted."}
    ]},
    {id:"a1u2-l3-x8", after:11, type:"mcq", q:"Which response to Taini is a reflection that changes her meaning?", options:[
      {t:"“So you’re against the new screens.”", ok:true, why:"She said she is not against the screens. Her problem is the extra work and not being asked."},
      {t:"“So nobody asked the front desk first.”", why:"That is accurate. She said she wished someone had talked to the front desk."},
      {t:"“You’re worried about some of the older patients.”", why:"That is a fair reflection. She said some older patients will hate the screens."},
      {t:"“You have to train patients on top of your normal work.”", why:"That is accurate content from her second part."}
    ]}
   ],
   apply:{
    intro:"Practice active listening with people you already talk to. You can do this over the next few days and come back to finish your notes. Don’t write down private details about anyone.",
    tasks:[
     {t:"One conversation, three reflections", how:["In one everyday conversation, aim to reflect three times: once content, once feeling, once both.","Keep each reflection short. Make it a guess the speaker can correct.","Notice what the speaker does after each one."], write:"Situation (no names)… My three reflections… What the speaker did next…"},
     {t:"Hold back the advice", how:["The next time someone tells you about a problem, give no advice until they ask for it, or until you have reflected twice.","If you want to help, ask: “Do you want ideas, or do you just want to talk it through?”"], write:"What happened… Did they ask for advice?… How it felt to wait…"}
    ],
    proof:"Notes on one conversation with three reflections, and notes on one time you held back advice. Reflection: Did any reflection get corrected? What did the speaker say more about when you reflected a feeling?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, section 4.4 “Becoming A Better Listener”, part 4.4.2 “Conversations with Friends and Family”", note:"Optional. Everyday listening with people close to you."}
   ]
  },
  /* ===================== LESSON 4 · Paraphrasing and summarizing ===================== */
  {id:"a1u2-l4", title:"Paraphrasing and summarizing out loud", minutes:60,
   hook:{q:"A colleague explains a problem for two minutes. You say, “So the order is late because the supplier changed the part. Did I get that right?” What is the main benefit of the last question?", options:["It sounds polite, but does nothing else","It lets the speaker correct you before anyone acts on a mistake","It shows you are smarter than the speaker","It gives you time to think of advice"], answer:1, reveal:"**It invites a correction.** A spoken paraphrase is a test of your understanding, and the check-back question lets the speaker mark the test. If you are wrong, you find out now, not when the wrong part arrives. If you are right, the speaker knows the message arrived."},
   goals:[
     "Paraphrase a spoken message in your own words, shorter, without changing its meaning",
     "Summarize a longer message as a main point, key details and a next step",
     "Use a check-back question so the speaker can correct you",
     "Avoid parroting, distorting and adding your own opinion"
   ],
   learn:[
    {h:"Two tools: paraphrase and summary", body:[
      {lead:"Lesson 3 used short reflections. This lesson gives you two bigger tools for the same job: showing, and checking, what you understood."},
      "A [[spoken-paraphrase]] says one point back in your own words. It is about the same size as the original, or shorter. A [[spoken-summary]] takes a longer message and keeps only the main point, a few key details and what happens next.",
      {table:[["","Paraphrase","Summary"],["Covers","One point","A whole message or meeting"],["Length","One or two sentences","Often 20–60 seconds"],["Typical start","“So you’re saying…”","“So, to sum up…”"],["Typical use","During a conversation","At the end of a talk, call or meeting"]]},
      ]},
    {h:"Checking, and the written versions", body:[
      "Both end the same way: with a [[check-back]] question such as “Is that right?” or “Did I miss anything?”",
      "Unit 4 of the Research Skills track teaches written [[paraphrase|paraphrase]] and summary for essays. The spoken versions follow the same idea (your own words and the true meaning), but they are shorter, faster and always open to correction."
    ]},
    {h:"A good spoken paraphrase", body:[
      "A good spoken paraphrase does four things.",
      {ol:["It keeps the speaker’s **meaning**, including how strong or weak their view is.","It uses **your own words**, not a copy.","It is **shorter** than what they said.","It ends with a **check-back** the speaker can answer easily."]},
      ]},
    {h:"Four ways to say it back", body:[
      {ex:"Mei (team lead): The client liked the design, mostly. They want the logo bigger, and they’re not sure about the green. But they don’t want to change the layout at all, because their boss already approved it.\n\nParroting: “The client liked the design, mostly, and they want the logo bigger…”\nDistorting: “So they didn’t like the design.”\nAdding an opinion: “So they want changes, which is annoying after all our work.”\nGood paraphrase: “So the layout stays as it is. We make the logo bigger and maybe change the green. Is that right?”", label:"Worked example: four ways to say it back"},
      "The good paraphrase puts the most useful fact first (the layout stays) and keeps the speaker’s doubt (“maybe change the green”). It doesn’t judge. It ends with a question.",
      {tip:"Useful openers: “So…”, “So you mean…”, “In other words…”, “If I understand you…”, “Let me check I’ve got this…”. Use different ones, so you don’t sound like a machine."}
    ]},
    {h:"Practice: paraphrase three points", body:[
      {h:"Your turn 1"},
      "Write a spoken paraphrase, one or two sentences with a check-back, for each statement. Write them in your notes.",
      {ol:["Neighbor: “The recycling truck now comes on Wednesdays, not Mondays, but only every other week, starting next month.”","Coworker: “I can probably finish the report by Thursday, but only if Kwame sends me the numbers by Tuesday.”","Teacher: “Your son’s reading is fine. It’s his writing that needs work, especially spelling.”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answers to Your turn 1** (yours will differ). (1) “So from next month, recycling is every other Wednesday. Have I got that right?” (2) “So Thursday is possible, if Kwame’s numbers come by Tuesday. Is that it?” (3) “So reading is OK, and the main thing to work on is writing, mostly spelling. Is that right?”",
      "Check two things in your versions. Did you keep the conditions (“only every other week”, “only if”)? Did you keep the strength of the view (“probably”)? Losing a condition or a “probably” is the most common way a paraphrase changes the meaning."
    ]},
    {h:"A good spoken summary", body:[
      "A summary answers the question: **what does someone who missed this need to know?** Use a simple frame.",
      {table:[["Part","Question it answers","Example"],["Main point","What is this about, in one sentence?","“The office is moving to the fourth floor.”"],["Key details","What are the two or three facts that matter?","“It’s on June 3. Pack your desks by Friday.”"],["Next step","What happens now, and who does it?","“IT will move the computers.”"]]},
      "Start with the main point. Many people start at the beginning of the story and run out of time before they reach the point. Your listener can always ask for more detail. They can’t easily ask for the point if you never give it.",
      ]},
    {h:"From 80 words to 30", body:[
      {ex:"Long message (Rafael, building manager): “Hi all, so as some of you know we’ve had problems with the elevator for a few weeks, and the company came yesterday and they’ve said it needs a new motor, which they have to order from abroad, so it’ll be about three weeks. In the meantime, please use the stairs, and if anyone needs help with shopping or heavy things, there’s a sign-up sheet in the lobby, and some of the younger residents have offered to help. Sorry about this.”\n\nSummary: “The elevator is out for about three weeks while they get a new motor. Use the stairs. If you need help carrying things, there’s a sign-up sheet in the lobby.”", label:"Worked example: an 80-word message in 30 words"},
      {h:"Your turn 2"},
      "Read the message below. Write a summary in **no more than 35 words**: main point, two key details, next step. Then add a check-back question.",
      {ex:"Dr. Mensah: “Good news first: your blood tests look normal. The only thing is that your vitamin D is a bit low, which is very common in winter. I’d like you to take a supplement, one thousand units a day, for three months. Then we’ll test again in April. No need to change anything else.”", label:"Your turn 2: the doctor’s message"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answer to Your turn 2:** “So the tests are normal except low vitamin D. I take a thousand units a day for three months, and we test again in April. Is that right?” (28 words)",
      "Compare your version. The main point comes first (“normal except low vitamin D”). The dose and the date are kept exactly, because numbers are where mistakes hurt. “Very common in winter” is left out: it is reassuring, but you don’t need it to act."
    ]},
    {h:"Practice: summarize a spoken message", body:[
      "Now do the same with your ears only. You will hear a message once, then summarize it aloud.",
      {h:"Your turn 3"},
      "Clip 1 plays below. Hana, a nurse at a clinic, explains a change to her team. Listen once. Then record a spoken summary of 30 seconds or less, as if telling a colleague who missed it. End with a check-back question for Hana.",
      {ex:"Clip 1 plays here: Hana explains a change at the clinic. Listen once, then record your summary.", label:"Clip 1 (audio)", listen:"a1u2-l4-a1"},
      {lab:"speak", task:"a1u2-l4-s1", prompt:"A colleague missed Hana’s update (Clip 1). Summarize it for them in 30 seconds or less. Then ask Hana a check-back question.", seconds:40, rubric:["I started with the main point: what is changing","I gave the new hours and when the change starts","I said what happens outside the new hours, including any exception","I used my own words","I ended with a check-back question","I stayed under about 30 seconds for the summary"], model:"Quick recap of Hana’s update, since you missed it."},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“From Monday, walk-ins are only from eight to ten. After that, patients need an appointment, online or at the desk. But urgent cases are still seen, so we don’t turn away anyone who looks unwell. There’ll be a sign on the door by Friday.”\nCheck-back to Hana: “So after ten, an urgent patient without an appointment is still seen. Is that right?”", label:"Model answer to Your turn 3", listen:"a1u2-l4-a2"},
      "The reason for the change (crowded mornings) is useful but optional. The exception for urgent patients is not optional: leaving it out could lead someone to turn away a sick person. When you summarize, keep anything that changes what people **do**."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Parroting the speaker’s exact words","Use your own words; shorter is better"],["Dropping a condition (“only if”, “every other week”)","Listen for if, unless, only, except; keep them when they change what people do"],["Making the view stronger or weaker (“probably” becomes “definitely”)","Keep the speaker’s level of certainty"],["Starting the summary at the beginning of the story","Start with the main point"],["Adding your opinion inside the paraphrase","Paraphrase first; give your view after, clearly marked as yours"],["Skipping the check-back","End with a short question the speaker can answer"]]}
    ]},
    {h:"Key words", body:[
      {terms:["spoken-paraphrase","spoken-summary","check-back"]}
    ]}
   ],
   try:[
    {id:"a1u2-l4-x1", after:0, type:"sort", q:"Is each one a **paraphrase** or a **summary**?", buckets:["Paraphrase","Summary"], items:[
      {t:"“So you’d prefer Tuesday because Monday is busy?”", b:0, why:"It says back one point, in about the same length."},
      {t:"“To sum up the meeting: the budget is approved, Ana leads the project, and we meet again on the 9th.”", b:1, why:"It takes a whole meeting and keeps the main point, key details and next step."},
      {t:"“In other words, the price includes delivery.”", b:0, why:"It says back one point, in the listener’s own words."},
      {t:"“So, overall: the trip is on, we leave at six, and everyone brings their own lunch.”", b:1, why:"It condenses a longer message into its main parts."}
    ]},
    {id:"a1u2-l4-x2", after:2, type:"mcq", q:"Fatima says: “I might be able to help on Saturday, if my sister can watch the kids.” Which paraphrase keeps her meaning?", options:[
      {t:"“Great, so you’ll help on Saturday.”", why:"This drops both the “might” and the condition. Fatima hasn’t promised."},
      {t:"“So Saturday could work, if your sister can take the kids?”", ok:true, why:"It keeps the uncertainty and the condition, in new words, and checks."},
      {t:"“I might be able to help on Saturday, if my sister can watch the kids.”", why:"That is parroting. It uses her exact words."},
      {t:"“So you can’t help on Saturday.”", why:"This turns a maybe into a no."}
    ]},
    {id:"a1u2-l4-x3", after:3, type:"match", q:"Match each response to the problem it has.", pairs:[
      ["“So they hated the design.” (They said they liked it, mostly.)","Distorting the meaning","It changes the speaker’s view."],
      ["“So they want changes, which is so annoying.”","Adding an opinion","The listener’s view gets mixed into the paraphrase."],
      ["“The client liked the design, mostly, and they want the logo bigger…”","Parroting","It copies the speaker’s words."],
      ["“So the layout stays, the logo gets bigger, and maybe the green changes.”","No problem: a good paraphrase","It keeps the meaning and the doubt, in fewer words."]
    ]},
    {id:"a1u2-l4-x4", after:5, type:"mcq", q:"Why is “probably” important to keep in a paraphrase?", options:[
      {t:"It isn’t; small words like that can be left out.", why:"Leaving it out turns a likely result into a promise. Others may act on that."},
      {t:"It shows how sure the speaker is, which changes what others expect.", ok:true, why:"Certainty is part of the meaning. “Probably Thursday” and “Thursday” lead to different plans."},
      {t:"It makes the paraphrase longer, and longer answers sound more polite.", why:"Length isn’t the reason. Meaning is."},
      {t:"Because a paraphrase must use the speaker’s exact words.", why:"A paraphrase uses your own words. But it keeps the meaning, including how sure the speaker is."}
    ]},
    {id:"a1u2-l4-x5", after:6, type:"order", q:"Put the parts of a spoken summary in the recommended order.", items:[
      {t:"The main point in one sentence", why:"Starting with the point means the listener has it even if you are interrupted."},
      {t:"Two or three key details", why:"Details support the point: dates, numbers, places."},
      {t:"The next step and who does it", why:"This tells people what to do now."},
      {t:"A check-back question", why:"It lets the speaker correct anything you got wrong."}
    ]},
    {id:"a1u2-l4-x6", after:6, type:"spot", q:"Kofi summarizes a message for his team. Tap the parts that could be **left out** of a short summary.", ask:"could be left out", parts:[
      {t:"“The parking lot is closed all next week”", flag:false, why:"This is the main point. Keep it."},
      ", ",
      {t:"“because, as you know, they’ve been talking about repainting the lines for ages”", flag:true, why:"This is background that doesn’t change what anyone does."},
      ". ",
      {t:"“Park at the church on Green Street”", flag:false, why:"This is the action people need."},
      ", ",
      {t:"“which is where my cousin got married, actually”", flag:true, why:"This is a personal aside. Nobody needs it to act."},
      ". ",
      {t:"“Show your staff card at the gate.”", flag:false, why:"This is a key detail. Without it, people may be turned away."}
    ]},
    {id:"a1u2-l4-x7", after:8, type:"mcq", q:"In Dr. Mensah’s message, why does the model summary keep “a thousand units a day for three months” exactly?", options:[
      {t:"A wrong number here could cause real harm.", ok:true, why:"A wrong dose or time is the costliest error in this message."},
      {t:"Doctors like patients to repeat their exact words.", why:"The summary is in the patient’s own words. Only the numbers are kept exactly."},
      {t:"It makes the summary longer and more polite.", why:"The goal is a short summary. The numbers are kept because they matter."},
      {t:"Because “very common in winter” was left out.", why:"That is a separate choice. Background can go; numbers needed to act must stay."}
    ]},
    {id:"a1u2-l4-x8", after:10, type:"mcq", q:"A colleague summarizes Hana’s update as: “Walk-ins are now only from eight to ten. After that, you need an appointment.” What important point is missing?", options:[
      {t:"The reason: the mornings were far too crowded", why:"The reason is useful, but leaving it out doesn’t change what staff do."},
      {t:"Urgent patients are still seen after ten", ok:true, why:"Without it, staff might turn away someone who is unwell. Keep anything that changes what people do."},
      {t:"Hana’s name", why:"The colleague knows who gave the update. It doesn’t change any action."},
      {t:"That patients waited over an hour", why:"That is background for the reason, not an instruction."}
    ]}
   ],
   apply:{
    intro:"Use paraphrase and summary in real conversations this week. You can come back later to finish your notes. Don’t write down private details.",
    tasks:[
     {t:"Paraphrase before you act", how:["The next time someone gives you instructions (at work, at a store, on the phone), paraphrase them before you act.","End with a check-back: “Is that right?”","Notice whether the speaker corrects or adds anything."], write:"The instructions (no names)… My paraphrase… Did they correct or add anything?…"},
     {t:"Summarize for someone who missed it", how:["After a meeting, class, call or family conversation, tell someone who wasn’t there what happened, in 30 seconds or less.","Use the frame: main point, key details, next step.","Ask them afterward: “Was anything unclear?”"], write:"Main point… Details… Next step… What they asked…"}
    ],
    proof:"Notes on one paraphrase you used before acting, and one spoken summary for someone who missed something. Reflection: Did a check-back catch a mistake? Where did you start your summary?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, section 4.4 “Becoming A Better Listener”", note:"Optional. Includes advice on checking what you heard."}
   ]
  },
  /* ===================== LESSON 5 · Questions that help you listen ===================== */
  {id:"a1u2-l5", title:"Questions that help you listen", minutes:60,
   hook:{q:"In a 2017 study, people chatted online with strangers for 15 minutes. Some were asked to ask many questions; others, only a few. What did the researchers find?", options:["People who asked more questions were liked more","People who asked more questions seemed nosy and were liked less","The number of questions made no difference","Only closed questions made people liked"], answer:0, reveal:"**People who asked more questions were liked more**, by the person they talked to. Karen Huang and her colleagues at Harvard found that **follow-up questions**, ones that build on what the other person just said, mattered most. A follow-up question proves you listened. This lesson shows which questions help you understand, and which ones get in the way."},
   goals:[
     "Use open, closed, probing, clarifying and follow-up questions for different jobs",
     "Move from open to closed questions with a question funnel",
     "Avoid stacked, leading and blaming questions",
     "Ask questions that show you listened"
   ],
   learn:[
    {h:"Questions are part of listening", body:[
      {lead:"A good question can only come from listening. “What did you do on the weekend?” could be asked by anyone. “You said you went hiking. Where did you go?” could only be asked by someone who heard the answer."},
      "This lesson covers five kinds of question. You may know some names from other units. Here they are used for listening in everyday life, not for surveys or research interviews.",
      ]},
    {h:"Five kinds of question", body:[
      {table:[["Kind","What it does","Example"],["Open","Invites a long answer","“How did the interview go?”"],["Closed","Gets a short fact: yes/no or one word","“Is it on Monday?”"],["Probing","Asks for more on one point","“What do you mean by ‘messy’?”"],["Clarifying","Fixes something you missed or are unsure of","“Did you say fifteen or fifty?”"],["Follow-up","Builds on what they just said","“You mentioned your manager. How did she react?”"]]},
      "**Open questions** often start with *how*, *what* or *tell me about*. **Closed questions** often start with *is*, *are*, *do*, *did*, *can*, *will* or *which*. Neither kind is better. They do different jobs."
    ]},
    {h:"Open and closed: different jobs", body:[
      "Open questions are good at the start, when you don’t yet know what matters. They let the speaker choose what to say. Closed questions are good at the end, when you need to confirm a fact.",
      {ex:"Closed questions too early:\nYou: “Was the meeting OK?”\nAbebe: “Yes.”\nYou: “Did they decide?”\nAbebe: “Not really.”\nYou: “OK.”\n\nOpen first, then closed:\nYou: “How was the meeting?”\nAbebe: “Long. They argued about the budget, and in the end they asked me to compare three suppliers.”\nYou: “Three suppliers? Which ones?” (closed, to confirm a fact)", label:"Worked example: open first"},
      "In the first version, the listener learns almost nothing. In the second, one open question gets the main news, and a closed question checks a detail.",
      {tip:"Some closed questions are open questions in disguise. “Can you tell me what happened?” is technically yes/no, but everyone hears it as an invitation to explain. Polite English uses this form a lot."}
    ]},
    {h:"Probing and clarifying", body:[
      "A [[probe-question|probing question]] asks the speaker to go deeper on one point: “What happened next?”, “Can you give me an example?”, “What do you mean by ‘difficult’?” The last one is useful whenever someone uses a vague word. *Difficult*, *messy*, *soon* and *a few* can mean very different things to different people.",
      "A clarifying question repairs something you didn’t catch or aren’t sure about. Unit 4 of Academic Language calls it a [[clarification-request]]. Make it easy to answer by saying the part you **did** get.",
      {table:[["Less helpful","More helpful"],["“What?”","“Sorry, you’re meeting on Thursday at… what time?”"],["“I don’t understand.”","“When you say ‘the old system’, do you mean the paper forms?”"],["“Can you repeat?”","“Did you say thirteen or thirty?”"]]},
      "The helpful versions show exactly where the gap is. The speaker only has to fill that gap, not repeat everything.",
      {h:"Your turn 1"},
      "Write the kind of each question: **O** (open), **C** (closed), **P** (probing), **CL** (clarifying) or **F** (follow-up). Some questions use the same words for different jobs, so think about what each one does here.",
      {ol:["“How are you finding the new job?”","“Sorry, was that room 214 or 240?”","“You said your team is ‘a bit chaotic’. What does that look like?”","“Do you start at nine?”","“Earlier you mentioned your sister lives nearby. Does she help with the kids?”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** (1) O: it is an open start. (2) CL: it repairs a number the listener isn’t sure of. (3) P: it asks for more on one vague phrase. (4) C: it asks for a yes or no answer. (5) F: it builds on something said earlier. It is also a closed question in form. A follow-up question can be open or closed; what makes it a follow-up is that it uses what the speaker said."
    ]},
    {h:"The question funnel", body:[
      "A useful pattern is the [[question-funnel]]: start wide, then narrow. Like a funnel, you begin with a big opening and end with a small, exact point.",
      {ol:["**Open**: “How’s the move going?”","**Probing or follow-up**: “You said the movers canceled. What happened?”","**Clarifying**: “So they can come on the 12th, not the 10th?”","**Closed, to confirm**: “Do you still want help on Saturday?”"]},
      "The funnel works in many settings: a doctor taking a history, a manager hearing about a problem, a friend hearing news. Starting with a closed question skips the first two steps, and you may never find out what matters most to the speaker.",
      {key:"Use open questions to explore, probing questions to go deeper, clarifying questions to fix gaps and closed questions to confirm."}
    ]},
    {h:"Questions that get in the way", body:[
      "Some questions make listening harder, for the speaker and for you.",
      {list:["**[[stacked-question|Stacked questions]]**: several questions at once. “How was the trip, did you see the museum, and was the hotel OK?” The speaker answers the last one and the rest are lost.","**[[leading-question|Leading questions]]**: questions that suggest the answer. “You weren’t happy with that, were you?” The speaker may just agree.","**Blaming “why” questions**: “Why did you do that?” can sound like an accusation, especially in a tense moment. “What led to that choice?” or “What were you thinking about when…?” asks the same thing more gently.","**Fake questions**: advice dressed as a question. “Have you thought about just quitting?” is a suggestion, not curiosity."]},
      {h:"Your turn 2"},
      "Rewrite each question so it helps the speaker. Write your versions in your notes.",
      {ol:["“Did the doctor say what it was, and do you need tests, and are you OK to work?”","“You must have been furious, right?”","“Why didn’t you tell me sooner?”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answers to Your turn 2** (yours can differ). (1) Ask one at a time, starting open: “What did the doctor say?” Then follow up on what you hear. (2) A question that doesn’t lead: “How did you feel about it?” (3) A less blaming question: “What made it hard to bring up earlier?” Each new version leaves the answer to the speaker."
    ]},
    {h:"Practice: four questions out loud", body:[
      "Follow-up questions show you were listening, as the Huang study found. In this task, you build a funnel from what a speaker actually says.",
      {h:"Your turn 3"},
      "Clip 1 plays below. Your neighbor Sione tells you about a plan. Listen once. Then record four questions in funnel order: open, probing or follow-up, clarifying, and closed to confirm. Each question must use something Sione said.",
      {ex:"Clip 1 plays here: Sione talks about a plan. Listen once, then record four questions.", label:"Clip 1 (audio)", listen:"a1u2-l5-a1"},
      {lab:"speak", task:"a1u2-l5-s1", prompt:"Sione has told you about the community garden (Clip 1). Ask him four questions in funnel order: open, probing or follow-up, clarifying, closed to confirm.", seconds:60, rubric:["My first question was open","My second question followed up on something Sione said","My third question clarified a detail (a number, a date or a place)","My last question was closed and confirmed something","I asked one question at a time, not stacked","None of my questions suggested the answer"], model:"You said water is the hard part. What will you do if the bakery says no?"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Open: “That sounds great. How did the idea start?”\nFollow-up: “You said water is the hard part. What will you do if the bakery says no?”\nClarifying: “Did you say the meeting is on the twenty-first?”\nClosed: “Is it OK if I come just to listen the first time?”", label:"Model answer to Your turn 3", listen:"a1u2-l5-a2"},
      "Each question uses something from the clip: the plan, the water problem, the date. Compare yours. If one of your questions could be asked without hearing Sione at all, rewrite it so it uses something he said."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Starting with closed questions","Ask open questions first, and use closed questions to confirm"],["Asking two or three questions at once","Ask one question, then listen to the answer"],["Saying “What?” when you missed something","Say the part you got, then ask for the gap"],["Asking “why” in a tense moment","Try “What led to…?” or “What made it hard to…?”"],["Asking questions to show off or to give advice","Ask to understand; give advice only if asked"],["Asking the next question on your list, not about the answer","Follow up on what they just said"]]}
    ]},
    {h:"Key words", body:[
      {list:["**Open question:** a question that invites a longer answer the speaker shapes, such as “How did the interview go?”","**Closed question:** a question that gets a short fact, often yes/no or one word, such as “Is it on Monday?”"]},
      {terms:["question-funnel","follow-up-question","stacked-question","leading-question"]}
    ]}
   ],
   try:[
    {id:"a1u2-l5-x1", after:1, type:"sort", q:"Is each question **open** or **closed**?", buckets:["Open","Closed"], items:[
      {t:"“How did you get into nursing?”", b:0, why:"“How” invites a longer answer the speaker shapes."},
      {t:"“Is the clinic open on Sundays?”", b:1, why:"It asks for yes or no."},
      {t:"“What’s the hardest part of the job?”", b:0, why:"“What” plus a broad topic invites explanation."},
      {t:"“Which bus do you take?”", b:1, why:"It asks for one short fact."},
      {t:"“Tell me about your first week.”", b:0, why:"That is not a question in form, but it opens the floor."},
      {t:"“Did you like it?”", b:1, why:"It invites yes or no, though a speaker may add more."}
    ]},
    {id:"a1u2-l5-x2", after:3, type:"mcq", q:"A pharmacist says, “Take two tablets every… hours with food.” You missed the number. What is the most helpful question?", options:[
      {t:"“What?”", why:"It doesn’t show where the gap is, so the pharmacist may repeat everything or the wrong part."},
      {t:"“Sorry, two tablets every how many hours?”", ok:true, why:"It repeats what you heard and asks only for the missing part."},
      {t:"“I don’t understand.”", why:"The pharmacist can’t tell what you didn’t understand."},
      {t:"“Can you write the whole thing down for me, please?”", why:"Asking for it in writing can help with medicine. But first, ask for the exact part you missed."}
    ]},
    {id:"a1u2-l5-x3", after:3, type:"mcq", q:"Your colleague says the project is “a bit behind”. Which is a probing question?", options:[
      {t:"“Is it behind?”", why:"That is closed, and it only repeats what she said."},
      {t:"“What does ‘a bit behind’ mean in days or weeks?”", ok:true, why:"It asks for more on one vague phrase, which can mean very different things."},
      {t:"“Why is it always late when your team is in charge?”", why:"This is a blaming question, and it assumes a pattern."},
      {t:"“OK, thanks.”", why:"That is not a question. It ends the topic."}
    ]},
    {id:"a1u2-l5-x4", after:5, type:"order", q:"Put these questions in **funnel** order. Yuki is helping a friend who is unhappy at work.", items:[
      {t:"“How are things at work these days?”", why:"Open: it lets the friend choose what matters."},
      {t:"“You said the new schedule is the problem. What changed?”", why:"Follow-up and probing: it goes deeper on what the friend raised."},
      {t:"“So you now work every second Saturday?”", why:"Clarifying: it checks a detail."},
      {t:"“Would it help if I looked at the schedule with you?”", why:"Closed: it confirms a next step."}
    ]},
    {id:"a1u2-l5-x5", after:6, type:"match", q:"Match each question to its problem.", pairs:[
      ["“Was it fun, who was there, and did you stay late?”","Stacked question","It asks three questions at once, so the speaker can only answer one well."],
      ["“You didn’t like the food, did you?”","Leading question","It suggests the answer the speaker should give."],
      ["“Why on earth did you send that email?”","Blaming question","In this form, “why” sounds like an accusation."],
      ["“Have you thought about just talking to HR?”","Advice as a question","It is a suggestion, not curiosity."]
    ]},
    {id:"a1u2-l5-x6", after:6, type:"mcq", q:"Which rewrite of “Why were you late again?” is least likely to sound like blame?", options:[
      {t:"“Why are you always late?”", why:"“Always” makes it worse: it turns one event into a judgment about the person."},
      {t:"“What happened this morning?”", ok:true, why:"It asks about the situation, openly, without assuming fault."},
      {t:"“You were late again, weren’t you?”", why:"This is a leading question, and it still blames."},
      {t:"“Is there a reason you can’t be on time?”", why:"It sounds like a question, but it is still an accusation."}
    ]},
    {id:"a1u2-l5-x7", after:8, type:"mcq", q:"Sione says the hard part is water, because the lot has no tap. Which question is a **follow-up question**?", options:[
      {t:"“Do you like gardening?”", why:"It could be asked without hearing anything Sione said."},
      {t:"“What will you do if the bakery says no to the water?”", ok:true, why:"It builds directly on the water problem he described."},
      {t:"“How’s your week going?”", why:"It changes the topic and ignores his plan."},
      {t:"“What vegetables do people usually grow in community gardens?”", why:"It is about gardens in general, not about anything Sione said."}
    ]},
    {id:"a1u2-l5-x8", after:8, type:"mcq", q:"What did Huang and colleagues (2017) find about follow-up questions?", options:[
      {t:"They made the asker seem nosy and less likable.", why:"The study found the opposite in one-to-one chats."},
      {t:"They were especially linked to liking.", ok:true, why:"Follow-up questions require listening, and partners noticed it."},
      {t:"They helped only when the two people already knew each other.", why:"The partners in the study were strangers chatting online."},
      {t:"The number of questions made no difference.", why:"People told to ask more questions were rated as more likable by their partners."}
    ]}
   ],
   apply:{
    intro:"Bring better questions into your conversations this week. You can come back later to finish your notes. Don’t write down private details about anyone.",
    tasks:[
     {t:"One funnel", how:["In one real conversation, use the funnel: open, then follow-up or probe, then clarify, then confirm.","Make at least one question a follow-up that uses the speaker’s own words."], write:"Situation (no names)… My four questions… What I learned that I wouldn’t have learned otherwise…"},
     {t:"Fix the “What?”", how:["Each time you miss something this week, don’t say “What?”.","Say the part you got, and ask for the gap: “Sorry, Thursday at… what time?”","Notice how quickly people give you the missing part."], write:"Times I used it… Did people repeat everything or only the gap?…"}
    ],
    proof:"Notes on one conversation where you used a question funnel, and on the times you replaced “What?” with a precise clarifying question. Reflection: Which kind of question do you use most? Which one would you like to use more?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, section 4.4 “Becoming A Better Listener”", note:"Optional. More on asking questions as a listener."}
   ]
  },
  /* ===================== LESSON 6 · Empathic listening ===================== */
  {id:"a1u2-l6", title:"Empathic listening: when feelings come first", minutes:60,
   hook:{q:"Your friend says, “My dog died this morning.” You say, “Oh no. My dog died last year, and I cried for a week.” What has happened to the conversation?", options:["You have shown that you understand, so it’s the best reply","The attention has moved from your friend to you","You have given useful advice","Nothing; it’s a neutral reply"], answer:1, reveal:"**The attention has moved to you.** In his 1979 book *The Pursuit of Attention*, the sociologist Charles Derber called this a **shift response**: a reply that turns the conversation toward the listener. A **support response** keeps the focus on the speaker: “Oh no. I’m so sorry. What happened?” Shared stories are kind in intent, and they have their place. But when someone is hurting, they usually need to feel heard before they hear about you."},
   goals:[
     "Explain empathic listening and how it differs from sympathy and from agreement",
     "Use emotion labeling and validation statements",
     "Recognize the fix-it reflex and shift responses, and hold them back",
     "Know the limits: when to suggest other help"
   ],
   learn:[
    {h:"What empathic listening is", body:[
      {lead:"Active listening (Lesson 3) works for any message. Empathic listening is the same skill turned toward one goal: helping someone feel understood when their feelings are strong."},
      "[[empathic-listening|Empathic listening]] means trying to understand a situation as the speaker experiences it, and showing them that you are trying. Carl Rogers, whose work shaped Lesson 3, described it as entering the other person’s world for a while, without judging it.",
      "Three things are easy to mix up:",
      {table:[["","What it sounds like","Focus"],["Sympathy","“I feel so sorry for you.”","Your feeling about them"],["Empathy","“That sounds exhausting. You’ve been holding it together for weeks.”","Their experience, as they see it"],["Agreement","“You’re right, your boss is terrible.”","Who is right"]]},
      "Sympathy is kind, but it can sound like looking down from above. Agreement takes a side. Empathy does neither. You can understand why someone is furious without agreeing that they should be."
    ]},
    {h:"Does it make a difference?", body:[
      "Research suggests it does. In 2017 Guy Itzchakov, Avraham Kluger and Dotan Castro ran four experiments. Speakers talked about a personal opinion to a listener who was either attentive, empathic and not judging, or less attentive. Speakers with the good listener held their opinions in a less extreme way, and were more willing to see both sides of their own view. The researchers suggest that good listening lowers social anxiety, so speakers feel less need to defend themselves.",
      "This matters in daily life. When people feel heard, they often think more clearly. When they feel judged, they defend. The listener can make a hard conversation easier or harder.",
      {tip:"This lesson is about everyday support: a friend, a colleague, a family member. It is not therapy. If someone talks about harming themselves or others, or is in danger, listen, take it seriously, and help them reach professional or emergency help."}
    ]},
    {h:"Naming the feeling: emotion labeling", body:[
      "[[emotion-labeling|Emotion labeling]] means putting a name to a feeling you hear: “You sound disappointed.” “That must have been scary.” “It seems like you’re torn.”",
      "A label is always a guess. Say it softly, and accept a correction. “You sound angry.” “Not angry, more… tired.” “Tired. That makes sense.” The correction is a gift: now you understand better.",
      {table:[["Instead of a vague word","Try a more exact one"],["Bad","Disappointed, embarrassed, lonely, worried, overwhelmed"],["Upset","Hurt, angry, let down, anxious, confused"],["Stressed","Rushed, stretched thin, under pressure, unsure"]]},
      {warn:"Don’t tell people what they feel: “You’re just jealous.” Don’t argue with a feeling: “You shouldn’t feel bad about that.” Both close the conversation."}
    ]},
    {h:"Validation: “that makes sense”", body:[
      "A [[validation-statement]] tells the speaker that their feeling is understandable, given their situation. It does not mean you agree with everything they think or plan to do.",
      {ex:"Dmitri: I spent six months on that contract and they gave it to another company. I keep thinking I should just quit freelancing.\n\nNot validating: “Don’t be silly, you can’t quit over one contract.”\nAgreeing: “Yes, quit. They don’t deserve you.”\nValidating: “Six months of work, and then nothing. Of course you’re thinking about giving up. That’s a huge loss.”", label:"Worked example: validating without agreeing"},
      "The validating reply doesn’t say “quit” or “don’t quit”. It says: your reaction makes sense. That often lets the speaker calm down and think. Later, Dmitri may decide for himself that one contract is not a reason to quit.",
      {h:"Your turn 1"},
      "For each statement, write one response that labels a feeling and one that validates it. Write them in your notes.",
      {ol:["Coworker: “I’ve redone this report three times and my manager still isn’t happy.”","Friend: “My parents keep asking when I’m getting married. Every single call.”","Neighbor: “The landlord hasn’t fixed the heating in two weeks. My kids are sleeping in their coats.”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answers to Your turn 1** (yours can differ). (1) Label: “You sound really frustrated.” Validate: “Three times? Anyone would be worn out by that.” (2) Label: “That sounds tiring.” Validate: “Of course it gets to you, if it comes up on every call.” (3) Label: “You must be so worried about the kids.” Validate: “Two weeks with no heat with children at home. It makes sense that you’re angry.”",
      "Notice that none of them says what to do. Labels and validation come first. Ideas, if wanted, come later."
    ]},
    {h:"Two habits to hold back", body:[
      "Two habits make empathic listening hard, and almost everyone has both.",
      "The [[fix-it-reflex]] is the urge to solve the problem right away. It feels helpful. But when someone is upset, a quick fix can sound like “stop feeling that”. It also suggests the answer was obvious, which can feel insulting.",
      "The **shift response** from the hook turns the talk toward you: “That happened to me too…”. Derber contrasted it with the **support response**, which keeps the focus on the speaker.",
      {table:[["Speaker","Shift response","Support response"],["“I failed my driving test.”","“Me too, twice!”","“Oh no. What happened?”"],["“My son’s been sick all week.”","“Mine was sick last month.”","“All week? How is he now?”"],["“I’m so tired of this job.”","“You think yours is bad…”","“Tired how? What’s wearing you down?”"]]},
      "A simple question solves both habits: **“Do you want ideas, or do you just need to talk it through?”** Many people will tell you. Some want ideas. Some just want company in the feeling. Asking respects the difference.",
      ]},
    {h:"Practice: from fixing to listening", body:[
      {h:"Your turn 2"},
      "Here is a fix-it reply. Rewrite it in your notes as an empathic reply: label or validate, ask one open question, and offer help without pushing it.",
      {ex:"Sakura: “I gave a talk at the team meeting and my mind went completely blank halfway. Everyone was staring.”\nReply: “You should practice more. Have you tried writing notes on cards? Next time just read from them.”", label:"Your turn 2: the fix-it reply"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answer to Your turn 2:** “Oh, that sounds horrible in the moment, with everyone looking at you. What happened after that? … If you want, I’m happy to listen to you practice next time. Only if it would help.”",
      "The model validates first, asks an open question, then offers help and lets Sakura decide. The note-card idea may still be useful. It just comes later, and only if she wants it."
    ]},
    {h:"Practice: an empathic reply out loud", body:[
      "Empathy is easier to describe than to do. The hard part is saying it naturally, in your own voice, without sounding like a script.",
      {h:"Your turn 3"},
      "Clip 1 plays below. Your friend Amara has had bad news. Listen once. Then record your reply, as if you were with her. Speak for about 30 to 45 seconds, with natural pauses.",
      {ex:"Clip 1 plays here: Amara tells you her news. Listen once, then record your reply.", label:"Clip 1 (audio)", listen:"a1u2-l6-a1"},
      {lab:"speak", task:"a1u2-l6-s1", prompt:"Amara didn’t get a place on the nursing program, for the second year (Clip 1). Reply to her as a friend, for 30 to 45 seconds.", seconds:45, rubric:["I named a feeling, as a guess (“you sound…”, “that must be…”)","I validated her reaction with a detail she gave (second year, the chemistry exam, the volunteering)","I asked one open question","I gave no advice and no “you should”","I didn’t shift the talk to my own story","I left space for her to answer"], model:"That must feel so unfair, after all the work you put in. How are you feeling right now?"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Oh, Amara. The second year. That must feel so unfair, after you retook chemistry and did all that volunteering. It makes sense that you’re asking whether to keep going. … How are you feeling right now? … We don’t have to work anything out today.”", label:"Model answer to Your turn 3", listen:"a1u2-l6-a2"},
      "The model doesn’t say “You should apply again” or “Don’t give up”. Those may be right one day, but right now they skip her feeling. Notice “We don’t have to work anything out today”: it takes away the pressure to decide."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Jumping to advice (the fix-it reflex)","Ask: “Ideas, or just talk it through?”"],["Turning to your own story (shift response)","Keep the focus on them; your story can come later, briefly"],["Thinking validation means agreeing","Validate the feeling; you don’t have to agree with the plan"],["“At least…” replies (“At least you have a job”)","Skip the comparison; name what is hard"],["Using the same empathy phrase every time","Use their details: “after six months of work…”"],["Trying to be a therapist","Listen, and help them find professional help when needed"]]}
    ]},
    {h:"Key words", body:[
      {terms:["empathic-listening","emotion-labeling","validation-statement","fix-it-reflex"]}
    ]}
   ],
   try:[
    {id:"a1u2-l6-x1", after:0, type:"match", q:"Match each reply to what it is.", pairs:[
      ["“I feel so sorry for you.”","Sympathy","It focuses on the listener’s feeling about the speaker."],
      ["“That sounds exhausting, after weeks of this.”","Empathy","It reflects the speaker’s experience as they see it."],
      ["“You’re right, your manager is unfair.”","Agreement","It takes a side on who is right."],
      ["“You should talk to HR tomorrow.”","Advice","It tells the speaker what to do."]
    ]},
    {id:"a1u2-l6-x2", after:1, type:"mcq", q:"What did Itzchakov, Kluger and Castro (2017) find when speakers talked to an attentive, empathic, non-judging listener?", options:[
      {t:"Speakers became more certain of their views and more extreme in them.", why:"The study found the opposite: views became less extreme."},
      {t:"Speakers held their views less extremely and saw more sides of them.", ok:true, why:"The researchers link this to lower social anxiety, which reduces the need to defend."},
      {t:"Speakers always agreed with the listener in the end.", why:"The listener didn’t argue a position. The change was in how speakers held their own views."},
      {t:"The quality of listening made no difference.", why:"Across four experiments, it did make a difference."}
    ]},
    {id:"a1u2-l6-x3", after:2, type:"mcq", q:"Which emotion label is the most helpful?", options:[
      {t:"“You’re overreacting.”", why:"This judges the feeling and closes the conversation."},
      {t:"“You sound let down. Is that right?”", ok:true, why:"It names a specific feeling as a guess and invites correction."},
      {t:"“You’re just jealous.”", why:"Telling someone what they feel, especially a negative label, makes them defend."},
      {t:"“Don’t be upset, it’s really not a big deal.”", why:"This argues with the feeling rather than naming it."}
    ]},
    {id:"a1u2-l6-x4", after:3, type:"mcq", q:"Rashid says, “I’m so angry. My brother borrowed my car and brought it back with no fuel and a scratch.” Which reply **validates** without taking sides?", options:[
      {t:"“Your brother is so selfish. He always does this to you.”", why:"That agrees and attacks the brother. Validation is about the feeling, not a verdict."},
      {t:"“Of course you’re angry. You lent it as a favor and got it back worse.”", ok:true, why:"It says the feeling makes sense, using Rashid’s own details."},
      {t:"“It’s only a scratch and a bit of fuel. Calm down.”", why:"This makes light of the feeling."},
      {t:"“Next time, don’t lend it.”", why:"That is the fix-it reflex: advice before understanding."}
    ]},
    {id:"a1u2-l6-x5", after:5, type:"sort", q:"Is each reply a **shift response** or a **support response**?", buckets:["Shift response","Support response"], items:[
      {t:"“I lost my job too, back in 2019.”", b:0, why:"It turns the topic to the listener’s own past."},
      {t:"“You said the meeting went badly. What happened?”", b:1, why:"It picks up what the speaker said and asks them to say more."},
      {t:"“My boss is worse, believe me.”", b:0, why:"It compares, and moves the focus to the listener."},
      {t:"“That sounds like a shock. How are you doing?”", b:1, why:"It names a feeling and keeps the focus on the speaker."},
      {t:"“Oh, that reminds me, did you get my message?”", b:0, why:"It changes the topic completely."}
    ]},
    {id:"a1u2-l6-x6", after:5, type:"mcq", q:"Ji-woo tells you she is worried about her exam. You have a good study tip. What should you do first?", options:[
      {t:"Give the tip right away; it will help her.", why:"Advice before she feels heard may sound like “stop worrying”. It also may not be what she wants."},
      {t:"Tell her about your own worst exam.", why:"That is a shift response. It moves the focus to you."},
      {t:"Reflect her worry, then ask if she wants ideas.", ok:true, why:"It shows you heard her and lets her choose. If she wants ideas, your tip is welcome."},
      {t:"Say nothing about it, because empathy means never giving advice.", why:"Advice is fine when it is wanted. The point is timing and asking."}
    ]},
    {id:"a1u2-l6-x7", after:5, type:"spot", q:"A friend says she might lose her apartment. Tap each **fix-it** reply (advice too soon).", ask:"is a fix-it reply", parts:[
      {t:"“Have you looked at other listings yet?”", flag:true, why:"It is a practical question, but it jumps to solutions before she feels heard."},
      " ",
      {t:"“That’s so stressful. What did the landlord say?”", flag:false, why:"It validates and asks an open question about her situation."},
      " ",
      {t:"“You should get a lawyer.”", flag:true, why:"This is advice, given before you understand what she wants or needs."},
      " ",
      {t:"“Do you want to talk it through, or think about options together?”", flag:false, why:"It asks what kind of help she wants."}
    ]},
    {id:"a1u2-l6-x8", after:9, type:"mcq", q:"In the model reply to Amara, what does “We don’t have to work anything out today” do?", options:[
      {t:"It ends the conversation politely.", why:"It doesn’t end it. It takes pressure off so she can keep talking."},
      {t:"It removes the pressure to decide right now.", ok:true, why:"She said she might stop trying. The line tells her she doesn’t have to decide that in this moment."},
      {t:"It tells her to give up nursing.", why:"It says nothing about her decision. It only says there is no rush."},
      {t:"It is gentle advice to apply to the program again next year.", why:"It contains no advice at all."}
    ]}
   ],
   apply:{
    intro:"Try empathic listening the next time someone shares something hard. That may not happen this week, so come back whenever it does. Don’t write down private details about anyone.",
    tasks:[
     {t:"Feeling first, fix later", how:["When someone tells you about a problem, give at least one emotion label or validation before anything else.","Then ask: “Do you want ideas, or just to talk it through?”","Do what they choose."], write:"Situation (no details that identify anyone)… What I said first… What they chose… How it went…"},
     {t:"Catch your shift responses", how:["For one day, notice when you start a reply with “Me too” or “That happened to me”.","Each time, try a support response instead: a question about them.","Save your story for later, if it still fits."], write:"Times I caught it… The support response I used… What happened…"}
    ],
    proof:"Notes on one conversation where feeling came before fixing, and notes on shift responses you caught. Reflection: Was it hard to hold back advice? Did the speaker want ideas or company?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, section 4.4 “Becoming A Better Listener”, part 4.4.2 “Conversations with Friends and Family”", note:"Optional. Listening to people close to you."}
   ]
  },
  /* ===================== LESSON 7 · Critical listening ===================== */
  {id:"a1u2-l7", title:"Critical listening: claims, evidence and what’s missing", minutes:65,
   hook:{q:"An ad on the radio says: “Up to 50% of users saw results in just two weeks.” What does this sentence actually promise?", options:["Half of all users saw results in two weeks","At least half of users saw results","At most half, and maybe far fewer","Every user saw some result"], answer:2, reveal:"**At most half, maybe far fewer.** “Up to 50%” sets a ceiling, not a floor. It is true if 50% saw results, and also if 3% did. And “results” is not defined. This lesson trains you to hear what a speaker claims, what they offer as support, and what they leave out."},
   goals:[
     "Separate a speaker’s claims from their evidence",
     "Recognize common kinds of evidence and their limits, including anecdotes",
     "Hear vague words and missing comparisons",
     "Ask fair, critical questions about a spoken argument, whichever side you are on"
   ],
   learn:[
    {h:"Listening to decide", body:[
      {lead:"Some listening is for support (Lesson 6). Some is for deciding: a sales pitch, a news interview, a proposal at work, a neighbor at a public meeting. Then you need [[critical-listening]]: judging how well a message is supported before you accept it."},
      "Critical does not mean negative. A critical listener can end up agreeing. The difference is that they agree for good reasons, and they know which parts are strong and which are weak.",
      "In speech this is harder than in writing. You can’t reread a sentence. The speaker controls the pace. Confidence, a warm voice and a good story can make a weak argument sound strong. So you need a simple frame you can use in real time.",
      {key:"For any spoken argument, listen for three things: the claim, the evidence, and what’s missing."}
    ]},
    {h:"Claims and evidence", body:[
      "A **claim** is what the speaker wants you to accept. **Evidence** is what they give as support. Claims often come with a signal word: *so*, *that’s why*, *we should*, *the truth is*. Evidence often follows *because*, *for example*, *studies show*, *last year*.",
      {table:[["Kind of claim","Asks you to accept…","Example"],["Fact","That something is true","“Traffic downtown has doubled.”"],["Value","That something is good or bad","“Cars are ruining the town center.”"],["Policy","That something should be done","“We should charge for parking.”"]]},
      "Policy claims usually rest on fact and value claims. If the fact is wrong, or you don’t share the value, the policy loses its support.",
      {table:[["Kind of evidence","Strength","Watch for"],["Numbers and data","Can be strong","Where they come from; compared with what?"],["Examples and stories","Vivid, memorable","One case may not be typical"],["Expert views","Useful if relevant","Is the expert in this field? Do others agree?"],["Personal experience","Real, but limited","“It happened to me” is not the same as “it happens to most people”"]]},
      "A story about one person is [[anecdotal-evidence]]. It can show that something happens. It can’t show how often it happens. Stories are powerful in speech because they are easy to remember, which is exactly why a critical listener asks: is this case typical?"
    ]},
    {h:"What’s missing", body:[
      "The hardest part of critical listening is hearing what was **not** said. Four gaps are common.",
      {list:["**A missing comparison.** “Crime fell 10%.” Compared with when? Did it fall everywhere? A [[missing-comparison]] can make any number sound impressive.","**A missing source.** “Studies show…” Which studies? Who paid for them?","**The other side.** Every policy has costs. Did the speaker mention any?","**Vague words.** *Up to*, *as much as*, *many experts*, *some people say*, *results*. These [[weasel-words|weasel words]] sound precise but promise little."]},
      "Selection is a gap too. A speaker may pick only the facts that help them, which the Digital Foundations track calls [[cherry-picking]]. And remember Unit 1 of the Social Science Primers: two things moving together does not prove one causes the other ({{correlation-causation}}).",
      {h:"Your turn 1"},
      "Read this short pitch. In your notes, write (a) the main claim, (b) each piece of evidence, and (c) two things that are missing.",
      {ex:"Speaker at a gym: “Our new program is the best way to get fit. My client Joanna lost eighteen pounds in a month! Many experts recommend interval training. And up to 70% of our members say they feel more energetic. Sign up today.”", label:"Your turn 1: the gym pitch"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** (a) The claim is that the program is “the best way to get fit” (a value claim), so you should sign up (a policy claim). (b) The evidence has three parts. One client’s story is an anecdote. “Many experts recommend interval training” is vague, and it is about interval training in general, not this program. “Up to 70%” of members feel more energetic: that is a ceiling, it comes from members who chose to stay, and it is about a feeling. (c) Several things are missing, for example: a comparison with other programs, what happened to typical clients, who the experts are, what the 70% figure measures and how, and any costs or risks."
    ]},
    {h:"Critical questions you can ask aloud", body:[
      "Critical listening is not only silent judging. In a meeting, a store or a public talk, you can ask. Fair questions sound curious, not hostile.",
      {table:[["Gap","A fair question"],["Source","“Where does that figure come from?”"],["Comparison","“Compared with what? What was it last year?”"],["Typical case","“Is that a typical result, or a best case?”"],["Definition","“When you say ‘results’, what do you measure?”"],["Other side","“What are the downsides, and how would you handle them?”"],["Cause","“How do we know it was the program, and not something else?”"]]},
      "Ask the same questions whether or not you like the speaker’s side. Our own views make us accept weak support for ideas we already hold, a habit called [[confirmation-bias]]. A good test: would I accept this evidence if it supported the other side?",
      ]},
    {h:"Practice: three fair questions", body:[
      {h:"Your turn 2"},
      "A manager says: “Since we started remote Fridays, our sales went up 12%. So remote work makes people more productive, and we should go fully remote.” Write **three** fair critical questions in your notes.",
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answers to Your turn 2** (yours can differ). “Did anything else change at the same time, like a new product or a busy season?” (cause) “Compared with what? How did sales change in the same months last year?” (comparison) “What would we lose if we went fully remote, and has anyone asked the team?” (the other side). Notice the jump in the argument too: from one day a week to fully remote. Evidence about one may not apply to the other."
    ]},
    {h:"Practice: two sides, one fair summary", body:[
      "Here is a neutral local question. You will hear one speaker for and one against. Your task is to report both fairly, as a critical listener: claim, evidence, and what is missing on each side. You don’t give your own view.",
      {h:"Your turn 3"},
      "Clip 1 plays below. At a town meeting, two residents speak about a plan to charge for parking in the town center. Listen once. Then record a fair summary of about one minute.",
      {ex:"Clip 1 plays here: two residents, Nomvula and Ignacio, speak at a town meeting. Listen once, then record your summary.", label:"Clip 1 (audio)", listen:"a1u2-l7-a1"},
      {lab:"speak", task:"a1u2-l7-s1", prompt:"Summarize both speakers at the town meeting (Clip 1) fairly, in about one minute. For each one, give the claim, the evidence, and one thing that is missing. Don’t give your own view.", seconds:75, rubric:["I gave each speaker’s claim correctly","I named each speaker’s evidence and what kind it was","I named one thing missing for each side","I used the same fairness for both sides","I didn’t give my own opinion","I finished within about a minute"], model:"Two residents spoke, one for the charge and one against. Here is each side."},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Nomvula supports the charge. She says the center is full of cars on weekends and unsafe for children. Her evidence is what she has seen, plus a friend’s report from the next town. She also says the money could pay for buses. What’s missing is data: traffic numbers here and in the next town, and how much the charge would raise.\n\nIgnacio opposes it. He says customers will drive to free parking at the big stores. His evidence is his own shop’s customers and three closed shops on his street. What’s missing is whether parking caused those closures, and what happened to shops in towns that charge.”", label:"Model answer to Your turn 3", listen:"a1u2-l7-a2"},
      "Both speakers have real points, and both rely mainly on experience and anecdotes. A fair summary says so for both. It doesn’t decide. Notice that the model says “a friend’s report” and “three closed shops”: it names the evidence without calling it weak or strong."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Thinking “critical” means rejecting","Judge the support; you may end up agreeing"],["Being moved by confidence or a good story","Ask: is this one case typical?"],["Hearing “up to” as a promise","“Up to” is a ceiling; ask for the typical figure"],["Checking only the side you disagree with","Ask the same questions of both sides"],["Accepting “studies show” without a source","Ask which studies, and who ran them"],["Asking critical questions in a hostile tone","Sound curious: “Where does that figure come from?”"]]}
    ]},
    {h:"Key words", body:[
      {terms:["critical-listening","anecdotal-evidence","missing-comparison","weasel-words","cherry-picking","confirmation-bias"]}
    ]}
   ],
   try:[
    {id:"a1u2-l7-x1", after:1, type:"sort", q:"Is each sentence a **claim** or **evidence**, as the speaker uses it?", buckets:["Claim","Evidence"], items:[
      {t:"“We should build a new library.”", b:0, why:"This is a policy claim: what the speaker wants you to accept."},
      {t:"“Visits to the old library rose 40% between 2019 and 2024, according to the city’s figures.”", b:1, why:"This is data, with a source, offered as support."},
      {t:"“Reading is the most important skill a child can have.”", b:0, why:"This is a value claim. It can be argued, but it is not support by itself."},
      {t:"“Last month, 60 people were on the waiting list for one computer class.”", b:1, why:"This is a specific fact offered to support the need."}
    ]},
    {id:"a1u2-l7-x2", after:1, type:"match", q:"Match each kind of claim to an example.", pairs:[
      ["Fact","“The river flooded three times in ten years.”","It says something is true and can be checked."],
      ["Value","“The riverside park is the town’s best feature.”","It says something is good or bad."],
      ["Policy","“The town should build a flood wall.”","It says something should be done."]
    ]},
    {id:"a1u2-l7-x3", after:1, type:"mcq", q:"A speaker says: “My neighbor switched to this diet and lost all her back pain. It works!” What kind of evidence is this, and what is its limit?", options:[
      {t:"Data; its limit is the sample size.", why:"It is one person’s story, not data."},
      {t:"An anecdote; it shows something can happen, not how often or why.", ok:true, why:"One case can’t show whether the diet helps most people, or whether something else caused the change."},
      {t:"An expert view; its limit is the expert’s field.", why:"The neighbor isn’t presented as an expert."},
      {t:"Strong proof, because it happened to a real person she knows well.", why:"Real stories can be true and still not typical."}
    ]},
    {id:"a1u2-l7-x4", after:2, type:"spot", q:"Tap each **weasel word or phrase**: wording that sounds exact but promises little.", ask:"is a weasel word or phrase", parts:[
      "“",
      {t:"Many experts agree", flag:true, why:"Which experts? How many? The phrase gives no source."},
      " that our filter removes ",
      {t:"up to", flag:true, why:"“Up to” is a ceiling: the real figure could be much lower."},
      " 99% of bacteria. It was tested by ",
      {t:"the National Water Laboratory in March 2025", flag:false, why:"This names a source and a date, so you can check it."},
      ", and ",
      {t:"some people say", flag:true, why:"Who? It sounds like support but gives none."},
      " the water tastes better. It costs ",
      {t:"$40", flag:false, why:"This is a plain, exact price."},
      ".”"
    ]},
    {id:"a1u2-l7-x5", after:2, type:"mcq", q:"A mayor says: “Under my leadership, unemployment fell by 2 points.” What is the most useful **missing comparison** to ask about?", options:[
      {t:"How much the city spent on job programs", why:"Useful context, but it isn’t a comparison. It can’t show whether the fall was unusual."},
      {t:"How it changed elsewhere over the same years", ok:true, why:"If it fell everywhere, the mayor may not be the cause. A comparison shows that."},
      {t:"Whether the mayor speaks confidently about it", why:"Confidence is not evidence."},
      {t:"Which month the figures were published", why:"This is a detail that doesn’t test whether the mayor caused the fall."}
    ]},
    {id:"a1u2-l7-x6", after:4, type:"mcq", q:"You agree with a speaker’s conclusion. What does confirmation bias suggest you should do?", options:[
      {t:"Accept the evidence, since the conclusion is right.", why:"That is exactly the habit: accepting weak support for views we already hold."},
      {t:"Ask if you’d accept the same evidence for the other side.", ok:true, why:"This simple test checks whether you are judging the evidence or your agreement with it."},
      {t:"Disagree on purpose to be fair.", why:"Fairness means using the same standards, not pretending to disagree."},
      {t:"Stop listening carefully, since you already agree with it.", why:"You may miss weaknesses that matter if someone challenges the view later."}
    ]},
    {id:"a1u2-l7-x7", after:4, type:"order", q:"Put these steps for listening to a spoken argument in a useful order.", items:[
      {t:"Find the main claim", why:"You need to know what you are being asked to accept."},
      {t:"Note the evidence and its kind", why:"Data, story, expert or experience each have different limits."},
      {t:"Listen for what’s missing", why:"Listen for missing comparisons and sources, the other side and vague words."},
      {t:"Ask a fair question or decide", why:"Only then do you have enough to judge or to ask."}
    ]},
    {id:"a1u2-l7-x8", after:8, type:"mcq", q:"In the town meeting, what do both speakers’ arguments have in common?", options:[
      {t:"Both rely mainly on experience and anecdotes, not data.", ok:true, why:"Nomvula uses what she has seen and a friend’s report; Ignacio uses his own customers and three closures."},
      {t:"Both give official traffic figures.", why:"Neither speaker gives figures for traffic."},
      {t:"Both agree that the charge would raise money for buses.", why:"Only Nomvula mentions buses."},
      {t:"Neither has any point worth considering.", why:"Both raise real concerns: safety and traffic, and small stores. A fair listener notes this."}
    ]}
   ],
   apply:{
    intro:"Listen critically to one real argument this week: an ad, a podcast, a news interview, a work proposal or a public meeting. You can do this later and come back. Choose something on any side of any question.",
    tasks:[
     {t:"Claim, evidence, missing", how:["Choose one spoken argument of two to five minutes.","Write the main claim, each piece of evidence and its kind, and two things that are missing.","Write one fair question you could ask the speaker."], write:"Source (type, not a link)… Claim… Evidence… Missing… My question…"},
     {t:"The fairness test", how:["Pick an argument you agree with.","Apply the same three questions to it as you would to the other side.","Note any weak support you hadn’t noticed."], write:"The argument… Weak points I found… Did my view change?…"}
    ],
    proof:"Notes analyzing one spoken argument (claim, evidence, missing, a question), and notes on applying the same test to a view you hold. Reflection: Was it harder to criticize the side you agree with?"
   },
   read:[
    {book:"eps", where:"Chapter 13 “Persuasive Speaking”, section 13.5 “Constructing a Persuasive Speech”", note:"Optional. Claims of fact, value and policy, from the speaker’s side."},
    {book:"commprac", where:"Chapter 7 “Logic & Reasoning”", note:"Optional. More on how arguments are built and where they go wrong."},
    {book:"susso", where:"Chapter 4 “The Importance of Listening”, Section 4.5 “Listening Critically”", note:"Optional. Critical and ethical listening, with ways to judge a speaker’s message."}
   ]
  },
  /* ===================== LESSON 8 · Accents and fast speech ===================== */
  {id:"a1u2-l8", title:"Accents and fast speech", minutes:60,
   hook:{q:"Researchers played English sentences spoken with an unfamiliar accent to listeners. At first the listeners were slower to understand. How long did it take them to adjust, in one well-known study?", options:["About a minute","About a week","About six months","Most listeners never adjust"], answer:0, reveal:"**Less than a minute.** In a 2004 study by Constance Clarke and Merrill Garrett, listeners hearing Spanish-accented or Chinese-accented English were slower at first. After less than a minute of exposure, much of that slowdown was gone. Other studies have found similar quick adjustment. An accent you have never heard is hard for a moment. It usually doesn’t stay hard."},
   goals:[
     "Explain the difference between accent, comprehensibility and intelligibility",
     "Use the first minute of a new accent as adjustment time, not a verdict",
     "Follow fast, connected speech by listening for stressed words",
     "Ask for repetition politely and precisely"
   ],
   learn:[
    {h:"Everyone has an accent", body:[
      {lead:"Every speaker of every language has an [[accent]]: a way of pronouncing shaped by where and how they learned to speak. There is no accent-free English. A speaker from Texas, Glasgow, Lagos, Manila or Chennai is speaking English with an accent, and so are you."},
      "English is used every day by people with hundreds of different accents. Many conversations in English happen between people who learned it as an additional language. So a listener who can follow many accents is a better listener for the world as it is.",
      "Researchers Murray Munro and Tracey Derwing separate three ideas:",
      {table:[["Idea","Question it asks"],["Accentedness","How different does this sound from the accents I know?"],["[[comprehensibility|Comprehensibility]]","How much effort does it take me to understand?"],["[[intelligibility|Intelligibility]]","How much do I actually understand correctly?"]]},
      "Their research found that these are related, but partly independent. Speech can be heavily accented and still highly intelligible. A strong accent is not the same as unclear speech. For more on this from the speaker’s side, see Unit 4 of Academic Language ({{pronunciation-intelligibility}}) and the World Englishes track, Unit 8."
    ]},
    {h:"The listener’s half of the work", body:[
      "Understanding is shared work. When a conversation fails, people often blame the speaker’s accent. But the listener’s experience matters as much. An accent you hear every day feels “clear”. An accent you rarely hear feels “strong”. That says as much about your listening history as about the speaker.",
      "Some listeners decide too early that they won’t understand someone, and stop trying. Some judge a speaker as less able or less clear than they are, only because of their accent. This is [[accent-bias]], and it can affect job interviews, customer service and meetings. Good listeners notice it in themselves.",
      {list:["**Give it a minute.** Treat the first minute as adjustment time. This is [[accent-adaptation]]: your brain is learning the speaker’s patterns.","**Listen for the shape first.** Catch the topic, the main point and any numbers. Details come as you adjust.","**Expose yourself on purpose.** Podcasts, news and videos from many countries train your ears.","**Ask, don’t pretend.** A precise question is respectful. Nodding without understanding is not."]},
      {warn:"Don’t ask people where they are from because of their accent, in the middle of a work conversation, and don’t comment on how “good” their English is. Ask about the topic instead."}
    ]},
    {h:"Fast speech: why words disappear", body:[
      "Many listeners can read a sentence easily but can’t catch it in speech. One reason is **connected speech**. In natural English, words join, sounds drop and small words get very short. The How English Works track explains this in detail (Unit 3).",
      {table:[["Written","Often sounds like"],["What do you want to do?","Whaddya wanna do?"],["I’m going to call her.","I’m gonna call ’er."],["Did you eat yet?","Jeet yet?"],["a cup of tea","a cuppa tea"]]},
      "The words you lose are mostly small grammar words: *to, of, and, her, do, you*. The words that stay clear are the **stressed** words, the ones that carry meaning: nouns, main verbs, numbers, adjectives, *not*. English speakers make those words longer and louder.",
      ]},
    {h:"Listen for the stressed words", body:[
      {key:"In fast speech, listen for the stressed words. They carry the message. The small words usually follow from the grammar."},
      {ex:"Spoken quickly: “So we’re gonna MOVE the MEETing to THURSday, ’cause HALF the TEAM’S at the CONference.”\nStressed words only: MOVE · MEETING · THURSDAY · HALF · TEAM · CONFERENCE\nMeaning: the meeting is moving to Thursday, because half the team is at the conference.", label:"Worked example: the stressed words carry it"}
    ]},
    {h:"Practice: find the stressed words", body:[
      {h:"Your turn 1"},
      "Clip 1 plays below. Listen, and write down only the words you hear clearly. Then use them to write the message in one full sentence. Check against the transcript on the next card.",
      {ex:"Clip 1 plays here: a fast announcement at work. Listen twice if you need to. Write only the words you catch clearly.", label:"Clip 1 (audio)", listen:"a1u2-l8-a1"},
      "The transcript and a model answer are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Chidi: Quick one, everyone. The fire drill’s been moved to tomorrow at eleven, not Friday. When the alarm goes, take the back stairs, not the front ones. They’re painting the front stairs this week.", label:"Transcript of Clip 1"},
      "**Model answer to Your turn 1.** Most listeners catch these words: *fire drill, moved, tomorrow, eleven, not Friday, alarm, back stairs, not front, painting*. In one sentence: “The fire drill is tomorrow at 11, not Friday, and we use the back stairs because the front ones are being painted.”",
      "You didn’t need *’s been*, *at*, *when the*, *they’re*. The stressed words were enough to rebuild the message. If you missed “eleven”, that is the one detail to check by asking."
    ]},
    {h:"Asking for repetition, well", body:[
      "Even expert listeners need to ask. The skill is asking precisely and politely, so the speaker can fix only the gap. Lesson 5 showed this with clarifying questions. Here is a set of phrases for accents and fast speech.",
      {table:[["Situation","What to say"],["You missed one part","“Sorry, the meeting is on… which day?”"],["Two numbers sound alike","“Was that fifteen, one-five, or fifty, five-zero?”"],["A word you don’t know","“Sorry, what does ‘[word]’ mean here?”"],["Too fast overall","“Could you say that a little more slowly? I want to get it right.”"],["A name","“Could you spell your name for me?”"],["On a bad line","“You broke up for a second. Could you repeat the last part?”"]]},
      "Notice “I want to get it right”. It explains why you are asking and keeps the request friendly. Avoid “Your accent is hard to understand.” Ask about the words, not the person.",
      {tip:"With recordings, use the tools: slow playback (0.75×), captions and the transcript. They are not cheating. Use them to learn a new voice, then try again without them."},
      {h:"Your turn 2"},
      "Write a precise, polite repair request for each situation in your notes.",
      {ol:["A colleague says the budget is “eighty… thousand” and you’re not sure if it was eighty or eighteen.","A customer gives you an email address quickly and you catch only the start: “maria.k…”.","A speaker on a video call says a word you don’t know: “We need to triage the requests.”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answers to Your turn 2** (yours can differ). (1) “Sorry, was that eighty thousand, eight-zero, or eighteen, one-eight?” (2) “I got ‘maria.k’. Could you spell the rest for me, slowly?” (3) “Sorry, what do you mean by ‘triage’ here?” (It means sorting by how urgent each one is.) Each request says what you got and asks for exactly what you need."
    ]},
    {h:"Practice: catch it, check it", body:[
      {h:"Your turn 3"},
      "Clip 2 plays below. It is a fast announcement at a train station. Listen once. Then record: (1) the key information in one or two sentences, as if telling the person traveling with you, and (2) one precise question you would ask a staff member to check the detail you are least sure of.",
      {ex:"Clip 2 plays here: a station announcement. Listen once, then record.", label:"Clip 2 (audio)", listen:"a1u2-l8-a2"},
      {lab:"speak", task:"a1u2-l8-s1", prompt:"You heard a station announcement (Clip 2). Tell the person traveling with you the key information, then ask a staff member one precise question to check a detail.", seconds:45, rubric:["I gave the train (its time and where it goes)","I gave the new platform","I said whether it is on time","I mentioned any change of trains, if it matters","My question to staff was precise: it said what I heard and asked for one detail","My question was polite and about the information, not the announcer"], model:"Excuse me, I heard the time but missed the platform. Which platform is it now?"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"To your travel partner: “Our train, the four-fifteen to Milton Park, now leaves from platform nine, not six. It’s about ten minutes late.”\nTo staff: “Excuse me, the four-fifteen to Milton Park: is it platform nine now, not six?”", label:"Model answer to Your turn 3", listen:"a1u2-l8-a3"},
      {ex:"Announcer: Attention please. The four-fifteen service to Milton Park will now depart from platform nine, not platform six. This train is running about ten minutes late. Passengers for Eastbrook should change at Milton Park.", label:"Transcript of Clip 2"},
      "Station announcements are hard for everyone. They are fast, and in a real station echo and noise make them harder still. The stressed words carried the message: *four-fifteen, Milton Park, platform nine, not six, ten minutes late*. The question to staff checks the one detail you can’t afford to get wrong."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Deciding in the first seconds that you can’t understand someone","Give it a minute; most listeners adjust quickly"],["Trying to catch every word","Listen for stressed words; rebuild the rest"],["Saying “What?” or nodding without understanding","Say what you got, and ask for the gap"],["Commenting on someone’s accent","Ask about the words, not the person"],["Practicing with only one accent","Listen to speakers from many places"],["Treating slow playback and captions as cheating","Use them to learn a voice, then try without them"]]}
    ]},
    {h:"Key words", body:[
      {terms:["accent","accent-adaptation","accent-bias","intelligibility","comprehensibility"]}
    ]}
   ],
   try:[
    {id:"a1u2-l8-x1", after:0, type:"match", q:"Match each idea from Munro and Derwing’s research to its question.", pairs:[
      ["Accentedness","How different does this sound from the accents I know?","It is about difference, not about understanding."],
      ["Comprehensibility","How much effort does it take to understand?","It is about the listener’s effort."],
      ["Intelligibility","How much do I actually understand correctly?","It is about what really gets through."]
    ]},
    {id:"a1u2-l8-x2", after:0, type:"mcq", q:"Which statement fits Munro and Derwing’s research?", options:[
      {t:"A strong accent always means low intelligibility for listeners.", why:"Their finding was that the two are only partly related. Heavily accented speech can be highly intelligible."},
      {t:"Speech can be heavily accented and still highly intelligible.", ok:true, why:"Accent, effort and understanding are related but partly independent."},
      {t:"Only native speakers are intelligible.", why:"Intelligibility depends on many things, and native speakers can be hard to understand too."},
      {t:"Accent doesn’t affect listeners at all.", why:"It can affect the effort needed, at least at first. It just doesn’t decide intelligibility by itself."}
    ]},
    {id:"a1u2-l8-x3", after:1, type:"mcq", q:"In a meeting, Javier hears a colleague with an accent he has never heard before. After ten seconds he thinks, “I’ll never understand her.” What is the best advice?", options:[
      {t:"Ask her to speak more like a native speaker so he can follow.", why:"That is not a fair or useful request. Many listeners adjust to a new accent within about a minute."},
      {t:"Give it a minute, then ask about any detail he still misses.", ok:true, why:"Studies such as Clarke and Garrett (2004) found that listeners adjust quickly. A precise question fills any gap."},
      {t:"Nod and ask someone else afterward.", why:"Nodding without understanding is pseudo-listening, and the colleague loses the chance to clarify."},
      {t:"Tell her that her accent is strong.", why:"That comments on the person, not the words. Ask about the specific part you missed."}
    ]},
    {id:"a1u2-l8-x4", after:2, type:"spot", q:"In this fast sentence, tap the words that would be **stressed**: the ones that carry the meaning.", ask:"is stressed", parts:[
      {t:"I’m gonna", flag:false, why:"These are small grammar words, usually short and unstressed in fast speech."},
      " ",
      {t:"call", flag:true, why:"This is the main verb: the action."},
      " ",
      {t:"the", flag:false, why:"This is an article, which is almost always unstressed."},
      " ",
      {t:"dentist", flag:true, why:"This is a noun that carries the meaning."},
      " ",
      {t:"on", flag:false, why:"This is a short preposition, usually unstressed."},
      " ",
      {t:"Monday", flag:true, why:"The day is key information, so it is stressed."}
    ]},
    {id:"a1u2-l8-x5", after:2, type:"match", q:"Match the written form to how it often sounds in fast speech.", pairs:[
      ["What do you want to do?","Whaddya wanna do?","“What do you” joins into one short group, and “want to” becomes “wanna”."],
      ["I’m going to call her.","I’m gonna call ’er.","“Going to” shortens to “gonna”, and the “h” in “her” drops."],
      ["a cup of tea","a cuppa tea","“Of” shrinks to a short “a” sound and joins the word before."],
      ["Did you eat yet?","Jeet yet?","“Did you eat” runs together into one short syllable."]
    ]},
    {id:"a1u2-l8-x6", after:6, type:"mcq", q:"On a call, you hear “Your order number is four-one-seven… -six.” You missed the middle. What is the best question?", options:[
      {t:"“What?”", why:"It doesn’t show which part you missed."},
      {t:"“I got four-one-seven… six. What’s in the middle?”", ok:true, why:"It shows exactly what you have and asks only for the gap."},
      {t:"“Sorry, your accent is a bit hard for me to follow.”", why:"It comments on the person, and doesn’t ask for anything specific."},
      {t:"“OK, thanks. I’ll find the number in my email later.”", why:"There may be no email, and you have no way to check the number now."}
    ]},
    {id:"a1u2-l8-x7", after:6, type:"mcq", q:"Which way of asking is most likely to keep the conversation friendly?", options:[
      {t:"“Could you slow down a little? I want to get it right.”", ok:true, why:"It asks for one change and gives a friendly reason."},
      {t:"“You talk way too fast. Nobody can follow that.”", why:"It sounds like a complaint about the person."},
      {t:"“Where are you from? I can’t understand you.”", why:"It turns the speaker’s origin into the problem."},
      {t:"“Never mind.”", why:"It ends the attempt to understand."}
    ]},
    {id:"a1u2-l8-x8", after:9, type:"mcq", q:"In the station announcement (Clip 2), which detail is most important to check with staff if you are unsure?", options:[
      {t:"The platform number", ok:true, why:"If you go to the wrong platform, you miss the train. Numbers are easy to mishear in a fast announcement, and in a real station echo makes it worse."},
      {t:"The word “Attention”", why:"It only signals that an announcement is starting."},
      {t:"The word “service”", why:"It means “train” here. It doesn’t change what you do."},
      {t:"Whether the announcer said “please”", why:"Politeness words don’t change any action."}
    ]}
   ],
   apply:{
    intro:"Train your ears with new voices this week. You can come back later to finish your notes. Use free, public recordings.",
    tasks:[
     {t:"Three new accents", how:["Find three short recordings (2–5 minutes each) of English speakers from three different countries: news, a podcast, a public talk.","Listen to each once without captions. Write the main point.","Then listen with captions or a transcript, and note how much you caught the first time."], write:"Recording 1 (country, type)… main point… caught first time… Recording 2… Recording 3…"},
     {t:"Precise repair, in real life", how:["The next time you miss part of what someone says, use a precise request from this lesson.","Notice whether they repeat only the gap."], write:"What I said… What happened…"}
    ],
    proof:"Notes on three recordings from three different countries, with your first-time main point for each, and one real repair request. Reflection: Which voice was hardest at first? Was it still hard after a minute?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, section 4.3 “Understanding Listening to Become a Better Communicator”, part 4.3.4 “Barrier #4: Failure to comprehend”", note:"Optional. What to do when you don’t understand."}
   ]
  },
  /* ===================== LESSON 9 · Notes from talks and meetings ===================== */
  {id:"a1u2-l9", title:"Notes from talks and meetings", minutes:65,
   hook:{q:"A famous 2014 study suggested that students who took notes by hand understood lectures better than students who typed. In 2021, a team repeated the first experiment closely, with more students. What did they find?", options:["Handwriting was even better than before","Typing was clearly better","Only small differences, not statistically reliable","Students who took no notes did best"], answer:2, reveal:"**Only small, unreliable differences.** Heather Urry and colleagues repeated Mueller and Oppenheimer’s first study and published it in *Psychological Science* in 2021. They found “only small, statistically nonsignificant differences” in quiz results between laptop and handwritten notes. The tool seems to matter less than what you write: short notes in your own words, not a transcript."},
   goals:[
     "Take short notes that keep the structure of a talk, not every word",
     "Use signposts to see where a talk is going",
     "Take meeting notes with decisions, actions and open questions",
     "Turn your notes into a short spoken recap"
   ],
   learn:[
    {h:"Notes are for later you", body:[
      {lead:"Nichols’s tests (Lesson 1) suggested that listeners forget much of a talk within weeks. Notes are how you keep what matters. But notes can also get in the way of listening."},
      "The most common problem is the [[verbatim-trap]]: trying to write every word. Speech is much faster than handwriting or typing. A listener who writes word for word falls behind, misses the next point and ends up with a long record they never read. Copying words also takes the place of thinking about them.",
      "Good notes are short, in your own words, and they keep the **shape** of what you heard: the main point, the parts and how they connect.",
      {table:[["Verbatim notes","Useful notes"],["“so the main thing we found was that the people who came on weekends spent more time but less money per visit”","Weekend visitors: longer stay, less $ per visit"],["Every example the speaker gives","One example, marked “e.g.”"],["No marks for what matters","★ for key points, ? for things to check"]]},
      "The Academic Language track covers note-making for study in detail ([[cornell-notes|Cornell notes]], [[outline-notes|outline notes]]). This lesson adds two things: notes from talks you only hear once, and notes from meetings."
    ]},
    {h:"Signposts show the shape", body:[
      "Speakers tell you the shape of their talk with **signposts**: phrases that organize the talk rather than give content. Unit 4 of Academic Language calls them [[lecture-signpost|lecture signposts]] ({{lecture-listening}}).",
      {table:[["Signpost","What it tells you","What to do in your notes"],["“There are three reasons…”","A list is coming","Write 1, 2, 3 with space"],["“The main point is…”","This is central","Mark it ★"],["“For example…”","An example, not a new point","Indent; write “e.g.”"],["“On the other hand…”","A contrast","Write “BUT” or ↔"],["“So, to sum up…”","A summary","Check your main points"]]},
      "When you hear “three reasons”, you know how many to wait for. If you have only two at the end, you know you missed one, and you can ask."
    ]},
    {h:"A fast notes kit", body:[
      "Short notes need short forms. Use any that make sense to you, as long as **you** can read them a week later.",
      {table:[["Symbol or short form","Meaning"],["→","leads to, causes, then"],["↑ ↓","increase, decrease"],["= ≠","is, is not"],["★","important"],["?","check this; not sure"],["e.g.","for example"],["w/ · w/o","with · without"],["b/c","because"]]},
      {tip:"Leave space. A notes page with gaps is easier to fill in afterward. Within a day, read your notes once and fix anything unclear while you still remember."},
      ]},
    {h:"Practice: from verbatim to short notes", body:[
      {h:"Your turn 1"},
      "Below are verbatim notes someone took during a talk. Rewrite them as short notes in your notes app: no more than **25 words**, with symbols, and a ★ on the main point.",
      {ex:"“the main thing I want you to remember is that sleep affects memory, because during sleep the brain sorts and stores what you learned that day, so for example if you study late and then sleep only four hours you remember less than if you study earlier and sleep eight, and that’s why all-night studying before an exam usually doesn’t help”", label:"Your turn 1: verbatim notes"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answer to Your turn 1:**",
      {ex:"★ Sleep → memory\n  b/c brain sorts + stores learning during sleep\n  e.g. 4 h sleep → remember less than 8 h\n  → all-night study before exam usually ≠ helpful", label:"Model notes", mono:true},
      "About 20 words, and the shape is clear: one main point, the reason, an example, and what follows. Compare yours. Did you mark the main point? Did you keep the example short? Did you keep the speaker’s “usually”? “Usually doesn’t help” is not “never helps”."
    ]},
    {h:"Meeting notes: decisions, actions, questions", body:[
      "Meetings are different from talks. Several people speak, the order is messy, and what matters most is what happens **next**. For meetings, a simple three-part method works well. In this unit it is called [[daq-notes|DAQ notes]]:",
      {table:[["Part","What to write","Example"],["D: Decisions","What was agreed","Launch moved to May 6"],["A: Actions","Who does what, by when","Rahel: new price list, by Fri"],["Q: Questions","What is still open, and who will find out","Venue cost? Ivan to ask"]]},
      "An [[action-item]] needs three things: a task, an owner and a date. “We should look at the prices” is not an action. “Rahel updates the price list by Friday” is. If you hear an action with no owner or no date, ask: “Who’s doing that, and by when?” That single question prevents a lot of confusion later.",
      {ex:"Discussion (heard): “So, are we all OK with May 6 for the launch? … Great. Rahel, can you update the price list? By Friday is fine. Oh, and we still don’t know what the venue costs. Ivan, could you ask them? And we should think about a video at some point.”\n\nDAQ notes:\nD: Launch May 6\nA: Rahel: price list, Fri · Ivan: ask venue cost (date?)\nQ: Video? (no owner)", label:"Worked example: DAQ notes"},
      "Notice the two gaps: Ivan’s task has no date, and the video has no owner. The note-taker marks them, so they can be asked about before the meeting ends."
    ]},
    {h:"Practice: notes from a meeting", body:[
      {h:"Your turn 2"},
      "Clip 1 plays below. It is part of a short meeting about a community event. Listen once and take DAQ notes in your notes app. Mark any action that is missing an owner or a date.",
      {ex:"Clip 1 plays here: part of a planning meeting. Listen once and take DAQ notes.", label:"Clip 1 (audio)", listen:"a1u2-l9-a1"},
      "The transcript and model notes are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Lena: OK, so the food fair. We agreed last week it’s on Saturday the ninth. Are we still fine with the park, not the school?\nKwame: Yes, the park. The city said yes this morning.\nLena: Great, that’s decided. Kwame, can you book the tables? We need about twenty.\nKwame: Sure, I’ll do it by Wednesday.\nLena: Thanks. And someone needs to make the poster.\nMai: I can do that, but I need the list of food stalls first.\nLena: Right. We still don’t know how many stalls we’ll have. Let’s say Mai does the poster when the list is ready.", label:"Transcript of Clip 1"},
      {ex:"D: Food fair Sat 9th, in the park (city OK)\nA: Kwame: book ~20 tables, by Wed\n   Mai: poster, after stall list (date?)\nQ: How many stalls? (owner?)\n   → who makes the stall list?", label:"Model DAQ notes", mono:true},
      "The gap is the stall list. Mai’s poster depends on it, but nobody owns it. A good note-taker would ask now: “Who’s putting the stall list together, and by when?”"
    ]},
    {h:"From notes to a spoken recap", body:[
      "Notes become useful when someone uses them. Often that means a short spoken recap: to a colleague who missed the meeting, or to the group at the end. Use Lesson 4’s summary frame, with the DAQ parts as your details.",
      {list:["Main point: “The food fair is on, and the plan is mostly set.”","Decisions: give the date and the place.","Actions: say who does what, and by when.","Open questions: say what still needs an owner."]},
      {tip:"AI note-taking tools can record and summarize a meeting. If you use one, everyone in the meeting should know and agree first ([[ai-note-taker]]). Check its summary against what you heard. These tools can miss who agreed to what, or mix up names and numbers."},
      {h:"Your turn 3"},
      "Use your DAQ notes from Your turn 2. A committee member, Bilal, missed the meeting. Record a spoken recap for him in 45 seconds or less. End by saying what is still open.",
      {lab:"speak", task:"a1u2-l9-s1", prompt:"Bilal missed the food fair meeting (Clip 1). Using your DAQ notes, give him a spoken recap in 45 seconds or less: main point, decisions, actions with owners and dates, and what is still open.", seconds:45, rubric:["I started with the main point","I gave both decisions (date and place)","I gave each action with its owner and, where known, the date","I said clearly what is still open (the stall list has no owner)","I used notes, not a word-for-word reading of the transcript","I stayed within 45 seconds"], model:"The open question is the stall list: nobody is doing it yet. Could you take that on?"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Hi Bilal, quick recap of the food fair meeting. It’s on: Saturday the ninth, in the park. The city said yes. Kwame is booking about twenty tables by Wednesday. Mai will do the poster, but only once we have the list of stalls. And that’s the open question: nobody is doing the stall list yet. Could you take that on?”", label:"Model answer to Your turn 3", listen:"a1u2-l9-a2"},
      "The recap takes about 25 seconds. It ends with the open question and turns it into a request. That is what good meeting notes are for: making sure nothing important belongs to nobody."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Writing every word (the verbatim trap)","Short notes in your own words; keep the shape"],["Notes nobody can read a week later","Use symbols you know; leave space; review within a day"],["Recording actions with no owner or date","Ask: “Who’s doing that, and by when?”"],["Believing handwriting always beats typing","A 2021 repeat of the study found only small differences; what you write matters more"],["Trusting an AI summary without checking","Check names, numbers and who agreed to what"],["Keeping notes to yourself","Turn them into a short recap or message"]]}
    ]},
    {h:"Key words", body:[
      {terms:["verbatim-trap","daq-notes","action-item","lecture-signpost","cornell-notes"]}
    ]}
   ],
   try:[
    {id:"a1u2-l9-x1", after:0, type:"mcq", q:"Why is writing every word a problem when you take notes from a talk?", options:[
      {t:"You fall behind and stop thinking about the meaning.", ok:true, why:"The verbatim trap uses your attention for copying, not understanding, and you miss what comes next."},
      {t:"Exact words are never useful in notes of any kind.", why:"Sometimes they are: a quotation, a definition, a number. The problem is trying to copy everything."},
      {t:"Speakers don’t like seeing people write down every word.", why:"Most speakers never notice. The cost is to the listener."},
      {t:"It is only a problem on a laptop.", why:"It happens with any tool. Typing fast can make it worse, but the habit is the problem."}
    ]},
    {id:"a1u2-l9-x2", after:1, type:"match", q:"Match each signpost to what you should do in your notes.", pairs:[
      ["“There are three main reasons…”","Write 1, 2, 3 and leave space","You know a list of three is coming."],
      ["“For example…”","Indent and write “e.g.”","An example supports a point; it isn’t a new point."],
      ["“On the other hand…”","Write “BUT” or ↔","A contrast is coming."],
      ["“The most important thing is…”","Mark it ★","The speaker is telling you what is central."]
    ]},
    {id:"a1u2-l9-x3", after:2, type:"mcq", q:"A speaker says, “There are three reasons the project failed,” but you only have two in your notes at the end. What should you do?", options:[
      {t:"Nothing; two is enough.", why:"The speaker said three. One is missing, and it may be important."},
      {t:"Ask: “Sorry, what was the third reason?”", ok:true, why:"The signpost told you how many to expect, so you know exactly what you missed."},
      {t:"Fill in a likely third reason from your own ideas.", why:"Your notes would then contain something the speaker never said."},
      {t:"Cross out the list.", why:"The two reasons you have are still useful."}
    ]},
    {id:"a1u2-l9-x4", after:5, type:"sort", q:"In DAQ notes, is each item a **Decision**, an **Action** or a **Question**?", buckets:["Decision","Action","Question"], items:[
      {t:"The workshop will be online", b:0, why:"This is something the group agreed."},
      {t:"Ana sends the invitation by Monday", b:1, why:"It is a task with an owner and a date."},
      {t:"Do we need a second speaker?", b:2, why:"It is still open, because nobody has decided."},
      {t:"Budget approved at $500", b:0, why:"It is an agreement, with a number."},
      {t:"Tomás checks the sound system, by Thursday", b:1, why:"It has a task, an owner and a date."},
      {t:"Which date in March? (Lena to find out)", b:2, why:"It is an open question, with someone to find the answer."}
    ]},
    {id:"a1u2-l9-x5", after:5, type:"mcq", q:"Which note is a complete **action item**?", options:[
      {t:"“We should update the opening hours on the website soon.”", why:"It has a task but no owner and no real date."},
      {t:"“Website: someone, soon.”", why:"It has no real owner and no date."},
      {t:"“Priya updates the website hours by June 2.”", ok:true, why:"It has a task, an owner and a date."},
      {t:"“Website discussed.”", why:"This records a topic, not an action."}
    ]},
    {id:"a1u2-l9-x6", after:7, type:"mcq", q:"In the food fair meeting (Clip 1), what is the main gap a note-taker should ask about?", options:[
      {t:"Whether the fair will be in the park or at the school", why:"That was decided, and the city said yes."},
      {t:"Who will make the list of food stalls, and by when", ok:true, why:"Mai’s poster depends on it, but nobody owns it."},
      {t:"How many tables Kwame will book", why:"He said about twenty."},
      {t:"What day the fair is", why:"It is Saturday the ninth, which was decided last week."}
    ]},
    {id:"a1u2-l9-x7", after:9, type:"mcq", q:"What did Urry and colleagues (2021) find when they repeated the famous laptop-versus-handwriting study?", options:[
      {t:"Handwritten notes led to much better understanding of the lecture.", why:"That was the 2014 claim. The 2021 repeat did not find a reliable difference."},
      {t:"Only small differences, which were not statistically reliable.", ok:true, why:"They reported “only small, statistically nonsignificant differences” in quiz results."},
      {t:"Laptop notes led to much better understanding.", why:"They didn’t find a reliable advantage for laptops either."},
      {t:"Note-taking itself doesn’t help at all.", why:"The study compared two ways of taking notes, not notes against no notes."}
    ]},
    {id:"a1u2-l9-x8", after:9, type:"order", q:"Put the parts of a spoken meeting recap in a useful order.", items:[
      {t:"Main point", why:"The listener gets the big picture first."},
      {t:"Decisions", why:"Next, say what is now fixed."},
      {t:"Actions: who, what, when", why:"Then say what people will do next."},
      {t:"Open questions, and a request if needed", why:"Ending here makes sure nothing is left without an owner."}
    ]}
   ],
   apply:{
    intro:"Use DAQ notes and a recap in one real meeting, class or family planning talk. You can do this later and come back. Ask before recording anyone, and don’t write private details in your notes here.",
    tasks:[
     {t:"DAQ notes in a real meeting", how:["In your next meeting (work, a club, a class, family planning), take DAQ notes.","When you hear an action with no owner or date, ask: “Who’s doing that, and by when?”","Within a day, read your notes once and fix anything unclear."], write:"Kind of meeting… Number of decisions… actions… open questions… Did I ask about a missing owner or date?…"},
     {t:"Send or say a recap", how:["After the meeting, give a 30-second spoken recap to someone, or send a short message.","Use the order: main point, decisions, actions, open questions."], write:"How I shared it… What people replied…"}
    ],
    proof:"DAQ notes from one real meeting, and one recap shared with someone. Reflection: Was there an action with no owner? Did your question fix it?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, section 4.4 “Becoming A Better Listener”, part 4.4.1 “The Classroom: Taking Notes”", note:"Optional. Note-taking advice for lectures and talks."}
   ]
  },
  /* ===================== LESSON 10 · Listening on calls and video ===================== */
  {id:"a1u2-l10", title:"Listening on calls and video", minutes:60,
   hook:{q:"On a call with a small delay, your colleague takes a moment longer than usual to answer. What do many people tend to conclude, according to research on delayed calls?", options:["That the connection is slow","That the colleague is less friendly or less engaged","That the colleague is thinking carefully","Nothing; people don’t notice short delays"], answer:1, reveal:"**Many people blame the person, not the line.** In a 2014 study, Katrin Schoenenberg and colleagues added delays to the line during conversations. With a long delay, people rated the person at the other end as less attentive and less friendly. The delay was in the technology, but it felt like a trait of the person. Knowing this helps you judge more fairly on calls."},
   goals:[
     "Explain why listening on calls and video is harder than face to face",
     "Use habits that reduce talk-over and missed words",
     "Repair a gap on a call quickly and precisely",
     "Confirm what was agreed with a short recap message"
   ],
   learn:[
    {h:"Why calls are harder", body:[
      {lead:"On a call you lose much of what helps you listen face to face. Phone calls remove faces. Video calls show faces, but the faces are small, delayed and sometimes frozen. Sound is often compressed, so some consonants are harder to hear."},
      {table:[["Face to face","On a call or video"],["You see lips, hands and posture","Small faces, or none"],["Turn-taking signals are instant","A delay ([[latency]]) can break the rhythm"],["You can hear who is speaking from where","Every voice comes from the same speaker"],["Shared room: everyone sees the same things","Each person has their own noise and screen"]]},
      "Because the cues are weaker, people misread each other more. A pause that is really a delay can feel like doubt. A colleague looking at another screen can look bored. Silence after a question can be someone still muted.",
      {key:"On calls, check before you judge. Ask whether a technical cause could explain what you noticed."}
    ]},
    {h:"Delay and talk-over", body:[
      "On many calls there is a short delay between speaking and being heard. Even a fraction of a second changes turn-taking. Two people start at the same moment, both stop, both say “Sorry, go ahead”, and both start again. This is [[talk-over]].",
      "The research described in the hook suggests a second cost: people may blame the speaker for the delay. Both problems shrink with a few habits:",
      {list:["**Pause a little longer** before you start to speak, about one second, so the other person has really finished.","**Say names** to pass the turn: “Ana, what do you think?” On a call, nobody can see whom you are looking at.","**Signal the end** of your turn: “…that’s all from me.” or “Over to you.”","**If you talk over someone, stop and give the turn back:** “Sorry, go ahead, Kemal.”"]},
      {tip:"Use a headset or earphones with a microphone if you can. They cut room noise and echo, and they put the other voice right at your ear."}
    ]},
    {h:"Video call fatigue", body:[
      "Many people find long video calls more tiring than meetings in a room. In 2021 Jeremy Bailenson, a researcher at Stanford University, proposed four reasons. He presented them as arguments to be tested, not as proven findings.",
      {table:[["Proposed cause","A practical change"],["Close-up eye gaze: faces look at you all the time, at short range","Make the video window smaller"],["Extra mental work to send and read cues","Take some meetings as audio only"],["Seeing yourself all day, like a mirror","Hide self-view once you have checked your camera"],["Staying still to remain in the frame","Use a setup that lets you move; stand for some calls"]]},
      "This [[video-call-fatigue]] matters for listening, because tired listeners miss more (Lesson 2). If you lead meetings, short breaks and audio-only options help everyone listen better.",
      "Norms about cameras differ. Some workplaces expect cameras on. Others leave it to each person. Some people can’t use video because of bandwidth, privacy at home or disability. A listener who doesn’t assume the worst about a camera that is off is being fair."
    ]},
    {h:"Practice: spot the call problems", body:[
      {h:"Your turn 1"},
      "Read the call transcript. In your notes, find **four** problems that make listening harder, and suggest a fix for each.",
      {ex:"Rui: So I think we should go with the second option.\n(Rui and Ewa start speaking at the same time.)\nEwa: Sorry, you go.\nRui: No, you go.\nEwa: OK. What do you think?\n(Silence. Two people answer at once.)\nTom: (typing loudly) Yeah, I’m fine with whatever.\nRui: Sorry, can someone repeat that? Who said “fine”?\nEwa: Let’s just do option two then. Bye!", label:"Your turn 1: a messy call"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (any four of these). (1) Rui and Ewa talk over each other at the start. Pause a second before speaking, and if you clash, one person gives the turn back by name. (2) “What do you think?” has no name, so two people answer. Say whom you are asking. (3) Tom types loudly while answering, and his “fine with whatever” is pseudo-listening (Lesson 1). He should mute while typing, or stop typing, and give a real answer. (4) Rui can’t tell who spoke. On a large call, people can say their names, or the leader can confirm: “Tom, you’re fine with option two?” (5) The call ends without a clear decision or confirmation. Recap before you say goodbye."
    ]},
    {h:"Repairing gaps on a call", body:[
      "On calls you will miss things: a frozen picture, a word lost in noise, a dog barking. The repair is the same as in Lesson 8, made a little more specific to the technology.",
      {table:[["Situation","What to say"],["The sound broke up","“You broke up for a second. Could you repeat from ‘the new date is’?”"],["You missed the end","“Sorry, I lost you after ‘budget’. What was the last part?”"],["Someone is muted","“I think you’re on mute.”"],["Bad connection overall","“The line is bad. Can I call you back?” or “Could you type that in the chat?”"],["A number on a bad line","“Could you put the number in the chat, so I have it exactly?”"]]},
      "The best repairs name the **last thing you heard**. That tells the speaker exactly where to start again. Asking for numbers, names and links in the chat is a good habit: it gives everyone a written copy.",
      {tip:"Turn on live captions if your call app has them. They help with accents, noise and names. Captions make mistakes too, so check names and numbers."}
    ]},
    {h:"Confirming with a recap message", body:[
      "Calls leave no record unless someone makes one. After any call where something was agreed, send a short [[recap-message]]: what was decided, who does what, by when. It catches misunderstandings while they are still easy to fix.",
      {ex:"Hi Joon, thanks for the call. To confirm:\n• Delivery moves to Thursday, March 12.\n• I’ll send the updated invoice today.\n• You’ll check whether the loading dock is free before 10 a.m., and let me know by Monday.\nLet me know if I got anything wrong.", label:"Worked example: a recap message"},
      "It is the same DAQ thinking from Lesson 9, written as a message. The last line invites correction, like a check-back question.",
      ]},
    {h:"Practice: write the recap", body:[
      {h:"Your turn 2"},
      "Clip 1 plays below. It is the end of a phone call between Esi, who runs a small catering business, and a customer, Mr. Navarro. Listen once, and take quick notes as you listen: there are several numbers. Then write Esi’s recap message to Mr. Navarro in your notes: no more than 60 words.",
      {ex:"Clip 1 plays here: the end of a phone call. Listen once, then write the recap message.", label:"Clip 1 (audio)", listen:"a1u2-l10-a1"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hi Mr. Navarro, thanks for the call. To confirm:\n• Lunch for 40 people, Saturday the 18th, at 1 p.m.\n• 3 vegetarian meals; 1 guest can’t eat nuts.\n• We’ll bring plates and glasses ($50 extra).\n• I’ll send the final price by Wednesday; you’ll pay the deposit then.\nPlease let me know if anything is wrong.\nEsi", label:"Model answer to Your turn 2"},
      "Check yours for the numbers (40, 18th, 1 p.m., 3, 1, $50) and the two actions with owners: Esi sends the price by Wednesday; Mr. Navarro pays the deposit. The allergy is the detail you can least afford to lose."
    ]},
    {h:"Practice: a repair out loud", body:[
      {h:"Your turn 3"},
      "Clip 2 plays below. You are on a call with your colleague Darius. The line breaks up in the middle. Listen once. Then record what you would say: (1) a precise repair that names the last thing you heard, and (2) a check-back of everything you did catch.",
      {ex:"Clip 2 plays here: a call with a bad line. Listen once, then record your repair.", label:"Clip 2 (audio)", listen:"a1u2-l10-a2"},
      {lab:"speak", task:"a1u2-l10-s1", prompt:"The line broke up while Darius was speaking (Clip 2). Ask for the missing part precisely, and check back what you did hear.", seconds:30, rubric:["I said that the line broke up, briefly","I named the last thing I heard (“the new date is…”)","I asked only for the missing part","I checked back what I did catch, before and after the gap","I suggested a way to get it exactly (the chat or a message), or asked for a date for the slides","I sounded calm and friendly"], model:"Sorry, you broke up after “the new date is”. What’s the new date?"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Sorry, Darius, you broke up after ‘the new date is’. What’s the new date? Could you put it in the chat too? And I got that it’s twenty minutes now, not forty, and I’ll update the slides before then. Is that right?”", label:"Model answer to Your turn 3", listen:"a1u2-l10-a3"},
      "The repair takes about 20 seconds. It names the exact gap, asks for the date in writing, and confirms the rest. Darius only has to give one piece of information."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Judging someone as cold or slow on a delayed call","Ask whether the delay could be technical"],["Asking “What do you think?” with no name","Say whom you are asking"],["Pretending you heard through a bad connection","Name the last thing you heard; ask for the rest"],["Ending a call without confirming","Recap before you say goodbye, and send a recap message"],["Typing or reading while someone speaks on a call","Mute and look away from other windows; listen fully"],["Assuming a camera that is off means not listening","There are many reasons; judge by what people say"]]}
    ]},
    {h:"Key words", body:[
      {terms:["talk-over","video-call-fatigue","recap-message","latency","video-call"]}
    ]}
   ],
   try:[
    {id:"a1u2-l10-x1", after:0, type:"mcq", q:"On a video call, a colleague pauses before answering your question. What is the fairest first thought?", options:[
      {t:"“She disagrees but won’t say so.”", why:"It is possible, but it ignores a common technical cause. Check before you judge."},
      {t:"“It could be a delay, or she may still be unmuting.”", ok:true, why:"Weak cues and delay make pauses common on calls. A technical cause is often the simplest explanation."},
      {t:"“She wasn’t really listening when I asked the question.”", why:"You don’t know that yet. The pause alone isn’t evidence."},
      {t:"“She doesn’t like me or my idea.”", why:"A pause on a call is a weak signal. Many things can cause it."}
    ]},
    {id:"a1u2-l10-x2", after:1, type:"mcq", q:"Two people start speaking at the same time on a call. What is the most useful response?", options:[
      {t:"Keep talking, but a little louder.", why:"That makes the overlap worse, and the other person loses their turn."},
      {t:"Stop and pass the turn: “Go ahead, Kemal.”", ok:true, why:"Naming the person ends the “you go, no you go” loop."},
      {t:"Stay silent until someone else speaks.", why:"The silence often leads to another clash. A clear handover is quicker."},
      {t:"Leave the call and rejoin.", why:"That doesn’t solve turn-taking."}
    ]},
    {id:"a1u2-l10-x3", after:2, type:"match", q:"Match each of Bailenson’s proposed causes of video call fatigue to a practical change.", pairs:[
      ["Close-up eye gaze","Make the video window smaller","Smaller faces feel less like being stared at, close up."],
      ["Seeing yourself all day","Hide self-view after checking your camera","It removes the “mirror” effect."],
      ["Staying still in the frame","Use a setup that lets you move","Movement is more natural, as in a room."],
      ["Extra work to send and read cues","Take some meetings as audio only","Audio removes the need to manage visual cues."]
    ]},
    {id:"a1u2-l10-x4", after:2, type:"mcq", q:"How did Bailenson present his four causes of video call fatigue?", options:[
      {t:"As proven results from many experiments", why:"He wrote that readers should treat them as arguments, not yet scientific findings."},
      {t:"As arguments still to be tested directly", ok:true, why:"His 2021 paper was a theoretical argument, and he said so."},
      {t:"As a summary of a large survey of companies", why:"It wasn’t a survey report."},
      {t:"As rules that video apps must follow", why:"He suggested design changes, but they aren’t rules."}
    ]},
    {id:"a1u2-l10-x5", after:5, type:"spot", q:"Tap each repair request that tells the speaker **exactly where to start again**.", ask:"says where to start again", parts:[
      {t:"“Sorry, what?”", flag:false, why:"It doesn’t say which part was lost."},
      " ",
      {t:"“You broke up after ‘the new budget is’. What was the figure?”", flag:true, why:"It names the last words heard and the missing piece."},
      " ",
      {t:"“I lost you after ‘Tuesday’. Could you repeat the rest?”", flag:true, why:"It gives a clear starting point."},
      " ",
      {t:"“The connection is bad.”", flag:false, why:"It may be true, but it doesn’t ask for anything specific."}
    ]},
    {id:"a1u2-l10-x6", after:6, type:"mcq", q:"Why does the recap message end with “Let me know if I got anything wrong”?", options:[
      {t:"It is a polite way to end any email.", why:"It is polite, but it has a job: inviting correction."},
      {t:"It invites corrections while they are still easy to make.", ok:true, why:"Like a check-back question, it turns the recap into a check."},
      {t:"It shows the writer is unsure about everything in the message.", why:"It doesn’t show doubt. It shows care about getting details right."},
      {t:"It is required by law in business messages.", why:"No such rule applies. It is a useful habit."}
    ]},
    {id:"a1u2-l10-x7", after:8, type:"mcq", q:"In Esi’s recap for Mr. Navarro, which detail is most important not to lose?", options:[
      {t:"That one guest can’t eat nuts", ok:true, why:"An allergy mistake can make someone sick. It matters more than any other detail."},
      {t:"That Mr. Navarro said “Perfect”", why:"That is a polite reaction, not information to act on."},
      {t:"That the call was on the phone", why:"It doesn’t change any action."},
      {t:"The word “deposit”", why:"The deposit matters, but a food allergy is a safety issue."}
    ]},
    {id:"a1u2-l10-x8", after:10, type:"order", q:"Darius’s line broke up. Put the parts of a good repair in order, as in the model.", items:[
      {t:"Say briefly that the line broke up", why:"It explains why you are asking."},
      {t:"Name the last thing you heard", why:"It tells Darius where to start again."},
      {t:"Ask for the missing part, in writing too", why:"The chat gives an exact copy of the date."},
      {t:"Check back what you did catch", why:"It confirms the rest of the message."}
    ]}
   ],
   apply:{
    intro:"Use these habits on your next calls. You can come back later to finish your notes. Don’t write private details about the people you call.",
    tasks:[
     {t:"Three call habits", how:["On your next call with two or more people, use three habits. Pause a second before speaking. Say names when you pass the turn. Repair gaps by naming the last thing you heard.","If your app has live captions, try them once."], write:"The call (kind, no names)… Habits I used… What changed…"},
     {t:"Send one recap message", how:["After a call where something was agreed, send a short recap: decisions, who does what, by when.","End with: “Let me know if I got anything wrong.”","Notice if anyone corrects or adds anything."], write:"Did anyone correct anything?… What would have gone wrong without the recap?…"}
    ],
    proof:"Notes on one call where you used three habits, and one recap message you sent. Reflection: Did anyone correct your recap? Did pausing a second reduce talk-over?"
   },
   read:[
    {book:"eps", where:"Appendix C “Public Speaking Online”", note:"Optional. Written for online speakers, with useful points for listeners and meeting leaders too."}
   ]
  },
  /* ===================== LESSON 11 · Practice: summarize a talk aloud ===================== */
  {id:"a1u2-l11", title:"Practice: summarize a talk aloud in 60 seconds", minutes:60,
   hook:{q:"You have 60 seconds to tell someone what a talk said. Where should your summary start?", options:["With how the talk started","With the speaker’s name and job","With the main point of the talk","With the most surprising detail"], answer:2, reveal:"**With the main point.** If your listener only hears your first sentence, they should still know what the talk was about. Many people start at the start of the talk and run out of time before the point. This lesson puts the whole unit together into one method, then you repeat your baseline from Lesson 1."},
   goals:[
     "Use a before–during–after method to summarize a talk you hear once",
     "Plan a 60-second spoken summary on a small card",
     "Judge a summary with a clear rubric",
     "Record your after-take and compare it with your baseline"
   ],
   learn:[
    {h:"One skill that uses the whole unit", body:[
      {lead:"Summarizing a talk aloud is something people do all the time: after a meeting, a class, a doctor’s visit, a news story, a talk at work. It is also a fair test of listening, because you can’t summarize what you didn’t take in."},
      "A good 60-second summary uses almost every lesson in this unit:",
      {table:[["Lesson","What it adds"],["1 Hearing vs listening","A purpose before you start"],["2 Barriers","Removing distractions and not rehearsing a reply"],["4 Paraphrase and summary","Main point first, in your own words, with conditions kept"],["7 Critical listening","Separating the speaker’s claims from your view"],["8 Fast speech","Listening for stressed words and numbers"],["9 Notes","Short notes that keep the shape"]]},
      "This lesson gives you a method, a short planning card and a rubric. Then you repeat the baseline task from Lesson 1."
    ]},
    {h:"Before, during, after", body:[
      {table:[["When","What to do"],["Before","Set your purpose: “I will report this.” Clear away distractions. Have a place to write five or six words."],["During","Listen for the frame (“one change and one request”, “three reasons”). Write the main point, three key details, any numbers, and how it ends."],["After (15 seconds)","Look at your notes. Choose your first sentence. Circle the two or three details you will use. Then speak."]]},
      "The 15 seconds after the talk matter. Many people start speaking at once and organize as they go. A few seconds of planning usually gives a clearer, shorter summary.",
      {h:"A speaking frame"},
      {ol:["**Main point**: “The talk was about… The main point is…”","**Key details** (two or three): “First… Also… And…”","**Ending**: “She ended by asking…” or “The next step is…”"]},
      "Keep the speaker’s view separate from yours. Say “She argued…”, “He thinks…”, “According to her…”. If you want to add your opinion, say so clearly at the end: “My own view is…”."
    ]},
    {h:"Practice: plan, then speak", body:[
      {h:"Your turn 1"},
      "Clip 1 plays below. Rosa, a librarian, speaks at a neighborhood meeting. Listen once and make a planning card with no more than **30 words**: the main point, three details and the ending. Then record your summary from the card.",
      {ex:"Clip 1 plays here: Rosa talks about a new library service. Listen once and make your planning card.", label:"Clip 1 (audio)", listen:"a1u2-l11-a1"},
      {lab:"speak", task:"a1u2-l11-s1", prompt:"Summarize Rosa’s talk about the library of things (Clip 1) in 60 seconds or less, from your planning card.", seconds:60, rubric:["I started with the main point","I gave two or three key details correctly","My numbers and dates were right","I said how the talk ended (her request)","I kept Rosa’s views as hers","I finished within 60 seconds"], model:"Rosa’s talk was about a new service at the library. It starts soon."},
      "A model card and summary are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"★ Library of things, from April\n· borrow objects (drills, tents…), 1 wk, free w/ card\n· b/c tools expensive, rarely used\n· ~60 now → 200 by yr end\nEnd: donate unused tools", label:"Model planning card", mono:true},
      {ex:"“Rosa from the Northside library talked about a new service starting in April: a library of things. You borrow objects instead of books, things like drills, sewing machines and tents. It’s free with a library card, and you keep each item for a week. She said they started it because people often need a tool only once a year, and buying one is expensive and wasteful. They have about sixty items now and want two hundred by the end of the year. She ended by asking people to donate tools they don’t use.”", label:"Model summary (about 40 seconds)", listen:"a1u2-l11-a2"},
      "Notice “She said they started it because…”. The reason is Rosa’s view, so the summary keeps it as hers. The telescope and the pressure washer are left out: one or two examples are enough."
    ]},
    {h:"Judging a summary", body:[
      "To improve, you need to see what “good” looks like. This rubric works for any talk. It is close to your Lesson 1 baseline rubric, but not the same: that one checks Dalia’s request for help, and this one adds a point on keeping the speaker’s view as theirs.",
      {table:[["Point","What to listen for"],["Main point first","The first sentence says what the talk was about"],["Key details","Two or three, correct, and the ones that matter"],["Numbers","Every number, date and time is right"],["Own words","Not a list of the speaker’s sentences"],["Speaker’s view kept as theirs","“She said…”, “He argued…”"],["Time","Finished within 60 seconds, without rushing"]]},
      ]},
    {h:"Practice: compare two summaries", body:[
      {h:"Your turn 2"},
      "Two learners summarized Rosa’s talk. Use the rubric. In your notes, say which summary is stronger, and give **two** specific reasons.",
      {ex:"Summary A: “So Rosa started by saying hello, and she said she’s from the library, the Northside branch, and then she said they’re starting something new, and it’s, um, like you can borrow drills and sewing machines and a pressure washer and tents and a telescope, and she said it’s a good idea because tools are expensive…”\n\nSummary B: “Rosa from the Northside library announced a ‘library of things’ starting in April. People can borrow tools and other objects for a week, free with a library card. They have about sixty items and want two hundred by the end of the year. She asked people to donate unused tools.”", label:"Your turn 2: two summaries"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** Summary B is stronger. (1) It starts with the main point: a new library of things from April. Summary A starts with “hello” and reaches the point slowly. (2) B gives the key details and numbers (one week, free, sixty and two hundred). A lists every example but leaves out the rules and the numbers. (3) B includes the ending, the request for donations; A runs out before it. (4) A also states “it’s a good idea” as if it were fact. Rosa gave a reason; a summary should say “she said”."
    ]},
    {h:"Your after-take", body:[
      "Now repeat the task from Lesson 1, under the same conditions. This is your **after-take**.",
      {list:["Play Lesson 1’s Clip 1, Dalia’s talk about the repair café, **once**. It is below.","Use the method: purpose, frame, short notes, 15 seconds to plan.","Record your summary in 60 seconds or less.","Don’t listen to your baseline until you have recorded the new take."]},
      "You may remember some of Dalia’s talk from Lesson 1. That’s fine. Focus on what the method changes: the main point first, every number right, and a clear ending.",
      {h:"Your turn 3"},
      {ex:"Clip 1 from Lesson 1 plays here again: Dalia’s talk about the repair café. Listen once, plan for 15 seconds, then record.", label:"Lesson 1, Clip 1 (audio)", listen:"a1u2-l1-a1"},
      {lab:"speak", task:"a1u2-l1-s0-after", prompt:"After-take. You just heard Dalia’s talk (Lesson 1, Clip 1) again. A friend missed the meeting. Tell them what Dalia said, in 60 seconds or less.", seconds:60, rubric:["I said the main point near the start","I gave the change correctly (the new hours and when they start)","I said what help Dalia needs and why","My numbers were right","I used my own words, not a list of her sentences","I finished within 60 seconds"]},
      "When you have saved it, go on to compare your two takes."
    ]},
    {h:"Compare your two takes", body:[
      "Play your baseline from Lesson 1, then your after-take. Use the Speaking Lab rubric for both: it is the same for the two takes. Write your answers in your notes.",
      {ol:["How long did each take last?","What was your first sentence in each?","Which numbers did each take get right: March, ten in the morning until two, the old one to five, about half, two volunteers?","Did either take include something Dalia didn’t say?","What is one thing that is clearly better now?","What is one thing to work on next?"]},
      {ex:"“Dalia, who runs the repair café at the community center, told us about one change and asked for one kind of help. The change: from March, it’s open from ten in the morning until two, instead of one to five, because the hall is needed in the afternoon. The help: they need volunteers who can fix phones and laptops. Those are now about half of what people bring, and only two volunteers can do it. You don’t need to be an expert. If you’re interested, talk to her after the meeting.”", label:"A model summary of Dalia’s talk (about 35 seconds)", listen:"a1u2-l11-a3"},
      "Listening habits can take time to change, and the effort pays off. Even one clear improvement, such as starting with the main point or getting every number right, makes a real difference to the people you report to. The Speaking Lab keeps both takes, so you can come back to them later."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","What helps"],["Starting at the beginning of the talk","Start with the main point"],["Listing every example","One or two examples are enough"],["Speaking right away with no plan","Take 15 seconds to choose your first sentence and details"],["Mixing your opinion into the summary","Keep the speaker’s view as theirs; add yours at the end, and say it is yours"],["Comparing takes from memory","Play both takes and use the same rubric"]]}
    ]},
    {h:"Key words", body:[
      {terms:["spoken-summary","check-back","daq-notes","listening"]}
    ]}
   ],
   try:[
    {id:"a1u2-l11-x1", after:1, type:"order", q:"Put the steps of the method in order.", items:[
      {t:"Set a purpose and clear away distractions", why:"Before: you know why you are listening."},
      {t:"Listen for the frame and note the main point, details and numbers", why:"During: short notes keep the shape."},
      {t:"Take 15 seconds to choose your first sentence and details", why:"After: a few seconds of planning gives a clearer summary."},
      {t:"Speak: main point, details, ending", why:"The speaking frame keeps it short and clear."}
    ]},
    {id:"a1u2-l11-x2", after:1, type:"mcq", q:"Which first sentence is best for a 60-second summary of a talk about a new bike-share program?", options:[
      {t:"“So the speaker started by thanking everyone for coming.”", why:"That is how the talk started, not what it was about."},
      {t:"“The city is starting a bike-share program in June.”", ok:true, why:"It gives the main point and when, at once."},
      {t:"“Bikes are a great way to get around.”", why:"That is an opinion, and it doesn’t say what the talk was about."},
      {t:"“There was a lot of information.”", why:"It gives the listener nothing to hold on to."}
    ]},
    {id:"a1u2-l11-x3", after:1, type:"mcq", q:"A speaker says, “I believe a four-day week would make us more productive.” How should a summary report this?", options:[
      {t:"“A four-day week makes people more productive.”", why:"That turns the speaker’s belief into a fact."},
      {t:"“She believes a four-day week would make people more productive.”", ok:true, why:"It keeps the view as hers, as a fair summary should."},
      {t:"“She is wrong about the four-day week.”", why:"That is your judgment, not a summary."},
      {t:"Leave it out of the summary, because it is only an opinion.", why:"If it is the speaker’s main point, the summary needs it, marked as her view."}
    ]},
    {id:"a1u2-l11-x4", after:3, type:"spot", q:"Tap the parts of this planning card that are **not needed** for a 60-second summary of Rosa’s talk.", ask:"is not needed", parts:[
      {t:"★ Library of things, April", flag:false, why:"This is the main point and when it starts."},
      " · ",
      {t:"1 wk, free w/ card", flag:false, why:"These are key rules people need."},
      " · ",
      {t:"telescope, pressure washer, tents, drills, sewing machines", flag:true, why:"Five examples is too many; one or two are enough."},
      " · ",
      {t:"Rosa said hello", flag:true, why:"Greetings don’t belong in a summary."},
      " · ",
      {t:"~60 → 200", flag:false, why:"These numbers show the size and the goal."},
      " · ",
      {t:"End: donate", flag:false, why:"The ending is the speaker’s request."}
    ]},
    {id:"a1u2-l11-x5", after:6, type:"mcq", q:"Summary A of Rosa’s talk says “it’s a good idea because tools are expensive”. What is the main problem?", options:[
      {t:"It presents Rosa’s reason as the summarizer’s own view.", ok:true, why:"Rosa gave a reason. A fair summary says “she said” and doesn’t judge the idea as good or bad."},
      {t:"Tools are not expensive.", why:"Whether they are isn’t the point. The problem is whose view it is."},
      {t:"It is too short to cover the talk.", why:"Summary A is long. Its problems are order, missing details and mixing in a judgment."},
      {t:"It uses the word “because”, which a summary should avoid.", why:"Reasons are fine. They just need to be marked as the speaker’s."}
    ]},
    {id:"a1u2-l11-x6", after:6, type:"match", q:"Match each problem in a summary to the rubric point it fails.", pairs:[
      ["The first sentence is about the speaker saying hello","Main point first","The listener doesn’t learn what the talk was about."],
      ["“From May” instead of “from March”","Numbers","Dates, times and figures must be exact."],
      ["The summary repeats the speaker’s sentences one by one","Own words","Copying isn’t summarizing."],
      ["The summary takes 95 seconds","Time","The task was 60 seconds or less."]
    ]},
    {id:"a1u2-l11-x7", after:8, type:"mcq", q:"What is the fairest way to compare your baseline and after-take?", options:[
      {t:"Remember how the first one felt and compare it with the second.", why:"Memory is unreliable. Play both recordings."},
      {t:"Play both and check each against the same rubric.", ok:true, why:"The same rubric for both makes the comparison fair."},
      {t:"Only listen to the after-take, since it is newer.", why:"Without the baseline, you can’t see what changed."},
      {t:"Ask whether the second one sounds more native.", why:"The goal is a clear, accurate summary, not a particular accent."}
    ]},
    {id:"a1u2-l11-x8", after:8, type:"mcq", q:"In Dalia’s talk, which of these is a key detail a summary must get right?", options:[
      {t:"The new hours: ten in the morning until two, from March", ok:true, why:"It is the change she announced. People who come at the old time will find it closed."},
      {t:"That a volunteer once fixed a cello", why:"It is a nice example, but nobody needs it to act."},
      {t:"That she said “Good evening”", why:"It is a greeting, not content."},
      {t:"That the café is at the Elm Street community center", why:"It may help, but her audience already knows where the café is. The hours and the request matter more."}
    ]}
   ],
   apply:{
    intro:"Use the 60-second summary in real life. You can do these over the next week and come back to finish your notes. Don’t write private details about anyone.",
    tasks:[
     {t:"Summarize a real talk", how:["Choose a talk, a news story, a class or a work update of two to five minutes.","Use the method: purpose, frame, short notes, 15 seconds to plan.","Tell someone what it said, in 60 seconds or less. Or record it in the Speaking Lab."], write:"What I listened to (type, not a link)… My first sentence… What the listener asked…"},
     {t:"Plan your next step", how:["Look at your comparison of the two takes.","Choose one rubric point to keep practicing.","Find one regular situation where you can practice it (a weekly meeting, a podcast you like, a call with family)."], write:"My rubric point… Where I will practice… How often…"}
    ],
    proof:"Notes on one real summary you gave, and a practice plan built on your before-and-after comparison. Reflection: What changed most between your two takes? What will you practice next?"
   },
   read:[
    {book:"commprac", where:"Chapter 4 “Listening”, section 4.3 “Understanding Listening to Become a Better Communicator”, part 4.3.6 “One last tip: Be Clear on the ‘Take-Away’ Message”", note:"Optional. Listening for the main message."}
   ]
  },
  ],
  checkpoint:["a1u2-q02","a1u2-q08","a1u2-q14","a1u2-q20","a1u2-q28","a1u2-q33","a1u2-q38","a1u2-q41","a1u2-q44","a1u2-q51","a1u2-q56","a1u2-q62"],
  cpBank:[
   {id:"a1u2-cp01", lesson:"a1u2-l1", level:2, q:"Bongani’s partner says, “The plumber is coming at eight tomorrow, so don’t lock the side gate.” Bongani says “OK” while watching a match, and locks the gate that night. Which HURIER step most likely failed first?", options:[
     {t:"Understanding: the words never became a plan he could act on", ok:true, why:"His “OK” answered the sound. Without building the meaning, there was nothing to remember."},
     {t:"Evaluating: he judged the request and decided not to follow it", why:"Nothing suggests he decided anything. He never got as far as judging the message."},
     {t:"Interpreting: he misread his partner’s tone", why:"The message was plain; tone wasn’t the issue."},
     {t:"Responding: “OK” was the wrong reply", why:"He did respond (“OK”), but to the sound, not the meaning. The failure came earlier."}]},
   {id:"a1u2-cp02", lesson:"a1u2-l2", level:2, q:"In a team meeting, Ayumi spends Lena’s update planning her own answer to a question Lena asked earlier. What is this barrier, and what is a good fix?", options:[
     {t:"Reply-rehearsing; note one word, then return to Lena", ok:true, why:"Her attention moved to her own next words. Writing one word to hold her idea frees her attention for Lena."},
     {t:"Noise; she should move to a quieter room before Lena goes on", why:"Nothing outside is getting in the way."},
     {t:"Selective listening; she should listen only for the parts about her", why:"That is a different barrier, and it is not a fix."},
     {t:"Defensive listening; she should apologize to Lena afterward", why:"She isn’t hearing an attack."}]},
   {id:"a1u2-cp03", lesson:"a1u2-l3", level:2, q:"Gustavo says, “I passed the exam, but only just. I don’t know if I’m ready for the job.” Which reflection is most accurate?", options:[
     {t:"“You passed, but you’re not sure you feel ready.”", ok:true, why:"It keeps both parts: the pass and the doubt."},
     {t:"“So you failed.”", why:"He passed; this distorts the facts."},
     {t:"“Congratulations, you’re ready!”", why:"It ignores his doubt."},
     {t:"“I passed only just too, years ago, and I was fine.”", why:"This is a shift response."}]},
   {id:"a1u2-cp04", lesson:"a1u2-l4", level:2, q:"Your manager says: “We can probably give you Friday off, as long as the report is finished by Thursday.” Which paraphrase keeps the meaning?", options:[
     {t:"“So Friday off is likely, if the report is done by Thursday. Right?”", ok:true, why:"It keeps “probably” and the condition, in new words, with a check-back."},
     {t:"“Great, so I have Friday off.”", why:"It loses both the “probably” and the condition."},
     {t:"“So I can’t have Friday off.”", why:"It reverses the meaning."},
     {t:"“We can probably give you Friday off, as long as the report is finished.”", why:"It is mostly parroting, and it drops “by Thursday”."}]},
   {id:"a1u2-cp05", lesson:"a1u2-l5", level:2, q:"Which set of questions follows the question funnel?", options:[
     {t:"“How’s the new apartment?” → “You said it’s noisy. Noisy how?” → “So mainly at night?” → “Would earplugs help, or is it worse than that?”", ok:true, why:"It goes from an open question to a probing one and a clarifying one, then ends with a closed question to confirm."},
     {t:"“Is it noisy?” → “Is it big?” → “Is it expensive?” → “Do you like it?”", why:"These are only closed questions, and none builds on the answers."},
     {t:"“How’s the apartment, is it noisy, and what’s the rent?”", why:"This is a stacked question."},
     {t:"“You hate it, don’t you?” → “It’s the noise, isn’t it?” → “So you’ll move?”", why:"These are leading questions."}]},
   {id:"a1u2-cp06", lesson:"a1u2-l6", level:2, q:"A friend says she didn’t get a promotion. Which response is a support response that also avoids the fix-it reflex?", options:[
     {t:"“Oh no. That’s so disappointing. How are you feeling about it?”", ok:true, why:"It names a feeling and keeps the focus on her, with no advice."},
     {t:"“You should start looking for a new job, somewhere that values you.”", why:"This is advice, and it comes too early."},
     {t:"“I didn’t get promoted for years either, so I know how it goes.”", why:"This is a shift response: it moves the attention to you."},
     {t:"“At least you still have your job, and there’s always next year.”", why:"It makes light of the feeling."}]},
   {id:"a1u2-cp07", lesson:"a1u2-l7", level:2, q:"A speaker says, “Since we added the new menu, sales are up 20%. The menu works.” What is the most important missing piece?", options:[
     {t:"Whether anything else changed, and how sales moved before", ok:true, why:"Without it, the rise may come from the season or something else."},
     {t:"How many dishes the new menu has, and what they cost", why:"That is a detail about the menu, not about whether it caused the rise."},
     {t:"The speaker’s job title and how long she has worked there", why:"It doesn’t test the claim."},
     {t:"Nothing; 20% proves it", why:"A rise after a change doesn’t prove the change caused it."}]},
   {id:"a1u2-cp08", lesson:"a1u2-l7", level:3, q:"A neighbor at a meeting says, “Everyone on our street is against the new apartment building.” What is the fairest critical question?", options:[
     {t:"“How many people on the street did you talk to?”", ok:true, why:"It tests the word “everyone” politely, without taking a side."},
     {t:"“Why are you against progress?”", why:"It is hostile, and it takes a side."},
     {t:"“So it shouldn’t be built.”", why:"That jumps to a conclusion."},
     {t:"“How tall will the new building be, and how many floors?”", why:"It is a fair question about the plan, but it doesn’t test the claim about “everyone”."}]},
   {id:"a1u2-cp09", lesson:"a1u2-l8", level:2, q:"On a call, a supplier says the delivery is “on the fif… of May”. Which request is most precise?", options:[
     {t:"“Sorry, the delivery is on the fifth or the fifteenth of May?”", ok:true, why:"It says what you heard and offers the two likely options."},
     {t:"“Sorry, could you repeat the whole thing again from the very start?”", why:"It asks for everything, when only the date was missing."},
     {t:"“Your accent is hard to follow.”", why:"It comments on the person, not the words."},
     {t:"“OK, thanks.”", why:"You still don’t know the date."}]},
   {id:"a1u2-cp10", lesson:"a1u2-l9", level:2, q:"Which set of meeting notes follows the DAQ method?", options:[
     {t:"“D: Fair in the park. A: Kwame, tables, Wed. Q: Stall list?”", ok:true, why:"It has a decision, an action with an owner and a date, and an open question."},
     {t:"“Lena opened, Kwame talked about the park, Mai about posters.”", why:"This records who spoke, not what was decided."},
     {t:"A word-for-word transcript of the whole meeting", why:"That is the verbatim trap."},
     {t:"“Good meeting ★”", why:"It has no decisions, actions or questions."}]},
   {id:"a1u2-cp11", lesson:"a1u2-l10", level:2, q:"On a call with a noticeable delay, a client answers slowly. What does research on delayed calls suggest you watch out for?", options:[
     {t:"Blaming the client for what may be a technical delay", ok:true, why:"People tend to judge the far-end partner as less attentive or less friendly when the cause is the delay."},
     {t:"That a slow answer means the client is probably lying to you", why:"Nothing supports that."},
     {t:"That delays make people speak faster and less carefully on calls", why:"That is not the issue described in the research."},
     {t:"Delays have no effect on how people judge each other", why:"Research suggests they can."}]},
   {id:"a1u2-cp12", lesson:"a1u2-l11", level:2, q:"Which is the best first sentence for a 60-second summary of a talk about a new recycling rule?", options:[
     {t:"“From July, the city will collect food waste separately, every Tuesday.”", ok:true, why:"It gives the main point, with when and how often."},
     {t:"“The speaker began by saying the hall was cold.”", why:"How the talk began isn’t the point."},
     {t:"“Recycling is very important.”", why:"This is an opinion, and it doesn’t say what the talk announced."},
     {t:"“There were many slides.”", why:"It says nothing about the content."}]}
  ],
  codex:[
   {id:"listening-process", title:"How listening works", aka:["hearing vs listening","HURIER model","pseudo-listening"], tags:["listening","communication"],
    summary:"Hearing is taking in sound; listening is receiving, building meaning and responding. The HURIER model splits listening into six steps.",
    levels:{
     starter:[
      "**Hearing** happens to you: sound reaches your ears whether you want it or not. **Listening** is something you do: you pay attention, work out what the words mean, and respond.",
      "You can hear every word and still not listen. If a friend tells you a plan while you read your phone, and you say “Mm-hm”, the sound arrived but the message did not. Looking like you listen while your mind is elsewhere is called **pseudo-listening**.",
      "A simple habit helps more than any other: before someone speaks, ask yourself why you are listening. To act on it? To support the person? To decide? To report it to someone else? Your purpose tells your attention what to look for."
     ],
     builder:[
      "The International Listening Association defines listening as “the process of receiving, constructing meaning from, and responding to spoken and/or nonverbal messages”. Each verb is a separate job, and each can fail.",
      "Judi Brownell’s **HURIER** model names six steps: **H**earing, **U**nderstanding, **R**emembering, **I**nterpreting (tone and situation), **E**valuating (is it true, fair, possible?) and **R**esponding. The steps overlap and loop, but the model helps you diagnose. Writing 3:50 for 3:15 is a hearing or understanding failure. Forgetting a plan by Thursday is a remembering failure. Taking “Fine, do what you want” at face value is an interpreting failure.",
      {list:["Set a purpose before you listen.","Use your spare thinking time to follow the speaker: predict, sum up, notice gaps.","Respond to the content, not only the sound: “Thursday at four, OK.”"]}
     ],
     pro:[
      "In 1957 Ralph Nichols and Leonard Stevens reported in the *Harvard Business Review* that, right after a short talk, the average listener in their tests remembered about half of it, and about 25% two months later. They also put average American speech at about 125 words per minute and argued that thought runs much faster. The spare capacity is where attention drifts.",
      "Treat these figures as historical and approximate. They come from tests in the 1950s and vary with the material and the listener. Popular percentages (“we remember 10% of what we hear”) often have no traceable source. When you quote a listening statistic, say where it comes from.",
      "Listening is the half of the transactional model the speaker can’t see. A listener’s responses are the main evidence a speaker has that meaning was shared, which is why pseudo-listening is costly: it sends false evidence."
     ]
    },
    related:["listening-barriers","active-listening","paraphrase-summary-spoken"],
    read:[{book:"commprac", where:"Chapter 4 “Listening”, sections 4.1 and 4.2"}],
    sources:[{t:"International Listening Association, “Listening definition”", url:"https://www.listen.org/listening-definition"},{t:"Nichols and Stevens, “Listening to People”, Harvard Business Review, September 1957", url:"https://hbr.org/1957/09/listening-to-people"}],
    checked:"2026-12"},
   {id:"listening-barriers", title:"Barriers to listening", aka:["selective listening","defensive listening","reply-rehearsing","listening noise"], tags:["listening","communication"],
    summary:"What blocks listening, sorted by where it starts: outside, in the body, in the mind, or between people, with a practical fix for each.",
    levels:{
     starter:[
      "A **listening barrier** is anything that stops a message from getting through. Some are outside you: noise, a bad phone line, alerts. Some are in your body: hunger, tiredness, pain. Many are in your mind: worry, strong feelings, or being sure you already know what the speaker will say.",
      "Barriers in the mind are the hardest to notice, but also the ones you can work on. Everyone’s mind wanders. A good listener notices it and comes back."
     ],
     builder:[
      {table:[["Barrier","What happens","A fix"],["Assumption","You decide the meaning before the end","Wait for the end; then check"],["Selective listening","You keep only what you like","Listen for one thing you don’t expect"],["Defensive listening","You hear blame in a neutral request","Ask what they mean before you defend"],["Reply-rehearsing","You plan your answer while they talk","Write one word to hold it, then return to the speaker"],["Strong feelings","A word or topic pulls attention inward","Name the feeling and take a breath"],["No relevance","The talk seems unrelated to you","Ask: what could I use here?"]]},
      "Barriers between people include status, dislike and unfamiliar accents or styles. Separate the message from the messenger: ask “Is this idea useful?” before “Do I like this person?”"
     ],
     pro:[
      "The textbook *Communication in Practice* lists five barriers: failure to see relevance, strong emotional reactions, assumptions and assimilation, failure to comprehend, and bad speech patterns. The four-place sorting used in this course (outside, body, mind, between people) is a teaching tool: it links each barrier to the kind of fix that works.",
      "Directness differs between workplaces and cultures. In some settings people state problems openly; in others they hint, and listeners are expected to read the hint. A listener who works across both can ask a neutral checking question (“Do you mean we should change the plan?”) instead of guessing.",
      "Hearing changes gradually with age and noise exposure, often without people noticing. Frequent trouble in noise is a reason for a hearing check, not a sign of poor attention."
     ]
    },
    related:["listening-process","active-listening","listening-on-calls"],
    read:[{book:"commprac", where:"Chapter 4 “Listening”, section 4.3"},{book:"eps", where:"Chapter 2, section 2.5 “Listening in Public Speaking Settings”"}],
    sources:[{t:"Rose, Communication in Practice (University of Minnesota Libraries Publishing), Chapter 4 “Listening”", url:"https://open.lib.umn.edu/commpractice/"}],
    checked:"2026-12"},
   {id:"active-listening", title:"Active listening", aka:["reflective listening","attending","minimal encouragers"], tags:["listening","conversation"],
    summary:"Showing and checking that you understand: attending, small encouragers, reflecting content and feeling, and asking, before any advice.",
    levels:{
     starter:[
      "**Active listening** means showing the speaker that you are with them and checking that you understand. You face them, put your phone away, make small sounds like “mm-hm”, and now and then say back what you heard: “So the train was canceled and you missed the interview.”",
      "It is not a trick. People can tell when a listener is following a script. It works when you really want to understand."
     ],
     builder:[
      "Carl Rogers and Richard Farson’s 1957 paper “Active Listening” asked listeners to **listen for total meaning** (the content and the feeling under it), **respond to feelings** when they matter most, and **note all cues** such as hesitation and tone.",
      {table:[["Move","Example"],["Attend","Turn toward the speaker and put your phone away"],["Encourage","“Mm-hm.” “Really?” “And then?”"],["Reflect content","“So you’re on nights for three months.”"],["Reflect feeling","“That sounds hard, with the kids.”"],["Ask","“What would help most right now?”"]]},
      "A useful order is attend, reflect, ask, and only then advise, if asked. Advice, judgment and “the same thing happened to me” are not always wrong; given too early, they stop the speaker."
     ],
     pro:[
      "Attending behavior is cultural and personal. Steady eye contact signals attention in many English-speaking workplaces; elsewhere, or with seniors, less direct gaze may be the respectful norm. Some people, including many autistic people, listen best without looking at faces. Judge attention by what a listener does with the message.",
      "Backchannel frequency differs too. Japanese has a common word, *aizuchi*, for listener responses. A listener used to giving many may seem to interrupt in some English conversations; one used to giving few may seem distant. Adjust to the person.",
      "Reflections fail in two ways: parroting (the speaker’s own words back) and distorting (changing the strength or direction of the view). Keep it short, in your own words, and phrased as a guess the speaker can correct."
     ]
    },
    related:["empathic-listening","paraphrase-summary-spoken","questions-in-conversation"],
    read:[{book:"commprac", where:"Chapter 4 “Listening”, section 4.4"}],
    sources:[{t:"Rogers and Farson, “Active Listening” (1957), reprint by Gordon Training International", url:"https://www.gordontraining.com/wp-content/uploads/Active_Listening.pdf"}],
    checked:"2026-12"},
   {id:"paraphrase-summary-spoken", title:"Paraphrasing and summarizing aloud", aka:["spoken paraphrase","spoken summary","check-back"], tags:["listening","speaking"],
    summary:"Saying back one point in your own words, or a whole message as main point, details and next step, and ending with a question that invites correction.",
    levels:{
     starter:[
      "A **paraphrase** says one point back in your own words: “So Thursday is possible, if Kwame’s numbers come by Tuesday?” A **summary** shortens a longer message: the main point first, two or three key details, and what happens next.",
      "Both end with a **check-back**: “Is that right?” It lets the speaker fix a mistake before anyone acts on it."
     ],
     builder:[
      {list:["Keep the meaning, including certainty (*probably, maybe*) and any condition that changes what people do (*if, only, except, unless*).","Use your own words; shorter is better.","Start a summary with the main point, not the start of the story.","Keep anything that changes what people do: dates, numbers, exceptions, safety details.","Keep your opinion out, or mark it clearly as yours afterward."]},
      "Typical openers: “So…”, “In other words…”, “If I understand you…”, “To sum up…”. Vary them so you don’t sound mechanical."
     ],
     pro:[
      "Spoken paraphrase differs from written paraphrase in essays. It is faster, less complete and openly provisional: its job is to test understanding in real time, and the speaker’s correction is part of the method. Rogers and Farson already recommended restating a point until the speaker feels understood.",
      "The most common distortions are lost conditions (“if Kwame sends the numbers” disappears), changed certainty (“probably” becomes a promise) and changed direction (“mostly liked it” becomes “hated it”). In a summary, the most costly omissions are exceptions, such as “urgent patients are still seen”."
     ]
    },
    related:["active-listening","meeting-notes","quote-paraphrase-summary"],
    read:[{book:"commprac", where:"Chapter 4 “Listening”, section 4.4"}],
    sources:[{t:"Rogers and Farson, “Active Listening” (1957), reprint by Gordon Training International", url:"https://www.gordontraining.com/wp-content/uploads/Active_Listening.pdf"}],
    checked:"2026-12"},
   {id:"questions-in-conversation", title:"Questions that help you listen", aka:["open and closed questions","probing questions","clarifying questions","follow-up questions","question funnel"], tags:["listening","conversation"],
    summary:"Open, closed, probing, clarifying and follow-up questions do different jobs. A funnel moves from open to closed; stacked, leading and blaming questions get in the way.",
    levels:{
     starter:[
      "**Open questions** (“How did it go?”) invite a longer answer. **Closed questions** (“Is it on Monday?”) get a short fact. **Probing questions** ask for more on one point. **Clarifying questions** fix something you missed: “Did you say fifteen or fifty?” **Follow-up questions** build on what the person just said.",
      "A follow-up question can only come from listening, so it is the clearest sign that you were paying attention."
     ],
     builder:[
      "The **question funnel** starts with an open question to explore. Then you probe or follow up to go deeper, clarify to fix gaps, and end with a closed question to confirm.",
      {table:[["Problem","Example","Better"],["Stacked","“Was it fun, who came, did you stay late?”","One at a time, open first"],["Leading","“You didn’t like it, did you?”","“How did you find it?”"],["Blaming “why”","“Why did you do that?”","“What led to that choice?”"],["Vague clarifying","“What?”","“Sorry, Thursday at… what time?”"]]}
     ],
     pro:[
      "Karen Huang and colleagues (Journal of Personality and Social Psychology, 2017) had about 430 people chat online for 15 minutes. Participants told to ask more questions were rated as more responsive and more likable by their partners, and follow-up questions were especially linked to liking. Third-party observers who only read the transcripts did not show the same preference, so the effect is about the person being asked.",
      "Question norms vary. In some settings direct questions to a senior person are unusual; a softer form (“Could I ask about…?”) or a written follow-up may fit better. The research-interview side of question design is covered in Research Skills Units 7 and 8."
     ]
    },
    related:["active-listening","question-wording","paraphrase-summary-spoken"],
    sources:[{t:"Association for Psychological Science, “Asking Questions Increases Likability” (on Huang et al., 2017)", url:"https://www.psychologicalscience.org/news/minds-business/asking-questions-increases-likability.html"}],
    checked:"2026-12"},
   {id:"empathic-listening", title:"Empathic listening", aka:["empathy","emotion labeling","validation","support response"], tags:["listening","relationships"],
    summary:"Listening to understand how a situation feels to the speaker, naming and validating feelings, and holding back advice and your own stories until they are wanted.",
    levels:{
     starter:[
      "**Empathic listening** means trying to understand how something feels to the other person, and showing that you are trying. You might name a feeling (“That sounds exhausting”) or say it makes sense (“Of course you’re upset, after all that work”).",
      "It is different from **sympathy** (“I feel sorry for you”) and from **agreement** (“You’re right, he’s terrible”). You can understand someone’s anger without agreeing with what they plan to do."
     ],
     builder:[
      {list:["**Emotion labeling**: name the feeling as a guess. Accept corrections.","**Validation**: say the feeling makes sense, using their details.","**Hold the fix-it reflex**: advice too early can sound like “stop feeling that”.","**Prefer support responses to shift responses**: “What happened?” rather than “That happened to me too.”","**Ask**: “Do you want ideas, or just to talk it through?”"]},
      "The terms *shift response* and *support response* come from the sociologist Charles Derber’s work on conversation."
     ],
     pro:[
      "Guy Itzchakov, Avraham Kluger and Dotan Castro (Personality and Social Psychology Bulletin, 2017) ran four experiments in which speakers discussed their attitudes with a listener who was attentive, empathic and non-judging, or less so. With good listeners, speakers’ attitudes became less extreme and they became more aware of, and more tolerant of, contradictions in their own views. The authors propose that good listening reduces social anxiety and therefore defensive thinking.",
      "Empathic listening in daily life is not therapy. If someone mentions harming themselves or others, or is in danger, take it seriously and help them reach professional or emergency services."
     ]
    },
    related:["active-listening","listening-barriers"],
    sources:[{t:"Itzchakov, Kluger and Castro (2017), “I Am Aware of My Inconsistencies but Can Tolerate Them”, record at the Hebrew University of Jerusalem", url:"https://cris.huji.ac.il/en/publications/i-am-aware-of-my-inconsistencies-but-can-tolerate-them-the-effect/"}],
    checked:"2026-12"},
   {id:"critical-listening", title:"Critical listening", aka:["listening to arguments","claims and evidence","weasel words"], tags:["listening","reasoning"],
    summary:"Judging a spoken message by its claim, its evidence and what is missing, with the same standards for every side.",
    levels:{
     starter:[
      "When you listen to an ad, a proposal or a debate, ask three things. What is the **claim**: what do they want me to accept? What is the **evidence**? And what is **missing**?",
      "Critical doesn’t mean negative. You may agree in the end, but for good reasons."
     ],
     builder:[
      {table:[["Look for","Example","Ask"],["Claim of fact, value or policy","“We should charge for parking.”","What would make this true or good?"],["Anecdote","“My client lost eighteen pounds!”","Is that typical?"],["Weasel words","“Up to 70%”, “many experts”","What is the typical figure? Which experts?"],["Missing comparison","“Crime fell 10%.”","Compared with when, and where?"],["The other side","No costs mentioned","What are the downsides?"]]},
      "Ask in a curious tone: “Where does that figure come from?” works better than “That’s wrong.”"
     ],
     pro:[
      "Speech favors weak arguments delivered well: you can’t reread, the speaker sets the pace, and stories and confidence are memorable. Writing down the claim and the evidence type in a few words slows the process enough to judge.",
      "Confirmation bias makes us accept weak support for views we already hold. A simple check: would I accept this evidence if it supported the other side? Fair critical listening applies the same questions to both sides of any question, including political ones.",
      "Two things moving together doesn’t show that one causes the other; see the Codex entry on correlation and causation."
     ]
    },
    related:["correlation-causation","listening-barriers"],
    read:[{book:"eps", where:"Chapter 13, section 13.5 “Constructing a Persuasive Speech”"},{book:"commprac", where:"Chapter 7 “Logic & Reasoning”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}],
    checked:"2026-12"},
   {id:"listening-to-accents", title:"Listening to accents and fast speech", aka:["accent adaptation","accent bias","connected speech for listeners"], tags:["listening","pronunciation","world Englishes"],
    summary:"Everyone has an accent. Accent, effort and understanding are partly independent, and listeners adapt quickly. In fast speech the stressed words carry the meaning, and precise repair requests fill the gaps.",
    levels:{
     starter:[
      "Everyone speaks with an accent. An accent you have never heard may be hard for a moment, but most listeners get used to a new voice quickly. Give it a minute before deciding you can’t understand.",
      "In fast speech, small words shrink and join (“Whaddya wanna do?”). The important words, such as nouns, verbs and numbers, stay longer and louder. Listen for those."
     ],
     builder:[
      "Murray Munro and Tracey Derwing separate **accentedness** (how different it sounds), **comprehensibility** (how much effort it takes) and **intelligibility** (how much is actually understood). They are related but partly independent: speech can be heavily accented and highly intelligible.",
      {table:[["Situation","Repair request"],["Missed one part","“Sorry, the meeting is on… which day?”"],["Numbers sound alike","“Was that fifteen, one-five, or fifty?”"],["Too fast","“Could you say that a little more slowly? I want to get it right.”"],["Names","“Could you spell that for me?”"]]}
     ],
     pro:[
      "Constance Clarke and Merrill Garrett (2004) found that listeners were slower at first with Spanish- or Chinese-accented English, but that less than a minute of exposure removed much of the slowdown. Ann Bradlow and Tessa Bent’s work on adaptation to non-native speech builds on such findings, including adaptation that carries over to new speakers of the same accent.",
      "Accent bias (judging ability or credibility by accent) affects hiring, service and meetings. Listeners can reduce it by noticing first impressions, giving adjustment time, and asking about words, not origins. For the speaker’s side, see the entries on pronunciation and intelligibility, and on accommodation between speakers."
     ]
    },
    related:["pronunciation-intelligibility","englishes"],
    sources:[{t:"Munro and Derwing, “Foreign accent, comprehensibility and intelligibility, redux” (John Benjamins)", url:"https://www.benjamins.com/catalog/bct.121.02mun"},{t:"Bradlow and Bent, “Perceptual adaptation to non-native speech”, Cognition (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2213510"}],
    checked:"2026-12"},
   {id:"meeting-notes", title:"Notes from talks and meetings", aka:["DAQ notes","action items","verbatim trap","laptop vs handwriting"], tags:["listening","work","study"],
    summary:"Short notes in your own words that keep the shape of a talk. For meetings, note decisions, actions with owners and dates, and open questions, then give a quick spoken or written recap.",
    levels:{
     starter:[
      "Don’t try to write every word. Write the main point, a few key details and any numbers, in your own short words. Mark the most important point with a star and anything unsure with a question mark.",
      "For meetings, use three headings: **Decisions**, **Actions** (who does what, by when) and **Questions** still open."
     ],
     builder:[
      "Signposts show the shape of a talk: “three reasons” tells you to leave space for three; “for example” means an example, not a new point; “to sum up” is a chance to check your list.",
      "An **action item** needs a task, an owner and a date. If one is missing, ask: “Who’s doing that, and by when?” Review your notes within a day, while you still remember, and turn them into a short recap for people who need them."
     ],
     pro:[
      "Mueller and Oppenheimer (2014) reported that longhand note-takers did better on conceptual questions than laptop note-takers. Heather Urry and colleagues repeated the first study closely (Psychological Science, 2021) and found “only small, statistically nonsignificant differences” in quiz performance; a small meta-analysis they ran found no reliable effect either. The practical advice that survives is about method: avoid verbatim copying and process ideas into your own words, whatever the tool.",
      "AI note-takers can transcribe and summarize meetings. Everyone present should know and agree before one is used, and its summary should be checked for names, numbers and who committed to what."
     ]
    },
    related:["note-making","lecture-listening","video-meetings"],
    read:[{book:"commprac", where:"Chapter 4 “Listening”, section 4.4.1 “The Classroom: Taking Notes”"}],
    sources:[{t:"Association for Psychological Science, “Don’t Ditch the Laptop Just Yet: Replication Finds No Immediate Advantage to Writing Notes by Hand” (on Urry et al., 2021)", url:"https://www.psychologicalscience.org/news/releases/no-benefit-handwriting-notes.html"}],
    checked:"2026-12"},
   {id:"listening-on-calls", title:"Listening on calls and video", aka:["video call fatigue","talk-over","call repair","recap message"], tags:["listening","work","online"],
    summary:"Weaker cues and delay make calls harder. Pause before speaking, pass the turn by name, repair gaps precisely, check technical causes before judging, and confirm with a recap.",
    levels:{
     starter:[
      "On a call you see less and hear less clearly than face to face. A small delay can make two people start talking at once. Wait a moment before you speak, say a person’s name when you ask them something, and if the line breaks up, say the last thing you heard: “You broke up after ‘the new date is’.”",
      "After a call where something was agreed, send a short message that confirms it."
     ],
     builder:[
      {list:["Pause about a second before starting your turn.","Pass the turn by name; signal when you have finished.","Mute while typing; listen without reading other windows.","Ask for numbers, names and links in the chat.","Use live captions if available, and check names and numbers.","Send a recap: decisions, who does what, by when, and “Let me know if I got anything wrong.”"]},
      "Camera norms differ. Some people can’t use video because of bandwidth, privacy or disability; judge listening by what people say and do."
     ],
     pro:[
      "Jeremy Bailenson (Technology, Mind, and Behavior, 2021) proposed four causes of video call fatigue: close-up eye gaze, the extra work of sending and reading cues, seeing yourself all day, and reduced mobility. He presented these as arguments still to be tested directly. Suggested changes include smaller video windows, hiding self-view, audio-only meetings and setups that allow movement.",
      "In a 2014 study by Katrin Schoenenberg and colleagues, an added transmission delay led people to rate the far-end partner as less attentive and less friendly. The practical lesson: on calls, consider a technical cause before a personal one."
     ]
    },
    related:["video-meetings","bandwidth-latency","meeting-notes"],
    read:[{book:"eps", where:"Appendix C “Public Speaking Online”"}],
    sources:[{t:"Bailenson, “Nonverbal Overload: A Theoretical Argument for the Causes of Zoom Fatigue” (2021), Stanford Virtual Human Interaction Lab", url:"https://vhil.stanford.edu/sites/g/files/sbiybj29011/files/media/file/bailenson-apa-nonverbal-overload.pdf"},{t:"Technological Factors Influencing Videoconferencing and Zoom Fatigue (review, arXiv)", url:"https://arxiv.org/pdf/2202.01740"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"listening", term:"Listening", def:"The active process of receiving, building meaning from and responding to spoken and nonverbal messages. Unlike hearing, it takes attention and effort.", codex:"listening-process"},
   {id:"hearing", term:"Hearing", def:"Taking in sound through the ears and brain. It happens without effort and is only the first step of listening.", codex:"listening-process"},
   {id:"hurier-model", term:"HURIER model", def:"Judi Brownell’s model of listening as six connected steps: hearing, understanding, remembering, interpreting, evaluating and responding. It helps you find where a listening problem started.", codex:"listening-process"},
   {id:"pseudo-listening", term:"Pseudo-listening", def:"Looking as if you are listening (nodding, saying “mm-hm”) while your attention is elsewhere. It hides the fact that the message never arrived.", codex:"listening-process"},
   {id:"speech-thought-gap", term:"Speech–thought gap", def:"The difference between how fast people speak and how fast listeners can think. Good listeners use the spare time to follow the speaker; poor listeners use it to drift.", codex:"listening-process"},
   {id:"listening-barrier", term:"Listening barrier", def:"Anything that blocks one of the steps of listening. Barriers can start outside (noise), in the body (tiredness), in the mind (worry, assumptions) or between people (status, dislike).", codex:"listening-barriers"},
   {id:"selective-listening", term:"Selective listening", def:"Hearing only the parts of a message that interest you or agree with you, and letting the rest pass.", codex:"listening-barriers"},
   {id:"defensive-listening", term:"Defensive listening", def:"Hearing an attack or criticism where there may be none, and answering it. A neutral request such as “Can we check the dates?” is heard as blame.", codex:"listening-barriers"},
   {id:"reply-rehearsing", term:"Reply-rehearsing", def:"Planning what you will say next while the other person is still speaking, so your attention leaves them.", codex:"listening-barriers"},
   {id:"active-listening", term:"Active listening", def:"Listening that shows and checks understanding: attending, encouraging, reflecting content and feeling, and asking. The idea comes from Carl Rogers and Richard Farson (1957).", codex:"active-listening"},
   {id:"attending-behavior", term:"Attending behavior", def:"The signs that your attention is with the speaker: facing them, putting devices away, a responsive face and comfortable eye contact. What feels attentive differs between people and places.", codex:"active-listening"},
   {id:"minimal-encourager", term:"Minimal encourager", def:"A tiny signal that invites the speaker to go on, such as “mm-hm”, “right”, “really?” or repeating one word as a question.", codex:"active-listening"},
   {id:"spoken-paraphrase", term:"Spoken paraphrase", def:"Saying one point back to the speaker in your own words, usually shorter, without changing its meaning, and then checking.", codex:"paraphrase-summary-spoken"},
   {id:"spoken-summary", term:"Spoken summary", def:"A short spoken version of a longer message: the main point first, then two or three key details, then the next step or ending.", codex:"paraphrase-summary-spoken"},
   {id:"check-back", term:"Check-back", def:"A short question after a paraphrase or summary that lets the speaker correct you, such as “Is that right?” or “Did I miss anything?”", codex:"paraphrase-summary-spoken"},
   {id:"question-funnel", term:"Question funnel", def:"A sequence of questions that starts wide and narrows: open, then probing or follow-up, then clarifying, then closed to confirm.", codex:"questions-in-conversation"},
   {id:"stacked-question", term:"Stacked question", def:"Several questions asked at once (“How was it, who came, and did you stay late?”). The speaker usually answers only one.", codex:"questions-in-conversation"},
   {id:"follow-up-question", term:"Follow-up question", def:"A question that builds on what the other person just said. It shows you were listening; Huang and colleagues (2017) linked it to being liked more.", codex:"questions-in-conversation"},
   {id:"empathic-listening", term:"Empathic listening", def:"Listening to understand a situation as the speaker experiences it, and showing them you are trying, without judging. It is different from sympathy and from agreement.", codex:"empathic-listening"},
   {id:"emotion-labeling", term:"Emotion labeling", def:"Naming a feeling you hear in someone’s words, as a guess they can correct: “You sound let down.”", codex:"empathic-listening"},
   {id:"validation-statement", term:"Validation statement", def:"A reply that says a feeling makes sense, given the situation (“Of course you’re angry, after…”). It does not mean you agree with everything the person thinks or plans.", codex:"empathic-listening"},
   {id:"fix-it-reflex", term:"Fix-it reflex", def:"The urge to solve someone’s problem right away. It is well meant, but advice given too early can sound like “stop feeling that”.", codex:"empathic-listening"},
   {id:"critical-listening", term:"Critical listening", def:"Listening to judge how well a message is supported: its claims, its evidence and what is missing. It doesn’t mean rejecting; you may end up agreeing.", codex:"critical-listening"},
   {id:"anecdotal-evidence", term:"Anecdotal evidence", def:"Support based on one story or a few cases. It can show that something happens, but not how often or why.", codex:"critical-listening"},
   {id:"weasel-words", term:"Weasel words", def:"Wording that sounds precise but promises little: “up to”, “many experts say”, “some people think”, “results”.", codex:"critical-listening"},
   {id:"missing-comparison", term:"Missing comparison", def:"A number given without anything to compare it with (“crime fell 10%”: since when? compared with where?), so it is hard to judge.", codex:"critical-listening"},
   {id:"accent-adaptation", term:"Accent adaptation", def:"A listener’s quick adjustment to a new accent. In a 2004 study by Clarke and Garrett, much of the early slowdown was gone in under a minute.", codex:"listening-to-accents"},
   {id:"daq-notes", term:"DAQ notes", def:"A simple way to take meeting notes in three parts: Decisions, Actions (who does what, by when) and open Questions. The name is this course’s short label.", codex:"meeting-notes"},
   {id:"verbatim-trap", term:"Verbatim trap", def:"Trying to write down every word a speaker says. You fall behind, stop thinking about meaning and end up with notes you won’t use.", codex:"meeting-notes"},
   {id:"video-call-fatigue", term:"Video call fatigue", def:"The tiredness many people feel after long video calls. Jeremy Bailenson (2021) proposed four possible causes, such as close-up eye gaze and seeing yourself all day.", codex:"listening-on-calls"},
   {id:"talk-over", term:"Talk-over", def:"Two people starting to speak at the same moment on a call, often because of a short delay. A pause and passing the turn by name reduce it.", codex:"listening-on-calls"},
   {id:"recap-message", term:"Recap message", def:"A short written message after a call or meeting that confirms what was decided and who does what by when, and invites corrections.", codex:"listening-on-calls"}
  ],
  bank:[
   /* Lesson 1 */
   {id:"a1u2-q01", lesson:"a1u2-l1", level:1, q:"Which part of the ILA definition of listening is missing from plain hearing?", options:[
     {t:"Building meaning from the message and responding to it", ok:true, why:"Hearing only takes in sound. Listening adds constructing meaning and responding."},
     {t:"Sound reaching the ears", why:"That is hearing itself, the part both share."},
     {t:"Being in the same room as the speaker", why:"You can listen on the phone, and hear without listening in the same room."},
     {t:"Knowing the speaker’s language perfectly, word for word", why:"The definition says nothing about perfect language. Listening is about the active process."}]},
   {id:"a1u2-q02", lesson:"a1u2-l1", level:2, q:"Leila understood every word of her manager’s instructions, but the next morning she couldn’t recall the deadline. In the HURIER model, which step failed?", options:[
     {t:"Hearing", why:"She caught the words; the sound wasn’t the problem."},
     {t:"Understanding", why:"She understood them at the time."},
     {t:"Remembering", ok:true, why:"She understood but didn’t keep the information long enough to use it."},
     {t:"Evaluating", why:"Evaluating means judging the message. Her problem was keeping it."}]},
   {id:"a1u2-q03", lesson:"a1u2-l1", level:2, q:"A colleague replies “Yeah, totally” to every point you make while looking at his screen. What is this most likely to be?", options:[
     {t:"Active listening", why:"Active listening shows understanding of content. These replies show none."},
     {t:"Pseudo-listening", ok:true, why:"He looks and sounds as if he listens, but his responses fit any message and his attention is on the screen."},
     {t:"Critical listening", why:"Critical listening judges claims and evidence; nothing here suggests that."},
     {t:"Empathic listening", why:"Empathic listening focuses on the speaker’s feelings; these replies don’t engage at all."}]},
   {id:"a1u2-q04", lesson:"a1u2-l1", level:1, q:"How should you treat the figures from Nichols and Stevens’s 1957 article (about half remembered at once, about 25% after two months)?", options:[
     {t:"As exact laws that apply to every talk", why:"They came from 1950s tests and vary with the talk and listener."},
     {t:"As rough, historical figures that show how much listeners can lose", ok:true, why:"They are a useful warning, not precise constants."},
     {t:"As proof that listening can’t be improved", why:"Nichols’s point was the opposite: listening can be trained."},
     {t:"As invented numbers with no study behind them", why:"They came from real tests, reported in the Harvard Business Review. They are just old and approximate."}]},
   {id:"a1u2-q05", lesson:"a1u2-l1", level:3, q:"Before a parent–teacher meeting, Kwabena decides: “I’ll listen to report this to my wife: the main point and two details.” Why does this help?", options:[
     {t:"It gives his attention a clear job.", ok:true, why:"A purpose tells spare thinking time what to look for, which reduces drifting."},
     {t:"It means he doesn’t need to listen to the rest.", why:"He still listens to everything; the purpose guides what he keeps."},
     {t:"Teachers speak more clearly when parents have a purpose.", why:"The purpose changes the listener, not the speaker."},
     {t:"It guarantees he remembers everything.", why:"Nothing guarantees that. A purpose improves the odds of keeping what matters."}]},
   {id:"a1u2-q06", lesson:"a1u2-l1", level:2, q:"According to Nichols and Stevens, what do good listeners do with the time created by the gap between speech speed and thought speed?", options:[
     {t:"Plan their reply", why:"That is reply-rehearsing, one of the ways attention drifts."},
     {t:"Check their messages", why:"That splits attention and is a common way to miss details."},
     {t:"Follow the speaker: predict, sum up, notice gaps", ok:true, why:"Using the spare time to stay with the talk is what separated good listeners."},
     {t:"Nothing; there is no spare time", why:"Their argument was that thought is much faster than speech, so spare time exists."}]},
   /* Lesson 2 */
   {id:"a1u2-q07", lesson:"a1u2-l2", level:1, q:"Which is a barrier **in the body**?", options:[
     {t:"A noisy air conditioner", why:"That is an outside barrier."},
     {t:"Being very hungry before lunch", ok:true, why:"Hunger, tiredness and pain reduce how long attention lasts."},
     {t:"Assuming you know what someone will say", why:"That is a barrier in the mind."},
     {t:"Disliking the speaker", why:"That is a barrier between people."}]},
   {id:"a1u2-q08", lesson:"a1u2-l2", level:2, q:"Hamid’s teammate says, “Can we go over the schedule?” Hamid immediately says, “I did it exactly as you asked!” What barrier does this show?", options:[
     {t:"Selective listening", why:"Selective listening keeps only the parts you like. Hamid heard an attack instead."},
     {t:"Defensive listening", ok:true, why:"He heard criticism in a neutral request and defended himself."},
     {t:"An outside barrier", why:"Nothing outside interfered; the barrier is his reaction."},
     {t:"A body barrier", why:"Nothing suggests tiredness or pain."}]},
   {id:"a1u2-q09", lesson:"a1u2-l2", level:2, q:"After a performance review, Noor remembers the praise in detail but can’t recall the two goals her manager set. Which barrier is most likely?", options:[
     {t:"Selective listening", ok:true, why:"She kept the parts she liked and let the rest pass."},
     {t:"Reply-rehearsing", why:"Nothing suggests she was planning an answer."},
     {t:"Noise", why:"An outside barrier would affect all parts of the message, not only the goals."},
     {t:"Failure to comprehend", why:"She didn’t say the goals were hard to understand; she didn’t keep them."}]},
   {id:"a1u2-q10", lesson:"a1u2-l2", level:1, q:"What does this course suggest when an idea comes to you while someone is still talking?", options:[
     {t:"Say it right away before you forget", why:"Interrupting stops the speaker and you miss the rest."},
     {t:"Keep repeating it in your head", why:"That is reply-rehearsing; attention leaves the speaker."},
     {t:"Write one word to hold it, then return to the speaker", ok:true, why:"A short note frees your mind to keep listening."},
     {t:"Forget it; ideas that come during talks are only distractions", why:"The idea may be useful; the point is not to lose the speaker."}]},
   {id:"a1u2-q11", lesson:"a1u2-l2", level:3, q:"In her first month at a new job, Valentina’s manager often says, “That could be a challenge.” Valentina isn’t sure if this means “stop” or “go ahead carefully”. What is the best approach?", options:[
     {t:"Assume it means “go ahead”, since no one said no", why:"In many workplaces a hint like this is a real warning. Assuming can be costly."},
     {t:"Ask: “Do you think we should change the plan?”", ok:true, why:"It works with direct and indirect styles and avoids guessing."},
     {t:"Decide the manager is being unclear on purpose", why:"That is an assumption about the person; asking is fairer and faster."},
     {t:"Ignore the comment", why:"She may miss important feedback."}]},
   {id:"a1u2-q12", lesson:"a1u2-l2", level:2, q:"Which is the best example of a **specific action** in a listening plan?", options:[
     {t:"“I’ll try harder to concentrate.”", why:"That is a wish, not something you can clearly do or check."},
     {t:"“I’ll put my phone in my bag before the Monday call.”", ok:true, why:"It is concrete, tied to the situation and easy to check."},
     {t:"“I’ll be a better listener.”", why:"It is too general to act on."},
     {t:"“I won’t have any wandering thoughts during the call.”", why:"Nobody can promise that; the skill is noticing and returning."}]},
   /* Lesson 3 */
   {id:"a1u2-q13", lesson:"a1u2-l3", level:1, q:"Which of these is NOT one of Rogers and Farson’s three habits of active listening?", options:[
     {t:"Listen for total meaning", why:"This is one of their three habits: you listen for both the content and the feeling."},
     {t:"Respond to the feelings you hear", why:"This is one of their three habits."},
     {t:"Note all cues", why:"This is one of their three habits: you notice cues like tone, hesitation and facial expression."},
     {t:"Correct mistakes", ok:true, why:"Correcting is not part of their method; it can block the speaker."}]},
   {id:"a1u2-q14", lesson:"a1u2-l3", level:2, q:"Ming says: “I’ve been doing two people’s jobs since Carla left, and nobody has said thank you.” Which response reflects **both** content and feeling?", options:[
     {t:"“Two jobs since Carla left, and no thanks. That must feel really unfair.”", ok:true, why:"It restates the facts and names a likely feeling."},
     {t:"“You should ask your manager for a raise, or for help.”", why:"That is advice, not a reflection."},
     {t:"“Mm-hm.”", why:"It is an encourager, but it doesn’t reflect anything."},
     {t:"“When exactly did Carla leave the team?”", why:"It is a closed question for detail, not a reflection."}]},
   {id:"a1u2-q15", lesson:"a1u2-l3", level:2, q:"Why should a reflection of feeling be phrased as a guess (“You sound…”) rather than a statement (“You are…”)?", options:[
     {t:"So the speaker can correct it if it’s wrong", ok:true, why:"A guess invites correction, which improves your understanding."},
     {t:"Because guesses are more polite but less useful", why:"They are also more useful, because corrections give you better information."},
     {t:"Because feelings can never be named", why:"They can be named; the point is to leave room for the speaker’s own view."},
     {t:"Because statements are grammatically wrong", why:"Both are correct English; the difference is in how they land with the speaker."}]},
   {id:"a1u2-q16", lesson:"a1u2-l3", level:1, q:"What is a **minimal encourager**?", options:[
     {t:"A long summary of everything the speaker said", why:"That is a summary, not a minimal signal."},
     {t:"A tiny signal like “mm-hm” that says “go on”", ok:true, why:"It shows you are there without taking the turn."},
     {t:"Advice given in a few words", why:"Advice is a different move, and often a blocking one."},
     {t:"A question that changes the topic", why:"That moves away from the speaker."}]},
   {id:"a1u2-q17", lesson:"a1u2-l3", level:3, q:"A friend tells you about her divorce. You reflect after every single sentence: “So you feel…”, “So you’re saying…”. She starts to look annoyed. What is the most likely problem?", options:[
     {t:"Reflecting too often makes it sound mechanical", ok:true, why:"Reflect at natural pauses, about once per main point, not after every sentence."},
     {t:"Reflections should never be used about feelings", why:"Feeling reflections are central to active listening."},
     {t:"She wants you to give advice immediately", why:"Perhaps, but the clearest problem is that you use the technique too often."},
     {t:"You should have reflected even more", why:"More would make it worse."}]},
   {id:"a1u2-q18", lesson:"a1u2-l3", level:2, q:"Which response is a **blocking** response, even though it is meant kindly?", options:[
     {t:"“That sounds frustrating. What happened next?”", why:"This reflects and asks; it helps the speaker continue."},
     {t:"“Don’t worry, it’ll all be fine!”", ok:true, why:"It makes light of the feeling and can close the conversation."},
     {t:"“So the delivery is late again.”", why:"It is a content reflection, and it keeps the speaker talking."},
     {t:"“Mm-hm, go on.”", why:"It is an encourager, which helps the speaker go on."}]},
   /* Lesson 4 */
   {id:"a1u2-q19", lesson:"a1u2-l4", level:1, q:"What is the main difference between a spoken paraphrase and a spoken summary?", options:[
     {t:"A paraphrase covers one point; a summary, a whole message", ok:true, why:"Paraphrase is about one point; summary keeps the main point, key details and next step of a longer message."},
     {t:"A paraphrase uses the speaker’s exact words", why:"Both use your own words."},
     {t:"A summary is always longer than the original", why:"A summary is shorter by definition."},
     {t:"Only a summary needs a check-back", why:"Both benefit from a check-back."}]},
   {id:"a1u2-q20", lesson:"a1u2-l4", level:2, q:"Your landlord says: “We’ll paint the hallway next week, unless it rains.” Which paraphrase keeps the meaning?", options:[
     {t:"“So the hallway gets painted next week.”", why:"It drops the condition “unless it rains”."},
     {t:"“So next week, if the weather’s dry. Is that right?”", ok:true, why:"It keeps the condition in new words and checks."},
     {t:"“So you’re not painting it.”", why:"That changes the meaning completely."},
     {t:"“We’ll paint the hallway next week, unless it rains.”", why:"That is parroting."}]},
   {id:"a1u2-q21", lesson:"a1u2-l4", level:2, q:"A coach says: “The match is at 10, but be there at 9:15 for warm-up, and bring both uniforms because we don’t know the other team’s colors. The parking’s terrible, so carpool if you can.” Which summary keeps what players need to act on?", options:[
     {t:"“Arrive at 9:15 for the 10:00 match, bring both uniforms, and carpool if you can.”", ok:true, why:"It keeps the match time, the arrival time, what to bring and the advice, and it leaves out the reasons."},
     {t:"“The parking is terrible.”", why:"This is a background detail without the actions."},
     {t:"“The match is at 10.”", why:"It leaves out the earlier arrival and the uniforms."},
     {t:"“We don’t know the other team’s colors.”", why:"This is the reason, not the action."}]},
   {id:"a1u2-q22", lesson:"a1u2-l4", level:1, q:"Which is a **check-back** question?", options:[
     {t:"“Did I get that right?”", ok:true, why:"It invites the speaker to confirm or correct your paraphrase."},
     {t:"“Why did you do that?”", why:"That asks for a reason, not a check of your understanding."},
     {t:"“Can I tell you what I think?”", why:"That moves to your own view."},
     {t:"“How was your weekend?”", why:"It is an open question on a new topic."}]},
   {id:"a1u2-q23", lesson:"a1u2-l4", level:3, q:"Jae-won summarizes a safety briefing for a coworker: “Wear the helmet and gloves in zone B.” The briefing also said, “except during lunch breaks, when zone B is closed”. Was it OK to leave that out?", options:[
     {t:"Yes, because nobody works in zone B while it is closed", ok:true, why:"The rule is to keep conditions and exceptions that change what people do. When zone B is closed, nobody works there, so the action for anyone in zone B is unchanged."},
     {t:"No, because summaries must include every single sentence", why:"Summaries leave things out on purpose; the test is whether it changes what people do."},
     {t:"No, because every exception changes what people do", why:"Many do, like “urgent patients are still seen”. This one doesn’t change any action, so it can go."},
     {t:"Yes, because safety briefings don’t matter", why:"They matter a lot; that is why the test is whether an omission changes actions."}]},
   {id:"a1u2-q24", lesson:"a1u2-l4", level:2, q:"Where should a spoken summary start?", options:[
     {t:"With how the speaker began", why:"That often uses up time before the point."},
     {t:"With the main point", ok:true, why:"If the listener only hears one sentence, it should be the point."},
     {t:"With the funniest example", why:"Examples come after the main point, if at all."},
     {t:"With your opinion", why:"Your view, if given, comes at the end and is marked as yours."}]},
   /* Lesson 5 */
   {id:"a1u2-q25", lesson:"a1u2-l5", level:1, q:"Which is a **clarifying** question?", options:[
     {t:"“How was the trip?”", why:"That is an open question."},
     {t:"“Did you say the 13th or the 30th?”", ok:true, why:"It fixes a detail the listener isn’t sure of."},
     {t:"“Do you like your job at the hospital?”", why:"It is a closed question about a new topic."},
     {t:"“Tell me more.”", why:"It is a probing invitation, not a clarification of a specific detail."}]},
   {id:"a1u2-q26", lesson:"a1u2-l5", level:2, q:"In the question funnel, what kind of question usually comes **last**?", options:[
     {t:"An open question", why:"Open questions come first, to explore."},
     {t:"A probing question", why:"Probing comes in the middle, to go deeper."},
     {t:"A closed question that confirms", ok:true, why:"The funnel narrows to a closed question that checks a fact or next step."},
     {t:"A stacked question", why:"Stacked questions are a problem, not a step."}]},
   {id:"a1u2-q27", lesson:"a1u2-l5", level:2, q:"A nurse asks a patient: “Is the pain sharp, does it come and go, and is it worse at night?” What is the problem?", options:[
     {t:"A stacked question: the patient may answer only one part", ok:true, why:"It asks three questions at once. It is better to ask one at a time."},
     {t:"It is too open for a quick medical check", why:"Each part is closed; the problem is asking three at once."},
     {t:"It is a leading question", why:"It doesn’t suggest a particular answer."},
     {t:"Nurses shouldn’t ask about pain", why:"Asking is essential; the form is the issue."}]},
   {id:"a1u2-q28", lesson:"a1u2-l5", level:3, q:"Arjun’s colleague says, “The client was a bit difficult today.” Which question best helps Arjun understand what happened?", options:[
     {t:"“Were they rude?”", why:"It is closed and leading: it suggests one meaning of “difficult”."},
     {t:"“What do you mean by ‘difficult’? What happened?”", ok:true, why:"It probes a vague word, then gives an open invitation."},
     {t:"“Why are clients always so difficult when you deal with them?”", why:"It blames, and it assumes a pattern."},
     {t:"“OK. Anyway, about lunch…”", why:"It changes the topic."}]},
   {id:"a1u2-q29", lesson:"a1u2-l5", level:1, q:"What did Huang and colleagues (2017) find about people who asked more questions in online chats?", options:[
     {t:"Their partners liked them more", ok:true, why:"This was especially true when the questions were follow-ups to what the partner had said."},
     {t:"Their partners found them nosy", why:"The study found the opposite for the people they were talking to."},
     {t:"It made no difference", why:"Asking more questions was linked to more liking."},
     {t:"Only questions about work helped", why:"The study highlighted follow-up questions, not a topic."}]},
   {id:"a1u2-q30", lesson:"a1u2-l5", level:2, q:"Which version of “Why didn’t you call me?” is least likely to sound like blame?", options:[
     {t:"“What made it hard to call?”", ok:true, why:"It asks about the situation, not the person’s failure."},
     {t:"“Why can’t you ever call?”", why:"“Ever” makes it a judgment about the person."},
     {t:"“You didn’t call, did you?”", why:"It is leading, and it still blames."},
     {t:"“Is there a reason you don’t care?”", why:"It is an accusation in question form."}]},
   /* Lesson 6 */
   {id:"a1u2-q31", lesson:"a1u2-l6", level:1, q:"What is the difference between empathy and agreement?", options:[
     {t:"Empathy is about how it feels to them; agreement, about who is right", ok:true, why:"You can understand someone’s anger without agreeing with their view or plan."},
     {t:"There is no real difference; both show you care", why:"They are different: one is about understanding, the other about judgment."},
     {t:"Empathy means feeling sorry for someone", why:"That is closer to sympathy."},
     {t:"Agreement is always more supportive", why:"Agreement can encourage a plan the person may regret; empathy leaves the decision to them."}]},
   {id:"a1u2-q32", lesson:"a1u2-l6", level:2, q:"A friend says, “My sister didn’t invite me to her wedding.” Which is a **support response**?", options:[
     {t:"“My cousin did that to me once.”", why:"This is a shift response: it moves the focus to you."},
     {t:"“That must really hurt. Do you know why?”", ok:true, why:"It names a feeling and keeps the focus on the friend."},
     {t:"“Weddings are overrated anyway.”", why:"It makes light of the hurt."},
     {t:"“You should call her right now and ask her why.”", why:"This gives advice before understanding."}]},
   {id:"a1u2-q33", lesson:"a1u2-l6", level:2, q:"Which reply **validates** without agreeing with a plan? (Ola says: “I’m so angry, I want to quit today.”)", options:[
     {t:"“Yes, quit today. They don’t deserve someone as good as you.”", why:"That agrees with the plan."},
     {t:"“Don’t be ridiculous.”", why:"That dismisses the feeling."},
     {t:"“It makes sense you’re that angry after what happened.”", ok:true, why:"It says the feeling is understandable, and leaves the decision open."},
     {t:"“Quitting is never a good idea.”", why:"That is a judgment on the plan."}]},
   {id:"a1u2-q34", lesson:"a1u2-l6", level:1, q:"What is the “fix-it reflex”?", options:[
     {t:"The urge to solve someone’s problem right away", ok:true, why:"It is well meant, but too early it can sound like “stop feeling that”."},
     {t:"Fixing your own mistakes quickly", why:"The term is about responding to others’ problems."},
     {t:"Repairing a misheard word", why:"That is a clarifying question or repair request."},
     {t:"Changing the topic to something easier to talk about", why:"That is avoidance or a shift, not the fix-it reflex."}]},
   {id:"a1u2-q35", lesson:"a1u2-l6", level:3, q:"While you are listening, a friend says something that suggests they might harm themselves. What does this course advise?", options:[
     {t:"Keep reflecting feelings and change nothing else", why:"Listening matters, but this situation needs more than everyday support."},
     {t:"Take it seriously and help them reach professional or emergency help", ok:true, why:"Empathic listening is not therapy; safety comes first."},
     {t:"Change the subject to cheer them up", why:"That can leave them feeling unheard at a dangerous moment."},
     {t:"Tell them it isn’t as bad as they think", why:"That dismisses the feeling and doesn’t address the risk."}]},
   {id:"a1u2-q36", lesson:"a1u2-l6", level:2, q:"Why is “At least you still have a job” often unhelpful when someone is upset about a pay cut?", options:[
     {t:"It compares and makes light of the feeling", ok:true, why:"“At least…” suggests the feeling is too big. Naming what is hard works better."},
     {t:"It is grammatically incorrect in formal English", why:"The grammar is fine; the effect is the problem."},
     {t:"It gives too much advice", why:"It isn’t advice; it is a comparison."},
     {t:"It is a follow-up question", why:"It isn’t a question at all."}]},
   /* Lesson 7 */
   {id:"a1u2-q37", lesson:"a1u2-l7", level:1, q:"“The city should build more bike lanes.” What kind of claim is this?", options:[
     {t:"Fact", why:"It doesn’t say something is true; it says something should be done."},
     {t:"Value", why:"It doesn’t only say something is good or bad."},
     {t:"Policy", ok:true, why:"It says what should be done."},
     {t:"Evidence", why:"It is what the speaker wants you to accept, not support for it."}]},
   {id:"a1u2-q38", lesson:"a1u2-l7", level:2, q:"A podcast host says: “This supplement cut my colds in half last winter.” What is the best critical question?", options:[
     {t:"“Has it been tested with many people?”", ok:true, why:"It asks about the limit of one anecdote: is this result typical?"},
     {t:"“Where can I buy it, and how much does it cost?”", why:"That accepts the claim before testing it."},
     {t:"“Why are you lying?”", why:"It is hostile, and it assumes bad faith."},
     {t:"“That’s amazing. Will it work for my kids too?”", why:"It accepts the claim and moves on, instead of testing it."}]},
   {id:"a1u2-q39", lesson:"a1u2-l7", level:2, q:"Which phrase is a **weasel word**?", options:[
     {t:"“In a 2024 survey of 2,000 adults by the national statistics office”", why:"It is specific and checkable."},
     {t:"“Some people say”", ok:true, why:"It sounds like support but names no one."},
     {t:"“$12.50 per month”", why:"It is an exact figure."},
     {t:"“From March 1”", why:"It is an exact date."}]},
   {id:"a1u2-q40", lesson:"a1u2-l7", level:3, q:"A speaker you agree with gives only one story as evidence. What does fair critical listening ask of you?", options:[
     {t:"Accept the story, because you already know the conclusion is right", why:"That is confirmation bias at work."},
     {t:"Notice it is one anecdote, as you would for the other side", ok:true, why:"The same standards for both sides keep your judgment fair."},
     {t:"Reject the conclusion, since the evidence is weak", why:"Weak evidence doesn’t make a conclusion false; it means you need better support."},
     {t:"Say nothing, to be polite", why:"You may stay quiet, but you should still note the weakness for yourself."}]},
   {id:"a1u2-q41", lesson:"a1u2-l7", level:2, q:"“Our app users save up to $500 a year.” What does “up to” tell you?", options:[
     {t:"Most users save $500", why:"“Up to” is a ceiling; most may save much less."},
     {t:"At least $500", why:"That would be “at least” or “more than”."},
     {t:"$500 is the most anyone saves", ok:true, why:"“Up to” is a ceiling. The typical saving may be far lower, so ask for the typical or average figure."},
     {t:"Every user saves exactly $500", why:"Nothing in the phrase suggests that."}]},
   {id:"a1u2-q42", lesson:"a1u2-l7", level:3, q:"At a public meeting, one resident argues for a new skate park and another against it. You are asked to summarize both. What makes your summary fair?", options:[
     {t:"Each side’s claim, evidence and one gap, without your view", ok:true, why:"It uses the same structure and standards for both sides."},
     {t:"More time for the side whose speaker was more convincing", why:"Speaking style is not evidence."},
     {t:"Only the side you agree with", why:"That is not a fair summary."},
     {t:"Your own opinion, so people know where you stand", why:"Your view, if wanted, should be separate and marked, not mixed in."}]},
   /* Lesson 8 */
   {id:"a1u2-q43", lesson:"a1u2-l8", level:1, q:"Which statement is accurate?", options:[
     {t:"Some English speakers have no accent", why:"Every speaker has an accent."},
     {t:"Everyone who speaks English has an accent", ok:true, why:"Accents come from where and how people learned to speak."},
     {t:"Only second-language speakers have accents", why:"First-language speakers have accents too."},
     {t:"A strong accent always means poor English", why:"Accent and intelligibility are partly independent."}]},
   {id:"a1u2-q44", lesson:"a1u2-l8", level:2, q:"Which idea, in Munro and Derwing’s terms, describes how much of a message a listener actually understands correctly?", options:[
     {t:"Accentedness", why:"That is how different speech sounds from what the listener is used to."},
     {t:"Comprehensibility", why:"That is the listener’s effort."},
     {t:"Intelligibility", ok:true, why:"Intelligibility is what actually gets through."},
     {t:"Fluency", why:"Fluency is about the speaker’s flow, not this measure."}]},
   {id:"a1u2-q45", lesson:"a1u2-l8", level:2, q:"In fast speech, which words are usually easiest to catch?", options:[
     {t:"Small grammar words like “to”, “of”, “and”", why:"These are often shortened or joined."},
     {t:"Stressed content words like nouns, main verbs and numbers", ok:true, why:"Speakers make them longer and louder, and they carry the meaning."},
     {t:"Articles like “a” and “the”", why:"Articles are almost always unstressed."},
     {t:"All words equally", why:"English stress makes some words much clearer than others."}]},
   {id:"a1u2-q46", lesson:"a1u2-l8", level:3, q:"Helen is on a hiring panel. She rated a candidate low on “communication”, mostly because his accent was new to her. Yet her notes show his answers were clear. What should she do?", options:[
     {t:"Keep the rating; first impressions are reliable", why:"This is a sign of accent bias. A first impression of an unfamiliar accent is not the same as unclear speech."},
     {t:"Re-rate him on what he said and how much she understood", ok:true, why:"That separates accentedness from intelligibility and reduces accent bias."},
     {t:"Ask him where he is from", why:"Origin is not relevant to the rating, and the question may be inappropriate in an interview."},
     {t:"Give him a higher rating to make up for her first impression", why:"The fix is to rate on the right basis, not to adjust in the other direction."}]},
   {id:"a1u2-q47", lesson:"a1u2-l8", level:2, q:"You didn’t catch a word in a meeting: “We need to … the requests.” What is the best repair?", options:[
     {t:"“What?”", why:"It is too vague: the speaker doesn’t know which part you missed."},
     {t:"“Sorry, we need to do what with the requests?”", ok:true, why:"It repeats what you got and asks for the gap."},
     {t:"Nod and look it up later", why:"You may act on the wrong idea, and others don’t know you missed it."},
     {t:"“Please speak proper English so we can all follow.”", why:"It is rude, and it blames the speaker."}]},
   {id:"a1u2-q48", lesson:"a1u2-l8", level:1, q:"According to research such as Clarke and Garrett (2004), what happens when you start listening to an unfamiliar accent?", options:[
     {t:"You are slower at first, then you adjust, often within a minute", ok:true, why:"Much of the early slowdown disappeared in under a minute."},
     {t:"You never adjust", why:"The research found fast adjustment."},
     {t:"You understand perfectly from the first second", why:"Listeners were slower at first."},
     {t:"Adjustment takes about a year", why:"It was much faster in these studies."}]},
   /* Lesson 9 */
   {id:"a1u2-q49", lesson:"a1u2-l9", level:1, q:"What does the “A” stand for in DAQ notes?", options:[
     {t:"Agenda", why:"DAQ is about outcomes: Decisions, Actions, Questions."},
     {t:"Actions", ok:true, why:"Actions say who does what, by when."},
     {t:"Answers", why:"Open questions are the Q; there is no “answers” part."},
     {t:"Attendees", why:"Attendance may be noted elsewhere, but it isn’t part of DAQ."}]},
   {id:"a1u2-q50", lesson:"a1u2-l9", level:2, q:"During a lecture you hear, “On the other hand, …”. What does this signpost tell you?", options:[
     {t:"An example is coming", why:"That would be “for example”."},
     {t:"A contrast is coming", ok:true, why:"Write “BUT” or ↔ in your notes."},
     {t:"The talk is ending", why:"That would be “to sum up” or similar."},
     {t:"The speaker made a mistake", why:"It is a normal way to introduce a contrast."}]},
   {id:"a1u2-q51", lesson:"a1u2-l9", level:2, q:"Which note is the most useful record of an action?", options:[
     {t:"“Budget: talk about it”", why:"It has no owner or date."},
     {t:"“Femi sends the budget draft to the team by Thursday”", ok:true, why:"It has a task, an owner and a date."},
     {t:"“Someone should do the budget”", why:"It has no owner and no date."},
     {t:"“Budget = important ★”", why:"It marks importance but says nothing about who does what."}]},
   {id:"a1u2-q52", lesson:"a1u2-l9", level:3, q:"A meeting ends with: “Great, so the video will be done soon.” You’re the note-taker. What should you do?", options:[
     {t:"Write “video soon” and close the meeting", why:"It has no owner or date, which is how tasks get lost."},
     {t:"Ask: “Who’s doing the video, and by when?”", ok:true, why:"It turns a vague intention into an action item."},
     {t:"Assume the person who mentioned it will do it", why:"That is an assumption, so it is better to ask."},
     {t:"Leave it out of the notes", why:"It was discussed; recording it as an open question is better than losing it."}]},
   {id:"a1u2-q53", lesson:"a1u2-l9", level:2, q:"What is the main risk of the “verbatim trap”?", options:[
     {t:"You fall behind and stop thinking about meaning", ok:true, why:"Copying words takes the place of understanding them, and you miss what comes next."},
     {t:"Your notes will be too short to be useful a week later", why:"Verbatim notes are usually too long."},
     {t:"The speaker will be offended", why:"Speakers rarely notice; the cost is to you."},
     {t:"It only matters with handwriting", why:"It happens with any tool."}]},
   {id:"a1u2-q54", lesson:"a1u2-l9", level:1, q:"Before using an AI tool to record and summarize a meeting, what should happen first?", options:[
     {t:"Everyone in the meeting should know and agree", ok:true, why:"Recording people without their knowledge is unfair, and in many places it is not allowed."},
     {t:"Nothing; the tool is private", why:"The tool records other people, so they need to know."},
     {t:"Only the manager needs to agree, as the organizer", why:"Everyone being recorded should know."},
     {t:"Turn off your camera", why:"Camera use is unrelated to consent for recording."}]},
   /* Lesson 10 */
   {id:"a1u2-q55", lesson:"a1u2-l10", level:1, q:"What is “talk-over” on a call?", options:[
     {t:"Two people starting to speak at the same moment", ok:true, why:"It is often caused by a short delay. A pause and passing the turn by name help."},
     {t:"Talking about someone after they leave the call", why:"That is a different matter."},
     {t:"Speaking too loudly", why:"Volume is not the issue in talk-over."},
     {t:"Reading from a script", why:"That is about how someone speaks, not about two people speaking at once."}]},
   {id:"a1u2-q56", lesson:"a1u2-l10", level:2, q:"On a group call, the leader asks, “Any thoughts?” and nobody answers for several seconds. What would most help?", options:[
     {t:"Ask one person by name", ok:true, why:"On calls, names pass the turn clearly."},
     {t:"End the call", why:"The silence may be delay or unmuting; a direct question is better."},
     {t:"Assume everyone agrees", why:"Silence on a call is a weak signal."},
     {t:"Repeat “Any thoughts?” more loudly", why:"The problem is that nobody knows whose turn it is. A named question, such as “Sipho, what do you think?”, solves that."}]},
   {id:"a1u2-q57", lesson:"a1u2-l10", level:2, q:"Which of these did Bailenson (2021) propose as a cause of video call fatigue?", options:[
     {t:"Seeing yourself on screen all day", ok:true, why:"He called it an “all-day mirror”."},
     {t:"Using a headset", why:"That is not one of his four causes."},
     {t:"Sending recap messages", why:"That is not one of his causes."},
     {t:"Speaking more than one language", why:"That is not one of his causes."}]},
   {id:"a1u2-q58", lesson:"a1u2-l10", level:3, q:"A new team member always has her camera off. A colleague says, “She clearly isn’t interested.” What is the fairest response?", options:[
     {t:"Agree; cameras show engagement", why:"There are many reasons for a camera to be off: bandwidth, privacy, disability, norms."},
     {t:"Judge her by what she says and does in meetings", ok:true, why:"That is better evidence than a camera setting."},
     {t:"Tell her she must turn her camera on for every meeting", why:"That ignores possible reasons, and the team’s norms may not require it."},
     {t:"Ignore her contributions", why:"That would be unfair and wastes her ideas."}]},
   {id:"a1u2-q59", lesson:"a1u2-l10", level:2, q:"What should a good recap message after a call include?", options:[
     {t:"Decisions, actions with names and dates, and a request for corrections", ok:true, why:"It confirms the agreement and catches misunderstandings early."},
     {t:"A word-for-word transcript of everything that everyone said on the call", why:"It is too long; people won’t read it."},
     {t:"Only a thank-you", why:"It is polite, but it confirms nothing."},
     {t:"Your opinion of the call", why:"That is not the purpose of a recap."}]},
   {id:"a1u2-q60", lesson:"a1u2-l10", level:2, q:"Why is asking someone to type a number in the chat a good habit on calls?", options:[
     {t:"An exact written copy, so nothing is misheard", ok:true, why:"Numbers are easy to mishear on compressed audio."},
     {t:"Typing is faster than speaking", why:"That is not necessarily true; the point is accuracy."},
     {t:"It avoids having to talk to the person directly", why:"It supports the conversation; it doesn’t replace it."},
     {t:"Call apps require it", why:"There is no such rule. It is a habit for accuracy."}]},
   /* Lesson 11 */
   {id:"a1u2-q61", lesson:"a1u2-l11", level:1, q:"In the before–during–after method, what happens in the 15 seconds **after** the talk?", options:[
     {t:"Choose your first sentence and the details you will use", ok:true, why:"A short plan gives a clearer, shorter summary."},
     {t:"Start speaking immediately", why:"Speaking with no plan often leads to a long, unclear summary."},
     {t:"Listen to the talk again", why:"The task is to summarize after one listening."},
     {t:"Write a full transcript", why:"There is no time, and it isn’t needed."}]},
   {id:"a1u2-q62", lesson:"a1u2-l11", level:2, q:"Which sentence keeps a speaker’s view as theirs in a summary?", options:[
     {t:"“Remote work is better for everyone.”", why:"It states the view as fact."},
     {t:"“He argued that remote work is better for most people.”", ok:true, why:"“He argued” marks it as his view."},
     {t:"“I agree that remote work is better.”", why:"That is your view, not a summary."},
     {t:"“Remote work: better.”", why:"It is in note form, and it loses whose view it is."}]},
   {id:"a1u2-q63", lesson:"a1u2-l11", level:2, q:"A talk gives five examples of items you can borrow. How many should a 60-second summary include?", options:[
     {t:"All five, to be complete", why:"That uses time that the main point and key details need."},
     {t:"One or two", ok:true, why:"That is enough to make it concrete without crowding out the rest."},
     {t:"None, ever", why:"An example or two helps the listener picture it."},
     {t:"As many as you remember", why:"Choosing is part of summarizing."}]},
   {id:"a1u2-q64", lesson:"a1u2-l11", level:3, q:"Your baseline summary was 85 seconds and started with “So, um, she said good evening…”. Your after-take was 50 seconds and started with the main point but got one time wrong. What is the best next step?", options:[
     {t:"Practice checking numbers and times, while keeping the new structure", ok:true, why:"The structure improved; the remaining weak point is accuracy of numbers."},
     {t:"Go back to the old way, since the new take had an error", why:"The new structure is clearly better; fix the one weakness."},
     {t:"Stop practicing; it is good enough", why:"One clear weakness remains and is easy to target."},
     {t:"Focus on sounding more native", why:"The rubric is about clarity and accuracy, not accent."}]},
   {id:"a1u2-q65", lesson:"a1u2-l11", level:1, q:"Why does this unit repeat the same task at the start and the end?", options:[
     {t:"To compare two takes of the same task", ok:true, why:"The same task and rubric make the comparison fair."},
     {t:"Because there was no other talk available", why:"The unit has many clips; the repeat is on purpose."},
     {t:"To test your memory of the talk", why:"The aim is to compare your listening and summarizing, not memory of the first time."},
     {t:"Because the first take doesn’t count", why:"The first take is your baseline; it counts as the starting point."}]},
   {id:"a1u2-q66", lesson:"a1u2-l11", level:2, q:"Which rubric point does this summary fail? “Rosa said hello, and she’s from the library, and they have drills and tents and a telescope and…”", options:[
     {t:"Main point first", ok:true, why:"It never says what the talk was about: a new library of things."},
     {t:"Speaker’s view kept as theirs", why:"No views are mixed in here; the bigger problem is no main point."},
     {t:"Numbers", why:"There are no wrong numbers; there are no numbers at all, because it never reaches them."},
     {t:"Own words", why:"It isn’t copying sentences; it is listing without a point."}]}
  ]
});

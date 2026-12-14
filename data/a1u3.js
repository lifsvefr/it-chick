/* Articulation · Unit 3 · Your voice */
ICA.addUnit({
  id:"a1u3", track:"a1", n:3, title:"Your voice", icon:"🎙️",
  blurb:"How the voice works, and how to use it well: breathing, posture, volume, pitch, pace, pauses, emphasis and variety, microphones and video calls, and looking after your voice. Every lesson ends with you recording yourself and checking the take.",
  goals:["Explain how breath, the vocal folds and the spaces of the throat and mouth make your voice","Breathe, stand and release tension in ways that make speaking easier","Choose volume, pitch, pace and pauses that fit the room and the message","Use emphasis and variety so listeners can hear what matters","Sound clear through a microphone, a headset or a video call","Look after your voice, and know the warning signs that mean you should see a doctor"],
  read:[{book:"eps", where:"Chapter 11 “Delivery”, Sections 11.3 “Preparing For Your Delivery”, 11.5 “What to Do When Delivering Your Speech” and 11.6 “Expert Advice on the Voice from an Acting Instructor”", note:"A public speaking textbook’s practical advice on volume, pitch, rate, pauses, fillers and microphones."},{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.5 “Vocal Delivery”", note:"A short, lively section on pitch, emphasis, speed and pauses, with simple exercises."}],
  lessons:[
  /* ===================== LESSON 1 · How the voice works ===================== */
  {id:"a1u3-l1", title:"How your voice works", minutes:55,
   hook:{q:"When you say “aaah” in your normal speaking voice, about how many times per second do your vocal folds open and close?", options:["About twice","About ten times","Over a hundred times","About ten thousand times"], answer:2,
     reveal:"**More than a hundred times.** Two small folds of tissue in your throat open and close very fast as air passes between them. Voice clinics report averages of about 115 times per second for men in conversation and about 200 for women, with wide differences between people. This lesson shows the whole system: the air, the folds, and the spaces and muscles that turn a buzz into words."},
   goals:[
     "Record a short starting sample of your voice, to compare with at the end of the unit",
     "Name the four parts of the voice system: power, source, filter and articulators",
     "Explain where pitch and loudness come from, in plain words",
     "Use these words to describe your own recording"
   ],
   learn:[
    {h:"Your starting recording", body:[
      {lead:"This unit is about the instrument you use every day: your voice."},
      "Before you learn anything new, record how you read aloud today. The notice is below, and the Speaking Lab page shows it again above the Record button, so you can read from the screen. Reading it takes about 45 seconds to a minute. You will record the same passage again in lesson 12 and compare the two takes. Don’t practice it first, and don’t judge it yet.",
      {ex:"Good evening, everyone, and thank you for coming. My name is Sam, and I help run the Riverside Community Garden. This year, forty-two families grew food here. Some of them had never planted a seed before. One retired bus driver grew tomatoes so big that his neighbors asked for his secret. His answer? Patience, and a lot of water. Next month we want to open twelve new beds, but we need help. We need people to build fences, share tools and teach beginners. If you can give two hours on a Saturday, please write your name on the sheet by the door. Thank you.", label:"The garden notice (104 words)"},
      {lab:"speak", task:"a1u3-l1-s0", t:"Starting recording: the garden notice", prompt:"Read the garden notice (shown above the Record button) aloud as if you were speaking to about thirty people in a community hall. Read it once, without practicing first. It takes about 45 seconds to a minute.", seconds:60, text:"Good evening, everyone, and thank you for coming. My name is Sam, and I help run the Riverside Community Garden. This year, forty-two families grew food here. Some of them had never planted a seed before. One retired bus driver grew tomatoes so big that his neighbors asked for his secret. His answer? Patience, and a lot of water. Next month we want to open twelve new beds, but we need help. We need people to build fences, share tools and teach beginners. If you can give two hours on a Saturday, please write your name on the sheet by the door. Thank you.", rubric:["On playback, I could understand every word","My voice sounded big enough for a hall, not for a phone call","I didn’t run out of breath in the middle of a sentence","I paused at the ends of sentences and before the request","My voice rose and fell; it didn’t stay on one note","The numbers (forty-two, twelve, two hours) were easy to catch"]}
    ]},
    {h:"After the recording", body:[
      "Play your take once and check off the points you can really hear. Then leave it. Most people don’t like hearing their own voice at first. Unit 1 explained why: you hear your own voice partly through the bones of your head, so a recording sounds higher and thinner to you than you expect. Other people hear something close to the recording.",
      "If your recording sounds unfamiliar, that is normal. In this unit you will learn one part of the voice at a time and practice each part out loud. At the end, the comparison will show what changed.",
      {tip:"Write down how long the reading took. The Speaking Lab lists each take with its length, under “Your takes”. In lesson 6 you will turn that number into your speaking pace."}
    ]},
    {h:"Four parts, one system", body:[
      {lead:"A voice works a little like a wind instrument: air, something that vibrates, and spaces that shape the sound."},
      "Voice scientists and speech-language pathologists often describe four parts:",
      {list:[
        "**Power: the lungs.** Air from the lungs is the energy for every sound you make.",
        "**Source: the [[vocal-folds|vocal folds]].** These are two small folds of tissue inside the [[larynx]], the voice box in your throat. Air makes them vibrate, and that vibration is the raw sound. This is called [[phonation]].",
        "**Filter: the [[vocal-tract|vocal tract]].** The throat, mouth and nose. These spaces make some parts of the raw sound stronger and others weaker. This is [[voice-resonance|resonance]], and it gives your voice its own color.",
        "**[[articulator|Articulators]]: the tongue, lips, teeth, jaw and the roof of the mouth.** They move to shape the sound into vowels and consonants."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="a1u3m1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-sage" x="10" y="250" width="320" height="64" rx="10" stroke-width="2"/><text x="170" y="276" text-anchor="middle">1 Power: the lungs</text><text class="s" x="170" y="298" text-anchor="middle">air pushed up from below</text><rect class="d-gold" x="10" y="168" width="320" height="64" rx="10" stroke-width="2"/><text x="170" y="194" text-anchor="middle">2 Source: the vocal folds</text><text class="s" x="170" y="216" text-anchor="middle">vibrate in the larynx: a buzz</text><rect class="d-lup" x="10" y="86" width="320" height="64" rx="10" stroke-width="2"/><text x="170" y="112" text-anchor="middle">3 Filter: throat, mouth, nose</text><text class="s" x="170" y="134" text-anchor="middle">resonance gives the voice its color</text><rect class="d-rose" x="10" y="4" width="320" height="64" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">4 Articulators</text><text class="s" x="170" y="52" text-anchor="middle">tongue, lips, jaw shape the words</text><path class="d-ink" d="M300 248 V236" stroke-width="2" marker-end="url(#a1u3m1)"/><path class="d-ink" d="M300 166 V154" stroke-width="2" marker-end="url(#a1u3m1)"/><path class="d-ink" d="M300 84 V72" stroke-width="2" marker-end="url(#a1u3m1)"/></svg>', alt:"Four boxes stacked from bottom to top, with arrows pointing up. Bottom: power, the lungs, air pushed up from below. Next: source, the vocal folds, which vibrate in the larynx and make a buzz. Next: filter, the throat, mouth and nose, where resonance gives the voice its color. Top: articulators, the tongue, lips and jaw, which shape the words.", cap:"Air travels up through all four parts. A problem in any part changes the sound people hear."}
    ]},
    {h:"Pitch and loudness come from different places", body:[
      "Two features of the voice come mostly from the source and the power:",
      {list:[
        "**Pitch** is how high or low a voice sounds. It depends on how fast the vocal folds vibrate. According to the US National Institute on Deafness and Other Communication Disorders (NIDCD), tighter folds give a higher voice and more relaxed folds a deeper one. Also, longer and thicker folds vibrate more slowly, which is one reason adult voices are usually deeper than children’s.",
        "**Loudness** depends mostly on breath pressure: more air pressure from below makes the folds vibrate more strongly, and the sound gets louder. This is why voice teachers say loudness should come from the breath, not from squeezing the throat."
      ]},
      {ex:"A clinic page from the University of Minnesota gives these figures: men’s vocal folds average about 115 vibrations per second in conversation, women’s about 200. Each voice has a wide range around its average. Hertz (Hz) means “times per second”, so 200 Hz is 200 vibrations every second.", label:"Worked example: what the numbers mean"},
      "Your voice is not fixed. The size of your vocal folds is fixed, but how you breathe, how much tension you carry, and how you use pitch, pace and pauses are skills. Those skills are what this unit trains."
    ]},
    {h:"Feel the system working", body:[
      "Try these three small experiments. They are quick, and they show each part of the system.",
      {ol:[
        "**Source on and off.** Put your fingers lightly on the front of your throat. Say a long “zzzz”, then a long “ssss”. You feel a buzz on “zzzz” and none on “ssss”. The vocal folds vibrate for [[voiced]] sounds and stay apart for [[voiceless]] ones (the How English Works unit “The sounds of English” covers this in detail).",
        "**The filter changes color.** Hum “mmmm” with your lips closed. The sound comes out through your nose. Now open your lips to “mmmm-aaah”. The source is the same; the filter changed.",
        "**Articulators shape words.** Say “ee – oo – ee – oo” slowly. Only your lips and tongue move. The buzz underneath stays the same."
      ]},
      {h:"Your turn 1"},
      "In your notes, write which part of the system (power, source, filter or articulators) each line is mostly about.",
      {ol:[
        "Your voice sounds blocked and “nasal” when you have a cold.",
        "You run out of air at the end of a long sentence.",
        "Your “t” and “d” sound unclear because you hardly open your mouth.",
        "Your voice sounds rough and hoarse after shouting at a game."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** 1 Filter: a blocked nose changes the resonance spaces. 2 Power: the air supply ran out. 3 Articulators: the jaw, tongue and lips shape consonants. 4 Source: shouting can irritate the vocal folds, and the vibration becomes rough.",
      "Real problems often involve more than one part. A tired, tense speaker may breathe badly (power) and squeeze the throat (source) at the same time. Naming the parts helps you find where to start."
    ]},
    {h:"Hear the parts in your own voice", body:[
      "Now use the system on purpose. In this short recording, you change one part at a time and listen for the difference.",
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u3-l1-s1", t:"Your turn 2: one part at a time", prompt:"In one recording, say “Good evening, everyone” four times: 1) normally; 2) on a lower note, then a higher note; 3) while holding your nose; 4) with your jaw almost closed. Then say it once more, normally. It takes about 30 seconds.", seconds:30, rubric:["I said the line five times, in the order given","Version 2 clearly changed pitch, up and down","Holding my nose changed the color of the voice (the filter)","With my jaw almost closed, the words sounded less clear (articulators)","The last version sounded like my first one"]},
      "Play it back. A model description is at the start of the next part."
    ]},
    {h:"Check Your turn 2, then describe your starting take", body:[
      {ex:"Take 1 sounded like my normal voice. In take 2, the low version felt easy and the high one felt a little tight. Holding my nose made the “n” in “evening” almost disappear, and the voice sounded flat. With my jaw nearly closed, “everyone” became “evr’one”. The last take matched the first, so the changes came from what I did, not from the microphone.", label:"Model: one learner’s notes on Your turn 2"},
      {h:"Your turn 3"},
      "Open your starting recording with the link below and play it under “Your takes”. Don’t record a new take: the final recording comes in lesson 12.",
      {lab:"speak", task:"a1u3-l1-s0", t:"Starting recording: the garden notice", prompt:"Read the garden notice (shown above the Record button) aloud as if you were speaking to about thirty people in a community hall. Read it once, without practicing first. It takes about 45 seconds to a minute.", seconds:60, text:"Good evening, everyone, and thank you for coming. My name is Sam, and I help run the Riverside Community Garden. This year, forty-two families grew food here. Some of them had never planted a seed before. One retired bus driver grew tomatoes so big that his neighbors asked for his secret. His answer? Patience, and a lot of water. Next month we want to open twelve new beds, but we need help. We need people to build fences, share tools and teach beginners. If you can give two hours on a Saturday, please write your name on the sheet by the door. Thank you.", rubric:["On playback, I could understand every word","My voice sounded big enough for a hall, not for a phone call","I didn’t run out of breath in the middle of a sentence","I paused at the ends of sentences and before the request","My voice rose and fell; it didn’t stay on one note","The numbers (forty-two, twelve, two hours) were easy to catch"]},
      "In your notes, write two or three sentences about your starting take using this lesson’s words: **power** (breath), **source** (pitch and buzz), **filter** (color) and **articulators** (clear words). Note one thing that worked and one thing you want to change. Nobody else sees this. A model is in the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Power: I ran short of breath in “We need people to build fences, share tools and teach beginners.” Source: my pitch stayed about the same the whole time. Filter: my voice sounded clear, not nasal. Articulators: “forty-two” was clear, but “twelve new beds” ran together. What worked: my words were clear. What to change: take more breath before long sentences, and use more up and down in pitch.", label:"Model answer to Your turn 3"},
      "Your notes will look different. Any honest description that uses the four parts is a good answer. Keep these notes for lesson 12."
    ]},
    {h:"Common mistakes and myths", body:[
      {table:[["Belief","Closer to the truth"],["“My voice is just like this. I can’t change it.”","The size of your vocal folds is fixed. Breath, tension, pitch use, pace, pauses and emphasis are skills you can train."],["“A deep voice is a better voice.”","Listeners need clear, varied speech they can follow. Forcing your voice lower than is comfortable can strain it."],["“To be louder, push from the throat.”","Loudness comes mostly from breath pressure. Squeezing the throat makes the voice tight and tires it."],["“The recording is wrong. I don’t sound like that.”","The recording is close to what other people hear. You hear yourself partly through bone, which changes the sound."]]}
    ]},
    {h:"Key words", body:[
      {terms:["vocal-folds","larynx","phonation","vocal-tract","voice-resonance","articulator"]},
      "For pronunciation and the sounds of English, see {{english-consonants|Consonants: voicing, place and manner}} in the How English Works unit “The sounds of English”. Clear speech and articulation get a whole unit of their own later in this track (Unit 4)."
    ]}
   ],
   try:[
    {id:"a1u3-l1-x1", after:2, type:"match", q:"Match each part of the voice system to what it does.", pairs:[
      ["Power","Air from the lungs gives energy for the sound","Without moving air, the vocal folds can’t vibrate."],
      ["Source","The vocal folds vibrate and make a buzz","The vibration in the larynx is the raw sound of the voice."],
      ["Filter","The throat, mouth and nose shape the tone","Resonance in these spaces gives each voice its color."],
      ["Articulators","The tongue, lips and jaw form vowels and consonants","These moving parts turn sound into words."]]},
    {id:"a1u3-l1-x2", after:3, type:"mcq", q:"Ana wants her voice to carry to the back of a room. Which advice fits how the voice works?", options:[
      {t:"Tighten the throat so the sound comes out with more force", why:"Squeezing the throat makes the voice tight and tires it. Loudness comes mostly from breath pressure."},
      {t:"Use more breath from below, with a relaxed throat", ok:true, why:"More air pressure makes the vocal folds vibrate more strongly, which makes the sound louder without squeezing."},
      {t:"Raise the pitch as high as possible", why:"Pitch and loudness are different features. A very high pitch can sound strained, and it doesn’t carry better by itself."},
      {t:"Speak with the jaw almost closed to focus the sound", why:"A closed jaw makes words less clear. It doesn’t add loudness."}]},
    {id:"a1u3-l1-x3", after:3, type:"mcq", q:"What mainly decides the pitch of a voice?", options:[
      {t:"How quickly the vocal folds vibrate", ok:true, why:"Faster vibration gives a higher pitch. Tension, length and thickness of the folds change the speed."},
      {t:"How much air is left in the lungs", why:"Air supply affects power and loudness, not mainly pitch."},
      {t:"How wide the mouth opens", why:"Mouth shape affects resonance and vowels, not mainly pitch."},
      {t:"How loudly the person speaks", why:"Loud voices often rise a little in pitch, but pitch itself comes from the speed of vibration."}]},
    {id:"a1u3-l1-x4", after:4, type:"sort", q:"Put your fingers on your throat. Which sounds make the vocal folds vibrate (a buzz) and which don’t?", buckets:["Buzz (voiced)","No buzz (voiceless)"], items:[
      {t:"a long “zzzz”", b:0, why:"“z” is voiced: the vocal folds vibrate."},
      {t:"a long “ssss”", b:1, why:"“s” is voiceless: the folds stay apart and only air hisses."},
      {t:"a long “vvvv”", b:0, why:"“v” is voiced. Compare it with “ffff”."},
      {t:"a long “ffff”", b:1, why:"“f” is voiceless: air passes the lips without a buzz."},
      {t:"humming “mmmm”", b:0, why:"Humming is voiced; the sound comes out through the nose."},
      {t:"a long “shhhh”", b:1, why:"“sh” is voiceless, like “s”: only air passes, with no buzz."}]},
    {id:"a1u3-l1-x5", after:5, type:"mcq", q:"Tomás holds his nose and says “Good morning.” His voice sounds very different. Which part of the system did he change?", options:[
      {t:"The power", why:"His lungs and breath are the same. The change is in the spaces the sound passes through."},
      {t:"The source", why:"His vocal folds vibrate as before. Holding the nose doesn’t change them."},
      {t:"The filter", ok:true, why:"Closing the nose changes the resonance spaces, so the color of the voice changes."},
      {t:"Nothing: only the microphone changed", why:"The sound itself changed, because one of the resonance spaces was closed."}]},
    {id:"a1u3-l1-x6", after:9, type:"mcq", q:"Hana says: “I hate my recorded voice. It must be the microphone.” What is the most accurate reply?", options:[
      {t:"“Yes, cheap microphones always change voices completely.”", why:"A poor microphone can change the sound a little. The main reason for the surprise is how we hear ourselves."},
      {t:"“The recording is close to what others hear. You hear yourself partly through bone.”", ok:true, why:"When you speak, sound reaches your ears through the air and through your head, which changes how your own voice sounds to you."},
      {t:"“Your true voice is the one you hear inside your own head; recordings always get it wrong.”", why:"Other people only hear the sound that travels through the air, which is close to the recording."},
      {t:"“Only trained singers sound like their recordings.”", why:"Everyone hears themselves partly through bone. Training doesn’t change that."}]},
    {id:"a1u3-l1-x7", after:9, type:"sort", q:"Which statements are accurate, and which are myths?", buckets:["Accurate","Myth"], items:[
      {t:"Breath, tension, pace and pauses are skills you can train.", b:0, why:"These are habits of use, not fixed parts of the body."},
      {t:"A deeper voice is always easier to understand.", b:1, why:"Clarity, pace and variety matter far more than how deep a voice is."},
      {t:"Loudness comes mostly from breath pressure.", b:0, why:"More breath pressure makes the folds vibrate more strongly, so the sound is louder."},
      {t:"Squeezing the throat is the healthy way to be loud.", b:1, why:"Squeezing makes the voice tight and tired. Breath should do the work."},
      {t:"Your vocal folds vibrate for voiced sounds like “z”.", b:0, why:"You can feel the buzz with your fingers on your throat."}]}
   ],
   apply:{intro:"Listen to voices around you this week with your new words. You can do this task at any time and come back to the lesson later.",
    tasks:[
     {t:"A voice-listening walk", how:[
       "Choose three voices you hear this week: a news reader, a colleague or classmate, a store clerk, a podcast host, a family member.",
       "For each one, note something about the power (breath), the source (pitch), the filter (color) or the articulators (clear words).",
       "Note one thing you would like to borrow from one of them."],
      write:"Voice 1… what I noticed… Voice 2… what I noticed… Voice 3… what I noticed… One thing I’d like to borrow…"}],
    proof:"A starting recording of the garden notice, notes on it using the four parts, and notes on three voices you heard this week."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.6 “Expert Advice on the Voice from an Acting Instructor”", note:"An acting teacher explains why he talks about breath support instead of volume. It leads into lessons 2 and 3."}]
  },
  /* ===================== LESSON 2 · Breathing for speech ===================== */
  {id:"a1u3-l2", title:"Breathing for speech", minutes:50,
   hook:{q:"When you talk, how does your breathing change compared with breathing quietly at rest?", options:["It doesn’t change","You breathe in quickly and breathe out slowly","You breathe in slowly and breathe out quickly","You hold your breath between words"], answer:1,
     reveal:"**A quick breath in, a long breath out.** At rest, the breath in and the breath out take times of a similar size. When you speak, you take a short breath at a natural break and then let the air out slowly, word by word, until the next break. This lesson shows how to make that pattern work for you instead of against you."},
   goals:[
     "Describe how breathing for speech differs from quiet breathing",
     "Explain what the diaphragm does, and what “speak from the diaphragm” really means",
     "Plan breath points in a script so you never run out of air mid-sentence",
     "Read a passage aloud with planned, easy breaths"
   ],
   learn:[
    {h:"Quiet breathing and speech breathing", body:[
      {lead:"Breathing is automatic. Breathing for speech is partly a skill."},
      "When you sit quietly, you breathe in and out in an even rhythm. When you speak, the pattern changes. This is [[speech-breathing|speech breathing]]: a short, quick breath in at a natural break, and then a long, controlled breath out while you talk.",
      {fig:'<svg viewBox="0 0 340 210"><text x="10" y="20">Quiet breathing</text><rect class="d-sage" x="10" y="30" width="70" height="34" rx="6" stroke-width="2"/><text class="s" x="45" y="52" text-anchor="middle">in</text><rect class="d-panel" x="84" y="30" width="90" height="34" rx="6" stroke-width="2"/><text class="s" x="129" y="52" text-anchor="middle">out</text><rect class="d-sage" x="178" y="30" width="70" height="34" rx="6" stroke-width="2"/><text class="s" x="213" y="52" text-anchor="middle">in</text><rect class="d-panel" x="252" y="30" width="78" height="34" rx="6" stroke-width="2"/><text class="s" x="291" y="52" text-anchor="middle">out</text><text x="10" y="106">Speech breathing</text><rect class="d-sage" x="10" y="116" width="22" height="34" rx="6" stroke-width="2"/><rect class="d-gold" x="36" y="116" width="134" height="34" rx="6" stroke-width="2"/><text class="s" x="103" y="138" text-anchor="middle">out: talking</text><rect class="d-sage" x="174" y="116" width="22" height="34" rx="6" stroke-width="2"/><rect class="d-gold" x="200" y="116" width="130" height="34" rx="6" stroke-width="2"/><text class="s" x="265" y="138" text-anchor="middle">out: talking</text><text class="s" x="21" y="172" text-anchor="middle">in</text><text class="s" x="185" y="172" text-anchor="middle">in</text><text class="s" x="170" y="198" text-anchor="middle">Short breaths in, at natural breaks</text></svg>', alt:"Two timelines. Quiet breathing: in and out phases of similar length. Speech breathing: very short breaths in, each followed by a long phase of breathing out while talking.", cap:"In speech, the breath in is short and the breath out carries the words."},
      "Each stretch of talk on one breath is a [[breath-group|breath group]]. In fluent speech, breath groups usually end where the meaning has a natural break: at the end of a sentence, after a phrase, before a new idea."
    ]},
    {h:"What the diaphragm does", body:[
      "The [[diaphragm]] is a large, dome-shaped muscle under your lungs. When it tightens, it moves down and pulls air into the lungs. When it relaxes, it moves back up as you breathe out.",
      "So the diaphragm is mainly a muscle for breathing **in**. While you speak, muscles of the belly and between the ribs help control how fast the air goes **out**, so that the flow is steady. Voice teachers call this control [[breath-support|breath support]].",
      {ex:"A coach tells Kwame: “Speak from your diaphragm!” Taken literally, this is confusing, because the diaphragm relaxes while you speak. What the coach means: breathe low and easily, let your belly and lower ribs move, and keep a steady flow of air under your words instead of squeezing your throat.", label:"Worked example: what the coach means"},
      {tip:"A quick check: put one hand on your belly and one on your upper chest. Breathe in through your nose. For an easy speech breath, the lower hand moves more than the upper one, and your shoulders stay down."}
    ]},
    {h:"Three breathing habits that cause trouble", body:[
      {list:[
        "**Lifting the shoulders to breathe in.** This fills only the top of the lungs and adds tension in the neck, close to the voice box.",
        "**Talking to the last drop of air.** The end of the sentence gets quiet, rough or rushed. Listeners lose the last words, which are often the important ones.",
        "**Gasping between phrases.** Nervous speakers often hurry, take quick high breaths, and speak in short bursts. The public speaking textbook *Exploring Public Speaking* notes that some students speak so fast they have to gasp for breath."
      ]},
      "The fix for all three is the same: take an easy, low breath at the natural breaks, before you need it. Lesson 7 on pauses builds on this. Nerves and breathing are covered again in Unit 12."
    ]},
    {h:"Plan your breath points", body:[
      "For a talk, a toast or a reading, you can plan breaths in advance. Mark **//** where you will stop and take a breath, and **/** where you can pause and take a quick extra breath if you need one. You don’t have to breathe at every **/**: it shows a safe place, not an order. Good places are periods, commas around a phrase, and the gap before a new idea or a list.",
      {ex:"Thank you all for coming tonight. / Before we start, / I want to say a special thank-you to the kitchen team, / who cooked for sixty people / with one oven and a lot of patience. // Our first speaker is Leila Haddad, / who has run the youth soccer program for ten years.", label:"Worked example: a script with breath marks"},
      "Notice that the marks follow the meaning. A breath after “team” or “people” sounds natural. A breath after “special” or “the” would cut a phrase in half.",
      {h:"Your turn 1"},
      "Copy this paragraph into your notes. Mark **//** where you will take a breath and **/** where you may take a quick extra one.",
      {ex:"Welcome to the library’s new study room. The room is open from eight in the morning until ten at night, every day except public holidays. You can book a table for up to three hours, using the screen by the entrance or the library app. Please keep phone calls for the hallway, so everyone can concentrate.", label:"Your turn 1: the study room notice"},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Welcome to the library’s new study room. // The room is open / from eight in the morning until ten at night, / every day except public holidays. // You can book a table for up to three hours, / using the screen by the entrance / or the library app. // Please keep phone calls for the hallway, / so everyone can concentrate.", label:"Answer to Your turn 1 (one good version)"},
      "Your marks may be in slightly different places. Check two things: every breath comes at a break in the meaning, and no stretch is so long that you run out of air. Some people need a breath after “three hours”; others can read that whole sentence on one breath. Both are fine."
    ]},
    {h:"Read it with planned breaths", body:[
      {h:"Your turn 2"},
      "Before you record, stand or sit tall, let your shoulders drop, and take one easy, low breath. Then read your marked study room notice. The lab page also shows the marked version above, so you can read from the screen. Reading it takes about 30 seconds.",
      {lab:"speak", task:"a1u3-l2-s1", t:"Your turn 2: the study room notice, with planned breaths", prompt:"Read the study room notice aloud to a room of about twenty people, from your marked copy or the marked version shown here. Breathe at every //. At a /, pause, and breathe only if you need to. It takes about 30 seconds.", seconds:30, text:"One good marked version (// breathe here; / pause, and breathe if you need to):\n\nWelcome to the library’s new study room. // The room is open / from eight in the morning until ten at night, / every day except public holidays. // You can book a table for up to three hours, / using the screen by the entrance / or the library app. // Please keep phone calls for the hallway, / so everyone can concentrate.", rubric:["I breathed only at my marks, not in the middle of a phrase","My shoulders stayed down when I breathed in","I never ran out of air at the end of a sentence","The last words of each sentence were as clear as the first","The breaths were quiet, not loud gasps"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Welcome to the library’s new study room. (breath) The room is open from eight in the morning until ten at night, (breath) every day except public holidays. (breath) You can book a table for up to three hours, (breath) using the screen by the entrance or the library app. (breath) Please keep phone calls for the hallway, so everyone can concentrate.", label:"Model reading of Your turn 2 (breaths marked)"},
      "In the model, the reader breathes at all three **//** marks and at two of the five **/** marks (after “night” and “hours”): five breaths in all. At the other **/** marks she only pauses. Each breath is short and quiet, and the last words of each sentence (“holidays”, “app”, “concentrate”) are as strong as the first. If your recording has loud breaths, breathe in through the nose, or open the mouth a little wider and slow the breath down.",
      {tip:"If your breaths are loud on recordings, move the microphone or phone a little to one side of your mouth, and breathe in more slowly. Lesson 10 covers microphones."}
    ]},
    {h:"Find where the breath ran out", body:[
      {h:"Your turn 3"},
      "This is a transcript of a speaker at a team meeting. The dots (…) show where her voice faded or she gasped for air. In your notes, answer: where should she have taken a breath, and why did the problem happen?",
      {ex:"So the new schedule starts on Monday and everyone on the early shift will start at seven instead of seven-thirty because the delivery trucks now arrive earlier and we need people at the loading dock to… (gasp) …check the boxes before the store opens.", label:"Your turn 3: Amaya’s update"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Amaya tried to say the whole update on one breath. She should have breathed after “Monday”, after “seven-thirty” and after “earlier”: “So the new schedule starts on Monday. / Everyone on the early shift will start at seven instead of seven-thirty, / because the delivery trucks now arrive earlier. / We need people at the loading dock to check the boxes before the store opens.” Shorter sentences also make planned breaths easier.", label:"Model answer to Your turn 3"},
      "Long, chained sentences joined with “and” and “because” are hard to breathe through. When you speak, shorter sentences help you and your listeners. Unit 8 covers writing for the ear."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Waiting until you are out of air to breathe","Breathe at the natural breaks, before you need it"],["Big, high breaths with lifted shoulders","Low, easy breaths; let the belly and lower ribs move"],["Breathing in the middle of a phrase (“a special / thank-you”)","Breathe between phrases, where the meaning breaks"],["Pushing the last words out with a squeezed throat","Take a new breath and say the last words with fresh air"],["Taking “speak from the diaphragm” literally","Think of it as steady breath support, with a relaxed throat"]]}
    ]},
    {h:"Key words", body:[
      {terms:["speech-breathing","breath-group","diaphragm","breath-support"]}
    ]}
   ],
   try:[
    {id:"a1u3-l2-x1", after:0, type:"mcq", q:"Which description fits speech breathing?", options:[
      {t:"Long breaths in and short breaths out", why:"It is the other way round. In speech, you breathe in quickly and talk on a long breath out."},
      {t:"Breaths in and out of a similar length, as at rest", why:"That is quiet breathing. When we speak, the breath out becomes much longer."},
      {t:"Short breaths in, long controlled breaths out", ok:true, why:"You take a quick breath at a natural break and talk while the air goes out slowly."},
      {t:"Holding the breath, then talking very fast", why:"Holding the breath adds tension and leads to rushed speech."}]},
    {id:"a1u3-l2-x2", after:1, type:"mcq", q:"What does the diaphragm do?", options:[
      {t:"It vibrates to make the sound of the voice", why:"That is the vocal folds, in the larynx. The diaphragm is a breathing muscle under the lungs."},
      {t:"It tightens and moves down to pull the air in", ok:true, why:"The diaphragm is mainly a muscle for breathing in. It relaxes and rises as you breathe out."},
      {t:"It pushes the air out while you speak", why:"The diaphragm relaxes while you breathe out. Belly and rib muscles help control the air going out."},
      {t:"It shapes vowels in the mouth", why:"Vowels are shaped by the tongue, lips and jaw."}]},
    {id:"a1u3-l2-x3", after:1, type:"mcq", q:"A coach tells Mei: “Speak from your diaphragm.” What is the most useful way to understand this?", options:[
      {t:"Push the air out hard with the stomach muscles on every single word you say", why:"Pushing hard adds tension. Support means a steady, controlled flow, not force."},
      {t:"Breathe low and easily, and keep a steady flow of air under the words", ok:true, why:"That is what the phrase points to: breath support with a relaxed throat."},
      {t:"Speak with a deeper voice", why:"The phrase is about breathing, not pitch."},
      {t:"Tighten the throat to hold the air in", why:"A tight throat is what breath support tries to avoid."}]},
    {id:"a1u3-l2-x4", after:3, type:"spot", q:"Tap the breath marks that are in a **bad** place: they cut a phrase in half.", ask:"breaks a phrase", parts:[
      "Our new office opens on Monday. ",
      {t:"/", flag:false, why:"This comes after a full sentence, so it is a natural place to breathe."},
      " Please bring your ",
      {t:"/", flag:true, why:"This splits “your ID card”. Breathe before “Please” or after “card” instead."},
      " ID card, ",
      {t:"/", flag:false, why:"This comes after a phrase and before a new instruction, so it is a fine place."},
      " because the doors need it. The parking lot is behind the ",
      {t:"/", flag:true, why:"This cuts “the building” in half. The listener has to wait for the noun."},
      " building, ",
      {t:"/", flag:false, why:"This comes between two phrases. A short breath here is natural."},
      " next to the bakery."]},
    {id:"a1u3-l2-x5", after:2, type:"sort", q:"Which habits help speech breathing, and which cause trouble?", buckets:["Helps","Causes trouble"], items:[
      {t:"Breathing at periods and between phrases", b:0, why:"Breathing where the meaning breaks sounds natural and keeps you supplied with air."},
      {t:"Lifting the shoulders to take a big breath", b:1, why:"This fills only the top of the lungs and adds tension near the voice box."},
      {t:"Talking until the air runs out", b:1, why:"The last words get weak or rough, and listeners lose them."},
      {t:"Letting the belly and lower ribs move as you breathe in", b:0, why:"This is an easy, low breath with little tension."},
      {t:"Taking quick, high gasps between short bursts", b:1, why:"This is a common nervous pattern. It makes speech sound rushed."},
      {t:"Taking a short breath before you need it", b:0, why:"You never run short, so the ends of sentences stay strong."}]},
    {id:"a1u3-l2-x6", after:8, type:"mcq", q:"Amaya runs out of breath in a long update. Which change will help most?", options:[
      {t:"Say the whole update faster, so that all of it fits into one breath", why:"Speaking faster makes listening harder and still risks running out of air."},
      {t:"Break it into shorter sentences and breathe between them", ok:true, why:"Shorter sentences give natural breath points and are easier to follow."},
      {t:"Take one very big breath at the start", why:"One huge breath adds tension and still may not last. Several easy breaths work better."},
      {t:"Drop the last part of each sentence", why:"The end of a sentence often carries the key information."}]},
    {id:"a1u3-l2-x7", after:6, type:"mcq", q:"Your recording has loud, noisy breaths. Which is the best first fix?", options:[
      {t:"Stop breathing between sentences", why:"You need those breaths. The goal is quieter breaths, not fewer of them."},
      {t:"Breathe in more slowly; move the mic to one side", ok:true, why:"A slower breath is quieter, and a microphone to the side picks up less air noise."},
      {t:"Speak much more quietly", why:"That makes the words harder to hear, and the breaths sound even louder by comparison."},
      {t:"Hold the microphone so it touches your lips, to catch every word", why:"Very close microphones pick up more breath and pops."}]}
   ],
   apply:{intro:"Use planned breaths in one real situation this week. Choose something short. You can come back to this task later.",
    tasks:[
     {t:"Breathe through one real moment", how:[
       "Choose one real moment: reading a notice to a group, a short update at work or school, reading a story to a child, or a voice message.",
       "Write it out, or just its main sentences, and mark / at the natural breaks.",
       "Before you start, drop your shoulders and take one easy, low breath. Breathe at your marks.",
       "Afterwards, answer the checklist."],
      write:"What I read or said… Did I breathe at the breaks? (yes, mostly or no)… Did I run out of air anywhere? Where?… Did my shoulders stay down?… What I’ll change next time…"}],
    proof:"A marked study room notice, a recording read with planned breaths, and notes from one real moment."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.6 “Expert Advice on the Voice from an Acting Instructor”", note:"Includes a whole-body breathing warm-up used in an acting class."}]
  },
  /* ===================== LESSON 3 · Posture and tension ===================== */
  {id:"a1u3-l3", title:"Posture and tension", minutes:50,
   hook:{q:"A popular 2010 study claimed that standing in a wide “power pose” for two minutes changes your hormones and makes you bolder. What happened when other researchers tested it again?", options:["The effect on hormones was twice as strong","A larger study found no hormone effect","Nobody has ever tried to test it again","It worked, but only for trained actors"], answer:1,
     reveal:"**A larger study found no change in hormones.** In 2015, Eva Ranehill and colleagues repeated the experiment with about 200 people. They found no effect on hormones or on risk-taking, although people in the power pose did say they felt a little more powerful. In 2016, Dana Carney, one of the original authors, wrote that she no longer believes “power pose” effects are real. Posture still matters for speaking, but for a plainer reason: it changes how easily you breathe and how much tension reaches your voice."},
   goals:[
     "Describe a balanced stance for standing and for sitting",
     "Find tension in the jaw, tongue, neck and shoulders, and release it",
     "Explain why posture helps the voice, without the “power pose” myth",
     "Build a short warm-up routine and hear its effect on a recording"
   ],
   learn:[
    {h:"Why posture matters for the voice", body:[
      {lead:"Your voice box hangs in your neck, held by small muscles. Tension around it reaches the sound."},
      "Posture changes the voice in two ways:",
      {list:[
        "**Breath.** A collapsed chest or a tight belly limits the easy, low breath from lesson 2.",
        "**Tension.** A pushed-forward head, a tight jaw or raised shoulders add tension near the [[larynx]]. Many voice teachers say tension is the voice’s main enemy. The acting teacher quoted in the textbook *Exploring Public Speaking* puts it this way: “Tension is an enemy to the voice.”"
      ]},
      "This tension is called [[vocal-tension|vocal tension]]. You can often hear it: the voice sounds tight, thin, pushed or tired, and it may rise in pitch."
    ]},
    {h:"A balanced stance", body:[
      "There is no single perfect posture. Bodies differ, and some people speak sitting down, in a wheelchair or leaning on a stick. The aim is the same for everyone: **balanced, not stiff, not collapsed**. Voice teachers call this a [[neutral-stance|neutral stance]].",
      {list:[
        "**Standing:** Keep your feet about hip-width apart, your weight in the middle of the feet and your knees soft (not locked).",
        "**Sitting:** Put both feet on the floor if you can. Sit on your sit bones near the front of the chair, with your back long but not arched.",
        "**Head:** Let it balance on top of the spine. Don’t push it forward toward the screen or tip it up.",
        "**Shoulders:** Let them be wide and down, not pulled back like a soldier’s.",
        "**Jaw and face:** Keep them loose, with your teeth slightly apart when your mouth is closed."
      ]},
      {ex:"Before: Javier sits on a low sofa, laptop on his knees, chin pushed toward the screen, shoulders up. His voice on the call sounds tight and quiet. After: he moves to a table, raises the laptop on a pile of books, sits near the front of the chair and lets his shoulders drop. With the same effort, his voice sounds fuller and steadier.", label:"Worked example: the laptop slump"}
    ]},
    {h:"Where tension hides", body:[
      "Tension usually builds in the same places. Check them one at a time:",
      {table:[["Place","What you might notice","A quick release"],["Jaw","Teeth pressed together; clicking","Let the jaw hang open; gently massage the cheeks"],["Tongue","Tongue pressed to the roof of the mouth","Let it rest on the floor of the mouth, tip behind the lower teeth"],["Neck","Head pushed forward; tight throat","Slow nods “yes” and small shakes “no”"],["Shoulders","Raised toward the ears","Lift them on a breath in, drop them on a sigh out"],["Breath","Short, high breaths","Two or three slow breaths, letting the belly move"]]}
    ]},
    {h:"Spot the tension", body:[
      {h:"Your turn 1"},
      "Read this description of a speaker. In your notes, list each sign of tension and write one release for it.",
      {ex:"Oluwaseun stands behind a table to give a training session. His knees are locked and his weight is on his heels. He grips a pen in both hands. His chin is lifted, his shoulders are up, and between sentences he presses his lips together. His voice sounds thin and gets higher as he goes on.", label:"Your turn 1: before the training session"},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** Locked knees and weight on the heels: soften the knees and bring the weight to the middle of the feet. Gripping the pen: put it down, or hold it loosely in one hand. Chin lifted: let the head balance level, with small nods. Shoulders up: lift on a breath in, drop on a sigh out. Lips pressed together: let the jaw hang loose, teeth slightly apart. The thin, rising voice is a result of the tension, so it should improve when the other signs are released.",
      "You don’t have to fix everything at once. Choose the one or two signs you see most often in yourself."
    ]},
    {h:"A two-minute warm-up", body:[
      "Many voice teachers start with a short warm-up that releases the body first, then wakes up the voice. Here is a gentle one. Do it standing or sitting.",
      {ol:[
        "**Balance (20 seconds).** Keep your feet flat and your knees soft. Rock slightly forward and back, then stop in the middle.",
        "**Shoulders (20 seconds).** Lift them on a breath in, and let them drop on a long sigh out. Do this three times.",
        "**Neck (20 seconds).** Make small, slow nods “yes”, then small shakes “no”.",
        "**Jaw (20 seconds).** Let the jaw hang. Massage the cheeks with your fingertips.",
        "**Breath (20 seconds).** Put a hand on your belly and take three slow, low breaths.",
        "**Voice (20 seconds).** Hum gently on an easy note, then open to “mmm-ah”. Hum a short slide up and down."
      ]},
{warn:"Keep every movement small and slow. Stop if anything hurts, and skip any movement that doesn’t suit your body. These are simple releases, not treatment. If you have neck, jaw or back problems, ask a doctor or physical therapist which movements are safe for you."},
      {tip:"Do the warm-up before a call, a talk or a hard conversation: in a hallway, a restroom or your car. Nobody needs to see it."}
    ]},
    {h:"Hear the difference", body:[
      {h:"Your turn 2"},
      "This task has **two separate recordings** of about 10 seconds each. Record take 1 now, as you are, and stop. Then do the two-minute warm-up without recording it. Then record take 2. The lab page shows the three lines and the warm-up steps, so you don’t need to come back here between takes.",
      {lab:"speak", task:"a1u3-l3-s1", textLabel:"Your card", t:"Your turn 2: before and after the warm-up", prompt:"Two separate takes, about 10 seconds each. Take 1: read the three lines as you are, then stop. Do the two-minute warm-up (not recorded). Take 2: start the timer again and read the same lines.", seconds:15, text:"Take 1, then take 2:\n\n“Good morning, and welcome. Today we’ll look at three changes to the schedule. If anything isn’t clear, please ask.”\n\nThe two-minute warm-up, between the takes (don’t record it):\n\n1. Balance: keep your feet flat and your knees soft. Rock slightly forward and back, then stop in the middle.\n2. Shoulders: lift them on a breath in, and drop them on a long sigh out. Do this three times.\n3. Neck: make small, slow nods “yes”, then small shakes “no”.\n4. Jaw: let it hang, and massage the cheeks with your fingertips.\n5. Breath: put a hand on your belly and take three slow, low breaths.\n6. Voice: hum gently, open to “mmm-ah”, then hum a short slide up and down.\n\nStop if anything hurts.", rubric:["I read the same three lines in both takes","Before take 2, I did the whole warm-up","In take 2, my shoulders and jaw felt looser","Take 2 sounded fuller or steadier than take 1","My pitch didn’t climb as I went on in take 2"]},
      "Under “Your takes” on the lab page, play take 1 and take 2 one after the other. A model description is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Take 1: my voice was a bit tight and quiet, and “please ask” went up at the end. I noticed my jaw was clenched. Take 2: the voice sounded rounder and a little lower, and I didn’t rush. The difference is small but clear when I play the two back to back.", label:"Model: one learner’s comparison"},
      "Some people hear a big difference; others hear very little. Both results are useful. If you hear no difference, your tension may be low already, or it may appear only when you are nervous. Try the comparison again before a real call."
    ]},
    {h:"Your own routine", body:[
      {h:"Your turn 3"},
      "On a card or in your notes, write your own one-minute routine for before you speak. Choose three or four steps from this lesson that fit your body and your usual situation (a desk, a stage, a car before a meeting). Write each step in five words or fewer.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3, and the power pose myth", body:[
      {ex:"Before a video call: 1 Feet flat, sit forward. 2 Shoulders up, sigh down. 3 Jaw loose, tongue down. 4 Hum a slide.", label:"Model answer to Your turn 3: Lucía’s card"},
      "A good card is short, fits your setting, and starts with the tension you notice most.",
      "Why not just stand like a superhero? In 2010, a study by Dana Carney, Amy Cuddy and Andy Yap claimed that two minutes of [[power-posing|power posing]] raised testosterone and lowered stress hormones. In 2015, a larger study by Eva Ranehill and colleagues, with 200 people, found no hormone effect and no effect on risk-taking; people only said they felt a little more powerful. In 2016, Carney wrote that she does not believe “power pose” effects are real. Use posture for what it really does: easier breath and less tension."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Standing very straight, like a soldier","Balanced and long, with shoulders down and knees soft"],["Locking the knees","Keep them slightly soft, so the body can move and breathe"],["Holding the phone between ear and shoulder","Use a headset or speaker; the US NIDCD advises against cradling the phone"],["Pushing the head toward the laptop screen","Raise the screen to eye level and sit back a little"],["Expecting a pose to change hormones","Use posture for breath and less tension, not as a magic trick"]]}
    ]},
    {h:"Key words", body:[
      {terms:["vocal-tension","neutral-stance","power-posing"]}
    ]}
   ],
   try:[
    {id:"a1u3-l3-x1", after:0, type:"mcq", q:"Why does posture affect the voice?", options:[
      {t:"It changes your hormone levels within two minutes, which boosts confidence", why:"A large replication found no hormone effect from power poses. Posture works through breath and tension."},
      {t:"It affects breathing and tension near the voice box", ok:true, why:"A collapsed or stiff body limits breath, and tension in the neck and jaw reaches the larynx."},
      {t:"It changes the size of the vocal folds", why:"The size of the folds doesn’t change with posture."},
      {t:"It matters only for singers", why:"Speakers also need easy breath and a relaxed throat."}]},
    {id:"a1u3-l3-x2", after:2, type:"match", q:"Match each sign of tension to a quick release.", pairs:[
      ["Teeth pressed together","Let the jaw hang and massage the cheeks","Releasing the jaw muscles lets the mouth open freely."],
      ["Shoulders raised toward the ears","Lift them on a breath in, drop them on a sigh out","Exaggerating the lift first makes the drop easier."],
      ["Head pushed toward the screen","Raise the screen and let the head balance","The neck stops holding the head forward."],
      ["Short, high breaths","Three slow, low breaths with the belly moving","This brings breathing back to an easy speech pattern."]]},
    {id:"a1u3-l3-x3", after:1, type:"mcq", q:"Which description fits a neutral stance for speaking?", options:[
      {t:"Knees locked, chest pushed out, shoulders pulled back hard", why:"This is stiff. Locked knees and pulled-back shoulders add tension."},
      {t:"Weight on one hip, head tilted down toward notes", why:"This is collapsed. A lowered head can squeeze the throat and muffle the sound."},
      {t:"Weight centered on the feet, knees soft, head balanced", ok:true, why:"Balanced, not stiff and not collapsed: this lets you breathe easily and keeps tension low."},
      {t:"Standing on tiptoe to look taller", why:"This makes the body work to balance and adds tension."}]},
    {id:"a1u3-l3-x4", after:2, type:"sort", q:"Which are signs of tension, and which are signs of a relaxed, balanced body?", buckets:["Tension","Balanced"], items:[
      {t:"Teeth clenched between sentences", b:0, why:"A tight jaw is a very common tension habit."},
      {t:"Shoulders wide and resting down", b:1, why:"Shoulders that rest down leave the neck free."},
      {t:"Chin lifted high", b:0, why:"A lifted chin stretches and tightens the front of the neck."},
      {t:"Tongue resting behind the lower teeth", b:1, why:"This is a relaxed tongue position."},
      {t:"Gripping a pen with both hands", b:0, why:"Gripping hands often go with tight arms and shoulders."},
      {t:"Knees soft, weight centered", b:1, why:"This is part of a balanced stance."}]},
    {id:"a1u3-l3-x5", after:9, type:"mcq", q:"What did the 2015 study by Ranehill and colleagues find about power posing?", options:[
      {t:"It doubled testosterone levels in people who held the pose for two minutes", why:"That is not what it found. The larger study found no hormone effect."},
      {t:"It found no effect on hormones or on risk-taking", ok:true, why:"About 200 people took part. The hormone and risk-taking effects did not appear, although people did say they felt a little more powerful."},
      {t:"It worked only for public speakers", why:"The study did not find this."},
      {t:"It was never published", why:"It was published in 2015 in the journal Psychological Science."}]},
    {id:"a1u3-l3-x6", after:10, type:"mcq", q:"Fatima often talks on the phone while cooking, holding the phone between her ear and shoulder. What is the best advice?", options:[
      {t:"Switch shoulders every few minutes", why:"The neck is still bent and tense on either side."},
      {t:"Use a headset or the speaker", ok:true, why:"This keeps the head balanced. The NIDCD advises against cradling the phone."},
      {t:"Speak more loudly to make up for it", why:"Extra loudness adds strain and doesn’t fix the bent neck."},
      {t:"Only take short calls", why:"Shorter calls help a little, but the posture problem stays."}]},
    {id:"a1u3-l3-x7", after:5, type:"order", q:"Put the two-minute warm-up in the order the lesson gives: body first, voice last.", items:[
      {t:"Balance: rock forward and back, stop in the middle", why:"First, find a balanced stance."},
      {t:"Shoulders: lift on a breath in, drop on a sigh", why:"Next, release the shoulders."},
      {t:"Neck: small nods and shakes", why:"Then release the neck."},
      {t:"Jaw: let it hang, massage the cheeks", why:"Then release the jaw."},
      {t:"Breath: three slow, low breaths", why:"With the body released, breathe low."},
      {t:"Voice: hum, then “mmm-ah”, then a slide", why:"Last, wake up the voice gently."}]}
   ],
   apply:{intro:"Try your routine before one real speaking moment this week. You can come back to this task at any time.",
    tasks:[
     {t:"Warm up before a real moment", how:[
       "Choose a real moment: a call, a meeting, a class, a presentation or a hard conversation.",
       "Do your one-minute routine just before it, somewhere private.",
       "Afterwards, answer the checklist below."],
      write:"The moment… Which steps I did… How my voice felt (tight, normal or easier)… Where I noticed tension during the moment… One step I’ll keep or change…"}],
    proof:"A list of tension signs with releases, a before-and-after recording, and a personal warm-up card tried before one real moment."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.5 “What to Do When Delivering Your Speech” (“Feet” and “The Lectern and Posture”)", note:"Practical advice on stance and posture at a lectern."}]
  },
  /* ===================== LESSON 4 · Volume and projection ===================== */
  {id:"a1u3-l4", title:"Volume and projection", minutes:50,
   hook:{q:"You step from a quiet office into a noisy street and keep talking with a friend. What usually happens to your voice without you deciding it?", options:["It gets quieter, so as not to disturb people","It gets louder, and often a little higher","It stays exactly the same as in the office","It gets slower, deeper and more careful"], answer:1,
     reveal:"**It gets louder, and often a little higher.** This automatic change is called the Lombard effect, after the French doctor Étienne Lombard, who published his description of it in 1911. Researchers have also linked it to higher pitch and more careful pronunciation. Your body adjusts to noise by itself. This lesson is about adjusting on purpose, to the room and the listeners, without strain."},
   goals:[
     "Tell volume and projection apart",
     "Match your volume to the room, the group and the channel",
     "Project your voice with breath and clear words instead of a squeezed throat",
     "Keep the ends of sentences strong instead of trailing off"
   ],
   learn:[
    {h:"Volume and projection are not the same", body:[
      {lead:"Shouting is loud. Projection is loud enough, clear and easy to listen to."},
      {list:[
        "[[vocal-volume|Volume]] is how loud or soft your voice is.",
        "[[voice-projection|Projection]] is making your voice carry to every listener, including the back row, so they hear the words clearly without effort. It uses breath energy, an open mouth and clear consonants as well as loudness."
      ]},
      "The public speaking textbook *Exploring Public Speaking* says the volume you use should fit the size of the audience and the room. Too soft, and people struggle to hear and may stop trying. Too loud, and they may feel you are shouting at them.",
      {ex:"Grace reads a notice to forty people in a school hall. She speaks at her kitchen-table volume. The front row hears her; the back row hears “…the parking lot… Thursday…”. Next time, she imagines she is talking to the people in the last row, takes a fuller breath, and opens her mouth more on each word. She isn’t shouting, but everyone hears her.", label:"Worked example: talking to the back row"}
    ]},
    {h:"Match the volume to the situation", body:[
      {fig:'<svg viewBox="0 0 340 288"><rect class="d-sage" x="10" y="10" width="80" height="230" rx="8" stroke-width="2"/><text x="50" y="36" text-anchor="middle">Soft</text><rect class="d-gold" x="96" y="10" width="148" height="230" rx="8" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Middle</text><rect class="d-rose" x="250" y="10" width="80" height="230" rx="8" stroke-width="2"/><text x="290" y="36" text-anchor="middle">Strong</text><text class="s" x="50" y="70" text-anchor="middle">one person,</text><text class="s" x="50" y="86" text-anchor="middle">close by</text><text class="s" x="50" y="118" text-anchor="middle">a headset</text><text class="s" x="50" y="134" text-anchor="middle">or close mic</text><text class="s" x="170" y="70" text-anchor="middle">a meeting room</text><text class="s" x="170" y="86" text-anchor="middle">of 6–12 people</text><text class="s" x="170" y="118" text-anchor="middle">a video call with</text><text class="s" x="170" y="134" text-anchor="middle">a laptop mic</text><text class="s" x="170" y="166" text-anchor="middle">a classroom</text><text class="s" x="170" y="182" text-anchor="middle">of 20–30</text><text class="s" x="290" y="70" text-anchor="middle">a hall</text><text class="s" x="290" y="86" text-anchor="middle">with no mic</text><text class="s" x="290" y="118" text-anchor="middle">outdoors</text><text class="s" x="290" y="134" text-anchor="middle">or in noise</text><text class="s" x="170" y="262" text-anchor="middle">Bigger room, more people, more noise:</text><text class="s" x="170" y="278" text-anchor="middle">more energy</text></svg>', alt:"Three columns. Soft: one person close by, or a headset or close microphone. Middle: a meeting room of six to twelve people, a video call with a laptop microphone, a classroom of twenty to thirty. Strong: a hall with no microphone, outdoors or in noise. More room, more people and more noise need more energy.", cap:"A rough guide, not a rule. Rooms with hard walls, carpets or noise change it. Always check with a listener."},
      "Three things decide the right level: the **distance** to the farthest listener, the **noise** in the room, and the **channel** (a microphone does part of the work for you, as lesson 10 shows). Your body already adjusts to noise: people raise their voices in a loud place without deciding to. This is the [[lombard-effect|Lombard effect]].",
      {tip:"Ask a friend to sit in the last row during a practice, or ask the audience at the start: “Can everyone at the back hear me?” Then believe the answer, not your own ears. Your voice always sounds louder to you than it does at the back."}
    ]},
    {h:"How to project without strain", body:[
      "Projection uses the whole system from lesson 1, not the throat alone:",
      {ol:[
        "**Breath:** take a low, full breath before each phrase. Breath pressure is what makes the voice louder.",
        "**Aim:** think of sending the sound to the farthest listener, as if you were handing them each word.",
        "**Open mouth:** open the jaw more than in conversation. A closed mouth muffles the sound.",
        "**Clear consonants:** sounds like t, d, k, p and s help words carry. A microphone, as *Exploring Public Speaking* puts it, “only amplifies, it does not clarify”, and neither does extra loudness."
      ]},
      {ex:"The acting teacher in *Exploring Public Speaking* never tells students to be “louder”. He says that order makes people push from the throat. Instead, he asks them to make the message more urgent or important, and the breath and volume follow.", label:"Worked example: “more urgent”, not “louder”"},
      {warn:"If projecting makes your throat hurt or your voice hoarse, stop and rest. Ask for a microphone next time. The US NIDCD advises using a microphone when appropriate and not straining your voice over noise."}
    ]},
    {h:"Match the volume", body:[
      {h:"Your turn 1"},
      "For each situation, write **soft**, **middle** or **strong** in your notes, with one reason.",
      {ol:[
        "Telling a colleague at the next desk that lunch has arrived, in a quiet office.",
        "Giving instructions to fifteen volunteers in a park, with no microphone.",
        "A video call with your manager, wearing a headset.",
        "Welcoming twenty-five people to a workshop in a carpeted meeting room.",
        "Giving a short speech at a wedding in a busy restaurant, with no microphone."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** 1 Soft: there is one listener, close by, in a quiet room. 2 Strong: you are outdoors, with a group and no microphone. 3 Soft: the headset microphone is close to your mouth and does the work. 4 Middle, like the classroom of 20–30 in the chart. It is a group of twenty-five, but a carpeted room absorbs noise and the distance is moderate. 5 Strong: there is a group and restaurant noise. This is also a good time to ask for a microphone, or to wait until the room is quieter.",
      "Situation 4 could be “middle to strong” depending on the room’s size and shape. If you are unsure, start a little stronger and ask the back row."
    ]},
    {h:"Three distances, one sentence", body:[
      {h:"Your turn 2"},
      "Record the same sentence three times. Imagine your listener at three distances: across a table (1 meter), across a meeting room (5 meters), at the back of a hall (15 meters). Breathe before each one and send the words to that distance.",
      {lab:"speak", task:"a1u3-l4-s1", t:"Your turn 2: three distances", prompt:"In one recording, say this line three times, to a listener 1 meter, 5 meters and 15 meters away: “The bus leaves from the main gate at four o’clock sharp.” Use breath and an open mouth, not a squeezed throat. It takes about 20 seconds. (If you can’t make noise where you are, do it later.)", seconds:20, model:"The bus leaves from the main gate at four o’clock sharp.", rubric:["Each take was clearly louder than the one before","Take 3 sounded strong, not shouted or strained","My throat felt comfortable in all three takes","“four o’clock sharp” was as clear as “The bus”","I took a fresh breath before each take"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Take 1 was easy and conversational. In take 2, I used more breath and a more open mouth, so the “t” in “gate” and the “k” in “o’clock” were sharper. Take 3 was much stronger and a little higher, but the throat felt open. I slowed down slightly, which helped the words carry.", label:"Model: one learner’s notes on Your turn 2"},
      "Notice the pattern in the model notes: as the distance grew, the speaker added breath, opened the mouth, made consonants sharper and slowed a little. Louder voices also tend to rise a little in pitch. That is normal, as long as it doesn’t feel tight."
    ]},
    {h:"Don’t let the ends fade", body:[
      {lead:"Many speakers start a sentence strong and finish it in a whisper."},
      "This is [[trailing-off|trailing off]]. It happens when the breath runs low, when a speaker drops their pitch and energy at every period, or when they are unsure. The problem is that in English, the end of a sentence often carries the new, important information (“…at **four o’clock**”, “…costs **twelve dollars**”).",
      {h:"Your turn 3"},
      "In this transcript of a phone message, the words in parentheses were hard to hear. In your notes, explain what kind of information was lost and suggest two fixes.",
      {ex:"Hi, it’s Priya from the dental office. Your appointment has moved to (next Tuesday). Please arrive (ten minutes early) and bring (your insurance card). If you can’t come, call us at (five-five-five, two-one-eight-four).", label:"Your turn 3: a message that fades"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Every lost part is the key information: the new day, the time, what to bring and the phone number. The listener now knows something changed, but not what. Three fixes help: take a breath before the last part of each sentence, so there is air for it; keep the energy up to the last word, as if it were the start of a new sentence; and slow down for numbers. Repeating the phone number at the end also helps.", label:"Model answer to Your turn 3"},
      "A good habit: imagine an arrow that carries each sentence all the way to the listener. The period is where the arrow lands, not where it falls."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Judging your volume by how it sounds to you","Ask a listener at the back; your voice sounds louder to you"],["Pushing from the throat to be loud","Use breath, an open mouth and clear consonants"],["Shouting into a microphone","Let the microphone work; use a normal, energetic voice"],["Fading at the end of sentences","Breathe before the last part; keep energy to the last word"],["Using one volume everywhere","Adjust to the room, the noise and the channel"]]},
      "Norms differ: some families, workplaces and communities expect louder talk than others, and the same person may speak more softly at work than at home. None of this is right or wrong. The question is always whether this group, in this room, can hear you easily."
    ]},
    {h:"Key words", body:[
      {terms:["vocal-volume","voice-projection","lombard-effect","trailing-off"]}
    ]}
   ],
   try:[
    {id:"a1u3-l4-x1", after:0, type:"mcq", q:"What is the difference between volume and projection?", options:[
      {t:"They mean the same thing", why:"Volume is loudness only. Projection also includes clarity and carrying the words to every listener."},
      {t:"Volume is loudness; projection is carrying clearly to every listener", ok:true, why:"Projection uses breath, an open mouth and clear consonants as well as loudness."},
      {t:"Projection means using a microphone", why:"You can project without a microphone. A microphone amplifies, but it doesn’t clarify."},
      {t:"Volume is what you use in small rooms, and projection is what singers use on stage", why:"Both apply to all speakers. Projection matters most in larger spaces."}]},
    {id:"a1u3-l4-x2", after:1, type:"sort", q:"For each situation, what level of energy fits best?", buckets:["Soft","Middle","Strong"], items:[
      {t:"Talking to one person across a café table", b:0, why:"There is one listener, close by."},
      {t:"Speaking into a headset on a video call", b:0, why:"The microphone is close to your mouth and does the work."},
      {t:"A team meeting of eight in a small room", b:1, why:"It is a group, but the distance is short."},
      {t:"Teaching a class of twenty-five without a microphone", b:1, why:"It is a medium room and group, so use some extra energy, but don’t shout."},
      {t:"Giving instructions to a group outdoors", b:2, why:"Open air carries the sound away; you need strong energy."},
      {t:"A toast in a noisy restaurant without a microphone", b:2, why:"With noise and a group, use strong energy, or wait for quiet."}]},
    {id:"a1u3-l4-x3", after:2, type:"mcq", q:"Dmitri is told to project more in a large meeting room. Which plan is best?", options:[
      {t:"Tighten the neck muscles and push the sound out from the throat with more force", why:"Pushing from the throat makes the voice tight and can strain it."},
      {t:"Take fuller breaths, open the mouth more and sharpen the consonants", ok:true, why:"These are the parts of projection: breath, an open mouth and clear consonants."},
      {t:"Speak faster to keep people’s attention", why:"Speed doesn’t help the voice carry; it usually makes words harder to catch."},
      {t:"Lower his pitch as far as possible", why:"Forcing a very low pitch can strain the voice and doesn’t help it carry."}]},
    {id:"a1u3-l4-x4", after:2, type:"mcq", q:"What does the phrase “a microphone only amplifies, it does not clarify” mean?", options:[
      {t:"A microphone makes mumbling louder, not clearer", ok:true, why:"If the words are unclear, the microphone just makes unclear words louder."},
      {t:"Microphones always distort the voice, so speakers should avoid them where possible", why:"Good microphones don’t distort much. The point is that they can’t fix unclear speech."},
      {t:"You should never use a microphone", why:"Microphones help, especially for big rooms. You still need clear speech."},
      {t:"Microphones only work for loud voices", why:"Microphones are most useful for soft voices."}]},
    {id:"a1u3-l4-x5", after:1, type:"mcq", q:"The Lombard effect describes what?", options:[
      {t:"We raise our voices in noise, without deciding to", ok:true, why:"People raise their voices in noise without deciding to; researchers also link it to higher pitch and clearer pronunciation."},
      {t:"Listeners hear low voices better than high ones", why:"That is not the Lombard effect."},
      {t:"Microphones make the voice sound deeper up close", why:"That is the proximity effect, covered in lesson 10."},
      {t:"Voices get quieter at the end of sentences", why:"That is trailing off, a habit, not the Lombard effect."}]},
    {id:"a1u3-l4-x6", after:8, type:"spot", q:"A store announcement faded at the ends of sentences. Tap the parts that carry the **key information** a listener most needs to hear clearly.", ask:"key information", parts:[
      {t:"Attention, shoppers.", flag:false, why:"This opening gets attention, but it carries no new facts."},
      " The store will close ",
      {t:"in fifteen minutes", flag:true, why:"The time is the key fact. If it fades, the message fails."},
      ". Please bring your items to ",
      {t:"checkouts one to four", flag:true, why:"Which checkouts are open is new, important information."},
      ". ",
      {t:"Thank you for shopping with us.", flag:false, why:"This is a polite closing. It is useful, but no listener needs a fact from it."}]},
    {id:"a1u3-l4-x7", after:9, type:"mcq", q:"Leila’s throat hurts after speaking in a large, noisy room without a microphone. What does the lesson advise?", options:[
      {t:"Keep practicing in the same room every day until it stops hurting", why:"Pain is a signal to stop and rest, not to push on."},
      {t:"Rest the voice and ask for a microphone next time", ok:true, why:"The NIDCD advises using a microphone when appropriate and not straining over noise."},
      {t:"Whisper for the next few talks", why:"The NIDCD lists whispering as one of the extremes of the vocal range to avoid."},
      {t:"Speak even louder to get used to it", why:"More strain can make the problem worse."}]}
   ],
   apply:{intro:"Check your volume in one real place this week. You can come back to this task later.",
    tasks:[
     {t:"Ask the back row", how:[
       "Choose a real moment where you speak to a few people or more: a meeting, a class, a club, a family event.",
       "At the start, ask: “Can everyone hear me?” or ask one person to give you a sign if you get too quiet.",
       "Keep energy to the last word of each sentence.",
       "Afterwards, answer the checklist."],
      write:"The place and group… What I asked, and what they said… Did I fade at the ends of sentences? (never, sometimes or often)… Did my throat feel comfortable?… One change for next time…"}],
    proof:"Volume choices for five situations, a three-distance recording, a diagnosis of a fading message, and notes from one real check with listeners."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.3 “Preparing For Your Delivery” (“Speaking in a Small or Large Physical Space” and “Speaking Outdoors”) and Section 11.5 (“Volume”)", note:"How room size, outdoor space and audience size change the volume you need."}]
  },
  /* ===================== LESSON 5 · Pitch and range ===================== */
  {id:"a1u3-l5", title:"Pitch and range", minutes:55,
   hook:{q:"Listeners often say a speaker sounds “boring”. Which pitch habit is most often behind that word?", options:["A voice that is too high","A voice that is too low","A voice that stays on nearly one note","A voice that changes pitch at the ends of sentences"], answer:2,
     reveal:"**A voice that stays on nearly one note.** High or low voices can both be easy to listen to. What tires listeners is little movement in pitch: a monotone. The public speaking textbook *Exploring Public Speaking* says a monotone usually comes from reading too much, when the speaker focuses on getting the words right and forgets to talk the way they do in conversation."},
   goals:[
     "Tell habitual pitch and pitch range apart",
     "Use falling and rising pitch to show that you have finished, are asking, or are listing",
     "Recognize monotone, uptalk and vocal fry, and decide when each one matters",
     "Use a wider, comfortable range in a short recording"
   ],
   learn:[
    {h:"Your pitch and your range", body:[
      {lead:"Every voice has a home note and a range around it."},
      "[[vocal-pitch|Pitch]] is how high or low the voice sounds. Lesson 1 showed where it comes from: how fast the vocal folds vibrate.",
      {list:[
        "Your [[habitual-pitch|habitual pitch]] is the level you usually speak around. A clinic page from the University of Minnesota gives averages of about 115 Hz for men and 200 Hz for women in conversation. Children’s voices are higher, and every adult voice differs from these averages.",
        "Your [[pitch-range|pitch range]] is the distance between the lowest and highest notes you use while speaking. In lively conversation, most people use a wide range without thinking."
      ]},
      {ex:"Kenji has a fairly high voice and Ana a fairly low one. Both are easy to follow, because their voices move: up on new or surprising information, down at the end of a finished idea. When Kenji reads a report aloud, though, his pitch hardly moves, and listeners drift away.", label:"Worked example: movement matters more than height"},
      {warn:"Don’t force your voice much lower or higher than is comfortable for long periods. If speaking at a new pitch tires your voice or makes it hoarse, go back to your easy pitch. A speech-language pathologist can help if you want to change your pitch for any reason."}
    ]},
    {h:"What pitch movement tells the listener", body:[
      "Pitch movement over a phrase is [[hew-intonation|intonation]]. In English, a few common patterns carry meaning. (The How English Works unit on stress and rhythm covers them in detail, in {{intonation-english|Intonation in English}}; here we use them for speaking to a group.)",
      {fig:'<svg viewBox="0 0 340 280"><defs><marker id="a1u3m5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><text x="10" y="22">Finished statement: falls</text><text class="s" x="10" y="44">We open at nine.</text><path class="d-ink" d="M190 34 L250 34 L300 56" stroke-width="2.5" fill="none" marker-end="url(#a1u3m5)"/><text x="10" y="96">Yes/no question: often rises</text><text class="s" x="10" y="118">Are you open at nine?</text><path class="d-ink" d="M190 116 L250 116 L300 90" stroke-width="2.5" fill="none" marker-end="url(#a1u3m5)"/><text x="10" y="170">List: rises, rises, falls</text><text class="s" x="10" y="192">tea ↗, coffee ↗ and juice ↘</text><text x="10" y="244">Not finished yet: stays up</text><text class="s" x="10" y="266">If you arrive early, …</text><path class="d-ink" d="M190 258 L300 248" stroke-width="2.5" fill="none" marker-end="url(#a1u3m5)"/></svg>', alt:"Four patterns. A finished statement, “We open at nine”, falls at the end. A yes/no question, “Are you open at nine?”, often rises. A list, “tea, coffee and juice”, rises on each item and falls on the last. An unfinished part, “If you arrive early”, stays up to show more is coming.", cap:"Common patterns in many varieties of English. They are tendencies, not strict rules."},
      "For speaking to a group, the most useful pattern is the **fall at the end of a finished idea**. It tells listeners “that point is complete”. A rise tells them “more is coming” or “is that right?”."
    ]},
    {h:"Mark the pitch", body:[
      {h:"Your turn 1"},
      "In your notes, mark each line with ↘ (falls at the end) or ↗ (rises at the end), the way you would most likely say it in a meeting. For the list, mark each item.",
      {ol:[
        "The report is due on Friday.",
        "Did everyone get the agenda?",
        "We need chairs, cups, and a microphone.",
        "When the meeting ends, please stack your chair.",
        "Thanks, everyone. See you next week."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** 1 ↘ a finished statement. 2 ↗ a yes/no question (a fall is also possible, and sounds more like a firm check). 3 chairs ↗, cups ↗, microphone ↘: the fall tells listeners the list is complete. 4 “When the meeting ends” ↗ (not finished yet), “please stack your chair” ↘. 5 both ↘: a clear, finished closing.",
      "If you marked line 2 with a fall, that is not wrong. Questions with *wh-* words (*what, where, when*) usually fall, and yes/no questions can fall too. The patterns are tendencies, and speakers use them to add shades of meaning."
    ]},
    {h:"Monotone, uptalk and vocal fry", body:[
      "Three pitch habits often come up in feedback on speaking:",
      {list:[
        "A [[monotone]] is speech with very little pitch movement. Listeners find it hard to tell what is important. It often appears when people read aloud or are nervous.",
        "[[uptalk|Uptalk]] is a rise at the end of statements: “I work in the finance team ↗. We’re based in Leeds ↗.” It is common in several varieties of English, often to check that the listener is following. Some listeners hear it as unsure. In a short report or a final point, a fall usually sounds more certain.",
        "[[vocal-fry|Vocal fry]] is a low, creaky sound, often at the ends of phrases when the voice drops very low. Many people use it at times without noticing."
      ]},
      {ex:"In a 2014 study in the journal PLOS ONE, Rindy Anderson and colleagues played 800 American listeners pairs of recordings of the same speakers, one in a normal voice and one in vocal fry. Young women’s voices with fry were rated less competent, less trustworthy and less hirable. Men’s voices with fry were also rated lower, but the effect was stronger for women. Critics noted that the speakers produced the fry on purpose, which may not sound like natural speech.", label:"What one study found about vocal fry"},
      "Notice what this study measures: **listeners’ judgments**, not how well the speaker communicated. These judgments can be unfair. You can decide for yourself whether to change a habit like this; the lesson’s aim is that you choose, instead of the habit choosing for you."
    ]},
    {h:"One line, three meanings", body:[
      {h:"Your turn 2"},
      "Say the same short line in three ways, using only pitch to change the meaning.",
      {lab:"speak", task:"a1u3-l5-s1", t:"Your turn 2: one line, three meanings", prompt:"In one recording, say “The meeting’s at nine” three times: 1) as a simple, finished fact; 2) as a surprised question (“The meeting’s at nine?!”); 3) as the start of a longer sentence, before “…so let’s leave at eight.” Then say the whole long sentence. It takes about 20 seconds.", seconds:20, model:"The meeting’s at nine. The meeting’s at nine? The meeting’s at nine, so let’s leave at eight.", rubric:["Take 1 fell clearly at the end","Take 2 rose high on “nine”","Take 3 stayed up on “nine”, so it sounded unfinished","The long sentence ended with a fall on “eight”","My voice felt comfortable on the high and low notes"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1 “The meeting’s at nine ↘.” The voice steps down on “nine”. 2 “The meeting’s at NINE ↗?!” The voice jumps up on “nine” and keeps rising. 3 “The meeting’s at nine ↗… so let’s leave at eight ↘.” The voice stays level or rises a little on “nine”, then falls on “eight”.", label:"Model for Your turn 2"},
      "If your three takes sound the same, exaggerate. Use your hand to draw the pitch line in the air as you speak; many people find their voice follows the hand. Then bring it back to a natural size."
    ]},
    {h:"Hear your own range", body:[
      {h:"Your turn 3"},
      "Open your starting recording from lesson 1 with the link below and play it under “Your takes”. Don’t record a new take.",
      {lab:"speak", task:"a1u3-l1-s0", t:"Starting recording: the garden notice", prompt:"Read the garden notice (shown above the Record button) aloud as if you were speaking to about thirty people in a community hall. Read it once, without practicing first. It takes about 45 seconds to a minute.", seconds:60, text:"Good evening, everyone, and thank you for coming. My name is Sam, and I help run the Riverside Community Garden. This year, forty-two families grew food here. Some of them had never planted a seed before. One retired bus driver grew tomatoes so big that his neighbors asked for his secret. His answer? Patience, and a lot of water. Next month we want to open twelve new beds, but we need help. We need people to build fences, share tools and teach beginners. If you can give two hours on a Saturday, please write your name on the sheet by the door. Thank you.", rubric:["On playback, I could understand every word","My voice sounded big enough for a hall, not for a phone call","I didn’t run out of breath in the middle of a sentence","I paused at the ends of sentences and before the request","My voice rose and fell; it didn’t stay on one note","The numbers (forty-two, twelve, two hours) were easy to catch"]},
      "In your notes, answer three questions:",
      {ol:[
        "Did your voice fall at the end of finished sentences, or rise, or stay flat?",
        "Where was your highest note? Was it on an important word?",
        "Did you hear long stretches on one note (monotone), uptalk, or creaky endings (fry)?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1 Most sentences fell, but “we need help” went up, so it sounded like a question. 2 My highest note was on “tomatoes”, which isn’t the main point. The request (“two hours on a Saturday”) was flat. 3 The middle was quite flat, and “Thank you” at the end was creaky. Next time, I want a clear fall on “we need help” and more movement on the request.", label:"Model answer to Your turn 3"},
      "Good notes are specific: they name a word or a sentence instead of saying “my voice was flat”. Specific notes give you something to practice."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Trying to sound “authoritative” by forcing a very low pitch","Use your comfortable pitch, and fall clearly at the ends of finished points"],["Reading in a monotone","Speak the text as if explaining it to one person; mark key words"],["Rising at the end of every statement in a report","Use a fall to show a point is finished"],["Treating every rise or creak as a fault","Notice the habit, then decide when it matters for your goal"],["Copying another person’s voice","Widen your own range; you don’t need someone else’s pitch"]]}
    ]},
    {h:"Key words", body:[
      {terms:["vocal-pitch","habitual-pitch","pitch-range","monotone","uptalk","vocal-fry"]}
    ]}
   ],
   try:[
    {id:"a1u3-l5-x1", after:0, type:"mcq", q:"What is the difference between habitual pitch and pitch range?", options:[
      {t:"Habitual pitch is your usual level; range is how far you move up and down", ok:true, why:"One is your usual level, the other is the spread around it."},
      {t:"Habitual pitch describes men’s voices, and range describes women’s voices, which move more", why:"Everyone has both a usual level and a range."},
      {t:"They both mean how loud you are", why:"Loudness is volume. Pitch is how high or low the voice sounds."},
      {t:"Range is how fast you speak", why:"That is pace, the subject of lesson 6."}]},
    {id:"a1u3-l5-x2", after:0, type:"mcq", q:"Ana has a fairly low voice; Kenji has a fairly high one. Listeners find Kenji’s report boring. What is the most likely reason?", options:[
      {t:"High voices are harder to listen to", why:"High and low voices can both be easy to follow. Movement matters more than height."},
      {t:"His pitch hardly moves at all when he reads aloud", ok:true, why:"A monotone makes it hard to tell what is important, whatever the voice’s height."},
      {t:"He should lower his voice permanently", why:"Forcing a lower pitch can strain the voice and won’t fix a lack of movement."},
      {t:"Reports should be read without any expression", why:"Even reports need pitch movement to show key points and finished ideas."}]},
    {id:"a1u3-l5-x3", after:1, type:"match", q:"Match each line to the pitch pattern it most likely has.", pairs:[
      ["“We open at nine.”","Falls at the end","A finished statement usually falls."],
      ["“Are you open at nine?”","Often rises at the end","Yes/no questions often rise."],
      ["“If you arrive early, …”","Stays up: more is coming","An unfinished part signals that the sentence continues."],
      ["“tea, coffee and juice”","Rises on each item, falls on the last","The final fall shows the list is complete."]]},
    {id:"a1u3-l5-x4", after:4, type:"sort", q:"Which habit does each description show?", buckets:["Monotone","Uptalk","Vocal fry"], items:[
      {t:"A report read on almost one note from start to end", b:0, why:"Very little pitch movement is a monotone."},
      {t:"“My name is Ama ↗. I work in sales ↗.”", b:1, why:"Rises at the ends of statements are uptalk."},
      {t:"A low, creaky sound at the ends of phrases", b:2, why:"That creak is vocal fry."},
      {t:"Every sentence ends with a rise, as if checking", b:1, why:"Regular rises on statements are uptalk."},
      {t:"No pitch change between important and unimportant words", b:0, why:"That flatness is a monotone."},
      {t:"The voice drops so low it rattles on “Thank you”", b:2, why:"A very low, rattling sound is vocal fry."}]},
    {id:"a1u3-l5-x5", after:4, type:"mcq", q:"What did the 2014 PLOS ONE study by Anderson and colleagues measure?", options:[
      {t:"Whether vocal fry damages the vocal folds over time", why:"The study did not look at voice health. It measured listeners’ judgments."},
      {t:"How listeners rated voices with and without vocal fry", ok:true, why:"About 800 listeners rated pairs of recordings; young women’s fry voices were rated less favorably."},
      {t:"How often people use vocal fry in real meetings", why:"The study used recordings made for the experiment, not real meetings."},
      {t:"Whether vocal fry makes speech harder to understand", why:"It measured judgments like competence and hirability, not understanding."}]},
    {id:"a1u3-l5-x6", after:3, type:"mcq", q:"Mariam ends her team update: “So the launch is moving to May ↗.” Her manager asks: “Are you sure?” What is the most likely cause?", options:[
      {t:"Her voice was too low and quiet for the size of the meeting room", why:"The problem is the direction at the end, not the height of the voice."},
      {t:"The rise at the end made a statement sound like a question", ok:true, why:"A rise can sound like checking or uncertainty. A fall would show the point is finished and certain."},
      {t:"She spoke too loudly", why:"Volume doesn’t make a statement sound like a question."},
      {t:"She used the word “so”", why:"“So” is a normal way to begin a summary."}]},
    {id:"a1u3-l5-x7", after:9, type:"mcq", q:"Sione wants to sound more confident in meetings. Which plan fits the lesson?", options:[
      {t:"Push his voice as low as it will go", why:"Forcing a low pitch can strain the voice. Confidence comes more from clear falls and steady pace."},
      {t:"Use his own pitch, with clear falls on finished points", ok:true, why:"A clear fall shows a point is complete, which sounds certain."},
      {t:"Copy the deep, slow voice of a famous news presenter he admires", why:"Copying someone else’s pitch can tire the voice. Widen your own range instead."},
      {t:"Avoid any change in pitch, to sound serious", why:"That is a monotone, which makes key points harder to hear."}]}
   ],
   apply:{intro:"Listen for pitch in one real conversation and one recording this week. You can come back to this task later.",
    tasks:[
     {t:"Fall at the end of your point", how:[
       "In one real meeting, class or conversation, choose one moment to state a clear point.",
       "Say it with a clear fall at the end, then stop talking for a moment.",
       "Notice how people respond. Afterwards, answer the checklist."],
      write:"The moment… What I said… Did my voice fall at the end? (yes, not sure or no)… How did people respond?… One thing I noticed about pitch in someone else’s voice…"}],
    proof:"Marked pitch patterns, a recording of one line with three meanings, and notes on your own range from the starting recording."},
   read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.5 “Vocal Delivery”", note:"Includes a simple pitch exercise: choose words to lift before you read a paragraph aloud."}]
  },
  /* ===================== LESSON 6 · Pace ===================== */
  {id:"a1u3-l6", title:"Pace: how fast to speak", minutes:55,
   hook:{q:"Researchers counted words in thousands of recorded phone conversations in English. About how fast did people talk, on average?", options:["About 50–70 words per minute","About 90–110 words per minute","About 190–215 words per minute","About 380–420 words per minute"], answer:2,
     reveal:"**About 190 to 215 words per minute**, depending on the set of calls. That figure comes from a 2006 study by Jiahong Yuan, Mark Liberman and Christopher Cieri. Talks and presentations are usually slower: a communication textbook by Jeremy Rose gives 125–150 words per minute as a typical rate for speeches. This lesson shows how to measure your own pace and choose the right one for your listeners."},
   goals:[
     "Measure your speaking rate in words per minute",
     "Explain, with sources, why there is no single “correct” pace",
     "Estimate how long a script will take to say",
     "Slow down where listeners need time, and speed up where they don’t"
   ],
   learn:[
    {h:"Measuring pace", body:[
      {lead:"Pace is easy to measure: count the words, time the talk, divide."},
      "Your [[speaking-rate|speaking rate]] is usually measured in [[words-per-minute|words per minute]] (wpm):",
      {ex:"wpm = number of words ÷ number of minutes\n\nExample: the garden notice has 104 words. Ravi reads it in 45 seconds, which is 0.75 minutes.\n104 ÷ 0.75 = about 139 wpm.", label:"Worked example: from seconds to wpm", mono:true},
      "To turn seconds into minutes, divide by 60: 45 seconds ÷ 60 = 0.75 minutes. Or use this shortcut: wpm = words × 60 ÷ seconds. For Ravi, 104 × 60 ÷ 45 = about 139.",
      {tip:"The Speaking Lab can show your pace in words per minute after a take, if your browser can turn speech into text. If it can’t, use the time it shows and count the words yourself."}
    ]},
    {h:"What the research and the textbooks say", body:[
      "There is no single correct pace. Different sources measure different kinds of speech:",
      {table:[["Source","What it measured or advised"],["Yuan, Liberman and Cieri (2006)","Phone conversations in English: averages of about 190 to 215 wpm, depending on the set of calls"],["Rose, *Communication in Practice* (2025)","Speeches: “most people speak at an average rate of 125–150 words per minute”"],["Tucker, Barton and others, *Exploring Public Speaking*","New speakers usually speak too fast, often because of nerves"]]},
      "Conversation is faster than a talk because both people already share the context, and they can ask “What?” at any moment. An audience can’t interrupt, so a talk needs more time for each idea.",
      "The 2006 study also found differences between groups: older speakers were slower on average, men were very slightly faster than women (about 2%), and people speaking English as a second language were generally slower. These are averages. Your own pace is a habit you can adjust."
    ]},
    {h:"Work out the pace", body:[
      {h:"Your turn 1"},
      "In your notes, work out the pace in wpm for each take, rounded to the nearest whole number. Use wpm = words × 60 ÷ seconds.",
      {ol:[
        "Mei reads the 104-word garden notice in 52 seconds.",
        "Tomás reads the same notice in 36 seconds.",
        "Amara gives a 390-word talk in 3 minutes.",
        "Your own starting recording from lesson 1: 104 words in the number of seconds you wrote down. (If you didn’t write it down, the lab lists the length of each take: open the link in lesson 1.)"
      ]},
      "Then answer: which of the first three takes is likely to feel rushed to an audience in a hall? The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1 Mei: 104 × 60 ÷ 52 = 120 wpm.\n2 Tomás: 104 × 60 ÷ 36 = about 173 wpm.\n3 Amara: 390 ÷ 3 = 130 wpm.\n4 Your own: 104 × 60 ÷ your seconds. For example, 40 seconds gives 104 × 60 ÷ 40 = 156 wpm.", label:"Answer to Your turn 1", mono:true},
      "Tomás’s take is the most likely to feel rushed. At about 173 wpm he is faster than the 125–150 range that Rose gives for speeches, and the notice has numbers and a request that listeners need time to catch. Mei’s take is on the slow side but is often fine for a hall, especially with a group of mixed English levels. Compare your own number with these: many people find their first reading was faster than they thought. Keep the number: you will time the final reading in lesson 12 too."
    ]},
    {h:"Timing a script", body:[
      "You can use pace to plan. Rose suggests a simple estimate: divide the number of words by 150 to get the number of minutes.",
      {ex:"A 600-word welcome speech: 600 ÷ 150 = 4 minutes.\nYou have only 3 minutes, and you speak at about 130 wpm: 3 × 130 = 390 words. Cut the script to about 390 words.", label:"Worked example: does it fit?", mono:true},
      "Always test the estimate by reading the script aloud with a timer. Pauses, stories and audience laughter all add time.",
      {warn:"Don’t solve a time problem by speaking faster. Cut words instead. Listeners can’t slow you down, and rushed speech is the most common pace problem."}
    ]},
    {h:"Change pace for the listener", body:[
      {lead:"A good pace is not one speed. It changes with the content."},
      {table:[["Slow down for…","You can move faster for…"],["Numbers, dates, prices, phone numbers","A familiar example or story"],["Names and new terms","A quick summary of what people already know"],["The main point and the request","Light, informal parts"],["Listeners with different English levels","A group that shares your field and background"]]},
      "Rose advises slowing down for listeners who are not native speakers and for new topics. When you speak in English with people from many places, slowing down slightly and leaving space between ideas helps everyone, including other native speakers. The World Englishes unit “English as a shared language” covers this kind of adjustment, which researchers call {{we-accommodation-theory|accommodation}}.",
      {tip:"*Exploring Public Speaking* adds one more place to slow down: the opening. Listeners need a few sentences to get used to your voice."}
    ]},
    {h:"Two paces, one passage", body:[
      {h:"Your turn 2"},
      "Read the garden notice as **two separate recordings**, each under a minute. Take 1: as fast as you can while staying clear. Take 2: for a hall of thirty people with mixed English levels, slowing down for the numbers and the request. The lab page shows the notice above the Record button.",
      {lab:"speak", task:"a1u3-l6-s1", t:"Your turn 2: fast, then for the room", prompt:"Read the garden notice as two separate takes, each under a minute. Take 1: fast but clear. Take 2: for a hall of thirty people with mixed English levels. Slow down for “forty-two families”, “twelve new beds” and “two hours on a Saturday”.", seconds:60, text:"Good evening, everyone, and thank you for coming. My name is Sam, and I help run the Riverside Community Garden. This year, forty-two families grew food here. Some of them had never planted a seed before. One retired bus driver grew tomatoes so big that his neighbors asked for his secret. His answer? Patience, and a lot of water. Next month we want to open twelve new beds, but we need help. We need people to build fences, share tools and teach beginners. If you can give two hours on a Saturday, please write your name on the sheet by the door. Thank you.", compare:"a1u3-l1-s0", rubric:["Take 2 was clearly slower than take 1","In take 2, I slowed down for the three numbers","The request (“If you can give two hours…”) was the slowest part","Take 2 didn’t sound dragging: the story part moved along","I can say how many seconds each take took"]},
      "Under “Your takes”, the lab lists each take with its length (and the wpm, if your browser can turn speech into text). Under “Before and after”, your starting take from lesson 1 plays next to this one. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Take 1 took 35 seconds (about 178 wpm). It was clear in my own ears, but “forty-two families” and “twelve new beds” went past too fast. Take 2 took 50 seconds (about 125 wpm). The story about the tomatoes moved quickly, and the request was slow and clear. It felt slow while I was reading, but on playback it sounded calm and natural.", label:"Model: one learner’s notes on Your turn 2"},
      "Most people find that their “slow” take sounds normal on playback. What feels slow to the speaker often sounds just right to the listener."
    ]},
    {h:"Plan the slow parts", body:[
      {h:"Your turn 3"},
      "Copy this short announcement into your notes. Underline the parts where you will slow down, and write one reason for each.",
      {ex:"Good morning. This is a reminder that the building’s water will be off on Thursday, March the 14th, from 9 a.m. to 1 p.m., while plumbers replace the main pipe. Please fill a bottle the night before. If you have questions, call Ms. Okafor at extension 4417.", label:"Your turn 3: the water notice"},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Slow down for “water will be off”, because it is the main point. Slow down for the date (“Thursday, March the 14th”), the times (“from 9 a.m. to 1 p.m.”) and the action people must take (“fill a bottle the night before”). Slow down for the name “Ms. Okafor” and the number “extension 4417”. Say the number as “four-four-one-seven”, and think about repeating it. The opening and “while plumbers replace the main pipe” can move at a normal pace.", label:"Model answer to Your turn 3"},
      "Notice that almost all the slow parts are facts the listener must remember or act on."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Speeding up to fit the time","Cut words; keep the pace listeners need"],["Rushing the opening","Start at a calm, deliberate pace"],["Racing through numbers and names","Slow down, and repeat key numbers"],["Speaking slowly all the time","Vary the pace: slower for key facts, normal for familiar parts"],["Treating one number as the “correct” pace","Use the ranges as a guide; watch your listeners"]]}
    ]},
    {h:"Key words", body:[
      {terms:["speaking-rate","words-per-minute"]}
    ]}
   ],
   try:[
    {id:"a1u3-l6-x1", after:0, type:"number", q:"Kofi reads a 120-word notice in 48 seconds. What is his pace in words per minute?", answer:150, tol:1, unit:"wpm", why:"wpm = words × 60 ÷ seconds = 120 × 60 ÷ 48 = 150.", wrongs:[{v:2.5, tol:0.05, why:"That is 120 ÷ 48, words per second. Multiply by 60 to get words per minute."},{v:96, tol:1, why:"That is 120 × 48 ÷ 60. The seconds go under the line: 120 × 60 ÷ 48."}]},
    {id:"a1u3-l6-x2", after:1, type:"mcq", q:"Which statement about speaking rate matches the sources in this lesson?", options:[
      {t:"Every good speaker uses exactly 150 wpm", why:"No source gives one correct number. Rates differ by situation and person."},
      {t:"A large study found conversations faster than a textbook’s rate for speeches", ok:true, why:"Phone conversations averaged about 190–215 wpm; Rose gives 125–150 wpm for speeches."},
      {t:"Talks should always be faster than conversation", why:"Talks are usually slower, because listeners can’t interrupt to ask questions."},
      {t:"Second-language speakers were always faster than native speakers in every study of rate", why:"The 2006 study found they were generally slower on average."}]},
    {id:"a1u3-l6-x3", after:4, type:"number", q:"Using Rose’s estimate (words ÷ 150), how many minutes will a 750-word speech take?", answer:5, tol:0.05, unit:"minutes", why:"750 ÷ 150 = 5 minutes. Test it with a timer, because pauses add time.", wrongs:[{v:0.2, tol:0.01, why:"That is 150 ÷ 750. Divide the words by 150, not the other way round."}]},
    {id:"a1u3-l6-x4", after:4, type:"number", q:"You have 2 minutes for a toast, and you speak at about 140 wpm. About how many words should your script have?", answer:280, tol:5, unit:"words", why:"minutes × wpm = 2 × 140 = 280 words.", wrongs:[{v:70, tol:2, why:"That is 140 ÷ 2. Multiply the minutes by the words per minute."}]},
    {id:"a1u3-l6-x5", after:5, type:"sort", q:"In a talk, where should you slow down, and where can you move at a normal pace?", buckets:["Slow down","Normal pace is fine"], items:[
      {t:"“The deadline is Friday, June the 6th.”", b:0, why:"This is a date listeners must remember."},
      {t:"A short, familiar story about a delayed train", b:1, why:"Stories people can follow easily can move along."},
      {t:"The phone number people should call", b:0, why:"Numbers need time, and it helps to repeat them."},
      {t:"The name of a new software tool", b:0, why:"New names need time to be heard and remembered."},
      {t:"“As you all know, we moved offices last year.”", b:1, why:"Shared, familiar information can be quicker."},
      {t:"The one action you want the audience to take", b:0, why:"The main request deserves the slowest, clearest delivery."}]},
    {id:"a1u3-l6-x6", after:4, type:"mcq", q:"Your script takes 5 minutes, but you have 4. What does the lesson advise?", options:[
      {t:"Speak about 25% faster in every section of the talk", why:"Rushed speech is the most common pace problem. Listeners can’t slow you down."},
      {t:"Cut about a fifth of the words", ok:true, why:"Cut words, not pace. Keep the speed your listeners need."},
      {t:"Leave out all the pauses", why:"Pauses help listeners process ideas. Removing them makes the talk harder to follow."},
      {t:"Skip the ending", why:"The ending often carries the main point or request."}]},
    {id:"a1u3-l6-x7", after:5, type:"mcq", q:"Hana gives a talk in English to colleagues from six countries. Which advice fits the sources in this lesson?", options:[
      {t:"Speak at the speed of fast conversation, so that you sound fluent and natural to everyone", why:"Rose advises slowing down for listeners who are not native speakers and for new topics."},
      {t:"Slow down a little, leave space between ideas, and slow down most for key facts", ok:true, why:"This helps listeners with different English levels, and native speakers too."},
      {t:"Speak very slowly for the whole talk", why:"A pace that never changes can feel dragging; vary it with the content."},
      {t:"Avoid numbers completely", why:"Numbers are often essential. Say them slowly and repeat them."}]}
   ],
   apply:{intro:"Measure your pace in one real setting this week. You can come back to this task later.",
    tasks:[
     {t:"Time one real moment", how:[
       "Choose something you will say from a script or notes: a toast, an update, a voice message, a short talk.",
       "Count the words (or estimate them) and time your practice reading.",
       "Work out the wpm. Mark two places to slow down. Then do it for real.",
       "Afterwards, answer the checklist."],
      write:"The moment… Words… Seconds… My wpm (words × 60 ÷ seconds)… Where I slowed down… Did anyone ask me to repeat something? What?… One change for next time…"}],
    proof:"Three paces worked out, a fast and a room-ready reading of the garden notice, a marked water notice, and notes from one real moment."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery” (“Practice Your Speech for Time”) and Section 11.5 (“Rate”)", note:"Why new speakers rush, and how to practice with a timer."}]
  },
  /* ===================== LESSON 7 · The pause ===================== */
  {id:"a1u3-l7", title:"The pause, and what to do about “um”", minutes:55,
   hook:{q:"Psychologists Herbert Clark and Jean Fox Tree studied “uh” and “um” in recorded conversations. What did they conclude these sounds do?", options:["Nothing: they are just random noise","They show that the speaker is lying","They signal that a delay is coming","They are used only by nervous speakers"], answer:2,
     reveal:"**They signal a coming delay.** In their 2002 article, Clark and Fox Tree argued that speakers use “uh” to announce a minor delay and “um” to announce a major one. So fillers are not meaningless; in conversation they help manage turns. In a talk, though, too many of them distract listeners. This lesson shows how to use silent pauses instead, and why a pause is one of the strongest tools you have."},
   goals:[
     "Explain what pauses do for the listener and for the speaker",
     "Use three kinds of pause: between ideas, for emphasis, and for thinking",
     "Explain what fillers are, why everyone uses them, and when they become a problem",
     "Replace some fillers with silent pauses in a short spoken answer"
   ],
   learn:[
    {h:"What a pause does", body:[
      {lead:"In speech, silence is part of the message."},
      "A [[speech-pause|pause]] is a short silence while speaking. It is not a failure. Pauses do several jobs at once:",
      {list:[
        "**For the listener:** they give time to understand one idea before the next one arrives.",
        "**For the meaning:** they show where one idea ends and the next begins, like punctuation in writing.",
        "**For emphasis:** a pause before or after a key point makes people notice it.",
        "**For you:** they give you time to breathe (lesson 2) and to think of the next words."
      ]},
      "*Exploring Public Speaking* calls it a common misconception that pausing during a speech is bad. We pause all the time in normal conversation. The authors also warn about the opposite problem: pausing after every sentence, or for more than a few seconds, can make listeners uncomfortable."
    ]},
    {h:"Three kinds of pause", body:[
      {table:[["Kind","Where","Typical length"],["Between ideas","At periods, between sections, before a list","Short to medium"],["For emphasis","Just before or just after the key point","Medium to long"],["For thinking","When you need the next word or idea","As long as you need, if silent"]]},
      "An [[emphatic-pause|emphatic pause]] is the most powerful. Compare these two versions of the same line:",
      {ex:"Version A: “We tested the new design with forty users and thirty-eight of them preferred it so we’re going ahead.”\n\nVersion B: “We tested the new design with forty users. | And thirty-eight of them | preferred it. || So we’re going ahead.”", label:"Worked example: the same words, with and without pauses"},
      "In Version B, a short pause (|) separates the setup from the result, and a longer pause (||) lets “thirty-eight… preferred it” land before the decision. Nothing about the words changed."
    ]},
    {h:"Mark the pauses", body:[
      {h:"Your turn 1"},
      "Copy this opening of a talk into your notes. Mark short pauses with | and longer pauses with ||. Choose one place for an emphatic pause.",
      {ex:"Last year our clinic missed four hundred appointments. Four hundred people waited weeks for a visit, and then didn’t come. We asked them why. The most common answer was simple. They forgot. Today I want to show you the reminder system that cut missed appointments by half.", label:"Your turn 1: the clinic talk"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Last year | our clinic missed four hundred appointments. || Four hundred people | waited weeks for a visit, | and then didn’t come. || We asked them why. | The most common answer was simple. || They forgot. || Today I want to show you | the reminder system | that cut missed appointments by half.", label:"Model answer to Your turn 1"},
      "The emphatic pause in the model is before “They forgot.” The setup (“The most common answer was simple”) makes listeners wait, and the pause makes the answer hit harder. A pause after “by half” would also work, to let the result land before you continue."
    ]},
    {h:"Fillers: what they are", body:[
      "A [[filled-pause|filler]] is a sound or word that fills a pause: “um”, “uh”, “er”, and words like “like”, “you know”, “so”, “basically”. *Exploring Public Speaking* calls them vocalized pauses: we fill the gap with sound so it doesn’t look as if we have stopped.",
      {list:[
        "**Everyone uses them.** Fillers are a normal part of spontaneous speech in every language. Many Japanese speakers say “eto” and “ano”; many Spanish speakers say “este” or “eh”; English speakers say “um” and “uh”.",
        "**They have a job in conversation.** Clark and Fox Tree’s research suggests they tell the listener a delay is coming, which can help hold your turn.",
        "**They become a problem when they distract.** *Exploring Public Speaking* gives the example of a best man who said “like” 22 times in one wedding toast; one listener started counting. When listeners count, they stop listening."
      ]},
      {key:"The aim is fewer fillers, not zero. A silent pause does the same job as “um”, and sounds calmer."}
    ]},
    {h:"Spot the fillers", body:[
      {h:"Your turn 2"},
      "Read this transcript of Dmitri’s answer at a job interview. In your notes, count the fillers and rewrite the answer with silent pauses (|) instead.",
      {ex:"Um, so, basically, I worked at the hotel for, uh, three years, and, like, my main job was, um, handling bookings, and, you know, solving problems with guests. So, um, I think I’m good at, like, staying calm.", label:"Your turn 2: Dmitri’s answer"},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** There are 10 fillers: “um” (3), “so” (2), “like” (2), “uh” (1), “basically” (1) and “you know” (1). If you counted the second “so” as a real link word (“So, I think…”), 9 is also a fair count. The word “and” links ideas here, so it isn’t a filler.",
      {ex:"I worked at the hotel for three years. | My main job was handling bookings | and solving problems with guests. || I think I’m good at staying calm.", label:"Model rewrite of Dmitri’s answer"},
      "The rewrite is shorter and sounds more confident, but nothing important was lost. In a real interview, a few fillers would remain, and that is fine."
    ]},
    {h:"Replace “um” with a pause", body:[
      "*Exploring Public Speaking* suggests two steps for reducing fillers. First, find out which filler is yours, by recording yourself or asking a friend. Second, practice catching yourself each time you say it. Many speaking coaches add a third step: put a silent pause where the filler was. Speaking a little more slowly also helps, because you have more time to find the next word.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u3-l7-s1", t:"Your turn 3: answer with pauses, not “um”", prompt:"Answer this question for about one minute, without preparing much: “What is something you learned to do as an adult, and how did you learn it?” When you need time to think, close your mouth and pause silently instead of saying “um”.", seconds:60, rubric:["I paused silently at least three times instead of using a filler","I can name my most common filler from the playback","I closed my mouth at the ends of phrases, so most gaps stayed silent","My pauses lasted a second or two, not long, awkward gaps","I ended with a clear final sentence and a fall in pitch"]},
      "If the Speaking Lab shows a filler count, note it. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Something I learned as an adult | is swimming. || I was thirty-four, | and I was embarrassed, | so I took early-morning lessons | when the pool was empty. || The hardest part | wasn’t the water. | It was walking in | the first time. || The teacher made me practice breathing | before anything else, | for two whole weeks. || After two months | I could swim a full length. || Now I swim twice a week, | before work. || It taught me | that starting late | is still starting.", label:"Model answer to Your turn 3 (pauses marked; about one minute)"},
      "In the model, the speaker never says “um”. When she needs time, she pauses. On your recording, a pause that felt long while speaking probably sounds quite normal. Listen and judge by the recording, not by the feeling.",
      {tip:"Close your mouth at the end of a phrase. It is hard to say “um” with your lips closed, and the silence becomes a pause automatically."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Trying to remove every filler","Aim for fewer; a few are normal"],["Filling every silence with sound","Use silent pauses to think"],["Pausing after every sentence","Pause where the meaning needs it"],["Pausing for many seconds","Keep most pauses to a second or two"],["Rushing to avoid any silence","Slow down a little; it leaves room to think"]]}
    ]},
    {h:"Key words", body:[
      {terms:["speech-pause","emphatic-pause","filled-pause"]}
    ]}
   ],
   try:[
    {id:"a1u3-l7-x1", after:0, type:"mcq", q:"What does *Exploring Public Speaking* say about pausing during a speech?", options:[
      {t:"Pauses are a sign of poor preparation, so a well-prepared speaker should avoid them completely", why:"The authors call this a common misconception. We pause naturally in conversation too."},
      {t:"Pausing is normal and useful, but pausing too often or for many seconds causes problems", ok:true, why:"Pauses help listeners, but pausing after every sentence or for more than a few seconds can make listeners uncomfortable."},
      {t:"Every sentence should end with a five-second pause", why:"That would be too long and too often."},
      {t:"Only experienced speakers should pause", why:"Pauses help every speaker, and especially new ones, who tend to rush."}]},
    {id:"a1u3-l7-x2", after:1, type:"match", q:"Match each pause to its main job.", pairs:[
      ["A pause at a period","Shows one idea has ended","Like punctuation, it marks the boundary between ideas."],
      ["A pause just before “They forgot.”","Makes the key point stand out","An emphatic pause builds attention before the point."],
      ["A silent pause while finding a word","Gives the speaker time to think","It does the same job as “um”, without the sound."],
      ["A pause after a breath mark","Lets the speaker take in air","Breath and pauses go together (lesson 2)."]]},
    {id:"a1u3-l7-x3", after:4, type:"spot", q:"Tap each **filler** in this transcript.", ask:"filler", parts:[
      {t:"Um,", flag:true, why:"This is a classic filler before the answer starts."},
      " the ",
      {t:"report", flag:false, why:"This is a content word, part of the message."},
      " is ",
      {t:"like,", flag:true, why:"Here “like” fills a gap; it doesn’t compare anything."},
      " nearly done, and ",
      {t:"you know,", flag:true, why:"“You know” is used here as a filler."},
      " we’ll send it ",
      {t:"on Friday", flag:false, why:"This is key information, not a filler."},
      ". It ",
      {t:"looks like", flag:false, why:"Here “like” is part of “looks like”, a real comparison, so it is not a filler."},
      " a good result."]},
    {id:"a1u3-l7-x4", after:4, type:"mcq", q:"What did Clark and Fox Tree (2002) argue about “uh” and “um”?", options:[
      {t:"They are meaningless noises that tell the listener nothing and should always be removed", why:"They argued the opposite: these sounds tell the listener something."},
      {t:"Speakers use them to signal a coming delay, short for “uh” and longer for “um”", ok:true, why:"That was their main claim."},
      {t:"Only English speakers use them", why:"Fillers exist in every language; the sounds differ."},
      {t:"They show that the speaker is lying", why:"Their research doesn’t support this."}]},
    {id:"a1u3-l7-x5", after:6, type:"mcq", q:"Ama wants to sound more confident in interviews. What is the most realistic goal for fillers?", options:[
      {t:"Never say “um” again", why:"Zero fillers is unrealistic and can make speech stiff. Aim for fewer."},
      {t:"Replace some fillers with short, silent pauses", ok:true, why:"A silent pause does the same job and sounds calmer."},
      {t:"Speak faster so there is no time for fillers", why:"Speaking faster leaves less time to think, which usually adds fillers."},
      {t:"Memorize every answer word for word", why:"Memorized answers can sound unnatural, and forgetting a line can cause more fillers."}]},
    {id:"a1u3-l7-x6", after:7, type:"order", q:"Put the steps for reducing fillers in a sensible order.", items:[
      {t:"Record yourself speaking without a script", why:"First, collect evidence."},
      {t:"Find your most common filler on the playback", why:"Then identify your own filler."},
      {t:"Practice closing your mouth and pausing instead", why:"Then practice the replacement."},
      {t:"Record again and compare the two takes", why:"Finally, check the change."}]},
    {id:"a1u3-l7-x7", after:1, type:"mcq", q:"In “We tested it with forty users. | And thirty-eight of them | preferred it. || So we’re going ahead.”, what does the long pause (||) do?", options:[
      {t:"It shows the speaker forgot the next line and needed time to remember it", why:"It is planned. It gives the result time to land."},
      {t:"It lets the key result land before the decision", ok:true, why:"That is an emphatic pause: listeners take in the result before hearing what it means."},
      {t:"It is a filler", why:"A filler is a sound like “um”. This is silence."},
      {t:"It has no effect on listeners", why:"Pauses change what listeners notice and remember."}]}
   ],
   apply:{intro:"Find your filler in real speech this week, then practice one change. You can come back to this task later.",
    tasks:[
     {t:"Find your filler", how:[
       "Record yourself (with permission from anyone else in the recording) during a real call or conversation, or ask a friend to count your fillers for five minutes.",
       "Write down your most common filler and how often it appeared.",
       "In your next real conversation or meeting, practice one silent pause in place of that filler.",
       "Answer the checklist."],
      write:"My most common filler… How many in about five minutes… Where I used a silent pause instead… How it felt… How others seemed to react…"}],
    proof:"A marked clinic talk, a filler count and rewrite, a one-minute recorded answer with silent pauses, and notes on your own most common filler."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.5 “What to Do When Delivering Your Speech” (“Pauses” and “Vocalized pauses”)", note:"The two-step method for reducing vocalized pauses comes from here."}]
  },
  /* ===================== LESSON 8 · Emphasis ===================== */
  {id:"a1u3-l8", title:"Emphasis: making the important words stand out", minutes:50,
   hook:{q:"Read this aloud twice: “I didn’t say she took the money.” First stress “I”, then stress “money”. What changes?", options:["Nothing, because the words are the same","Only the volume of the sentence","The meaning of the sentence","Only how polite it sounds"], answer:2,
     reveal:"**The meaning changes.** Stress on “I” suggests that someone else said it. Stress on “money” suggests she took something else. The seven words can carry at least seven different meanings, depending on which one you stress. This lesson shows how to choose the word that carries your meaning, and how to make it stand out."},
   goals:[
     "Explain how emphasis changes meaning in English",
     "Use four tools for emphasis: pitch, length, loudness and a pause",
     "Choose one key word per phrase instead of stressing everything",
     "Mark and record a short update with planned emphasis"
   ],
   learn:[
    {h:"Emphasis carries meaning", body:[
      {lead:"In English, which word you stress is part of what you say."},
      "[[vocal-emphasis|Emphasis]] means making one word or phrase stand out from the words around it. In English, the strongest stress in a phrase usually falls on the most important new information. Stress used to point out a contrast is [[contrastive-stress|contrastive stress]].",
      {ex:"**I** didn’t say she took the money. (Someone else said it.)\nI **didn’t** say she took the money. (I deny saying it.)\nI didn’t **say** she took the money. (I suggested it, but didn’t say it.)\nI didn’t say **she** took the money. (Someone else took it.)\nI didn’t say she **took** the money. (She borrowed it, perhaps.)\nI didn’t say she took **the** money. (Not that particular money.)\nI didn’t say she took the **money**. (She took something else.)", label:"Worked example: one sentence, seven meanings"},
      "The How English Works unit covers sentence stress and the [[nucleus]] in detail ({{stress-timing-and-rhythm|Stress, rhythm and timing}}). This lesson uses those ideas for speaking to people."
    ]},
    {h:"Four tools for emphasis", body:[
      "Speakers make a word stand out in four main ways, usually several at once:",
      {table:[["Tool","What you do","Example"],["Pitch","Jump up or down on the word","“It costs TWELVE dollars, not twenty.”"],["Length","Stretch the stressed vowel","“It was a looong meeting.”"],["Loudness","Say the word a little more strongly","“Please do NOT open this door.”"],["Pause","Stop just before (or after) the word","“The winner is | Grace.”"]]},
      "Pitch and length often do more than loudness. A word said higher and longer stands out even in a soft voice. Shouting one word can sound angry.",
      {tip:"Emphasis also works in reverse. Saying the other words more lightly and quickly makes the key word stand out without any extra force."}
    ]},
    {h:"Choose the word", body:[
      {h:"Your turn 1"},
      "In each mini-dialogue, B corrects or answers A. In your notes, write the one word B should stress most.",
      {ol:[
        "A: “The meeting’s on Tuesday, right?” B: “No, it’s on Thursday.”",
        "A: “Did you book a table for six?” B: “I booked a table for eight.”",
        "A: “Is Lina giving the talk?” B: “No, I’m giving the talk.”",
        "A: “Do we need the report by Friday?” B: “We need it by Wednesday.”",
        "A: “So you liked the hotel?” B: “I liked the location. The hotel was noisy.”"
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** 1 **Thursday** (the correction). 2 **eight** (the new number). 3 **I’m** (the person changes). 4 **Wednesday** (the new day). 5 **location** in the first sentence, and **hotel** or **noisy** in the second: the contrast is between the location and the hotel itself.",
      "The pattern: stress the word that is **new** or that **contrasts** with what the other person said. Words both people already know (“the meeting”, “a table”, “the report”) stay light.",
      "A correction with “not” works the same way: in “at seven, not eight”, the two contrasting words (“seven”, “eight”) carry the stress, and “not” stays light. Stress “not” itself only when yes or no is the whole point: “Please do **not** open this door.”"
    ]},
    {h:"When everything is stressed, nothing is", body:[
      "Some speakers, especially when nervous or trying to sound energetic, stress almost every word. Others stress the last word of every sentence, whatever it is. Both habits hide the real key words.",
      {ex:"Over-stressed: “We REALLY NEED EVERYONE to SEND their REPORTS by FRIDAY because the AUDIT STARTS on MONDAY.”\n\nBetter: “We need everyone to send their reports by **Friday**, | because the audit starts on **Monday**.”", label:"Worked example: too much emphasis"},
      "A useful guide: **one main stress per phrase**. In a talk, mark one key word in each phrase or sentence before you practice. *Communication in Practice* suggests a similar exercise: choose a few words in each sentence that you will “hammer” before you read a paragraph aloud."
    ]},
    {h:"Seven meanings, out loud", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u3-l8-s1", t:"Your turn 2: one sentence, three meanings", prompt:"In one recording, say “I didn’t say she took the money” three times, stressing a different word each time: “I”, then “she”, then “money”. After each one, say what it means: “…someone else said it”, “…someone else took it”, “…she took something else.” It takes about 20 seconds.", seconds:20, model:"I didn’t say she took the money. Someone else said it.", rubric:["Each take stressed a different word","I used pitch and length, not only loudness","The other words were lighter and quicker","Each explanation matched the stressed word","No take sounded angry or shouted"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“**I** didn’t say she took the money… someone else said it.” The voice jumps up on “I” and the rest is lower and quicker.\n“I didn’t say **she** took the money… someone else took it.” A small pause before “she”, and “she” is higher and longer.\n“I didn’t say she took the **money**… she took something else.” The fall on “money” is long and clear.", label:"Model for Your turn 2"},
      "If your three takes sound alike, exaggerate the pitch jump and stretch the vowel. Then bring it back to a natural size."
    ]},
    {h:"Plan the stress in a real update", body:[
      {h:"Your turn 3"},
      "Copy this team update into your notes. Underline **one** key word or number in each sentence: the one you will stress.",
      {ex:"Good news first. Sales in the north region rose by eight percent this quarter. The south region was flat. The main reason is the new delivery service, which cut waiting times from five days to two. Next quarter, we want to bring that service to the south.", label:"Your turn 3: the sales update"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Good **news** first. Sales in the north region rose by **eight percent** this quarter. The south region was **flat**. The main reason is the new **delivery** service, which cut waiting times from **five** days to **two**. Next quarter, we want to bring that service to the **south**.", label:"Model answer to Your turn 3"},
      "The sentence about waiting times has two stresses (“five” and “two”) because it contrasts two numbers; that is fine. “North” and “south” are also a contrast. If you stress “north” in the second sentence, then “flat” or “south” in the third answers it. Your choices may differ; check that each stressed word is new, a contrast, or a number people must remember."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Stressing almost every word","Use one main stress per phrase"],["Always stressing the last word, whatever it is","Stress what is new or contrasts"],["Using only loudness","Use pitch, length and a pause too"],["Stressing small words like “the” and “to” by habit","Keep known and grammar words light, unless they carry a contrast"],["Reading a script without marks","Underline one key word per sentence before practicing"]]}
    ]},
    {h:"Key words", body:[
      {terms:["vocal-emphasis","contrastive-stress"]}
    ]}
   ],
   try:[
    {id:"a1u3-l8-x1", after:0, type:"match", q:"“I didn’t say she took the money.” Match each stressed word to the most likely meaning.", pairs:[
      ["Stress on “I”","Someone else said it.","Stress on “I” points to the speaker."],
      ["Stress on “she”","Someone else took it.","Stress on “she” points to the person."],
      ["Stress on “money”","She took something else.","Stress on “money” points to the thing."],
      ["Stress on “say”","I only suggested it.","Stress on “say” contrasts saying with hinting."]]},
    {id:"a1u3-l8-x2", after:1, type:"mcq", q:"Which tools can make a word stand out in speech?", options:[
      {t:"Pitch, length, loudness and a pause", ok:true, why:"These four tools work together. Pitch and length often matter more than loudness."},
      {t:"Loudness only", why:"Loudness is one tool, and using it alone can sound angry."},
      {t:"Speaking faster on the key word", why:"Key words usually get more time, not less."},
      {t:"Lowering the volume on every other sentence", why:"That changes volume over whole sentences; it doesn’t mark one word."}]},
    {id:"a1u3-l8-x3", after:3, type:"mcq", q:"A: “Is the workshop on the third floor?” B: “It’s on the fifth floor.” Which word should B stress?", options:[
      {t:"It’s", why:"“It’s” is known to both people."},
      {t:"fifth", ok:true, why:"“Fifth” is the new information that corrects “third”."},
      {t:"floor", why:"Both people already said “floor”; it isn’t new."},
      {t:"on", why:"It is a small grammar word that carries no contrast here."}]},
    {id:"a1u3-l8-x4", after:4, type:"spot", q:"Tap the words a speaker should stress in this line (new information or contrast). Leave the rest light.", ask:"stress", parts:[
      "The train leaves at ",
      {t:"seven", flag:true, why:"The time is the key new fact."},
      ", ",
      {t:"not", flag:false, why:"In “seven, not eight”, the two times carry the contrast, so “not” stays light. Stress “not” only when yes or no is the whole point."},
      " ",
      {t:"eight", flag:true, why:"The contrast with “seven” needs stress."},
      ", so ",
      {t:"please", flag:false, why:"It is a polite word, and it doesn’t carry the key information."},
      " be at the station by ",
      {t:"six-thirty", flag:true, why:"This is the time people must remember and act on."},
      "."]},
    {id:"a1u3-l8-x5", after:4, type:"mcq", q:"Priya stresses nearly every word in her presentation. What is the effect on listeners?", options:[
      {t:"They remember more, because everything sounds important", why:"When everything is stressed, nothing stands out, so key points get lost."},
      {t:"They can’t tell which words are really important", ok:true, why:"Emphasis works by contrast. Without light words, key words don’t stand out."},
      {t:"They think she is very calm", why:"Constant stress usually sounds tense or pushy, not calm."},
      {t:"There is no effect", why:"Stress patterns strongly affect what listeners notice."}]},
    {id:"a1u3-l8-x6", after:1, type:"mcq", q:"How can you make a key word stand out without speaking louder?", options:[
      {t:"Say the words around it more lightly and more quickly", ok:true, why:"Contrast works both ways: lighter surroundings make the key word stand out."},
      {t:"Whisper the key word", why:"Whispering makes it harder to hear, not easier."},
      {t:"Repeat every sentence twice", why:"Repetition can help with key facts, but it is not a way to mark one word."},
      {t:"Put the key word at the very start of every sentence", why:"Word order can help, but it isn’t emphasis in the voice."}]},
    {id:"a1u3-l8-x7", after:9, type:"sort", q:"Sort these habits.", buckets:["Helps emphasis","Hurts emphasis"], items:[
      {t:"One main stress per phrase", b:0, why:"A clear key word in each phrase guides listeners."},
      {t:"Stressing the last word of every sentence automatically", b:1, why:"The last word isn’t always the important one."},
      {t:"A short pause before a key result", b:0, why:"A pause builds attention."},
      {t:"Stressing “the” and “to” out of habit", b:1, why:"Grammar words usually stay light unless they carry a contrast."},
      {t:"Underlining key words in a script before practice", b:0, why:"Planning makes the stress deliberate."},
      {t:"Saying a key word much louder than the rest, every time", b:1, why:"Loudness alone can sound angry; use pitch and length too."}]}
   ],
   apply:{intro:"Use planned emphasis once this week. You can come back to this task later.",
    tasks:[
     {t:"Stress the one thing that matters", how:[
       "Choose a real message: an update, a correction, a reminder, a phone call where you give a time or a number.",
       "Before you speak, decide the one or two key words or numbers.",
       "Make them stand out with pitch, length or a short pause, and keep the other words light.",
       "Answer the checklist."],
      write:"The message… The key word(s)… The tool(s) I used (pitch, length, loudness, pause)… Did the listener repeat or act on the key information?… One thing to change…"}],
    proof:"Stress choices for five mini-dialogues, a recording of one sentence with three meanings, and a marked sales update."},
   read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.5 “Vocal Delivery”", note:"The “hammer” exercise for emphasis comes from here."}]
  },
  /* ===================== LESSON 9 · Vocal variety ===================== */
  {id:"a1u3-l9", title:"Vocal variety: putting it all together", minutes:55,
   hook:{q:"A speaker wants to sound more interesting. Which plan is most likely to work?", options:["Change pitch and speed at random, to keep people awake","Let the voice follow the meaning of the words","Speak loudly and with energy the whole time","Use a dramatic voice like a movie trailer"], answer:1,
     reveal:"**Let the voice follow the meaning.** Variety is not decoration. It works when changes in pitch, pace, volume and pauses match what the words are doing: a key point, a joke, a warning, a request. Random changes sound strange, and *Exploring Public Speaking* warns that too much pitch movement can sound like “singing” a speech. This lesson combines the tools from lessons 4 to 8."},
   goals:[
     "Explain vocal variety and the parts of prosody it combines",
     "Match changes in the voice to what the words are doing",
     "Write delivery cues on a script",
     "Tell a short story with planned variety, and check it on a recording"
   ],
   learn:[
    {h:"The five dials", body:[
      {lead:"Imagine your voice has five dials. Variety means turning them at the right moments."},
      "[[vocal-variety|Vocal variety]] is changing the voice during a talk so that it follows the meaning and keeps listeners with you. The parts of speech it uses (pitch, loudness, pace, pauses and stress) together are called [[prosody]]. Tone of voice is part of what Unit 1 called [[paralanguage]].",
      "*Communication in Practice* sums it up simply: monotony is lack of variation, so the solution is to increase the variation of your voice. The skill is choosing where."
    ]},
    {h:"When to turn each dial", body:[
      {table:[["Dial","Lesson","Turn it up for…","Turn it down for…"],["Volume","4","A call to action, excitement","A secret, a sad moment, a close aside"],["Pitch","5","Surprise, questions, energy","A serious point, a firm finish"],["Pace","6","A familiar story, light parts","Key facts, numbers, the main point"],["Pause","7","Before a key point","A light, familiar part that should keep moving"],["Emphasis","8","New and contrasting words","Known and grammar words"]]}
    ]},
    {h:"Variety follows the meaning", body:[
      {ex:"Ines tells her team about a hard week:\n\n(Normal pace, middle volume) “On Monday, the server went down.\n(Faster, lighter) We tried the usual fixes: restart, check the cables, call support.\n(Slower, lower) Nothing worked.\n(Pause) ||\n(Higher, warmer) Then Bao, who joined us three weeks ago, asked one question:\n(Slow, clear) ‘Has anyone checked the power supply?’\n(Pause, then a smile in the voice) || Nobody had.”", label:"Worked example: a story with variety"},
      "Each change matches what the words are doing. The quick list of failed fixes is lighter and faster because the details don’t matter much. “Nothing worked” is slower and lower because it is the low point. The pause before Bao’s question builds attention, and his question is slow so everyone hears it.",
      {tip:"A smile changes the shape of the mouth, and so the sound. In a small 1980 study by Vivien Tartter, listeners picked out speech said with a smile more often than chance. On the phone, a real smile can add warmth."}
    ]},
    {h:"Delivery cues", body:[
      "Speakers often write small notes on their scripts or note cards to remind them how to say something. These are [[delivery-cue|delivery cues]]. *Exploring Public Speaking* recommends them, for example to remind yourself to slow down.",
      {table:[["Cue","Meaning"],["SLOW or FAST","Change pace"],["| or ||","Short or long pause"],["Underline","Stress this word"],["↗ ↘","Rise or fall"],["UP or DOWN","More or less volume"],["SMILE","Warmth"],["LOOK UP","Look at the audience"]]},
      "Use only a few cues per page. Too many marks become hard to read while you speak."
    ]},
    {h:"Read the cues", body:[
      {h:"Your turn 1"},
      "Read this marked opening of a short talk. In your notes, explain in a few words what each cue tells the speaker to do, and why it fits the words.",
      {ex:"(SMILE) Good evening. | Ten years ago, (SLOW) this park was a parking lot. || (FAST) Cars, trash, broken glass. || (DOWN) Most of us walked the long way around. || (UP) Tonight, | it has a playground, | a garden | and a café ↘.", label:"Your turn 1: the park talk"},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** SMILE gives a warm, friendly start. SLOW on “this park was a parking lot” gives the surprising fact time. FAST on “Cars, trash, broken glass” moves quickly through a list of details that build a picture. DOWN on “Most of us walked the long way around” makes it a quieter, shared memory. UP on “Tonight…” brings energy for the good news. The pauses separate the list items, and the fall on “café” shows the list is complete.",
      "Notice the contrast: the past is slow and low, the present is bright and strong. The change in the voice tells the story of change."
    ]},
    {h:"Too little, too much", body:[
      "Variety can go wrong in two directions:",
      {list:[
        "**Too little:** a [[monotone]], with one speed and one volume. It is common when you read aloud, when you are nervous, or when you are bored by your own material.",
        "**Too much:** constant big changes, a “sing-song” voice, or a dramatic “announcer” voice. Listeners notice the voice instead of the message. *Exploring Public Speaking* says this happens sometimes with nerves."
      ]},
      {ex:"Rafael sounds flat when he reads. His colleague suggests: “Don’t read it to us. Tell it to me.” Rafael looks at one colleague and explains the report as if to a friend. His voice starts moving by itself. Speaking to one person is often the fastest cure for a monotone.", label:"Worked example: tell it to one person"},
      "Variety is not the same as accent. You can have rich, clear variety in any accent of English. The aim is clarity and interest, not a particular way of sounding."
    ]},
    {h:"Tell a short story", body:[
      {h:"Your turn 2"},
      "Plan a story of about one minute (roughly 100–130 words) about a small problem that was solved: at work, at home, while traveling. Mark three or four delivery cues on your notes first. Then record it.",
      {lab:"speak", task:"a1u3-l9-s1", t:"Your turn 2: a one-minute story with variety", prompt:"Tell a story of about one minute about a small problem that was solved. Plan three or four delivery cues first (SLOW, a pause, UP or DOWN, SMILE). Use a real story, or make one up.", seconds:60, rubric:["My pace changed at least once on purpose","I used at least one pause before an important moment","My volume or pitch changed between the problem and the solution","The voice followed the meaning; no changes felt random","The story ended with a clear fall in pitch"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"(Normal) Last winter, my grandmother’s heater broke on the coldest night of the year. (FAST) We called three repair companies. (FAST) All closed. (SLOW, DOWN) The house got colder and colder. She sat in her coat, with a blanket over her knees, and she was not happy. || (UP) Then my cousin remembered: the neighbor fixes heaters for a living. | (SMILE) Ten minutes later he was in the kitchen, in his slippers, with a toolbox. (FAST) He opened the panel, found a loose wire and tightened it. || (SLOW) The heater worked by midnight ↘, and my grandmother made him tea.", label:"Model answer to Your turn 2 (cues shown; about one minute)"},
      "Listen to your take for one thing first: did the voice change between the problem and the solution? That change is the heart of a good story."
    ]},
    {h:"Cue a toast", body:[
      {h:"Your turn 3"},
      "Copy this short thank-you into your notes and add four to six delivery cues.",
      {ex:"Before we finish, I want to thank one person. For six months, Sun-hee planned every detail of this conference. She found the venue, the speakers and the food. When the projector broke this morning, she fixed it in five minutes. Please raise your glasses to Sun-hee.", label:"Your turn 3: a thank-you"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"(SLOW) Before we finish, | I want to thank one person. || For six months, | Sun-hee planned every detail of this conference. | (FAST) She found the venue, the speakers and the food. || (SMILE) When the projector broke this morning, | she fixed it in five minutes. || (UP, SLOW) Please raise your glasses | to Sun-hee ↘.", label:"Model answer to Your turn 3"},
      "Your cues may differ. A good set slows down for the name and the request, moves quickly through the list, and adds warmth for the funny moment."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Changing the voice at random","Let each change match what the words do"],["A “performance” voice that isn’t yours","Use your own voice, with more range"],["Reading the script word for word","Tell it to one person; look up often"],["Covering the script with cues","Three to six cues per page are enough"],["Thinking variety means a different accent","Variety works in any accent; aim for clarity"]]}
    ]},
    {h:"Key words", body:[
      {terms:["vocal-variety","prosody","delivery-cue"]}
    ]}
   ],
   try:[
    {id:"a1u3-l9-x1", after:0, type:"mcq", q:"What is vocal variety?", options:[
      {t:"Changing pitch, pace, volume and pauses so the voice follows the meaning", ok:true, why:"Variety combines the tools from lessons 4 to 8 and matches them to the message."},
      {t:"Using a different accent for each audience, to match how the listeners themselves speak", why:"Accent and variety are separate. Variety works in any accent."},
      {t:"Changing the voice as often as possible", why:"Random or constant changes distract from the message."},
      {t:"Speaking as loudly as possible", why:"That is one fixed volume, which is the opposite of variety."}]},
    {id:"a1u3-l9-x2", after:2, type:"match", q:"In Ines’s story, match each part to the change that fits it.", pairs:[
      ["“We tried the usual fixes: restart, check the cables…”","Faster and lighter","The details matter less, so they move quickly."],
      ["“Nothing worked.”","Slower and lower","The low point of the story gets time and weight."],
      ["Just before Bao’s question","A pause","The pause builds attention for the key moment."],
      ["“Has anyone checked the power supply?”","Slow and clear","The key line must be heard by everyone."]]},
    {id:"a1u3-l9-x3", after:3, type:"match", q:"Match each delivery cue to its meaning.", pairs:[
      ["||","A long pause","Two bars mark a longer pause than one."],
      ["SLOW","Reduce your pace","A reminder to slow down, for example for key facts."],
      ["↘","Let the pitch fall","A fall shows a finished point."],
      ["Underline","Stress this word","An underline marks the key word."]]},
    {id:"a1u3-l9-x4", after:6, type:"mcq", q:"Rafael sounds flat when he reads a report aloud. Which advice is most likely to help first?", options:[
      {t:"Add a cue to every word", why:"Too many cues are hard to read and can make delivery mechanical."},
      {t:"Tell it to one person, as if explaining to a friend", ok:true, why:"Speaking to one person often brings back natural conversation variety."},
      {t:"Speak much louder", why:"More volume without movement is still a monotone."},
      {t:"Copy a radio announcer’s voice, with big changes in pitch on every line", why:"A borrowed “performance” voice can sound false and distract listeners."}]},
    {id:"a1u3-l9-x5", after:6, type:"sort", q:"Too little variety, or too much?", buckets:["Too little","Too much"], items:[
      {t:"Every sentence at the same speed and volume", b:0, why:"That is a monotone."},
      {t:"A “sing-song” voice that rises and falls on every phrase", b:1, why:"Constant big movement distracts from the meaning."},
      {t:"A dramatic movie-trailer voice for a budget update", b:1, why:"The style doesn’t fit the content; listeners notice the voice instead."},
      {t:"Reading a speech with eyes on the page and no pitch change", b:0, why:"Reading word for word often flattens the voice."},
      {t:"Shouting the key word in every sentence", b:1, why:"Too much force on every sentence becomes tiring and sounds angry."}]},
    {id:"a1u3-l9-x6", after:8, type:"mcq", q:"Which part of a story most needs a clear change in the voice?", options:[
      {t:"The moment the problem turns into the solution", ok:true, why:"The change between problem and solution is the heart of the story; the voice should mark it."},
      {t:"The first word", why:"The opening matters, but the turning point carries the story."},
      {t:"Every item in a list of details, said with equal weight", why:"Lists usually move quickly and lightly."},
      {t:"The speaker’s name", why:"Your name isn’t usually part of the story’s turning point."}]},
    {id:"a1u3-l9-x7", after:11, type:"mcq", q:"Kwame worries that he needs a “native” accent to sound interesting. What does the lesson say?", options:[
      {t:"Yes: changes in pitch and pace only sound natural in a native speaker’s accent", why:"Variety uses pitch, pace, volume and pauses, which work in any accent."},
      {t:"No: variety works in any accent; the aim is clarity and interest", ok:true, why:"Variety and accent are different things."},
      {t:"He should avoid stories", why:"Stories are a good place to practice variety."},
      {t:"He should speak in a monotone to avoid mistakes", why:"A monotone makes the message harder to follow, in any accent."}]}
   ],
   apply:{intro:"Use variety in one real story this week. You can come back to this task later.",
    tasks:[
     {t:"Tell one story with planned variety", how:[
       "Choose a short real story you might tell: at dinner, at a team meeting, to a child, in a class.",
       "Decide the turning point and one key line.",
       "When you tell it, slow down or pause before the turning point, and change your voice between the problem and the solution.",
       "Answer the checklist."],
      write:"The story… The turning point… What I changed in my voice… How listeners reacted (laughed, asked questions, looked bored)… One change next time…"}],
    proof:"An explanation of the park-talk cues, a one-minute recorded story, and a cued thank-you."},
   read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.5 “Vocal Delivery”", note:"Short exercises for pitch, emphasis and speed, and the idea that variety cures monotony."}]
  },
  /* ===================== LESSON 10 · Microphones, headsets and video calls ===================== */
  {id:"a1u3-l10", title:"Microphones, headsets and video calls", minutes:50,
   hook:{q:"You are handed a microphone at an event. What is the best way to test it?", options:["Tap it or blow into it to hear the sound","Say “testing, one, two” very quietly","Say a real line, then ask the back row","Skip the test and adjust it during the talk"], answer:2,
     reveal:"**Say a real sentence at your real volume, and ask a listener.** Tapping and blowing tell you only that the microphone is on. A test only helps if it sounds like your talk will. This lesson covers microphones at events, headsets and laptops on calls, and recording your voice on a phone."},
   goals:[
     "Explain what a microphone can and can’t do for your voice",
     "Use handheld, stand, clip-on and headset microphones at a steady distance",
     "Avoid pops, booms, echo and screeching feedback",
     "Set up your voice for a video call, and check it with a recording"
   ],
   learn:[
    {h:"What a microphone does", body:[
      {lead:"A microphone makes your voice louder. It doesn’t make it clearer."},
      "*Exploring Public Speaking* puts it simply: a microphone “only amplifies, it does not clarify”. If you mumble, the room hears louder mumbling. Everything from lessons 1 to 9 still matters: breath, clear words, pace, pauses and emphasis.",
      "A microphone does change two things:",
      {list:[
        "**You don’t need to project as much.** Speak with energy, but at a normal level. Shouting into a microphone sounds harsh and can distort.",
        "**Distance matters a lot.** Small changes in the distance between your mouth and the microphone make big changes in loudness. Keep the distance steady."
      ]},
      {tip:"The US NIDCD suggests using a microphone when appropriate, for example in classrooms or exhibition halls, to protect your voice. If you speak to groups often, asking for a microphone is a health choice, not a weakness."}
    ]},
    {h:"Four kinds of microphone", body:[
      {table:[["Kind","How to use it","Watch out for"],["Handheld","Hold it below the chin, pointing at your mouth; keep the distance steady as you turn","Letting it drift down to your chest while you gesture"],["Stand or lectern","Adjust it to mouth height before you start; stay at the same distance","Turning away to look at slides"],["[[lavalier-mic|Clip-on (lavalier)]]","Clip it to firm clothing in the middle of the chest","Rubbing it with clothes, hair or jewelry"],["[[headset-mic|Headset]]","Place it at the side of the mouth, not in front","Breathing straight into it"]]},
      "*Exploring Public Speaking* says clip-on microphones need very little adaptation: they move with you. With a handheld or stand microphone, ask the technician how close to be, and practice for a minute while someone listens from the back. This short test is a [[mic-check|mic check]]."
    ]},
    {h:"Pops, booms and squeals", body:[
      "Here are three common microphone problems, and why they happen:",
      {list:[
        "**Pops** (a [[plosive-pop|plosive pop]]): sounds like *p* and *b* send a small burst of air. If it hits the microphone directly, it makes a loud thump. To fix it, point the microphone at your mouth from slightly below or to the side, so the air passes it.",
        "**Boom:** many directional microphones make low sounds stronger as you get very close. This is the [[proximity-effect|proximity effect]]. The microphone maker Neumann explains that omnidirectional microphones don’t have it. To fix it, move back a little.",
        "**Squeal:** a high screech happens when the sound from a loudspeaker goes back into the microphone and around again. To fix it, don’t walk in front of the loudspeakers, and don’t point a microphone at them."
      ]},
      {ex:"Before: Babajide holds the microphone touching his lips. Every “p” in “people” and “project” thumps, and his voice booms. After: he holds it a little below his chin, pointing up at his mouth. The pops stop, and his voice sounds like his normal voice, just louder.", label:"Worked example: too close"}
    ]},
    {h:"Diagnose the problem", body:[
      {h:"Your turn 1"},
      "For each problem, write the most likely cause and one fix in your notes.",
      {ol:[
        "On a recorded video, every “p” and “b” makes a thump.",
        "At an event, the speaker’s voice gets quiet whenever she turns to look at her slides.",
        "A speaker walks across the stage and a loud screech fills the room.",
        "With a clip-on microphone, there is a rustling noise every time the speaker moves her arm.",
        "On a video call, the speaker sounds quiet and far away, with a lot of room echo."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** 1 Plosive pops: the air from *p* and *b* hits the microphone. Move it slightly below or to the side of the mouth, or use a foam cover. 2 A stand or lectern microphone: when she turns, the distance changes. Turn the body less, or use a clip-on. 3 Feedback: she walked near a loudspeaker. Stay behind the speakers. 4 The clip-on is rubbing on clothes. Clip it to a firm part of the clothing, away from scarves and jewelry. 5 The laptop microphone is far away in an echoing room. Use a headset or earbuds with a microphone, or move closer, and add soft things to the room."
    ]},
    {h:"Your voice on video calls", body:[
      {lead:"On a call, the microphone is part of your voice."},
      {ol:[
        "**Use a microphone close to your mouth** if you can: a headset, earbuds with a microphone, or a small desk microphone. A laptop microphone also picks up the room, the keyboard and the fan.",
        "**Use headphones.** Without them, the other people’s voices come out of your speakers and back into your microphone, which can cause echo for them.",
        "**Choose a soft room.** Bare walls and hard floors make echo. Curtains, a sofa, a bed or a bookshelf absorb sound.",
        "**Speak at a normal volume.** Don’t shout because the screen feels far away. Keep your energy up instead.",
        "**Leave a little extra time before you answer.** Calls often have a small delay, so people talk over each other. A short pause helps. Unit 2 covers {{listening-on-calls|listening on calls}}.",
        "**Check mute.** Before you speak, check that you are unmuted; when you stop, mute again in a noisy place."
      ]},
      {tip:"Before an important call, record ten seconds with the same setup and play it back. You will hear echo, fans and distance much more clearly than while you are talking."}
    ]},
    {h:"Two setups, one sentence", body:[
      {h:"Your turn 2"},
      "Record the same two sentences as **two separate takes** of about 10 seconds each, one per setup: record take 1, stop, change the setup, then record take 2. If you can, use a headset or earbuds for one take; if not, hold the phone at two distances. Under “Your takes” you can play them one after the other.",
      {lab:"speak", task:"a1u3-l10-s1", t:"Your turn 2: two setups", prompt:"Two separate takes, about 10 seconds each. Say: “Hi everyone, I’m sorry I’m a few minutes late. Let’s start with the budget, then the schedule.” Take 1: put the device on the table, about an arm’s length away. Take 2: use a headset or earbuds microphone, or hold the phone about a hand’s width from your mouth, slightly to the side.", seconds:15, model:"Hi everyone, I’m sorry I’m a few minutes late. Let’s start with the budget, then the schedule.", rubric:["I used the same sentences and the same energy in both takes","Take 2 had less room echo than take 1","Take 2 had no pops on “budget” and “schedule”","I didn’t shout in take 1 to make up for the distance","I can say which setup I will use for my next call"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Take 1 (laptop on the table, kitchen): my voice sounded thin and far away, and I could hear the fridge and an echo. Take 2 (earbuds microphone) sounded closer and warmer, with no echo, and the fridge almost disappeared. With the phone right in front of my mouth, “budget” popped, so slightly to the side works better.", label:"Model: one learner’s notes on Your turn 2"},
      "For most people, the closer microphone wins clearly. If you hear no difference, your room may already be quiet and soft, which is good news."
    ]},
    {h:"Plan your setup", body:[
      {h:"Your turn 3"},
      "Write a short checklist (five lines or fewer) for your voice before an important video call. Use your own setup: which device, which room, which microphone, what to check.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1 Put my earbuds in and the laptop on the charger. 2 Use the bedroom, with the door closed and the fan off. 3 Make a ten-second test recording and listen for echo or hum. 4 Keep water nearby. 5 Unmute, breathe and start slowly.", label:"Model answer to Your turn 3: Lena’s checklist"},
      "A useful checklist is short and specific to your setup. Keep it next to your screen."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Tapping or blowing into the microphone to test it","Say a real sentence at your real volume and ask a listener"],["Shouting into a microphone","Use a normal volume with full energy"],["Letting a handheld microphone drift down","Keep it at a steady distance as you move"],["Using laptop speakers and microphone on a call","Use headphones, ideally with a close microphone"],["Speaking straight into a microphone at the lips","Hold it slightly below or to the side, to avoid pops"]]}
    ]},
    {h:"Key words", body:[
      {terms:["mic-check","lavalier-mic","headset-mic","plosive-pop","proximity-effect"]}
    ]}
   ],
   try:[
    {id:"a1u3-l10-x1", after:0, type:"mcq", q:"What does “a microphone only amplifies, it does not clarify” mean for a speaker?", options:[
      {t:"You can mumble, because the microphone will fix it", why:"The opposite: the microphone makes mumbling louder, not clearer."},
      {t:"Clear speech still matters; the microphone only makes it louder", ok:true, why:"Breath, clear words, pace and pauses still decide whether people understand."},
      {t:"You should shout, so that the microphone picks up every word from a distance", why:"Shouting into a microphone sounds harsh and can distort."},
      {t:"Microphones don’t help at all", why:"They help a lot with loudness, and they protect your voice."}]},
    {id:"a1u3-l10-x2", after:1, type:"match", q:"Match each microphone to good advice for it.", pairs:[
      ["Handheld","Keep it at a steady distance as you turn and gesture","A drifting handheld is the most common problem."],
      ["Stand or lectern","Set it at mouth height and don’t turn away from it","Turning away changes the distance and the loudness."],
      ["Clip-on (lavalier)","Clip it mid-chest, away from scarves and jewelry","It moves with you, but rubbing makes noise."],
      ["Headset","Place it at the side of the mouth","Directly in front, it catches breath and pops."]]},
    {id:"a1u3-l10-x3", after:2, type:"mcq", q:"Babajide’s voice booms and every “p” thumps. What should he do first?", options:[
      {t:"Speak more loudly", why:"Louder speech makes pops and booms worse."},
      {t:"Hold it a little farther away, slightly below his mouth", ok:true, why:"Distance reduces the proximity effect, and an angle keeps the air from p and b off the microphone."},
      {t:"Avoid all words with “p” and “b” in them, choosing other words instead", why:"That isn’t possible or necessary. Move the microphone instead."},
      {t:"Cover the microphone with his hand", why:"Covering it muffles the sound and can cause feedback."}]},
    {id:"a1u3-l10-x4", after:2, type:"mcq", q:"What is the proximity effect?", options:[
      {t:"Directional mics make low sounds stronger when the mouth is very close", ok:true, why:"Neumann describes it as an increase in low frequencies close to the source; omnidirectional microphones don’t have it."},
      {t:"People raise their voices in noise", why:"That is the Lombard effect, from lesson 4."},
      {t:"A high screech that happens when a microphone picks up sound from a loudspeaker", why:"That is feedback."},
      {t:"A thump on “p” and “b”", why:"That is a plosive pop."}]},
    {id:"a1u3-l10-x5", after:5, type:"sort", q:"For a video call, which choices help your voice and which cause problems?", buckets:["Helps","Causes problems"], items:[
      {t:"Earbuds or a headset with a microphone", b:0, why:"The microphone is close to your mouth, and there is no echo from speakers."},
      {t:"Laptop speakers turned up high", b:1, why:"The sound goes back into your microphone and can cause echo for others."},
      {t:"A room with curtains and a sofa", b:0, why:"Soft things absorb echo."},
      {t:"An empty room with bare walls", b:1, why:"Hard surfaces make echo."},
      {t:"A ten-second test recording before the call", b:0, why:"You hear problems you can’t notice while talking."},
      {t:"Shouting because the screen feels far away", b:1, why:"The microphone does the work. Use normal volume with energy."}]},
    {id:"a1u3-l10-x6", after:5, type:"mcq", q:"On calls, Wei and his colleagues keep talking at the same moment. What does the lesson suggest?", options:[
      {t:"Talk faster and louder, so that you finish your point before anyone else starts", why:"That increases overlaps and makes speech harder to follow."},
      {t:"Leave a little extra time before answering, because of delay", ok:true, why:"A short pause helps turns work despite the delay."},
      {t:"Turn off the video", why:"Video doesn’t cause the delay in turn-taking."},
      {t:"Raise your volume", why:"Louder voices don’t fix overlapping turns."}]},
    {id:"a1u3-l10-x7", after:10, type:"order", q:"Put these microphone checks before a talk in a sensible order.", items:[
      {t:"Ask the technician what kind of microphone it is and how close to be", why:"First, find out what you are using."},
      {t:"Adjust the stand or clip to the right place", why:"Then set it up for your height and clothes."},
      {t:"Say a real sentence at your talk volume", why:"Then test it the way you will use it."},
      {t:"Ask someone at the back whether it is clear", why:"Finally, check with a real listener."}]}
   ],
   apply:{intro:"Improve your voice setup for one real call or event this week. You can come back to this task later.",
    tasks:[
     {t:"Test your real setup", how:[
       "Before your next call, video, voice message or event with a microphone, use your checklist from Your turn 3.",
       "Make a ten-second test recording, or do a real-sentence check with a listener.",
       "Fix one thing you hear (distance, echo, a fan, pops).",
       "Answer the checklist."],
      write:"The situation… My setup… What the test showed… What I changed… Did anyone comment on how I sounded?…"}],
    proof:"Diagnoses of five microphone problems, a two-setup recording, and a personal pre-call checklist."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.3 “Preparing For Your Delivery” (“Using a Microphone”), and Appendix C “Public Speaking Online”", note:"Practical advice on clip-on, handheld and lectern microphones, and on speaking online."}]
  },
  /* ===================== LESSON 11 · Looking after your voice ===================== */
  {id:"a1u3-l11", title:"Looking after your voice", minutes:50,
   hook:{q:"Your voice is hoarse after a long day of talking. Which of these is a common idea that health guidance does **not** support?", options:["Drinking plenty of water through the day","Resting your voice with short quiet breaks","Whispering all evening to “save” it","Avoiding smoke, including other people’s"], answer:2,
     reveal:"**Whispering all evening.** The US National Institute on Deafness and Other Communication Disorders (NIDCD) lists whispering, along with screaming, as one of the extremes of the vocal range to avoid. Water, rest and avoiding smoke are all on its list of tips. This lesson covers everyday habits that help a voice that works hard, and the warning signs that mean you should see a doctor."},
   goals:[
     "Describe everyday habits that help or strain the voice, with sources",
     "Plan your voice use for a heavy day",
     "Know the warning signs that mean you should see a doctor",
     "Explain who can help: an ear, nose and throat doctor and a speech-language pathologist"
   ],
   learn:[
    {h:"A voice that works hard", body:[
      {lead:"The vocal folds vibrate more than a hundred times a second while you talk. On a long day of talking, that adds up."},
      "[[vocal-load|Vocal load]] means how much and how hard you use your voice: how many hours you talk, how loud, and in how much noise. Teachers, call center staff, fitness instructors, tour guides and parents of small children can all have a heavy vocal load.",
      "Good habits for the voice are often called [[vocal-hygiene|vocal hygiene]]. They are simple, and most of them are about giving the vocal folds what they need: moisture, rest and no extra strain.",
      {warn:"This lesson gives general information from health sources. It is not medical advice. If you have a voice problem, or any of the warning signs later in this lesson, see a doctor or a speech-language pathologist."}
    ]},
    {h:"Habits that help", body:[
      "These tips come from the NIDCD’s page “Taking care of your voice”:",
      {list:[
        "**Drink plenty of water**, especially when exercising. The NIDCD also suggests a humidifier at home, with about 30% humidity.",
        "**Don’t smoke, and avoid secondhand smoke.** Smoke irritates the vocal folds.",
        "**Rest.** Physical tiredness affects the voice. Rest your voice when you are sick.",
        "**Take [[vocal-nap|vocal naps]]**: short periods of quiet during a day of heavy talking.",
        "**Use a microphone** when appropriate, for example in a classroom.",
        "**Don’t strain over noise**: in a loud restaurant, at a game or on the street, move closer or wait.",
        "**Avoid the extremes**: screaming and whispering.",
        "**Don’t cradle the phone** between your ear and shoulder (lesson 3)."
      ]},
      {ex:"A warm drink can feel good on a sore throat, but it doesn’t touch the vocal folds. When you swallow, the vocal folds close and the drink goes down the food pipe. Water helps because your whole body, including the folds, needs it, not because it washes over them.", label:"Worked example: where does the tea go?"}
    ]},
    {h:"Sort the habits", body:[
      {h:"Your turn 1"},
      "Read Daniela’s day. In your notes, list the habits that help her voice and the ones that strain it. Suggest one change for each strain.",
      {ex:"Daniela teaches four classes in a row with no microphone. Between classes she talks with students in a noisy hallway. At lunch she drinks two coffees and no water. After school she cheers loudly at her son’s soccer game. In the evening her voice is rough, so she whispers to her family. She sleeps seven hours and doesn’t smoke.", label:"Your turn 1: Daniela’s day"},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** Two habits help: seven hours of sleep and not smoking. Five habits strain her voice. She teaches four classes without a microphone, so she could ask for one, or plan quiet activities between the talking parts. She talks in a noisy hallway, so she could move to a quieter spot or keep it short. She drinks no water at lunch, so she could add water through the day. She cheers loudly, so she could clap or use a noisemaker instead. She whispers in the evening, so she could rest quietly or speak softly in a normal voice, because the NIDCD lists whispering as an extreme to avoid.",
      "Daniela doesn’t need to change everything. Two or three changes on her heaviest days would already reduce her vocal load."
    ]},
    {h:"Warning signs: when to see a doctor", body:[
      {lead:"Most hoarseness goes away with rest. Some doesn’t, and then it needs a doctor."},
      "[[hoarseness|Hoarseness]] is a rough, breathy, strained or weak voice. According to the NIDCD, you should see a doctor if your voice has been hoarse for **more than three weeks**, especially if you haven’t had a cold or the flu. See a doctor sooner if you have any of these:",
      {list:[
        "coughing up blood",
        "trouble swallowing",
        "a lump in your neck",
        "pain when speaking or swallowing",
        "trouble breathing",
        "losing your voice completely for more than a few days"
      ]},
      "The NIDCD also lists questions that can point to a voice problem, such as: Has your voice become hoarse or raspy? Do you find yourself repeatedly clearing your throat?",
      {key:"If you are hoarse for more than three weeks, or you have any of the signs above, see a doctor. Don’t wait for it to go away by itself."}
    ]},
    {h:"Who can help", body:[
      {list:[
        "An [[otolaryngologist]] is a doctor who specializes in the ear, nose and throat (often called an ENT). The NIDCD explains that they often look at the vocal folds with an endoscope, a thin, flexible, lighted tube.",
        "A [[speech-language-pathologist|speech-language pathologist]] (SLP; in some countries called a speech therapist or speech and language therapist) can give voice therapy: exercises and changes in how you use your voice. According to the NIDCD, a doctor may suggest an SLP for people who use their voices for a living and are often hoarse."
      ]},
      "If you want to change your voice for any reason (pitch, loudness, a voice that tires quickly), an SLP is the right professional to ask. They can also help people whose voice doesn’t match how they want to be heard, for example after an illness or during a gender transition."
    ]},
    {h:"A gentle warm-up", body:[
      "Before a long day of talking, many voice teachers and speech-language pathologists use gentle warm-ups. Here is a short one. Keep everything easy and quiet; stop if anything hurts.",
      {ol:[
        "**Hum** on a comfortable note for a few seconds, feeling a light buzz on the lips.",
        "**Lip trills:** blow air through loose, closed lips so they flutter (like a child imitating a car), and add an easy voice.",
        "**Slides:** hum or trill from a low note to a high note and back, like a siren, without pushing at the top.",
        "**Speak:** count from one to ten in a relaxed speaking voice."
      ]},
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u3-l11-s1", textLabel:"Steps", t:"Your turn 2: a gentle warm-up", prompt:"In one recording of about 30 seconds: hum for about five seconds, do two lip trills (or hums) sliding from low to high and back, then count from one to ten in your easy speaking voice. Keep it quiet and comfortable.", seconds:30, text:"1. Hum on an easy, middle note for about five seconds.\n2. Do two lip trills (“brrrr”), or two hums, sliding from a low note to a high note and back, like a quiet siren. Don’t push at the top.\n3. Count from one to ten in your easy speaking voice.\n\nKeep it quiet and comfortable. Stop if anything hurts.", rubric:["I did each step: hum, slides, counting","Nothing felt tight or painful","The slides were smooth, without pushing at the top","My counting voice sounded easy and steady","The whole warm-up was quiet, not loud"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hum “mmmmm” on an easy, middle note. Then slide on “brrrrr” from low to high and back down, twice, like a quiet siren. Then count “one, two, three…” at a normal, relaxed volume.", label:"Model for Your turn 2"},
      "If lip trills are hard, hum the slides instead. These exercises are a warm-up, not treatment. If your voice hurts or is hoarse, rest it, and see a doctor if the warning signs apply."
    ]},
    {h:"Plan a heavy day", body:[
      {h:"Your turn 3"},
      "Think of your heaviest day for talking (or imagine one: a training day, a family event, a day of calls). In your notes, write a short plan with three parts: **before** (warm-up, water), **during** (vocal naps, a microphone, avoiding noise), and **after** (rest, quiet time). Then write the warning signs you would watch for afterward.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"My heaviest day is Thursday, with six hours of phone calls.\nBefore: I do a two-minute warm-up and put a full water bottle on the desk.\nDuring: I use a headset, not the laptop speaker. I take ten quiet minutes every two hours, and I don’t talk over the office radio.\nAfter: I don’t sing in the car, and I have a quiet evening.\nWatch for: hoarseness lasting more than three weeks, pain when speaking or swallowing, or losing my voice for more than a few days. If any of these happen, see a doctor.", label:"Model answer to Your turn 3: Aiko’s plan"},
      "Your plan should fit your real life. One or two changes you will actually make are better than ten you won’t."
    ]},
    {h:"Common mistakes and myths", body:[
      {table:[["Belief","Closer to the truth"],["“Whispering saves the voice.”","The NIDCD lists whispering with screaming as extremes to avoid; rest quietly instead"],["“Tea with honey coats the vocal folds.”","Drinks go down the food pipe; the folds close when you swallow. Water helps the whole body"],["“Hoarseness always goes away by itself.”","Most does, but hoarseness for more than three weeks needs a doctor"],["“Clearing my throat helps.”","Repeated throat clearing is on the NIDCD’s list of possible signs of a voice problem"],["“Voice care is only for singers.”","Anyone with a heavy vocal load benefits"]]}
    ]},
    {h:"Key words", body:[
      {terms:["vocal-load","vocal-hygiene","vocal-nap","hoarseness","otolaryngologist","speech-language-pathologist"]}
    ]}
   ],
   try:[
    {id:"a1u3-l11-x1", after:1, type:"sort", q:"According to the NIDCD tips in this lesson, which habits help the voice, and which strain it?", buckets:["Helps","Strains"], items:[
      {t:"Drinking plenty of water", b:0, why:"The NIDCD advises drinking plenty of water."},
      {t:"Whispering to “save” the voice", b:1, why:"The NIDCD lists whispering, with screaming, as extremes to avoid."},
      {t:"Short periods of quiet during a heavy day", b:0, why:"Vocal naps give the voice a rest."},
      {t:"Shouting over loud music at a party", b:1, why:"The NIDCD advises not straining your voice over noise."},
      {t:"Using a microphone in a large classroom", b:0, why:"The NIDCD suggests a microphone when appropriate."},
      {t:"Smoking", b:1, why:"Smoke irritates the vocal folds."}]},
    {id:"a1u3-l11-x2", after:1, type:"mcq", q:"Why doesn’t a warm drink coat the vocal folds?", options:[
      {t:"Because the drink is too hot", why:"Temperature isn’t the reason. The drink never reaches the folds."},
      {t:"The folds close when you swallow; the drink goes down the food pipe", ok:true, why:"Swallowed liquid goes to the stomach, not over the vocal folds."},
      {t:"Because the vocal folds are in the nose", why:"The vocal folds are in the larynx, in the throat."},
      {t:"It does coat them, and the protective layer lasts for about an hour after drinking", why:"Drinks don’t pass over the vocal folds."}]},
    {id:"a1u3-l11-x3", after:4, type:"mcq", q:"Jun has been hoarse for four weeks. He hasn’t had a cold. What does NIDCD guidance say?", options:[
      {t:"Wait another month; it will go away", why:"The NIDCD advises seeing a doctor after more than three weeks, especially without a cold or flu."},
      {t:"See a doctor", ok:true, why:"Hoarseness lasting more than three weeks, especially without a cold or flu, is a reason to see a doctor."},
      {t:"Whisper until it stops", why:"Whispering is one of the extremes to avoid, and it doesn’t replace seeing a doctor."},
      {t:"Do more warm-ups", why:"Warm-ups are not treatment. After three weeks of hoarseness, see a doctor."}]},
    {id:"a1u3-l11-x4", after:4, type:"sort", q:"Which of these mean “see a doctor sooner”, according to the NIDCD, and which are everyday tiredness that rest usually fixes?", buckets:["See a doctor","Usually rest"], items:[
      {t:"Coughing up blood", b:0, why:"It is a warning sign on the NIDCD list."},
      {t:"A slightly tired voice after a long meeting", b:1, why:"Rest and water usually help. Watch it if it lasts."},
      {t:"A lump in the neck", b:0, why:"It is a warning sign on the NIDCD list."},
      {t:"Pain when swallowing", b:0, why:"It is a warning sign on the NIDCD list."},
      {t:"Complete loss of voice for more than a few days", b:0, why:"It is a warning sign on the NIDCD list."},
      {t:"Feeling quieter than usual after cheering at a game, gone the next day", b:1, why:"This is short-term tiredness that goes away quickly."}]},
    {id:"a1u3-l11-x5", after:5, type:"match", q:"Match each professional to what they do.", pairs:[
      ["Otolaryngologist (ENT)","A doctor who examines the throat, often with an endoscope","They diagnose problems with the ear, nose and throat, including the vocal folds."],
      ["Speech-language pathologist","Gives voice therapy: exercises and changes in voice use","They help people use their voice in healthier ways."],
      ["Voice teacher","Trains breath, range and expression for speaking or singing","A voice teacher is useful for skills, but is not a medical professional."]]},
    {id:"a1u3-l11-x6", after:6, type:"mcq", q:"During a lip-trill warm-up, Grace feels a sharp pain in her throat. What should she do?", options:[
      {t:"Push through it, because warm-ups always hurt a little at first and then get easier", why:"Warm-ups should be easy and comfortable. Pain is a signal to stop."},
      {t:"Stop, rest her voice, and see a doctor if pain when speaking continues", ok:true, why:"Pain when speaking is on the NIDCD’s list of reasons to see a doctor."},
      {t:"Do the warm-up louder", why:"More effort can make it worse."},
      {t:"Switch to whispering", why:"Whispering is one of the extremes the NIDCD advises avoiding."}]},
    {id:"a1u3-l11-x7", after:10, type:"mcq", q:"Which statement about throat clearing matches the NIDCD?", options:[
      {t:"Clearing the throat often is healthy and cleans the vocal folds", why:"The NIDCD lists repeated throat clearing as a possible sign of a voice problem."},
      {t:"Frequent throat clearing can signal a voice problem", ok:true, why:"It is one of the questions on the NIDCD’s list."},
      {t:"Only singers clear their throats", why:"Anyone can have this habit."},
      {t:"Throat clearing is a type of warm-up", why:"It isn’t a warm-up. A gentle hum is a better start."}]}
   ],
   apply:{intro:"Try your heavy-day plan once. You can come back to this task at any time. If you notice any warning sign, see a doctor rather than waiting for the lesson.",
    tasks:[
     {t:"One heavy day, with a plan", how:[
       "Use your plan from Your turn 3 on one real day with a lot of talking.",
       "Do the warm-up, keep water nearby, take vocal naps.",
       "In the evening, notice how your voice feels.",
       "Answer the checklist."],
      write:"The day… What I did before… during… after… How my voice felt in the evening (normal, tired or hoarse)… Any warning signs? (If yes, see a doctor.)… One habit I’ll keep…"}],
    proof:"A list of Daniela’s helpful and straining habits, a recorded warm-up, and a heavy-day plan with the warning signs."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.6 “Expert Advice on the Voice from an Acting Instructor”", note:"An acting teacher’s full-body warm-up, and why breath support protects the voice."}]
  },
  /* ===================== LESSON 12 · Practice: one passage three ways ===================== */
  {id:"a1u3-l12", title:"Practice: one passage, three ways", minutes:60,
   hook:{q:"You will read the garden notice from lesson 1 to a hall, on a video call, and as a voice message. What should change most between the three?", options:["The words","Volume, pace and the microphone","Your accent","Nothing: a good reading works everywhere"], answer:1,
     reveal:"**Volume, pace and the microphone.** The words stay the same. Your accent stays yours. What changes is how you use the voice for the room, the channel and the listeners. This last lesson puts the whole unit together, then repeats your starting recording so you can hear what changed."},
   goals:[
     "Mark a script with breath points, pauses, stress and delivery cues",
     "Adapt one passage to three settings: a hall, a video call and a voice message",
     "Record the starting task again and compare the two takes",
     "Choose two voice habits to keep practicing"
   ],
   learn:[
    {h:"Your voice toolkit", body:[
      {lead:"Eleven lessons, one question each."},
      {table:[["Lesson","Ask yourself"],["1 How the voice works","Which part needs attention: power, source, filter or articulators?"],["2 Breathing","Do I breathe at the breaks, before I run out?"],["3 Posture and tension","Am I balanced, with a loose jaw and low shoulders?"],["4 Volume","Can the back row hear the last word of each sentence?"],["5 Pitch","Do finished points fall? Does my voice move?"],["6 Pace","Do I slow down for numbers, names and the main point?"],["7 Pauses","Do I pause between ideas, and before key points?"],["8 Emphasis","Is there one key word per phrase?"],["9 Variety","Does my voice follow the meaning?"],["10 Microphones","Is my distance steady? Did I test with a real sentence?"],["11 Voice care","Am I drinking water, resting, not straining, and watching for the warning signs?"]]},
      "In this lesson you use all of them on one passage you already know: the garden notice from lesson 1."
    ]},
    {h:"Mark the passage", body:[
      {h:"Your turn 1"},
      "Copy the garden notice into your notes and mark it for a hall of about thirty people. Use the marks from this unit: **//** for a breath and **/** for a possible extra breath (lesson 2), **|** and **||** for pauses, underline for stress (one key word per phrase), and two or three cues such as SLOW, UP or SMILE.",
      {ex:"Good evening, everyone, and thank you for coming. My name is Sam, and I help run the Riverside Community Garden. This year, forty-two families grew food here. Some of them had never planted a seed before. One retired bus driver grew tomatoes so big that his neighbors asked for his secret. His answer? Patience, and a lot of water. Next month we want to open twelve new beds, but we need help. We need people to build fences, share tools and teach beginners. If you can give two hours on a Saturday, please write your name on the sheet by the door. Thank you.", label:"Your turn 1: the garden notice"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"(SMILE) Good **evening**, everyone, | and thank you for **coming**. // My name is **Sam**, | and I help run the Riverside Community **Garden**. // This year, | (SLOW) **forty-two** families | grew food here. // Some of them had never planted a **seed** before. // One retired bus driver grew tomatoes so **big** | that his neighbors asked for his **secret**. || His **answer**? || (SMILE) **Patience**, | and a lot of **water**. // (UP) Next month | we want to open **twelve** new beds, | but we need **help**. // We need people to **build** fences, | **share** tools | and **teach** beginners. || (SLOW) If you can give **two hours** on a **Saturday**, | please write your name on the **sheet** by the **door**. || **Thank** you ↘.", label:"Model answer to Your turn 1 (stressed words in bold)"},
      "Check your version against three questions: Are the numbers slow and stressed? Is there a pause before the punchline (“Patience…”)? Is the request the slowest, clearest part? Your choices can differ from the model in other places."
    ]},
    {h:"Three settings, one passage", body:[
      "Now imagine three settings for the same notice:",
      {table:[["Dial","A: Hall, 30 people, no microphone","B: Video call, 8 neighbors, headset","C: Voice message to the garden group"],["Volume","Strong; reach the back row","Normal; the headset does the work","Normal; phone a hand’s width away, to the side"],["Pace","Slower; long pauses","Normal; pause before answers","A little slower; people may listen while walking"],["Pitch and variety","Bigger movements for a room","Smaller, conversational","Warm; clear falls at the ends"],["Extra","Check that the back row can hear","Unmute; test first","Quiet room; say the day and time twice"]]}
    ]},
    {h:"What changes, and why", body:[
      "The words are the same; the delivery changes. In A, you project and use longer pauses because a room needs time. In B, you talk as if to a few people across a table. In C, there is no face to help, so clear stress on the key facts and a calm pace matter even more.",
      {tip:"For a voice message, repeating the key facts at the end (“Again: two hours, any Saturday, sign-up sheet by the door”) helps people who were half-listening."}
    ]},
    {h:"Record the three versions", body:[
      {h:"Your turn 2"},
      "Record all three versions in one recording, with a short gap between them. Each version takes about 45 to 55 seconds, so the whole recording takes about two and a half to three minutes. The lab page shows the marked notice above the Record button.",
      {lab:"speak", task:"a1u3-l12-s1", t:"Your turn 2: one passage, three ways", prompt:"In one recording, read the garden notice three times: A) to a hall of thirty with no microphone; B) to eight neighbors on a video call with a headset; C) as a voice message for the garden group chat. Use your marked copy or the one shown here. Leave a short gap between versions. All three take about two and a half to three minutes.", seconds:180, text:"The marked version from Check Your turn 1 (or use your own marked copy). Read it three times: A for a hall, B for a video call, C as a voice message.\n\n(SMILE) Good **evening**, everyone, | and thank you for **coming**. // My name is **Sam**, | and I help run the Riverside Community **Garden**. // This year, | (SLOW) **forty-two** families | grew food here. // Some of them had never planted a **seed** before. // One retired bus driver grew tomatoes so **big** | that his neighbors asked for his **secret**. || His **answer**? || (SMILE) **Patience**, | and a lot of **water**. // (UP) Next month | we want to open **twelve** new beds, | but we need **help**. // We need people to **build** fences, | **share** tools | and **teach** beginners. || (SLOW) If you can give **two hours** on a **Saturday**, | please write your name on the **sheet** by the **door**. || **Thank** you ↘.", rubric:["Version A was clearly the strongest and had the longest pauses","Version B sounded like talking across a table, not to a hall","Version C stressed the key facts and was calm and clear","In all three, the numbers and the request were slow and clear","I breathed at my marks and didn’t run out of air","My throat felt comfortable at the end"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"A (hall) took 52 seconds. My voice was strong, I paused for a long time before “Patience”, and the request was very slow. B (video call) took 44 seconds. It was softer and quicker, more like chatting, and I smiled on the tomato story. C (voice message) took 47 seconds. It was calm, with clear falls, and I added “Again: two hours, any Saturday, the sheet by the door” at the end.", label:"Model: one learner’s notes on Your turn 2"},
      "Your three versions should sound different, but all three should sound like you. If they sound the same, exaggerate the differences first, then bring them back to a natural size."
    ]},
    {h:"The same task, again", body:[
      {lead:"Now repeat the task from the start of the unit."},
      "Use the same instructions as in lesson 1: read the garden notice aloud as if speaking to about thirty people in a community hall. This time, use everything from the unit. You may use your marked copy.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u3-l1-s0-after", t:"Final recording: the garden notice", prompt:"Read the garden notice (shown above the Record button) aloud as if you were speaking to about thirty people in a community hall. This is the same task as your starting recording in lesson 1. It takes about 45 seconds to a minute.", seconds:60, text:"The marked version from this lesson (or use your own marked copy):\n\n(SMILE) Good **evening**, everyone, | and thank you for **coming**. // My name is **Sam**, | and I help run the Riverside Community **Garden**. // This year, | (SLOW) **forty-two** families | grew food here. // Some of them had never planted a **seed** before. // One retired bus driver grew tomatoes so **big** | that his neighbors asked for his **secret**. || His **answer**? || (SMILE) **Patience**, | and a lot of **water**. // (UP) Next month | we want to open **twelve** new beds, | but we need **help**. // We need people to **build** fences, | **share** tools | and **teach** beginners. || (SLOW) If you can give **two hours** on a **Saturday**, | please write your name on the **sheet** by the **door**. || **Thank** you ↘.", compare:"a1u3-l1-s0", rubric:["On playback, I could understand every word","My voice sounded big enough for a hall, not for a phone call","I didn’t run out of breath in the middle of a sentence","I paused at the ends of sentences and before the request","My voice rose and fell; it didn’t stay on one note","The numbers (forty-two, twelve, two hours) were easy to catch"]},
      "After you record, look under “Before and after” on the same page: it shows your **starting** take from lesson 1 next to this **final** take. Press “Play both, starting first”. (Takes stay on the device where you recorded them, so use the same phone or computer as in lesson 1.) In your notes, compare them point by point using the six rubric lines, the time each take took, and your notes from lesson 1. Write down two things that improved and one thing to keep practicing. A model comparison is in the next part."
    ]},
    {h:"Compare the two takes", body:[
      {ex:"Time: the starting take was 38 seconds, and the final take was 49 seconds. I didn’t notice how fast I was at first.\nBreath: at the start I ran out in “We need people to build fences…”. Now I breathe before it.\nPitch: the start was flat in the middle; now the story part moves and the request falls clearly.\nNumbers: “twelve new beds” was lost at the start; now it is slow and stressed.\nStill to practice: my volume drops on “Thank you” at the end.\nTwo habits to keep: marking breaths before I read anything aloud, and slowing down for numbers.", label:"Model comparison (one learner’s notes)"},
      "Every comparison will be different. Some people hear big changes; others hear small, specific ones. Small, specific changes are real progress, and they are the kind that stay.",
      {tip:"Keep both recordings. In later units of this track you will record longer talks. Coming back to these two takes in a few months is a good way to see how far you have come."}
    ]},
    {h:"Keep your voice in practice", body:[
      "Voice skills stay strong with short, regular practice. Here is a five-minute routine you can do a few times a week:",
      {ol:[
        "One minute of warm-up (lesson 3 or lesson 11).",
        "Read one short paragraph aloud from anything: news, a recipe, a story.",
        "Record it, and listen for one thing only: breath, pace, pauses, stress or variety.",
        "Read it again, changing that one thing."
      ]},
      "The next unit, Clear speech, focuses on articulation and diction: how to make every sound and word easy to catch, in your own accent. Nerves and rehearsal come in Unit 12."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Using one delivery for every setting","Adapt volume, pace and variety to the room and the channel"],["Changing the words instead of the delivery","Keep the words; change how you say them"],["Judging progress only by feeling","Compare the two recordings, point by point"],["Practicing everything at once","Choose one or two habits and practice them often"],["Forgetting voice care on busy days","Drink water, rest, use a microphone, and don’t strain"]]}
    ]},
    {h:"Key words from the unit", body:[
      {terms:["breath-group","voice-projection","speaking-rate","emphatic-pause","vocal-variety","delivery-cue"]}
    ]}
   ],
   try:[
    {id:"a1u3-l12-x1", after:0, type:"match", q:"Match each problem to the lesson question that would catch it.", pairs:[
      ["The last words of sentences fade","Can the back row hear the last word of each sentence?","Trailing off is a volume and breath problem (lessons 2 and 4)."],
      ["Every sentence ends with a rise","Do finished points fall?","Rises at the end of statements can sound unsure (lesson 5)."],
      ["“Twelve new beds” goes past too fast","Do I slow down for numbers?","Numbers need a slower pace (lesson 6)."],
      ["Every word sounds equally strong","Is there one key word per phrase?","Without light words, nothing stands out (lesson 8)."]]},
    {id:"a1u3-l12-x2", after:3, type:"sort", q:"For the garden notice, which delivery fits which setting best?", buckets:["Hall, no microphone","Video call, headset","Voice message"], items:[
      {t:"Strong voice aimed at the back row", b:0, why:"A room of thirty with no microphone needs projection."},
      {t:"Smaller, conversational pitch movements", b:1, why:"A few people close to a headset microphone don’t need the big movements a hall needs."},
      {t:"Repeating the day and time at the end", b:2, why:"Listeners may be half-listening on a phone, with no face to help."},
      {t:"Long pauses so the room can follow", b:0, why:"A room needs more time between ideas."},
      {t:"Checking you are unmuted before you start", b:1, why:"This is a habit for video calls."},
      {t:"Phone a hand’s width away, slightly to the side", b:2, why:"This avoids pops and keeps the distance steady."}]},
    {id:"a1u3-l12-x3", after:2, type:"mcq", q:"In the marked garden notice, why is there a long pause before “Patience, and a lot of water”?", options:[
      {t:"To take a breath in the middle of a phrase", why:"The pause is between ideas, not inside a phrase, and its main job is emphasis."},
      {t:"To build attention just before the punchline", ok:true, why:"An emphatic pause makes listeners wait for the answer, so it lands better."},
      {t:"Because the speaker forgot the words", why:"It is a planned pause, marked on the script."},
      {t:"Because questions always need a pause", why:"Not always. This pause is chosen for effect."}]},
    {id:"a1u3-l12-x4", after:2, type:"mcq", q:"Which part of the garden notice should be the slowest and clearest?", options:[
      {t:"“Good evening, everyone”", why:"The opening should be calm, but it isn’t the key information."},
      {t:"The tomato story", why:"The story can move along; it is there for interest."},
      {t:"The request at the end", ok:true, why:"The request is the action you want people to take, with time, day and place."},
      {t:"“Thank you”", why:"The ending should be clear, but it carries no facts to remember."}]},
    {id:"a1u3-l12-x5", after:4, type:"mcq", q:"What should stay the same in all three versions of the notice?", options:[
      {t:"The volume", why:"Volume changes with the room and the channel."},
      {t:"The words and your own accent", ok:true, why:"The lesson keeps the words and the speaker’s own voice; the delivery adapts."},
      {t:"The length of every pause", why:"Pauses are longer in a hall than on a video call."},
      {t:"The distance to the microphone", why:"In a hall there is no microphone; on a call and a voice message the distances differ."}]},
    {id:"a1u3-l12-x6", after:8, type:"mcq", q:"Amara compares her starting and final recordings and hears only two small changes. What is the best way to see this?", options:[
      {t:"The unit didn’t work for her", why:"Small, specific changes are real progress, and they tend to last."},
      {t:"Small, specific changes are real progress; next, choose one habit", ok:true, why:"Specific changes show where practice worked and what to work on next."},
      {t:"She should delete the starting recording, since it no longer shows how she speaks", why:"Keep both: comparing them later shows long-term change."},
      {t:"She should change her accent next", why:"The aim is clarity, not a different accent."}]},
    {id:"a1u3-l12-x7", after:9, type:"order", q:"Put the five-minute practice routine in order.", items:[
      {t:"One minute of warm-up", why:"Start by releasing tension and waking the voice."},
      {t:"Read one short paragraph aloud", why:"Then use the voice on real text."},
      {t:"Record it and listen for one thing only", why:"Focus on one skill at a time."},
      {t:"Read it again, changing that one thing", why:"Finish by practicing the change."}]}
   ],
   apply:{intro:"Use the whole toolkit in one real moment this week. You can come back to this task later.",
    tasks:[
     {t:"One real reading or talk, fully prepared", how:[
       "Choose a real moment where you will read or say something prepared: a notice, a toast, an update, a voice message.",
       "Mark the script: breaths, pauses, one stressed word per phrase, two or three cues.",
       "Choose the setting’s volume, pace and microphone setup.",
       "Do a one-minute warm-up, then speak.",
       "Answer the checklist."],
      write:"The moment and setting… How I marked the script… What I changed for this setting… What went well… What I’ll practice next…"}],
    proof:"A marked garden notice, three recorded versions, a final recording of the starting task, and a written comparison with two habits to keep."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery”", note:"Practicing out loud, standing up, with an audience, for time and by recording yourself."}]
  }
  ],
  checkpoint:["a1u3-q02","a1u3-q08","a1u3-q14","a1u3-q20","a1u3-q26","a1u3-q32","a1u3-q39","a1u3-q44","a1u3-q50","a1u3-q56","a1u3-q62","a1u3-q68"],
  cpBank:[
   {id:"a1u3-cp01", lesson:"a1u3-l1", level:1, q:"A singer hums with closed lips, then opens to “aah” on the same note. Which part of the voice system changed?", options:[
     {t:"The power, because more air came out of the lungs", why:"The breath can stay the same. The change is in the shape of the spaces the sound passes through."},
     {t:"The source, because the vocal folds stopped vibrating", why:"The note stayed the same, so the folds kept vibrating at the same speed."},
     {t:"The pitch, because “aah” is always a higher note", why:"The note stayed the same, so the pitch did not change."},
     {t:"The filter, because the mouth shape changed", ok:true, why:"Opening the mouth changes the resonance spaces, so the color of the sound changes while the source stays the same."}]},
   {id:"a1u3-cp02", lesson:"a1u3-l2", level:2, q:"Hamid reads a bedtime story and keeps gasping halfway through long sentences. Which combination of changes best fits lessons 2 and 7?", options:[
     {t:"Read faster so each sentence finishes before the air runs out", why:"Speed makes breathing harder and the story harder to follow."},
     {t:"Mark breaths at natural breaks, and pause there", ok:true, why:"Planned breaths at phrase ends also work as pauses, which help the listener follow."},
     {t:"Take one very large breath before each page", why:"One big breath adds tension and still runs out."},
     {t:"Skip the long sentences", why:"Changing the story isn’t necessary; breathing at breaks solves it."}]},
   {id:"a1u3-cp03", lesson:"a1u3-l3", level:2, q:"A colleague recommends standing in a “superhero pose” before a pitch to raise testosterone. What is the most accurate reply, based on the unit?", options:[
     {t:"“That’s proven: two minutes in the pose doubles testosterone and makes you braver.”", why:"A larger 2015 study found no hormone effect."},
     {t:"“Posture can help, but only for singers.”", why:"Posture helps any speaker, through breath and tension."},
     {t:"“A larger study found no hormone change. Posture still helps breathing.”", ok:true, why:"This keeps what posture really does and drops the myth."},
     {t:"“Posture has no effect on the voice at all.”", why:"Posture affects breath and tension near the larynx."}]},
   {id:"a1u3-cp04", lesson:"a1u3-l4", level:3, q:"At a street festival with no microphone, Ruth announces: “The raffle winners will be read out at the main stage at five.” People keep asking her when. Which two problems from lessons 4 and 6 are most likely?", options:[
     {t:"Her pitch was too low and she used uptalk", why:"Neither explains why the time was lost in a noisy place."},
     {t:"She trailed off and rushed the time", ok:true, why:"The time comes at the end; trailing off and rushing the number would lose it, especially outdoors."},
     {t:"She used too much breath and paused too long", why:"Breath and pauses help in noise; they don’t explain the lost time."},
     {t:"She stressed “five” and spoke too slowly", why:"Stressing and slowing down for “five” would help listeners."}]},
   {id:"a1u3-cp05", lesson:"a1u3-l5", level:2, q:"Teresa ends each point in a meeting with a rise, and colleagues keep asking “Is that confirmed?” Which change is most likely to help?", options:[
     {t:"Speak louder on every point", why:"Volume doesn’t change whether a point sounds finished."},
     {t:"Use a lower voice for the whole meeting", why:"Forcing a lower pitch can strain the voice and doesn’t fix the ending."},
     {t:"Add “I think” before each point", why:"That makes points sound less certain."},
     {t:"End each finished point with a clear fall", ok:true, why:"A fall signals a finished, certain point; a rise can sound like checking."}]},
   {id:"a1u3-cp06", lesson:"a1u3-l6", level:1, q:"A 260-word script takes 2 minutes to read. What is the pace?", options:[
     {t:"130 wpm", ok:true, why:"Divide the words by the minutes: 260 ÷ 2 is 130 words per minute."},
     {t:"520 wpm", why:"That multiplies instead of dividing."},
     {t:"65 wpm", why:"That divides by 4. The reading took 2 minutes, so divide by 2."},
     {t:"262 wpm", why:"Adding the minutes doesn’t give a rate."}]},
   {id:"a1u3-cp07", lesson:"a1u3-l7", level:2, q:"In a recording of her answer, Ines counts eight “ums” in one minute. Which plan follows the unit?", options:[
     {t:"Speak faster so there is no time for “um”", why:"Rushing usually adds fillers."},
     {t:"Replace “um” with “so”", why:"That swaps one filler for another."},
     {t:"Practice closing her mouth and pausing silently, then record again and compare", ok:true, why:"Find the filler, replace it with a silent pause, and check the change on a new recording."},
     {t:"Aim for zero fillers by memorizing every possible answer word for word before her interview", why:"Fewer is the realistic goal; a few fillers are normal."}]},
   {id:"a1u3-cp08", lesson:"a1u3-l8", level:3, q:"A pharmacist says: “Take this twice a day, not three times, and always with food.” Which delivery from lessons 7 and 8 best helps the patient remember?", options:[
     {t:"Stress “twice” and “three times” as a contrast, pause briefly, then stress “food”", ok:true, why:"The contrast and the condition are the key facts; a short pause separates them."},
     {t:"Stress “Take” and “this”, and say the rest quickly", why:"Those words are known; the key facts would be rushed."},
     {t:"Stress every word equally, so that the patient doesn’t miss any part of the instructions", why:"When everything is stressed, nothing stands out."},
     {t:"Say it in one breath without pausing", why:"Without a pause, the two key facts run together."}]},
   {id:"a1u3-cp09", lesson:"a1u3-l9", level:1, q:"Which is an example of vocal variety that follows the meaning?", options:[
     {t:"Raising the voice on every third word", why:"A fixed pattern is random, not tied to meaning."},
     {t:"The same speed and volume for the whole talk", why:"That is the absence of variety."},
     {t:"Using a dramatic movie-trailer voice for a budget update", why:"The style doesn’t fit the content."},
     {t:"Slowing and pausing before a story’s turning point", ok:true, why:"The change in the voice marks the key moment."}]},
   {id:"a1u3-cp10", lesson:"a1u3-l10", level:3, q:"On video calls, Mariko’s colleagues say she sounds far away and echoey, and when she gets close to the laptop her voice booms. Which setup best fixes both problems?", options:[
     {t:"Shout from where she sits", why:"Shouting doesn’t remove room echo and strains the voice."},
     {t:"Press her mouth right up to the laptop microphone so it picks up every word", why:"Very close directional microphones can boom and pick up pops."},
     {t:"A close headset or earbuds mic at a steady distance, in a soft room", ok:true, why:"A close, steady microphone avoids distance and echo; soft rooms absorb echo."},
     {t:"Turn the laptop speakers up", why:"Louder speakers can add echo for others."}]},
   {id:"a1u3-cp11", lesson:"a1u3-l11", level:2, q:"Pedro, a fitness instructor, shouts over music in three classes a day and whispers at home to rest. His voice is hoarse most evenings but recovers by morning. What fits the unit best?", options:[
     {t:"Use a headset mic and quieter music, stop whispering, and see a doctor if hoarse for over three weeks", ok:true, why:"This reduces vocal load, follows NIDCD tips, and keeps the warning sign in view."},
     {t:"Drink tea with honey before each class to coat his vocal folds and protect them", why:"Drinks don’t touch the vocal folds."},
     {t:"Keep whispering at home; it rests the voice", why:"The NIDCD lists whispering as an extreme to avoid."},
     {t:"Shout from the throat with more force", why:"That adds strain."}]},
   {id:"a1u3-cp12", lesson:"a1u3-l12", level:3, q:"Leon must give the same short safety notice in a warehouse with no microphone and later as a recorded voice message. Which pair of choices best adapts the delivery?", options:[
     {t:"Use the same volume and pace for both, so the safety message sounds consistent everywhere", why:"The words stay the same, but the delivery should fit each setting."},
     {t:"Warehouse: strong, with long pauses; message: normal volume, calm, with key facts repeated", ok:true, why:"Each setting needs its own volume and pace; voice messages benefit from repeating key facts."},
     {t:"Warehouse: soft and fast; voice message: shouted", why:"Both choices fit the wrong setting."},
     {t:"Change the words for each setting", why:"The lesson keeps the words and changes the delivery."}]}
  ],
  codex:[
   {id:"voice-production", title:"How the voice works", aka:["voice production","phonation","vocal folds","larynx"], tags:["voice","speaking"], summary:"Power, source, filter and articulators: how breath, the vocal folds and the spaces of the throat and mouth make speech.",
    levels:{
     starter:["Your voice works a little like a wind instrument. **Air** from the lungs is the power. Two small folds of tissue in the throat, the **vocal folds**, vibrate as the air passes and make a buzz. The throat, mouth and nose shape that buzz and give it color. The tongue, lips and jaw turn it into words.",
      "The vocal folds are inside the **larynx**, the voice box. They vibrate more than a hundred times a second when you talk. Faster vibration gives a higher voice; slower vibration gives a lower one.",
      {key:"The voice has four parts: power, source, filter and articulators. A problem in any one of them changes the voice people hear."}],
     builder:["Voice scientists describe four parts:",
      {list:["**Power:** the lungs and the breathing muscles push air up.","**Source:** the vocal folds in the larynx vibrate. This is phonation.","**Filter:** the vocal tract (throat, mouth and nose) resonates, making some frequencies stronger. This gives each voice its color.","**Articulators:** tongue, lips, teeth, jaw and palate shape vowels and consonants."]},
      "**Pitch** depends on how fast the folds vibrate. The US NIDCD explains that tensing the folds raises the voice and relaxing them lowers it. A University of Minnesota voice clinic gives conversational averages of about 115 Hz for men and about 200 Hz for women, with wide differences between people.",
      "**Loudness** depends mostly on breath pressure below the folds. This is why voice teachers link loudness to breath, not to squeezing the throat.",
      "**Voiced** sounds such as “z” and “v” use vibration of the folds; **voiceless** sounds such as “s” and “f” don’t. You can feel the difference with fingers on your throat."],
     pro:["The source–filter idea separates two things listeners hear together: the raw sound made by the vibrating folds, and the shaping of that sound by the vocal tract. The same note sounds different as “ee” and “ah” because the filter changes, not the source.",
      "The vibration itself is driven by air pressure and the elasticity of the folds. Weill Cornell’s voice program describes how the air makes the covering of the folds, the mucosa, move in a wave (the mucosal wave), and notes that the folds vibrate more than 100 times per second during voicing, sometimes much faster.",
      "Several voice problems can be understood through these parts: breathy or weak voices (power or incomplete closure at the source), tight or strained voices (tension around the larynx), and nasal or muffled voices (changes in the filter). Diagnosis belongs to an ear, nose and throat doctor, often working with a speech-language pathologist.",
      "Your recorded voice sounds strange to you because you hear yourself partly through bone, which the recording doesn’t capture. Listeners hear something close to the recording."]},
    related:["breath-and-posture","vocal-pitch-range","volume-and-projection","vocal-health"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.6 “Expert Advice on the Voice from an Acting Instructor”"}],
    sources:[{t:"NIDCD: Hoarseness (how the voice is produced)", url:"https://www.nidcd.nih.gov/health/hoarseness"},{t:"University of Minnesota Lions Voice Clinic: Physiology", url:"https://med.umn.edu/ent/patient-care/lions-voice-clinic/about-the-voice/how-it-works/physiology"},{t:"Weill Cornell Medicine (voice.weill.cornell.edu): Normal voice function", url:"https://voice.weill.cornell.edu/node/8"}], checked:"2026-12"},
   {id:"breath-and-posture", title:"Breathing and posture for speech", aka:["speech breathing","breath support","diaphragm","power posing"], tags:["voice","speaking"], summary:"Quick breaths in, long controlled breaths out; a balanced body with little tension; and why “power posing” isn’t the reason posture matters.",
    levels:{
     starter:["When you speak, you take a **short breath in** at a natural break, then talk on a **long breath out**. If you wait until you have no air left, the ends of your sentences get weak or rough.",
      "Posture matters because it changes how easily you breathe and how much tension reaches your throat. Aim for balance: keep your feet steady, your knees soft, your shoulders down, your head level and your jaw loose.",
      {key:"Breathe at the breaks, before you need to. Stand or sit balanced, not stiff and not collapsed."}],
     builder:["**Speech breathing** differs from quiet breathing: the breath in is quick and the breath out is long and controlled. Each stretch of talk on one breath is a **breath group**, and it usually ends at a break in the meaning.",
      "The **diaphragm** tightens and moves down to pull air in, then relaxes and rises as you breathe out. While you speak, belly and rib muscles help control the air going out. Voice teachers call this **breath support**. “Speak from your diaphragm” is coaching shorthand for low, easy breaths and a steady flow of air.",
      "Common tension spots are the jaw, tongue, neck and shoulders. Small, slow releases (shoulder lifts and drops, small nods, a loose jaw) and a gentle hum are typical warm-up steps. Stop if anything hurts.",
      "Planning helps. In a script, mark // where you will breathe and / where you may take a quick extra breath. Put the marks at periods and between phrases, never inside a phrase."],
     pro:["Speech breathing works with the natural spring of the lungs and chest wall, which researchers call elastic recoil. When the lungs are full, this spring pushes air out, and muscles act to control it. When the lungs are nearly empty, the muscles that push air out add force. Long, loud utterances need more muscle activity. This is one reason speakers who push to the last of their air sound strained at the ends of sentences.",
      "On posture, the 2010 “power posing” study by Carney, Cuddy and Yap claimed hormone changes after two minutes of expansive poses. A 2015 replication by Ranehill and colleagues, with about 200 participants, found no effect on hormones or risk-taking. In 2016 Carney stated that she does not believe power pose effects are real. The case for good posture in speaking rests on breath and less tension around the larynx, not on hormones.",
      "The US NIDCD advises against cradling a phone between ear and shoulder, a common source of neck tension in daily life."]},
    related:["voice-production","volume-and-projection","vocal-health"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.6 “Expert Advice on the Voice from an Acting Instructor”"}],
    sources:[{t:"York University: Respiration (diaphragm and support in breathing)", url:"https://www.yorku.ca/earmstro/journey/respiration.html"},{t:"Dana Carney: My position on “Power Poses” (2016)", url:"https://faculty.haas.berkeley.edu/dana_carney/pdf_my%20position%20on%20power%20poses.pdf"},{t:"Ranehill and others (2015), Assessing the robustness of power posing, Psychological Science (DOI)", url:"https://doi.org/10.1177/0956797614553946"},{t:"NIDCD: Taking care of your voice", url:"https://www.nidcd.nih.gov/health/taking-care-your-voice"}], checked:"2026-12"},
   {id:"volume-and-projection", title:"Volume and projection", aka:["projection","loudness","Lombard effect","trailing off"], tags:["voice","speaking"], summary:"Matching loudness to the room, carrying the voice with breath and clear words, and keeping the ends of sentences strong.",
    levels:{
     starter:["**Volume** is how loud you are. **Projection** is making your voice reach every listener clearly, including the back row, without shouting.",
      "The right volume depends on the room, the number of people, the noise and whether you have a microphone. Your voice always sounds louder to you than to the back row, so ask: “Can everyone hear me?”",
      {key:"Project with breath, an open mouth and clear consonants. Keep energy to the last word of every sentence."}],
     builder:["Projection combines several things: a full, low breath before each phrase; thinking of sending the voice to the farthest listener; opening the mouth more than in conversation; and clear consonants. *Exploring Public Speaking* notes that a microphone “only amplifies, it does not clarify”, and the same is true of extra loudness.",
      "The book’s acting teacher avoids the word “louder”, because it makes students push from the throat. He asks for more urgency or importance instead, and the breath and volume follow.",
      "**Trailing off** is losing volume at the end of sentences. In English the end often carries new information (times, numbers, names), so trailing off loses the most important words.",
      "The **Lombard effect** is the automatic rise in loudness when people speak in noise, first described by Étienne Lombard in 1911. Research also links it to higher pitch and more careful pronunciation."],
     pro:["Volume norms are social as well as acoustic. Families, workplaces and communities differ in how loudly people usually talk, and the same speaker may adjust between settings. The useful test is functional: can this group, in this room, hear you without effort?",
      "Projection without strain matters for voice health. The US NIDCD advises not straining over noise and using a microphone when appropriate. If projecting causes pain or hoarseness, rest and ask for amplification.",
      "In ambulatory studies that record voice through the day, such as Whittico and colleagues (2020), speakers raised vocal intensity in everyday noise, along with other changes associated with the Lombard effect. For speakers who work in noisy places all day, this adds to vocal load."]},
    related:["voice-production","microphone-technique","vocal-health","speaking-rate"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.3 “Preparing For Your Delivery” and Section 11.5 (“Volume”)"}],
    sources:[{t:"Whittico and others (2020), Ambulatory monitoring of Lombard-related vocal characteristics, J. Acoust. Soc. Am. (PMC)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7316514"},{t:"NIDCD: Taking care of your voice", url:"https://www.nidcd.nih.gov/health/taking-care-your-voice"}], checked:"2026-12"},
   {id:"vocal-pitch-range", title:"Pitch, range and intonation in speaking", aka:["pitch","monotone","uptalk","vocal fry","habitual pitch"], tags:["voice","speaking"], summary:"Using your own pitch and a wide, comfortable range; falls and rises that show meaning; and how listeners judge monotone, uptalk and vocal fry.",
    levels:{
     starter:["**Pitch** is how high or low your voice is. Your **habitual pitch** is your usual level, and your **range** is how far up and down you move.",
      "Listeners rarely mind a high or a low voice. What tires them is a voice that stays on one note: a **monotone**. A clear **fall** at the end of a finished point sounds certain; a **rise** sounds like a question or “more is coming”.",
      {key:"Movement matters more than height. Use your own comfortable pitch, with a wide range."}],
     builder:["English has some common intonation patterns. Finished statements fall, yes/no questions often rise, *wh-* questions usually fall, lists rise on each item and fall on the last, and an unfinished part stays up. These are tendencies, and speakers use them for shades of meaning.",
      "**Uptalk** is a rise at the end of statements, common in several varieties of English, often to check that listeners are following. Some listeners hear it as unsure. **Vocal fry** is a low, creaky sound, often at the ends of phrases.",
      "*Exploring Public Speaking* notes that monotone delivery usually comes from reading too much; too much variation (“singing” a speech) is less common and sometimes linked to nerves.",
      "Forcing your voice much lower or higher than is comfortable for long periods can tire it. If you want to change your pitch, a speech-language pathologist is the right person to ask."],
     pro:["Average speaking pitch differs by age and sex: a University of Minnesota voice clinic gives conversational averages of about 115 Hz for men and 200 Hz for women, with wide variation between individuals.",
      "Listener judgments of voice qualities can be strong and unfair. In a 2014 PLOS ONE study, Anderson and colleagues had 800 American listeners compare recordings of the same speakers with and without vocal fry; young women’s fry voices were rated less competent, educated, trustworthy, attractive and hirable, and female listeners judged more harshly. Critics noted that speakers produced fry on purpose, which may not reflect natural speech. The study measures perception, not communication quality or vocal health.",
      "For detailed intonation in English, including the nucleus of a phrase and its tones, see the How English Works unit on stress, rhythm and connected speech."]},
    related:["voice-production","emphasis-and-vocal-variety","intonation-english"],
    read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.5 “Vocal Delivery”"}],
    sources:[{t:"Anderson, Klofstad, Mayew and Venkatachalam (2014), Vocal fry may undermine the success of young women in the labor market, PLOS ONE (PMC)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4037169"},{t:"University of Minnesota Lions Voice Clinic: Physiology", url:"https://med.umn.edu/ent/patient-care/lions-voice-clinic/about-the-voice/how-it-works/physiology"}], checked:"2026-12"},
   {id:"speaking-rate", title:"Speaking rate (pace)", aka:["words per minute","wpm","pace","speaking speed"], tags:["voice","speaking"], summary:"How to measure words per minute, what research and textbooks say about typical rates, and where to slow down.",
    levels:{
     starter:["Your **pace** is how fast you speak. Measure it in **words per minute (wpm)**: count the words and divide by the minutes. If you have the time in seconds, use words × 60 ÷ seconds.",
      "There is no single correct pace. Conversations are usually faster than talks. In a talk, slow down for numbers, names, new ideas and your main point.",
      {key:"Cut words, not pace. If a script is too long, shorten it instead of speeding up."}],
     builder:["Sources measure different kinds of speech:",
      {list:["Yuan, Liberman and Cieri (2006) measured English phone conversations: averages of about 190 to 215 wpm, depending on the set of calls.","Jeremy Rose’s *Communication in Practice* (2025) gives 125–150 wpm as an average rate for speeches, and suggests dividing a script’s word count by 150 to estimate its length in minutes.","*Exploring Public Speaking* observes that new speakers usually speak too fast, often because of nerves, and advises a deliberate pace at the start."]},
      "Rose advises slowing down for listeners who are not native speakers and for new topics. When English is a shared language between people from many places, a slightly slower pace with clear gaps between ideas helps everyone."],
     pro:["Rate measures depend on method. Counting words over total time (including pauses) gives lower numbers than “articulation rate”, which excludes pauses. The 2006 Switchboard figures, for example, averaged about 196 wpm over elapsed time but about 236 wpm when silences were excluded.",
      "The same study found that older speakers were slower on average, men very slightly faster than women (about 2%), and speakers using English as a second language generally slower, though not for every first language.",
      "Browser-based pace meters, including the Speaking Lab, depend on automatic speech recognition, which can miss words, especially in noisy rooms or with less common accents. Treat a single reading as an estimate and compare takes made under the same conditions."]},
    related:["pauses-and-fillers","volume-and-projection","emphasis-and-vocal-variety"],
    read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.5 “Vocal Delivery”"},{book:"eps", where:"Chapter 11 “Delivery”, Section 11.5 (“Rate”)"}],
    sources:[{t:"Yuan, Liberman and Cieri (2006), Towards an integrated understanding of speaking rate in conversation, Interspeech (LDC)", url:"https://www.ldc.upenn.edu/sites/default/files/interspeech2006-towards-integrated-understanding.pdf"},{t:"Rose, Communication in Practice (2025), 14.5 Vocal Delivery", url:"https://open.lib.umn.edu/commpractice/chapter/vocal-delivery/"}], checked:"2026-12"},
   {id:"pauses-and-fillers", title:"Pauses and fillers", aka:["pause","um and uh","filled pause","vocalized pause","emphatic pause"], tags:["voice","speaking"], summary:"What pauses do for listeners, three kinds of pause, why everyone says “um”, and how to replace some fillers with silence.",
    levels:{
     starter:["A **pause** is a short silence while you speak. Pauses help listeners understand, show where ideas end, make key points stand out, and give you time to breathe and think.",
      "**Fillers** are sounds or words like “um”, “uh”, “like” and “you know” that fill a gap. Everyone uses them. They become a problem only when there are so many that listeners notice them.",
      {key:"Aim for fewer fillers, not zero. A silent pause does the same job and sounds calmer."}],
     builder:["There are three useful kinds of pause: **between ideas** (at periods, between sections), **for emphasis** (just before or after a key point) and **for thinking** (silent, instead of “um”).",
      "*Exploring Public Speaking* calls the fear of pausing a common misconception, but warns that pausing after every sentence, or for more than a few seconds, can make listeners uncomfortable. It calls fillers “vocalized pauses” and suggests two steps: identify your own filler, then practice catching yourself when you say it. A silent pause can take its place.",
      "Fillers exist in every language: many English speakers say “um” and “uh”, many Japanese speakers “eto” and “ano”, many Spanish speakers “este” or “eh”."],
     pro:["Herbert Clark and Jean Fox Tree (2002) argued that “uh” and “um” are not random noise: speakers use them to announce that they are starting a delay, “uh” for a minor delay and “um” for a major one. In conversation, this can help a speaker hold the turn.",
      "In planned speaking, the listener’s situation differs: an audience can’t take the turn, so a filler’s turn-holding job matters less, and frequent fillers mostly add noise. A practical target is to reduce fillers at boundaries and before key points, where silence helps most.",
      "Speakers often feel a pause as much longer than it sounds. Judging by recordings rather than by the feeling while speaking is a reliable way to calibrate."]},
    related:["speaking-rate","emphasis-and-vocal-variety","breath-and-posture"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.5 (“Pauses” and “Vocalized pauses”)"}],
    sources:[{t:"Clark and Fox Tree (2002), Using uh and um in spontaneous speaking, Cognition 84 (DOI)", url:"https://doi.org/10.1016/S0010-0277(02)00017-3"},{t:"Tucker, Barton and others, Exploring Public Speaking (4th ed.), GALILEO Open Learning Materials", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},
   {id:"emphasis-and-vocal-variety", title:"Emphasis and vocal variety", aka:["emphasis","stress","vocal variety","prosody","delivery cues"], tags:["voice","speaking"], summary:"Making key words stand out with pitch, length, loudness and pauses, and letting the whole voice follow the meaning.",
    levels:{
     starter:["**Emphasis** means making one word stand out. In English, the word you stress can change the meaning: “**I** didn’t say it” and “I didn’t say **it**” mean different things.",
      "**Vocal variety** is changing your pitch, pace, volume and pauses during a talk so that your voice follows what the words are doing.",
      {key:"Use one main stress per phrase. Let changes in the voice match the meaning, not chance."}],
     builder:["Four tools make a word stand out: **pitch** (a jump up or down), **length** (a stretched vowel), **loudness** and a **pause** before or after. Pitch and length often matter more than loudness, and saying the other words lightly makes the key word stand out without force.",
      "Stress usually goes on **new** information or a **contrast** with what was said before. Stressing nearly every word hides the real key words.",
      "**Delivery cues** are small notes on a script: SLOW, | or ||, an underline, ↗ ↘, UP or DOWN, SMILE. A few per page are enough. *Communication in Practice* suggests choosing a few words per sentence to “hammer” before reading aloud."],
     pro:["Too little variety (a monotone) often comes from reading word for word; too much (a “sing-song” or announcer voice) draws attention to the voice. A quick fix for a flat reading is to tell the content to one person, which brings back conversational prosody.",
      "Variety is independent of accent. Every accent of English has full use of pitch, length, loudness and pauses; the goal is clarity and interest, not a particular way of sounding.",
      "For the linguistics of sentence stress, contrastive stress and the nucleus of a phrase, see the How English Works unit on stress and rhythm."]},
    related:["vocal-pitch-range","pauses-and-fillers","speaking-rate","stress-timing-and-rhythm"],
    read:[{book:"commprac", where:"Chapter 14 “Public Speaking II”, Section 14.5 “Vocal Delivery”"}],
    sources:[{t:"Rose, Communication in Practice (2025), 14.5 Vocal Delivery", url:"https://open.lib.umn.edu/commpractice/chapter/vocal-delivery/"},{t:"Tartter (1980), Happy talk: Perceptual and acoustic effects of smiling on speech, Perception & Psychophysics 27 (DOI)", url:"https://doi.org/10.3758/BF03199901"}], checked:"2026-12"},
   {id:"microphone-technique", title:"Microphones, headsets and calls", aka:["microphone","mic check","proximity effect","plosive","lavalier","headset"], tags:["voice","speaking","online"], summary:"Using handheld, stand, clip-on and headset microphones; avoiding pops, booms, echo and feedback; and setting up your voice for video calls.",
    levels:{
     starter:["A microphone makes your voice louder, not clearer. Keep speaking clearly, at a normal level with energy, and keep the distance between your mouth and the microphone steady.",
      "Test a microphone by saying a real sentence at your real volume and asking someone at the back whether it is clear. On calls, a headset or earbuds with a microphone usually sound much better than a laptop’s built-in microphone.",
      {key:"Keep a steady distance and a normal volume, and test with a real sentence."}],
     builder:[{list:["**Handheld:** hold it below the chin, pointing at the mouth, and keep it there as you turn and gesture.","**Stand or lectern:** set it to mouth height, and don’t turn away from it.","**Clip-on (lavalier):** clip it to firm clothing in the middle of the chest, away from scarves and jewelry. *Exploring Public Speaking* calls it the easiest to use.","**Headset:** place it at the side of the mouth, not in front."]},
      "**Pops** come from bursts of air on p and b; angle the microphone slightly below or to the side. **Booms** come from the proximity effect. **Squeals** are feedback, when loudspeaker sound goes back into the microphone.",
      "On calls, use headphones so others’ voices don’t echo back, choose a room with soft furnishings, leave a little extra time before you answer because of the delay, and check mute."],
     pro:["The **proximity effect** is an increase in low frequencies as a directional microphone gets close to the source. Neumann notes that it is strongest in figure-8 microphones (which pick up sound from the front and back), still clear in cardioid microphones (which pick up mainly from the front), and absent in omnidirectional ones (which pick up from all sides). Speakers can use it for a warmer sound, but being too close produces boom and pops.",
      "Room acoustics matter as much as the microphone. Hard, parallel surfaces produce echo; soft, irregular furnishings absorb and scatter it. A short test recording reveals echo, hum and fan noise that the speaker doesn’t notice live.",
      "The US NIDCD suggests using a microphone when appropriate, for example in classrooms, to reduce strain. For people with a heavy vocal load, amplification is a health measure as well as a convenience."]},
    related:["volume-and-projection","vocal-health","listening-on-calls"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.3 “Preparing For Your Delivery” (“Using a Microphone”)"}],
    sources:[{t:"Neumann: What is the proximity effect?", url:"https://www.neumann.com/en-be/knowledge-base/neumann-im-homestudio/homestudio-academy/what-is-the-proximity-effect"},{t:"NIDCD: Taking care of your voice", url:"https://www.nidcd.nih.gov/health/taking-care-your-voice"}], checked:"2026-12"},
   {id:"vocal-health", title:"Looking after your voice", aka:["vocal hygiene","hoarseness","vocal load","voice care"], tags:["voice","health"], summary:"Everyday habits from the US NIDCD that help a hard-working voice, and the warning signs that mean you should see a doctor.",
    levels:{
     starter:["Your voice needs moisture, rest and no extra strain. Drink plenty of water, don’t smoke, rest your voice when you are sick, use a microphone in big rooms, and don’t shout over noise or whisper for long periods.",
      "See a doctor if your voice has been hoarse for more than three weeks, or sooner if you cough up blood, have trouble swallowing or breathing, feel a lump in your neck, have pain when speaking or swallowing, or lose your voice completely for more than a few days.",
      {key:"This is general information, not medical advice. If you have a voice problem, see a doctor or a speech-language pathologist."}],
     builder:["The NIDCD’s tips for taking care of your voice include: drink plenty of water; use a humidifier (about 30% humidity); don’t smoke and avoid secondhand smoke; get enough rest; rest your voice when you are sick; take vocal naps; use a microphone when appropriate; don’t strain over noise; avoid the extremes of screaming and whispering; don’t cradle the phone.",
      "**Vocal load** is how much and how hard you use your voice. Teachers, call center staff, fitness instructors and others who talk for hours have a heavy load and benefit most from these habits.",
      "Warm drinks may feel soothing, but they don’t touch the vocal folds: the folds close when you swallow, and the drink goes down the food pipe."],
     pro:["The NIDCD advises seeing a doctor for hoarseness lasting more than three weeks, especially without a cold or flu, and sooner with coughing up blood, trouble swallowing, a lump in the neck, pain when speaking or swallowing, trouble breathing, or complete loss of voice for more than a few days. It lists repeated throat clearing among the signs that may point to a voice problem.",
      "An **otolaryngologist** (ear, nose and throat doctor) diagnoses voice disorders, often by viewing the vocal folds with an endoscope. A **speech-language pathologist** provides voice therapy: exercises and changes in voice use. The NIDCD notes that a doctor may refer people who use their voices professionally and are often hoarse to an SLP.",
      "Gentle warm-ups (humming, lip trills, slides) are widely used by voice teachers and SLPs to prepare for heavy voice use. They are not treatment, and pain is a reason to stop."]},
    related:["voice-production","breath-and-posture","microphone-technique","volume-and-projection"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.6 “Expert Advice on the Voice from an Acting Instructor”"}],
    sources:[{t:"NIDCD: Taking care of your voice", url:"https://www.nidcd.nih.gov/health/taking-care-your-voice"},{t:"NIDCD: Hoarseness", url:"https://www.nidcd.nih.gov/health/hoarseness"},{t:"Weill Cornell Medicine (voice.weill.cornell.edu): Normal voice function", url:"https://voice.weill.cornell.edu/node/8"}], checked:"2026-12"}
  ],
  terms:[
   {id:"vocal-folds", term:"Vocal folds", def:"Two small folds of tissue in the larynx. Air from the lungs makes them vibrate, and that vibration is the sound of the voice.", codex:"voice-production"},
   {id:"larynx", term:"Larynx", def:"The voice box: the part of the throat that holds the vocal folds.", codex:"voice-production"},
   {id:"phonation", term:"Phonation", def:"Making voice: the vibration of the vocal folds as air passes between them.", codex:"voice-production"},
   {id:"vocal-tract", term:"Vocal tract", def:"The throat, mouth and nose: the spaces that shape the sound from the vocal folds.", codex:"voice-production"},
   {id:"voice-resonance", term:"Resonance (voice)", def:"How the spaces of the throat, mouth and nose make some parts of the sound stronger. It gives each voice its own color.", codex:"voice-production"},
   {id:"articulator", term:"Articulators", def:"The parts that shape speech sounds: the tongue, lips, teeth, jaw and the roof of the mouth.", codex:"voice-production"},
   {id:"speech-breathing", term:"Speech breathing", def:"The breathing pattern of speech: a quick breath in at a natural break, then a long, controlled breath out while talking.", codex:"breath-and-posture"},
   {id:"breath-support", term:"Breath support", def:"A steady, controlled flow of air under the voice, helped by the belly and rib muscles, with a relaxed throat.", codex:"breath-and-posture"},
   {id:"breath-group", term:"Breath group", def:"A stretch of speech said on one breath. It usually ends at a natural break in the meaning.", codex:"breath-and-posture"},
   {id:"diaphragm", term:"Diaphragm", def:"A large, dome-shaped muscle under the lungs. It tightens and moves down to pull air in, and relaxes as you breathe out.", codex:"breath-and-posture"},
   {id:"vocal-tension", term:"Vocal tension", def:"Extra muscle tension in and around the throat, jaw, neck or shoulders that makes the voice sound tight, thin or tired.", codex:"breath-and-posture"},
   {id:"power-posing", term:"Power posing", def:"Standing in a wide, “powerful” pose. A 2010 study claimed it changed hormones; a larger 2015 study found no hormone effect.", codex:"breath-and-posture"},
   {id:"neutral-stance", term:"Neutral stance", def:"A balanced way of standing or sitting to speak, with the weight centered, the knees soft, the shoulders down, the head level and the jaw loose.", codex:"breath-and-posture"},
   {id:"vocal-volume", term:"Volume (voice)", def:"How loud or soft the voice is.", codex:"volume-and-projection"},
   {id:"voice-projection", term:"Projection", def:"Making the voice carry clearly to every listener, using breath, an open mouth and clear consonants, without shouting.", codex:"volume-and-projection"},
   {id:"lombard-effect", term:"Lombard effect", def:"The automatic rise in loudness when people speak in noise, often with higher pitch and more careful pronunciation.", codex:"volume-and-projection"},
   {id:"trailing-off", term:"Trailing off", def:"Losing volume and energy at the end of sentences, so the last words, often the important ones, are hard to hear.", codex:"volume-and-projection"},
   {id:"vocal-pitch", term:"Pitch (voice)", def:"How high or low the voice sounds. It depends on how fast the vocal folds vibrate.", codex:"vocal-pitch-range"},
   {id:"habitual-pitch", term:"Habitual pitch", def:"The level a person usually speaks around.", codex:"vocal-pitch-range"},
   {id:"pitch-range", term:"Pitch range", def:"The distance between the lowest and highest notes a person uses while speaking.", codex:"vocal-pitch-range"},
   {id:"monotone", term:"Monotone", def:"Speech with very little pitch movement, which makes it hard for listeners to hear what is important.", codex:"vocal-pitch-range"},
   {id:"uptalk", term:"Uptalk", def:"A rise in pitch at the end of statements, as if asking a question. It is common in several varieties of English.", codex:"vocal-pitch-range"},
   {id:"vocal-fry", term:"Vocal fry", def:"A low, creaky sound in the voice, often at the ends of phrases when the voice drops very low.", codex:"vocal-pitch-range"},
   {id:"speaking-rate", term:"Speaking rate", def:"How fast someone speaks, usually measured in words per minute.", codex:"speaking-rate"},
   {id:"words-per-minute", term:"Words per minute (wpm)", def:"A measure of speaking rate: the number of words divided by the number of minutes, or words × 60 ÷ seconds.", codex:"speaking-rate"},
   {id:"speech-pause", term:"Pause (speech)", def:"A short silence while speaking. Pauses mark the ends of ideas, add emphasis and give time to breathe and think.", codex:"pauses-and-fillers"},
   {id:"filled-pause", term:"Filler (filled pause)", def:"A sound or word that fills a gap in speech, such as “um”, “uh”, “like” or “you know”. Also called a vocalized pause.", codex:"pauses-and-fillers"},
   {id:"emphatic-pause", term:"Emphatic pause", def:"A planned pause just before or after a key point, so listeners notice it.", codex:"pauses-and-fillers"},
   {id:"vocal-emphasis", term:"Emphasis (voice)", def:"Making one word or phrase stand out, using pitch, length, loudness or a pause.", codex:"emphasis-and-vocal-variety"},
   {id:"vocal-variety", term:"Vocal variety", def:"Changing pitch, pace, volume and pauses during a talk so that the voice follows the meaning.", codex:"emphasis-and-vocal-variety"},
   {id:"prosody", term:"Prosody", def:"The “music” of speech: pitch, loudness, pace, pauses and stress together.", codex:"emphasis-and-vocal-variety"},
   {id:"delivery-cue", term:"Delivery cue", def:"A short note on a script that reminds the speaker how to say something, such as SLOW, a pause mark or an underline.", codex:"emphasis-and-vocal-variety"},
   {id:"proximity-effect", term:"Proximity effect", def:"An increase in low sounds when a directional microphone is very close to the mouth, which can make the voice boom.", codex:"microphone-technique"},
   {id:"plosive-pop", term:"Plosive pop", def:"A thump on a recording when the burst of air from sounds like p and b hits the microphone.", codex:"microphone-technique"},
   {id:"lavalier-mic", term:"Lavalier (clip-on) microphone", def:"A small microphone clipped to clothing on the chest. It moves with the speaker.", codex:"microphone-technique"},
   {id:"headset-mic", term:"Headset microphone", def:"A microphone on a band or earpiece, placed near the side of the mouth.", codex:"microphone-technique"},
   {id:"mic-check", term:"Mic check", def:"A short test of a microphone before speaking. You say a real sentence at your real volume, and a listener checks it.", codex:"microphone-technique"},
   {id:"vocal-hygiene", term:"Vocal hygiene", def:"Everyday habits that help keep the voice healthy, such as drinking water, resting the voice and not straining over noise.", codex:"vocal-health"},
   {id:"hoarseness", term:"Hoarseness", def:"A rough, breathy, strained or weak voice. Hoarseness lasting more than three weeks is a reason to see a doctor.", codex:"vocal-health"},
   {id:"vocal-load", term:"Vocal load", def:"How much and how hard a person uses their voice: hours of talking, loudness and background noise.", codex:"vocal-health"},
   {id:"otolaryngologist", term:"Otolaryngologist (ENT)", def:"A doctor who specializes in the ear, nose and throat, including the vocal folds.", codex:"vocal-health"},
   {id:"speech-language-pathologist", term:"Speech-language pathologist (SLP)", def:"A health professional who assesses and treats speech, language and voice problems, including through voice therapy. In some countries, an SLP is called a speech therapist.", codex:"vocal-health"},
   {id:"vocal-nap", term:"Vocal nap", def:"A short period of quiet during a day of heavy talking, to rest the voice.", codex:"vocal-health"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"a1u3-q01", lesson:"a1u3-l1", level:1, q:"Where are the vocal folds?", options:[
     {t:"In the larynx, in the throat", ok:true, why:"The larynx, or voice box, holds the vocal folds."},
     {t:"Under the lungs", why:"That is where the diaphragm is."},
     {t:"In the space behind the nose and eyes", why:"The nose is part of the filter, the resonance spaces."},
     {t:"On the tongue", why:"The tongue is an articulator. The folds are deeper, in the larynx."}]},
   {id:"a1u3-q02", lesson:"a1u3-l1", level:2, q:"Nikhil has a cold and his voice sounds blocked and dull, though his pitch and loudness are normal. Which part of the voice system is most affected?", options:[
     {t:"Power", why:"His breath is fine; his loudness is normal."},
     {t:"Source", why:"His pitch is normal, so the vocal folds are vibrating as usual."},
     {t:"Filter", ok:true, why:"A blocked nose changes the resonance spaces, which changes the color of the voice."},
     {t:"Articulators", why:"His tongue and lips work as usual. The change is in the color of the sound."}]},
   {id:"a1u3-q03", lesson:"a1u3-l1", level:1, q:"What does “200 Hz” mean when describing a voice?", options:[
     {t:"The voice is 200 decibels loud", why:"Hz measures vibrations per second, not loudness."},
     {t:"The vocal folds vibrate about 200 times every second", ok:true, why:"Hertz means times per second."},
     {t:"The speaker says 200 words per minute", why:"Speaking rate is measured in words per minute, not hertz."},
     {t:"The voice can be heard clearly from 200 meters away", why:"Hz is not a distance."}]},
   {id:"a1u3-q04", lesson:"a1u3-l1", level:2, q:"Which change is a skill you can train, rather than a fixed feature of your body?", options:[
     {t:"The length of your vocal folds", why:"That is fixed in an adult."},
     {t:"The shape of your skull", why:"That is fixed and affects how you hear yourself."},
     {t:"Where you take breaths", ok:true, why:"Breath, pace, pauses and emphasis are habits you can practice."},
     {t:"The size of your larynx", why:"That is fixed in an adult."}]},
   {id:"a1u3-q05", lesson:"a1u3-l1", level:3, q:"Ioana’s recording shows: she runs out of air on long sentences, her pitch hardly moves, and she hardly opens her mouth, so “t” and “d” are unclear. Which parts of the voice system do these point to, in order?", options:[
     {t:"Power, source, articulators", ok:true, why:"Running out of air is a power problem, and little pitch movement is about how she uses the source. Unclear consonants come from the articulators."},
     {t:"Filter, power, source", why:"Running out of air is about breath (power), not resonance."},
     {t:"Source, filter, power", why:"Air supply is power, and unclear consonants come from the articulators."},
     {t:"Articulators, articulators, articulators", why:"Breath and pitch belong to other parts of the system."}]},
   {id:"a1u3-q06", lesson:"a1u3-l1", level:1, q:"Why does your recorded voice often sound strange to you?", options:[
     {t:"Microphones always change the sound of every voice completely, so recordings are never accurate", why:"A poor microphone changes the sound a little, but that isn’t the main reason."},
     {t:"You normally hear your own voice partly through the bones of your head", ok:true, why:"Others hear only the sound through the air, which is close to the recording."},
     {t:"Your voice changes every day", why:"Small daily changes don’t explain the surprise."},
     {t:"Recordings are always slower than real speech", why:"Recordings keep the same speed."}]},
   /* ---- Lesson 2 ---- */
   {id:"a1u3-q07", lesson:"a1u3-l2", level:1, q:"What is a breath group?", options:[
     {t:"A group of people who practice breathing together", why:"In this lesson it is a stretch of speech, not a group of people."},
     {t:"A stretch of speech said on one breath", ok:true, why:"Breath groups usually end where the meaning has a natural break."},
     {t:"A list of breathing exercises", why:"A breath group is part of speech, not an exercise."},
     {t:"The muscles used for breathing", why:"Those are the diaphragm and the belly and rib muscles."}]},
   {id:"a1u3-q08", lesson:"a1u3-l2", level:2, q:"Kemal marks breaths in his toast: “I’d like to thank / my / wonderful colleagues / for their / patience.” What is wrong?", options:[
     {t:"Nothing: more breaths are always better", why:"Too many breaths in the wrong places break phrases apart."},
     {t:"Some breaths cut phrases in half, such as between “my” and “wonderful”", ok:true, why:"Breaths belong between phrases, where the meaning breaks."},
     {t:"He should breathe only once, at the very end, so that the toast flows without any breaks", why:"He would run out of air. Breathe at natural breaks."},
     {t:"Breath marks are only for singers", why:"Speakers use them too, especially for toasts and readings."}]},
   {id:"a1u3-q09", lesson:"a1u3-l2", level:1, q:"What does the diaphragm do while you are speaking (breathing out)?", options:[
     {t:"It tightens and pushes the air out", why:"The diaphragm relaxes as you breathe out; belly and rib muscles help control the flow."},
     {t:"It relaxes and moves back up", ok:true, why:"It tightens to breathe in and relaxes as you breathe out."},
     {t:"It vibrates to make sound", why:"That is the vocal folds."},
     {t:"It closes the throat", why:"The diaphragm is below the lungs, not in the throat."}]},
   {id:"a1u3-q10", lesson:"a1u3-l2", level:2, q:"Before a talk, Yuki takes huge breaths that lift her shoulders. What is the better habit?", options:[
     {t:"Hold her breath until the moment she starts", why:"Holding the breath adds tension."},
     {t:"Take easy, low breaths with the shoulders down", ok:true, why:"Low breaths fill the lungs with less tension near the voice box."},
     {t:"Breathe only through the mouth, as fast as possible", why:"Fast, high breaths are a nervous pattern."},
     {t:"Stop taking deep breaths of any kind", why:"She needs air; the aim is easy, low breaths."}]},
   {id:"a1u3-q11", lesson:"a1u3-l2", level:3, q:"A tour guide’s voice gets rough at the end of every sentence by mid-afternoon. Her sentences are long, and she breathes only when she has no air left. Which change addresses the cause?", options:[
     {t:"Drink a hot drink at lunch", why:"Drinks don’t touch the vocal folds, and this doesn’t change the breathing pattern."},
     {t:"Speak in shorter sentences and breathe at the breaks, before she runs out", ok:true, why:"Pushing to the last of the air strains the end of each sentence; planned breaths fix that."},
     {t:"Speak faster so each sentence ends sooner", why:"Speed makes breathing harder, not easier."},
     {t:"Push harder from the throat on the last words of each sentence, so they don’t fade", why:"Squeezing the throat is the problem, not the solution."}]},
   {id:"a1u3-q12", lesson:"a1u3-l2", level:1, q:"What do voice teachers usually mean by “breath support”?", options:[
     {t:"A steady, controlled flow of air under the words", ok:true, why:"Belly and rib muscles help control the air going out, so the flow stays steady."},
     {t:"Holding your breath while you speak", why:"You can’t speak while holding your breath."},
     {t:"Breathing only through the nose", why:"That is not what the term means."},
     {t:"Sitting in a chair with good back support while you speak", why:"The term is about air flow, not furniture."}]},
   /* ---- Lesson 3 ---- */
   {id:"a1u3-q13", lesson:"a1u3-l3", level:1, q:"Which is part of a neutral stance?", options:[
     {t:"Knees locked to keep the body still", why:"Locked knees add tension. Keep them soft."},
     {t:"Shoulders pulled back hard like a soldier", why:"That is stiff. Shoulders should be wide and down."},
     {t:"Weight in the middle of the feet", ok:true, why:"Balanced weight is part of a neutral stance."},
     {t:"Chin lifted high toward the back row", why:"A lifted chin tightens the front of the neck."}]},
   {id:"a1u3-q14", lesson:"a1u3-l3", level:2, q:"During long video calls, Carlos looks down at a laptop on his knees and his voice sounds tight. What is the most useful first change?", options:[
     {t:"Speak louder", why:"More volume adds strain; the posture is the cause."},
     {t:"Raise the screen to eye level and sit near the front of the chair", ok:true, why:"This lets his head balance and his breath move freely."},
     {t:"Do a two-minute power pose before each call to raise his confidence hormones", why:"A large study found no hormone effect from power poses. Posture helps through breath and less tension."},
     {t:"Lower his pitch", why:"Forcing a lower pitch can add strain."}]},
   {id:"a1u3-q15", lesson:"a1u3-l3", level:1, q:"Before a job interview, Ali has two minutes alone in a hallway. Which use of that time fits this lesson best?", options:[
     {t:"Stand in a wide “power pose” for two minutes to raise his hormones", why:"A larger 2015 study found no hormone effect. Posture helps the voice through breath and less tension."},
     {t:"Drop his shoulders, loosen his jaw and take slow, low breaths", ok:true, why:"These releases reduce tension near the voice box and make breathing easier."},
     {t:"Clench his fists and tighten his whole body to build energy", why:"Gripping adds tension, and tension reaches the voice."},
     {t:"Read his notes again as fast as he can", why:"Rushing adds tension; it does nothing for breath or posture."}]},
   {id:"a1u3-q16", lesson:"a1u3-l3", level:2, q:"Which tension sign goes with which release? “Teeth pressed together” goes with…", options:[
     {t:"…lifting the shoulders on a breath in, then dropping them", why:"That releases the shoulders, not the jaw."},
     {t:"…letting the jaw hang and massaging the cheeks", ok:true, why:"This releases the jaw muscles."},
     {t:"…small, slow nods and shakes of the head", why:"That releases the neck."},
     {t:"…standing on tiptoe for a few seconds", why:"That adds tension."}]},
   {id:"a1u3-q17", lesson:"a1u3-l3", level:3, q:"Mateo’s voice gets higher and thinner as his presentation goes on. A colleague notices his shoulders rise and he grips the clicker hard. What is the most likely link?", options:[
     {t:"His vocal folds are getting longer", why:"Their size doesn’t change during a talk."},
     {t:"Tension in the shoulders and hands spreads to the neck and voice", ok:true, why:"Tension near the larynx can make the voice tighter and higher."},
     {t:"The microphone is slowly changing his pitch as the room fills with people", why:"A microphone doesn’t raise pitch gradually."},
     {t:"He is speaking too slowly", why:"Pace doesn’t explain rising pitch and visible tension."}]},
   {id:"a1u3-q18", lesson:"a1u3-l3", level:1, q:"Why does this lesson say to keep release movements small and slow?", options:[
     {t:"Because fast movements look rude to others", why:"It is about safety and comfort, not manners."},
     {t:"So they stay safe for different bodies", ok:true, why:"Stop if anything hurts, and skip movements that don’t suit your body."},
     {t:"Because small movements change hormone levels", why:"Posture doesn’t work through hormones in this way."},
     {t:"Because large movements are only for actors", why:"The reason is safety, not who you are."}]},
   /* ---- Lesson 4 ---- */
   {id:"a1u3-q19", lesson:"a1u3-l4", level:1, q:"What is projection?", options:[
     {t:"Speaking as loudly as possible", why:"Projection is about carrying clearly, not maximum loudness."},
     {t:"Making the voice carry clearly to every listener", ok:true, why:"Projection carries the words clearly to everyone, including the back row."},
     {t:"Using slides on a projector so the back of the room can see", why:"That is a different meaning. Here the word is about the voice."},
     {t:"Speaking with a lower pitch", why:"Pitch is a different feature."}]},
   {id:"a1u3-q20", lesson:"a1u3-l4", level:2, q:"Nadia gives instructions to twenty hikers outdoors with no microphone. Which plan fits best?", options:[
     {t:"Her normal café voice, so that she doesn’t seem bossy or unfriendly to the group of hikers", why:"Outdoors, sound spreads away; a café voice won’t reach everyone."},
     {t:"Strong energy, open mouth, clear consonants, and a check that the back can hear", ok:true, why:"Open air and a group need strong projection, checked with listeners."},
     {t:"Shout from the throat", why:"Shouting from the throat strains the voice."},
     {t:"Speak very fast to finish before people get bored", why:"Speed makes instructions harder to catch."}]},
   {id:"a1u3-q21", lesson:"a1u3-l4", level:1, q:"Why should you ask a listener rather than trust your own ears about your volume?", options:[
     {t:"Your voice usually sounds louder to you than it does at the back of the room", ok:true, why:"You are closest to your own voice, so your judgment is off."},
     {t:"Listeners always want you to be louder", why:"Some may want you softer. Ask to find out."},
     {t:"You can’t hear your own voice at all while you are speaking to a group", why:"You can, but not the way the back row does."},
     {t:"Because microphones are always broken", why:"This isn’t about microphones."}]},
   {id:"a1u3-q22", lesson:"a1u3-l4", level:2, q:"A train announcement says: “The train to Riverside will leave from (platform nine).” The last words are hard to hear. What is this habit called?", options:[
     {t:"Uptalk", why:"Uptalk is a rise in pitch. Here the end fades."},
     {t:"Trailing off", ok:true, why:"The voice loses energy at the end of the sentence, where key information often is."},
     {t:"The Lombard effect", why:"That is raising the voice in noise."},
     {t:"Vocal fry", why:"Fry is a creaky sound, not fading volume."}]},
   {id:"a1u3-q23", lesson:"a1u3-l4", level:3, q:"Tunde tells students “be louder”, and they start pushing from the throat. Following the acting teacher in *Exploring Public Speaking*, what could he say instead?", options:[
     {t:"“Lower your pitch.”", why:"Pitch isn’t the issue; he wants breath energy, not a squeezed throat."},
     {t:"“Make it more urgent: you really need the back row to know this.”", ok:true, why:"The teacher talks about urgency and importance so that breath and volume follow naturally."},
     {t:"“Speak faster.”", why:"Speed doesn’t help a voice carry."},
     {t:"“Whisper, so that the whole room leans in and listens more carefully.”", why:"Whispering doesn’t carry and is an extreme to avoid."}]},
   {id:"a1u3-q24", lesson:"a1u3-l4", level:1, q:"Leo talks with a friend for an hour in a loud café. Afterwards his throat feels tired, though he never meant to speak loudly. What is the most useful advice?", options:[
     {t:"Next time, choose a quieter table or sit closer", ok:true, why:"People raise their voices in noise without deciding to (the Lombard effect). Less noise or less distance means less strain."},
     {t:"Speak even louder next time, so that the conversation ends sooner", why:"More loudness over noise adds strain. Reduce the noise or the distance instead."},
     {t:"Nothing: cafés make voices sound quieter than they are", why:"He really was speaking louder. Noise makes people raise their voices."},
     {t:"Lower his pitch as far as it goes", why:"Pitch isn’t the problem; the noise and the extra loudness are."}]},
   /* ---- Lesson 5 ---- */
   {id:"a1u3-q25", lesson:"a1u3-l5", level:1, q:"What is a monotone?", options:[
     {t:"A voice that is very low and deep", why:"A low voice can still move a lot. Monotone is about movement."},
     {t:"Speech that stays on nearly the same note", ok:true, why:"Staying near one note makes key points hard to hear."},
     {t:"A voice that is too loud for the room", why:"That is volume, not pitch movement."},
     {t:"Speaking in only one language", why:"That is a different meaning. Here the word is about pitch."}]},
   {id:"a1u3-q26", lesson:"a1u3-l5", level:2, q:"Lina reads a list: “We need flour, eggs, sugar…” and her voice stays up on “sugar”. What will listeners probably think?", options:[
     {t:"The list is complete", why:"A fall on the last item signals the end. Staying up suggests more is coming."},
     {t:"More items are coming", ok:true, why:"A rise or level pitch on the last item signals the list isn’t finished."},
     {t:"She is angry", why:"Pitch staying up doesn’t usually signal anger."},
     {t:"She is asking a question about sugar", why:"That is possible, but in a list the usual reading is that more is coming."}]},
   {id:"a1u3-q27", lesson:"a1u3-l5", level:1, q:"What is your habitual pitch?", options:[
     {t:"The highest note you can reach", why:"That is the top of your range."},
     {t:"The level you usually speak around", ok:true, why:"It is your usual speaking level; your range spreads around it."},
     {t:"The pitch you use only when nervous", why:"Nerves can raise pitch, but habitual pitch is your usual level."},
     {t:"The speed of your speech", why:"That is pace."}]},
   {id:"a1u3-q28", lesson:"a1u3-l5", level:2, q:"Which use of a fall at the end is most likely to make a project update sound certain?", options:[
     {t:"“We’ll finish by June ↗?”", why:"A rise can sound like a question or doubt."},
     {t:"“We’ll finish by June ↘.”", ok:true, why:"A clear fall signals a finished, certain point."},
     {t:"“We’ll finish… by… June…” with no pitch movement", why:"A flat delivery doesn’t signal certainty."},
     {t:"Whispering “June”", why:"Whispering makes it harder to hear."}]},
   {id:"a1u3-q29", lesson:"a1u3-l5", level:3, q:"A manager says a new hire’s vocal fry makes her “sound unprofessional”. Based on the 2014 PLOS ONE study and the lesson, which response is most accurate?", options:[
     {t:"Vocal fry damages the voice, so she must stop", why:"The study measured listeners’ judgments, not voice health."},
     {t:"Some listeners judge fry negatively, but that isn’t proof that she communicates badly", ok:true, why:"The study found negative ratings; such judgments can be unfair, and the speaker can choose what to change."},
     {t:"The 2014 study proved that vocal fry makes speech harder for listeners to understand", why:"It didn’t measure understanding."},
     {t:"Only men are judged for fry", why:"The study found the negative effect was stronger for young women’s voices."}]},
   {id:"a1u3-q30", lesson:"a1u3-l5", level:1, q:"In many varieties of English, how do *wh-* questions such as “Where do you work?” usually end?", options:[
     {t:"With a fall", ok:true, why:"Wh- questions usually fall; yes/no questions often rise."},
     {t:"With a high rise every time", why:"That is more typical of yes/no questions."},
     {t:"With no pitch movement", why:"Questions still have pitch movement."},
     {t:"With a whisper", why:"Whispering isn’t an intonation pattern."}]},
   /* ---- Lesson 6 ---- */
   {id:"a1u3-q31", lesson:"a1u3-l6", level:1, q:"How do you calculate words per minute from seconds?", options:[
     {t:"words × 60 ÷ seconds", ok:true, why:"For example, 104 words in 45 seconds is 104 × 60 ÷ 45, which is about 139 wpm."},
     {t:"words ÷ seconds", why:"That gives words per second. Multiply by 60."},
     {t:"seconds ÷ words × 60", why:"That is upside down."},
     {t:"words + seconds", why:"Adding doesn’t give a rate."}]},
   {id:"a1u3-q32", lesson:"a1u3-l6", level:2, q:"Bao reads a 90-word message in 30 seconds. What is his pace, and is it likely to feel rushed in a talk?", options:[
     {t:"90 wpm; on the slow side", why:"90 words in half a minute is 180 wpm."},
     {t:"180 wpm; likely rushed", ok:true, why:"90 × 60 ÷ 30 is 180, which is well above the 125–150 wpm that Rose gives for speeches."},
     {t:"3 wpm; very slow", why:"That is words per second. Multiply by 60."},
     {t:"150 wpm; ideal for any setting", why:"The calculation gives 180, and no single pace fits every setting."}]},
   {id:"a1u3-q33", lesson:"a1u3-l6", level:1, q:"You will give a talk in a hall. Which pace is a sensible starting target?", options:[
     {t:"About 60–80 wpm, slow and even all the way through", why:"That is much slower than typical speech and would sound dragging."},
     {t:"About 125–150 wpm, slower for key facts", ok:true, why:"Rose gives 125–150 wpm as typical for speeches, and numbers, names and the main point need extra time."},
     {t:"About 200 wpm, like a quick phone chat", why:"That is a conversation pace. An audience can’t interrupt to ask you to repeat."},
     {t:"As fast as you can while the words stay clear", why:"Clear words are not enough; listeners need time to take in each idea."}]},
   {id:"a1u3-q34", lesson:"a1u3-l6", level:2, q:"Why are conversations usually faster than talks?", options:[
     {t:"People in conversations are more nervous", why:"Nerves usually make talks faster, not conversations."},
     {t:"Conversation partners share context and can ask questions at any moment", ok:true, why:"An audience can’t interrupt, so a talk needs more time per idea."},
     {t:"Conversations use shorter words", why:"Word length isn’t the main reason."},
     {t:"Talks are always read from scripts, and reading aloud is naturally slower than talking", why:"Many talks aren’t scripted. The listener’s situation is the reason."}]},
   {id:"a1u3-q35", lesson:"a1u3-l6", level:3, q:"Olga has 5 minutes for a talk and a 900-word script. She speaks at about 140 wpm. What should she do?", options:[
     {t:"Speak at 180 wpm to fit it in", why:"Rushing is the most common pace problem; listeners can’t slow her down."},
     {t:"Cut the script to about 700 words", ok:true, why:"At 140 wpm, 5 minutes holds about 700 words. She should cut words instead of speaking faster."},
     {t:"Keep the script and skip all pauses", why:"Pauses help listeners; removing them makes the talk harder to follow."},
     {t:"Keep it as it is; 900 words fits 5 minutes at 140 wpm", why:"900 ÷ 140 is about 6.4 minutes, too long."}]},
   {id:"a1u3-q36", lesson:"a1u3-l6", level:1, q:"Many people in your audience use English as a second language. What should you change about your pace?", options:[
     {t:"Speed up a little, so the talk ends sooner", why:"Faster speech is harder to follow, especially in a second language."},
     {t:"Slow down slightly and leave space between ideas", ok:true, why:"A slightly slower pace with clear gaps helps everyone, including other native speakers."},
     {t:"Say every word at half your normal speed", why:"Very slow speech can sound dragging and unnatural. A slight slowdown with pauses works better."},
     {t:"Nothing, because pace doesn’t affect understanding", why:"Pace has a big effect on how easily people follow you."}]},
   /* ---- Lesson 7 ---- */
   {id:"a1u3-q37", lesson:"a1u3-l7", level:1, q:"What is a filled pause?", options:[
     {t:"A silent pause before a key point", why:"That is an emphatic pause, and it is silent."},
     {t:"A gap filled with a sound like “um”", ok:true, why:"These are fillers, also called vocalized pauses. Words like “you know” can fill a gap too."},
     {t:"A pause where you take a breath", why:"A breath pause is usually silent."},
     {t:"A pause on a recording that has been edited out", why:"That isn’t what the term means."}]},
   {id:"a1u3-q38", lesson:"a1u3-l7", level:2, q:"In which sentence is “like” a filler?", options:[
     {t:"“It looks like rain this afternoon.”", why:"Here “like” compares; it is part of the meaning."},
     {t:"“I’d like a coffee with milk, please.”", why:"Here “like” means “want”."},
     {t:"“So I was, like, really surprised by it.”", ok:true, why:"Here “like” fills a gap and adds no meaning."},
     {t:"“She runs like the wind.”", why:"Here “like” makes a comparison."}]},
   {id:"a1u3-q39", lesson:"a1u3-l7", level:2, q:"Aisha pauses after every single sentence in her talk, for about four seconds each time. What is the likely effect?", options:[
     {t:"Listeners feel more comfortable", why:"*Exploring Public Speaking* warns that pausing too often or too long can make listeners uncomfortable."},
     {t:"It may seem dramatic or unprepared, and listeners may feel uncomfortable", ok:true, why:"Pauses work best where the meaning needs them, and usually last a second or two."},
     {t:"It has no effect", why:"Pausing patterns strongly affect how a talk feels."},
     {t:"It makes her sound faster and more confident, because each sentence stands alone", why:"Long pauses make a talk feel slower."}]},
   {id:"a1u3-q40", lesson:"a1u3-l7", level:1, q:"What is the realistic goal for fillers in a talk?", options:[
     {t:"Zero fillers at all times, in every talk", why:"Everyone uses some fillers; zero is unrealistic."},
     {t:"Fewer fillers, and more silent pauses instead", ok:true, why:"A silent pause does the same job and sounds calmer."},
     {t:"Replace each “um” with “basically”", why:"That swaps one filler for another."},
     {t:"Speak faster so the fillers disappear", why:"Speaking faster usually adds fillers."}]},
   {id:"a1u3-q41", lesson:"a1u3-l7", level:3, q:"In a meeting, Femi says “um” before answering a hard question, and the others wait for him. Using Clark and Fox Tree’s research, how can you explain what happened?", options:[
     {t:"The “um” was meaningless noise", why:"Their research suggests these sounds have a job."},
     {t:"The “um” signaled a longer delay coming, so they kept the turn open", ok:true, why:"Clark and Fox Tree argued that “um” announces a major delay, which helps manage turns."},
     {t:"The others thought he was lying", why:"Their research doesn’t link “um” to lying."},
     {t:"Fillers always make people stop listening, so the others were waiting for him to stop", why:"Fillers become a problem when they distract; one “um” before a hard answer is normal."}]},
   {id:"a1u3-q42", lesson:"a1u3-l7", level:2, q:"What is a simple physical trick to turn an “um” into a silent pause?", options:[
     {t:"Close your lips after each phrase", ok:true, why:"It is hard to say “um” with closed lips, so the gap stays silent."},
     {t:"Look down at the floor while you think", why:"That doesn’t stop the sound, and breaks eye contact."},
     {t:"Speak a little louder", why:"Volume doesn’t remove fillers."},
     {t:"Hold your breath for five seconds", why:"That adds tension and an awkward gap."}]},
   /* ---- Lesson 8 ---- */
   {id:"a1u3-q43", lesson:"a1u3-l8", level:1, q:"In English, which word in a phrase usually gets the strongest stress?", options:[
     {t:"The first word of the phrase", why:"Position doesn’t decide it; meaning does."},
     {t:"New information, or a contrast", ok:true, why:"New and contrasting information usually carries the main stress."},
     {t:"The grammar words, like “the”", why:"Small grammar words usually stay light."},
     {t:"The longest word in the phrase", why:"Length doesn’t decide stress in this sense."}]},
   {id:"a1u3-q44", lesson:"a1u3-l8", level:2, q:"A: “Did you order the blue chairs?” B: “I ordered the green chairs.” Which word should B stress?", options:[
     {t:"I", why:"Who ordered isn’t in question."},
     {t:"ordered", why:"Ordering isn’t in question."},
     {t:"green", ok:true, why:"“Green” corrects “blue”: it is the contrast."},
     {t:"chairs", why:"Both people already said “chairs”."}]},
   {id:"a1u3-q45", lesson:"a1u3-l8", level:1, q:"Which tool is NOT one of the four tools for emphasis in this lesson?", options:[
     {t:"Pitch", why:"Pitch is one of the four tools."},
     {t:"Length", why:"Stretching the vowel is one of the tools."},
     {t:"Changing your accent", ok:true, why:"The four tools are pitch, length, loudness and a pause."},
     {t:"A pause before or after the word", why:"A pause before or after a word is one of the tools."}]},
   {id:"a1u3-q46", lesson:"a1u3-l8", level:2, q:"Kai reads: “The NEW office OPENS on MONDAY at the CORNER of MAIN STREET.” What is the main problem?", options:[
     {t:"Too many stressed words, so none stands out", ok:true, why:"One main stress per phrase works better."},
     {t:"He stresses too few words to be clear", why:"The problem is the opposite."},
     {t:"He should stress “the” and “of” as well", why:"Grammar words usually stay light."},
     {t:"Street names should never be stressed in English", why:"Key facts like a street name often deserve stress."}]},
   {id:"a1u3-q47", lesson:"a1u3-l8", level:3, q:"A nurse tells a patient: “Take one tablet in the morning, not two.” The patient hears “two tablets”. Which delivery would most help?", options:[
     {t:"Stress “Take” and “tablet”, so the patient knows it is about medicine", why:"These are known; the key contrast is the number."},
     {t:"Stress “one” and “two”, with a short pause before “not two”", ok:true, why:"The contrast between the numbers is the key information, so the numbers carry the stress and “not” stays light."},
     {t:"Say the sentence faster", why:"Speed makes the number harder to catch."},
     {t:"Stress “morning” only", why:"The time matters, but the misunderstanding is about the number."}]},
   {id:"a1u3-q48", lesson:"a1u3-l8", level:1, q:"Tomorrow you must read a paragraph aloud at a meeting. What is a good way to prepare the emphasis?", options:[
     {t:"Underline one key word in each phrase, then practice", ok:true, why:"Marking key words in advance makes emphasis deliberate, as the lesson suggests."},
     {t:"Read it once as fast as you can, to warm up", why:"Speed doesn’t help you choose which words to stress."},
     {t:"Plan to stress every word equally, so that you sound neutral and calm", why:"When everything is stressed, nothing stands out."},
     {t:"Memorize it so you don’t need to look down", why:"Memorizing doesn’t decide which words carry the meaning."}]},
   /* ---- Lesson 9 ---- */
   {id:"a1u3-q49", lesson:"a1u3-l9", level:1, q:"What is prosody?", options:[
     {t:"The study of rhythm and rhyme in poetry, and nothing to do with speech", why:"In speech, it means the music of the voice."},
     {t:"The pitch, loudness, pace, pauses and stress of speech together", ok:true, why:"Together these make up prosody, and vocal variety uses all of them."},
     {t:"Correct grammar", why:"Grammar is about word forms and order."},
     {t:"A type of microphone", why:"Prosody has nothing to do with equipment."}]},
   {id:"a1u3-q50", lesson:"a1u3-l9", level:2, q:"Sara’s story has a sad moment. Which delivery fits it best?", options:[
     {t:"Faster and louder, to keep the energy up", why:"That suits excitement, not sadness."},
     {t:"Slower and softer, then a short pause", ok:true, why:"The voice follows the meaning: a sad moment gets time and weight."},
     {t:"Exactly the same as the rest of the story", why:"That flattens the moment."},
     {t:"A high, bright voice to cheer people up", why:"That doesn’t match the meaning."}]},
   {id:"a1u3-q51", lesson:"a1u3-l9", level:1, q:"What are delivery cues?", options:[
     {t:"Notes on a script about how to say something", ok:true, why:"Examples are SLOW, a pause mark and an underline."},
     {t:"Signals from the audience that you should stop", why:"Those are audience reactions, not cues you write."},
     {t:"The slides you show during the talk", why:"Slides are visual aids."},
     {t:"Questions the audience asks at the end of a talk", why:"That is a different idea."}]},
   {id:"a1u3-q52", lesson:"a1u3-l9", level:2, q:"Which is an example of too much variety?", options:[
     {t:"Slowing down for a key number", why:"That variety follows the meaning."},
     {t:"A “sing-song” voice that rises and falls on every phrase", ok:true, why:"Constant big movement distracts listeners from the message."},
     {t:"A pause before the punchline", why:"That is useful variety."},
     {t:"A warmer, softer voice for a thank-you at the end of a long talk", why:"That follows the meaning."}]},
   {id:"a1u3-q53", lesson:"a1u3-l9", level:3, q:"Chen’s colleague says his talk was “clear but flat”. His recording shows the same speed and volume throughout. Which first step best combines this unit’s tools?", options:[
     {t:"Speak louder for the whole talk", why:"That changes one setting for the whole talk; it doesn’t add variety."},
     {t:"Mark key points with a few cues, then tell it to one person", ok:true, why:"This links variety to meaning and brings back conversational movement."},
     {t:"Add a joke every minute", why:"Content changes don’t fix flat delivery."},
     {t:"Speak faster throughout, so the talk sounds more energetic and modern", why:"Speed alone isn’t variety, and may make it harder to follow."}]},
   {id:"a1u3-q54", lesson:"a1u3-l9", level:1, q:"You are adding delivery cues to your note cards for a talk. Which approach fits the lesson?", options:[
     {t:"A cue on almost every line, so you never forget a change", why:"Too many marks become hard to read while you speak."},
     {t:"Only a few cues, at the moments that matter most", ok:true, why:"A few clear cues are easy to follow while you speak."},
     {t:"No cues at all; write the whole script in capitals instead", why:"Capitals make text harder to read, and they don’t tell you how to say it."},
     {t:"Cues on the first card only", why:"Cues help wherever a change matters, not only at the start."}]},
   /* ---- Lesson 10 ---- */
   {id:"a1u3-q55", lesson:"a1u3-l10", level:1, q:"At an event, you can choose your microphone. You want to walk and use your hands freely. Which is the easiest choice?", options:[
     {t:"A handheld microphone", why:"It needs more care: it has to stay the same distance from your mouth while you move and gesture."},
     {t:"A microphone fixed to the lectern", why:"It stays still, so you have to stay with it."},
     {t:"A clip-on microphone", ok:true, why:"It moves with you, so the distance to your mouth stays about the same."},
     {t:"Your laptop’s built-in microphone, placed on a table nearby", why:"It picks up the whole room and isn’t meant for a speaker who moves."}]},
   {id:"a1u3-q56", lesson:"a1u3-l10", level:2, q:"During a call, colleagues hear an echo of their own voices whenever Rosa’s microphone is on. What is the most likely cause?", options:[
     {t:"Rosa speaks too slowly", why:"Pace doesn’t cause echo."},
     {t:"Rosa uses laptop speakers, so their voices go back into her microphone", ok:true, why:"Headphones stop the sound from reaching the microphone."},
     {t:"Rosa’s pitch is too high", why:"Pitch doesn’t cause echo."},
     {t:"Rosa is sitting too close to her microphone, which makes everyone’s voice repeat", why:"Being close reduces room sound; it doesn’t cause this echo."}]},
   {id:"a1u3-q57", lesson:"a1u3-l10", level:1, q:"What causes a plosive pop?", options:[
     {t:"Air from sounds like p and b hitting the mic", ok:true, why:"That burst of air makes the thump. Angle the microphone slightly below or to the side."},
     {t:"Speaking too quietly into the microphone", why:"Pops come from air bursts, not quiet speech."},
     {t:"A loudspeaker feeding back into the microphone", why:"That causes feedback, which is a squeal, not a pop."},
     {t:"A weak internet connection during a call", why:"That causes dropouts, not pops."}]},
   {id:"a1u3-q58", lesson:"a1u3-l10", level:2, q:"Which room is likely to make your voice sound best on a laptop microphone?", options:[
     {t:"An empty room with bare walls and a tiled floor", why:"Hard surfaces make echo."},
     {t:"A bedroom with curtains, a bed and a full bookshelf", ok:true, why:"Soft things absorb echo."},
     {t:"A kitchen with the fan running", why:"The fan adds noise, and kitchens are often echoing."},
     {t:"A bathroom", why:"Bathrooms usually echo a lot."}]},
   {id:"a1u3-q59", lesson:"a1u3-l10", level:3, q:"At a conference, Bilal’s handheld microphone drifts to his chest when he gestures, and he walks in front of the loudspeakers. What two problems should he expect?", options:[
     {t:"His voice gets louder and deeper", why:"Moving away makes it quieter, not louder."},
     {t:"Quieter when the mic drops, and a feedback squeal near the loudspeakers", ok:true, why:"Distance changes loudness, and loudspeaker sound going back into the microphone causes feedback."},
     {t:"Plosive pops on every word, and the Lombard effect raising his pitch", why:"Pops come from being too close, not too far."},
     {t:"No problems: microphones adjust automatically", why:"Most don’t; steady distance is up to the speaker."}]},
   {id:"a1u3-q60", lesson:"a1u3-l10", level:1, q:"How loudly should you speak into a microphone?", options:[
     {t:"As loudly as possible", why:"Shouting into a microphone sounds harsh and can distort."},
     {t:"At a normal level, but with energy", ok:true, why:"The microphone does the work of making you louder."},
     {t:"In a whisper", why:"Whispering is hard to understand and strains the voice."},
     {t:"Louder at the start, then quieter", why:"Keep a steady level and distance."}]},
   /* ---- Lesson 11 ---- */
   {id:"a1u3-q61", lesson:"a1u3-l11", level:1, q:"What is vocal load?", options:[
     {t:"How heavy your larynx and vocal folds are", why:"It is about voice use, not weight."},
     {t:"How much and how hard you use your own voice", ok:true, why:"Hours of talking, loudness and noise all add to vocal load."},
     {t:"The total number of words in one speech", why:"Word count is part of it, but load is about total voice use."},
     {t:"The weight of the microphone you hold", why:"Vocal load has nothing to do with equipment."}]},
   {id:"a1u3-q62", lesson:"a1u3-l11", level:2, q:"Eun-ji’s voice has been hoarse for ten days after a cold, and it is slowly getting better. She has no other symptoms. According to the NIDCD guidance in this lesson, what applies?", options:[
     {t:"See a doctor immediately, because any hoarseness after a cold is an emergency that needs tests", why:"The NIDCD gives specific warning signs; ten days after a cold, slowly improving, isn’t one of them."},
     {t:"Rest, drink water, and see a doctor if it lasts over three weeks or warning signs appear", ok:true, why:"That matches the NIDCD guidance."},
     {t:"Whisper until it is better", why:"Whispering is an extreme the NIDCD advises avoiding."},
     {t:"Shout to “clear” the voice", why:"Shouting strains the voice."}]},
   {id:"a1u3-q63", lesson:"a1u3-l11", level:1, q:"What is a vocal nap?", options:[
     {t:"Sleeping with your mouth closed", why:"That is a different idea."},
     {t:"A short period of quiet rest during a long day of heavy talking", ok:true, why:"It gives the voice a rest."},
     {t:"A warm-up exercise", why:"A warm-up uses the voice; a vocal nap rests it."},
     {t:"Speaking very softly all day instead of at a normal volume", why:"A nap means silence, not soft talk."}]},
   {id:"a1u3-q64", lesson:"a1u3-l11", level:2, q:"Who gives voice therapy: exercises and changes in how you use your voice?", options:[
     {t:"A speech-language pathologist", ok:true, why:"SLPs give voice therapy."},
     {t:"A pharmacist", why:"Pharmacists advise on medicines, not voice therapy."},
     {t:"A sound technician", why:"Technicians handle equipment, not voice health."},
     {t:"An audiologist (a hearing specialist)", why:"Audiologists work mainly with hearing."}]},
   {id:"a1u3-q65", lesson:"a1u3-l11", level:3, q:"A call center worker has a rough voice most evenings. She clears her throat often, drinks only coffee at work, and uses laptop speakers in a noisy office. Which plan best fits the lesson?", options:[
     {t:"Whisper during every break, and drink hot tea with honey to coat the vocal folds", why:"Whispering is an extreme to avoid, and drinks don’t touch the folds."},
     {t:"Use a headset, drink water, take vocal naps, and see a doctor if hoarseness lasts over three weeks", ok:true, why:"This reduces vocal load, follows NIDCD tips, and keeps the warning signs in view."},
     {t:"Speak louder so customers hear her over the noise", why:"Straining over noise adds to the problem."},
     {t:"Clear her throat more often to keep it clean", why:"Repeated throat clearing is listed as a possible sign of a voice problem."}]},
   {id:"a1u3-q66", lesson:"a1u3-l11", level:1, q:"Your home is very dry in winter, and your voice often feels scratchy. Which step fits the advice in this lesson?", options:[
     {t:"Whisper for the rest of the day", why:"Whispering is one of the extremes the NIDCD advises avoiding."},
     {t:"Drink plenty of water, and use a humidifier at home", ok:true, why:"The NIDCD suggests both: water for the whole body, and moist air at about 30% humidity."},
     {t:"Drink hot tea with honey so that it coats and soothes the vocal folds", why:"Drinks never touch the vocal folds: they close when you swallow."},
     {t:"Speak louder to push through the scratchiness", why:"Pushing adds strain to a voice that is already tired."}]},
   /* ---- Lesson 12 ---- */
   {id:"a1u3-q67", lesson:"a1u3-l12", level:1, q:"When you adapt one passage to three settings, what changes?", options:[
     {t:"The words", why:"The words stay the same; the delivery changes."},
     {t:"Volume, pace, variety and the microphone setup", ok:true, why:"Delivery adapts to the room, the channel and the listeners."},
     {t:"Your accent", why:"Your accent stays yours."},
     {t:"Nothing, because a good reading works in every setting", why:"A hall, a call and a voice message need different delivery."}]},
   {id:"a1u3-q68", lesson:"a1u3-l12", level:2, q:"For a voice message, why does the lesson suggest repeating the key facts at the end?", options:[
     {t:"To make the message longer", why:"Length isn’t the goal."},
     {t:"Because listeners may be only half-listening on a phone, with no face to help", ok:true, why:"A short repeat helps people catch the day, time and place."},
     {t:"Because voice messages often cut off the first few seconds of what you say", why:"That isn’t the reason given."},
     {t:"To practice emphasis", why:"It is for the listener, not practice."}]},
   {id:"a1u3-q69", lesson:"a1u3-l12", level:2, q:"Which mark would you add to a script to show a long pause?", options:[
     {t:"/", why:"In this unit, / marks a place for a quick extra breath, not a long pause."},
     {t:"||", ok:true, why:"Two bars mark a longer pause."},
     {t:"↗", why:"That marks a rise in pitch."},
     {t:"SMILE", why:"That marks warmth."}]},
   {id:"a1u3-q70", lesson:"a1u3-l12", level:3, q:"Rania compares her two recordings. Her starting take was 36 seconds and her final take was 50 seconds. The numbers are now clear, but her volume still drops on the last words. What should she practice next?", options:[
     {t:"Speaking faster again", why:"The slower take made the numbers clear; going back would undo that."},
     {t:"Keeping energy to the last word, with a breath before the end of long sentences", ok:true, why:"Trailing off is her remaining issue; breath and energy at the end address it."},
     {t:"Changing her accent", why:"Accent isn’t the issue."},
     {t:"Nothing more: the comparison already shows she has finished improving her voice", why:"The comparison shows one clear next step."}]},
   {id:"a1u3-q71", lesson:"a1u3-l12", level:1, q:"What is the best way to judge your progress in this unit?", options:[
     {t:"How confident you felt", why:"Feelings help, but the recordings show what changed."},
     {t:"Compare the starting and final recordings point by point", ok:true, why:"Specific comparisons show real changes and next steps."},
     {t:"Count how many lessons you finished", why:"Finishing lessons isn’t the same as changing habits."},
     {t:"Ask friends whether your accent sounds more like a native speaker’s now", why:"The aim is clarity, not a different accent."}]},
   {id:"a1u3-q72", lesson:"a1u3-l12", level:2, q:"In the five-minute practice routine, why do you listen for only one thing on each recording?", options:[
     {t:"Because the Speaking Lab can only check one thing at a time on each recording", why:"It is about focus, not the tool."},
     {t:"One skill at a time makes the change clear and easier to practice", ok:true, why:"Trying to fix everything at once usually fixes nothing."},
     {t:"Because only one thing matters", why:"All the skills matter; you practice them one at a time."},
     {t:"To save time", why:"The reason is focus, not time."}]}
  ]
});

/* Visual Design · Unit 13 · Motion, slides and social media */
ICA.addUnit({
  id:"d1u13", track:"d1", n:13, title:"Motion, slides and social media", icon:"🎬",
  blurb:"Designs now move, play and scroll past on phones. You learn what motion is for, how timing and easing make it feel right, which of Disney’s twelve principles help on screens, how to set words in motion, slides that support a speaker, social formats and safe zones, thumbnails, short video with captions, and how to keep motion safe for everyone. The Design Lab makes still pictures, so you plan motion as frames, like an animator’s storyboard. You start and finish the unit by planning the same animated announcement.",
  goals:[
    "Explain what motion does in a design: feedback, change, direction, attention and story",
    "Plan motion as a storyboard of keyframes, and draw a short frame-by-frame animation",
    "Choose durations and easing for interface motion, and use the animation principles that fit screens",
    "Set words in motion so that people can still read them",
    "Design slides that support a speaker instead of competing with them",
    "Design posts for square, portrait and vertical formats, keeping key words out of safe zones",
    "Make thumbnails and covers that read at a tiny size and tell the truth",
    "Frame short phone videos and design captions people can read",
    "Follow the WCAG rules on flashing and motion, and design a reduced-motion version"
  ],
  read:[
    {book:"mdn", where:"Core learning modules → Accessibility → “Accessible multimedia”", note:"Free, from Mozilla. Captions, transcripts and descriptions for video and sound. Lessons 8 and 9 point to it."}
  ],
  sources:[
    {t:"Nielsen Norman Group: The Role of Animation and Motion in UX (Laubheimer, 2020)", url:"https://www.nngroup.com/articles/animation-purpose-ux/"},
    {t:"Nielsen Norman Group: Executing UX Animations: Duration and Motion Characteristics (Laubheimer, 2020)", url:"https://www.nngroup.com/articles/animation-duration/"},
    {t:"Material Design (2014–2017 guidelines): Duration and easing", url:"https://m1.material.io/motion/duration-easing.html"},
    {t:"W3C: Understanding Success Criterion 2.3.1 Three Flashes or Below Threshold", url:"https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html"},
    {t:"W3C: Understanding Success Criterion 2.3.3 Animation from Interactions", url:"https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html"},
    {t:"MDN: prefers-reduced-motion", url:"https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion"},
    {t:"ibisPaint: Create an animation (official tutorial)", url:"https://ibispaint.com/lecture/index.jsp?no=182"}
  ],
  checkpoint:["d1u13-q02","d1u13-q09","d1u13-q14","d1u13-q16","d1u13-q23","d1u13-q30","d1u13-q37","d1u13-q44","d1u13-q51","d1u13-q58","d1u13-q60"],
  lessons:[
  /* ===================== LESSON 1 · Why motion ===================== */
  {id:"d1u13-l1", title:"Why motion: what movement does in a design", minutes:70,
   hook:{q:"You tap “Send” in a chat app. The message slides up into the conversation. What does that small movement tell you?", options:["That the app noticed your tap, and where your message went","Nothing: it is only there to look modern","That the app is slow and needs time to load"], answer:0,
     reveal:"**It tells you what happened.** The slide shows that the app noticed your tap, and it shows where the message went. Good motion carries information, like a label or an arrow. This unit is about motion with a job, and about the places where motion meets people: slides, social posts, thumbnails and short videos."},
   goals:[
     "Plan a starting animated announcement in the Design Lab, to compare with at the end of the unit",
     "Name five jobs that motion does in a design",
     "Explain frames, frame rate, keyframes and in-betweens",
     "Plan a small interface animation as three keyframes"
   ],
   learn:[
    {h:"Designs that move", body:[
      {lead:"A poster stays still. A phone screen, a slide show, a social post and a video all change over time. Time becomes one more design material, like color or space."},
      "Earlier units taught you hierarchy, color, type, layout and screens. All of that still counts when things move. This unit adds what changes: order, speed and duration. It also covers the formats where moving designs appear most.",
      {ol:["Why motion","Timing and easing","The principles of animation","Kinetic type: words that move","Slides that support a speaker","Social media formats and safe zones","Thumbnails and covers","Short video: framing and captions","Motion and accessibility","Practice: plan the announcement and make its frames","Practice: make it move and test it"]},
      "The Design Lab makes still pictures. So you plan motion the way animators do: as a series of **frames**, saved one by one. For real animation, you will use the frame-by-frame tools in **ibisPaint X**, the track’s drawing app, or a free computer app."
    ]},
    {h:"Your starting announcement", body:[
      "Before you learn anything new, plan one short animation. In lesson 10 you will do the same task again, and the Design Lab will show the two versions side by side. Don’t study first. Do what feels right to you today.",
      {lab:"design", tool:"poster", task:"d1u13-l1-s0", start:"social-square", textLabel:"Your brief", t:"Starting task: an animated announcement",
       prompt:"Plan a short animated announcement for phone stories as three frames. Save each frame as a version, and mark the last frame ★ best. Work quickly and don’t polish.",
       text:"**Starting task: an animated announcement, planned as frames.**\n\nNgozi Eze runs a free Repair Café in the library hall. Volunteers fix lamps, bikes, clothes and toys. After a break, the café is starting again, and Ngozi wants a short animated announcement for phone stories (tall, 9:16).\n\nThe lab opens the café’s square post. Under **Page and grid**, set **Format** to **Story (1080 × 1920 px)**. The blocks stretch to fit; move and resize them as you like. Tap **Safe zones**: the shaded bands at the top and bottom are where phone apps put their own buttons and names, so keep words out of them.\n\n**It must say:** Repair Café · Sunday, June 7 · 1 to 4 p.m. · Library hall · Free.\n\nTo leave a block out of a frame, select it and tap **Hide**, beside **🗑 Delete**. It stays under **Layers**: tap its name there to select it again, and tap **Hide** again to bring it back.\n\n**Your task:** plan the animation as three moments.\n1. Make the first moment. Tap **☆ Save**, and type **Frame 1** in the version’s name box.\n2. Change the page into the next moment. Save it as **Frame 2**.\n3. Make the last moment, the one that stays on screen. It must show the whole message. Save it as **Frame 3**, and tap **☆ Mark best** on it.\n\nIn a note on paper, write what moves between the frames. Work quickly; you will plan this announcement again in lesson 10.",
       rubric:["Each frame has one main message, and the three frames tell a short story in order","The last frame shows the whole message: what, when, where and that it is free","With Safe zones on, no key words are in the shaded bands","All text shows ✓ for contrast in the lab","Nothing in my plan flashes, and each movement has a job","I saved three frames and marked the last one ★ best"]},
      "Keep your first version, even if you don’t like it. It shows where you started."
    ]},
    {h:"Five jobs for motion", body:[
      "Page Laubheimer of the Nielsen Norman Group, a company that studies how people use screens, sorted the useful kinds of interface motion into a few jobs (2020). Here they are with one more job that matters in posts and videos: telling a story.",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="m13a" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L6 3 L0 6 Z"/></marker></defs><rect class="d-panel" x="10" y="10" width="150" height="70" rx="8" stroke-width="1.5"/><rect class="d-inkf" x="24" y="40" width="60" height="22" rx="11"/><circle class="d-gold" cx="70" cy="51" r="14" stroke-width="2" opacity="0.8"/><text x="100" y="40" class="s">tap →</text><text x="100" y="56" class="s">it reacts</text><text x="85" y="98" text-anchor="middle" font-weight="bold">1 Feedback</text><rect class="d-panel" x="180" y="10" width="150" height="70" rx="8" stroke-width="1.5"/><rect class="d-soft" x="194" y="38" width="44" height="24" rx="12" stroke-width="1.5"/><path class="d-ink" d="M244 50 H268" stroke-width="2" marker-end="url(#m13a)"/><rect class="d-sage" x="274" y="38" width="44" height="24" rx="12" stroke-width="1.5"/><text x="255" y="98" text-anchor="middle" font-weight="bold">2 Change of state</text><rect class="d-panel" x="10" y="116" width="150" height="70" rx="8" stroke-width="1.5"/><rect class="d-soft" x="22" y="128" width="50" height="46" stroke-width="1.5"/><rect class="d-inkf" x="96" y="128" width="50" height="46"/><path class="d-ink" d="M90 151 H76" stroke-width="2" marker-end="url(#m13a)"/><text x="85" y="204" text-anchor="middle" font-weight="bold">3 Where am I going?</text><rect class="d-panel" x="180" y="116" width="150" height="70" rx="8" stroke-width="1.5"/><circle class="d-rose" cx="255" cy="151" r="16" stroke-width="2"/><circle class="d-ink" cx="255" cy="151" r="26" stroke-width="1" stroke-dasharray="3 3" fill="none"/><text x="255" y="204" text-anchor="middle" font-weight="bold">4 Attention</text><text x="170" y="236" text-anchor="middle" font-weight="bold">5 Story: one thing after another</text></svg>', alt:"Four small panels. 1 Feedback: a button with a fingertip circle on it; it reacts to the tap. 2 Change of state: a gray pill changes into a green pill. 3 Where am I going: a new dark panel slides in from the right over a light one. 4 Attention: a dot with a dashed ring pulsing around it. Under them: 5 Story, one thing after another.", cap:"Motion with a job carries information. Motion without one is noise."}
    ]},
    {h:"The five jobs in detail", body:[
      {list:[
        "**Feedback.** A button dips when you press it; a heart grows when you like a post. The motion says “I noticed you.”",
        "**Change of state.** A “Play” icon turns into “Pause”; a spinner shows that something is loading. Motion shows that something changed, and what it changed into.",
        "**Where am I going?** A new screen slides in from the right when you go forward, and back to the right when you return. People build a map of the app in their heads.",
        "**Attention.** One small pulse can point to a new message. This job is the most dangerous, because motion pulls the eye whether people want it or not.",
        "**Story.** In posts, slides and videos, motion decides the order in which people meet each idea: first the question, then the answer."
      ]},
      "Laubheimer also warns that motion should usually be brief and subtle, and that motion added only for “delight” soon becomes annoying."
    ]},
    {h:"Motion is still pictures, shown fast", body:[
      "Every animation you have seen is a series of still pictures called **[[animation-frame|frames]]**, shown one after another. When they change fast enough, the brain sees smooth movement. Unit 3 met this effect as **[[apparent-movement|apparent movement]]**: two lights that flash one after the other seem to be one light that moves.",
      "The **[[frame-rate|frame rate]]** is how many frames are shown each second, written **fps** (frames per second). Cinema film runs at 24 fps. Hand-drawn cartoons were often drawn “on twos”: each drawing was held for two film frames, so there were 12 drawings each second. Phones and computers often draw their own interface animations at 60 fps or more.",
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="10" y="20" width="60" height="60" stroke-width="1.5"/><circle class="d-rose" cx="26" cy="64" r="9" stroke-width="1.5"/><rect class="d-panel" x="76" y="20" width="60" height="60" stroke-width="1.5"/><circle class="d-rose" cx="100" cy="48" r="9" stroke-width="1.5"/><rect class="d-panel" x="142" y="20" width="60" height="60" stroke-width="1.5"/><circle class="d-rose" cx="172" cy="36" r="9" stroke-width="1.5"/><rect class="d-panel" x="208" y="20" width="60" height="60" stroke-width="1.5"/><circle class="d-rose" cx="244" cy="48" r="9" stroke-width="1.5"/><rect class="d-panel" x="274" y="20" width="60" height="60" stroke-width="1.5"/><circle class="d-rose" cx="318" cy="64" r="9" stroke-width="1.5"/><text x="40" y="100" text-anchor="middle" class="s">1</text><text x="106" y="100" text-anchor="middle" class="s">2</text><text x="172" y="100" text-anchor="middle" class="s">3</text><text x="238" y="100" text-anchor="middle" class="s">4</text><text x="304" y="100" text-anchor="middle" class="s">5</text><text x="170" y="128" text-anchor="middle">Five still frames. Shown fast,</text><text x="170" y="145" text-anchor="middle">the ball seems to fly in an arc.</text></svg>', alt:"Five square frames in a row, numbered 1 to 5. A ball starts low on the left, rises to the top in frame 3 and comes down low on the right in frame 5.", cap:"An animation is a row of still pictures. The movement happens in the viewer’s eyes and brain."},
      {key:"A designer who plans motion is planning a series of still pictures, plus the time between them."}
    ]},
    {h:"Keyframes and in-betweens", body:[
      "Animators don’t draw every frame first. They draw the important moments, then fill the gaps.",
      {list:[
        "A **[[keyframe]]** is a frame that shows an important moment: where a movement starts, where it ends, or where it changes direction.",
        "**[[in-betweening|In-betweens]]** are the frames between two keyframes. In old animation studios, assistants drew them by hand. Today, apps can make them for you; this is often called **tweening**."
      ]},
      {fig:'<svg viewBox="0 0 340 130"><rect class="d-ink" x="10" y="20" width="70" height="70" stroke-width="2.5"/><rect class="d-inkf" x="20" y="64" width="40" height="16" rx="8"/><rect class="d-panel" x="96" y="30" width="50" height="50" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-panel" x="160" y="30" width="50" height="50" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-ink" x="226" y="20" width="70" height="70" stroke-width="2.5"/><rect class="d-inkf" x="236" y="30" width="50" height="16" rx="8"/><text x="45" y="110" text-anchor="middle" font-weight="bold">Key 1</text><text x="153" y="110" text-anchor="middle" class="s">in-betweens</text><text x="261" y="110" text-anchor="middle" font-weight="bold">Key 2</text></svg>', alt:"A keyframe with a bar at the bottom, then two dashed, empty frames labeled in-betweens, then a keyframe with the bar at the top.", cap:"You design the keyframes. The in-betweens follow from them."},
      "This is why the Design Lab is enough for planning: each saved version can be one keyframe. In lesson 2 you will learn how the spacing of in-betweens makes motion feel heavy, light, quick or calm."
    ]},
    {h:"Spot motion on your phone", body:[
      {h:"Your turn 1"},
      "Use your phone as you normally would, and watch what moves.",
      {ol:[
        "Open three apps you use often: for example a chat app, a map and a store.",
        "Find five things that move: a button, a menu, a loading sign, a screen change, an icon.",
        "For each one, write which job it does: feedback, change of state, where am I going, attention, or story. Write “none” if it has no job.",
        "Mark the one that helped you most, and the one that annoyed you or slowed you down."
      ]},
      "An example answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Chat app: the message slides up after Send. Job: feedback; it shows where my message went.\nChat app: three dots bounce while my friend types. Job: change of state.\nMap: the map zooms smoothly to my search result. Job: where am I going.\nStore app: a red dot pops onto the cart icon. Job: attention.\nStore app: the home page has a big banner that slides every few seconds. Job: none for me; it pulled my eyes away while I was reading.\nMost helpful: the map zoom. Most annoying: the sliding banner.", label:"Example answer to Your turn 1"},
      "Your list will be different. Notice that motion you didn’t ask for, such as a sliding banner, is the kind people find annoying. Lesson 9 shows that it can also make some people unwell."
    ]},
    {h:"A flipbook on paper", body:[
      {h:"Your turn 2"},
      "Make the oldest kind of animation: a flipbook. You need a small notebook or a stack of sticky notes, and a pen.",
      {ol:[
        "On the last page, near the bottom corner, draw a small ball on the ground.",
        "On the page before it, draw the ball a little higher and a little to the right. You can see the last drawing through the paper; use it as a guide.",
        "Keep going for 8 to 12 pages: up to a high point, then down again.",
        "Hold the stack with one hand and flip the corners with your thumb, from the back to the front. Then film it with your phone if you like."
      ]},
      "Notice what happens if the drawings are far apart, or very close together. Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What learners often find in Your turn 2.**",
      {list:[
        "Where the drawings are far apart, the ball seems to jump or move fast. Where they are close together, it moves slowly.",
        "A ball that moves the same distance on every page looks mechanical. Real balls slow down near the top. Lesson 2 calls this **easing**.",
        "With fewer than about 8 pages, the movement is too short to see. More drawings make it smoother, but take longer to draw."
      ]},
      "Seeing the next and the last drawing through the paper is a real technique. Drawing apps copy it with **onion skin**, which lesson 3 uses in ibisPaint X."
    ]},
    {h:"Plan motion as a storyboard", body:[
      "When people plan a talk, they often sketch a [[storyboard]]: one box per slide. For motion, a **[[motion-storyboard|motion storyboard]]** has one box per keyframe, and four notes under each box:",
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="m13b" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L6 3 L0 6 Z"/></marker></defs><rect class="d-panel" x="10" y="10" width="90" height="120" rx="6" stroke-width="1.5"/><rect class="d-inkf" x="22" y="100" width="66" height="18" rx="9"/><rect class="d-panel" x="125" y="10" width="90" height="120" rx="6" stroke-width="1.5"/><rect class="d-inkf" x="140" y="102" width="60" height="14" rx="7"/><rect class="d-panel" x="240" y="10" width="90" height="120" rx="6" stroke-width="1.5"/><rect class="d-sage" x="252" y="100" width="66" height="18" rx="9" stroke-width="1.5"/><path class="d-ink" d="M103 70 H120" stroke-width="2" marker-end="url(#m13b)"/><path class="d-ink" d="M218 70 H235" stroke-width="2" marker-end="url(#m13b)"/><text x="55" y="150" text-anchor="middle" font-weight="bold">Key 1</text><text x="170" y="150" text-anchor="middle" font-weight="bold">Key 2</text><text x="285" y="150" text-anchor="middle" font-weight="bold">Key 3</text><text x="55" y="168" text-anchor="middle" class="s">Ready</text><text x="170" y="168" text-anchor="middle" class="s">Pressed</text><text x="285" y="168" text-anchor="middle" class="s">Booked</text><text x="170" y="196" text-anchor="middle" class="s">Under each box: what we see · what moves</text><text x="170" y="214" text-anchor="middle" class="s">· how long it takes · why it moves</text></svg>', alt:"Three phone-shaped boxes with arrows between them, labeled Key 1 Ready, Key 2 Pressed, Key 3 Booked. In Key 2 the button is slightly smaller; in Key 3 it is green. A note says that under each box you write what we see, what moves, how long it takes and why it moves.", cap:"A motion storyboard: one box per keyframe, with four short notes under each."},
      {list:[
        "**What we see:** the picture at this moment.",
        "**What moves:** which part changes, and how (slides, fades, grows).",
        "**How long:** the time from this keyframe to the next.",
        "**Why:** which of the five jobs the movement does. If you can’t name one, cut the movement."
      ]},
      {tip:"Sketch storyboards small and fast, like the [[thumbnail-sketch|thumbnail sketches]] from Unit 1. Six rough boxes beat one polished frame."}
    ]},
    {h:"Keyframes in the lab", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u13-l1-s3", start:"app-screen", textLabel:"Your brief", t:"Your turn 3: three keyframes for a button",
       prompt:"Plan the feedback for a Reserve button as three keyframes: ready, pressed and booked. Save each one as a named version, then compare the first and the last.",
       text:"**Three keyframes for a button.**\n\nThe lab opens a booking screen for Lantern Noodle Bar. When someone taps **Reserve**, the button should react, then show that the table is booked.\n\n1. **Key 1, Ready.** Select the gray Reserve pill and set its **Fill** to #1F5F5B. Tap the pill again to select its word, and make the word white (#FFFFFF). Tap **☆ Save** and name the version **Key 1 Ready**.\n2. **Key 2, Pressed.** Select the pill again. Set its **Fill** to a darker #174845, its **Width** to 330 and then its **X** to 30, so it looks pressed in a little. (Type them in this order: the word on the pill then stays centered.) Save as **Key 2 Pressed**.\n3. **Key 3, Booked.** Set the pill’s **Fill** to #2E7D4F and its **Width** and **X** back to 350 and 20. Tap the word on the pill (if the pill is still selected, one more tap selects the word), and change it to **Booked for 7:30 p.m.** Save as **Key 3 Booked**.\n4. Under **Saved versions**, use **Compare with…** to compare Key 1 with Key 3.\n\nOn paper, write one line under each key: what moves, and why.",
       rubric:["I saved three versions named Key 1 Ready, Key 2 Pressed and Key 3 Booked","The pressed key changes only a little (shade and size), not a big jump","The last key says what happened in words, not only with a color","The words on the button show ✓ for contrast in every key","I wrote what moves and why under each key"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Key 1 Ready: pill #1F5F5B, white “Reserve” (7.38 : 1). What moves: nothing yet. Why: it waits for a tap.\nKey 2 Pressed: pill #174845, 330 px wide (10.25 : 1). What moves: the pill darkens and shrinks a little, in about 0.1 seconds. Why: feedback, “I noticed your tap.”\nKey 3 Booked: pill #2E7D4F, “Booked for 7:30 p.m.” (5.05 : 1). What moves: the pill turns green and the words change, in about 0.2 seconds. Why: change of state, “it worked.”", label:"Model answer to Your turn 3"},
      "Notice that Key 3 doesn’t rely on green alone. The words say “Booked”, so people who can’t tell green from gray still know what happened (Unit 4, [[color-vision-deficiency|color vision deficiency]])."
    ]},
    {h:"When not to move", body:[
      "Motion has costs, even when it looks good:",
      {list:[
        "**It pulls attention.** People’s eyes are drawn to movement. A moving banner beside an article competes with the article, the way a loud color competes with a headline.",
        "**It takes time.** An animation that people must wait for, every time, slows every task.",
        "**It can make people unwell.** Large movements, zooms and flashing can cause dizziness, nausea or, in rare cases, seizures. Lesson 9 shows the rules.",
        "**It needs a still version.** Some people turn motion off on their devices, and screenshots and printouts are always still. The message must still work."
      ]},
      "**[[decorative-motion|Decorative motion]]** moves only to look lively. **[[functional-motion|Functional motion]]** does one of the five jobs. Designers keep the first rare and small, and plan the second with care.",
      {key:"Ask of every movement: what job does it do? If the answer is “none”, leave it still."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Adding motion because the app offers it","Give every movement one of the five jobs"],["Moving many things at once","Move one thing at a time, in a clear order"],["Hiding the message in a frame that flies past","Make the last frame hold the whole message"],["Planning only the first and last picture","Sketch every keyframe, with what moves and how long"],["Using motion to grab attention again and again","Use attention motion once, for something that matters"]]}
    ]},
    {h:"Key words", body:[
      {terms:["motion-design","functional-motion","decorative-motion","apparent-movement"]}
    ]},
    {h:"Key words: frames", body:[
      {terms:["animation-frame","frame-rate","keyframe","in-betweening","motion-storyboard"]}
    ]}
   ],
   try:[
    {id:"d1u13-l1-x1", after:3, type:"match", q:"Match each movement to the job it does.", pairs:[["A heart grows when you tap it","Feedback","It shows the tap was noticed."],["A Play icon turns into Pause","Change of state","It shows what the button now does."],["A new screen slides in from the right","Where am I going?","It shows you moved forward."],["A dot pulses once on a new message","Attention","It points to something new."]]},
    {id:"d1u13-l1-x2", after:4, type:"mcq", q:"Cartoons drawn “on twos” for 24 fps film show how many different drawings each second?", options:[
      {t:"12", ok:true, why:"Each drawing is held for two of the 24 frames."},
      {t:"24", why:"That is the film’s frame rate; on twos, each drawing fills two frames."},
      {t:"48", why:"That would need two drawings per frame."},
      {t:"Only 2", why:"“Twos” means each drawing lasts two frames, not two drawings a second."}
    ]},
    {id:"d1u13-l1-x3", after:5, type:"mcq", q:"What is a keyframe?", options:[
      {t:"A frame showing an important moment, like a move’s end", ok:true, why:"Yes. A keyframe shows an important moment, and the in-betweens fill the gaps between keyframes."},
      {t:"Any of the many frames that come in the middle of a movement", why:"Those are usually in-betweens."},
      {t:"The first frame of every video", why:"A first frame can be a keyframe, but so can many others."},
      {t:"A frame with a key or lock symbol", why:"The word means an important frame, not a picture of a key."}
    ]},
    {id:"d1u13-l1-x4", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 110"><rect class="d-ink" x="10" y="20" width="60" height="60" stroke-width="2.5"/><circle class="d-rose" cx="26" cy="64" r="8" stroke-width="1.5"/><rect class="d-panel" x="80" y="20" width="60" height="60" stroke-width="1" stroke-dasharray="3 3"/><circle class="d-rose" cx="110" cy="50" r="8" stroke-width="1.5"/><rect class="d-panel" x="150" y="20" width="60" height="60" stroke-width="1" stroke-dasharray="3 3"/><circle class="d-rose" cx="180" cy="38" r="8" stroke-width="1.5"/><rect class="d-ink" x="220" y="20" width="60" height="60" stroke-width="2.5"/><circle class="d-rose" cx="250" cy="34" r="8" stroke-width="1.5"/><text x="40" y="100" text-anchor="middle" class="s">A</text><text x="110" y="100" text-anchor="middle" class="s">B</text><text x="180" y="100" text-anchor="middle" class="s">C</text><text x="250" y="100" text-anchor="middle" class="s">D</text></svg>', alt:"Four frames, A to D. A and D have thick outlines; B and C have thin dashed outlines. A ball rises from low left in A to high in D.", q:"In this strip, which frames are the in-betweens?", options:[
      {t:"A and D", why:"These start and end the move: they are the keyframes."},
      {t:"B and C", ok:true, why:"They fill the gap between the two keyframes, A and D."},
      {t:"Only D", why:"D is where the move ends, so it is a keyframe."},
      {t:"All four", why:"A and D are the important moments, so they are keyframes."}
    ]},
    {id:"d1u13-l1-x5", after:10, type:"order", q:"Put the four notes of a motion storyboard box in the order this lesson gives them.", items:[
      {t:"What we see", why:"First, you note the picture at this moment."},
      {t:"What moves", why:"Then you note which part changes, and how."},
      {t:"How long", why:"Then you note the time to the next keyframe."},
      {t:"Why", why:"Last, you note the job the motion does. If it has no job, cut the movement."}
    ]},
    {id:"d1u13-l1-x6", after:13, type:"sort", q:"Sort each movement: functional or decorative?", buckets:["Functional","Decorative"], items:[
      {t:"A spinner while a payment is processed", b:0, why:"It shows a change of state: wait, it is working."},
      {t:"A logo that spins all the time in a page corner", b:1, why:"It moves only to look lively."},
      {t:"A menu that slides out from the button you tapped", b:0, why:"It shows where the menu came from."},
      {t:"Stars that twinkle behind a sign-up form", b:1, why:"They do no job and pull eyes from the form."},
      {t:"A form field that shakes once after a wrong code", b:0, why:"It gives feedback: something in this field needs fixing. A written message should explain it too."}
    ]},
    {id:"d1u13-l1-x7", after:13, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="30" y="24" width="110" height="140" rx="10" stroke-width="2"/><rect class="d-softf" x="42" y="40" width="80" height="8"/><rect class="d-softf" x="42" y="56" width="86" height="6"/><rect class="d-softf" x="42" y="68" width="70" height="6"/><rect class="d-softf" x="42" y="80" width="84" height="6"/><rect class="d-rose" x="42" y="104" width="86" height="40" stroke-width="1.5"/><text x="85" y="128" text-anchor="middle" class="s">moving ad</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="200" y="24" width="110" height="140" rx="10" stroke-width="2"/><rect class="d-softf" x="212" y="40" width="80" height="8"/><rect class="d-softf" x="212" y="56" width="86" height="6"/><rect class="d-softf" x="212" y="68" width="70" height="6"/><rect class="d-softf" x="212" y="80" width="84" height="6"/><rect class="d-soft" x="212" y="104" width="86" height="40" stroke-width="1.5"/><text x="255" y="128" text-anchor="middle" class="s">still ad</text></svg>', alt:"Two article screens with the same text. In A, a box below the text is labeled moving ad. In B, the same box is labeled still ad.", q:"People came to read the article. Which screen makes reading easier?", options:[
      {t:"A", why:"Movement pulls attention from the article people came to read."},
      {t:"B", ok:true, why:"The eye is drawn to movement, so a still box competes less with the text."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A motion diary", how:["For one day, note three movements on screens that helped you, and three that got in your way.","For each one, name its job, or write “none”."]},
     {t:"A flipbook for someone", how:["Make a short flipbook for a child, a friend or yourself: a jumping animal, a growing plant, a name that writes itself.","Flip it, then film it if you like."]},
     {t:"Reflect", how:["Which of the five jobs do you see most often?","Did any movement make you wait without helping you?"]}
   ], proof:"A saved starting announcement (three frames), your motion notes from Your turn 1, a flipbook, and three saved keyframes for the Reserve button."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional background. Motion uses the same elements; this section names them."}],
   sources:[
     {t:"Nielsen Norman Group: The Role of Animation and Motion in UX (Laubheimer, 2020)", url:"https://www.nngroup.com/articles/animation-purpose-ux/"}
   ]
  },
  /* ===================== LESSON 2 · Timing, easing and the principles ===================== */
  {id:"d1u13-l2", title:"Timing and easing", minutes:60,
   hook:{q:"Two menus slide open over the same distance. One takes 0.2 seconds, the other 1.5 seconds. How does the slow one feel after you open it ten times?", options:["Like waiting: it slows you down","Calmer and more polite","The same as the fast one"], answer:0,
     reveal:"**Like waiting.** A movement that charms once becomes a delay when you meet it every day. Speed is a design choice, and so is the way a movement starts and stops. This lesson gives you numbers to start from."},
   goals:[
     "Choose a duration for interface motion from published guidance",
     "Explain linear motion, ease-out, ease-in and ease-in-out, and when to use each",
     "Plan eased motion as keyframes with numbers",
     "Choose a duration and an easing for real moments in an app"
   ],
   learn:[
    {h:"Speed is a design choice", body:[
      {lead:"Two things decide how a movement feels: how long it takes (its duration) and how its speed changes along the way (its easing)."},
      "Lesson 1 showed that motion is a row of frames. The time between the first and the last keyframe is the **[[motion-duration|duration]]**. The spacing of the in-betweens decides the **[[easing]]**: whether the movement starts fast, ends fast, or keeps one speed.",
      "Both are small numbers, often under half a second. But people feel them at once: too fast looks like a jump, too slow feels like waiting."
    ]},
    {h:"How long should it take?", body:[
      "There is no single right duration, but there is well-tested guidance for interface motion.",
      {list:[
        "Page Laubheimer of the Nielsen Norman Group (2020) advises that most interface animations last **100 to 500 milliseconds** (ms). A millisecond is a thousandth of a second, so that is 0.1 to 0.5 seconds. Small feedback, such as a checkbox, needs about 100 ms; bigger screen changes about 200 to 300 ms. He notes that animations are far more often too long than too short.",
        "Google’s Material Design guidelines (the 2014–2017 version) gave similar numbers: about **300 ms** for typical phone transitions, **225 ms** for things entering and **195 ms** for things leaving. On desktop computers, movements should be faster and simpler: **150 to 200 ms**. The guidelines warned that transitions over 400 ms may feel too slow."
      ]},
      {table:[["Movement","A good starting duration"],["Button or checkbox feedback","About 100 ms"],["Menu, card or message appearing","About 200–300 ms"],["Something leaving the screen","A little shorter than entering"],["A large change across a big screen","Up to about 400 ms"]]},
      "Two more rules from the same sources: **the more often people see a movement, the shorter and quieter it should be**, and **a movement that travels farther may need a little more time** to stay smooth.",
      {tip:"Posts, slides and videos are different. There, words and pictures must stay still long enough to be read. Lesson 4 covers those longer times."}
    ]},
    {h:"Easing: how speed changes", body:[
      "Real objects don’t start or stop instantly. A car speeds up from a red light and slows before it stops. **Easing** copies this. There are four common kinds:",
      {fig:'<svg viewBox="0 0 340 236"><text x="10" y="22" font-weight="bold">Linear</text><line class="d-ink" x1="10" y1="40" x2="330" y2="40" stroke-width="1"/><circle class="d-inkf" cx="20" cy="40" r="5"/><circle class="d-inkf" cx="82" cy="40" r="5"/><circle class="d-inkf" cx="144" cy="40" r="5"/><circle class="d-inkf" cx="206" cy="40" r="5"/><circle class="d-inkf" cx="268" cy="40" r="5"/><circle class="d-inkf" cx="320" cy="40" r="5"/><text x="10" y="76" font-weight="bold">Ease-out (decelerate)</text><line class="d-ink" x1="10" y1="94" x2="330" y2="94" stroke-width="1"/><circle class="d-sage" cx="20" cy="94" r="5" stroke-width="1.5"/><circle class="d-sage" cx="166" cy="94" r="5" stroke-width="1.5"/><circle class="d-sage" cx="255" cy="94" r="5" stroke-width="1.5"/><circle class="d-sage" cx="301" cy="94" r="5" stroke-width="1.5"/><circle class="d-sage" cx="318" cy="94" r="5" stroke-width="1.5"/><circle class="d-sage" cx="320" cy="94" r="5" stroke-width="1.5"/><text x="10" y="130" font-weight="bold">Ease-in (accelerate)</text><line class="d-ink" x1="10" y1="148" x2="330" y2="148" stroke-width="1"/><circle class="d-rose" cx="20" cy="148" r="5" stroke-width="1.5"/><circle class="d-rose" cx="22" cy="148" r="5" stroke-width="1.5"/><circle class="d-rose" cx="39" cy="148" r="5" stroke-width="1.5"/><circle class="d-rose" cx="85" cy="148" r="5" stroke-width="1.5"/><circle class="d-rose" cx="174" cy="148" r="5" stroke-width="1.5"/><circle class="d-rose" cx="320" cy="148" r="5" stroke-width="1.5"/><text x="10" y="184" font-weight="bold">Ease-in-out (standard)</text><line class="d-ink" x1="10" y1="202" x2="330" y2="202" stroke-width="1"/><circle class="d-gold" cx="20" cy="202" r="5" stroke-width="1.5"/><circle class="d-gold" cx="30" cy="202" r="5" stroke-width="1.5"/><circle class="d-gold" cx="97" cy="202" r="5" stroke-width="1.5"/><circle class="d-gold" cx="243" cy="202" r="5" stroke-width="1.5"/><circle class="d-gold" cx="310" cy="202" r="5" stroke-width="1.5"/><circle class="d-gold" cx="320" cy="202" r="5" stroke-width="1.5"/><text x="170" y="228" text-anchor="middle" class="s">Each dot is one frame, the same time apart.</text></svg>', alt:"Four rows of dots, each dot one frame. Linear: evenly spaced. Ease-out: wide gaps at the start, tiny gaps at the end. Ease-in: tiny gaps at the start, wide gaps at the end. Ease-in-out: small gaps at both ends and wide gaps in the middle.", cap:"Wide gaps between frames mean fast movement; small gaps mean slow movement."},
      {list:[
        "**[[linear-motion|Linear]]:** the same speed all the way. Laubheimer notes that people usually see it as unnatural or mechanical. It suits things that really move at a steady speed, such as a loading bar.",
        "**[[ease-out|Ease-out]]:** starts fast and slows down at the end. It is the most often recommended curve for things **entering** the screen, because it reacts at once and lets the eye settle on the arrival.",
        "**[[ease-in|Ease-in]]:** starts slowly and speeds up. Use it for things **leaving** the screen, which can speed away. Used for something arriving, it feels slow to react.",
        "**[[ease-in-out|Ease-in-out]]:** slow, fast, slow. Material Design called it the standard curve, for things that move from one place to another on the screen."
      ]}
    ]},
    {h:"Easing in numbers", body:[
      "In an animation app, you choose easing from a menu. When you plan motion as keyframes, you choose it with numbers.",
      {ex:"A card slides 300 px to the right in 6 frames.\nLinear: 0, 60, 120, 180, 240, 300. Every gap is 60 px.\nEase-out: 0, 146, 235, 281, 298, 300. Gaps: 146, 89, 46, 17, 2. Fast first, then settling.\nEase-in is the ease-out gaps in reverse order: 2, 17, 46, 89, 146.", label:"Worked example: spacing a 300 px move"},
      "Notice that every version ends at 300 px, and every version has the same number of frames, so the same duration. Only the spacing changes, and the spacing changes the feeling."
    ]},
    {h:"Draw a spacing chart", body:[
      {h:"Your turn 1"},
      "On paper, draw a line 15 cm long and mark 0 at the left and 300 at the right (1 cm = 20 px).",
      {ol:[
        "Mark the six **ease-out** positions from the worked example with dots: 0, 146, 235, 281, 298, 300.",
        "Under it, draw a second line. Now plan a card **leaving** the screen with **ease-in**. Use the ease-in gaps (2, 17, 46, 89, 146) and add them up to find the six positions.",
        "Under each line, write which kind of movement it suits: entering or leaving."
      ]},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Ease-out (entering): 0, 146, 235, 281, 298, 300.\nEase-in (leaving): 0, 2, 19, 65, 154, 300.\nWorking: 0 + 2 = 2; 2 + 17 = 19; 19 + 46 = 65; 65 + 89 = 154; 154 + 146 = 300.", label:"Answer to Your turn 1"},
      "The ease-in card hardly moves at first, then rushes away. That is right for leaving: people don’t need to look at something that is going. For something arriving, the ease-out card reacts at once."
    ]},
    {h:"Eased keyframes in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u13-l2-s3", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: a photo that eases in",
       prompt:"Plan the restaurant photo sliding in from the right with ease-out, as four keyframes with exact X positions. Save each keyframe as a named version.",
       text:"**A photo that eases in.**\n\nWhen the Lantern Noodle Bar screen opens, the photo slides in from the right edge and settles in its place. The move takes about 300 ms. You will plan it as four frames, the same time apart, with **ease-out**.\n\nSelect the photo. Its **X** is 20 now, which is where it must end.\n\n1. Set **X** to **390**, so the photo starts just past the right edge. It leaves the page, so you can’t tap it there any more: to select it again, tap **Picture: mosaic** under **Layers**. Save as **Key 1 · 0 ms**.\n2. Set **X** to **130**. Save as **Key 2 · 100 ms**.\n3. Set **X** to **34**. Save as **Key 3 · 200 ms**.\n4. Set **X** to **20**. Save as **Key 4 · 300 ms**.\n\nThen, on paper, work out the **linear** positions for the same four frames (start 390, end 20, equal gaps). Compare the two sets of gaps.",
       rubric:["I saved four versions with X at 390, 130, 34 and 20","The gaps get smaller from one key to the next (ease-out)","Only the photo moves; everything else stays still","I worked out the linear positions on paper","I can say why ease-out suits something entering the screen"]},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Ease-out: 390, 130, 34, 20. Gaps: 260, 96, 14.\nLinear: 390, 267, 143, 20. Gaps: about 123 each (370 ÷ 3).\nWith ease-out, the photo covers most of the distance in the first 100 ms, so the screen feels quick. Then it settles gently, so the eye can find it.", label:"Answer to Your turn 2"},
      "Only the photo moves. If the name, the details and the button slid in too, they could follow it with a short stagger, one after another. That is the next step designers often take."
    ]},
    {h:"Choose the timing", body:[
      {h:"Your turn 3"},
      "Here are five moments in a phone app. For each one, write a duration in milliseconds and an easing (linear, ease-out, ease-in or ease-in-out), and one short reason. Use the table and the four kinds of easing above.",
      {ol:[
        "A heart icon grows a little when you tap it.",
        "A side menu slides in from the left edge.",
        "A photo viewer closes, and the photo shrinks away.",
        "A card moves from the middle of a list to the top of the screen.",
        "A bar fills slowly while a large file uploads."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. Heart: about 100 ms, ease-out. Small feedback must be quick, and it reacts at once.\n2. Side menu: about 250 ms, ease-out. It enters the screen, so it starts fast and settles.\n3. Photo viewer closing: about 200 ms, ease-in. It leaves, so it can speed away, a little faster than things that enter.\n4. Card to the top: about 300 ms, ease-in-out. It moves from one place to another on the screen.\n5. Upload bar: linear, for as long as the upload really takes. It shows steady progress, so one speed is honest.", label:"Model answer to Your turn 3"},
      "Your numbers may differ a little. What matters is the pattern: short for small and frequent things, ease-out for arriving, ease-in for leaving, ease-in-out for moving across, and linear only for things that really move at one speed."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Animations that last a second or more in an app","Start at 100–300 ms and test"],["Linear motion for things that arrive","Ease-out for entering, ease-in for leaving"],["Leaving at the same slow speed as arriving","Make leaving a little shorter"],["Making frequent motion as rich as rare motion","The more often it plays, the shorter and quieter it should be"]]}
    ]},
    {h:"Key words", body:[
      {terms:["motion-duration","easing","linear-motion","ease-out","ease-in","ease-in-out"]}
    ]}
   ],
   try:[
    {id:"d1u13-l2-x1", after:1, type:"mcq", q:"A checkbox gets a small check mark animation. Which duration fits the guidance in this lesson?", options:[
      {t:"About 100 ms", ok:true, why:"Small feedback should be quick; Laubheimer suggests about 100 ms."},
      {t:"About 1 second", why:"That is far too long for feedback people see again and again."},
      {t:"About 3 seconds", why:"People would have to wait every time they checked a box."},
      {t:"0 ms, because any motion at all is bad", why:"Brief feedback helps people see that the tap worked."}
    ]},
    {id:"d1u13-l2-x2", after:1, type:"sort", q:"Sort each statement: does it follow the duration guidance or not?", buckets:["Follows it","Doesn’t follow it"], items:[
      {t:"A screen change takes about 250 ms", b:0, why:"This is within the 200–300 ms suggested for bigger changes."},
      {t:"A menu that opens 50 times a day takes 800 ms", b:1, why:"Frequent motion should be shorter, not longer."},
      {t:"Things leaving the screen move a little faster than things entering", b:0, why:"Material’s numbers are 225 ms in and 195 ms out."},
      {t:"Desktop menus take longer than phone menus", b:1, why:"Material advised faster, simpler motion on desktop: 150–200 ms."},
      {t:"A large move across a wide screen takes about 400 ms", b:0, why:"Longer distances may need a little more time to stay smooth."}
    ]},
    {id:"d1u13-l2-x3", after:2, type:"match", q:"Match each kind of easing to its best use.", pairs:[["Ease-out","Something entering the screen","Fast start, gentle stop: it reacts at once."],["Ease-in","Something leaving the screen","It speeds away; nobody needs to watch it go."],["Ease-in-out","Moving from one place to another on screen","The move is slow, then fast, then slow."],["Linear","A steady loading bar","Some things really do move at one speed."]]},
    {id:"d1u13-l2-x4", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="22" font-weight="bold">B</text><line class="d-ink" x1="30" y1="30" x2="330" y2="30" stroke-width="1"/><circle class="d-inkf" cx="36" cy="30" r="5"/><circle class="d-inkf" cx="40" cy="30" r="5"/><circle class="d-inkf" cx="56" cy="30" r="5"/><circle class="d-inkf" cx="100" cy="30" r="5"/><circle class="d-inkf" cx="186" cy="30" r="5"/><circle class="d-inkf" cx="324" cy="30" r="5"/><text x="10" y="80" font-weight="bold">A</text><line class="d-ink" x1="30" y1="88" x2="330" y2="88" stroke-width="1"/><circle class="d-inkf" cx="36" cy="88" r="5"/><circle class="d-inkf" cx="174" cy="88" r="5"/><circle class="d-inkf" cx="260" cy="88" r="5"/><circle class="d-inkf" cx="304" cy="88" r="5"/><circle class="d-inkf" cx="320" cy="88" r="5"/><circle class="d-inkf" cx="324" cy="88" r="5"/></svg>', alt:"Two rows of frame dots moving left to right. In B, the dots are bunched at the left and spread out toward the right. In A, the dots are spread out at the left and bunched at the right.", q:"A message card slides onto the screen from the left. Which spacing suits it better?", options:[
      {t:"A", ok:true, why:"Ease-out: it reacts at once and settles gently where people will read it."},
      {t:"B", why:"This is ease-in: it starts slowly and arrives at full speed, which feels slow to react."}
    ]},
    {id:"d1u13-l2-x5", after:4, type:"mcq", q:"A box moves 200 px in 5 frames with linear motion, starting at 0. Where is it in the third frame?", options:[
      {t:"100 px", ok:true, why:"There are four equal gaps of 50 px: 0, 50, 100, 150, 200."},
      {t:"120 px", why:"That would need gaps of 60 px; 200 ÷ 4 gaps = 50 px."},
      {t:"About 66 px", why:"There are four gaps between five frames, not three."},
      {t:"150 px", why:"That is the fourth frame."}
    ]},
    {id:"d1u13-l2-x9", after:9, type:"mcq", q:"After you save a file, a small “Saved” message slides up from the bottom of a phone screen. Which timing fits this lesson’s guidance?", options:[
      {t:"About 250 ms, with ease-out", ok:true, why:"It enters the screen, so it starts fast and settles, in the 200–300 ms range."},
      {t:"About 1.5 seconds, with ease-out", why:"The easing is right, but people would wait for it every time."},
      {t:"About 250 ms, with ease-in", why:"Ease-in starts slowly, so an arriving message feels slow to react."},
      {t:"About 250 ms, linear", why:"Linear looks mechanical for something that arrives."}
    ]},
    {id:"d1u13-l2-x10", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="22" font-weight="bold">A</text><line class="d-ink" x1="30" y1="30" x2="330" y2="30" stroke-width="1"/><circle class="d-inkf" cx="36" cy="30" r="5"/><circle class="d-inkf" cx="174" cy="30" r="5"/><circle class="d-inkf" cx="260" cy="30" r="5"/><circle class="d-inkf" cx="304" cy="30" r="5"/><circle class="d-inkf" cx="320" cy="30" r="5"/><circle class="d-inkf" cx="324" cy="30" r="5"/><text x="10" y="80" font-weight="bold">B</text><line class="d-ink" x1="30" y1="88" x2="330" y2="88" stroke-width="1"/><circle class="d-inkf" cx="36" cy="88" r="5"/><circle class="d-inkf" cx="40" cy="88" r="5"/><circle class="d-inkf" cx="56" cy="88" r="5"/><circle class="d-inkf" cx="100" cy="88" r="5"/><circle class="d-inkf" cx="186" cy="88" r="5"/><circle class="d-inkf" cx="324" cy="88" r="5"/><text x="200" y="58" class="s">leaving the screen →</text></svg>', alt:"Two rows of frame dots moving left to right, toward the edge of the screen. In A, the dots are spread out at the left and bunched at the right. In B, the dots are bunched at the left and spread out toward the right.", q:"A message card is dismissed and leaves the screen to the right. Which spacing suits it?", options:[
      {t:"A", why:"This is ease-out: it slows down at the end, as if it wanted to stay and be read."},
      {t:"B", ok:true, why:"Ease-in: it starts slowly and speeds away. Nobody needs to watch it go."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Time the motion you use", how:["Record your phone screen while you open a menu or switch apps (most phones have a screen recorder).","Play it back slowly, or step through it frame by frame in a video app. Is it under half a second? Does it ease out?"]},
     {t:"Reflect", how:["Which app’s motion feels too slow to you?","Which movement on your phone uses ease-in, because something leaves the screen?"]}
   ], proof:"Your spacing chart, four saved keyframes of the photo easing in, and your timing choices for five app moments."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional background. Composition still decides what people see first in each frame."}],
   sources:[
     {t:"Nielsen Norman Group: Executing UX Animations: Duration and Motion Characteristics (Laubheimer, 2020)", url:"https://www.nngroup.com/articles/animation-duration/"},
     {t:"Material Design (2014–2017 guidelines): Duration and easing", url:"https://m1.material.io/motion/duration-easing.html"}
   ]
  },
  /* ===================== LESSON 10 (shown 3rd) · The principles of animation ===================== */
  {id:"d1u13-l10", title:"The principles of animation", minutes:80,
   hook:{q:"You draw a ball falling, and you move it the same distance in every drawing. How does it look when you play it?", options:["Like a floating balloon, not a heavy ball","Heavy and real","Faster than a real ball"], answer:0,
     reveal:"**Like a floating balloon.** A real ball speeds up as it falls, so the drawings must get farther apart near the ground. Cartoon animators worked out rules like this nearly a hundred years ago. This lesson shows which of their rules help on screens, and lets you draw a bounce yourself."},
   goals:[
     "Name Disney’s twelve principles of animation and say which help on screens",
     "Use slow in and slow out, and squash and stretch, in a short frame-by-frame animation",
     "Plan a short stagger as keyframes",
     "Spot the principles in real animations"
   ],
   learn:[
    {h:"Disney’s twelve principles", body:[
      "In 1981, two of Walt Disney’s senior animators, **Frank Thomas and Ollie Johnston**, published *The Illusion of Life: Disney Animation*. In it they described twelve **[[twelve-principles|principles of animation]]** that the studio’s artists had worked out since the 1930s. Animators around the world still learn them. Interface designers borrow some of them, but not all, because a button is not a cartoon character. You already know two of them from lesson 2: timing is duration, and slow in and slow out is easing.",
      {table:[["Principle","What it means","On screens"],["[[squash-and-stretch|Squash and stretch]]","Shapes squash on impact and stretch when fast","Rarely; only playful brands"],["[[anticipation-motion|Anticipation]]","A small move before the main one","Sometimes: a press before a jump"],["Staging","Show one idea clearly","Yes: one movement at a time"],["Straight ahead and pose to pose","Draw every frame in order, or keyframes first","Pose to pose is keyframes"],["[[follow-through|Follow through]] and overlapping action","Parts stop at slightly different times","Yes: items arrive one after another"]]}
    ]},
    {h:"The other seven principles", body:[
      {table:[["Principle","What it means","On screens"],["Slow in and slow out","More frames near the start and end","Yes: this is easing"],["[[motion-arc|Arcs]]","Natural moves follow curves","Sometimes: things that fly or fall"],["Secondary action","A small extra move that supports the main one","Sometimes, if it stays small"],["Timing","The number of frames sets speed and weight","Yes: this is duration"],["Exaggeration","Push a move further than real life","Rarely, and gently"],["Solid drawing","Forms with volume and weight","Mostly for drawings, not interfaces"],["Appeal","A character people find interesting","For mascots and characters"]]}
    ]},
    {h:"The principles that help most on screens", body:[
      "Five of the twelve appear in almost every good interface animation:",
      {list:[
        "**Timing** and **slow in and slow out** are duration and easing, from lesson 2.",
        "**Staging:** Thomas and Johnston described it as presenting an idea so that it is completely and unmistakably clear. On a screen, that means one movement at a time, in a clear order, with nothing else moving.",
        "**Pose to pose:** draw or design the keyframes first, then fill the in-betweens. It is exactly how you plan in the Design Lab.",
        "**Follow through and overlapping action:** in a cartoon, a character’s ears keep moving after the body stops. On screens, a list can appear one item after another, a few hundredths of a second apart. This is often called a **stagger**. It shows that the items are separate and makes the order easy to follow."
      ]},
      {fig:'<svg viewBox="0 0 340 170"><text x="85" y="18" text-anchor="middle" font-weight="bold">All at once</text><text x="255" y="18" text-anchor="middle" font-weight="bold">Stagger</text><rect class="d-soft" x="20" y="34" width="130" height="24" rx="6" stroke-width="1.5"/><rect class="d-soft" x="20" y="66" width="130" height="24" rx="6" stroke-width="1.5"/><rect class="d-soft" x="20" y="98" width="130" height="24" rx="6" stroke-width="1.5"/><text x="85" y="146" text-anchor="middle" class="s">all appear at 0 ms</text><rect class="d-sage" x="190" y="34" width="130" height="24" rx="6" stroke-width="1.5"/><rect class="d-sage" x="200" y="66" width="120" height="24" rx="6" stroke-width="1.5" opacity="0.7"/><rect class="d-sage" x="214" y="98" width="106" height="24" rx="6" stroke-width="1.5" opacity="0.4"/><text x="255" y="146" text-anchor="middle" class="s">0, 50, 100 ms apart</text><text x="170" y="166" text-anchor="middle" class="s">A stagger shows the order and the separate items.</text></svg>', alt:"Left, all at once: three list rows appear together. Right, stagger: the first row is in place, the second is still arriving and paler, and the third is furthest behind and palest, labeled 0, 50, 100 milliseconds apart.", cap:"A short stagger borrows Disney’s overlapping action."},
      "**Anticipation**, **arcs** and **secondary action** can help in small doses. **Squash and stretch** and **exaggeration** suit cartoons, games and playful brands; in a banking app, a bouncing button would feel wrong.",
      {warn:"Interface motion should stay short and calm. A cartoon can bounce for two seconds; a button that bounces for two seconds wastes two seconds every time someone taps it."}
    ]},
    {h:"A bouncing ball in ibisPaint X", body:[
      {h:"Your turn 1"},
      "Draw a short frame-by-frame animation. ibisPaint X has an animation feature that works like a flipbook. These steps follow ibisPaint’s own tutorial; if your version looks different, look for **Animation** when you create a new canvas.",
      {ol:[
        "In **My Gallery**, tap the button that creates a new canvas, and choose a size under **Animation**.",
        "Set **Frames per second** to 12, and tap **OK**. An **Animation bar** appears with the frames.",
        "Frame 1: draw a ball high up on the left. Tap **+** on the Animation bar to add a frame.",
        "Turn on **onion skin** if it is off: tap **︙**, then **Animation Settings**. An **[[onion-skin|onion skin]]** shows the frames before and after as faint copies, like paper you can see through.",
        "Draw 8 to 10 frames of the ball falling and bouncing once. Use **slow in and slow out**: frames close together near the top, far apart near the ground. On the frame where it hits the ground, squash the ball a little.",
        "Tap **▶** to play it. Then tap the back button and choose **Save Animation Video** if you want to keep a video. In the free version, the saved video carries a small ibisPaint watermark, and custom canvas sizes and sound need Premium; the set animation sizes are enough here."
      ]},
      {tip:"No ibisPaint X? Make it as a paper flipbook, or use a free computer app with a timeline and onion skin, such as Krita or Pencil2D (both need a computer). On Windows and Mac, ibisPaint X’s free mode is limited to one hour a day, so Krita is better for long sessions."},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "A ball with even spacing floats like a balloon. With wide gaps near the ground and small gaps near the top, it suddenly looks heavy and real. That is slow in and slow out.",
        "A small squash on impact makes the bounce feel soft and lively. Too much squash looks like jelly: that is exaggeration going too far.",
        "At 12 frames per second, 10 frames last less than a second. To make it slower, add frames or lower the frame rate."
      ]},
      "You have just used five principles: timing, slow in and slow out, squash and stretch, arcs (if the ball moved sideways) and pose to pose (if you drew the top and bottom first)."
    ]},
    {h:"A stagger in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u13-l10-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: a list that arrives in order",
       prompt:"Plan a short stagger for the booking screen: the name, the details and the booking lines fade in one after another, as three keyframes. Save each keyframe as a named version.",
       text:"**A list that arrives in order.**\n\nWhen the Lantern Noodle Bar screen opens, three text blocks should fade in one after another: the name, then the details line, then the booking lines (Date, Time, People). Each fade takes 200 ms, and each one starts 100 ms after the one before. This is follow through and overlapping action, used as a short stagger. The photo, the top bar and the button stay still.\n\n**Set up.** Select the details line (“Open today until 10 p.m. …”). Its gray #777777 shows **4.48 (just under 4.5)**. Set its color to #595959 so it shows ✓.\n\n1. **Key 1 · 0 ms.** Select the name and drag its **Opacity** to 0%. Do the same for the details line and the booking lines. They disappear from the page; to select one again, tap its name under **Layers**. Tap **☆ Save** and name it **Key 1 · 0 ms**.\n2. **Key 2 · 200 ms.** The name has finished its fade: set its **Opacity** to 100%. The details started 100 ms ago, so they are halfway: set their **Opacity** to 50%. The booking lines are just starting: leave them at 0%. Save as **Key 2 · 200 ms**.\n3. **Key 3 · 400 ms.** Set the details and the booking lines to 100%. Check that every text block shows ✓ for contrast. Save as **Key 3 · 400 ms** and tap **☆ Mark best**.\n4. Under **Saved versions**, use **Compare with…** to compare Key 1 with Key 3.\n\nOn paper, draw a timeline from 0 to 400 ms with one bar for each block, from the moment it starts to fade in to the moment it is solid.",
       rubric:["I saved three versions: Key 1 · 0 ms, Key 2 · 200 ms and Key 3 · 400 ms","In Key 2, the name is solid, the details are half faded in, and the booking lines are not there yet","Only the three text blocks change; the photo, the top bar and the button stay still","In Key 3, every text block shows ✓ for contrast","My timeline shows three bars of the same length, each starting 100 ms after the one before"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Timeline: name 0–200 ms, details 100–300 ms, booking lines 200–400 ms. The bars overlap: each block starts before the one above it has finished.\nKey 1 · 0 ms: the three blocks at 0%.\nKey 2 · 200 ms: name 100%, details 50%, booking lines 0%.\nKey 3 · 400 ms: all three at 100%. Name and booking lines #222222 (15.91 : 1), details #595959 (7.00 : 1).\nThe whole stagger takes 400 ms, inside lesson 2’s 100–500 ms.", label:"Model answer to Your turn 2"},
      "Key 2 is where the principle shows. Three things are at three different stages at the same moment, so the eye follows them in reading order. If all three faded in together, the screen would flash on as one block."
    ]},
    {h:"Spot the principles", body:[
      {h:"Your turn 3"},
      "Watch a short animation: a cartoon, a game, or the welcome screens of an app. Watch it twice.",
      {ol:[
        "Pause at three moments where something moves in an interesting way.",
        "For each one, name the principle you see, from the two tables above, and write in a few words what it adds.",
        "Find one moment where two or more things move at once. Is it still clear what to look at (staging)?",
        "Write which principle you would like to use in your own work, and where."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What learners often find in Your turn 3.**",
      {list:[
        "Cartoons use almost all twelve: squash on every landing, anticipation before every jump, and arcs for arms and heads.",
        "App screens use far fewer: mostly timing, easing, staging and a short stagger. A bounce, if any, is small and rare.",
        "When two big things move at once, the eye doesn’t know where to go. Good animations move one main thing at a time, and let the rest wait or follow."
      ]},
      {key:"Borrow the calm principles for screens: timing, easing, staging, pose to pose and a short stagger."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Copying cartoon bounce into a serious interface","Borrow staging, timing and easing; keep bounce for playful work"],["Moving everything at the same moment","Stage it: one movement, or a short stagger"],["Evenly spaced drawings for a falling object","Close together at the top, far apart near the ground"],["Drawing every frame before the main poses","Pose to pose: draw the keyframes first, then the in-betweens"]]}
    ]},
    {h:"Key words: the principles", body:[
      {terms:["twelve-principles","squash-and-stretch","anticipation-motion","follow-through","motion-arc","onion-skin"]}
    ]}
   ],
   try:[
    {id:"d1u13-l2-x6", after:0, type:"mcq", q:"Who described the twelve principles of animation, and in which book?", options:[
      {t:"Frank Thomas and Ollie Johnston, in a 1981 book", ok:true, why:"Two senior Disney animators wrote The Illusion of Life: Disney Animation."},
      {t:"Walt Disney himself, in the studio’s training notes from the 1930s", why:"The studio developed the ideas, but the book by Thomas and Johnston named the twelve."},
      {t:"Jakob Nielsen, in his ten usability heuristics", why:"Those are rules of thumb for usability, from 1994."},
      {t:"Google, in the Material Design guidelines", why:"Material borrowed ideas from animation but didn’t write the twelve."}
    ]},
    {id:"d1u13-l2-x7", after:2, type:"sort", q:"Sort these principles: often useful in interfaces, or mostly for cartoons and characters?", buckets:["Often useful in interfaces","Mostly for cartoons"], items:[
      {t:"Slow in and slow out", b:0, why:"This is easing, used everywhere."},
      {t:"Staging", b:0, why:"Staging shows one clear movement at a time."},
      {t:"Timing", b:0, why:"This is duration."},
      {t:"Solid drawing", b:1, why:"It is about drawing forms with volume."},
      {t:"Squash and stretch", b:1, why:"It is fine for a playful brand, but odd in most apps."},
      {t:"Follow through and overlapping action", b:0, why:"A short stagger in a list uses it."}
    ]},
    {id:"d1u13-l2-x8", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="30" y="24" width="110" height="120" rx="10" stroke-width="2"/><rect class="d-sage" x="42" y="40" width="86" height="20" rx="5" stroke-width="1.5"/><rect class="d-sage" x="50" y="70" width="78" height="20" rx="5" stroke-width="1.5" opacity="0.7"/><rect class="d-sage" x="60" y="100" width="68" height="20" rx="5" stroke-width="1.5" opacity="0.4"/><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="200" y="24" width="110" height="120" rx="10" stroke-width="2"/><rect class="d-rose" x="212" y="40" width="86" height="20" rx="5" stroke-width="1.5" transform="rotate(-8 255 50)"/><rect class="d-gold" x="216" y="70" width="80" height="20" rx="5" stroke-width="1.5" transform="rotate(6 256 80)"/><rect class="d-sage" x="208" y="100" width="94" height="22" rx="5" stroke-width="1.5" transform="rotate(-5 255 111)"/></svg>', alt:"Two phone screens showing a list as it appears. In A, three rows slide in one after another from the same side, the later ones paler. In B, three rows in three colors tumble in at different angles.", q:"A list of saved recipes appears when an app opens. Which motion follows the principles that suit interfaces?", options:[
      {t:"A", ok:true, why:"A calm stagger shows the order of the items, with staging and overlapping action."},
      {t:"B", why:"Tumbling at odd angles is exaggeration; it is slower to read and adds nothing."}
    ]},
    {id:"d1u13-l10-x1", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 190"><text x="20" y="18" font-weight="bold">B</text><text x="190" y="18" font-weight="bold">A</text><line class="d-ink" x1="40" y1="172" x2="150" y2="172" stroke-width="2"/><line class="d-ink" x1="210" y1="172" x2="320" y2="172" stroke-width="2"/><circle class="d-panel" cx="95" cy="22" r="9" stroke-width="1.5"/><circle class="d-panel" cx="95" cy="52" r="9" stroke-width="1.5"/><circle class="d-panel" cx="95" cy="82" r="9" stroke-width="1.5"/><circle class="d-panel" cx="95" cy="112" r="9" stroke-width="1.5"/><circle class="d-panel" cx="95" cy="142" r="9" stroke-width="1.5"/><circle class="d-inkf" cx="95" cy="163" r="9"/><circle class="d-panel" cx="265" cy="22" r="9" stroke-width="1.5"/><circle class="d-panel" cx="265" cy="27" r="9" stroke-width="1.5"/><circle class="d-panel" cx="265" cy="40" r="9" stroke-width="1.5"/><circle class="d-panel" cx="265" cy="64" r="9" stroke-width="1.5"/><circle class="d-panel" cx="265" cy="104" r="9" stroke-width="1.5"/><ellipse class="d-inkf" cx="265" cy="166" rx="12" ry="6"/></svg>', alt:"Two plans for a falling ball, each a column of ball drawings above a ground line. In B, the drawings are evenly spaced all the way down. In A, they are very close together at the top and far apart near the ground, and the last one is squashed flat on the ground.", q:"Which drawing plan makes the ball look heavy as it falls?", options:[
      {t:"A", ok:true, why:"It speeds up as it falls (slow in and slow out) and squashes when it lands."},
      {t:"B", why:"Even spacing keeps one speed, so the ball floats down like a balloon."}
    ]},
    {id:"d1u13-l10-x2", after:2, type:"match", q:"Match each screen moment to the principle it borrows.", pairs:[["A button dips a little before a card jumps up","Anticipation","The small dip is a move before the main one."],["Only the new message moves; the rest stays still","Staging","Only one thing moves, so the idea is clear."],["Menu items arrive one after another","Follow through and overlapping action","The items arrive in a short stagger."],["A paper plane icon flies along a curve","Arcs","Natural moves follow curves."]]},
    {id:"d1u13-l10-x3", after:6, type:"mcq", q:"Four list items fade in. Each fade takes 200 ms, and each starts 100 ms after the one before. When is the fourth item solid?", options:[
      {t:"At 500 ms", ok:true, why:"It starts at 300 ms (0, 100, 200, 300) and its fade takes 200 ms."},
      {t:"At 400 ms", why:"That is when the third item is solid."},
      {t:"At 800 ms, after four fades of 200 ms", why:"That would be four fades one after another, with no overlap."},
      {t:"At 300 ms", why:"That is when the fourth item starts to fade in."}
    ]},
    {id:"d1u13-l10-x4", after:4, type:"mcq", q:"In your ibisPaint X bounce, the ball looks like jelly when it lands. Which principle went too far?", options:[
      {t:"Squash and stretch, pushed too far", ok:true, why:"A small squash looks lively; a big one looks soft and wobbly."},
      {t:"Staging, because the landing isn’t clear enough", why:"Staging is about showing one idea clearly."},
      {t:"Timing", why:"Timing sets speed; the jelly look comes from the shape."},
      {t:"Solid drawing", why:"Solid drawing is about volume, not the squash on landing."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Ease something real", how:["Draw a second short animation in ibisPaint X or on paper: a leaf falling, a door closing, a card sliding in.","Plan the spacing first, then draw."]},
     {t:"Reflect", how:["Which of the twelve principles did you notice in apps this week?","Which one would suit a project of your own, and which would feel wrong there?"]}
   ], proof:"A bouncing-ball animation (video or flipbook), three saved keyframes of a stagger, and your notes on three principles in a real animation."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional background. Staging is composition in time: one clear thing to look at, in each frame."}],
   sources:[
     {t:"ibisPaint: Create an animation (official tutorial)", url:"https://ibispaint.com/lecture/index.jsp?no=182"},
     {t:"Pencil2D: free, open-source 2D animation", url:"https://www.pencil2d.org/"}
   ]
  },
  /* ===================== LESSON 3 · Kinetic type ===================== */
  {id:"d1u13-l3", title:"Kinetic type: words that move", minutes:65,
   hook:{q:"A phone story shows a sentence of twelve words, and it disappears after one second. What happens for most people?", options:["They don’t finish reading it","They read it easily, because it is short","They remember it better, because it was quick"], answer:0,
     reveal:"**They don’t finish reading it.** Adults read English at roughly four words a second, often slower in a second language, and slower still when the words move. Moving words must stop and hold long enough to be read. This lesson shows how to set words in motion without losing the reader."},
   goals:[
     "Explain kinetic typography and where it is used",
     "Work out how long a line of text should stay still on screen",
     "Split a message into beats, one idea per moment",
     "Plan a word-by-word reveal as keyframes that stay readable"
   ],
   learn:[
    {h:"Words that move", body:[
      {lead:"Kinetic typography means text that moves or changes over time to show meaning: words that slide in, grow, appear one by one or swap places."},
      "**[[kinetic-typography|Kinetic typography]]** is everywhere on screens: in film and TV titles, music lyric videos, phone stories, ads, slides that build line by line, and short explainer videos. It turns type into a performer. A word can arrive with a bang, wait in place, or step aside for the next one.",
      "Everything from Units 5 and 6 still applies: choose a readable typeface, build a clear [[typographic-hierarchy|hierarchy]], and keep enough contrast. Motion adds one more question: **when** does each word appear, and for how long?"
    ]},
    {h:"A short history", body:[
      "Film credits were once still cards. In the late 1950s, the American designer **Saul Bass** made them move. In his opening titles for Alfred Hitchcock’s *North by Northwest* (1959), names slide up and down along a grid of lines, and the grid then turns into the glass front of an office building. It is often named as the first feature film to make extensive use of kinetic type. Bass used a similar idea in *Psycho* (1960), where bars of type slide and split.",
      "Since then, title designers around the world have used moving type to set a film’s mood before the first scene. Lyric videos, where the words of a song appear in time with the music, brought the idea to music. Today, phone apps let anyone animate words in a few taps, so this lesson shows how to do it well.",
      {tip:"Search for “North by Northwest title sequence” to watch it. Notice how each name holds still long enough to read before it moves away."}
    ]},
    {h:"Reading takes time", body:[
      "In a 2019 review of many studies, the psychologist Marc Brysbaert estimated that adults read English non-fiction silently at about **238 words per minute**: roughly **four words a second**. That is an average for still text, read in a first language.",
      "Moving text is harder: the eye has to find each word first. Many viewers read in a second language, or more slowly for other reasons. So this course uses a cautious rule of thumb for the **[[text-hold|hold time]]**, the time a line stays still and fully visible:",
      {key:"Hold time ≈ number of words ÷ 3, plus 1 second."},
      "Count every word that is on the screen during the beat, including words that stay from the beat before: people often read the whole frame again. Then round up to the next half second.",
      {ex:"“Repair Café is back” has 4 words.\n4 ÷ 3 = about 1.3 seconds, plus 1 second = about 2.3 seconds. Round to 2.5 seconds.\n\n“Bring something broken. Leave with it fixed.” has 7 words.\n7 ÷ 3 = about 2.3 seconds, plus 1 second = about 3.3 seconds. Round to 3.5 seconds.", label:"Worked example: hold times"},
      "The rule is a starting point, not a law. Test with a real person: if they say “wait, what did that say?”, the hold is too short."
    ]},
    {h:"Beats: one idea per moment", body:[
      "A **[[motion-beat|beat]]** is one moment of a moving message: one idea, held long enough to take in. Writers of kinetic type start with a script split into beats, then design one keyframe for each.",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="10" y="10" width="72" height="128" rx="8" stroke-width="1.5"/><text x="46" y="70" text-anchor="middle" font-weight="bold">Broken</text><text x="46" y="88" text-anchor="middle" font-weight="bold">lamp?</text><rect class="d-panel" x="92" y="10" width="72" height="128" rx="8" stroke-width="1.5"/><text x="128" y="70" text-anchor="middle" font-weight="bold">Bring</text><text x="128" y="88" text-anchor="middle" font-weight="bold">it.</text><rect class="d-panel" x="174" y="10" width="72" height="128" rx="8" stroke-width="1.5"/><text x="210" y="70" text-anchor="middle" font-weight="bold">We fix</text><text x="210" y="88" text-anchor="middle" font-weight="bold">it with</text><text x="210" y="106" text-anchor="middle" font-weight="bold">you.</text><rect class="d-panel" x="256" y="10" width="74" height="128" rx="8" stroke-width="2.5"/><text x="293" y="52" text-anchor="middle" font-weight="bold">Repair</text><text x="293" y="70" text-anchor="middle" font-weight="bold">Café</text><text x="293" y="94" text-anchor="middle" class="s">Sun, June 7</text><text x="293" y="110" text-anchor="middle" class="s">Library hall</text><text x="46" y="160" text-anchor="middle" class="s">2 s</text><text x="128" y="160" text-anchor="middle" class="s">2 s</text><text x="210" y="160" text-anchor="middle" class="s">3 s</text><text x="293" y="160" text-anchor="middle" class="s">5 s, hold</text><text x="170" y="190" text-anchor="middle" class="s">Four beats; the last one carries the whole message.</text></svg>', alt:"Four tall phone frames in a row. Beat 1: Broken lamp?, 2 seconds. Beat 2: Bring it., 2 seconds. Beat 3: We fix it with you., 3 seconds. Beat 4, with a thicker outline: Repair Café, Sunday June 7, Library hall, held for 5 seconds.", cap:"A script split into beats, with a hold time under each."},
      "Three rules make beats work:",
      {list:[
        "**One idea per beat.** If a beat needs a comma and an “and”, it may be two beats.",
        "**Build to the point.** Early beats can ask a question or set a mood; the last beat answers it.",
        "**Hold the last beat longest.** People who look up late, or watch a second time, need the whole message on one frame. It is also the frame that becomes the still version (lesson 9)."
      ]}
    ]},
    {h:"Write a beat script", body:[
      {h:"Your turn 1"},
      "Choose a short message from your own life: a birthday, a club meeting, a sale at a small store, a reminder for a family event.",
      {ol:[
        "Write the whole message in one sentence.",
        "Split it into 3 to 5 beats. Each beat is one idea of 1 to 7 words; only the last beat may be longer.",
        "Make the last beat hold the whole message: what, when and where.",
        "Under each beat, write its hold time with the rule: every word on screen ÷ 3, plus 1 second."
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Message: Mariam’s bakery is open late on Friday for the night market, with free tea.\nBeat 1: “Friday night?” (2 words: 0.7 + 1, so about 2 s)\nBeat 2: “The bakery stays open.” (4 words: 1.3 + 1, so about 2.5 s)\nBeat 3: “Free tea with every bun.” (5 words: 1.7 + 1, so about 3 s)\nBeat 4: “Mariam’s Bakery · Friday 6–10 p.m. · Night market · Free tea” (about 10 words: 3.3 + 1, so about 4.5 s, then hold)", label:"Example answer to Your turn 1"},
      "Check yours: does each beat carry one idea? Can someone who sees only the last beat still act on it?"
    ]},
    {h:"Ways to move words", body:[
      "Most kinetic type uses a small set of moves. Each has a typical job:",
      {table:[["Move","What happens","Good for"],["Fade in","The word goes from invisible to solid","Calm, serious messages"],["Short slide","The word arrives from a little below or to the side","Steady, friendly pace"],["[[text-reveal|Reveal]], word by word","Words appear one at a time, in reading order","Building a sentence to a point"],["Scale up","One word grows a little","Stress on a key word"],["Swap","One word is replaced by another in the same place","Lists, contrasts, “not this, but this”"]]}
    ]},
    {h:"Move, then hold", body:[
      "Whatever the move, follow one rule: **move, then hold.** The motion happens in a fraction of a second (lesson 2’s 100–500 ms), then the words stay still while people read. Text that keeps drifting while people try to read it is harder to read and can make some people feel unwell.",
      {warn:"Spinning, bouncing, blurring or flashing words are hard to read and look dated. Flashing can be dangerous; lesson 9 gives the rule."}
    ]},
    {h:"Keep moving words readable", body:[
      "Moving words need more help than still words:",
      {list:[
        "**Size and weight.** Use large type with sturdy strokes. Thin, light weights break up when they move and on small phone screens.",
        "**Plain shapes.** A clear [[humanist-sans|humanist]] or [[geometric-sans|geometric]] sans serif is easier to read in motion than a script or a highly decorated display face.",
        "**Contrast.** Check every color pair. Over a photo or video, add a [[scrim]], a darker see-through layer, so the background doesn’t fight the words (Unit 7).",
        "**A stable reading line.** Keep each beat in the same place on the screen, so the eye doesn’t hunt.",
        "**Few words at once.** One to seven words per beat. More than that, and it becomes a paragraph that moves."
      ]},
      {tip:"Use the [[squint-test|squint test]] on each keyframe. The word that matters most in each beat should stand out first."}
    ]},
    {h:"A word-by-word reveal in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u13-l3-s2", start:"social-square", textLabel:"Your brief", t:"Your turn 2: a three-beat reveal",
       prompt:"Plan a three-beat reveal for a phone story: the headline first, then the promise, then the details. Save each beat as a named version, and write a hold time for each.",
       text:"**A three-beat reveal.**\n\nNgozi wants the Repair Café story to build line by line.\n\n**Set up.** Under **Page and grid**, set **Format** to **Story (1080 × 1920 px)**. Set **Background** to #1D3B3A. Make the headline and the second line #FBF7F0, and the date line #F2B84B. Change the headline to **Repair Café is back** with **✎ Edit text**, and set its **Size** to 96 so it fits on one line. Select the date line and set its **Size** to 48 and its **Y** to 1440, so it stays above the bottom band (tap **Safe zones** to check). Check that every text block shows ✓ for contrast.\n\n**Beat 1.** Select the second line and drag its **Opacity** to 0%. Do the same for the date line. They are now at the start of their fade-in, so they disappear from the page. To select one again, tap its name under **Layers**. Tap **☆ Save** and name it **Beat 1**.\n\n**Beat 2.** Set the second line’s **Opacity** back to 100%. Save as **Beat 2**.\n\n**Beat 3.** Set the date line’s **Opacity** to 100%. This is the hold frame. Save as **Beat 3** and tap **☆ Mark best**.\n\nOn paper, write a hold time for each beat: count every word on screen in that beat, divide by 3 and add 1 second.",
       rubric:["I saved three versions named Beat 1, Beat 2 and Beat 3","Each beat adds one idea, in the order headline, promise, details","Beat 3 shows the whole message and is marked ★ best","Every text block shows ✓ for contrast in Beat 3","I wrote a hold time for each beat, and Beat 3’s is the longest"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Background #1D3B3A. Headline and second line #FBF7F0 (11.31 : 1). Date line #F2B84B (6.75 : 1).\nHeadline 96 px on one line; date line 48 px at y 1440, above the bottom band.\nBeat 1: “Repair Café is back” (4 words on screen: 4 ÷ 3 + 1, so about 2.5 s).\nBeat 2: adds “Bring something broken. Leave with it fixed.” (11 words on screen: 11 ÷ 3 + 1, so about 5 s).\nBeat 3: adds “Sunday, June 7 · 1 to 4 p.m. · Library hall” (about 20 words on screen: 20 ÷ 3 + 1, so about 8 s). Hold it to the end.", label:"Model answer to Your turn 2"},
      "The starting post’s orange date line on cream showed **⚠ 2.79 : 1**, which fails even for large text. On the dark green, the gold version passes easily. Changing the background can fix several contrast problems at once."
    ]},
    {h:"Critique moving words", body:[
      {h:"Your turn 3"},
      "Find one example of kinetic type: a lyric video, a phone story with moving words, a film title sequence or an ad. Watch it twice.",
      {ol:[
        "Pause on three beats. For each, count the words and estimate how long they stay still.",
        "Is any beat too short to read with this lesson’s rule? Is any line moving while you try to read it?",
        "Which move does it use most: fade, slide, reveal, scale or swap? Does the move fit the mood?",
        "Write one change that would make it easier to read."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What learners often find in Your turn 3.**",
      {list:[
        "Lyric videos often hold each line well, because the music sets the pace. Ads often move faster than people can read, especially the small print at the end.",
        "Good examples use one or two kinds of move throughout. Weaker ones use a new effect on every line, which draws the eye to the effect instead of the words.",
        "Common fixes: hold the last frame longer, cut words, make the type bigger or bolder, and add a scrim behind words on busy video."
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Long sentences that flash past","Split into beats of 1–7 words, and hold each one"],["Words that keep moving while people read","Move, then hold still"],["A new effect on every line","Pick one or two moves and repeat them"],["Thin or fancy type in motion","Large, sturdy, plain type with strong contrast"],["The key details only in an early beat","Put the whole message in the last, longest beat"]]}
    ]},
    {h:"Key words", body:[
      {terms:["kinetic-typography","title-sequence","motion-beat","text-hold","reading-rate","text-reveal"]}
    ]}
   ],
   try:[
    {id:"d1u13-l3-x1", after:0, type:"mcq", q:"Which of these is kinetic typography?", options:[
      {t:"Lyrics that appear word by word with the music", ok:true, why:"The words move and change over time to show meaning."},
      {t:"A printed poster with a bold headline", why:"Nothing moves on a printed poster."},
      {t:"A photo of a store sign", why:"A still photo has no motion."},
      {t:"A video of a landscape, with no words in it at all", why:"Kinetic typography needs text."}
    ]},
    {id:"d1u13-l3-x2", after:1, type:"mcq", q:"Which designer’s titles for North by Northwest (1959) are often named as an early feature-film use of kinetic type?", options:[
      {t:"Saul Bass", ok:true, why:"His names slide along a grid of lines."},
      {t:"Paul Rand", why:"Rand is known mainly for logos and print, not these titles."},
      {t:"Jakob Nielsen", why:"Nielsen studies usability; he didn’t design film titles."},
      {t:"Frank Thomas", why:"Thomas was a Disney animator and co-author of The Illusion of Life."}
    ]},
    {id:"d1u13-l3-x3", after:2, type:"mcq", q:"Use this lesson’s rule (words ÷ 3, plus 1 second). How long should a 9-word line hold?", options:[
      {t:"About 4 seconds", ok:true, why:"9 ÷ 3 = 3 seconds, plus 1 = 4 seconds."},
      {t:"About 1 second", why:"That is far too short for 9 words in motion."},
      {t:"About 3 seconds", why:"You forgot to add the extra second."},
      {t:"About 10 seconds", why:"You added 1 to the number of words instead of the seconds."}
    ]},
    {id:"d1u13-l3-x4", after:3, type:"order", q:"Put these beats for a lost-cat poster video in a good order.", items:[
      {t:"Have you seen Miso?", why:"Open with a question that hooks people."},
      {t:"Small, gray, one white paw", why:"Then what she looks like."},
      {t:"Missing since Tuesday, near Hill Street", why:"Next, the video says when and where."},
      {t:"Miso · gray cat · Hill Street · Call 555-0142", why:"The last beat holds the whole message."}
    ]},
    {id:"d1u13-l3-x5", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="30" y="24" width="110" height="120" rx="10" stroke-width="2"/><text x="85" y="62" text-anchor="middle" class="s">Our garden opens</text><text x="85" y="78" text-anchor="middle" class="s">on Saturday with</text><text x="85" y="94" text-anchor="middle" class="s">plants, music, food</text><text x="85" y="110" text-anchor="middle" class="s">and a seed swap!</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="200" y="24" width="110" height="120" rx="10" stroke-width="2"/><text x="255" y="80" text-anchor="middle" font-weight="bold">Seed swap</text><text x="255" y="98" text-anchor="middle" font-weight="bold">on Saturday</text></svg>', alt:"Two phone story frames. A has four lines of small text: Our garden opens on Saturday with plants, music, food and a seed swap. B has two lines of large bold text: Seed swap on Saturday.", q:"Each frame stays on screen for 2 seconds. Which one works as a beat?", options:[
      {t:"A", why:"Thirteen small words need over 5 seconds by this lesson’s rule."},
      {t:"B", ok:true, why:"One idea in a few large words; it can be read in 2 seconds."}
    ]},
    {id:"d1u13-l3-x6", after:6, type:"match", q:"Match each move to what it is good for.", pairs:[["Fade in","Calm, serious messages","It is gentle and quiet."],["Word-by-word reveal","Building a sentence to a point","Words arrive in reading order."],["Scale up","Stressing one key word","The word grows a little."],["Swap","Showing a contrast in the same place","It says “not this, but this” in one place."]]},
    {id:"d1u13-l3-x7", after:8, type:"sort", q:"Sort each choice: does it help moving words stay readable, or not?", buckets:["Helps","Doesn’t help"], items:[
      {t:"A bold sans serif at a large size", b:0, why:"Sturdy strokes survive motion and small screens."},
      {t:"A thin script face", b:1, why:"Thin, joined letters break up when they move."},
      {t:"A scrim behind words over a busy video", b:0, why:"It evens out the background and raises contrast."},
      {t:"Each beat in a different place on the screen", b:1, why:"The eye has to hunt for every beat."},
      {t:"Moving, then holding still", b:0, why:"People read during the hold."},
      {t:"Words that slowly drift the whole time", b:1, why:"Drifting text is harder to read."}
    ]},
    {id:"d1u13-l3-x8", after:8, type:"mcq", q:"Ana’s story ends with the date and place on a frame that lasts 1 second. What should she change first?", options:[
      {t:"Hold the last frame much longer", ok:true, why:"The last beat carries the whole message and needs the longest hold."},
      {t:"Add a spin to the date so people notice it", why:"Spinning makes the date harder to read."},
      {t:"Move the date to the first frame only", why:"People who look up late would miss it; keep it in the last frame."},
      {t:"Use a lighter, thinner weight for the date", why:"Thin type is harder to read in motion."}
    ]},
    {id:"d1u13-l3-x9", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 160"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="30" y="24" width="110" height="130" rx="10" stroke-width="2"/><rect class="d-gold" x="36" y="30" width="98" height="118" rx="6" stroke-width="0"/><rect class="d-rose" x="44" y="36" width="40" height="40" rx="20" stroke-width="0"/><rect class="d-sage" x="90" y="40" width="36" height="36" stroke-width="0"/><text x="85" y="104" text-anchor="middle" class="s">Fix it</text><text x="85" y="120" text-anchor="middle" class="s">together</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="200" y="24" width="110" height="130" rx="10" stroke-width="2"/><rect class="d-gold" x="206" y="30" width="98" height="118" rx="6" stroke-width="0"/><rect class="d-rose" x="214" y="36" width="40" height="40" rx="20" stroke-width="0"/><rect class="d-sage" x="260" y="40" width="36" height="36" stroke-width="0"/><rect class="d-inkf" x="206" y="88" width="98" height="44" opacity="0.75"/><text x="255" y="106" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">Fix it</text><text x="255" y="124" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">together</text></svg>', alt:"Two story frames over the same busy, colorful picture. In A, small thin words Fix it together are placed straight on the picture. In B, the same words are bold and light, on a dark see-through band across the picture.", q:"Both frames show over a moving video. Which keeps the words readable?", options:[
      {t:"A", why:"Thin words straight on a busy picture lose contrast as the video changes."},
      {t:"B", ok:true, why:"A scrim gives the words an even, dark background, and the bold type survives motion."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Animate your beats", how:["Take your beat script from Your turn 1.","Make it move: as a phone story with text stickers, as slides with one gentle transition, or frame by frame in ibisPaint X.","Ask someone to watch once and tell you the message. Did they catch it all?"]},
     {t:"Reflect", how:["Which beat was hardest to keep short?","Did your hold times feel too long or too short when you watched?"]}
   ], proof:"A beat script with hold times, three saved beats in the lab, and notes on one kinetic type example."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional background. Hierarchy and order decide which word people meet first, still or moving."}],
   sources:[
     {t:"Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109.", url:"https://doi.org/10.1016/j.jml.2019.104047"},
     {t:"Art of the Title: North by Northwest (1959)", url:"https://www.artofthetitle.com/title/north-by-northwest/"}
   ]
  },
  /* ===================== LESSON 4 · Slides that support a speaker ===================== */
  {id:"d1u13-l4", title:"Slides that support a speaker", minutes:70,
   hook:{q:"A speaker shows a slide with nine lines of text and starts talking. What do most people in the room do?", options:["Read the slide, and stop listening","Listen first, then read the slide","Ignore the slide and watch the speaker"], answer:0,
     reveal:"**They read, and stop listening.** People read faster than anyone speaks, so a full slide turns the talk into a race. A slide should help people follow the speaker, not replace them. This lesson is about the design side of slides: one idea, a headline that says it, and a visual that proves it."},
   goals:[
     "Design a slide with one idea: a headline that states a claim and a visual that supports it",
     "Use hierarchy, a grid and a small set of slide types to keep a deck consistent",
     "Use builds and transitions only where they help the talk",
     "Adapt slides for online talks"
   ],
   learn:[
    {h:"The speaker comes first", body:[
      {lead:"In a talk, the speaker is the main channel. Slides are a second channel that should carry what words can’t: a picture, a number, a shape, a short claim."},
      "Other units cover the rest of a talk, so this lesson links to them instead of repeating them:",
      {list:[
        "**Planning the talk:** purpose, audience and main points are in the Speaking track ({{talk-purpose-central-idea|purpose and central idea}}).",
        "**Speaking with a visual:** pointing, pausing and explaining a picture are in {{visuals-while-explaining|speaking with a visual}}, with Mayer’s [[multimedia-principle|multimedia]], [[signaling-principle|signaling]] and [[redundancy-principle|redundancy]] principles.",
        "**Building slides in an app:** themes, layouts, speaker notes, contrast, alt text and sharing are in {{slide-design|slide design basics}} and {{accessible-slides|accessible slides}}."
      ]},
      "Here you look at slides as a designer: what goes on each one, how a deck stays consistent, and how motion fits in."
    ]},
    {h:"One idea, a headline that says it", body:[
      "Most slide apps start every slide with a short title and a list of bullets. Michael Alley, an engineering professor, suggests a different shape, the **[[assertion-evidence|assertion–evidence]]** approach:",
      {list:[
        "**The headline is a short sentence that makes a claim**, such as “Repair Café kept 312 things out of the trash this year”. A topic title such as “Results” makes people guess the point.",
        "**The body is visual evidence** for that claim: a photo, a chart, a diagram or one big number. Details move into the speaker’s words and notes."
      ]},
      "In a study with 110 engineering students, Garner and Alley (2013) found that students who saw assertion–evidence slides understood the content better, had fewer misconceptions and remembered more later than students who saw the same talk with standard bullet slides.",
      {fig:'<svg viewBox="0 0 340 236"><text x="10" y="16" font-weight="bold">Before</text><rect class="d-panel" x="10" y="24" width="320" height="86" rx="4" stroke-width="1.5"/><text x="22" y="44" font-weight="bold">Results</text><text x="22" y="62" class="s">• 312 items repaired (lamps, bikes, toys…)</text><text x="22" y="78" class="s">• 9 events, 41 volunteers, 2 new tools</text><text x="22" y="94" class="s">• Visitors said they would come again</text><text x="10" y="134" font-weight="bold">After</text><rect class="d-panel" x="10" y="142" width="320" height="86" rx="4" stroke-width="1.5"/><text x="22" y="162" font-weight="bold">We kept 312 things out of the trash</text><text x="90" y="210" text-anchor="middle" font-weight="bold" class="d-ink">312</text><rect class="d-soft" x="170" y="176" width="146" height="42" stroke-width="1.5"/><text x="243" y="202" text-anchor="middle" class="s">photo: a fixed lamp</text></svg>', alt:"Before: a slide titled Results with three bullet points about items repaired, events, volunteers and visitors. After: a slide whose headline is a sentence, We kept 312 things out of the trash, with a big number 312 and a photo of a fixed lamp.", cap:"The same content, before and after. The details move into what the speaker says."},
      "A quick check that many presentation designers use is a **[[glance-test|glance test]]**: show the slide for about three seconds and ask someone what it says. If they can’t tell you, the slide has too much on it or no clear point."
    ]},
    {h:"Hierarchy for a room", body:[
      "A slide is seen from far away, often on a dim projector, so it needs stronger hierarchy than a page:",
      {list:[
        "**One focal point.** The squint test from Unit 3 works on slides: blur your eyes, and the one thing that matters should stand out.",
        "**Big type.** The headline should be clearly bigger than anything else. Microsoft’s accessibility guidance for slides suggests at least 18 point for any text; most slide text should be much bigger.",
        "**Few words.** If a slide needs paragraphs, they belong in a handout.",
        "**One accent color.** Use it for the thing you will talk about, not for decoration.",
        "**Empty space.** Space around the main element makes it look important."
      ]},
      {warn:"Interesting pictures that don’t support the point are [[seductive-details|seductive details]]. Research has found they can pull attention away from the main point. A pretty stock photo is not evidence."}
    ]},
    {h:"Rewrite a crowded slide", body:[
      {h:"Your turn 1"},
      "Here is a slide from Farid’s talk to his neighbors about a shared tool library.",
      {ex:"Title: Tool library update\n• We now have 85 tools\n• Most borrowed: ladders, drills and a pressure washer\n• Borrowing is free for members\n• Members have saved money by borrowing instead of buying\n• We need two more volunteers on Saturdays\n• Opening hours: Saturdays 10–1", label:"Farid’s slide"},
      {ol:[
        "Decide the one point of this slide for his neighbors. Write it as a headline sentence of 12 words or fewer.",
        "Choose one piece of visual evidence: a photo, a big number or a simple chart. Describe it in one line.",
        "List the facts that move into his speaker notes, and any fact that needs its own slide."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Headline: Borrow a drill, don’t buy one: 85 tools are free to members\nVisual: a photo of the tool wall, with the three most-borrowed tools labeled\nSpeaker notes: most borrowed are ladders, drills and a pressure washer; members save money; open Saturdays 10–1\nOwn slide: “We need two Saturday volunteers” is a different point, an ask. It gets its own slide near the end, with how to sign up.", label:"Model answer to Your turn 1"},
      "Notice that nothing was deleted. Each fact found its right place: on the slide, in the speaker’s words, or on its own slide."
    ]},
    {h:"A small set of slide types", body:[
      "A deck looks designed when it uses a few slide types again and again, on one grid, like the master pages in Unit 7 ({{multi-page-consistency|consistency across many pages}}).",
      {table:[["Slide type","Use it for"],["Title","The talk’s name, the speaker, the date"],["[[section-divider|Section divider]]","A big, quiet slide that starts a new part"],["Claim and picture","A headline sentence with a photo or drawing"],["Big number","One number, with a short label of what it means"],["Chart or diagram","One chart that makes one point (Data Literacy track)"],["Quote","A short quote, with who said it"],["Ask or close","What you want people to do next"]]},
      "Give the deck a **[[slide-grid|slide grid]]**: the same margins on every slide, the headline always on the same line, and pictures that line up with the text edges. When the headline doesn’t jump around, people stop searching and start listening."
    ]},
    {h:"Builds and transitions", body:[
      "Slide apps offer [[transition|transitions]] between slides and [[animation|animations]] for the parts of a slide. Here is the designer’s view, using lessons 1 to 3:",
      {list:[
        "**[[progressive-reveal|Progressive reveal]].** Show the parts of a diagram or list one at a time, as you talk about them. People can’t read ahead, and their eyes go to the newest part. This uses the signaling principle.",
        "**One gentle transition** for the whole deck, such as a short fade. A new effect on every slide draws eyes to the effect.",
        "**Motion that means something.** A bar that grows to show an increase, or an arrow that moves along a process, can explain. Spinning titles can’t.",
        "**Short timing.** Builds should take well under a second, like interface motion. You, not the animation, set the pace."
      ]}
    ]},
    {h:"A big-number slide in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u13-l4-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: a claim slide with one big number",
       prompt:"Design one slide for Ngozi’s talk to the library board: a claim headline, one big number as evidence, and a short label. Check contrast, run the squint test and save.",
       text:"**A claim slide with one big number.**\n\nNgozi will ask the library board to keep the hall free for the Repair Café. Her strongest fact: volunteers repaired 312 items this year.\n\n**Set up.** Under **Page and grid**, set **Format** to **Slide or thumbnail 16:9 (1920 × 1080)**, the usual shape for slides. Make sure **Grid** is on, and set **Margin** to about 100.\n\n1. Add a heading with **＋ Heading**: **We kept 312 things out of the trash this year**. Place it at the top margin, across most of the width.\n2. Add the number **312** with **＋ Heading**, very large (about 380 px). This is the focal point. A new heading starts very wide, so set its **Width** to about 700; otherwise it covers the label and the lab draws a red dashed outline.\n3. Add a short label with **＋ Text** beside or under the number: **lamps, bikes, toys and clothes repaired by volunteers**.\n4. Optional: add a symbol with **＋ Symbol**, such as **Wrench**, small and quiet. A new symbol may start in a pale color, so set its color to match the text, such as #1D3B3A.\n5. Use dark text on a light background, or the reverse. Every text block must show ✓ for contrast.\n6. Tap **Squint test**. The number should stand out first, then the headline.\n7. Tap **☆ Save** and name it **Big number**.",
       rubric:["The headline is a sentence that makes a claim, not a topic","One big number is the clear focal point in the squint test","The label says in a few words what the number means","Text lines up on the grid, with the same margins on all sides","Every text block shows ✓ for contrast","I saved the slide as Big number"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Slide 1920 × 1080, background #FBF7F0. Margins 100 px.\nHeadline (Inter, 600, 72 px, #1D3B3A, 11.31 : 1): “We kept 312 things out of the trash this year”, across the top.\n312 (Inter, 800, 380 px, #B5532A, 4.64 : 1) at the left, below the headline.\nLabel (Inter, 400, 48 px, #1D3B3A) to the right of the number, lined up with its top: “lamps, bikes, toys and clothes repaired by volunteers”.\nWrench symbol, 88 px, #1D3B3A, above the label.\nSquint test: the orange 312 first, the headline second.", label:"Model answer to Your turn 2"},
      "The headline and the number tell the same story in two ways. The speaker can say the details: how many events, which item surprised them most."
    ]},
    {h:"Slides for online talks", body:[
      "Online, your slides may appear in a small window beside faces and a chat ({{speaking-online-talks|speaking in online presentations}}). Adjust the design:",
      {list:[
        "**Even bigger type and fewer words.** Some people watch on a phone.",
        "**Strong contrast.** Video compression blurs fine lines and soft colors.",
        "**Slide numbers.** People can then ask about “slide 6” in the chat.",
        "**A clear bottom edge.** In many video-call apps, live captions and controls appear near the bottom of the window, so keep key content away from it.",
        "**Fewer builds.** Shared screens can lag, so motion may stutter or arrive late."
      ]}
    ]},
    {h:"A deck on one grid", body:[
      {h:"Your turn 3"},
      "Plan a five-slide talk on paper. Choose any topic: a family trip, a club’s plans, a skill you can teach.",
      {ol:[
        "Draw five small rectangles, about 8 × 5 cm each.",
        "In each one, draw the same margins, and mark the headline line in the same place.",
        "Choose a slide type for each: for example title, claim and picture, big number, chart, ask.",
        "Write a claim headline on slides 2 to 4. Sketch the evidence as rough boxes.",
        "Photograph your page."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What learners often find in Your turn 3.**",
      {list:[
        "Claim headlines are harder to write than topic titles. That is useful: if you can’t write the claim, you may not know the slide’s point yet.",
        "Drawing the same margins five times shows quickly which slides are overcrowded.",
        "Some topics need a chart; many only need one good photo and a sentence."
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A topic title such as “Results”","A headline sentence that states the point"],["Reading bullet points aloud","Speak the details; show the evidence"],["A new layout on every slide","A few slide types on one grid"],["Pretty pictures that prove nothing","Visual evidence for the claim"],["Spinning, flying builds","Reveal parts as you speak, with one gentle transition"]]}
    ]},
    {h:"Key words", body:[
      {terms:["assertion-evidence","glance-test","progressive-reveal","slide-grid","section-divider","seductive-details"]}
    ]}
   ],
   try:[
    {id:"d1u13-l4-x1", after:1, type:"mcq", q:"Which slide headline follows the assertion–evidence approach?", options:[
      {t:"Night buses cut late shifts’ travel time in half", ok:true, why:"It is a short sentence that makes a claim the slide can prove."},
      {t:"Night buses", why:"This is only a topic, so people must guess the point."},
      {t:"Night buses: background, data, discussion and next steps", why:"It is a list of topics, not a claim."},
      {t:"Questions?", why:"This says nothing about the content."}
    ]},
    {id:"d1u13-l4-x2", after:1, type:"mcq", q:"What did Garner and Alley (2013) find about assertion–evidence slides?", options:[
      {t:"Students understood and recalled more", ok:true, why:"They also had fewer misconceptions than with bullet slides."},
      {t:"Students liked them more, but learned exactly the same", why:"The study measured better understanding and recall."},
      {t:"They work only for very short talks", why:"The study didn’t find a length limit."},
      {t:"Bullet points worked better for engineering students", why:"It was the other way around."}
    ]},
    {id:"d1u13-l4-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="10" y="24" width="150" height="90" rx="4" stroke-width="1.5"/><text x="22" y="42" class="s">Visitors per month</text><text x="85" y="88" text-anchor="middle" font-weight="bold">+40%</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="180" y="24" width="150" height="90" rx="4" stroke-width="1.5"/><text x="192" y="42" class="s">Visitors per month</text><text x="192" y="58" class="s">rose from 50 to 70,</text><text x="192" y="74" class="s">or 40%, after we</text><text x="192" y="90" class="s">moved to Sundays and</text><text x="192" y="106" class="s">added a kids’ corner</text></svg>', alt:"Two slides. A shows a small label, Visitors per month, and a large +40%. B shows the same label and five lines of small text explaining the rise from 50 to 70 visitors.", q:"Which slide is more likely to pass a three-second glance test?", options:[
      {t:"A", ok:true, why:"One big number is read at a glance; the speaker adds the details."},
      {t:"B", why:"Five lines of small text can’t be read in three seconds."}
    ]},
    {id:"d1u13-l4-x4", after:2, type:"mcq", q:"Lucía adds a beautiful beach photo to a slide about tax deadlines, “to make it less boring”. What is the risk?", options:[
      {t:"It is a seductive detail that distracts", ok:true, why:"Research has found that unrelated pictures can distract."},
      {t:"There is no risk, because pictures always help", why:"Only pictures that support the point help."},
      {t:"The photo will make the slide too small", why:"Slide size doesn’t change with a photo."},
      {t:"Beach photos are not allowed in slides", why:"They are allowed; the problem is that this one is unrelated."}
    ]},
    {id:"d1u13-l4-x5", after:5, type:"match", q:"Match each slide type to its job.", pairs:[["Section divider","Starting a new part of the talk","It is big and quiet."],["Big number","Making one figure memorable","It shows one number, with a short label of what it means."],["Claim and picture","Proving a point with a photo or drawing","It has a headline sentence plus evidence."],["Ask or close","Telling people what to do next","It is the last thing people see, so it says what to do."]]},
    {id:"d1u13-l4-x6", after:5, type:"sort", q:"Sort each habit: does it keep a deck consistent, or not?", buckets:["Consistent","Not consistent"], items:[
      {t:"The headline is always on the same line", b:0, why:"People stop searching for it."},
      {t:"The same margins on every slide", b:0, why:"This is a slide grid."},
      {t:"A different font for each section", b:1, why:"It makes each part look like a different deck."},
      {t:"A few slide types used again and again", b:0, why:"Repetition makes the deck feel designed."},
      {t:"Pictures placed wherever there is space", b:1, why:"They should line up with the grid."}
    ]},
    {id:"d1u13-l4-x7", after:6, type:"mcq", q:"Which use of motion in slides fits this lesson?", options:[
      {t:"Reveal each step as you explain it", ok:true, why:"Progressive reveal stops people reading ahead and points their eyes."},
      {t:"A different transition on every slide", why:"Varied effects draw attention to the effects."},
      {t:"Every bullet flies in from a different side", why:"Motion with no meaning distracts."},
      {t:"A title that spins for three seconds", why:"It wastes time and explains nothing."}
    ]},
    {id:"d1u13-l4-x8", after:9, type:"mcq", q:"Priya will present on a video call. Which change helps most?", options:[
      {t:"Bigger type, fewer words, a clear bottom edge", ok:true, why:"Slides may be small, and captions or controls often appear at the bottom."},
      {t:"Smaller type, so more fits on each slide", why:"Online slides are often seen in small windows; text must be bigger."},
      {t:"More builds and effects on every slide, to keep people interested", why:"Shared screens can lag, so motion may stutter."},
      {t:"Pale gray text for a softer look", why:"Video compression blurs soft colors; contrast must be strong."}
    ]},
    {id:"d1u13-l4-x9", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="10" y="14" font-weight="bold">A</text><rect class="d-panel" x="10" y="20" width="100" height="62" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="18" y="28" width="70" height="7"/><rect class="d-panel" x="120" y="20" width="100" height="62" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="128" y="28" width="66" height="7"/><rect class="d-panel" x="230" y="20" width="100" height="62" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="238" y="28" width="74" height="7"/><rect class="d-soft" x="18" y="44" width="84" height="30" stroke-width="1"/><rect class="d-soft" x="128" y="44" width="40" height="30" stroke-width="1"/><rect class="d-soft" x="238" y="44" width="84" height="30" stroke-width="1"/><text x="10" y="102" font-weight="bold">B</text><rect class="d-panel" x="10" y="108" width="100" height="62" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="30" y="150" width="60" height="7"/><rect class="d-panel" x="120" y="108" width="100" height="62" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="128" y="116" width="66" height="7"/><rect class="d-panel" x="230" y="108" width="100" height="62" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="270" y="130" width="54" height="7"/><rect class="d-soft" x="18" y="116" width="60" height="28" stroke-width="1"/><rect class="d-soft" x="150" y="132" width="64" height="30" stroke-width="1"/><rect class="d-soft" x="236" y="146" width="40" height="18" stroke-width="1"/></svg>', alt:"Two rows of three slide thumbnails. In row A, the dark headline bar is at the top left of every slide, and the pictures line up under it. In row B, the headline bar is at the bottom on one slide, the top on another and the middle right on the third, and the pictures are scattered.", q:"Which row of slides uses a slide grid?", options:[
      {t:"A", ok:true, why:"The headline is on the same line on every slide, and the pictures line up with it."},
      {t:"B", why:"The headline jumps around, so people must search for it on every slide."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Redesign one real slide", how:["Find a slide you made, or one shared at work, school or a club.","Rewrite its title as a claim, replace bullets with one piece of evidence, and move details to the notes."]},
     {t:"Glance test", how:["Show your new slide to someone for three seconds.","Ask what it said. Change it until they can tell you."]},
     {t:"Reflect", how:["Which was hardest: the claim, the evidence, or deleting words?","Which slide types would you use most?"]}
   ], proof:"A rewritten slide plan, a big-number slide saved in the lab, and a five-slide deck sketched on one grid."},
   read:[{book:"eps", where:"Chapter 9 “Presentation Aids in Speaking”", note:"Optional. A public speaking text on when visual aids help a talk and how to use them."}],
   sources:[
     {t:"Garner, J. K., & Alley, M. P. (2013). How the design of presentation slides affects audience comprehension: A case for the assertion-evidence approach. International Journal of Engineering Education, 29(6), 1564–1579.", url:"https://pure.psu.edu/en/publications/how-the-design-of-presentation-slides-affects-audience-comprehens/"}
   ]
  },
  /* ===================== LESSON 5 · Social media formats and safe zones ===================== */
  {id:"d1u13-l5", title:"Social media formats and safe zones", minutes:65,
   hook:{q:"You post a tall story with the date at the very bottom. On your friend’s phone, what may cover the date?", options:["The app’s reply box and buttons","Nothing: apps never cover your design","Only the battery icon"], answer:0,
     reveal:"**The app’s own controls.** Social apps lay names, captions, buttons, progress bars and reply boxes over your picture. The area they leave clear is called the **safe zone**, and key words belong inside it. This lesson shows the common shapes of posts and how to design for them."},
   goals:[
     "Name the common social media aspect ratios as of December 2026",
     "Keep key words and faces out of the areas apps cover",
     "Adapt one design from square to vertical instead of stretching it",
     "Write the words around a post: post text, alt text and readable hashtags"
   ],
   learn:[
    {h:"One message, many shapes", body:[
      {lead:"A social post is a small poster that people see while scrolling, often for less than a second, on a phone held in one hand."},
      "Everything from earlier units applies: one focal point, clear hierarchy, strong contrast. What is new is the frame. Each app shows posts in a few fixed shapes, then puts its own buttons and text on top. A good social design starts by choosing the shape and finding the parts the app will cover.",
      "Social apps change their layouts often. So this lesson teaches the general patterns and the questions to ask. Before you publish, check the app’s own help pages for its current sizes."
    ]},
    {h:"Common formats, as of December 2026", body:[
      "The shape of a post is its [[aspect-ratio|aspect ratio]]: width compared with height. As of December 2026, these are the common **[[social-format|social formats]]**. Most apps accept images 1080 pixels wide:",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-soft" x="10" y="40" width="72" height="72" stroke-width="1.5"/><text x="46" y="80" text-anchor="middle" font-weight="bold">1:1</text><text x="46" y="132" text-anchor="middle" class="s">square</text><rect class="d-sage" x="94" y="30" width="72" height="90" stroke-width="1.5"/><text x="130" y="80" text-anchor="middle" font-weight="bold">4:5</text><text x="130" y="140" text-anchor="middle" class="s">portrait</text><rect class="d-gold" x="178" y="10" width="72" height="128" stroke-width="1.5"/><text x="214" y="80" text-anchor="middle" font-weight="bold">9:16</text><text x="214" y="158" text-anchor="middle" class="s">vertical</text><rect class="d-rose" x="262" y="56" width="72" height="40" stroke-width="1.5"/><text x="298" y="81" text-anchor="middle" font-weight="bold">16:9</text><text x="298" y="116" text-anchor="middle" class="s">landscape</text><text x="170" y="190" text-anchor="middle" class="s">All drawn the same width, as on a phone.</text></svg>', alt:"Four rectangles of the same width: a 1 to 1 square, a 4 to 5 portrait, a tall 9 to 16 vertical one and a short 16 to 9 landscape one.", cap:"At the same width, a vertical post takes almost twice the height of a square one."},
      {table:[["Ratio","Common size","Where it often appears"],["1:1 square","1080 × 1080 px","Feed posts, profile grids"],["4:5 portrait","1080 × 1350 px","Feed posts that take more of a phone screen"],["9:16 vertical","1080 × 1920 px","Stories, short videos, full-screen phone views"],["16:9 landscape","1920 × 1080 px","Video sites, link previews, slides"]]},
      "Taller posts fill more of a phone screen while people scroll, which is why portrait and vertical formats are common. But a tall post is not always better: a square is often the shape apps use for small previews and profile grids."
    ]},
    {h:"How apps crop and preview", body:[
      "The same post can be shown in several places, at different sizes and shapes:",
      {list:[
        "**In the feed**, at full width.",
        "**In a [[profile-grid-crop|profile grid]]**, many apps show a small crop of each post, often from its center.",
        "**In a link preview or a search result**, as a small rectangle beside a title.",
        "**In a story or full-screen view**, with the app’s controls on top."
      ]},
      {key:"Put the focal point and key words near the middle. The edges are the parts most likely to be cropped or covered."}
    ]},
    {h:"Safe zones", body:[
      "On full-screen vertical posts, apps place their **[[platform-overlay|overlays]]** on top of your design: the account name and progress bars at the top, a caption and a reply box at the bottom, and often a column of buttons (like, comment, share) on one side. A **[[social-safe-zone|safe zone]]** is the area that stays clear. It is like the [[print-safe-area|print safe area]] from Unit 11 and the phone [[safe-area|safe area]] from Unit 12.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="110" y="10" width="120" height="213" rx="10" stroke-width="2"/><rect class="d-inkf" x="110" y="10" width="120" height="28" rx="10" opacity="0.25"/><rect class="d-inkf" x="110" y="180" width="120" height="43" rx="10" opacity="0.25"/><rect class="d-inkf" x="204" y="100" width="26" height="80" opacity="0.25"/><circle class="d-inkf" cx="217" cy="116" r="6"/><circle class="d-inkf" cx="217" cy="138" r="6"/><circle class="d-inkf" cx="217" cy="160" r="6"/><rect class="d-inkf" x="118" y="18" width="40" height="5"/><rect class="d-inkf" x="118" y="194" width="70" height="5"/><rect class="d-panel" x="118" y="206" width="80" height="10" rx="5" stroke-width="1"/><rect class="d-sage" x="120" y="48" width="78" height="124" stroke-width="2" stroke-dasharray="5 3" fill="none"/><text x="159" y="114" text-anchor="middle" class="s">key words</text><text x="159" y="128" text-anchor="middle" class="s">and faces</text><text x="100" y="30" text-anchor="end" class="s">name, progress</text><text x="100" y="204" text-anchor="end" class="s">caption, reply</text><text x="240" y="144" class="s">buttons</text><text x="170" y="244" text-anchor="middle" class="s">A general pattern; each app differs.</text></svg>', alt:"A tall phone frame. A shaded band at the top holds the account name and progress bar. A deeper shaded band at the bottom holds a caption and a reply box. A shaded column on the right holds three round buttons. A dashed green rectangle in the middle, labeled key words and faces, marks the safe zone.", cap:"Keep key words and faces inside the clear middle. Pictures and color can run under the overlays."},
      "The exact sizes differ between apps and change over time, so designers use a cautious rule of thumb: keep words and faces away from roughly the top seventh, the bottom fifth and the edges of a vertical post. Backgrounds and photos can still run to the edges.",
      "In the Design Lab, the **Square post** and **Story** formats have a **Safe zones** button. It shades a rule-of-thumb area where apps often place buttons, names and captions: a band at the top and a deeper band at the bottom of a story, and a thin border on a square post."
    ]},
    {h:"A square post with safe zones", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"poster", task:"d1u13-l5-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 1: check a square post",
       prompt:"Check the Repair Café square post: turn on Safe zones, fix anything in the shaded border, fix the contrast of the date line, and save.",
       text:"**Check a square post.**\n\nThe lab opens Ngozi’s square post for the Repair Café.\n\n1. Tap **Safe zones**. A thin shaded border appears. No words should be inside it.\n2. Select the date line. Read the contrast line under **Color**. The orange on cream shows **⚠ 2.79 : 1**: it fails even for large text.\n3. Change the date line’s color to a darker orange, such as #B5532A. It should now show ✓.\n4. Add **Free** to the date line with **✎ Edit text**: **Sunday, June 7 · 1 to 4 p.m. · Library hall · Free**. If it no longer fits on one line, let it wrap, and tap **↧ Make room below** if anything overlaps.\n5. Tap **Squint test**. The name should stand out first.\n6. Tap **☆ Save** and name the version **Square**.",
       rubric:["With Safe zones on, no words are in the shaded border","The date line shows ✓ for contrast","The post says it is free","The name stands out first in the squint test","I saved the version as Square"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Date line: #B5532A on #FBF7F0 (4.64 : 1), Inter 600, 34 px, still on one line: “Sunday, June 7 · 1 to 4 p.m. · Library hall · Free”.\nAll words start at the 72 px margin, outside the shaded border.\nSquint test: the photo and “Repair Café” first, then the date.", label:"Model answer to Your turn 1"},
      "The preset’s grid margin (72 px) is wider than the lab’s shaded border, so a design on the grid is already safe. A grid with generous margins does much of the safe-zone work for you."
    ]},
    {h:"Adapt, don’t just stretch", body:[
      "One message often needs several shapes: a square for the feed, a vertical version for stories. **[[format-adaptation|Format adaptation]]** means recomposing the design for each shape, not stretching it or cropping it blindly.",
      {fig:'<svg viewBox="0 0 340 210"><rect class="d-panel" x="10" y="40" width="90" height="90" stroke-width="1.5"/><rect class="d-soft" x="10" y="40" width="90" height="42" stroke-width="0"/><rect class="d-inkf" x="18" y="90" width="60" height="9"/><rect class="d-softf" x="18" y="106" width="70" height="5"/><rect class="d-softf" x="18" y="118" width="50" height="5"/><text x="55" y="150" text-anchor="middle" class="s">square</text><rect class="d-panel" x="125" y="10" width="72" height="128" stroke-width="1.5"/><rect class="d-soft" x="125" y="10" width="72" height="60" stroke-width="0"/><rect class="d-inkf" x="131" y="80" width="48" height="12"/><rect class="d-softf" x="131" y="102" width="56" height="5"/><rect class="d-softf" x="131" y="126" width="40" height="5"/><text x="161" y="158" text-anchor="middle" class="s">stretched</text><rect class="d-panel" x="250" y="10" width="72" height="128" stroke-width="1.5"/><rect class="d-inkf" x="250" y="10" width="72" height="18" opacity="0.2"/><rect class="d-inkf" x="250" y="112" width="72" height="26" opacity="0.2"/><rect class="d-soft" x="250" y="10" width="72" height="50" stroke-width="0"/><rect class="d-inkf" x="256" y="66" width="56" height="12"/><rect class="d-softf" x="256" y="84" width="60" height="5"/><rect class="d-rose" x="256" y="96" width="52" height="8" stroke-width="0"/><text x="286" y="158" text-anchor="middle" class="s">recomposed</text><text x="170" y="196" text-anchor="middle" class="s">Recomposed: bigger words, all in the clear middle.</text></svg>', alt:"Three versions of a post. A square one with a picture on top and text below. A stretched vertical one, where the same blocks are spread out and the last line ends up near the bottom edge. A recomposed vertical one, with shaded bands at top and bottom, and the picture, a larger headline and the details grouped in the clear middle.", cap:"Stretching moves the last line into the area the app covers. Recomposing keeps it safe."},
      {list:[
        "**Keep the hierarchy**, not the positions. The headline stays first, but it may move.",
        "**Group the words** in the clear middle of a vertical post, rather than spreading them over its full height.",
        "**Make the type bigger** for full-screen formats; they are seen at arm’s length and often briefly.",
        "**Recrop the photo** so the subject stays in view ({{photo-composition|photo composition}}, Unit 8)."
      ]}
    ]},
    {h:"From square to story", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u13-l5-s2", start:"social-square", compare:"d1u13-l5-s1", textLabel:"Your brief", t:"Your turn 2: from square to story",
       prompt:"Adapt your square Repair Café post into a story. Recompose it so the key words are in the clear middle with Safe zones on. Save it and compare it with the square version in Before and after.",
       text:"**From square to story.**\n\n1. Use **Start from a saved version…** to open your **Square** version from Your turn 1. (If you don’t have one, use the post the lab opens.)\n2. Under **Page and grid**, set **Format** to **Story (1080 × 1920 px)**. The blocks stretch to fit the new shape.\n3. Tap **Safe zones**. Look at the date line: it is probably in the deeper shaded band at the bottom.\n4. Recompose. Keep the photo at the top; it may run under the top band. Move the name, the line “Bring something broken. Leave with it fixed.” and the date so they are grouped in the clear middle. Make the name bigger (about 130 px) and the date line bigger (about 48 px).\n5. Check that every text block still shows ✓, and that no words are in a shaded band.\n6. Save as **Story**. Then look at **Before and after**: it shows your Square from Your turn 1 beside this Story. Drag the line to compare them. (Under **Saved versions**, **Compare with…** also lists Square, under “Other tasks”.)",
       rubric:["With Safe zones on, no words are in the top or bottom bands","The words are grouped together, not spread over the whole height","The name and the date are bigger than in the square version","The hierarchy is the same: name first, then the promise, then the date","Every text block shows ✓ for contrast","I saved the version as Story"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Story, 1080 × 1920, background #FBF7F0.\nPhoto: x 0, y 0, 1080 × 760 (it runs under the top band; no words there).\n“Repair Café”: y 820, Inter 700, 130 px, #1D3B3A.\n“Bring something broken. Leave with it fixed.”: y 990, 52 px.\nDate line: y 1180, Inter 600, 48 px, #B5532A, two lines, ending above 1340.\nBelow 1536 px: empty cream, under the app’s caption and reply box.", label:"Model answer to Your turn 2"},
      "After stretching, the date line was near 1650 px, inside the bottom band. On a real phone, the reply box would have covered the one thing people need: when and where."
    ]},
    {h:"The words around the picture", body:[
      "A post is more than its picture. Three pieces of text travel with it:",
      {list:[
        "**The post text.** Repeat the key facts here: what, when, where. Search, translation tools and screen readers can use it, and people can copy a date or an address.",
        "**Alt text.** Most social apps let you add a description to each image. Describe what matters, including any words in the picture ({{writing-alt-text|writing alt text}}, Unit 8).",
        "**Hashtags.** Write each word with a capital letter, as in #RepairCafe or #FixItDontTrashIt. This **[[camelcase-hashtag|CamelCase]]** style helps everyone read the words, and helps screen readers say them as words rather than one long string. Put hashtags at the end, not in the middle of sentences."
      ]},
      {warn:"Screen readers read each emoji’s name aloud, such as “hammer and wrench”. A row of ten emojis becomes ten names. Use a few, after the words, not instead of them."}
    ]},
    {h:"Write the words for a post", body:[
      {h:"Your turn 3"},
      "Write the text that goes with your Repair Café story or square post.",
      {ol:[
        "Post text: two or three short sentences with the key facts.",
        "Alt text: one or two sentences that describe the image and include the words in it.",
        "Two or three hashtags in CamelCase.",
        "Read it all aloud, as a screen reader would, including any emojis by name. Cut anything that sounds clumsy."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Post text: Repair Café is back! Bring a broken lamp, bike, toy or jacket, and volunteers will help you fix it. Sunday, June 7, 1 to 4 p.m., Library hall. Free.\nAlt text: Poster with a colorful wave pattern. Text: Repair Café. Bring something broken. Leave with it fixed. Sunday, June 7, 1 to 4 p.m., Library hall, free.\nHashtags: #RepairCafe #FixItTogether", label:"Model answer to Your turn 3"},
      "Notice that the post text repeats the date and place. If the picture doesn’t load, is cropped, or can’t be seen, the message still arrives."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Key words at the very top or bottom of a story","Keep them in the clear middle; check with Safe zones"],["Stretching a square post into a story","Recompose: group the words, make them bigger"],["Facts only inside the picture","Repeat them in the post text and the alt text"],["Hashtags in lowercase, run together","CamelCase, such as #RepairCafe"],["Trusting old size charts","Check each app’s help pages before you publish"]]}
    ]},
    {h:"Key words", body:[
      {terms:["social-format","feed-post","vertical-video","profile-grid-crop"]}
    ]},
    {h:"Key words: safe zones and text", body:[
      {terms:["social-safe-zone","platform-overlay","format-adaptation","camelcase-hashtag"]}
    ]}
   ],
   try:[
    {id:"d1u13-l5-x1", after:1, type:"match", q:"Match each aspect ratio to a common size.", pairs:[["1:1","1080 × 1080 px","It is a square."],["4:5","1080 × 1350 px","It is a portrait shape."],["9:16","1080 × 1920 px","It is vertical and fills the screen."],["16:9","1920 × 1080 px","It is a landscape shape."]]},
    {id:"d1u13-l5-x2", after:2, type:"mcq", q:"Why put the focal point and key words near the middle of a post?", options:[
      {t:"Edges are cropped or covered first", ok:true, why:"Grids, previews and overlays all affect the edges first."},
      {t:"Because centered text is always easier for people to read", why:"Centered text isn’t easier to read; the reason is cropping."},
      {t:"Apps reject posts with text near the edge", why:"They accept them; the text may just be hidden."},
      {t:"The middle prints better", why:"Social posts are seen on screens, not printed."}
    ]},
    {id:"d1u13-l5-x3", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 200"><text x="40" y="16" font-weight="bold">A</text><rect class="d-panel" x="60" y="10" width="90" height="160" rx="8" stroke-width="2"/><rect class="d-inkf" x="60" y="10" width="90" height="22" rx="8" opacity="0.2"/><rect class="d-inkf" x="60" y="138" width="90" height="32" rx="8" opacity="0.2"/><text x="105" y="88" text-anchor="middle" font-weight="bold">Book fair</text><text x="105" y="158" text-anchor="middle" class="s">Sat 10 a.m.</text><text x="190" y="16" font-weight="bold">B</text><rect class="d-panel" x="210" y="10" width="90" height="160" rx="8" stroke-width="2"/><rect class="d-inkf" x="210" y="10" width="90" height="22" rx="8" opacity="0.2"/><rect class="d-inkf" x="210" y="138" width="90" height="32" rx="8" opacity="0.2"/><text x="255" y="80" text-anchor="middle" font-weight="bold">Book fair</text><text x="255" y="100" text-anchor="middle" class="s">Sat 10 a.m.</text></svg>', alt:"Two story frames with shaded bands at the top and bottom. In A, Book fair is in the middle, and Sat 10 a.m. is inside the bottom shaded band. In B, Book fair and Sat 10 a.m. are together in the clear middle.", q:"The shaded bands show where the app’s controls appear. Which story is safe?", options:[
      {t:"A", why:"The time is in the bottom band, where a reply box or caption may cover it."},
      {t:"B", ok:true, why:"Both lines are in the clear middle."}
    ]},
    {id:"d1u13-l5-x4", after:3, type:"sort", q:"Sort each item: may it run under the app’s overlays, or should it stay in the safe zone?", buckets:["May run under","Keep in the safe zone"], items:[
      {t:"A background color", b:0, why:"Covering part of it loses nothing."},
      {t:"The date and place", b:1, why:"Key words must stay readable."},
      {t:"A photo of a sky", b:0, why:"A background picture can run to the edges."},
      {t:"A person’s face", b:1, why:"Faces covered by buttons look careless."},
      {t:"The headline", b:1, why:"It is the main message."}
    ]},
    {id:"d1u13-l5-x5", after:6, type:"mcq", q:"Hana needs a story version of her square post. What should she do?", options:[
      {t:"Recompose it, with bigger words in the middle", ok:true, why:"Format adaptation keeps the hierarchy, not the positions."},
      {t:"Stretch the square to 9:16", why:"Stretching spreads the text into the covered bands."},
      {t:"Put the square in the middle with empty bands above and below", why:"The words stay safe, but it wastes most of the screen and keeps the type small."},
      {t:"Crop the top and bottom of the square", why:"Cropping a square can’t make it taller."}
    ]},
    {id:"d1u13-l5-x6", after:9, type:"mcq", q:"Which hashtag is easiest for everyone, including screen reader users, to read?", options:[
      {t:"#NightMarketFriday", ok:true, why:"CamelCase shows where each word starts."},
      {t:"#fridaynightmarket", why:"In lowercase, the words run together."},
      {t:"#NIGHTMARKETFRI", why:"All capitals also hide the word breaks."},
      {t:"#night_market_fri_2026", why:"It is long and cluttered, and screen readers may read every underscore aloud."}
    ]},
    {id:"d1u13-l5-x7", after:9, type:"mcq", q:"Why repeat the date and place in the post text when they are already in the picture?", options:[
      {t:"So it arrives if the picture can’t be seen", ok:true, why:"Screen readers, slow connections, crops and translation tools all use the text."},
      {t:"Apps require every post to have text", why:"Most apps allow posts without text."},
      {t:"To make the post longer for the algorithm", why:"The reason is access, not length."},
      {t:"There is no good reason; it is only repetition that wastes space", why:"The repetition makes the message reach more people."}
    ]},
    {id:"d1u13-l5-x8", after:9, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="10" y="24" width="150" height="90" rx="6" stroke-width="1.5"/><text x="20" y="46" class="s">Market on Friday!</text><text x="20" y="64" class="s">🍞🍞🍞🎉🎉🎉🎶🎶🎶</text><text x="20" y="82" class="s">#fridaynightmarket</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="180" y="24" width="150" height="90" rx="6" stroke-width="1.5"/><text x="190" y="46" class="s">Night market, Friday</text><text x="190" y="64" class="s">6–10 p.m., Hill Street 🍞</text><text x="190" y="82" class="s">#FridayNightMarket</text></svg>', alt:"Two post texts. A says Market on Friday!, then nine emojis of bread, party poppers and music notes, then #fridaynightmarket in lowercase. B says Night market, Friday, 6 to 10 p.m., Hill Street, one bread emoji, then #FridayNightMarket in CamelCase.", q:"Which post text works better with a screen reader?", options:[
      {t:"A", why:"A screen reader would say nine emoji names, and the hashtag runs together."},
      {t:"B", ok:true, why:"The facts come first, there is one emoji, and the hashtag is in CamelCase."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Check a real post", how:["Find a post you or a group you belong to shared recently.","Look at it in the feed, in the profile grid and full screen. Was anything cropped or covered?"]},
     {t:"One message, two shapes", how:["Make a square and a vertical version of one announcement for a friend, a club or yourself.","Check both with the Safe zones button in the lab before you share."]},
     {t:"Reflect", how:["Which format did your message suit best?","Did writing the alt text change what you put in the picture?"]}
   ], proof:"A square post and a story saved in the lab, both clear of the shaded areas, plus post text, alt text and hashtags."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional background. Framing and placement in a fixed shape."}],
   sources:[
     {t:"W3C WAI: Images tutorial (writing text alternatives)", url:"https://www.w3.org/WAI/tutorials/images/"}
   ]
  },
  /* ===================== LESSON 6 · Thumbnails and covers ===================== */
  {id:"d1u13-l6", title:"Thumbnails and covers", minutes:60,
   hook:{q:"A video thumbnail looks great on your computer screen. Where will most people first see it?", options:["Small, in a list on a phone, among many others","Full screen, one at a time","Printed on a poster"], answer:0,
     reveal:"**Small, among many others.** Most thumbnails are first seen a few centimeters wide, in a scrolling list, next to other thumbnails that compete for the same glance. A good thumbnail is designed for that size first. It also has to tell the truth about what people will get."},
   goals:[
     "Explain what thumbnails and covers do, and how small they are seen",
     "Design a thumbnail that reads at a tiny size",
     "Check the shape a platform asks for, and leave room for its badges",
     "Make thumbnails honest, and consistent across a series"
   ],
   learn:[
    {h:"Tiny pictures that decide a click", body:[
      {lead:"A thumbnail is a small preview picture. It stands for a video, an article, a podcast or a post in a list, and people decide in a moment whether to open it."},
      "A **[[video-thumbnail|video thumbnail]]** is the still picture people see before they press play. A **[[cover-image|cover]]** does the same job elsewhere: the first picture of a multi-image post, the frame that represents a short video in a profile grid, a podcast’s square picture, or the picture at the top of an event page.",
      "Both are tiny posters. They need one focal point, a few big words at most, and strong contrast, because they are seen small and fast."
    ]},
    {h:"Design for the smallest size", body:[
      "In a list on a phone, a thumbnail may be only a few centimeters wide. Details that look rich on a big screen turn into noise.",
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="10" y="10" width="208" height="117" rx="4" stroke-width="1.5"/><circle class="d-rose" cx="70" cy="68" r="34" stroke-width="1.5"/><rect class="d-sage" x="120" y="36" width="80" height="14" stroke-width="0"/><text x="160" y="47" text-anchor="middle" class="s">Fix a wobbly</text><rect class="d-sage" x="120" y="54" width="80" height="14" stroke-width="0"/><text x="160" y="65" text-anchor="middle" class="s">chair in 5 min</text><text x="114" y="150" text-anchor="middle" class="s">How it looks on your computer</text><rect class="d-panel" x="250" y="40" width="72" height="40" rx="2" stroke-width="1.5"/><circle class="d-rose" cx="270" cy="60" r="12" stroke-width="1"/><rect class="d-sage" x="286" y="52" width="30" height="5" stroke-width="0"/><rect class="d-sage" x="286" y="60" width="30" height="5" stroke-width="0"/><text x="286" y="104" text-anchor="middle" class="s">In a phone list</text><text x="170" y="180" text-anchor="middle" class="s">The words become two thin bars. Only shapes survive.</text></svg>', alt:"Left: a large thumbnail with a round subject and two lines of text, Fix a wobbly chair in 5 min, labeled how it looks on your computer. Right: the same thumbnail very small, labeled in a phone list; the words are now just two thin bars.", cap:"At list size, small words become lines. Design so the shapes alone still say something."},
      "The best way to check is a **[[shrink-test|shrink test]]**: look at your design at the size people will see it. Zoom out until it is about as wide as your thumb, or step back from the screen. Ask: what is it about? Can I read the words?",
      {list:[
        "**One subject, big.** A face, a hand, an object, filling much of the frame.",
        "**Few words, very large.** Up to about four words, as a headline, not a sentence. The title is shown next to the thumbnail anyway.",
        "**Strong value contrast.** Light against dark separates the subject from the background, even when small (Unit 3, [[value-contrast|value contrast]]).",
        "**A simple background.** Plain, blurred or dark backgrounds help the subject stand out.",
        "**Clear corners.** Many video sites show the video’s length in a bottom corner. Keep words and faces away from it."
      ]}
    ]},
    {h:"Judge thumbnails at list size", body:[
      {h:"Your turn 1"},
      "Open a video app or a podcast app on your phone and scroll a list.",
      {ol:[
        "Take one screenshot of a list with at least six thumbnails.",
        "Without zooming in, write which two you understood fastest, and which two you couldn’t read.",
        "For each of the four, say why: subject size, number of words, contrast, background.",
        "Which one would you click, and did the thumbnail or the title decide it?"
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "The fastest are usually one big face or object with a plain background and zero to three large words.",
        "The hardest have many small objects, long text, or text in a thin font over a busy photo.",
        "Many thumbnails from the same channel look alike. That helps regular viewers spot them, and it is the subject of the last part of this lesson."
      ]}
    ]},
    {h:"Check the shape first", body:[
      "Each platform asks for its own shape, and the rules change. Check the help pages when you make a thumbnail. For example, YouTube’s help page, checked in December 2026, asks for **16:9** thumbnails for ordinary videos and **9:16** for Shorts, as JPG or PNG images. Podcast apps usually ask for a square.",
      "The Design Lab’s **Slide or thumbnail 16:9 (1920 × 1080)** format has the shape YouTube asks for. You design it large, but people see it small, so work out how big your words will really look:",
      {ex:"Suppose a phone list shows your 1920 px wide thumbnail at 160 px wide.\n1920 ÷ 160 = 12, so everything looks 12 times smaller.\nA heading of 150 px looks about 150 ÷ 12 ≈ 12.5 px tall: the size of small body text.\nA heading of 240 px looks about 20 px tall, which reads easily.", label:"Worked example: how big the words really look"}
    ]},
    {h:"Honest thumbnails", body:[
      "Thumbnails decide whether people click, so they invite tricks. A thumbnail that promises more than the content gives is **[[clickbait]]**. It may win one click, then lose people’s trust.",
      {list:[
        "**Show what is really in it.** If the video shows a chair repair, show that chair, not a dramatic scene that never happens.",
        "**No fake interface.** Fake play buttons, fake notification dots or fake “LIVE” badges are deceptive patterns ({{deceptive-design|deceptive design}}, Unit 12).",
        "**Real faces with permission.** A person’s face in a thumbnail needs their consent, like any photo of them ([[model-release|model release]], Unit 8).",
        "**Respectful expressions.** Exaggerated shocked faces became a habit on some channels. Use expressions that fit the content."
      ]},
      {key:"A good thumbnail is a promise the content keeps."}
    ]},
    {h:"A thumbnail for a repair video", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u13-l6-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: a thumbnail that reads small",
       prompt:"Design a 16:9 thumbnail for a Repair Café video about fixing a wobbly chair. Keep the bottom-right corner clear. Pass the shrink test, then save.",
       text:"**A thumbnail that reads small.**\n\nThe Repair Café filmed a three-minute video: Oluwaseun shows how to fix a wobbly chair with glue and clamps. The video will appear in lists on phones.\n\n**Set up.** Under **Page and grid**, set **Format** to **Slide or thumbnail 16:9 (1920 × 1080)**. Keep the bottom-right corner clear, where many sites show the video’s length.\n\n1. Take a photo of any chair, or of a hand holding a tool, with your phone now. Tap **📷 Your photo** and choose it. (The pattern pictures under **＋ Image** show no subject, so they can’t pass this task.) Set the photo’s **X** to 960, **Y** to 0, **Width** to 960 and **Height** to 1080, so it fills the right half. Then use **Fill the frame** and **Zoom photo** to crop in close.\n2. Set **Background** to a dark color, such as #1D3B3A.\n3. Add **Fix a wobbly chair** with **＋ Heading**, very large (about 240 px), in a light color. Four words or fewer. Set its **X** to 72, **Y** to 100 and **Width** to 860, so the words stay left of the photo. They take three lines.\n4. Check the words’ contrast: ✓.\n5. Shrink test: tap **Zoom −** until it stops. On a phone, the page is then about 150 px wide, close to the 160 px of a phone list. Can you still read the words and see the subject?\n6. Tap **☆ Save** and name it **Thumbnail**.",
       rubric:["One subject fills much of the frame","Four words or fewer, very large, showing ✓ for contrast","The bottom-right corner has no words or faces","I can read the words and see the subject in the shrink test","The thumbnail shows what the video really contains","I saved it as Thumbnail"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Background #1D3B3A.\nPhoto: a close crop of a chair leg and a clamp, at the right, x 960, y 0, 960 × 1080.\nHeading: “Fix a wobbly chair” on three lines (“Fix a / wobbly / chair”), Inter 800, 240 px, #FBF7F0 (11.31 : 1), at the left: x 72, width 860, from y 100 to about y 900.\nBottom-right corner: part of the photo only, no words.\nShrink test: at thumb size, the light words and the chair leg still read.", label:"Model answer to Your turn 2"},
      "The words don’t repeat the whole title. The title, “How to fix a wobbly chair in five minutes with glue and clamps”, appears beside the thumbnail anyway. The thumbnail adds the picture and the hook."
    ]},
    {h:"A series people recognize", body:[
      "A channel, a podcast or a weekly post often has a **[[thumbnail-series|thumbnail series]]**: covers that share a layout, so regular viewers recognize them at a glance. It works like the brand templates in Unit 10.",
      {list:[
        "**Keep the same:** the position of the words, the typeface, one or two colors, a small logo or symbol, the kind of crop.",
        "**Change:** the picture and the words, which carry each episode’s own content.",
        "**Leave room** for longer and shorter titles, the way a template plans for its longest headline."
      ]},
      {fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="20" width="100" height="56" stroke-width="1.5"/><rect class="d-inkf" x="10" y="20" width="44" height="56"/><circle class="d-rose" cx="84" cy="48" r="18" stroke-width="1"/><rect class="d-panel" x="16" y="38" width="32" height="6" stroke-width="0"/><rect class="d-panel" x="16" y="50" width="26" height="6" stroke-width="0"/><rect class="d-panel" x="120" y="20" width="100" height="56" stroke-width="1.5"/><rect class="d-inkf" x="120" y="20" width="44" height="56"/><rect class="d-sage" x="174" y="30" width="38" height="38" stroke-width="1"/><rect class="d-panel" x="126" y="38" width="30" height="6" stroke-width="0"/><rect class="d-panel" x="126" y="50" width="22" height="6" stroke-width="0"/><rect class="d-panel" x="230" y="20" width="100" height="56" stroke-width="1.5"/><rect class="d-inkf" x="230" y="20" width="44" height="56"/><path class="d-gold" d="M290 70 L304 30 L318 70 Z" stroke-width="1"/><rect class="d-panel" x="236" y="38" width="32" height="6" stroke-width="0"/><rect class="d-panel" x="236" y="50" width="28" height="6" stroke-width="0"/><text x="170" y="104" text-anchor="middle" class="s">Same panel, type and place; a new picture each time.</text></svg>', alt:"Three thumbnails in a row. Each has a dark panel on the left with two light lines of text in the same place, and a different picture on the right: a circle, a square and a triangle.", cap:"A series keeps the frame and changes the content."}
    ]},
    {h:"Sketch a series", body:[
      {h:"Your turn 3"},
      "Plan three thumbnails for a short series: for example three repair videos, three recipes, or three episodes of a club podcast.",
      {ol:[
        "On paper, draw three rectangles in the series’ shape (16:9 for videos, square for a podcast).",
        "Decide what stays the same in all three: word position, color, typeface style, a symbol.",
        "Sketch each one with its own picture and up to four words.",
        "Hold the page at arm’s length. Can you tell the three apart, and see that they belong together?"
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What learners often find in Your turn 3.**",
      {list:[
        "A shared color panel or a fixed word position does most of the work. Too many shared parts make the three look identical.",
        "The pictures need different shapes or colors, or the three blur together at arm’s length.",
        "Planning three at once shows problems early, such as a title that is too long for the space."
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Repeating the full title in small type","Up to four big words; the title appears beside it"],["Many small objects","One subject, close and large"],["Judging it at full size only","Shrink test at list size"],["Words in the corner where the length badge goes","Keep corners clear"],["A thumbnail that promises more than the video","Show what is really in it"]]}
    ]},
    {h:"Key words", body:[
      {terms:["video-thumbnail","cover-image","shrink-test","clickbait","thumbnail-series"]}
    ]}
   ],
   try:[
    {id:"d1u13-l6-x1", after:0, type:"mcq", q:"Which of these is a cover, in this lesson’s sense?", options:[
      {t:"A podcast’s square picture in a list", ok:true, why:"It stands for the content in a list, like a thumbnail."},
      {t:"The last frame of a video", why:"A cover is shown before people open the content."},
      {t:"The caption written under a video in the feed", why:"That is text, not a preview picture."},
      {t:"The app’s own logo", why:"That belongs to the app, not to your content."}
    ]},
    {id:"d1u13-l6-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="16" font-weight="bold">B</text><rect class="d-panel" x="30" y="24" width="120" height="68" stroke-width="1.5"/><circle class="d-rose" cx="60" cy="58" r="6" stroke-width="1"/><circle class="d-sage" cx="80" cy="46" r="6" stroke-width="1"/><circle class="d-gold" cx="100" cy="66" r="6" stroke-width="1"/><circle class="d-soft" cx="120" cy="50" r="6" stroke-width="1"/><rect class="d-softf" x="36" y="80" width="108" height="4"/><text x="180" y="16" font-weight="bold">A</text><rect class="d-inkf" x="200" y="24" width="120" height="68"/><circle class="d-rose" cx="285" cy="58" r="26" stroke-width="1.5"/><rect class="d-panel" x="208" y="46" width="40" height="9" stroke-width="0"/><rect class="d-panel" x="208" y="60" width="32" height="9" stroke-width="0"/></svg>', alt:"Two small thumbnails. B has four tiny colored dots and a thin line of small text on a light background. A has a dark background, one large round subject and two thick light bars of text.", q:"These thumbnails are shown at list size. Which passes the shrink test?", options:[
      {t:"A", ok:true, why:"It has one large subject and two big words on a dark, plain background."},
      {t:"B", why:"Small objects and a thin line of text vanish at list size."}
    ]},
    {id:"d1u13-l6-x3", after:1, type:"sort", q:"Sort each choice for a thumbnail: helps at a tiny size, or hurts?", buckets:["Helps","Hurts"], items:[
      {t:"A close crop of one object", b:0, why:"A big subject survives shrinking."},
      {t:"A full sentence of text", b:1, why:"It becomes thin lines at list size."},
      {t:"Light words on a dark, plain background", b:0, why:"It gives strong value contrast."},
      {t:"Words in the bottom-right corner", b:1, why:"Many sites put the video length there."},
      {t:"A busy, detailed background", b:1, why:"It competes with the subject."}
    ]},
    {id:"d1u13-l6-x4", after:5, type:"mcq", q:"A 1920 px wide thumbnail is shown 160 px wide in a list. How tall does a 360 px heading look?", options:[
      {t:"About 30 px", ok:true, why:"1920 ÷ 160 = 12, and 360 ÷ 12 = 30."},
      {t:"About 360 px", why:"That is its size in the design, not in the list."},
      {t:"About 12 px", why:"12 is how many times smaller it looks, not the size."},
      {t:"About 3 px", why:"Divide by 12, not by 120."}
    ]},
    {id:"d1u13-l6-x5", after:6, type:"mcq", q:"Kwame’s video teaches how to change a bike tire. Which thumbnail is honest?", options:[
      {t:"His hands fitting the tire: “Flat tire? 10 min”", ok:true, why:"It shows what the video really contains."},
      {t:"A crash scene that isn’t in the video", why:"That promises drama the video doesn’t have. This is clickbait."},
      {t:"A fake red play button and a fake “LIVE” badge in the corner", why:"Fake interface parts are deceptive patterns."},
      {t:"A stranger’s face from the internet looking shocked", why:"It isn’t in the video, and it uses someone’s face without permission."}
    ]},
    {id:"d1u13-l6-x6", after:9, type:"sort", q:"In a thumbnail series, what usually stays the same and what changes?", buckets:["Stays the same","Changes each time"], items:[
      {t:"The position of the words", b:0, why:"People learn where to look."},
      {t:"The picture", b:1, why:"It shows each episode’s content."},
      {t:"The typeface", b:0, why:"It is part of the series’ look."},
      {t:"The words themselves", b:1, why:"Each episode has its own hook."},
      {t:"A small symbol or logo", b:0, why:"It marks the series."}
    ]},
    {id:"d1u13-l6-x7", after:9, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="16" font-weight="bold">B</text><rect class="d-inkf" x="30" y="24" width="80" height="45"/><rect class="d-panel" x="36" y="34" width="30" height="6" stroke-width="0"/><rect class="d-inkf" x="120" y="24" width="80" height="45"/><rect class="d-panel" x="126" y="34" width="30" height="6" stroke-width="0"/><rect class="d-inkf" x="210" y="24" width="80" height="45"/><rect class="d-panel" x="216" y="34" width="30" height="6" stroke-width="0"/><text x="10" y="96" font-weight="bold">A</text><rect class="d-inkf" x="30" y="104" width="80" height="45"/><rect class="d-panel" x="36" y="114" width="30" height="6" stroke-width="0"/><circle class="d-rose" cx="90" cy="130" r="12" stroke-width="1"/><rect class="d-inkf" x="120" y="104" width="80" height="45"/><rect class="d-panel" x="126" y="114" width="30" height="6" stroke-width="0"/><rect class="d-sage" x="168" y="118" width="24" height="24" stroke-width="1"/><rect class="d-inkf" x="210" y="104" width="80" height="45"/><rect class="d-panel" x="216" y="114" width="30" height="6" stroke-width="0"/><path class="d-gold" d="M268 144 L280 116 L292 144 Z" stroke-width="1"/></svg>', alt:"Two rows of three dark thumbnails with a light word bar at the top left. In row B, the three are identical. In row A, they share the dark color and word bar, but each has a different picture: a circle, a square and a triangle.", q:"Which row works as a series?", options:[
      {t:"A", ok:true, why:"They share a frame but have different pictures, so they belong together and can still be told apart."},
      {t:"B", why:"Identical thumbnails can’t be told apart; people may think they have seen it already."}
    ]},
    {id:"d1u13-l6-x8", after:6, type:"match", q:"Match each thumbnail problem to the better choice.", pairs:[["A long sentence in small type","Up to four large words","The title appears beside the thumbnail anyway."],["A dramatic scene that isn’t in the video","A real moment from the video","Thumbnails are a promise."],["Words in the bottom-right corner","Words away from the corners","Many sites show the length there."],["Ten small objects","One subject, cropped close","Only big shapes survive at list size."]]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A real cover", how:["Make a cover for something real: a family video, a club’s photo album, a recipe post or a podcast episode.","Do the shrink test on your phone before you share it."]},
     {t:"Reflect", how:["What did you have to leave out to make it read small?","Would the cover still be honest if someone watched the whole video?"]}
   ], proof:"Notes on six thumbnails, a thumbnail saved in the lab that passes the shrink test, and three series sketches."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional background. Value and shape: the elements that survive at a tiny size."}],
   sources:[
     {t:"YouTube Help: Add custom thumbnails (checked December 2026)", url:"https://support.google.com/youtube/answer/72431?hl=en"}
   ]
  },
  /* ===================== LESSON 7 · Short video: framing and captions ===================== */
  {id:"d1u13-l7", title:"Short video basics: framing and captions", minutes:70,
   hook:{q:"Someone watches your short video on a bus with the sound off. What decides whether they understand it?", options:["Clear pictures and captions they can read","The music you chose","How long the video is"], answer:0,
     reveal:"**Clear pictures and captions.** Many people watch with the sound off, and many can’t hear the sound at all. Short video is design in time: framing decides what people see, and captions decide whether they get the words. This lesson covers both, using a phone."},
   goals:[
     "Choose shot sizes and frame shots for a vertical or horizontal video",
     "Plan a short video as a shot list",
     "Explain who captions help, and the difference between open captions, closed captions and subtitles",
     "Design open captions that stay readable and out of the way"
   ],
   learn:[
    {h:"Design in time", body:[
      {lead:"A short video is a series of shots. Each shot is a moving picture with its own composition, and the cuts between them are the timing."},
      "You already know much of this. Unit 8 taught photo composition and the [[rule-of-thirds|rule of thirds]]; the Speaking track covers how to look and sound on camera ({{on-camera-presence|on-camera presence}}): [[camera-framing|framing]], [[headroom]] and [[key-light|light]]. This lesson adds what changes when the picture moves, and how to put words on it.",
      "Start with the format. A video for stories and short-video feeds is usually **vertical (9:16)**; a video for a video site or a slide is usually **horizontal (16:9)** (lesson 6). Hold the phone the right way **before** you film. Turning a horizontal video into a vertical one later throws away most of the picture."
    ]},
    {h:"Shot sizes", body:[
      "The **[[shot-size|shot size]]** is how much of the scene a shot shows. Mixing sizes keeps a video clear and lively.",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="10" y="10" width="72" height="128" rx="6" stroke-width="1.5"/><rect class="d-soft" x="14" y="100" width="64" height="34" stroke-width="0"/><circle class="d-ink" cx="46" cy="84" r="5" stroke-width="1.5"/><path class="d-ink" d="M46 89 V104 M40 96 H52 M46 104 L41 114 M46 104 L51 114" stroke-width="1.5"/><rect class="d-panel" x="92" y="10" width="72" height="128" rx="6" stroke-width="1.5"/><circle class="d-ink" cx="128" cy="56" r="14" stroke-width="2"/><path class="d-ink" d="M128 70 V112 M108 90 H148" stroke-width="2"/><rect class="d-panel" x="174" y="10" width="72" height="128" rx="6" stroke-width="1.5"/><circle class="d-ink" cx="210" cy="70" r="28" stroke-width="2.5"/><path class="d-ink" d="M196 100 Q210 128 224 100" stroke-width="2"/><rect class="d-panel" x="256" y="10" width="74" height="128" rx="6" stroke-width="1.5"/><rect class="d-gold" x="268" y="50" width="50" height="22" rx="4" stroke-width="2"/><path class="d-ink" d="M276 72 V110 M310 72 V110" stroke-width="3"/><text x="46" y="158" text-anchor="middle" font-weight="bold">Wide</text><text x="128" y="158" text-anchor="middle" font-weight="bold">Medium</text><text x="210" y="158" text-anchor="middle" font-weight="bold">Close-up</text><text x="293" y="158" text-anchor="middle" font-weight="bold">Detail</text><text x="46" y="176" text-anchor="middle" class="s">where</text><text x="128" y="176" text-anchor="middle" class="s">who, doing</text><text x="210" y="176" text-anchor="middle" class="s">feeling</text><text x="293" y="176" text-anchor="middle" class="s">how</text></svg>', alt:"Four vertical frames. Wide: a small person standing in a big space. Medium: a person from the waist up. Close-up: a face filling the frame. Detail: a tool or chair part filling the frame.", cap:"Four shot sizes, and the question each one answers."},
      {list:[
        "**Wide**, or [[establishing-shot|establishing shot]]: the whole place. Where are we?",
        "**[[medium-shot|Medium]]:** a person from the waist up. Who is this, and what are they doing?",
        "**[[close-up|Close-up]]:** a face or hands. How do they feel? What exactly are they doing?",
        "**Detail** ([[detail-shot|detail shot]]): one object or step. How does it work?"
      ]},
      "Extra shots that show the place, the tools or the work while someone talks are called **[[b-roll|B-roll]]**. They let you cut away from a talking face, and they show what the words describe.",
      {list:[
        "**Frame with the rule of thirds**, and give a moving or looking subject [[lead-room|lead room]].",
        "**Keep the phone steady:** lean on a wall, rest it on a stack of books, or use both hands with your elbows in.",
        "**Light the face from the front:** face a window, not with your back to it.",
        "**Get close for sound:** the phone’s microphone picks up the room. Film in a quiet place, near the person speaking."
      ]}
    ]},
    {h:"Plan a short video", body:[
      {h:"Your turn 1"},
      "Plan a 20-second vertical video as a [[shot-list|shot list]] (Unit 8). Choose a topic you can film this week: making tea, repotting a plant, fixing something small, a walk to a favorite place.",
      {ol:[
        "Write one sentence: what should viewers understand at the end?",
        "List 5 or 6 shots. For each, write the shot size, what we see, and about how many seconds it lasts.",
        "Start with a shot that shows what the video is about within the first two seconds.",
        "Mark which shots are B-roll."
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Point: you can repot a small plant in a few minutes.\n1 Detail (2 s): roots pushing out of the bottom of a small pot. Hook.\n2 Medium (4 s): Sione at a table with the plant, a bigger pot and soil. He says what he’ll do.\n3 Close-up (4 s): his hands loosen the roots. B-roll while he talks.\n4 Detail (3 s): soil going into the new pot. B-roll.\n5 Close-up (3 s): pressing the plant in.\n6 Medium (4 s): the finished plant on the windowsill. Sione: “Water it, and you’re done.”\nTotal: 20 seconds.", label:"Example answer to Your turn 1"},
      "Notice the first shot. It shows the problem at once, so people know what the video is about before they decide to scroll on."
    ]},
    {h:"Film three shots", body:[
      {h:"Your turn 2"},
      "Film three shots from your list, vertically.",
      {ol:[
        "Turn on the camera’s grid lines. On an iPhone, this is usually **Settings → Camera → Grid**. On Android phones, look in the camera app’s settings for **Grid lines**, **Grid** or **Grid type**; the name varies by phone maker.",
        "Film one medium shot, one close-up and one detail shot, 3 to 5 seconds each. Hold still for a second at the start and end of each.",
        "Play them back. Check: is the subject on a grid line or crossing point? Is there headroom? Is the light on the face or object? Can you hear the speaker clearly?"
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What learners often find in Your turn 2.**",
      {list:[
        "The first try is often shaky. Resting the phone on something makes the biggest difference.",
        "Close-ups and details look better than expected; wide shots on a phone often show too much clutter.",
        "Sound is the weakest part: echoes, fans and traffic. Moving closer helps more than any app."
      ]}
    ]},
    {h:"Why captions matter", body:[
      "**Captions** are the spoken words, and other important sounds, shown as text on the screen. They help many people:",
      {list:[
        "**People who are deaf or hard of hearing.** The World Health Organization’s fact sheet (March 2026) says that about 430 million people, more than 5% of the world’s population, need rehabilitation for disabling hearing loss, and estimates that over 700 million people will have disabling hearing loss by 2050.",
        "**People who can’t play the sound:** on a bus, at work, next to a sleeping baby. Surveys by advertising companies report that many people watch phone videos with the sound off; the numbers vary from survey to survey.",
        "**People who read better than they listen**, including many viewers in a second language, and, as the W3C notes, people who process written information better than audio."
      ]},
      "The Web Content Accessibility Guidelines treat captions as a basic requirement: success criterion 1.2.2, **Captions (Prerecorded)**, is at level A, the lowest level.",
      {table:[["Word","Meaning"],["Captions","Text of the speech and important sounds, in the same language"],["[[subtitles|Subtitles]]","A translation of the speech into another language (some countries use this word for captions too)"],["[[closed-captions|Closed captions]]","Viewers can turn them on or off; they come from a caption file or the app"],["[[open-captions|Open captions]]","Burned into the picture; always visible"]]},
      "Many apps can make captions automatically and save them as [[caption-file|caption files]]. Automatic captions often get names and terms wrong, so always read them through and correct them."
    ]},
    {h:"Captions people can read", body:[
      "Many short videos use **open captions**, designed as part of the picture, because not every app shows closed captions. Then caption design is your job:",
      {fig:'<svg viewBox="0 0 340 240"><text x="85" y="16" text-anchor="middle" font-weight="bold">Hard to read</text><rect class="d-panel" x="20" y="24" width="130" height="178" rx="8" stroke-width="2"/><rect class="d-gold" x="24" y="28" width="122" height="170" rx="6" stroke-width="0"/><circle class="d-rose" cx="85" cy="80" r="24" stroke-width="0"/><rect class="d-inkf" x="24" y="150" width="122" height="48" opacity="0.15"/><text x="85" y="164" text-anchor="middle" class="s">we glue the loose</text><text x="85" y="178" text-anchor="middle" class="s">leg first then</text><text x="85" y="192" text-anchor="middle" class="s">clamp it</text><text x="255" y="16" text-anchor="middle" font-weight="bold">Readable</text><rect class="d-panel" x="190" y="24" width="130" height="178" rx="8" stroke-width="2"/><rect class="d-gold" x="194" y="28" width="122" height="170" rx="6" stroke-width="0"/><circle class="d-rose" cx="255" cy="70" r="24" stroke-width="0"/><rect class="d-inkf" x="198" y="104" width="114" height="40" rx="4"/><text x="255" y="120" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">We glue the</text><text x="255" y="136" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">loose leg first,</text><rect class="d-inkf" x="194" y="150" width="122" height="48" opacity="0.15"/><text x="170" y="228" text-anchor="middle" class="s">Gray band: where the app puts its own text.</text></svg>', alt:"Two vertical video frames with a shaded band at the bottom where the app puts its text. Left, hard to read: thin small words straight on the bright picture, inside the shaded band. Right, readable: two short bold lines of light text in a dark box, above the shaded band, and not covering the face.", cap:"Open captions: in a box, above the app’s bottom band, away from faces."}
    ]},
    {h:"A checklist for captions", body:[
      {list:[
        "**Short lines.** One or two lines at a time. Break lines where a speaker would pause, not in the middle of a phrase.",
        "**Strong contrast.** Light text on a dark box, or dark text on a light box. A box (or a [[scrim]]) keeps the contrast steady while the video changes behind it.",
        "**A plain, sturdy typeface** at a size readable on a phone, like the moving type in lesson 4.",
        "**One place.** Keep captions in the same spot, above the app’s bottom band (lesson 6) and away from faces and on-screen text.",
        "**In time.** Each caption appears when the words are said and stays long enough to read.",
        "**Sounds that matter.** Write a **[[sound-description|sound description]]** in brackets, such as [drill buzzing] or [laughter]. Name the speaker when it isn’t clear who is talking."
      ]}
    ]},
    {h:"A caption frame in the lab", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u13-l7-s3", start:"social-square", textLabel:"Your brief", t:"Your turn 3: design an open caption",
       prompt:"Design one frame of a Repair Café video with an open caption: two short lines in a box, above the bottom safe-zone band, away from the subject. Check contrast and save.",
       text:"**Design an open caption.**\n\nOluwaseun’s chair-repair video is vertical. You will design the caption style on one frame, so every caption in the video can follow it.\n\n1. Under **Page and grid**, set **Format** to **Story (1080 × 1920 px)**. Tap **Safe zones**.\n2. Select the picture and make it fill the page: **X** 0, **Y** 0, **Width** 1080, **Height** 1920. It stands for the video. Delete the three text blocks, or keep them only if they don’t overlap your caption.\n3. Add a box with **＋ Shape**: a rectangle about 900 × 190 at **X** 90, **Y** 1300, with a dark **Fill** such as #1D3B3A. Its bottom edge must stay above the shaded bottom band.\n4. Add the caption with **＋ Text**, on top of the box, in two lines: **We glue the loose leg first,** / **then clamp it overnight.** Use a plain sans serif, about 52 px, weight 600, light color (#FBF7F0), centered. If the text is hidden, select the box and tap **↓ Send backward**.\n5. Check that the caption shows ✓ for contrast.\n6. Save as **Caption frame**.",
       rubric:["The caption has two short lines, broken where a speaker would pause","The caption is on a solid box and shows ✓ for contrast","The box is above the shaded bottom band with Safe zones on","The caption doesn’t cover the main subject","I saved the frame as Caption frame"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Picture: 0, 0, 1080 × 1920.\nBox: rectangle, X 90, Y 1300, 900 × 190, Fill #1D3B3A, Corners 16. Bottom edge at 1490, above the band that starts near 1536.\nCaption: Inter 600, 52 px, line height 1.3, #FBF7F0 (11.31 : 1 on the box), centered, two lines: “We glue the loose leg first,” / “then clamp it overnight.”\nWhen filming, keep the chair in the upper half of the frame, so the box covers only floor.", label:"Model answer to Your turn 3"},
      "The line break falls after the comma, where Oluwaseun pauses. A break such as “We glue the loose / leg first, then clamp” splits a phrase and is slower to read."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Filming horizontally for a vertical story","Choose the format before you film"],["Only one shot size","Mix wide, medium, close-up and detail shots"],["Posting automatic captions unchecked","Read and correct them, especially names"],["Long caption lines straight on the video","One or two short lines in a box"],["Captions at the very bottom of a vertical video","Above the app’s bottom band, in one place"]]}
    ]},
    {h:"Key words", body:[
      {terms:["shot-size","medium-shot","close-up","b-roll","open-captions","closed-captions","subtitles","sound-description"]}
    ]}
   ],
   try:[
    {id:"d1u13-l7-x1", after:1, type:"match", q:"Match each shot size to the question it answers.", pairs:[["Wide","Where are we?","It shows the whole place."],["Medium","Who is this, and what are they doing?","It shows the person from the waist up."],["Close-up","How do they feel?","A face fills the frame."],["Detail","How exactly does it work?","It shows one object or one step."]]},
    {id:"d1u13-l7-x2", after:1, type:"mcq", q:"Tomás films a cooking video. While he talks, what is B-roll?", options:[
      {t:"Shots of his hands chopping", ok:true, why:"B-roll is extra shots that show what the words describe."},
      {t:"The shot of his face as he speaks to the camera", why:"That is the main shot, sometimes called A-roll."},
      {t:"The captions", why:"Captions are text, not shots."},
      {t:"The music track", why:"B-roll is pictures, not sound."}
    ]},
    {id:"d1u13-l7-x3", after:1, type:"sort", q:"Sort each habit: does it help a phone video, or hurt it?", buckets:["Helps","Hurts"], items:[
      {t:"Resting the phone on a shelf", b:0, why:"It gives a steady picture."},
      {t:"Filming with a bright window behind the person", b:1, why:"The face becomes a dark shape."},
      {t:"Moving close to the speaker for sound", b:0, why:"The microphone picks up the voice, not the room."},
      {t:"Holding the phone sideways for a vertical story", b:1, why:"Most of the picture is lost later."},
      {t:"Turning on the grid lines", b:0, why:"They help with the rule of thirds and level horizons."}
    ]},
    {id:"d1u13-l7-x4", after:7, type:"mcq", q:"According to the WHO fact sheet (March 2026), about how many people need rehabilitation for disabling hearing loss?", options:[
      {t:"About 430 million", ok:true, why:"That is more than 5% of the world’s population."},
      {t:"About 4 million", why:"The figure is about a hundred times larger."},
      {t:"Over 4 billion", why:"That would be about half the world."},
      {t:"Nobody knows, because no one has ever counted", why:"The WHO publishes an estimate."}
    ]},
    {id:"d1u13-l7-x5", after:7, type:"match", q:"Match each word to its meaning.", pairs:[["Captions","Speech and important sounds as text, in the same language","For people who can’t hear or play the sound."],["Subtitles","A translation of the speech","For people who don’t know the language."],["Closed captions","Can be turned on or off","They come from a caption file or the app."],["Open captions","Burned into the picture","They are always visible."]]},
    {id:"d1u13-l7-x6", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="24" y="24" width="140" height="140" rx="8" stroke-width="2"/><rect class="d-inkf" x="30" y="70" width="128" height="40" rx="4"/><text x="94" y="86" text-anchor="middle" class="d-panel" stroke-width="0">Bring your lamp</text><text x="94" y="102" text-anchor="middle" class="d-panel" stroke-width="0">on Sunday.</text><text x="176" y="16" font-weight="bold">B</text><rect class="d-panel" x="192" y="24" width="140" height="140" rx="8" stroke-width="2"/><rect class="d-inkf" x="198" y="70" width="128" height="40" rx="4"/><text x="262" y="86" text-anchor="middle" class="d-panel" stroke-width="0">Bring your lamp on</text><text x="262" y="102" text-anchor="middle" class="d-panel" stroke-width="0">Sunday.</text></svg>', alt:"Two caption boxes. A breaks the line as: Bring your lamp / on Sunday. B breaks it as: Bring your lamp on / Sunday.", q:"Which caption has the better line break?", options:[
      {t:"A", ok:true, why:"It breaks where a speaker would pause, between phrases."},
      {t:"B", why:"It splits the phrase “on Sunday” across two lines."}
    ]},
    {id:"d1u13-l7-x7", after:8, type:"mcq", q:"In a video, a dog barks and the speaker turns to look. What should the captions show?", options:[
      {t:"[dog barking]", ok:true, why:"This is a sound description. It is needed because the sound matters to the story."},
      {t:"Nothing, because only speech is captioned", why:"Captions include important sounds too."},
      {t:"WOOF WOOF WOOF", why:"A sound description is clearer and calmer in brackets."},
      {t:"The speaker’s next sentence, early", why:"Captions should match the timing of the sound."}
    ]},
    {id:"d1u13-l7-x8", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 190"><text x="10" y="16" font-weight="bold">B</text><rect class="d-panel" x="30" y="24" width="100" height="160" rx="8" stroke-width="2"/><rect class="d-inkf" x="30" y="148" width="100" height="36" rx="8" opacity="0.2"/><circle class="d-rose" cx="80" cy="70" r="22" stroke-width="0"/><rect class="d-inkf" x="38" y="156" width="84" height="22" rx="3"/><text x="80" y="171" text-anchor="middle" class="d-panel" stroke-width="0">Caption</text><text x="180" y="16" font-weight="bold">A</text><rect class="d-panel" x="200" y="24" width="100" height="160" rx="8" stroke-width="2"/><rect class="d-inkf" x="200" y="148" width="100" height="36" rx="8" opacity="0.2"/><circle class="d-rose" cx="250" cy="62" r="22" stroke-width="0"/><rect class="d-inkf" x="208" y="114" width="84" height="22" rx="3"/><text x="250" y="129" text-anchor="middle" class="d-panel" stroke-width="0">Caption</text></svg>', alt:"Two vertical frames with a shaded band at the bottom for the app’s controls. In B, the caption box is inside the shaded band. In A, the caption box is just above the band, below the face.", q:"The shaded band is where the app shows its own caption and buttons. Where should your open caption go?", options:[
      {t:"A", ok:true, why:"It is above the band and below the face, so nothing covers it and it covers nothing."},
      {t:"B", why:"The app’s text and buttons may cover it."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Make the 20-second video", how:["Film the rest of your shot list and put the shots together in your phone’s video editor or a free editing app.","Add captions. If the app makes them automatically, read every line and correct it."]},
     {t:"Captions check", how:["Watch your video with the sound off. Can you follow everything?","Ask someone who didn’t make it to watch it with the sound off too."]},
     {t:"Reflect", how:["Which shot size did you use most? Which did the video need more of?","Did the captions change how you wrote what you said?"]}
   ], proof:"A shot list, three practice shots, and a caption frame saved in the lab."},
   read:[{book:"mdn", where:"Core learning modules → Accessibility → “Accessible multimedia”", note:"Captions, transcripts and descriptions, and how video players offer them."}],
   sources:[
     {t:"World Health Organization: Deafness and hearing loss (fact sheet, March 2026)", url:"https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss"},
     {t:"W3C WAI: Captions/Subtitles", url:"https://www.w3.org/WAI/media/av/captions/"}
   ]
  },
  /* ===================== LESSON 8 · Motion and accessibility ===================== */
  {id:"d1u13-l8", title:"Motion and accessibility: reduced motion and flashing", minutes:65,
   hook:{q:"A web page has a big background that zooms and slides as you scroll. For a few people, what can it cause?", options:["Dizziness, nausea or a headache","Nothing worse than mild boredom","Faster reading"], answer:0,
     reveal:"**Dizziness, nausea or a headache.** For people with vestibular disorders, large on-screen movement can bring on real physical symptoms. Flashing can be even more serious: it can trigger seizures. Accessibility rules for motion are short and clear, and this lesson shows how to follow them while still using motion well."},
   goals:[
     "Explain, respectfully and accurately, how screen motion can affect people with vestibular disorders",
     "Use the reduce-motion setting and plan a reduced-motion version of a design",
     "Apply WCAG’s rules on moving content (2.2.2), flashing (2.3.1) and animation from interactions (2.3.3)",
     "Design a still version that carries the whole message"
   ],
   learn:[
    {h:"When motion makes people unwell", body:[
      {lead:"Most motion on screens is harmless and often helpful. But some movement can make some people unwell, and a few kinds can be dangerous. Designers need to know which."},
      "Two groups of people are affected most: people with **vestibular disorders**, who can feel ill from large movement, and people with **photosensitive epilepsy**, who can have seizures from flashing. Others are affected too. The W3C notes that some people find motion distracting, which makes reading and concentrating harder.",
      "Unit 12 introduced WCAG and its three levels: A, AA and AAA ({{accessibility-in-practice|accessibility in practice}}). This lesson adds the rules about motion."
    ]},
    {h:"Vestibular disorders", body:[
      "The **vestibular system** is the body’s sense of balance and movement. It is made up of parts of the inner ear and the brain, working together with the eyes. A **[[vestibular-disorder|vestibular disorder]]** is a condition that affects this system. It can come from an illness, an injury, an inner-ear problem or other causes, and it can be short-term or lifelong.",
      "When the eyes see large movement that the body doesn’t feel, the brain gets mixed signals. Most people barely notice. For many people with vestibular disorders, it can bring on symptoms. The W3C’s explanation of WCAG 2.3.3 lists **dizziness, nausea and headaches**, and says that severe reactions can include migraines and needing bed rest."
    ]},
    {h:"Movements that cause the most problems", body:[
      "Movements that are often named as triggers (MDN names large zooms and pans; the W3C names parallax scrolling):",
      {list:[
        "**Large zooms and pans**, where big parts of the screen grow or slide.",
        "**[[parallax-scrolling|Parallax scrolling]]**, where background and foreground move at different speeds as you scroll.",
        "**Spinning, swirling or bouncing** areas, and motion that keeps going.",
        "**Movement in a different direction from the scroll**, such as things sliding sideways while you scroll down."
      ]},
      {tip:"People with vestibular disorders are not fragile users to be protected from design. They are adults who choose how their devices behave. Your job is to respect that choice."}
    ]},
    {h:"The reduce-motion setting", body:[
      "Phones and computers have a setting that asks apps and websites to use less motion. MDN lists where to find it:",
      {table:[["Device","Where (names may vary by version)"],["iPhone and iPad","Settings → Accessibility → Motion → Reduce Motion"],["Android 9 and later","Settings → Accessibility → Remove animations"],["Windows 11","Settings → Accessibility → Visual effects → Animation effects"],["Mac","System Settings → Accessibility → Reduce motion (under Display or Motion, depending on the version)"]]},
      "Websites can read this setting through a CSS feature called **[[prefers-reduced-motion|prefers-reduced-motion]]** (CSS is the language that styles web pages). When it is on, a well-made site swaps its motion for something gentler. Apps can read the same setting.",
      "**[[reduce-motion-setting|Reduced motion]] doesn’t mean no motion.** A good reduced-motion version keeps what people need and drops what can hurt:",
      {fig:'<svg viewBox="0 0 340 200"><text x="85" y="18" text-anchor="middle" font-weight="bold">Full motion</text><text x="255" y="18" text-anchor="middle" font-weight="bold">Reduced motion</text><defs><marker id="m13c" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L6 3 L0 6 Z"/></marker></defs><rect class="d-panel" x="20" y="30" width="130" height="70" rx="6" stroke-width="1.5"/><rect class="d-sage" x="96" y="44" width="46" height="42" stroke-width="1.5"/><path class="d-ink" d="M140 66 H100" stroke-width="2" marker-end="url(#m13c)"/><text x="85" y="118" text-anchor="middle" class="s">a panel slides in</text><rect class="d-panel" x="190" y="30" width="130" height="70" rx="6" stroke-width="1.5"/><rect class="d-sage" x="266" y="44" width="46" height="42" stroke-width="1.5" opacity="0.5"/><text x="255" y="118" text-anchor="middle" class="s">the panel fades in</text><rect class="d-panel" x="20" y="130" width="130" height="50" rx="6" stroke-width="1.5"/><circle class="d-soft" cx="60" cy="155" r="14" stroke-width="1.5"/><circle class="d-soft" cx="110" cy="155" r="10" stroke-width="1.5"/><text x="85" y="196" text-anchor="middle" class="s">background drifts</text><rect class="d-panel" x="190" y="130" width="130" height="50" rx="6" stroke-width="1.5"/><circle class="d-soft" cx="230" cy="155" r="14" stroke-width="1.5"/><circle class="d-soft" cx="280" cy="155" r="10" stroke-width="1.5"/><text x="255" y="196" text-anchor="middle" class="s">background stays still</text></svg>', alt:"Two columns. Full motion: a panel slides in from the right with an arrow; a background of circles drifts. Reduced motion: the same panel appears by fading in, shown half transparent; the background circles stay still.", cap:"Reduced motion swaps big movement for a fade, a cut or nothing, and keeps the information."},
      {list:[
        "Replace slides, zooms and parallax with a **short fade** or an **instant change**.",
        "Keep small feedback, such as a button changing color, and essential motion, such as a progress bar.",
        "Stop decorative motion and background video completely."
      ]},
      "WCAG success criterion **2.3.3 Animation from Interactions** (level AAA) asks that motion animation triggered by interaction, such as scrolling or tapping, can be turned off, unless the animation is essential. AAA is the strictest level, and many organizations aim only for AA. Following the reduce-motion setting is still one of the easiest ways to meet it."
    ]},
    {h:"Try the setting yourself", body:[
      {h:"Your turn 1"},
      "Turn on the reduce-motion setting on your phone or computer for a while. Use the table above; if your device looks different, search its settings for “motion” or “animation”.",
      {ol:[
        "Open three apps and one or two websites you know well.",
        "Note what changed: opening apps, switching screens, menus, pictures.",
        "Note anything that still moves a lot. Was it essential, like a video you chose to play, or decoration?",
        "Turn the setting off again, if you prefer."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "The phone’s own system changes most: apps open with a fade instead of a zoom, and screens change with a quick cross-fade.",
        "Some apps and sites follow the setting; others ignore it and keep their slides, zooms and moving backgrounds.",
        "Many people find the reduced version calm and fast. Some keep it on."
      ]},
      "That difference between apps is a design decision. When you design motion, you decide whether your work joins the first group."
    ]},
    {h:"Motion that starts by itself", body:[
      "Motion that people didn’t start is harder to ignore: sliding banners, news tickers, moving backgrounds, looping animations beside text.",
      "WCAG success criterion **2.2.2 Pause, Stop, Hide** is at level A, the most basic level. For any moving, blinking or scrolling content that starts automatically, lasts more than **five seconds**, and is shown alongside other content, there must be a way to pause, stop or hide it, unless the movement is essential. The W3C explains that five seconds is long enough to catch attention, but short enough for people to wait out.",
      {list:[
        "On a website or app you design, add a visible **[[pause-control|pause control]]** to any carousel, ticker or looping animation that runs longer than five seconds, or keep the loop shorter.",
        "On social posts, you can’t add buttons, but the app has its own controls. Keep loops calm and short, and never make the key words depend on catching one moment."
      ]}
    ]},
    {h:"Flashing: the three-flash rule", body:[
      "**[[photosensitive-epilepsy|Photosensitive epilepsy]]** is a kind of epilepsy in which seizures can be triggered by flashing or flickering light. The UK’s Epilepsy Society says that around **3% of people with epilepsy** have it, that it is most common between the ages of 7 and 19, and that lights flashing **16 to 25 times a second** are the most likely to trigger seizures.",
      "WCAG success criterion **2.3.1 Three Flashes or Below Threshold** is at level A. Web pages must not contain anything that flashes **more than three times in any one-second period**, unless the flashes are below the general and red **[[flash-threshold|flash thresholds]]**. Those thresholds limit how bright the change is and how big the flashing area is: no more than a quarter of any 10-degree part of the field of view. The W3C estimates a 10-degree field as a 341 × 256 pixel rectangle on a 1024 × 768 screen, so the flashing area must stay under a quarter of that. People are even more sensitive to red flashes.",
      {fig:'<svg viewBox="0 0 340 170"><text x="10" y="18" font-weight="bold">Flashes in one second</text><line class="d-ink" x1="10" y1="60" x2="330" y2="60" stroke-width="1"/><rect class="d-inkf" x="20" y="36" width="18" height="24"/><rect class="d-inkf" x="120" y="36" width="18" height="24"/><rect class="d-inkf" x="220" y="36" width="18" height="24"/><text x="170" y="80" text-anchor="middle" class="s">3 flashes: the limit</text><line class="d-ink" x1="10" y1="130" x2="330" y2="130" stroke-width="1"/><rect class="d-rose" x="16" y="106" width="14" height="24" stroke-width="1"/><rect class="d-rose" x="56" y="106" width="14" height="24" stroke-width="1"/><rect class="d-rose" x="96" y="106" width="14" height="24" stroke-width="1"/><rect class="d-rose" x="136" y="106" width="14" height="24" stroke-width="1"/><rect class="d-rose" x="176" y="106" width="14" height="24" stroke-width="1"/><rect class="d-rose" x="216" y="106" width="14" height="24" stroke-width="1"/><rect class="d-rose" x="256" y="106" width="14" height="24" stroke-width="1"/><rect class="d-rose" x="296" y="106" width="14" height="24" stroke-width="1"/><text x="170" y="150" text-anchor="middle" class="s">8 flashes: fails, and dangerous</text></svg>', alt:"Two timelines of one second. The top one has three dark flashes, labeled 3 flashes, the limit. The bottom one has eight red flashes, labeled 8 flashes, fails and dangerous.", cap:"More than three flashes in any second fails, unless the flashes are below the thresholds."},
      {warn:"The safest choice is simple: **don’t flash at all.** Avoid strobe effects, flickering text, fast cuts between very light and very dark frames, and flashing red. If a video you share contains flashing, put a clear warning before it starts."},
      "Measuring the exact thresholds needs special tools. As a designer, you rarely need to measure, because you can avoid flashing altogether."
    ]},
    {h:"Audit a page for motion", body:[
      {h:"Your turn 2"},
      "Read this description of a club’s home page, written by Dmitri before it goes live.",
      {ex:"1. A full-width background video of a crowd dancing plays and loops forever.\n2. The headline “Join the club!” flashes white and black, five times a second.\n3. A banner of member photos slides sideways every 4 seconds, forever, with no buttons.\n4. When you tap “Join”, the button turns dark green for 0.1 seconds.\n5. As you scroll, the background moves at half speed (parallax), and the photos slide in from the sides.\n6. A short loading spinner shows while the sign-up form is sent.", label:"Dmitri’s page"},
      {ol:[
        "For each numbered part, decide: fine, or a problem?",
        "For each problem, name the WCAG rule it breaks, if any: 2.2.2, 2.3.1 or 2.3.3.",
        "Write one fix for each problem."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Problem: it starts by itself, lasts more than 5 seconds and plays beside other content (2.2.2). Fix: add a pause button, or use a still photo; stop it when reduce motion is on.\n2. Serious problem: five flashes a second is more than three (2.3.1), and it may be dangerous. Fix: no flashing; make the headline big and still.\n3. Problem: it moves by itself for more than 5 seconds with no way to stop it (2.2.2). Fix: add pause and next buttons, or show the photos in a still grid.\n4. Fine: brief, small feedback.\n5. Problem for people with vestibular disorders (2.3.3, AAA). Fix: follow the reduce-motion setting; replace parallax and sliding with a still background and fades.\n6. Fine: it shows a change of state and stops when the form is sent.", label:"Answers to Your turn 2"},
      "Notice that the two fine parts are small, short and useful. Motion with a job, kept small, rarely causes problems."
    ]},
    {h:"Design the still version", body:[
      "Every moving design should have a **still version**: one frame that carries the whole message. It is the frame people with reduced motion see, the screenshot people share, the picture a slow connection shows first, and often the thumbnail.",
      "If you planned beats (lesson 4), the still version is usually your last beat: the frame that holds the whole message. Check that it needs no motion to make sense: no word hidden for a later frame, no arrow that only makes sense when it moves."
    ]},
    {h:"A still version in the lab", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u13-l8-s3", start:"social-square", textLabel:"Your brief", t:"Your turn 3: the still version",
       prompt:"Make the still version of the Repair Café story: one frame with the whole message, no flashing and nothing that depends on motion. Then write a reduced-motion plan for the animated version.",
       text:"**The still version.**\n\nNgozi’s animated story will reach people who have reduced motion turned on, and people who only see a screenshot. Make the one frame that works for all of them.\n\n1. Use **Start from a saved version…** to open **Beat 3** from lesson 4, or your **Story** from lesson 6. If you have neither, set **Format** to **Story (1080 × 1920 px)** and build it.\n2. Make sure no block is hidden and every text block’s **Opacity** is 100%, and that the frame shows: Repair Café · Bring something broken. Leave with it fixed. · Sunday, June 7 · 1 to 4 p.m. · Library hall · Free.\n3. Tap **Safe zones**. No words in the shaded bands.\n4. Check that every text block shows ✓ for contrast.\n5. Save as **Still version**.\n\nOn paper, write a reduced-motion plan: for each movement in your animation, write what replaces it (a short fade, an instant change, or nothing).",
       rubric:["The frame shows the whole message, with every text block at 100% opacity","With Safe zones on, no words are in the shaded bands","Every text block shows ✓ for contrast","Nothing in the frame needs motion to make sense","My reduced-motion plan replaces each big movement with a fade, a cut or nothing","I saved the frame as Still version"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Still version: Story, background #1D3B3A. Photo at the top (runs under the top band). “Repair Café” #FBF7F0, 130 px. The promise line #FBF7F0, 52 px. Date line #F2B84B, 48 px, “Sunday, June 7 · 1 to 4 p.m. · Library hall · Free”. All words between about 300 and 1450 px from the top. Contrast 11.31 and 6.75 : 1.\nReduced-motion plan (an example; list the moves in your own animation):\n• The headline fades in. Reduced: it is there from the start, or it uses a short 200 ms fade.\n• The promise slides up from below. Reduced: it fades in over 200 ms, with no slide.\n• The name, promise and date arrive in a stagger. Reduced: all three appear together with one 200 ms fade.\n• If you added a pulse on the date line, drop it. The date is already in the gold accent color.", label:"Model answer to Your turn 3"},
      "The still version and the reduced-motion plan take little extra work. They make the announcement work for everyone, on every device."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Flashing text or strobe effects for excitement","Never flash; use size, color and position"],["Ignoring the reduce-motion setting","Swap big movement for fades or instant changes"],["Carousels and tickers with no pause","Add pause, or keep motion under five seconds"],["Parallax and big zooms everywhere","Use them rarely, and turn them off with reduced motion"],["No still version","Make one frame that carries the whole message"]]}
    ]},
    {h:"Key words", body:[
      {terms:["vestibular-disorder","reduce-motion-setting","prefers-reduced-motion","parallax-scrolling","pause-control","photosensitive-epilepsy","flash-threshold"]}
    ]}
   ],
   try:[
    {id:"d1u13-l8-x1", after:3, type:"sort", q:"Sort each movement: more likely to cause problems for people with vestibular disorders, or usually fine?", buckets:["More likely to cause problems","Usually fine"], items:[
      {t:"A full-screen zoom into a photo", b:0, why:"Large zooms are common triggers."},
      {t:"Parallax scrolling", b:0, why:"Layers move at different speeds."},
      {t:"A button that darkens for 0.1 s when tapped", b:1, why:"It is small and short, and it doesn’t move across the screen."},
      {t:"Shapes sliding sideways while you scroll down", b:0, why:"Things move in a different direction from the scroll."},
      {t:"A check mark that appears in a checkbox", b:1, why:"It is tiny, brief feedback."}
    ]},
    {id:"d1u13-l8-x2", after:3, type:"mcq", q:"Which symptoms does the W3C list for people with vestibular disorders who meet large screen motion?", options:[
      {t:"Dizziness, nausea and headaches", ok:true, why:"Severe reactions can include migraines and needing bed rest."},
      {t:"Better concentration", why:"Large motion can make concentration harder, not easier."},
      {t:"Only mild boredom, and nothing that affects the body", why:"The effects can be physical and serious."},
      {t:"Seizures from any color", why:"Seizures are linked to flashing, which is a separate rule."}
    ]},
    {id:"d1u13-l8-x3", after:3, type:"mcq", q:"With reduce motion turned on, what should a well-designed app do with a panel that normally slides in?", options:[
      {t:"Fade it in, or show it at once", ok:true, why:"The information stays; the big movement goes."},
      {t:"Hide the panel completely", why:"Reduced motion keeps the content; it only changes how it appears."},
      {t:"Make it slide in more slowly, over two or three seconds", why:"Slower sliding is still sliding."},
      {t:"Ignore the setting", why:"People turned it on for a reason."}
    ]},
    {id:"d1u13-l8-x4", after:6, type:"mcq", q:"A news ticker scrolls across a website forever and starts on its own. Which WCAG rule applies, and what does it ask?", options:[
      {t:"2.2.2: a way to pause, stop or hide it", ok:true, why:"It starts by itself, lasts more than five seconds and runs beside other content."},
      {t:"2.3.1: it must not flash", why:"A ticker scrolls; it doesn’t flash."},
      {t:"No rule at all, because WCAG ignores text that moves on its own", why:"2.2.2 covers moving and scrolling content."},
      {t:"1.2.2: it needs captions", why:"Captions are for audio in video."}
    ]},
    {id:"d1u13-l8-x5", after:7, type:"mcq", q:"How many times may something flash in any one second under WCAG 2.3.1, if it isn’t below the thresholds?", options:[
      {t:"No more than three", ok:true, why:"The rule is “three flashes or below threshold”."},
      {t:"No more than ten", why:"Ten a second is far more than three, and it can trigger seizures."},
      {t:"No more than 25", why:"16 to 25 a second is the range most likely to trigger seizures."},
      {t:"Any number, if the flashes are short", why:"Short flashes still count."}
    ]},
    {id:"d1u13-l8-x6", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="16" font-weight="bold">A</text><line class="d-ink" x1="30" y1="44" x2="330" y2="44" stroke-width="1"/><rect class="d-rose" x="40" y="24" width="12" height="20" stroke-width="1"/><rect class="d-rose" x="80" y="24" width="12" height="20" stroke-width="1"/><rect class="d-rose" x="120" y="24" width="12" height="20" stroke-width="1"/><rect class="d-rose" x="160" y="24" width="12" height="20" stroke-width="1"/><rect class="d-rose" x="200" y="24" width="12" height="20" stroke-width="1"/><rect class="d-rose" x="240" y="24" width="12" height="20" stroke-width="1"/><text x="10" y="86" font-weight="bold">B</text><line class="d-ink" x1="30" y1="114" x2="330" y2="114" stroke-width="1"/><rect class="d-soft" x="40" y="94" width="280" height="20" stroke-width="1"/><text x="180" y="108" text-anchor="middle" class="s">steady glow</text></svg>', alt:"Two timelines of one second. A has six red flashes. B has one long steady block labeled steady glow.", q:"A designer wants a red “LIVE” badge to catch the eye. Each timeline shows one second. Which is safer?", options:[
      {t:"A", why:"Six red flashes a second break the three-flash rule, and red flashes are especially risky."},
      {t:"B", ok:true, why:"A steady badge doesn’t flash at all."}
    ]},
    {id:"d1u13-l8-x7", after:9, type:"spot", q:"Tap the parts of this video plan that could harm someone or break a WCAG rule.", ask:"could harm or break a rule", parts:["Opening: ", {t:"the title flickers black and white very fast", flag:true, why:"Flashing more than three times a second can trigger seizures (2.3.1)."}, ". Then ", {t:"a calm fade to the speaker", flag:false, why:"A gentle fade is fine."}, ". During the talk, ", {t:"captions in a dark box", flag:false, why:"Readable captions help."}, ". At the end, ", {t:"a red strobe behind the logo", flag:true, why:"A strobe flashes, and red is especially risky."}, " and ", {t:"the website address held still for five seconds", flag:false, why:"It is still, readable and shown long enough."}, "."]},
    {id:"d1u13-l8-x8", after:10, type:"mcq", q:"What is a still version of a moving design?", options:[
      {t:"One frame that carries the whole message", ok:true, why:"It works with reduced motion, in screenshots and on slow connections."},
      {t:"The first frame, whatever it shows", why:"The first frame often shows only part of the message."},
      {t:"A blank frame shown while the animation loads", why:"A blank frame carries no message."},
      {t:"The animation played more slowly", why:"Slower motion is still motion."}
    ]},
    {id:"d1u13-l8-x9", after:10, type:"mcq", fig:'<svg viewBox="0 0 340 180"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="30" y="24" width="90" height="150" rx="8" stroke-width="2"/><text x="75" y="80" text-anchor="middle" font-weight="bold">Plant</text><text x="75" y="96" text-anchor="middle" font-weight="bold">swap</text><text x="75" y="124" text-anchor="middle" class="s" opacity="0.25">Sat 10 a.m.</text><text x="75" y="140" text-anchor="middle" class="s" opacity="0.25">Park gate</text><text x="190" y="16" font-weight="bold">B</text><rect class="d-panel" x="210" y="24" width="90" height="150" rx="8" stroke-width="2"/><text x="255" y="80" text-anchor="middle" font-weight="bold">Plant</text><text x="255" y="96" text-anchor="middle" font-weight="bold">swap</text><text x="255" y="124" text-anchor="middle" class="s">Sat 10 a.m.</text><text x="255" y="140" text-anchor="middle" class="s">Park gate</text></svg>', alt:"Two story frames. Both say Plant swap in bold. In A, the time and place, Sat 10 a.m. and Park gate, are very faint, halfway through a fade-in. In B, the time and place are fully visible.", q:"Which frame works as the still version for people with reduced motion?", options:[
      {t:"A", why:"It is a frame from the middle of a fade; the time and place are too faint to read."},
      {t:"B", ok:true, why:"It shows the whole message at full strength."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Check something you share", how:["Look at a moving post, slide show or video you made or shared recently.","Does anything flash? Does it work as a still frame? Would someone with reduce motion on miss anything?"]},
     {t:"Respect the setting", how:["If you make websites or apps, add a reduced-motion version to one animation.","If not, keep the reduce-motion setting on for a day, and note which apps respect it."]},
     {t:"Reflect", how:["Which motion did you use to think of as harmless?","What will you check first before you share something that moves?"]}
   ], proof:"Notes from the reduce-motion test, an audit of Dmitri’s page, a still version saved in the lab and a reduced-motion plan."},
   read:[{book:"mdn", where:"Core learning modules → Accessibility → “What is accessibility?”", note:"Optional. Who accessibility is for, including people with vestibular and seizure disorders."}],
   sources:[
     {t:"W3C: Understanding Success Criterion 2.3.1 Three Flashes or Below Threshold", url:"https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html"},
     {t:"W3C: Understanding Success Criterion 2.3.3 Animation from Interactions", url:"https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html"},
     {t:"W3C: Understanding Success Criterion 2.2.2 Pause, Stop, Hide", url:"https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html"},
     {t:"MDN: prefers-reduced-motion", url:"https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion"},
     {t:"Epilepsy Society (UK): Photosensitive epilepsy (April 2025)", url:"https://epilepsysociety.org.uk/sites/default/files/2025-04/PhotosensitiveepilepsyApril2025.pdf"}
   ]
  },
  /* ===================== LESSON 9 · Practice: an animated announcement ===================== */
  {id:"d1u13-l9", title:"Practice: plan the announcement and make its frames", minutes:75,
   hook:{q:"You are about to plan the Repair Café announcement again. What should you decide before you make any frame?", options:["The message, the beats and the frame that holds it all","Which effect looks the most exciting","The music"], answer:0,
     reveal:"**The message, the beats and the last frame.** Motion is the last layer. First you decide what people must know, in what order, and which frame carries all of it. In this lesson you plan the announcement from lesson 1 again, make its frames and compare them with your first try. In lesson 11 you make it move."},
   goals:[
     "Plan an animated announcement: beats, keyframes, durations, easing and accessibility",
     "Make the keyframes in the Design Lab and compare them with your starting frames",
     "Turn the plan into a timing sheet with start times and holds"
   ],
   learn:[
    {h:"Everything from this unit", body:[
      {lead:"Here are the main checks from this unit on one page."},
      {table:[["Lesson","Check"],["1 Why motion","Every movement has a job; plan it as keyframes"],["2 Timing and easing","Interface moves 100–500 ms; ease-out to enter, ease-in to leave"],["3 Principles of animation","Stage one thing at a time; a short stagger"],["4 Kinetic type","One idea per beat; move, then hold; every word on screen ÷ 3, plus 1 second"],["5 Slides","A claim headline and visual evidence; one grid; reveal as you speak"],["6 Social formats","Choose the shape; key words out of the covered areas; adapt, don’t stretch"],["7 Thumbnails","Reads at list size; honest; a series shares a frame"],["8 Short video","Mixed shot sizes; captions in a box, above the bottom band"],["9 Accessibility","No flashing; reduced-motion version; a still version with the whole message"]]},
      "You don’t need every check for one announcement. Lessons 1, 2, 4, 6 and 9 matter most here."
    ]},
    {h:"Plan the announcement", body:[
      {h:"Your turn 1"},
      "Ngozi’s brief is the same as in lesson 1: a short animated announcement for phone stories, saying that the Repair Café is back. It must say: Repair Café · Sunday, June 7 · 1 to 4 p.m. · Library hall · Free.",
      "Write a plan on paper with five parts:",
      {ol:[
        "**Beats:** 3 to 4 beats, one idea each. The last beat holds the whole message.",
        "**Keyframes:** for each beat, what we see. Sketch each one as a small tall box, like a [[motion-storyboard|motion storyboard]].",
        "**Moves:** what moves between frames, with a duration and an easing (for example, “headline fades in, 300 ms, ease-out”).",
        "**Holds:** a hold time for each beat. Count every word on screen in that beat, divide by 3 and add 1 second.",
        "**Access:** no flashing; the safe zones; the reduced-motion version; the still frame."
      ]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Beats:\n1 “Broken lamp?” (2 words on screen: 2 ÷ 3 + 1, so about 2 s)\n2 “Bring it. We’ll fix it together.” (6 words on screen: 6 ÷ 3 + 1 = 3 s)\n3 Whole message: “Repair Café is back”, “Bring something broken. Leave with it fixed.” and “Sunday, June 7 · 1 to 4 p.m. · Library hall · Free” (21 words on screen: 21 ÷ 3 + 1 = 8 s, then hold to the end)\nKeyframes: 1 a big lamp symbol and the question on dark green; 2 the question gone, the promise in the same place; 3 photo at the top, name, promise, gold date line.\nMoves: question fades in, 300 ms, ease-out. Promise replaces it with a short slide up from 60 px below, 300 ms, ease-out. Beat 3: photo fades in, then name, promise and date in a short stagger, 100 ms apart.\nAccess: nothing flashes; all words between the safe-zone bands; for reduced motion, every move becomes a 200 ms fade; the still version is beat 3.", label:"Model plan"},
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="m13d" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L6 3 L0 6 Z"/></marker></defs><rect class="d-inkf" x="10" y="10" width="86" height="153" rx="8"/><circle class="d-gold" cx="53" cy="62" r="20" stroke-width="2"/><text x="53" y="118" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">Broken</text><text x="53" y="134" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">lamp?</text><rect class="d-inkf" x="127" y="10" width="86" height="153" rx="8"/><text x="170" y="102" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">Bring it.</text><text x="170" y="118" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">We’ll fix it</text><text x="170" y="134" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">together.</text><rect class="d-inkf" x="244" y="10" width="86" height="153" rx="8"/><rect class="d-soft" x="244" y="10" width="86" height="52" stroke-width="0"/><text x="287" y="84" text-anchor="middle" class="d-panel" stroke-width="0" font-weight="bold">Repair Café</text><text x="287" y="104" text-anchor="middle" class="d-panel" stroke-width="0">Bring it…</text><rect class="d-gold" x="252" y="114" width="70" height="20" stroke-width="0"/><text x="287" y="128" text-anchor="middle" class="s">Sun June 7</text><path class="d-ink" d="M99 86 H122" stroke-width="2" marker-end="url(#m13d)"/><path class="d-ink" d="M216 86 H239" stroke-width="2" marker-end="url(#m13d)"/><text x="53" y="184" text-anchor="middle" class="s">fade in</text><text x="53" y="200" text-anchor="middle" class="s">hold 2 s</text><text x="170" y="184" text-anchor="middle" class="s">slide up</text><text x="170" y="200" text-anchor="middle" class="s">hold 3 s</text><text x="287" y="184" text-anchor="middle" class="s">stagger in</text><text x="287" y="200" text-anchor="middle" class="s">hold 8 s +</text><text x="170" y="228" text-anchor="middle" class="s">The last frame is also the still version.</text></svg>', alt:"Three tall dark frames joined by arrows. Frame 1: a gold lamp circle and Broken lamp?, fade in, hold 2 seconds. Frame 2: Bring it. We’ll fix it together., slide up, hold 3 seconds. Frame 3: a photo area at the top, Repair Café, the promise and a gold date line, stagger in, hold 8 seconds or more.", cap:"The model plan as a motion storyboard."},
      "Notice that the plan has only one kind of slide, used once, and everything else fades. A calm plan is easier to read, and it already works for reduced motion."
    ]},
    {h:"Make the frames again", body:[
      "Now return to the task from the very start of this unit. Use your plan. The lab will show your starting frame beside your new one.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u13-l1-s0-after", start:"social-square", textLabel:"Your brief", t:"Final task: an animated announcement",
       prompt:"Plan the Repair Café announcement again as keyframes, using your plan and what you learned in this unit. Save each keyframe, finish on the last frame, and compare it with your starting version.",
       text:"**Final task: an animated announcement, planned as frames.**\n\nThis is the same task as in lesson 1. Ngozi Eze runs a free Repair Café in the library hall, and it is starting again. She wants a short animated announcement for phone stories (tall, 9:16).\n\nThe lab opens the café’s square post. Under **Page and grid**, set **Format** to **Story (1080 × 1920 px)**, and tap **Safe zones**.\n\n**It must say:** Repair Café · Sunday, June 7 · 1 to 4 p.m. · Library hall · Free.\n\n**Showing and hiding blocks.** Each beat shows only some blocks. For a block that isn’t on screen in a beat, select it and tap **Hide**, beside **🗑 Delete** (or set its **Opacity** to 0%, the start of a fade). A hidden block stays under **Layers**: tap its name there to select it again, and tap **Hide** again to bring it back. Hidden blocks get no overlap warnings and are left out of the PNG. For a short slide, change **X** or **Y**.\n\n**Your task:** follow your plan from Your turn 1.\n1. Make each keyframe in turn. Tap **☆ Save** after each one, and name it **Beat 1**, **Beat 2** and so on.\n2. Make the last beat the still version: the whole message, nothing hidden, every block at 100% opacity, all words clear of the shaded bands, every text block ✓ for contrast.\n3. Tap **☆ Mark best** on the last beat, and leave it open on the page.\n4. Look at **Before and after**: drag the line to compare your starting frame with this one.",
       rubric:["Each frame has one main message, and the frames tell a short story in order","The last frame shows the whole message: what, when, where and that it is free","With Safe zones on, no key words are in the shaded bands","All text shows ✓ for contrast in the lab","Nothing in my plan flashes, and each movement has a job","I saved each beat as a frame and marked the last one ★ best"]},
      "A model and questions for comparing are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Beat 1: background #1D3B3A. Light bulb symbol, 360 px, #F2B84B, at y 520. “Broken lamp?” Inter 700, 120 px, #FBF7F0, at x 72, y 1000. The photo, name, promise and date line are hidden.\nBeat 2: the symbol and the question hidden. A new text block, “Bring it. We’ll fix it together.”, Inter 700, 96 px, #FBF7F0, at x 72, y 1000: the same reading line as the question. It takes two lines.\nBeat 3 (★ best): the Beat 2 line hidden; the photo, name, promise and date shown again. Photo 1080 × 700 at the top. “Repair Café is back”, 120 px, at y 760 (two lines, ending near y 1010). Promise line, 52 px, at y 1060 (two lines). Date line #F2B84B, 52 px, at y 1240: “Sunday, June 7 · 1 to 4 p.m. · Library hall · Free” (two lines, ending near y 1380). All words between y 760 and 1380, clear of both bands. Contrast 11.31 and 6.75 : 1.", label:"Model frames"},
      "Now compare your two versions with **Before and after**. Write three sentences:",
      {list:[
        "What is clearer in the new last frame?",
        "Which lesson changed your plan the most?",
        "What would you still change?"
      ]}
    ]},
    {h:"A timing sheet", body:[
      {h:"Your turn 3"},
      "Animators turn a plan into a **timing sheet**: a list that says when each beat starts and how long everything takes. You will use yours in lesson 11, when you make the animation.",
      {ol:[
        "Draw a table with five columns: Beat · Starts at · The move (what, how long, which easing) · Hold · Ends at.",
        "Beat 1 starts at 0 seconds. Write its move and its hold from your plan.",
        "Add the move’s time and the hold to find when the beat ends. The next beat starts there.",
        "Do the same for every beat. The last beat’s end is the length of the whole animation."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Beat 1 · starts 0 s · question fades in, 0.3 s, ease-out · hold 2 s · ends 2.3 s\nBeat 2 · starts 2.3 s · promise slides up, 0.3 s, ease-out (the question fades out at the same time) · hold 3 s · ends 5.6 s\nBeat 3 · starts 5.6 s · photo fades in, 0.3 s; then name, promise and date in a stagger, 100 ms apart, 0.3 s each (0.8 s in all) · hold 8 s · ends 14.4 s\nThe whole animation lasts about 14 seconds.", label:"Model answer to Your turn 3"},
      "The moves add less than 1.5 seconds in all. Almost all the time is reading time. That is the point of move, then hold."
    ]},
    {h:"Key words", body:[
      {terms:["keyframe","motion-beat","text-hold","easing"]}
    ]}
   ],
   try:[
    {id:"d1u13-l9-x1", after:2, type:"order", q:"Put these planning steps in a good order.", items:[
      {t:"Decide the whole message", why:"Everything else follows from it."},
      {t:"Split it into beats", why:"Each beat holds one idea."},
      {t:"Sketch a keyframe for each beat", why:"Each keyframe shows what people see at that moment."},
      {t:"Choose the moves, durations and easing", why:"Motion is the last layer."},
      {t:"Plan the reduced-motion version", why:"Check it works for everyone before you build it."}
    ]},
    {id:"d1u13-l9-x2", after:2, type:"mcq", q:"In the model plan, why does the promise appear in the same place as the question?", options:[
      {t:"So the eyes needn’t hunt for it", ok:true, why:"It keeps a stable reading line, from lesson 4."},
      {t:"Because the Design Lab can’t place text anywhere else on the page", why:"You can place text anywhere."},
      {t:"To save time when making the frames", why:"The reason is reading, not speed of work."},
      {t:"Because rules require it", why:"It is a readability choice, not a rule."}
    ]},
    {id:"d1u13-l9-x3", after:2, type:"mcq", q:"Beat 3 shows about 21 words on screen. Using the unit’s rule, what is the shortest sensible hold?", options:[
      {t:"About 8 seconds", ok:true, why:"21 ÷ 3 = 7 seconds, plus 1 = 8 seconds."},
      {t:"About 2 seconds", why:"That is far too short for 21 words."},
      {t:"About 7 seconds", why:"You need 21 ÷ 3 = 7, plus 1."},
      {t:"About 22 seconds", why:"You added 1 to the words instead of the seconds."}
    ]},
    {id:"d1u13-l9-x4", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 200"><text x="40" y="16" font-weight="bold">A</text><rect class="d-panel" x="60" y="10" width="90" height="160" rx="8" stroke-width="2"/><rect class="d-inkf" x="60" y="10" width="90" height="22" rx="8" opacity="0.2"/><rect class="d-inkf" x="60" y="138" width="90" height="32" rx="8" opacity="0.2"/><text x="105" y="70" text-anchor="middle" font-weight="bold">Repair</text><text x="105" y="86" text-anchor="middle" font-weight="bold">Café</text><text x="105" y="108" text-anchor="middle" class="s">Sun, June 7</text><text x="105" y="124" text-anchor="middle" class="s">Library hall</text><text x="190" y="16" font-weight="bold">B</text><rect class="d-panel" x="210" y="10" width="90" height="160" rx="8" stroke-width="2"/><rect class="d-inkf" x="210" y="10" width="90" height="22" rx="8" opacity="0.2"/><rect class="d-inkf" x="210" y="138" width="90" height="32" rx="8" opacity="0.2"/><text x="255" y="70" text-anchor="middle" font-weight="bold">Repair</text><text x="255" y="86" text-anchor="middle" font-weight="bold">Café</text><text x="255" y="152" text-anchor="middle" class="s">Sun, June 7</text><text x="255" y="166" text-anchor="middle" class="s">Library hall</text></svg>', alt:"Two last frames of a story, each with shaded bands at the top and bottom. In A, the name, date and place are together in the clear middle. In B, the name is in the middle, but the date and place are inside the bottom shaded band.", q:"Which last frame is ready to share?", options:[
      {t:"A", ok:true, why:"The whole message is in the clear middle."},
      {t:"B", why:"The date and place are where the app’s reply box may cover them."}
    ]},
    {id:"d1u13-l9-x8", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="30" y="24" width="60" height="110" rx="6" stroke-width="1.5"/><text x="60" y="80" text-anchor="middle" class="s">Hi!</text><rect class="d-panel" x="96" y="24" width="60" height="110" rx="6" stroke-width="1.5"/><text x="126" y="80" text-anchor="middle" class="s">Fun!</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="200" y="24" width="60" height="110" rx="6" stroke-width="1.5"/><text x="230" y="80" text-anchor="middle" class="s">Fix it?</text><rect class="d-panel" x="266" y="24" width="64" height="110" rx="6" stroke-width="2.5"/><text x="298" y="66" text-anchor="middle" class="s">Repair</text><text x="298" y="80" text-anchor="middle" class="s">Café</text><text x="298" y="98" text-anchor="middle" class="s">Sun, Hall</text></svg>', alt:"Two two-frame plans. A: frame 1 says Hi!, frame 2 says Fun!. B: frame 1 says Fix it?, frame 2, with a thicker outline, says Repair Café, Sun, Hall.", q:"Which plan ends with a frame that works as the still version?", options:[
      {t:"A", why:"Neither frame says what, when or where."},
      {t:"B", ok:true, why:"Its last frame holds the name, day and place."}
    ]},
    {id:"d1u13-l9-x9", after:6, type:"mcq", q:"In a timing sheet, Beat 1 starts at 0 s. Its move takes 0.3 s and it holds for 2 s. When does Beat 2 start?", options:[
      {t:"At 2.3 s", ok:true, why:"Add 0.3 s for the move and 2 s for the hold."},
      {t:"At 2 s, when the hold is over", why:"You left out the time the move takes."},
      {t:"At 0.3 s", why:"That is when the move ends and the hold begins."},
      {t:"At 4.3 s", why:"The hold is counted once, not twice."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Plan an announcement for real", how:["Choose something real: a club event, a family celebration, a small store’s opening hours.","Plan it as beats and keyframes, with a hold for each beat and a last frame that holds the whole message."]},
     {t:"Reflect", how:["Which lesson in this unit changed your plan most?","Which beat was hardest to keep to one idea?"]}
   ], proof:"A motion plan, final keyframes saved in the lab and compared with your starting frame, and a timing sheet."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. The loop of research, sketching, making, testing and revising, the same loop as these two practice lessons."}]
  },
  /* ===================== LESSON 11 (shown last) · Practice: make it move and test it ===================== */
  {id:"d1u13-l11", title:"Practice: make it move and test it", minutes:80,
   hook:{q:"Your animation is ready, and you show it to a friend once. Which question tells you most about whether it works?", options:["What was it about, when is it, and where?","Did you like the colors?","Was it long enough?"], answer:0,
     reveal:"**What, when and where.** An announcement works when a person who sees it once can tell you the message. In this lesson you turn your frames into a real animation, test it with one person, and improve the last frame from what you learn."},
   goals:[
     "Turn keyframes into a short animation with a free tool",
     "Test an animation with a person who sees it once",
     "Improve the last frame from what the test shows, and compare the two versions",
     "Check an animation before you share it"
   ],
   learn:[
    {h:"Make it move", body:[
      {h:"Your turn 1"},
      "Turn the keyframes from lesson 10 into a real animation. Keep your timing sheet next to you. Choose one way:",
      {list:[
        "**ibisPaint X (phone or tablet).** Create an **Animation** canvas at 12 frames per second, as in lesson 3. Draw or rebuild each beat as a frame, and use each frame’s **Duration** to hold it. Add in-between frames for fades or slides if you like. Save with **Save Animation Video**.",
        "**A slide app.** Export each lab frame with **⤓ Export PNG**. Put one picture on each slide of a tall (9:16) deck, add one gentle fade transition, and set each slide to advance after its hold time. Many slide apps can save a deck as a video; if yours can’t, play it and use your phone’s screen recorder.",
        "**A free computer app** (needs a computer): Krita or Pencil2D, both with a timeline and onion skin. In Krita, **File → Render Animation** saves the frames as a video, a GIF or a row of images."
      ]},
      "Then play it twice with the sound off. Does every beat hold long enough to read? Does anything flash? If so, remove it. Pause on the last frame: is it the whole message?",
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "Holds that looked long on paper feel short when the animation plays. Most people make the last beat longer after the first viewing.",
        "Fades are easier to make than slides, and they look calm. One slide, used once, is enough to add life.",
        "In a slide app, the transition time adds to each slide’s time, so the whole animation runs a little longer than the timing sheet. That is fine."
      ]}
    ]},
    {h:"Test it with one person", body:[
      {h:"Your turn 2"},
      "Find one person who hasn’t seen your plan: a friend, a family member or a neighbor.",
      {ol:[
        "Play the animation **once**, as people would see it in a feed. Don’t explain anything first.",
        "Ask: “What was it about?” Then: “When is it, and where?”",
        "Write down their answers in their own words, and anything they missed.",
        "Ask one more question: “Was anything too fast, or hard to read?”",
        "Choose one change that would fix what they missed. Write it down."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What learners often find in Your turn 2.**",
      {list:[
        "The test person usually remembers the name and the day, and sometimes forgets the place. If that happens, make the place bigger or give it its own line.",
        "People rarely say “the hold was too short”. They say “it went too fast” or “I missed the end”. Both mean: hold the last beat longer.",
        "Explaining before you play it spoils the test. The person then hears the message from you, not from the animation."
      ]},
      {key:"Motion is finished when a person who sees it once can tell you the message."}
    ]},
    {h:"Fix the last frame", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u13-l11-s3", start:"social-square", compare:"d1u13-l1-s0-after", textLabel:"Your brief", t:"Your turn 3: the last frame, improved",
       prompt:"Improve the last frame of your Repair Café animation from what your test showed. Change one or two things, save it, and compare it with your final-task frame.",
       text:"**The last frame, improved.**\n\n1. Use **Start from a saved version…** to open your ★ best **Beat 3** from the final task in lesson 10. (If you don’t have it, set **Format** to **Story (1080 × 1920 px)** and build the whole message: Repair Café · Bring something broken. Leave with it fixed. · Sunday, June 7 · 1 to 4 p.m. · Library hall · Free.)\n2. Tap **Safe zones**.\n3. Make the change you wrote down in Your turn 2. If your test person missed nothing, make the part they named last stand out more. For example, put **Library hall** on its own line, or make the date line bigger.\n4. If the change needs room, select the block above and tap **↧ Make room below**. Keep all words out of the shaded bands.\n5. Check that every text block shows ✓ for contrast, and that nothing is hidden.\n6. Tap **☆ Save**, name it **Beat 3 revised**, and tap **☆ Mark best**.\n7. Look at **Before and after**: drag the line to compare your final-task frame with the revised one.",
       rubric:["The change fixes what my test person missed, or makes the weakest part clearer","The frame still shows the whole message: what, when, where and that it is free","With Safe zones on, no words are in the shaded bands","Every text block shows ✓ for contrast","I saved it as Beat 3 revised and compared it with my final-task frame"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Test: the viewer remembered “Repair Café” and “Sunday”, but not the place.\nChange: the date line split into two lines with a line break: “Sunday, June 7 · 1 to 4 p.m.” and “Library hall · Free”, both #F2B84B, 56 px, at y 1240. The words now end near y 1390, still above the bottom band at 1536.\nContrast: 6.75 : 1 on #1D3B3A.\nRetest: a second viewer named the place.", label:"Model answer to Your turn 3"},
      "One small change, then a new test, is how designers work. If you change five things at once, you can’t tell which one helped."
    ]},
    {h:"Before you share anything that moves", body:[
      {table:[["Question","If not…"],["Does every movement have a job?","Remove it"],["Is each beat one idea, held long enough?","Split it, or hold it longer"],["Are key words out of the covered areas?","Move them to the clear middle"],["Does anything flash more than three times a second?","Remove the flashing"],["Is there a still frame with the whole message?","Make one"],["If there is speech, are there captions?","Add and check them"],["Is the thumbnail or cover honest?","Show what is really there"]]}
    ]},
    {h:"Key words", body:[
      {terms:["motion-beat","text-hold","social-safe-zone","reduce-motion-setting"]}
    ]}
   ],
   try:[
    {id:"d1u13-l9-x7", after:0, type:"mcq", q:"Which tool can make a real frame-by-frame animation on a phone, as used in this unit?", options:[
      {t:"ibisPaint X", ok:true, why:"It has frames, onion skin, frame rate and frame duration."},
      {t:"The Design Lab’s Poster Desk", why:"The lab makes still frames, which you use to plan."},
      {t:"A PDF reader", why:"PDFs are documents, not animations."},
      {t:"A contrast checker", why:"It checks colors; it doesn’t animate."}
    ]},
    {id:"d1u13-l11-x1", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="34" font-weight="bold">A</text><rect class="d-sage" x="30" y="20" width="20" height="22" stroke-width="1.5"/><rect class="d-sage" x="50" y="20" width="20" height="22" stroke-width="1.5"/><rect class="d-gold" x="70" y="20" width="20" height="22" stroke-width="1.5"/><text x="10" y="84" font-weight="bold">B</text><rect class="d-sage" x="30" y="70" width="40" height="22" stroke-width="1.5"/><rect class="d-sage" x="70" y="70" width="60" height="22" stroke-width="1.5"/><rect class="d-gold" x="130" y="70" width="160" height="22" stroke-width="1.5"/><text x="50" y="86" text-anchor="middle" class="s">1</text><text x="100" y="86" text-anchor="middle" class="s">2</text><text x="210" y="86" text-anchor="middle" class="s">3</text><line class="d-ink" x1="30" y1="108" x2="310" y2="108" stroke-width="1"/><text x="30" y="124" text-anchor="middle" class="s">0 s</text><text x="130" y="124" text-anchor="middle" class="s">5 s</text><text x="230" y="124" text-anchor="middle" class="s">10 s</text></svg>', alt:"Two timelines of three beats, on a scale from 0 to about 13 seconds. In A, each beat is a short bar of about 1 second. In B, beat 1 lasts 2 seconds, beat 2 lasts 3 seconds and beat 3 lasts 8 seconds.", q:"The timing sheet says: Beat 1 holds 2 s, Beat 2 holds 3 s, Beat 3 holds 8 s. Which timeline follows it?", options:[
      {t:"A", why:"Every beat lasts about 1 second, too short to read, and the last isn’t held longest."},
      {t:"B", ok:true, why:"The beats last 2, 3 and 8 seconds, and the last beat is held longest."}
    ]},
    {id:"d1u13-l9-x5", after:3, type:"mcq", q:"After one viewing, Aiko’s test viewer remembers the name and day but not the place. What should Aiko do?", options:[
      {t:"Make the place clearer, then test again", ok:true, why:"Fix what the test showed, then check the fix."},
      {t:"Add a flashing effect to the place", why:"Flashing is dangerous and against WCAG 2.3.1."},
      {t:"Nothing, because one viewer isn’t enough", why:"One person’s miss is a useful warning."},
      {t:"Move the place into an early beat only, so it comes first", why:"The last frame must hold the whole message."}
    ]},
    {id:"d1u13-l11-x3", after:3, type:"order", q:"Put the steps of a one-person test in order.", items:[
      {t:"Play the animation once, without explaining it", why:"This is how people would meet it in a feed."},
      {t:"Ask what it was about", why:"You ask about the main message first."},
      {t:"Ask when and where", why:"Then you ask for the details people need to act."},
      {t:"Write down what they missed", why:"Write it in their own words."},
      {t:"Change one thing and test again", why:"One change at a time shows what helped."}
    ]},
    {id:"d1u13-l11-x2", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 200"><text x="40" y="16" font-weight="bold">A</text><rect class="d-panel" x="60" y="10" width="90" height="160" rx="8" stroke-width="2"/><rect class="d-inkf" x="60" y="10" width="90" height="22" rx="8" opacity="0.2"/><rect class="d-inkf" x="60" y="138" width="90" height="32" rx="8" opacity="0.2"/><text x="105" y="62" text-anchor="middle" font-weight="bold">Repair</text><text x="105" y="78" text-anchor="middle" font-weight="bold">Café</text><text x="105" y="100" text-anchor="middle" class="s">Sun, June 7</text><text x="105" y="122" text-anchor="middle" font-weight="bold">Library hall</text><text x="190" y="16" font-weight="bold">B</text><rect class="d-panel" x="210" y="10" width="90" height="160" rx="8" stroke-width="2"/><rect class="d-inkf" x="210" y="10" width="90" height="22" rx="8" opacity="0.2"/><rect class="d-inkf" x="210" y="138" width="90" height="32" rx="8" opacity="0.2"/><text x="255" y="62" text-anchor="middle" font-weight="bold">Repair</text><text x="255" y="78" text-anchor="middle" font-weight="bold">Café</text><text x="255" y="100" text-anchor="middle" class="s">June 7 · hall</text></svg>', alt:"Two revised last frames of a story. In A, Library hall has its own line in bold under the date. In B, the place is only one small word at the end of the date line.", q:"The test viewer forgot the place. Which revised last frame fixes that?", options:[
      {t:"A", ok:true, why:"The place has its own line, big and bold enough to notice."},
      {t:"B", why:"The place is now even smaller, so people will miss it again."}
    ]},
    {id:"d1u13-l9-x6", after:6, type:"sort", q:"Sort each finding: ready to share, or fix first?", buckets:["Ready","Fix first"], items:[
      {t:"The last frame holds the whole message", b:0, why:"The still version works."},
      {t:"The title flickers four times a second", b:1, why:"That is more than three flashes a second."},
      {t:"Each beat holds for its words ÷ 3, plus 1 second", b:0, why:"People have time to read."},
      {t:"The date is in the bottom band of the story", b:1, why:"The app may cover it."},
      {t:"One gentle fade between every beat", b:0, why:"It is calm and consistent."},
      {t:"The thumbnail shows a crowd that wasn’t there", b:1, why:"A thumbnail must be honest."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"An announcement for real", how:["Make the announcement you planned in lesson 10’s practice, or a new one: a club event, a family celebration, a small store’s opening hours.","Make it move, test it with one person, and share it with the checklist from this lesson."]},
     {t:"Reflect", how:["What did your test person notice first?","What will you check first before you share anything that moves?"]}
   ], proof:"A short animation, notes from one test viewer, and a revised last frame compared with your final-task frame."},
   read:[{book:"gdppf", where:"Chapter 2, Section 2.7 “Summary”", note:"Optional. A short look back at the design loop: make, test, revise."}],
   sources:[
     {t:"ibisPaint: Create an animation (official tutorial)", url:"https://ibispaint.com/lecture/index.jsp?no=182"},
     {t:"Pencil2D: free, open-source 2D animation", url:"https://www.pencil2d.org/"}
   ]
  }
  ],

  cpBank:[
   {id:"d1u13-cp01", lesson:"d1u13-l1", level:2, q:"A shopping app makes its logo spin slowly in the corner of every screen. Which job does that motion do?", options:[
     {t:"None: it is decorative motion", ok:true, why:"It gives no feedback, change, direction or story, and it pulls the eye."},
     {t:"Feedback", why:"Nothing was tapped; the logo just spins."},
     {t:"Change of state", why:"Nothing changed in the app."},
     {t:"Where am I going? It shows the next screen", why:"It doesn’t show any move between screens."}
   ]},
   {id:"d1u13-cp02", lesson:"d1u13-l2", level:2, fig:'<svg viewBox="0 0 340 110"><text x="10" y="22" font-weight="bold">A</text><line class="d-ink" x1="30" y1="30" x2="330" y2="30" stroke-width="1"/><circle class="d-inkf" cx="36" cy="30" r="5"/><circle class="d-inkf" cx="94" cy="30" r="5"/><circle class="d-inkf" cx="152" cy="30" r="5"/><circle class="d-inkf" cx="210" cy="30" r="5"/><circle class="d-inkf" cx="268" cy="30" r="5"/><circle class="d-inkf" cx="324" cy="30" r="5"/><text x="10" y="80" font-weight="bold">B</text><line class="d-ink" x1="30" y1="88" x2="330" y2="88" stroke-width="1"/><circle class="d-inkf" cx="36" cy="88" r="5"/><circle class="d-inkf" cx="176" cy="88" r="5"/><circle class="d-inkf" cx="262" cy="88" r="5"/><circle class="d-inkf" cx="306" cy="88" r="5"/><circle class="d-inkf" cx="321" cy="88" r="5"/><circle class="d-inkf" cx="324" cy="88" r="5"/></svg>', alt:"Two rows of frame dots. In A, the dots are evenly spaced. In B, the gaps start wide and get smaller toward the right.", q:"A notification card enters the screen. Which spacing is ease-out?", options:[
     {t:"A", why:"Even gaps mean linear motion."},
     {t:"B", ok:true, why:"Wide gaps first, small gaps at the end: fast start, gentle stop."},
     {t:"Both", why:"Only B changes speed; A keeps one speed."},
     {t:"Neither", why:"B slows down at the end, which is ease-out."}
   ]},
   {id:"d1u13-cp03", lesson:"d1u13-l3", level:2, q:"With the rule words ÷ 3, plus 1 second, how long should a 6-word beat hold?", options:[
     {t:"About 3 seconds", ok:true, why:"6 ÷ 3 = 2 seconds, plus 1 = 3 seconds."},
     {t:"About 1 second", why:"That is too short to read six moving words."},
     {t:"About 2 seconds", why:"You forgot the extra second."},
     {t:"About 7 seconds or longer", why:"You added 1 to the words instead of the seconds."}
   ]},
   {id:"d1u13-cp04", lesson:"d1u13-l4", level:2, q:"Which slide follows the assertion–evidence approach?", options:[
     {t:"“Bike lanes cut accidents on Elm Road by a third”, with a simple chart", ok:true, why:"It has a claim headline with visual evidence."},
     {t:"“Bike lanes”, with eight bullet points", why:"A topic title and a list; people read instead of listening."},
     {t:"“Bike lanes: introduction”, with a large stock photo of a sunset over the city", why:"It gives a topic and a seductive detail, not a claim."},
     {t:"No title, and a full paragraph of the report", why:"It has no claim, and too much text."}
   ]},
   {id:"d1u13-cp05", lesson:"d1u13-l5", level:2, q:"Hana stretches her square post into a 9:16 story. What is the most likely problem?", options:[
     {t:"Some key words end up where the app’s controls cover them", ok:true, why:"Stretching spreads text toward the top and bottom bands."},
     {t:"The colors change", why:"Stretching doesn’t change colors."},
     {t:"The file becomes too small to upload", why:"A bigger shape doesn’t make the file too small."},
     {t:"Nothing, because stretching is the right way to adapt a post to a new shape", why:"Recomposing is the right way."}
   ]},
   {id:"d1u13-cp06", lesson:"d1u13-l6", level:2, fig:'<svg viewBox="0 0 340 110"><text x="10" y="16" font-weight="bold">A</text><rect class="d-inkf" x="30" y="24" width="120" height="68"/><circle class="d-gold" cx="118" cy="58" r="26" stroke-width="1.5"/><rect class="d-panel" x="38" y="44" width="44" height="10" stroke-width="0"/><rect class="d-panel" x="38" y="60" width="34" height="10" stroke-width="0"/><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="200" y="24" width="120" height="68" stroke-width="1.5"/><rect class="d-softf" x="206" y="32" width="108" height="3"/><rect class="d-softf" x="206" y="40" width="100" height="3"/><rect class="d-softf" x="206" y="48" width="104" height="3"/><rect class="d-softf" x="206" y="56" width="96" height="3"/><circle class="d-gold" cx="300" cy="80" r="6" stroke-width="1"/></svg>', alt:"Two small thumbnails. A: dark background, two thick light word bars and one large gold circle. B: light background, four thin lines of small text and a tiny gold circle in the corner.", q:"Which thumbnail is more likely to read in a list on a phone?", options:[
     {t:"A", ok:true, why:"It has one big subject, a few big words and strong contrast."},
     {t:"B", why:"Thin lines of text and a tiny subject vanish at list size."},
     {t:"Both", why:"B’s thin lines and tiny subject won’t read when small."},
     {t:"Neither", why:"A has what reads at list size: a big subject and big words."}
   ]},
   {id:"d1u13-cp07", lesson:"d1u13-l7", level:2, q:"Where should open captions go on a vertical short video?", options:[
     {t:"In one place, above the app’s bottom band, away from faces", ok:true, why:"Nothing covers them, and they cover nothing important."},
     {t:"At the very bottom edge", why:"The app’s caption, buttons or reply box may cover them."},
     {t:"In a different place for each line, to keep the video lively and surprising", why:"People have to hunt for every line."},
     {t:"Over the speaker’s mouth", why:"It hides the face and lip movements some people rely on."}
   ]},
   {id:"d1u13-cp08", lesson:"d1u13-l8", level:2, q:"Which is allowed by WCAG 2.3.1?", options:[
     {t:"A badge that glows steadily without flashing", ok:true, why:"Nothing flashes."},
     {t:"Text that flashes five times a second", why:"That is more than three flashes in a second."},
     {t:"A red strobe for one second", why:"A strobe flashes many times; red is especially risky."},
     {t:"A logo that flashes ten times a second, but only once a day", why:"Any second with more than three flashes fails."}
   ]},
   {id:"d1u13-cp09", lesson:"d1u13-l9", level:3, q:"Your animated announcement is ready. Which check matters most before you share it?", options:[
     {t:"A person who sees it once can tell you what, when and where", ok:true, why:"Motion is finished when the message arrives."},
     {t:"It uses as many different effects as possible", why:"Many effects draw attention away from the message."},
     {t:"It is as short as possible, even if some beats flash past before anyone can read them", why:"Beats must hold long enough to read."},
     {t:"The colors match your phone’s wallpaper", why:"That doesn’t affect whether others understand it."}
   ]},
   {id:"d1u13-cp10", lesson:"d1u13-l10", level:2, q:"In Sam’s bouncing-ball animation, the drawings are evenly spaced all the way down. What should he change to make the ball look heavy?", options:[
     {t:"Draw them close together at the top and far apart near the ground", ok:true, why:"Slow in and slow out: the ball speeds up as it falls."},
     {t:"Draw them far apart at the top and close together near the ground", why:"Then the ball slows down as it falls, like a feather."},
     {t:"Add more color to the ball", why:"Color doesn’t change how heavy the movement looks."},
     {t:"Raise the frame rate to 24 fps, but keep exactly the same even spacing", why:"Even spacing still looks like one steady speed."}
   ]},
   {id:"d1u13-cp11", lesson:"d1u13-l11", level:3, q:"After one viewing, your test person can’t say where the event is. What is the best next step?", options:[
     {t:"Make the place clearer in the last frame, then test again", ok:true, why:"Fix what the test showed, then check the fix."},
     {t:"Explain the place to the next test person before you play it", why:"Then the test no longer checks the animation."},
     {t:"Add a flashing effect to the place", why:"Flashing is dangerous and against WCAG 2.3.1."},
     {t:"Nothing: one person isn’t enough to learn from", why:"One person’s miss is a useful warning."}
   ]},
   {id:"d1u13-cp12", lesson:"d1u13-l9", level:2, q:"The last beat of your plan shows 21 words. Using the unit’s rule, counting every word on screen, how long should it hold?", options:[
     {t:"About 8 seconds", ok:true, why:"21 ÷ 3 = 7 seconds, plus 1 = 8 seconds."},
     {t:"About 7 seconds", why:"You forgot the extra second."},
     {t:"About 3 seconds", why:"That is far too short for 21 words."},
     {t:"About 22 seconds", why:"You added 1 to the words instead of the seconds."}
   ]}
  ],

  codex:[
   {id:"why-motion", title:"Why motion: the jobs movement does in design", aka:["motion design","functional motion","decorative motion","keyframe","in-between","tweening","frame rate","motion storyboard"], tags:["motion","animation"],
    summary:"What motion is for (feedback, change of state, direction, attention, story), how animation is made of frames and keyframes, and how to plan it as a storyboard.",
    levels:{
     starter:[
      "Motion is change over time. On screens, it can show that a tap worked, that something changed, where a new screen came from, what is new, or what comes next in a story.",
      "Every animation is a row of still pictures called frames, shown quickly. Animators design the important frames first, called keyframes, and fill the gaps with in-betweens.",
      {key:"Give every movement a job. If it has none, leave it still."}
     ],
     builder:[
      "Page Laubheimer of the Nielsen Norman Group (2020) groups useful interface motion into jobs such as feedback, showing a change of state, spatial direction (where am I going?) and drawing attention. In posts, slides and video, motion also tells a story by setting the order of ideas. He advises motion that is brief and subtle, and warns that motion added only for delight soon annoys.",
      "Frame rate is the number of frames per second (fps). Film runs at 24 fps; hand-drawn cartoons often used 12 drawings a second (“on twos”). Interfaces are often drawn at 60 fps or more.",
      "A motion storyboard plans movement as keyframes, each with four notes: what we see, what moves, how long it takes and why. Saved versions in a design tool can stand for keyframes."
     ],
     pro:[
      "Motion pulls attention whether people want it or not, so attention-seeking motion is the easiest to misuse; Laubheimer calls motion that hijacks attention or creates fear of missing out a dark pattern. Decorative motion also costs time on every repeat, and large movement can make some people unwell (see Motion and accessibility).",
      "In production, designers hand developers a motion spec for each transition: the trigger, the properties that change, the duration, the easing and any delay or stagger, plus the reduced-motion alternative. Planning keyframes on paper or as saved frames is the low-cost version of this spec."
     ]
    },
    related:["timing-easing-principles","motion-accessibility","gestalt-in-design","buttons-and-states"],
    sources:[{t:"Nielsen Norman Group: The Role of Animation and Motion in UX (Laubheimer, 2020)", url:"https://www.nngroup.com/articles/animation-purpose-ux/"}],
    checked:"2026-12"},
   {id:"timing-easing-principles", title:"Timing, easing and the twelve principles of animation", aka:["duration","easing","ease-out","ease-in","ease-in-out","linear motion","Disney principles","The Illusion of Life","stagger","onion skin"], tags:["motion","animation"],
    summary:"How long interface motion should take, the four common easing curves, and which of Disney’s twelve principles help on screens.",
    levels:{
     starter:[
      "Two choices decide how a movement feels: its duration, and its easing, which is how its speed changes. Most interface movements should take between a tenth and half a second. Things that enter the screen usually start fast and slow down at the end (ease-out); things that leave speed up (ease-in).",
      "Disney animators Frank Thomas and Ollie Johnston described twelve principles of animation in 1981. Designers borrow a few of them: timing, slow in and slow out, staging and overlapping action."
     ],
     builder:[
      "Laubheimer (Nielsen Norman Group, 2020) advises 100–500 ms for most interface animations: about 100 ms for small feedback, 200–300 ms for bigger screen changes. Animations are more often too long than too short. The more often a motion plays, the shorter and subtler it should be. Google’s Material Design guidelines (2014–2017) suggested about 300 ms for phone transitions, 225 ms for entering, 195 ms for leaving and 150–200 ms on desktop, and warned that over 400 ms may feel slow.",
      "Linear motion keeps an even speed and often looks mechanical. Ease-out slows down at the end and suits things entering the screen. Ease-in speeds up and suits things leaving. Ease-in-out is the standard curve for moving something within the screen. In keyframes, easing is the spacing: wide gaps mean fast movement, and small gaps mean slow movement.",
      "The twelve principles in The Illusion of Life: squash and stretch, anticipation, staging, straight ahead and pose to pose, follow through and overlapping action, slow in and slow out, arcs, secondary action, timing, exaggeration, solid drawing and appeal."
     ],
     pro:[
      "On screens, slow in and slow out become easing curves, timing becomes duration, pose to pose becomes keyframes and tweening, and overlapping action becomes a stagger of a few tens of milliseconds between items. Staging, which Thomas and Johnston described as presenting an idea so it is completely and unmistakably clear, means one movement at a time. Squash and stretch, exaggeration, solid drawing and appeal belong mainly to characters, games and playful brands.",
      "In CSS, easing is set with timing functions such as ease-out or cubic-bezier() curves. Frame-by-frame drawing apps, such as ibisPaint X, Krita and Pencil2D, offer onion skins: faint copies of nearby frames that help with spacing."
     ]
    },
    related:["why-motion","kinetic-type","motion-accessibility"],
    sources:[{t:"Nielsen Norman Group: Executing UX Animations: Duration and Motion Characteristics (Laubheimer, 2020)", url:"https://www.nngroup.com/articles/animation-duration/"},{t:"Material Design (2014–2017 guidelines): Duration and easing", url:"https://m1.material.io/motion/duration-easing.html"}],
    checked:"2026-12"},
   {id:"kinetic-type", title:"Kinetic typography", aka:["moving type","motion type","lyric video","title sequence","beat","hold time","text reveal"], tags:["motion","typography"],
    summary:"Text that moves to show meaning: its history, how to split a message into beats, and how long moving words must hold to be read.",
    levels:{
     starter:[
      "Kinetic typography is text that moves or changes over time: words that fade in, slide, appear one by one or swap places. It is used in film titles, lyric videos, phone stories, slides and ads.",
      "Moving words must stop and hold long enough to read. Split the message into beats, one idea each, and put the whole message in the last beat.",
      {key:"Move, then hold."}
     ],
     builder:[
      "Saul Bass’s titles for North by Northwest (1959), in which names slide along a grid of lines that turns into an office building’s glass front, are often named as the first feature film to make extensive use of kinetic type; he used related ideas in Psycho (1960).",
      "Reading speed sets the timing. Brysbaert’s 2019 review estimated silent reading of English non-fiction at about 238 words per minute, roughly four words a second, for still text in a first language. Moving text and second-language readers need more time, so this course uses a cautious rule of thumb: hold time ≈ words ÷ 3, plus 1 second.",
      "Common moves are fade, short slide, word-by-word reveal, scale for stress and swap. Use one or two throughout. Keep each beat to 1–7 words, in large, sturdy, plain type, in the same place on screen, with strong contrast or a scrim over video."
     ],
     pro:[
      "Kinetic type mixes typographic hierarchy with time: the order of appearance becomes part of the hierarchy. Spinning, blurring, bouncing or drifting text lowers legibility, and flashing text can break WCAG 2.3.1. The last beat doubles as the still version shown to people with reduced motion and in screenshots, so it must carry the full message. Test holds with real viewers, including people reading in a second language."
     ]
    },
    related:["timing-easing-principles","typographic-hierarchy-guide","motion-accessibility","images-and-text"],
    sources:[{t:"Art of the Title: North by Northwest (1959)", url:"https://www.artofthetitle.com/title/north-by-northwest/"}],
    checked:"2026-12"},
   {id:"slides-for-speakers", title:"Slides that support a speaker", aka:["assertion-evidence","glance test","progressive reveal","slide grid","section divider","slide types"], tags:["slides","presentations","layout"],
    summary:"The design side of slides: one idea per slide, a claim headline with visual evidence, a few slide types on one grid, and motion that follows the talk.",
    levels:{
     starter:[
      "In a talk, the speaker is the main channel and slides support them. A slide full of text makes people read instead of listen. Give each slide one idea: a short headline that states it, and one picture, number or chart that supports it.",
      "Digital Foundations Unit 10 shows how to build slides in an app, and the Speaking track shows how to plan and deliver a talk."
     ],
     builder:[
      "Michael Alley’s assertion–evidence approach puts a sentence headline (a claim) at the top and visual evidence in the body. Garner and Alley (2013) found that 110 engineering students who saw assertion–evidence slides understood more, had fewer misconceptions and recalled more later than those who saw standard bullet slides.",
      "A glance test shows a slide for a few seconds and asks someone what it says. Use one focal point, very large type, one accent color and plenty of empty space. Build the deck from a few slide types (title, section divider, claim and picture, big number, chart, quote, ask) on one slide grid, with the headline always in the same place.",
      "Use progressive reveal to show parts as you talk about them, one gentle transition for the deck, and builds that take well under a second."
     ],
     pro:[
      "Assertion–evidence slides apply Mayer’s multimedia and signaling principles: pictures with spoken words, and cues that point to what matters, while avoiding redundant on-screen text. Unrelated decorative pictures act as seductive details. For online talks, make type bigger, raise contrast for video compression, add slide numbers, keep the bottom edge clear where captions and controls often appear, and reduce builds that may lag on shared screens. Most decks are 16:9; 16:10 is common on laptops."
     ]
    },
    related:["slide-design","accessible-slides","visuals-while-explaining","speaking-online-talks","multi-page-consistency"],
    sources:[{t:"Garner & Alley (2013): How the design of presentation slides affects audience comprehension", url:"https://pure.psu.edu/en/publications/how-the-design-of-presentation-slides-affects-audience-comprehens/"}],
    checked:"2026-12"},
   {id:"social-formats-safe-zones", title:"Social media formats and safe zones", aka:["aspect ratio","1:1","4:5","9:16","16:9","safe zone","platform overlay","format adaptation","CamelCase hashtag"], tags:["social media","layout"],
    summary:"The common shapes of social posts (as of December 2026), the areas apps cover with their own controls, adapting one design to several shapes, and the text that travels with a post.",
    levels:{
     starter:[
      "As of December 2026, social posts commonly come in four shapes: square (1:1), portrait (4:5), vertical (9:16) and landscape (16:9), usually 1080 pixels wide. Apps put names, captions and buttons on top of posts, especially at the top and bottom of vertical ones. Keep key words and faces in the clear middle.",
      {key:"Check each app’s help pages for its current sizes before you publish."}
     ],
     builder:[
      "Common sizes: 1080 × 1080 (1:1), 1080 × 1350 (4:5), 1080 × 1920 (9:16), 1920 × 1080 (16:9). One post may appear full width in a feed, cropped in a profile grid, small in a link preview and full screen with overlays.",
      "A cautious rule of thumb for vertical posts: keep words and faces away from about the top seventh, the bottom fifth and the side edges. Backgrounds and photos can run to the edges.",
      "To adapt a design, recompose it: keep the hierarchy, group the words in the clear middle, make type bigger for full-screen formats, and recrop photos. Don’t stretch or crop blindly."
     ],
     pro:[
      "Repeat the key facts in the post text and alt text, so they survive crops, slow connections, screen readers and translation tools. Write hashtags in CamelCase (#RepairCafe) so people and screen readers can find the word breaks, and put them at the end. Screen readers read each emoji’s name, so a row of emojis becomes a list of names. Platform specifications change often; date any size table you keep."
     ]
    },
    related:["thumbnails-covers","short-video-captions","page-format-margins","writing-alt-text","bleed-trim-safe"],
    sources:[{t:"W3C WAI: Images tutorial", url:"https://www.w3.org/WAI/tutorials/images/"}],
    checked:"2026-12"},
   {id:"thumbnails-covers", title:"Thumbnails and covers", aka:["video thumbnail","cover image","shrink test","clickbait","thumbnail series"], tags:["social media","video","images"],
    summary:"Small preview pictures that stand for content in lists: designing them to read at a tiny size, honestly, and as a recognizable series.",
    levels:{
     starter:[
      "A thumbnail is the small picture people see before they open a video, article or podcast. It is usually seen only a few centimeters wide, next to many others. Use one big subject, up to about four big words, strong contrast and a simple background. Check it with a shrink test: look at it at the size people will see it.",
      {key:"A good thumbnail is a promise the content keeps."}
     ],
     builder:[
      "Check each platform’s current shape. YouTube’s help page (checked December 2026) asks for 16:9 thumbnails for ordinary videos and 9:16 for Shorts, as JPG or PNG; podcast covers are usually square. Many video sites show the length in a bottom corner, so keep that corner clear.",
      "Thumbnails that promise more than the content gives are clickbait; fake play buttons and badges are deceptive patterns. Faces need the person’s consent.",
      "A series keeps the frame the same (word position, typeface, colors, a small symbol) and changes the picture and words for each episode."
     ],
     pro:[
      "Value contrast and silhouette survive reduction better than color or detail, so test thumbnails in grayscale and at list size. Plan the text area for the longest likely title, as with any template. Keep a short honest hook in the thumbnail and let the title beside it carry the details."
     ]
    },
    related:["social-formats-safe-zones","deceptive-design","brand-mockups","contrast-and-emphasis"],
    sources:[{t:"YouTube Help: Add custom thumbnails", url:"https://support.google.com/youtube/answer/72431?hl=en"}],
    checked:"2026-12"},
   {id:"short-video-captions", title:"Short video: framing and captions", aka:["shot size","wide shot","medium shot","close-up","detail shot","B-roll","open captions","closed captions","subtitles","sound description"], tags:["video","accessibility"],
    summary:"Planning and framing short phone videos with mixed shot sizes, and designing captions that help everyone.",
    levels:{
     starter:[
      "A short video is a series of shots. Mix wide, medium, close-up and detail shots, keep the phone steady, light faces from the front and film near the speaker for clear sound. Choose vertical or horizontal before you film.",
      "Add captions: the spoken words and important sounds as text. They help people who are deaf or hard of hearing, people watching with the sound off and people reading in a second language."
     ],
     builder:[
      "The WHO fact sheet (March 2026) says about 430 million people need rehabilitation for disabling hearing loss, with over 700 million estimated to have it by 2050. WCAG 1.2.2 Captions (Prerecorded) is a level A requirement.",
      "Captions are same-language text; subtitles usually translate. Closed captions can be turned on and off; open captions are burned into the picture. Automatic captions must be checked, especially names and terms.",
      "For open captions: one or two short lines, broken where a speaker pauses; light text on a dark box (or the reverse); a plain, sturdy typeface; one position above the app’s bottom band and away from faces; correct timing; sound descriptions in brackets, such as [drill buzzing]."
     ],
     pro:[
      "Plan videos as a shot list with the hook in the first seconds, and use B-roll to show what the words describe. Caption styling in players can vary, and many apps don’t show closed captions on short video, which is why designers often burn in open captions. Keep a caption file as well where the platform accepts one, so people can turn captions off, resize them or search them."
     ]
    },
    related:["photo-composition","on-camera-presence","social-formats-safe-zones","motion-accessibility"],
    sources:[{t:"W3C WAI: Captions/Subtitles", url:"https://www.w3.org/WAI/media/av/captions/"},{t:"WHO: Deafness and hearing loss (fact sheet)", url:"https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss"}],
    checked:"2026-12"},
   {id:"motion-accessibility", title:"Motion and accessibility: reduced motion and flashing", aka:["vestibular disorder","prefers-reduced-motion","reduce motion","WCAG 2.3.1","WCAG 2.3.3","WCAG 2.2.2","photosensitive epilepsy","parallax"], tags:["motion","accessibility"],
    summary:"How screen motion can affect people with vestibular disorders and photosensitive epilepsy, and the WCAG rules on moving content, flashing and animation.",
    levels:{
     starter:[
      "Large screen movement, such as big zooms and parallax scrolling, can cause dizziness, nausea and headaches in some people with vestibular disorders. Flashing can trigger seizures in people with photosensitive epilepsy. Devices have a reduce-motion setting, and good designs follow it.",
      {key:"Never flash. Offer a calm version. Keep a still frame with the whole message."}
     ],
     builder:[
      "WCAG 2.3.1 (level A) says that nothing may flash more than three times in any one second, unless the flashes are below the general and red flash thresholds. WCAG 2.2.2 (level A) says that moving, blinking or scrolling content that starts automatically, lasts more than five seconds and appears beside other content needs a way to pause, stop or hide it. WCAG 2.3.3 (level AAA) asks that motion animation triggered by interaction can be turned off, unless it is essential.",
      "Reduce-motion settings: iPhone and iPad (Accessibility → Motion), Android 9+ (Accessibility → Remove animations), Windows 11 (Accessibility → Visual effects → Animation effects), Mac (Accessibility → Reduce motion). Websites read it with the CSS media feature prefers-reduced-motion. A reduced-motion version swaps slides and zooms for short fades or instant changes and keeps small feedback and essential motion."
     ],
     pro:[
      "The flash thresholds limit the size and brightness of flashes: the combined flashing area should stay under 25% of any 10-degree field of view (the W3C estimates a 10-degree field as 341 × 256 px on a 1024 × 768 screen, so the limit is a quarter of that rectangle); saturated red flashes have their own threshold. The UK Epilepsy Society says about 3% of people with epilepsy are photosensitive, most often aged 7 to 19, and that 16–25 flashes a second are most likely to trigger seizures. The W3C names dizziness, nausea and headaches as vestibular reactions, with migraines and bed rest in severe cases."
     ]
    },
    related:["accessibility-in-practice","why-motion","kinetic-type","short-video-captions"],
    sources:[{t:"W3C: Understanding SC 2.3.1", url:"https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html"},{t:"W3C: Understanding SC 2.3.3", url:"https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html"},{t:"MDN: prefers-reduced-motion", url:"https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion"}],
    checked:"2026-12"},
   {id:"animated-announcement-practice", title:"Practice: planning an animated announcement", aka:["motion plan","animated story","storyboard to animation"], tags:["motion","practice"],
    summary:"A step-by-step method for planning a short animated announcement as beats and keyframes, making it move with free tools, and testing it.",
    levels:{
     starter:[
      "Decide the whole message first. Split it into three or four beats, one idea each. Sketch a keyframe for each beat. The last frame holds the whole message and becomes the still version.",
      "Then choose the moves, durations and easing, and make it move in ibisPaint X, a slide app or a free computer app."
     ],
     builder:[
      "A motion plan has five parts: beats, keyframes, moves (with duration and easing), holds (words ÷ 3, plus 1 second) and access (no flashing, safe zones, reduced-motion version, still frame).",
      "In a design tool that makes still pictures, save each keyframe as a named version. Use opacity for the start of a fade (or hide a block that is not on screen yet), and position for a short slide. Export the frames as images and place them on slides, or rebuild them as frames in a drawing app with frame durations."
     ],
     pro:[
      "Test with a person who sees it once: can they say what, when and where? Watch it with the sound off and with reduced motion in mind. Keep one kind of slide, used rarely, and fades elsewhere: calm motion is easier to read and already close to a reduced-motion version."
     ]
    },
    related:["why-motion","kinetic-type","motion-accessibility","social-formats-safe-zones"],
    sources:[{t:"ibisPaint: Create an animation", url:"https://ibispaint.com/lecture/index.jsp?no=182"}],
    checked:"2026-12"}
  ],

  terms:[
   {id:"motion-design", term:"Motion design", def:"Designing how things move and change over time on screens: in apps, slides, posts, titles and videos.", codex:"why-motion"},
   {id:"functional-motion", term:"Functional motion", def:"Movement that does a job: feedback, showing a change, showing direction, pointing to something new, or telling a story in order.", codex:"why-motion"},
   {id:"decorative-motion", term:"Decorative motion", def:"Movement that is there only to look lively. It pulls attention and costs time, so designers keep it rare and small.", codex:"why-motion"},
   {id:"animation-frame", term:"Frame (animation)", def:"One still picture in an animation. Frames shown quickly one after another look like movement.", codex:"why-motion"},
   {id:"frame-rate", term:"Frame rate", def:"How many frames are shown each second, written fps. Film runs at 24 fps.", codex:"why-motion"},
   {id:"keyframe", term:"Keyframe", def:"A frame that shows an important moment in a movement, such as where it starts, ends or changes direction.", codex:"why-motion"},
   {id:"in-betweening", term:"In-betweens (tweening)", def:"The frames between two keyframes. Animators once drew them by hand; apps can now make them.", codex:"why-motion"},
   {id:"motion-storyboard", term:"Motion storyboard", def:"A plan of an animation as a row of keyframe sketches, each with notes on what we see, what moves, how long it takes and why.", codex:"why-motion"},
   {id:"motion-duration", term:"Duration (motion)", def:"How long a movement takes from start to end. Most interface movements take 100 to 500 milliseconds.", codex:"timing-easing-principles"},
   {id:"easing", term:"Easing", def:"How the speed of a movement changes along the way: starting fast, ending fast, or both slow at the ends.", codex:"timing-easing-principles"},
   {id:"linear-motion", term:"Linear motion", def:"Movement at the same speed from start to end. It often looks mechanical, but suits things like loading bars.", codex:"timing-easing-principles"},
   {id:"ease-out", term:"Ease-out", def:"Movement that starts fast and slows down at the end. The usual choice for things entering the screen.", codex:"timing-easing-principles"},
   {id:"ease-in", term:"Ease-in", def:"Movement that starts slowly and speeds up. Used for things leaving the screen.", codex:"timing-easing-principles"},
   {id:"ease-in-out", term:"Ease-in-out", def:"Movement that is slow at the start and end and fast in the middle. Used for moving things from one place to another on the screen.", codex:"timing-easing-principles"},
   {id:"twelve-principles", term:"Twelve principles of animation", def:"Ideas such as timing, staging, and slow in and slow out, described by Disney animators Frank Thomas and Ollie Johnston in The Illusion of Life (1981).", codex:"timing-easing-principles"},
   {id:"squash-and-stretch", term:"Squash and stretch", def:"An animation principle: shapes squash when they hit something and stretch when they move fast, which makes them look soft and alive.", codex:"timing-easing-principles"},
   {id:"anticipation-motion", term:"Anticipation (animation)", def:"A small movement before the main one, such as bending the knees before a jump. It prepares the viewer for what comes next.", codex:"timing-easing-principles"},
   {id:"follow-through", term:"Follow through and overlapping action", def:"An animation principle: parts of a thing stop or start at slightly different times. On screens, it appears as a short stagger.", codex:"timing-easing-principles"},
   {id:"motion-arc", term:"Arc (animation)", def:"A curved path. Natural movements tend to follow arcs; mechanical ones move in straight lines.", codex:"timing-easing-principles"},
   {id:"onion-skin", term:"Onion skin", def:"A drawing-app view that shows the frames before and after the current one as faint copies, like see-through paper.", codex:"timing-easing-principles"},
   {id:"kinetic-typography", term:"Kinetic typography", def:"Text that moves or changes over time to show meaning, as in film titles, lyric videos and phone stories.", codex:"kinetic-type"},
   {id:"title-sequence", term:"Title sequence", def:"The opening part of a film or show that presents its title and credits, often with moving type and pictures.", codex:"kinetic-type"},
   {id:"motion-beat", term:"Beat (motion)", def:"One moment of a moving message: one idea, held still long enough to take in.", codex:"kinetic-type"},
   {id:"text-hold", term:"Hold time", def:"How long a line of moving text stays still and fully visible. This course’s rule of thumb: words ÷ 3, plus 1 second.", codex:"kinetic-type"},
   {id:"reading-rate", term:"Reading rate", def:"How many words a person reads per minute. A 2019 review estimated about 238 words per minute for silent reading of English non-fiction.", codex:"kinetic-type"},
   {id:"text-reveal", term:"Text reveal", def:"A kinetic type move in which words or lines appear one at a time, in reading order.", codex:"kinetic-type"},
   {id:"assertion-evidence", term:"Assertion–evidence approach", def:"A way to design slides: a sentence headline that states a claim, and visual evidence for it in the body.", codex:"slides-for-speakers"},
   {id:"glance-test", term:"Glance test", def:"Showing a slide or design for a few seconds and asking someone what it says. If they can’t tell you, simplify it.", codex:"slides-for-speakers"},
   {id:"progressive-reveal", term:"Progressive reveal", def:"Showing the parts of a slide one at a time, as the speaker talks about them, so people don’t read ahead.", codex:"slides-for-speakers"},
   {id:"slide-grid", term:"Slide grid", def:"The same margins and positions on every slide of a deck, with the headline always in the same place.", codex:"slides-for-speakers"},
   {id:"section-divider", term:"Section divider", def:"A big, simple slide that marks the start of a new part of a talk.", codex:"slides-for-speakers"},
   {id:"social-format", term:"Social format", def:"A shape and size that social apps use for posts, such as square (1:1), portrait (4:5), vertical (9:16) or landscape (16:9).", codex:"social-formats-safe-zones"},
   {id:"feed-post", term:"Feed post", def:"A post shown in the scrolling list of an app, usually square or portrait, at the full width of the phone.", codex:"social-formats-safe-zones"},
   {id:"vertical-video", term:"Vertical video", def:"Video made in a tall 9:16 shape, to fill a phone screen held upright, as in stories and short-video feeds.", codex:"social-formats-safe-zones"},
   {id:"social-safe-zone", term:"Safe zone (social)", def:"The part of a post that the app’s own names, captions and buttons don’t cover. Keep key words and faces inside it.", codex:"social-formats-safe-zones"},
   {id:"platform-overlay", term:"Platform overlay", def:"Text and controls that a social app places on top of a post, such as the account name, caption, buttons and reply box.", codex:"social-formats-safe-zones"},
   {id:"profile-grid-crop", term:"Profile grid crop", def:"The small, cropped preview of each post that many apps show on an account’s profile page, often from the center.", codex:"social-formats-safe-zones"},
   {id:"format-adaptation", term:"Format adaptation", def:"Recomposing one design for a different shape, keeping its hierarchy, instead of stretching or cropping it.", codex:"social-formats-safe-zones"},
   {id:"camelcase-hashtag", term:"CamelCase hashtag", def:"A hashtag with a capital letter at the start of each word, such as #RepairCafe, so people and screen readers can read the words.", codex:"social-formats-safe-zones"},
   {id:"video-thumbnail", term:"Video thumbnail", def:"The small still picture that stands for a video in lists, before people press play.", codex:"thumbnails-covers"},
   {id:"cover-image", term:"Cover (image)", def:"A picture that stands for content in a list or grid, such as the first image of a post, a short video’s cover frame or a podcast’s square picture.", codex:"thumbnails-covers"},
   {id:"shrink-test", term:"Shrink test", def:"Looking at a design at the small size people will really see it, to check that its subject and words still read.", codex:"thumbnails-covers"},
   {id:"thumbnail-series", term:"Thumbnail series", def:"A set of thumbnails that share a layout, typeface and colors, so people recognize them, while each has its own picture and words.", codex:"thumbnails-covers"},
   {id:"shot-size", term:"Shot size", def:"How much of a scene a shot shows: wide, medium, close-up or detail.", codex:"short-video-captions"},
   {id:"medium-shot", term:"Medium shot", def:"A shot that shows a person from about the waist up: who they are and what they are doing.", codex:"short-video-captions"},
   {id:"close-up", term:"Close-up", def:"A shot in which a face, hands or one object fills most of the frame.", codex:"short-video-captions"},
   {id:"b-roll", term:"B-roll", def:"Extra shots that show the place, objects or actions someone is talking about, used to cut away from the speaker.", codex:"short-video-captions"},
   {id:"open-captions", term:"Open captions", def:"Captions burned into the video picture. They are always visible and can’t be turned off.", codex:"short-video-captions"},
   {id:"closed-captions", term:"Closed captions", def:"Captions that viewers can turn on or off, provided by a caption file or by the app.", codex:"short-video-captions"},
   {id:"subtitles", term:"Subtitles", def:"Text that translates speech into another language. Some countries also use the word for same-language captions.", codex:"short-video-captions"},
   {id:"sound-description", term:"Sound description", def:"A short note in captions for an important sound, written in brackets, such as [door slams].", codex:"short-video-captions"},
   {id:"vestibular-disorder", term:"Vestibular disorder", def:"A condition that affects the inner ear and brain system for balance and movement. For some people, large screen motion can bring on dizziness, nausea or headaches.", codex:"motion-accessibility"},
   {id:"reduce-motion-setting", term:"Reduce motion setting", def:"A device setting that asks apps and websites to use less motion, for example fades instead of zooms.", codex:"motion-accessibility"},
   {id:"prefers-reduced-motion", term:"prefers-reduced-motion", def:"A CSS media feature that lets a website know whether the visitor has turned on their device’s reduce-motion setting.", codex:"motion-accessibility"},
   {id:"parallax-scrolling", term:"Parallax scrolling", def:"A web effect in which background and foreground move at different speeds as you scroll. It can make some people unwell.", codex:"motion-accessibility"},
   {id:"pause-control", term:"Pause control", def:"A visible button that lets people pause, stop or hide moving content, such as a carousel or a ticker.", codex:"motion-accessibility"},
   {id:"photosensitive-epilepsy", term:"Photosensitive epilepsy", def:"A kind of epilepsy in which seizures can be triggered by flashing or flickering light. About 3% of people with epilepsy have it.", codex:"motion-accessibility"},
   {id:"flash-threshold", term:"Flash threshold", def:"WCAG’s limits on how bright and how big flashes may be. Anything above them must not flash more than three times a second.", codex:"motion-accessibility"}
  ],

  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u13-q01", lesson:"d1u13-l1", level:1, q:"What is an animation made of?", options:[
     {t:"Still frames shown quickly", ok:true, why:"The brain sees the quick change as movement."},
     {t:"One picture that the screen bends and stretches over time", why:"Every animation is a series of separate frames."},
     {t:"Sound waves", why:"Sound can go with it, but the movement is frames."},
     {t:"Only computer code", why:"Paper flipbooks are animations too."}
   ]},
   {id:"d1u13-q02", lesson:"d1u13-l1", level:2, q:"Mei taps “Add to cart”, and a small dot jumps onto the cart icon. Which job does the motion do?", options:[
     {t:"Feedback", ok:true, why:"It shows the tap worked, and where the item went."},
     {t:"None; it is pure decoration", why:"It tells her something happened."},
     {t:"Story", why:"Story is the order of ideas in posts and videos."},
     {t:"It warns her of an error", why:"Nothing went wrong."}
   ]},
   {id:"d1u13-q03", lesson:"d1u13-l1", level:1, q:"Which frames do designers plan first?", options:[
     {t:"Keyframes", ok:true, why:"Keyframes are the important moments, and in-betweens fill the gaps."},
     {t:"In-betweens", why:"They come after the keyframes."},
     {t:"The blank frames", why:"Blank frames aren’t planned first."},
     {t:"Every frame at once, in random order", why:"Animators work from the important moments."}
   ]},
   {id:"d1u13-q04", lesson:"d1u13-l1", level:2, q:"A motion storyboard box has a picture, “what moves” and “how long”. What is the fourth note?", options:[
     {t:"Why it moves", ok:true, why:"It names the job the motion does. If there is no job, there should be no motion."},
     {t:"The file size", why:"That isn’t part of a motion storyboard."},
     {t:"The color of every block", why:"The picture already shows the colors."},
     {t:"The music", why:"The music is not one of the four notes."}
   ]},
   {id:"d1u13-q05", lesson:"d1u13-l1", level:3, q:"A news website adds a large banner that slides every three seconds beside each article. Readers complain. What is the most likely reason?", options:[
     {t:"Motion pulls the eye away from the article", ok:true, why:"Attention motion competes with the content people came for."},
     {t:"The banner slides too slowly to keep readers interested", why:"Faster sliding would pull even more attention."},
     {t:"Banners are always illegal", why:"They aren’t; the problem is the motion."},
     {t:"Readers can’t see moving things", why:"They see them very well; that is the problem."}
   ]},
   {id:"d1u13-q06", lesson:"d1u13-l1", level:1, q:"What does frame rate measure?", options:[
     {t:"Frames shown each second", ok:true, why:"It is written as fps."},
     {t:"How long the whole animation lasts", why:"That is its duration."},
     {t:"How big each frame is", why:"That is the frame’s size."},
     {t:"How many colors each frame uses", why:"That is color depth."}
   ]},
   {id:"d1u13-q07", lesson:"d1u13-l1", level:2, q:"Which Gestalt idea from Unit 3 explains why fast frames look like movement?", options:[
     {t:"Apparent movement", ok:true, why:"Two lights flashing one after the other seem to be one moving light."},
     {t:"Closure", why:"Closure fills gaps in shapes, not in time."},
     {t:"Figure and ground", why:"That separates an object from its background."},
     {t:"Proximity", why:"That groups things that are close together."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u13-q08", lesson:"d1u13-l2", level:1, q:"According to Laubheimer (NN/g, 2020), how long should most interface animations last?", options:[
     {t:"100–500 ms", ok:true, why:"That is from a tenth of a second to half a second."},
     {t:"1–2 seconds", why:"That is far too long for interfaces."},
     {t:"10–50 ms", why:"That is too short to see."},
     {t:"5 seconds", why:"People would wait for every movement."}
   ]},
   {id:"d1u13-q09", lesson:"d1u13-l2", level:2, q:"A menu opens dozens of times a day. How should its animation be?", options:[
     {t:"Short and subtle", ok:true, why:"The more often motion plays, the shorter and quieter it should be."},
     {t:"Long and rich, because people see it often", why:"Frequent long motion becomes a constant delay."},
     {t:"Different each time, to stay interesting", why:"Changing motion is confusing and slow."},
     {t:"As slow as possible, so it feels calm", why:"Slow frequent motion feels like waiting."}
   ]},
   {id:"d1u13-q10", lesson:"d1u13-l2", level:1, q:"Which easing do most guides recommend for things entering the screen?", options:[
     {t:"Ease-out", ok:true, why:"It reacts at once and settles gently."},
     {t:"Ease-in", why:"That suits things leaving."},
     {t:"Linear", why:"Linear motion often looks mechanical for something that arrives."},
     {t:"No easing and no duration at all", why:"Then there is no motion to ease."}
   ]},
   {id:"d1u13-q11", lesson:"d1u13-l2", level:2, q:"In Material Design’s older guidelines, which was faster: things entering or things leaving?", options:[
     {t:"Leaving (about 195 ms)", ok:true, why:"Entering was about 225 ms."},
     {t:"Entering (about 225 ms)", why:"Entering was the slower of the two."},
     {t:"They were exactly the same", why:"Leaving was a little shorter."},
     {t:"Neither; they gave no numbers", why:"They gave specific durations."}
   ]},
   {id:"d1u13-q12", lesson:"d1u13-l2", level:3, q:"Diego plans a 200 px slide in 5 frames: 0, 120, 170, 192, 200. What kind of easing is it?", options:[
     {t:"Ease-out", ok:true, why:"The gaps shrink: 120, 50, 22, 8."},
     {t:"Ease-in", why:"Ease-in gaps grow from small to large."},
     {t:"Linear", why:"Linear gaps would all be 50."},
     {t:"Ease-in-out", why:"That would be small, large, small."}
   ]},
   {id:"d1u13-q13", lesson:"d1u13-l10", level:2, q:"Thomas and Johnston described staging as showing an idea so that it is completely and unmistakably clear. Which screen follows it?", options:[
     {t:"Only the new message moves; everything else stays still", ok:true, why:"One movement at a time, so the eye knows where to look."},
     {t:"The message, the header and the background all move at once", why:"Three moves at once compete for the eye."},
     {t:"Every icon bounces when the screen opens", why:"Many moving things hide the one that matters."},
     {t:"The new message spins as it arrives", why:"Spinning adds motion with no job and makes it harder to read."}
   ]},
   {id:"d1u13-q14", lesson:"d1u13-l10", level:2, q:"A list of five items appears one after another, 50 ms apart. Which principle does this borrow?", options:[
     {t:"Follow through and overlapping action", ok:true, why:"On screens, it shows up as a short stagger."},
     {t:"Solid drawing", why:"That is about drawing forms with volume."},
     {t:"Squash and stretch, used in a calm way", why:"Nothing squashes."},
     {t:"Appeal", why:"Appeal is about characters people like."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u13-q15", lesson:"d1u13-l3", level:1, q:"What is kinetic typography?", options:[
     {t:"Text that moves or changes to show meaning", ok:true, why:"You see it in film titles, lyric videos and phone stories."},
     {t:"A typeface for sports logos", why:"It is about motion, not a style of letters."},
     {t:"Printing with movable metal letters, as in early print shops", why:"That is movable type, from Unit 2."},
     {t:"Text that readers can edit", why:"Editable text isn’t the point."}
   ]},
   {id:"d1u13-q16", lesson:"d1u13-l3", level:2, q:"Ravi’s story beat says “Join us for the river cleanup on Saturday, 9 a.m.” (10 words). Using words ÷ 3, plus 1 second, how long should it hold?", options:[
     {t:"About 4.5 seconds", ok:true, why:"10 ÷ 3 ≈ 3.3, plus 1 ≈ 4.3; round up to 4.5 seconds."},
     {t:"About 1 second", why:"That is far too short for ten words."},
     {t:"About 3.5 seconds", why:"You forgot the extra second."},
     {t:"About 11 seconds or more", why:"You added 1 to the words instead."}
   ]},
   {id:"d1u13-q17", lesson:"d1u13-l3", level:2, q:"Brysbaert’s review puts silent reading at about four words a second, for still text. A moving 12-word line stays on screen for 2 seconds. What is the problem?", options:[
     {t:"Even still text needs about 3 seconds for 12 words", ok:true, why:"12 ÷ 4 = 3 seconds for still text; motion and a second language slow people down more."},
     {t:"There is no problem: 2 seconds is enough for 12 words", why:"At four words a second, 2 seconds covers only about 8 words."},
     {t:"The line is too short to need any hold at all", why:"Every line needs time to be read."},
     {t:"Four words a second is the speed for moving text, so it just fits", why:"The estimate is for still text; moving text is slower to read."}
   ]},
   {id:"d1u13-q18", lesson:"d1u13-l3", level:2, q:"What should the last beat of a moving announcement do?", options:[
     {t:"Hold the whole message, longest", ok:true, why:"Late viewers and screenshots need it all in one frame."},
     {t:"Show only the logo", why:"People need what, when and where."},
     {t:"Flash several times to grab people’s attention", why:"Flashing is dangerous and hard to read."},
     {t:"Be the shortest beat", why:"It needs the longest hold."}
   ]},
   {id:"d1u13-q19", lesson:"d1u13-l3", level:3, q:"Kemal’s lyric video changes effect on every line: spin, bounce, blur, zoom. Viewers say it is tiring. What would help most?", options:[
     {t:"Use one or two moves throughout", ok:true, why:"Consistent moves keep the eye on the words."},
     {t:"Add more effects to keep it fresh", why:"More effects pull more attention from the words."},
     {t:"Make every line smaller", why:"Smaller text is harder to read."},
     {t:"Remove all the pauses", why:"People need holds to read."}
   ]},
   {id:"d1u13-q20", lesson:"d1u13-l3", level:1, q:"Which designer’s 1959 film titles, with names sliding along a grid, are often named as an early use of kinetic type?", options:[
     {t:"Saul Bass", ok:true, why:"He made them for North by Northwest."},
     {t:"Paula Scher", why:"Scher is known for posters and brand identities, from later decades."},
     {t:"Frank Thomas", why:"He was a Disney animator."},
     {t:"Wim Crouwel", why:"Crouwel is known for grids and type in print."}
   ]},
   {id:"d1u13-q21", lesson:"d1u13-l3", level:2, q:"Which type choice suits moving words on a phone?", options:[
     {t:"A large, sturdy sans serif", ok:true, why:"Strong strokes survive motion and small screens."},
     {t:"A thin script", why:"Thin, joined letters break up when they move."},
     {t:"A tiny, light weight", why:"Small and light is hard to read in motion."},
     {t:"A different typeface for each word", why:"It makes the eye work harder."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u13-q22", lesson:"d1u13-l4", level:1, q:"In the assertion–evidence approach, what is the headline?", options:[
     {t:"A short sentence that makes a claim", ok:true, why:"The body then shows evidence for it."},
     {t:"One or two words that name the topic of the slide", why:"A topic title makes people guess the point."},
     {t:"The speaker’s name", why:"That belongs on the title slide."},
     {t:"A question with no answer", why:"The headline states the point."}
   ]},
   {id:"d1u13-q23", lesson:"d1u13-l4", level:2, q:"Ines shows her slide to a friend for three seconds. The friend can’t say what it is about. What should Ines do?", options:[
     {t:"Simplify it to one clear point", ok:true, why:"It failed the glance test."},
     {t:"Add more text to explain", why:"More text makes the glance test harder."},
     {t:"Show the same slide for much longer in the talk", why:"The slide itself needs a clearer point."},
     {t:"Make the transition fancier", why:"The transition doesn’t affect the point."}
   ]},
   {id:"d1u13-q24", lesson:"d1u13-l4", level:1, q:"What is progressive reveal?", options:[
     {t:"Showing parts as you talk about them", ok:true, why:"People can’t read ahead."},
     {t:"Showing the whole deck at the start, as an overview", why:"That is an overview, not a reveal."},
     {t:"Revealing the answers to a quiz", why:"That is not what progressive reveal means in this lesson."},
     {t:"Making slides brighter over time", why:"It is about order, not brightness."}
   ]},
   {id:"d1u13-q25", lesson:"d1u13-l4", level:2, q:"Why put the headline in the same place on every slide?", options:[
     {t:"People stop searching for it", ok:true, why:"A slide grid makes the deck easy to follow."},
     {t:"Slide apps won’t allow anything else", why:"They do; it is a design choice."},
     {t:"It makes the file smaller", why:"Position doesn’t change file size."},
     {t:"It hides the speaker notes", why:"Notes aren’t shown to the audience anyway."}
   ]},
   {id:"d1u13-q26", lesson:"d1u13-l4", level:3, q:"Chen adds a stock photo of happy people to a slide about water pipe repairs. The photo has nothing to do with pipes. What does research suggest?", options:[
     {t:"It may distract from the point", ok:true, why:"Unrelated pictures act as seductive details."},
     {t:"It will help people remember the pipes", why:"Only pictures that support the point help."},
     {t:"It doesn’t matter what the picture shows", why:"Relevance matters."},
     {t:"Photos of people always make slides clearer", why:"Photos of people help only if they show the point."}
   ]},
   {id:"d1u13-q27", lesson:"d1u13-l4", level:2, q:"For an online talk, where should key slide content stay away from?", options:[
     {t:"The bottom edge", ok:true, why:"Live captions and controls often appear there."},
     {t:"The center", why:"The center is the safest place."},
     {t:"The headline line", why:"That is where the headline belongs."},
     {t:"Nowhere; online slides are the same", why:"Online slides may be small and partly covered."}
   ]},
   {id:"d1u13-q28", lesson:"d1u13-l4", level:1, q:"What did Garner and Alley (2013) compare?", options:[
     {t:"Assertion–evidence and bullet slides", ok:true, why:"Students understood and recalled more with assertion–evidence slides."},
     {t:"Paper handouts and recorded videos of the same talk", why:"They compared two slide designs."},
     {t:"Different projector brands", why:"Projector brands were not part of the study."},
     {t:"Long talks and short talks", why:"Talk length wasn’t the comparison."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u13-q29", lesson:"d1u13-l5", level:1, q:"As of December 2026, which ratio is the usual full-screen vertical format on phones?", options:[
     {t:"9:16", ok:true, why:"1080 × 1920 px is common."},
     {t:"16:9, the widescreen shape", why:"That is landscape."},
     {t:"1:1", why:"That is square."},
     {t:"4:3", why:"It is an older, squarer screen shape."}
   ]},
   {id:"d1u13-q30", lesson:"d1u13-l5", level:2, q:"Where should key words go in a vertical story?", options:[
     {t:"In the clear middle", ok:true, why:"Apps cover the top, the bottom and often one side."},
     {t:"At the very top", why:"Names and progress bars appear there."},
     {t:"At the very bottom", why:"Captions and reply boxes appear there."},
     {t:"Along the right edge", why:"Buttons often appear there."}
   ]},
   {id:"d1u13-q31", lesson:"d1u13-l5", level:1, q:"Which common size is a 4:5 portrait post?", options:[
     {t:"1080 × 1350 px", ok:true, why:"1080 ÷ 4 × 5 = 1350."},
     {t:"1080 × 1080 px", why:"That is square."},
     {t:"1080 × 1920 px", why:"That is 9:16."},
     {t:"1920 × 1080 px, wider than tall", why:"That is 16:9."}
   ]},
   {id:"d1u13-q32", lesson:"d1u13-l5", level:3, q:"Yusuf’s square post shows a cake on the left half and the bakery name on the right. In his profile grid, the app shows a narrow crop from the center. What may happen?", options:[
     {t:"Parts of the cake and the name are cut", ok:true, why:"Grids often crop from the center, so the edges go."},
     {t:"Nothing; grids show the whole post", why:"Many profile grids crop the post."},
     {t:"The app will move the name to the middle for him automatically", why:"Apps don’t recompose posts."},
     {t:"The colors will be inverted", why:"Cropping doesn’t change colors."}
   ]},
   {id:"d1u13-q33", lesson:"d1u13-l5", level:2, q:"Which hashtag is written for screen readers?", options:[
     {t:"#CommunityGarden", ok:true, why:"CamelCase shows the word breaks."},
     {t:"#ourcommunitygarden", why:"The words run together."},
     {t:"#COMMUNITYGDN", why:"All capitals hide the breaks too."},
     {t:"#c_o_m_m_u_n_i_t_y", why:"A screen reader may read every symbol."}
   ]},
   {id:"d1u13-q34", lesson:"d1u13-l5", level:2, q:"What does “format adaptation” mean?", options:[
     {t:"Recomposing a design for a new shape", ok:true, why:"Keep the hierarchy; move and resize the parts."},
     {t:"Stretching a design to fit", why:"Stretching spreads words into covered areas."},
     {t:"Changing the file type from PNG to JPG", why:"That is a file format, not a layout shape."},
     {t:"Posting the same image in every app unchanged", why:"That ignores each shape."}
   ]},
   {id:"d1u13-q35", lesson:"d1u13-l5", level:1, q:"Why repeat the date and place in the post text?", options:[
     {t:"The message still arrives without the picture", ok:true, why:"This helps with screen readers, slow connections and translation."},
     {t:"Apps often delete any text that is inside pictures", why:"They don’t; the reason is access."},
     {t:"It makes the post load faster", why:"Text doesn’t speed up loading."},
     {t:"Hashtags need it", why:"Hashtags are separate."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u13-q36", lesson:"d1u13-l6", level:1, q:"What is a shrink test?", options:[
     {t:"Checking a design at the size people see it", ok:true, why:"For thumbnails, that is often list size on a phone."},
     {t:"Making a file smaller so that it uploads faster", why:"That is compression."},
     {t:"Measuring a printed poster", why:"It is about how small something is seen."},
     {t:"Cutting words from a title", why:"That may follow, but it isn’t the test."}
   ]},
   {id:"d1u13-q37", lesson:"d1u13-l6", level:2, q:"Ama’s thumbnail has a 12-word sentence in small type over a busy photo. What should she change first?", options:[
     {t:"Up to four big words on a calmer background", ok:true, why:"Few big words and strong contrast read at list size."},
     {t:"Add a second sentence", why:"More words shrink to lines."},
     {t:"Make the words thinner", why:"Thin words vanish when small."},
     {t:"Move the words to the corner with the length badge", why:"That corner is often covered."}
   ]},
   {id:"d1u13-q38", lesson:"d1u13-l6", level:1, q:"According to YouTube’s help page (checked December 2026), what shape are thumbnails for ordinary videos?", options:[
     {t:"16:9", ok:true, why:"Shorts use 9:16."},
     {t:"1:1", why:"Podcast covers are usually square."},
     {t:"4:5, the portrait feed shape", why:"That is a portrait feed shape, not the shape for ordinary videos."},
     {t:"3:2", why:"That is not the shape the page asks for."}
   ]},
   {id:"d1u13-q39", lesson:"d1u13-l6", level:3, q:"A channel’s thumbnail shows a shark, but the video is about cleaning a fish tank with no shark. What is the problem?", options:[
     {t:"It is clickbait and breaks trust", ok:true, why:"A thumbnail is a promise the content should keep."},
     {t:"Sharks are hard to draw", why:"The problem is honesty."},
     {t:"The shark is too small", why:"Size isn’t the problem."},
     {t:"There is no problem if people click", why:"People who feel tricked leave and don’t return."}
   ]},
   {id:"d1u13-q40", lesson:"d1u13-l6", level:2, q:"What usually stays the same across a thumbnail series?", options:[
     {t:"The word position and typeface", ok:true, why:"People learn to recognize the series."},
     {t:"The picture", why:"The picture changes with each episode."},
     {t:"The exact words of the headline, every time", why:"Each episode has its own words."},
     {t:"Nothing", why:"Then it isn’t a series."}
   ]},
   {id:"d1u13-q41", lesson:"d1u13-l6", level:2, q:"A 1920 × 1080 thumbnail appears 320 px wide in a list. How tall does a 120 px heading look there?", options:[
     {t:"About 20 px", ok:true, why:"1920 ÷ 320 = 6, and 120 ÷ 6 = 20."},
     {t:"About 120 px", why:"That is its size in the design."},
     {t:"About 6 px", why:"6 is how many times smaller it looks."},
     {t:"About 60 px", why:"That would be only half the size."}
   ]},
   {id:"d1u13-q42", lesson:"d1u13-l6", level:1, q:"Why keep a video thumbnail’s bottom-right corner clear?", options:[
     {t:"Many sites show the length there", ok:true, why:"The badge would cover words or a face."},
     {t:"It is bad luck", why:"The reason is practical."},
     {t:"Printers can’t reach that corner of the picture", why:"Thumbnails are seen on screens."},
     {t:"Corners are always blurred", why:"They aren’t; they are covered."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u13-q43", lesson:"d1u13-l7", level:1, q:"Which shot shows a face filling the frame?", options:[
     {t:"Close-up", ok:true, why:"It shows feeling and detail."},
     {t:"Wide shot", why:"That shows the whole place."},
     {t:"Medium shot", why:"That shows a person from the waist up."},
     {t:"Establishing shot", why:"It is another name for a wide shot of the place."}
   ]},
   {id:"d1u13-q44", lesson:"d1u13-l7", level:2, q:"Who do captions help?", options:[
     {t:"Many people, including deaf viewers", ok:true, why:"They also help people with the sound off and people watching in a second language."},
     {t:"Only deaf people", why:"Many others use them too."},
     {t:"Only people learning English", why:"Many others use them too."},
     {t:"Nobody, as long as the sound is clear and loud", why:"Many people can’t hear or play the sound."}
   ]},
   {id:"d1u13-q45", lesson:"d1u13-l7", level:1, q:"What are open captions?", options:[
     {t:"Captions burned into the picture", ok:true, why:"They are always visible and can’t be turned off."},
     {t:"Captions viewers can switch off", why:"Those are closed captions."},
     {t:"Translations into another language", why:"Those are subtitles."},
     {t:"Captions anyone may edit", why:"“Open” means always visible."}
   ]},
   {id:"d1u13-q46", lesson:"d1u13-l7", level:2, q:"Which WCAG success criterion requires captions for prerecorded video, and at what level?", options:[
     {t:"1.2.2, level A", ok:true, why:"Captions (Prerecorded) is a basic requirement."},
     {t:"2.3.1, level A", why:"That is the flashing rule."},
     {t:"2.3.3, level AAA", why:"That is about animation from interactions."},
     {t:"There is no caption rule", why:"1.2.2 is the rule."}
   ]},
   {id:"d1u13-q47", lesson:"d1u13-l7", level:3, q:"Nadia’s automatic captions say “Ms. Kwak” as “Miss Quack”. What should she do?", options:[
     {t:"Correct the caption before posting", ok:true, why:"Automatic captions often get names wrong; always check them."},
     {t:"Leave it, because it is close enough to the real name", why:"Wrong names confuse and can offend."},
     {t:"Remove all captions", why:"Captions help many people; fix them instead."},
     {t:"Speak faster next time", why:"Speed won’t fix names."}
   ]},
   {id:"d1u13-q48", lesson:"d1u13-l7", level:2, q:"What is B-roll?", options:[
     {t:"Extra shots of what someone talks about", ok:true, why:"It is used to cut away from the speaker."},
     {t:"The second take of a scene", why:"That is a retake."},
     {t:"Background music", why:"B-roll is pictures."},
     {t:"Captions for the second speaker in a conversation", why:"B-roll is not captions."}
   ]},
   {id:"d1u13-q49", lesson:"d1u13-l7", level:2, q:"How should a dog barking be shown in captions, if it matters to the scene?", options:[
     {t:"[dog barking]", ok:true, why:"It is a short sound description in brackets."},
     {t:"Leave it out", why:"Important sounds belong in captions."},
     {t:"A picture of a dog", why:"Captions are text."},
     {t:"WOOF in huge red letters", why:"Loud styling distracts; brackets are clearer."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u13-q50", lesson:"d1u13-l8", level:1, q:"What does the vestibular system do?", options:[
     {t:"Senses balance and movement", ok:true, why:"It is made of parts of the inner ear and brain, and it works with the eyes."},
     {t:"Controls color vision", why:"That is the cone cells in the eye."},
     {t:"It controls hearing only, and nothing else", why:"It is about balance and movement."},
     {t:"Controls reading speed", why:"That is not its job."}
   ]},
   {id:"d1u13-q51", lesson:"d1u13-l8", level:2, q:"A visitor has reduce motion turned on. Your site has a panel that zooms in. What should it do?", options:[
     {t:"Fade in or appear at once", ok:true, why:"It keeps the content and drops the big movement."},
     {t:"Zoom in more slowly, over a few seconds", why:"Slow zooming is still zooming."},
     {t:"Not appear at all", why:"Reduced motion isn’t reduced content."},
     {t:"Zoom twice to be clear", why:"More motion is the opposite of the request."}
   ]},
   {id:"d1u13-q52", lesson:"d1u13-l8", level:1, q:"Which CSS media feature tells a website about the reduce-motion setting?", options:[
     {t:"prefers-reduced-motion", ok:true, why:"Its value is reduce when the setting is on."},
     {t:"prefers-color-scheme: dark", why:"That is about light and dark mode."},
     {t:"max-width", why:"That is about screen width."},
     {t:"font-size", why:"That is a property, not a setting check."}
   ]},
   {id:"d1u13-q53", lesson:"d1u13-l8", level:2, q:"Under WCAG 2.2.2, when does auto-starting moving content need a way to pause, stop or hide it?", options:[
     {t:"When it lasts over 5 s beside other content", ok:true, why:"Five seconds is long enough to distract."},
     {t:"Only when it plays sound as well as moving on screen", why:"The rule covers motion, not sound."},
     {t:"Never", why:"2.2.2 is a level A rule."},
     {t:"Only on phones", why:"It applies on all devices."}
   ]},
   {id:"d1u13-q54", lesson:"d1u13-l8", level:1, q:"According to the UK Epilepsy Society, about what share of people with epilepsy have photosensitive epilepsy?", options:[
     {t:"About 3%", ok:true, why:"It is most common between ages 7 and 19."},
     {t:"About 50%", why:"The real share is far lower than that."},
     {t:"About 90%", why:"The real share is far lower than that."},
     {t:"None", why:"It is a known type of epilepsy."}
   ]},
   {id:"d1u13-q55", lesson:"d1u13-l8", level:3, q:"Luca wants a “sale” banner to flash red and white eight times a second for attention. What is the best advice?", options:[
     {t:"Don’t flash; use size and color", ok:true, why:"Eight flashes a second breaks WCAG 2.3.1 and red flashes are especially risky."},
     {t:"Flash only on weekends", why:"Any second with more than three flashes fails."},
     {t:"Flash in blue instead", why:"Blue flashing still breaks the three-flash rule."},
     {t:"Make it smaller and keep flashing", why:"Avoid flashing altogether; it’s the safe choice."}
   ]},
   {id:"d1u13-q56", lesson:"d1u13-l8", level:2, q:"Which WCAG success criterion asks that interaction-triggered motion can be disabled, and at what level?", options:[
     {t:"2.3.3, level AAA", ok:true, why:"It is called Animation from Interactions."},
     {t:"2.3.1, level A", why:"That is the flashing rule."},
     {t:"1.2.2, level A", why:"That is captions."},
     {t:"2.2.2, level AA, Pause, Stop, Hide", why:"2.2.2 is Pause, Stop, Hide, at level A."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u13-q57", lesson:"d1u13-l9", level:1, q:"What should you decide first when planning an animated announcement?", options:[
     {t:"The whole message", ok:true, why:"Beats, keyframes and motion all follow from it."},
     {t:"The fanciest effect", why:"Motion is the last layer."},
     {t:"The music", why:"Music comes after the message."},
     {t:"The file name", why:"The file name is not a design decision."}
   ]},
   {id:"d1u13-q58", lesson:"d1u13-l9", level:2, q:"Which frame should be the still version of an animated story?", options:[
     {t:"The last beat, with the whole message", ok:true, why:"It works with reduced motion and in screenshots."},
     {t:"The first frame of the animation, whatever it shows", why:"It often shows only part of the message."},
     {t:"A blurred frame from the middle", why:"Mid-motion frames are unclear."},
     {t:"A blank frame", why:"A blank frame says nothing."}
   ]},
   {id:"d1u13-q59", lesson:"d1u13-l9", level:2, q:"In the Design Lab, how can you show the start of a fade in a keyframe?", options:[
     {t:"Set the block’s Opacity to 0%", ok:true, why:"At 0% it disappears; the in-betweens raise it to 100%."},
     {t:"Delete the block", why:"Then the next keyframe has nothing to fade in; you would have to build it again."},
     {t:"Turn on Squint test for that frame", why:"That blurs the view to check hierarchy."},
     {t:"Change the Format", why:"Format sets the page shape."}
   ]},
   {id:"d1u13-q60", lesson:"d1u13-l11", level:3, q:"Sofía’s test viewer says, “It was pretty, but I don’t know when it is.” What does that show?", options:[
     {t:"The date needs more weight or hold time", ok:true, why:"The test shows the message didn’t arrive."},
     {t:"The viewer wasn’t paying attention, so the test doesn’t count", why:"Design for real viewers, who don’t look carefully."},
     {t:"Pretty is enough", why:"An announcement must be understood."},
     {t:"She should add more effects", why:"More effects pull attention from the date."}
   ]},
   {id:"d1u13-q61", lesson:"d1u13-l9", level:2, q:"Why does the model plan use fades for most moves?", options:[
     {t:"They are calm and close to reduced motion", ok:true, why:"They are easy to read and safe for more people."},
     {t:"Slides are not allowed", why:"One slide, used once, is fine."},
     {t:"Fades are the only moves that ibisPaint X can make", why:"You can draw any move frame by frame."},
     {t:"Fades are faster to export", why:"The reason is readability and access."}
   ]},
   {id:"d1u13-q62", lesson:"d1u13-l9", level:1, q:"What does the final task in lesson 10 let you do?", options:[
     {t:"Compare your new frame with the first one", ok:true, why:"The lab shows Before and after with a wipe."},
     {t:"Delete your starting version and replace it with the new one", why:"It keeps it for comparison."},
     {t:"Publish to social media", why:"The lab saves on your device only."},
     {t:"Record a video", why:"The lab makes still pictures."}
   ]},
   {id:"d1u13-q63", lesson:"d1u13-l11", level:2, q:"Which tool makes frame-by-frame animation on a computer for free, with a timeline and onion skin?", options:[
     {t:"Krita", ok:true, why:"Krita is free, and Pencil2D is another free option. Both need a computer."},
     {t:"A spreadsheet app", why:"Spreadsheets don’t animate frames."},
     {t:"A PDF reader", why:"PDF readers show documents."},
     {t:"A contrast checker", why:"It checks colors only."}
   ]},
   /* ---- Added after the learner test: lesson 2, lesson 10 (shown 3rd), lesson 9 and lesson 11 (shown last) ---- */
   {id:"d1u13-q64", lesson:"d1u13-l2", level:2, q:"A side menu slides in from the left edge of a phone screen. Which timing fits this lesson?", options:[
     {t:"About 250 ms, with ease-out", ok:true, why:"It enters, so it starts fast and settles, in the 200–300 ms range."},
     {t:"About 250 ms, with ease-in", why:"Ease-in suits things that leave the screen."},
     {t:"About 2 seconds, with ease-out", why:"That is far too long for a menu people open often."},
     {t:"About 250 ms, linear", why:"Linear looks mechanical for something that arrives."}
   ]},
   {id:"d1u13-q65", lesson:"d1u13-l10", level:2, q:"In a bouncing-ball animation, where should the drawings be closest together?", options:[
     {t:"Near the top of the bounce", ok:true, why:"The ball slows down there: slow in and slow out."},
     {t:"Near the ground", why:"The ball moves fastest there, so the drawings are far apart."},
     {t:"Evenly spaced all the way", why:"That makes it float like a balloon."},
     {t:"Only on the frame where it lands", why:"Landing is one frame; spacing is about the whole path."}
   ]},
   {id:"d1u13-q66", lesson:"d1u13-l10", level:1, q:"A ball flattens a little on the frame where it hits the ground. Which principle is this?", options:[
     {t:"Squash and stretch", ok:true, why:"Shapes squash on impact and stretch when fast."},
     {t:"Staging", why:"Staging is about showing one idea clearly."},
     {t:"Appeal", why:"Appeal is about characters people like."},
     {t:"Secondary action, a small extra move", why:"That is a small extra move, not a change of shape."}
   ]},
   {id:"d1u13-q67", lesson:"d1u13-l10", level:1, q:"What does “pose to pose” mean?", options:[
     {t:"Design the keyframes first, then fill the in-betweens", ok:true, why:"It is how you plan in the Design Lab."},
     {t:"Draw every frame in order, from the very first to the last", why:"That is “straight ahead”."},
     {t:"Copy a pose from a photo", why:"It is about the order of work, not copying."},
     {t:"Hold every pose for one second", why:"It says nothing about hold times."}
   ]},
   {id:"d1u13-q68", lesson:"d1u13-l10", level:3, q:"A banking app’s Pay button bounces for two seconds after every tap. What is wrong?", options:[
     {t:"Cartoon motion in a serious app, and it wastes time on every tap", ok:true, why:"Keep bounce for playful work, and keep interface motion short."},
     {t:"Nothing: bouncing always makes apps friendlier", why:"In a banking app, a bounce feels wrong and slows people down."},
     {t:"Only that it should bounce for even longer, so that people notice it", why:"Longer is worse: people see it every time they pay."},
     {t:"It should spin as well as bounce", why:"More motion adds no job."}
   ]},
   {id:"d1u13-q69", lesson:"d1u13-l9", level:2, q:"In a timing sheet, Beat 2 starts at 2.3 s. Its move takes 0.3 s and it holds for 3 s. When does Beat 3 start?", options:[
     {t:"At 5.6 s", ok:true, why:"2.3 + 0.3 + 3 = 5.6 seconds."},
     {t:"At 5.3 s", why:"You left out the time the move takes."},
     {t:"At 3 s, the length of the hold", why:"The hold starts after the move, at 2.6 s."},
     {t:"At 2.6 s", why:"That is when Beat 2’s move ends and its hold begins."}
   ]},
   {id:"d1u13-q70", lesson:"d1u13-l11", level:1, q:"How many times should your test person see the animation before you ask your questions?", options:[
     {t:"Once, as people would see it in a feed", ok:true, why:"The test shows what arrives in one viewing."},
     {t:"Five times, so they surely understand it", why:"Real viewers rarely watch five times."},
     {t:"Once, after you explain what it is about", why:"Then they hear the message from you, not from the animation."},
     {t:"Never: show them the plan instead", why:"A plan can’t show whether the timing works."}
   ]},
   {id:"d1u13-q71", lesson:"d1u13-l11", level:2, q:"You make your animation in a slide app. How do you hold each beat for its hold time?", options:[
     {t:"Set each slide to advance after that time", ok:true, why:"Each slide is one beat, held for its time."},
     {t:"Add a new effect to each slide, so it stays longer", why:"Effects don’t set how long a slide stays."},
     {t:"Put all beats on one slide", why:"Then nothing changes over time."},
     {t:"Click as fast as you can", why:"The beats would flash past before anyone can read them."}
   ]},
   {id:"d1u13-q72", lesson:"d1u13-l11", level:2, q:"You change the last frame after a test. What should you do next?", options:[
     {t:"Test it again, ideally with another person", ok:true, why:"A new test shows whether the change helped."},
     {t:"Change four more things at once", why:"Then you can’t tell which change helped."},
     {t:"Share it at once; one test is always enough", why:"Check that the fix works first."},
     {t:"Delete the earlier version", why:"Keep it, to compare before and after."}
   ]},
   {id:"d1u13-q73", lesson:"d1u13-l11", level:3, q:"Your test person says, “I saw a lamp, and then it was over.” What is the most likely problem?", options:[
     {t:"The last beat, with the whole message, is held too briefly", ok:true, why:"Hold the last beat longest, so people can read it."},
     {t:"The lamp symbol is too small", why:"They noticed the lamp, so its size worked."},
     {t:"The animation needs more beats in the middle, so it lasts longer", why:"More beats make it longer, but the message still needs a long last hold."},
     {t:"The colors are wrong", why:"They didn’t mention colors; they missed the message."}
   ]}
  ]
});

/* Visual Design · Unit 1 · What design is */
ICA.addUnit({
  id:"d1u1", track:"d1", n:1, title:"What design is", icon:"✏️",
  blurb:"Your first steps in visual design. You learn how design differs from art and decoration, who a design is for and what it must say, how to read a brief and follow a simple design process, and how to sketch ideas without any drawing talent. You also learn to give fair critique and to design honestly, accessibly and legally. You start and finish the unit by redesigning the same plain event flyer, so you can see what changed.",
  goals:[
    "Tell design apart from art and decoration, and judge a design by the job it has to do",
    "Say what visual communication and graphic design are, and name the main kinds of design work",
    "Write the purpose, the audience and the main message for any small design job",
    "Read a brief, turn a vague request into one, and use its limits to guide your choices",
    "Follow a simple design process: research, sketch, make, test and revise",
    "Sketch quick thumbnail ideas on paper, even if you think you can’t draw",
    "Give and receive critique in three steps: describe, analyze, judge",
    "Design honestly and accessibly from the start, and use other people’s images, fonts and work legally, with credit"
  ],
  read:[
    {book:"gdppf", where:"Chapter 2 “Design Process”", note:"An open graphic design textbook. This chapter follows the design process: define, research, develop concepts and implement solutions. Each lesson points to the matching section."}
  ],
  sources:[
    {t:"Design Council: History of the Double Diamond", url:"https://www.designcouncil.org.uk/our-resources/the-double-diamond/history-of-the-double-diamond/"},
    {t:"W3C WAI: Understanding SC 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},
    {t:"Creative Commons: About CC Licenses", url:"https://creativecommons.org/share-your-work/cclicenses/"},
    {t:"Creative Commons: Frequently Asked Questions", url:"https://creativecommons.org/faq/"}
  ],
  checkpoint:["d1u1-q03","d1u1-q09","d1u1-q15","d1u1-q20","d1u1-q26","d1u1-q32","d1u1-q38","d1u1-q44","d1u1-q47","d1u1-q51","d1u1-q54","d1u1-q57"],
  lessons:[
  /* ===================== LESSON 1 · Design, art and decoration ===================== */
  {id:"d1u1-l1", title:"Design, art and decoration", minutes:85,
   hook:{q:"A hospital paints colored lines on its floors. A blue line leads to the X-ray department, and a green line leads to the children’s ward. What are these lines?", options:["Art","Decoration","Design","None of these: they are only paint"], answer:2,
     reveal:"**Design.** The lines have a job: to get worried, busy people to the right place without asking. You judge them by one test: do people find their way? Art and decoration matter too, but they are judged in other ways. This lesson shows the difference, and why it changes how you work."},
   goals:[
     "Make a starting flyer in the Design Lab, to compare with at the end of the unit",
     "Tell design apart from art and decoration by asking what each one is for",
     "See how art, decoration and design often work together in one piece",
     "Judge a design by its job: who it is for and what it must help them do"
   ],
   learn:[
    {h:"Welcome to visual design", body:[
      {lead:"Everyone designs. A birthday invitation, a sign on a shared fridge, a slide for work, a menu for a food stall: each one is a design."},
      "This track teaches you to make those things clear and good to look at. You don’t need drawing talent, expensive software or an art degree. Design is a set of skills: looking carefully, asking who something is for, trying ideas, testing them with people and improving them. Anyone can learn these skills, one step at a time.",
      "You will use three tools in this track:",
      {list:[
        "**Paper and a pen.** Quick sketches are the fastest way to try ideas. You will photograph them with your phone.",
        "**The Design Lab,** a free studio on this site. It runs in your browser on a phone or a computer. Your work is saved on your device, not on a server.",
        "**ibisPaint X,** a drawing app for phones, tablets and computers. You will meet it in lesson 6. It is optional for now."
      ]},
      {tip:"Keep a design notebook: a paper notebook or a notes app. Many tasks in this track ask you to write or sketch “in your notes”."}
    ]},
    {h:"Your starting flyer", body:[
      "Before you learn anything new, make one design. In lesson 10 you will do the same task again, and the Design Lab will let you compare the two versions with a slider. Don’t study first. Do what feels right to you today.",
      "**First time in the Design Lab?** Read this before you open it.",
      {list:[
        "Tap or click a block to select it. Drag it to move it. Use the undo button if something goes wrong.",
        "If you make a title bigger, it may cover the line under it. The lab warns you when blocks overlap. Drag the next block down to make room.",
        "For a short guide to the studio, tap the question-mark (?) help button in the lab.",
        "To come back to this lesson, use your browser’s Back button."
      ]},
      {lab:"design", tool:"poster", task:"d1u1-l1-s0", start:"flyer-plain", textLabel:"Your brief", t:"Starting task: redesign a plain event flyer",
       prompt:"Redesign the plain event flyer so that people notice it and understand it quickly. Keep every fact on it. Change how the facts look and where they go. Spend about 20 minutes, then save.",
       text:"**Starting task: a plain event flyer.**\n\nThe flyer in the lab has all the right facts: the name of the event, the date and time, the place, a few details and what people should do. But it is plain, and nobody would stop to read it.\n\n**Your task:** make it better. Keep every fact. You may change sizes, positions, colors, fonts and spacing, and you may add shapes.\n\nSpend about 20 minutes. There is no wrong answer. This is your starting point, and you will compare it with your final version in lesson 10.",
       rubric:["Every fact from the plain flyer is still on my version","Someone could tell what the event is in about three seconds","The date, time and place are easy to find","It is clear what people should do next","I saved my design in the lab"]},
      "When you finish, check only the rubric points that are really true. Keep your flyer. You will need it again."
    ]},
    {h:"Art, decoration and design", body:[
      "These three words overlap in everyday speech, so designers use a simple question to tell them apart: **what is it for?**",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="8" y="8" width="100" height="120" rx="6" stroke-width="2"/><circle class="d-rose" cx="44" cy="52" r="22" stroke-width="2"/><path class="d-lup" d="M20 110 C40 80 60 120 96 86 L96 120 L20 120 Z" stroke-width="2"/><rect class="d-gold" x="66" y="24" width="26" height="40" stroke-width="2"/><rect class="d-panel" x="120" y="8" width="100" height="120" rx="6" stroke-width="2"/><rect class="d-gold" x="130" y="18" width="80" height="100" rx="4" stroke-width="3" stroke-dasharray="3 5"/><circle class="d-rose" cx="134" cy="22" r="5"/><circle class="d-rose" cx="206" cy="22" r="5"/><circle class="d-rose" cx="134" cy="114" r="5"/><circle class="d-rose" cx="206" cy="114" r="5"/><rect class="d-panel" x="232" y="8" width="100" height="120" rx="6" stroke-width="2"/><rect class="d-sage" x="242" y="40" width="80" height="56" rx="4" stroke-width="2"/><path class="d-inkf" d="M254 68 L274 54 L274 62 L300 62 L300 74 L274 74 L274 82 Z"/><text x="282" y="90" text-anchor="middle" font-weight="bold">EXIT</text><text x="58" y="150" text-anchor="middle" font-weight="bold">Art</text><text class="s" x="58" y="168" text-anchor="middle">expresses an</text><text class="s" x="58" y="183" text-anchor="middle">idea or feeling</text><text x="170" y="150" text-anchor="middle" font-weight="bold">Decoration</text><text class="s" x="170" y="168" text-anchor="middle">makes a surface</text><text class="s" x="170" y="183" text-anchor="middle">pleasant</text><text x="282" y="150" text-anchor="middle" font-weight="bold">Design</text><text class="s" x="282" y="168" text-anchor="middle">does a job</text><text class="s" x="282" y="183" text-anchor="middle">for people</text></svg>', alt:"Three panels. Art: a painting of free shapes. Decoration: an empty card with a dotted border and small circles in the corners. Design: a green exit sign with an arrow.", cap:"Three different aims. The question “what is it for?” tells them apart."}
    ]},
    {h:"Different aims, different tests", body:[
      {table:[["","Main aim","Judged by"],["**Art**","To express an idea, a feeling or a view of the world","What it makes people think and feel; the artist’s own vision"],["**Decoration**","To make a surface or object more pleasant","Whether it looks good and suits its place"],["**Design**","To do a job for particular people","Whether those people notice it, understand it and can act on it"]]},
      "A painting in a gallery doesn’t need to be understood in three seconds. Viewers can take their time, and each person may see something different. That freedom is part of what art is for.",
      "A design is different. A bus schedule that only some people can read has failed, however beautiful it is. Design is made for other people, for a reason, and usually under limits of time, money and space."
    ]},
    {h:"They often work together", body:[
      "Real pieces often mix all three. Here is a poster for an invented lantern festival.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-gold" x="14" y="10" width="150" height="228" rx="4" stroke-width="5" stroke-dasharray="2 6"/><rect class="d-panel" x="24" y="20" width="130" height="208" stroke-width="1.5"/><circle class="d-rose" cx="62" cy="70" r="16" stroke-width="2"/><circle class="d-rose" cx="104" cy="58" r="12" stroke-width="2"/><circle class="d-rose" cx="124" cy="92" r="14" stroke-width="2"/><path class="d-soft" d="M62 54 V34 M104 46 V30 M124 78 V40" stroke-width="1.5"/><text transform="translate(89 142) scale(1.3)" text-anchor="middle" font-weight="bold">LANTERN</text><text transform="translate(89 162) scale(1.3)" text-anchor="middle" font-weight="bold">NIGHT</text><text x="89" y="186" text-anchor="middle">Sat, Sept 14 · 7 pm</text><text class="s" x="89" y="204" text-anchor="middle">Riverside Park</text><text class="s" x="89" y="220" text-anchor="middle">Free · all ages</text><path class="d-ink" d="M146 70 H196" stroke-width="1.5"/><text x="200" y="66" font-weight="bold">Illustration</text><text class="s" x="200" y="82">art</text><path class="d-ink" d="M164 30 H196" stroke-width="1.5"/><text x="200" y="26" font-weight="bold">Border</text><text class="s" x="200" y="42">decoration</text><path class="d-ink" d="M150 170 H196" stroke-width="1.5"/><text x="200" y="152" font-weight="bold">Choice of what</text><text x="200" y="168" font-weight="bold">is big, and where</text><text class="s" x="200" y="184">design</text></svg>', alt:"A poster with three drawn lanterns at the top, a dotted gold border, the words LANTERN NIGHT in large letters, then the date, place and price in smaller text. Labels point to the lanterns (art), the border (decoration) and the choice of sizes and positions (design).", cap:"One poster, three kinds of work. The design decisions make the art and decoration useful."},
      {ex:"**The illustration** of the lanterns was drawn by an artist. It sets a warm, magical mood. On its own, it would be art.\n\n**The dotted border** makes the poster feel festive. It is decoration.\n\n**The design** is in the decisions around them: the name of the event is the biggest text, the date and place come next, and “Free · all ages” answers a question people will have. The illustration is placed at the top, where it catches the eye and leads down to the words.", label:"Worked example: the lantern poster"},
      "So the question is not “is this art or design?” but “which parts do which job?” A designer can use art and decoration, as long as they help the design do its job. If the border made the date hard to read, it would have to change."
    ]},
    {h:"Art, decoration or design?", body:[
      {h:"Your turn 1"},
      "For each item, write in your notes: (1) its main aim, (2) art, decoration or design, and (3) how you would judge whether it works. Some items mix two. Then say which part does which job.",
      {ex:"a) A large painting with no words on the wall of a community center\nb) The sign above a fire exit\nc) Flowers printed around the edge of a birthday card\nd) A bus schedule at a bus stop\ne) A wedding invitation with a pattern of leaves around the names, the date and the address", label:"Your turn 1: five items"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Your words will be different. Check the main idea.",
      {ol:[
        "**a) Art.** It expresses something. You judge it by what it makes people think and feel. No one needs to “use” it.",
        "**b) Design.** Its job is to help people leave a building quickly and safely. It works if people in a hurry, or in smoke, can see it and follow it.",
        "**c) Decoration.** The flowers make the card pleasant. You judge them by whether they look good and suit the occasion.",
        "**d) Design.** It works if travelers can find their stop and the next time quickly, even in the rain.",
        "**e) Design and decoration.** The leaves are decoration: they set the mood. The design is in making the names, the date and the address easy to read. If the leaves made the address hard to read, they would harm the design."
      ]},
      "Notice that you judged each one by a different test. That is the main point of this lesson."
    ]},
    {h:"Judged by the job", body:[
      "Because design is made for a job, “good design” means something specific: **the right people notice it, understand it and can act on it.** Looking good matters too. People are more likely to stop for something that looks cared for. But looking good is not enough on its own.",
      "Here are two notices for the same lost dog. Both were made with care.",
      {fig:'<svg viewBox="0 0 340 270"><rect class="d-gold" x="6" y="8" width="156" height="236" rx="4" stroke-width="4" stroke-dasharray="1 7"/><circle class="d-rose" cx="22" cy="24" r="7"/><circle class="d-rose" cx="146" cy="24" r="7"/><circle class="d-rose" cx="22" cy="228" r="7"/><circle class="d-rose" cx="146" cy="228" r="7"/><text transform="translate(84 44) skewX(-12)" text-anchor="middle">Have you seen</text><text transform="translate(84 62) skewX(-12)" text-anchor="middle">our friend?</text><rect class="d-panel" x="64" y="74" width="40" height="34" stroke-width="1.5"/><path class="d-soft" d="M64 74 L104 108 M104 74 L64 108" stroke-width="1"/><path class="d-soft" d="M24 124 H144 M24 136 H144 M24 148 H144 M24 160 H144 M24 172 H144 M24 184 H144 M24 196 H120" stroke-width="3"/><text class="s" x="144" y="222" text-anchor="end">555-0147</text><rect class="d-panel" x="178" y="8" width="156" height="236" stroke-width="2"/><text transform="translate(256 42) scale(1.6)" text-anchor="middle" font-weight="bold">LOST DOG</text><rect class="d-panel" x="190" y="56" width="132" height="84" stroke-width="1.5"/><path class="d-soft" d="M190 56 L322 140 M322 56 L190 140" stroke-width="1"/><text x="256" y="160" text-anchor="middle" font-weight="bold">Biscuit</text><text class="s" x="256" y="176" text-anchor="middle">small · brown · red collar</text><text class="s" x="256" y="192" text-anchor="middle">Last seen: Park Road, Sat</text><text transform="translate(256 214) scale(1.3)" text-anchor="middle" font-weight="bold">555-0147</text><path class="d-soft" d="M190 226 V242 M206 226 V242 M222 226 V242 M238 226 V242 M254 226 V242 M270 226 V242 M286 226 V242 M302 226 V242 M318 226 V242" stroke-width="1.5"/><text x="84" y="262" text-anchor="middle" font-weight="bold">A</text><text x="256" y="262" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two notices. A has a dotted border with flowers in the corners, a small italic question at the top, a small photo, many lines of text and a tiny phone number in the corner. B has LOST DOG in large letters, a big photo, the dog’s name and three short facts, a large phone number, and tear-off strips at the bottom.", cap:"Notice A and notice B: the same facts, two different results."},
      "Notice A is pretty, but someone walking past sees a border, a question in small italic letters and a block of text. The photo is small and the phone number is tiny. Notice B is plainer, but in two seconds you know it is about a lost dog, what the dog looks like and whom to call. The tear-off strips let people take the number with them.",
      {key:"In design, “good” means good for its job and its people. Ask who will see it, where, for how long, and what they need to do."}
    ]},
    {h:"Find the decoration and the design", body:[
      {h:"Your turn 2"},
      "Look again at notices A and B in the part above. In your notes, write:",
      {ol:["Two things on notice A that are decoration only.","Three decisions on notice B that help it do its job. For each one, say how it helps.","One thing you would keep from notice A, and where you would put it on notice B."]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:[
        "**Decoration only on A:** the dotted border and the flowers in the corners. The italic question is partly decoration too: it sounds friendly, but it doesn’t say what the notice is about.",
        "**Decisions on B:** (a) “LOST DOG” is the biggest text, so the subject is clear at once. (b) The photo is large, so people can recognize the dog. (c) The phone number is large and repeated on tear-off strips, so people can act. Other good answers: the three short facts replace a long paragraph; the name helps people call the dog.",
        "**Something to keep from A:** a friendly line, such as “She is shy but friendly”, could go under the facts on B. Warmth can help, as long as it doesn’t push the facts aside."
      ]},
      "B didn’t win by being plain. It won because every choice helps someone find the dog."
    ]},
    {h:"A sign with one job", body:[
      "Now make a small design with one clear job. Use the Design Lab.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l1-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a sign with one job",
       prompt:"Make a sign for a shared garden gate. Its one job: people must close the gate behind them, because the garden has chickens. Make it readable from a few steps away.",
       text:"**A sign with one job.**\n\nA community garden keeps chickens. Visitors often leave the gate open, and the chickens escape. The garden’s volunteers ask you for a sign to hang on the gate.\n\n**Who will see it:** adults and children of all ages, some in a hurry, some who don’t read the local language well.\n\n**Its job:** everyone closes the gate behind them.\n\n**Must include:** a short request to close the gate, and the reason (the chickens).",
       rubric:["The request to close the gate is the biggest and clearest thing","The reason (chickens) is there, but smaller than the request","Someone could understand it in about three seconds","Any decoration doesn’t compete with the request","A simple picture or symbol helps people who read the language slowly"]},
      "**For the picture,** use the lab’s Symbol button. It adds simple icons that you can recolor and resize. If no symbol fits, type an emoji such as 🐔 in a text block, or build a simple picture from two or three shapes. Don’t spend long on it: a rough picture is enough.",
      "Check your sign at a small size: set the lab’s zoom to 50%, or hold your phone at arm’s length. Can you still read the request? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Top half: “PLEASE CLOSE THE GATE” in large, dark capital letters on a light background, on two lines.\nMiddle: a simple chicken symbol next to a closed gate (a symbol from the lab, an emoji, or a few basic shapes).\nBottom: “Our chickens escape when it’s open. Thank you!” in smaller text.\nNo border, or one thin border that doesn’t touch the words.", label:"Model answer to Your turn 3"},
      "The request comes first and is the largest. The picture repeats the message for people who read slowly or don’t know the language. The reason is there, because people follow a request more willingly when they know why. Yours may look very different and still work. Check it against the rubric, not against the model."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with decoration: borders, patterns, effects","Start with the job: what must people notice, understand and do?"],["Judging a design only by whether you like it","Judge it by whether its people can use it"],["Thinking design means “making it pretty”","Design includes choosing what to leave out, what comes first and what is biggest"],["Thinking you need to draw well to design","Most design is choosing and arranging; simple shapes are enough"],["Treating art and design as enemies","Use art and decoration when they help the job"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design","fine-art","decoration"]},
      "Read more: the free textbook *Graphic Design and Print Production Fundamentals* (BCcampus) explains design as communication with a purpose in [Chapter 2 “Design Process”, section 2.1](https://opentextbc.ca/graphicdesign/chapter/2-1-introduction/)."
    ]}
   ],
   try:[
    {id:"d1u1-l1-x1", after:3, type:"sort", q:"Sort each item by its main aim.", buckets:["Mainly art","Mainly decoration","Mainly design"], items:[
      {t:"A sculpture in a park that shows a mother and child", b:0, why:"It expresses an idea and invites people to feel something. No one has to use it."},
      {t:"A pattern of stars printed on wrapping paper", b:1, why:"It makes the paper pleasant. It has no message to understand."},
      {t:"The labels on the buttons of an elevator", b:2, why:"People must find their floor quickly. You judge the labels by whether they can."},
      {t:"A medicine label that shows the dose", b:2, why:"Its job is to help people take the right amount safely."},
      {t:"A carved wooden frame around a mirror", b:1, why:"It makes the mirror look nicer, but it carries no message."},
      {t:"A self-portrait painted in bright, angry colors", b:0, why:"It expresses the painter’s feelings. Each viewer may read it differently."}
    ]},
    {id:"d1u1-l1-x2", after:2, type:"mcq", q:"Which question best tells design apart from art?", options:[
      {t:"Was it made by hand or on a computer?", why:"Both art and design can be made either way."},
      {t:"What is it for, and for whom?", ok:true, why:"Design has a job for particular people. Art mainly expresses an idea or feeling."},
      {t:"Is it colorful?", why:"Color appears in art, decoration and design alike."},
      {t:"Did it cost a lot of money to make and print?", why:"Cost says nothing about whether something is art or design."}
    ]},
    {id:"d1u1-l1-x3", after:4, type:"mcq", q:"On the lantern festival poster, which part is the design work?", options:[
      {t:"The drawing of the lanterns, because it took the most skill to make", why:"The drawing is art. It sets the mood, but someone else decides how it is used."},
      {t:"The dotted border", why:"The border is decoration. It makes the poster feel festive."},
      {t:"Deciding that the event name is biggest and the date comes next", ok:true, why:"Choosing what comes first, what is largest and where things go is design."},
      {t:"The paper the poster is printed on", why:"Paper matters for printing, but it isn’t the part the lesson called design."}
    ]},
    {id:"d1u1-l1-x4", after:4, type:"mcq", q:"A wedding invitation has a beautiful pattern of leaves. The pattern runs behind the address and makes it hard to read. What should change?", options:[
      {t:"Nothing, because on an invitation the decoration matters more than any of the details", why:"Guests still need to find the place. Decoration must not stop the design doing its job."},
      {t:"Remove all decoration from the invitation", why:"That goes too far. The leaves can stay if they don’t cover the facts."},
      {t:"Move the pattern or calm it behind the address, so guests can read where to go", ok:true, why:"Keep the mood, but let the facts read clearly. The job comes first."},
      {t:"Make the leaves bigger so people look at the card for longer", why:"A bigger pattern would make the address even harder to read."}
    ]},
    {id:"d1u1-l1-x5", after:7, type:"mcq", q:"Look at notices A and B in the part “Judged by the job”. Why does notice B work better?", options:[
      {t:"It is plainer, and plain design is always better", why:"Plainness isn’t the reason. Notice B works because each choice helps people find the dog."},
      {t:"It uses more colors", why:"Notice B doesn’t use more colors than notice A."},
      {t:"Its subject, photo and phone number are large and quick to find", ok:true, why:"People passing by learn what it is about and whom to call in seconds."},
      {t:"It has more words than notice A, so people learn more about the dog", why:"It has fewer words. Short facts are faster to read."}
    ]},
    {id:"d1u1-l1-x6", after:7, type:"match", q:"Match each piece to the test that judges it best.", pairs:[
      ["A road sign showing a sharp bend","Can drivers understand it in a second?","It must work fast, at speed."],
      ["A painting in a gallery","What does it make viewers think and feel?","Art is judged by its effect and the artist’s vision."],
      ["A painted pattern on a teacup","Does it look good and suit the cup?","Decoration is judged by how it looks in its place."],
      ["A form for a library card","Can new members fill it in without help?","A form is design: its job is to be used."]
    ]},
    {id:"d1u1-l1-x7", after:7, type:"mcq", q:"Paulo says: “I can’t learn design. I can’t even draw a straight line.” What is the best answer, based on this lesson?", options:[
      {t:"He should take drawing classes for a year before he starts", why:"He doesn’t need to wait. Drawing is useful, but it isn’t the main design skill."},
      {t:"Most design is choosing and arranging for a job, and simple shapes are enough to plan", ok:true, why:"Design skills are looking, asking, trying and testing. Those can be learned step by step."},
      {t:"Design needs a special talent, and people either have it from birth or they never will", why:"The lesson says the opposite. Design is a set of skills that anyone can practice."},
      {t:"He should only design on a computer, where lines are straight", why:"Paper sketches are very useful, and they don’t need straight lines."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A design hunt", how:["Find and photograph three things near you: one that is mainly art, one that is mainly decoration and one that is mainly design.","For the design, write its job in one sentence: “It helps [who] to [do what].”","Decide whether it does its job well, and give one reason."]},
     {t:"One small fix", how:["Find a notice, sign or label at home, at work or in your building that doesn’t do its job well.","Write one change that would help it. You don’t need to make it yet."]},
     {t:"Reflect", how:["Which test did you use for each thing you photographed?","Did anything mix art, decoration and design? Which part did which job?"]}
   ], proof:"A starting flyer saved in the Design Lab, three photos with notes, and one idea for a small fix."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.1 “Introduction”", note:"Optional. Communication design as visual messages made for a client’s audience."}]
  },
  /* ===================== LESSON 2 · Visual communication and graphic design ===================== */
  {id:"d1u1-l2", title:"Visual communication and graphic design", minutes:55,
   hook:{q:"The term “graphic design” is often credited to an American book designer, W. A. Dwiggins. In which decade did he use it in print?", options:["The 1880s","The 1920s","The 1960s","The 1990s"], answer:1,
     reveal:"**The 1920s.** Dwiggins used it in a newspaper article in 1922. A few earlier uses have been found, and the term only came into wide use in the following decades. People made signs, posters, books and symbols for thousands of years before anyone called it graphic design. This lesson places graphic design inside a bigger field: visual communication."},
   goals:[
     "Explain what visual communication is, with everyday examples",
     "Say what graphic design is and how it fits inside visual communication",
     "Name the main kinds of design work and what each one makes",
     "Choose words, pictures or symbols, or a mix, for a message and an audience"
   ],
   learn:[
    {h:"Communication you can see", body:[
      {lead:"Visual communication is any message that people understand by seeing it."},
      "A traffic light, a map of a train line, a chart in the news, a photo on a menu, a warning symbol on a bottle, a “Sale” sign in a store window: all of these are visual communication. Some use words, some use pictures and symbols, and many use both.",
      "Graphic design is one part of this big field. It is the planned arranging of type (letters and words), images, color and space so that a message reaches particular people. A graphic designer may not take the photo or draw the picture. The designer decides how the pieces work together.",
      {fig:'<svg viewBox="0 0 340 270"><rect class="d-panel" x="6" y="6" width="328" height="258" rx="14" stroke-width="2"/><text x="170" y="30" text-anchor="middle" font-weight="bold">Visual communication</text><text class="s" x="170" y="47" text-anchor="middle">any message people understand by seeing</text><rect class="d-gold" x="70" y="104" width="200" height="66" rx="10" stroke-width="2.5"/><text x="170" y="128" text-anchor="middle" font-weight="bold">Graphic design</text><text class="s" x="170" y="145" text-anchor="middle">arranging type, images,</text><text class="s" x="170" y="160" text-anchor="middle">color and space for a job</text><rect class="d-lup" x="18" y="60" width="96" height="34" rx="8" stroke-width="1.5"/><text x="66" y="82" text-anchor="middle">Photography</text><rect class="d-lup" x="226" y="60" width="96" height="34" rx="8" stroke-width="1.5"/><text x="274" y="82" text-anchor="middle">Illustration</text><rect class="d-sage" x="18" y="182" width="96" height="34" rx="8" stroke-width="1.5"/><text x="66" y="204" text-anchor="middle">Signs, maps</text><rect class="d-sage" x="122" y="182" width="96" height="34" rx="8" stroke-width="1.5"/><text x="170" y="204" text-anchor="middle">Charts</text><rect class="d-sage" x="226" y="182" width="96" height="34" rx="8" stroke-width="1.5"/><text x="274" y="204" text-anchor="middle">Screens</text><rect class="d-rose" x="122" y="222" width="96" height="34" rx="8" stroke-width="1.5"/><text x="170" y="244" text-anchor="middle">Motion</text><path class="d-soft" d="M114 86 L130 104 M226 86 L210 104 M66 182 L100 170 M170 182 V170 M274 182 L240 170" stroke-width="1.5"/></svg>', alt:"A large box labeled Visual communication. In the middle, a highlighted box labeled Graphic design: arranging type, images, color and space for a job. Around it, smaller boxes for photography, illustration, signs and maps, charts, screens and motion, each joined to graphic design by a line.", cap:"Graphic design is one part of visual communication. It often brings the other parts together."},
      "Photographers, illustrators, mapmakers and video makers all communicate visually. A graphic designer often combines their work: a photo, a headline and a map on one poster, for example."
    ]},
    {h:"Names for the work", body:[
      "The American book designer W. A. Dwiggins is often credited with the term “graphic design”, which he used in a newspaper article in 1922. A few earlier uses have been found, but his use made it known. Before that, people spoke of printers, sign painters, poster artists and typographers. The work itself is very old: writing, signs, coins and printed pages all communicate visually.",
      "Today you will also see the term **communication design**. Many schools use it because the work now includes screens, apps and moving images as well as print. The free textbook used in this track, *Graphic Design and Print Production Fundamentals*, uses both terms.",
      {tip:"Don’t worry about the labels. In this track, “design” means visual communication design: making things people see, for a purpose."}
    ]},
    {h:"Kinds of design work", body:[
      "Design work is often grouped by what it makes. One person may do several kinds. This track has a unit for most of them.",
      {table:[["Kind of work","What it makes","In this track"],["Identity and branding","Logos, colors and styles that make a business or group recognizable","Unit 10"],["Layout and publications","Flyers, posters, menus, booklets, magazines","Units 7 and 11"],["[[information-design|Information design]]","Schedules, forms, instructions, charts, diagrams","Unit 9"],["[[wayfinding|Wayfinding]]","Signs and maps that help people find their way","Unit 9"],["Screens","Websites, app screens, slides","Units 12 and 13"],["Motion","Animated titles, short videos, moving graphics","Unit 13"]]}
    ]},
    {h:"Worked example: one tea house", body:[
      {ex:"Nadia and her brother open a small tea house. In the first month they need:\n\n• a name and a simple **logo** for the sign and the cups (identity)\n• a **menu** that customers read at the table (layout and information design)\n• a **sign** outside and a small arrow to the restrooms (wayfinding)\n• a **square post** for social media about the opening day (screens)\n• a short **video** of tea being poured, with the opening times (motion)\n\nOne business, five kinds of design work. Each piece has a different audience moment: a passer-by has two seconds, a customer at the table has two minutes.", label:"Worked example: one tea house, many designs"},
      "Charts and slides have their own lessons elsewhere on this site. See {{chart-types}} and {{slide-design}}."
    ]},
    {h:"Visual communication around you", body:[
      {h:"Your turn 1"},
      "Look around your home, your street, your workplace or your phone. Photograph or list **five** pieces of visual communication. For each one, write in your notes:",
      {ol:["What it is (for example, “the label on my rice cooker”).","Who it is for, and how long they look at it.","Which kind of design work it is, from the table above. Some fit two kinds.","Whether it uses words, pictures, symbols or a mix."]},
      "A model list is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Here is one learner’s list. Yours will be different.",
      {ex:"1. Rice cooker buttons. For me, every day, a few seconds. Information design. Words and small symbols.\n2. Bus stop sign. For travelers, a quick glance. Wayfinding. Words, a number and a bus symbol.\n3. Logo on a cereal box. For shoppers, a second in the store. Identity. Letters and a picture.\n4. A weather app screen. For anyone, about ten seconds. Screens and information design. Numbers, words and icons.\n5. Poster for a dance class at the gym. For gym members, a few seconds while walking past. Layout. Big words, a photo, small details.", label:"Model list"},
      "Notice the times. Most visual communication gets only seconds of attention. That is why designers think so much about what people see first."
    ]},
    {h:"Words, pictures and symbols", body:[
      "A message can be shown with words, with pictures and symbols, or with both. Each choice has strengths.",
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="6" y="10" width="100" height="120" rx="6" stroke-width="2"/><text x="56" y="64" text-anchor="middle" font-weight="bold">NO</text><text x="56" y="82" text-anchor="middle" font-weight="bold">SWIMMING</text><rect class="d-panel" x="120" y="10" width="100" height="120" rx="6" stroke-width="2"/><circle class="d-rose" cx="170" cy="70" r="40" stroke-width="5" fill="none"/><circle class="d-inkf" cx="160" cy="58" r="7"/><path class="d-ink" d="M146 74 Q160 64 182 70" stroke-width="3" fill="none"/><path class="d-lup" d="M136 88 q8 -8 16 0 t16 0 t16 0 t16 0" stroke-width="3" style="fill:none"/><path class="d-rose" d="M142 98 L198 42" stroke-width="5"/><rect class="d-panel" x="234" y="10" width="100" height="120" rx="6" stroke-width="2"/><circle class="d-rose" cx="284" cy="52" r="28" stroke-width="4" fill="none"/><circle class="d-inkf" cx="276" cy="44" r="5"/><path class="d-ink" d="M266 55 Q276 48 292 52" stroke-width="2.5" fill="none"/><path class="d-lup" d="M258 64 q6 -6 12 0 t12 0 t12 0 t12 0" stroke-width="2.5" style="fill:none"/><path class="d-rose" d="M264 72 L304 32" stroke-width="4"/><text x="284" y="102" text-anchor="middle" font-weight="bold">NO</text><text x="284" y="119" text-anchor="middle" font-weight="bold">SWIMMING</text><text x="56" y="152" text-anchor="middle" font-weight="bold">Words only</text><text x="170" y="152" text-anchor="middle" font-weight="bold">Symbol only</text><text x="284" y="152" text-anchor="middle" font-weight="bold">Both</text><text class="s" x="56" y="170" text-anchor="middle">exact, but needs</text><text class="s" x="56" y="184" text-anchor="middle">the language</text><text class="s" x="170" y="170" text-anchor="middle">fast, but must</text><text class="s" x="170" y="184" text-anchor="middle">be learned</text><text class="s" x="284" y="170" text-anchor="middle">fast and exact</text></svg>', alt:"Three signs. The first says NO SWIMMING in words. The second shows a swimmer in waves inside a red circle with a slash. The third shows the same symbol, smaller, with the words NO SWIMMING under it.", cap:"The same message three ways."},
      {list:[
        "**Words** can be exact: “No swimming after 6 p.m.” But readers must know the language and have time to read.",
        "**Pictures and symbols** are fast and can cross languages. But symbols are learned, not natural. A red circle with a slash means “not allowed” to people who have learned it. The same gesture or icon can mean different things in different places.",
        "**Both together** are often best when the message matters, or when readers speak many languages. International standards for safety signs, such as ISO 7010, exist so that the same symbols are used in many countries."
      ]},
      {key:"Choose words, pictures or both by asking: who will see this, how fast, and in which languages?"}
    ]},
    {h:"Same message, three ways", body:[
      {h:"Your turn 2"},
      "A hostel wants a sign above a faucet that says the water is safe to drink. Many guests don’t read the local language. On paper, draw three small boxes. In the first, write the message in words only. In the second, draw a simple picture or symbol only (a faucet, a glass, a drop, a check mark: anything simple). In the third, combine the two.",
      "Then write two sentences in your notes: which version would work best for these guests, and why? What could go wrong with the symbol-only version?",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Words only: “Drinking water. Safe to drink.”\nSymbol only: a faucet with a drop falling into a glass, and a check mark.\nBoth: the symbol on top, “Drinking water” under it, and the same words in one or two other common languages.\n\nBest for these guests: both. The symbol works fast for everyone, and the words remove doubt.\nWhat could go wrong: a guest might read a faucet-and-glass symbol as “wash your glass here”, or think the check mark means “the faucet works”.", label:"Model answer to Your turn 2"},
      "Your drawings don’t need to be good. They only need to show the idea. If you used a cross or a red circle, think again: in many places those mean “no”, which is the opposite of the message."
    ]},
    {h:"A square post", body:[
      "Now combine words and a simple shape in the Design Lab.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l2-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 3: new library hours",
       prompt:"Make a square social media post for a public library’s new opening hours. Use words and one simple shape or symbol. People will see it for about two seconds while scrolling.",
       text:"**New library hours.**\n\nThe Eastside Public Library is changing its hours from March 1.\n\n**New hours:** Monday to Friday 9 a.m. to 8 p.m. Saturday 10 a.m. to 4 p.m. Closed on Sunday.\n\n**Who will see it:** people of all ages who follow the library online, scrolling fast on a phone.\n\n**Must include:** the library’s name, “New hours from March 1”, and the hours.\n\nThe post in the lab starts with sample words and a picture for another event. Replace the words with these, and change or remove the picture.",
       rubric:["“New hours” is the first thing people see","The hours are grouped together and easy to scan","The library’s name is there, but it doesn’t compete with the message","One simple shape or symbol supports the message","The text is still readable when the post is small on a phone screen"]},
      "For the symbol, use the lab’s Symbol button and choose a simple icon, such as a clock. You can recolor it and resize it. An emoji such as ⏰ in a text block works too. If the lab warns that some text is hard to read, make that text darker.",
      "Look at your post at the size of a phone feed: use the lab’s zoom control to make the post about as wide as your thumb is long. What do you see first? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="80" y="10" width="180" height="180" rx="4" stroke-width="2"/><circle class="d-gold" cx="122" cy="48" r="20" stroke-width="2.5"/><path class="d-ink" d="M122 36 V48 L131 54" stroke-width="2.5"/><text transform="translate(186 46) scale(1.4)" text-anchor="middle" font-weight="bold">New</text><text transform="translate(186 66) scale(1.4)" text-anchor="middle" font-weight="bold">hours</text><text x="170" y="94" text-anchor="middle">from March 1</text><path class="d-soft" d="M98 106 H242" stroke-width="1"/><text class="s" x="98" y="126">Mon–Fri</text><text x="242" y="126" text-anchor="end">9 a.m.–8 p.m.</text><text class="s" x="98" y="146">Sat</text><text x="242" y="146" text-anchor="end">10 a.m.–4 p.m.</text><text class="s" x="98" y="166">Sun</text><text x="242" y="166" text-anchor="end">Closed</text><text class="s" x="170" y="184" text-anchor="middle">Eastside Public Library</text><text class="s" x="170" y="214" text-anchor="middle">Model: a clock symbol, the message,</text><text class="s" x="170" y="230" text-anchor="middle">then the hours in a neat list.</text></svg>', alt:"A square post. At the top left, a simple clock symbol. Beside it, New hours in large bold letters, then from March 1. Below a thin line, the days and hours in a two-column list. At the bottom, the library’s name in small text.", cap:"A model answer to Your turn 3."},
      "The clock symbol and “New hours” work together: even before reading, people sense “time has changed”. The hours are in a short list, with days on the left and times on the right, so they are easy to scan. The library’s name is small, because followers already know whose post it is. Your version may look very different. Check it against the rubric."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking graphic design is only about logos","It includes signs, forms, menus, screens, charts and much more"],["Assuming a symbol means the same thing everywhere","Test symbols with your audience; add words when the message matters"],["Using a picture that repeats nothing in the message","Choose a picture or symbol that supports the main message"],["Treating every piece as if people will read it closely","Ask how long people will look, and design for that moment"]]}
    ]},
    {h:"Key words", body:[
      {terms:["visual-communication","graphic-design","information-design","wayfinding"]},
      "Read more: *Graphic Design and Print Production Fundamentals* introduces communication design and its process in [Chapter 2, section 2.1](https://opentextbc.ca/graphicdesign/chapter/2-1-introduction/)."
    ]}
   ],
   try:[
    {id:"d1u1-l2-x1", after:0, type:"mcq", q:"Which of these is visual communication but **not** mainly graphic design?", options:[
      {t:"A photo of a mountain, taken on a walk and kept on a phone", ok:true, why:"It communicates by sight, but no one arranged type, images and space for a job."},
      {t:"A poster for a concert, with a photo, a headline and the date", why:"Someone arranged the photo and type for a purpose. That is graphic design."},
      {t:"A printed menu with sections and prices", why:"A menu is planned layout and information design."},
      {t:"A label on a jar that shows the name, weight and ingredients", why:"Labels are designed so that shoppers find facts quickly."}
    ]},
    {id:"d1u1-l2-x2", after:1, type:"mcq", q:"What does the lesson say about the term “graphic design”?", options:[
      {t:"It was invented when the first computers appeared", why:"Dwiggins is credited with using it in 1922, long before personal computers."},
      {t:"It is often credited to W. A. Dwiggins in 1922, and became common later", ok:true, why:"That matches the lesson. The work itself is much older than the name."},
      {t:"It is the only correct name; “communication design” is wrong", why:"Both terms are used. Many schools prefer communication design today."},
      {t:"It means drawing pictures by hand, so it is the same thing as illustration", why:"Graphic design is about arranging type, images, color and space for a job. Illustration is one possible part."}
    ]},
    {id:"d1u1-l2-x3", after:2, type:"match", q:"Match each piece to the kind of design work.", pairs:[
      ["Arrows and signs in a hospital","Wayfinding","They help people find their way."],
      ["A train schedule","Information design","It organizes facts so people can find what they need."],
      ["The logo and colors of a small bakery","Identity and branding","They make the bakery recognizable."],
      ["A four-page newsletter","Layout and publications","It arranges text and images across pages."],
      ["A 10-second animated title for a video","Motion","It moves on screen."]
    ]},
    {id:"d1u1-l2-x4", after:3, type:"mcq", q:"In the tea house example, why do the menu and the outside sign need different designs?", options:[
      {t:"Because each piece must use a different logo", why:"They should share the same identity. The difference is how long people look."},
      {t:"Because a passer-by has seconds, while a customer at a table has minutes", ok:true, why:"The audience moment decides how much text and detail each piece can carry."},
      {t:"Because signs are art and menus are decoration", why:"Both are design. They do different jobs."},
      {t:"Because menus are always printed in color, while signs outside never can be", why:"There is no such rule. The difference is about the reader’s time and need."}
    ]},
    {id:"d1u1-l2-x5", after:6, type:"mcq", q:"A sign at an airport shows only a symbol of a suitcase with a question mark. Some travelers don’t understand it. What is the best fix?", options:[
      {t:"Remove the symbol and replace it with a long paragraph of text that explains the service", why:"A long paragraph is slow, and some travelers may not read that language."},
      {t:"Add short words, such as “Lost luggage”, in the main languages travelers use", ok:true, why:"Symbols are learned. Adding words removes doubt and keeps the speed of the symbol."},
      {t:"Make the symbol bigger and more colorful", why:"A bigger symbol is easier to see, but it doesn’t become easier to understand."},
      {t:"Keep it: anyone who doesn’t understand a symbol should ask staff", why:"Good design reduces the need to ask, especially for tired travelers."}
    ]},
    {id:"d1u1-l2-x6", after:6, type:"sort", q:"Which is usually the stronger choice for each situation?", buckets:["Words are enough","A symbol plus words"], items:[
      {t:"A safety warning on a machine used by workers who speak several languages", b:1, why:"Safety matters and readers vary. A standard symbol plus words is safest."},
      {t:"The opening paragraph of a short story", b:0, why:"It is meant to be read closely, in one language."},
      {t:"A sign for the restrooms in a busy train station", b:1, why:"Travelers need it fast, in many languages."},
      {t:"An email to a colleague about a meeting time", b:0, why:"The reader knows the language and has time to read."},
      {t:"A label for the emergency exit", b:1, why:"It must work in a hurry, for everyone."},
      {t:"A thank-you note to a friend", b:0, why:"It is personal and read slowly. Words do the job."}
    ]},
    {id:"d1u1-l2-x7", after:6, type:"mcq", q:"Why is a symbol never fully “universal”?", options:[
      {t:"Because people learn what symbols mean, and that learning differs between places", ok:true, why:"A red circle with a slash or a hand gesture has meaning only for people who learned it."},
      {t:"Because symbols can only be printed in one color", why:"Color is not the reason. Meaning is learned."},
      {t:"Because international standards ban the use of symbols on public signs in most countries", why:"The opposite: standards such as ISO 7010 define symbols for safety signs."},
      {t:"Because symbols are always too small to read", why:"Size is a design choice. It doesn’t change what a symbol means."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find a symbol that confuses", how:["Look for a sign, button or label with a symbol you didn’t understand at first: on a machine, an app, a remote control or a public sign.","Photograph it. Write what you first thought it meant and what it really means.","Suggest a short word or two that would remove the doubt."]},
     {t:"Notice the audience moment", how:["Choose two designs you see often: one you glance at and one you read slowly.","Write how long you look at each one, and how that changes how much text it has."]},
     {t:"Reflect", how:["Which kinds of design work did you find most often around you?","Which kind would you most like to make yourself?"]}
   ], proof:"A list of five pieces of visual communication, three versions of a drinking-water sign, a square post in the Design Lab, and one confusing symbol with your fix."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.1 “Introduction”", note:"Optional. What communication design is, and how research, concepts and critique shape it."}],
   sources:[{t:"University of Cincinnati Libraries: W. A. Dwiggins", url:"https://libapps.libraries.uc.edu/exhibits/williammorris/influence-in-private-press/w-a-dwiggins/"}]
  },
  /* ===================== LESSON 3 · Purpose, audience, message ===================== */
  {id:"d1u1-l3", title:"Purpose, audience and message", minutes:60,
   hook:{q:"You are asked to make a flyer for a neighborhood clean-up day. Which question should you answer first?", options:["Which colors do I like best?","Which font is popular this year?","Who should come, and what should they do after seeing the flyer?","How large can my printer print?"], answer:2,
     reveal:"**Who should come, and what should they do?** Colors, fonts and printers all matter later. But you can’t choose them well until you know the purpose (what should change), the audience (who) and the message (what they must understand). Designers answer these three questions before they draw anything."},
   goals:[
     "Write the purpose of a design in one sentence: who will know, feel or do what",
     "Describe an audience by who they are, where they see the design and how long they look",
     "Choose one main message and list the facts the audience needs",
     "Spot what is missing from a design that skipped these questions"
   ],
   learn:[
    {h:"Three questions before you start", body:[
      {lead:"Every design job starts with three questions: why, for whom, and what to say."},
      {fig:'<svg viewBox="0 0 340 250"><path class="d-soft" d="M170 40 L60 200 L280 200 Z" stroke-width="2" fill="none"/><circle class="d-rose" cx="170" cy="40" r="32" stroke-width="2"/><text x="170" y="38" text-anchor="middle" font-weight="bold">Purpose</text><text class="s" x="170" y="54" text-anchor="middle">why?</text><circle class="d-lup" cx="60" cy="196" r="38" stroke-width="2"/><text x="60" y="194" text-anchor="middle" font-weight="bold">Audience</text><text class="s" x="60" y="210" text-anchor="middle">for whom?</text><circle class="d-sage" cx="280" cy="196" r="38" stroke-width="2"/><text x="280" y="194" text-anchor="middle" font-weight="bold">Message</text><text class="s" x="280" y="210" text-anchor="middle">what to say?</text><rect class="d-gold" x="132" y="112" width="76" height="62" rx="4" stroke-width="2"/><text x="170" y="140" text-anchor="middle" font-weight="bold">Your</text><text x="170" y="158" text-anchor="middle" font-weight="bold">design</text></svg>', alt:"A triangle with three circles at the corners: Purpose (why?), Audience (for whom?) and Message (what to say?). The design is in the middle.", cap:"Purpose, audience and message shape every choice in the middle."},
      "The three answers depend on each other. A message that suits teenagers may not suit their grandparents. A purpose such as “get people to sign up” needs a different message from “tell people the road is closed”. Write all three before you open any app."
    ]},
    {h:"Purpose: what should change?", body:[
      "The purpose is what should change for people after they see your design. Use one sentence:",
      {key:"After seeing this, [these people] will [know / feel / do] [one thing]."},
      "Common purposes are to **inform** (people know something), to **persuade** (people agree or choose something), to **invite or ask for action** (people come, sign up, call, buy), to **instruct** (people do something correctly), and to **identify** (people recognize who or what this is). Many designs do two at once, but one is usually the main purpose.",
      {table:[["Too vague","Clear purpose"],["“A poster about recycling”","“After seeing this, residents will put glass in the green bin, not the blue one.”"],["“Something for the café”","“After seeing this, people walking past will come in for the lunch special.”"],["“A sign for the meeting room”","“After seeing this, visitors will find room 4 without asking.”"]]},
      "The clear purpose names the people and the result. It also tells you what to leave out. A recycling poster with that purpose doesn’t need the history of glass.",
      "If you have studied speaking on this site, this is the same idea as the purpose of a talk: see {{purpose-and-audience}}."
    ]},
    {h:"Audience: who, where and how long", body:[
      "The [[intended-audience|intended audience]] is the group of people a design is made for. “Everyone” is not an audience. Even a sign for a whole city is for people in a particular moment: walking, driving, waiting, in a hurry.",
      {list:[
        "**Who are they?** Age range, languages, what they already know, what they care about.",
        "**Where will they see it?** On a wall, on a phone, on a table, from a car, in bright sun, in a dark corridor.",
        "**How long will they look?** Two seconds while scrolling? Two minutes at a table?",
        "**What might make it hard?** Small screens, distance, poor light, tired eyes, reading in a second language."
      ]},
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-lup" x="8" y="10" width="100" height="120" rx="6" stroke-width="2"/><rect class="d-panel" x="30" y="24" width="56" height="74" stroke-width="1.5"/><path class="d-ink" d="M58 104 V124 M46 124 H70" stroke-width="2"/><rect class="d-sage" x="120" y="10" width="100" height="120" rx="6" stroke-width="2"/><rect class="d-panel" x="146" y="30" width="48" height="66" stroke-width="1.5"/><path class="d-soft" d="M154 44 H186 M154 54 H186 M154 64 H186 M154 74 H180" stroke-width="2"/><rect class="d-gold" x="232" y="10" width="100" height="120" rx="6" stroke-width="2"/><rect class="d-panel" x="262" y="22" width="40" height="76" rx="6" stroke-width="2"/><path class="d-soft" d="M268 34 H296 M268 46 H296 M268 58 H296 M268 70 H296 M268 82 H290" stroke-width="2"/><text x="58" y="150" text-anchor="middle" font-weight="bold">Bus stop</text><text class="s" x="58" y="168" text-anchor="middle">a few seconds,</text><text class="s" x="58" y="183" text-anchor="middle">a few steps away</text><text x="170" y="150" text-anchor="middle" font-weight="bold">Menu</text><text class="s" x="170" y="168" text-anchor="middle">minutes, in</text><text class="s" x="170" y="183" text-anchor="middle">the hand</text><text x="282" y="150" text-anchor="middle" font-weight="bold">Phone feed</text><text class="s" x="282" y="168" text-anchor="middle">a second or two,</text><text class="s" x="282" y="183" text-anchor="middle">small screen</text></svg>', alt:"Three viewing moments. A poster at a bus stop, seen for a few seconds from a few steps away. A menu, read for minutes in the hand. A post in a phone feed, seen for a second or two on a small screen.", cap:"The same audience can meet a design in very different moments."},
      {warn:"Facts about an audience are questions, not answers. “Older people” doesn’t mean “they don’t use phones”. It might mean “check that the text is large enough”. Ask, watch and test with real people instead of guessing."}
    ]},
    {h:"Message: one main message, then the facts", body:[
      "The message is what the audience must understand. Write it in two parts.",
      {ol:[
        "**One main message.** A short sentence or phrase that people should get even if they read nothing else: “Free bike repair this Saturday.” This is your [[key-message|main message]].",
        "**The facts people need to act.** Usually: what, when, where, cost, who it is for, and how to take part. Plus a clear [[call-to-action|call to action]]: the one thing to do next (“Bring your bike”, “Sign up at…”, “Call…”)."
      ]},
      "Anything else is extra. Extra can be good: a friendly line or a picture can make people care. But extra must never push the main message or the facts out of sight."
    ]},
    {h:"Worked example: a choir concert", body:[
      {ex:"Rosa sings in a community choir. The choir asks her to make a flyer for its winter concert.\n\n**Purpose:** After seeing this, people who live near the church hall will come to the concert on December 12.\n**Audience:** neighbors of all ages, including families and older people; many walk past the hall’s bulletin board and the local store. They glance for a few seconds. Some read English as a second language.\n**Main message:** “Free winter concert, December 12.”\n**Facts:** Saturday, December 12, 6 p.m.; St. Mark’s Church Hall, Hill Street; free, donations welcome; about one hour; children welcome; step-free entrance.\n**Call to action:** “Just come. No tickets needed.”\n**Extra:** one line about the songs (“songs from six countries”); a simple drawing of a music note.", label:"Worked example: Rosa’s plan"},
      "Rosa hasn’t chosen a single color yet, but she already knows a lot about the design. “Free winter concert” must be the biggest text. The date must be easy to find. “No tickets needed” answers a question that might stop people coming. And the step-free entrance matters to some of her audience, so it goes on the flyer."
    ]},
    {h:"Write the three answers", body:[
      {h:"Your turn 1"},
      "For each situation, write the purpose (one sentence), the audience (two or three short notes) and the main message in your notes.",
      {ex:"a) The kitchen at an office keeps filling with lost lunch boxes. On Friday at 5 p.m., anything left in the fridge will be thrown away.\nb) An apartment building has a new rule: food waste goes in a brown bin in the yard. The residents speak at least five languages.\nc) A pharmacy offers free blood pressure checks every Tuesday morning. No appointment is needed.", label:"Your turn 1: three situations"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Your wording will differ. Check that each purpose names the people and one result.",
      {ol:[
        "**a)** Purpose: after seeing this, staff will take their lunch boxes home before Friday at 5 p.m. Audience: coworkers, at the fridge, a few seconds, often in a hurry. Main message: “Fridge clear-out: Friday 5 p.m.”",
        "**b)** Purpose: after seeing this, residents will put food waste in the brown bin. Audience: all residents, many languages, see it by the bins, a few seconds. Main message: a picture of food waste going into a brown bin, with “Food waste → brown bin” in several languages.",
        "**c)** Purpose: after seeing this, customers will come for a free check on a Tuesday morning. Audience: pharmacy customers, many older adults, waiting at the counter for a minute or two. Main message: “Free blood pressure check, every Tuesday morning.”"
      ]},
      "In (b), a picture does much of the work because of the many languages. In (c), people wait at the counter, so a few more details can fit: the time, and “no appointment needed”."
    ]},
    {h:"What is missing?", body:[
      {h:"Your turn 2"},
      "Here is all the text from a real-looking flyer. Read it as a stranger would. In your notes, list every question a stranger would still have. Then write the main message it should have.",
      {ex:"FUN DAY!!!\nCome along and join us for lots of fun!\nGames, food, music and more!\nBring your friends and family!\nSee you there!", label:"Your turn 2: the flyer text"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.** A stranger would ask:",
      {list:["What is it? A school fair, a festival, a fundraiser?","Who is organizing it?","When: which day and time?","Where?","Does it cost anything?","Who is it for: children, adults, everyone?","Do I need to sign up or bring anything?"]},
      "The flyer has energy but no facts. Its only message is “fun”, and every event says that. A better main message names the event and the date: “Maple Street Summer Fair, Saturday, July 6.” Then the facts: time, place, cost, who it is for. “Games, food and music” can stay as a short line under the facts, because it helps people picture the day."
    ]},
    {h:"Plan, then arrange", body:[
      "Now plan and arrange a notice in the Design Lab. Write your purpose, audience and main message in your notes first.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l3-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: free bike repair afternoon",
       prompt:"Write the purpose, audience and main message first. Then arrange a notice for a free bike repair afternoon, so that a passer-by gets the main message first and finds the facts easily.",
       text:"**Free bike repair afternoon.**\n\nVolunteers at the Northside Community Center fix bikes for free.\n\n**When:** Sunday, May 18, 1 p.m. to 4 p.m.\n**Where:** the parking lot of the Northside Community Center, 22 Elm Road.\n**Cost:** free. Donations of old bike parts are welcome.\n**Who for:** anyone with a bike that needs a small repair: flat tires, brakes, chains.\n**What to do:** bring your bike. No need to sign up.\n\nThe notice will hang on bulletin boards in stores and at the library. People glance at it while walking past.",
       rubric:["The main message (free bike repair) is the first thing people see","Date, time and place are grouped and easy to find","The call to action (bring your bike, no sign-up) is clear","Nothing extra competes with the main message","I wrote the purpose, audience and main message before I started"]},
      "Look at your notice from a step back, or set the lab’s zoom to 50% so it is small. What do you notice first? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Purpose: after seeing this, people with broken bikes will bring them on May 18.\nAudience: neighbors of all ages who walk past bulletin boards; a few seconds; some read slowly.\nMain message: “Free bike repair.”\n\nLayout from top to bottom:\n1. “FREE BIKE REPAIR” very large, on two lines.\n2. A simple bike shape made from two circles and a few lines.\n3. “Sunday, May 18 · 1–4 p.m.” in bold, then “Northside Community Center, 22 Elm Road”.\n4. “Flat tires, brakes, chains: our volunteers fix them for free.”\n5. At the bottom, in a colored band: “Just bring your bike. No sign-up needed.”", label:"Model answer to Your turn 3"},
      "The order matches what a passer-by needs: what is it, when and where, what is fixed, what to do. The donation request could go in small text at the very bottom, or be left out. It is a secondary purpose, so it must not compete."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing colors and fonts before knowing the purpose","Write purpose, audience and main message first"],["“My audience is everyone”","Name the people and the moment they see it"],["Every fact the same size","One main message, then the facts, then any extras"],["No call to action","Say the one thing people should do next"],["Guessing what an audience needs from age or culture","Ask, watch and test with real people"]]}
    ]},
    {h:"Key words", body:[
      {terms:["intended-audience","key-message","call-to-action"]},
      "The main message and the call to action are explained in the slides unit too, because slides need them in the same way.",
      "Read more: *Graphic Design and Print Production Fundamentals* explains how research clarifies the audience, the message and the action you want in [Chapter 2, section 2.1](https://opentextbc.ca/graphicdesign/chapter/2-1-introduction/)."
    ]}
   ],
   try:[
    {id:"d1u1-l3-x1", after:1, type:"mcq", q:"Which is the clearest purpose for a design?", options:[
      {t:"“A poster about healthy eating for the school”", why:"It names a topic, not who will change or how."},
      {t:"“After seeing this, students will choose water instead of soda at lunch.”", ok:true, why:"It names the people and one result you can check."},
      {t:"“To make the school look nicer with some colorful posters about food and health”", why:"That is decoration. It doesn’t say what should change."},
      {t:"“Healthy eating”", why:"That is only a topic."}
    ]},
    {id:"d1u1-l3-x2", after:1, type:"match", q:"Match each design to its main purpose.", pairs:[
      ["A label that shows how to open a child-safe bottle","To instruct","People must do something correctly."],
      ["A notice that the swimming pool is closed on Monday","To inform","People need to know a fact."],
      ["A poster asking people to sign a petition for a new crossing","To persuade","It wants people to agree and act."],
      ["The name and logo on the front of a store","To identify","It helps people recognize the store."]
    ]},
    {id:"d1u1-l3-x3", after:2, type:"mcq", q:"Kenji designs a poster for a community health day. His audience is mostly older adults. What is the best way to use that fact?", options:[
      {t:"Leave out the website, because older adults don’t use the internet", why:"That is a stereotype. Many older adults use the internet every day."},
      {t:"Treat it as a question to test, such as “Is the text large enough?”", ok:true, why:"Facts about an audience should lead to questions and testing, not fixed guesses."},
      {t:"Ignore it, because good design is exactly the same for every audience everywhere", why:"Knowing the audience helps you check size, words and where the poster goes."},
      {t:"Use only big pictures and no words at all", why:"Words are still needed for the date, place and time."}
    ]},
    {id:"d1u1-l3-x4", after:2, type:"sort", q:"Which questions describe the audience, and which describe the message?", buckets:["Audience","Message"], items:[
      {t:"How long will people look at it?", b:0, why:"That is about the people and their moment."},
      {t:"What is the one thing they must understand?", b:1, why:"That is the main message."},
      {t:"Which languages do they read?", b:0, why:"This is a fact about the people, so it describes the audience."},
      {t:"What should they do next?", b:1, why:"The call to action is part of the message."},
      {t:"Where will they see it: on a wall or on a phone?", b:0, why:"That is the audience’s situation."},
      {t:"Which facts do they need: date, place, cost?", b:1, why:"The facts are part of what you say."}
    ]},
    {id:"d1u1-l3-x5", after:3, type:"mcq", q:"A flyer says: “Join our running club! Every Wednesday at 7 p.m. at Lakeside Park. Free. All levels.” What is missing?", options:[
      {t:"A main message that says what the flyer is about", why:"“Join our running club” is a main message."},
      {t:"The day, the time and the place of the meetings", why:"Both are given: Wednesday at 7 p.m., Lakeside Park."},
      {t:"The cost", why:"“Free” gives the cost."},
      {t:"How to take part: turn up, or sign up first?", ok:true, why:"People may not know whether to turn up or register first. That is the call to action."}
    ]},
    {id:"d1u1-l3-x6", after:4, type:"mcq", q:"Why did Rosa put “step-free entrance” on her concert flyer?", options:[
      {t:"Some of her audience need to know about access before they come", ok:true, why:"It answers a real question for part of her audience."},
      {t:"Because every flyer must list every fact about the building it is in", why:"A flyer can’t list everything. Rosa chose this fact for her audience."},
      {t:"To fill empty space on the flyer", why:"Facts aren’t filler. She included it because it matters to some people."},
      {t:"Because it is the main message", why:"The main message is the free concert and its date."}
    ]},
    {id:"d1u1-l3-x7", after:8, type:"order", q:"Put the parts of a flyer in order, from most important (biggest) to least important (smallest).", items:[
      {t:"The main message: “Free bike repair”", why:"People must get this even if they read nothing else."},
      {t:"When and where: “Sunday, May 18, 1–4 p.m., Northside Community Center”", why:"The facts people need to come."},
      {t:"What to do: “Bring your bike. No sign-up needed.”", why:"The call to action follows the facts."},
      {t:"Extras: “Donations of old bike parts welcome”", why:"This is a secondary request, so it is smallest and must not compete with the main message."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Plan a real notice", how:["Think of a notice, message or post you need to make soon: for work, a club, your building or a family event.","Write the purpose in one sentence, the audience in three notes, the main message and the facts.","You don’t need to design it yet. Keep the plan for later lessons."]},
     {t:"Test a design you see", how:["Find a flyer or poster near you. Read it for three seconds only, then look away.","Write what you remember. Was it the main message? Which facts were missing?"]},
     {t:"Reflect", how:["Could you say the purpose in one sentence?","Did your audience notes describe a moment as well as a group of people?"]}
   ], proof:"Three purpose–audience–message plans, a list of what was missing from the “Fun day” flyer, and a bike repair notice saved in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.1 “Introduction”", note:"Optional. How research and clear goals shape the message for an audience."}]
  },
  /* ===================== LESSON 4 · The brief ===================== */
  {id:"d1u1-l4", title:"The brief", minutes:70,
   hook:{q:"A neighbor asks you: “Can you make me a poster? Something eye-catching.” What is the most useful thing to do next?", options:["Start designing right away, so you can show them something quickly","Ask a few questions and write the answers down as a short brief","Find a popular template online and fill it in","Ask which colors they like"], answer:1,
     reveal:"**Ask questions and write a short brief.** “Eye-catching” doesn’t say who should look, where, or what they should do next. A few questions now save hours of redesign later. The written answers become a brief: a short agreement about what the design must do. Designers and their clients both rely on it."},
   goals:[
     "Say what a design brief is and why it saves time",
     "Name the main parts of a brief: purpose, audience, message, content, deliverables, constraints and success",
     "Turn a vague request into a short brief by asking good questions",
     "Use the limits in a brief to guide design choices"
   ],
   learn:[
    {h:"What a brief is", body:[
      {lead:"A design brief is a short written description of a design job: what it must do, for whom, and within which limits."},
      "Sometimes a client writes the brief. Sometimes a team writes it together. For small jobs, such as a flyer for a friend, you often write it yourself after a short chat. In every case, the brief does two things:",
      {list:[
        "**It guides your choices.** When you wonder “Should this be bigger?” or “Does this photo belong?”, you check the brief.",
        "**It prevents arguments later.** If the client says “I wanted it for Instagram, not for printing”, the brief shows what you both agreed."
      ]},
      "A brief can be half a page. Long is not better. Clear is better."
    ]},
    {h:"The parts of a brief", body:[
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="40" y="6" width="260" height="288" rx="8" stroke-width="2"/><text x="170" y="30" text-anchor="middle" font-weight="bold">DESIGN BRIEF</text><path class="d-soft" d="M56 40 H284" stroke-width="1.5"/><rect class="d-rose" x="56" y="50" width="12" height="12" rx="2"/><text x="78" y="61">Background</text><rect class="d-rose" x="56" y="76" width="12" height="12" rx="2"/><text x="78" y="87">Purpose</text><rect class="d-lup" x="56" y="102" width="12" height="12" rx="2"/><text x="78" y="113">Audience</text><rect class="d-lup" x="56" y="128" width="12" height="12" rx="2"/><text x="78" y="139">Message and content</text><rect class="d-gold" x="56" y="154" width="12" height="12" rx="2"/><text x="78" y="165">Deliverables</text><rect class="d-gold" x="56" y="180" width="12" height="12" rx="2"/><text x="78" y="191">Constraints</text><rect class="d-sage" x="56" y="206" width="12" height="12" rx="2"/><text x="78" y="217">Success</text><rect class="d-sage" x="56" y="232" width="12" height="12" rx="2"/><text x="78" y="243">Approval and contact</text><text class="s" x="170" y="274" text-anchor="middle">Half a page is often enough.</text></svg>', alt:"A card titled DESIGN BRIEF listing eight parts: background, purpose, audience, message and content, deliverables, constraints, success, and approval and contact.", cap:"The eight parts of a short brief."},
      {table:[["Part","Question it answers"],["Background","Who is this for, and what is happening?"],["Purpose","What should change after people see it?"],["Audience","Who will see it, where and for how long?"],["Message and content","What is the main message? Which facts, logos or images must appear?"],["[[deliverable|Deliverables]]","What exactly do you hand over? Format, size, file type, how many."],["[[design-constraint|Constraints]]","What are the limits? Deadline, budget, printing, colors, languages, accessibility."],["Success","How will we know it worked?"],["Approval and contact","Who decides, and how do we reach them?"]]}
    ]},
    {h:"Worked example: a seed swap", body:[
      {ex:"**Background:** Hillside Community Garden holds a free seed swap every spring. Last year only 15 people came.\n**Purpose:** After seeing this, local gardeners will come to the seed swap and bring seeds to share.\n**Audience:** people who garden at home or on balconies, all ages; they see it on the library bulletin board and in a neighborhood group online.\n**Main message:** “Free seed swap, Saturday, April 5.”\n**Must include:** 10 a.m. to 1 p.m.; Hillside Community Garden, Oak Lane; free; bring seeds in labeled envelopes, or come without and take some; the garden’s logo.\n**Deliverables:** one A5 flyer (148 × 210 mm) as a PDF for printing, and one square PNG image for the online group.\n**Constraints:** printed on the library’s black-and-white printer; ready by March 20; the garden has no budget.\n**Success:** more than 30 people come.\n**Approval:** Malia, the garden coordinator, by message.", label:"Worked example: a brief for a seed swap flyer"},
      "Look at what this brief tells the designer before any sketching. The flyer must work **in black and white**, so color can’t carry important information. It must fit **A5**, which is small, so the text must be short. And “come without and take some” matters: it removes a reason not to come."
    ]},
    {h:"Questions that make a brief", body:[
      "Many requests arrive as one vague sentence: “Make it pop.” “Something modern.” “Just a simple flyer.” Don’t guess. Ask short, friendly questions, and write down the answers.",
      {list:[
        "“What should people do after they see it?” (purpose)",
        "“Who do you most want to reach? Where will they see it?” (audience)",
        "“If people remember only one thing, what should it be?” (main message)",
        "“What must be on it? Dates, prices, a logo, a website?” (content)",
        "“Will it be printed, posted online, or both? What size?” (deliverables)",
        "“When do you need it? Are there colors, budget or printing limits?” (constraints)",
        "“Who decides if it’s finished?” (approval)"
      ]},
      {tip:"When someone says “make it pop” or “eye-catching”, ask: “Pop for whom? Where will they see it, and what should they do next?” The answer usually tells you what to make big."}
    ]},
    {h:"From a message to a brief", body:[
      {h:"Your turn 1"},
      "Your friend Ines sends you this message. Write a brief from it in your notes, using the eight parts. Where information is missing, write “ASK:” and the question you would send her. Then choose the three most important questions.",
      {ex:"“Hi! Can you make something for my bakery’s 5th birthday? Maybe for Instagram and the window. Free cupcake for the first 50 people. It’s on Saturday the 14th. Not too pink please 😊”", label:"Your turn 1: Ines’s message"},
      "A model brief is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"**Background:** Ines’s bakery turns five.\n**Purpose:** After seeing this, customers and neighbors will come to the bakery on Saturday the 14th.\n**Audience:** followers on social media, and people walking past the window. ASK: Who are most of your customers?\n**Main message:** “Our 5th birthday: free cupcake, Saturday 14th.”\n**Must include:** date; free cupcake for the first 50 people; the bakery’s name and logo. ASK: What time do you open? What is the address?\n**Deliverables:** a square post, and a window poster. ASK: What size is the window space? Will you print it at home or at a print shop?\n**Constraints:** “not too pink”. ASK: Which colors does the bakery already use? When do you need it?\n**Success:** ASK: How many people would make you happy?\n**Approval:** Ines.", label:"Model answer to Your turn 1"},
      "**The three most important questions:** the opening time and address (without them, nobody can come), the deadline (it tells you how much time you have), and the window size (it decides the whole layout of the poster). “Not too pink” is useful too. It is a constraint, and it suggests asking about the bakery’s existing colors."
    ]},
    {h:"Limits are useful", body:[
      "It is easy to see constraints as problems. Designers often see them as help. Each limit removes some choices, which makes the remaining choices clearer.",
      {fig:'<svg viewBox="0 0 340 244"><rect class="d-gold" x="4" y="6" width="136" height="48" rx="6" stroke-width="1.5"/><text x="72" y="26" text-anchor="middle">Black-and-white</text><text x="72" y="44" text-anchor="middle">printer</text><rect class="d-sage" x="188" y="6" width="148" height="48" rx="6" stroke-width="1.5"/><text x="262" y="26" text-anchor="middle">Strong contrast,</text><text x="262" y="44" text-anchor="middle">no color codes</text><path class="d-ink" d="M144 30 H180" stroke-width="2"/><path class="d-inkf" d="M180 25 L187 30 L180 35 Z"/><rect class="d-gold" x="4" y="66" width="136" height="48" rx="6" stroke-width="1.5"/><text x="72" y="86" text-anchor="middle">Small size</text><text x="72" y="104" text-anchor="middle">(A5)</text><rect class="d-sage" x="188" y="66" width="148" height="48" rx="6" stroke-width="1.5"/><text x="262" y="86" text-anchor="middle">Fewer words,</text><text x="262" y="104" text-anchor="middle">one big message</text><path class="d-ink" d="M144 90 H180" stroke-width="2"/><path class="d-inkf" d="M180 85 L187 90 L180 95 Z"/><rect class="d-gold" x="4" y="126" width="136" height="48" rx="6" stroke-width="1.5"/><text x="72" y="146" text-anchor="middle">Readers of</text><text x="72" y="164" text-anchor="middle">3 languages</text><rect class="d-sage" x="188" y="126" width="148" height="48" rx="6" stroke-width="1.5"/><text x="262" y="146" text-anchor="middle">A clear symbol,</text><text x="262" y="164" text-anchor="middle">short words</text><path class="d-ink" d="M144 150 H180" stroke-width="2"/><path class="d-inkf" d="M180 145 L187 150 L180 155 Z"/><rect class="d-gold" x="4" y="186" width="136" height="48" rx="6" stroke-width="1.5"/><text x="72" y="206" text-anchor="middle">Two days</text><text x="72" y="224" text-anchor="middle">to finish</text><rect class="d-sage" x="188" y="186" width="148" height="48" rx="6" stroke-width="1.5"/><text x="262" y="206" text-anchor="middle">A simple layout,</text><text x="262" y="224" text-anchor="middle">no custom drawing</text><path class="d-ink" d="M144 210 H180" stroke-width="2"/><path class="d-inkf" d="M180 205 L187 210 L180 215 Z"/></svg>', alt:"Four constraints on the left, each with an arrow to a design choice on the right. Black-and-white printer leads to strong contrast with no color codes. Small size (A5) leads to fewer words and one big message. Readers of three languages leads to a clear symbol and short words. Two days to finish leads to a simple layout with no custom drawing.", cap:"Each constraint points to a design choice."},
      "The seed swap flyer shows this well. Because it will be printed in black and white, the designer plans dark text on a light background from the start, instead of discovering the problem at the printer."
    ]},
    {h:"Find the problems in a brief", body:[
      {h:"Your turn 2"},
      "Read this brief from an invented yoga studio. In your notes, find **four** problems: parts that are missing, vague or contradict each other. For each, write the question you would ask.",
      {ex:"Background: We are opening a second studio.\nPurpose: Make people aware of us and get lots of sign-ups and also tell them about our values.\nAudience: Everyone.\nMain message: Calm. Strength. Community. Opening offer. New classes. Our teachers.\nDeliverables: A poster.\nConstraints: Make the logo really big. Also lots of white space. Also include all 24 class times.\nSuccess: —\nApproval: The team.", label:"Your turn 2: a brief with problems"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.** You may have found more than four.",
      {ol:[
        "**Purpose has three aims.** Ask: “Which matters most for this poster: sign-ups, awareness or values?”",
        "**Audience is “everyone”.** Ask: “Who do you most want in the new studio? Where will they see the poster?”",
        "**The main message is six messages.** Ask: “If people remember one thing, what should it be? The opening offer?”",
        "**Constraints contradict each other.** A very big logo, lots of white space and 24 class times can’t all fit on one poster. Ask: “Could the class times go on a website or a QR code, so the poster can breathe?”",
        "**Deliverables are vague.** Ask: “What size? Printed or digital? How many?”",
        "**No success measure and no single approver.** Ask: “How will we know it worked? Who gives the final yes?”"
      ]},
      "A brief like this one usually leads to a crowded poster that pleases nobody. Asking now is kinder than redesigning five times later."
    ]},
    {h:"Design from a brief", body:[
      "Now design from the brief you wrote for Ines in Your turn 1. Use these answers to your questions: the bakery opens at 8 a.m.; it is at 9 Bridge Street; its colors are warm brown (#5A3A22) and cream; she needs the post by Wednesday.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l4-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 3: a bakery’s 5th birthday",
       prompt:"Design the square social media post for the bakery’s 5th birthday from your brief. Follow the constraints. Check each rubric point against the brief.",
       text:"**Ines’s bakery: 5th birthday.**\n\n**Purpose:** customers and neighbors come to the bakery on Saturday the 14th.\n**Main message:** our 5th birthday, free cupcake.\n**Must include:** Saturday 14th, from 8 a.m.; free cupcake for the first 50 people; 9 Bridge Street; the bakery’s name.\n**Deliverable:** one square post.\n**Constraints:** warm brown (#5A3A22) and cream, not too pink. Readable on a phone.\n\nThe post in the lab starts with sample words and a picture for another event. Replace the words with these, and change or remove the picture.\n\n**Brown is not one of the ready-made colors.** Next to the color swatches, choose the custom color option and type #5A3A22. Some starting text is orange, which is hard to read on cream; change it to brown too.",
       rubric:["The main message (5th birthday, free cupcake) is the first thing people see","Date, time and address are all there and easy to find","“First 50 people” is clear, so nobody feels misled","The colors follow the brief: brown and cream, not pink","The post reads well at phone-feed size"]},
      "Before you save, read the brief once more and check each part you followed. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: cream. A simple brown circle shape suggests a cupcake or a candle.\nTop: “5 years!” very large, in brown.\nUnder it: “Free cupcake for the first 50 people” in bold.\nThen: “Saturday 14th · from 8 a.m.”\nBottom: the bakery’s name and “9 Bridge Street”, smaller.", label:"Model answer to Your turn 3"},
      "The model follows the brief point by point: the main message first, the facts in order, the colors as agreed. “First 50 people” is in bold, not in tiny text, because hiding a limit would feel unfair to customers who arrive later. That is part of honest design, the subject of lesson 8."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting without a brief “because it’s only a small job”","Write a short brief, even a few lines; it takes five minutes"],["Accepting “make it pop” as an instruction","Ask: pop for whom, where, and to do what?"],["A brief with several main messages","Choose one main message; move the rest elsewhere"],["Treating constraints as obstacles","Use them to narrow your choices early"],["No deadline and no approver","Agree on both before you start"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-brief","deliverable","design-constraint"]},
      "Read more: *Graphic Design and Print Production Fundamentals* explains how to define a design problem and state it clearly in [Chapter 2, section 2.4 “Research”](https://opentextbc.ca/graphicdesign/chapter/2-4-research/), in the part “A Problem Well-stated is Half-solved”."
    ]}
   ],
   try:[
    {id:"d1u1-l4-x1", after:1, type:"match", q:"Match each brief line to its part.", pairs:[
      ["“One A4 poster and one square image, as PNG files”","Deliverables","It says what you hand over."],
      ["“Must be ready by June 2; printed in black and white”","Constraints","These are limits on time and printing."],
      ["“At least 40 people register”","Success","It says how you will know it worked."],
      ["“After seeing this, parents will register their children for swimming lessons”","Purpose","It names the people and the result."]
    ]},
    {id:"d1u1-l4-x2", after:1, type:"mcq", q:"What is a deliverable?", options:[
      {t:"The exact thing you hand over: its format, size, file type and number", ok:true, why:"For example, “one A5 flyer as a PDF and one square PNG”."},
      {t:"The person who delivers printed flyers to stores and libraries around town", why:"In a brief, a deliverable is the finished design file or object, not a person."},
      {t:"The main message of the design", why:"That is the message part of the brief."},
      {t:"The deadline", why:"The deadline is a constraint."}
    ]},
    {id:"d1u1-l4-x3", after:2, type:"mcq", q:"The seed swap flyer will be printed on a black-and-white printer. Which design choice does this constraint lead to?", options:[
      {t:"Use red for the date so it stands out", why:"Red will print as gray. The date might disappear."},
      {t:"Plan strong dark-and-light contrast; don’t let color carry meaning", ok:true, why:"In black and white, only lightness differences survive."},
      {t:"Use a photo with many soft colors as the background behind all the text", why:"In black and white, a busy gray background makes text hard to read."},
      {t:"Ignore the constraint and design in full color anyway", why:"Then the printed flyer won’t look like the design."}
    ]},
    {id:"d1u1-l4-x4", after:3, type:"mcq", q:"A client says: “Make it modern and eye-catching.” What is the most useful question to ask?", options:[
      {t:"“Which font do you think looks the most modern?”", why:"That jumps to style before you know the job."},
      {t:"“Do you want it in color?”", why:"Useful later, but it doesn’t tell you who should look or why."},
      {t:"“Who should notice it, where, and what should they do next?”", ok:true, why:"It turns a vague style word into a purpose and an audience."},
      {t:"“Can you send me some designs you don’t like, so I avoid them?”", why:"That can help a little later, but it doesn’t clarify the job."}
    ]},
    {id:"d1u1-l4-x5", after:3, type:"sort", q:"Is each item a question to ask the client, or something to decide yourself as the designer?", buckets:["Ask the client","Decide yourself"], items:[
      {t:"When do you need it?", b:0, why:"Only the client knows the deadline."},
      {t:"Which typeface works best for the headline?", b:1, why:"That is a design decision, guided by the brief."},
      {t:"Will it be printed or posted online?", b:0, why:"That is a deliverable the client must confirm."},
      {t:"How large should the headline be compared with the details?", b:1, why:"That is design work, based on the purpose and audience."},
      {t:"Who gives the final approval?", b:0, why:"The client decides who approves."},
      {t:"Where should the photo go on the page?", b:1, why:"Layout is the designer’s job."}
    ]},
    {id:"d1u1-l4-x6", after:8, type:"mcq", q:"A brief asks for a very big logo, lots of white space and all 24 class times on one poster. What is the best response?", options:[
      {t:"Do all three as well as you can, and hope the crowded poster still works for people", why:"They can’t all fit well. The result would be crowded."},
      {t:"Name the conflict and suggest putting the class times online", ok:true, why:"Naming the conflict early lets the client choose what matters most."},
      {t:"Leave out the logo without asking", why:"Don’t change the brief on your own. Agree on changes with the client."},
      {t:"Make the class times so small that they fit anywhere", why:"Tiny text that nobody can read doesn’t do its job."}
    ]},
    {id:"d1u1-l4-x7", after:8, type:"mcq", q:"Which line would make a good “Success” part of a brief for a club’s recruitment poster?", options:[
      {t:"“The poster looks beautiful.”", why:"That is a matter of taste. It doesn’t say whether the poster did its job."},
      {t:"“The club president likes it a lot.”", why:"Approval is a different part of the brief."},
      {t:"“At least 10 new people come to the open evening on October 3.”", ok:true, why:"It is linked to the purpose, and you can check it."},
      {t:"“It uses the club colors, the club logo and the new club slogan.”", why:"That describes content and constraints, not success."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Write a brief for a real job", how:["Choose a small design you need: a notice, an invitation, a post, a sign.","Write a brief with the eight parts. Keep it to half a page.","If someone else asked for it, send them your three most important questions."]},
     {t:"Read a design backwards", how:["Find a flyer or post you think works well.","Guess its brief: purpose, audience, main message, deliverable and one constraint."]},
     {t:"Reflect", how:["Which part of the brief was hardest to fill in?","Did a constraint make any decision easier?"]}
   ], proof:"A brief for Ines’s bakery with your questions, a list of problems in the yoga studio brief, a square post in the Design Lab, and one brief for a real job."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.4 “Research”", note:"Optional. Read the part “A Problem Well-stated is Half-solved” on stating the design problem clearly."}]
  },
  /* ===================== LESSON 5 · The design process ===================== */
  {id:"d1u1-l5", title:"The design process", minutes:60,
   hook:{q:"The UK’s Design Council describes the design process as a “Double Diamond”. How many stages does it have?", options:["Two","Three","Four","Six"], answer:2,
     reveal:"**Four:** Discover, Define, Develop and Deliver. The Design Council’s team began sharing the model in 2004, and it is now used around the world. Each diamond first opens out (many ideas) and then narrows (one choice). This lesson uses a simpler loop with five steps, but the idea is the same: explore widely, choose, test and improve."},
   goals:[
     "Follow a simple design loop: research, sketch, make, test, revise",
     "Explain the Double Diamond and the idea of opening out, then narrowing",
     "Run a five-second test with a real person",
     "Improve a design in versions, one change at a time"
   ],
   learn:[
    {h:"Design is a loop", body:[
      {lead:"Beginners often try to make one perfect design in one go. Designers work in a loop instead."},
      "A [[design-process|design process]] is the series of steps designers follow from a brief to a finished piece. In this track, we use five steps. You go around the loop more than once. Each time round, the design gets better. Repeating the loop to improve something is called [[iteration]].",
      {fig:'<svg viewBox="0 0 340 280"><defs><marker id="d1l5a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-soft" d="M170 52 A96 96 0 0 1 262 118" stroke-width="2.5" marker-end="url(#d1l5a)"/><path class="d-soft" d="M262 160 A96 96 0 0 1 210 226" stroke-width="2.5" marker-end="url(#d1l5a)"/><path class="d-soft" d="M130 230 A96 96 0 0 1 78 160" stroke-width="2.5" marker-end="url(#d1l5a)"/><path class="d-soft" d="M78 118 A96 96 0 0 1 150 52" stroke-width="2.5" marker-end="url(#d1l5a)"/><rect class="d-rose" x="122" y="18" width="96" height="36" rx="18" stroke-width="2"/><text x="170" y="41" text-anchor="middle" font-weight="bold">Research</text><rect class="d-lup" x="236" y="122" width="96" height="36" rx="18" stroke-width="2"/><text x="284" y="145" text-anchor="middle" font-weight="bold">Sketch</text><rect class="d-gold" x="170" y="226" width="96" height="36" rx="18" stroke-width="2"/><text x="218" y="249" text-anchor="middle" font-weight="bold">Make</text><rect class="d-sage" x="74" y="226" width="90" height="36" rx="18" stroke-width="2"/><text x="119" y="249" text-anchor="middle" font-weight="bold">Test</text><rect class="d-rose" x="8" y="122" width="96" height="36" rx="18" stroke-width="2"/><text x="56" y="145" text-anchor="middle" font-weight="bold">Revise</text><text x="170" y="136" text-anchor="middle" font-weight="bold">Brief</text><text class="s" x="170" y="154" text-anchor="middle">in the middle:</text><text class="s" x="170" y="169" text-anchor="middle">check it every step</text></svg>', alt:"A loop of five steps with arrows: Research, Sketch, Make, Test, Revise, and back to Research. The brief is in the middle of the loop.", cap:"The design loop. You may go around it two or three times for one flyer."},
      {list:[
        "**Research:** understand the brief, the audience and the place where the design will be seen.",
        "**Sketch:** try many ideas quickly on paper (lesson 6).",
        "**Make:** build the best idea properly, in the Design Lab or another app.",
        "**Test:** show it to real people and watch what happens.",
        "**Revise:** fix what the test showed. Then test again if you can."
      ]}
    ]},
    {h:"The Double Diamond", body:[
      "Other designers describe the same loop in other ways. The best known is the [[double-diamond|Double Diamond]] from the UK’s Design Council.",
      {fig:'<svg viewBox="0 0 340 170"><path class="d-lup" d="M10 80 L90 20 L170 80 L90 140 Z" stroke-width="2"/><path class="d-sage" d="M170 80 L250 20 L330 80 L250 140 Z" stroke-width="2"/><text x="56" y="76" text-anchor="middle" font-weight="bold">Discover</text><text x="124" y="76" text-anchor="middle" font-weight="bold">Define</text><text x="216" y="76" text-anchor="middle" font-weight="bold">Develop</text><text x="284" y="76" text-anchor="middle" font-weight="bold">Deliver</text><text class="s" x="56" y="96" text-anchor="middle">open out</text><text class="s" x="124" y="96" text-anchor="middle">narrow</text><text class="s" x="216" y="96" text-anchor="middle">open out</text><text class="s" x="284" y="96" text-anchor="middle">narrow</text><text class="s" x="90" y="162" text-anchor="middle">the right problem</text><text class="s" x="250" y="162" text-anchor="middle">the right solution</text></svg>', alt:"Two diamonds side by side. The first is labeled Discover (open out) and Define (narrow): finding the right problem. The second is labeled Develop (open out) and Deliver (narrow): finding the right solution.", cap:"The Double Diamond: open out, then narrow, twice."},
      {list:[
        "**Discover:** question the challenge and research what people need.",
        "**Define:** make sense of what you found and write a clear brief.",
        "**Develop:** create and test several possible solutions.",
        "**Deliver:** choose the one that works and finish it."
      ]},
      "The Design Council’s team, led by Richard Eisermann, began sharing the model in 2004. The free textbook *Graphic Design and Print Production Fundamentals* uses four steps too: define, research, develop concepts, and implement solutions. The names differ, but every version agrees on two things: **explore before you choose**, and **check your work with people before you call it finished.**"
    ]},
    {h:"Research and make, small-job version", body:[
      "For a flyer or a post, research can take 20 minutes, not weeks.",
      {list:[
        "**Read the brief again.** Underline the main message and the constraints.",
        "**Visit the place, or picture it.** Where will the flyer hang? What else is on that bulletin board? Is the light good?",
        "**Collect five examples** of similar designs. Note what works and what doesn’t. These are references to learn from, not designs to copy (lesson 9 explains why).",
        "**Ask two people from the audience** one question: “What would make you stop and read a notice about this?”"
      ]},
      "Then sketch many ideas, choose the strongest, and make it. Making is where most people want to start. It goes much faster when the earlier steps are done."
    ]},
    {h:"Test: five seconds", body:[
      "You can’t test your own design well. You already know what it says, so your eyes find everything. Test with someone who hasn’t seen it.",
      "One fast method is the [[five-second-test|five-second test]], which user-experience researchers use for screens and pages. It works well for flyers too.",
      {ol:[
        "Show the design to someone for **five seconds**. Count them. Then hide it.",
        "Ask: “What was it about?” “What do you remember?” “What would you do next?”",
        "Write their answers word for word. Don’t explain or argue."
      ]},
      "If they remember the main message, good. If they remember a decoration, a photo or nothing, your design needs work. Other quick tests: look at it at its **real size and distance** (on the wall, or on a phone), and look at it in **gray** (a black-and-white photo of it) to see whether the important parts still stand out.",
      {tip:"Test with two or three people, not twenty. Small tests, done early, catch most big problems."}
    ]},
    {h:"Revise: one change at a time", body:[
      "After a test, choose the **biggest** problem and fix that first. If you change ten things at once, you won’t know which change helped.",
      "Keep each version. Save version 1 before you change it, so you can go back. The Design Lab keeps your recent saved versions on your device, and you can mark one as your best. Name files with a number if you use another app: “flyer-v1”, “flyer-v2”.",
      "When do you stop? When the design meets the brief and the tests show people get the main message. It doesn’t have to be perfect. It has to work."
    ]},
    {h:"Worked example: a repair café poster", body:[
      {ex:"**Brief:** A monthly repair café, where volunteers fix lamps, clothes and toasters for free. Poster for the supermarket bulletin board.\n\n**Research:** Tomás visits the bulletin board. It is crowded with small white notices. Two shoppers tell him they would stop for “something that says free” and “a picture of what they fix”.\n\n**Sketch:** six thumbnails in ten minutes. He picks one with a large photo of a toaster and “REPAIR CAFÉ” on top.\n\n**Make, version 1:** the photo fills half the poster. The date and place are in small text at the bottom.", label:"Worked example: Tomás’s first round"},
      "Version 1 is made. Next comes the part most beginners skip."
    ]},
    {h:"Test, revise, test again", body:[
      {ex:"**Test:** three people, five seconds each. All three remember “a toaster”. Only one remembers that it is free. Nobody remembers the date.\n\n**Revise, version 2:** “FREE REPAIR CAFÉ” is larger, and the date and place move up, in bold. The photo shrinks a little and shows three objects: a lamp, a shirt and a toaster.\n\n**Test again:** two people out of two remember “free repairs, first Saturday”. He prints it.", label:"Worked example: Tomás’s second round"},
      "Tomás didn’t need a better idea. He needed to see what strangers noticed. The test showed him that the photo was winning against the message."
    ]},
    {h:"Name the steps", body:[
      {h:"Your turn 1"},
      "Amina designed a sign-up poster for a language exchange evening. Her notes got mixed up. In your notes, put them in order and name the step of the loop for each one.",
      {ex:"A. Changed the headline from “Language Café” to “Practice a language over coffee”, then asked two more people.\nB. Read the brief and visited the café to see where the poster would hang.\nC. Showed version 1 to three people for five seconds. Two thought it was an advertisement for the café.\nD. Drew eight tiny poster ideas in ten minutes and chose the one with speech bubbles.\nE. Built the speech-bubble idea in the Design Lab and saved it as version 1.", label:"Your turn 1: Amina’s notes"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** B, D, E, C, A.",
      {ol:["**B: research.** She read the brief and visited the place.","**D: sketch.** Many quick ideas, then one choice.","**E: make.** She built the chosen idea and saved version 1.","**C: test.** Five-second tests with three people.","**A: revise.** She fixed the biggest problem, then tested again, which starts the loop again."]},
      "Notice that the test found something Amina couldn’t see herself: “Language Café” sounded like the name of a café. The new headline says what people will actually do."
    ]},
    {h:"Test your starting flyer", body:[
      {h:"Your turn 2"},
      "Run a five-second test on the flyer you made in lesson 1. Find one person who hasn’t seen it: a family member, a friend or a coworker. You can show it on your phone.",
      {ol:["Show it for five seconds, then hide it.","Ask: “What was it about?” “When and where is it?” “What would you do next?”","Write their exact answers in your notes. Don’t explain anything.","Write one sentence: the biggest problem the test showed."]},
      "If you can’t find anyone today, use the next-best test: put your phone on a table, step back two steps, look for five seconds, then look away and write what you remember. Then do a real test later.",
      "What to look for is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What to look for in Your turn 2.** Compare their answers with your main message and your facts.",
      {table:[["What they said","What it usually means"],["The main message, in their own words","The biggest text is doing its job"],["A picture or decoration, but not the event","Something is louder than the message"],["“I didn’t see a date”","The facts are too small, too scattered or too low"],["“I don’t know what to do”","The call to action is missing or hidden"]]},
      "Most first flyers fail the five-second test in some way. That is normal, and it is the point of testing. You will fix your flyer in lesson 10."
    ]},
    {h:"Two versions", body:[
      "Now practice revising in the Design Lab: one change at a time, saved as versions.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l5-s1", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: version 1, test, version 2",
       prompt:"Make version 1 of the flyer quickly and save it. Do a five-second test (on someone else, or the step-back test). Then change only the one thing that would help most, and save version 2.",
       text:"**Practice the loop.**\n\nUse the plain event flyer again.\n\n1. Make a quick **version 1** in about 10 minutes, and save it.\n2. **Test it** for five seconds with someone, or step back from your screen and look for five seconds.\n3. Write the biggest problem in one sentence.\n4. Fix **only that problem**, and save **version 2**.\n\n**One change, plus room for it.** Blocks in the lab don’t move by themselves. If your change makes one block cover another, you may move the other blocks to stop the overlap. That still counts as one change. Don’t change anything else.\n\nThe lab lists your saved versions with a small picture and the time. Compare the pictures, or open each version in turn. Write down which time is version 1.",
       rubric:["I saved a version 1 before changing anything","I tested version 1 for five seconds","I wrote the biggest problem in one sentence","Version 2 changes one main thing that fixes that problem (moving other blocks only to stop overlaps is fine)","Version 2 makes the main message easier to get in five seconds"]},
      "Compare the two versions. Can you say in one sentence what changed and why? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Version 1: the event name was in the middle at medium size; a large decorative shape filled the top third.\nTest: my partner remembered “a blue circle” and “something on Saturday”.\nBiggest problem: the shape is louder than the event name.\nVersion 2: the event name moved to the top and doubled in size; the shape became smaller, behind the date.\nResult: in the step-back test, I read the event name first.", label:"Model answer to Your turn 3"},
      "One change, one reason, one result. If your version 2 changed many things, that is fine for a real job, but try one change at a time while you learn. It teaches you which changes matter most."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Going straight to the computer","Research and sketch first; making goes faster afterward"],["Testing only on yourself","Test on someone who hasn’t seen it"],["Explaining the design while testing","Show, hide, ask, and write down their words"],["Changing everything after a test","Fix the biggest problem first"],["Saving over the old version","Keep versions so you can compare and go back"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-process","iteration","double-diamond","five-second-test"]},
      "Read more: the Design Council’s page [History of the Double Diamond](https://www.designcouncil.org.uk/our-resources/the-double-diamond/history-of-the-double-diamond/), and *Graphic Design and Print Production Fundamentals*, [Chapter 2, section 2.2 “Design Research and Concept Generation”](https://opentextbc.ca/graphicdesign/chapter/2-2-design-research-and-concept-generation/)."
    ]}
   ],
   try:[
    {id:"d1u1-l5-x1", after:0, type:"order", q:"Put the steps of the design loop in order, starting from a new brief.", items:[
      {t:"Research", why:"Understand the brief, the audience and the place first."},
      {t:"Sketch", why:"Try many ideas quickly."},
      {t:"Make", why:"Build the strongest idea properly."},
      {t:"Test", why:"Show it to real people."},
      {t:"Revise", why:"Fix what the test showed, then loop again."}
    ]},
    {id:"d1u1-l5-x2", after:1, type:"mcq", q:"In the Double Diamond, what happens in each diamond?", options:[
      {t:"You choose one idea at the start and then decorate it", why:"Each diamond starts by opening out to many possibilities."},
      {t:"You first open out to many possibilities, then narrow to one choice", ok:true, why:"Discover then Define; Develop then Deliver."},
      {t:"You work alone in the first diamond and with a client only in the second one", why:"The model is about exploring and narrowing, not about who you work with."},
      {t:"You design two different products, one in each diamond", why:"The first diamond finds the right problem; the second finds the right solution."}
    ]},
    {id:"d1u1-l5-x3", after:1, type:"match", q:"Match each Double Diamond stage to what happens in it.", pairs:[
      ["Discover","Research what people need and question the challenge","It opens out the first diamond."],
      ["Define","Make sense of the findings and write a clear brief","It narrows to the right problem."],
      ["Develop","Create and test several possible solutions","It opens out the second diamond."],
      ["Deliver","Choose the solution that works and finish it","It narrows to one solution."]
    ]},
    {id:"d1u1-l5-x4", after:3, type:"mcq", q:"Why is testing your own design on yourself not enough?", options:[
      {t:"You already know what it says, so you find everything easily", ok:true, why:"A stranger shows you what people really notice in a few seconds."},
      {t:"Designers are not allowed to look at their own work during a test", why:"There is no such rule. Self-checks help, but they can’t replace a fresh viewer."},
      {t:"Your screen is always brighter than other people’s screens", why:"Screens differ, but that isn’t the main reason."},
      {t:"A test only counts if at least twenty people take part in it", why:"Two or three people catch most big problems."}
    ]},
    {id:"d1u1-l5-x5", after:3, type:"mcq", q:"You run a five-second test. The person says: “It had a big orange flower… I don’t know what it was for.” What does this tell you?", options:[
      {t:"The test failed, so you should test with someone else", why:"The test worked. It showed you a real problem."},
      {t:"The flower is louder than the main message", ok:true, why:"People remembered the decoration, not the message, so the message needs more weight."},
      {t:"Your design needs more flowers so it looks friendlier", why:"More decoration would make the message even harder to find."},
      {t:"The person didn’t look carefully enough, so ignore what they said", why:"Real viewers look for a few seconds. Design for that, not for careful readers."}
    ]},
    {id:"d1u1-l5-x6", after:4, type:"mcq", q:"After a test, Lucía finds three problems. What should she do first?", options:[
      {t:"Fix all three at once to save time", why:"Then she won’t know which change helped."},
      {t:"Start a completely new design from the beginning", why:"Usually not needed. Fixing the biggest problem may be enough."},
      {t:"Fix the biggest problem first, after saving the old version", ok:true, why:"One change at a time, with versions kept, shows what works."},
      {t:"Ask the testers to explain exactly how she should fix each of the problems", why:"Testers show problems. Fixing them is the designer’s job."}
    ]},
    {id:"d1u1-l5-x7", after:7, type:"mcq", q:"In the worked example, what did Tomás’s first test show?", options:[
      {t:"People liked the colors", why:"The test was about what people remembered, not what they liked."},
      {t:"The photo was winning attention, while “free” and the date were missed", ok:true, why:"All three remembered the toaster; one remembered “free”; none remembered the date."},
      {t:"The poster was too small for the supermarket bulletin board", why:"Size wasn’t the problem the test found."},
      {t:"The poster needed many more objects, so he added a long list of everything the volunteers can fix", why:"He did show three objects, but the main fix was making “free” and the date stronger."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Five-second tests in the wild", how:["Look at three posters or notices for five seconds each, then look away.","Write what you remember. Did you get each main message?"]},
     {t:"One loop on a real piece", how:["Take a notice, slide or post you made before, at work or at home.","Test it on one person for five seconds. Fix the biggest problem. Save both versions."]},
     {t:"Reflect", how:["Which step of the loop do you usually skip?","What did a tester notice that you didn’t?"]}
   ], proof:"Amina’s notes in order, the answers from a five-second test of your starting flyer, and two saved versions in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.2 “Design Research and Concept Generation”", note:"Optional. The process in four steps: define, research, develop concepts and implement solutions."}],
   sources:[{t:"Design Council: History of the Double Diamond", url:"https://www.designcouncil.org.uk/our-resources/the-double-diamond/history-of-the-double-diamond/"}]
  },
  /* ===================== LESSON 6 · Sketching for people who "can't draw" ===================== */
  {id:"d1u1-l6", title:"Sketching when you think you can’t draw", minutes:80,
   hook:{q:"In design, which early sketches are the most useful?", options:["A few large, detailed drawings that look like the finished piece","Many small, fast, rough drawings","Drawings made only on a computer","Sketches made after the final design is finished"], answer:1,
     reveal:"**Many small, fast, rough drawings.** The textbook *Graphic Design and Print Production Fundamentals* calls them thumbnails: small, simple sketches with little detail, made for the designer’s own use, where “quantity is very important”. Their job is to help you think, not to impress anyone. That is good news if you think you can’t draw."},
   goals:[
     "Explain why designers sketch many small ideas before making one",
     "Draw any layout with a simple sketch alphabet of boxes, lines and labels",
     "Make six thumbnails in six minutes and choose the strongest",
     "Turn a thumbnail into a cleaner rough, on paper, in ibisPaint X or in the Design Lab"
   ],
   learn:[
    {h:"Sketching is thinking", body:[
      {lead:"A design sketch is not a drawing to show people. It is a way to think with your hands."},
      "When you sketch, you try an idea in one minute instead of thirty. If it is bad, you throw it away and lose nothing. That is why designers sketch many ideas first: the first idea is rarely the best one.",
      "Bill Buxton, a researcher in interaction design, makes this point in his book *Sketching User Experiences* (2007). Sketches should be cheap and plentiful. They should suggest possibilities and invite new ideas, not close them off.",
      "So a good design sketch is **fast, small and rough**. Nobody needs to recognize your drawing of a cat. They only need to see “a picture goes here, big; the headline goes here”."
    ]},
    {h:"The sketch alphabet", body:[
      "You can sketch almost any flyer, poster or screen with seven marks. If you can draw a box and a line, you can do this.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="8" y="8" width="96" height="76" stroke-width="2"/><path class="d-ink" d="M8 8 L104 84 M104 8 L8 84" stroke-width="1.5"/><text x="56" y="104" text-anchor="middle" font-weight="bold">Image</text><text class="s" x="56" y="119" text-anchor="middle">box with an X</text><path class="d-ink" d="M126 30 L146 22 L166 34 L186 22 L206 34 L216 28" stroke-width="5" fill="none"/><path class="d-ink" d="M126 56 L146 50 L166 60 L186 50 L196 56" stroke-width="5" fill="none"/><text x="170" y="104" text-anchor="middle" font-weight="bold">Headline</text><text class="s" x="170" y="119" text-anchor="middle">thick zigzag</text><path class="d-ink" d="M238 22 H330 M238 36 H330 M238 50 H330 M238 64 H300" stroke-width="1.5"/><text x="284" y="104" text-anchor="middle" font-weight="bold">Body text</text><text class="s" x="284" y="119" text-anchor="middle">thin lines</text><rect class="d-gold" x="18" y="150" width="76" height="30" rx="15" stroke-width="2"/><text x="56" y="212" text-anchor="middle" font-weight="bold">Button</text><text class="s" x="56" y="227" text-anchor="middle">rounded box</text><circle class="d-ink" cx="170" cy="164" r="18" stroke-width="2"/><text x="170" y="212" text-anchor="middle" font-weight="bold">Icon, logo</text><text class="s" x="170" y="227" text-anchor="middle">circle</text><circle class="d-ink" cx="284" cy="144" r="8" stroke-width="2"/><path class="d-ink" d="M284 152 V176 M268 160 H300 M284 176 L272 192 M284 176 L296 192" stroke-width="2"/><text x="284" y="212" text-anchor="middle" font-weight="bold">Person</text><text class="s" x="284" y="227" text-anchor="middle">stick figure</text><path class="d-ink" d="M100 266 H220" stroke-width="2"/><path class="d-inkf" d="M220 260 L232 266 L220 272 Z"/><text x="56" y="270" text-anchor="middle" font-weight="bold">Arrow</text><text class="s" x="284" y="262" text-anchor="middle">for order or</text><text class="s" x="284" y="277" text-anchor="middle">“the eye goes here”</text></svg>', alt:"Seven simple marks: a box with an X for an image, a thick zigzag for a headline, thin lines for body text, a rounded box for a button, a circle for an icon or logo, a stick figure for a person, and an arrow for order.", cap:"The sketch alphabet: seven marks that can show any layout."},
      "Add short labels in words when a mark could be unclear: “photo of the band”, “date, bold”. Words are allowed in sketches. They are often clearer than a drawing."
    ]},
    {h:"Thumbnails, roughs and comps", body:[
      "*Graphic Design and Print Production Fundamentals* describes three stages of drawing a design, from rough to finished.",
      {fig:'<svg viewBox="0 0 340 220"><rect class="d-panel" x="10" y="40" width="54" height="72" stroke-width="1.5"/><path class="d-ink" d="M16 52 L36 48 L58 54" stroke-width="3" fill="none"/><rect class="d-panel" x="16" y="62" width="42" height="26" stroke-width="1"/><path class="d-ink" d="M16 62 L58 88 M58 62 L16 88" stroke-width="1"/><path class="d-ink" d="M16 96 H58 M16 103 H48" stroke-width="1"/><rect class="d-panel" x="112" y="20" width="84" height="112" stroke-width="1.5"/><path class="d-ink" d="M122 38 H186" stroke-width="6"/><rect class="d-lup" x="122" y="50" width="64" height="40" stroke-width="1"/><path class="d-ink" d="M122 102 H186 M122 112 H176 M122 122 H160" stroke-width="2"/><rect class="d-panel" x="232" y="6" width="100" height="134" stroke-width="2"/><text transform="translate(282 30) scale(1.2)" text-anchor="middle" font-weight="bold">NIGHT</text><text transform="translate(282 48) scale(1.2)" text-anchor="middle" font-weight="bold">MARKET</text><rect class="d-gold" x="242" y="56" width="80" height="44" stroke-width="1.5"/><circle class="d-rose" cx="262" cy="78" r="9"/><circle class="d-rose" cx="300" cy="74" r="7"/><text class="s" x="282" y="118" text-anchor="middle">Fri 7–11 pm</text><text class="s" x="282" y="133" text-anchor="middle">Harbor Square</text><text x="37" y="160" text-anchor="middle" font-weight="bold">Thumbnail</text><text class="s" x="37" y="177" text-anchor="middle">tiny, many,</text><text class="s" x="37" y="192" text-anchor="middle">for you</text><text x="154" y="160" text-anchor="middle" font-weight="bold">Rough</text><text class="s" x="154" y="177" text-anchor="middle">bigger, cleaner,</text><text class="s" x="154" y="192" text-anchor="middle">3 to 5 of them</text><text x="282" y="160" text-anchor="middle" font-weight="bold">Comp</text><text class="s" x="282" y="177" text-anchor="middle">close to final,</text><text class="s" x="282" y="192" text-anchor="middle">to show others</text></svg>', alt:"Three stages of the same poster. A tiny thumbnail made of a zigzag, a box with an X and two lines. A larger rough with a thick bar for the headline, a tinted box for the picture and lines for text. A comp that looks almost finished, with the words NIGHT MARKET, a picture area and the date and place.", cap:"From thumbnail to rough to comp. Most thinking happens at the thumbnail stage."},
      {list:[
        "**[[thumbnail-sketch|Thumbnails]]** are small, simple sketches with little detail. You make many of them, quickly. They are for you, not for clients.",
        "**[[rough-layout|Roughs]]** are larger, cleaner versions of the best thumbnails. They test sizes, positions and the place of the text. The textbook suggests exploring a chosen idea in about three to five roughs.",
        "**[[comprehensive-layout|Comps]]** (short for comprehensive layouts) are as close as possible to the final design, usually digital. You show them to the client for approval."
      ]},
      "For a small job, you might do eight thumbnails, one rough and then go straight to the finished design in the Design Lab. That is fine. The important habit is **many thumbnails first**."
    ]},
    {h:"Six ways to vary an idea", body:[
      "Six thumbnails that all look the same don’t help. Change one big thing each time:",
      {list:[
        "**What is biggest:** the picture, or the words?",
        "**Where the main message goes:** top, middle, bottom or side.",
        "**How many pictures:** one large, several small, or none.",
        "**Alignment:** everything centered, or everything lined up on the left.",
        "**Background:** light, dark, or a picture filling the whole page.",
        "**Direction:** a tall page or a wide one, if the brief allows it."
      ]},
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="10" y="10" width="92" height="112" stroke-width="1.5"/><path class="d-ink" d="M20 26 H92" stroke-width="7"/><rect class="d-panel" x="20" y="38" width="72" height="44" stroke-width="1"/><path class="d-ink" d="M20 38 L92 82 M92 38 L20 82" stroke-width="1"/><path class="d-ink" d="M20 94 H92 M20 104 H76" stroke-width="1.5"/><rect class="d-panel" x="124" y="10" width="92" height="112" stroke-width="1.5"/><rect class="d-panel" x="124" y="10" width="92" height="70" stroke-width="1"/><path class="d-ink" d="M124 10 L216 80 M216 10 L124 80" stroke-width="1"/><path class="d-ink" d="M134 94 H206" stroke-width="7"/><path class="d-ink" d="M134 108 H190" stroke-width="1.5"/><rect class="d-panel" x="238" y="10" width="92" height="112" stroke-width="1.5"/><path class="d-ink" d="M248 36 H320 M248 52 H310 M248 68 H320" stroke-width="7"/><path class="d-ink" d="M248 92 H320 M248 102 H300" stroke-width="1.5"/><rect class="d-inkf" x="10" y="132" width="92" height="112"/><path class="d-gold" d="M24 168 H88 M24 184 H76" stroke-width="7"/><path class="d-gold" d="M24 214 H88 M24 224 H70" stroke-width="1.5"/><rect class="d-panel" x="124" y="132" width="92" height="112" stroke-width="1.5"/><rect class="d-panel" x="124" y="132" width="40" height="112" stroke-width="1"/><path class="d-ink" d="M124 132 L164 244 M164 132 L124 244" stroke-width="1"/><path class="d-ink" d="M172 156 H208" stroke-width="7"/><path class="d-ink" d="M172 180 H208 M172 190 H200 M172 200 H208" stroke-width="1.5"/><rect class="d-panel" x="238" y="132" width="92" height="112" stroke-width="1.5"/><circle class="d-ink" cx="262" cy="160" r="12" stroke-width="1"/><circle class="d-ink" cx="300" cy="166" r="10" stroke-width="1"/><circle class="d-ink" cx="280" cy="194" r="9" stroke-width="1"/><path class="d-ink" d="M248 222 H320" stroke-width="7"/><path class="d-ink" d="M248 236 H300" stroke-width="1.5"/></svg>', alt:"Six small thumbnails for the same poster. Headline on top with a picture under it. A big picture on top with the headline under it. Three lines of big words and no picture. Light words on a dark background. A tall picture on the left with text on the right. Three small circles for pictures, with the headline at the bottom.", cap:"Six thumbnails for a night market poster. Each one changes one big thing."},
      "The thumbnails in the figure took about a minute each. None is finished. But comparing them shows quickly that, for example, the dark version stands out on a busy bulletin board, and the three-pictures version feels crowded."
    ]},
    {h:"If you think you can’t draw", body:[
      "Many adults stopped drawing as children and believe they “can’t”. For design sketching, you only need boxes, lines and words. These habits make it easier:",
      {list:[
        "**Draw all the frames first.** Draw six empty rectangles of the right shape, then fill them. An empty frame invites you in.",
        "**Use a thick pen or marker.** It stops you from adding detail, which is the point.",
        "**Use a ruler, a card or a book edge** for frames if you like. Nobody will mark you down.",
        "**Set a timer:** one minute per thumbnail. When it rings, move on, even if it isn’t “done”.",
        "**Don’t erase.** If a line goes wrong, leave it and keep going. Thumbnails are allowed to be messy.",
        "**Label with words** whenever a drawing would take more than a few seconds."
      ]},
      {tip:"Practice for one minute a day: draw a box, then fill it with a headline zigzag, an image X and three text lines. After a week, your hand will be faster than your doubts."}
    ]},
    {h:"Six thumbnails in six minutes", body:[
      {h:"Your turn 1"},
      "Take a sheet of paper. Draw six rectangles, all the same shape as your flyer (taller than wide). Set a timer for six minutes.",
      {ol:[
        "Make one thumbnail for the lesson 1 flyer in each rectangle, about one minute each.",
        "Change one big thing each time, using the list of six ways to vary an idea.",
        "When the timer rings, stop. Put a star next to the strongest thumbnail and write one reason under it.",
        "Photograph the page with your phone. You will use the photo in Your turn 2."
      ]},
      "What to check is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Checklist for Your turn 1.** Look at your page and check:",
      {list:[
        "Do your six thumbnails really differ? If two look the same, which big thing could you change in one of them?",
        "Can you see where the main message goes in each one?",
        "Did you mark the strongest one, and give a reason linked to the brief (“the event name is biggest and first”), rather than to taste (“I like it”)?"
      ]},
      {ex:"★ Thumbnail 4: the event name runs across the top in two big lines; the date and place are in a dark band in the middle; details below in small lines; the call to action is in a box at the bottom.\nReason: a passer-by sees the name first and the date second, which matches the purpose.", label:"Model answer to Your turn 1"},
      "Messy is fine. If your thumbnails look unfinished, they are the right kind of thumbnails."
    ]},
    {h:"Meet ibisPaint X", body:[
      "ibisPaint X is a drawing app for phones, tablets and computers. This track uses it for jobs that are easier with a pen or a finger than in the Design Lab: cleaning up sketches, drawing simple pictures, and painting.",
      {list:[
        "**Cost on phones and tablets:** free, with small ads. A one-time Ad Removal Upgrade or a Premium Membership (a subscription) removes them.",
        "**Cost on Windows (including Surface) and Mac:** no ads, but the free mode works for only one hour a day. A one-time Pro Upgrade (about US$63 at the end of 2026) or a Premium Membership removes the limit. One hour is enough for this unit’s tasks. Prices change, so check your app store.",
        "**Layers:** like sheets of clear plastic stacked on top of each other. You can draw on one without changing the others, and hide or show each one. Layers are the main idea to learn first.",
        "**If you prefer a computer app:** Krita is a free drawing and painting program with no time limit (it needs a computer). For logos and other vector graphics, this track will use Inkscape later (also free; it needs a computer)."
      ]},
      "You don’t need an account or any personal details to follow this lesson. If the app asks you to sign in for a feature, you can skip that feature."
    ]},
    {h:"From thumbnail to rough in ibisPaint X", body:[
      {h:"Your turn 2"},
      "Turn your starred thumbnail into a clean rough. App menus change between versions, so these steps describe what to look for. If your version looks different, use the app’s help or tutorials.",
      {ol:[
        "Open ibisPaint X and start a **new canvas** in a tall shape (a paper size such as A4, or a screen size).",
        "**Import your photo** of the thumbnails. Look for an import option, often in the layer window or the main menu. Move and resize it so your starred thumbnail fills the canvas.",
        "In the layer window, lower the photo layer’s **opacity** (how see-through it is) to about 30%.",
        "**Add a new layer** above it. Choose a simple pen brush in black.",
        "On the new layer, redraw the starred thumbnail more cleanly: frames, headline bars, image boxes and text lines. Use the app’s **ruler** tool for straight lines if you like.",
        "**Hide the photo layer.** Now you have a clean rough on its own layer."
      ]},
      "**Two app tips.** When you import the photo, the app may ask whether to extract a line drawing. Choose No or Cancel; you want the photo as it is. To save a PNG image, leave the canvas and go back to the gallery, the screen that lists your artworks. Select your rough, then look for a share or save option and choose PNG. If your version looks different, look for words such as “Share”, “Export” or “Save image”, or search the app’s help for “PNG”.",
      "No app? Do the same on paper: put a fresh sheet over your thumbnail page against a window, and trace a larger, cleaner version. What the result should look like is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What the result of Your turn 2 should look like.** A clean rough is still simple. It shows:",
      {list:["the outline of the page;","where the headline goes, as a thick bar or as the real words in capitals;","picture areas, as boxes with an X or with a simple shape inside;","text areas, as groups of thin lines;","short labels where needed: “date, bold”, “map”."]},
      "It does **not** need real pictures, colors or fonts yet. If you spent more than 20 minutes on it, you added too much detail. That is a common habit, and a useful thing to notice."
    ]},
    {h:"A digital rough", body:[
      "Now build your rough in the Design Lab, using the real text of the flyer.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l6-s1", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: from sketch to digital rough",
       prompt:"Rebuild your starred thumbnail as a digital rough. Move and resize the flyer’s blocks so they match the positions in your sketch. Use gray boxes or simple shapes for pictures. Don’t choose final colors or fonts yet.",
       text:"**From sketch to digital rough.**\n\nUse your starred thumbnail from Your turn 1 or your rough from Your turn 2.\n\n1. Put the blocks where your sketch puts them: the main message, the date and place, the details, the call to action.\n2. Make the sizes match your sketch: what is biggest in the sketch is biggest here.\n3. Use a plain gray box or a simple shape for any picture.\n4. Don’t spend time on colors and fonts. That comes later in the track.",
       rubric:["The layout follows my sketch: same order and same positions","The biggest block is the main message, as in my sketch","Pictures are simple gray boxes or shapes, not finished images","Every fact from the flyer is still there","I compared the digital rough with my sketch and noted one difference"]},
      "If a gray box covers a text block and you can’t tap the text, use the lab’s Layers list to move the box behind it, or add the boxes last.",
      "Put your sketch next to the screen. What changed when the real words went in? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"My thumbnail had the event name in two big lines. With the real words, the name was longer than I drew, so it needed three lines and pushed the date down. I made the name a little smaller so the date band stayed in the middle, as in the sketch.", label:"Model answer to Your turn 3"},
      "Real text almost always behaves differently from sketch lines. That is one reason to make a rough before the final design: you find these problems while changes are still cheap."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["One careful sketch instead of many quick ones","Six to ten thumbnails first; then choose"],["Thumbnails that all look the same","Change one big thing each time"],["Adding detail, shading and color to thumbnails","Boxes, lines and labels only"],["Choosing a thumbnail because you like it","Choose the one that best fits the brief"],["Skipping sketching because you “can’t draw”","Use the sketch alphabet; words are allowed"]]}
    ]},
    {h:"Key words", body:[
      {terms:["thumbnail-sketch","rough-layout","comprehensive-layout"]},
      "Read more: *Graphic Design and Print Production Fundamentals*, [Chapter 2, section 2.5 on developing concepts](https://opentextbc.ca/graphicdesign/chapter/2-5-concept-development/), in the part “Developmental Stages of Design”."
    ]}
   ],
   try:[
    {id:"d1u1-l6-x1", after:0, type:"mcq", q:"Why do designers make many quick sketches instead of one careful drawing?", options:[
      {t:"Because clients pay more for many sketches", why:"Thumbnails are usually not shown to clients at all."},
      {t:"Because the first idea is rarely the best one", ok:true, why:"Sketches are a thinking tool. Many cheap ideas give you something to choose from."},
      {t:"Because careful drawing is not allowed in design", why:"Careful drawing is fine later. It just isn’t the best way to explore."},
      {t:"Because computers can’t make sketches", why:"Some people sketch digitally. The point is speed and quantity, not the tool."}
    ]},
    {id:"d1u1-l6-x2", after:1, type:"match", q:"Match each sketch mark to what it shows.", pairs:[
      ["A box with an X through it","A picture or photo","It shows the size and place of an image."],
      ["A thick zigzag","A headline","It shows big, important words."],
      ["Several thin lines","Body text","They show a block of smaller text."],
      ["A rounded box","A button","It shows something to tap or click."]
    ]},
    {id:"d1u1-l6-x3", after:2, type:"order", q:"Put the three stages of drawing a design in order.", items:[
      {t:"Thumbnails: many tiny, fast sketches for yourself", why:"They come first, to explore many ideas."},
      {t:"Roughs: larger, cleaner versions of the best ideas", why:"They test sizes and positions of the chosen ideas."},
      {t:"Comps: close to the final design, shown for approval", why:"They come last, before the finished piece."}
    ]},
    {id:"d1u1-l6-x4", after:2, type:"mcq", q:"According to *Graphic Design and Print Production Fundamentals*, who are thumbnails mainly for?", options:[
      {t:"The client, so they can choose their favorite idea", why:"The textbook says thumbnails are not meant to be shown to clients."},
      {t:"The designer, to explore and sort ideas", ok:true, why:"They are a private thinking tool. Comps are for clients."},
      {t:"The printer, to check the sizes of the paper before the job is printed", why:"Printers need final files, not thumbnails."},
      {t:"The audience, as an early preview", why:"The audience sees only the finished design."}
    ]},
    {id:"d1u1-l6-x5", after:3, type:"mcq", q:"Look at the six night market thumbnails in the part “Six ways to vary an idea”. Which statement is true?", options:[
      {t:"They are all the same layout with small changes in the text", why:"Each one changes a big thing: the picture size, the background, the position of the headline."},
      {t:"Each one changes one big thing", ok:true, why:"Changing one big thing each time gives you ideas that really differ."},
      {t:"They are finished designs ready to print", why:"They are thumbnails: rough, small and quick."},
      {t:"The one with three pictures is best because it has the most content", why:"More content isn’t better. The lesson notes it feels crowded."}
    ]},
    {id:"d1u1-l6-x6", after:4, type:"sort", q:"Which habits help when you think you can’t draw, and which get in the way?", buckets:["Helps","Gets in the way"], items:[
      {t:"Drawing all six empty frames before filling any of them", b:0, why:"Empty frames make it easy to start."},
      {t:"Erasing every line that isn’t perfect", b:1, why:"It slows you down. Thumbnails are allowed to be messy."},
      {t:"Using a thick marker", b:0, why:"It stops you from adding detail."},
      {t:"Shading the pictures so they look real", b:1, why:"Detail wastes time at the thumbnail stage."},
      {t:"Writing a word label instead of drawing a hard object", b:0, why:"Words are often clearer and faster."},
      {t:"Spending ten minutes on the first thumbnail", b:1, why:"Aim for about one minute each."}
    ]},
    {id:"d1u1-l6-x7", after:7, type:"mcq", q:"In a drawing app such as ibisPaint X, what is a layer?", options:[
      {t:"A paid upgrade that removes ads", why:"That is a purchase, not a layer."},
      {t:"A sheet you can draw on, hide or show by itself", ok:true, why:"Layers stack like clear plastic sheets."},
      {t:"The paper size of the canvas you choose when you start", why:"That is the canvas size."},
      {t:"A brush that draws thick lines", why:"Brushes are tools. Layers hold what you draw."}
    ]},
    {id:"d1u1-l6-x8", after:12, type:"mcq", q:"Wei’s digital rough looks different from his sketch: the real headline is longer and pushes everything down. What should he do?", options:[
      {t:"Start again with new thumbnails, because the sketch was wrong", why:"The sketch did its job. This is a normal adjustment."},
      {t:"Adjust sizes so the order still matches the sketch", ok:true, why:"Roughs exist to find and fix exactly this kind of problem."},
      {t:"Cut words from the event name so it fits the shape he drew", why:"Changing facts to fit a sketch puts the layout above the message."},
      {t:"Ignore it and add color and fonts now, because they will fix the problem", why:"Colors and fonts won’t fix a space problem."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Thumbnails for a real job", how:["Use the brief you wrote in lesson 4, or any small design you need.","Make eight thumbnails in eight minutes. Star the strongest and write why."]},
     {t:"One-minute warm-up", how:["For five days, draw one box and fill it with a headline, an image X and three text lines.","On day five, compare your first and last boxes."]},
     {t:"Reflect", how:["What surprised you about sketching quickly?","Which of the six ways to vary an idea gave you the most different results?"]}
   ], proof:"A photo of six thumbnails with one starred, a clean rough (in ibisPaint X or on paper), and a digital rough saved in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.5 “Develop Concepts”", note:"Optional. The part “Developmental Stages of Design” goes from thumbnails to roughs and comps."}],
   sources:[{t:"ibisPaint: product page for Windows and Mac", url:"https://ibispaint.com/productWin.jsp"}]
  },
  /* ===================== LESSON 7 · Critique: describe, analyze, judge ===================== */
  {id:"d1u1-l7", title:"Critique: describe, analyze, judge", minutes:55,
   hook:{q:"A friend shows you a flyer and asks for feedback. Which comment helps them most?", options:["“I love it!”","“It’s a bit boring.”","“The date is the smallest text, and I found it last. People need it to come. Could it be bigger?”","“Use blue. Blue is better.”"], answer:2,
     reveal:"**The third comment.** It says what the speaker saw, why it matters for the flyer’s job, and what could help. The others are feelings or orders without reasons. This lesson teaches a simple order for useful critique: describe, then analyze, then judge."},
   goals:[
     "Explain the difference between critique and simple liking or disliking",
     "Describe a design using only what can be seen",
     "Analyze how its parts work together, and judge it against its purpose and audience",
     "Receive critique calmly and decide what to change"
   ],
   learn:[
    {h:"Critique is not criticism", body:[
      {lead:"In everyday English, “criticism” often means saying what is bad. In design, critique means something more useful."},
      "A [[design-critique|design critique]] is a careful look at whether a design does its job for its audience, with reasons and ideas for improving it. Its aim is to help the design, not to show who is right or to hurt the designer.",
      "Critique is a skill, like sketching. It has a simple order, and anyone can learn it. You will use it on other people’s designs and, most often, on your own."
    ]},
    {h:"Three steps, in order", body:[
      "Edmund Feldman, an American art educator, proposed four stages for looking at art: description, analysis, interpretation and evaluation. He asked students to go through them in order and to save judgment for the end. Many design teachers use a shorter version of this [[feldman-method|Feldman method]]. This track uses three steps:",
      {fig:'<svg viewBox="0 0 340 220"><rect class="d-lup" x="10" y="150" width="104" height="60" rx="8" stroke-width="2"/><text x="62" y="176" text-anchor="middle" font-weight="bold">1 Describe</text><text class="s" x="62" y="194" text-anchor="middle">what I see</text><rect class="d-gold" x="118" y="90" width="104" height="120" rx="8" stroke-width="2"/><text x="170" y="116" text-anchor="middle" font-weight="bold">2 Analyze</text><text class="s" x="170" y="134" text-anchor="middle">how it works,</text><text class="s" x="170" y="149" text-anchor="middle">what it says</text><rect class="d-sage" x="226" y="30" width="104" height="180" rx="8" stroke-width="2"/><text x="278" y="56" text-anchor="middle" font-weight="bold">3 Judge</text><text class="s" x="278" y="74" text-anchor="middle">does it do</text><text class="s" x="278" y="89" text-anchor="middle">its job?</text><text class="s" x="278" y="104" text-anchor="middle">what could help?</text></svg>', alt:"Three steps rising like stairs: 1 Describe, what I see; 2 Analyze, how it works and what it says; 3 Judge, does it do its job and what could help.", cap:"Each step stands on the one before it. Judgment comes last."},
      {list:[
        "**Describe:** say only what you can see, without opinions.",
        "**Analyze:** explain how the parts work together, what people see first, and what the design seems to say.",
        "**Judge:** decide whether it does its job for its audience, give reasons, and suggest one or two changes."
      ]},
      "Why this order? If you start with “I don’t like it”, the designer stops listening, and you may miss what is really happening on the page. Describing first makes you look properly."
    ]},
    {h:"Describe and analyze", body:[
      "**Describing** is harder than it sounds, because opinions slip in. Compare:",
      {table:[["Opinion","Description"],["“The title is too small.”","“The title is about the same size as the address.”"],["“It’s messy.”","“There are five different fonts and the text blocks start at different left edges.”"],["“Nice photo!”","“A photo of two children laughing fills the top half.”"]]},
      "**Analyzing** links what you described to how the design works. Useful words are *because*, *so* and *first*: “Because the photo is the largest thing, my eye goes there first, and then down to the title.” “The five fonts make it hard to see which text belongs together.” Analysis also asks what the design seems to say: does it feel calm, urgent, playful, official? Does that fit the brief?"
    ]},
    {h:"Judge, with reasons", body:[
      "Now **judge**: does the design do its job for its audience? Check it against the brief, not against your own taste. Name what works, then what doesn’t, then suggest.",
      {table:[["Step","Sentence starters"],["Describe","I see… · At the top… · The largest thing is… · There are…"],["Analyze","My eye goes first to… because… · This makes… · It feels…"],["Judge","For [audience], this works because… · The main message gets lost because… · Could you try…? · What if…?"]]},
      {tip:"Suggestions as questions (“Could the date be bigger?”) are easier to hear than orders (“Make the date bigger”). They also leave the decision with the designer, where it belongs."}
    ]},
    {h:"Worked example: a language swap poster", body:[
      {fig:'<svg viewBox="0 0 340 260"><rect class="d-panel" x="80" y="6" width="180" height="246" stroke-width="2"/><text transform="translate(170 42) scale(1.5)" text-anchor="middle" font-weight="bold">Swap a</text><text transform="translate(170 66) scale(1.5)" text-anchor="middle" font-weight="bold">language</text><rect class="d-lup" x="100" y="82" width="64" height="40" rx="12" stroke-width="2"/><text x="132" y="107" text-anchor="middle">Hola!</text><rect class="d-gold" x="176" y="100" width="64" height="40" rx="12" stroke-width="2"/><text x="208" y="125" text-anchor="middle">Hello!</text><text x="170" y="164" text-anchor="middle">Speak 30 min in each</text><text x="170" y="180" text-anchor="middle">language. Free.</text><text x="170" y="206" text-anchor="middle" font-weight="bold">Every Tuesday · 7 p.m.</text><text class="s" x="170" y="240" text-anchor="middle">Green Door Café, 4 Mill St</text></svg>', alt:"A poster with Swap a language in large bold letters at the top, two speech bubbles saying Hola! and Hello!, a short line explaining the event, Every Tuesday 7 p.m. in bold, and the café’s name and address in small gray text at the bottom.", cap:"Poster C: a language swap evening."}
    ]},
    {h:"Poster C in three steps", body:[
      {ex:"**Describe:** “Swap a language” is in large bold letters across the top. Under it are two speech bubbles, “Hola!” and “Hello!”. A short line says you speak 30 minutes in each language and that it’s free. “Every Tuesday · 7 p.m.” is in bold. The place is at the bottom in small, light text.\n\n**Analyze:** My eye goes to the headline first, then to the bubbles, which show the idea without words. The bubbles feel friendly and make the event look relaxed. The time is easy to find. The place is the smallest and lightest text, so I found it last.\n\n**Judge:** For people who want to practice a language, this mostly works: in a few seconds you know what, how and when. But people can’t come if they can’t find the place. Could the café’s name and address be as dark and bold as the time? Also, does “Hola!” suggest it is only for Spanish? If other languages are welcome, could one more bubble show that?", label:"Worked example: a three-step critique of poster C"},
      "Notice the tone. The critique starts with what works, gives reasons, and ends with two questions the designer can act on."
    ]},
    {h:"Describe only", body:[
      {fig:'<svg viewBox="0 0 340 270"><rect class="d-rose" x="70" y="6" width="200" height="256" stroke-width="6" stroke-dasharray="4 4"/><rect class="d-panel" x="80" y="16" width="180" height="236" stroke-width="1"/><text transform="translate(170 50) skewX(-12) scale(1.7)" text-anchor="middle" font-weight="bold">WELCOME!!!</text><text transform="translate(170 74) skewX(-12)" text-anchor="middle">to our annual</text><text x="170" y="94" text-anchor="middle">School Book Fair</text><rect class="d-panel" x="110" y="104" width="120" height="64" stroke-width="1.5"/><path class="d-soft" d="M110 104 L230 168 M230 104 L110 168" stroke-width="1"/><path class="d-soft" d="M92 184 H248 M92 194 H248 M92 204 H248 M92 214 H220" stroke-width="3"/><text class="s" x="252" y="228" text-anchor="end">Thu, Oct 3, 3–6 p.m.,</text><text class="s" x="252" y="243" text-anchor="end">school hall</text></svg>', alt:"Poster D, with a thick dashed red border. WELCOME!!! is the largest text, in italic capitals. Below it, to our annual in italic, then School Book Fair in regular text, a photo box, four lines of body text, and in the bottom corner, in small gray text, Thu, Oct 3, 3 to 6 p.m., school hall.", cap:"Poster D: a school book fair."},
      {h:"Your turn 1"},
      "Look at poster D. In your notes, write **five** sentences that only describe it. No opinions: no “too”, “nice”, “bad”, “messy”. Say where things are, how big they are, and what they look like.",
      "Then check each sentence: could someone who disagrees with you about the poster still agree with this sentence? If not, it has an opinion in it.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. The largest text is “WELCOME!!!”, in italic capitals, at the top.\n2. “School Book Fair” is in regular text, smaller than “WELCOME!!!” and about the size of the body text.\n3. A photo area is in the middle, under the event name.\n4. Four lines of body text are under the photo.\n5. The date, time and place are on one line in the bottom right corner, in small gray text.\n(Also possible: a thick dashed red border runs around the edge. Three styles of text are used: bold italic, italic and regular.)", label:"Model answer to Your turn 1"},
      "If you wrote “the date is too small”, that is a judgment. The description is “the date is in small gray text in the corner”. The judgment comes later, with a reason."
    ]},
    {h:"Analyze and judge", body:[
      {h:"Your turn 2"},
      "Here is the brief for poster D: *“After seeing this, parents and children will come to the book fair on Thursday, October 3 after school.”* The poster will hang at the school gate.",
      "In your notes, write the next two steps for poster D:",
      {ol:["**Analyze:** what do people see first, second and last? What does the poster seem to say?","**Judge:** does it do its job for parents and children at the school gate? Name one thing that works, then give two suggestions as questions."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"**Analyze:** My eye goes first to the red border and “WELCOME!!!”, then to the photo, and last to the small gray line in the corner. The poster seems to say “welcome”, but not to what. The event name is small, so it is easy to miss. The three text styles make it hard to tell what is most important.\n\n**Judge:** The photo works: it shows books, so people can guess the topic. But a parent walking past at the gate might see only “WELCOME!!!”. And if people miss the small gray date and time, they can’t come, which is the poster’s purpose. Could “Book Fair” be the biggest words, in place of “WELCOME!!!”? Could “Thursday, October 3, 3–6 p.m.” move up under it, in dark bold text?", label:"Model answer to Your turn 2"},
      "The judgment is linked to the brief: parents at the gate, the date, coming after school. That is what makes it fair. Someone who likes red borders can still agree with it."
    ]},
    {h:"Receiving critique", body:[
      "Hearing critique of your own work is hard, especially at first. These habits help:",
      {list:[
        "**Listen and write it down.** Don’t answer yet.",
        "**Don’t defend or explain.** If you have to explain the design, that is useful information: the design doesn’t explain itself.",
        "**Ask questions:** “What did you see first?” “Where did you get stuck?”",
        "**Say thank you.** Someone gave you their time.",
        "**Decide later.** You don’t have to take every suggestion. Check each one against the brief, and change what helps the design do its job."
      ]},
      {key:"Critique is about the design, not about you. A design that needs work is normal. Every design needs work."}
    ]},
    {h:"Critique, then fix", body:[
      "Now critique the plain event flyer from lesson 1 in your notes, using all three steps. Then fix the one thing your judgment says matters most.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l7-s1", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: critique, then fix",
       prompt:"Write a three-step critique of the plain flyer in your notes: describe, analyze, judge. Then make only the change your judgment says matters most, and save.",
       text:"**Critique, then fix.**\n\n1. **Describe** the plain flyer in three or four sentences. No opinions.\n2. **Analyze:** what do people see first, second and last? What does it seem to say?\n3. **Judge:** for people passing by, does it do its job? What is the one biggest problem?\n4. **Fix** only that problem in the lab, and save.\n\nIf your fix makes one block cover another, you may move the other blocks to stop the overlap. That is part of the same fix. Don’t change anything else.",
       rubric:["My description has no opinion words","My analysis says what is seen first, second and last","My judgment names one main problem and links it to the flyer’s job","My change fixes that problem and nothing else (moving other blocks only to stop overlaps is fine)","After the change, the main message is easier to find"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Describe: All the text is the same size and the same font. It is centered, in one long column, from the top to the bottom of the page. There are no pictures or shapes. The background is white.\nAnalyze: Nothing comes first, so I read from the top like a letter. The event name is the first line, but it looks the same as the details. It seems to say “information”, not “come to this”.\nJudge: For people walking past, it doesn’t work: they won’t stop to read a column of equal text. The biggest problem is that the event name doesn’t stand out.\nFix: I made the event name about three times larger and bold, and left space around it.", label:"Model answer to Your turn 3"},
      "One change made a real difference. That is a useful lesson in itself: the biggest problem is often only one decision away."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with “I like it” or “I don’t like it”","Describe first, then analyze, then judge"],["Judging by your own taste","Judge against the brief and the audience"],["Giving orders: “Make it blue”","Give reasons and suggest with a question"],["Listing twenty problems","Name what works, then the one or two biggest problems"],["Defending your design while people speak","Listen, write it down, decide later"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-critique","feldman-method"]},
      "Critique appears again in Unit 14, where you run a critique session with other people."
    ]}
   ],
   try:[
    {id:"d1u1-l7-x1", after:1, type:"order", q:"Put the three steps of critique in the order this track uses.", items:[
      {t:"Describe what you see", why:"Start by looking, without opinions."},
      {t:"Analyze how the parts work together", why:"Then explain what is seen first and why."},
      {t:"Judge whether it does its job, and suggest", why:"Judgment comes last, based on the first two steps."}
    ]},
    {id:"d1u1-l7-x2", after:2, type:"sort", q:"Is each comment a description or an opinion?", buckets:["Description","Opinion"], items:[
      {t:"“The photo fills the top half of the page.”", b:0, why:"Anyone can see and check this."},
      {t:"“The colors are ugly.”", b:1, why:"That is a judgment of taste, with no reason."},
      {t:"“There are three different fonts.”", b:0, why:"It can be counted."},
      {t:"“It looks cheap.”", b:1, why:"This is an opinion. It needs analysis to become useful."},
      {t:"“The phone number is at the bottom, in small type.”", b:0, why:"It states position and size."},
      {t:"“The title is too small.”", b:1, why:"“Too” makes it a judgment. Describe its size first."}
    ]},
    {id:"d1u1-l7-x3", after:2, type:"mcq", q:"Which sentence is analysis, not description?", options:[
      {t:"“The headline is red and in capital letters.”", why:"That only describes what is there."},
      {t:"“Because the photo is the largest thing, my eye goes there before the headline.”", ok:true, why:"It explains how the parts work together, using “because”."},
      {t:"“There is a map in the bottom left corner.”", why:"That describes a position."},
      {t:"“This is the worst poster I have seen in a very, very long time, and I see a lot of them.”", why:"That is a judgment, and an unhelpful one."}
    ]},
    {id:"d1u1-l7-x4", after:3, type:"mcq", q:"What makes a judgment fair in a design critique?", options:[
      {t:"It matches what most people in the room like", why:"Popular taste isn’t the test. The brief is."},
      {t:"It is linked to the brief and the audience, with reasons", ok:true, why:"Then even someone with different taste can agree with it."},
      {t:"It is short, so the designer isn’t hurt", why:"Length isn’t the point. Reasons and kindness are."},
      {t:"It is made by the most experienced designer present, who has the last word", why:"Experience helps, but a judgment still needs reasons linked to the brief."}
    ]},
    {id:"d1u1-l7-x5", after:5, type:"mcq", q:"In the critique of poster C, what was the main problem the judgment found?", options:[
      {t:"The speech bubbles are too playful for the event", why:"The critique said the bubbles work: they show the idea and feel friendly."},
      {t:"The place is small and light, so people may not find where to go", ok:true, why:"People can’t come without the place. That links the problem to the poster’s job."},
      {t:"The headline should be in a different color, ideally a darker shade of blue", why:"The critique didn’t mention the headline color."},
      {t:"The poster has too much empty space", why:"Empty space wasn’t raised as a problem."}
    ]},
    {id:"d1u1-l7-x6", after:3, type:"match", q:"Match each sentence starter to its step.", pairs:[
      ["“At the top, I see…”","Describe","It reports what is visible."],
      ["“My eye goes first to… because…”","Analyze","It explains how the design works."],
      ["“For new members, this works because…”","Judge","It decides against the audience and purpose."],
      ["“Could you try…?”","Suggest (part of judging)","It offers a change as a question."]
    ]},
    {id:"d1u1-l7-x7", after:11, type:"mcq", q:"Sione gets critique: “I didn’t understand what the event was.” What is his best response?", options:[
      {t:"Explain the event in detail so the person understands it", why:"The poster has to explain itself. His explaining shows the poster didn’t."},
      {t:"Write it down, ask what they saw first, and thank them", ok:true, why:"Listening and asking questions turn critique into useful information."},
      {t:"Tell them they didn’t look carefully enough at the small text at the bottom", why:"Real viewers don’t look carefully. Design for them."},
      {t:"Change everything the same day", why:"He should decide calmly, against the brief, what to change first."}
    ]},
    {id:"d1u1-l7-x8", after:11, type:"mcq", q:"Why are suggestions often given as questions, such as “Could the date be bigger?”", options:[
      {t:"Because the decision then stays with the designer", ok:true, why:"The designer can check the idea against the brief and choose."},
      {t:"Because the person giving critique isn’t sure about anything they say", why:"It is not about doubt. It keeps the conversation open."},
      {t:"Because orders are against the rules of design schools", why:"There are no such rules. Questions simply work better."},
      {t:"Because a question doesn’t need a reason behind it, so it is quicker to say", why:"A good suggestion still comes from a reason in the analysis."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Critique a real design", how:["Photograph a poster, menu, sign or app screen you see this week.","Write a three-step critique: describe, analyze, judge. End with one suggestion as a question."]},
     {t:"Ask for critique", how:["Show one of your designs from this unit to someone.","Ask: “What did you see first? What would you do next?” Write the answers down without explaining anything."]},
     {t:"Reflect", how:["Which step was hardest: describing without opinions, or judging against the brief?","Did any critique surprise you? What did you decide to change?"]}
   ], proof:"A five-sentence description of poster D, a full critique of poster D, a critique and one fix of the plain flyer in the Design Lab, and one critique of a real design."},
   sources:[{t:"Human Kinetics: Feldman model of criticism (excerpt from Writing About Dance)", url:"https://us.humankinetics.com/blogs/excerpt/feldman-model-of-criticism"}]
  },
  /* ===================== LESSON 8 · Honest and accessible from day one ===================== */
  {id:"d1u1-l8", title:"Honest and accessible from day one", minutes:65,
   hook:{q:"The World Health Organization estimates how many people in the world experience significant disability. About how many is it?", options:["About 1 in 100","About 1 in 20","About 1 in 6","About 1 in 2"], answer:2,
     reveal:"**About 1 in 6:** an estimated 1.3 billion people, or 16% of the world’s population, according to the WHO. Many more people have trouble seeing or reading a design at some moment: in bright sun, on a small screen, when tired, or in a second language. Designing for them is not an extra. It is part of doing the job."},
   goals:[
     "Recognize misleading design and choose honest alternatives",
     "Explain why accessibility is part of good design, not an extra step",
     "Check four things in every design: contrast, color alone, size and words, and text for images",
     "Test a design in gray and fix text colors that don’t have enough contrast"
   ],
   learn:[
    {h:"Design has power", body:[
      {lead:"Design decides what people notice first, what they believe and what they do next. That power comes with responsibility."},
      "In 1963, the British designer Ken Garland wrote a short manifesto called *First Things First*. It was published in 1964, signed by Garland and a group of fellow designers. It asked designers to spend less effort on selling things and more on useful work: signs, books, teaching materials and public information. Updated versions followed, starting with *First Things First 2000* (published in 1999), and many designers have signed them.",
      "You don’t have to agree with every word of it to see its point. When you design, you can help people, or you can trick them. This lesson covers two habits that keep your work on the helpful side: being honest, and making your designs usable by as many people as possible. Start both on day one, not at the end."
    ]},
    {h:"Honest design", body:[
      "Design can mislead without a single false word. Size, position and color can hide what people need to know. These are common examples, with honest alternatives:",
      {table:[["Misleading","Honest"],["“FREE*” in huge letters; “*for members only” in tiny text at the bottom","State the condition next to the offer, at a readable size"],["“Last chance! Only today!” on an event that happens every week","Give the real date and how often it happens"],["A photo edited to make food or a room look much bigger or better than it is","Use real photos; edit for light and color, not to change the facts"],["A chart with a cut axis that makes a small change look huge","Show the full scale, or say clearly that it doesn’t start at zero"],["Making “Cancel” hard to find, and “Buy” bright and big","Make both choices clear; let people choose"]]},
      "The last example is a [[dark-pattern|dark pattern]]: a design that pushes people into choices they wouldn’t otherwise make. Charts that mislead are covered in {{misleading-charts}}.",
      {key:"Ask: if the people who see this knew everything I know, would they feel tricked? If yes, change the design."}
    ]},
    {h:"Accessible from day one", body:[
      "Accessibility means that people with disabilities can use a design. The WHO estimates that 1.3 billion people, about 1 in 6, experience significant disability. Some have low vision or are blind. Some see colors differently. Some have dyslexia or other reading difficulties. Some can’t hold a phone steady.",
      "Designs that work for them usually work better for everyone. A ramp built for wheelchair users also helps parents with strollers, travelers with suitcases and workers with carts. Large, clear text helps people with low vision, and also anyone reading a poster from across a street.",
      "[[inclusive-design|Inclusive design]] means designing from the start for the full range of people who might use something, and involving some of them in testing. It costs much less to design accessibly from day one than to fix a finished design."
    ]},
    {h:"Four checks for every design", body:[
      {ol:[
        "**Contrast.** Text needs enough difference in lightness from its background. The [[contrast-ratio|contrast ratio]] measures this, from 1:1 (no difference) to 21:1 (black on white). [[wcag|WCAG]] 2.2, the W3C’s accessibility standard for web content, asks for at least **4.5:1** for normal text and **3:1** for large text (at least 18 point, or 14 point bold), in success criterion 1.4.3. These are strict minimums: 4.47:1 doesn’t pass. It was written for screens, but it is a good guide for print too.",
        "**Don’t use color alone.** WCAG 2.2 also says that color must not be the only way to show information (success criterion 1.4.1, “Use of Color”). About 1 in 12 men have a [[color-vision-deficiency|color vision deficiency]], according to the US National Eye Institute; the most common type makes red and green hard to tell apart. Add words, symbols or patterns.",
        "**Size and words.** Make important text large enough for the viewing distance. Use short, plain words. If your audience reads several languages, plan space for them.",
        "**Text for images.** Online, give important images [[alt-text|alt text]]: a short description that screen readers read aloud. On paper, make sure no key fact appears only inside a picture."
      ]},
      {fig:'<svg viewBox="0 0 340 200"><text x="84" y="18" text-anchor="middle" font-weight="bold">Color only</text><text x="256" y="18" text-anchor="middle" font-weight="bold">Color + words + symbols</text><rect class="d-panel" x="6" y="28" width="156" height="120" rx="6" stroke-width="1.5"/><text x="20" y="56">Monday</text><circle class="d-sage" cx="140" cy="51" r="9" stroke-width="2"/><text x="20" y="86">Wednesday</text><circle class="d-rose" cx="140" cy="81" r="9" stroke-width="2"/><text x="20" y="116">Friday</text><circle class="d-sage" cx="140" cy="111" r="9" stroke-width="2"/><rect class="d-panel" x="178" y="28" width="156" height="120" rx="6" stroke-width="1.5"/><text x="186" y="56">Monday</text><circle class="d-sage" cx="281" cy="51" r="9" stroke-width="2"/><path class="d-ink" d="M276 51 L280 55 L286 47" stroke-width="2"/><text x="295" y="56">Open</text><text x="186" y="86">Wednesday</text><circle class="d-rose" cx="281" cy="81" r="9" stroke-width="2"/><path class="d-ink" d="M277 77 L285 85 M285 77 L277 85" stroke-width="2"/><text x="295" y="86">Full</text><text x="186" y="116">Friday</text><circle class="d-sage" cx="281" cy="111" r="9" stroke-width="2"/><path class="d-ink" d="M276 111 L280 115 L286 107" stroke-width="2"/><text x="295" y="116">Open</text><text class="s" x="84" y="172" text-anchor="middle">Green or red: open or full?</text><text class="s" x="84" y="188" text-anchor="middle">Hard for many people to tell.</text><text class="s" x="256" y="172" text-anchor="middle">The words and marks carry</text><text class="s" x="256" y="188" text-anchor="middle">the meaning; color helps.</text></svg>', alt:"Two versions of a clinic schedule. On the left, Monday, Wednesday and Friday each have only a green or red dot. On the right, the same dots have a check mark and the word Open, or a cross and the word Full.", cap:"Color can support a message, but it shouldn’t carry it alone."}
    ]},
    {h:"Worked example: a flu clinic poster", body:[
      {ex:"A pharmacy’s first poster for its flu vaccine clinic had:\n• the dates in light gray on white (contrast about 2.8:1);\n• green and red dots to show which days had free places, with no words;\n• “FREE flu shots*” at the top, and “*for people over 65 and some health conditions” in tiny print at the bottom;\n• the main text in capital letters only.\n\nThe pharmacist, Dmitri, fixed it:\n• dates in dark gray (about 7:1);\n• “Open” and “Full” next to each dot, with a check or a cross;\n• “Free flu shots for people 65 and over, and for some health conditions: ask us” at the top, at the same size as the offer;\n• normal capitals and small letters, which many people find easier to read in long text.", label:"Worked example: honest and accessible fixes"},
      "Notice that the honest fix and the accessible fixes are not in conflict with good design. The new poster is clearer for everyone, and nobody arrives at the counter feeling tricked."
    ]},
    {h:"Spot the problems", body:[
      {fig:'<svg viewBox="0 0 340 290"><rect class="d-panel" x="60" y="6" width="220" height="278" stroke-width="2"/><text transform="translate(170 40) scale(1.4)" text-anchor="middle" font-weight="bold">FREE YOGA*</text><text x="170" y="62" text-anchor="middle">in the park</text><rect class="d-lup" x="74" y="72" width="192" height="64" stroke-width="1"/><path class="d-lup" d="M74 84 L266 120 M74 104 L266 72 M74 124 L230 72 M110 136 L266 96" stroke-width="2"/><text x="170" y="110" text-anchor="middle" font-weight="bold">Last chance! Only today!</text><text class="s" x="170" y="158" text-anchor="middle">Every Sunday · 9 a.m. · Lakeside Park</text><text x="84" y="190">Beginners</text><circle class="d-sage" cx="250" cy="185" r="8" stroke-width="2"/><text x="84" y="214">Gentle</text><circle class="d-rose" cx="250" cy="209" r="8" stroke-width="2"/><text x="84" y="238">Strong</text><circle class="d-sage" cx="250" cy="233" r="8" stroke-width="2"/><text class="s" x="170" y="276" text-anchor="middle">*$5 for non-members</text></svg>', alt:"Poster E. FREE YOGA with an asterisk is the largest text. Below it, a busy striped pattern with the words Last chance! Only today! printed on top. Then, in small light text, Every Sunday, 9 a.m., Lakeside Park. Three class types, Beginners, Gentle and Strong, each with only a green or red dot. At the very bottom, in small text, *$5 for non-members.", cap:"Poster E: a yoga class in the park."},
      {h:"Your turn 1"},
      "Look at poster E. In your notes, list **five** problems. For each one, say whether it is a problem of honesty, of accessibility or both, and write a fix.",
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:[
        "**“FREE*” with the cost in tiny print** at the bottom. Honesty. Fix: “Free for members, $5 for others”, at a readable size near the top.",
        "**“Last chance! Only today!”** while the class is every Sunday. Honesty: false urgency. Fix: remove it, or say “Starts this Sunday”.",
        "**Text on a busy striped pattern.** Accessibility: the pattern makes the words hard to read. Fix: put text on a plain area, or calm the pattern behind it.",
        "**The day, time and place in small, light text.** Accessibility, and it hides key facts. Fix: dark, larger text, right under the headline.",
        "**Green and red dots with no words.** Accessibility: color alone carries the meaning, and nobody knows what red means here. Fix: add words such as “Places left” and “Full”, with a check or cross."
      ]},
      "Several of these fixes help everyone. Clear, dark facts near the top make the poster better for every passer-by."
    ]},
    {h:"Showing people fairly", body:[
      "When a design shows people, in photos or drawings, it also says who belongs. A poster for a city’s sports program that shows only young, slim men tells many others “this isn’t for you”.",
      {list:[
        "Show the real range of people the design is for: ages, body types, skin colors, abilities, families.",
        "Avoid stereotypes, such as showing only women in caring roles or only one group as experts.",
        "Use real photos with permission, or simple drawings that don’t depend on one look.",
        "When unsure, ask people from the audience how they would like to be shown."
      ]},
      "Unit 8 covers images and representing people in more depth."
    ]},
    {h:"The gray test", body:[
      {h:"Your turn 2"},
      "Contrast problems are easy to miss in color. A simple test: look at your design in gray.",
      {ol:[
        "Take a screenshot or a photo of the flyer you made in lesson 1.",
        "Open it in your phone’s photo editor and apply a black-and-white or “mono” filter. Most phones have one; the name differs between phones.",
        "Look at the gray version for five seconds. Write: Which text is easy to read? Which text almost disappears? Is any information shown only by color?"
      ]},
      "What to look for is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What to look for in Your turn 2.**",
      {list:[
        "**Text that almost disappears** in gray has low contrast in color too. Light gray, yellow, pale blue and orange text on white are common problems. So is white text on light colors.",
        "**Two colors that turn into the same gray** can’t be told apart by lightness. If they carry meaning, such as “open” and “full”, add words or symbols.",
        "**The main message should still stand out** in gray. If it doesn’t, size and position aren’t doing enough work, and color is doing too much."
      ]},
      "The gray test doesn’t give an exact ratio. For that, use a contrast checker, such as the one in the Design Lab."
    ]},
    {h:"Check and fix contrast", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"color", task:"d1u1-l8-s1", textLabel:"Your brief", t:"Your turn 3: check and fix contrast",
       prompt:"Check the contrast of four text and background pairs with the lab’s contrast checker. Note each ratio and whether it passes for normal text (at least 4.5:1). For each pair that fails, find a darker or lighter text color that passes.",
       text:"**Check and fix contrast.**\n\nCheck these four pairs (text color on background color):\n\n**A.** #999999 on #FFFFFF (gray on white)\n**B.** #1F3A5F on #FFFFFF (dark blue on white)\n**C.** #FFFFFF on #F2C200 (white on yellow)\n**D.** #5A3A22 on #FFF6E5 (dark brown on cream)\n\nFor each pair, write the ratio and “pass” or “fail” for normal text. Then fix each pair that fails by changing only the text color.",
       rubric:["I checked all four pairs and noted each ratio","I marked each pair pass or fail for normal text (4.5:1)","I fixed each failing pair by changing the text color","My fixed pairs reach at least 4.5:1","I can say in one sentence why white on yellow fails"]},
      "In the Color Studio, scroll down past the color wheel and the palette to the contrast checker. Type the text color and the background color into its two boxes.",
      "The lab gives the large-text rule in pixels: 18 point is 24 px, and 14 point is about 18.7 px. The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answers to Your turn 3.** Checkers may round a little differently.",
      {table:[["Pair","Ratio","Normal text"],["A. #999999 on white","about 2.8:1","Fail"],["B. #1F3A5F on white","about 11.5:1","Pass"],["C. white on #F2C200","about 1.7:1","Fail"],["D. #5A3A22 on #FFF6E5","about 9.5:1","Pass"]]},
      "**Fixes:** for A, a darker gray such as #595959 gives about 7:1; #767676 is about the lightest gray that passes on white, at about 4.5:1. The lab may suggest a very similar gray, such as #757575; both pass. For C, white text can’t pass on this yellow, because both are very light. Use dark text instead: #333333 on the yellow gives about 7.5:1.",
      "White on yellow fails because contrast depends on lightness, not on how different the colors look. Yellow is a very light color, so it is close to white."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Hiding conditions in small print","Put conditions next to the offer, readable"],["False urgency: “Only today!”","State the real dates"],["Light gray or yellow text because it “looks soft”","Check contrast: at least 4.5:1 for normal text"],["Red and green with no words","Add words, symbols or patterns"],["Leaving accessibility for the end","Check contrast, color, size and words from the first rough"]]}
    ]},
    {h:"Key words", body:[
      {terms:["inclusive-design","color-vision-deficiency","contrast-ratio","wcag"]},
      "Read more: [Understanding SC 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) from the W3C. Accessible slides are covered in {{accessible-slides}}."
    ]}
   ],
   try:[
    {id:"d1u1-l8-x1", after:1, type:"sort", q:"Is each design choice honest or misleading?", buckets:["Honest","Misleading"], items:[
      {t:"“Free entry” with “donations welcome” in the same size underneath", b:0, why:"The request is clear and doesn’t hide a cost."},
      {t:"“50% OFF” in huge text, and “on selected items, today only” in tiny text", b:1, why:"The conditions are hidden by size."},
      {t:"A real photo of the room, edited only to fix the light", b:0, why:"Fixing light doesn’t change the facts."},
      {t:"A bright “Accept all” button and a gray, small “Choose settings” link", b:1, why:"A dark pattern: it pushes one choice."},
      {t:"“Only 3 places left!” on a class that still has 20 places", b:1, why:"False scarcity misleads people."},
      {t:"A chart with the axis starting at zero", b:0, why:"It shows changes at their real size."}
    ]},
    {id:"d1u1-l8-x2", after:2, type:"mcq", q:"Why does designing for people with disabilities often help everyone?", options:[
      {t:"Because most people have a disability", why:"The WHO estimate is about 1 in 6, not most people. The benefits reach others too."},
      {t:"Because clear text also helps in sun, at a distance or when tired", ok:true, why:"Many limits are temporary or situational, so accessible design helps many more people."},
      {t:"Because accessible designs are always cheaper to print", why:"Cost isn’t the reason."},
      {t:"Because laws in every country say that each design, printed or digital, must be accessible", why:"Laws vary by country and type of design. The lesson’s point is about who benefits."}
    ]},
    {id:"d1u1-l8-x3", after:3, type:"mcq", q:"What minimum contrast ratio does WCAG 2.2 ask for normal-size text?", options:[
      {t:"2:1", why:"That is too low. Even large text needs at least 3:1."},
      {t:"3:1", why:"That is the minimum for large text, not normal text."},
      {t:"4.5:1", ok:true, why:"Success criterion 1.4.3 asks for at least 4.5:1 for normal text."},
      {t:"21:1", why:"That is the maximum possible (black on white), not the minimum."}
    ]},
    {id:"d1u1-l8-x4", after:3, type:"mcq", q:"A bus map shows the fast lines in red and the slow lines in green, with no other difference. What is the main problem?", options:[
      {t:"Red and green are not modern colors", why:"Fashion isn’t the problem."},
      {t:"Color alone carries the meaning, and many people can’t tell red from green", ok:true, why:"Add line patterns, labels or symbols so the meaning doesn’t depend on color."},
      {t:"Maps should always be printed only in black and white so that everyone sees the same thing", why:"Color is fine as long as it isn’t the only way to show the meaning."},
      {t:"There are too few colors", why:"More colors wouldn’t fix the problem."}
    ]},
    {id:"d1u1-l8-x5", after:3, type:"match", q:"Match each check to the problem it catches.", pairs:[
      ["Contrast","Pale text that almost disappears on its background","Low lightness difference makes text hard to read."],
      ["Don’t use color alone","Open and full days shown only by green and red dots","The meaning is lost for people who see colors differently."],
      ["Size and words","Long, small text on a poster read from across a room","Viewing distance needs larger, shorter text."],
      ["Text for images","An online flyer where the date appears only inside a picture","Screen readers can’t read text inside an image without alt text."]
    ]},
    {id:"d1u1-l8-x6", after:6, type:"mcq", q:"On poster E, why is “Last chance! Only today!” a problem?", options:[
      {t:"It is printed in bold", why:"Bold isn’t the problem. The message is false."},
      {t:"The class happens every Sunday, so the urgency is false", ok:true, why:"False urgency is a way of misleading people."},
      {t:"Posters shouldn’t use exclamation marks", why:"There’s no such rule. The issue is honesty."},
      {t:"It is too short to read, so it should be a full paragraph about the history of the class", why:"Length isn’t the issue."}
    ]},
    {id:"d1u1-l8-x7", after:11, type:"mcq", q:"Why can white text never pass the contrast check on a bright yellow background like #F2C200?", options:[
      {t:"Because yellow and white are both very light", ok:true, why:"Contrast is about lightness. Dark text on yellow works well."},
      {t:"Because yellow is a warm color and white is a cool one", why:"Warm and cool aren’t what the ratio measures."},
      {t:"Because the checker doesn’t work with yellow", why:"The checker works with any color."},
      {t:"Because WCAG has a special rule that bans yellow backgrounds on all websites", why:"There is no such rule. Yellow works with dark text."}
    ]},
    {id:"d1u1-l8-x8", after:7, type:"mcq", q:"A city is making a poster for a new swimming program for adults. Which choice of people to show fits the lesson best?", options:[
      {t:"Young, athletic swimmers, because they look attractive", why:"It tells many adults that the program isn’t for them."},
      {t:"Adults of different ages, bodies and backgrounds", ok:true, why:"It shows the real range of people the program is for."},
      {t:"No people at all, only water", why:"That avoids the problem, but it misses the chance to show adults like them that they are welcome."},
      {t:"Famous athletes from television and sports advertising campaigns", why:"It suggests the program is for experts, and may need permission to use their images."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"An honesty check", how:["Look at three ads, offers or sign-up screens this week.","For each one, write whether anything important is hidden by size, position or color."]},
     {t:"An accessibility check at home or work", how:["Choose one notice, form or sign you use often.","Apply the four checks: contrast, color alone, size and words, text for images. Write one fix."]},
     {t:"Reflect", how:["Which of the four checks did your own designs fail most often?","Did any fix make the design better for everyone?"]}
   ], proof:"Five problems found in poster E, a gray test of your starting flyer, and four contrast pairs checked and fixed in the Design Lab."},
   sources:[{t:"W3C WAI: Understanding SC 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},{t:"W3C: WCAG 2.2 is a W3C Recommendation (5 October 2023)", url:"https://www.w3.org/WAI/news/2023-10-05/wcag22rec"},{t:"WHO fact sheet: Disability and health", url:"https://www.who.int/news-room/fact-sheets/detail/disability-and-health"},{t:"National Eye Institute: Color blindness", url:"https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness"},{t:"AIGA Eye on Design: Why Ken Garland’s First Things First manifesto keeps getting updated", url:"https://eyeondesign.aiga.org/why-ken-garlands-first-things-first-manifesto-keeps-getting-updated/"}]
  },
  /* ===================== LESSON 9 · Copyright, licenses and credit ===================== */
  {id:"d1u1-l9", title:"Copyright, licenses and credit", minutes:60,
   hook:{q:"You find a great photo through an image search. It has no copyright notice. Can you use it on a flyer?", options:["Yes: no notice means it’s free","Yes, if you write the photographer’s name under it","Only if its license or its owner allows it","Yes, if you change at least 10% of it"], answer:2,
     reveal:"**Only if its license or its owner allows it.** In most countries, copyright protection is automatic: a photo is protected from the moment it is taken, with or without a © notice. The World Intellectual Property Organization (WIPO) explains this rule from the Berne Convention, which most countries have joined. Credit alone isn’t permission, and the “10% rule” is a myth."},
   goals:[
     "Explain what copyright protects, and what it doesn’t",
     "Choose images, icons and fonts you are allowed to use: your own, public domain, openly licensed or with permission",
     "Read the four Creative Commons conditions and credit a work with title, author, source and license",
     "Tell inspiration from copying, and respect other creators’ rights, including trademarks"
   ],
   learn:[
    {h:"Copyright in five facts", body:[
      {lead:"Designers use other people’s work every day: photos, icons, fonts, illustrations. Knowing the basic rules keeps you and your clients out of trouble, and it respects the people who made the work."},
      {ol:[
        "**It is automatic.** Under the Berne Convention, which most countries have joined, a work is protected as soon as it is made. No registration or © symbol is needed.",
        "**It protects expression, not ideas.** WIPO puts it this way: protection covers expressions, not ideas, procedures or methods. The idea “a poster with lanterns” is free for anyone. A particular lantern drawing is not.",
        "**It lasts a long time.** Berne countries protect most works for at least 50 years after the creator’s death, and many countries protect them for 70 years.",
        "**Credit isn’t permission.** Writing someone’s name under their photo doesn’t give you the right to use it.",
        "**Changing a work doesn’t make it yours.** Recoloring, tracing or redrawing someone’s picture usually makes a [[derivative-work|derivative work]], which also needs permission."
      ]},
      "You met copyright, fair use and Creative Commons in Digital Foundations: see {{copyright-basics}} and {{creative-commons}}. This lesson applies them to design work.",
      {warn:"This lesson explains general rules, not legal advice. Laws differ between countries. For a large or paid job, check the license carefully or ask someone who knows the law where you live."}
    ]},
    {h:"What you may use", body:[
      {list:[
        "**Your own work:** photos you took, drawings you made, text you wrote. Take care with photos of people: ask them first.",
        "**Work with permission:** a friend’s photo, if they say yes. Get the yes in writing, even a message.",
        "**[[public-domain|Public domain]] works:** works whose copyright has ended, or that were never protected. Old works are often public domain, but check the dates.",
        "**Openly licensed works:** [[creative-commons|Creative Commons]] licenses give everyone permission in advance, on stated conditions. [[cc0|CC0]] works can be used with no conditions.",
        "**Stock and “free image” sites:** each has its own license. Read it. “Free” on a website doesn’t always mean free for every use.",
        "**Fonts and app materials:** fonts come with licenses too (Unit 5). Apps that include fonts, brushes and pictures, such as ibisPaint X, set their own rules for them. Check the app’s terms before you use them in something you sell."
      ]},
      "Creative Commons licenses are built from four conditions:",
      {table:[["Condition","Meaning"],["**BY**","Give credit to the creator (in all six CC licenses)"],["**SA** (ShareAlike)","If you adapt it, share your version under the same license"],["**NC** (NonCommercial)","Only for uses not mainly aimed at money or commercial advantage"],["**ND** (NoDerivatives)","Use it only as it is: no changes or adaptations"]]}
    ]},
    {h:"Can I use this image?", body:[
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="d1l9a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="60" y="6" width="220" height="40" rx="8" stroke-width="2"/><text x="170" y="31" text-anchor="middle">Did you make it yourself?</text><path class="d-ink" d="M280 26 H312 V48" stroke-width="1.5" marker-end="url(#d1l9a)"/><text class="s" x="296" y="20" text-anchor="middle">yes</text><rect class="d-sage" x="270" y="54" width="64" height="30" rx="6" stroke-width="2"/><text x="302" y="74" text-anchor="middle">Use it</text><path class="d-ink" d="M170 46 V64" stroke-width="1.5" marker-end="url(#d1l9a)"/><text class="s" x="182" y="60">no</text><rect class="d-lup" x="30" y="68" width="230" height="40" rx="8" stroke-width="2"/><text x="145" y="93" text-anchor="middle">Public domain or CC0?</text><path class="d-ink" d="M260 88 H302 V110" stroke-width="1.5" marker-end="url(#d1l9a)"/><text class="s" x="268" y="104" text-anchor="middle">yes</text><rect class="d-sage" x="250" y="116" width="84" height="44" rx="6" stroke-width="2"/><text x="292" y="135" text-anchor="middle">Use it;</text><text class="s" x="292" y="151" text-anchor="middle">credit is kind</text><path class="d-ink" d="M145 108 V126" stroke-width="1.5" marker-end="url(#d1l9a)"/><text class="s" x="157" y="122">no</text><rect class="d-lup" x="10" y="130" width="230" height="56" rx="8" stroke-width="2"/><text x="125" y="154" text-anchor="middle">A license (CC or other)</text><text x="125" y="172" text-anchor="middle">that allows your use?</text><path class="d-ink" d="M240 158 H292 V196" stroke-width="1.5" marker-end="url(#d1l9a)"/><text class="s" x="262" y="178" text-anchor="middle">yes</text><rect class="d-sage" x="214" y="202" width="120" height="44" rx="6" stroke-width="2"/><text x="274" y="221" text-anchor="middle">Use it; follow</text><text x="274" y="238" text-anchor="middle">its conditions</text><path class="d-ink" d="M125 186 V206" stroke-width="1.5" marker-end="url(#d1l9a)"/><text class="s" x="137" y="202">no</text><rect class="d-lup" x="10" y="212" width="190" height="40" rx="8" stroke-width="2"/><text x="105" y="237" text-anchor="middle">Did the owner say yes?</text><path class="d-ink" d="M200 232 H220 V262" stroke-width="1.5" marker-end="url(#d1l9a)"/><text class="s" x="225" y="259">yes</text><rect class="d-sage" x="160" y="268" width="174" height="30" rx="6" stroke-width="2"/><text x="247" y="288" text-anchor="middle">Use it, as agreed</text><path class="d-ink" d="M60 252 V280" stroke-width="1.5" marker-end="url(#d1l9a)"/><text class="s" x="72" y="270">no</text><rect class="d-rose" x="6" y="286" width="140" height="38" rx="6" stroke-width="2"/><text x="76" y="310" text-anchor="middle">Don’t use it</text></svg>', alt:"A flowchart. Did you make it yourself? If yes, use it. If no: is it public domain or CC0? If yes, use it; credit is kind. If no: is there a license, Creative Commons or other, that allows your use? If yes, use it and follow its conditions. If no: did the owner say yes? If yes, use it as agreed. If no, don’t use it.", cap:"Four questions before you use an image. An unknown source means “no” at every step."},
      "If you can’t find where an image came from, you can’t answer the questions. Treat it as “don’t use”. Look for another image, or make your own: a simple shape or a phone photo often works better anyway."
    ]},
    {h:"Giving credit", body:[
      "When a license asks for credit, Creative Commons recommends four parts, often remembered as **TASL**: **T**itle, **A**uthor, **S**ource and **L**icense. You met this in {{attribution-tasl}}. Credit is an [[attribution]].",
      {ex:"Photo: “Lanterns at dusk” by Kofi Mensah, from Wikimedia Commons, CC BY 4.0", label:"Example credit line (invented photo)", mono:true},
      {list:[
        "**Where:** next to the image, or in a credits line at the bottom of the flyer. Small is fine, but it must be readable.",
        "**Online:** link the title to the source, and the license name to the license page.",
        "**In print:** you can’t click, so add a short web address for the source if there is room.",
        "**Changes:** if you cropped or recolored the work, and the license allows it, add “adapted” or “cropped”."
      ]},
      {tip:"Write the credit line the moment you download an image, and keep it in your notes with the file. Finding the source again a week later is much harder."}
    ]},
    {h:"Worked example: a market photo", body:[
      {ex:"Leilani is making a free flyer for her neighborhood’s Saturday market. She wants a photo of fruit stalls.\n\n• **Option 1:** a beautiful photo from an image search. The source is unknown. **Answer: no.** She can’t check who owns it.\n• **Option 2:** a photo on a free stock site. Its license allows use on flyers without credit. **Answer: yes**, but she saves a copy of the license page with the date, in case the site changes it.\n• **Option 3:** a CC BY-NC photo on a photo-sharing site. Her flyer is free and non-commercial. **Answer: probably yes**, with credit. But if a store later uses the same flyer as an ad, NC would no longer fit.\n• **Option 4:** she walks to the market on Saturday morning and takes her own photo. **Answer: yes**, and it shows the real market. She asks the stall holder before taking a photo where people’s faces show.\n\nShe chooses option 4. Her own photo is honest, free and shows the real place.", label:"Worked example: Leilani chooses an image"}
    ]},
    {h:"Allowed or not?", body:[
      {h:"Your turn 1"},
      "For each situation, write in your notes: **OK**, **OK with credit**, or **Not OK as it is**. Give one reason. Some need a careful look at the license condition.",
      {ex:"a) A photo you took of your own street.\nb) A CC BY 4.0 photo from Wikimedia Commons, on a flyer for a free concert.\nc) A CC0 icon of a bicycle.\nd) A CC BY-NC photo, on an ad for a paid cooking course run by a business.\ne) A CC BY-ND illustration, recolored to match your flyer.\nf) A drawing a friend made. She replied to your message: “Sure, use it, just put my name on it!”", label:"Your turn 1: six situations"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:[
        "**a) OK.** It is your own work. If people are clearly shown, ask them.",
        "**b) OK with credit.** CC BY allows any use with credit. Use TASL.",
        "**c) OK.** CC0 has no conditions. A credit is a kind extra, not a rule.",
        "**d) Not OK as it is.** An ad for a paid course is commercial, and NC rules that out. Ask the photographer for permission, or find another image.",
        "**e) Not OK as it is.** ND means no changes, and recoloring is a change. Use it unchanged, or ask for permission.",
        "**f) OK with credit.** She gave permission, with one condition: her name. Keep her message."
      ]}
    ]},
    {h:"Inspiration or copying?", body:[
      "Designers look at other designs all the time. That is research, and it is healthy. The line is between learning from a work and taking it.",
      {table:[["Inspiration (fine)","Copying (not fine)"],["Noticing that a poster uses one big photo and very little text, then trying that idea with your own photo","Using that poster’s photo"],["Learning a layout idea, such as a dark band for the date","Rebuilding someone’s whole design with your text in it"],["Collecting five examples to compare","Tracing someone’s illustration and calling it yours"]]},
      "Creators also have rights beyond copying. In many countries, the Berne Convention’s [[moral-rights|moral rights]] give creators the right to be named as the author and to object to changes that harm their reputation. So even when a license allows changes, don’t distort a work in a way its creator would find insulting.",
      "Some countries allow limited uses without permission, such as [[fair-use|fair use]] in the US or [[fair-dealing|fair dealing]] in the UK, Canada and other countries. These rules are narrow, they differ by country, and they rarely cover flyers or ads. Don’t rely on them for design work."
    ]},
    {h:"Copyright and trademarks", body:[
      "Copyright isn’t the only right that matters in design. WIPO describes a **trademark** as a sign that tells one business’s goods or services apart from others: a name, a logo, sometimes a slogan or a color.",
      {table:[["","Copyright","Trademark"],["Protects","A creative work, such as a photo, a drawing or a text","A sign that shows which business something comes from"],["How you get it","Automatically, when the work is made","Usually by registering it with a national office; some countries also protect marks that are only in use"],["The risk for you","Copying the work without permission","Making people think a business made, sold or supports your design"]]},
      "One logo can be protected by both. So don’t put a company’s or a club’s logo on your flyer unless they agreed, even if you redraw it yourself. A Creative Commons license on a photo doesn’t cover any logo that appears in it, either. Unit 10 says more about trademarks."
    ]},
    {h:"Write credit lines", body:[
      {h:"Your turn 2"},
      "Write a credit line in TASL form for each item, as it would appear at the bottom of a flyer. The details are invented.",
      {ex:"1. A photo called “Morning ferry” by Ana Ruiz. Found on Wikimedia Commons. License: CC BY-SA 4.0. You cropped it.\n2. An icon of a cup, by Hamid Karimi, from an icon website. License: CC BY 4.0. No title given.\n3. A photo of a mountain by your friend Sven Olsen, used with his permission. No title.", label:"Your turn 2: three items"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Photo: “Morning ferry” by Ana Ruiz, Wikimedia Commons, CC BY-SA 4.0, cropped\n2. Cup icon by Hamid Karimi, [icon website name], CC BY 4.0\n3. Photo: Sven Olsen, used with permission", label:"Model answers to Your turn 2", mono:true},
      "When there is no title, describe the work briefly (“Cup icon”). For the friend’s photo there is no license, so “used with permission” tells readers why you may use it.",
      "One more thing about item 1: Creative Commons asks you to say when you changed a work, even with a simple crop, so the credit line ends with “cropped”. CC BY-SA adds a second rule: if you share an adapted version of the photo itself, you must share it under the same license."
    ]},
    {h:"Credit on the page", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l9-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: credit where it’s due",
       prompt:"Make a small poster for a free photo walk that uses one CC BY photo. Use an image placeholder for the photo. Add a correct, readable credit line that doesn’t compete with the message.",
       text:"**Free photo walk.**\n\nThe Riverside Library runs a free photo walk for beginners.\n\n**When:** Saturday, August 9, 10 a.m. to noon.\n**Where:** meet at the library’s front door.\n**Bring:** any phone or camera.\n\n**The photo:** “Old bridge in fog” by Mei Lin, from Wikimedia Commons, license CC BY 4.0. Use an image placeholder in the lab where the photo would go.\n\nThe credit must be on the poster.",
       rubric:["The main message (free photo walk) is clearly first","The photo placeholder supports the message","The credit line has title, author, source and license","The credit is small but readable, close to the photo or at the bottom","The credit doesn’t compete with the main message"]},
      "Zoom out to phone size. Can you still read the credit if you look for it? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Top: a large photo placeholder across the full width.\nJust under the photo, at the right edge, in small text: “Photo: “Old bridge in fog” by Mei Lin, Wikimedia Commons, CC BY 4.0”.\nThen: “FREE PHOTO WALK” in large letters.\n“For beginners · bring any phone or camera”\n“Saturday, August 9, 10 a.m.–noon · Meet at the front door of Riverside Library”", label:"Model answer to Your turn 3"},
      "The credit is next to the photo, which makes clear what it refers to. It is the smallest text on the page, but still readable. That is the right balance: honest and complete, without stealing attention from the message."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Using an image because it has no © symbol","Assume it is protected; find its license or owner"],["Thinking credit makes any use OK","Credit is a condition of some licenses, not permission"],["Recoloring a CC BY-ND image","ND means no changes; use it unchanged"],["Using an NC image in an ad","NC rules out commercial use"],["Losing track of where images came from","Write the TASL line when you download"]]}
    ]},
    {h:"Key words", body:[
      {terms:["derivative-work","moral-rights","public-domain","creative-commons","cc0","attribution"]},
      "Read more: [About CC Licenses](https://creativecommons.org/share-your-work/cclicenses/) from Creative Commons, and WIPO’s [Frequently Asked Questions: Copyright](https://www.wipo.int/en/web/copyright/faq-copyright)."
    ]}
   ],
   try:[
    {id:"d1u1-l9-x1", after:0, type:"mcq", q:"Which statement about copyright is true in most countries?", options:[
      {t:"A work is protected only after it is registered with the government", why:"Under the Berne Convention, protection is automatic. Registration is optional where it exists."},
      {t:"A work is protected as soon as it is made, with or without a © notice", ok:true, why:"That is the Berne Convention rule, explained by WIPO."},
      {t:"Ideas are protected, but their expression is free for everyone to copy and reuse", why:"The reverse: expression is protected, ideas are not."},
      {t:"Copyright ends when the creator dies", why:"For most works, it lasts at least 50 years after death in Berne countries, often 70."}
    ]},
    {id:"d1u1-l9-x2", after:1, type:"match", q:"Match each Creative Commons condition to its meaning.", pairs:[
      ["BY","Give credit to the creator","It is part of all six CC licenses."],
      ["SA","Share adaptations under the same license","ShareAlike keeps adapted versions open."],
      ["NC","No uses mainly aimed at money","NonCommercial rules out commercial use."],
      ["ND","No changes or adaptations","NoDerivatives: use it as it is."]
    ]},
    {id:"d1u1-l9-x3", after:2, type:"mcq", q:"You find an image on a blog. You can’t tell who made it or what license it has. What does the flowchart say?", options:[
      {t:"Use it, but write “source unknown” under it", why:"That doesn’t give you permission. An unknown source fails every question."},
      {t:"Use it if your flyer is for a free event", why:"Free events still need permission to use someone else’s work."},
      {t:"Don’t use it; find another image or make your own", ok:true, why:"Without a known owner or license, you can’t answer any question with yes."},
      {t:"Use it after changing its colors, so it is different enough to count as a new image", why:"Changing it makes a derivative work. That still needs permission."}
    ]},
    {id:"d1u1-l9-x4", after:3, type:"order", q:"Put the four parts of a TASL credit line in order.", items:[
      {t:"Title", why:"T stands for the title: the name of the work, if it has one."},
      {t:"Author", why:"A stands for the author: who made it."},
      {t:"Source", why:"S stands for the source: where you found the work."},
      {t:"License", why:"L stands for the license that allows your use."}
    ]},
    {id:"d1u1-l9-x5", after:6, type:"mcq", q:"Bilal wants to use a CC BY-ND photo on his club’s free flyer. He plans to recolor it purple and draw the club’s mascot into it. Is that OK?", options:[
      {t:"Yes, because the flyer is free", why:"Free or not, ND forbids sharing adaptations."},
      {t:"Yes, as long as he gives credit", why:"Credit is required, but it doesn’t remove the ND condition."},
      {t:"No: ND means no adaptations, and his changes make one", ok:true, why:"He can use the photo unchanged, or ask the photographer for permission."},
      {t:"No, because CC photos can never be used on any printed flyers or posters", why:"Many CC photos can be used on flyers. Here the problem is ND."}
    ]},
    {id:"d1u1-l9-x6", after:7, type:"sort", q:"Is each action inspiration or copying?", buckets:["Inspiration","Copying"], items:[
      {t:"Noticing that good festival posters often use one big image, then trying that with your own photo", b:0, why:"You learned an approach and used your own material."},
      {t:"Tracing a famous illustrator’s drawing for your poster", b:1, why:"Tracing makes a derivative work without permission."},
      {t:"Collecting ten event flyers to compare how they show the date", b:0, why:"That is research."},
      {t:"Putting your own text into someone else’s finished layout file", b:1, why:"You are using their design itself, not an idea from it."},
      {t:"Using a dark band for the date after seeing one on a concert poster", b:0, why:"A layout idea is not protected."},
      {t:"Recoloring an artist’s pattern and selling it as your own", b:1, why:"A changed copy is still the artist’s work."}
    ]},
    {id:"d1u1-l9-x7", after:7, type:"mcq", q:"What do moral rights give creators in many countries?", options:[
      {t:"The right to be paid every time someone looks at their work", why:"That isn’t a moral right."},
      {t:"The right to be named as the author and to object to harmful changes", ok:true, why:"The Berne Convention includes both rights."},
      {t:"The right to decide which political views their audience may hold about the work they made", why:"Moral rights don’t control the audience’s views."},
      {t:"The right to ban all photos of their work in public places", why:"Moral rights are about authorship and the work’s integrity, not about banning photos."}
    ]},
    {id:"d1u1-l9-x8", after:10, type:"mcq", q:"Which credit line is complete for a CC BY photo?", options:[
      {t:"Photo: found on an image search", why:"A search engine is not the source or the author, and there is no license."},
      {t:"Photo by Ana Ruiz", why:"It gives only the author. The title, source and license are missing."},
      {t:"“Morning ferry” by Ana Ruiz, Wikimedia Commons, CC BY 4.0", ok:true, why:"It has title, author, source and license."},
      {t:"© All rights reserved, used for a free community event so no permission needed", why:"That is wrong: free events still need permission, and it gives no credit."}
    ]},
    {id:"d1u1-l9-x9", after:8, type:"mcq", q:"A local running club asks for a flyer for its charity run. The club wants a big sports-drink company’s logo on it “to look official”. The company isn’t involved. What is the main problem?", options:[
      {t:"It suggests the company supports the run, and the logo is likely a trademark", ok:true, why:"Trademarks protect signs that show which business something comes from. Ask the company, or leave the logo out."},
      {t:"Logos are always too small to read on a printed flyer", why:"Size isn’t the issue. Using the logo suggests a link that doesn’t exist."},
      {t:"It is fine as long as the designer redraws the logo by hand first", why:"Redrawing doesn’t remove trademark rights, and it still suggests the company is involved."},
      {t:"Charity events may use any company’s logo, because nobody earns money from them", why:"There is no such rule. Charity events need permission too."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Build a small image library", how:["Take five photos you could use in designs: textures, objects, your street, the sky.","Find two CC0 or CC BY images on Wikimedia Commons or another open source. Write a TASL line for each."]},
     {t:"Check a design you made before", how:["Look at a flyer, slide or post you made in the past.","For each image, can you say where it came from and why you may use it? If not, replace it."]},
     {t:"Reflect", how:["Was any rule in this lesson a surprise?","Where will you keep your credit lines from now on?"]}
   ], proof:"Six situations sorted, three credit lines, a poster with a correct credit line in the Design Lab, and a small library of images you may use."},
   sources:[{t:"WIPO: Frequently Asked Questions: Copyright", url:"https://www.wipo.int/en/web/copyright/faq-copyright"},{t:"WIPO: Summary of the Berne Convention", url:"https://www.wipo.int/en/web/treaties/ip/berne/summary_berne"},{t:"WIPO: Trademarks", url:"https://www.wipo.int/en/web/trademarks"},{t:"Creative Commons: About CC Licenses", url:"https://creativecommons.org/share-your-work/cclicenses/"},{t:"Creative Commons: Recommended practices for attribution", url:"https://wiki.creativecommons.org/wiki/Recommended_practices_for_attribution"}]
  },
  /* ===================== LESSON 10 · Baseline: redesign the plain flyer ===================== */
  {id:"d1u1-l10", title:"Practice: redesign the plain flyer", minutes:75,
   hook:{q:"Which change usually helps a plain, crowded flyer the most?", options:["Using more fonts, so it looks lively","Decorating every empty corner","Making the most important thing the biggest, and giving it space","Filling every gap with more information"], answer:2,
     reveal:"**Making the most important thing the biggest, and giving it space.** When everything is the same size, nothing comes first, and people move on. One clear main message, with room around it, does more than any decoration. In this lesson you use every step of the unit to redesign the flyer from lesson 1, then compare the two versions."},
   goals:[
     "Write a short brief and a purpose, audience and main message for the plain flyer",
     "Sketch thumbnails and choose one for a reason linked to the brief",
     "Redesign the flyer in the Design Lab, test it, and check it for honesty and accessibility",
     "Compare your final flyer with your starting flyer, using the three steps of critique"
   ],
   learn:[
    {h:"The whole unit in one flyer", body:[
      {lead:"In lesson 1 you redesigned a plain flyer without any method. Now you have one. Here is the unit as a checklist, in working order."},
      {table:[["Lesson","The habit"],["1 Design, art, decoration","Judge it by its job, not by decoration"],["2 Visual communication","Words, pictures or both? How long will people look?"],["3 Purpose, audience, message","One sentence of purpose; one main message; the facts people need"],["4 The brief","Write it down: content, deliverables, constraints"],["5 The process","Research, sketch, make, test, revise"],["6 Sketching","Many thumbnails first; choose one for a reason"],["7 Critique","Describe, analyze, judge"],["8 Honest and accessible","Contrast, color alone, size and words; no hidden conditions"],["9 Copyright and credit","Only images you may use, with credit"]]},
      "You don’t need to remember it all. The three Your turns below take you through it step by step."
    ]},
    {h:"Step 1: a short brief", body:[
      {h:"Your turn 1"},
      "Open the plain flyer in the Design Lab and read it carefully. In your notes, write a short brief for it:",
      {ol:["**Purpose:** “After seeing this, … will …”","**Audience:** who, where they see it, how long they look.","**Main message:** one short phrase.","**Must include:** every fact on the plain flyer.","**Deliverable and constraints:** one flyer, in the lab’s format; keep every fact; readable at a small size and in gray."]},
      "If the flyer leaves a question open, such as the audience, decide a sensible answer and write it down. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answer to Your turn 1.** The facts on your flyer may be different. Check the shape of your answer.",
      {ex:"Purpose: After seeing this, people who live or work nearby will come to the event.\nAudience: adults and families passing a bulletin board or a store window; they glance for a few seconds; some read slowly or in a second language.\nMain message: the event’s name, plus one word that says why to come (for example, “free”).\nMust include: event name, date, time, place, the details, what to do (the call to action).\nDeliverable and constraints: one flyer in the lab’s format; every fact kept; main message readable at phone size; passes the gray test; no color-only meaning.", label:"Model brief"},
      "Notice that the main message is short. Everything else on the flyer supports it."
    ]},
    {h:"Step 2: thumbnails", body:[
      {h:"Your turn 2"},
      "On paper, draw six frames in the flyer’s shape. Set a timer for six minutes and make six thumbnails, changing one big thing each time: what is biggest, where the main message goes, light or dark background, centered or left-aligned.",
      "Star the strongest one. Under it, write one reason linked to your brief, such as “the main message is first and the date is second”. Photograph the page.",
      "A checklist is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Checklist for Your turn 2.**",
      {list:["Are your six thumbnails really different from each other?","In your starred thumbnail, is the main message the biggest thing?","Are the date, time and place grouped together, not scattered?","Is there a clear place for the call to action?","Is your reason about the brief rather than about taste?"]},
      "If you answered no to one of these, make one more thumbnail that fixes it. It takes a minute."
    ]},
    {h:"Five starter habits", body:[
      "Later units explain type, color and layout in depth. For now, these five habits will take your flyer a long way:",
      {ol:[
        "**One main message, biggest.** Often two or three times the size of the details.",
        "**Group the facts.** Date, time and place together, as one block.",
        "**Line things up.** Choose one edge (left, or a center line) and align text blocks to it.",
        "**Leave space.** Empty space around the main message makes it stand out. Don’t fill every gap.",
        "**Keep it simple:** one or two fonts, a few colors, dark text on a light background (or the reverse) with strong contrast."
      ]},
      {fig:'<svg viewBox="0 0 340 270"><rect class="d-panel" x="8" y="8" width="150" height="230" stroke-width="2"/><text class="s" x="83" y="40" text-anchor="middle">Community Picnic</text><text class="s" x="83" y="60" text-anchor="middle">Sunday, June 8</text><text class="s" x="83" y="80" text-anchor="middle">12 noon to 4 p.m.</text><text class="s" x="83" y="100" text-anchor="middle">Willow Park, by the lake</text><text class="s" x="83" y="120" text-anchor="middle">Free. Bring a dish to</text><text class="s" x="83" y="136" text-anchor="middle">share if you can.</text><text class="s" x="83" y="156" text-anchor="middle">Games for children.</text><text class="s" x="83" y="176" text-anchor="middle">Everyone welcome.</text><text class="s" x="83" y="196" text-anchor="middle">Questions: 555-0162</text><rect class="d-panel" x="182" y="8" width="150" height="230" stroke-width="2"/><text transform="translate(194 46) scale(1.5)" font-weight="bold">Community</text><text transform="translate(194 70) scale(1.5)" font-weight="bold">Picnic</text><text x="194" y="92">Free · all welcome</text><rect class="d-gold" x="182" y="104" width="150" height="54" stroke-width="0"/><text x="194" y="126" font-weight="bold">Sunday, June 8</text><text x="194" y="146">12 noon–4 p.m.</text><text x="194" y="180" font-weight="bold">Willow Park,</text><text x="194" y="196" font-weight="bold">by the lake</text><text class="s" x="194" y="214">Games for children</text><text class="s" x="194" y="230">Questions: 555-0162</text><text x="83" y="260" text-anchor="middle" font-weight="bold">Before</text><text x="257" y="260" text-anchor="middle" font-weight="bold">After</text></svg>', alt:"Two versions of a flyer for an example event, a community picnic. Before: every line is the same small size, centered in one long column. After: Community Picnic is large and bold at the top left, followed by Free, all welcome; the date and time are together in a colored band; the place is in bold; the smaller details are below, all lined up on the left edge.", cap:"An example event. The same facts, with the five habits applied."},
      "In the “after” version, the name comes first, then the reason to come (free), then the date in a band, then the place. Everything lines up on the left. The empty space on the right isn’t wasted: it makes the name stand out."
    ]},
    {h:"Step 3: make it", body:[
      "Now redesign the plain flyer for real. Keep your brief and your starred thumbnail next to you. This is the same task as in lesson 1, and the lab will let you compare your starting version and your final one with a slider.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u1-l1-s0-after", start:"flyer-plain", textLabel:"Your brief", t:"Final task: redesign a plain event flyer",
       prompt:"Redesign the plain event flyer so that people notice it and understand it quickly. Keep every fact on it. Change how the facts look and where they go. Spend about 20 minutes, then save.",
       text:"**Final task: a plain event flyer.**\n\nThis is the same flyer as in lesson 1. Use your brief from Your turn 1 and your starred thumbnail from Your turn 2.\n\n**Your task:** make it better. Keep every fact. You may change sizes, positions, colors, fonts and spacing, and you may add shapes.\n\nBefore you save, check: the five-second test, the gray test, and honest, readable text. When you save, the lab shows your starting version and this one with a slider, so you can compare them.\n\nIf a bigger title covers the date or another block, the lab warns you. Move the block down or make the title a little smaller.",
       rubric:["Every fact from the plain flyer is still on my version","Someone could tell what the event is in about three seconds","The date, time and place are easy to find","It is clear what people should do next","I saved my design in the lab"]},
      "Then do a five-second test with someone, or the step-back test. If the test shows one big problem, fix it and save again.",
      "If you made your lesson 1 flyer on another device, the lab can’t find it here. Do the task anyway, and compare it with a screenshot of your first flyer, or with your notes. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Main message: the event name in large bold type at the top left, on two lines, with “Free” just under it.\nFacts: the date and time together in a colored band across the flyer; the place in bold under the band.\nDetails: two short lines in smaller type, lined up on the left.\nCall to action: “Just come along” at the bottom, in bold.\nChecks: in the gray test, the name and the date band still stand out; the text color reaches more than 7:1 on the background; nothing important is shown only by color.\nFive-second test: my tester said the event name, “free” and “Sunday”.", label:"Model answer to Your turn 3"},
      "Your flyer may look very different from this model and still be excellent. Judge it by the rubric and by your tests, not by how close it is to the model."
    ]},
    {h:"Step 4: compare", body:[
      "Open the comparison in the Design Lab, or put the two flyers side by side. In your notes, use the three steps of critique on **each** version:",
      {ol:["**Describe:** what is biggest? Where are the date, time and place? How many fonts and colors?","**Analyze:** what do people see first, second and last? What does it seem to say?","**Judge:** does it do its job for its audience? What is better in the final version, and why?"]},
      "Then answer one more question: **which habit from this unit made the biggest difference?** Write it down. That is the habit to keep.",
      {ex:"Start: all the text was centered and almost the same size. I made the event name pink and added stars in the corners. In the five-second test, my brother remembered “stars” and “something on Sunday”.\nFinal: the event name is three times larger and at the top. The date, time and place are in one block. The stars are gone. My brother remembered the name, “free” and the date.\nBiggest difference: writing the main message first, and making it the biggest thing. The stars were decoration; they took attention from the message.", label:"Example comparison from a learner"}
    ]},
    {h:"Keep going", body:[
      "If your two flyers look similar, that is useful information too. Real change usually shows after several projects, not one. Each unit of this track starts and ends with a small task like this one, so you can watch your skills grow.",
      "Next, the track looks at where today’s design ideas came from (Unit 2), and then at the building blocks every design uses: point, line, shape, space, contrast and hierarchy (Unit 3). Your flyer will keep improving as you learn them.",
      {tip:"Keep both flyers. In the capstone unit at the end of the track, you will compare your Unit 1 flyer with your best work."}
    ]},
    {h:"Common mistakes in practice", body:[
      {table:[["Mistake","Better"],["Skipping the brief because “I know the flyer already”","Write the short brief first; it shapes every choice"],["Going straight to the lab","Six thumbnails first"],["Judging the comparison by which one you like","Use describe, analyze, judge, linked to the brief"],["Fixing everything after the test","Fix the biggest problem first"],["Feeling disappointed by the starting flyer","It is a starting point; that is its job"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-brief","key-message","thumbnail-sketch","five-second-test","design-critique"]},
      "These five come up in every design job. The rest of the unit’s words are in the glossary."
    ]}
   ],
   try:[
    {id:"d1u1-l10-x1", after:0, type:"match", q:"Match each step of this lesson to the habit it uses.", pairs:[
      ["Writing purpose, audience and main message","Lesson 3: purpose, audience, message","It decides what goes first."],
      ["Drawing six quick layouts","Lesson 6: thumbnails","Thumbnails give you many cheap ideas before you choose one."],
      ["Showing the flyer for five seconds","Lesson 5: testing","It shows what strangers notice."],
      ["Checking the flyer in gray","Lesson 8: accessibility","It shows contrast problems."]
    ]},
    {id:"d1u1-l10-x2", after:2, type:"mcq", q:"Which main message is best for a flyer about a free community picnic?", options:[
      {t:"“Welcome, everyone, to a very special day for all of us!”", why:"It doesn’t say what the event is."},
      {t:"“Community Picnic: free”", ok:true, why:"It names the event and the main reason to come."},
      {t:"“Sunday, June 8, 12 noon to 4 p.m., Willow Park, by the lake”", why:"These are facts. They support the main message but aren’t it."},
      {t:"“Bring a dish to share if you can”", why:"A useful detail, but not what people must get first."}
    ]},
    {id:"d1u1-l10-x3", after:5, type:"sort", q:"Does each choice follow the five starter habits?", buckets:["Follows the habits","Breaks them"], items:[
      {t:"The event name is three times the size of the details", b:0, why:"The one main message is the biggest thing."},
      {t:"The date is at the top, the time in the middle and the place at the bottom", b:1, why:"The facts should be grouped together."},
      {t:"All text blocks line up on the left edge", b:0, why:"All the blocks line up on one edge."},
      {t:"Five different fonts for five lines", b:1, why:"One or two fonts are enough."},
      {t:"Empty space around the main message", b:0, why:"Space makes the main message stand out."},
      {t:"Light yellow text on a white background", b:1, why:"The contrast is too weak, so the text almost disappears in the gray test."}
    ]},
    {id:"d1u1-l10-x4", after:5, type:"mcq", q:"Look at the “before” and “after” flyers in the part “Five starter habits”. What changed most?", options:[
      {t:"The facts: the “after” version has new information", why:"The facts are the same. Only how they look and where they go changed."},
      {t:"The order and size of the text", ok:true, why:"The name is biggest, and the facts are grouped and lined up on the left. The facts themselves are the same."},
      {t:"The “after” version uses decoration in every corner", why:"It has no decoration. The colored band groups the date and time."},
      {t:"The “after” version is centered, like the “before” one", why:"It is aligned on the left, not centered."}
    ]},
    {id:"d1u1-l10-x5", after:7, type:"mcq", q:"Your five-second tester remembers “a big orange star” but not the event. What should you do first?", options:[
      {t:"Make the event name bigger and the star smaller, then test again", ok:true, why:"The decoration is louder than the message. Fix that one problem first."},
      {t:"Add a second star on the other side so that the flyer looks more balanced to the eye", why:"More decoration would make the problem worse."},
      {t:"Ask the tester to look again, more carefully", why:"Real viewers look for only a few seconds."},
      {t:"Start again from a blank page", why:"That is usually not needed. Fix the biggest problem first."}
    ]},
    {id:"d1u1-l10-x6", after:8, type:"mcq", q:"When you compare your two flyers, which sentence is a judgment linked to the brief?", options:[
      {t:"“I like the colors of the second one more.”", why:"That is taste, not a judgment linked to the brief."},
      {t:"“The second one has the date in a band.”", why:"That is a description."},
      {t:"“In the second, passers-by see the name and date first, as the purpose needs.”", ok:true, why:"It links what people see to the flyer’s purpose."},
      {t:"“The first one is bad, and the second one is much, much better in every single way.”", why:"A judgment with no reason helps nobody."}
    ]},
    {id:"d1u1-l10-x7", after:8, type:"mcq", q:"Your starting and final flyers look quite similar. What is the most useful way to see this?", options:[
      {t:"Design is not for you, so stop", why:"One project rarely shows big change. Skills grow over many projects."},
      {t:"It is useful: compare them and choose one habit to practice", ok:true, why:"The comparison tells you what to work on next."},
      {t:"The lab must have saved the wrong version of the first flyer, so check the settings", why:"Similar results are normal after one unit."},
      {t:"You should redo every lesson in this unit before going on to Unit 2", why:"That is not needed. Choose one habit and keep going."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Redesign a real notice", how:["Choose a real notice, flyer or sign at home, at work or in your building. Don’t use one with personal details on it.","Write a short brief, make six thumbnails, and rebuild it in the Design Lab.","Test both versions for five seconds on someone. Write what they remembered."]},
     {t:"Make something for someone", how:["Offer to make a small flyer or post for a friend, a club or a neighbor.","Use the whole process: brief, thumbnails, make, test, revise, and only images you may use."]},
     {t:"Reflect", how:["Which habit from this unit made the biggest difference to your flyer?","Which step do you still want to skip? Why?","What would you like to learn next: type, color or layout?"]}
   ], proof:"A brief and six thumbnails for the plain flyer, a final flyer saved in the Design Lab next to your starting flyer, and a written comparison of the two."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. The whole chapter, as a review of the process you use in this practice lesson."}]
  }
  ],
  cpBank:[
   {id:"d1u1-cp01", lesson:"d1u1-l1", level:2, q:"A train station paints yellow footprints on the floor that lead to the ticket office. How should you judge them?", options:[
     {t:"By whether they look beautiful on the floor", why:"Looks matter, but this is design. Its test is whether it works."},
     {t:"By whether travelers find the ticket office more easily", ok:true, why:"They have a job, so they are judged by the job."},
     {t:"By what feelings they express about travel", why:"That is a test for art."},
     {t:"By how much paint they used, compared with other ways of marking the route", why:"Cost isn’t the test of whether a design works."}
   ]},
   {id:"d1u1-cp02", lesson:"d1u1-l2", level:2, q:"A museum’s audio-guide sign uses only a headphones symbol. Many visitors walk past it. What is the most likely fix?", options:[
     {t:"Add short words such as “Free audio guide” next to the symbol", ok:true, why:"Words make the learned symbol clear and say why it matters."},
     {t:"Make the symbol rotate", why:"Movement attracts attention but doesn’t explain the meaning."},
     {t:"Remove the symbol", why:"The symbol helps; it just needs support."},
     {t:"Move the sign to a less busy place in the museum so it is less crowded", why:"Fewer people would see it."}
   ]},
   {id:"d1u1-cp03", lesson:"d1u1-l3", level:2, q:"Which is the best main message for a poster about a free flu-shot day?", options:[
     {t:"“Health matters!”", why:"It is too vague: it doesn’t say what is offered."},
     {t:"“Free flu shots, Saturday, November 4”", ok:true, why:"It names the offer and the day."},
     {t:"“Our pharmacy has served the town for 30 years and cares about every one of you”", why:"That is background, not the main message."},
     {t:"“Call us”", why:"A call to action without the message."}
   ]},
   {id:"d1u1-cp04", lesson:"d1u1-l4", level:2, q:"A brief says: “Deliverable: something for social media.” What is the problem?", options:[
     {t:"Nothing; that is clear enough", why:"It doesn’t say format, size or how many."},
     {t:"It is vague: which platform, what size, how many images, which file type?", ok:true, why:"A deliverable should say exactly what to hand over."},
     {t:"Social media designs don’t need a brief, because they are quick to change", why:"Every design job benefits from a brief."},
     {t:"Deliverables belong in the purpose part of a brief, not in their own part", why:"They have their own part."}
   ]},
   {id:"d1u1-cp05", lesson:"d1u1-l5", level:2, q:"Ji-woo finished her flyer and is sure it’s clear. What should she do before printing 200 copies?", options:[
     {t:"Print them; she knows it best", why:"Knowing it best is the reason she can’t test it alone."},
     {t:"Do a five-second test with one or two people who haven’t seen it", ok:true, why:"A quick test can catch problems before printing."},
     {t:"Add more decoration to be safe", why:"Decoration doesn’t make it clearer."},
     {t:"Make three completely new versions from the start and print all of them", why:"Testing the current one is faster and more useful."}
   ]},
   {id:"d1u1-cp06", lesson:"d1u1-l6", level:2, q:"Which set of sketches best fits the thumbnail stage?", options:[
     {t:"One large, shaded drawing with every detail", why:"It is too detailed, and there are too few sketches."},
     {t:"Eight small, rough layouts, each changing one big thing", ok:true, why:"Many quick, different ideas are what thumbnails are for."},
     {t:"Three copies of the same layout in different colors", why:"Color changes don’t create new layout ideas."},
     {t:"A finished digital file ready to send to the client for approval", why:"That is a comp."}
   ]},
   {id:"d1u1-cp07", lesson:"d1u1-l7", level:2, q:"Which comment follows the order describe, analyze, judge?", options:[
     {t:"“It’s bad. The photo is too big and the colors are too dark. Change both of them before Friday.”", why:"It starts with a judgment and gives no reasons."},
     {t:"“The photo fills half the page. My eye goes there before the event name. For passers-by, the name may be missed. Could it be larger?”", ok:true, why:"It describes, analyzes, then judges with a suggestion."},
     {t:"“I love the photo! It’s the best thing on the poster, and the colors are really beautiful.”", why:"It shares only a feeling."},
     {t:"“Could it be larger?”", why:"It is a suggestion with no description or reason."}
   ]},
   {id:"d1u1-cp08", lesson:"d1u1-l8", level:2, q:"Which text color passes WCAG’s 4.5:1 minimum on a white background?", options:[
     {t:"#999999 (light gray), about 2.8:1", why:"It is too light to pass 4.5:1."},
     {t:"#767676 (mid gray), about 4.5:1", ok:true, why:"It just reaches the minimum for normal text."},
     {t:"#F2C200 (yellow), about 1.7:1", why:"Yellow is very light."},
     {t:"#BBBBBB (pale gray), about 1.9:1", why:"It is far too light: 1.9:1 is far below 4.5:1."}
   ]},
   {id:"d1u1-cp09", lesson:"d1u1-l8", level:3, q:"A gym poster shows only slim young men lifting weights, for a program “for all adults”. What is the main problem?", options:[
     {t:"The photo is too large", why:"Size isn’t the issue."},
     {t:"It tells many adults that the program isn’t for them", ok:true, why:"Showing a range of people matches the real audience."},
     {t:"Gyms should never use photos", why:"Photos are fine; the choice of people matters."},
     {t:"The poster should use more colors to attract more attention from people walking past", why:"Color doesn’t solve who feels welcome."}
   ]},
   {id:"d1u1-cp10", lesson:"d1u1-l9", level:2, q:"You want to use a CC BY-SA photo, cropped, on a free event flyer. What must you do?", options:[
     {t:"Nothing, because the flyer is free and the photo is openly licensed", why:"BY still requires credit."},
     {t:"Give TASL credit, note the crop, and share any adapted photo under CC BY-SA", ok:true, why:"That follows both BY and SA."},
     {t:"Ask the government’s copyright office for permission first", why:"The license already gives permission on its conditions."},
     {t:"Use it only as it is, without any cropping at all", why:"SA allows changes; that would be ND."}
   ]},
   {id:"d1u1-cp11", lesson:"d1u1-l9", level:2, q:"Is the idea “a poster with one big photo and very little text” protected by copyright?", options:[
     {t:"Yes, by whoever used it first", why:"Ideas and general approaches are not protected."},
     {t:"No: ideas are free; only particular expressions are protected", ok:true, why:"You can use the idea with your own photo and text."},
     {t:"Only if the idea is written down and dated", why:"Writing an idea down doesn’t make the idea itself protected."},
     {t:"Yes, unless you first pay a small fee to a national design association", why:"There is no such fee."}
   ]},
   {id:"d1u1-cp12", lesson:"d1u1-l10", level:2, q:"When comparing your starting and final flyers, what is the best final question to answer?", options:[
     {t:"Which one did I spend more time on?", why:"Time doesn’t show what improved."},
     {t:"Which habit from the unit made the biggest difference?", ok:true, why:"That tells you what to keep doing."},
     {t:"Which one has more colors?", why:"More colors isn’t a measure of quality."},
     {t:"Which one would my favorite designer like more, and why?", why:"Taste isn’t the test; the brief is."}
   ]}
  ],
  codex:[
   {id:"what-is-design", title:"What design is: design, art and decoration", aka:["design vs art","visual communication","graphic design","communication design"], tags:["design","visual design","basics"],
    summary:"How design differs from art and decoration, and how visual communication and graphic design fit together.",
    levels:{
     starter:[
      "Design is planning something to do a job for particular people. A fire-exit sign, a bus schedule and a medicine label are all designs. Each one is judged by a simple test: do the right people notice it, understand it and act on it?",
      "Art mainly expresses an idea or a feeling. Viewers can take their time, and each may see something different. Decoration mainly makes a surface pleasant, like flowers around the edge of a card.",
      "Real pieces often mix all three. A festival poster can have an illustration (art), a border (decoration) and careful choices about what is biggest and where things go (design).",
      {key:"Ask “what is it for, and for whom?” That question tells design apart from art and decoration."}
     ],
     builder:[
      "**Visual communication** is any message people understand by seeing it: signs, maps, charts, photos, icons, screens and moving images. **Graphic design** is one part of it: the planned arrangement of type, images, color and space so that a message reaches particular people. Graphic designers often combine the work of photographers and illustrators.",
      "The American book designer W. A. Dwiggins is often credited with the term “graphic design”, which he used in 1922; a few earlier uses have been found. The term came into wide use over the following decades. Many schools now prefer **communication design**, because the work includes screens and motion as well as print.",
      "Design work is often grouped by what it makes: identity and branding, layout and publications, information design, wayfinding, screens, and motion. One designer may do several kinds.",
      "Because design has a job, “good design” means good for that job: the audience can notice it, understand it and act. Looking good helps people stop and trust a design, but it is not enough on its own."
     ],
     pro:[
      "The line between art and design is a matter of emphasis, not a wall. Posters, book covers and album covers have long been collected as art. Some artists use the methods of design, and some designers work with great personal style. In practice, the useful question for any piece is which parts serve which aim.",
      "Words, pictures and symbols each carry messages in different ways. Words can be exact but depend on language and reading time. Symbols are fast but learned: a red circle with a slash means “not allowed” only to people who have learned it. Standards such as ISO 7010 for safety signs exist so that the same symbols are used in many countries. When a message matters, or the audience reads many languages, a symbol plus short words is usually the strongest choice.",
      "Designers also think about the audience moment: how long people look and from where. A bus-stop poster gets seconds from a few steps away; a menu gets minutes in the hand. The same facts need different designs for each moment."
     ]
    },
    related:["purpose-audience-message","design-process-loop","slide-design","chart-types"],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.1 “Introduction”", note:"Communication design as visual messages for an audience."}],
    sources:[{t:"University of Cincinnati Libraries: W. A. Dwiggins", url:"https://libapps.libraries.uc.edu/exhibits/williammorris/influence-in-private-press/w-a-dwiggins/"}],
    checked:"2026-12"},
   {id:"purpose-audience-message", title:"Purpose, audience and message in design", aka:["design purpose","target audience","main message","call to action"], tags:["design","planning","brief"],
    summary:"The three questions to answer before designing anything: why, for whom, and what to say.",
    levels:{
     starter:[
      "Before you choose a color or a font, answer three questions. **Purpose:** what should change for people after they see the design? **Audience:** who are they, where do they see it, and how long do they look? **Message:** what must they understand?",
      "Write the purpose as one sentence: “After seeing this, [these people] will [know / feel / do] [one thing].” Write the message as one short main message, plus the facts people need, plus one call to action.",
      {key:"Purpose, audience and message decide what is biggest, what goes first and what you leave out."}
     ],
     builder:[
      "Common purposes are to inform, to persuade, to invite people to act, to instruct and to identify. Many designs do two, but one is usually the main purpose. A clear purpose names the people and a result you could check, and it tells you what to leave out.",
      "The audience is never “everyone”. Describe the people and their moment: a passer-by at a bulletin board has a few seconds; a customer reading a menu has minutes; someone scrolling a feed has a second or two on a small screen. Note anything that makes reading harder: distance, poor light, small screens, tired eyes, a second language.",
      "The message has layers. The **main message** is the one thing people should get even if they read nothing else. The **facts** are usually what, when, where, cost, who it is for and how to take part. The **call to action** is the one thing to do next. Extras, such as a friendly line or a picture, are welcome as long as they don’t push the message aside."
     ],
     pro:[
      "Facts about an audience should lead to questions, not conclusions. “Older adults” may suggest checking text size and contrast. It doesn’t mean “they don’t use phones”. The most reliable way to know an audience is to ask a few of its members and to test with them.",
      "Purpose and audience also decide the medium and size. A message for drivers needs very few words and very large type; a message for people waiting at a counter can carry more detail. When a design has several audiences, such as residents who read different languages, plan the layout so the shared parts (symbols, numbers, dates) do most of the work and the language-specific parts have room.",
      "A quick check before making anything: can you say the purpose in one sentence, describe the audience moment in one more, and write the main message in under ten words? If not, the design will struggle to decide what comes first."
     ]
    },
    related:["what-is-design","design-brief-guide","purpose-and-audience","presentation-planning"],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.1 “Introduction”", note:"How research and clear goals shape the message."}],
    checked:"2026-12"},
   {id:"design-brief-guide", title:"Writing a design brief", aka:["creative brief","design brief","deliverables","constraints"], tags:["design","planning","clients"],
    summary:"What goes in a short design brief, how to turn a vague request into one, and why constraints help.",
    levels:{
     starter:[
      "A design brief is a short written description of a design job: what it must do, for whom, and within which limits. It can be half a page. It guides your choices while you work, and it prevents arguments later, because everyone agreed on it at the start.",
      "When someone asks for “something eye-catching”, don’t guess. Ask: “Who should notice it, where, and what should they do next?” Write the answers down. That is the start of a brief.",
      {key:"A few questions before you start save hours of redesign later."}
     ],
     builder:[
      "A useful brief has eight parts: **background**, **purpose**, **audience**, **message and content** (the main message and everything that must appear), **deliverables** (exactly what you hand over: format, size, file type, how many), **constraints** (deadline, budget, printing, colors, languages, accessibility), **success** (how you will know it worked) and **approval and contact** (who decides).",
      "Good questions for a vague request: What should people do after seeing it? Who do you most want to reach, and where will they see it? If people remember one thing, what should it be? What must be on it? Printed, online or both, and what size? When do you need it? Who gives the final yes?",
      "Watch for warning signs in a brief: an audience of “everyone”, several main messages, constraints that contradict each other (a huge logo, lots of empty space and 24 class times), no deadline and no single approver. Raise them before you design."
     ],
     pro:[
      "Constraints narrow the field of choices, which makes the remaining decisions clearer. Black-and-white printing points to strong lightness contrast and no color-coded meaning. A small format points to fewer words and one strong message. Readers in several languages point to symbols, numbers and room for translations. A short deadline points to a simple layout.",
      "The success line is the most often skipped part, and one of the most useful. It links the design to the purpose in a way you can check (“at least 30 people come”), and it gives you a fair way to judge the result later, separate from taste.",
      "For your own projects, write a self-brief of six lines: purpose, audience, main message, must-include content, deliverable, constraints. It takes five minutes and makes every later step faster."
     ]
    },
    related:["purpose-audience-message","design-process-loop"],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.4 “Research”", note:"The part “A Problem Well-stated is Half-solved”."}],
    checked:"2026-12"},
   {id:"design-process-loop", title:"The design process: research, sketch, make, test, revise", aka:["design process","Double Diamond","iteration","five-second test"], tags:["design","process","testing"],
    summary:"A simple loop for any design job, the Double Diamond model, and fast ways to test with real people.",
    levels:{
     starter:[
      "Designers don’t make one perfect design in one go. They work in a loop: **research** the brief, the audience and the place; **sketch** many ideas; **make** the best one; **test** it with real people; **revise** what the test showed. Then they go around again. Repeating the loop is called iteration.",
      "The fastest test is the five-second test. Show your design to someone who hasn’t seen it for five seconds, hide it, and ask what they remember. If they remember the main message, good. If they remember a decoration or nothing, the design needs work.",
      {key:"Explore before you choose, and test with people before you call it finished."}
     ],
     builder:[
      "The UK’s Design Council describes the process as a **Double Diamond**: Discover, Define, Develop and Deliver. In each diamond, you first open out (many possibilities), then narrow (one choice). The first diamond finds the right problem; the second finds the right solution. The Design Council’s team, led by Richard Eisermann, began sharing the model in 2004.",
      "The textbook *Graphic Design and Print Production Fundamentals* uses four steps: define, research, develop concepts and implement solutions.",
      "For small jobs, research can take 20 minutes: read the brief again, visit or picture the place, collect five similar examples to learn from, and ask two people from the audience one question. Other quick tests: view the design at its real size and distance, and view it in gray to check contrast."
     ],
     pro:[
      "Revise one change at a time while you learn, starting with the biggest problem the test showed. If you change many things at once, you can’t tell which change helped. Keep numbered versions, so you can compare and go back.",
      "Two or three testers catch most large problems in a simple design. Write down their words exactly, and don’t explain the design while testing: if it needs explaining, that is the finding.",
      "Know when to stop: when the design meets the brief and tests show that people get the main message and the facts. Perfection isn’t the goal. A design that works, finished on time, is."
     ]
    },
    related:["design-sketching","design-critique-method","design-brief-guide"],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.2 “Design Research and Concept Generation”", note:"Define, research, develop concepts and implement solutions."}],
    sources:[{t:"Design Council: History of the Double Diamond", url:"https://www.designcouncil.org.uk/our-resources/the-double-diamond/history-of-the-double-diamond/"}],
    checked:"2026-12"},
   {id:"design-sketching", title:"Sketching for design: thumbnails, roughs and comps", aka:["thumbnails","thumbnail sketch","rough layout","comprehensive layout","comp"], tags:["design","sketching","process"],
    summary:"How designers sketch many quick ideas, the three stages from thumbnail to comp, and a simple sketch alphabet anyone can use.",
    levels:{
     starter:[
      "A design sketch is a way to think, not a drawing to show people. Small, fast, rough sketches let you try an idea in a minute and throw it away if it doesn’t work.",
      "You only need a few marks: a box with an X for a picture, a thick zigzag for a headline, thin lines for text, a rounded box for a button, a circle for an icon, a stick figure for a person, and an arrow for order. Add word labels whenever a drawing would take too long.",
      {key:"Many small sketches first, then choose one for a reason linked to the brief."}
     ],
     builder:[
      "*Graphic Design and Print Production Fundamentals* describes three stages. **Thumbnails** are small, simple sketches with minimal detail, made for the designer’s own use, where quantity matters. **Roughs** are larger, cleaner versions of the best thumbnails that test form, type and composition; the textbook suggests three to five for a chosen concept. **Comps** (comprehensive layouts) are as close as possible to the final design, usually digital, and are shown to the client for approval.",
      "To make thumbnails differ from each other, change one big thing each time: what is biggest, where the main message goes, how many pictures, the alignment, a light or dark background, a tall or wide format.",
      "Habits that help people who think they can’t draw: draw all the empty frames first, use a thick pen, use a ruler if you like, set a timer of one minute per thumbnail, don’t erase, and label with words."
     ],
     pro:[
      "Bill Buxton, in *Sketching User Experiences* (2007), argues that sketches should be cheap and plentiful, and should suggest and explore rather than close off design. A sketch that looks too finished invites comments about details instead of ideas.",
      "Roughs often reveal problems that thumbnails hide, especially with real text: a long event name needs more lines than the sketch allowed. Finding this at the rough stage, while changes are cheap, is part of the point.",
      "Digital sketching works the same way. In a drawing app such as ibisPaint X, put a photo of your paper thumbnails on one layer, lower its opacity, and draw a clean rough on a new layer above it. Then hide the photo layer."
     ]
    },
    related:["design-process-loop","what-is-design"],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.5 “Develop Concepts”", note:"Thumbnails, roughs and comps."}],
    checked:"2026-12"},
   {id:"design-critique-method", title:"Design critique: describe, analyze, judge", aka:["critique","feedback on design","Feldman method","crit"], tags:["design","critique","feedback"],
    summary:"A three-step method for useful, fair feedback on any design, and how to receive critique of your own work.",
    levels:{
     starter:[
      "A design critique checks whether a design does its job for its audience and suggests how to improve it. It is not about liking or disliking.",
      "Use three steps, in order. **Describe** only what you see (“The title is about the same size as the address”). **Analyze** how it works (“Because the photo is largest, my eye goes there first”). **Judge** whether it does its job, with reasons, and suggest a change as a question (“Could the date be larger?”).",
      {key:"Describe, then analyze, then judge. Judgment comes last and is linked to the brief."}
     ],
     builder:[
      "The steps come from the art educator Edmund Feldman, who proposed four stages for looking at art: description, analysis, interpretation and evaluation, done in order, with judgment at the end. Design teachers often shorten this to three steps and fold interpretation (what the work seems to say) into analysis.",
      "Sentence starters help. Describe: “I see… At the top… The largest thing is…”. Analyze: “My eye goes first to… because… It feels…”. Judge: “For [audience], this works because… The main message gets lost because… Could you try…?”",
      "A fair judgment is checked against the brief and the audience, so that someone with different taste could still agree with it. Name what works before what doesn’t, and focus on the one or two biggest problems."
     ],
     pro:[
      "Receiving critique is a skill too. Listen and write the comments down; don’t defend or explain the design, because a design that needs explaining has already shown a problem; ask questions such as “What did you see first?”; say thank you; and decide later, against the brief, which suggestions to use.",
      "Self-critique works best with some distance: wait an hour, view the design at its real size, or look at it in gray. Then write the three steps as if the design were someone else’s.",
      "In group critiques, agree on the brief first and keep comments about the work, not the person. Suggestions phrased as questions keep the decision with the designer."
     ]
    },
    related:["design-process-loop","what-is-design"],
    sources:[{t:"Human Kinetics: Feldman model of criticism", url:"https://us.humankinetics.com/blogs/excerpt/feldman-model-of-criticism"}],
    checked:"2026-12"},
   {id:"design-ethics-accessibility", title:"Honest and accessible design", aka:["design ethics","accessibility","inclusive design","First Things First"], tags:["design","ethics","accessibility","WCAG"],
    summary:"How design can mislead, how to avoid it, and four accessibility checks to use on every design from the first sketch.",
    levels:{
     starter:[
      "Design decides what people notice and believe, so it can help or trick them. Honest design doesn’t hide conditions in tiny print, invent urgency (“Only today!” on a weekly event) or make one choice bright and the other hard to find.",
      "Accessible design works for people with disabilities, and usually works better for everyone. The WHO estimates that about 1.3 billion people, about 1 in 6, experience significant disability.",
      "Four checks for every design: enough **contrast** between text and background; meaning that doesn’t depend on **color alone**; text **size and words** that suit the distance and the readers; and **text for images** online.",
      {key:"Check honesty and accessibility from the first sketch, not at the end."}
     ],
     builder:[
      "WCAG 2.2, the W3C’s accessibility standard for web content (a W3C Recommendation since October 2023), asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text (at least 18 point, or 14 point bold). It also says color must not be the only way to show information. These rules were written for screens, but they are a good guide for print.",
      "Color alone fails many people: the US National Eye Institute says about 1 in 12 men have a color vision deficiency, most often making red and green hard to tell apart. Add words, symbols or patterns.",
      "A quick test is the gray test: turn a photo of the design black and white. Text that almost disappears has low contrast; two colors that become the same gray can’t carry different meanings. For exact ratios, use a contrast checker."
     ],
     pro:[
      "In 1963 the British designer Ken Garland wrote the *First Things First* manifesto, published in 1964 and signed by a group of fellow designers. It asked designers to put more effort into useful public work and less into selling. Updated versions followed, starting with *First Things First 2000* (published in 1999).",
      "Inclusive design means designing from the start for the full range of people who might use something, and testing with some of them. It also covers representation: the people shown in images tell viewers who belongs, so show the real range of the audience and avoid stereotypes.",
      "Contrast depends on lightness, not hue. White on bright yellow fails (about 1.7:1) because both are light; dark gray on the same yellow passes easily. On white, #767676 is about the lightest gray that reaches 4.5:1."
     ]
    },
    related:["accessible-slides","document-accessibility","misleading-charts","what-is-design"],
    sources:[{t:"W3C WAI: Understanding SC 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},{t:"WHO fact sheet: Disability and health", url:"https://www.who.int/news-room/fact-sheets/detail/disability-and-health"},{t:"National Eye Institute: Color blindness", url:"https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness"}],
    checked:"2026-12"},
   {id:"reuse-in-design", title:"Using other people’s work in design", aka:["image licenses","copyright for designers","Creative Commons for designers","credit lines"], tags:["design","copyright","licenses"],
    summary:"How designers choose images, icons and fonts they may use, read Creative Commons conditions, and give credit.",
    levels:{
     starter:[
      "Most photos, drawings and icons you find online are protected by copyright, even without a © notice. You may use a work if you made it, if the owner gives permission, if it is in the public domain, or if its license allows your use.",
      "Credit alone isn’t permission, and changing a picture doesn’t make it yours. If you can’t find where an image came from, don’t use it. Take your own photo or draw a simple shape instead.",
      {key:"Know where every image came from, and why you may use it."}
     ],
     builder:[
      "Under the Berne Convention, protection is automatic and lasts for most works at least 50 years after the creator’s death (often 70). WIPO notes that it protects expressions, not ideas: a layout idea is free, a particular illustration is not.",
      "Creative Commons licenses combine four conditions: **BY** (give credit), **SA** (share adaptations under the same license), **NC** (no uses mainly aimed at money) and **ND** (no changes). CC0 has no conditions. Stock sites, fonts and app materials each have their own licenses, so read them.",
      "Credit openly licensed work with **TASL**: title, author, source and license. Put the credit next to the image or in a credits line, small but readable. Write the credit line the moment you download the file."
     ],
     pro:[
      "Recoloring, tracing or redrawing a work usually creates a derivative work, which needs permission unless the license allows adaptations. ND forbids sharing them; SA allows them on condition that you share your version under the same license. Creative Commons also asks you to say when you changed a work, even with a simple crop.",
      "The Berne Convention also gives creators moral rights: the right to claim authorship and to object to changes that would harm their honor or reputation. Even when a license allows changes, avoid distorting a work in ways its creator would find insulting.",
      "Exceptions such as fair use (US) and fair dealing (UK, Canada and others) are narrow and differ by country; they rarely cover flyers, packaging or ads. For paid or large jobs, keep a copy of each license with the date, and check local law. This is general information, not legal advice.",
      "Copyright is not the same as a trademark. Copyright protects creative works automatically. A trademark, in WIPO’s words, is a sign that distinguishes one business’s goods or services from others; protection usually comes from registration. A logo can be protected by both, and a Creative Commons license on a photo doesn’t cover a logo that appears in it."
     ]
    },
    related:["copyright-basics","creative-commons","attribution-tasl"],
    sources:[{t:"WIPO: Frequently Asked Questions: Copyright", url:"https://www.wipo.int/en/web/copyright/faq-copyright"},{t:"WIPO: Summary of the Berne Convention", url:"https://www.wipo.int/en/web/treaties/ip/berne/summary_berne"},{t:"WIPO: Trademarks", url:"https://www.wipo.int/en/web/trademarks"},{t:"Creative Commons: About CC Licenses", url:"https://creativecommons.org/share-your-work/cclicenses/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"design", term:"Design", def:"Planning something so that it does a job for particular people. A design is judged by whether those people notice it, understand it and can act on it.", codex:"what-is-design"},
   {id:"fine-art", term:"Art", def:"Work made mainly to express an idea, a feeling or a view of the world. It is judged by what it makes people think and feel, not by a practical job.", codex:"what-is-design"},
   {id:"decoration", term:"Decoration", def:"Patterns, borders and ornaments that make a surface or object more pleasant. Decoration carries no message of its own.", codex:"what-is-design"},
   {id:"visual-communication", term:"Visual communication", def:"Any message people understand by seeing it: signs, maps, charts, photos, icons, screens and moving images.", codex:"what-is-design"},
   {id:"graphic-design", term:"Graphic design", def:"The planned arrangement of type, images, color and space so that a message reaches particular people. Also called communication design.", codex:"what-is-design"},
   {id:"information-design", term:"Information design", def:"Design that organizes facts so people can find and use them: schedules, forms, instructions, charts and diagrams.", codex:"what-is-design"},
   {id:"wayfinding", term:"Wayfinding", def:"Signs, maps and other design that help people find their way through a place, such as a station, a hospital or a city.", codex:"what-is-design"},
   {id:"intended-audience", term:"Intended audience", def:"The particular people a design is made for, including where they see it and how long they look. It is never simply “everyone”.", codex:"purpose-audience-message"},
   {id:"design-brief", term:"Design brief", def:"A short written description of a design job: its purpose, audience, message, content, deliverables, constraints, success measure and who approves it.", codex:"design-brief-guide"},
   {id:"deliverable", term:"Deliverable", def:"The exact thing a designer hands over at the end of a job, with its format, size, file type and number, such as “one A5 flyer as a PDF”.", codex:"design-brief-guide"},
   {id:"design-constraint", term:"Constraint", def:"A limit on a design job, such as a deadline, budget, printing method, required colors, languages or accessibility needs.", codex:"design-brief-guide"},
   {id:"design-process", term:"Design process", def:"The series of steps designers follow from a brief to a finished design. This track uses research, sketch, make, test and revise.", codex:"design-process-loop"},
   {id:"iteration", term:"Iteration", def:"Going around the design loop again: making, testing and revising a design several times to improve it.", codex:"design-process-loop"},
   {id:"double-diamond", term:"Double Diamond", def:"A model of the design process from the UK’s Design Council, with four stages: Discover, Define, Develop and Deliver. Each diamond first opens out, then narrows.", codex:"design-process-loop"},
   {id:"five-second-test", term:"Five-second test", def:"A quick test: show a design to someone for five seconds, hide it, and ask what they remember. It shows what a fresh viewer notices first.", codex:"design-process-loop"},
   {id:"thumbnail-sketch", term:"Thumbnail", def:"A small, quick, simple sketch made to explore a design idea. Designers make many of them before choosing one.", codex:"design-sketching"},
   {id:"rough-layout", term:"Rough", def:"A larger, cleaner sketch of a chosen idea, used to test sizes, positions and how the text fits.", codex:"design-sketching"},
   {id:"comprehensive-layout", term:"Comp", def:"Short for comprehensive layout: a version as close as possible to the final design, usually digital, shown for approval.", codex:"design-sketching"},
   {id:"design-critique", term:"Design critique", def:"A careful look at whether a design does its job for its audience, in three steps (describe, analyze, judge), with reasons and suggestions.", codex:"design-critique-method"},
   {id:"feldman-method", term:"Feldman method", def:"A way of looking at art proposed by the art educator Edmund Feldman: description, analysis, interpretation and evaluation, in that order.", codex:"design-critique-method"},
   {id:"inclusive-design", term:"Inclusive design", def:"Designing from the start for the full range of people who might use something, including people with disabilities, and testing with some of them.", codex:"design-ethics-accessibility"},
   {id:"color-vision-deficiency", term:"Color vision deficiency", def:"Difficulty telling some colors apart, often called color blindness. The most common type makes red and green hard to distinguish.", codex:"design-ethics-accessibility"},
   {id:"derivative-work", term:"Derivative work", def:"A new work based on an existing one, such as a recolored, traced or translated version. It usually needs the original owner’s permission.", codex:"reuse-in-design"},
   {id:"moral-rights", term:"Moral rights", def:"Creators’ rights to be named as the author and to object to changes that harm their reputation. The Berne Convention includes them.", codex:"reuse-in-design"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u1-q01", lesson:"d1u1-l1", level:1, q:"What is the main aim of design, as this unit uses the word?", options:[
     {t:"To express the designer’s personal feelings", why:"That is closer to the main aim of art."},
     {t:"To do a job for particular people", ok:true, why:"Design is planned for a purpose and an audience."},
     {t:"To make any surface look more pleasant", why:"That describes decoration."},
     {t:"To use as many colors and shapes as the page can hold", why:"Quantity isn’t the aim. The job is."}
   ]},
   {id:"d1u1-q02", lesson:"d1u1-l1", level:1, q:"How is decoration usually judged?", options:[
     {t:"By whether people can act on its message quickly", why:"Decoration has no message to act on. That test fits design."},
     {t:"By whether it looks good and suits its place", ok:true, why:"Decoration aims to make a surface pleasant."},
     {t:"By how much it sells for at an auction", why:"Price isn’t the test the lesson uses."},
     {t:"By how many people can read it from far away", why:"That is a design test for signs and posters."}
   ]},
   {id:"d1u1-q03", lesson:"d1u1-l1", level:2, q:"Hana paints a bright mural on a café wall. It includes the café’s opening hours in small letters inside the pattern. Customers keep asking when the café opens. What is the problem?", options:[
     {t:"The mural is art, so it shouldn’t contain any text", why:"Art and text can mix. The problem is that the hours don’t do their job."},
     {t:"The decoration hides information that has a job to do", ok:true, why:"The hours are design content. They need to be readable, not lost in the pattern."},
     {t:"Murals are always a bad idea for cafés", why:"Murals can be great. The issue is the hours."},
     {t:"Customers should look at the mural more carefully before asking the staff", why:"Design should work for people as they are, in a hurry."}
   ]},
   {id:"d1u1-q04", lesson:"d1u1-l1", level:2, q:"Which item is mainly design?", options:[
     {t:"A pattern of waves printed on a beach towel", why:"That is decoration."},
     {t:"A sculpture of a dancer in a city square", why:"That is art."},
     {t:"The dose instructions on a bottle of children’s medicine", ok:true, why:"Parents must read and follow them correctly: a clear job."},
     {t:"A watercolor painting of a sunset over the sea, hung in a hallway", why:"That is art."}
   ]},
   {id:"d1u1-q05", lesson:"d1u1-l1", level:3, q:"Two lost-cat notices have the same facts. Notice X has a flowery border and a small photo. Notice Y has “LOST CAT” in large letters, a big photo and a large phone number. Which statement is best?", options:[
     {t:"X is better because it looks friendlier and more cared for", why:"Looking cared for helps, but X hides what people need: the cat and the number."},
     {t:"Y, because passers-by can recognize the cat and call quickly", ok:true, why:"Y’s choices help the notice do its job."},
     {t:"They are equal, because both notices give exactly the same facts", why:"The facts are the same, but the results are different. How facts look changes whether they work."},
     {t:"Neither works, because notices should only have words", why:"Photos help people recognize a lost animal."}
   ]},
   {id:"d1u1-q06", lesson:"d1u1-l1", level:1, q:"What does this unit say about drawing talent?", options:[
     {t:"It is needed before you can start learning design", why:"The unit says the opposite."},
     {t:"It is not needed; design is mostly looking, choosing, arranging and testing", ok:true, why:"These skills can be learned step by step."},
     {t:"Only people who already draw well can make good flyers and posters", why:"Simple shapes and clear choices are enough."},
     {t:"It can only be learned as a child, so adults should start with drawing classes", why:"Adults can learn to sketch for design, as lesson 6 shows."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u1-q07", lesson:"d1u1-l2", level:1, q:"What is visual communication?", options:[
     {t:"Any message people understand by seeing it", ok:true, why:"Signs, charts, photos, icons and screens all count."},
     {t:"Only printed posters and magazines", why:"It includes screens, signs and much more."},
     {t:"Only messages without words", why:"Many visual messages use words."},
     {t:"Another name for advertising on posters and screens", why:"Advertising is one small part of it."}
   ]},
   {id:"d1u1-q08", lesson:"d1u1-l2", level:1, q:"What does a graphic designer mainly do?", options:[
     {t:"Takes all the photos for a project and edits them for print and screens", why:"Photographers do that. A designer may use their photos."},
     {t:"Plans how type, images, color and space work together for a purpose", ok:true, why:"That is the core of graphic design."},
     {t:"Prints the finished posters on large machines", why:"That is printing work."},
     {t:"Writes the computer code for every website that a company builds", why:"That is web development, a different job."}
   ]},
   {id:"d1u1-q09", lesson:"d1u1-l2", level:2, q:"A city puts up signs and maps that help visitors walk from the train station to the museum. Which kind of design work is this?", options:[
     {t:"Identity and branding", why:"Identity makes an organization recognizable. This helps people find their way."},
     {t:"Motion", why:"These signs don’t move."},
     {t:"Wayfinding", ok:true, why:"Wayfinding helps people find their way through a place."},
     {t:"Layout and publications", why:"That covers flyers, menus and magazines."}
   ]},
   {id:"d1u1-q10", lesson:"d1u1-l2", level:2, q:"A gym wants a sign in the locker room: “Please wipe the machines after use.” Members speak many languages. What is the best approach?", options:[
     {t:"Words only, in the local language, in small polite text", why:"Many members may not read it quickly."},
     {t:"A simple symbol of wiping a machine, with short words in the main languages", ok:true, why:"The symbol works fast; the words remove doubt."},
     {t:"A large photo of the gym’s logo", why:"The logo doesn’t carry the message."},
     {t:"A long paragraph about hygiene and the reasons for the rule, so members understand it fully", why:"That is too slow for a sign people glance at."}
   ]},
   {id:"d1u1-q11", lesson:"d1u1-l2", level:1, q:"Why do many schools now use the term “communication design”?", options:[
     {t:"Because graphic design is no longer taught at most universities", why:"It is still taught; the terms overlap."},
     {t:"Because the work now includes screens and moving images as well as print", ok:true, why:"The newer term covers a wider range of media."},
     {t:"Because the term “graphic design” is protected by law in many countries", why:"There is no such law."},
     {t:"Because design no longer uses any pictures at all", why:"Pictures are still central to design."}
   ]},
   {id:"d1u1-q12", lesson:"d1u1-l2", level:3, q:"A new app uses an icon of a small house for “Home”. In testing, some older users tap it to find their address settings. What does this show?", options:[
     {t:"The users are wrong and need training before they use the app", why:"Testing shows how real people read the icon. That is useful information."},
     {t:"Symbols are learned, so a label such as “Home” may be needed", ok:true, why:"A short word under the icon removes the doubt."},
     {t:"Icons should never be used in apps", why:"Icons are useful; they just may need words."},
     {t:"The icon must be made bigger and brighter", why:"Size doesn’t change what an icon means to people."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u1-q13", lesson:"d1u1-l3", level:1, q:"Which sentence pattern does the lesson suggest for a purpose?", options:[
     {t:"“This design is about [topic], and it will be shown at [place] in [month].”", why:"That names a topic, not a purpose."},
     {t:"“After seeing this, [these people] will [know / feel / do] [one thing].”", ok:true, why:"It names the people and the result."},
     {t:"“I want this design to look [style] and feel [mood].”", why:"Style comes later; it isn’t a purpose."},
     {t:"“The client likes [color], so the design will use [color].”", why:"That is a preference, possibly a constraint."}
   ]},
   {id:"d1u1-q14", lesson:"d1u1-l3", level:1, q:"What is a call to action?", options:[
     {t:"The biggest headline on a page", why:"The headline is usually the main message."},
     {t:"The one thing people should do next, such as “Sign up at…”", ok:true, why:"It tells people how to act on the message."},
     {t:"A phone call from a client asking for changes", why:"That isn’t what the term means."},
     {t:"Any picture of a person doing something active, such as running", why:"A picture can support a call to action, but it isn’t one."}
   ]},
   {id:"d1u1-q15", lesson:"d1u1-l3", level:2, q:"Oluwaseun’s poster says: “Book club! Join us for great books and good company!” What is the most important thing missing?", options:[
     {t:"A picture of books", why:"A picture is nice, but it is not essential."},
     {t:"When and where the club meets, and how to join", ok:true, why:"Without these facts, nobody can come."},
     {t:"A longer list of the books the club has read in the past few years", why:"That is extra, not essential."},
     {t:"An exclamation mark", why:"It already has two."}
   ]},
   {id:"d1u1-q16", lesson:"d1u1-l3", level:2, q:"Which audience note is the most useful for designing a parking sign?", options:[
     {t:"“Drivers.”", why:"It is too vague: it doesn’t describe their moment."},
     {t:"“Drivers moving slowly, reading for two seconds from 10 meters away.”", ok:true, why:"It tells you about time and distance, which decide size and how much text."},
     {t:"“People who like cars and read car magazines, both young and old.”", why:"Their taste doesn’t matter much for a parking sign."},
     {t:"“Everyone in the city, of every age and background.”", why:"“Everyone” isn’t a useful audience."}
   ]},
   {id:"d1u1-q17", lesson:"d1u1-l3", level:3, q:"A community center plans a poster for a free tax-help day. The organizer says: “Our audience is immigrants, so we only need pictures.” What is the best response?", options:[
     {t:"Agree, and remove all text", why:"Dates, times and places need words or numbers. Pictures alone can’t say them."},
     {t:"Treat it as a question: ask which languages people read, and test with a few of them", ok:true, why:"Facts about an audience should lead to questions, not stereotypes."},
     {t:"Use long text in the local language only, since that is the official language", why:"That may exclude the very people the poster is for."},
     {t:"Make the poster as small as possible, so it fits on more bulletin boards around town", why:"Size doesn’t answer the language question."}
   ]},
   {id:"d1u1-q18", lesson:"d1u1-l3", level:2, q:"On a flyer, which should usually be largest?", options:[
     {t:"The phone number for questions", why:"It is important, but it is usually a supporting fact."},
     {t:"The main message", ok:true, why:"People should get it even if they read nothing else."},
     {t:"The organizer’s logo", why:"Usually smaller; people care about the event first."},
     {t:"A decorative border", why:"Decoration shouldn’t compete with the message."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u1-q19", lesson:"d1u1-l4", level:1, q:"What is a design brief?", options:[
     {t:"A short written description of a design job and its limits", ok:true, why:"It guides choices and prevents arguments later."},
     {t:"The finished design file that you send to the client at the end", why:"That is a deliverable."},
     {t:"A quick sketch of the main idea, made before the real design", why:"That is a thumbnail."},
     {t:"A bill sent to the client after the job is finished", why:"That is an invoice."}
   ]},
   {id:"d1u1-q20", lesson:"d1u1-l4", level:2, q:"Which line belongs in the “constraints” part of a brief?", options:[
     {t:"“After seeing this, parents will sign up for swimming lessons.”", why:"That is the purpose."},
     {t:"“Must be printed in black and white by Friday.”", ok:true, why:"Printing and deadline are limits."},
     {t:"“At least 20 new sign-ups.”", why:"That is a success measure."},
     {t:"“One A4 poster as a PDF file, plus a square image for the club’s social media page.”", why:"That describes the deliverables."}
   ]},
   {id:"d1u1-q21", lesson:"d1u1-l4", level:2, q:"Tomasz’s client says: “Make it pop.” What should he ask?", options:[
     {t:"“Pop for whom, where, and what should they do after seeing it?”", ok:true, why:"It turns a vague word into an audience and a purpose."},
     {t:"“Do you like neon colors, or do you prefer softer ones?”", why:"That guesses at a style before knowing the job."},
     {t:"“Can I use a template from a free website for this?”", why:"A template doesn’t answer what the design must do."},
     {t:"“How many fonts and colors do you want me to use on the poster?”", why:"Fonts are a design decision, made later."}
   ]},
   {id:"d1u1-q22", lesson:"d1u1-l4", level:3, q:"A brief asks for a flyer that is “for everyone”, with six main messages and no deadline. What is the most likely result if the designer just starts?", options:[
     {t:"A clear, focused flyer, finished quickly", why:"Without a focus or deadline, that is unlikely."},
     {t:"A crowded flyer and several rounds of redesign", ok:true, why:"Vague briefs usually lead to crowded designs and repeated changes."},
     {t:"A flyer the client approves at once, without any changes", why:"Without agreement on the main message, approval is hard."},
     {t:"No difference: briefs don’t affect the result", why:"Briefs strongly shape the result."}
   ]},
   {id:"d1u1-q23", lesson:"d1u1-l4", level:1, q:"How can constraints help a designer?", options:[
     {t:"They remove some choices, which makes the remaining choices clearer", ok:true, why:"For example, black-and-white printing points to strong contrast."},
     {t:"They let the designer ignore the brief", why:"Constraints are part of the brief."},
     {t:"They always make the design more colorful and more exciting to look at", why:"Constraints can limit color."},
     {t:"They aren’t helpful; they only slow the work", why:"The lesson shows how they guide decisions early."}
   ]},
   {id:"d1u1-q24", lesson:"d1u1-l4", level:2, q:"A friend sends: “Can you make a poster for my garage sale on Saturday?” Which question is most urgent?", options:[
     {t:"“What is the address, and what time does it start?”", ok:true, why:"Without these facts, nobody can come."},
     {t:"“What is your favorite color?”", why:"Taste comes later."},
     {t:"“Do you want a serif or a sans-serif font?”", why:"That is a design decision, not a question for the client now."},
     {t:"“Would you like a border around the poster, or would you prefer to leave the edges plain?”", why:"Decoration is not urgent."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u1-q25", lesson:"d1u1-l5", level:1, q:"What is iteration in design?", options:[
     {t:"Making one design and never changing it", why:"That is the opposite of iteration."},
     {t:"Repeating the loop of making, testing and revising", ok:true, why:"Each round makes the design better."},
     {t:"Copying a design from another designer and changing it a little", why:"That is copying, not iteration."},
     {t:"Printing many copies of the same design", why:"That is production."}
   ]},
   {id:"d1u1-q26", lesson:"d1u1-l5", level:1, q:"What are the four stages of the Double Diamond?", options:[
     {t:"Define, Design, Develop, Distribute", why:"Close, but the first stage is Discover and the last is Deliver."},
     {t:"Discover, Define, Develop, Deliver", ok:true, why:"Those are the Design Council’s four stages."},
     {t:"Research, sketch, make, test", why:"Those are four of this track’s five loop steps."},
     {t:"Explore, Choose, Build, Launch", why:"These describe a process, but they are not the Design Council’s stage names."}
   ]},
   {id:"d1u1-q27", lesson:"d1u1-l5", level:2, q:"How do you run a five-second test?", options:[
     {t:"Look at your own design for five seconds and decide if you like it", why:"You already know your design. Test with someone else."},
     {t:"Show it to someone for five seconds, hide it, and ask what they remember", ok:true, why:"That shows what a fresh viewer notices."},
     {t:"Send it to five people by message and wait for their written comments on it", why:"That is a different kind of feedback."},
     {t:"Spend five seconds on each part of the design while you are making it", why:"That isn’t a test with a viewer."}
   ]},
   {id:"d1u1-q28", lesson:"d1u1-l5", level:2, q:"Why should you save version 1 before revising?", options:[
     {t:"So you can compare versions and go back if a change makes things worse", ok:true, why:"Versions show which changes helped."},
     {t:"Because the lab deletes unsaved work every hour", why:"That isn’t the reason given."},
     {t:"Because clients always want to see version 1 first", why:"Clients don’t always want that. The reason is your own comparison."},
     {t:"Because version 1 is always the best one in the end, as research has shown", why:"That is not true. Later versions are usually better."}
   ]},
   {id:"d1u1-q29", lesson:"d1u1-l5", level:3, q:"Fatima tests her poster. Three people remember the photo of a cake, but not the date of the bake sale. What is the best next step?", options:[
     {t:"Replace the cake photo with a bigger one", why:"That would make the photo even louder."},
     {t:"Make the date larger and higher, and test again", ok:true, why:"Fix the biggest problem, then check whether it worked."},
     {t:"Add the date in three more places", why:"Repeating it in small text won’t help as much as one clear, large date."},
     {t:"Stop testing and print it, since people liked the cake", why:"The test showed a problem with the poster’s job."}
   ]},
   {id:"d1u1-q30", lesson:"d1u1-l5", level:1, q:"Which is a sensible small-job research step?", options:[
     {t:"Visit or picture the place where the design will be seen", ok:true, why:"The place tells you about light, distance and competition."},
     {t:"Copy a design you like exactly", why:"Copying is not research, and it may break copyright."},
     {t:"Skip research and go straight to the final design", why:"A little research makes the rest faster."},
     {t:"Survey a thousand people about their favorite colors before starting", why:"That is far too much for a flyer, and it asks the wrong question."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u1-q31", lesson:"d1u1-l6", level:1, q:"What is a thumbnail sketch?", options:[
     {t:"A small, quick, simple sketch made to explore an idea", ok:true, why:"Thumbnails are many, fast and rough."},
     {t:"A detailed, finished drawing shown to clients for their approval", why:"That is closer to a comp."},
     {t:"A small preview photo of a file or video in an app", why:"In this lesson, the word means a design sketch."},
     {t:"A sketch drawn with your thumb on a phone screen", why:"The name comes from its small size, not from how it is drawn."}
   ]},
   {id:"d1u1-q32", lesson:"d1u1-l6", level:2, q:"In a sketch, what does a box with an X through it usually mean?", options:[
     {t:"Delete this part", why:"It doesn’t mean that in layout sketches. There, it usually means “a picture goes here”."},
     {t:"An image goes here", ok:true, why:"It shows the size and place of a picture."},
     {t:"A button", why:"A button is usually a rounded box."},
     {t:"This idea is wrong and should not be used", why:"It is a standard mark for an image area."}
   ]},
   {id:"d1u1-q33", lesson:"d1u1-l6", level:2, q:"Ana has made six thumbnails, but all six have the headline at the top and a photo below. What should she change?", options:[
     {t:"Nothing: six thumbnails is enough", why:"The number is fine, but they aren’t different ideas."},
     {t:"Change one big thing in some, such as what is biggest", ok:true, why:"Real variety gives real choices."},
     {t:"Add more detail and color to each one, so they look finished", why:"Detail doesn’t create new ideas."},
     {t:"Choose the neatest one and move on to the digital version", why:"She hasn’t explored enough yet."}
   ]},
   {id:"d1u1-q34", lesson:"d1u1-l6", level:1, q:"What is a comp (comprehensive layout)?", options:[
     {t:"A competition between several designers who all want the same job", why:"That is not what “comp” means in design. Here, a comp is a detailed layout that shows how the final piece will look."},
     {t:"A version close to the final design, shown for approval", ok:true, why:"It comes after thumbnails and roughs."},
     {t:"The first tiny sketch of an idea, made in a minute", why:"That is a thumbnail."},
     {t:"A list of the fonts and colors a design uses", why:"That isn’t what the term means."}
   ]},
   {id:"d1u1-q35", lesson:"d1u1-l6", level:2, q:"Which habit helps most if you feel you can’t draw?", options:[
     {t:"Erasing until each line is perfect", why:"It slows you down. Thumbnails can be messy."},
     {t:"Drawing all the empty frames first, then filling them quickly", ok:true, why:"Empty frames make it easy to start, and speed keeps you from detail."},
     {t:"Waiting until you feel inspired", why:"A timer works better than waiting."},
     {t:"Drawing every object realistically so that no one can misread what each part is", why:"Labels in words are faster and clearer."}
   ]},
   {id:"d1u1-q36", lesson:"d1u1-l6", level:3, q:"Kenji builds his thumbnail in the Design Lab. The real event name is much longer than the zigzag he drew, and the layout breaks. What does this show?", options:[
     {t:"Sketching was a waste of time, and he should have started in the lab", why:"The sketch gave him a plan; the rough found the problem early."},
     {t:"Roughs help find problems with real text while changes are still cheap", ok:true, why:"That is one reason for a rough stage."},
     {t:"He should shorten the event’s real name", why:"The facts come first. Adjust the layout."},
     {t:"He should always draw the full text in every thumbnail", why:"Thumbnails should stay quick. The rough is where real text goes in."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u1-q37", lesson:"d1u1-l7", level:1, q:"What is the aim of a design critique?", options:[
     {t:"To show who in the group has the best taste in design", why:"Taste isn’t the test."},
     {t:"To check whether a design does its job, and help improve it", ok:true, why:"Critique serves the design and its audience."},
     {t:"To list everything that is wrong with it", why:"A good critique also names what works, and focuses on the biggest problems."},
     {t:"To decide whether the designer is talented enough for the job", why:"Critique is about the design, not the person."}
   ]},
   {id:"d1u1-q38", lesson:"d1u1-l7", level:2, q:"Which comment is a description?", options:[
     {t:"“The headline is weak.”", why:"“Weak” is a judgment."},
     {t:"“The headline is about the same size as the body text.”", ok:true, why:"It reports what anyone can see."},
     {t:"“I don’t like the colors or the font very much.”", why:"That is a feeling."},
     {t:"“It should be more modern, like the posters in the city.”", why:"That is a judgment and a vague suggestion."}
   ]},
   {id:"d1u1-q39", lesson:"d1u1-l7", level:1, q:"Why does judgment come last in a critique?", options:[
     {t:"So you look carefully first and base your judgment on what you saw", ok:true, why:"Describing and analyzing first make the judgment fair."},
     {t:"Because judgment is not important", why:"It matters; it just needs a base."},
     {t:"Because designers don’t like hearing judgments", why:"That isn’t the reason."},
     {t:"Because there is never enough time left at the end of a meeting", why:"Order isn’t about time."}
   ]},
   {id:"d1u1-q40", lesson:"d1u1-l7", level:2, q:"Which suggestion is phrased best?", options:[
     {t:"“Make the date red.”", why:"It is an order with no reason."},
     {t:"“Could the date be larger? I found it last, and people need it to come.”", ok:true, why:"It gives a reason and leaves the choice with the designer."},
     {t:"“Everything is wrong.”", why:"It is not specific, and it doesn’t help."},
     {t:"“Use the same style as my favorite poster from last year’s summer festival.”", why:"That is taste, not a reason linked to the brief."}
   ]},
   {id:"d1u1-q41", lesson:"d1u1-l7", level:3, q:"Priya receives critique: “I wasn’t sure if this event was free.” She wants to explain that the price is in the small text at the bottom. What should she do?", options:[
     {t:"Explain it, so the person understands", why:"Explaining shows the poster doesn’t explain itself."},
     {t:"Thank them, note it, and consider making the price clearer", ok:true, why:"The comment shows a real problem in the design."},
     {t:"Ignore it, because the information is there", why:"Information people can’t find doesn’t do its job."},
     {t:"Remove the price completely so no one asks about it again", why:"That would hide a fact people need."}
   ]},
   {id:"d1u1-q42", lesson:"d1u1-l7", level:1, q:"Who proposed the four stages that this track’s critique steps are based on?", options:[
     {t:"Edmund Feldman, an art educator", ok:true, why:"His stages are description, analysis, interpretation and evaluation."},
     {t:"Ken Garland, a graphic designer", why:"Garland wrote First Things First (lesson 8)."},
     {t:"W. A. Dwiggins, a book designer", why:"Dwiggins is linked to the term “graphic design” (lesson 2)."},
     {t:"The Design Council", why:"The Design Council created the Double Diamond (lesson 5)."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u1-q43", lesson:"d1u1-l8", level:1, q:"What is a dark pattern?", options:[
     {t:"A design with a dark background and light text, used for night mode", why:"That is not what “dark pattern” means here. A dark pattern pushes people into choices; it is not a dark color scheme."},
     {t:"A design that pushes people into choices they wouldn’t otherwise make", ok:true, why:"One example is a hidden “Cancel” button next to a bright “Buy” button."},
     {t:"A repeating pattern printed in black ink on fabric or paper", why:"That isn’t what the term means."},
     {t:"A design for use at night", why:"That isn’t what the term means."}
   ]},
   {id:"d1u1-q44", lesson:"d1u1-l8", level:2, q:"Which large-text minimum does WCAG 2.2 give for contrast?", options:[
     {t:"1.5:1", why:"That is far too low. Large text needs at least 3:1."},
     {t:"3:1", ok:true, why:"Large text (at least 18 point, or 14 point bold) needs at least 3:1."},
     {t:"4.5:1", why:"That is the minimum for normal text."},
     {t:"7:1", why:"That is a stricter level (AAA) for normal text, not the large-text minimum."}
   ]},
   {id:"d1u1-q45", lesson:"d1u1-l8", level:2, q:"A clinic shows open appointment times in green and full times in red, with no words. What is the best fix?", options:[
     {t:"Use brighter green and red", why:"Brighter colors don’t help people who can’t tell them apart."},
     {t:"Add “Open” and “Full”, with a check and a cross", ok:true, why:"The meaning no longer depends on color alone."},
     {t:"Use blue and purple instead of green and red", why:"Color would still carry the meaning alone."},
     {t:"Remove the colors completely and use only the clinic’s logo next to each time slot", why:"The logo carries no meaning about open or full."}
   ]},
   {id:"d1u1-q46", lesson:"d1u1-l8", level:3, q:"A store poster says “EVERYTHING 70% OFF!” in huge letters. At the bottom, in tiny gray text: “on selected items while supplies last”. What is wrong?", options:[
     {t:"Nothing: the conditions are on the poster", why:"They are there, but hidden by size and contrast."},
     {t:"Only the color: gray is unfashionable", why:"Fashion isn’t the issue."},
     {t:"The conditions are hidden by size and contrast, so the poster misleads", ok:true, why:"Honest design puts conditions next to the offer, readable."},
     {t:"The headline should be smaller so it fits better with the rest of the store window", why:"The headline’s size isn’t the main problem; the hidden condition is."}
   ]},
   {id:"d1u1-q47", lesson:"d1u1-l8", level:1, q:"What is inclusive design?", options:[
     {t:"Designing from the start for the full range of people who might use it", ok:true, why:"It includes people with disabilities, and often helps everyone."},
     {t:"Adding a separate version for people with disabilities once the main design is finished", why:"Inclusive design starts at the beginning."},
     {t:"Including as many colors as possible", why:"That isn’t what the term means."},
     {t:"Designing only for experts", why:"That is the opposite of inclusive design, which tries to include as many people as possible."}
   ]},
   {id:"d1u1-q48", lesson:"d1u1-l8", level:2, q:"You turn your flyer gray with a phone filter. The orange date almost disappears. What does this tell you?", options:[
     {t:"Orange is a bad color for every design", why:"Orange can work with enough contrast."},
     {t:"The date has low contrast with its background", ok:true, why:"The gray test shows lightness differences, which is what contrast measures."},
     {t:"The phone filter is broken", why:"The filter is working; it shows a real problem."},
     {t:"The date should be removed from the flyer so that the problem no longer appears", why:"The date is essential. Fix its contrast."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u1-q49", lesson:"d1u1-l9", level:1, q:"Under the Berne Convention, when is a work protected by copyright?", options:[
     {t:"Only after it is registered", why:"Protection is automatic, without formalities."},
     {t:"As soon as it is made", ok:true, why:"No registration or © notice is needed."},
     {t:"Only if it has a © symbol", why:"The symbol isn’t required."},
     {t:"Only if it is sold for money", why:"Selling isn’t required."}
   ]},
   {id:"d1u1-q50", lesson:"d1u1-l9", level:1, q:"What does copyright protect?", options:[
     {t:"Ideas, such as “a poster with lanterns”", why:"Ideas are free."},
     {t:"Expression, such as one particular lantern drawing", ok:true, why:"WIPO explains that copyright protects expressions, not ideas."},
     {t:"Every layout that uses a large photo at the top and a headline under it", why:"A general layout approach is an idea."},
     {t:"Colors", why:"Single colors aren’t protected by copyright."}
   ]},
   {id:"d1u1-q51", lesson:"d1u1-l9", level:2, q:"Which use fits a CC BY-NC license?", options:[
     {t:"An ad for a paid online course sold by a company", why:"That is commercial; NC rules it out."},
     {t:"A free flyer for a neighborhood cleanup, with credit", ok:true, why:"The use is non-commercial, and it gives credit."},
     {t:"A T-shirt design sold in a store", why:"Selling is commercial."},
     {t:"A free flyer for a community event, without any credit to the photographer", why:"BY requires credit."}
   ]},
   {id:"d1u1-q52", lesson:"d1u1-l9", level:2, q:"What is a derivative work?", options:[
     {t:"A new work based on an existing one, such as a traced picture", ok:true, why:"It usually needs permission, like the original."},
     {t:"Any work made by a beginner while learning from a course", why:"That isn’t the meaning."},
     {t:"A work in the public domain because its copyright has ended", why:"Public domain is about protection ending."},
     {t:"A work shared with a CC0 license so that anyone can use it", why:"CC0 is a waiver, not a derivative."}
   ]},
   {id:"d1u1-q53", lesson:"d1u1-l9", level:3, q:"Dmitri finds an illustration on a stock site labeled “free”. He wants to use it on packaging for a product he sells. What should he do first?", options:[
     {t:"Use it, since the site says free in large letters", why:"“Free” may not cover commercial or packaging use."},
     {t:"Read the site’s license to see if use on products he sells is allowed", ok:true, why:"Each site sets its own conditions."},
     {t:"Recolor it and change some of the shapes a little, so that it becomes his own", why:"That makes a derivative work, which doesn’t remove the license."},
     {t:"Add a credit line with the artist’s name, then use it", why:"Credit doesn’t replace checking the license."}
   ]},
   {id:"d1u1-q54", lesson:"d1u1-l9", level:2, q:"Which credit line follows TASL?", options:[
     {t:"“Photo from the internet”", why:"It gives no title, author, source or license."},
     {t:"“Market stalls” by Lucía Pérez, Wikimedia Commons, CC BY 4.0", ok:true, why:"Title, author, source and license are all there."},
     {t:"© Lucía Pérez", why:"It gives only the author."},
     {t:"“Thanks to everyone who helped with this flyer and to all of our photographers”", why:"It doesn’t credit a specific work."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u1-q55", lesson:"d1u1-l10", level:1, q:"Which is one of the five starter habits for a clearer flyer?", options:[
     {t:"Use a different font for each line", why:"One or two fonts are enough."},
     {t:"Group the date, time and place together", ok:true, why:"Grouped facts are easier to find."},
     {t:"Fill every empty space", why:"Space helps the main message stand out."},
     {t:"Center everything and make it the same size", why:"Then nothing comes first."}
   ]},
   {id:"d1u1-q56", lesson:"d1u1-l10", level:2, q:"Why does this unit start and end with the same flyer task?", options:[
     {t:"So you can compare the two versions and see what changed", ok:true, why:"The comparison shows which habits made a difference."},
     {t:"Because there are no other tasks available", why:"There are many tasks; this one is chosen for comparison."},
     {t:"So the lab can grade you", why:"You judge your own work with the rubric and critique."},
     {t:"Because the first flyer must always be deleted after the unit has finished", why:"Keep it; you will use it again later in the track."}
   ]},
   {id:"d1u1-q57", lesson:"d1u1-l10", level:2, q:"In the comparison step, which sentence is analysis?", options:[
     {t:"“The final version uses two fonts.”", why:"That is a description."},
     {t:"“Because the name is three times larger, my eye goes there first.”", ok:true, why:"It explains how the design works."},
     {t:"“The final version is better.”", why:"That is a judgment without reasons."},
     {t:"“I spent longer on the final version, about forty minutes in total, compared with twenty.”", why:"That is about time, not how the design works."}
   ]},
   {id:"d1u1-q58", lesson:"d1u1-l10", level:3, q:"Mei’s final flyer passes the five-second test, but in the gray test the date band and its text become the same gray. What should she do?", options:[
     {t:"Nothing, since the five-second test passed", why:"The five-second test doesn’t check contrast. People with low vision, and anyone reading in poor light, need the lightness difference that the gray test shows."},
     {t:"Change the text or band color so they differ more in lightness", ok:true, why:"Contrast depends on lightness, which the gray test shows."},
     {t:"Remove the date band and the date", why:"The date is essential."},
     {t:"Add a second color band below it to make the date stand out", why:"More bands don’t fix the contrast problem."}
   ]},
   {id:"d1u1-q59", lesson:"d1u1-l10", level:1, q:"What should come first when you redesign the plain flyer?", options:[
     {t:"Choosing colors", why:"Colors come after the brief and sketches."},
     {t:"Writing a short brief with purpose, audience and main message", ok:true, why:"It guides every later choice."},
     {t:"Adding decoration", why:"Decoration comes last, if at all."},
     {t:"Exporting the PNG file first, so you have a copy ready to send to people", why:"Exporting is the last step."}
   ]},
   {id:"d1u1-q60", lesson:"d1u1-l10", level:2, q:"Your two flyers look similar. Which is the most useful conclusion?", options:[
     {t:"The unit didn’t work for you", why:"One project rarely shows big change."},
     {t:"Choose one habit to practice in the next unit", ok:true, why:"The comparison tells you what to work on."},
     {t:"Design isn’t a skill that adults can learn", why:"The unit shows design skills can be learned."},
     {t:"Copy the model answer exactly next time so that your flyer looks the way it should", why:"The model is one example; your design can differ and still work."}
   ]}
  ]
});

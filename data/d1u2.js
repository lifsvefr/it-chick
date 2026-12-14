/* Visual Design · Unit 2 · A short history of graphic design */
ICA.addUnit({
  id:"d1u2", track:"d1", n:2, title:"A short history of graphic design", icon:"🏛️",
  blurb:"Where today’s design ideas came from. You follow writing, printing and the poster, then the big movements: Arts and Crafts, Art Nouveau, the Bauhaus, Swiss Style, psychedelia, punk, postmodernism and the digital age. Two lessons visit design traditions from many parts of the world. You learn to read a style, borrow from it with respect, and use it in your own work. You start and finish the unit with the same poster for a talk, so you can see what changed.",
  goals:[
    "Explain how writing, printing and new printing methods led to the poster as a public form of design",
    "Name the main features of Arts and Crafts, Art Nouveau, the Bauhaus, Swiss Style, psychedelia, punk and postmodernism",
    "Use a simple layout grid and calculate column widths",
    "Describe design traditions from many parts of the world accurately, by people, place, period and purpose",
    "Borrow from other styles and cultures with credit and respect, without copying or stereotyping",
    "Explain how computers, the web and phones changed the tools and the look of design",
    "Make a period-style poster study and say which ideas you took from which movement"
  ],
  read:[
    {book:"gdppf", where:"Chapter 1 “Design History”", note:"An open graphic design textbook. Its first chapter is a short history of the movements in this unit, from William Morris and Arts and Crafts to Postmodern design, with questions to consider at the end."}
  ],
  sources:[
    {t:"The Metropolitan Museum of Art: The Bauhaus, 1919–1933", url:"https://www.metmuseum.org/essays/the-bauhaus-1919-1933"},
    {t:"Bibliothèque nationale de France: “Jikji”, a treasure of the world of printing", url:"https://www.bnf.fr/en/jikji-treasure-world-printing"},
    {t:"Victoria and Albert Museum: Introducing William Morris", url:"https://www.vam.ac.uk/articles/introducing-william-morris"}
  ],
  checkpoint:["d1u2-q02","d1u2-q09","d1u2-q15","d1u2-q21","d1u2-q27","d1u2-q33","d1u2-q38","d1u2-q44","d1u2-q50","d1u2-q56","d1u2-q60","d1u2-q04"],
  lessons:[
  /* ===================== LESSON 1 · Writing, printing and the poster ===================== */
  {id:"d1u2-l1", title:"Writing, printing and the poster", minutes:80,
   hook:{q:"Where was the oldest surviving book printed with movable metal type made?", options:["In Mainz, Germany, by Johannes Gutenberg","In Korea, at a Buddhist temple","In Paris, France","In Alexandria, Egypt"], answer:1,
     reveal:"**In Korea.** The book called *Jikji* was printed in 1377 at Heungdeok Temple in Cheongju, with metal type. That is 78 years before the Gutenberg Bible. Many people learn that printing started in Europe, but East Asia printed books for centuries before. This lesson follows writing and printing to the first modern posters, in several parts of the world."},
   goals:[
     "Make a starting poster for a talk in the Design Lab, to compare with at the end of the unit",
     "Explain how writing tools shaped the first letters and marks",
     "Put the main steps in the history of printing in order, in Asia and in Europe",
     "Explain how lithography made the colorful street poster possible",
     "Name the features that help a poster work from across a street"
   ],
   learn:[
    {h:"Why a history unit?", body:[
      {lead:"Every choice you make in a design has a past. The fonts on your phone, the grid of a news site and the style of a concert poster all come from people who solved problems long before you."},
      "This unit is a short tour of that past, from the first writing to the screens of today. You don’t need to remember every date. For each period, ask three questions: **what problem were people solving, what tools did they have, and what did the result look like?**",
      "Design history gives you three useful things. First, words for what you see: you can say “Swiss Style” instead of “that clean look”. Second, reasons: you learn why things look as they do. Third, ideas to borrow, honestly and with credit.",
      "Historians often group designers into a **[[design-movement|design movement]]**: a group of people in one period who share ideas and a look. The look itself is called a **style**. A movement can last a few years or several decades.",
      {tip:"History books about design have often told the story mostly through Europe and North America. This unit visits many places, and lessons 5 and 6 look closely at traditions from around the world."}
    ]},
    {h:"Your starting poster", body:[
      "Before you learn anything new, make one design. In lesson 10 you will do the same task again, and the Design Lab will show the two versions together so you can compare them. Don’t study first. Do what feels right to you today.",
      {lab:"design", tool:"poster", task:"d1u2-l1-s0", start:"poster-blank", textLabel:"Your brief", t:"Starting task: a poster for a talk",
       prompt:"Make an A4 poster for a free evening talk at a library. Put every fact from the brief on it, and arrange them so people walking past notice it and find the date and place quickly. Spend about 20 minutes, then save.",
       text:"**Starting task: a poster for a talk.**\n\nThe city library hosts a free evening talk. Make an A4 poster for it, to hang on bulletin boards around town.\n\n**Title:** “Signs of the City”\n**Subtitle:** “How street signs, maps and symbols help us find our way”\n**Speaker:** “Dr. Amara Okafor, wayfinding designer”\n**When:** “Thursday, March 12, 6:30–7:30 p.m.”\n**Where:** “Riverside Library, Room 2 (step-free entrance on Mill Street)”\n**Cost:** “Free. No registration needed.”\n\n**Your task:** the lab opens a blank poster. Add the facts with the text tools, and arrange them so people notice the poster and can find the date and place quickly. You may use any fonts, colors and shapes.\n\nSpend about 20 minutes. There is no wrong answer. In lesson 10 you will make the same poster again and compare the two.",
       rubric:["Every fact from the brief is on my poster","The title is the first thing people notice","The date, time and place are easy to find together","Someone could read the title from a few steps away","I saved my poster in the lab"]},
      "In the lab, use the buttons under the page to add a heading, text or a shape. Tap a block to select it and drag it to move it. When you finish, check only the rubric points that are really true, and keep your poster."
    ]},
    {h:"Writing: the first visual communication", body:[
      "Writing is the oldest kind of [[visual-communication|visual communication]] that still works the same way: marks that stand for words. It began in several places, at different times:",
      {list:[
        "**Mesopotamia** (today’s Iraq), about 5,000 years ago: cuneiform, pressed into wet clay with a cut reed. It began as a way to record goods, such as grain and animals.",
        "**Egypt**, at about the same time: hieroglyphs, carved in stone and painted on walls and papyrus.",
        "**China**, more than 3,000 years ago: characters cut into bones and shells during the Shang dynasty. Chinese characters are still used today.",
        "**Mesoamerica**, more than 2,000 years ago: Maya writing, carved in stone and painted in folding books."
      ]},
      "Each tool left its own mark, and the marks became the shapes of the letters.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="6" y="8" width="104" height="120" rx="6" stroke-width="2"/><path class="d-inkf" d="M18 36 L36 28 L36 44 Z M36 34 H92 V38 H36 Z M50 56 L66 56 L58 72 Z M56 72 H60 V112 H56 Z M76 90 L94 80 L94 100 Z"/><rect class="d-panel" x="118" y="8" width="104" height="120" rx="6" stroke-width="2"/><path class="d-inkf" d="M134 44 C150 30 182 30 206 40 C186 42 160 46 136 54 Z M168 52 C178 70 176 96 166 118 C162 98 166 76 160 58 Z"/><rect class="d-panel" x="230" y="8" width="104" height="120" rx="6" stroke-width="2"/><path class="d-inkf" d="M250 46 L262 42 L262 108 L250 112 Z M262 62 C272 44 296 42 304 56 L304 108 L292 112 L292 64 C288 54 274 56 262 72 Z"/><text x="58" y="150" text-anchor="middle" font-weight="bold">Reed in clay</text><text class="s" x="58" y="168" text-anchor="middle">wedge shapes</text><text class="s" x="58" y="183" text-anchor="middle">(cuneiform)</text><text x="170" y="150" text-anchor="middle" font-weight="bold">Brush</text><text class="s" x="170" y="168" text-anchor="middle">strokes swell</text><text class="s" x="170" y="183" text-anchor="middle">and taper</text><text x="282" y="150" text-anchor="middle" font-weight="bold">Broad pen</text><text class="s" x="282" y="168" text-anchor="middle">thick and thin</text><text class="s" x="282" y="183" text-anchor="middle">at a fixed angle</text></svg>', alt:"Three panels. Left: wedge-shaped marks, each a small triangle with a thin tail, as a reed pressed into clay makes them. Middle: two brush strokes that swell in the middle and taper at the ends. Right: a letter n drawn with a broad pen, with thick downstrokes and thin joining strokes.", cap:"The tool shapes the mark. These are simple drawings made for this lesson, not copies of real writing."},
      "Even today, many typefaces keep traces of the tools that came before them. You will see this again in the typography units."
    ]},
    {h:"Printing began in East Asia", body:[
      "To print is to make many copies of the same image. The first way was **[[woodblock-printing|woodblock printing]]**: a printer carves a whole page into a block of wood, leaving the letters and pictures raised. Ink goes on the raised parts, and paper is pressed on top.",
      "Printers in China used woodblocks by the 700s. The oldest printed book with a date on it is a copy of the *Diamond Sutra*, a Buddhist text printed in China in 868. It was found in a cave near Dunhuang and is now in the British Library in London.",
      "The next step was **[[movable-type|movable type]]**: one small block for each character, which can be arranged into a page, printed, and then reused. In the 1040s, a Chinese craftsman named Bi Sheng made movable type from baked clay. Korean printers later cast type in metal. The Korean book *Jikji*, printed in 1377, is the oldest surviving book printed with movable metal type. It is now in the Bibliothèque nationale de France in Paris.",
      {key:"Printing grew in East Asia for centuries before it reached Europe. A fair history of design starts there."}
    ]},
    {h:"Gutenberg and the printing press", body:[
      "In Mainz, Germany, around 1450, Johannes Gutenberg put several ideas together. He cast metal type quickly in a hand mold. He used an oil-based ink that stuck to metal. And he printed with a screw press, like those used to press grapes. His Bible was finished around 1455.",
      "Why did movable type spread so fast in Europe? A common explanation is the size of the writing system. Latin script needs only a few dozen letters and signs, so a printer can keep large amounts of each one. Chinese needs thousands of different characters, so woodblocks often remained the practical choice there for a long time.",
      {fig:'<svg viewBox="0 0 340 300"><path class="d-ink" d="M60 16 V288" stroke-width="2"/><circle class="d-rose" cx="60" cy="30" r="7" stroke-width="2"/><text x="78" y="28" font-weight="bold">868 · China</text><text class="s" x="78" y="44">Diamond Sutra: oldest dated printed book</text><circle class="d-rose" cx="60" cy="76" r="7" stroke-width="2"/><text x="78" y="74" font-weight="bold">1040s · China</text><text class="s" x="78" y="90">Bi Sheng: movable type of baked clay</text><circle class="d-rose" cx="60" cy="122" r="7" stroke-width="2"/><text x="78" y="120" font-weight="bold">1377 · Korea</text><text class="s" x="78" y="136">Jikji: oldest surviving book printed</text><text class="s" x="78" y="151">with movable metal type</text><circle class="d-lup" cx="60" cy="182" r="7" stroke-width="2"/><text x="78" y="180" font-weight="bold">About 1455 · Germany</text><text class="s" x="78" y="196">Gutenberg Bible, printed in Mainz</text><circle class="d-gold" cx="60" cy="228" r="7" stroke-width="2"/><text x="78" y="226" font-weight="bold">1796 · Germany</text><text class="s" x="78" y="242">Senefelder invents lithography</text><circle class="d-gold" cx="60" cy="272" r="7" stroke-width="2"/><text x="78" y="270" font-weight="bold">From the late 1860s · France</text><text class="s" x="78" y="286">Chéret’s color posters in Paris</text></svg>', alt:"A vertical timeline. In 868, China: the Diamond Sutra, the oldest dated printed book. In the 1040s, China: Bi Sheng’s movable type of baked clay. In 1377, Korea: Jikji, the oldest surviving book printed with movable metal type. Around 1455, Germany: the Gutenberg Bible, printed in Mainz. In 1796, Germany: Senefelder invents lithography. From the late 1860s, France: Jules Chéret’s color posters in Paris.", cap:"Some key dates in printing. Each one changed what designers could make."}
    ]},
    {h:"Marks from your own tools", body:[
      {h:"Your turn 1"},
      "Feel how a tool shapes a letter. You need paper and two or three tools. Choose from a pencil, a ballpoint pen, a wide marker, two pencils taped side by side, or a brush with water or ink.",
      {ol:[
        "With each tool, write the word **TALK** in capitals, about 3 cm tall.",
        "Hold the wide marker (or the two taped pencils) at the same angle for every stroke. Don’t turn it as you write.",
        "Under each word, write one sentence about its strokes: are they even, or thick in some places and thin in others? Where?",
        "Photograph the page for your design notebook."
      ]},
      "What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What to notice in Your turn 1.** Your letters will look different from anyone else’s. Check these points:",
      {list:[
        "The pencil and ballpoint make lines of **even** thickness. Letters made this way look plain and modern.",
        "The wide marker or the taped pencils, held at a fixed angle, make **thick and thin** strokes. The thick parts appear where you pull the tool across its wide edge. Many book typefaces still show this pattern.",
        "A brush makes strokes that **swell and taper** with the pressure of your hand. That gives letters movement and energy."
      ]},
      "This is the main point: before computers, the tool decided much of a letter’s shape. Later, type designers copied these shapes in metal and then on screens."
    ]},
    {h:"Drawing on stone: lithography", body:[
      "In 1796, in Munich, Alois Senefelder invented **[[lithography]]**: printing from a flat stone. It works because oil and water don’t mix.",
      {fig:'<svg viewBox="0 0 340 262"><rect class="d-gold" x="10" y="30" width="150" height="80" rx="4" stroke-width="2"/><path class="d-ink" d="M34 70 C50 44 70 96 92 60 S130 52 140 78" stroke-width="5"/><text x="85" y="20" text-anchor="middle" font-weight="bold">1 Draw</text><text class="s" x="85" y="128" text-anchor="middle">greasy crayon on stone</text><rect class="d-gold" x="180" y="30" width="150" height="80" rx="4" stroke-width="2"/><path class="d-ink" d="M204 70 C220 44 240 96 262 60 S300 52 310 78" stroke-width="5"/><circle class="d-lup" cx="196" cy="46" r="4"/><circle class="d-lup" cx="222" cy="96" r="4"/><circle class="d-lup" cx="250" cy="44" r="4"/><circle class="d-lup" cx="286" cy="98" r="4"/><circle class="d-lup" cx="318" cy="44" r="4"/><text x="255" y="20" text-anchor="middle" font-weight="bold">2 Wet</text><text class="s" x="255" y="128" text-anchor="middle">water stays on bare stone</text><rect class="d-gold" x="10" y="160" width="150" height="80" rx="4" stroke-width="2"/><path class="d-ink" d="M34 200 C50 174 70 226 92 190 S130 182 140 208" stroke-width="7"/><rect class="d-panel" x="20" y="146" width="130" height="10" rx="5" stroke-width="1.5"/><text x="85" y="258" text-anchor="middle" class="s">oily ink sticks to the drawing</text><text x="85" y="142" text-anchor="middle" font-weight="bold">3 Ink</text><rect class="d-panel" x="180" y="160" width="150" height="80" rx="2" stroke-width="2"/><path class="d-ink" d="M204 200 C220 174 240 226 262 190 S300 182 310 208" stroke-width="5"/><text x="255" y="142" text-anchor="middle" font-weight="bold">4 Print</text><text class="s" x="255" y="258" text-anchor="middle">press paper on the stone</text></svg>', alt:"Four steps. First, draw: a greasy crayon line on a stone. Second, wet: water drops stay on the bare stone but not on the line. Third, ink: a roller puts oily ink on the stone, and it sticks only to the line. Fourth, print: paper pressed on the stone picks up the line.", cap:"Lithography in four steps. Nothing needs to be carved."},
      "This mattered for design because **artists could draw directly**, with curves, shading and hand-drawn letters, at a large size. With one stone for each color, printers could make large color prints. By the 1860s and 1870s, color lithography could produce thousands of bright posters."
    ]},
    {h:"The poster is born", body:[
      "Big printed notices existed before, but they were mostly lines of type. In Paris, from the late 1860s, the artist and printer **Jules Chéret** (1836–1932) used color lithography to make something new. His posters were large and bright, with a lively drawn figure and a few hand-drawn words. He has often been called the father of the modern poster.",
      "Cities were growing, and posters covered walls, fences and columns. They advertised theaters, dance halls, drinks, bicycles and magazines. A [[poster]] had to work in a new situation: **people walking or riding past, who look for a few seconds from several steps away.** That is the same test you met in Unit 1 as the [[five-second-test|five-second test]].",
      "So poster artists learned to do a few things at once: one strong image, very few words, large letters, and bright colors that stand out from the wall."
    ]},
    {h:"Cheap prints for many people", body:[
      "Europe was not the only place where printing brought pictures to ordinary people. Three examples:",
      {list:[
        "**Japan, 1600s–1800s:** *ukiyo-e* color woodblock prints of actors, beauties, landscapes and city life were sold cheaply in Edo (today’s Tokyo). From the 1760s, full-color prints used a separate carved block for each color.",
        "**Mexico, around 1890–1913:** José Guadalupe Posada made thousands of pictures for cheap printed sheets. The sheets carried news, songs and stories. His *calaveras*, lively skeletons in everyday clothes, are still part of how Mexico celebrates the Day of the Dead.",
        "**India, from 1894:** the Ravi Varma Press in Bombay (now Mumbai) printed color lithographs of paintings of Hindu gods and goddesses by the artist Raja Ravi Varma. Families could now buy these images for their homes."
      ]},
      {key:"In each place, new printing methods let images reach many people cheaply. Designers then had to make images and words that worked quickly for a large, busy audience."}
    ]},
    {h:"What made a poster work", body:[
      "Here is a poster made for this lesson, in the general style of the 1890s. It is not a copy of any real poster.",
      {fig:'<svg viewBox="0 0 340 282"><rect class="d-gold" x="10" y="8" width="160" height="250" rx="2" stroke-width="2"/><text transform="translate(90 44) scale(1.8)" text-anchor="middle" font-weight="bold">RIVER</text><text transform="translate(90 74) scale(1.8)" text-anchor="middle" font-weight="bold">FAIR</text><circle class="d-rose" cx="98" cy="112" r="15" stroke-width="2"/><path class="d-rose" d="M98 127 C70 150 52 200 40 236 L150 236 C136 196 122 150 98 127 Z" stroke-width="2"/><path class="d-ink" d="M86 140 L50 112 M110 140 L146 104" stroke-width="3"/><circle class="d-lup" cx="146" cy="100" r="7" stroke-width="2"/><text x="90" y="252" text-anchor="middle" font-weight="bold">Every Sunday</text><path class="d-ink" d="M174 54 H200" stroke-width="1.5"/><text x="204" y="50" font-weight="bold">Few words,</text><text x="204" y="66" font-weight="bold">drawn large</text><path class="d-ink" d="M158 176 H200" stroke-width="1.5"/><text x="204" y="160" font-weight="bold">One lively</text><text x="204" y="176" font-weight="bold">figure</text><text class="s" x="204" y="192">the image sells</text><text class="s" x="204" y="207">the mood</text><path class="d-ink" d="M150 248 H200" stroke-width="1.5"/><text x="204" y="244" font-weight="bold">The one fact</text><text x="204" y="260" font-weight="bold">people need</text></svg>', alt:"A tall poster made for this lesson. At the top, the words RIVER FAIR in large letters. In the middle, a simple dancing figure with raised arms holding a balloon. At the bottom, Every Sunday. Labels point to the large words, the lively figure and the one fact people need.", cap:"An original poster in the general style of the 1890s. The labels show what made such posters work."},
      {ex:"**The words** are few and large: the name of the event and when it happens. People passing by can read them in a second.\n\n**The figure** fills the middle and moves. It shows the mood of the event (fun, music, dancing) without words.\n\n**The colors** on real posters of this time were often warm reds, yellows and oranges. They stood out on a gray street.\n\n**What is missing:** long sentences, small print and lists. The poster leaves those to newspapers.", label:"Worked example: reading the poster"}
    ]},
    {h:"Read an old poster", body:[
      {h:"Your turn 2"},
      "Use the three steps of [[design-critique|critique]] from Unit 1 on the River Fair poster in the part above. In your notes, write:",
      {ol:[
        "**Describe:** three things you see, with their size and place.",
        "**Analyze:** what do you notice first, second and third? What mood does it give?",
        "**Judge:** would a passer-by know what the event is and when it happens? What one fact is missing for a real event today, and where would you add it without spoiling the poster?"
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answer to Your turn 2.** Your words will be different. Check that each step does its own job.",
      {ex:"Describe: the words RIVER FAIR fill the top in large capitals. A dancing figure with raised arms fills the middle. “Every Sunday” is at the bottom in smaller bold type.\nAnalyze: I see the title first, then the figure, then “Every Sunday”. The raised arms and the balloon make it feel happy and busy.\nJudge: a passer-by learns the event and the day in a few seconds. A real poster today would also need the place. I would put “Riverside Park” in bold under “Every Sunday”, the same size, so the two facts read as one block.", label:"Model answer"},
      "Notice that the judgment names a missing fact and a place for it. Good critique leads to a useful change."
    ]},
    {h:"A poster for across the street", body:[
      "Now use what the first poster artists learned: few words, large letters, one strong image.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l1-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a poster for across the street",
       prompt:"Make a poster for an invented kite festival that people can read from across a street. Use very few words, very large letters and one simple image made from shapes.",
       text:"**A poster for across the street.**\n\nThe town holds a free kite festival on the hill above the river. The poster will hang on fences along a busy road, so people see it for a few seconds from several steps away.\n\n**Must include:** the name (Kite Day), the date (Sunday, April 19) and the place (Windy Hill).\n\n**Make:** one simple image from the lab’s shapes. For example: a kite from a diamond shape (or a square turned on its corner) with a thin line for the string, or a sun from circles.\n\n**Limit:** no more than 10 words in total.",
       rubric:["The poster has 10 words or fewer","The name is easy to read when I hold my phone at arm’s length, or step back from my screen","There is one main image, not many small ones","The date and place are easy to find together","The colors stand out against each other"]},
      "Test it: hold your phone at arm’s length, or step back two or three steps from your computer screen. Can you still read the name? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: a light sky color.\nTop: “KITE DAY” in very large, bold capitals, filling the width.\nMiddle: a large kite in a strong color: a diamond shape, or a square turned on its corner, tilted a little so it leans across the page. A thin line hangs from it as the string.\nBottom: “Sun April 19 · Windy Hill” in bold, about a third of the title size.\nWord count: 7.", label:"Model answer to Your turn 3"},
      "The model follows the 1890s lesson: the name is huge, the image is one shape that moves, and the facts are grouped together. Yours can look very different and still work. Check it against the rubric."
    ]},
    {h:"See the real works", body:[
      "These works are shown in words and original drawings here. You can see the real ones on museum and library websites:",
      {list:[
        "[The Diamond Sutra (British Library, International Dunhuang Programme)](https://idp.bl.uk/exhibition/buddhism-on-the-silk-roads/articles/buddhism-on-the-ground/buddhist-texts-the-diamond-sutra)",
        "[Jikji (Bibliothèque nationale de France)](https://www.bnf.fr/en/jikji-treasure-world-printing)",
        "[The Gutenberg Bible (Library of Congress)](https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html)",
        "[Jules Chéret and the history of the artistic poster (Driehaus Museum)](https://driehausmuseum.org/blog/view/jules-cheret-and-the-history-of-the-artistic-poster)",
        "[José Guadalupe Posada, *Calavera of the Press* (MoMA)](https://www.moma.org/collection/works/72147)"
      ]},
      "When you look, use the three questions from the start of this lesson: what problem, what tools, what look?"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Saying Gutenberg invented printing","Printing began in East Asia; Gutenberg built a fast system with metal type, ink and a press"],["Learning history as a list of dates","Ask what problem, what tools, what look"],["Thinking old posters were crowded","The best ones used very few words"],["Treating Europe as the whole story","Look at what happened in many places at the same time"],["Copying an old poster for your own event","Borrow general ideas, such as one image and few words, and make your own"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-movement","woodblock-printing","movable-type","lithography","poster"]},
      "Read more: *Graphic Design and Print Production Fundamentals* (BCcampus) introduces design history in [Chapter 1, section 1.1 “Introduction”](https://opentextbc.ca/graphicdesign/chapter/chapter-1)."
    ]}
   ],
   try:[
    {id:"d1u2-l1-x1", after:3, type:"mcq", q:"How was the *Diamond Sutra* of 868 printed?", options:[
      {t:"From movable metal type, one block for each character", why:"Movable metal type came much later. The 868 book was printed from carved blocks."},
      {t:"From wooden blocks, each carved with a whole page", ok:true, why:"That is woodblock printing, the first way to print many copies of a page."},
      {t:"From a flat stone with a greasy drawing", why:"That is lithography, invented in 1796."},
      {t:"By copying each page by hand", why:"It is printed. That is why it matters in the history of printing."}
    ]},
    {id:"d1u2-l1-x2", after:4, type:"mcq", q:"What is a common explanation for why movable type spread so quickly in Europe after about 1450?", options:[
      {t:"European printers were the first to use paper", why:"Paper came to Europe from China, through the Islamic world, long before Gutenberg."},
      {t:"Latin script needs only a few dozen letters and signs, so type can be reused easily", ok:true, why:"A printer can keep large amounts of a small set of letters. Chinese needs thousands of characters."},
      {t:"Woodblocks could not print pictures, so Europe needed a new method", why:"Woodblocks print pictures very well, as Japanese prints show."},
      {t:"Gutenberg’s press was powered by steam engines, which made it faster than any press before", why:"His press was worked by hand. Steam-powered presses came in the 1800s."}
    ]},
    {id:"d1u2-l1-x3", after:4, type:"order", q:"Put these steps in the history of printing in order, from earliest to latest.", items:[
      {t:"The Diamond Sutra is printed from woodblocks in China", why:"This happened in 868. It is the oldest dated printed book."},
      {t:"Bi Sheng makes movable type from baked clay", why:"This happened in the 1040s, in China."},
      {t:"Jikji is printed with movable metal type in Korea", why:"This happened in 1377."},
      {t:"Gutenberg’s Bible is finished in Mainz", why:"This happened around 1455."},
      {t:"Senefelder invents lithography in Munich", why:"This happened in 1796."}
    ]},
    {id:"d1u2-l1-x4", after:2, type:"match", q:"Match each writing tool to the mark it makes.", pairs:[
      ["A cut reed pressed into wet clay","Wedge shapes","Cuneiform got its name from these wedges."],
      ["A soft brush","Strokes that swell and taper","Pressure changes the width of the stroke."],
      ["A broad pen held at one angle","Thick and thin strokes in a regular pattern","The wide edge makes thick strokes, the narrow edge thin ones."],
      ["A ballpoint pen","Lines of even width","The ball leaves the same width in every direction."]
    ]},
    {id:"d1u2-l1-x5", after:7, type:"mcq", q:"Why does lithography work?", options:[
      {t:"The printer carves away everything except the picture", why:"That is woodblock printing. In lithography, nothing is carved."},
      {t:"Oil and water don’t mix, so oily ink sticks only to the greasy drawing", ok:true, why:"The wet stone pushes the ink away; the greasy lines hold it."},
      {t:"Each letter is a separate piece of metal", why:"That is movable type."},
      {t:"A camera copies the picture onto a metal plate, which is then inked and printed", why:"Photographic methods came later. Lithography uses a drawing on stone."}
    ]},
    {id:"d1u2-l1-x6", after:10, type:"sort", q:"Does each choice help a street poster from the 1890s, or work against it?", buckets:["Helps","Works against it"], items:[
      {t:"One large, lively figure", b:0, why:"One strong image reads in a second."},
      {t:"The event name in large, hand-drawn letters", b:0, why:"Passers-by can read it from several steps away."},
      {t:"Three paragraphs explaining the program", b:1, why:"Nobody reads paragraphs while walking past."},
      {t:"Bright colors against a plain background", b:0, why:"They stand out from a gray wall."},
      {t:"Twelve small pictures of different acts", b:1, why:"Many small images compete, and none reads from far away."},
      {t:"The date printed very small in a corner", b:1, why:"People need the date; it should be easy to find."}
    ]},
    {id:"d1u2-l1-x7", after:9, type:"mcq", q:"What do *ukiyo-e* prints in Japan, Posada’s printed sheets in Mexico and the Ravi Varma Press in India have in common?", options:[
      {t:"All three were printed with movable metal type", why:"Ukiyo-e used woodblocks, Posada’s pictures were printed from engraved or etched plates, and the Ravi Varma Press used lithography."},
      {t:"New printing methods brought images to many people cheaply", ok:true, why:"Each one made pictures that ordinary people could buy."},
      {t:"They were made mainly for museums and for rich collectors who wanted rare objects", why:"They were made to be cheap and popular. Museums collected them much later."},
      {t:"They all happened in the same decade", why:"They cover more than two hundred years."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A walk-past test", how:["Find three posters or notices in your street, station or building.","Walk past each one at a normal speed. Write what you read in that time.","For the one that worked best, write which 1890s habit it uses: few words, large letters, one strong image or bright colors."]},
     {t:"Printing around you", how:["Find one thing printed from a stamp or block, such as a rubber stamp or a printed fabric. Then find one thing printed by a machine, such as a box, a ticket or a flyer.","Write one sentence about how each was probably made."]},
     {t:"Reflect", how:["Which fact in this lesson surprised you most?","Which question will you ask about old designs from now on: what problem, what tools or what look?"]}
   ], proof:"A starting poster saved in the Design Lab, a photo of your tool test, and notes on three posters near you."},
   sources:[
     {t:"Bibliothèque nationale de France: “Jikji”, a treasure of the world of printing", url:"https://www.bnf.fr/en/jikji-treasure-world-printing"},
     {t:"British Library, International Dunhuang Programme: Buddhist texts, the Diamond Sutra", url:"https://idp.bl.uk/exhibition/buddhism-on-the-silk-roads/articles/buddhism-on-the-ground/buddhist-texts-the-diamond-sutra"},
     {t:"Britannica: Alois Senefelder", url:"https://www.britannica.com/biography/Alois-Senefelder"}
   ]
  },
  /* ===================== LESSON 2 · Arts and Crafts, Art Nouveau ===================== */
  {id:"d1u2-l2", title:"Arts and Crafts, Art Nouveau", minutes:65,
   hook:{q:"Around 1890, many European artists were excited by prints from one country. Their flat colors, strong outlines and unusual cropping changed posters in Paris. Which country?", options:["Italy","Japan","The United States","Egypt"], answer:1,
     reveal:"**Japan.** Japanese color woodblock prints reached Europe in large numbers from the 1860s. Artists studied how they used flat areas of color, bold outlines and empty space. This lesson shows two movements of the late 1800s, Arts and Crafts and Art Nouveau, and where their ideas came from."},
   goals:[
     "Explain what the Arts and Crafts movement objected to and what it valued",
     "Compare Arts and Crafts in Britain with the mingei movement in Japan",
     "Name the main features of Art Nouveau and the influence of Japanese prints",
     "Use a repeat pattern and a decorative frame without hiding the information"
   ],
   learn:[
    {h:"Machines, and the people who pushed back", body:[
      {lead:"In the 1800s, factories in Britain and other industrial countries began to make furniture, fabric, wallpaper and books in huge numbers. Goods became cheaper. Many critics said they also became worse."},
      "Factory goods often copied old decoration without care, and the work in many factories was hard and dull. The writer John Ruskin praised the hand-made work of the Middle Ages, when he believed workers took pride and pleasure in what they made.",
      "A group of designers took up these ideas. They wanted everyday objects to be well made, honest about their materials and beautiful, and they wanted work to be satisfying for the people who did it. This became the **[[arts-and-crafts-movement|Arts and Crafts movement]]**. The name comes from the Arts and Crafts Exhibition Society, founded in London in 1887."
    ]},
    {h:"William Morris", body:[
      "The best-known member was **William Morris** (1834–1896): designer, writer, printer and campaigner. In 1861 he and his friends set up a company to make furniture, stained glass, textiles and wallpaper. His patterns of leaves, flowers and birds are still printed today.",
      "Morris gave a famous rule in a lecture in 1880: “Have nothing in your houses that you do not know to be useful, or believe to be beautiful.”",
      "In 1891 he founded the **Kelmscott Press** to print books by hand, with his own typefaces based on early printed books. Its most famous book, an edition of Chaucer’s poems with pictures by Edward Burne-Jones, came out in 1896.",
      {fig:'<svg viewBox="0 0 340 262"><rect class="d-panel" x="10" y="8" width="150" height="236" stroke-width="2"/><rect class="d-sage" x="18" y="16" width="134" height="220" stroke-width="2"/><rect class="d-panel" x="30" y="28" width="110" height="196" stroke-width="1"/><path class="d-ink" d="M24 30 C30 50 18 70 24 90 S30 130 24 150 S18 190 24 222" stroke-width="2"/><path class="d-ink" d="M146 30 C140 50 152 70 146 90 S140 130 146 150 S152 190 146 222" stroke-width="2"/><rect class="d-gold" x="38" y="36" width="36" height="36" stroke-width="2"/><text transform="translate(56 64) scale(1.8)" text-anchor="middle" font-weight="bold">T</text><path class="d-softf" d="M80 38 H132 V43 H80 Z M80 49 H132 V54 H80 Z M80 60 H132 V65 H80 Z M38 80 H132 V85 H38 Z M38 91 H132 V96 H38 Z M38 102 H132 V107 H38 Z M38 113 H132 V118 H38 Z M38 124 H132 V129 H38 Z M38 135 H132 V140 H38 Z M38 146 H132 V151 H38 Z M38 157 H132 V162 H38 Z M38 168 H132 V173 H38 Z M38 179 H132 V184 H38 Z M38 190 H132 V195 H38 Z M38 201 H110 V206 H38 Z"/><path class="d-ink" d="M156 30 H196" stroke-width="1.5"/><text x="200" y="26" font-weight="bold">Border of vines</text><text class="s" x="200" y="42">and leaves</text><path class="d-ink" d="M76 54 H196" stroke-width="1.5"/><text x="200" y="74" font-weight="bold">Large decorated</text><text x="200" y="90" font-weight="bold">first letter</text><path class="d-ink" d="M134 150 H196" stroke-width="1.5"/><text x="200" y="146" font-weight="bold">Dense, dark</text><text x="200" y="162" font-weight="bold">blocks of type</text><text class="s" x="200" y="200">Everything on the</text><text class="s" x="200" y="215">page is designed</text><text class="s" x="200" y="230">as one whole</text></svg>', alt:"A book page made for this lesson. A green border with winding vines surrounds the page. At the top left, a large letter T in a decorated square. The rest of the page is dense, dark lines of text. Labels point to the border, the large first letter and the blocks of type.", cap:"An original page in the general Arts and Crafts manner. Compare it with the real Kelmscott books on the V&A website."}
    ]},
    {h:"Crafts movements elsewhere", body:[
      "Other countries had their own debates about factories and hand work, with their own reasons.",
      "In Japan, the thinker **Yanagi Sōetsu**, together with the potters Hamada Shōji and Kawai Kanjirō, coined the word **[[mingei]]** in 1925. It means crafts of the people: everyday bowls, baskets, cloth and tools made by unknown makers. Yanagi argued that this kind of plain, useful work could be more beautiful than objects made to impress. In 1936 he opened the Japan Folk Crafts Museum in Tokyo.",
      "Mingei and Arts and Crafts share a respect for hand work and everyday objects, and the two groups knew about each other. But mingei grew from Japanese traditions and questions. It was not a copy of the British movement.",
      {warn:"Both movements had a problem that Morris himself knew well: careful hand work costs more. Many Arts and Crafts objects were bought mainly by wealthy people, not the ordinary workers the movement wanted to help."}
    ]},
    {h:"A repeat pattern", body:[
      {h:"Your turn 1"},
      "Morris designed patterns that repeat across a whole wall without showing where one tile ends. Try a simple version. On paper or in ibisPaint X:",
      {ol:[
        "Draw one simple motif from a plant: a leaf, a flower or a seed head, inside a square about 5 cm wide. Keep it to a few shapes.",
        "Repeat it in a grid of three by three squares. Paper is easiest: trace the motif against a window, moving the paper one square each time. In ibisPaint X, you can duplicate the layer and move each copy with the move or transform tool (if your version looks different, look for a duplicate option in the layer window).",
        "Now make a second version where every other column is moved down by half a square. This is called a **half-drop repeat**.",
        "Photograph both. In your notes, write which one looks more like a continuous pattern, and why."
      ]},
      "What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What to notice in Your turn 1.**",
      {list:[
        "In the simple grid, the eye quickly sees rows and columns. The pattern looks like a set of tiles.",
        "In the half-drop, the motifs make diagonal lines, and the square edges are harder to see. The pattern looks more like a growing plant. Many wallpaper and fabric designers use half-drops for this reason.",
        "If part of your motif touches the edge of its square, it must line up with the next square. Otherwise you see breaks."
      ]},
      "Repetition is one of the principles you will meet again in Unit 3. A good repeat feels calm, because the eye knows what comes next."
    ]},
    {h:"Art Nouveau: the new art", body:[
      "From about 1890 to about 1910, a new style spread across Europe and beyond. It was called **[[art-nouveau|Art Nouveau]]**, “new art”, after a store in Paris, the Maison de l’Art Nouveau, opened by the dealer Siegfried Bing in 1895. It had other names in other places:",
      {table:[["Name","Where"],["Jugendstil (“youth style”), after the magazine *Jugend*","Germany"],["Secession style","Vienna, Austria"],["Modernisme","Catalonia, Spain"],["Stile Liberty","Italy"]]},
      "Art Nouveau designers wanted one style for everything: posters, books, jewelry, furniture and whole buildings. In Brussels, Victor Horta designed houses with iron and glass shaped like plants. In Paris, Hector Guimard designed the green iron entrances to the new Métro stations in 1900.",
      "Its typical features are **long, curving lines** taken from plants and flowing hair. It also uses flat areas of color with outlines, decorative frames, and **lettering drawn to match the picture**."
    ]},
    {h:"Lessons from Japanese prints", body:[
      "After Japan opened more ports to foreign trade in the 1850s, Japanese prints, fans and ceramics were sold and shown in Paris and London. European artists collected them. This fashion for Japanese art is called **[[japonisme]]**.",
      "What did they learn from prints such as Hokusai’s *Under the Wave off Kanagawa* (often called *The Great Wave*, about 1831)?",
      {list:["**Flat areas of color** instead of shading","**Strong outlines** around shapes","**Unusual cropping:** a figure or object cut off by the edge of the picture","**Empty space** as an active part of the picture","**Pictures seen from above or from an unusual angle**"]},
      "In Paris, **Henri de Toulouse-Lautrec** (1864–1901) used these lessons in his first poster, *Moulin Rouge: La Goulue* (1891). The watching crowd is a band of flat black shapes, and a gray dancer in front is cut off by the bottom edge.",
      "Ideas traveled the other way too. Around 1900, some Japanese magazine and book designers borrowed Art Nouveau curves for their covers. Design history is full of exchanges like this."
    ]},
    {h:"Mucha and the theater poster", body:[
      "One of the best-known Art Nouveau poster artists was **Alphonse Mucha** (1860–1939), born in Moravia, today part of the Czech Republic. He worked in Paris. At the end of 1894, he designed a poster for the actor Sarah Bernhardt in the play *Gismonda*. It went up on Paris streets in January 1895.",
      "In words: the poster is tall and narrow, almost life-size. Bernhardt stands in a long, richly patterned robe, holding a palm branch. Behind her head is a decorated arch, like a halo. The title is set in a band at the top, in lettering designed to fit the picture. The colors are soft and muted. You can see the real poster on the V&A’s website (link at the end of the lesson).",
      {fig:'<svg viewBox="0 0 340 272"><rect class="d-panel" x="40" y="8" width="104" height="246" rx="8" stroke-width="2"/><rect class="d-gold" x="48" y="16" width="88" height="26" rx="13" stroke-width="2"/><text x="92" y="34" text-anchor="middle" font-weight="bold">FLORA</text><circle class="d-gold" cx="92" cy="92" r="36" stroke-width="2"/><circle class="d-rose" cx="92" cy="92" r="13" stroke-width="2"/><path class="d-ink" d="M82 96 C60 120 80 150 58 176 M102 96 C124 120 104 150 126 176" stroke-width="2.5"/><path class="d-sage" d="M92 106 C74 150 66 200 62 240 L122 240 C118 200 110 150 92 106 Z" stroke-width="2"/><path class="d-ink" d="M52 246 C70 228 114 254 132 236" stroke-width="2"/><path class="d-ink" d="M148 30 H190" stroke-width="1.5"/><text x="194" y="26" font-weight="bold">Lettering made</text><text x="194" y="42" font-weight="bold">for the picture</text><path class="d-ink" d="M130 80 H190" stroke-width="1.5"/><text x="194" y="76" font-weight="bold">A circle frames</text><text x="194" y="92" font-weight="bold">the head</text><path class="d-ink" d="M122 150 H190" stroke-width="1.5"/><text x="194" y="146" font-weight="bold">Long, curving</text><text x="194" y="162" font-weight="bold">lines</text><text class="s" x="194" y="178">hair, robes, stems</text><path class="d-ink" d="M146 220 H190" stroke-width="1.5"/><text x="194" y="216" font-weight="bold">Tall, narrow</text><text x="194" y="232" font-weight="bold">format</text></svg>', alt:"A tall, narrow poster made for this lesson. At the top, the word FLORA in a rounded band. Below, a large circle frames a simple head, with long curving lines for hair. A long robe reaches the bottom. Labels point to the lettering, the circle, the curving lines and the tall format.", cap:"An original poster in the general Art Nouveau manner. It is not a copy of any real poster."}
    ]},
    {h:"Compare the two styles", body:[
      {h:"Your turn 2"},
      "Look again at the Arts and Crafts book page and the Art Nouveau poster in this lesson. In your notes, write:",
      {ol:["Two features the two styles share.","Two ways they are different.","Which one you would choose as a starting idea for a wedding invitation, and which for a café’s summer poster. Give one reason for each."]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answer to Your turn 2.**",
      {ol:[
        "**Shared:** both take shapes from nature, such as leaves, vines and flowers. Both also treat lettering and decoration as one whole.",
        "**Different:** the Arts and Crafts page is dense, dark and framed by a heavy border, like an early printed book. The Art Nouveau poster is lighter, with long flowing curves, one large figure and much more empty space.",
        "**Choices:** an Arts and Crafts border could suit a wedding invitation, because it feels careful and traditional. Art Nouveau curves could suit a café’s summer poster, because they feel light and lively. Other answers are fine if the reason links to the job."
      ]}
    ]},
    {h:"A poster with a natural frame", body:[
      "Now try an Art Nouveau idea in the Design Lab: a frame and a title that belong together, without hiding the facts.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l2-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a poster with a natural frame",
       prompt:"Make a poster for an invented tea garden’s summer evenings, in an Art Nouveau spirit. Use a large circle or rounded frame behind the title, colors from nature, and lettering that fits the frame. Keep the days and time easy to read.",
       text:"**A poster with a natural frame.**\n\nThe Lotus Tea Garden opens in the evenings during the summer. The owner wants a poster that feels calm and natural, and a little old-fashioned.\n\n**Must include:** Lotus Tea Garden · Summer evenings · Fridays and Saturdays, 6–10 p.m. · Live music on the terrace.\n\n**Style ideas:** put a large circle behind the title, like a halo or a moon. Use pill shapes or rounded boxes as frames. Choose two or three colors from nature, such as leaf green, ochre and plum. Use a decorative font for the title only, such as Bodoni Moda or Pacifico. If the lab has an arc shape, a long arc makes a good Art Nouveau curve.\n\n**Limit:** the details must stay in a plain, readable font.",
       rubric:["A large circle or rounded frame is behind the title","The title and the frame look designed together","I used two or three colors from nature","The day and time are in a plain, readable font","No decoration covers any of the facts"]},
      "Zoom out to check: can you still read the days and the time? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: a pale cream.\nTop half: a large ochre circle, with “Lotus Tea Garden” across its middle in a large decorative serif (Bodoni Moda), in dark plum.\nAround the circle: two tall, thin green pill shapes on the left and right, like stems.\nBottom half: “Summer evenings” in the same decorative font, smaller. Below it, the days, the time and the music line in a plain sans serif, dark plum on cream.", label:"Model answer to Your turn 3"},
      "The model keeps decoration in the top half and facts in the bottom half. That way the mood and the information don’t fight."
    ]},
    {h:"What lasted, and a warning", body:[
      "These movements left habits that designers still use: **care in making**, patterns from nature, and the idea that **image and lettering can be designed together**. Many book covers, wine labels and café menus today borrow from them.",
      "They also show a danger you met in Unit 1: decoration can push information aside. An Art Nouveau poster for a theater could take its time, because people knew the actor. A notice about a changed bus route can’t. Use the style where the mood is part of the job.",
      {key:"Borrow the habits (care, nature, image and lettering together), not every curl. Keep the facts easy to read."}
    ]},
    {h:"See the real works", body:[
      {list:[
        "[Introducing William Morris (V&A)](https://www.vam.ac.uk/articles/introducing-william-morris)",
        "[William Morris and the printed book (V&A blog)](https://www.vam.ac.uk/blog/museum-life/william-morris-and-the-printed-book)",
        "[Alphonse Mucha, poster for *Gismonda* (V&A collections)](https://collections.vam.ac.uk/item/O137555/gismonda-bernhardt-theatre-de-la-poster-mucha-alphonse/)",
        "[Hokusai’s “Great Wave” (The Met)](https://www.metmuseum.org/articles/great-wave)"
      ]},
      "On each page, find two of the features from this lesson."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking “old-fashioned” means “badly designed”","These styles were carefully designed for their time and job"],["Putting the facts inside a busy pattern","Keep a plain area for the facts"],["Using a decorative font for every line","Decorative for the title only; plain for the details"],["Calling every curvy design “Art Nouveau”","Look for the set of features: long curves, flat color, lettering made for the picture"],["Treating Japan only as an “influence” on Europe","Japanese art had its own aims, makers and history"]]}
    ]},
    {h:"Key words", body:[
      {terms:["arts-and-crafts-movement","mingei","art-nouveau","japonisme"]},
      "Read more: *Graphic Design and Print Production Fundamentals* (BCcampus), [section 1.2 “William Morris and the Arts & Crafts Movement”](https://opentextbc.ca/graphicdesign/chapter/chapter-2/)."
    ]}
   ],
   try:[
    {id:"d1u2-l2-x1", after:0, type:"mcq", q:"What did the Arts and Crafts movement mainly object to?", options:[
      {t:"Cheap, carelessly made factory goods and dull factory work", ok:true, why:"Its members wanted well-made, honest objects and satisfying work."},
      {t:"Hand-made furniture and books", why:"They valued hand work. That was the point of the movement."},
      {t:"Patterns based on plants", why:"Plant patterns were one of their main subjects."},
      {t:"The use of strong colors and patterns in homes and public buildings", why:"They used rich colors in textiles and wallpapers."}
    ]},
    {id:"d1u2-l2-x2", after:1, type:"mcq", q:"Which description fits a book from William Morris’s Kelmscott Press?", options:[
      {t:"Plain white pages with small sans-serif type and lots of empty space around the text", why:"That describes later, modernist books, not Morris’s."},
      {t:"Dense dark type, decorated borders and large decorated first letters", ok:true, why:"Morris modeled his books on early printed books."},
      {t:"Photographs printed in full color on glossy paper", why:"Kelmscott books used woodcut pictures, not color photographs."},
      {t:"Pages produced by a computer layout program", why:"The press worked in the 1890s, by hand."}
    ]},
    {id:"d1u2-l2-x3", after:2, type:"mcq", q:"What does the Japanese word *mingei*, coined in 1925, refer to?", options:[
      {t:"Expensive objects made by famous artists for the emperor and his court", why:"Mingei means the opposite: everyday things made by ordinary people whose names we often don’t know."},
      {t:"Crafts of the people: plain, useful objects for everyday life", ok:true, why:"Yanagi Sōetsu and his friends found beauty in this everyday work."},
      {t:"Factory-made copies of European furniture", why:"Mingei valued hand work and local tradition."},
      {t:"A style of poster printed in Paris", why:"Mingei is about everyday crafts in Japan."}
    ]},
    {id:"d1u2-l2-x4", after:5, type:"match", q:"Match each local name of Art Nouveau to where it was used.", pairs:[
      ["Jugendstil","Germany","Named after the magazine *Jugend* (“youth”)."],
      ["Secession style","Vienna","Named after the artists’ group that broke away in Vienna."],
      ["Modernisme","Catalonia","The Catalan form, seen in Barcelona’s buildings."],
      ["Stile Liberty","Italy","Named after a London store that sold the style."]
    ]},
    {id:"d1u2-l2-x5", after:6, type:"mcq", q:"Which idea did many European artists take from Japanese prints?", options:[
      {t:"Heavy shading and careful perspective to make everything look three-dimensional", why:"The prints used flat color. That was what felt new."},
      {t:"Flat areas of color, strong outlines and unusual cropping", ok:true, why:"These features appear in many Art Nouveau posters."},
      {t:"Photographs combined with type", why:"That came later, in the 1920s."},
      {t:"Using only black and white", why:"The prints they admired were in color."}
    ]},
    {id:"d1u2-l2-x6", after:7, type:"sort", q:"Sort each item by movement.", buckets:["Arts and Crafts","Art Nouveau"], items:[
      {t:"Hand-printed books with dense borders", b:0, why:"Morris’s Kelmscott Press made books like these."},
      {t:"A tall theater poster with a halo-like arch behind the actor", b:1, why:"That describes Mucha’s *Gismonda* poster."},
      {t:"Green iron Métro entrances shaped like plants, Paris 1900", b:1, why:"Hector Guimard designed them."},
      {t:"The belief that work should give the maker pleasure and pride", b:0, why:"Morris took this idea from Ruskin."},
      {t:"A name taken from a Paris store opened in 1895", b:1, why:"The style was named after Siegfried Bing’s store, the Maison de l’Art Nouveau."},
      {t:"Wallpapers of repeating leaves and birds, made by a company founded in 1861", b:0, why:"This was Morris’s firm."}
    ]},
    {id:"d1u2-l2-x7", after:12, type:"mcq", q:"A volunteer wants a notice about a changed bus route in full Art Nouveau style, with a curly frame around every line. What is the best advice?", options:[
      {t:"Go ahead, because a beautiful notice is always read more carefully than a plain one", why:"Decoration can slow people down when they need facts quickly."},
      {t:"Keep the route changes plain; add decoration only if it doesn’t slow reading", ok:true, why:"The job is information. Mood is less important here."},
      {t:"Use a different decorative style for each line", why:"That would make it even harder to read."},
      {t:"Leave out the details and just show the decoration", why:"Then the notice can’t do its job."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find the old styles", how:["Look for one design near you that borrows from Arts and Crafts or Art Nouveau: a label, a café sign, a book cover, a building detail.","Photograph it and list two features from this lesson that you can see."]},
     {t:"Something useful and beautiful", how:["Choose one everyday object you own that you find both useful and beautiful.","Write why, using words from this lesson: materials, pattern, care in making."]},
     {t:"Reflect", how:["When does decoration help a design, and when does it get in the way? Give one example of each from your own life."]}
   ], proof:"Photos of your two repeat patterns, your style comparison, and a tea-garden poster saved in the Design Lab."},
   sources:[
     {t:"V&A: Introducing William Morris", url:"https://www.vam.ac.uk/articles/introducing-william-morris"},
     {t:"Wikipedia: Mingei (cites Kikuchi, Japanese Modernisation and Mingei Theory)", url:"https://en.wikipedia.org/wiki/Mingei"},
     {t:"V&A collections: Gismonda poster, Alphonse Mucha", url:"https://collections.vam.ac.uk/item/O137555/gismonda-bernhardt-theatre-de-la-poster-mucha-alphonse/"}
   ]
  },
  /* ===================== LESSON 3 · Bauhaus and modernism ===================== */
  {id:"d1u2-l3", title:"Bauhaus and modernism", minutes:70,
   hook:{q:"In 1925, the Bauhaus designer Herbert Bayer drew a new alphabet. What was unusual about it?", options:["It had no lowercase letters","It had no capital letters","It could only be printed in red","It was drawn by a machine"], answer:1,
     reveal:"**It had no capital letters.** Bayer argued that one set of letters was simpler and more modern: we don’t speak in capitals, so why write in two alphabets? From 1925 the Bauhaus used lowercase in much of its printed material. This lesson shows how designers between the two world wars tried to start again from basic shapes, function and new technology."},
   goals:[
     "Explain what modernism in design means and where the idea “form follows function” comes from",
     "Describe the Bauhaus: when and where it worked, what it taught, and why it closed",
     "Tell serif and sans-serif letters apart, and set a layout asymmetrically",
     "Recognize Constructivism, De Stijl and Art Deco by their main features"
   ],
   learn:[
    {h:"A fresh start after the war", body:[
      {lead:"The First World War ended in 1918. Many artists and designers in Europe felt that the old world had failed, and that design should help build a new one."},
      "They looked at machines, factories, cars and airplanes, and asked what a modern design should look like. Their answer was usually: **start from the job, the materials and the way the object is made**, not from decoration copied from the past. This set of ideas is called **[[design-modernism|modernism]]** in design.",
      "A phrase often used for it is **“form follows function”**. It comes from the American architect Louis Sullivan, who wrote in 1896 that “form ever follows function”. He meant that a building’s shape should grow from what it is for. Modernist designers used the phrase more strictly than he did: for many of them, it meant removing ornament altogether."
    ]},
    {h:"The Bauhaus", body:[
      "The most famous modernist school was the **[[bauhaus|Bauhaus]]** in Germany. The architect Walter Gropius founded it in Weimar in 1919. Its aim was to bring all the arts together, and to train students in a workshop as well as in a classroom.",
      {table:[["When","What happened"],["1919","Founded in Weimar by Walter Gropius"],["1923","Gropius turns the school toward industry: “Art and technology: a new unity”"],["1925","Moves to Dessau; its new building opens in 1926"],["1932","The Nazi-led city council closes the Dessau school; it reopens in Berlin"],["1933","After a police raid, the teachers close the school for good"]]},
      "Students first took a basic course in shapes, colors and materials. Then they joined a workshop: weaving, metal, furniture, wall painting, printing and advertising, and others. Teachers included the painters Wassily Kandinsky and Paul Klee, and the designers László Moholy-Nagy and Josef Albers.",
      "The school welcomed women, but many were pushed into the weaving workshop rather than architecture or metalwork. **Gunta Stölzl** led the weaving workshop and was the first woman to hold the title of master there."
    ]},
    {h:"Bauhaus graphic design", body:[
      "Herbert Bayer, a former student, led the printing and advertising workshop from 1925. László Moholy-Nagy wrote about **“typophoto”**: the combination of type and photography as the new language of print. Bauhaus posters, books and stationery usually had these features:",
      {fig:'<svg viewBox="0 0 340 270"><rect class="d-panel" x="10" y="8" width="150" height="230" stroke-width="2"/><rect class="d-inkf" x="22" y="20" width="16" height="206"/><circle class="d-rose" cx="112" cy="70" r="38" stroke-width="2"/><rect class="d-gold" x="60" y="120" width="56" height="56" stroke-width="2"/><rect class="d-lup" x="44" y="190" width="104" height="10" stroke-width="0"/><text x="46" y="218" font-weight="bold">open studio</text><text class="s" x="46" y="232">sat 9 may · 10–4</text><path class="d-ink" d="M154 70 H196" stroke-width="1.5"/><text x="200" y="58" font-weight="bold">Basic shapes</text><text class="s" x="200" y="74">circle, square, bar</text><path class="d-ink" d="M150 214 H196" stroke-width="1.5"/><text x="200" y="202" font-weight="bold">Lowercase</text><text x="200" y="218" font-weight="bold">sans serif</text><path class="d-ink" d="M42 120 C70 110 140 130 196 132" stroke-width="1.5"/><text x="200" y="128" font-weight="bold">Asymmetric</text><text class="s" x="200" y="144">weight on one side,</text><text class="s" x="200" y="159">balanced by space</text><text class="s" x="200" y="230">Real posters used</text><text class="s" x="200" y="245">red, yellow, blue</text><text class="s" x="200" y="260">and black</text></svg>', alt:"A poster made for this lesson. A thick black vertical bar runs down the left edge. A large circle is at the top right, and a square is in the middle. A thin colored bar crosses near the bottom, above the words open studio and sat 9 may, 10 to 4, in lowercase. Labels point to the basic shapes, the lowercase sans serif and the asymmetric layout.", cap:"An original poster in the general Bauhaus manner. Notice how much empty space there is."},
      "Notice what is missing: borders, curls and pictures of plants. The shapes and the type are the decoration."
    ]},
    {h:"Serif and sans serif", body:[
      "Modernist designers preferred letters **without serifs**. A **[[serif]]** is a small finishing stroke at the end of a letter’s main strokes. Letters without them are called **[[sans-serif|sans serif]]** (“sans” is French for “without”).",
      {fig:'<svg viewBox="0 0 340 190"><path class="d-inkf" d="M50 40 H62 V140 H50 Z M98 40 H110 V140 H98 Z M62 84 H98 V94 H62 Z"/><path class="d-rose" d="M42 36 H70 V42 H42 Z M42 138 H70 V144 H42 Z M90 36 H118 V42 H90 Z M90 138 H118 V144 H90 Z" stroke-width="1.5"/><path class="d-inkf" d="M220 40 H233 V140 H220 Z M267 40 H280 V140 H267 Z M233 84 H267 V94 H233 Z"/><text x="80" y="168" text-anchor="middle" font-weight="bold">Serif</text><text class="s" x="80" y="184" text-anchor="middle">small strokes at the ends</text><text x="250" y="168" text-anchor="middle" font-weight="bold">Sans serif</text><text class="s" x="250" y="184" text-anchor="middle">plain ends</text></svg>', alt:"Two capital H letters. The left one has small horizontal strokes, colored, at the top and bottom of each upright stroke: these are serifs. The right one has plain ends: sans serif.", cap:"The colored parts are the serifs."},
      "Sans-serif letters looked new in the 1920s: plain, built from simple strokes, like machines. In 1927 the German designer Paul Renner published **Futura**, a sans serif built from circles and straight lines. It was not made at the Bauhaus, but it shared its ideas. In the Design Lab, **Jost** is a free typeface in the same geometric tradition.",
      {tip:"Unit 5 explains the families of typefaces in detail. For now, just notice serifs or their absence."}
    ]},
    {h:"The New Typography", body:[
      "In 1928 the German typographer Jan Tschichold published a book called *Die neue Typographie* (“The New Typography”). It gave rules for modern printed matter:",
      {list:["Use sans-serif type.","Don’t center everything. Set text in an **asymmetric** layout, usually lined up on the left.","Show what matters through **contrast** of size and weight, not through decoration.","Treat empty space as an active part of the page.","Use photographs rather than drawings."]},
      {fig:'<svg viewBox="0 0 340 230"><rect class="d-panel" x="10" y="8" width="150" height="190" stroke-width="2"/><path class="d-softf" d="M45 30 H125 V40 H45 Z M35 52 H135 V60 H35 Z M55 72 H115 V78 H55 Z M50 90 H120 V96 H50 Z M40 108 H130 V114 H40 Z M60 126 H110 V132 H60 Z M52 150 H118 V156 H52 Z M62 168 H108 V174 H62 Z"/><rect class="d-panel" x="180" y="8" width="150" height="190" stroke-width="2"/><path class="d-inkf" d="M194 30 H300 V50 H194 Z"/><rect class="d-rose" x="194" y="60" width="60" height="6" stroke-width="0"/><path class="d-softf" d="M194 120 H270 V126 H194 Z M194 134 H262 V140 H194 Z M194 148 H276 V154 H194 Z M194 172 H240 V180 H194 Z"/><text x="85" y="218" text-anchor="middle" font-weight="bold">Centered</text><text x="255" y="218" text-anchor="middle" font-weight="bold">Asymmetric</text></svg>', alt:"Two pages. Left: eight lines of similar size, all centered. Right: one large, heavy heading at the top left, with a short colored rule under it. Then comes a large empty area, and a group of small lines near the bottom, lined up on the left.", cap:"The same amount of text, centered and asymmetric. On the right, size, weight and space show what comes first."},
      "An **[[asymmetric-typography|asymmetric]]** layout isn’t messy. It is balanced, the way a heavy object near the center of a seesaw can balance a light one far away. Later in life Tschichold turned back to centered, classical layouts for books. Both ways can work; the choice depends on the job."
    ]},
    {h:"From centered to asymmetric", body:[
      {h:"Your turn 1"},
      "Here is the text of a notice, set centered, line by line, all at the same size:",
      {ex:"PHOTO EXHIBITION\nNew Faces\nWork by students of the evening photography class\nMay 3–17\nTown Hall Gallery\nOpen daily 10 a.m.–6 p.m.\nFree entry", label:"Your turn 1: the notice"},
      {ol:["On paper, draw two small page frames side by side.","In the first, sketch the notice as it is: every line centered, all the same size.","In the second, make it asymmetric: line everything up on the left, make one line much bigger and heavier, group the facts, and leave one large empty area.","Write one sentence: what do you see first in each version?"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answer to Your turn 1.**",
      {ex:"Centered version: every line has the same size, so the eye reads from the top and nothing stands out. “New Faces” is lost in the middle.\n\nAsymmetric version, lined up on the left. “New Faces” is very large and bold at the top. “Photo exhibition” is small, in capitals, just above it. A short colored bar comes next. The middle of the page is empty. At the bottom: “May 3–17 · Town Hall Gallery” in bold. Below it, smaller: “Open daily 10 a.m.–6 p.m. · Free entry”, and then the line about the students.\n\nFirst seen: in the centered version, the first line; in the asymmetric version, “New Faces”.", label:"Model answer"},
      "If your asymmetric version still feels like a list, make the main line even bigger and leave more empty space."
    ]},
    {h:"Constructivism and De Stijl", body:[
      "Other modern movements of the same years used geometry in different ways.",
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="6" y="8" width="102" height="150" stroke-width="2"/><path class="d-inkf" d="M14 140 L96 30 L104 38 L22 148 Z"/><path class="d-rose" d="M30 150 L100 70 L104 92 L48 154 Z" stroke-width="1.5"/><circle class="d-softf" cx="40" cy="44" r="16"/><path class="d-panel" d="M58 96 L84 70 L100 86 L74 112 Z" stroke-width="1.5"/><rect class="d-panel" x="119" y="8" width="102" height="150" stroke-width="2"/><rect class="d-rose" x="119" y="8" width="60" height="70" stroke-width="0"/><rect class="d-gold" x="185" y="120" width="36" height="38" stroke-width="0"/><rect class="d-lup" x="119" y="120" width="30" height="38" stroke-width="0"/><path class="d-ink" d="M179 8 V158 M119 78 H221 M149 78 V158 M185 78 V158 M119 120 H221" stroke-width="5"/><rect class="d-panel" x="232" y="8" width="102" height="150" stroke-width="2"/><path class="d-gold" d="M283 150 L238 60 M283 150 L258 40 M283 150 L283 30 M283 150 L308 40 M283 150 L328 60" stroke-width="2"/><path class="d-inkf" d="M253 150 V128 H263 V112 H273 V96 H293 V112 H303 V128 H313 V150 Z"/><text x="57" y="178" text-anchor="middle" font-weight="bold">Constructivism</text><text class="s" x="57" y="194" text-anchor="middle">diagonal shapes</text><text x="170" y="178" text-anchor="middle" font-weight="bold">De Stijl</text><text class="s" x="170" y="194" text-anchor="middle">straight lines only</text><text x="283" y="178" text-anchor="middle" font-weight="bold">Art Deco</text><text class="s" x="283" y="194" text-anchor="middle">rays, steps, shine</text></svg>', alt:"Three small panels. Constructivism: a thick black diagonal bar and a red diagonal shape crossing the page, a gray circle and a tilted rectangle. De Stijl: a grid of thick black horizontal and vertical lines with a few rectangles filled in red, yellow and blue. Art Deco: rays spreading from the bottom center behind a stepped, symmetrical black shape like a tower.", cap:"Original sketches of the general features of three movements."},
      {list:[
        "**[[russian-constructivism|Constructivism]]** (Russia, after the 1917 revolution): Alexander Rodchenko, Varvara Stepanova, El Lissitzky and others made art work for the new state. They designed posters, books and propaganda, using **diagonals**, red and black, bold sans-serif type and **photomontage** (photos cut up and combined). In El Lissitzky’s poster *Beat the Whites with the Red Wedge* (1919–1920), a sharp red triangle drives into a white circle: a picture of the civil war made only of shapes.",
        "**[[de-stijl|De Stijl]]** (the Netherlands, from 1917): Theo van Doesburg, Piet Mondrian and others kept mostly to straight horizontal and vertical lines. Their colors were the three primary colors (red, yellow, blue), plus black, white and gray."
      ]}
    ]},
    {h:"Art Deco: modern and glamorous", body:[
      "Not all modern design rejected decoration. **[[art-deco|Art Deco]]** took its name from a big exhibition of decorative arts in Paris in 1925. It used geometric decoration: **sunbursts, zigzags, steps, and shiny materials**. It suggested speed, luxury and the city.",
      "In France, the poster artist **A. M. Cassandre** made famous Art Deco posters for trains and ships. In his 1935 poster for the ocean liner *Normandie*, the huge bow of the ship rises over a tiny strip of sea, seen from below.",
      "Art Deco became a worldwide style for buildings, cinemas and posters. You can see it in New York and Miami, in Shanghai and Havana, and in Mumbai. In 2018 UNESCO listed Mumbai’s Art Deco buildings along the seafront as World Heritage, together with the city’s Victorian Gothic buildings."
    ]},
    {h:"A composition from shapes", body:[
      {h:"Your turn 2"},
      "Make a composition the Bauhaus way, from basic shapes only. Use colored paper, pages from an old magazine, or paper you color with markers. In ibisPaint X you can use the shape tools instead.",
      {ol:["Cut out one large circle, one square, one triangle and one long, thick strip.","Arrange them on a sheet of paper in three ways: (a) mirror-like, the same on both sides; (b) uneven but balanced; (c) with the strip on a strong diagonal.","Photograph each arrangement.","In your notes, write which one feels calm, which feels balanced, and which feels most active. Why?"]},
      "What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What to notice in Your turn 2.**",
      {list:["**Symmetrical** layouts feel calm and formal, sometimes too still. They suit invitations, awards and official notices.","**Asymmetric but balanced** layouts feel modern and alive. A big shape on one side is balanced by space or a smaller shape on the other.","**Diagonals** feel the most active: they suggest movement and tension. Constructivist posters used them for exactly this reason."]},
      "If all three of your arrangements feel the same, try making one shape much bigger than the others. Contrast of size changes everything. Unit 3 explains balance in detail."
    ]},
    {h:"A Bauhaus-style poster", body:[
      "Now use the Bauhaus habits in the Design Lab.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l3-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a Bauhaus-style poster",
       prompt:"Make a poster for an invented makerspace’s open day, in the Bauhaus manner. Use basic shapes only, lowercase sans-serif type, a few strong colors plus black, and an asymmetric layout.",
       text:"**A Bauhaus-style poster.**\n\nThe Northside Makerspace, a shared workshop with tools for wood, metal, sewing and electronics, holds an open day.\n\n**Must include:** northside makerspace · open day · saturday, may 9 · 10 a.m.–4 p.m. · 14 canal street · try the tools, meet the makers.\n\n**Style rules:** use only circles, boxes and bars from the lab’s shapes. Use a geometric sans serif such as Jost, all in lowercase. Use three colors plus black. Line the text up on one side, and leave large empty areas.\n\n**Limit:** no borders, no pictures, no decorative fonts.",
       rubric:["I used only circles, boxes and bars","All the text is in a lowercase sans serif","I used no more than three colors plus black","The layout is asymmetric but feels balanced","The day, time and place are grouped together"]},
      "Then squint at your poster, or use the lab’s squint test. Do the shapes lead your eye to the words? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: off-white.\nLeft edge: a tall black bar from top to bottom.\nTop right: a large red circle that runs off the edge of the page.\nCenter: “northside makerspace” in bold Jost, very large, on two lines, lined up on the left next to the bar.\nUnder it: a short yellow bar, then “open day” in blue.\nBottom left: “saturday, may 9 · 10 a.m.–4 p.m. · 14 canal street” in two lines, then “try the tools, meet the makers” in a lighter weight.\nRight side below the circle: empty.", label:"Model answer to Your turn 3"},
      "The circle running off the edge is a common modernist move: it makes the page feel bigger than the paper. The empty right side balances the heavy bar on the left."
    ]},
    {h:"Modernism travels, and its limits", body:[
      "When the Bauhaus closed, many of its teachers left Germany. Josef and Anni Albers went to Black Mountain College in the United States in 1933. Moholy-Nagy founded the New Bauhaus in Chicago in 1937, and Gropius taught at Harvard. Modernist ideas spread through schools and companies around the world, as the next lesson shows.",
      "Modernists often believed their style was **universal**: right for everyone, everywhere. Later critics pointed out that this view could treat local traditions as old-fashioned, and that a “neutral” style still carries the values of the people who made it. Both views are worth keeping in mind as you read the rest of this unit.",
      {key:"Modernism asks: what is the job, what is the material, what is the method? Those are good questions for any design, in any style."}
    ]},
    {h:"See the real works", body:[
      {list:[
        "[The Bauhaus, 1919–1933 (The Met)](https://www.metmuseum.org/essays/the-bauhaus-1919-1933)",
        "[Bauhaus: the graphic design department goes back to school (MoMA)](https://www.moma.org/explore/inside_out/2009/11/06/bauhaus-the-graphic-design-department-goes-back-to-school/)",
        "[Herbert Bayer, proof sheet for the universal alphabet (V&A collections)](https://collections.vam.ac.uk/item/O1348589/proof-sheet-for-the-universal-proof-bayer-herbert)",
        "[El Lissitzky, *Beat the Whites with the Red Wedge* (Museum of Fine Arts, Boston)](https://collections.mfa.org/objects/314484)"
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking “Bauhaus” is one fixed style","It was a school with many teachers and changing ideas"],["Thinking modernist means empty and cold","Good modernist work uses contrast, color and space with energy"],["Mixing many shapes, fonts and colors and calling it “Bauhaus”","Few shapes, one type family, few colors"],["Thinking asymmetric means random","It is balanced on purpose"],["Believing one style is right for everyone","Choose a style for the job and the audience"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-modernism","bauhaus","serif","sans-serif","asymmetric-typography"]},
      "Constructivism, De Stijl and Art Deco are in the glossary too: tap their names in the lesson text.",
      "Read more: *Graphic Design and Print Production Fundamentals* (BCcampus), [section 1.4 “Bauhaus”](https://opentextbc.ca/graphicdesign/chapter/chapter-4/)."
    ]}
   ],
   try:[
    {id:"d1u2-l3-x1", after:0, type:"mcq", q:"What did many modernist designers mean by “form follows function”?", options:[
      {t:"Shape should come from the job, the materials and the method", ok:true, why:"That is how they used Sullivan’s phrase."},
      {t:"Every design must be symmetrical", why:"Many modernists preferred asymmetric layouts."},
      {t:"Designs should copy the proportions and forms of ancient Greek and Roman buildings", why:"Modernists wanted to stop copying old styles."},
      {t:"Function doesn’t matter as long as the form is new", why:"That is the opposite of the phrase."}
    ]},
    {id:"d1u2-l3-x2", after:1, type:"order", q:"Put these events in the history of the Bauhaus in order.", items:[
      {t:"Walter Gropius founds the school in Weimar", why:"This happened in 1919."},
      {t:"The school moves to Dessau", why:"This happened in 1925."},
      {t:"The school reopens in Berlin after Dessau closes it", why:"This happened in 1932."},
      {t:"The teachers close the school for good after a police raid", why:"This happened in 1933."}
    ]},
    {id:"d1u2-l3-x3", after:3, type:"mcq", q:"What is a serif?", options:[
      {t:"A small finishing stroke at the end of a letter’s main strokes", ok:true, why:"Letters without these strokes are called sans serif."},
      {t:"The empty space inside a letter such as o, a or e, which keeps it open", why:"That space is called a counter."},
      {t:"A letter written in lowercase", why:"Lowercase and uppercase letters can both have serifs."},
      {t:"A thick bar used as decoration on a poster", why:"A bar is a shape, not part of a letter."}
    ]},
    {id:"d1u2-l3-x4", after:4, type:"mcq", q:"According to Tschichold’s New Typography, how should a designer show what matters most on a page?", options:[
      {t:"With decorative borders and ornaments around the most important line", why:"The New Typography rejected decoration."},
      {t:"With contrast of size and weight, in an asymmetric layout", ok:true, why:"Size, weight and space do the work that decoration used to do."},
      {t:"By centering every line", why:"Tschichold argued against centering everything, at least in this period."},
      {t:"By using a different typeface for each line", why:"He preferred one sans-serif family."}
    ]},
    {id:"d1u2-l3-x5", after:8, type:"match", q:"Match each movement to its main features.", pairs:[
      ["Constructivism","Diagonals, red and black, photomontage","Russian designers after 1917 used them for energy and politics."],
      ["De Stijl","Only horizontal and vertical lines, primary colors","The Dutch group kept to a strict set of elements."],
      ["Art Deco","Sunbursts, zigzags, steps and shine","It used geometry as decoration."],
      ["Bauhaus graphics","Basic shapes, lowercase sans serif, asymmetric layout","Herbert Bayer’s workshop used these from 1925."]
    ]},
    {id:"d1u2-l3-x6", after:8, type:"mcq", q:"Which statement about Art Deco is accurate?", options:[
      {t:"It rejected all decoration", why:"It used geometric decoration such as sunbursts and zigzags."},
      {t:"It was named after a 1925 Paris exhibition and spread worldwide", ok:true, why:"Its buildings and posters appear from New York to Mumbai."},
      {t:"It was a style used only in France, mostly for expensive furniture and jewelry", why:"It spread to many cities, including Shanghai, Havana and Mumbai."},
      {t:"It began at the Bauhaus", why:"The Bauhaus and Art Deco were different movements."}
    ]},
    {id:"d1u2-l3-x7", after:10, type:"mcq", q:"You want a poster to feel full of movement and energy. Which choice helps most?", options:[
      {t:"Center every element and make all shapes the same size", why:"That feels calm and formal."},
      {t:"Put a strong shape on a diagonal", ok:true, why:"Diagonals suggest movement and tension, as Constructivist posters show."},
      {t:"Add a thin border around the edge", why:"A border frames the page but doesn’t add movement."},
      {t:"Use only pale colors that are close to each other", why:"Low contrast makes a page feel quiet."}
    ]},
    {id:"d1u2-l3-x8", after:13, type:"mcq", q:"What did later critics say about the modernist claim that one style was right for everyone?", options:[
      {t:"That it was correct, so local traditions should be replaced", why:"Critics argued the opposite."},
      {t:"That it could sideline local traditions, and that no style is neutral", ok:true, why:"Every style carries the values of the people who made it."},
      {t:"That modernism was only about furniture", why:"Modernism covered posters, books, buildings and more."},
      {t:"That modernism never really spread beyond Germany and a few other European countries", why:"It spread widely, especially after 1933."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Modernism around you", how:["Find three designs that use the modernist habits: a sans-serif sign, a logo built from basic shapes, a page lined up on the left with lots of space.","Photograph them and write which habit each one uses."]},
     {t:"Serif hunt", how:["Look at five printed things at home: a book, a box, a bill, a menu, a label.","Write which use serif type and which use sans serif. Is there a pattern?"]},
     {t:"Reflect", how:["Do you prefer centered or asymmetric layouts? For which jobs would you choose each?"]}
   ], proof:"Two thumbnails of the photo notice, photos of three shape compositions, and a Bauhaus-style poster saved in the Design Lab."},
   read:[
     {book:"gdppf", where:"Chapter 1 “Design History”, Section 1.4 “Bauhaus”", note:"Optional. A short history of the Bauhaus and its ideas."}
   ],
   sources:[
     {t:"The Met: The Bauhaus, 1919–1933", url:"https://www.metmuseum.org/essays/the-bauhaus-1919-1933"},
     {t:"Bauhaus Kooperation: Bauhaus Berlin (dates of the move and the closure)", url:"https://bauhauskooperation.de/en/knowledge/the-bauhaus/phases/berlin"}
   ]
  },
  /* ===================== LESSON 4 · Swiss Style and the grid ===================== */
  {id:"d1u2-l4", title:"Swiss Style and the grid", minutes:70,
   hook:{q:"Before placing a single word, a designer divides a poster into equal columns with equal gaps between them. What is this structure called?", options:["A grid","A bleed","A collage","A watermark"], answer:0,
     reveal:"**A grid.** Designers in Switzerland in the 1950s made the grid the backbone of their work, and their way of working spread around the world. Today almost every website, app and magazine is built on a grid. In this lesson you learn the style, the people behind it, and how to calculate a grid yourself."},
   goals:[
     "Name the main features of Swiss Style (the International Typographic Style)",
     "Explain the parts of a layout grid: margins, columns, gutters, rows and modules",
     "Calculate column widths for a page",
     "Describe how the style spread, from Swiss schools to Tokyo 1964 and design schools in India"
   ],
   learn:[
    {h:"Order and clarity", body:[
      {lead:"In the 1950s, designers in Switzerland developed a clear, orderly way to design posters, books and signs. Most of them worked in Basel and Zurich."},
      "It is called **Swiss Style**, or the **[[international-typographic-style|International Typographic Style]]**, because it soon spread far beyond Switzerland. It grew from the modernist ideas of the last lesson. Some of its leading figures had studied at the Bauhaus, such as the designer and artist Max Bill.",
      "Its goal was **clarity**: information first, shown in a calm and neutral way, without the designer’s personal decoration. Switzerland has several official languages, and this is one reason often given for the style’s success there. Designers often had to set the same information in German, French and Italian, and a strict system helped."
    ]},
    {h:"The features", body:[
      {fig:'<svg viewBox="0 0 340 268"><rect class="d-panel" x="10" y="8" width="160" height="240" stroke-width="2"/><path class="d-soft" d="M22 8 V248 M52 8 V248 M62 8 V248 M92 8 V248 M102 8 V248 M132 8 V248 M142 8 V248 M158 8 V248" stroke-width="1" stroke-dasharray="3 4"/><text transform="translate(22 48) scale(2)" font-weight="bold">concert</text><circle class="d-rose" cx="77" cy="96" r="15" stroke-width="0"/><circle class="d-rose" cx="117" cy="96" r="15" stroke-width="0"/><circle class="d-gold" cx="117" cy="136" r="15" stroke-width="0"/><circle class="d-lup" cx="150" cy="136" r="8" stroke-width="0"/><circle class="d-rose" cx="77" cy="176" r="15" stroke-width="0"/><path class="d-softf" d="M22 204 H52 V208 H22 Z M22 212 H50 V216 H22 Z M22 220 H46 V224 H22 Z M62 204 H92 V208 H62 Z M62 212 H88 V216 H62 Z M62 220 H90 V224 H62 Z M62 228 H80 V232 H62 Z"/><path class="d-ink" d="M174 30 H200" stroke-width="1.5"/><text x="204" y="26" font-weight="bold">Sans serif,</text><text x="204" y="42" font-weight="bold">lined up left</text><path class="d-ink" d="M160 90 H200" stroke-width="1.5"/><text x="204" y="86" font-weight="bold">Columns</text><text class="s" x="204" y="102">(dashed lines)</text><path class="d-ink" d="M134 136 H200" stroke-width="1.5"/><text x="204" y="132" font-weight="bold">Shapes placed</text><text x="204" y="148" font-weight="bold">on the grid</text><text class="s" x="204" y="164">in a rhythm</text><path class="d-ink" d="M96 216 H200" stroke-width="1.5"/><text x="204" y="212" font-weight="bold">Small text in</text><text x="204" y="228" font-weight="bold">narrow columns</text></svg>', alt:"A poster made for this lesson, with dashed lines showing columns. The word concert is large, in lowercase sans serif, at the top left. Below, circles of the same size are placed in a rhythm on the columns. At the bottom left, small text is set in two narrow columns. Labels point to each feature.", cap:"An original poster in the general Swiss manner. Every edge lines up with a column."},
      {list:[
        "**A grid** that decides where everything goes",
        "**Sans-serif type**, often in one family, with contrast of size and weight",
        "Text **[[flush-left|flush left]]**: lined up on the left edge, with the right edge left uneven (“ragged”)",
        "**Asymmetric** layouts with large areas of white space",
        "**Photographs** or abstract geometric shapes instead of drawings",
        "A feeling of **objectivity**: the information speaks, not the designer"
      ]}
    ]},
    {h:"Two typefaces from 1957", body:[
      "Swiss designers first used older sans serifs, such as Akzidenz-Grotesk from Germany. In 1957 two new ones appeared that became world famous:",
      {list:[
        "**Helvetica.** The Haas type foundry near Basel, led by Eduard Hoffmann, asked the designer Max Miedinger to draw a new sans serif. It came out in 1957 as Neue Haas Grotesk. In 1960 the company Stempel in Germany renamed it **Helvetica**, from the Latin name for Switzerland, to sell it abroad.",
        "**Univers.** The Swiss designer Adrian Frutiger, working in Paris, designed Univers as a large family of weights and widths from the start. Instead of names like “bold condensed”, he gave each member a number."
      ]},
      "Both are plain, even and calm. Their makers hoped they would let the content speak. In the Design Lab, **Inter** is a free typeface in this “grotesque” tradition."
    ]},
    {h:"What a grid is", body:[
      "A **[[design-grid|grid]]** is a set of invisible lines that divides a page into parts. You place text and images along those lines. Its parts:",
      {fig:'<svg viewBox="0 0 340 272"><rect class="d-panel" x="10" y="8" width="180" height="250" stroke-width="2"/><path class="d-lup" d="M26 24 H68.7 V90 H26 Z M78.7 24 H121.3 V90 H78.7 Z M131.3 24 H174 V90 H131.3 Z M26 100 H68.7 V166 H26 Z M78.7 100 H121.3 V166 H78.7 Z M131.3 100 H174 V166 H131.3 Z M26 176 H68.7 V242 H26 Z M78.7 176 H121.3 V242 H78.7 Z M131.3 176 H174 V242 H131.3 Z" stroke-width="0"/><path class="d-ink" d="M100 16 H202" stroke-width="1.5"/><text x="206" y="20" font-weight="bold">Margin</text><text class="s" x="206" y="36">space around the edge</text><path class="d-ink" d="M152 60 H202" stroke-width="1.5"/><text x="206" y="64" font-weight="bold">Column</text><path class="d-ink" d="M126 130 H202" stroke-width="1.5"/><text x="206" y="126" font-weight="bold">Gutter</text><text class="s" x="206" y="142">gap between columns</text><path class="d-ink" d="M100 95 C140 95 160 100 202 100" stroke-width="1.5"/><text x="206" y="94" font-weight="bold">Row gap</text><path class="d-ink" d="M152 210 H202" stroke-width="1.5"/><text x="206" y="206" font-weight="bold">Module</text><text class="s" x="206" y="222">one cell where a</text><text class="s" x="206" y="237">column meets a row</text></svg>', alt:"A page divided into three columns and three rows of tinted cells. Labels show five parts. The margin is the space around the edge. A column is one vertical strip. The gutter is the gap between columns, and the row gap is the gap between rows. A module is one cell where a column meets a row.", cap:"A three-column, three-row grid. Text and images can span one module or several."},
      {list:[
        "**[[margin|Margins]]:** the empty space around the edges.",
        "**Columns:** vertical strips where text and images go.",
        "**[[gutter|Gutters]]:** the gaps between columns.",
        "**Rows** and **modules:** horizontal divisions, and the cells where columns and rows meet."
      ]},
      "A block of text or an image can take one column or span several. Because every block starts and ends on the same lines, the page looks ordered even when the layout is asymmetric. Unit 7 goes deeper into grids."
    ]},
    {h:"Worked example: column widths", body:[
      "The Design Lab’s blank poster is an A4 page **595 points** wide (a point is a print unit, 1/72 of an inch). It has margins of **36** on each side, **6 columns** and gutters of **12**. How wide is one column?",
      {ex:"1. Take away both margins: 595 − 36 − 36 = 523\n2. Count the gutters: 6 columns have 5 gaps between them: 5 × 12 = 60\n3. Take away the gutters: 523 − 60 = 463\n4. Share the rest among the columns: 463 ÷ 6 ≈ 77.2\n\nOne column is about 77.2 points wide.\n\nA headline that spans 4 columns covers 4 columns and the 3 gutters between them: 4 × 77.2 + 3 × 12 ≈ 344.8 points.", label:"Worked example", mono:true},
      "The rule is always the same: **column = (page width − 2 × margin − (columns − 1) × gutter) ÷ columns.** The most common slip is to count as many gutters as columns. There is always one gutter fewer."
    ]},
    {h:"Calculate a grid", body:[
      {h:"Your turn 1"},
      "A square social media post is **1080 pixels** wide. You choose margins of **72**, **4 columns** and gutters of **24**. In your notes, calculate:",
      {ol:["The width of one column.","The width of a photo that spans 3 columns.","Check: do 4 columns, 3 gutters and 2 margins add up to 1080?"]},
      "If you like, open the lab’s Layout Studio, choose the square format, and set the same grid to see it. Getting the sliders close is enough. The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ex:"1. 1080 − 72 − 72 = 936. Gutters: 3 × 24 = 72. 936 − 72 = 864. 864 ÷ 4 = 216 pixels.\n2. 3 columns and 2 gutters: 3 × 216 + 2 × 24 = 648 + 48 = 696 pixels.\n3. 4 × 216 + 3 × 24 + 2 × 72 = 864 + 72 + 144 = 1080. Yes.", label:"Answers", mono:true},
      "If you got 234 for the first answer, you divided 936 by 4 and forgot the gutters. If you got 210, you counted four gutters instead of three."
    ]},
    {h:"Teachers, books and a magazine", body:[
      "Much of the style spread through schools and books:",
      {list:[
        "**Josef Müller-Brockmann** (1914–1996) in Zurich designed concert posters for the Zurich Tonhalle from the 1950s. They use abstract shapes arranged in rhythms, like music, with type placed exactly on a grid. In 1981 he published *Grid Systems in Graphic Design*, still used in design schools.",
        "**Armin Hofmann** and **Emil Ruder** taught at the design school in Basel. Hofmann’s *Graphic Design Manual* (1965) and Ruder’s *Typographie* (1967) trained designers from many countries.",
        "The magazine **Neue Grafik** (1958–1965), published in German, English and French, showed Swiss work to the world."
      ]},
      "You can see Müller-Brockmann’s 1960 poster *der Film*, made for an exhibition about film, on MoMA’s website (link at the end of the lesson). Notice how the large words and the small text all line up on the same invisible lines."
    ]},
    {h:"The style goes global", body:[
      "From the 1960s, companies, airports, transit systems and governments around the world used grids, sans serifs and simple symbols. Two Olympic Games became famous examples:",
      {list:[
        "**Tokyo 1964.** Yusaku Kamekura designed the emblem: a large red sun above the five Olympic rings and the words “TOKYO 1964”. Under the art director Masaru Katsumie, a team of designers created **sport pictograms**: simple figures that visitors could understand without reading Japanese or English.",
        "**Munich 1972.** Otl Aicher’s team drew pictograms on a strict grid, using only horizontal, vertical and 45-degree lines."
      ]},
      {fig:'<svg viewBox="0 0 340 150"><path class="d-soft" d="M10 10 H330 M10 50 H330 M10 90 H330 M10 130 H330 M40 10 V130 M80 10 V130 M150 10 V130 M190 10 V130 M260 10 V130 M300 10 V130" stroke-width="0.6" stroke-dasharray="2 4"/><circle class="d-inkf" cx="68" cy="26" r="9"/><path class="d-ink" d="M62 38 L48 70 M60 52 L80 60 M60 52 L40 50 M48 70 L66 92 L62 118 M48 70 L30 96" stroke-width="7" stroke-linecap="round"/><circle class="d-inkf" cx="150" cy="48" r="9"/><path class="d-ink" d="M140 58 L116 74 M140 58 L186 50" stroke-width="7" stroke-linecap="round"/><path class="d-lup" d="M110 92 C126 82 140 102 156 92 S186 82 204 92" stroke-width="4"/><circle class="d-inkf" cx="282" cy="24" r="9"/><path class="d-ink" d="M276 36 L262 70 L290 70 M276 36 L296 56" stroke-width="7" stroke-linecap="round"/><circle class="d-ink" cx="250" cy="100" r="20" stroke-width="5"/><circle class="d-ink" cx="304" cy="100" r="20" stroke-width="5"/><path class="d-ink" d="M250 100 L262 70 L290 70 L304 100" stroke-width="5"/><text class="s" x="58" y="146" text-anchor="middle">running</text><text class="s" x="160" y="146" text-anchor="middle">swimming</text><text class="s" x="277" y="146" text-anchor="middle">cycling</text></svg>', alt:"Three simple sport figures drawn on a faint grid. One is a runner, one is a swimmer above a wavy line of water, and one is a cyclist. The bicycle is made from two circles and straight lines. All use the same thick strokes and round heads.", cap:"Original pictograms made for this lesson. A system uses the same strokes, angles and head size in every figure."},
      "In India, the government founded the **National Institute of Design** in Ahmedabad in 1961, after a 1958 report by the American designers Charles and Ray Eames. Its teachers combined modern design methods with India’s own crafts and needs. Modernism became many local modernisms."
    ]},
    {h:"Find the grid", body:[
      {h:"Your turn 2"},
      "Find the grid in a real design. Choose a magazine page, a newspaper, or a screenshot of a news website on a computer screen.",
      {ol:[
        "**On paper:** use a printout or a copy, not someone else’s book. Lay a ruler along the left edges of text blocks and images, and draw light pencil lines down the page.",
        "**In ibisPaint X:** import the screenshot, add a new layer, and draw straight vertical lines along the edges you find. If your version looks different, look for a ruler or straight-line option in the brush or ruler menu.",
        "Count the columns. Mark the margins and one gutter.",
        "In your notes, write how many columns you found, and one place where something breaks the grid."
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What you might find in Your turn 2.**",
      {list:[
        "Magazines and newspapers often use 2 to 6 columns. Big images and headlines span several columns.",
        "Many websites on a large screen use a 12-column grid, because 12 divides into 2, 3, 4 and 6. On a phone, the same site often collapses to one column.",
        "Edges line up even when the layout looks free. That is the grid at work.",
        "A deliberate break, such as a photo that runs off the edge or a quote that crosses a gutter, gets attention because everything else is in line."
      ]},
      "If you couldn’t find any lines, choose a more text-heavy page, such as a news article, and try again."
    ]},
    {h:"Myth: the golden ratio is everywhere", body:[
      "You may read that famous buildings, posters and logos follow the **golden ratio** (about 1 : 1.618), and that this is why they look good.",
      {warn:"Be careful with these claims. In 1992 the mathematician George Markowsky checked many famous examples, such as the Parthenon in Athens and the Great Pyramid. He found that most of the claims did not survive careful measurement. Swiss grids are mostly simple divisions (2, 3, 4, 6 or 12 columns) chosen to fit the content and the page."},
      "The golden ratio is a real number with interesting properties, and some designers choose it on purpose. But a design doesn’t need it to work, and you can’t prove a design uses it by drawing rectangles over a photo."
    ]},
    {h:"A poster on a grid", body:[
      "Now design a poster that lines up with a grid. In the Design Lab, look at the **Grid** and **Snap** buttons above the page and make sure both are on. Grid shows the columns, and Snap makes blocks jump to them. If you tap one while it is on, you turn it off.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l4-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a poster on a grid",
       prompt:"Make a Swiss-style poster for invented free summer concerts. Show the grid, and line up every block with its columns. Use one sans-serif family, text flush left, and shapes placed in a rhythm.",
       text:"**A poster on a grid.**\n\nThe City Orchestra plays free concerts in Lakeside Park on summer evenings.\n\n**Must include:** City Orchestra · Free summer concerts · Lakeside Park · Every Thursday in July · 7:30 p.m. · Bring a blanket.\n\n**Style rules:** turn on the 6-column grid. Use Inter (or one other sans serif) only, with contrast of size and weight. Line all text up on the left. Make a pattern of circles or bars of a few sizes, placed on the columns, as a picture of the music. Put the facts in one or two columns.\n\n**Limit:** no centered text, no decorative fonts.",
       rubric:["The grid is turned on and every block starts on a column line","All text is flush left in one sans-serif family","The title spans several columns and is much larger than the facts","The shapes make a rhythm, with a few sizes repeated","The facts are grouped in one or two columns"]},
      "Snap can pull a block’s right edge or center to a line instead of its left edge. To be sure a block starts on a column, select it and type its X position: the six columns start at about 36, 125, 214, 304, 393 and 482. When you finish, turn off the grid and look again. Does the poster still feel ordered? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Grid: 6 columns.\nTop: “City Orchestra” in bold Inter, very large, spanning columns 1–5, on two lines, flush left.\nMiddle: twelve circles of three sizes, placed on columns 2–6 in a stepped, rising pattern, in two colors.\nBottom: in columns 1–2, “Free summer concerts” in bold, then “Lakeside Park · Every Thursday in July · 7:30 p.m.” and “Bring a blanket”, small.\nColumns 3–6 at the bottom: empty.", label:"Model answer to Your turn 3"},
      "The empty columns at the bottom right balance the large title. Because everything is on the grid, the poster looks calm even with many circles."
    ]},
    {h:"Limits and criticism", body:[
      "Swiss Style is not neutral, whatever its makers hoped. Helvetica, for example, became the type of many airlines, banks and governments, so for some people it means authority or big business. By the late 1960s, some designers found the style cold and all the same, and they rebelled, as lesson 7 shows.",
      "Its rules also come from left-to-right writing. In Arabic and Hebrew, text runs right to left, so text is usually lined up on the **right**. A grid still helps, but “flush left” is not a universal rule.",
      {key:"Use the grid as a tool for order, not as a rule for one look. The same grid can hold a calm notice or a lively festival poster."}
    ]},
    {h:"See the real works", body:[
      {list:[
        "[Josef Müller-Brockmann, *der Film* (MoMA)](https://www.moma.org/collection/works/4882)",
        "[Tokyo 1964 emblem (Olympics.com)](https://olympics.com/en/olympic-games/tokyo-1964/logo-design)",
        "[History of the National Institute of Design (NID)](https://nid.edu/about/history-of-nid)"
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Counting as many gutters as columns","There is always one gutter fewer than columns"],["Placing blocks “almost” on the grid","Snap them exactly to the lines; small misalignments look like errors"],["Thinking a grid forces a boring layout","Span different numbers of columns; leave some empty"],["Believing every great design uses the golden ratio","Most grids are simple divisions chosen for the content"],["Treating flush left as a rule for every language","Right-to-left scripts usually line up on the right"]]}
    ]},
    {h:"Key words", body:[
      {terms:["international-typographic-style","design-grid","gutter","flush-left","margin"]},
      "Read more: *Graphic Design and Print Production Fundamentals*, [1.6 “International Typographic Style” (LibreTexts edition)](https://workforce.libretexts.org/Bookshelves/Arts_Audio_Visual_Technology_and_Communications/Book%3A_Graphic_Design_and_Print_Production_Fundamentals/01%3A_Design_History/1.06%3A_International_Typographic_Style)."
    ]}
   ],
   try:[
    {id:"d1u2-l4-x1", after:1, type:"mcq", q:"Which set of features belongs to Swiss Style?", options:[
      {t:"Hand-drawn curving letters, flowing hair and decorative frames", why:"Those are Art Nouveau features."},
      {t:"A grid, sans-serif type set flush left, and white space", ok:true, why:"Swiss designers used these for clarity and order."},
      {t:"Letters cut from newspapers, photocopied and glued together on the page", why:"That is a punk method, from the 1970s."},
      {t:"Dense dark type and borders of vines", why:"That describes Arts and Crafts books."}
    ]},
    {id:"d1u2-l4-x2", after:2, type:"match", q:"Match each typeface to its description.", pairs:[
      ["Neue Haas Grotesk","The 1957 name of the typeface renamed Helvetica in 1960","Stempel renamed it to sell it outside Switzerland."],
      ["Univers","Adrian Frutiger’s 1957 family, with numbered weights and widths","Numbers replaced names such as “bold condensed”."],
      ["Futura","Paul Renner’s 1927 sans serif built from circles and lines","It is a geometric sans serif, from the previous lesson."],
      ["Inter","A free grotesque sans serif in the Design Lab","It follows the Helvetica tradition."]
    ]},
    {id:"d1u2-l4-x3", after:3, type:"mcq", q:"In a layout grid, what is a gutter?", options:[
      {t:"The empty space around the edges of the page", why:"That is the margin."},
      {t:"The gap between two columns", ok:true, why:"Gutters keep columns of text from running into each other."},
      {t:"One cell where a column meets a row, used to place images", why:"That is a module."},
      {t:"A line under a heading", why:"That is a rule, not part of the grid."}
    ]},
    {id:"d1u2-l4-x4", after:4, type:"number", q:"The Design Lab’s plain event flyer is an A5 page 420 points wide, with margins of 28 on each side, 6 columns and gutters of 10. How wide is one column? Give the answer to one decimal place.", answer:52.3, tol:0.15, unit:"points", why:"420 − 28 − 28 = 364. Five gutters: 5 × 10 = 50. 364 − 50 = 314. 314 ÷ 6 ≈ 52.3 points.", wrongs:[{v:60.7, tol:0.15, why:"You divided 364 by 6 and forgot to take away the gutters."},{v:61.7, tol:0.15, why:"You took away the gutters but not the margins."},{v:50.7, tol:0.15, why:"You counted six gutters. Six columns have only five gaps between them."}]},
    {id:"d1u2-l4-x5", after:8, type:"mcq", q:"Why did the Tokyo 1964 team design sport pictograms?", options:[
      {t:"So that visitors who didn’t read Japanese or English could find their way", ok:true, why:"Simple figures work across languages."},
      {t:"Because printing words was too expensive in the 1960s, even for large public events", why:"Words were printed too. The pictograms helped people across languages."},
      {t:"To copy the pictograms of Munich 1972", why:"Munich came eight years later and built on Tokyo’s idea."},
      {t:"To replace the Olympic rings", why:"The emblem kept the rings."}
    ]},
    {id:"d1u2-l4-x6", after:11, type:"mcq", q:"A blog says a famous poster “uses the golden ratio, which is why it works”, and shows rectangles drawn over it. What is the best response?", options:[
      {t:"Accept it, because all great designs follow the golden ratio in some way", why:"Many such claims fail when someone measures carefully."},
      {t:"Ask for real measurements; many such claims fail when checked", ok:true, why:"Markowsky found most famous examples didn’t survive measurement."},
      {t:"Reject the golden ratio as fake mathematics", why:"The ratio is real. The claims about where it appears are the problem."},
      {t:"Redraw your own work until it fits the rectangles", why:"Design for the content, not for a ratio you can’t check."}
    ]},
    {id:"d1u2-l4-x7", after:14, type:"mcq", q:"A designer is setting a poster in Arabic. A colleague insists all text must be flush left, “as in Swiss Style”. What is the better advice?", options:[
      {t:"Agree, because flush left is a universal rule of good design", why:"Flush left comes from left-to-right writing."},
      {t:"Line the Arabic text up on the right, and keep the grid for order", ok:true, why:"Arabic runs right to left, so a right edge is the natural starting line."},
      {t:"Center all the text, because the rules of a grid can’t work for Arabic", why:"Grids work for any script."},
      {t:"Avoid using a grid at all for Arabic posters", why:"A grid helps any layout."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Grid spotting", how:["Look at the home screen of your phone, a schedule and a menu.","For each, count the columns and say whether edges line up."]},
     {t:"Put your notes on a grid", how:["Take one page you wrote, such as a list or a notice, and redo it on a simple two- or three-column grid.","Compare the two versions. Which is quicker to scan?"]},
     {t:"Reflect", how:["Where in your life would a strict grid help? Where would it feel too cold?"]}
   ], proof:"Your grid calculations, a page with a grid drawn over it, and a concert poster saved in the Design Lab."},
   sources:[
     {t:"MoMA: Josef Müller-Brockmann, der Film", url:"https://www.moma.org/collection/works/4882"},
     {t:"Olympics.com: Tokyo 1964 emblem", url:"https://olympics.com/en/olympic-games/tokyo-1964/logo-design"},
     {t:"National Institute of Design: History of NID", url:"https://nid.edu/about/history-of-nid"},
     {t:"University of Maine news: Markowsky’s 1992 paper on the golden ratio", url:"https://umaine.edu/news/blog/2012/09/27/markowsky-golden-ratio-analysis-in-new-york-times-blog/"}
   ]
  },
  /* ===================== LESSON 5 · Traditions around the world I: letters, pattern and symbol ===================== */
  {id:"d1u2-l5", title:"Traditions around the world: letters, pattern and symbol", minutes:80,
   hook:{q:"In 2007, two physicists published a paper in the journal *Science* about tile patterns on buildings in the Islamic world. What did they suggest?", options:["The patterns were copied from European pattern books","Some 15th-century patterns come close to a kind of mathematical pattern that Western science described only in the 1970s","The patterns were made by machines","The patterns have no repeating structure at all"], answer:1,
     reveal:"**They suggested that some 15th-century patterns come close to “quasi-crystalline” patterns**, which Western mathematicians and scientists described in the 1970s and 1980s. Peter Lu and Paul Steinhardt argued that, by about 1200, craftsmen built patterns from a small set of decorated tiles. Many design traditions are older and more complex than people expect. This lesson visits several of them."},
   goals:[
     "Describe a design tradition by its people, place, period and purpose, not with vague labels",
     "Explain the rules of measure behind Arabic calligraphy and Islamic geometric pattern",
     "Describe East Asian brush, seal and crest traditions, and how Hangul was designed",
     "Describe West African, South Asian, Northwest Coast and Pacific traditions of pattern and symbol",
     "Decide how to learn from another culture’s designs respectfully"
   ],
   learn:[
    {h:"More than one story", body:[
      {lead:"The last three lessons were mostly about Europe. But people in every part of the world have designed letters, patterns and symbols for thousands of years, with their own tools, rules and meanings."},
      "This lesson and the next visit some of these traditions. There isn’t room for all of them, so treat the examples as a starting point. As you read, practice four habits:",
      {ol:[
        "**Be precise.** Name the people, the place and the period: “Asante adinkra cloth from Ghana”, not “African symbols”. Africa has 54 countries and many hundreds of languages.",
        "**Learn the purpose.** Ask what each design is for and what it means to the people who make it.",
        "**Remember it is living.** These traditions change and have modern artists. They are more than museum objects or “timeless” folk art.",
        "**Respect limits.** Some symbols are sacred, or belong to a family or community. Not everything is free to borrow."
      ]},
      {tip:"Words like “exotic”, “primitive” and “tribal” describe a culture from the outside, often as less modern. Use the culture’s own names instead."}
    ]},
    {h:"Arabic calligraphy", body:[
      "In much of the Islamic world, **[[calligraphy]]**, the art of beautiful writing, has been among the most honored arts, partly because it is used to write the Qur’an. The Arabic script is written from right to left, and most letters join their neighbors.",
      "Calligraphers developed systems of **proportion**. A tradition credits Ibn Muqla, a Baghdad official who died in 940, with an early system. In the system that grew from the 900s to the 1200s, the unit is a **diamond-shaped dot** made by the tip of the reed pen. The height of a letter is measured in these dots.",
      {fig:'<svg viewBox="0 0 340 196"><path class="d-inkf" d="M64 36 Q70 28 76 36 L73 112 L67 112 Z"/><path class="d-inkf" d="M120 32 L129 40 L120 48 L111 40 Z M120 48 L129 56 L120 64 L111 56 Z M120 64 L129 72 L120 80 L111 72 Z M120 80 L129 88 L120 96 L111 88 Z M120 96 L129 104 L120 112 L111 104 Z"/><path class="d-soft" d="M80 32 H108 M80 112 H108" stroke-width="1" stroke-dasharray="3 3"/><path class="d-gold" d="M232 20 L256 20 L252 74 L236 86 Z" stroke-width="2"/><path class="d-inkf" d="M244 98 L253 106 L244 114 L235 106 Z"/><text x="95" y="140" text-anchor="middle" font-weight="bold">A tall stroke,</text><text x="95" y="156" text-anchor="middle" font-weight="bold">measured in dots</text><text class="s" x="95" y="172" text-anchor="middle">the number of dots</text><text class="s" x="95" y="187" text-anchor="middle">differs by style</text><text x="244" y="140" text-anchor="middle" font-weight="bold">A reed pen cut</text><text x="244" y="156" text-anchor="middle" font-weight="bold">at an angle</text><text class="s" x="244" y="172" text-anchor="middle">makes the diamond dot</text><text class="s" x="244" y="187" text-anchor="middle">that sets the unit</text></svg>', alt:"Left: a tall, slightly tapering vertical stroke next to a stack of five diamond-shaped dots of the same height. Right: the tip of a reed pen, cut at an angle, above one diamond-shaped dot.", cap:"A simplified drawing of the idea of proportion by dots. It is not real Arabic writing."},
      "There are many styles. **Kufic** is angular and was used in early copies of the Qur’an. **Naskh** is rounded and clear, and most printed Arabic is based on it. **Thuluth** is large and grand, often used on buildings. **Nastaliq**, which developed in Iran, slopes and flows, and is used for Persian and Urdu. The Design Lab includes a Naskh typeface.",
      {warn:"Many calligraphic works quote the Qur’an or other religious texts. Don’t use Arabic writing you can’t read as decoration: it may be sacred text, and putting it on shoes, floor mats or throwaway packaging offends many Muslims. Use real text, checked by a fluent reader, that suits the job."}
    ]},
    {h:"Geometry and pattern", body:[
      "Across the Islamic world, from Spain and Morocco to Iran, Central Asia and India, many buildings are covered with **[[islamic-geometric-pattern|geometric patterns]]**. You see them in mosques, palaces and homes, in tile, wood, stone, plaster and metal. In religious buildings, decoration is usually geometric, plant-based or calligraphic, rather than pictures of people.",
      "Many patterns can be built with only a compass and a ruler. Here is the start of one of the simplest, an eight-point star:",
      {fig:'<svg viewBox="0 0 340 150"><circle class="d-ink" cx="44" cy="60" r="34" stroke-width="1.5"/><path class="d-soft" d="M8 60 H80 M44 24 V96 M20 36 L68 84 M68 36 L20 84" stroke-width="1"/><circle class="d-inkf" cx="44" cy="26" r="2.5"/><circle class="d-inkf" cx="68" cy="36" r="2.5"/><circle class="d-inkf" cx="78" cy="60" r="2.5"/><circle class="d-inkf" cx="68" cy="84" r="2.5"/><circle class="d-inkf" cx="44" cy="94" r="2.5"/><circle class="d-inkf" cx="20" cy="84" r="2.5"/><circle class="d-inkf" cx="10" cy="60" r="2.5"/><circle class="d-inkf" cx="20" cy="36" r="2.5"/><circle class="d-soft" cx="128" cy="60" r="34" stroke-width="1"/><rect class="d-ink" x="104" y="36" width="48" height="48" stroke-width="1.5"/><path class="d-ink" d="M128 26 L162 60 L128 94 L94 60 Z" stroke-width="1.5"/><path class="d-gold" d="M212.0 26.0 L222.0 36.0 L236.0 36.0 L236.0 50.0 L246.0 60.0 L236.0 70.0 L236.0 84.0 L222.0 84.0 L212.0 94.0 L202.0 84.0 L188.0 84.0 L188.0 70.0 L178.0 60.0 L188.0 50.0 L188.0 36.0 L202.0 36.0 Z" stroke-width="2"/><path class="d-gold" d="M282.0 32.0 L286.1 36.1 L291.9 36.1 L291.9 41.9 L296.0 46.0 L291.9 50.1 L291.9 55.9 L286.1 55.9 L282.0 60.0 L277.9 55.9 L272.1 55.9 L272.1 50.1 L268.0 46.0 L272.1 41.9 L272.1 36.1 L277.9 36.1 Z M282.0 60.0 L286.1 64.1 L291.9 64.1 L291.9 69.9 L296.0 74.0 L291.9 78.1 L291.9 83.9 L286.1 83.9 L282.0 88.0 L277.9 83.9 L272.1 83.9 L272.1 78.1 L268.0 74.0 L272.1 69.9 L272.1 64.1 L277.9 64.1 Z M310.0 32.0 L314.1 36.1 L319.9 36.1 L319.9 41.9 L324.0 46.0 L319.9 50.1 L319.9 55.9 L314.1 55.9 L310.0 60.0 L305.9 55.9 L300.1 55.9 L300.1 50.1 L296.0 46.0 L300.1 41.9 L300.1 36.1 L305.9 36.1 Z M310.0 60.0 L314.1 64.1 L319.9 64.1 L319.9 69.9 L324.0 74.0 L319.9 78.1 L319.9 83.9 L314.1 83.9 L310.0 88.0 L305.9 83.9 L300.1 83.9 L300.1 78.1 L296.0 74.0 L300.1 69.9 L300.1 64.1 L305.9 64.1 Z" stroke-width="1.5"/><text x="44" y="120" text-anchor="middle" font-weight="bold">1 Circle,</text><text class="s" x="44" y="136" text-anchor="middle">8 points</text><text x="128" y="120" text-anchor="middle" font-weight="bold">2 Two</text><text class="s" x="128" y="136" text-anchor="middle">squares</text><text x="212" y="120" text-anchor="middle" font-weight="bold">3 Star</text><text class="s" x="212" y="136" text-anchor="middle">their outline</text><text x="296" y="120" text-anchor="middle" font-weight="bold">4 Repeat</text><text class="s" x="296" y="136" text-anchor="middle">points touch</text></svg>', alt:"Four steps. First, a circle with lines through its center marks eight equal points. Second, two squares are drawn on those points, one turned 45 degrees from the other. Third, the outline of the two squares together forms an eight-point star. Fourth, four small stars repeat in a grid, touching at their points.", cap:"From one circle to a repeating pattern. Real patterns add many more lines and shapes on the same idea."},
      "Craftsmen then add more lines, and the shapes between the stars become part of the pattern too. In a 2007 paper in *Science*, Peter Lu and Paul Steinhardt argued that by about 1200, some designers built patterns from a small set of decorated tiles, called **girih** tiles. They also argued that some 15th-century patterns come close to quasi-crystalline patterns."
    ]},
    {h:"Build a star pattern", body:[
      {h:"Your turn 1"},
      "Draw the eight-point star from the figure above, then repeat it. You need paper, a pencil, a ruler, and a compass or a round cup to trace.",
      {ol:[
        "Draw a circle about 6 cm wide (trace a cup). Mark its center.",
        "Draw a horizontal and a vertical line through the center, then two diagonal lines. Mark the 8 points where the lines meet the circle.",
        "Join every other point to make a square. Join the remaining four points to make a second square.",
        "Go over the outline of the two squares together, more darkly: that is your star.",
        "Draw three more stars, so the four make a block of two by two and their points touch. Color the stars one color and the shapes between them another.",
        "Photograph your pattern."
      ]},
      "In ibisPaint X, you can also try a symmetry or radial ruler, if your version has one. What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What to notice in Your turn 1.**",
      {list:[
        "The star comes from a system, not from freehand drawing. The circle and the eight equal points control every line.",
        "When stars repeat, new shapes appear between them. In the middle of your block of four, there is a small square-like shape where four points meet.",
        "Small errors add up: if one point is off, the next star doesn’t fit. Craftsmen worked with great precision."
      ]},
      "If your stars look uneven, check that the four lines through the center are equally spaced. A folded paper circle, folded in half three times, gives eight equal points too."
    ]},
    {h:"Brush and seal in East Asia", body:[
      "In China, writing characters with a brush and ink has been a high art for many centuries. The brush gives every stroke thick and thin parts, speed and rhythm. Wang Xizhi, who lived in the 300s, is often called the Sage of Calligraphy. His *Preface to the Orchid Pavilion Poems* (353) is one of the most famous works in the tradition.",
      "Another East Asian tradition is the **seal**: a small carved stamp, printed in red paste. People sign documents, paintings and books with it. Seals are still used in China, Japan and Korea. Many use old, rounded forms of characters, fitted tightly into a square or circle. A seal is an early example of a mark that stands for a person. Like a signature, a real seal belongs to its owner, so never copy one.",
      "In Korea, **[[hangul|Hangul]]** is a writing system that was designed on purpose. King Sejong and his scholars created it in 1443 and published it in 1446, so that ordinary people could learn to read and write. The shapes of the consonants are based on the shape of the mouth, tongue and throat when making each sound. The book that explains it, the *Hunminjeongeum*, is on UNESCO’s Memory of the World Register."
    ]},
    {h:"Crests in Japan", body:[
      "In Japan, families have used crests called **kamon** for many centuries, on clothing, banners, lanterns, roof tiles and gravestones. Many are simple shapes from plants, animals or objects, often in a circle, in one color. Formal kimono still carry them today. Many crests still belong to particular families, so learn from their qualities rather than copying one.",
      {fig:'<svg viewBox="0 0 340 170"><circle class="d-ink" cx="84" cy="84" r="58" stroke-width="7"/><ellipse class="d-inkf" cx="84" cy="56" rx="11" ry="24"/><ellipse class="d-inkf" cx="84" cy="56" rx="11" ry="24" transform="rotate(120 84 84)"/><ellipse class="d-inkf" cx="84" cy="56" rx="11" ry="24" transform="rotate(240 84 84)"/><circle class="d-panel" cx="84" cy="84" r="6" stroke-width="0"/><g transform="translate(176 130) scale(0.25)"><circle class="d-ink" cx="0" cy="0" r="58" stroke-width="8"/><ellipse class="d-inkf" cx="0" cy="-28" rx="11" ry="24"/><ellipse class="d-inkf" cx="0" cy="-28" rx="11" ry="24" transform="rotate(120)"/><ellipse class="d-inkf" cx="0" cy="-28" rx="11" ry="24" transform="rotate(240)"/></g><text x="210" y="40" font-weight="bold">One color</text><text x="210" y="64" font-weight="bold">Simple shapes</text><text x="210" y="88" font-weight="bold">Inside a circle</text><text x="210" y="112" font-weight="bold">Clear when small</text><path class="d-ink" d="M198 128 H210" stroke-width="1.5"/><text class="s" x="214" y="133">the same mark, tiny</text></svg>', alt:"An invented crest: three leaf shapes arranged evenly around a center, inside a thick ring, in one color. A tiny copy of the same mark beside it is still clear. Labels: one color, simple shapes, inside a circle, clear when small.", cap:"An invented crest-like mark made for this lesson. It does not belong to any family."},
      "Modern designers often point to kamon when they talk about good logos: one color, simple shapes, and clear at any size. You will use these same tests in the identity unit."
    ]},
    {h:"West African cloth and symbols", body:[
      "In Ghana, **Asante** craftsmen stamp **[[adinkra]]** symbols onto cloth. They carve each symbol into a stamp, often made from a piece of calabash (a hard gourd). They dip it in a dark dye made from tree bark and press it onto the cloth in rows. The cloth is often divided into squares by lines drawn with a comb.",
      {fig:'<svg viewBox="0 0 340 196"><circle class="d-gold" cx="62" cy="86" r="40" stroke-width="2"/><path class="d-ink" d="M44 46 L56 16 M80 46 L68 16 M56 16 H68" stroke-width="3"/><rect class="d-ink" x="48" y="72" width="28" height="28" stroke-width="4"/><circle class="d-inkf" cx="62" cy="86" r="5"/><path class="d-ink" d="M112 86 H160" stroke-width="2"/><path class="d-inkf" d="M160 80 L170 86 L160 92 Z"/><text class="s" x="136" y="76" text-anchor="middle">dye</text><rect class="d-panel" x="180" y="14" width="150" height="150" stroke-width="2"/><path class="d-ink" d="M252 14 V164 M256 14 V164 M260 14 V164 M180 86 H330 M180 90 H330 M180 94 H330" stroke-width="1"/><g class="d-ink" stroke-width="2.5"><rect x="194" y="26" width="16" height="16"/><rect x="224" y="26" width="16" height="16"/><rect x="194" y="56" width="16" height="16"/><rect x="224" y="56" width="16" height="16"/><rect x="272" y="26" width="16" height="16"/><rect x="302" y="26" width="16" height="16"/><rect x="272" y="56" width="16" height="16"/><rect x="302" y="56" width="16" height="16"/><rect x="194" y="106" width="16" height="16"/><rect x="224" y="106" width="16" height="16"/><rect x="194" y="136" width="16" height="16"/><rect x="224" y="136" width="16" height="16"/><rect x="272" y="106" width="16" height="16"/><rect x="302" y="106" width="16" height="16"/><rect x="272" y="136" width="16" height="16"/><rect x="302" y="136" width="16" height="16"/></g><text x="62" y="150" text-anchor="middle" font-weight="bold">Carved stamp</text><text class="s" x="62" y="166" text-anchor="middle">with a handle</text><text x="255" y="184" text-anchor="middle" class="s">stamped in rows, in squares</text></svg>', alt:"Left: a round stamp with a handle, carved with an invented square motif. An arrow labeled dye points right to a cloth divided into four squares by groups of lines. Each square holds four printed copies of the motif in rows.", cap:"How stamped cloth is made. The motif is invented for this drawing; real adinkra symbols each have a name and a meaning."},
      "Each adinkra symbol has a name and is linked to a proverb or idea. **Sankofa**, for example, is about learning from the past to prepare for the future, a good idea for a history unit. Some symbols, such as Gye Nyame (“except God”), have religious meaning for many people. The cloth was first worn mainly by royalty and at funerals. Today adinkra symbols also appear on buildings, jewelry and logos in Ghana and beyond.",
      "Here are two more West African cloth traditions. **Kente** is woven in narrow strips by Asante and Ewe weavers in Ghana and Togo, and its patterns and colors have names. Some patterns were once reserved for chiefs and royalty, and weavers still make kente for special occasions. **Bogolanfini** (mud cloth) comes from Mali, where Bamana makers, traditionally women, paint patterns on cotton with fermented mud."
    ]},
    {h:"South Asia: blocks and letters", body:[
      "India has printed patterns onto cotton with carved wooden blocks for many centuries. In towns such as Sanganer and Bagru in Rajasthan, printers still use one block for each color, lining each one up by eye along the cloth. Indian printed and painted cottons were traded across the Indian Ocean, to Southeast Asia, East Africa and later Europe.",
      "South Asia is also home to many scripts. **Devanagari**, used for Hindi, Marathi, Nepali and Sanskrit, hangs most letters from a horizontal **headline** along the top. That changes layout: the top of each word is a strong straight line, and lines of text need enough space for marks above and below the letters. The Design Lab includes a Devanagari typeface, and Unit 6 looks at designing with many writing systems."
    ]},
    {h:"The Americas and the Pacific", body:[
      "On the Northwest Coast of North America, Haida, Tlingit, Tsimshian and other Indigenous artists (called First Nations in Canada) use a strict visual grammar now called **[[formline]]**. The art historian Bill Holm gave it this name in 1965. Flowing lines swell and thin, and they form a small set of shapes, such as rounded rectangles called ovoids, and U-shapes. Artists combine them to show animals and beings from family and clan histories. Formline is a living tradition with many named artists today. Many designs are **crests** that belong to particular families or clans.",
      "In the Pacific, people in Tonga, Samoa and Fiji make **barkcloth** (often called tapa) from the inner bark of the paper mulberry tree. They decorate it with bold geometric patterns, by rubbing it over carved design boards, by stenciling, or by painting. Large pieces are given at weddings, funerals and other important events.",
      {key:"Across these traditions you find the same design ideas you will study in this track: units and proportion, grids and repeats, simple marks that work small, and symbols with meanings. Each tradition reached them in its own way."}
    ]},
    {h:"Advice on borrowing", body:[
      {h:"Your turn 2"},
      "Three people ask you for advice. For each, write three or four sentences in your notes: what is the problem, and what should they do instead?",
      {ol:[
        "A café owner wants to print a mix of adinkra symbols on her cups “because they look African and cool”. She doesn’t know their names or meanings.",
        "A student club wants a “Japanese-looking” poster. As decoration, it wants made-up shapes that look like Japanese characters.",
        "A sports brand asks a designer with no Indigenous connections to draw a logo “in Haida style” for a new ski jacket."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answer to Your turn 2.** Your wording will differ. Check that each answer names a problem and a better way.",
      {ol:[
        "**Café cups.** “African” is far too vague, and the symbols each have names and meanings. Learn which symbols they are (Asante adinkra from Ghana) and what they mean. Choose one whose meaning fits the café, credit its source, and think about buying printed cloth or designs from Ghanaian makers.",
        "**Fake kanji.** Shapes that look like characters may be nonsense, or may accidentally be real words with odd or rude meanings. Readers of Japanese will notice. Use real Japanese text checked by a fluent reader, or don’t use a script you can’t read as decoration.",
        "**Ski jacket.** Formline designs and crests belong to Northwest Coast nations, families and clans. A brand imitating them without permission takes their culture for profit. The brand should hire or license an Indigenous artist and follow their guidance, or choose another idea."
      ]},
      "Lesson 6 gives this problem a name and a checklist."
    ]},
    {h:"A pattern band, with credit", body:[
      "Now make a repeating pattern in the Design Lab, and credit the tradition that inspired it.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l5-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a pattern band, with credit",
       prompt:"Make a poster for an invented talk series about patterns. Build a regular, repeating band from circles or boxes, and keep the title on a plain area. Add a short credit line that names the tradition behind your pattern.",
       text:"**A pattern band, with credit.**\n\nThe Riverside Library runs a free talk series called **Patterns of the World**. The first talk is on Tuesday, October 6, at 7 p.m.\n\n**Make:** a band of repeating pattern across the top or bottom third of the poster. Build it from simple shapes such as circles, boxes or stars, repeated at equal distances in rows. Two rows of six shapes are enough. Make one shape, duplicate it, then type the X and Y position of each copy so the steps are equal. Using a lighter opacity for overlapping circles can make new shapes.\n\n**Credit line:** add one small line that names the tradition behind your pattern. For example: “Pattern inspired by tilework from Fez, Morocco” or “Pattern inspired by block-printed cotton from Rajasthan, India”.\n\n**Limits:** don’t copy a real symbol, crest or sacred design. Keep the title and the facts on a plain area, not on the pattern.",
       rubric:["The pattern repeats at regular, equal distances","The title and the facts are on a plain area, not on the pattern","The credit line names a place or people, not a vague word such as “ethnic” or “Eastern”","I didn’t copy a real symbol, crest or sacred design","The date and time are easy to find"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Top third: a deep blue band. On it, rows of overlapping white circles at 60% opacity, equally spaced, so that petal shapes appear where they overlap.\nMiddle: on plain cream, “Patterns of the World” in a large sans serif, and “A free talk series” below.\nBottom: “Tuesday, October 6 · 7 p.m. · Riverside Library”, then, small: “Pattern inspired by tilework from Fez, Morocco.”", label:"Model answer to Your turn 3"},
      "The pattern is the mood, and the plain area is for reading. The credit line is short but precise: it names a city and a country, not a whole region or religion."
    ]},
    {h:"See the real works", body:[
      {list:[
        "[Proportional scripts (The Met, Art of the Islamic World)](https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-two/proportional-scripts)",
        "[Lu and Steinhardt, “Decagonal and quasi-crystalline tilings in medieval Islamic architecture” (abstract, PubMed)](https://pubmed.ncbi.nlm.nih.gov/17322056/)",
        "[Adinkra cloth (Smarthistory)](https://smarthistory.org/adinkra-cloth)"
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Vague labels: “African”, “Asian”, “tribal”","Name the people, place and period"],["Using a script you can’t read as decoration","Use real text checked by a reader, or leave it out"],["Treating traditions as old and unchanging","They are living, with modern artists"],["Borrowing sacred symbols or family crests","Ask, credit, or choose something else"],["Thinking “pattern” means random decoration","Many traditions use strict geometry and units"]]}
    ]},
    {h:"Key words", body:[
      {terms:["calligraphy","islamic-geometric-pattern","hangul","adinkra","formline"]},
      "Read more: The Met’s free [Art of the Islamic World](https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-two/proportional-scripts) resource for educators explains calligraphy and geometric pattern with many examples."
    ]}
   ],
   try:[
    {id:"d1u2-l5-x1", after:0, type:"mcq", q:"Which description of a design source is the most precise and respectful?", options:[
      {t:"“Tribal African symbols”", why:"“Tribal” describes from the outside, and “African” covers 54 countries."},
      {t:"“Asante adinkra symbols from Ghana”", ok:true, why:"It names the people, the tradition and the place."},
      {t:"“Exotic ethnic patterns from somewhere in the south”", why:"“Exotic” and “ethnic” are vague and treat the culture as strange."},
      {t:"“Old folk art that never changes and belongs to everyone”", why:"Traditions change and have living artists; some designs are not free to use."}
    ]},
    {id:"d1u2-l5-x2", after:1, type:"mcq", q:"In the Arabic calligraphic system that developed from the 900s to the 1200s, what is the unit for measuring letters?", options:[
      {t:"The width of the page", why:"The unit comes from the pen, not the page."},
      {t:"A diamond-shaped dot made by the tip of the reed pen", ok:true, why:"Letter heights and widths are measured in these dots."},
      {t:"The height of a capital letter in a modern printed sans-serif typeface", why:"This system is centuries older than printed sans serifs."},
      {t:"There was no unit; each calligrapher wrote freely", why:"Proportion was central to the tradition."}
    ]},
    {id:"d1u2-l5-x3", after:2, type:"order", q:"Put the steps for drawing an eight-point star in order.", items:[
      {t:"Draw a circle and mark its center", why:"Everything else depends on the circle."},
      {t:"Draw four lines through the center to mark 8 equal points", why:"The points control the star."},
      {t:"Join every other point to make a square", why:"This makes the first square."},
      {t:"Join the other four points to make a second square", why:"It is turned 45 degrees from the first."},
      {t:"Trace the outline of both squares together", why:"The outline is the star."}
    ]},
    {id:"d1u2-l5-x4", after:5, type:"mcq", q:"What makes Hangul unusual among writing systems?", options:[
      {t:"It was designed on purpose, with consonants shaped like the mouth", ok:true, why:"King Sejong’s scholars created it in 1443 and explained it in 1446."},
      {t:"It was the first writing system in the world, even older than cuneiform from Mesopotamia", why:"Hangul dates from the 1400s. Cuneiform is about 5,000 years old."},
      {t:"It has no vowels, only consonants, and readers guess the sounds", why:"Hangul has letters for vowels."},
      {t:"It can only be written with a brush", why:"It is written with any tool, and printed and typed every day."}
    ]},
    {id:"d1u2-l5-x5", after:9, type:"match", q:"Match each tradition to its people or place.", pairs:[
      ["Adinkra stamped cloth","Asante, Ghana","Symbols are stamped with carved calabash stamps."],
      ["Bogolanfini (mud cloth)","Mali","Patterns are painted with fermented mud."],
      ["Block-printed cotton","Rajasthan, India","Towns such as Sanganer and Bagru are known for it."],
      ["Formline art","Northwest Coast of North America","Haida, Tlingit, Tsimshian and other nations make it."]
    ]},
    {id:"d1u2-l5-x6", after:6, type:"mcq", q:"Why do modern designers often point to Japanese kamon when they talk about logos?", options:[
      {t:"They use many colors and fine details that need a large size", why:"Most kamon are one color and simple."},
      {t:"They are one color, simple, and clear at any size", ok:true, why:"Those are the same tests a good logo must pass."},
      {t:"They were the first logos ever made for companies", why:"Kamon were family crests. Logos for companies came much later."},
      {t:"They are free for any company to copy and use", why:"Crests belong to families. Learn from them; don’t copy them."}
    ]},
    {id:"d1u2-l5-x7", after:11, type:"mcq", q:"A company wants to use a Northwest Coast crest design on its product. What is the most respectful approach?", options:[
      {t:"Find a crest online and change one or two lines so it is “different enough”", why:"It still imitates a design that belongs to a family or clan."},
      {t:"Work with an Indigenous artist, with permission and fair pay", ok:true, why:"The community decides how its designs are used."},
      {t:"Use it, because traditional designs are free for anyone to use", why:"Many designs belong to families or clans, whatever the law says."},
      {t:"Use it, but print it very small", why:"Size doesn’t change who the design belongs to."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Learn one tradition properly", how:["Choose one tradition from this lesson, or one from your own family or region.","Use a museum or university website to answer: which people, which place, which period, what purpose?","Write four sentences. Note your sources."]},
     {t:"Look for borrowed designs", how:["Find one product, logo or poster that borrows from another culture.","Decide: is the source named? Does it look respectful? What would you change?"]},
     {t:"Reflect", how:["Is there a design tradition from your own background that you would like others to understand better? What should they know first?"]}
   ], proof:"A photo of your star pattern, your advice on borrowing, and a pattern-band poster saved in the Design Lab."},
   sources:[
     {t:"The Met: Proportional scripts (Art of the Islamic World)", url:"https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-two/proportional-scripts"},
     {t:"Lu, P. J. and Steinhardt, P. J. (2007). Decagonal and quasi-crystalline tilings in medieval Islamic architecture. Science 315: 1106–1110", url:"https://pubmed.ncbi.nlm.nih.gov/17322056/"},
     {t:"Smarthistory: Adinkra cloth", url:"https://smarthistory.org/adinkra-cloth"},
     {t:"Wikipedia: Formline art (Bill Holm, 1965)", url:"https://en.wikipedia.org/wiki/Formline_art"}
   ]
  },
  /* ===================== LESSON 6 · Traditions around the world II: posters and print ===================== */
  {id:"d1u2-l6", title:"Traditions around the world: posters and print", minutes:75,
   hook:{q:"In Poland in the 1950s and 1960s, how were posters for foreign films usually made?", options:["The studio’s own poster was reused, with Polish words added","Polish artists made new posters with their own images and ideas","Posters showed only the film’s title, with no picture","Foreign films were never advertised"], answer:1,
     reveal:"**Polish artists made new posters with their own ideas.** Instead of a photo of the stars, a poster might show one strange, painted image that hinted at the story. These posters became famous around the world. This lesson visits poster and print cultures in seven places, each with its own tools and reasons."},
   goals:[
     "Describe poster and print traditions from Shanghai, India, Mexico, Cuba, Poland, Ghana and Iran",
     "Explain how a relief print (woodcut or linocut) is made, and why its image is reversed",
     "Compare two traditions by place, period, tools, purpose and look",
     "Use a checklist to borrow from other cultures with respect, and avoid stereotypes"
   ],
   learn:[
    {h:"Posters with a local voice", body:[
      {lead:"In the 1900s, the poster spread to almost every country. Each place shaped it with its own printing tools, money, politics and visual traditions."},
      "This lesson visits seven places. For each one, use the questions from lesson 1: **what problem, what tools, what look?** Notice also **who paid** for the posters: companies, governments, cinemas or communities. The person paying often shapes the message.",
      {tip:"These are short introductions. The museum links at the end of the lesson show real examples."}
    ]},
    {h:"Shanghai: calendar posters", body:[
      "In the early 1900s, Shanghai was a busy port and a center of printing. Companies selling cigarettes, medicine, soap and drinks gave their customers **calendar posters** as gifts at the Chinese New Year. These are often called **[[yuefenpai]]**.",
      "A typical calendar poster has a large, glossy picture in the middle. It often shows a fashionable modern woman, a landscape or a scene from a story. The calendar for the year is at the sides or bottom, with the company’s name and product. Artists mixed Chinese painting and folk-print traditions with techniques from Western art, such as soft shading.",
      "They were designed to stay on the wall for a whole year. So the picture had to be pleasant to live with, and the brand name had to be there every day, without shouting."
    ]},
    {h:"India: gods in color, films in paint", body:[
      "In lesson 1 you met the **Ravi Varma Press**. From 1894 it printed color pictures of Hindu gods and goddesses. These prints started a long tradition of **calendar art** in India. Businesses gave away bright printed pictures of gods, heroes and landscapes, or sold them cheaply.",
      "In the 1900s, India’s film industry grew into one of the largest in the world. For decades, films were advertised with **hand-painted posters and huge painted billboards**. Studio artists painted the stars’ faces large, in bright colors, with bold hand-drawn titles. From the 1990s, digitally printed posters and billboards replaced most of this hand painting. A few artists still paint by hand, and the style is admired and collected.",
      "Both traditions share a goal: bright, readable images for very large audiences, many of whom saw them in the street."
    ]},
    {h:"Mexico: prints for the people", body:[
      "In lesson 1 you met José Guadalupe Posada and his cheap printed sheets. In 1937, a group of artists in Mexico City founded the **Taller de Gráfica Popular** (“People’s Graphic Workshop”). Early members included Leopoldo Méndez, Pablo O’Higgins and Luis Arenal. They made posters, flyers, books and prints about workers’ rights, history and the struggle against fascism, often as woodcuts and **[[linocut|linocuts]]**.",
      "A linocut is a **relief print**: the artist cuts away the parts that should stay white, inks the raised surface, and presses paper onto it.",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-inkf" x="10" y="20" width="96" height="96" rx="4"/><path class="d-panel" d="M22 96 L50 40 L60 40 L32 96 Z M66 60 H96 V66 H66 Z M66 74 H90 V80 H66 Z" stroke-width="0"/><text transform="translate(80 104) scale(-1.4 1.4)" class="s d-panel" stroke-width="0" text-anchor="middle" font-weight="bold">MAY</text><rect class="d-panel" x="122" y="20" width="96" height="96" rx="4" stroke-width="2"/><rect class="d-inkf" x="126" y="24" width="88" height="88"/><rect class="d-gold" x="140" y="4" width="60" height="12" rx="6" stroke-width="1.5"/><rect class="d-panel" x="234" y="20" width="96" height="96" stroke-width="2"/><rect class="d-inkf" x="238" y="24" width="88" height="88"/><path class="d-panel" d="M318 96 L290 40 L280 40 L308 96 Z M244 60 H274 V66 H244 Z M250 74 H274 V80 H250 Z" stroke-width="0"/><text transform="translate(260 104) scale(1.4 1.4)" class="s d-panel" stroke-width="0" text-anchor="middle" font-weight="bold">MAY</text><text x="58" y="140" text-anchor="middle" font-weight="bold">1 Cut</text><text class="s" x="58" y="156" text-anchor="middle">what stays white</text><text class="s" x="58" y="171" text-anchor="middle">is cut away</text><text x="170" y="140" text-anchor="middle" font-weight="bold">2 Ink</text><text class="s" x="170" y="156" text-anchor="middle">roller inks the</text><text class="s" x="170" y="171" text-anchor="middle">raised surface</text><text x="282" y="140" text-anchor="middle" font-weight="bold">3 Print</text><text class="s" x="282" y="156" text-anchor="middle">the image comes</text><text class="s" x="282" y="171" text-anchor="middle">out reversed</text></svg>', alt:"Three steps. First, cut: a dark block with light cut lines, and the word MAY cut backward. Second, ink: a roller passes over the dark block. Third, print: the lines now appear on the opposite side, and the word MAY reads correctly.", cap:"A relief print reverses the block. Letters must be cut backward to print the right way round."},
      "Relief prints give strong black-and-white images with cut lines and textures. They are cheap to make and print, so they suited a workshop that wanted its work to reach many people."
    ]},
    {h:"Carve a relief look", body:[
      {h:"Your turn 1"},
      "Make a small image in the relief-print style. Choose one way:",
      {list:[
        "**On paper:** draw a simple picture (a bird, a hand holding a tool, a sun over a house) with very thick outlines. Fill the whole background black with a marker, leaving the picture white. Then add a few thin white lines inside the black areas by leaving gaps as you color.",
        "**In ibisPaint X:** fill a layer completely black. With a hard eraser, “carve” a simple picture and a few lines out of the black. Work from large shapes to small lines, as a printmaker cuts."
      ]},
      "Then add one short word, such as the name of a month, in large letters made of white cut lines. Photograph or save your image. In your notes, write one thing that was hard about working in black and white only. What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What to notice in Your turn 1.**",
      {list:[
        "You had to think **in reverse**: you made white by removing black. That is why relief prints look bold and simple.",
        "Fine details are hard, so you chose a few strong shapes. That makes the image readable from far away.",
        "If you made a real stamp, your letters printed backward unless you cut them backward."
      ]},
      "Many designers today copy this look on the computer for posters, book covers and labels. It feels hand-made and direct."
    ]},
    {h:"Cuba: posters for film and solidarity", body:[
      "After the Cuban Revolution of 1959, the new Cuban film institute, **ICAIC**, ordered posters for Cuban and foreign films. Designers such as Eduardo Muñoz Bachs made bold, playful images. Many were printed by **silkscreen**: ink is pushed through a fine mesh onto the paper, one color at a time. This gives flat, bright colors.",
      "In 1966, a large conference in Havana brought together delegates from Asia, Africa and Latin America. After it, the group **OSPAAAL** began making posters about political struggles around the world. Most were printed by offset lithography and folded into its magazine *Tricontinental*. Readers in many countries could take them out and put them up. Most carry text in four languages: **Spanish, English, French and Arabic**. Designers included Alfredo Rostgaard, René Mederos and Elena Serrano.",
      "Like the Constructivist posters of lesson 3, these posters served a political cause and a government’s view. You can study how they work as design while thinking critically about their messages."
    ]},
    {h:"Poland: the poster as a picture", body:[
      "From the 1950s to the 1970s, Polish poster artists became famous for posters for films, theater, circus and music. Henryk Tomaszewski, Jan Lenica, Wojciech Fangor and Józef Mroszczak were among the leading names. Writers later called this the **[[polish-poster-school|Polish School of Posters]]**.",
      "State agencies paid artists to make posters, and many artists had freedom in how they drew them, especially after political controls eased in the mid-1950s. Henryk Tomaszewski’s film posters had already won prizes at an international exhibition in Vienna in 1948. Posters for foreign films didn’t reuse the studio’s photos of stars. Instead they offered **one painted, often strange image that works like a metaphor** for the film, with **hand-drawn lettering** that is part of the picture.",
      {fig:'<svg viewBox="0 0 340 264"><rect class="d-panel" x="10" y="8" width="160" height="240" stroke-width="2"/><path class="d-rose" d="M90 76 C60 56 26 80 30 122 C34 170 70 206 90 196 C110 206 146 170 150 122 C154 80 120 56 90 76 Z" stroke-width="2.5"/><path class="d-ink" d="M90 76 C92 62 96 52 104 44" stroke-width="3"/><path class="d-sage" d="M98 54 C110 40 128 42 132 48 C120 56 108 58 98 54 Z" stroke-width="2"/><circle class="d-inkf" cx="90" cy="124" r="12"/><path class="d-inkf" d="M84 130 L96 130 L100 160 L80 160 Z"/><text transform="translate(40 40) skewX(-10)" font-weight="bold">the</text><text transform="translate(66 226) skewX(-10) scale(1.6)" font-weight="bold">KEY</text><path class="d-ink" d="M156 120 H196" stroke-width="1.5"/><text x="200" y="108" font-weight="bold">One image,</text><text x="200" y="124" font-weight="bold">one idea</text><text class="s" x="200" y="140">an apple that</text><text class="s" x="200" y="155">hides a secret</text><path class="d-ink" d="M140 220 H196" stroke-width="1.5"/><text x="200" y="208" font-weight="bold">Lettering drawn</text><text x="200" y="224" font-weight="bold">into the picture</text><text class="s" x="200" y="40">Few words.</text><text class="s" x="200" y="56">Painted shapes,</text><text class="s" x="200" y="71">not photos.</text></svg>', alt:"A poster made for this lesson. One large painted apple fills the page, with a stem and a leaf. In the middle of the apple is a black keyhole. The word the is written small and slanted at the top left, and KEY large and slanted at the bottom. Labels: one image, one idea; lettering drawn into the picture; few words; painted shapes, not photos.", cap:"An original poster for an invented film, in the general manner of the Polish School."},
      "Warsaw held the first International Poster Biennale in 1966. The city’s Poster Museum at Wilanów opened in 1968."
    ]},
    {h:"Ghana and Iran", body:[
      "**Ghana, 1980s–1990s.** Traveling cinema operators drove from town to town with a video player and a stack of films on video cassette. The films came with no posters, so operators asked local sign painters to make them. The painters often used cloth flour sacks, which were strong enough to roll up and reuse. The painters, such as D. A. Jasper and Heavy Jay, made wild, exciting scenes, sometimes more dramatic than the films themselves. Today these posters are collected and shown in museums.",
      "**Iran, from the 1960s.** Morteza Momayez (died 2005) is often called the father of modern Iranian graphic design. He began teaching graphic design at the University of Tehran in 1968 and helped found the Iranian Graphic Designers Society. Many Iranian posters combine Persian calligraphy with modern layouts, and Tehran hosted an international poster biennial.",
      {key:"Different tools and budgets made different styles: painted flour sacks in Ghana, silkscreens in Cuba, relief prints in Mexico, lithographs in India and Shanghai. The tools shaped the look."}
    ]},
    {h:"Compare two traditions", body:[
      {h:"Your turn 2"},
      "Choose two traditions: one from lesson 5 and one from this lesson. In your notes, make a small comparison, with one line for each of these:",
      {ol:["People and place","Period","Tools and printing method","Purpose: who paid, and who was it for?","Three visual features","One idea you could borrow for your own work, and how you would credit it"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answer to Your turn 2.** This model compares the Polish School with Ghanaian painted movie posters.",
      {table:[["","Polish School","Ghanaian movie posters"],["Who, where, when","Poster artists in Poland, 1950s–1970s","Sign painters in Ghana, 1980s–1990s"],["Tools and purpose","Painted, then printed; for state film and theater agencies","Painted on flour sacks; for traveling video cinemas"],["Features","One metaphor image, hand lettering, few words","Dramatic scenes, bright paint, bold lettering"],["Borrow and credit","One metaphor image; “in the spirit of the Polish School”","Hand-painted energy; credit Ghanaian poster painters"]]},
      "Both use hand lettering and painted images, but for opposite reasons. The Polish artists wanted to make the audience think. The Ghanaian painters wanted to make them excited."
    ]},
    {h:"Borrowing with respect", body:[
      "Designers have always borrowed: Art Nouveau from Japanese prints, Japanese designers from Art Nouveau. Exchange is normal. The question is **how** you borrow.",
      "**[[cultural-appropriation|Cultural appropriation]]** usually means taking elements of a culture you don’t belong to, especially one with less power. It happens without understanding, credit or permission, in a way that mocks the culture, harms it or profits from it. People disagree about where exactly the line is, but a few questions help:",
      {ol:[
        "Do I know where this comes from, and what it means?",
        "Is it sacred, restricted, or owned by a family or community?",
        "Am I using a [[stereotype]]? Examples: fake “Asian” brush letters for anything Chinese, or feathers for anything Indigenous.",
        "Who earns money from it? Are people from that culture included, paid or credited?",
        "Would people from that culture feel respected if they saw it?"
      ]},
      {warn:"Copyright protects particular works, not general styles, but that doesn’t make everything acceptable. Some countries also protect traditional cultural expressions by law. This lesson is not legal advice."}
    ]},
    {h:"A poster as one picture", body:[
      "Now try the Polish School’s main idea: one image that carries the meaning.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l6-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a poster as one picture",
       prompt:"Make a poster for an invented film screening, in the spirit of the Polish School. Build one large image from shapes that works like a metaphor for the story. Place the lettering inside the picture, and use very few words.",
       text:"**A poster as one picture.**\n\nThe Harbor Film Club shows *The Lighthouse Keeper*, an invented film about a lonely keeper who waits for a ship that never comes.\n\n**Must include:** The Lighthouse Keeper · Harbor Film Club · Friday, November 13 · 8 p.m.\n\n**Make:** one large image from the lab’s shapes that hints at the story, not a literal scene. For example: a lighthouse whose light is a single tear, or a clock face made of waves. Place the title inside or around the image so they work together.\n\n**Limit:** no more than 15 words. No photos of people.",
       rubric:["One large image fills most of the poster","The image suggests the story, rather than showing a scene","The title is placed in the picture, not in a separate band","The poster has 15 words or fewer","The date and time can still be read at a small size"]},
      "Check long words in the title: if a word breaks onto two lines, make the text smaller or the block wider. Then show your poster to someone and ask: what do you think the film is about? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: deep night blue.\nImage: a tall, narrow white box (the lighthouse) from the bottom to the middle, topped by a large yellow circle (the light). Inside the circle, a small blue drop shape, like a tear: the lab’s water-drop symbol, or its drop shape if it has one.\nLettering: “The Lighthouse Keeper” set on three short lines along the left side of the tower, in a condensed display font, white.\nBottom right: “Harbor Film Club · Fri Nov 13 · 8 p.m.” small, in yellow.\nWords: 10.", label:"Model answer to Your turn 3"},
      "The tear in the light makes people wonder, which is the point. If your tester says “a film about a lighthouse”, your image is too literal. Add one strange detail."
    ]},
    {h:"See the real works", body:[
      {list:[
        "[Solidarity and design: an introduction to OSPAAAL (V&A)](https://www.vam.ac.uk/articles/solidarity-and-design-an-introduction-to-ospaaal)",
        "[Taller de Gráfica Popular (The Met, Modern Art Index Project)](https://www.metmuseum.org/en/research-centers/leonard-a-lauder-research-center/research-resources/modern-art-index-project/taller-de-grafica-popular)",
        "[How the poster became art: the Polish School (Culture.pl)](https://culture.pl/en/article/how-the-poster-became-art)",
        "[The over-the-top artistry of Ghana’s painted movie posters (AIGA Eye on Design)](https://eyeondesign.aiga.org/the-over-the-top-artistry-of-ghanas-painted-movie-posters/)",
        "[Calendar posters (University of Washington, A Visual Sourcebook of Chinese Civilization)](https://depts.washington.edu/chinaciv/graph/9posters.htm)"
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking poster history happened only in Europe and the US","Look at Shanghai, Mumbai, Mexico City, Havana, Warsaw, Accra, Tehran"],["Ignoring who paid for a poster","Ask who paid and why; it shapes the message"],["Copying a famous poster “in the style of”","Borrow general features and make your own image"],["Using stereotypes as shortcuts","Use precise sources, and real text and symbols used correctly"],["Thinking a political poster’s message is the design lesson","Study the design and think critically about the message"]]}
    ]},
    {h:"Key words", body:[
      {terms:["yuefenpai","linocut","polish-poster-school","cultural-appropriation","stereotype"]},
      "Read more: the V&A article on OSPAAAL (above) shows how one group made posters for readers in many countries."
    ]}
   ],
   try:[
    {id:"d1u2-l6-x1", after:1, type:"mcq", q:"Why did Shanghai companies give calendar posters to customers at the Chinese New Year?", options:[
      {t:"So their name and product stayed on the customer’s wall all year", ok:true, why:"A useful gift kept the brand in view every day."},
      {t:"Because the law said every home must have a printed calendar on display", why:"They were gifts, given to promote products."},
      {t:"To sell the posters as expensive works of art", why:"They were free gifts that advertised other products."},
      {t:"To replace newspapers", why:"They were advertising, not news."}
    ]},
    {id:"d1u2-l6-x2", after:2, type:"mcq", q:"What did the Ravi Varma Press start in India?", options:[
      {t:"The first Indian film studio", why:"The press printed pictures. Film came later."},
      {t:"Affordable printed pictures of gods, later called calendar art", ok:true, why:"Its color lithographs reached ordinary homes from 1894."},
      {t:"The use of the Devanagari script, which had never been written down or printed before", why:"Devanagari is many centuries older than the press."},
      {t:"Hand-painted cinema billboards", why:"Those came with the film industry, in the 1900s."}
    ]},
    {id:"d1u2-l6-x3", after:3, type:"mcq", q:"An artist cuts the word MAY into a linocut block so that it reads normally on the block. What happens when it is printed?", options:[
      {t:"It prints normally, exactly as it reads on the block", why:"A relief print reverses the block, like a stamp."},
      {t:"It prints backward", ok:true, why:"The paper meets the block face to face, so left and right swap."},
      {t:"It prints upside down", why:"Left and right swap, not top and bottom."},
      {t:"The letters don’t print at all", why:"They print; they are just reversed."}
    ]},
    {id:"d1u2-l6-x4", after:6, type:"mcq", q:"How did OSPAAAL’s posters reach people in many countries?", options:[
      {t:"They were sold in stores in Havana only, mainly to visitors and tourists from abroad", why:"They were spread far beyond Havana."},
      {t:"They were folded into the magazine *Tricontinental*, with text in four languages", ok:true, why:"Readers could take them out and put them up."},
      {t:"They were painted by hand on flour sacks", why:"That describes Ghanaian movie posters."},
      {t:"They were sent by email", why:"OSPAAAL began in 1966, long before email was in public use."}
    ]},
    {id:"d1u2-l6-x5", after:7, type:"mcq", q:"What is typical of a Polish School poster for a foreign film?", options:[
      {t:"A photo of the stars copied from the studio’s poster", why:"Polish artists avoided reusing studio photos."},
      {t:"One painted image that works like a metaphor, with hand lettering", ok:true, why:"The image hints at the story and makes people think."},
      {t:"A strict grid with only Helvetica type, lined up on the left side of the page", why:"That describes Swiss Style."},
      {t:"Letters cut from newspapers", why:"That is a punk method."}
    ]},
    {id:"d1u2-l6-x6", after:8, type:"match", q:"Match each tradition to the feature that describes it.", pairs:[
      ["Shanghai calendar posters","A glossy picture with the year’s calendar, given as a gift","They kept a brand on the wall all year."],
      ["Taller de Gráfica Popular","A Mexican workshop making relief prints on social themes","It was founded in Mexico City in 1937."],
      ["Ghanaian movie posters","Painted on flour sacks for traveling video screenings","Sign painters made them in the 1980s and 1990s."],
      ["OSPAAAL posters","Text in Spanish, English, French and Arabic","They were made for readers in many countries."]
    ]},
    {id:"d1u2-l6-x7", after:11, type:"sort", q:"Is each choice respectful borrowing, or a problem?", buckets:["Respectful","A problem"], items:[
      {t:"Using an adinkra symbol whose meaning you checked, with a credit to its Asante origin", b:0, why:"You learned the meaning and named the source."},
      {t:"Using fake brush-style “Asian-looking” letters to mean “Chinese food”", b:1, why:"That is a stereotype that many Asian designers object to."},
      {t:"Paying a Northwest Coast artist to design a crest-inspired mark, with their guidance", b:0, why:"The community’s artist is included and paid."},
      {t:"Printing a sacred symbol on party napkins because it looks nice", b:1, why:"Sacred symbols are not decoration."},
      {t:"Making a poster with one metaphor image, “in the spirit of the Polish School”", b:0, why:"You borrow a general approach and name it."},
      {t:"Tracing a famous Cuban film poster and changing the title", b:1, why:"That copies a particular work, which is protected."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Posters where you live", how:["Use a museum, library or university website. Find out about one poster or print tradition from your own country or region.","Answer: what problem, what tools, what look, and who paid?"]},
     {t:"A stereotype check", how:["Look at three restaurant signs, menus or product labels that refer to another culture.","For each, decide: precise and respectful, or a stereotype? Write one reason."]},
     {t:"Reflect", how:["Which tradition in this lesson would you most like to learn more about? Why?"]}
   ], proof:"A relief-style image, a comparison of two traditions, and a film poster saved in the Design Lab."},
   sources:[
     {t:"V&A: Solidarity and design, an introduction to OSPAAAL", url:"https://www.vam.ac.uk/articles/solidarity-and-design-an-introduction-to-ospaaal"},
     {t:"The Met: Taller de Gráfica Popular (Modern Art Index Project)", url:"https://www.metmuseum.org/en/research-centers/leonard-a-lauder-research-center/research-resources/modern-art-index-project/taller-de-grafica-popular"},
     {t:"Culture.pl: How the poster became art", url:"https://culture.pl/en/article/how-the-poster-became-art"},
     {t:"AIGA Eye on Design: The over-the-top artistry of Ghana’s painted movie posters", url:"https://eyeondesign.aiga.org/the-over-the-top-artistry-of-ghanas-painted-movie-posters/"},
     {t:"International Council of Design: Farewell to a great master, Morteza Momayez", url:"https://www.theicod.org/resources/news-archive/farewell-to-a-great-master-morteza-momayez-1936-2005"},
     {t:"University of Washington: Calendar posters (A Visual Sourcebook of Chinese Civilization)", url:"https://depts.washington.edu/chinaciv/graph/9posters.htm"}
   ]
  },
  /* ===================== LESSON 7 · Psychedelia, punk and postmodernism ===================== */
  {id:"d1u2-l7", title:"Psychedelia, punk and postmodernism", minutes:80,
   hook:{q:"In San Francisco in 1966, concert posters often had lettering that was very hard to read. Why might designers have done this on purpose?", options:["It was a printing mistake that nobody fixed","So that people would stop and look longer to work it out","To save ink","Because the law did not allow concert ads"], answer:1,
     reveal:"**So that people would stop and look longer.** The audience was young, curious and already part of the music scene. A poster that took effort to read felt like a secret message for insiders. In this lesson you see three waves of designers who broke the clean modern rules, and you learn when breaking rules works."},
   goals:[
     "Describe psychedelic posters, punk graphics and postmodern design: who, where and when",
     "Explain why designers broke the rules of modernism, and for which audiences it worked",
     "Make a design that breaks one rule on purpose while the key facts stay readable",
     "Judge when hard-to-read design is acceptable, including for accessibility"
   ],
   learn:[
    {h:"Breaking the rules", body:[
      {lead:"By the 1960s, the clean modern style of grids and sans serifs was everywhere: in banks, airlines, governments and big companies. For many young people, it looked like the style of the people in charge."},
      "Over the next thirty years, three waves of designers pushed back:",
      {list:["**Psychedelia** in the 1960s: swirling, glowing posters for rock music.","**Punk** in the late 1970s: rough, angry, do-it-yourself graphics.","**Postmodernism** from the 1970s to the 1990s: designers who questioned whether there was one right way to design at all."]},
      "Each wave broke rules on purpose, for a particular audience. That is the main lesson: **breaking rules is a design decision, not an accident.**"
    ]},
    {h:"Psychedelic posters", body:[
      "In 1966 and 1967, the dance halls of San Francisco, such as the Fillmore Auditorium and the Avalon Ballroom, put on rock concerts every week. Each concert needed a poster, fast. A small group of artists, including Wes Wilson, Bonnie MacLean, Victor Moscoso, Rick Griffin, Stanley Mouse and Alton Kelley, created the **[[psychedelic-poster|psychedelic poster]]**.",
      "Wes Wilson took a style of lettering from a 1902 poster by Alfred Roller, an artist of the Vienna Secession. He stretched it so that the letters **swell and bend to fill a shape**. You met the Vienna Secession in lesson 2: the past came back in a new form.",
      {fig:'<svg viewBox="0 0 340 236"><circle class="d-lup" cx="100" cy="118" r="90" stroke-width="2"/><text transform="translate(100 84) scale(5 2.4)" text-anchor="middle" font-weight="bold">SUN</text><text transform="translate(100 124) scale(3.4 2.4)" text-anchor="middle" font-weight="bold">SOUND</text><text transform="translate(100 164) scale(2.3 2.4)" text-anchor="middle" font-weight="bold">SYSTEM</text><path class="d-ink" d="M192 84 H210" stroke-width="1.5"/><text x="214" y="80" font-weight="bold">Letters stretch</text><text x="214" y="96" font-weight="bold">to fill a shape</text><text class="s" x="214" y="124">Words become</text><text class="s" x="214" y="139">part of the picture</text><text class="s" x="214" y="170">Slow to read,</text><text class="s" x="214" y="185">on purpose</text></svg>', alt:"A circle filled by three lines of bold capital letters: SUN, SOUND, SYSTEM. Each line is stretched sideways by a different amount so the words fill the round shape. Labels: letters stretch to fill a shape; words become part of the picture; slow to read, on purpose.", cap:"An original example of lettering that fills a shape, for an invented band."},
      "A popular story says the concert promoter complained that he couldn’t read one of Wilson’s posters. Wilson is said to have answered that people would stop to read it **because** they couldn’t. Whether or not the story is exact, it describes how these posters worked."
    ]},
    {h:"Vibrating colors", body:[
      "Victor Moscoso had studied art at Yale, where the former Bauhaus teacher **Josef Albers** taught color. Albers showed that two bright colors of similar lightness, side by side, seem to **vibrate** at their edge. A good designer was supposed to avoid this. Moscoso used it on purpose: bright red letters on bright blue, so the words seemed to flicker.",
      {warn:"Vibrating colors and very low contrast can make text impossible to read for many people, including people with low vision, and they can be tiring for everyone. In lesson 8 of Unit 1 you checked contrast against the WCAG minimum of 4.5:1. If you use vibration for effect, keep the essential facts somewhere in strong contrast."},
      "Psychedelic posters worked because the audience wanted the experience and had time to look. The same choices on a fire-exit sign would be dangerous."
    ]},
    {h:"The 1960s in Japan and Brazil", body:[
      "Rule-breaking happened in many places at once. In Japan, **Tadanori Yokoo** (born 1936) made crowded collages with bright flat colors and rays like a rising sun. He also borrowed images from Japanese popular printing, such as old matchbox labels. His 1965 screen-printed poster *Having Reached a Climax at the Age of 29, I Was Dead*, made for a design exhibition in Tokyo, is a mock obituary of himself. It mixes baby and school photos of Yokoo with Mount Fuji, a bullet train and rising-sun rays, and many writers read it as a farewell to strict modernism. MoMA has it in its collection.",
      "In Brazil, the designer **Rogério Duarte** created graphics for **Tropicália**, a movement in music and art in the late 1960s. Tropicália mixed Brazilian popular culture with rock and the avant-garde. He also designed the poster for Glauber Rocha’s film *Deus e o Diabo na Terra do Sol* (*Black God, White Devil*, 1964).",
      "These designers knew modernism well. They chose to mix it with local popular culture, humor and politics."
    ]},
    {h:"Punk: do it yourself", body:[
      "In the mid-1970s, punk music grew in London, New York and other cities, including in Australia. It was fast, loud and against the polished music business. Its graphics followed the same idea: **anyone can make this**.",
      "Fans made **[[zine|zines]]**: small, self-published magazines, cut and pasted together and copied on a photocopier. Fans had made zines since at least the 1930s, but punk made them famous. One London zine, *Sniffin’ Glue*, started in 1976.",
      "The designer **Jamie Reid** made the graphics for the band the Sex Pistols. For their 1977 single *God Save the Queen*, he pasted letters cut from newspapers, like a ransom note, across a portrait of Queen Elizabeth II. This kind of picture made by cutting and pasting is called a **[[collage]]**.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-gold" x="14" y="20" width="56" height="70" stroke-width="0"/><text transform="translate(42 76) scale(3.4)" text-anchor="middle" font-weight="bold">G</text><rect class="d-inkf" x="76" y="34" width="44" height="62"/><text transform="translate(98 82) scale(2.8)" class="d-panel" stroke-width="0" text-anchor="middle">I</text><rect class="d-panel" x="126" y="14" width="60" height="78" stroke-width="2"/><text transform="translate(156 80) scale(3.8)" text-anchor="middle" font-weight="bold">G</text><rect class="d-rose" x="200" y="40" width="34" height="40" stroke-width="0"/><text transform="translate(217 72) scale(2)" text-anchor="middle">s</text><rect class="d-panel" x="238" y="28" width="40" height="56" stroke-width="2"/><text transform="translate(258 70) scale(2.6)" text-anchor="middle" font-weight="bold">A</text><rect class="d-inkf" x="282" y="38" width="40" height="46"/><text transform="translate(302 74) scale(2.2)" class="d-panel" stroke-width="0" text-anchor="middle" font-weight="bold">T</text><text x="170" y="126" text-anchor="middle" font-weight="bold">Every letter from a different source</text><text class="s" x="170" y="146" text-anchor="middle">different sizes, colors and weights; rough edges</text></svg>', alt:"The words GIG and SAT made of separate letters. Each letter has its own box of a different color and size, as if cut from different newspapers.", cap:"Original “ransom-note” lettering for an invented gig."}
    ]},
    {h:"A one-page zine", body:[
      {h:"Your turn 1"},
      "Make one page of a zine about a topic you care about, for example your street, a hobby or a local band. Use paper, scissors, glue and a pen.",
      {ol:[
        "Cut letters and words from old magazines, newspapers or packaging (not from books that belong to someone else).",
        "Make a title from cut letters of different sizes and colors.",
        "Add a few lines of your own handwriting or typing, and one drawing or cut-out picture.",
        "Photograph the page."
      ]},
      {tip:"If you share your zine online, remember Unit 1’s lesson on [[copyright]]: cut-up magazine photos belong to their photographers. For sharing, use your own drawings and photos, or images you may reuse."},
      "In your notes, write one thing that felt free about working this way, and one thing that was hard to keep readable. What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What to notice in Your turn 1.**",
      {list:["Collage is fast and personal. You can’t make it perfect, and that is part of its energy.","Mixed letters draw attention, but a long sentence in mixed letters is very slow to read. Punk designers usually kept cut-up lettering for short titles.","The photocopier, glue and scissors shaped the punk look, just as the stone shaped the lithographic poster in lesson 1."]},
      "If your page is hard to read everywhere, keep the cut-up style for the title and write the rest plainly."
    ]},
    {h:"Postmodernism: questioning the rules", body:[
      "**[[postmodern-design|Postmodern design]]** is a broad name for work, from the 1970s to the 1990s, that questioned modernism’s idea of one clear, correct way. Some key names:",
      {list:[
        "**Wolfgang Weingart** taught at the design school in Basel from 1968, the home of Swiss Style. He kept its sans serifs but broke its order: words spaced wide apart, lines that step down the page, layers of type and texture.",
        "**April Greiman** studied in Basel and brought these ideas to Los Angeles. In the 1980s she was among the first to use the Apple Macintosh for experimental design.",
        "The **Memphis Group** in Milan (from 1981), led by Ettore Sottsass, designed furniture and objects with clashing colors, squiggles and bold patterns.",
        "*Emigre* magazine began in California in 1984. Rudy VanderLans and Zuzana Ličko used it to publish new digital typefaces and bold, unusual layouts.",
        "In the 1990s, **David Carson** designed pages for the music magazine *Ray Gun*. He overlapped, cut and blurred type, sometimes until it could hardly be read."
      ]},
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="10" y="8" width="150" height="180" stroke-width="2"/><text transform="translate(22 46) scale(1.8)" font-weight="bold">type</text><text x="22" y="66" font-weight="bold">matters</text><path class="d-softf" d="M22 120 H120 V125 H22 Z M22 132 H110 V137 H22 Z M22 144 H124 V149 H22 Z M22 156 H96 V161 H22 Z"/><rect class="d-panel" x="180" y="8" width="150" height="180" stroke-width="2"/><rect class="d-lup" x="196" y="30" width="80" height="90" stroke-width="0"/><rect class="d-rose" x="240" y="70" width="80" height="80" stroke-width="0" opacity="0.8"/><text transform="translate(202 70) scale(2.6)" font-weight="bold">ty</text><text transform="translate(250 112) scale(2.6)" font-weight="bold">pe</text><text x="200" y="140">m</text><text x="214" y="152">a</text><text x="228" y="164">t</text><text x="242" y="176">ters</text><text class="s" x="268" y="30">matters?</text><text x="85" y="206" text-anchor="middle" font-weight="bold">Swiss</text><text x="255" y="206" text-anchor="middle" font-weight="bold">Postmodern</text></svg>', alt:"Two versions of the words type matters. Left, Swiss: the words are bold and lined up on the left, with four tidy lines of text below. Right, postmodern: the word type is split in two and placed over two overlapping colored blocks. The word matters steps down the page one letter at a time, and a small word with a question mark is in a corner.", cap:"The same two words, in an orderly Swiss layout and a layered postmodern one."}
    ]},
    {h:"Is hard to read ever right?", body:[
      "Postmodern designers argued that **reading is not only about speed**. Readers bring their own meanings, and a page can express a mood, a sound or a question. For a music magazine whose readers wanted to feel something, layered and difficult type could fit.",
      "Critics answered that many such designs only showed off, and shut out readers who couldn’t or wouldn’t make the effort. Both sides had a point. The useful question is the one you learned in Unit 1: **who is the audience, and what must they be able to do?**",
      {key:"Rule-breaking works when the audience has time, wants the experience, and can still find the facts they need."}
    ]},
    {h:"One design, two audiences", body:[
      {h:"Your turn 2"},
      "Imagine the postmodern “type matters” layout from the figure above used in two places. Use the three steps of critique (describe, analyze, judge) for each, in your notes:",
      {ol:["A poster for an experimental music night in a small club.","A notice of a pharmacy’s new opening hours."]},
      "For each, end with one change you would make, or a reason to change nothing. A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model answer to Your turn 2.**",
      {ol:[
        "**Music night.** Describe: broken words, overlapping colored blocks, letters stepping down the page. Analyze: it feels like sound and movement; the eye wanders. Judge: it fits an audience that wants a mood and has time to look. Change: put the date, time and place in one plain block with strong contrast, so people can act on it.",
        "**Pharmacy hours.** Describe: the same broken, layered type. Analyze: people look for days and times and can’t find them quickly; low contrast where blocks overlap. Judge: it fails the job. People, including older customers and people with low vision, need the hours at once. Change: use a calm, readable layout; keep any playful touch small."
      ]}
    ]},
    {h:"A gig poster that breaks one rule", body:[
      "Now break one rule on purpose, and keep the facts usable.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l7-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a gig poster that breaks one rule",
       prompt:"Make a poster for an invented gig in a punk or psychedelic spirit. Break one design rule on purpose in the title, and keep the date, place and price in a plain block with strong contrast.",
       text:"**A gig poster that breaks one rule.**\n\nThree local bands play in a basement venue.\n\n**Must include:** Basement Sessions · three local bands · The Old Laundry, 5 Mill Yard · Saturday, March 21 · 9 p.m. · $5 at the door.\n\n**Choose a spirit.**\n**Punk:** make a ransom-note title from 4 or 5 cut-up pieces. Cut BASEMENT into pieces of one to three letters (for example BA · SE · MEN · T). Put each piece in its own small text block on its own box, in different fonts, sizes and colors. Make one piece first, then duplicate it and change the copy; that is faster. Set SESSIONS plainly.\n**Psychedelic:** use two bright colors of similar lightness for the title and its background, so they seem to vibrate.\n\n**Rule:** break one rule only, in the title. Put the facts in one plain block. Select the facts’ text: the lab shows its contrast with what is behind it, next to the text color. Aim for at least 4.5:1.",
       rubric:["I broke one rule on purpose, in the title only, and can name it","The title is still readable when I look for a few seconds","The date, place and price are in one plain block","The facts’ contrast is at least 4.5:1, as the lab shows it","The style fits a young music audience"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Spirit: punk.\nTitle: “BASEMENT” is made of 4 cut-up pieces: BA · SE · MEN · T. Each piece has a different font, such as Bebas Neue, Bodoni Moda, Zilla Slab or Red Hat Mono. Each is set on its own small box of black, white, yellow or pink, slightly out of line or tilted. “SESSIONS” below in plain black Bebas Neue.\nRule broken: “use only one or two fonts”. Here, every piece has a different font.\nFacts block: bottom third, a white box with black text in one plain sans serif: “three local bands · The Old Laundry, 5 Mill Yard · Sat March 21 · 9 p.m. · $5 at the door”. Contrast 21:1.", label:"Model answer to Your turn 3"},
      "The title shouts, and the facts speak calmly. That contrast is what makes rule-breaking usable."
    ]},
    {h:"Rule-breaking that works", body:[
      {ol:[
        "**Know the rule you are breaking**, and why. Name it in one sentence.",
        "**Break one or two rules, not all of them.** If everything is broken, nothing stands out.",
        "**Keep the essential facts usable**: readable, in strong contrast, in a predictable place.",
        "**Match the audience and the moment.** A gig poster isn’t an emergency sign.",
        "**Check accessibility.** Some people can’t read vibrating colors, tiny type or text over busy images at all."
      ]}
    ]},
    {h:"See the real works", body:[
      {list:[
        "[Wes Wilson: from Art Nouveau to psychedelic (Poster House)](https://posterhouse.org/blog/wes-wilson-from-art-nouveau-to-psychedelic/)",
        "[Good vibrations: Victor Moscoso (Cooper Hewitt)](https://www.cooperhewitt.org/2013/01/29/good-vibrations/)",
        "[Tadanori Yokoo, *Having Reached a Climax at the Age of 29, I Was Dead* (MoMA)](https://www.moma.org/collection/works/7953)",
        "[Jamie Reid, *God Save the Queen* poster (V&A collections)](https://collections.vam.ac.uk/item/O1159869/god-save-the-queen-poster-reid-jamie)"
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Breaking every rule at once","Break one or two on purpose"],["Making the facts hard to read too","Keep date, place and price plain and clear"],["Thinking messy means punk","Punk collage is planned, even when it looks rough"],["Ignoring contrast for “style”","Check the facts at 4.5:1 or more"],["Using a rule-breaking style for urgent information","Save it for audiences who want the experience"]]}
    ]},
    {h:"Key words", body:[
      {terms:["psychedelic-poster","zine","collage","postmodern-design"]},
      "Read more: *Graphic Design and Print Production Fundamentals* (BCcampus), [section 1.8 “Post Modern”](https://opentextbc.ca/graphicdesign/chapter/1-8-post-modern/), covers punk, Weingart, Greiman and Carson."
    ]}
   ],
   try:[
    {id:"d1u2-l7-x1", after:1, type:"mcq", q:"Where did Wes Wilson find the starting point for his swelling psychedelic lettering?", options:[
      {t:"In a Swiss Style poster set in Helvetica", why:"Helvetica is the opposite of his style."},
      {t:"In a 1902 poster by Alfred Roller of the Vienna Secession", ok:true, why:"He took Roller’s lettering and stretched it to fill shapes."},
      {t:"In the bitmap computer fonts that came with the first Apple Macintosh", why:"The Macintosh came out in 1984, almost twenty years later."},
      {t:"In letters cut from newspapers", why:"That was a punk method in the 1970s."}
    ]},
    {id:"d1u2-l7-x2", after:2, type:"mcq", q:"Victor Moscoso put bright red letters on a bright blue background. What effect did he want?", options:[
      {t:"Very easy reading for everyone", why:"Vibrating colors make reading harder."},
      {t:"Colors that seem to vibrate, so the words flicker", ok:true, why:"He used, on purpose, an effect Josef Albers taught designers to notice."},
      {t:"A calm, formal look for a bank advertisement in a newspaper", why:"The effect is anything but calm."},
      {t:"To pass the WCAG contrast minimum", why:"Colors of similar lightness usually have low contrast."}
    ]},
    {id:"d1u2-l7-x3", after:4, type:"sort", q:"Sort each feature by movement.", buckets:["Psychedelia (1960s)","Punk (late 1970s)"], items:[
      {t:"Letters stretched to fill a round shape", b:0, why:"Wes Wilson drew swelling letters like these."},
      {t:"Letters cut from newspapers, like a ransom note", b:1, why:"This was Jamie Reid’s method."},
      {t:"Bright colors of similar lightness that seem to vibrate", b:0, why:"Moscoso used colors like these."},
      {t:"Photocopied zines made by fans", b:1, why:"Cheap copying made zines easy to spread."},
      {t:"Posters for concerts at the Fillmore and the Avalon Ballroom", b:0, why:"These posters were made in San Francisco in 1966–1967."},
      {t:"A do-it-yourself, “anyone can make this” attitude", b:1, why:"It matched punk music."}
    ]},
    {id:"d1u2-l7-x4", after:3, type:"mcq", q:"What do Tadanori Yokoo in Japan and Rogério Duarte in Brazil show about the 1960s?", options:[
      {t:"That only American designers broke the rules, and everyone else kept them", why:"They show the opposite: it happened in many places."},
      {t:"That many designers mixed modernism with local popular culture", ok:true, why:"Both knew modernism and mixed it with humor, politics and popular images."},
      {t:"That both worked only in Swiss Style, with grids and Helvetica type", why:"Both broke away from strict Swiss rules."},
      {t:"That posters disappeared in the 1960s", why:"Posters were very important in the 1960s."}
    ]},
    {id:"d1u2-l7-x5", after:7, type:"match", q:"Match each name to the work.", pairs:[
      ["Wolfgang Weingart","Broke Swiss order from inside the Basel school","He taught there from 1968."],
      ["Memphis Group","Clashing colors and squiggles in furniture and objects, Milan","It was founded in 1981 and led by Ettore Sottsass."],
      ["Emigre","A magazine of new digital typefaces, from 1984","Rudy VanderLans and Zuzana Ličko made it."],
      ["David Carson","Overlapping, cut type in the 1990s music magazine *Ray Gun*","His type was sometimes hard to read, on purpose."]
    ]},
    {id:"d1u2-l7-x6", after:8, type:"mcq", q:"Which situation is the best fit for a layered, hard-to-read postmodern layout?", options:[
      {t:"A sign showing the way to a hospital’s emergency room", why:"People need it instantly. Clarity comes first."},
      {t:"The cover of a magazine for fans of experimental music", ok:true, why:"The audience wants a mood and has time to look."},
      {t:"A medicine label showing the dose for children", why:"A mistake could be dangerous."},
      {t:"A train schedule at a station that many people use every day", why:"Travelers need facts quickly."}
    ]},
    {id:"d1u2-l7-x7", after:13, type:"mcq", q:"Your gig poster uses vibrating red-on-blue for the title. What should you do about the date, place and price?", options:[
      {t:"Use the same vibrating colors so the whole poster looks consistent from top to bottom", why:"Then nobody can read the facts."},
      {t:"Put them in a plain block with strong contrast", ok:true, why:"Break the rule in the title; keep the facts usable."},
      {t:"Leave them off, because fans will find out somehow", why:"A poster without the facts can’t do its job."},
      {t:"Make them very small so they don’t spoil the effect", why:"Tiny facts fail the poster’s job."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find a rule-breaker", how:["Find one design near you that breaks a common rule on purpose: an album cover, a festival poster, a store sign.","Write which rule it breaks, who its audience is, and whether the key facts are still usable."]},
     {t:"Check the facts", how:["For one busy poster you see, find its date, place and price. Time how long it takes you.","If it takes more than a few seconds, write how you would fix it without losing the style."]},
     {t:"Reflect", how:["When is it fine for a design to be hard to read? Write one example from your own life."]}
   ], proof:"A photo of your zine page, your two critiques, and a gig poster saved in the Design Lab."},
   read:[
     {book:"gdppf", where:"Chapter 1 “Design History”, Section 1.8 “Post Modern”", note:"Optional. Punk, Wolfgang Weingart, April Greiman and David Carson."}
   ],
   sources:[
     {t:"Poster House: Wes Wilson, from Art Nouveau to psychedelic", url:"https://posterhouse.org/blog/wes-wilson-from-art-nouveau-to-psychedelic/"},
     {t:"Cooper Hewitt: Good vibrations (Victor Moscoso)", url:"https://www.cooperhewitt.org/2013/01/29/good-vibrations/"},
     {t:"Arte, Individuo y Sociedad (Madrid): the graphic design of Rogério Duarte", url:"https://revistas.ucm.es/index.php/ARIS/en/article/view/66113"}
   ]
  },
  /* ===================== LESSON 8 · The computer and the web ===================== */
  {id:"d1u2-l8", title:"The computer and the web", minutes:70,
   hook:{q:"In 1999, a designer in Japan drew 176 tiny pictures, each 12 by 12 pixels, for a cell phone service. What were they?", options:["One of the first widely used sets of emoji","The first app icons","The first web fonts","The first QR codes"], answer:0,
     reveal:"**One of the first widely used sets of emoji.** Shigetaka Kurita designed them for NTT DOCOMO’s i-mode phone service. In 2016, the Museum of Modern Art in New York added them to its collection. Computers changed both the tools of design and the things designers make. This lesson follows that change, from paste-up boards to phones."},
   goals:[
     "Explain how layouts were made before computers, and what desktop publishing changed",
     "Tell bitmap letters from outline letters, and explain why the difference matters",
     "Describe how the web, CSS, screen fonts, emoji and responsive design changed graphic design",
     "Recognize skeuomorphic and flat interface styles"
   ],
   learn:[
    {h:"Before computers: paste-up", body:[
      {lead:"Until the 1980s, a magazine page or a poster was assembled by hand."},
      "Type was set by specialists, first in metal and later by **phototypesetting**: machines that printed letters onto photographic paper. The designer received long strips of type, cut them with a knife, and pasted them onto a board with wax or glue, together with photos and drawings. This was called **paste-up**. The finished board was photographed to make the printing plate.",
      "Every change meant new type, new cutting and new pasting. Trying ten versions of a layout took days. Designers sketched carefully first, because mistakes were expensive."
    ]},
    {h:"The Macintosh and its icons", body:[
      "In January 1984, Apple released the **Macintosh**, a computer with a mouse, windows, menus and small pictures called **icons**. The designer **Susan Kare** drew many of its icons and its first fonts. She worked on graph paper, filling squares one by one, because the screen was a grid of black-and-white pixels.",
      "Letters on such a screen are **[[bitmap-font|bitmap letters]]**: patterns of square pixels. Curves and diagonals become steps. Later, computers used **outline** letters: shapes described by points joined with lines and curves, which can be drawn sharply at any size.",
      {fig:'<svg viewBox="0 0 340 214"><path class="d-soft" d="M10 20 V140 M20 20 V140 M30 20 V140 M40 20 V140 M50 20 V140 M60 20 V140 M70 20 V140 M80 20 V140 M90 20 V140 M100 20 V140 M110 20 V140 M120 20 V140 M130 20 V140 M10 20 H130 M10 30 H130 M10 40 H130 M10 50 H130 M10 60 H130 M10 70 H130 M10 80 H130 M10 90 H130 M10 100 H130 M10 110 H130 M10 120 H130 M10 130 H130 M10 140 H130" stroke-width="0.6"/><path class="d-inkf" d="M60 20 h10 v10 h-10 Z M70 20 h10 v10 h-10 Z M50 30 h10 v10 h-10 Z M60 30 h10 v10 h-10 Z M70 30 h10 v10 h-10 Z M80 30 h10 v10 h-10 Z M50 40 h10 v10 h-10 Z M60 40 h10 v10 h-10 Z M70 40 h10 v10 h-10 Z M80 40 h10 v10 h-10 Z M40 50 h10 v10 h-10 Z M50 50 h10 v10 h-10 Z M80 50 h10 v10 h-10 Z M90 50 h10 v10 h-10 Z M40 60 h10 v10 h-10 Z M50 60 h10 v10 h-10 Z M80 60 h10 v10 h-10 Z M90 60 h10 v10 h-10 Z M30 70 h10 v10 h-10 Z M40 70 h10 v10 h-10 Z M90 70 h10 v10 h-10 Z M100 70 h10 v10 h-10 Z M30 80 h10 v10 h-10 Z M40 80 h10 v10 h-10 Z M50 80 h10 v10 h-10 Z M60 80 h10 v10 h-10 Z M70 80 h10 v10 h-10 Z M80 80 h10 v10 h-10 Z M90 80 h10 v10 h-10 Z M100 80 h10 v10 h-10 Z M30 90 h10 v10 h-10 Z M40 90 h10 v10 h-10 Z M50 90 h10 v10 h-10 Z M60 90 h10 v10 h-10 Z M70 90 h10 v10 h-10 Z M80 90 h10 v10 h-10 Z M90 90 h10 v10 h-10 Z M100 90 h10 v10 h-10 Z M20 100 h10 v10 h-10 Z M30 100 h10 v10 h-10 Z M100 100 h10 v10 h-10 Z M110 100 h10 v10 h-10 Z M20 110 h10 v10 h-10 Z M30 110 h10 v10 h-10 Z M100 110 h10 v10 h-10 Z M110 110 h10 v10 h-10 Z M10 120 h10 v10 h-10 Z M20 120 h10 v10 h-10 Z M110 120 h10 v10 h-10 Z M120 120 h10 v10 h-10 Z M10 130 h10 v10 h-10 Z M20 130 h10 v10 h-10 Z M110 130 h10 v10 h-10 Z M120 130 h10 v10 h-10 Z"/><path class="d-inkf" fill-rule="evenodd" d="M200 140 L240 20 L262 20 L302 140 L280 140 L271 112 L231 112 L222 140 Z M237 92 L251 48 L265 92 Z"/><g class="d-rose" stroke-width="1.5"><circle cx="200" cy="140" r="4"/><circle cx="240" cy="20" r="4"/><circle cx="262" cy="20" r="4"/><circle cx="302" cy="140" r="4"/><circle cx="280" cy="140" r="4"/><circle cx="222" cy="140" r="4"/><circle cx="231" cy="112" r="4"/><circle cx="271" cy="112" r="4"/></g><text x="70" y="166" text-anchor="middle" font-weight="bold">Bitmap</text><text class="s" x="70" y="184" text-anchor="middle">a grid of pixels;</text><text class="s" x="70" y="199" text-anchor="middle">diagonals become steps</text><text x="251" y="166" text-anchor="middle" font-weight="bold">Outline</text><text class="s" x="251" y="184" text-anchor="middle">points joined by lines;</text><text class="s" x="251" y="199" text-anchor="middle">sharp at any size</text></svg>', alt:"Left: a capital A made of black squares on a 12 by 12 grid; its slanted sides are steps. Right: a capital A drawn as a smooth outline, with small circles marking the points that define its shape.", cap:"The same letter as a bitmap and as an outline. The points on the right can be scaled to any size."},
      "Kare’s icons, such as a trash can and a smiling computer, had to be clear in a tiny grid. That is the same challenge as the Tokyo 1964 pictograms in lesson 4, in a new medium."
    ]},
    {h:"Desktop publishing", body:[
      "In 1985, three products came together. The first was Apple’s **LaserWriter** printer. The second was **PostScript**, a language from the company Adobe that describes a page, including outline letters, so a printer can draw it sharply. The third was **PageMaker**, a page-layout program from the company Aldus. Its founder, Paul Brainerd, called this **[[desktop-publishing|desktop publishing]]**: making pages ready for printing on a computer on your desk.",
      "The screen now showed the page as it would print. People called this **[[wysiwyg|WYSIWYG]]**, “what you see is what you get”.",
      "The effects were huge. Designers could try ten layouts in an hour. Small groups, stores and clubs could make their own newsletters. Many professional designers worried that amateurs would fill the world with badly designed pages, and many did. Others saw new possibilities: *Emigre* magazine, from lesson 7, was made on the Macintosh, and Zuzana Ličko designed typefaces built for its rough screen and printer pixels."
    ]},
    {h:"Chinese type goes digital", body:[
      "For writing systems with many thousands of characters, the move to computers was much harder. A Chinese font needs thousands of characters, at many sizes, and early computers had very little memory.",
      "From 1975, the computer scientist **Wang Xuan** (1937–2006) at Peking University led work on a Chinese **laser phototypesetting** system. A key idea was to describe each character by its strokes and **outline** in compressed form, rather than as a separate bitmap for every size. In 1988, the *Economic Daily* became the first newspaper in China to stop using lead type completely. Others soon followed.",
      "Another problem: early computers in different countries used different codes for letters. Text often turned into nonsense when it moved from one system to another. **[[unicode|Unicode]]**, first published in 1991, gives every character in every writing system its own number. Today it lets one document mix English, Arabic, Hindi, Chinese and emoji."
    ]},
    {h:"A letter in pixels", body:[
      {h:"Your turn 1"},
      "Feel the bitmap problem yourself. You need squared paper, or draw a grid of small squares with a ruler.",
      {ol:[
        "Draw a grid of 12 by 12 squares.",
        "Fill squares to make the first letter of your name, as a capital, as clearly as you can.",
        "Next to it, draw the same letter large and smooth with a pencil.",
        "In your notes, write: which parts of the letter were hardest in pixels? Curves, diagonals or thin parts?"
      ]},
      "In ibisPaint X, you can do the same with a very small canvas (for example 32 × 32 pixels) and a pen 1 pixel wide. Zoom in to draw. What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What to notice in Your turn 1.**",
      {list:["Vertical and horizontal lines are easy. Diagonals become stairs, and curves become stepped corners.","Thin parts are hard: a stroke can’t be thinner than one square. That is why early screen fonts were plain and even.","Letters such as O, S and R take the most decisions. Susan Kare made thousands of such decisions."]},
      "Today’s screens have so many pixels that you rarely see the steps. But icons and small text on screens still need care at small sizes."
    ]},
    {h:"The web arrives", body:[
      "In 1989, Tim Berners-Lee, working at the research center CERN in Switzerland, proposed the World Wide Web. The first website went online in 1991. Early web pages were mostly text, with very little control over layout.",
      "Designers used tricks to make pages look designed, such as invisible tables and pictures of text. In 1996, the web’s standards group, W3C, published **[[css|CSS]]**, a language for describing how a web page should look, separate from its content.",
      "A web page could only use fonts already on the reader’s computer. In 1996 Microsoft released **Verdana** and **Georgia**, designed by Matthew Carter especially for the low-resolution screens of the time, with large, open letters. Around 2010, browsers widely supported **[[web-font|web fonts]]** that download with the page, and free font libraries appeared. Designers could finally choose typefaces for the web as freely as for print."
    ]},
    {h:"Phones, emoji and responsive design", body:[
      "In 1999, **Shigetaka Kurita** designed 176 emoji, each 12 by 12 pixels. They were for i-mode, a mobile service of the Japanese company NTT DOCOMO. Emoji spread to other phone companies in Japan. In 2010 they were added to Unicode, so they work on phones everywhere. A small pictogram system from Japan became part of how billions of people write.",
      "Smartphones with touch screens arrived in large numbers from 2007. Now one website had to work on a large desktop screen and a small phone. In 2010, the web designer Ethan Marcotte described **{{responsive-design|responsive web design}}**: layouts built on flexible grids that rearrange themselves to fit the screen. You saw this in lesson 4’s Your turn 2: the 12-column desktop grid that becomes one column on a phone.",
      {key:"The grid of the 1950s came back on screens, but now it has to bend."}
    ]},
    {h:"From fake leather to flat", body:[
      "Early smartphone apps often imitated real materials: a notes app that looked like yellow lined paper, a calendar with stitched leather, a bookshelf made of wood. This is called **[[skeuomorphism]]**: making something digital look like the physical object it replaces. It helped people understand new devices.",
      "As people got used to touch screens, these textures started to feel heavy. Around 2013, many systems moved to **[[flat-design|flat design]]**: solid colors, simple icons and clear type, with no fake textures. In 2014, Google’s Material Design added soft shadows back to flat shapes, to show which things are on top of others.",
      {fig:'<svg viewBox="0 0 340 168"><rect class="d-softf" x="14" y="40" width="92" height="50" rx="10"/><rect class="d-gold" x="10" y="34" width="92" height="50" rx="10" stroke-width="2"/><rect class="d-panel" x="16" y="38" width="80" height="6" rx="3" stroke-width="0" opacity="0.7"/><rect class="d-gold" x="16" y="42" width="80" height="36" rx="6" stroke-width="1.5" stroke-dasharray="3 3"/><text x="56" y="66" text-anchor="middle" font-weight="bold">Save</text><rect class="d-lup" x="124" y="34" width="92" height="50" rx="6" stroke-width="0"/><text x="170" y="64" text-anchor="middle" font-weight="bold">Save</text><rect class="d-softf" x="242" y="40" width="92" height="50" rx="6" opacity="0.5"/><rect class="d-lup" x="238" y="34" width="92" height="50" rx="6" stroke-width="0"/><text x="284" y="64" text-anchor="middle" font-weight="bold">Save</text><text x="56" y="114" text-anchor="middle" font-weight="bold">Skeuomorphic</text><text class="s" x="56" y="132" text-anchor="middle">shine, stitching,</text><text class="s" x="56" y="147" text-anchor="middle">a heavy shadow</text><text x="170" y="114" text-anchor="middle" font-weight="bold">Flat</text><text class="s" x="170" y="132" text-anchor="middle">solid color,</text><text class="s" x="170" y="147" text-anchor="middle">no texture</text><text x="284" y="114" text-anchor="middle" font-weight="bold">Flat with depth</text><text class="s" x="284" y="132" text-anchor="middle">a soft shadow</text><text class="s" x="284" y="147" text-anchor="middle">shows layers</text></svg>', alt:"Three Save buttons. Skeuomorphic: a golden button with a shiny strip at the top, dashed stitching and a heavy shadow. Flat: a plain button of one solid color. Flat with depth: a plain button with a soft shadow beneath it.", cap:"Three interface styles, drawn for this lesson."},
      "Flat design has its own risks: if buttons look like plain text, people may not know what they can tap. Unit 12 looks at this."
    ]},
    {h:"Visit an old website", body:[
      {h:"Your turn 2"},
      "The Internet Archive’s **Wayback Machine** (web.archive.org) keeps old copies of many websites. It is free and needs no account.",
      {ol:[
        "Choose a large public website, such as a national newspaper, a museum or a public library.",
        "In the Wayback Machine, type its address and open a copy from around 2000. Then open the website as it is today.",
        "In your notes, use the three steps of critique on both. Describe the type, layout width, images and menus. Analyze what you notice first. Judge which works better for its readers, and why.",
        "Note one thing the old version did better."
      ]},
      "What many people find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What many people find in Your turn 2.**",
      {list:[
        "**Around 2000:** a narrow fixed-width page, small text in a few “web-safe” fonts such as Verdana or Georgia, many links, small images, sometimes text as pictures. On a phone today it is tiny.",
        "**Today:** larger type, more space, big photos, a menu that collapses on phones, and a layout that changes with the screen.",
        "**Something the old version may have done better:** it loaded fast, showed many links at once, and had less advertising and fewer pop-ups."
      ]},
      "Notice that “better” depends on the job. A page full of links can be good for people who know what they want."
    ]},
    {h:"Flat, but easy to tap", body:[
      "The screen in this task is already flat: solid colors, no textures. But it shows flat design’s risk from earlier in this lesson. Everything is gray, so nothing says “tap me”, and some text is faint. Keep it flat and make the main action clear.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l8-s1", start:"app-screen", textLabel:"Your brief", t:"Your turn 3: flat, but easy to tap",
       prompt:"Redesign the booking screen. Keep it flat (solid colors, one sans-serif family, no fake textures), and make one clear main button that looks tappable. Check the text contrast.",
       text:"**Flat, but easy to tap.**\n\nThe lab opens a phone screen for booking a table at a noodle bar. It is already flat: solid grays, no textures. But everything is gray, so it is hard to tell what to tap, and some text is faint.\n\n**Your task:** keep it flat, and make it clear.\nUse solid colors only, with no patterns behind text.\nUse one sans-serif family, with contrast of size and weight.\nGive the screen one main color, and use it to make **Reserve** the one main button: a solid shape in that color, with bold text that stands out.\nMake **Cancel** clearly less important, but still readable.\nSelect each text block: the lab shows its contrast with what is behind it. Every text needs at least 4.5:1.",
       rubric:["Only solid colors, with no textures or patterns behind text","One sans-serif family throughout","Reserve is the only shape in the main color at the bottom, so it clearly looks like the main button","Cancel is less important but still readable","Every text color reaches at least 4.5:1 contrast"]},
      "Look at it on your phone at full size. Would you know at once what to tap? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Top bar: solid dark teal, “Book a table” in white, 22 px, semibold.\nRestaurant name: dark gray on white, 20 px; details below in dark gray #555555 instead of #777777 (about 7.5:1 on white).\nBooking details: three rows (date, time, people), each with a light gray line between.\nReserve: a solid teal box (#00796B) across the width, 52 px tall, rounded corners, “Reserve” in white, 18 px bold (about 5.3:1).\nCancel: plain teal text under the button, 16 px, centered.", label:"Model answer to Your turn 3"},
      "The main action is the only solid shape at the bottom, so the eye finds it at once. Flat doesn’t mean everything looks the same; size, color and position still show what matters."
    ]},
    {h:"See the real works", body:[
      {list:[
        "[Susan Kare, Apple Macintosh icon sketchbook (MoMA)](https://www.moma.org/collection/works/188382)",
        "[Shigetaka Kurita, *Emoji* (MoMA)](https://www.moma.org/collection/works/196070)",
        "[The Wayback Machine (Internet Archive)](https://web.archive.org/)"
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking computers made design easy","They made trying ideas fast; judgment is still needed"],["Using a bitmap image of text on a website","Use real text with a web font, so it scales and can be read aloud"],["Thinking the digital story is only about the US","Chinese typesetting, Unicode and emoji came from many places"],["Making flat buttons that look like plain text","Give the main action a clear shape and color"],["Copying an old style without its reason","Skeuomorphism helped beginners; ask what your users need"]]}
    ]},
    {h:"Key words", body:[
      {terms:["bitmap-font","desktop-publishing","unicode","skeuomorphism","flat-design"]},
      "Related: the Making with Code track explains HTML and CSS, and how web pages are built. See the Codex entries {{css-rules}} and {{css-typography}}."
    ]}
   ],
   try:[
    {id:"d1u2-l8-x1", after:0, type:"mcq", q:"What was paste-up?", options:[
      {t:"Gluing strips of type and images onto a board, to be photographed", ok:true, why:"Designers assembled pages by hand until the 1980s."},
      {t:"Copying and pasting text in a word processor", why:"The name came later; paste-up was done with knives and glue."},
      {t:"Gluing finished posters onto walls, fences and columns in the street at night", why:"That is fly-posting, not page layout."},
      {t:"A computer program from the 1980s", why:"It was a manual method used before such programs."}
    ]},
    {id:"d1u2-l8-x2", after:7, type:"order", q:"Put these events in order, from earliest to latest.", items:[
      {t:"The Apple Macintosh is released, with Susan Kare’s icons", why:"This happened in 1984."},
      {t:"PageMaker, PostScript and the LaserWriter start desktop publishing", why:"This happened in 1985."},
      {t:"The first website goes online", why:"This happened in 1991."},
      {t:"The W3C publishes CSS", why:"This happened in 1996."},
      {t:"Shigetaka Kurita designs 176 emoji for i-mode", why:"This happened in 1999."},
      {t:"Ethan Marcotte describes responsive web design", why:"This happened in 2010."}
    ]},
    {id:"d1u2-l8-x3", after:1, type:"mcq", q:"Why do outline letters stay sharp when you make them very large, but bitmap letters don’t?", options:[
      {t:"Outline letters are described by points and curves that can be redrawn at any size", ok:true, why:"The computer recalculates the shape for each size."},
      {t:"Outline letters are always printed in black ink, which looks sharper than colored ink", why:"Color has nothing to do with it."},
      {t:"Bitmap letters are older, so the files are damaged", why:"Age doesn’t damage them. Enlarging the squares shows the steps."},
      {t:"Bitmap letters use more colors", why:"Early bitmaps were often black and white only."}
    ]},
    {id:"d1u2-l8-x4", after:3, type:"mcq", q:"What problem did Wang Xuan’s Chinese typesetting system have to solve?", options:[
      {t:"Chinese has thousands of characters, and early computers had very little memory", ok:true, why:"Describing characters in compressed form, by strokes and outlines, made it possible."},
      {t:"Chinese has no punctuation, so lines could not be broken", why:"Chinese uses punctuation. The problem was the number of characters."},
      {t:"Chinese is written from right to left", why:"Modern Chinese is usually written left to right, or top to bottom."},
      {t:"Chinese newspapers didn’t want to use computers or any other new printing technology", why:"They moved to computer typesetting in the 1980s and 1990s."}
    ]},
    {id:"d1u2-l8-x5", after:6, type:"mcq", q:"In the late 1990s, why did so many websites use Verdana or Georgia?", options:[
      {t:"Pages could only use fonts installed on the reader’s computer", ok:true, why:"Web fonts that download with the page became common only around 2010."},
      {t:"They were the only fonts that existed in the 1990s", why:"Thousands of fonts existed; the problem was which ones readers had."},
      {t:"CSS didn’t allow designers to name any other fonts in their style sheets", why:"CSS could name any font; the reader’s computer had to have it."},
      {t:"They were required by law for public websites", why:"No such law existed."}
    ]},
    {id:"d1u2-l8-x6", after:8, type:"sort", q:"Sort each feature by interface style.", buckets:["Skeuomorphic","Flat"], items:[
      {t:"A notes app that looks like yellow lined paper", b:0, why:"It imitates a physical object."},
      {t:"Solid-colored buttons with simple icons", b:1, why:"It uses solid colors with no fake textures."},
      {t:"A calendar with stitched leather edges", b:0, why:"It imitates leather."},
      {t:"Clear type on plain backgrounds, with no shine", b:1, why:"This is typical of flat design from around 2013."},
      {t:"A bookshelf made to look like real wood", b:0, why:"It imitates wood."}
    ]},
    {id:"d1u2-l8-x7", after:7, type:"mcq", q:"What does responsive web design mean?", options:[
      {t:"A website that answers questions quickly", why:"It is about layout, not answering questions."},
      {t:"Flexible layouts that rearrange to fit each screen", ok:true, why:"The same page works on a phone and a large screen."},
      {t:"A separate website made only for phones", why:"Responsive design uses one site that adapts."},
      {t:"A design that changes color or moves slightly when you touch or click it", why:"That is an interaction effect, not responsive layout."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Icons around you", how:["Look at five icons on your phone’s home screen.","For each, write: is it flat, skeuomorphic or in between? Is it clear at its small size?"]},
     {t:"One site, two screens", how:["Open one website on a phone and on a larger screen, if you have one, or turn your phone sideways.","Write what moves, what disappears and what changes size."]},
     {t:"Reflect", how:["Which change in this lesson affects your own daily life most: desktop publishing, the web, emoji or responsive design?"]}
   ], proof:"A pixel letter and a smooth letter, a critique of an old and a new website, and a flat booking screen saved in the Design Lab."},
   sources:[
     {t:"MoMA: Shigetaka Kurita, Emoji", url:"https://www.moma.org/collection/works/196070"},
     {t:"MoMA: Susan Kare, Apple Macintosh OS icon sketchbook", url:"https://www.moma.org/collection/works/188382"},
     {t:"Computer History Museum: Paul Brainerd oral history (Aldus and desktop publishing)", url:"https://www.computerhistory.org/collections/catalog/102657986"},
     {t:"Peking University: Wang Xuan", url:"https://english.pku.edu.cn/news_events/news/people/8889.html"},
     {t:"Zeldman.com: Responsive Web Design (May 25, 2010)", url:"https://zeldman.com/2010/05/25/responsive-web-design"}
   ]
  },
  /* ===================== LESSON 9 · Today: screens, systems and inclusion ===================== */
  {id:"d1u2-l9", title:"Today: screens, systems and inclusion", minutes:70,
   hook:{q:"In 2015, the Unicode Standard added five new “modifier” characters for emoji. What do they do?", options:["Make emoji move","Change the skin tone of emoji that show people","Make emoji bigger","Translate emoji into words"], answer:1,
     reveal:"**They change the skin tone of emoji that show people.** Before Unicode 8.0, most people-emoji were shown with one default skin color. The change was a small technical step with a large effect: more people could see themselves in the pictures they type every day. Today’s design is about systems, screens and including everyone. This lesson looks at all three."},
   goals:[
     "Explain what a design system is and where the idea came from",
     "Describe how Unicode, open font families and variable fonts help design for many languages",
     "Explain why accessibility and inclusion are part of good design today",
     "Make a simple style sheet: colors, type sizes and one component"
   ],
   learn:[
    {h:"Design now", body:[
      {lead:"Most designs today are seen on screens: phones, computers, televisions, ticket machines. Many of them are tools: people use them to buy a ticket, book a table or send a message."},
      "Three changes shape design today, and each one grows from the history in this unit:",
      {list:[
        "**Systems, not single pages.** A designer often makes the rules and parts for hundreds of screens, not one poster. This grows from the grids and identity manuals of Swiss Style.",
        "**Every language.** Products are used around the world, in many scripts. This grows from Unicode and the long story of writing systems.",
        "**Everyone.** Good design includes people with disabilities, older people and people of all backgrounds. In many countries the law requires some of this."
      ]}
    ]},
    {h:"Design systems", body:[
      "A **[[design-system|design system]]** is a shared set of rules and ready-made parts that many people use to build consistent products. It usually has three layers:",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="10" y="10" width="320" height="64" rx="6" stroke-width="2"/><text x="20" y="30" font-weight="bold">1 Basic choices</text><rect class="d-lup" x="20" y="40" width="24" height="24" stroke-width="0"/><rect class="d-rose" x="50" y="40" width="24" height="24" stroke-width="0"/><rect class="d-gold" x="80" y="40" width="24" height="24" stroke-width="0"/><text x="120" y="60" font-weight="bold">Aa</text><text x="148" y="60">Aa</text><text class="s" x="172" y="60">Aa</text><text class="s" x="200" y="46">colors, type sizes,</text><text class="s" x="200" y="61">spacing, icon style</text><path class="d-ink" d="M170 74 V92" stroke-width="2"/><rect class="d-panel" x="10" y="92" width="320" height="64" rx="6" stroke-width="2"/><text x="20" y="112" font-weight="bold">2 Components</text><rect class="d-lup" x="20" y="122" width="70" height="26" rx="6" stroke-width="0"/><text x="55" y="140" text-anchor="middle" class="s">Button</text><rect class="d-panel" x="100" y="120" width="88" height="30" rx="4" stroke-width="1.5"/><text class="s" x="108" y="140">Text field</text><text class="s" x="200" y="128">buttons, fields,</text><text class="s" x="200" y="143">cards, menus</text><path class="d-ink" d="M170 156 V174" stroke-width="2"/><rect class="d-panel" x="10" y="174" width="320" height="64" rx="6" stroke-width="2"/><text x="20" y="194" font-weight="bold">3 Screens</text><rect class="d-panel" x="20" y="200" width="28" height="34" rx="3" stroke-width="1.5"/><rect class="d-panel" x="54" y="200" width="28" height="34" rx="3" stroke-width="1.5"/><rect class="d-panel" x="88" y="200" width="28" height="34" rx="3" stroke-width="1.5"/><rect class="d-lup" x="24" y="224" width="20" height="6" rx="2" stroke-width="0"/><rect class="d-lup" x="58" y="224" width="20" height="6" rx="2" stroke-width="0"/><rect class="d-lup" x="92" y="224" width="20" height="6" rx="2" stroke-width="0"/><text class="s" x="200" y="210">many screens built</text><text class="s" x="200" y="225">from the same parts</text></svg>', alt:"Three stacked boxes joined by arrows. The first, basic choices, shows three color swatches and the letters Aa at three sizes. The second, components, shows a button and a text field. The third, screens, shows three small phone screens, each with the same colored button.", cap:"How a design system builds many screens from a few shared choices."},
      "Well-known examples include Google’s **Material Design** (2014) and the UK government’s **GOV.UK Design System**, which is free to read online. The idea is older than screens. In 1975, the designers Richard Danne and Bruce Blackburn wrote a **graphics standards manual** for NASA. It set the logo, colors, type and layouts for everything from letters to rockets. From the 1960s, designers made many such manuals for companies, airlines and transit systems.",
      "A design system saves time, keeps a product consistent, and lets accessibility be built in once, in the shared parts, instead of fixed again on every screen. Unit 12 goes into design systems in depth."
    ]},
    {h:"Find the system in an app", body:[
      {h:"Your turn 1"},
      "Every big app has a design system, even if you can’t see the documents. Find its traces.",
      {ol:[
        "Choose an app you use every day. Take screenshots of three different screens (avoid any screen with personal messages, names or money details).",
        "In your notes, list what repeats across the three screens: the colors, the button shapes, the icon style, the type sizes for headings and text, the spacing.",
        "Find one thing that breaks the pattern. Is it a mistake, or a special case on purpose?"
      ]},
      "What many people find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What many people find in Your turn 1.**",
      {list:[
        "**Colors:** usually one main brand color for buttons and links, a few grays for text and lines, and a red for errors.",
        "**Buttons:** the same shape and corner rounding everywhere. The main action is filled; less important actions are outlined or plain text.",
        "**Icons:** the same line thickness and style on every screen.",
        "**Type:** three or four sizes, used the same way for headings, text and small labels.",
        "**Breaks:** often a promotion or a warning, made different on purpose so that it stands out."
      ]},
      "That consistency is the design system at work. You will make a tiny one in Your turn 3."
    ]},
    {h:"Type for every language", body:[
      "In lesson 8 you met **Unicode**, which gives every character a number. But a computer also needs a **font** that can draw the character. When it has none, it shows an empty box, which designers call **tofu**.",
      "In 2016, Google announced **Noto**, a free font family (the name comes from “no more tofu”). It covered more than 800 languages and over 110,000 characters at the time, made with Monotype, Adobe and many volunteer reviewers. The Design Lab’s Japanese, Arabic and Devanagari typefaces come from this family.",
      "Also in 2016, Adobe, Apple, Google and Microsoft announced **[[variable-font|variable fonts]]**. A variable font is one file that contains a whole range of weights or widths. A designer can choose any point between thin and heavy. Several typefaces in the Design Lab, such as Inter and Jost, are variable: that is why their weight slider moves smoothly.",
      {tip:"Designing for many languages is its own skill: different scripts need different sizes, line spacing and alignment to look balanced. Unit 6 covers it in detail."}
    ]},
    {h:"Four scripts, one welcome", body:[
      {h:"Your turn 2"},
      "Use the Type Studio to see how four writing systems behave.",
      {lab:"design", tool:"type", task:"d1u2-l9-s1", textLabel:"Your brief", t:"Your turn 2: four scripts, one welcome",
       prompt:"In the Type tester, switch between English, Japanese, Arabic and Hindi. For each, find a size and line height that read comfortably and look about as large as the English text. Write your settings in your notes.",
       text:"**Four scripts, one welcome.**\n\nA community center wants welcome signs in English, Japanese, Arabic and Hindi. Before designing the signs, find settings that make the four scripts look balanced.\n\n**Steps:**\nFirst, open the Type tester. Choose **English** and a sans serif such as Open Sans. Set a comfortable size and line height. Note them.\nThen switch to **日本語**, **العربية** and **हिन्दी** in turn. The studio chooses a suitable Noto font for each.\nFor each script, change the size until it **looks** about as large as the English. A screenshot of the English text helps you compare. Then change the line height until marks above and below the letters don’t touch the next line.\nThe studio keeps your last settings when you switch scripts. After Arabic, set the alignment back to left for the others.\nFinally, note whether each script runs left to right or right to left, and which alignment suits it.\n\nWrite your four sets of settings in your notes.",
       rubric:["I tried all four writing systems","I noted a size and line height for each one","No script shows empty boxes (tofu)","I raised the line height where marks came close to the next line","I noted that Arabic runs right to left and suits right alignment"]},
      "What many people find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What many people find in Your turn 2.** Your numbers will differ with the fonts you chose.",
      {list:[
        "**Japanese** characters fill a full square each, so they often look larger than Latin text at the same size. Many people set them a little smaller, with a little more line height.",
        "**Arabic** has tall letters and dots above and below, so it needs **more line height** than English. It runs right to left, so right alignment suits it.",
        "**Devanagari** hangs from its headline and has marks above and below, so it also needs more line height. It often looks smaller than English at the same size, so many people set it slightly larger.",
        "The same number in the size box does **not** mean the same visual size across scripts. Trust your eyes."
      ]}
    ]},
    {h:"Inclusion is part of design", body:[
      "The history in this unit shows design moving from a few rich cities to everyone. Today, good design includes all the people who will use it:",
      {list:[
        "**Accessibility.** The W3C’s Web Content Accessibility Guidelines, **[[wcag|WCAG]] 2.2**, published in October 2023, set testable rules, such as the 4.5:1 [[contrast-ratio|contrast ratio]] for normal text. Many countries require them for public websites. You met contrast in Unit 1.",
        "**[[inclusive-design|Inclusive design]].** Designing from the start for the full range of people, including people with disabilities, and testing with them.",
        "**Representation.** Emoji skin-tone modifiers (Unicode 8.0, 2015) and photos of people of many ages, sizes and backgrounds help more people feel a design is for them."
      ]},
      "Design history itself is being widened. Older books often told the story mainly through men from Europe and North America. Researchers and online projects, such as the People’s Graphic Design Archive, now collect more of the story. They gather work by women, by designers from many countries, and by people whose work was never in museums. Lessons 5 and 6 were part of that wider story."
    ]},
    {h:"New tools, new questions", body:[
      "Since 2022, tools that generate images from a text description have become widely available. They are useful for quick mood boards and rough ideas. They also raise questions designers must answer: Where did the training images come from? Are the people shown realistic or stereotyped? Must you tell your client or audience that an image is generated? Unit 8 looks at this in detail.",
      "Designers also think more about **sustainability**. They print fewer copies and choose papers and inks with care. They make web pages that load fast and use less data.",
      {key:"Every new tool in this unit, from the press to the computer, brought new possibilities and new responsibilities. Generative tools are the same."}
    ]},
    {h:"A tiny design system", body:[
      "Now make a one-page style sheet: the start of a design system for a small organization.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l9-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a tiny design system",
       prompt:"Make a one-page style sheet for an invented community radio station. Show three colors with their codes, three type sizes with examples, and one button. Check that every text color passes 4.5:1 on its background.",
       text:"**A tiny design system.**\n\nHarbor Community Radio is a volunteer radio station. Volunteers make its posters, social posts and website, and everything looks different. Make one page that shows them the basic rules.\n\n**Show on the page:**\n1. **Colors:** three boxes (a main color, a dark text color, a light background color), each labeled with its HEX code. A light color box doesn’t show on a light page, so give the page a white background or put the light box on a slightly larger dark box (make the dark box first).\n2. **Type:** one sans-serif family at three sizes, each with an example line: “Heading”, “Subheading”, “Body text for longer reading”. Label each size.\n3. **One component:** a button that says “Listen live”, using the main color.\n\n**Check:** select each text block. The lab shows its contrast with what is behind it. Every text color needs at least 4.5:1.",
       rubric:["Three colors are shown, each labeled with its HEX code","One sans-serif family is shown at three labeled sizes","There is one “Listen live” button in the main color","Every text color reaches at least 4.5:1 contrast","The page itself is laid out neatly on a grid"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Title, top left: “Harbor Community Radio · Style sheet”.\nColors: three boxes in a row. Main: #0B5E7A (deep blue). Text: #1E1E1E. Background: #F7F4EE.\nType (Inter): Heading 40 pt bold; Subheading 24 pt semibold; Body 14 pt regular, each with its example line.\nButton: a deep blue box with rounded corners and “Listen live” in white, 18 pt bold. White on #0B5E7A is about 7.3:1.\nLayout: everything lined up on the left edge of the grid, with equal space between the three sections.", label:"Model answer to Your turn 3"},
      "With this one page, any volunteer can make a poster or post that looks like it belongs to the same station."
    ]},
    {h:"Your place in the story", body:[
      "Look back at this unit: the tool always shaped the look, from the reed in clay to the pixel. And each time, designers asked the same questions: what is the job, who is it for, and how can it reach them?",
      "You are now part of this story. The fonts, grids, colors and symbols you choose come from somewhere. Knowing where helps you choose with care, borrow honestly, and include more people. In the last lesson, you put this knowledge to work in a period-style poster study."
    ]},
    {h:"See the real works", body:[
      {list:[
        "[GOV.UK Design System](https://design-system.service.gov.uk/)",
        "[An open source font system for everyone: Noto (Google Developers Blog, 2016)](https://developers.googleblog.com/2016/10/an-open-source-font-system-for-everyone.html)",
        "[Announcing the Unicode Standard, Version 8.0 (Unicode blog)](https://blog.unicode.org/2015/06/announcing-unicode-standard-version-80.html)",
        "[Web Content Accessibility Guidelines (WCAG) 2.2 (W3C)](https://www.w3.org/TR/WCAG22/)"
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Designing one screen at a time with new choices each time","Decide the shared parts first, then reuse them"],["Treating accessibility as a final check","Build it into the shared parts from the start"],["Setting every script at the same number size","Adjust size and line height by eye for each script"],["Showing only one kind of person in photos","Show the real range of your audience"],["Using generated images without thinking about their source","Ask where they came from and whether to disclose them"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-system","variable-font","unicode","wcag","inclusive-design"]},
      "These ideas return in Unit 6 (type for many scripts) and Unit 12 (design for screens)."
    ]}
   ],
   try:[
    {id:"d1u2-l9-x1", after:1, type:"mcq", q:"What is a design system?", options:[
      {t:"A computer that makes designs automatically, without any designers", why:"A design system is a set of shared rules and parts used by people."},
      {t:"Shared rules and ready-made parts for consistent products", ok:true, why:"It includes colors, type, spacing and components, with guidance."},
      {t:"A single poster design", why:"A system covers many designs."},
      {t:"A printing press", why:"It is a set of rules and parts, not a machine."}
    ]},
    {id:"d1u2-l9-x2", after:1, type:"order", q:"Put the layers of a design system in order, from the most basic to the most complete.", items:[
      {t:"Basic choices: colors, type sizes, spacing", why:"Everything else is built from these."},
      {t:"Components: buttons, fields, cards", why:"Components are built from the basic choices."},
      {t:"Screens: complete pages of an app or website", why:"Screens are built from the components."}
    ]},
    {id:"d1u2-l9-x3", after:4, type:"mcq", q:"A web page shows empty boxes instead of some Arabic words. What is the most likely cause?", options:[
      {t:"The text was typed incorrectly", why:"The characters may be correct; the font can’t draw them."},
      {t:"The font in use has no Arabic characters, so the computer shows “tofu”", ok:true, why:"A font that covers Arabic, such as one from the Noto family, fixes it."},
      {t:"Arabic can’t be shown on computers", why:"Unicode and many fonts support Arabic."},
      {t:"The screen is too small for Arabic letters, which need a lot of space to be drawn", why:"Size doesn’t cause empty boxes."}
    ]},
    {id:"d1u2-l9-x4", after:4, type:"mcq", q:"What does a variable font let a designer do?", options:[
      {t:"Choose any weight or width within a range, from one font file", ok:true, why:"The weight slider moves smoothly instead of jumping between a few files."},
      {t:"Change the language of the text automatically, for readers in other countries", why:"A font draws characters; it doesn’t translate."},
      {t:"Show different letters each time the page loads", why:"That isn’t what “variable” means here."},
      {t:"Use the font without a license", why:"Licenses still apply."}
    ]},
    {id:"d1u2-l9-x5", after:6, type:"mcq", q:"You set English, Arabic and Hindi text all at 20 points. The Arabic dots touch the line below. What should you change?", options:[
      {t:"Nothing: the same size means the same look", why:"Scripts look different at the same number size."},
      {t:"Increase the line height for the Arabic text", ok:true, why:"Arabic’s tall letters and dots need more space between lines."},
      {t:"Switch the Arabic to a Latin font", why:"A Latin font can’t draw Arabic letters."},
      {t:"Make all three texts much smaller so that the lines fit together more closely", why:"Smaller text doesn’t solve crowded lines."}
    ]},
    {id:"d1u2-l9-x6", after:7, type:"sort", q:"Is each choice part of inclusive design, or does it shut people out?", buckets:["Includes people","Shuts people out"], items:[
      {t:"Text that reaches 4.5:1 contrast", b:0, why:"More people can read it, including people with low vision."},
      {t:"Information shown only by color", b:1, why:"People with color vision deficiency may miss it."},
      {t:"Photos that show people of many ages and backgrounds", b:0, why:"More people see the design is for them."},
      {t:"A form tested with a screen-reader user before launch", b:0, why:"Testing with disabled people finds real problems."},
      {t:"Tiny light-gray text on a white background", b:1, why:"Low contrast fails many readers."}
    ]},
    {id:"d1u2-l9-x7", after:8, type:"mcq", q:"A client asks you to use an image generator for a poster showing “typical local families”. What is the most important thing to check?", options:[
      {t:"That the image is as large as possible", why:"Size isn’t the main concern here."},
      {t:"Whether the people look stereotyped, and whether to disclose it", ok:true, why:"Generated images can repeat stereotypes, and audiences may need to know."},
      {t:"That it was made with the newest and most expensive version of the software", why:"Version doesn’t decide whether the image is fair or honest."},
      {t:"Nothing: generated images are always neutral", why:"They can repeat the biases of their training images."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Your own style sheet", how:["Choose a club, a small business or a group you belong to.","Write down its colors, fonts and one button or sign style, as if for a volunteer. If it has none, suggest them."]},
     {t:"Check one public website", how:["Pick a public website you use, such as a library or transport site.","Check one text color with the Design Lab’s contrast checker. Does it reach 4.5:1?"]},
     {t:"Reflect", how:["Who might be left out by a design you use every day? What small change would include them?"]}
   ], proof:"Notes on an app’s design system, your settings for four scripts, and a style sheet saved in the Design Lab."},
   sources:[
     {t:"Google Developers Blog: An open source font system for everyone (October 2016)", url:"https://developers.googleblog.com/2016/10/an-open-source-font-system-for-everyone.html"},
     {t:"Unicode blog: Announcing the Unicode Standard, Version 8.0 (June 17, 2015)", url:"https://blog.unicode.org/2015/06/announcing-unicode-standard-version-80.html"},
     {t:"W3C: Web Content Accessibility Guidelines (WCAG) 2.2", url:"https://www.w3.org/TR/WCAG22/"},
     {t:"GOV.UK Design System", url:"https://design-system.service.gov.uk/"}
   ]
  },
  /* ===================== LESSON 10 · Practice: a period-style poster study ===================== */
  {id:"d1u2-l10", title:"Practice: a period-style poster study", minutes:90,
   hook:{q:"You make a poster “in the style of” Swiss Style for your own event. Which way of working is fair?", options:["Trace a famous Swiss poster and change the words","Use the style’s general features, such as a grid and flush-left sans serif, with your own content and shapes, and say what inspired you","Copy a famous poster exactly and sign your own name","Use the famous designer’s name in your title so people think it is theirs"], answer:1,
     reveal:"**Use the general features with your own content, and say what inspired you.** A style is a set of shared habits that anyone may learn and use. A particular poster is someone’s work. In this lesson you study one movement closely, make a poster in its style, and then remake your starting poster from lesson 1 and compare."},
   goals:[
     "Research one movement and write a style card: period, place, problem, tools and features",
     "Make a period-style poster study with your own content, and credit the inspiration",
     "Remake the talk poster from lesson 1 and compare the two versions with critique",
     "Explain the difference between learning from a style and copying a work"
   ],
   learn:[
    {h:"The unit as a toolbox", body:[
      {lead:"Each movement in this unit solved a problem with the tools of its time. Each one also left you a few habits you can use today."},
      {table:[["Movement","Main features","Good for"],["1890s poster","One lively image, few large words, bright color","Events seen from across a street"],["Arts and Crafts","Patterns from nature, care, image and text as one","Labels, invitations, book covers"],["Art Nouveau","Long curves, flat color, lettering made for the picture","Mood: cafés, theater, festivals"],["Bauhaus","Basic shapes, lowercase sans, asymmetry, few colors","Modern, bold, simple messages"]]}
    ]},
    {h:"More from the toolbox", body:[
      {table:[["Movement","Main features","Good for"],["Swiss Style","Grid, flush-left sans, white space, objective images","Clear information, many languages"],["Polish School","One metaphor image, hand lettering","Films, plays, ideas that make people think"],["Psychedelia and punk","Rule-breaking titles, collage, vibrating color","Music and youth events"],["Flat and systems","Solid color, clear type, shared parts","Screens and apps"]]},
      "You will choose one of these, or another tradition from lessons 5 and 6, for your study."
    ]},
    {h:"A style study is not a copy", body:[
      "A **[[style-study|style study]]** is an exercise in which you make new work using the general features of a movement: its kind of shapes, type, color and layout. You use your own content and your own shapes.",
      "Copying is different. Tracing or closely imitating a particular poster, logo or artwork copies someone’s **work**, which is usually protected by [[copyright]]. A close imitation that looks like the real thing can also mislead people about who made it.",
      {list:[
        "**Fine to borrow:** general features. Examples: a grid with flush-left sans serif, a red, yellow and blue palette, one metaphor image, ransom-note lettering, or a big circle behind a title.",
        "**Not fine to copy:** particular works and marks. Examples: one poster’s exact layout and image, a famous logo, a designer’s name or signature, a family crest, a sacred symbol."
      ]},
      "A **[[pastiche]]** is a work that imitates a style openly, often as a tribute. That is fine when it is honest. Add a credit line such as “A study in the style of the Polish School of Posters”. For styles from living traditions, remember the checklist from lesson 6.",
      {tip:"Unit 1 lesson 9 explains copyright, licenses and credit in more detail. See the Codex entry {{reuse-in-design}}."}
    ]},
    {h:"Step 1: a style card", body:[
      {h:"Your turn 1"},
      "Choose one movement or tradition from this unit. Open at least two of the museum or library links from its lesson and look at real works. Then write a **style card** in your notes, with one line for each:",
      {ol:["**Period and place**","**The problem** it was solving, and for whom","**Tools and printing**","**Five visual features:** type, color, shapes, layout, images","**One thing to avoid** if you want to keep the style clear","**Sources:** the pages you looked at"]},
      "A model style card is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model style card for Your turn 1: Swiss Style.**",
      {ex:"Period and place: 1950s–1960s, Basel and Zurich, Switzerland; then worldwide.\nProblem: clear, calm information for readers in several languages.\nTools: offset printing, photographs, new sans serifs such as Helvetica and Univers, grids drawn by hand.\nFeatures: a visible order from a grid. One sans-serif family, flush left, ragged right. Contrast of size and weight instead of decoration. Large areas of white space. Photographs or abstract geometric shapes in a rhythm.\nAvoid: centered layouts, decorative fonts, borders.\nSources: MoMA, Müller-Brockmann, der Film; BCcampus section 1.6.", label:"Model style card"},
      "Notice that the features are specific enough that someone else could check them on your poster."
    ]},
    {h:"Step 2: the study poster", body:[
      "Before the lab, sketch four small thumbnails of your study on paper, each changing one big thing. Star the one that shows the style most clearly. Then build it.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u2-l10-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: a period-style poster study",
       prompt:"Make a poster for an invented print museum’s open day in the style of one movement from this unit. Use at least three features from your style card, your own content and shapes, and add a credit line naming the style.",
       text:"**A period-style poster study.**\n\nThe City Print Museum opens its workshop to visitors.\n\n**Must include:** City Print Museum · Open Workshop Day · See a working printing press and print your own card · Saturday, June 6 · 11 a.m.–4 p.m. · 2 Foundry Lane · Free.\n\n**Style:** choose one movement or tradition from this unit and use your style card. Use at least three of its features in type, color, shapes or layout.\n\n**Credit line:** add a small line, such as “A study in the style of the Bauhaus”.\n\n**Limits:** your own words and shapes only. Don’t trace or rebuild a real poster. The date, time and place must be easy to find.",
       rubric:["I used at least three features from my style card","Everything on the poster is my own content and shapes, not a copy of a real work","The credit line names the style","The date, time and place are easy to find","Someone who knows the style could name it"]},
      "Ask someone: “Which period does this look like?” If they can’t say, strengthen one feature. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Three short models for Your turn 2.** Yours will be different.",
      {ex:"Bauhaus: an off-white background. A large red circle at the top right runs off the edge. A thick black vertical bar runs down the left. “city print museum” is in bold lowercase Jost, flush left. A yellow square is beside “open workshop day”. The facts are in one block at the bottom left. Credit: “A study in the style of the Bauhaus”.\n\nArt Nouveau: a cream background. A large ochre circle is behind “City Print Museum” in Bodoni Moda. Two tall green pills stand on each side like stems, tilted a little toward each other, with a long arc over the top if the lab has an arc shape. The facts are in a plain sans serif in the bottom third. Credit: “A study in the style of Art Nouveau”.\n\nPunk: “PRINT” is made of five ransom-note letters in different fonts and boxes. “your own card!” is in Red Hat Mono below. The colors are black, white and pink. The facts are in a white box with black text. Credit: “A study in the style of punk graphics”.", label:"Models"},
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="6" y="8" width="102" height="144" stroke-width="2"/><rect class="d-inkf" x="14" y="16" width="10" height="128"/><circle class="d-rose" cx="92" cy="34" r="26" stroke-width="0"/><rect class="d-gold" x="32" y="74" width="22" height="22" stroke-width="0"/><path class="d-softf" d="M32 104 H96 V112 H32 Z M32 118 H80 V122 H32 Z M32 128 H74 V132 H32 Z"/><rect class="d-panel" x="119" y="8" width="102" height="144" rx="6" stroke-width="2"/><circle class="d-gold" cx="170" cy="56" r="34" stroke-width="0"/><rect class="d-sage" x="126" y="20" width="8" height="84" rx="4" stroke-width="0"/><rect class="d-sage" x="206" y="20" width="8" height="84" rx="4" stroke-width="0"/><path class="d-inkf" d="M140 52 H200 V60 H140 Z"/><path class="d-softf" d="M138 112 H202 V116 H138 Z M146 122 H194 V126 H146 Z M150 132 H190 V136 H150 Z"/><rect class="d-panel" x="232" y="8" width="102" height="144" stroke-width="2"/><rect class="d-inkf" x="240" y="20" width="16" height="22"/><rect class="d-rose" x="258" y="16" width="18" height="26" stroke-width="0"/><rect class="d-gold" x="278" y="22" width="14" height="18" stroke-width="0"/><rect class="d-panel" x="294" y="14" width="18" height="28" stroke-width="1.5"/><rect class="d-inkf" x="314" y="20" width="14" height="22"/><rect class="d-panel" x="240" y="100" width="86" height="44" stroke-width="1.5"/><path class="d-softf" d="M246 110 H318 V114 H246 Z M246 120 H306 V124 H246 Z M246 130 H312 V134 H246 Z"/><text x="57" y="172" text-anchor="middle" font-weight="bold">Bauhaus</text><text x="170" y="172" text-anchor="middle" font-weight="bold">Art Nouveau</text><text x="283" y="172" text-anchor="middle" font-weight="bold">Punk</text><text class="s" x="170" y="192" text-anchor="middle">same facts, three styles</text></svg>', alt:"Three small poster sketches with the same content. Bauhaus: a black bar on the left, a large circle at the top right, a small square and a block of lines. Art Nouveau: a large circle behind a title bar, framed by two tall green stems, with centered lines below. Punk: a row of mismatched letter boxes at the top and a plain box of text lines at the bottom.", cap:"Rough sketches of the three models. In each, the style is clear and the facts have a calm place."},
      "In each model, at least three features are easy to name, and the facts remain readable."
    ]},
    {h:"Step 3: the talk poster again", body:[
      "Now return to the task you did before this unit began. Use anything you learned: one movement’s style, a mix of habits, or your own approach. When you open it, the lab shows your starting version and the new one together, with a handle you can drag to compare them.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u2-l1-s0-after", start:"poster-blank", textLabel:"Your brief", t:"Final task: a poster for a talk",
       prompt:"Make the A4 poster for the free library talk again, using what you learned in this unit. Put every fact from the brief on it, and arrange them so people walking past notice it and find the date and place quickly. Spend about 20 minutes, then save.",
       text:"**Final task: a poster for a talk.**\n\nThis is the same task as in lesson 1.\n\n**Title:** “Signs of the City”\n**Subtitle:** “How street signs, maps and symbols help us find our way”\n**Speaker:** “Dr. Amara Okafor, wayfinding designer”\n**When:** “Thursday, March 12, 6:30–7:30 p.m.”\n**Where:** “Riverside Library, Room 2 (step-free entrance on Mill Street)”\n**Cost:** “Free. No registration needed.”\n\n**Ideas from this unit:** few words, large; one strong image; a grid; contrast of size and weight. Choose a style that fits the subject. Signs and maps suit Swiss Style and pictograms, but other choices can work. Select each fact to check its contrast: the lab shows it next to the text color.\n\nThe lab shows your starting version and this one together, so you can compare them.",
       rubric:["Every fact from the brief is on my poster","The title is the first thing people notice","The date, time and place are easy to find together","Someone could read the title from a few steps away","I saved my poster in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Style: Swiss, because the talk is about signs and wayfinding.\nGrid: 6 columns, shown while working.\nTop: three simple pictograms made from shapes, in one strong color, in a row across columns 1–6. They are an arrow, a circle with a dot for “you are here”, and a box for a map.\nMiddle: “Signs of the City” in bold Inter, very large, flush left across columns 1–5; the subtitle below in regular weight.\nBottom, columns 1–3: “Thursday, March 12 · 6:30–7:30 p.m.” in bold. Below it: “Riverside Library, Room 2 · step-free entrance on Mill Street” and “Free · no registration needed”. Bottom, columns 4–6: “Dr. Amara Okafor, wayfinding designer”.\nContrast: dark text on white, above 12:1.", label:"Model answer to Your turn 3"},
      "The style supports the subject: a talk about signs looks like a well-designed sign. Your poster can look very different and still be strong. Check it against the rubric."
    ]},
    {h:"Step 4: compare", body:[
      "Open the comparison in the Design Lab, or put the two posters side by side. In your notes, use the three steps of critique on **each** version:",
      {ol:["**Describe:** what is biggest? Where are the date and place? Which fonts, colors and shapes?","**Analyze:** what do people see first, second and third? What mood does each have?","**Judge:** which does the job better for people walking past? Why?"]},
      "Then answer two more questions: **which idea from this unit made the biggest difference?** And **which movement would you like to learn more about?**",
      {ex:"Start: the title was centered at the top in a medium size, and all the facts were in one long list in the same size. My tester remembered “something about signs”.\nFinal: I used a grid and made the title three times larger, flush left. The date and place are bold and grouped. I added three simple pictograms. My tester remembered the title, “Thursday” and “library”.\nBiggest difference: the grid and contrast of size, from Swiss Style.\nNext: I want to learn more about the Tokyo 1964 pictograms.", label:"Example comparison from a learner"}
    ]},
    {h:"Keep going", body:[
      "You now have words for many styles, and a habit of asking what problem a design solved, with which tools, for whom. You also know to borrow with credit and respect.",
      "Next, Unit 3 looks at the building blocks underneath every style in this unit: point, line, shape, space, balance, contrast, hierarchy and the Gestalt principles. You will see that the Bauhaus circle, the Swiss grid and the punk collage all use the same principles in different ways.",
      {tip:"Keep your style cards. They are a useful reference when a brief asks for “something retro”, “something clean” or “something bold”."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Tracing a famous poster for a “study”","Use general features with your own content"],["Using only one feature of a style","Use at least three, so the style is clear"],["Letting the style hide the facts","Keep the date, time and place easy to find"],["No credit line","Name the style that inspired you"],["Choosing a style only because you like it","Choose one that fits the subject and the audience"]]}
    ]},
    {h:"Key words", body:[
      {terms:["style-study","pastiche","design-movement","copyright"]},
      "Read more: *Graphic Design and Print Production Fundamentals* (BCcampus), [section 1.9 “Summary”](https://opentextbc.ca/graphicdesign/chapter/chapter-6/), ends with review questions about the movements in this unit."
    ]}
   ],
   try:[
    {id:"d1u2-l10-x1", after:1, type:"match", q:"Match each brief to the movement that would suit it best as a starting point.", pairs:[
      ["A clear, calm notice about new bus routes in three languages","Swiss Style","Grids and plain sans serifs suit information in several languages."],
      ["A poster for a play about a secret, that should make people think","Polish School","One metaphor image invites people to wonder."],
      ["A poster for a noisy punk gig in a basement","Punk","Rule-breaking titles suit the audience and the music."],
      ["A label for a hand-made jam from an old family recipe","Arts and Crafts","Patterns from nature and care in making fit the product."]
    ]},
    {id:"d1u2-l10-x2", after:2, type:"mcq", q:"Which of these is usually protected by copyright?", options:[
      {t:"The general look of Swiss Style: a grid and flush-left sans serif", why:"Styles and general methods are not protected."},
      {t:"A particular poster by a named designer", ok:true, why:"A particular work is protected; its general style is not."},
      {t:"The idea of using one image as a metaphor", why:"Ideas are free to use."},
      {t:"The colors red, yellow and blue", why:"Colors are free to use."}
    ]},
    {id:"d1u2-l10-x3", after:2, type:"sort", q:"Is each choice fine to borrow in a style study, or not fine to copy?", buckets:["Fine to borrow","Not fine to copy"], items:[
      {t:"A six-column grid with flush-left sans serif", b:0, why:"This is a general feature of Swiss Style."},
      {t:"Tracing a famous psychedelic concert poster", b:1, why:"That copies a particular work."},
      {t:"Ransom-note lettering in your own words", b:0, why:"This is a general punk method."},
      {t:"A real company’s logo as your poster’s main image", b:1, why:"Logos belong to their owners and may be trademarks."},
      {t:"A large circle behind a title, like a halo", b:0, why:"This is a general Art Nouveau feature."},
      {t:"A Northwest Coast family crest", b:1, why:"Crests belong to families and clans."}
    ]},
    {id:"d1u2-l10-x4", after:2, type:"mcq", q:"Which credit line is the most honest for your study poster?", options:[
      {t:"“Design by Josef Müller-Brockmann”", why:"That claims a famous designer made your work."},
      {t:"“A study in the style of Swiss graphic design of the 1950s”", ok:true, why:"It names the style that inspired you and doesn’t claim anyone else made it."},
      {t:"No credit at all, because styles are free", why:"Styles are free, but naming the inspiration is honest and helpful."},
      {t:"“Original Swiss poster, printed in Zurich in 1957 for the city’s concert hall”", why:"That pretends your study is an old original."}
    ]},
    {id:"d1u2-l10-x5", after:4, type:"mcq", q:"Which line belongs in the “features” part of a style card for the Bauhaus?", options:[
      {t:"“It was a school in Germany, first in Weimar and then in Dessau, from 1919 to 1933”", why:"That belongs in “period and place”."},
      {t:"“Basic shapes, lowercase sans serif, asymmetric layout, few strong colors”", ok:true, why:"Those are visual features you can check on a poster."},
      {t:"“I like it because it looks modern”", why:"That is taste, not a feature."},
      {t:"“Gropius wanted to unite art and craft”", why:"That belongs in “the problem it was solving”."}
    ]},
    {id:"d1u2-l10-x6", after:6, type:"mcq", q:"Your study poster uses only one Art Nouveau feature, a decorative font. Your tester can’t name the style. What should you do?", options:[
      {t:"Add two or three more features, such as a halo-like circle", ok:true, why:"Several features together make a style recognizable."},
      {t:"Write “Art Nouveau” in large letters across the top of the poster", why:"A label doesn’t replace the features themselves."},
      {t:"Switch to a different style", why:"You can strengthen this one first."},
      {t:"Make the font even more decorative so the facts become harder to read", why:"The facts must stay readable."}
    ]},
    {id:"d1u2-l10-x7", after:9, type:"mcq", q:"When you compare your starting and final talk posters, which sentence is a judgment linked to the job?", options:[
      {t:"“I prefer the colors of the second one.”", why:"That is taste, not a judgment about the job."},
      {t:"“The second one uses Inter.”", why:"That is a description."},
      {t:"“In the second, people see the title and day first, as the job needs.”", ok:true, why:"It links what people see to the poster’s purpose."},
      {t:"“The first one is terrible and the second one is much, much better in every way.”", why:"A judgment without a reason helps nobody."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A second study", how:["Choose a different movement or tradition from this unit.","Write a style card and make one small design in its style, such as a bookmark, a social post or a label, with a credit line."]},
     {t:"Make something for someone", how:["Offer to make a poster for a friend’s event or a club.","Choose a style that fits the subject and the audience, and explain your choice in one sentence."]},
     {t:"Reflect", how:["Which movement in this unit surprised you most?","Which idea from this unit will you use most often?"]}
   ], proof:"A style card, a study poster and a final talk poster saved in the Design Lab. Also, a written comparison of your two talk posters."},
   read:[
     {book:"gdppf", where:"Chapter 1 “Design History”, Section 1.9 “Summary”", note:"Optional. A summary of the movements, with questions to consider after the chapter."}
   ],
   sources:[
     {t:"Creative Commons: About CC Licenses", url:"https://creativecommons.org/share-your-work/cclicenses/"}
   ]
  }
  ],
  cpBank:[
   {id:"d1u2-cp01", lesson:"d1u2-l1", level:2, q:"A friend says: “Printing was invented in Europe by Gutenberg.” Which reply is most accurate?", options:[
     {t:"Right: nobody printed anything before Gutenberg", why:"Woodblock printing in China and metal type in Korea came earlier."},
     {t:"Printing began in East Asia; Gutenberg made it fast in Europe", ok:true, why:"The Diamond Sutra (868) and Jikji (1377) are both older than his Bible."},
     {t:"Printing was invented in the 1800s, when lithography arrived", why:"Lithography came in 1796, long after printing began."},
     {t:"Printing was invented with the first computers and laser printers", why:"Printing is more than a thousand years older than computers."}
   ]},
   {id:"d1u2-cp02", lesson:"d1u2-l2", level:2, q:"A bakery wants a label that feels hand-made and careful, with a border of wheat and leaves around the name. Which movement is the closest starting point?", options:[
     {t:"Arts and Crafts", ok:true, why:"Arts and Crafts used patterns from nature, care in making and borders that frame the text."},
     {t:"Swiss Style", why:"Swiss Style avoids decorative borders."},
     {t:"Punk", why:"Punk is rough and rule-breaking, not careful and calm."},
     {t:"Flat interface design for phone apps", why:"Flat design avoids decorative patterns."}
   ]},
   {id:"d1u2-cp03", lesson:"d1u2-l3", level:2, q:"Which layout follows Jan Tschichold’s New Typography of 1928?", options:[
     {t:"Every line centered, in a serif typeface, inside a decorative border", why:"That is the traditional layout he argued against."},
     {t:"Left-aligned sans serif, with contrast of size and white space", ok:true, why:"Asymmetry, sans serif and contrast were his main rules."},
     {t:"Letters cut from newspapers", why:"That is a punk method."},
     {t:"Long curving lines and a decorative frame around one large figure", why:"That is Art Nouveau."}
   ]},
   {id:"d1u2-cp04", lesson:"d1u2-l4", level:2, q:"A page is 600 pixels wide, with margins of 30 on each side, 3 columns and gutters of 15. How wide is one column?", options:[
     {t:"200 pixels", why:"That ignores the margins and gutters."},
     {t:"170 pixels", ok:true, why:"600 − 60 = 540; 540 − 2 × 15 = 510; 510 ÷ 3 = 170."},
     {t:"180 pixels", why:"That takes away the margins but forgets the gutters."},
     {t:"165 pixels", why:"That counts three gutters; three columns have only two."}
   ]},
   {id:"d1u2-cp05", lesson:"d1u2-l5", level:2, q:"A designer wants to use a Japanese family crest on a T-shirt because it “looks like a cool logo”. What is the best advice?", options:[
     {t:"Use it: old designs are free for anyone", why:"Crests belong to families; being old doesn’t make them free to take."},
     {t:"Learn from crests’ qualities and design an original mark", ok:true, why:"Borrow the principles, not a family’s crest."},
     {t:"Use it, but change the color so it looks like a new mark", why:"It would still be someone’s crest."},
     {t:"Add some Japanese characters around it to make it look more authentic", why:"Adding text you may not understand makes the problem worse."}
   ]},
   {id:"d1u2-cp06", lesson:"d1u2-l5", level:1, q:"In Islamic geometric pattern, what is usually the starting point for drawing an eight-point star?", options:[
     {t:"A circle divided into equal points", ok:true, why:"The circle controls every line of the star."},
     {t:"A photograph of a real star in the sky", why:"The pattern is built with geometry, not copied from nature."},
     {t:"A row of letters", why:"Calligraphy is a separate tradition."},
     {t:"A freehand sketch with no measurements", why:"Precision is central to these patterns."}
   ]},
   {id:"d1u2-cp07", lesson:"d1u2-l6", level:2, q:"Why did Ghanaian sign painters paint movie posters on flour sacks in the 1980s and 1990s?", options:[
     {t:"Films came with no posters, and sacks were strong and reusable", ok:true, why:"Traveling cinemas needed tough, reusable posters."},
     {t:"Paper was banned in Ghana at the time, so cloth was the only material", why:"There was no such ban. Sacks were simply durable and cheap."},
     {t:"Film studios abroad sent painted sacks along with the video cassettes", why:"The films came without promotional material."},
     {t:"To copy the style of Swiss posters", why:"The style was their own: dramatic and hand-painted."}
   ]},
   {id:"d1u2-cp08", lesson:"d1u2-l6", level:3, q:"A student designs a poster with one painted image of a clock made of waves for a film about a sailor waiting to come home. Which tradition is she drawing on?", options:[
     {t:"The Polish School of Posters", ok:true, why:"One metaphor image that hints at the story is its main idea."},
     {t:"Shanghai calendar posters", why:"Those combined a glossy picture with a calendar for a brand."},
     {t:"Swiss Style", why:"Swiss Style preferred objective photos and geometric shapes."},
     {t:"Skeuomorphic interface design for apps", why:"That imitates materials on screens."}
   ]},
   {id:"d1u2-cp09", lesson:"d1u2-l7", level:2, q:"A festival poster has a pink title on an orange background, and the colors seem to vibrate. What makes this acceptable?", options:[
     {t:"Nothing; vibrating colors are always wrong", why:"They can work for the right audience, if the facts stay usable."},
     {t:"The facts are in a separate plain block with strong contrast", ok:true, why:"The title can play; the facts must work."},
     {t:"The date and place vibrate too, so the whole poster feels consistent", why:"Then the facts become hard to read."},
     {t:"Printing it on more expensive paper with a shiny surface", why:"Paper doesn’t fix low contrast."}
   ]},
   {id:"d1u2-cp10", lesson:"d1u2-l8", level:2, q:"Why could early web pages use only a few fonts such as Verdana, Georgia or Arial?", options:[
     {t:"Browsers could show only fonts already installed on the reader’s computer", ok:true, why:"Downloadable web fonts became common around 2010."},
     {t:"Other fonts were illegal on the web", why:"No law said that."},
     {t:"CSS didn’t exist until 2010", why:"CSS was published in 1996."},
     {t:"Screens could only display sans serifs, never serif typefaces such as Georgia", why:"Georgia is itself a serif."}
   ]},
   {id:"d1u2-cp11", lesson:"d1u2-l9", level:2, q:"A team adds the same accessible button, with strong contrast and a clear label, to its shared design system. What is the main benefit?", options:[
     {t:"Every screen using the button gets the accessible version", ok:true, why:"Fixing it once in the shared parts fixes it everywhere."},
     {t:"The button no longer needs testing with users", why:"Testing is still needed."},
     {t:"The team no longer needs to think about accessibility anywhere else", why:"Other parts and content still need care."},
     {t:"The app will load faster on old phones with little memory", why:"That isn’t the point of shared components."}
   ]},
   {id:"d1u2-cp12", lesson:"d1u2-l10", level:2, q:"Your period-style study looks almost exactly like one famous poster you found online. What should you do?", options:[
     {t:"Keep it, and add the famous designer’s name as the author", why:"That claims they made your work."},
     {t:"Rework it with your own content and shapes, and add a credit line", ok:true, why:"A study borrows a style, not a particular work."},
     {t:"Keep it as it is, because general styles are not protected by copyright", why:"Styles aren’t, but a near-copy of a particular work is a different matter."},
     {t:"Remove the date and place so it looks more like the original", why:"That makes the poster useless and still copies the work."}
   ]}
  ],
  codex:[
   {id:"printing-and-the-poster", title:"Writing, printing and the poster", aka:["history of printing","movable type","lithography","the first posters"], tags:["design history","printing","poster"],
    summary:"How writing tools, printing in East Asia and Europe, and color lithography led to the modern street poster.",
    levels:{
     starter:[
      "Writing began in several places, including Mesopotamia and Egypt about 5,000 years ago, China more than 3,000 years ago and Mesoamerica more than 2,000 years ago. The tools shaped the marks: a reed pressed into clay made wedges, a brush made strokes that swell and taper.",
      "Printing makes many copies. It began in East Asia with carved woodblocks; the oldest dated printed book is the *Diamond Sutra*, printed in China in 868. Movable type came next: Bi Sheng’s baked clay type in the 1040s, then metal type in Korea, where *Jikji* was printed in 1377. Gutenberg’s system in Mainz, around 1450, spread printing quickly across Europe.",
      {key:"Ask three questions of any old design: what problem, what tools, what look?"}
     ],
     builder:[
      "In 1796 Alois Senefelder invented **lithography** in Munich: printing from a flat stone, using the fact that oil and water don’t mix. Artists could draw directly, with curves and hand lettering, at large sizes, and print in color with one stone per color.",
      "From the late 1860s in Paris, Jules Chéret (1836–1932) used color lithography to make large, bright posters with one lively figure and a few drawn words. Posters had a new job: to work in a few seconds for people walking past. The habits they developed still work: one strong image, very few words, large letters and strong color.",
      "Other places used new printing to reach many people: ukiyo-e woodblock prints in Japan, José Guadalupe Posada’s cheap printed sheets in Mexico (around 1890–1913), and the Ravi Varma Press’s color lithographs of Hindu gods in India (from 1894)."
     ],
     pro:[
      "A common explanation for the different paths of printing in East Asia and Europe is the size of the writing system. A Latin-script printer needs only a few dozen letters and signs, so movable type is efficient. Chinese needs thousands of characters, so woodblocks, which carve a whole page at once, stayed practical for a long time. Korean printers nevertheless cast metal type, and the Korean alphabet, Hangul, was later designed for easy reading.",
      "Lithography also changed who designed. With relief printing, a skilled cutter turned an artist’s drawing into a block. With lithography, the artist’s own hand reached the paper. That made the poster a place for artists, and led directly to the Art Nouveau posters of the 1890s.",
      "When you read claims about “firsts” in printing, check the source and the wording: “oldest dated”, “oldest surviving” and “first” are different claims."
     ]
    },
    related:["arts-crafts-art-nouveau","world-poster-cultures","what-is-design"],
    sources:[{t:"Bibliothèque nationale de France: “Jikji”, a treasure of the world of printing", url:"https://www.bnf.fr/en/jikji-treasure-world-printing"},{t:"British Library, International Dunhuang Programme: the Diamond Sutra", url:"https://idp.bl.uk/exhibition/buddhism-on-the-silk-roads/articles/buddhism-on-the-ground/buddhist-texts-the-diamond-sutra"},{t:"Britannica: Alois Senefelder", url:"https://www.britannica.com/biography/Alois-Senefelder"}],
    checked:"2026-12"},
   {id:"arts-crafts-art-nouveau", title:"Arts and Crafts and Art Nouveau", aka:["William Morris","Kelmscott Press","Jugendstil","Mucha","mingei","Japonisme"], tags:["design history","movements","pattern"],
    summary:"Two movements of the late 1800s: a return to careful hand work, and a new style of long curves, flat color and lettering made for the picture.",
    levels:{
     starter:[
      "The **Arts and Crafts movement** in Britain objected to cheap, carelessly made factory goods and dull factory work. Its best-known member, William Morris (1834–1896), designed patterns of leaves, flowers and birds, and in 1891 founded the Kelmscott Press to print beautiful books by hand.",
      "**Art Nouveau** (about 1890–1910) was a new style for everything from posters to buildings. Its features: long curving lines from plants and hair, flat color with outlines, decorative frames, and lettering drawn to match the picture. It took its name from a Paris store opened in 1895.",
      {key:"Both treated image and lettering as one designed whole. Use their mood where mood is part of the job, and keep facts readable."}
     ],
     builder:[
      "In Japan, Yanagi Sōetsu, Hamada Shōji and Kawai Kanjirō coined the word **mingei** in 1925 for the crafts of ordinary people. The ideas resemble Arts and Crafts but grew from Japanese questions and traditions. Both movements faced the same problem: careful hand work costs more, so wealthy people bought most of it.",
      "Art Nouveau had local names: Jugendstil in Germany, Secession style in Vienna, Modernisme in Catalonia, Stile Liberty in Italy. Victor Horta’s houses in Brussels and Hector Guimard’s Paris Métro entrances (1900) show it in architecture. Alphonse Mucha’s 1894–95 poster for Sarah Bernhardt in *Gismonda* is one of its best-known posters: tall, narrow and almost life-size, with a halo-like arch behind the actor.",
      "**Japonisme** was the European enthusiasm for Japanese art after the 1850s. Artists learned flat color, strong outlines, unusual cropping and empty space from Japanese prints."
     ],
     pro:[
      "Exchange went both ways: around 1900 some Japanese magazine and book designers borrowed Art Nouveau curves. Design history is a story of borrowing, and the quality of the borrowing matters.",
      "Morris’s books are a useful counterexample to modernism: dense, dark pages with heavy borders, based on early printed books. Later modernists rejected this, but Morris’s idea of the page as one designed object, with type, ornament and image planned together, remains central.",
      "For practice, Arts and Crafts suggests repeat patterns (including the half-drop repeat) and frames; Art Nouveau suggests a large circle or arch behind a title, flowing lines, and lettering designed for its space. Both can bury information: keep decoration away from the facts."
     ]
    },
    related:["printing-and-the-poster","bauhaus-modernism","period-style-study"],
    sources:[{t:"V&A: Introducing William Morris", url:"https://www.vam.ac.uk/articles/introducing-william-morris"},{t:"V&A collections: Gismonda poster, Alphonse Mucha", url:"https://collections.vam.ac.uk/item/O137555/gismonda-bernhardt-theatre-de-la-poster-mucha-alphonse/"},{t:"The Met: Hokusai’s “Great Wave”", url:"https://www.metmuseum.org/articles/great-wave"}],
    checked:"2026-12"},
   {id:"bauhaus-modernism", title:"The Bauhaus and modernism", aka:["modernism","Bauhaus","New Typography","Constructivism","De Stijl","Art Deco","form follows function"], tags:["design history","movements","typography"],
    summary:"Design between the world wars: starting again from function, basic shapes, sans-serif type and new technology, and the movements around it.",
    levels:{
     starter:[
      "**Modernism** in design means starting from the job, the materials and the method, not from decoration copied from the past. The phrase “form follows function” comes from the architect Louis Sullivan (1896).",
      "The **Bauhaus** was a German school of art and design: founded by Walter Gropius in Weimar in 1919, moved to Dessau in 1925 and to Berlin in 1932, and closed in 1933 under Nazi pressure. Its graphic design used basic shapes, lowercase sans-serif type, photographs, a few strong colors and asymmetric layouts.",
      {key:"The modernist questions still help: what is the job, what is the material, what is the method?"}
     ],
     builder:[
      "Herbert Bayer led the printing and advertising workshop from 1925 and drew a lowercase-only “universal” alphabet. László Moholy-Nagy promoted “typophoto”, type and photography together. Gunta Stölzl led the weaving workshop and was the first woman to hold the title of master; many women students were steered into weaving.",
      "In 1928 Jan Tschichold’s *Die neue Typographie* set out asymmetric layouts in sans-serif type, with hierarchy from contrast of size and weight. Around the Bauhaus: **Constructivism** in Russia (diagonals, red and black, photomontage), **De Stijl** in the Netherlands (horizontal and vertical lines, primary colors) and **Art Deco**, which used geometry as decoration and spread worldwide after a 1925 Paris exhibition.",
      "After 1933 Bauhaus teachers emigrated: the Alberses to Black Mountain College, Moholy-Nagy to Chicago (the New Bauhaus, 1937), Gropius to Harvard."
     ],
     pro:[
      "“Bauhaus style” is a later label. The school changed directors and ideas several times, and its teachers disagreed. Its graphic work from the Dessau years is what most people mean by the term.",
      "Modernists often claimed universality: one rational style for everyone. Critics point out that no style is neutral, and that the claim could sideline local traditions. Tschichold himself later returned to centered, classical layouts for books. A useful position is to treat modernist methods as tools, not as rules.",
      "In practice: asymmetric layouts need a strong focal element and deliberate white space; geometric sans serifs (such as Futura, or Jost in the Design Lab) carry the look; and a limited palette keeps shapes readable."
     ]
    },
    related:["swiss-style-grid","arts-crafts-art-nouveau","period-style-study"],
    sources:[{t:"The Met: The Bauhaus, 1919–1933", url:"https://www.metmuseum.org/essays/the-bauhaus-1919-1933"},{t:"Bauhaus Kooperation: Bauhaus Berlin", url:"https://bauhauskooperation.de/en/knowledge/the-bauhaus/phases/berlin"},{t:"Museum of Fine Arts, Boston: El Lissitzky, Beat the Whites with the Red Wedge", url:"https://collections.mfa.org/objects/314484"}],
    checked:"2026-12"},
   {id:"swiss-style-grid", title:"Swiss Style and the layout grid", aka:["International Typographic Style","grid","Helvetica","Univers","Müller-Brockmann"], tags:["design history","layout","grid","typography"],
    summary:"The 1950s Swiss approach of grids, flush-left sans serifs and white space, how to calculate a grid, and how the style spread.",
    levels:{
     starter:[
      "**Swiss Style**, or the International Typographic Style, grew in Basel and Zurich in the 1950s. Its features: a grid, sans-serif type set flush left with a ragged right edge, asymmetric layouts, white space, and photographs or geometric shapes instead of drawings. Its aim was clarity.",
      "A **grid** divides a page into margins, columns, gutters (the gaps between columns) and sometimes rows and modules. Blocks start and end on its lines, so the page looks ordered.",
      {key:"Column width = (page width − 2 × margin − (columns − 1) × gutter) ÷ columns."}
     ],
     builder:[
      "Worked example: an A4 page is 595 points wide, with margins of 36, 6 columns and gutters of 12. 595 − 72 = 523; 523 − 5 × 12 = 463; 463 ÷ 6 ≈ 77.2 points per column. A block across 4 columns is 4 × 77.2 + 3 × 12 ≈ 344.8 points. The most common error is counting as many gutters as columns.",
      "Two typefaces from 1957 became famous: Neue Haas Grotesk by Max Miedinger, renamed Helvetica in 1960, and Adrian Frutiger’s Univers, a family with numbered weights and widths. Josef Müller-Brockmann’s concert posters for the Zurich Tonhalle and his book *Grid Systems in Graphic Design* (1981), and the teaching of Armin Hofmann and Emil Ruder in Basel, spread the method.",
      "The style shaped corporate identity, transit signs and Olympic design: Yusaku Kamekura’s emblem and the sport pictograms of Tokyo 1964 (art director Masaru Katsumie), and Otl Aicher’s pictograms for Munich 1972. India’s National Institute of Design (1961) adapted modern methods to local crafts and needs."
     ],
     pro:[
      "Grids are older than Swiss Style: manuscripts and early printed books used planned columns and margins. The Swiss contribution was to make the grid explicit, systematic and visible as a source of order.",
      "Be careful with golden-ratio claims. George Markowsky’s 1992 paper “Misconceptions about the Golden Ratio” showed that many famous examples fail when measured. Most working grids are simple divisions (2, 3, 4, 6, 12 columns) chosen for content and format; 12 is popular on screens because it divides into 2, 3, 4 and 6.",
      "“Neutral” type is not neutral in use: Helvetica became associated with corporations and governments. And flush-left is a left-to-right habit; Arabic and Hebrew layouts usually align right, while the grid still provides order."
     ]
    },
    related:["bauhaus-modernism","responsive-design","period-style-study"],
    sources:[{t:"MoMA: Josef Müller-Brockmann, der Film", url:"https://www.moma.org/collection/works/4882"},{t:"Olympics.com: Tokyo 1964 emblem", url:"https://olympics.com/en/olympic-games/tokyo-1964/logo-design"},{t:"National Institute of Design: History of NID", url:"https://nid.edu/about/history-of-nid"}],
    checked:"2026-12"},
   {id:"world-design-traditions", title:"Design traditions around the world: letters, pattern and symbol", aka:["Arabic calligraphy","Islamic geometric pattern","Hangul","kamon","adinkra","kente","bogolanfini","formline","barkcloth"], tags:["design history","culture","pattern","writing systems"],
    summary:"Calligraphy, geometric pattern, seals, crests, stamped and woven cloth and formline: design systems from many parts of the world.",
    levels:{
     starter:[
      "Design traditions exist everywhere, often far older than European graphic design. Describe each precisely: the people, the place, the period and the purpose. “Asante adinkra cloth from Ghana” tells the reader something; “African symbols” doesn’t.",
      "Examples: **Arabic calligraphy**, measured in diamond-shaped dots made by the reed pen; **Islamic geometric pattern**, built from circles with compass and ruler; **Chinese brush calligraphy and seals**; Japanese family crests (**kamon**); **Hangul**, designed in Korea in 1443–1446; **adinkra** stamped cloth and **kente** woven cloth in Ghana; **bogolanfini** mud cloth in Mali; block-printed cotton in Rajasthan, India; **formline** art of the Northwest Coast; **barkcloth** in Tonga, Samoa and Fiji.",
      {key:"These traditions use the same ideas designers study today: units, proportion, grids, repetition and simple marks that work small."}
     ],
     builder:[
      "Arabic calligraphy styles include Kufic (angular), Naskh (rounded; the basis of most printed Arabic), Thuluth (large, monumental) and Nastaliq (flowing; used for Persian and Urdu). A tradition credits Ibn Muqla (died 940) with an early proportional system.",
      "In 2007, Peter Lu and Paul Steinhardt argued in *Science* that by about 1200 some Islamic patterns were built from a small set of decorated “girih” tiles, and that some 15th-century patterns approach quasi-crystalline order.",
      "Hangul’s consonant shapes are based on the mouth, tongue and throat. Kamon are usually one color, simple and set in a circle, which is why designers compare them to good logos. Adinkra symbols, stamped with carved calabash stamps in dark dye, each have a name and an associated proverb; Sankofa expresses learning from the past. Formline, named by the art historian Bill Holm in 1965, uses ovoids, U-forms and S-forms in a strict visual grammar."
     ],
     pro:[
      "These are living traditions with named contemporary artists, not “timeless” folk art. Some designs carry restrictions: Northwest Coast crests belong to families and clans; some symbols are sacred; royal or ceremonial cloth had rules about who could wear it.",
      "For practice, learn the system rather than copy a motif: build a star from a circle, design a mark that works in one color at a tiny size, measure a letter in pen-width units. That gives you the tradition’s design intelligence without taking its specific symbols.",
      "When you use a script, use real text checked by a reader. Pseudo-scripts and shapes that imitate characters can be nonsense or offensive to people who read them."
     ]
    },
    related:["world-poster-cultures","respectful-borrowing","printing-and-the-poster"],
    sources:[{t:"The Met: Proportional scripts (Art of the Islamic World)", url:"https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-two/proportional-scripts"},{t:"Lu and Steinhardt (2007), Science 315 (abstract, PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/17322056/"},{t:"Smarthistory: Adinkra cloth", url:"https://smarthistory.org/adinkra-cloth"}],
    checked:"2026-12"},
   {id:"world-poster-cultures", title:"Poster and print cultures around the world", aka:["yuefenpai","calendar art","Taller de Gráfica Popular","OSPAAAL","Polish School of Posters","Ghanaian movie posters","Iranian graphic design"], tags:["design history","poster","culture","printing"],
    summary:"Twentieth-century poster traditions in Shanghai, India, Mexico, Cuba, Poland, Ghana and Iran, and how tools and money shaped them.",
    levels:{
     starter:[
      "In the 1900s the poster spread worldwide, and each place gave it a local voice. For any poster tradition, ask: what problem, what tools, what look, and who paid?",
      {list:["**Shanghai, early 1900s:** calendar posters (yuefenpai) given by companies at the Chinese New Year.","**India:** color lithographs of gods from the Ravi Varma Press (1894), then calendar art and hand-painted film posters.","**Mexico:** the Taller de Gráfica Popular (1937), a printmaking collective making relief prints on social themes.","**Cuba:** ICAIC film posters, often silkscreened, and OSPAAAL solidarity posters (from 1966) in four languages.","**Poland, 1950s–1970s:** the Polish School: one metaphor image with hand lettering.","**Ghana, 1980s–1990s:** movie posters painted on flour sacks for traveling video screenings.","**Iran:** Morteza Momayez and a modern Iranian poster school."]}
     ],
     builder:[
      "Tools shaped looks. A **linocut** or woodcut is a relief print: the artist cuts away what should be white, inks the raised surface and prints a reversed image, so letters must be cut backward. Relief prints give bold black-and-white images that are cheap to produce. **Silkscreen** pushes ink through a mesh, one flat color at a time. Offset lithography allowed OSPAAAL to fold posters into a magazine and send them worldwide.",
      "Money and power shaped messages. Shanghai companies wanted their brand on the wall all year. Polish state agencies commissioned artists, and many used that freedom for strange, metaphorical images. Cuban and Mexican posters served political causes; study their design and think critically about their messages. Ghanaian cinema operators needed excitement, so painters made scenes more dramatic than the films."
     ],
     pro:[
      "These traditions also challenge a European-centered timeline. Shanghai calendar posters and Indian calendar art blended local painting traditions with Western techniques at the same time as Art Nouveau; the Polish School answered both Swiss modernism and socialist realism; the Ghanaian posters reinterpreted Hollywood and Hong Kong films for local audiences.",
      "Collecting has changed their status: once disposable advertising, many now hang in museums and sell at auction. When you cite them, credit the painters and printers by name where known, and avoid presenting them as anonymous “folk” work."
     ]
    },
    related:["world-design-traditions","respectful-borrowing","printing-and-the-poster"],
    sources:[{t:"V&A: Solidarity and design, an introduction to OSPAAAL", url:"https://www.vam.ac.uk/articles/solidarity-and-design-an-introduction-to-ospaaal"},{t:"Culture.pl: How the poster became art", url:"https://culture.pl/en/article/how-the-poster-became-art"},{t:"AIGA Eye on Design: Ghana’s painted movie posters", url:"https://eyeondesign.aiga.org/the-over-the-top-artistry-of-ghanas-painted-movie-posters/"}],
    checked:"2026-12"},
   {id:"respectful-borrowing", title:"Borrowing from other cultures with respect", aka:["cultural appropriation","appreciation","stereotypes in design"], tags:["ethics","culture","design practice"],
    summary:"How to learn from other cultures’ designs without stereotyping, misusing sacred or owned designs, or taking credit and profit unfairly.",
    levels:{
     starter:[
      "Designers have always borrowed from other cultures, and exchange is normal. Problems start when people take a culture’s designs without understanding, credit or permission, especially from a culture with less power, in a way that mocks it, harms it or profits from it. This is often called **cultural appropriation**.",
      "Five questions help: Do I know where this comes from and what it means? Is it sacred, restricted or owned by a family or community? Am I using a stereotype? Who earns money from it, and are people from that culture included, paid or credited? Would they feel respected?",
      {key:"Learn the system, credit the source, include the community, and leave sacred and owned designs alone."}
     ],
     builder:[
      "Common problems in graphic design: fake “Asian” brush lettering used for anything Chinese or Japanese; made-up characters as decoration; random symbols from a culture used without knowing their meanings; vague labels such as “tribal” or “ethnic”; sacred images on everyday products.",
      "Better practice: name the tradition precisely; use real text checked by a fluent reader; commission or license artists from the culture; credit the inspiration in a caption or credit line; borrow general principles (proportion, repetition, one-color marks) rather than specific symbols."
     ],
     pro:[
      "People disagree about where appreciation ends and appropriation begins, and the answer often depends on context: who is borrowing, for what purpose, with what relationship to the source community. Listening to people from that community is more useful than any fixed rule.",
      "Law gives only part of the answer. Copyright protects particular works, not styles, and many traditional designs fall outside it. Some countries have specific protections for traditional cultural expressions, and international discussions continue. Legal permission doesn’t settle the ethical question. This entry is not legal advice."
     ]
    },
    related:["world-design-traditions","world-poster-cultures","reuse-in-design","design-ethics-accessibility"],
    sources:[{t:"Smarthistory: Adinkra cloth", url:"https://smarthistory.org/adinkra-cloth"},{t:"Wikipedia: Formline art", url:"https://en.wikipedia.org/wiki/Formline_art"}],
    checked:"2026-12"},
   {id:"rule-breaking-design", title:"Psychedelia, punk and postmodern design", aka:["psychedelic posters","punk graphics","zines","postmodernism","new wave typography","Emigre"], tags:["design history","movements","typography"],
    summary:"Three waves of designers who broke modernist rules on purpose, and how to break rules while keeping a design usable.",
    levels:{
     starter:[
      "**Psychedelic posters** (San Francisco, 1966–1967) used swelling letters that fill shapes and vibrating colors. **Punk** graphics (mid-to-late 1970s) used collage, ransom-note letters and photocopied zines: anyone could make them. **Postmodern design** (1970s–1990s) questioned whether there was one right way to design.",
      {key:"Breaking rules is a design decision. Break one or two on purpose, for an audience that wants the experience, and keep the essential facts readable."}
     ],
     builder:[
      "Wes Wilson stretched lettering from a 1902 poster by the Vienna Secession artist Alfred Roller; Victor Moscoso used the vibrating colors that Josef Albers taught designers to notice. In Japan, Tadanori Yokoo mixed modern and popular imagery; in Brazil, Rogério Duarte designed for the Tropicália movement. In 1977 Jamie Reid’s ransom-note lettering for the Sex Pistols became a symbol of punk.",
      "Postmodern names: Wolfgang Weingart, who broke Swiss order from inside the Basel school from 1968; April Greiman, an early experimenter with the Macintosh; the Memphis Group in Milan (1981); *Emigre* magazine (1984), with Zuzana Ličko’s digital typefaces; David Carson’s *Ray Gun* in the 1990s."
     ],
     pro:[
      "The legibility debate of the 1990s asked whether difficult type could communicate better for some audiences. The defensible position: it can, when readers have time and want a mood, and when essential information remains available. Accessibility sets limits: vibrating colors, very low contrast and text over busy images can exclude people with low vision or reading difficulties. Check essential text against WCAG’s 4.5:1 contrast minimum.",
      "These styles are now historical styles in their own right, often borrowed in fashion and music graphics. Borrowing them is fine; copying a specific famous poster or sleeve is not."
     ]
    },
    related:["swiss-style-grid","period-style-study","design-ethics-accessibility"],
    read:[{book:"gdppf", where:"Chapter 1 “Design History”, Section 1.8 “Post Modern”", note:"Punk, Weingart, Greiman and Carson."}],
    sources:[{t:"Poster House: Wes Wilson, from Art Nouveau to psychedelic", url:"https://posterhouse.org/blog/wes-wilson-from-art-nouveau-to-psychedelic/"},{t:"Cooper Hewitt: Good vibrations", url:"https://www.cooperhewitt.org/2013/01/29/good-vibrations/"}],
    checked:"2026-12"},
   {id:"digital-design-history", title:"Design goes digital: from paste-up to design systems", aka:["desktop publishing","WYSIWYG","bitmap fonts","web design history","emoji","skeuomorphism","flat design","design systems","variable fonts","Noto"], tags:["design history","digital","screens","typography"],
    summary:"How computers, the web, phones and shared systems changed graphic design, from the 1980s to today.",
    levels:{
     starter:[
      "Before the 1980s, pages were assembled by **paste-up**: strips of typeset text glued onto boards and photographed for printing. In 1984 the Apple Macintosh arrived, with icons and bitmap fonts by Susan Kare. In 1985 PageMaker, PostScript and the LaserWriter started **desktop publishing**, and screens showed pages as they would print (**WYSIWYG**).",
      "The web began in 1989–1991. CSS (1996) separated style from content; Verdana and Georgia (1996) were made for screens; web fonts became common around 2010. Shigetaka Kurita’s 1999 emoji for NTT DOCOMO joined Unicode in 2010. Responsive web design (2010) made layouts fit every screen.",
      {key:"New tools change what is easy. Judgment about purpose and audience still decides what is good."}
     ],
     builder:[
      "**Bitmap** letters are patterns of pixels; **outline** letters are shapes defined by points and curves, sharp at any size. Wang Xuan led Chinese laser phototypesetting from 1975, describing characters by their strokes and outlines in compressed form, because thousands of characters at many sizes didn’t fit early computer memory. **Unicode** (1991) gives every character a number, so text can move between systems and languages.",
      "Interface styles changed too: **skeuomorphism** imitated paper, leather and wood; **flat design** (around 2013) used solid colors and simple icons; Material Design (2014) added soft shadows to show layers.",
      "Today’s work is often a **design system**: shared colors, type, spacing and components used to build many screens. Google’s Noto family (2016) aims to cover the world’s scripts; **variable fonts** (2016) put a range of weights or widths in one file."
     ],
     pro:[
      "Each technical shift moved design power: desktop publishing let non-specialists lay out pages; the web made designers work with code and unknown screen sizes; design systems turn design decisions into shared, reusable rules.",
      "Accessibility is now built into many systems at the component level, following WCAG 2.2 (W3C, October 2023). Representation also became a technical question: Unicode 8.0 (2015) added five emoji skin-tone modifiers.",
      "Generative image tools (widely available since 2022) are the newest shift. Questions about training data, stereotypes and disclosure belong to the brief as well as to the tool. Unit 8 covers them in detail."
     ]
    },
    related:["css-typography","responsive-design","swiss-style-grid","design-ethics-accessibility"],
    sources:[{t:"MoMA: Shigetaka Kurita, Emoji", url:"https://www.moma.org/collection/works/196070"},{t:"Google Developers Blog: An open source font system for everyone (2016)", url:"https://developers.googleblog.com/2016/10/an-open-source-font-system-for-everyone.html"},{t:"Unicode blog: Announcing the Unicode Standard, Version 8.0", url:"https://blog.unicode.org/2015/06/announcing-unicode-standard-version-80.html"}],
    checked:"2026-12"},
   {id:"period-style-study", title:"Making a period-style study", aka:["style study","pastiche","designing in the style of","retro design"], tags:["design practice","design history","ethics"],
    summary:"How to research a movement, write a style card, and make new work in its style without copying any particular work.",
    levels:{
     starter:[
      "A **style study** is new work that uses the general features of a movement, such as its shapes, type, color and layout, with your own content and shapes. A **pastiche** openly imitates a style, often as a tribute. Both are honest when you name the inspiration.",
      "Copying is different: tracing or closely imitating a particular poster, logo or artwork copies someone’s work, which is usually protected by copyright, and can mislead people about who made it.",
      {key:"Borrow the style, not the work. Add a credit line: “A study in the style of …”."}
     ],
     builder:[
      "A **style card** keeps a study accurate. Write: period and place; the problem it solved and for whom; tools and printing; five visual features (type, color, shapes, layout, images); one thing to avoid; your sources.",
      "Then sketch thumbnails, build the study using at least three features, and test it: can someone name the style? Are the facts still easy to find? Choose a style that fits the subject and audience, rather than only one you like."
     ],
     pro:[
      "Briefs often use vague style words: “retro”, “clean”, “bold”, “hand-made”. Translate them into a movement and its features, show the client two or three style studies, and decide together.",
      "For styles from living cultural traditions, use the respectful-borrowing questions: precise naming, no sacred or owned designs, no stereotypes, credit and, where possible, collaboration with artists from that tradition."
     ]
    },
    related:["respectful-borrowing","reuse-in-design","arts-crafts-art-nouveau","swiss-style-grid"],
    read:[{book:"gdppf", where:"Chapter 1 “Design History”, Section 1.9 “Summary”", note:"A summary of the movements, with review questions."}],
    sources:[{t:"Creative Commons: About CC Licenses", url:"https://creativecommons.org/share-your-work/cclicenses/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"design-movement", term:"Design movement", def:"A group of designers in one period who share ideas and a look, such as Art Nouveau or the Bauhaus. The look itself is called a style.", codex:"printing-and-the-poster"},
   {id:"woodblock-printing", term:"Woodblock printing", def:"Printing from a block of wood carved so that the letters and pictures stand up. Ink goes on the raised parts, and paper is pressed on top. It began in East Asia.", codex:"printing-and-the-poster"},
   {id:"movable-type", term:"Movable type", def:"Printing with one small piece of type for each character, arranged into a page, printed, then taken apart and reused. Used in China and Korea before Gutenberg’s system in Europe.", codex:"printing-and-the-poster"},
   {id:"lithography", term:"Lithography", def:"Printing from a flat surface, first a stone, using the fact that oil and water don’t mix. Invented by Alois Senefelder in 1796; it let artists draw posters directly.", codex:"printing-and-the-poster"},
   {id:"poster", term:"Poster", def:"A large printed sheet put up in public to announce or promote something. It must work in a few seconds, for people passing at a distance.", codex:"printing-and-the-poster"},
   {id:"arts-and-crafts-movement", term:"Arts and Crafts movement", def:"A movement of the late 1800s, led in Britain by William Morris, that valued careful hand work, honest materials and patterns from nature, against cheap factory goods.", codex:"arts-crafts-art-nouveau"},
   {id:"mingei", term:"Mingei", def:"Japanese for “crafts of the people”: plain, useful everyday objects by ordinary makers. The word was coined in 1925 by Yanagi Sōetsu, Hamada Shōji and Kawai Kanjirō.", codex:"arts-crafts-art-nouveau"},
   {id:"art-nouveau", term:"Art Nouveau", def:"A style of about 1890–1910 with long curving lines from plants and hair, flat color with outlines, and lettering drawn to match the picture. Also called Jugendstil.", codex:"arts-crafts-art-nouveau"},
   {id:"japonisme", term:"Japonisme", def:"The enthusiasm in Europe, from the later 1800s, for Japanese art. Artists learned flat color, strong outlines and unusual cropping from Japanese prints.", codex:"arts-crafts-art-nouveau"},
   {id:"design-modernism", term:"Modernism (design)", def:"The idea that design should start from function, materials and new technology rather than copied decoration. Strong from the 1920s to the 1960s.", codex:"bauhaus-modernism"},
   {id:"bauhaus", term:"Bauhaus", def:"A German school of art and design (1919–1933), in Weimar, Dessau and Berlin. Its graphic design used basic shapes, sans-serif type and asymmetric layouts.", codex:"bauhaus-modernism"},
   {id:"serif", term:"Serif", def:"A small finishing stroke at the end of a letter’s main strokes. Typefaces with them are called serif typefaces.", codex:"bauhaus-modernism"},
   {id:"asymmetric-typography", term:"Asymmetric layout", def:"A layout that is not centered or mirror-like, usually lined up on one side and balanced by size, weight and white space. Promoted by Jan Tschichold in 1928.", codex:"bauhaus-modernism"},
   {id:"russian-constructivism", term:"Constructivism (design)", def:"A Russian art and design movement after 1917 that used diagonals, red and black, bold type and photomontage, often for political posters and books.", codex:"bauhaus-modernism"},
   {id:"de-stijl", term:"De Stijl", def:"A Dutch movement from 1917 that kept mostly to horizontal and vertical lines, the primary colors, and black, white and gray.", codex:"bauhaus-modernism"},
   {id:"art-deco", term:"Art Deco", def:"A style of the 1920s and 1930s that used geometric decoration such as sunbursts, zigzags and steps. Named after a 1925 Paris exhibition; it spread worldwide.", codex:"bauhaus-modernism"},
   {id:"international-typographic-style", term:"International Typographic Style", def:"Also called Swiss Style: a 1950s approach from Basel and Zurich using grids, flush-left sans-serif type, white space and objective images, for clarity.", codex:"swiss-style-grid"},
   {id:"design-grid", term:"Grid (layout)", def:"A set of invisible lines that divides a page into margins, columns, gutters and sometimes rows, so that text and images line up.", codex:"swiss-style-grid"},
   {id:"gutter", term:"Gutter", def:"In a layout grid, the gap between two columns. A page with 6 columns has 5 gutters.", codex:"swiss-style-grid"},
   {id:"flush-left", term:"Flush left", def:"Text lined up on the left edge, with the right edge left uneven (“ragged right”). Also called left-aligned.", codex:"swiss-style-grid"},
   {id:"calligraphy", term:"Calligraphy", def:"The art of beautiful writing by hand, with a pen or brush. Arabic, Chinese and Latin calligraphy are major traditions.", codex:"world-design-traditions"},
   {id:"islamic-geometric-pattern", term:"Islamic geometric pattern", def:"Repeating patterns of stars and polygons, built with compass and ruler, used on buildings and objects across the Islamic world.", codex:"world-design-traditions"},
   {id:"hangul", term:"Hangul", def:"The Korean alphabet, created under King Sejong in 1443 and published in 1446. Its consonant shapes are based on the mouth, tongue and throat.", codex:"world-design-traditions"},
   {id:"adinkra", term:"Adinkra", def:"Symbols of the Asante people of Ghana, each with a name and a proverb, stamped onto cloth with carved calabash stamps. Sankofa is one example.", codex:"world-design-traditions"},
   {id:"formline", term:"Formline", def:"The visual grammar of Northwest Coast art (Haida, Tlingit, Tsimshian and others): flowing lines forming ovoids, U-forms and S-forms. Named by Bill Holm in 1965.", codex:"world-design-traditions"},
   {id:"yuefenpai", term:"Calendar poster (yuefenpai)", def:"An advertising poster with a large picture and the year’s calendar, given by companies to customers in China, especially Shanghai, in the early 1900s.", codex:"world-poster-cultures"},
   {id:"linocut", term:"Linocut", def:"A relief print made from a sheet of linoleum. The artist cuts away the parts that stay white; the print comes out reversed.", codex:"world-poster-cultures"},
   {id:"polish-poster-school", term:"Polish School of Posters", def:"Polish poster art of the 1950s–1970s, known for one painted metaphor image and hand-drawn lettering, often for films and theater.", codex:"world-poster-cultures"},
   {id:"cultural-appropriation", term:"Cultural appropriation", def:"Taking elements of a culture you don’t belong to, without understanding, credit or permission, in a way that mocks, harms or profits from it. Where the line is, is debated.", codex:"respectful-borrowing"},
   {id:"psychedelic-poster", term:"Psychedelic poster", def:"A 1960s rock-concert poster style, especially from San Francisco, with swelling letters that fill shapes and bright vibrating colors.", codex:"rule-breaking-design"},
   {id:"zine", term:"Zine", def:"A small, self-published magazine, often cut, pasted and photocopied. Zines became famous with punk in the 1970s.", codex:"rule-breaking-design"},
   {id:"collage", term:"Collage", def:"A picture made by cutting and pasting pieces of paper, photos and printed letters together.", codex:"rule-breaking-design"},
   {id:"postmodern-design", term:"Postmodern design", def:"Design from the 1970s to the 1990s that questioned modernism’s one right way: layered, mixed and playful, sometimes hard to read on purpose.", codex:"rule-breaking-design"},
   {id:"bitmap-font", term:"Bitmap font", def:"Letters stored as patterns of square pixels for one size. Curves and diagonals become steps when enlarged. Compare outline fonts, which scale smoothly.", codex:"digital-design-history"},
   {id:"desktop-publishing", term:"Desktop publishing", def:"Making pages ready for printing on a personal computer. It began in 1985 with PageMaker, PostScript and the LaserWriter printer.", codex:"digital-design-history"},
   {id:"wysiwyg", term:"WYSIWYG", def:"“What you see is what you get”: a screen that shows a page as it will print or appear.", codex:"digital-design-history"},
   {id:"unicode", term:"Unicode", def:"A standard, first published in 1991, that gives every character in every writing system its own number, so text works across computers and languages.", codex:"digital-design-history"},
   {id:"skeuomorphism", term:"Skeuomorphism", def:"Making a digital interface look like the physical object it replaces, such as paper, leather or wood.", codex:"digital-design-history"},
   {id:"flat-design", term:"Flat design", def:"An interface style, common from around 2013, with solid colors, simple icons and clear type, without imitation textures.", codex:"digital-design-history"},
   {id:"design-system", term:"Design system", def:"A shared set of rules and ready-made parts (colors, type, spacing, components) that many people use to build consistent products.", codex:"digital-design-history"},
   {id:"variable-font", term:"Variable font", def:"One font file that contains a range of weights or widths, so a designer can choose any point in between. Announced in 2016.", codex:"digital-design-history"},
   {id:"style-study", term:"Style study", def:"New work made with the general features of a movement or style, using your own content and shapes, and crediting the inspiration.", codex:"period-style-study"},
   {id:"pastiche", term:"Pastiche", def:"A work that openly imitates the style of another period or artist, often as a tribute. It borrows a style, not a particular work.", codex:"period-style-study"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u2-q01", lesson:"d1u2-l1", level:1, q:"What is woodblock printing?", options:[
     {t:"Printing from a wooden block carved with a whole page", ok:true, why:"The raised parts take the ink."},
     {t:"Printing with one metal piece for each letter, arranged into lines and locked into a frame", why:"That is movable metal type."},
     {t:"Drawing with a greasy crayon on stone", why:"That is lithography."},
     {t:"Painting each copy by hand", why:"That isn’t printing."}
   ]},
   {id:"d1u2-q02", lesson:"d1u2-l1", level:2, q:"Why did lithography matter so much for posters?", options:[
     {t:"Artists could draw directly, with curves and hand lettering, large and in color", ok:true, why:"Nothing had to be carved, so artists’ drawings reached the paper."},
     {t:"It made posters smaller", why:"It made large posters easier."},
     {t:"It could print only text, so posters became clearer and much easier to read from a distance", why:"It printed pictures very well."},
     {t:"It was invented before writing", why:"It dates from 1796."}
   ]},
   {id:"d1u2-q03", lesson:"d1u2-l1", level:1, q:"Which book is the oldest surviving book printed with movable metal type?", options:[
     {t:"The Gutenberg Bible", why:"It came about 78 years later."},
     {t:"*Jikji*, printed in Korea in 1377", ok:true, why:"It is kept at the Bibliothèque nationale de France."},
     {t:"The *Diamond Sutra*", why:"That is the oldest dated printed book, but it was printed from woodblocks."},
     {t:"A Kelmscott Press book of poems", why:"Kelmscott dates from the 1890s."}
   ]},
   {id:"d1u2-q04", lesson:"d1u2-l1", level:3, q:"Rahul’s poster for a street market has a small title, six photos and a paragraph about each stall. People walk past without stopping. Which 1890s poster habit would help most?", options:[
     {t:"Add a decorative border around each of the six photos and paragraphs", why:"Borders don’t fix the lack of a clear main message."},
     {t:"One strong image, a few large words, and the key fact", ok:true, why:"Passers-by need to understand in seconds."},
     {t:"Use smaller type to fit more information", why:"Smaller type makes the problem worse."},
     {t:"Print it in gray", why:"Strong color helps a poster stand out."}
   ]},
   {id:"d1u2-q05", lesson:"d1u2-l1", level:2, q:"Which statement about the history of writing is accurate?", options:[
     {t:"Writing began in one place and spread from there to every other country", why:"Writing began in several places at different times."},
     {t:"Cuneiform began as a way to record goods, pressed into clay with a reed", ok:true, why:"The tool made its wedge-shaped marks."},
     {t:"Chinese writing is less than 500 years old", why:"Chinese characters are more than 3,000 years old."},
     {t:"Maya writing was only ever painted on paper, never carved in stone", why:"Maya writing was carved in stone and painted in books."}
   ]},
   {id:"d1u2-q06", lesson:"d1u2-l1", level:2, q:"In the 1890s, why did posters need very few words?", options:[
     {t:"Most people could not read", why:"Many could. The issue was time and distance."},
     {t:"People saw them for a few seconds while passing", ok:true, why:"The poster had to work at a glance."},
     {t:"Lithography could print only a few letters", why:"It could print any amount of text."},
     {t:"Words were taxed by the letter, so printers and their customers kept every poster short", why:"That isn’t the reason given in the lesson."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u2-q07", lesson:"d1u2-l2", level:1, q:"Who was William Morris?", options:[
     {t:"A designer, writer and printer who led the Arts and Crafts movement", ok:true, why:"He founded a design company in 1861 and the Kelmscott Press in 1891."},
     {t:"The inventor of lithography", why:"That was Alois Senefelder."},
     {t:"A Swiss poster designer of the 1950s who drew some of the first and best-known layout grids", why:"Morris lived from 1834 to 1896."},
     {t:"The founder of the Bauhaus", why:"That was Walter Gropius."}
   ]},
   {id:"d1u2-q08", lesson:"d1u2-l2", level:2, q:"What do Arts and Crafts in Britain and mingei in Japan have in common?", options:[
     {t:"Respect for hand work and everyday objects", ok:true, why:"Both valued careful, useful things made by hand."},
     {t:"Both began in the same year, in the same city, and were led by the same small group of people", why:"They began decades apart, in different countries."},
     {t:"Both preferred factory-made goods", why:"Both questioned factory goods."},
     {t:"Both used only sans-serif type", why:"Neither is defined by typefaces."}
   ]},
   {id:"d1u2-q09", lesson:"d1u2-l2", level:2, q:"Which set of features is typical of Art Nouveau?", options:[
     {t:"Grids, flush-left sans serif and white space", why:"That is Swiss Style."},
     {t:"Long curving lines, flat color and lettering drawn for the picture", ok:true, why:"These appear in Art Nouveau posters, books and buildings."},
     {t:"Cut-out newspaper letters and photocopies", why:"That is punk."},
     {t:"Only straight horizontal and vertical lines with primary colors", why:"That is De Stijl."}
   ]},
   {id:"d1u2-q10", lesson:"d1u2-l2", level:3, q:"Ines designs a wedding invitation with a beautiful vine border. The vines run behind the address and make it hard to read. What should she change?", options:[
     {t:"Nothing: on an invitation, beauty is everything, so guests will simply have to look more carefully", why:"Guests still need to find the place."},
     {t:"Keep the border but give the address a plain area", ok:true, why:"The mood stays, and the facts can be read."},
     {t:"Remove every decoration", why:"The border can stay if it doesn’t cover facts."},
     {t:"Make the vines thicker", why:"That makes the address harder to read."}
   ]},
   {id:"d1u2-q11", lesson:"d1u2-l2", level:1, q:"Where does the name “Art Nouveau” come from?", options:[
     {t:"A Paris store, the Maison de l’Art Nouveau, opened in 1895", ok:true, why:"Siegfried Bing’s store sold the new style."},
     {t:"A German magazine called *Jugend*", why:"That gave the German name, Jugendstil."},
     {t:"A London exhibition society founded in 1887 by a group of designers and craftspeople", why:"That named the Arts and Crafts movement."},
     {t:"A school in Weimar", why:"That was the Bauhaus."}
   ]},
   {id:"d1u2-q12", lesson:"d1u2-l2", level:2, q:"What is a half-drop repeat?", options:[
     {t:"A pattern where every other column is moved down by half a tile", ok:true, why:"It hides the square edges and makes diagonal lines."},
     {t:"A pattern printed at half size so that more copies of the motif fit across a wide roll of paper", why:"Size isn’t what defines it."},
     {t:"A pattern with only half the motifs colored", why:"Color isn’t what defines it."},
     {t:"A pattern that stops halfway down the page", why:"It continues; only the columns shift."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u2-q13", lesson:"d1u2-l3", level:1, q:"Where and when was the Bauhaus founded?", options:[
     {t:"In Weimar, Germany, in 1919", ok:true, why:"Walter Gropius founded it there."},
     {t:"In Basel, Switzerland, in the 1950s, as a school of typography and layout", why:"That was a center of Swiss Style."},
     {t:"In Paris, in 1895", why:"That is the date of Bing’s Art Nouveau store."},
     {t:"In Chicago, in 1937", why:"That was the New Bauhaus, founded by Moholy-Nagy."}
   ]},
   {id:"d1u2-q14", lesson:"d1u2-l3", level:2, q:"Which phrase is often used to sum up modernist design, and who first wrote a version of it?", options:[
     {t:"“Less is a bore”, by Robert Venturi in 1966", why:"Venturi wrote this to mock the modernist motto “less is more”."},
     {t:"“Form follows function”, from Louis Sullivan in 1896", ok:true, why:"He wrote “form ever follows function”."},
     {t:"“Have nothing in your houses that you do not know to be useful, or believe to be beautiful”, by William Morris", why:"That is Morris’s rule from 1880, not the modernist slogan."},
     {t:"“Art Nouveau”, from Siegfried Bing’s Paris store", why:"That is the name of a style, not a modernist slogan."}
   ]},
   {id:"d1u2-q15", lesson:"d1u2-l3", level:3, q:"Kofi wants a poster for a robotics club to feel modern, bold and simple. Which approach fits the Bauhaus manner?", options:[
     {t:"Basic shapes, lowercase sans serif, few colors, asymmetric layout", ok:true, why:"Those are the main Bauhaus habits."},
     {t:"A vine border and a decorative script", why:"That is closer to Arts and Crafts or Art Nouveau."},
     {t:"Cut-out letters from magazines in many fonts", why:"That is punk."},
     {t:"A photo of real machines, with every line centered in an old-style serif font", why:"Centered serif type isn’t the Bauhaus manner."}
   ]},
   {id:"d1u2-q16", lesson:"d1u2-l3", level:2, q:"Why did the Bauhaus close in 1933?", options:[
     {t:"It ran out of students", why:"It closed under political pressure."},
     {t:"After a police raid under the Nazi government, the teachers dissolved the school", ok:true, why:"The Nazis had already forced it out of Dessau in 1932."},
     {t:"It moved to Switzerland and changed its name", why:"It didn’t move to Switzerland."},
     {t:"Its founder decided design schools were no longer needed, because factories could design things themselves", why:"Gropius had left in 1928; the closure was political."}
   ]},
   {id:"d1u2-q17", lesson:"d1u2-l3", level:2, q:"Which description fits Art Deco?", options:[
     {t:"Geometric decoration such as sunbursts, zigzags and steps", ok:true, why:"Art Deco used geometry as decoration."},
     {t:"No decoration at all, only a grid of columns and plain sans-serif type set flush left", why:"That is closer to Swiss Style."},
     {t:"Painted flour sacks", why:"That is Ghanaian movie posters."},
     {t:"Hand-printed books with dense borders", why:"That is Arts and Crafts."}
   ]},
   {id:"d1u2-q18", lesson:"d1u2-l3", level:1, q:"Who led the Bauhaus weaving workshop and was the first woman to hold the title of master there?", options:[
     {t:"Gunta Stölzl", ok:true, why:"Many women students were steered into weaving."},
     {t:"Zuzana Ličko", why:"She designed digital type for *Emigre* in the 1980s."},
     {t:"Bonnie MacLean", why:"She designed psychedelic posters in San Francisco."},
     {t:"Elena Serrano", why:"She designed posters for OSPAAAL in Cuba."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u2-q19", lesson:"d1u2-l4", level:1, q:"What does “flush left” mean?", options:[
     {t:"Text lined up on the left edge, with a ragged right edge", ok:true, why:"Swiss designers preferred it to centered text."},
     {t:"Text centered on the page", why:"That is centered alignment."},
     {t:"Text lined up on both edges, with the spaces between words stretched so every line is the same length", why:"That is justified text."},
     {t:"A picture placed on the left", why:"It describes text alignment."}
   ]},
   {id:"d1u2-q20", lesson:"d1u2-l4", level:2, q:"A page is 800 pixels wide, with margins of 40 on each side, 4 columns and gutters of 20. How wide is one column?", options:[
     {t:"200 pixels", why:"That ignores margins and gutters."},
     {t:"180 pixels", why:"That takes away the margins but forgets the gutters."},
     {t:"165 pixels", ok:true, why:"800 − 80 = 720; 720 − 3 × 20 = 660; 660 ÷ 4 = 165."},
     {t:"160 pixels", why:"That counts four gutters; four columns have three."}
   ]},
   {id:"d1u2-q21", lesson:"d1u2-l4", level:2, q:"What was Helvetica’s original name when it came out in 1957?", options:[
     {t:"Neue Haas Grotesk", ok:true, why:"It was renamed Helvetica in 1960, to sell it abroad."},
     {t:"Univers", why:"Univers is a different typeface, by Adrian Frutiger."},
     {t:"Futura", why:"Futura is Paul Renner’s geometric sans of 1927."},
     {t:"Akzidenz-Grotesk", why:"That is an older German sans serif that Swiss designers used before 1957."}
   ]},
   {id:"d1u2-q22", lesson:"d1u2-l4", level:3, q:"A city wants new signs for its airport, readable by visitors who speak many languages. Which part of design history offers the most useful model?", options:[
     {t:"Arts and Crafts book borders", why:"Decorative borders don’t help people find their way."},
     {t:"The Tokyo 1964 and Munich 1972 pictogram systems", ok:true, why:"They were designed to work across languages."},
     {t:"Psychedelic lettering", why:"It is slow to read on purpose."},
     {t:"Punk collage, with every letter in a different typeface so the signs stand out from the walls", why:"Mixed letters slow reading."}
   ]},
   {id:"d1u2-q23", lesson:"d1u2-l4", level:2, q:"Why do many websites use a 12-column grid on large screens?", options:[
     {t:"Twelve divides evenly into 2, 3, 4 and 6 columns", ok:true, why:"That lets a layout be split in many ways."},
     {t:"Twelve is the golden ratio", why:"The golden ratio is about 1.618."},
     {t:"A law requires it", why:"No law sets grid columns."},
     {t:"Phones show exactly twelve columns of text at once, so designers match the desktop layout to the phone", why:"On phones, grids often collapse to one column."}
   ]},
   {id:"d1u2-q24", lesson:"d1u2-l4", level:2, q:"What did the Indian National Institute of Design, founded in 1961, show about modernism?", options:[
     {t:"That modern methods could be adapted to local crafts and needs", ok:true, why:"Modernism became many local modernisms."},
     {t:"That modernism could only work in Europe and North America, never anywhere else", why:"It shows the opposite."},
     {t:"That grids are a recent invention", why:"That isn’t what NID showed."},
     {t:"That design schools should only teach painting", why:"NID taught design for real problems."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u2-q25", lesson:"d1u2-l5", level:1, q:"Which Arabic calligraphy style is the basis of most printed Arabic text?", options:[
     {t:"Naskh", ok:true, why:"It is rounded and clear, and the Design Lab includes a Naskh typeface."},
     {t:"Kufic", why:"Kufic is angular and was used in early copies of the Qur’an."},
     {t:"Thuluth", why:"Thuluth is large and grand, often on buildings."},
     {t:"Nastaliq, the sloping, flowing style from Iran that is used for Persian and Urdu", why:"Nastaliq is used for Persian and Urdu, but most printed Arabic is based on Naskh."}
   ]},
   {id:"d1u2-q26", lesson:"d1u2-l5", level:2, q:"Why do designers call Hangul a designed writing system?", options:[
     {t:"It was created on purpose in 1443, with consonants shaped like the speech organs", ok:true, why:"King Sejong’s scholars explained its design in 1446."},
     {t:"It was designed on a computer in the 1990s", why:"It is more than 500 years old."},
     {t:"It was copied from the Latin alphabet, letter by letter, by scholars who had visited Europe", why:"It was designed independently."},
     {t:"It has no rules", why:"It has a clear, logical system."}
   ]},
   {id:"d1u2-q27", lesson:"d1u2-l5", level:3, q:"Amara wants to use an adinkra symbol on posters for a heritage festival. What should she do first?", options:[
     {t:"Pick the one that looks best and use it as decoration", why:"Each symbol has a name and meaning she should know."},
     {t:"Learn its name and meaning, choose one that fits, and credit its Asante origin", ok:true, why:"This use is precise, informed and credited."},
     {t:"Draw a new symbol that looks similar and call it an adinkra symbol from somewhere in Africa", why:"That is vague and misleading."},
     {t:"Mix symbols from several countries", why:"That ignores where each comes from."}
   ]},
   {id:"d1u2-q28", lesson:"d1u2-l5", level:2, q:"What does the Devanagari headline change for a designer?", options:[
     {t:"The tops of words form a strong straight line, and lines need room for marks above and below", ok:true, why:"Layout and line spacing must allow for it."},
     {t:"Text must be written from right to left", why:"Devanagari runs left to right."},
     {t:"Letters can’t be printed", why:"Devanagari is printed every day."},
     {t:"It can only be used in capitals, so it always looks loud and is hard to use for long text", why:"Devanagari has no capitals."}
   ]},
   {id:"d1u2-q29", lesson:"d1u2-l5", level:2, q:"Which statement about formline art is accurate?", options:[
     {t:"It is a strict visual grammar of ovoids, U-forms and S-forms used by Northwest Coast artists", ok:true, why:"Bill Holm named it in 1965; it is a living tradition."},
     {t:"It is a Swiss grid system", why:"It comes from the Northwest Coast of North America."},
     {t:"It is free for anyone to copy, because it is old", why:"Many designs are crests owned by families or clans."},
     {t:"It was invented by a European art historian, who then taught it to Northwest Coast artists", why:"Holm named and analyzed it; the artists created it."}
   ]},
   {id:"d1u2-q30", lesson:"d1u2-l5", level:3, q:"A store sign uses shapes that look like Chinese characters but are made up. A customer who reads Chinese laughs. What went wrong?", options:[
     {t:"Nothing: decoration doesn’t need to mean anything", why:"For readers of the script, it does mean something, or nonsense."},
     {t:"The designer used a script they can’t read as decoration, without checking", ok:true, why:"Use real text checked by a fluent reader, or leave it out."},
     {t:"The colors were wrong", why:"Color isn’t the problem."},
     {t:"The characters were too small for the customer to read them clearly from across the street", why:"Size isn’t the problem; they are nonsense."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u2-q31", lesson:"d1u2-l6", level:1, q:"What was the Taller de Gráfica Popular?", options:[
     {t:"A printmaking collective founded in Mexico City in 1937", ok:true, why:"It made posters, flyers and prints on social themes."},
     {t:"A Cuban film institute", why:"That was ICAIC."},
     {t:"A Polish poster museum that opened in Warsaw in 1968 to collect posters from around the world", why:"That is the Poster Museum at Wilanów."},
     {t:"A Shanghai calendar company", why:"It was a Mexican workshop."}
   ]},
   {id:"d1u2-q32", lesson:"d1u2-l6", level:2, q:"In silkscreen printing, how is the image made?", options:[
     {t:"Ink is pushed through a fine mesh onto the paper, one color at a time", ok:true, why:"It gives flat, bright colors, as on many Cuban film posters."},
     {t:"A stone is drawn on with greasy crayon", why:"That is lithography."},
     {t:"A block is carved and inked", why:"That is relief printing."},
     {t:"A computer prints tiny drops of ink from a moving head that passes across the paper line by line", why:"That is inkjet printing."}
   ]},
   {id:"d1u2-q33", lesson:"d1u2-l6", level:3, q:"Mei studies Cuban OSPAAAL posters for their design. A classmate says this means she supports every message on them. What is the best reply?", options:[
     {t:"She must either accept all the messages or stop studying them", why:"Study and agreement are different things."},
     {t:"She can study the design and still question the messages", ok:true, why:"Studying how a poster works is not the same as agreeing with it. Like Constructivist posters, these posters served a political cause."},
     {t:"Political posters have no design value", why:"Many are carefully designed."},
     {t:"She should only study posters that have no message at all, such as ones with pure abstract shapes", why:"That would leave out most posters."}
   ]},
   {id:"d1u2-q34", lesson:"d1u2-l6", level:2, q:"What did Shanghai calendar posters typically combine?", options:[
     {t:"A large picture, the year’s calendar and a company’s name", ok:true, why:"They were gifts that advertised a brand all year."},
     {t:"Cut-out newspaper letters and photocopies of band photos glued onto a single sheet", why:"That is punk."},
     {t:"Only text in a strict grid", why:"The picture was central."},
     {t:"Painted flour sacks", why:"That is Ghana."}
   ]},
   {id:"d1u2-q35", lesson:"d1u2-l6", level:1, q:"Who is often called the father of modern Iranian graphic design?", options:[
     {t:"Morteza Momayez", ok:true, why:"He began teaching graphic design at the University of Tehran in 1968."},
     {t:"Henryk Tomaszewski", why:"He was a leading Polish poster artist."},
     {t:"Yusaku Kamekura", why:"He designed the Tokyo 1964 emblem."},
     {t:"Leopoldo Méndez, an early member of a Mexican printmaking workshop", why:"He worked with the Taller de Gráfica Popular in Mexico."}
   ]},
   {id:"d1u2-q36", lesson:"d1u2-l6", level:3, q:"A chain of restaurants wants a logo with feathers and arrows to mean “American food”. What is the main problem?", options:[
     {t:"The colors may not match the menu", why:"The issue is the imagery."},
     {t:"It turns Indigenous images into a stereotype, with no permission", ok:true, why:"Feathers and arrows reduce many different Indigenous nations to one stereotype, used without permission."},
     {t:"Arrows are hard to draw", why:"Drawing skill isn’t the issue."},
     {t:"Logos should never use any pictures at all, only words in a plain typeface", why:"Logos can use pictures; these ones stereotype."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u2-q37", lesson:"d1u2-l7", level:1, q:"What is a zine?", options:[
     {t:"A small, self-published magazine, often cut, pasted and photocopied", ok:true, why:"Punk made zines famous."},
     {t:"A large printed billboard", why:"Zines are small."},
     {t:"A computer font", why:"A zine is a publication."},
     {t:"A type of expensive art book printed by hand in small numbers by a private press", why:"That is closer to Kelmscott Press books."}
   ]},
   {id:"d1u2-q38", lesson:"d1u2-l7", level:2, q:"Why did psychedelic concert posters work, even though they were hard to read?", options:[
     {t:"The audience was curious, part of the scene, and had time to look", ok:true, why:"Effort felt like decoding a message for insiders."},
     {t:"They were printed so large that the difficult lettering became easy to read from across the street", why:"Size doesn’t solve swelling, vibrating letters."},
     {t:"People were required to read them", why:"No one was required to."},
     {t:"They had no information", why:"They had the bands, dates and venues."}
   ]},
   {id:"d1u2-q39", lesson:"d1u2-l7", level:2, q:"What did Wolfgang Weingart do at the Basel design school from 1968?", options:[
     {t:"He broke the Swiss order from inside: wide spacing, stepped lines, layers", ok:true, why:"He kept sans serifs but questioned the strict rules."},
     {t:"He invented Helvetica", why:"Helvetica was designed by Max Miedinger in 1957."},
     {t:"He founded the Bauhaus in Basel after it closed in Germany, and taught there for many years", why:"The Bauhaus was in Germany and never moved to Basel."},
     {t:"He made only Art Nouveau posters", why:"His work was postmodern."}
   ]},
   {id:"d1u2-q40", lesson:"d1u2-l7", level:3, q:"Diego’s skate-shop poster has a wild, layered title. Testers can’t find the opening date. What should he do?", options:[
     {t:"Keep the title wild and put the date in a plain block with strong contrast", ok:true, why:"Break the rule in one place; keep the facts usable."},
     {t:"Make the date wild too, so the whole poster matches", why:"Then nobody finds the date."},
     {t:"Remove the date", why:"The poster needs it."},
     {t:"Make the whole poster calm and plain, and take out everything that gives it life", why:"He can keep the energy in the title."}
   ]},
   {id:"d1u2-q41", lesson:"d1u2-l7", level:1, q:"Which magazine, started in 1984, published new digital typefaces and experimental layouts?", options:[
     {t:"*Emigre*", ok:true, why:"It was made by Rudy VanderLans and Zuzana Ličko."},
     {t:"*Neue Grafik*", why:"That was the Swiss magazine of 1958–1965."},
     {t:"*Jugend*", why:"That German magazine gave Jugendstil its name in 1896."},
     {t:"*Tricontinental*, the magazine that carried folded OSPAAAL posters", why:"That carried OSPAAAL posters."}
   ]},
   {id:"d1u2-q42", lesson:"d1u2-l7", level:2, q:"Which accessibility problem is most linked to vibrating colors?", options:[
     {t:"Text can be impossible to read for people with low vision, and tiring for everyone", ok:true, why:"Keep essential facts in strong contrast."},
     {t:"The file becomes too large", why:"Color choice doesn’t change file size much."},
     {t:"Screen readers read the colors aloud instead of the words, which confuses listeners", why:"Screen readers read text, not colors."},
     {t:"The poster can’t be printed", why:"It can be printed."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u2-q43", lesson:"d1u2-l8", level:1, q:"What does WYSIWYG (“what you see is what you get”) mean in desktop publishing?", options:[
     {t:"The screen shows the page as it will print", ok:true, why:"Designers could see the real layout while they worked."},
     {t:"The printer chooses the layout automatically", why:"The designer still makes the layout."},
     {t:"Every page must use the same template", why:"Templates are optional; WYSIWYG is about the screen view."},
     {t:"The file can only be printed in black and white", why:"It says nothing about color."}
   ]},
   {id:"d1u2-q44", lesson:"d1u2-l8", level:2, q:"Which three products of 1985 together started desktop publishing?", options:[
     {t:"PageMaker, PostScript and the LaserWriter", ok:true, why:"They were layout software, a page language and a laser printer."},
     {t:"Helvetica, Univers and Futura", why:"Those are typefaces from 1927 and 1957."},
     {t:"CSS, Verdana and Georgia", why:"Those date from 1996 and are about the web."},
     {t:"The iPhone, emoji and the Wayback Machine, which together brought design to phones", why:"Those came much later."}
   ]},
   {id:"d1u2-q45", lesson:"d1u2-l8", level:2, q:"What does Unicode do?", options:[
     {t:"Gives every character in every writing system its own number", ok:true, why:"That lets text work across computers and languages."},
     {t:"Draws the letters on screen, so a computer needs no fonts at all to show any language", why:"Fonts still draw the characters."},
     {t:"Translates text between languages", why:"It encodes characters; it doesn’t translate."},
     {t:"Makes websites responsive", why:"That is done with flexible layouts and CSS."}
   ]},
   {id:"d1u2-q46", lesson:"d1u2-l8", level:3, q:"A café puts its menu online as one picture of the printed menu. What is the main problem?", options:[
     {t:"Text in a picture can’t scale well or be read aloud by screen readers", ok:true, why:"Real text with a web font scales and can be read aloud."},
     {t:"Pictures can’t show colors", why:"Pictures show colors fine."},
     {t:"Menus are not allowed online", why:"Restaurants put menus online all the time."},
     {t:"Pictures always load faster than text, so the page will appear too quickly for people to notice", why:"Usually the opposite, and speed isn’t the main issue."}
   ]},
   {id:"d1u2-q47", lesson:"d1u2-l8", level:2, q:"Why did early smartphone apps often imitate paper, leather and wood?", options:[
     {t:"Familiar materials helped people understand a new kind of device", ok:true, why:"Skeuomorphism used what people already knew."},
     {t:"Screens could not show solid colors", why:"Phone screens could show solid colors easily."},
     {t:"A rule from Unicode required it", why:"Unicode is about characters, not interface style."},
     {t:"Real materials load faster than flat colors, so the apps opened more quickly on slow phones", why:"Textures don’t load faster."}
   ]},
   {id:"d1u2-q48", lesson:"d1u2-l8", level:1, q:"Who designed many of the first Macintosh icons, working on graph paper?", options:[
     {t:"Susan Kare", ok:true, why:"Her icons are in MoMA’s collection."},
     {t:"Matthew Carter", why:"He designed Verdana and Georgia in 1996."},
     {t:"Shigetaka Kurita", why:"He designed emoji for NTT DOCOMO in 1999."},
     {t:"April Greiman, who experimented with the Macintosh in her own design work", why:"She used the Macintosh but didn’t design its icons."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u2-q49", lesson:"d1u2-l9", level:1, q:"What do designers mean by “tofu”?", options:[
     {t:"Empty boxes shown when a font can’t draw a character", ok:true, why:"Noto’s name comes from “no more tofu”."},
     {t:"A soft, rounded typeface", why:"It isn’t a typeface."},
     {t:"A pale color", why:"It isn’t a color."},
     {t:"A design system for restaurants, with ready-made menus, signs and order screens", why:"It isn’t a design system."}
   ]},
   {id:"d1u2-q50", lesson:"d1u2-l9", level:2, q:"Why build accessibility into a design system’s shared components?", options:[
     {t:"So every screen that uses them gets it without fixing each one again", ok:true, why:"You fix it once, and every screen benefits."},
     {t:"Because WCAG only applies to components", why:"WCAG applies to content and pages too."},
     {t:"So the team never needs to test with users, because the components have already been checked once", why:"Testing is still needed."},
     {t:"Because it makes the colors brighter", why:"That isn’t the reason."}
   ]},
   {id:"d1u2-q51", lesson:"d1u2-l9", level:2, q:"What was the 1975 NASA graphics standards manual an early example of?", options:[
     {t:"A system of shared rules for logo, color, type and layout", ok:true, why:"It was an ancestor of today’s design systems."},
     {t:"A psychedelic poster series", why:"It was a set of rules for consistency."},
     {t:"A website", why:"The web didn’t exist yet."},
     {t:"A typeface for space travel that astronauts used to read their instruments in low light", why:"It covered a whole visual identity."}
   ]},
   {id:"d1u2-q52", lesson:"d1u2-l9", level:3, q:"Hana sets English and Japanese text at the same size. The Japanese looks larger. What should she do?", options:[
     {t:"Adjust the Japanese size by eye until both look balanced", ok:true, why:"The same number doesn’t mean the same visual size across scripts."},
     {t:"Keep them the same, because the same number size always gives the same look", why:"Scripts look different at the same number."},
     {t:"Remove the Japanese", why:"Both languages are needed."},
     {t:"Set both in a Latin-only font", why:"It can’t draw Japanese characters."}
   ]},
   {id:"d1u2-q53", lesson:"d1u2-l9", level:1, q:"When did the W3C publish WCAG 2.2?", options:[
     {t:"October 2023", ok:true, why:"It sets testable accessibility rules, such as 4.5:1 contrast for normal text."},
     {t:"1996", why:"That is when CSS was published."},
     {t:"2010", why:"That is when emoji joined Unicode and responsive web design was described."},
     {t:"1984, when the first Macintosh was released and desktop computers became popular", why:"WCAG came much later."}
   ]},
   {id:"d1u2-q54", lesson:"d1u2-l9", level:2, q:"Why is the history of graphic design being widened today?", options:[
     {t:"Older books told it mainly through men from Europe and North America", ok:true, why:"Researchers now collect work from many more people and places."},
     {t:"Nothing important happened outside Europe", why:"Lessons 5 and 6 show the opposite."},
     {t:"Museums have stopped collecting posters", why:"Many museums collect posters."},
     {t:"Because the old history books were found to contain no accurate dates or names at all", why:"The issue is what they left out."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u2-q55", lesson:"d1u2-l10", level:1, q:"What is a style study?", options:[
     {t:"New work using a movement’s general features with your own content", ok:true, why:"It borrows a style, not a particular work."},
     {t:"An exact copy of a famous poster, made by tracing it carefully and changing nothing", why:"That copies a work."},
     {t:"A written essay about a designer", why:"A style study is something you make."},
     {t:"A list of dates", why:"It is a design exercise."}
   ]},
   {id:"d1u2-q56", lesson:"d1u2-l10", level:3, q:"Tomás makes a Swiss-style study for a library talk. Testers say it “just looks plain”. What should he check first?", options:[
     {t:"Whether three Swiss features, like a grid and size contrast, show", ok:true, why:"Several features together make a style recognizable."},
     {t:"Whether he added enough decorative borders around the edges", why:"Borders aren’t a Swiss feature."},
     {t:"Whether he used a script font", why:"Swiss Style uses sans serifs."},
     {t:"Whether he printed it on glossy paper so the colors look richer", why:"Paper doesn’t create the style."}
   ]},
   {id:"d1u2-q57", lesson:"d1u2-l10", level:2, q:"Which belongs on a style card under “the problem it was solving”?", options:[
     {t:"Clear information for readers of several languages", ok:true, why:"That was a problem Swiss Style addressed."},
     {t:"Grid, flush-left sans, white space", why:"Those are features."},
     {t:"MoMA website", why:"That is a source."},
     {t:"Offset printing and photographs, which were the main printing methods and image sources of the time", why:"Those are tools."}
   ]},
   {id:"d1u2-q58", lesson:"d1u2-l10", level:2, q:"What is a pastiche?", options:[
     {t:"A work that openly imitates a style, often as a tribute", ok:true, why:"It borrows a style, not a particular work."},
     {t:"A forgery sold as an original", why:"That is dishonest; a pastiche is open."},
     {t:"A kind of paper used for posters", why:"It isn’t a material."},
     {t:"A grid with twelve columns, used for websites that must work on both phones and large screens", why:"That isn’t a pastiche."}
   ]},
   {id:"d1u2-q59", lesson:"d1u2-l10", level:3, q:"A client asks for a poster that looks “retro and bold” for a jazz night. What is a good first step?", options:[
     {t:"Turn “retro and bold” into two or three movements and make quick studies", ok:true, why:"Vague style words become clear features."},
     {t:"Find the most famous jazz poster and copy its layout closely", why:"That copies a particular work."},
     {t:"Ask the client to design it", why:"That is your job."},
     {t:"Use every style from the unit at once, so something will please the client", why:"Mixing everything makes no style clear."}
   ]},
   {id:"d1u2-q60", lesson:"d1u2-l10", level:2, q:"When comparing your two talk posters, what is the most useful final question?", options:[
     {t:"Which idea from the unit made the biggest difference?", ok:true, why:"It tells you what to keep doing."},
     {t:"Which one took longer to make?", why:"Time doesn’t show what improved."},
     {t:"Which one has more colors?", why:"More colors isn’t better."},
     {t:"Which one would a famous designer from history like more, if they could see it today?", why:"The test is the brief, not imagined taste."}
   ]}
  ]
});

/* Visual Design · Unit 5 · Typography I: letters and typefaces */
ICA.addUnit({
  id:"d1u5", track:"d1", n:5, title:"Typography I: letters and typefaces", icon:"🔤",
  blurb:"Letters have voices. In this unit you learn to see them: the words designers use for type, the parts of a letter, the main groups of typefaces and where their shapes came from. Then you choose typefaces for real jobs, pair them, and test what research says about which letters are easy to read. You also learn which fonts you may use, and why many good ones are free. You start and finish with the same type-only poster, so you can see what changed.",
  goals:[
    "Use the words typeface, font, family, weight and style correctly",
    "Name the main parts of a letter and use them to compare typefaces",
    "Sort typefaces into the main groups, and explain where the groups came from",
    "Explain how tools such as the pen, the chisel, metal type and the screen shaped letters",
    "Choose a typeface for a job, and pair two typefaces that work together",
    "Tell legibility from readability, and judge claims about “easy to read” and dyslexia fonts by the evidence",
    "Use a typeface’s personality on purpose, and avoid stereotypes and clichés",
    "Check a font’s license before you use it, and find good free and open fonts"
  ],
  read:[
    {book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"An open graphic design textbook. Read the part called “Font Categories”, which goes through the main groups of typefaces in historical order."}
  ],
  sources:[
    {t:"Butterick’s Practical Typography (free online book)", url:"https://practicaltypography.com/"},
    {t:"Google Fonts Knowledge: free lessons on typography", url:"https://fonts.google.com/knowledge"},
    {t:"SIL: the Open Font License and its FAQ", url:"https://openfontlicense.org/ofl-faq/"},
    {t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"}
  ],
  checkpoint:["d1u5-q02","d1u5-q09","d1u5-q16","d1u5-q23","d1u5-q30","d1u5-q37","d1u5-q44","d1u5-q46","d1u5-q51","d1u5-q58","d1u5-q72","d1u5-q65","d1u5-q68"],
  lessons:[
  /* ===================== LESSON 1 · Type, typefaces and fonts ===================== */
  {id:"d1u5-l1", title:"Type, typefaces and fonts", minutes:65,
   hook:{q:"A friend points at a poster and says, “I love that font.” A type designer, speaking very exactly, might use a different word for what your friend loves. Which word?", options:["Typeface","Font","Lettering"], answer:0,
     reveal:"**Typeface.** A typeface is the design of the letters: their shapes and style. A font, speaking exactly, is one particular form of that design, like one file on your computer. In everyday talk most people use “font” for both, and nobody needs to correct them. Designers keep the two words apart because it helps when you choose, buy and install type. This lesson gives you the words."},
   goals:[
     "Make a starting type-only poster, to compare with at the end of the unit",
     "Tell a typeface, a font and a type family apart",
     "Name the common weights and styles in a family",
     "Use one family’s weights and styles to make a clear hierarchy"
   ],
   learn:[
    {h:"Letters with a voice", body:[
      {lead:"Every word you read on a sign, a screen or a package was set in a typeface that someone chose."},
      "**Type** means letters made to be repeated: once cut in metal, now drawn on a computer. **[[typography|Typography]]** is the craft of choosing type and arranging it so words are easy to read and say the right thing.",
      "Type works in two ways at once. First, it carries the words: if people can’t read them easily, nothing else matters. Second, it has a voice. The same sentence can look calm, loud, old, modern, playful or serious, depending on the letters.",
      {table:[["This unit (Typography I)","Unit 6 (Typography II)"],["The letters: words, parts, groups, history","Setting text: size, line spacing, line length"],["Choosing and pairing typefaces","Spacing, alignment and hierarchy in detail"],["Legibility, personality and licenses","Many writing systems, and accessible type"]]},
      "You will use the **Type Studio** in the Design Lab a lot. It has 15 free typefaces, a type tester, an anatomy explorer, a pairing bench and a hierarchy builder."
    ]},
    {h:"Your starting poster", body:[
      "Before you learn anything new, make one design. In lesson 12 you will do the same task again, and the lab will let you compare the two versions. Don’t study first. Do what feels right today.",
      {lab:"design", tool:"poster", task:"d1u5-l1-s0", start:"poster-blank", textLabel:"Your brief", t:"Starting task: a type-only poster",
       prompt:"Make an A4 poster for a storytelling evening using only text: no pictures, shapes or symbols. Choose typefaces, weights, sizes and colors that suit the event, and make the day, time and place easy to find. Work quickly and don’t polish. Then save.",
       text:"**Starting task: a type-only poster.**\n\nThe Eastside Library holds an evening of folk tales from around the world, told aloud by local storytellers. Make an A4 poster for the library entrance and nearby cafés.\n\n**Title:** “Stories After Dark”\n**Line 2:** “Folk tales from around the world, told aloud”\n**When:** “Friday, November 6 · 7–9 p.m.”\n**Where:** “Eastside Library, upstairs reading room”\n**Extra:** “Ages 10 and up · Free entry · Hot chocolate”\n\n**The rule:** use **only text**. Add it with **＋ Heading** and **＋ Text**. You may change the typeface, weight, size, color, capitals and the page background, but add no pictures, shapes or symbols. The type must do all the work.\n\nThere is no wrong answer. In lesson 12 you will make this poster again and compare.",
       rubric:["Every fact from the brief is on my poster","I used only text, with no pictures, shapes or symbols","The title can be read from across a room","The typefaces suit a storytelling evening","The day, time and place are easy to find together","I saved my poster in the lab"]},
      "Tap a text block, then use **Typeface**, **Weight** and **Size** beside the page (on a phone, below it). If you get stuck, tap **?** for help. When you finish, tick only the rubric points that are really true."
    ]},
    {h:"Typeface or font?", body:[
      "The two words come from the days of metal type. A printer kept letters cast in metal in wooden cases. A **[[font]]** (from an old French word for “something cast”) was one complete set of those metal letters: one design, in one size and one style. For example, 12-point Garamond italic was one font, and 14-point Garamond italic was another.",
      "The **[[typeface]]** was the design that all those fonts shared: the shapes of the letters. So one typeface came as many fonts.",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-lup" x="96" y="8" width="148" height="56" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle" font-weight="bold">Typeface: the design</text><text class="s" x="170" y="51" text-anchor="middle">the shapes of the letters</text><path class="d-ink" d="M130 64 L56 104 M170 64 V104 M210 64 L284 104" stroke-width="2"/><rect class="d-panel" x="8" y="104" width="100" height="56" rx="6" stroke-width="2"/><rect class="d-inkf" x="18" y="118" width="3.9" height="30"/><rect class="d-inkf" x="35.1" y="118" width="3.9" height="30"/><rect class="d-inkf" x="21.9" y="130.8" width="13.2" height="3.3"/><path class="d-inkf" fill-rule="evenodd" d="M65.8 137 A9.9 11.7 0 1 0 46 137 A9.9 11.7 0 1 0 65.8 137 Z M62.9 137 A7 9.1 0 1 0 48.9 137 A7 9.1 0 1 0 62.9 137 Z"/><text class="s" x="80" y="146">.otf</text><rect class="d-panel" x="120" y="104" width="100" height="56" rx="6" stroke-width="2"/><rect class="d-inkf" x="128" y="118" width="6.3" height="30"/><rect class="d-inkf" x="144.5" y="118" width="6.3" height="30"/><rect class="d-inkf" x="134.3" y="129.8" width="10.2" height="5.1"/><path class="d-inkf" fill-rule="evenodd" d="M175.1 137 A10.6 11.7 0 1 0 154 137 A10.6 11.7 0 1 0 175.1 137 Z M170.3 137 A5.7 7.3 0 1 0 158.8 137 A5.7 7.3 0 1 0 170.3 137 Z"/><text class="s" x="192" y="146">.otf</text><rect class="d-panel" x="232" y="104" width="100" height="56" rx="6" stroke-width="2"/><text transform="translate(244 146) skewX(-12) scale(2.2)">Ho</text><text class="s" x="304" y="146">.otf</text><text x="58" y="180" text-anchor="middle" font-weight="bold">Regular</text><text x="170" y="180" text-anchor="middle" font-weight="bold">Bold</text><text x="282" y="180" text-anchor="middle" font-weight="bold">Italic</text><text class="s" x="170" y="196" text-anchor="middle">Fonts: one file for each form of the design</text></svg>', alt:"A box at the top labeled typeface: the design, the shapes of the letters. Three lines lead down to three smaller boxes, each with the letters H and o and a file ending .otf. They are labeled Regular, Bold and Italic. A caption says fonts: one file for each form of the design.", cap:"One typeface, three fonts. On a computer, each font is usually one file."},
      "On a computer, a font is usually **one file**, such as `OpenSans-Bold.ttf`, and one file can draw the letters at any size. So today the difference is like the difference between a **song** and an **MP3 file** of it: the typeface is the design you see, the font is the thing you install, send or buy.",
      {tip:"You don’t need to correct anyone who says “font” for a typeface. Use “typeface” when you talk about the design, and “font” when you talk about files and licenses. Lesson 9 shows why the files matter."}
    ]},
    {h:"Families and weights", body:[
      "Most typefaces come as a **[[type-family|family]]**: a group of related designs that share the same skeleton but differ in thickness, slope or width. The family has one name, such as Open Sans, and each member has a style name, such as “Bold Italic”.",
      "The thickness of the strokes is the **[[font-weight|weight]]**. Designers and software also give weights numbers from 100 to 900:",
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-inkf" x="14" y="16" width="2.9" height="58"/><rect class="d-inkf" x="50.5" y="16" width="2.9" height="58"/><rect class="d-inkf" x="16.9" y="42.5" width="33.6" height="2.6"/><rect class="d-inkf" x="86" y="16" width="7.5" height="58"/><rect class="d-inkf" x="119.1" y="16" width="7.5" height="58"/><rect class="d-inkf" x="93.5" y="40.7" width="25.5" height="6.4"/><rect class="d-inkf" x="160" y="16" width="12.2" height="58"/><rect class="d-inkf" x="191.9" y="16" width="12.2" height="58"/><rect class="d-inkf" x="172.2" y="38.9" width="19.7" height="9.9"/><rect class="d-inkf" x="246" y="16" width="16.2" height="58"/><rect class="d-inkf" x="276.2" y="16" width="16.2" height="58"/><rect class="d-inkf" x="262.2" y="37.5" width="13.9" height="12.8"/><text x="34" y="100" text-anchor="middle" font-weight="bold">Light</text><text class="s" x="34" y="118" text-anchor="middle">300</text><text x="106" y="100" text-anchor="middle" font-weight="bold">Regular</text><text class="s" x="106" y="118" text-anchor="middle">400</text><text x="182" y="100" text-anchor="middle" font-weight="bold">Bold</text><text class="s" x="182" y="118" text-anchor="middle">700</text><text x="270" y="100" text-anchor="middle" font-weight="bold">Black</text><text class="s" x="270" y="118" text-anchor="middle">900</text><text class="s" x="170" y="142" text-anchor="middle">Same skeleton, thicker strokes</text></svg>', alt:"Four capital H letters of the same height. From left to right their strokes get thicker. Labels: Light 300, Regular 400, Bold 700, Black 900.", cap:"Four weights from one family."},
      {table:[["Number","Usual name"],["100","Thin"],["300","Light"],["400","Regular (also called Book or Roman)"],["500","Medium"],["600","Semibold"],["700","Bold"],["900","Black or Heavy"]]},
      "Not every family has every weight. A family made for headlines may have only one. A large family may have nine weights, each with an italic. Some, called **variable fonts**, put the whole range in one file, so you can choose any weight in between. You met them in Unit 2 ([[variable-font|variable font]])."
    ]},
    {h:"Italic, oblique and width", body:[
      "Families also differ in **slope** and **width**:",
      {list:[
        "**[[italic-type|Italic]]:** slanted letters with their own shapes, based on quick handwriting. In many serif typefaces the italic *a* has one round part instead of two, and the *f* drops below the line. Italic type started in Venice in 1501, in small books printed by Aldus Manutius with type cut by Francesco Griffo. Later it became the partner of the upright letters.",
        "**[[oblique-type|Oblique]]:** the upright letters simply slanted, with the same shapes. Many sans serif families use an oblique instead of a true italic.",
        "**[[type-width|Width]]:** some families come in **condensed** (narrow) and **extended** (wide) versions. Condensed type fits long words into narrow spaces, such as a headline on a phone."
      ]},
      {fig:'<svg viewBox="0 0 340 170"><path class="d-ink" d="M34 40 C14 40 14 76 34 76 C50 76 52 58 52 52 M52 40 V76 M34 40 C44 40 52 44 52 52" stroke-width="7" stroke-linecap="round" transform="skewX(-12) translate(12 0)"/><path class="d-ink" d="M116 44 C124 36 140 36 142 48 V76 M142 54 C114 52 110 76 126 76 C138 76 142 66 142 62" stroke-width="7" stroke-linecap="round" fill="none"/><text x="44" y="104" text-anchor="middle" font-weight="bold">italic a</text><text class="s" x="44" y="120" text-anchor="middle">one round part</text><text x="130" y="104" text-anchor="middle" font-weight="bold">upright a</text><text class="s" x="130" y="120" text-anchor="middle">two parts</text><rect class="d-inkf" x="186" y="28" width="7" height="50"/><rect class="d-inkf" x="200" y="28" width="7" height="50"/><rect class="d-inkf" x="193" y="49" width="7" height="6"/><rect class="d-inkf" x="218" y="28" width="6.5" height="50"/><rect class="d-inkf" x="246.5" y="28" width="6.5" height="50"/><rect class="d-inkf" x="224.5" y="49.2" width="22" height="5.5"/><rect class="d-inkf" x="264" y="28" width="7" height="50"/><rect class="d-inkf" x="309.5" y="28" width="7" height="50"/><rect class="d-inkf" x="271" y="49.2" width="38.5" height="5.5"/><text x="252" y="104" text-anchor="middle" font-weight="bold">narrow · normal · wide</text><text class="s" x="252" y="120" text-anchor="middle">widths of one family</text><text class="s" x="170" y="156" text-anchor="middle">Slope and width are styles of the same family.</text></svg>', alt:"Left: two lowercase a letters drawn as strokes. The italic a has one round part and a stem; the upright a has a small bowl at the bottom and a curved top. Right: three capital H letters of the same height: narrow, normal and wide.", cap:"Left: an italic a often changes shape. Right: condensed, normal and extended widths."},
      "Use italic for a word or two of emphasis, titles of books and films, and words from other languages. A whole paragraph of italic is slower to read. Use bold for emphasis that must be seen at a glance, such as a warning.",
      {tip:"To try a true italic in the Design Lab, select a text block on the Poster Desk, choose **EB Garamond** and tick **Italic**. EB Garamond, Baskervville, Bodoni Moda, Zilla Slab, Jost, Open Sans, Inter, Atkinson Hyperlegible and Red Hat Mono have real italic letters in the lab. The others (Pacifico, Bebas Neue, Comic Relief and the Noto faces) stay upright rather than get a fake slant."}
    ]},
    {h:"One family, many weights", body:[
      {h:"Your turn 1"},
      "See how much one family can do. Open the Type Studio. The **Type tester** opens first.",
      {lab:"design", tool:"type", task:"d1u5-l1-s1", textLabel:"Your brief", t:"Your turn 1: one family, many weights",
       prompt:"In the Type tester, compare the weights of three typefaces: Inter, Jost and Bebas Neue. Move the Weight slider from its lowest to its highest number for each one, and note what changes and what stays the same.",
       text:"**One family, many weights.**\n\n**Steps:**\nFirst, choose **Inter** in the row of typefaces. Set the size to about 28 px so you can see the letters well.\nThen move the **Weight** slider slowly from the lowest number to the highest. Watch the letters. Note the lowest and highest numbers.\nNext, do the same with **Jost**. Do the letter shapes change, or only their thickness?\nAfter that, choose **Bebas Neue**. What does the Weight slider say? Why?\nFinally, type your own name in **Your own text** and look at it in Inter at 400 and at 800.\n\nWrite three short notes: the weight range of each typeface, one thing that changed as the weight went up, and one thing that stayed the same.",
       rubric:["I tried the full weight range of Inter and of Jost","I noted the lowest and highest weight of each typeface","I noticed that Bebas Neue has only one weight","I wrote one thing that changed and one thing that stayed the same","I looked at my own name in two weights"]},
      "What many people notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What many people notice in Your turn 1.**",
      {list:[
        "**Inter** goes from 300 to 900 in the lab, and **Jost** from 300 to 900 too. Both are variable fonts, so the slider moves smoothly.",
        "As the weight goes up, the strokes get thicker, the holes inside letters (like the inside of *o*) get smaller, and the words take more space. Heavy weights can make small letters crowded.",
        "The **skeleton** stays the same: an *a* is still the same kind of *a*, and the letters keep the same height. That is what makes them one family.",
        "**Bebas Neue** shows “only 400”: this free version has a single weight. It was made for big headlines, where one heavy weight is often enough.",
        "Your name in 800 looks louder and closer together than in 400. Heavy weights are good for a few words, not for long text."
      ]}
    ]},
    {h:"Spot the styles", body:[
      {h:"Your turn 2"},
      "Now look at type in your own home. You need one printed package or label, such as a food box, a medicine box, a bottle label or a ticket. Don’t photograph anything with personal details on it.",
      {ol:[
        "Choose one printed item with at least five lines of text.",
        "For each line, write: Is it **serif** or **sans serif**? Which **weight** (light, regular, bold, black)? Is it **italic**? Is it **condensed**? Is it in **capitals**?",
        "Count how many different typefaces you think the package uses, and how many styles of each.",
        "Write one sentence: which line is the most important, and how does the type show it?"
      ]},
      "If you can’t tell serif from sans serif yet, write “not sure”. Lesson 3 covers the groups in detail. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Item: a box of herbal tea.\nLine 1: “CHAMOMILE”: sans serif, bold, capitals, wide spacing.\nLine 2: “calm evening blend”: serif, italic, regular weight.\nLine 3: “20 tea bags · 30 g”: sans serif, regular, small.\nLine 4: “Ingredients: chamomile flowers (100%)”: sans serif, regular, small.\nLine 5: “Store in a cool, dry place.”: sans serif, light, very small.\nCount: two typefaces. The sans serif appears in three styles (bold, regular, light); the serif in one (italic).\nMost important: the name of the tea. It is the only bold line and the only line in capitals.", label:"Model answer to Your turn 2"},
      "Most packages use **one or two typefaces** and several styles of each. The designer makes the important line different in one or two clear ways, such as weight and capitals, and keeps the rest quiet. If your package used four or five typefaces, look again: are some of them really one family in different weights?"
    ]},
    {h:"Hierarchy with one family", body:[
      "You don’t need many typefaces to make a clear design. One family with a few weights and sizes can show what to read first, second and third. You met **[[visual-hierarchy|visual hierarchy]]** in Unit 3; here type does the work.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u5-l1-s2", start:"card-business", textLabel:"Your brief", t:"Your turn 3: one family, a clear card",
       prompt:"Improve the business card using only the Inter family. Use weight, size and capitals to make the name read first, the job second and the contact details last. Don’t change the typeface or add pictures.",
       text:"**One family, a clear card.**\n\nRosa repairs and restores bicycles. Her card uses one typeface, Inter. Her name is already bold, but the job line and the contact lines are almost the same size and weight, so nothing tells you what to read second.\n\n**Your task:** keep **Inter** for every line. Use only **weight**, **size**, **CAPITALS** and **Tracking** (the space between letters) to make:\n1. her name read first, even more clearly than now (bigger or heavier),\n2. “Bicycle repair and restoration” read second, clearly different from the contacts,\n3. the address and contacts read last, but still clearly.\n\n**Tips:** try the name in a heavy weight (700–800). Try the job line in capitals with a little tracking. Keep the contact lines regular (400) and at least 8 points.\n\n**Don’t** change the typeface, add pictures or move to a second family.",
       rubric:["Every line still uses Inter","The name is the first thing I notice","The job line reads second, through a different weight, size or capitals","The contact details are quiet but still easy to read","I used no more than three weights"]},
      "When you finish, use **Squint test** to check the order. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Name: “Rosa Delgado”, Inter 800 (extra bold), 16 pt.\nJob: “BICYCLE REPAIR AND RESTORATION”, Inter 600 (semibold), 8 pt, in capitals with tracking +100.\nContacts: two lines in Inter 400 (regular), 8 pt, at the bottom left.\nThe rest: nothing new added. Lots of empty space between the job line and the contacts.", label:"Model answer to Your turn 3"},
      "Three steps of contrast do the job: a heavy, large name; a small line in spaced capitals; and calm regular text. The capitals make the job line look different without making it big. Tracking helps capitals, which look crowded without extra space. Lowercase text usually needs no extra tracking.",
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="10" y="8" width="150" height="86" rx="4" stroke-width="2"/><text x="20" y="32" font-weight="bold">Rosa Delgado</text><text x="20" y="50">Bicycle repair</text><text class="s" x="20" y="74">18 Harbor Street</text><text class="s" x="20" y="88">+1 555 0142</text><rect class="d-panel" x="180" y="8" width="150" height="86" rx="4" stroke-width="2"/><text transform="translate(190 34) scale(1.35)" font-weight="bold">Rosa Delgado</text><text class="s" x="190" y="52" font-weight="bold" letter-spacing="1.5">BICYCLE REPAIR</text><text class="s" x="190" y="74">18 Harbor Street</text><text class="s" x="190" y="88">+1 555 0142</text><text x="85" y="116" text-anchor="middle" font-weight="bold">Before</text><text class="s" x="85" y="134" text-anchor="middle">job and contacts alike</text><text x="255" y="116" text-anchor="middle" font-weight="bold">After</text><text class="s" x="255" y="134" text-anchor="middle">weight, size, capitals</text><text class="s" x="170" y="164" text-anchor="middle">Same typeface in both.</text><text class="s" x="170" y="180" text-anchor="middle">Only the styles changed.</text></svg>', alt:"Two small business cards in the same typeface. Before: the name is bold, but the job and the contact lines are about the same size and weight. After: the name is larger and bold, the job is in small spaced bold capitals, and the contacts are small and regular.", cap:"One family can make a clear order of reading."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Using a new typeface for every line","Use one or two families, and vary weight, size and style"],["Making a whole paragraph italic or bold","Keep italic and bold for a few words of emphasis"],["Choosing a family with only one weight for a long document","Check that the family has the weights and italics you need"],["Making text “bold” with a button when the family has no bold","Choose a family with a real bold; fake bold looks smudged"],["Thinking “font” and “typeface” must never be mixed up","Use typeface for the design and font for files; don’t worry in everyday talk"]]}
    ]},
    {h:"Key words", body:[
      {terms:["typography","typeface","font","type-family"]}
    ]},
    {h:"More key words", body:[
      {terms:["font-weight","italic-type","oblique-type","type-width"]},
      "Read more: Butterick’s free online book [Practical Typography](https://practicaltypography.com/bold-or-italic.html) has a short page on when to use bold and when to use italic."
    ]}
   ],
   try:[
    {id:"d1u5-l1-x1", after:2, type:"mcq", q:"In the days of metal type, a printer had 12-point Garamond italic and 14-point Garamond italic. How many **typefaces** and how many **fonts** is that?", options:[
      {t:"Two typefaces, one font", why:"It is the other way round: the design is shared, and each size was a separate set of metal letters."},
      {t:"One typeface, two fonts", ok:true, why:"Both use the Garamond design, but each size was a separate set of metal letters, so a separate font."},
      {t:"One typeface, one font", why:"In metal type, each size was a different font, even with the same design and style."},
      {t:"Two typefaces, two fonts", why:"The design is the same Garamond, so it is one typeface."}
    ]},
    {id:"d1u5-l1-x2", after:2, type:"sort", q:"Does each sentence talk about the **typeface** (the design) or a **font** (one file or one set)?", buckets:["Typeface","Font"], items:[
      {t:"“I love the round, friendly shapes of these letters.”", b:0, why:"The shapes are the design, so this is about the typeface."},
      {t:"“Please email me the bold file so I can install it.”", b:1, why:"A file you install is a font."},
      {t:"“This design looks old and bookish.”", b:0, why:"The look of the design belongs to the typeface."},
      {t:"“My license covers the regular and italic files on two computers.”", b:1, why:"Licenses cover font files."},
      {t:"“Which design did the museum choose for its signs?”", b:0, why:"Choosing a design is choosing a typeface."}
    ]},
    {id:"d1u5-l1-x3", after:3, type:"order", q:"Put these weights in order, from thinnest to heaviest.", items:[
      {t:"Thin (100)", why:"100 is the lowest weight number: the thinnest strokes."},
      {t:"Light (300)", why:"300 is thinner than regular."},
      {t:"Regular (400)", why:"400 is the normal reading weight."},
      {t:"Semibold (600)", why:"600 is between regular and bold."},
      {t:"Black (900)", why:"900 is the heaviest weight number."}
    ]},
    {id:"d1u5-l1-x4", after:3, type:"mcq", q:"Which statement about a type **family** is true?", options:[
      {t:"Its members share the same basic letter shapes but differ in weight, slope or width", ok:true, why:"A family is a group of related designs on one skeleton."},
      {t:"Every family has nine weights and a matching italic for each", why:"Many families have only a few weights, and some have just one."},
      {t:"A family is any group of typefaces that look good together when you use them on one page", why:"Typefaces that go well together are a pairing (lesson 6), not a family."},
      {t:"Members of a family must come from different designers", why:"A family is usually designed as one project, often by one designer or team."}
    ]},
    {id:"d1u5-l1-x5", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 120"><path class="d-ink" d="M34 30 C14 30 14 70 34 70 C50 70 52 50 52 44 M52 30 V70 M34 30 C44 30 52 34 52 44" stroke-width="7" stroke-linecap="round" transform="skewX(-12) translate(10 0)"/><path class="d-ink" d="M200 36 C208 28 224 28 226 40 V70 M226 46 C198 44 194 70 210 70 C222 70 226 60 226 56" stroke-width="7" stroke-linecap="round" fill="none" transform="skewX(-12) translate(10 0)"/><text x="50" y="102" text-anchor="middle" font-weight="bold">A</text><text x="214" y="102" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two slanted lowercase a letters. A has one round part and a stem. B has a small bowl at the bottom and a curved top, the same shape as an upright a, only slanted.", cap:"Two slanted letters a.", q:"Both letters are slanted. Which one is more likely a **true italic**, and why?", options:[
      {t:"A, because its shape changed to one round part, as in handwriting", ok:true, why:"A true italic has its own letter shapes, based on handwriting. A slanted copy of the upright letter is an oblique."},
      {t:"B, because it keeps the upright shape exactly and only slants it to the right", why:"Keeping the upright shape and slanting it is what an oblique does."},
      {t:"Both, because any slanted letter is an italic", why:"Designers separate true italics, which change shape, from obliques, which only slant."},
      {t:"Neither, because italics are never slanted", why:"Most italics are slanted; the change of shape is what makes them true italics."}
    ]},
    {id:"d1u5-l1-x6", after:4, type:"match", q:"Match each job to the style that suits it best.", pairs:[
      ["A book title inside a sentence","Italic","Italic marks titles of books and films."],
      ["A warning that must be seen at a glance","Bold","Bold is easy to spot quickly."],
      ["A long headline in a narrow column on a phone","Condensed","Narrow letters fit long words into narrow spaces."],
      ["A long paragraph of body text","Regular","Regular weight is the most comfortable for long reading."]
    ]},
    {id:"d1u5-l1-x7", after:9, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="8" y="8" width="150" height="90" rx="4" stroke-width="2"/><text x="18" y="34" font-weight="bold">Lantern Café</text><text x="18" y="54" font-weight="bold">Open 7 a.m.–6 p.m.</text><text x="18" y="74" font-weight="bold">12 River Road</text><text x="18" y="92" font-weight="bold">Order online</text><rect class="d-panel" x="182" y="8" width="150" height="90" rx="4" stroke-width="2"/><text transform="translate(192 36) scale(1.4)" font-weight="bold">Lantern Café</text><text x="192" y="58">Open 7 a.m.–6 p.m.</text><text x="192" y="76">12 River Road</text><text class="s" x="192" y="92" letter-spacing="1.2">ORDER ONLINE</text><text x="83" y="120" text-anchor="middle" font-weight="bold">A</text><text x="257" y="120" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two small cards with the same four lines. In A, every line is bold and the same size. In B, the café name is larger and bold, the hours and address are regular, and ORDER ONLINE is small spaced capitals.", cap:"The same text, set twice in one family.", q:"Which card uses its one family better, and why?", options:[
      {t:"A, because bold everywhere makes every single line strong and easy to notice", why:"When every line is bold, nothing stands out, so the reader has no order to follow."},
      {t:"B, because the weights and sizes show what to read first", ok:true, why:"One large bold line, regular text and small capitals make a clear order."},
      {t:"A, because using one weight looks more unified", why:"Unity is good, but with no contrast, the card has no hierarchy."},
      {t:"Neither, because a clear card always needs two typefaces", why:"One family can make a clear hierarchy with weight, size and capitals."}
    ]},
    {id:"d1u5-l1-x8", after:11, type:"mcq", q:"Your document’s family has no bold. You select a word and press the **B** button anyway. What usually happens?", options:[
      {t:"It draws a fake bold by thickening the letters, which can look smudged", ok:true, why:"Many apps draw a “faux bold” when no real bold exists. It is less clear than a designed bold."},
      {t:"The app downloads the family’s missing bold file from the internet for you", why:"Apps can’t create a bold that the designer never made."},
      {t:"Nothing at all changes", why:"Most apps do change something: they draw a fake bold."},
      {t:"The word switches to italic instead", why:"Bold and italic are different styles; the app doesn’t swap one for the other."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Check your own app’s families", how:["Open a word processor or notes app you use.","Choose its default typeface and look for its styles: which weights and italics does it offer?","Find one typeface in the list that has only one weight. What do you think it was made for?"]},
     {t:"Fix one document", how:["Choose a document or notice you made before, such as a list, a letter or a sign.","Use only one family. Make the most important line heavier or bigger, and the rest regular.","Remove any extra typefaces."]},
     {t:"Reflect", how:["Which word do you use now for the design, and which for the file?","Where did one family with two or three weights do enough work?"]}
   ], proof:"A starting type-only poster and a business card in the Design Lab, notes on three typefaces’ weights, and a list of the styles on one package."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. In the part on type, look for how italics started as their own category and became part of families."}],
   sources:[
     {t:"Butterick’s Practical Typography: Bold or italic", url:"https://practicaltypography.com/bold-or-italic.html"},
     {t:"Google Fonts Knowledge: Introducing type", url:"https://fonts.google.com/knowledge/introducing_type"}
   ]
  },
  /* ===================== LESSON 2 · Anatomy of a letter ===================== */
  {id:"d1u5-l2", title:"Anatomy of a letter", minutes:65,
   hook:{q:"Two typefaces are set at exactly the same size, 16 points. Can one of them look clearly bigger than the other?", options:["Yes, often","No, the same size always looks the same","Only if one is bold"], answer:0,
     reveal:"**Yes, often.** The size number measures an invisible box around the letters, not the letters themselves. Some typefaces fill more of that box with their small letters, so they look bigger. To see why, you need the names of the parts of a letter. They also help you describe exactly why one typeface feels different from another."},
   goals:[
     "Name the lines that letters share: baseline, x-height, cap height, ascender and descender",
     "Explain why two typefaces at the same size can look different in size",
     "Name the main parts of a letter: stem, bowl, counter, serif and aperture",
     "Compare typefaces by their x-height, stroke contrast and stress"
   ],
   learn:[
    {h:"Lines that letters share", body:[
      {lead:"Letters in a line of type are lined up on a few invisible lines, like notes on a music staff."},
      {fig:'<svg viewBox="0 0 340 194"><path class="d-soft" d="M8 56 H332 M8 74 H332 M8 106 H332 M8 170 H332" stroke-width="1.5" stroke-dasharray="5 4"/><path class="d-rose" d="M8 150 H332" stroke-width="2.5"/><rect class="d-inkf" x="12" y="74" width="7" height="76"/><rect class="d-inkf" x="58.2" y="74" width="7" height="76"/><rect class="d-inkf" x="19" y="107" width="39.2" height="6.4"/><path class="d-inkf" d="M72 106 L78.6 106 L107.2 150 L100.6 150 Z M100.6 106 L107.2 106 L78.6 150 L72 150 Z"/><path class="d-inkf" fill-rule="evenodd" d="M153.6 128 A19.8 23.3 0 1 0 114 128 A19.8 23.3 0 1 0 153.6 128 Z M147.9 128 A14.1 18.3 0 1 0 119.7 128 A14.1 18.3 0 1 0 147.9 128 Z"/><rect class="d-inkf" x="149.7" y="55.8" width="6.2" height="94.2"/><path class="d-inkf" fill-rule="evenodd" d="M209.8 128 A19.8 23.3 0 1 0 170.2 128 A19.8 23.3 0 1 0 209.8 128 Z M204 128 A14.1 18.3 0 1 0 175.9 128 A14.1 18.3 0 1 0 204 128 Z"/><rect class="d-inkf" x="168" y="106" width="6.2" height="63.8"/><text class="s" x="332" y="51" text-anchor="end">ascender line</text><text class="s" x="332" y="69" text-anchor="end">cap height</text><text class="s" x="332" y="101" text-anchor="end">x-height</text><text x="332" y="144" text-anchor="end" font-weight="bold">baseline</text><text class="s" x="332" y="186" text-anchor="end">descender line</text></svg>', alt:"The letters H, x, d and p drawn large on five lines. The H reaches the cap height line. The x reaches the lower x-height line. The d rises above the cap height to the ascender line. The p drops below the bold baseline to the descender line.", cap:"The five lines of a line of type. The baseline is drawn in bold."},
      {list:[
        "**[[type-baseline|Baseline]]:** the line the letters stand on.",
        "**[[x-height]]:** the height of small letters with no parts going up or down, such as x, o and a. It is named after the letter x.",
        "**[[cap-height|Cap height]]:** the height of capital letters, such as H.",
        "**[[ascender]]:** the part of a small letter that rises above the x-height, as in b, d, h and k. Ascenders are often a little taller than capitals.",
        "**[[descender]]:** the part that drops below the baseline, as in g, p and y."
      ]},
      "Round letters like o go a tiny bit above and below the lines. If they didn’t, they would look smaller than the flat letters next to them. Designers call this **overshoot**."
    ]},
    {h:"Same size, different look", body:[
      "When you choose 16 points in an app, you set the **[[point-size|point size]]**. One point is 1/72 of an inch. But the size measures the **body**: an invisible box that was once the metal block each letter was cast on. The letters don’t fill the box. Each typeface uses it differently.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="14" y="12" width="148" height="120" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-panel" x="178" y="12" width="148" height="120" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-inkf" x="30" y="34" width="9.1" height="70"/><rect class="d-inkf" x="69.9" y="34" width="9.1" height="70"/><rect class="d-inkf" x="39.1" y="63.7" width="30.8" height="7.7"/><path class="d-inkf" fill-rule="evenodd" d="M122.6 87 A15.3 18 0 1 0 92 87 A15.3 18 0 1 0 122.6 87 Z M118.2 87 A10.9 14.1 0 1 0 96.4 87 A10.9 14.1 0 1 0 118.2 87 Z"/><rect class="d-inkf" x="194" y="34" width="9.1" height="70"/><rect class="d-inkf" x="233.9" y="34" width="9.1" height="70"/><rect class="d-inkf" x="203.1" y="63.7" width="30.8" height="7.7"/><path class="d-inkf" fill-rule="evenodd" d="M301 79 A22.5 26.5 0 1 0 256 79 A22.5 26.5 0 1 0 301 79 Z M294.5 79 A16 20.8 0 1 0 262.5 79 A16 20.8 0 1 0 294.5 79 Z"/><path class="d-rose" d="M84 70 H160 M248 54 H324" stroke-width="2"/><text x="88" y="152" text-anchor="middle" font-weight="bold">Small x-height</text><text x="252" y="152" text-anchor="middle" font-weight="bold">Large x-height</text><text class="s" x="170" y="166" text-anchor="middle">Same point size: same box</text></svg>', alt:"Two dashed boxes of the same size. In each, a capital H of the same height and a lowercase o. On the left the o is short, about half the height of the H. On the right the o is much taller, about two thirds of the H. A line marks each x-height.", cap:"The same point size, two different x-heights."},
      "Most of what you read is small letters, so the **x-height** decides how big text looks. A typeface with a large x-height looks bigger and often stays clearer at small sizes. A small x-height can look elegant and bookish, but at the same point size it reads smaller.",
      {key:"Never compare typefaces by the size number alone. Compare them by eye, at the size people will read them."}
    ]},
    {h:"Stems, bowls and counters", body:[
      "Now look inside single letters.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-inkf" x="28" y="36" width="10.9" height="84"/><rect class="d-inkf" x="75.9" y="36" width="10.9" height="84"/><rect class="d-inkf" x="38.9" y="71.7" width="37" height="9.2"/><rect class="d-rose" x="28" y="36" width="10.9" height="84" stroke-width="2.5"/><path class="d-rose" fill-rule="evenodd" d="M174.2 91 A26.1 30.7 0 1 0 122 91 A26.1 30.7 0 1 0 174.2 91 Z M166.7 91 A18.6 24.1 0 1 0 129.5 91 A18.6 24.1 0 1 0 166.7 91 Z"/><rect class="d-inkf" x="166" y="16" width="8.1" height="104"/><path class="d-inkf" fill-rule="evenodd" d="M310 91 A26 30.7 0 1 0 310 91.1 Z M302.2 91 A18.5 24 0 1 0 302.2 91.1 Z" transform="translate(-26 0)"/><ellipse class="d-lup" cx="258" cy="91" rx="18.5" ry="24" stroke-width="2"/><text x="58" y="146" text-anchor="middle" font-weight="bold">Stem</text><text class="s" x="58" y="162" text-anchor="middle">main upright</text><text x="168" y="146" text-anchor="middle" font-weight="bold">Bowl</text><text class="s" x="168" y="162" text-anchor="middle">curved stroke</text><text x="258" y="146" text-anchor="middle" font-weight="bold">Counter</text><text class="s" x="258" y="162" text-anchor="middle">space inside</text></svg>', alt:"Three letters with one part colored. In H, the left upright stroke is colored: the stem. In d, the round curved stroke is colored: the bowl. In o, the empty space inside is colored: the counter.", cap:"Three parts of letters, shown in color."},
      {list:[
        "**[[stem-letter|Stem]]:** the main upright stroke, as in H, l and the straight part of b.",
        "**[[bowl-letter|Bowl]]:** a curved stroke that goes around a space, as in b, d, o and p.",
        "**[[letter-counter|Counter]]:** the space inside a letter, closed (as in o) or partly open (as in c or n)."
      ]},
      "Counters matter more than they seem. Heavy weights fill them in. Small counters close up at small sizes, on a cheap printer or on a screen far away, and letters such as e, a and s start to look like blobs."
    ]},
    {h:"Serifs, contrast and stress", body:[
      "A **[[serif]]** is the small stroke at the end of a main stroke. You met the word in Unit 2. Typefaces without serifs are **[[sans-serif|sans serif]]**: *sans* is French for “without”.",
      "Two more features tell typefaces apart:",
      {list:[
        "**[[stroke-contrast|Stroke contrast]]:** the difference between the thick and thin parts of the strokes. Some typefaces have almost none; others have hair-thin lines next to heavy ones.",
        "**[[type-stress|Stress]]:** the direction of the thickening in round letters. Draw a line through the thinnest parts of an o: if it leans, the stress is **angled**; if it stands straight up, the stress is **vertical**."
      ]},
      {fig:'<svg viewBox="0 0 340 170"><path class="d-inkf" fill-rule="evenodd" d="M90.2 73 A35.1 41.3 0 1 0 20 73 A35.1 41.3 0 1 0 90.2 73 Z M80.1 73 A25 32.4 0 1 0 30.1 73 A25 32.4 0 1 0 80.1 73 Z"/><path class="d-inkf" fill-rule="evenodd" d="M201.3 73 A36.7 41.3 0 1 0 128 73 A36.7 41.3 0 1 0 201.3 73 Z M188 62.1 A25.7 33.5 -25 1 0 141.3 83.9 A25.7 33.5 -25 1 0 188 62.1 Z"/><path class="d-inkf" fill-rule="evenodd" d="M307.8 73 A35.9 41.3 0 1 0 236 73 A35.9 41.3 0 1 0 307.8 73 Z M291.4 73 A19.5 37.4 0 1 0 252.4 73 A19.5 37.4 0 1 0 291.4 73 Z"/><path class="d-rose" d="M126 54 L190 124" stroke-width="2" stroke-dasharray="5 3"/><path class="d-rose" d="M272 26 V124" stroke-width="2" stroke-dasharray="5 3"/><text x="56" y="146" text-anchor="middle" font-weight="bold">Low contrast</text><text class="s" x="56" y="162" text-anchor="middle">even strokes</text><text x="164" y="146" text-anchor="middle" font-weight="bold">Angled stress</text><text class="s" x="164" y="162" text-anchor="middle">like a broad pen</text><text x="272" y="146" text-anchor="middle" font-weight="bold">Vertical stress</text><text class="s" x="272" y="162" text-anchor="middle">high contrast</text></svg>', alt:"Three letter o shapes. Left: an even ring with strokes of the same thickness. Middle: an o whose thin parts are at top left and bottom right, with a dashed line through them that leans. Right: an o with very thick sides and hair-thin top and bottom, with a dashed vertical line through the thin parts.", cap:"Contrast and stress in three letters o."},
      "Lesson 4 explains where these differences came from: angled stress from a pen held at an angle, vertical stress from later tools. For now, practice seeing them."
    ]},
    {h:"Open shapes and look-alike letters", body:[
      "The **[[aperture]]** is the opening of a partly closed counter, as in c, e, a and s. A typeface with **open apertures** keeps these gaps wide. One with **closed apertures** curls the ends in, so c can look like o, and e like a small o with a bar.",
      {fig:'<svg viewBox="0 0 340 190"><path class="d-ink" d="M72 52 C62 40 28 40 24 74 C22 104 60 110 72 96" stroke-width="10" stroke-linecap="butt" fill="none"/><path class="d-ink" d="M156 60 C150 40 112 40 110 74 C108 104 150 108 156 86" stroke-width="10" stroke-linecap="butt" fill="none"/><text x="48" y="130" text-anchor="middle" font-weight="bold">Open</text><text x="134" y="130" text-anchor="middle" font-weight="bold">Closed</text><text class="s" x="92" y="148" text-anchor="middle">aperture of c</text><rect class="d-inkf" x="200" y="34" width="9" height="74"/><rect class="d-inkf" x="224" y="34" width="9" height="74"/><rect class="d-inkf" x="248" y="34" width="9" height="74"/><rect class="d-inkf" x="276" y="34" width="9" height="74"/><rect class="d-inkf" x="270" y="34" width="21" height="7"/><rect class="d-inkf" x="270" y="101" width="21" height="7"/><rect class="d-inkf" x="302" y="34" width="9" height="74"/><rect class="d-inkf" x="311" y="99" width="12" height="9"/><path class="d-inkf" d="M324 34 L331 34 L331 108 L322 108 L322 46 L314 52 L314 44 Z"/><text x="228" y="130" text-anchor="middle" font-weight="bold">Same bars</text><text x="306" y="130" text-anchor="middle" font-weight="bold">Clear</text><text class="s" x="268" y="148" text-anchor="middle">capital I, small l, number 1</text><text class="s" x="170" y="176" text-anchor="middle">Wide openings and clear differences help at small sizes.</text></svg>', alt:"Left: two letters c drawn as thick curves. The open one has a wide gap; the closed one curls its ends so the gap is narrow. Right: three identical plain bars, which could be capital I, lowercase l or the number 1. Next to them the same three characters made different: the I has bars at top and bottom, the l has a tail, the 1 has a flag.", cap:"Open and closed apertures, and look-alike letters."},
      "Some characters can look the same: capital **I**, small **l** and the number **1**; capital **O** and zero **0**; **rn** and **m**. In a plain typeface they can be confused in passwords, codes, medicine doses and room numbers. Typefaces made for clarity give them different shapes. You will test this in lesson 7."
    ]},
    {h:"The anatomy explorer", body:[
      {h:"Your turn 1"},
      "Use the Type Studio to see the parts in real typefaces. Open it and tap **Anatomy** at the top.",
      {lab:"design", tool:"type", task:"d1u5-l2-s1", textLabel:"Your brief", t:"Your turn 1: explore the anatomy",
       prompt:"In Anatomy, tap each part of a letter and watch it light up on the word “Hobby”. Then compare four typefaces: EB Garamond, Bodoni Moda, Inter and Comic Relief. Answer the four questions in the brief.",
       text:"**Explore the anatomy.**\n\nThe Anatomy view shows the word **Hobby** large. Tap a part (Baseline, x-height, Cap height, Ascender, Descender, Counter, Serif, Stem, Bowl) to light it up. Choose a typeface in the menu at the top.\n\n**Steps:**\nFirst, with **EB Garamond**, tap every part once and read its definition.\nThen switch between **EB Garamond**, **Bodoni Moda**, **Inter** and **Comic Relief**, with **x-height** selected.\nNext, select **Serif** and switch between the four typefaces again.\nFinally, select **Counter** and compare.\n\n**Answer in your notes:**\n1. Which two have small x-heights compared with their capitals, and which two have large ones?\n2. Which typefaces have no serifs? What does the studio say?\n3. Which typeface has the strongest stroke contrast (thick and thin)?\n4. In which typeface do the counters of o and b look the largest?",
       rubric:["I tapped every part at least once","I compared x-heights across four typefaces","I found which typefaces have no serifs","I named the typeface with the strongest stroke contrast","I wrote answers to all four questions"]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Look again in the lab if yours differ.",
      {ol:[
        "**EB Garamond** and **Bodoni Moda** have small x-heights: their small letters reach only about 60% of the capital height, which gives a classic, bookish look. **Inter** and **Comic Relief** have large ones, about three quarters of the capital height.",
        "**Inter** and **Comic Relief** have no serifs. The studio says the typeface “has no serifs: it is a sans serif”. **Bodoni Moda** does have serifs, but they are hairlines: very thin and flat. The studio draws them a little thicker so you can see them, and says so.",
        "**Bodoni Moda** has the strongest stroke contrast: very thick stems and hair-thin lines.",
        "**Inter** and **Comic Relief** have the largest counters. Their large x-heights leave big open spaces inside the letters. Small x-heights and heavy weights make counters smaller."
      ]},
      "Notice that you can now **say** why the typefaces feel different, instead of only “this one looks old”. That is what the names are for."
    ]},
    {h:"Draw your own guidelines", body:[
      {h:"Your turn 2"},
      "Learn the lines with your hand. You need paper, a pencil, a ruler and a pen.",
      {ol:[
        "Draw five long, light lines across the page: the **ascender line**, the **cap height**, the **x-height**, the **baseline** and the **descender line**. Make the gap between x-height and baseline about 1 cm (about 3/8 inch).",
        "On the lines, write the word **Hobby** and the word **graphic** in your neatest handwriting. Make every small letter touch the x-height and the baseline.",
        "Label six parts with arrows: baseline, x-height, one ascender, one descender, one counter and one bowl.",
        "Write the two words again, with the x-height line **higher** (about two thirds of the way to the cap height). Which version looks bigger and easier to read?",
        "Photograph the page for your design notebook."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 200"><path class="d-soft" d="M10 30 H330 M10 44 H330 M10 74 H330 M10 104 H330 M10 124 H330" stroke-width="1.2"/><path class="d-rose" d="M10 104 H330" stroke-width="2"/><rect class="d-inkf" x="18" y="44" width="7.8" height="60"/><rect class="d-inkf" x="52.2" y="44" width="7.8" height="60"/><rect class="d-inkf" x="25.8" y="69.5" width="26.4" height="6.6"/><path class="d-inkf" fill-rule="evenodd" d="M89 89 A13.5 15.9 0 1 0 62 89 A13.5 15.9 0 1 0 89 89 Z M85.1 89 A9.6 12.5 0 1 0 65.9 89 A9.6 12.5 0 1 0 85.1 89 Z"/><path class="d-inkf" fill-rule="evenodd" d="M124.5 89 A13.5 15.9 0 1 0 97.5 89 A13.5 15.9 0 1 0 124.5 89 Z M120.6 89 A9.6 12.5 0 1 0 101.4 89 A9.6 12.5 0 1 0 120.6 89 Z"/><rect class="d-inkf" x="96" y="51.5" width="4.2" height="52.5"/><path class="d-inkf" fill-rule="evenodd" d="M162.5 89 A13.5 15.9 0 1 0 135.5 89 A13.5 15.9 0 1 0 162.5 89 Z M158.6 89 A9.6 12.5 0 1 0 139.4 89 A9.6 12.5 0 1 0 158.6 89 Z"/><rect class="d-inkf" x="134" y="51.5" width="4.2" height="52.5"/><path class="d-ink" d="M174 74 L186 104 M198 74 L182 116 C178 124 172 124 168 122" stroke-width="5" stroke-linecap="round" fill="none"/><path class="d-lup" d="M74 132 L76 92 M152 132 L150 62 M178 150 L176 118 M290 92 L316 104" stroke-width="1.5"/><text class="s" x="62" y="148">counter</text><text class="s" x="132" y="148">ascender</text><text class="s" x="176" y="166">descender</text><text class="s" x="236" y="82">x-height</text><text class="s" x="236" y="98">baseline</text><text class="s" x="10" y="190">Model: “Hobby” on five guidelines, with labels</text></svg>', alt:"The word Hobby drawn on five guidelines, with the baseline in color. Labels with thin lines point to the counter of the o, the ascender of a b, the descender of the y, the x-height line and the baseline.", cap:"Model answer to Your turn 2: a labeled word on guidelines."},
      "**What to notice in Your turn 2.** In the second version, the higher x-height makes the words look bigger, even though the capitals and the total height didn’t change. You have just made a typeface with a larger x-height. Many typefaces designed for screens and signs do the same thing to stay clear at small sizes.",
      "If your letters wandered above or below the lines, that’s normal for handwriting. Type designers spend a lot of time making every letter line up with the same lines."
    ]},
    {h:"Same size, different size", body:[
      {h:"Your turn 3"},
      "Prove the hook of this lesson in the Type tester.",
      {lab:"design", tool:"type", task:"d1u5-l2-s2", textLabel:"Your brief", t:"Your turn 3: same size, different size",
       prompt:"In the Type tester, keep the size at 18 px and switch between five typefaces. Put them in order from the one that looks smallest to the one that looks largest, and note the reason using this lesson’s words.",
       text:"**Same size, different size.**\n\n**Steps:**\nFirst, open the **Type tester**. Set **Size** to 18 px and leave the other sliders as they are.\nThen look at the sample text in **EB Garamond**, **Bodoni Moda**, **Jost**, **Inter** and **Atkinson Hyperlegible**, one after another. Don’t change the size.\nNext, put the five in order, from the one that **looks** smallest to the one that **looks** largest.\nFinally, for the smallest and the largest, write one sentence each, using at least one word from this lesson (x-height, counter, aperture, stroke contrast).\n\n**Extra:** type **Il1 O0 rn m** in **Your own text**. In which typeface are these easiest to tell apart?",
       rubric:["I kept the size at 18 px for every typeface","I put all five in order by how big they look","I explained the smallest and largest with a word from this lesson","I tested the look-alike letters Il1 O0 rn m"]},
      "A model order is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**A model order for Your turn 3.** Your screen may differ a little, and people judge slightly differently. When we measured the five in the lab, the order by x-height, from smallest to largest, was:",
      {ol:[
        "**EB Garamond**: small x-height and small counters, so the text looks small and delicate.",
        "**Bodoni Moda** and **Jost**: their x-heights are about the same. Bodoni’s hair-thin lines make it look lighter; Jost is a geometric sans with a fairly small x-height for a sans serif.",
        "**Atkinson Hyperlegible**: a larger x-height and open shapes.",
        "**Inter**: the largest x-height of the five, so it looks largest."
      ]},
      "In the extra test, **Atkinson Hyperlegible** usually makes **I**, **l** and **1** most clearly different, because it was designed for readers with low vision. Lesson 7 looks at what the research says about it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing a size by the number alone","Judge size by eye: the x-height decides how big text looks"],["Using a delicate, high-contrast typeface for small text","Save hair-thin strokes for large sizes"],["Ignoring look-alike letters in codes and numbers","Test Il1, O0 and rn/m when people must copy exactly"],["Using a heavy weight at a small size","Heavy weights fill the counters; keep small text regular"],["Calling every curve a “bowl”","A bowl goes around a counter; the space inside is the counter"]]}
    ]},
    {h:"Key words", body:[
      {terms:["type-baseline","x-height","cap-height","ascender","descender","point-size"]}
    ]},
    {h:"More key words", body:[
      {terms:["stem-letter","bowl-letter","letter-counter","stroke-contrast","type-stress","aperture"]},
      "Read more: Google Fonts Knowledge has a short illustrated glossary, for example its page on [x-height](https://fonts.google.com/knowledge/glossary/x_height)."
    ]}
   ],
   try:[
    {id:"d1u5-l2-x1", after:0, type:"match", q:"Match each line to what it measures.", pairs:[
      ["Baseline","The line that letters stand on","Almost every letter stands on it."],
      ["x-height","The height of small letters like x and o","It is named after the letter x."],
      ["Cap height","The height of capital letters like H","Cap means capital."],
      ["Descender line","How far g, p and y drop below","Descenders go down below the baseline."]
    ]},
    {id:"d1u5-l2-x2", after:0, type:"sort", q:"Does each small letter have an **ascender**, a **descender**, or **neither**?", buckets:["Ascender","Descender","Neither"], items:[
      {t:"d", b:0, why:"The stem of d rises above the x-height."},
      {t:"k", b:0, why:"The stem of k rises above the x-height."},
      {t:"y", b:1, why:"The tail of y drops below the baseline."},
      {t:"p", b:1, why:"The stem of p drops below the baseline."},
      {t:"o", b:2, why:"An o stays between the baseline and the x-height."},
      {t:"m", b:2, why:"An m stays between the baseline and the x-height."}
    ]},
    {id:"d1u5-l2-x3", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-inkf" x="30" y="26" width="7.8" height="60"/><rect class="d-inkf" x="64.2" y="26" width="7.8" height="60"/><rect class="d-inkf" x="37.8" y="51.5" width="26.4" height="6.6"/><path class="d-inkf" fill-rule="evenodd" d="M101.2 72 A12.6 14.8 0 1 0 76 72 A12.6 14.8 0 1 0 101.2 72 Z M97.6 72 A9 11.6 0 1 0 79.6 72 A9 11.6 0 1 0 97.6 72 Z"/><rect class="d-inkf" x="200" y="26" width="7.8" height="60"/><rect class="d-inkf" x="234.2" y="26" width="7.8" height="60"/><rect class="d-inkf" x="207.8" y="51.5" width="26.4" height="6.6"/><path class="d-inkf" fill-rule="evenodd" d="M283.8 65 A18.9 22.3 0 1 0 246 65 A18.9 22.3 0 1 0 283.8 65 Z M278.3 65 A13.4 17.4 0 1 0 251.5 65 A13.4 17.4 0 1 0 278.3 65 Z"/><text x="78" y="110" text-anchor="middle" font-weight="bold">A</text><text x="248" y="110" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two pairs of letters H and o. The capitals are the same height in both. In A the o is short; in B the o is much taller.", cap:"Two typefaces at the same point size.", q:"Both typefaces are set at the same point size. Which will look bigger in a paragraph, and why?", options:[
      {t:"A, because its capitals are taller", why:"The capitals are the same height in both. The difference is in the small letters."},
      {t:"B, because its x-height is larger, and most text is small letters", ok:true, why:"Most letters in a paragraph are lowercase, so the x-height decides how big text looks."},
      {t:"They will look the same, because the point size is the same", why:"The point size measures the invisible body, not the letters, so they can look different."},
      {t:"A, because a small x-height leaves more space between lines", why:"A small x-height makes text look smaller, not bigger."}
    ]},
    {id:"d1u5-l2-x4", after:1, type:"mcq", q:"What does the point size of a font measure?", options:[
      {t:"The height of the capital letters", why:"Capitals are usually shorter than the point size."},
      {t:"The height of the letter x", why:"That is the x-height, which differs between typefaces at the same size."},
      {t:"The body: an invisible box around the letters", ok:true, why:"The size measures the body, which the letters don’t fill completely."},
      {t:"The width of the capital letter M, measured from one side to the other", why:"Widths vary; the point size is a height measure of the body."}
    ]},
    {id:"d1u5-l2-x5", after:2, type:"spot", q:"A student wrote these definitions. Tap the ones that are **wrong**.", ask:"wrong", parts:[
      {t:"The stem is the main upright stroke.", flag:false, why:"True: a stem is the main vertical stroke, as in H and l."},
      " ",
      {t:"The counter is the curved stroke around a space.", flag:true, why:"That is the bowl. The counter is the space inside."},
      " ",
      {t:"The bowl is a curve that goes around a space.", flag:false, why:"True: b, d, o and p have bowls."},
      " ",
      {t:"The baseline is the top of the small letters.", flag:true, why:"That is the x-height. The baseline is the line letters stand on."},
      " ",
      {t:"Descenders drop below the baseline.", flag:false, why:"True: as in g, p and y."}
    ]},
    {id:"d1u5-l2-x6", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 120"><path class="d-inkf" fill-rule="evenodd" d="M105.8 61 A32.9 37.1 0 1 0 40 61 A32.9 37.1 0 1 0 105.8 61 Z M93.8 51.2 A23.1 30.1 -25 1 0 52 70.8 A23.1 30.1 -25 1 0 93.8 51.2 Z"/><path class="d-inkf" fill-rule="evenodd" d="M274.4 61 A32.2 37.1 0 1 0 210 61 A32.2 37.1 0 1 0 274.4 61 Z M259.7 61 A17.5 33.6 0 1 0 224.7 61 A17.5 33.6 0 1 0 259.7 61 Z"/><text x="76" y="114" text-anchor="middle" font-weight="bold">A</text><text x="244" y="114" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two letters o. In A the thin parts are at the top left and bottom right, so the thickening leans. In B the sides are very thick and the top and bottom hair-thin.", cap:"Two letters o.", q:"Which description fits these two letters o?", options:[
      {t:"A has angled stress; B has vertical stress and higher contrast", ok:true, why:"A’s thin parts lean; B’s thin parts are straight above and below, with a big thick–thin difference."},
      {t:"A has vertical stress; B has angled stress", why:"A line through A’s thin parts leans; through B’s it stands straight up."},
      {t:"Both have no stroke contrast", why:"Both have thick and thin parts; B very strongly."},
      {t:"They differ only in weight: B is simply a heavier, bolder version of A", why:"They differ in the direction of the thick parts and in contrast, not only thickness."}
    ]},
    {id:"d1u5-l2-x7", after:4, type:"mcq", q:"A pharmacy prints dose labels like “Take 1 tablet” and codes like “IL-10”. Which typeface feature matters most here?", options:[
      {t:"Clearly different shapes for I, l and 1", ok:true, why:"Confusing these characters could cause a wrong dose or code."},
      {t:"Very high stroke contrast", why:"Hair-thin strokes can disappear at small label sizes."},
      {t:"A script style that looks friendly", why:"Script letters are harder to tell apart, especially at small sizes."},
      {t:"Closed apertures for a neat look", why:"Closed apertures make c, e and a more alike, which hurts clarity."}
    ]},
    {id:"d1u5-l2-x8", after:4, type:"sort", q:"Does each feature usually help or hurt clarity at **small sizes**?", buckets:["Usually helps","Usually hurts"], items:[
      {t:"A large x-height", b:0, why:"Bigger small letters stay clear when the text is small."},
      {t:"Open apertures", b:0, why:"Wide openings keep c, e and a from looking like o."},
      {t:"Hair-thin strokes", b:1, why:"Very thin lines can disappear at small sizes or low resolution."},
      {t:"Very heavy weight", b:1, why:"Heavy strokes fill the counters."},
      {t:"Different shapes for I, l and 1", b:0, why:"Look-alike characters become clear."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Anatomy walk", how:["Find three signs, labels or screens with text.","For each, photograph it and note: Is the x-height large or small? Are there serifs? Is the stroke contrast high or low?"]},
     {t:"The look-alike test", how:["Type “Il1 O0 rn m” in three typefaces on your phone or computer.","Which typeface would you trust for a password or a code? Write why, using this lesson’s words."]},
     {t:"Reflect", how:["Which part of a letter did you never notice before?","Where in your life do look-alike letters cause problems?"]}
   ], proof:"Answers from the anatomy explorer, a page of labeled handwriting on guidelines, and an order of five typefaces by how big they look."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. The type part compares x-heights and stroke contrast across the groups you meet in lesson 3."}],
   sources:[
     {t:"Google Fonts Knowledge glossary: x-height", url:"https://fonts.google.com/knowledge/glossary/x_height"},
     {t:"Butterick’s Practical Typography: Point size", url:"https://practicaltypography.com/point-size.html"}
   ]
  },
  /* ===================== LESSON 3 · Groups of typefaces ===================== */
  {id:"d1u5-l3", title:"Groups of typefaces", minutes:70,
   hook:{q:"Biologists sort animals into groups. Designers sort typefaces into groups too. How many groups is the “right” number?", options:["There is no single agreed system","Exactly nine, fixed by an international agreement","Two: serif and sans serif"], answer:0,
     reveal:"**There is no single agreed system.** In 1954 the French typographer Maximilien Vox proposed nine groups, and the international type association ATypI adopted a version of his system in 1962. In 2021, ATypI withdrew its support: the system covers only the Latin alphabet, and much new type doesn’t fit it. Designers still use groups every day, because they help you see, talk and choose. This lesson teaches the groups most designers use."},
   goals:[
     "Sort Latin typefaces into the main groups: serif, slab, sans serif, script, display and monospace",
     "Tell old-style, transitional and modern serifs apart by stress and contrast",
     "Tell grotesque, geometric and humanist sans serifs apart",
     "Explain why classification is a tool with limits, and how other writing systems group their type"
   ],
   learn:[
    {h:"Why sort typefaces?", body:[
      {lead:"There are many thousands of typefaces. Groups make them manageable."},
      "A **[[type-classification|type classification]]** sorts typefaces by what you can see: Do they have serifs? How much stroke contrast? Which stress? Are the shapes built from circles, or from handwriting? Each group also has a history, and lesson 4 tells it.",
      "Groups help in three ways. You can **talk** about type (“we need a humanist sans”). You can **choose** faster, because each group suits some jobs better. And you can **pair** typefaces, because two from very different groups often contrast well (lesson 6).",
      {table:[["Group","What to look for","In the Design Lab"],["Serif","Serifs; often thick and thin strokes","EB Garamond, Baskervville, Bodoni Moda"],["Slab serif","Heavy, block-shaped serifs","Zilla Slab"],["Sans serif","No serifs","Jost, Open Sans, Inter, Atkinson Hyperlegible"],["Script","Letters like handwriting, often joined","Pacifico"],["Display","Made for large sizes only","Bebas Neue"],["Monospace","Every character the same width","Red Hat Mono"]]}
    ]},
    {h:"Serifs in three ages", body:[
      "**Serif** typefaces are often split into three groups. They appeared in this order, but all three are still designed and used today.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-inkf" x="18" y="40" width="6.7" height="56"/><rect class="d-inkf" x="51.6" y="40" width="6.7" height="56"/><rect class="d-inkf" x="24.7" y="65.1" width="26.9" height="3.6"/><rect class="d-inkf" x="13" y="40" width="16.8" height="2.2"/><rect class="d-inkf" x="13" y="93.8" width="16.8" height="2.2"/><rect class="d-inkf" x="46.6" y="40" width="16.8" height="2.2"/><rect class="d-inkf" x="46.6" y="93.8" width="16.8" height="2.2"/><path class="d-inkf" fill-rule="evenodd" d="M101.7 77 A17.9 20.1 0 1 0 66 77 A17.9 20.1 0 1 0 101.7 77 Z M95.2 71.7 A12.5 16.3 -25 1 0 72.5 82.3 A12.5 16.3 -25 1 0 95.2 71.7 Z"/><rect class="d-inkf" x="128" y="40" width="6.7" height="56"/><rect class="d-inkf" x="161.6" y="40" width="6.7" height="56"/><rect class="d-inkf" x="134.7" y="65.1" width="26.9" height="3.6"/><rect class="d-inkf" x="123" y="40" width="16.8" height="2.2"/><rect class="d-inkf" x="123" y="93.8" width="16.8" height="2.2"/><rect class="d-inkf" x="156.6" y="40" width="16.8" height="2.2"/><rect class="d-inkf" x="156.6" y="93.8" width="16.8" height="2.2"/><path class="d-inkf" fill-rule="evenodd" d="M211 77 A17.5 20.1 0 1 0 176 77 A17.5 20.1 0 1 0 211 77 Z M205.1 75 A11.8 16.9 -10 1 0 181.9 79 A11.8 16.9 -10 1 0 205.1 75 Z"/><rect class="d-inkf" x="232" y="40" width="9.5" height="56"/><rect class="d-inkf" x="263.9" y="40" width="9.5" height="56"/><rect class="d-inkf" x="241.5" y="66.2" width="22.4" height="1.4"/><rect class="d-inkf" x="225.8" y="40" width="21.8" height="1.2"/><rect class="d-inkf" x="225.8" y="94.8" width="21.8" height="1.2"/><rect class="d-inkf" x="257.8" y="40" width="21.8" height="1.2"/><rect class="d-inkf" x="257.8" y="94.8" width="21.8" height="1.2"/><path class="d-inkf" fill-rule="evenodd" d="M319 77 A17.5 20.1 0 1 0 284 77 A17.5 20.1 0 1 0 319 77 Z M311 77 A9.5 18.2 0 1 0 292 77 A9.5 18.2 0 1 0 311 77 Z"/><path class="d-rose" d="M70 60 L98 96" stroke-width="1.5" stroke-dasharray="4 3"/><path class="d-rose" d="M188 56 L199 98" stroke-width="1.5" stroke-dasharray="4 3"/><path class="d-rose" d="M301.5 52 V100" stroke-width="1.5" stroke-dasharray="4 3"/><text x="58" y="128" text-anchor="middle" font-weight="bold">Old-style</text><text class="s" x="58" y="144" text-anchor="middle">angled stress</text><text x="168" y="128" text-anchor="middle" font-weight="bold">Transitional</text><text class="s" x="168" y="144" text-anchor="middle">almost upright</text><text x="280" y="128" text-anchor="middle" font-weight="bold">Modern</text><text class="s" x="280" y="144" text-anchor="middle">high contrast</text><text class="s" x="170" y="164" text-anchor="middle">Dashed lines show the stress.</text></svg>', alt:"Three pairs of letters H and o. Old-style: low contrast and an o whose stress leans strongly. Transitional: a little more contrast and stress that is almost upright. Modern: very thick stems, hair-thin crossbar and serifs, and an o with vertical stress.", cap:"Old-style, transitional and modern serifs."},
      {list:[
        "**[[old-style-serif|Old-style]]** (from the late 1400s): angled stress, gentle contrast and serifs that curve into the stem. They feel warm and bookish. Example: EB Garamond, based on type cut by Claude Garamont in the 1500s.",
        "**[[transitional-serif|Transitional]]** (1700s): the stress is closer to upright and the contrast stronger. They feel crisp and orderly. Example: Baskervville, based on John Baskerville’s type from the 1750s.",
        "**[[didone|Modern, or Didone]]** (late 1700s): upright stress, very thick stems and hair-thin lines. The name comes from two families of printers, **Did**ot in Paris and B**odon**i in Parma. They feel elegant and dramatic, and they suit large headlines, as on fashion magazines. Example: Bodoni Moda."
      ]}
    ]},
    {h:"Slab serifs", body:[
      "A **[[slab-serif|slab serif]]** has heavy, block-shaped serifs, often as thick as the stems, and little stroke contrast. Slabs appeared on English posters in the 1810s, when printers wanted type that shouted from walls. Many were called “Egyptian”, a fashionable name at the time with no real link to Egypt.",
      {fig:'<svg viewBox="0 0 340 140"><rect class="d-inkf" x="30" y="26" width="7.7" height="64"/><rect class="d-inkf" x="68.4" y="26" width="7.7" height="64"/><rect class="d-inkf" x="37.7" y="54.6" width="30.7" height="4.2"/><rect class="d-inkf" x="24.2" y="26" width="19.2" height="2.6"/><rect class="d-inkf" x="24.2" y="87.4" width="19.2" height="2.6"/><rect class="d-inkf" x="62.6" y="26" width="19.2" height="2.6"/><rect class="d-inkf" x="62.6" y="87.4" width="19.2" height="2.6"/><rect class="d-inkf" x="136" y="26" width="8.3" height="64"/><rect class="d-inkf" x="175" y="26" width="8.3" height="64"/><rect class="d-inkf" x="144.3" y="53.2" width="30.7" height="7"/><rect class="d-inkf" x="129.6" y="26" width="21.1" height="6.4"/><rect class="d-inkf" x="129.6" y="83.6" width="21.1" height="6.4"/><rect class="d-inkf" x="168.6" y="26" width="21.1" height="6.4"/><rect class="d-inkf" x="168.6" y="83.6" width="21.1" height="6.4"/><rect class="d-inkf" x="246" y="26" width="8.3" height="64"/><rect class="d-inkf" x="282.5" y="26" width="8.3" height="64"/><rect class="d-inkf" x="254.3" y="53.2" width="28.2" height="7"/><text x="54" y="118" text-anchor="middle" font-weight="bold">Serif</text><text x="160" y="118" text-anchor="middle" font-weight="bold">Slab serif</text><text x="268" y="118" text-anchor="middle" font-weight="bold">Sans serif</text><text class="s" x="170" y="136" text-anchor="middle">thin serifs · block serifs · no serifs</text></svg>', alt:"Three capital H letters. The first has thin serifs. The second has thick, block-shaped serifs as heavy as its strokes. The third has no serifs.", cap:"Serif, slab serif and sans serif."},
      "Slabs feel sturdy, mechanical and friendly. Typewriter type is often slab serif, as in Courier. Today slabs appear on signs, packaging and headlines. Example: Zilla Slab, made for the Mozilla organization."
    ]},
    {h:"Sans serifs: grotesque, geometric, humanist", body:[
      "A **[[sans-serif|sans serif]]** has no serifs. Early sans serifs in the 1800s looked so strange to printers that English type founders called them “grotesques”. Today designers split sans serifs into three main groups:",
      {fig:'<svg viewBox="0 0 340 160"><path class="d-ink" d="M80 52 C72 30 22 30 22 66 C22 102 72 102 80 80" stroke-width="11" fill="none"/><path class="d-ink" d="M184 46 A34 34 0 1 0 184 86" stroke-width="10" fill="none"/><path class="d-ink" d="M300 44 C288 28 248 30 246 66 C244 100 284 106 304 90" stroke-width="10" fill="none" stroke-linecap="butt"/><text x="52" y="124" text-anchor="middle" font-weight="bold">Grotesque</text><text class="s" x="52" y="140" text-anchor="middle">closed, even</text><text x="164" y="124" text-anchor="middle" font-weight="bold">Geometric</text><text class="s" x="164" y="140" text-anchor="middle">a perfect circle</text><text x="276" y="124" text-anchor="middle" font-weight="bold">Humanist</text><text class="s" x="276" y="140" text-anchor="middle">open, like a pen</text></svg>', alt:"Three letters c drawn as thick curves. The grotesque c curls in so its opening is narrow. The geometric c is part of a perfect circle. The humanist c has a wide opening and slightly varied stroke, like a letter written with a pen.", cap:"The letter c in three kinds of sans serif."},
      {list:[
        "**[[grotesque-sans|Grotesque]]** (also neo-grotesque): plain, even strokes and closed apertures. They feel neutral and modern. Examples: Akzidenz-Grotesk (1898) and Helvetica (1957); in the lab, Inter.",
        "**[[geometric-sans|Geometric]]**: built from circles, triangles and straight lines. They feel clean, bright and a little formal. Example: Futura (1927), by Paul Renner; in the lab, Jost.",
        "**[[humanist-sans|Humanist]]**: shapes that remember the pen, with open apertures and slight stroke contrast. They feel friendly and stay clear at small sizes. Examples: Edward Johnston’s lettering for the London Underground (1916) and Frutiger, first drawn for signs at Charles de Gaulle Airport in Paris in the 1970s; in the lab, Open Sans."
      ]}
    ]},
    {h:"Scripts, display, monospace and blackletter", body:[
      {list:[
        "**[[script-typeface|Script]]** typefaces look like handwriting or lettering with a pen or brush. Formal scripts look like elegant pen writing; casual scripts look like quick brush strokes. Use them for a few words, such as a name or a short title. Example: Pacifico.",
        "**[[display-typeface|Display]]** typefaces are made for large sizes only: headlines, posters, logos. Many are condensed, decorated or very heavy, and they become hard to read when small. Example: Bebas Neue, which has capitals only.",
        "**[[monospace-type|Monospace]]** typefaces give every character the same width, like a typewriter. Columns of numbers and lines of code line up. Example: Red Hat Mono.",
        "**[[blackletter]]** has dark, angular letters made with a broad pen. Gutenberg printed his Bible in it in the 1450s, and it was used for German printing into the 20th century. Today it often appears on newspaper titles and certificates."
      ]},
      {fig:'<svg viewBox="0 0 340 130"><text x="16" y="34" font-weight="bold">Proportional</text><text transform="translate(16 62) scale(1.5)">iiiii</text><text transform="translate(16 94) scale(1.5)">mmmmm</text><path class="d-rose" d="M60 48 V104" stroke-width="1.5" stroke-dasharray="4 3"/><text x="186" y="34" font-weight="bold">Monospace</text><text transform="translate(186 62) scale(1.5)" font-family="monospace">iiiii</text><text transform="translate(186 94) scale(1.5)" font-family="monospace">mmmmm</text><path class="d-rose" d="M260 48 V104" stroke-width="1.5" stroke-dasharray="4 3"/><text class="s" x="170" y="124" text-anchor="middle">Monospace: five i fill the room of five m.</text></svg>', alt:"Left, in a normal proportional typeface: five letters i make a short row and five letters m make a much longer row. Right, in a monospace typeface: five i letters and five m letters make rows of the same length.", cap:"Proportional and monospace widths."}
    ]},
    {h:"Sort the lab’s typefaces", body:[
      {h:"Your turn 1"},
      "Use what you have learned on real typefaces. In the Type tester, each typeface shows its group under its name. To guess first, tap **Hide group labels** before you start.",
      {lab:"design", tool:"type", task:"d1u5-l3-s1", textLabel:"Your brief", t:"Your turn 1: sort the lab’s typefaces",
       prompt:"In the Type tester, tap Hide group labels. Look at each of the twelve Latin typefaces and write the group you think it belongs to and the feature that told you. Then tap Show group labels, check, and count how many you got right.",
       text:"**Sort the lab’s typefaces.**\n\n**Steps:**\nFirst, open the **Type tester** with **English** selected. Set the size to about 32 px.\nThen tap **Hide group labels** (just above the row of typefaces). The groups disappear from the row and from the line above the preview.\nNext, tap each of the twelve typefaces in the row, one by one. For each one, write: the name, **your guess** of the group (serif, slab, sans serif, script, display, monospace), and **one feature** you saw (for example: “hair-thin lines”, “block serifs”, “all letters the same width”).\nFinally, tap **Show group labels** and read them. Count your correct guesses. For any you got wrong, write which feature you missed.\n\nFor serifs and sans serifs, try to go one step further: old-style, transitional or modern? Grotesque, geometric or humanist?",
       rubric:["I looked at all twelve Latin typefaces","I wrote a guess before reading each label","I named one visible feature for each typeface","I checked my guesses and counted the correct ones","I tried the finer groups for serifs and sans serifs"]},
      "A table of the twelve, with the feature to look for, is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**The twelve typefaces, and what gives each one away.**",
      {table:[["Typeface","Group: what to look for"],["EB Garamond","Old-style serif: angled stress, small x-height"],["Baskervville","Transitional serif: sharper contrast, upright stress"],["Bodoni Moda","Modern serif: hair-thin lines, heavy stems"],["Zilla Slab","Slab serif: block serifs"],["Jost","Geometric sans: round o, pointed letters"],["Open Sans","Humanist sans: open c and e"],["Inter","Grotesque sans: even, neutral strokes"],["Atkinson Hyperlegible","Sans for legibility: very different I, l and 1 (type Il1 in Your own text)"],["Red Hat Mono","Monospace: wide i, narrow m"],["Pacifico","Script: joined, brush-like letters"],["Bebas Neue","Display: tall narrow capitals only"],["Comic Relief","Casual: hand-drawn, uneven letters"]]},
      "Eight or more right is a strong start. The finer serif groups are the hardest to tell apart. Atkinson Hyperlegible and Comic Relief don’t fit neatly into one group: many typefaces mix features."
    ]},
    {h:"Beyond the Latin alphabet", body:[
      "The groups above were made for the Latin alphabet. Other writing systems have their own long traditions and their own names.",
      {fig:'<svg viewBox="0 0 340 160"><path class="d-inkf" d="M24 58 H104 L112 50 L116 62 L104 64 H24 Z"/><rect class="d-inkf" x="58" y="22" width="12" height="104"/><path class="d-inkf" d="M58 22 L72 18 L70 30 Z"/><rect class="d-inkf" x="196" y="54" width="104" height="12"/><rect class="d-inkf" x="242" y="22" width="12" height="104"/><text x="70" y="146" text-anchor="middle" font-weight="bold">Mincho style</text><text x="248" y="146" text-anchor="middle" font-weight="bold">Gothic style</text></svg>', alt:"Two versions of a simple cross-shaped Japanese character made of one horizontal and one vertical stroke. In the Mincho style, the horizontal stroke is thin and ends in a small triangle, and the vertical stroke is thick. In the Gothic style, both strokes have the same even thickness.", cap:"The character 十 (ten) drawn in two Japanese styles."},
      {list:[
        "**Japanese and Chinese:** the two big groups are **Mincho** (in China, Song) and **Gothic** (in China, Hei). Mincho has thin horizontal strokes, thick vertical strokes and small triangles at stroke ends, which come from the brush; it works like a serif for books. Gothic has even strokes and works like a sans serif for signs and screens.",
      ]},
      "The lab’s 日本語 button shows Noto Sans JP, a Gothic-style Japanese typeface."
    ]},
    {h:"Arabic and Devanagari styles", body:[
      {list:[
        "**Arabic:** styles of calligraphy are the main groups. **Naskh** is the most common style for printed text. **Kufic** is angular and was used in early manuscripts and on buildings. **Thuluth** is large and flowing, for titles and architecture. **Nastaliq**, with its sloping lines, is used especially for Persian and Urdu.",
        "**Devanagari** (used for Hindi, Marathi, Nepali and other languages): most letters hang from a line across the top. Typefaces differ in stroke contrast and in how round or angular the letters are."
      ]},
      "In the Type tester, the buttons 日本語, العربية and हिन्दी show the lab’s Noto typefaces for these scripts. Unit 6 shows how to set them well."
    ]},
    {h:"Type safari", body:[
      {h:"Your turn 2"},
      "Find the groups in the world around you. Use your phone camera on a walk, in a shop or at home. This works best on another day, when you are out anyway; you can come back to the check later. Don’t photograph people or personal details.",
      {ol:[
        "Photograph text that matches as many of these as you can: **old-style or transitional serif**, **modern serif**, **slab serif**, **sans serif**, **script**, **display**, **monospace**. Six is a good result.",
        "Under each photo, write the group and the feature that told you.",
        "Mark one photo you weren’t sure about, and write why.",
        "Write one sentence: which group did you see most often, and where?"
      ]},
      "A model list is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Old-style serif: the text inside a paperback novel. Angled stress in the o, small x-height.\n2. Modern serif: a fashion magazine title. Very thick and hair-thin strokes.\n3. Slab serif: a hardware store sign. Block serifs as thick as the letters.\n4. Sans serif (grotesque): a bus stop timetable. Plain, even letters.\n5. Script: a bakery’s name on a paper bag. Joined letters like brush writing.\n6. Display: a cinema poster headline. Tall, narrow capitals.\n7. Monospace: a shop receipt. The prices line up in columns.\nNot sure: a phone app’s buttons. No serifs, but I couldn’t tell grotesque from humanist.\nMost common: sans serif, on signs, screens and packaging.", label:"Model answer to Your turn 2"},
      "Most people find that **sans serifs are everywhere** on signs, screens and packaging, while **serifs** appear most in books and newspapers. Receipts are a good place to find monospace, because they were printed by machines that gave every character the same width."
    ]},
    {h:"One word, four groups", body:[
      {h:"Your turn 3"},
      "Draw the differences yourself. You need paper, a pencil and a thick marker. You can also draw in **ibisPaint X** on a new layer.",
      {ol:[
        "Write the word **HOTEL** in capitals four times, one above the other, with the marker. Keep the letters plain and even: that is your **sans serif**.",
        "On the second word, add **thin serifs**: small lines at the ends of each stroke.",
        "On the third word, add **slab serifs**: thick blocks, as heavy as the letters.",
        "Draw the fourth word **condensed**: narrower letters, taller and heavier. That is a **display** style.",
        "Write next to each word one place where it might appear, such as a sign, a book cover or a poster."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-inkf" x="16" y="10" width="3.9" height="30"/><rect class="d-inkf" x="33.1" y="10" width="3.9" height="30"/><rect class="d-inkf" x="19.9" y="22.8" width="13.2" height="3.3"/><text class="s" x="60" y="40">plain sans: a modern hotel sign</text><rect class="d-inkf" x="16" y="62" width="3.6" height="30"/><rect class="d-inkf" x="34" y="62" width="3.6" height="30"/><rect class="d-inkf" x="19.6" y="75.4" width="14.4" height="2"/><rect class="d-inkf" x="13.3" y="62" width="9" height="1.2"/><rect class="d-inkf" x="13.3" y="90.8" width="9" height="1.2"/><rect class="d-inkf" x="31.3" y="62" width="9" height="1.2"/><rect class="d-inkf" x="31.3" y="90.8" width="9" height="1.2"/><text class="s" x="60" y="92">thin serifs: a book cover</text><rect class="d-inkf" x="16" y="114" width="3.9" height="30"/><rect class="d-inkf" x="34.3" y="114" width="3.9" height="30"/><rect class="d-inkf" x="19.9" y="126.8" width="14.4" height="3.3"/><rect class="d-inkf" x="13" y="114" width="9.9" height="3"/><rect class="d-inkf" x="13" y="141" width="9.9" height="3"/><rect class="d-inkf" x="31.3" y="114" width="9.9" height="3"/><rect class="d-inkf" x="31.3" y="141" width="9.9" height="3"/><text class="s" x="60" y="144">slab serifs: a roadside motel</text><rect class="d-inkf" x="22" y="158" width="6.4" height="46"/><rect class="d-inkf" x="34.9" y="158" width="6.4" height="46"/><rect class="d-inkf" x="28.4" y="177.3" width="6.4" height="5.5"/><text class="s" x="60" y="196">condensed: a poster</text><text class="s" x="60" y="212">headline</text></svg>', alt:"Four capital H letters in a column: plain sans serif, with thin serifs, with thick slab serifs, and tall and narrow. Next to each, a place where it might appear: a modern hotel sign, a book cover, a roadside motel, a poster headline.", cap:"Model answer to Your turn 3, shown with the H of HOTEL."},
      "**What to notice in Your turn 3.** Adding serifs changes the voice: the thin serifs look more traditional and formal, the slabs sturdier and louder. The condensed version takes less width and feels urgent. Nothing changed in the word itself, only the letter shapes."
    ]},
    {h:"Groups are tools, not laws", body:[
      "Classification has limits:",
      {list:[
        "**Borders are blurry.** Many typefaces mix features: a sans serif with a little stroke contrast, a slab with curved serifs. Designers argue about where some belong.",
        "**Systems differ.** Vox’s 1954 system had nine groups with French names, such as *Garalde* for old-style (from Garamont and Aldus) and *Didone* for modern. Other systems have more groups or fewer.",
        "**It was made for one alphabet.** That is why ATypI withdrew its support in 2021. Arabic, Japanese, Devanagari and other scripts need their own groups."
      ]},
      {key:"Use groups to see and talk about type. Then judge each typeface by how it looks and works for the job."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking every typeface fits exactly one group","Many mix features; describe what you see"],["Using a display or script typeface for paragraphs","Keep them for a few large words"],["Calling every serif typeface “Times”","Look at stress and contrast: old-style, transitional or modern"],["Using Latin groups to judge other scripts","Learn each script’s own styles, such as Naskh or Mincho"],["Choosing monospace for normal reading text","Monospace is for code, tables and special effects"]]}
    ]},
    {h:"Key words", body:[
      {terms:["type-classification","old-style-serif","transitional-serif","didone","slab-serif","blackletter"]}
    ]},
    {h:"More key words", body:[
      {terms:["grotesque-sans","geometric-sans","humanist-sans","script-typeface","display-typeface","monospace-type"]}
    ]}
   ],
   try:[
    {id:"d1u5-l3-x1", after:1, type:"match", q:"Match each serif group to its main features.", pairs:[
      ["Old-style","Angled stress, gentle contrast","Like writing with a broad pen held at an angle."],
      ["Transitional","Stress almost upright, sharper contrast","Between old-style and modern."],
      ["Modern (Didone)","Upright stress, hair-thin lines next to heavy stems","The strongest contrast of the three."]
    ]},
    {id:"d1u5-l3-x2", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-inkf" x="40" y="24" width="7.2" height="60"/><rect class="d-inkf" x="76" y="24" width="7.2" height="60"/><rect class="d-inkf" x="47.2" y="50.8" width="28.8" height="3.9"/><rect class="d-inkf" x="34.6" y="24" width="18" height="2.4"/><rect class="d-inkf" x="34.6" y="81.6" width="18" height="2.4"/><rect class="d-inkf" x="70.6" y="24" width="18" height="2.4"/><rect class="d-inkf" x="70.6" y="81.6" width="18" height="2.4"/><rect class="d-inkf" x="140" y="24" width="7.8" height="60"/><rect class="d-inkf" x="176.6" y="24" width="7.8" height="60"/><rect class="d-inkf" x="147.8" y="49.5" width="28.8" height="6.6"/><rect class="d-inkf" x="134" y="24" width="19.8" height="6"/><rect class="d-inkf" x="134" y="78" width="19.8" height="6"/><rect class="d-inkf" x="170.6" y="24" width="19.8" height="6"/><rect class="d-inkf" x="170.6" y="78" width="19.8" height="6"/><rect class="d-inkf" x="240" y="24" width="10.2" height="60"/><rect class="d-inkf" x="274.2" y="24" width="10.2" height="60"/><rect class="d-inkf" x="250.2" y="52" width="24" height="1.5"/><rect class="d-inkf" x="233.4" y="24" width="23.4" height="1.3"/><rect class="d-inkf" x="233.4" y="82.7" width="23.4" height="1.3"/><rect class="d-inkf" x="267.6" y="24" width="23.4" height="1.3"/><rect class="d-inkf" x="267.6" y="82.7" width="23.4" height="1.3"/><text x="62" y="108" text-anchor="middle" font-weight="bold">A</text><text x="162" y="108" text-anchor="middle" font-weight="bold">B</text><text x="264" y="108" text-anchor="middle" font-weight="bold">C</text></svg>', alt:"Three capital H letters. A has thin serifs. B has thick block serifs and an even stroke. C has very thick stems, a hair-thin crossbar and hair-thin serifs.", cap:"Three letters H.", q:"Which letter is a **slab serif**?", options:[
      {t:"A", why:"A has thin serifs, like an old-style or transitional serif."},
      {t:"B", ok:true, why:"B’s serifs are heavy blocks, as thick as its strokes."},
      {t:"C", why:"C has hair-thin serifs and high contrast: a modern serif."},
      {t:"None of them", why:"B has the block-shaped serifs of a slab."}
    ]},
    {id:"d1u5-l3-x3", after:3, type:"sort", q:"Is each sans serif description **grotesque**, **geometric** or **humanist**?", buckets:["Grotesque","Geometric","Humanist"], items:[
      {t:"The o is a perfect circle and the A is a sharp triangle", b:1, why:"Shapes built from circles and triangles are geometric."},
      {t:"Open c and e, with a slight thick and thin, like pen writing", b:2, why:"Pen-like shapes and open apertures are humanist."},
      {t:"Plain, even strokes; the ends of c curl in", b:0, why:"Even strokes and closed apertures are typical of grotesques."},
      {t:"Futura, from 1927", b:1, why:"Futura is the classic geometric sans."},
      {t:"Helvetica, from 1957", b:0, why:"Helvetica is a neo-grotesque."},
      {t:"Johnston’s London Underground lettering, from 1916", b:2, why:"It is an early humanist sans."}
    ]},
    {id:"d1u5-l3-x4", after:4, type:"mcq", q:"A shop prints receipts where prices must line up in a column. Which group of typeface was made for this?", options:[
      {t:"Script", why:"Script letters vary in width and join up, so columns won’t line up."},
      {t:"Monospace", ok:true, why:"Every character takes the same width, so digits line up."},
      {t:"Display", why:"Display typefaces are for large headlines."},
      {t:"Blackletter", why:"Blackletter is dark and angular, not made for even columns."}
    ]},
    {id:"d1u5-l3-x5", after:4, type:"mcq", q:"Why is a display typeface such as Bebas Neue a poor choice for a long paragraph?", options:[
      {t:"It is made for large sizes; long text in it tires the eye", ok:true, why:"Display faces trade comfort in long text for impact at large sizes."},
      {t:"Display typefaces may not legally be used for paragraphs under most licenses", why:"It is a design problem, not a legal one."},
      {t:"It has too many weights to choose from", why:"Bebas Neue has a single weight."},
      {t:"Its x-height is too small to see", why:"Bebas Neue has capitals only; the problem is the long run of tall, narrow capitals."}
    ]},
    {id:"d1u5-l3-x6", after:13, type:"mcq", q:"Why did ATypI withdraw its support for the Vox-ATypI classification in 2021?", options:[
      {t:"It covers only the Latin alphabet", ok:true, why:"The association said it no longer fit its global work."},
      {t:"Computers can now classify typefaces automatically", why:"That was not the reason given."},
      {t:"Serif typefaces are no longer designed", why:"Serif typefaces are still designed and widely used."},
      {t:"It had too few groups for sans serifs only", why:"The main reason was that it was limited to Latin type."}
    ]},
    {id:"d1u5-l3-x7", after:8, type:"match", q:"Match each style to its writing system and use.", pairs:[
      ["Mincho","Japanese, often for book text","Thin horizontals and thick verticals, from the brush."],
      ["Gothic (Japanese)","Japanese, even strokes for signs and screens","It works like a sans serif."],
      ["Naskh","Arabic, the usual style for printed text","Clear, rounded, used in most books."],
      ["Nastaliq","Persian and Urdu, with sloping lines","Its words slope down toward the baseline."]
    ]},
    {id:"d1u5-l3-x8", after:14, type:"mcq", q:"A typeface has no serifs but a slight thick and thin in its strokes, like pen writing. Two designers disagree: one says “humanist sans”, the other “it doesn’t fit any group”. What is the best response?", options:[
      {t:"Describe what you see; the label matters less", ok:true, why:"Groups are tools; many typefaces mix features."},
      {t:"Look up the one correct group in the official world list", why:"There is no single official system any more."},
      {t:"It must be a serif, because it has contrast", why:"Contrast doesn’t make serifs; this typeface has none."},
      {t:"Stop using it, because typefaces outside a group are badly designed", why:"Mixing features is common and often deliberate."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Group your own apps", how:["Open three apps you use every day.","Note which group each uses for its main text and its headings. Are they all sans serif?"]},
     {t:"A bookshelf check", how:["Open three books or magazines.","Find one old-style, one transitional or modern, and one sans serif. Which kind is most common for long text in print?"]},
     {t:"Reflect", how:["Which group was hardest to spot?","Which feature now helps you most: serifs, contrast, stress or shape?"]}
   ], proof:"A table of the twelve lab typefaces with your guesses, six or more photos of type groups with notes, and a hand-drawn word in four styles."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Read the part “Font Categories”: blackletter, humanist, old style, transitional, modern, Egyptian (slab serif) and sans serif."}],
   sources:[
     {t:"ATypI: ATypI de-adopted the Vox-ATypI typeface classification system (2021)", url:"https://atypi.org/2021/04/27/atypi-de-adopted-the-vox-atypi-typeface-classification-system/"},
     {t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"}
   ]
  },
  /* ===================== LESSON 4 · How type got its shapes ===================== */
  {id:"d1u5-l4", title:"How type got its shapes", minutes:80,
   hook:{q:"Why do so many serif typefaces have thick and thin strokes?", options:["Type kept the thick and thin strokes of the tools used to write letters","Printers made some strokes thin on purpose, to save expensive ink","Thin strokes were added in the 1900s, when designers wanted type to look modern"], answer:0,
     reveal:"**Type kept the marks of the tools.** A pen with a broad, flat tip makes thick and thin strokes on its own, depending on the direction you move it. The first printers copied the best handwriting of their time, so their type kept those shapes, and many typefaces still do. This lesson follows the tools: brush, chisel, pen, metal, light and pixels."},
   goals:[
     "Explain how the brush, the broad pen and the pointed pen shaped letters",
     "Describe how metal type was made, and how printing spread",
     "Connect the groups from lesson 3 to the tools and times that made them",
     "Explain how screens changed type, and give examples from several writing systems"
   ],
   learn:[
    {h:"Tools leave marks", body:[
      {lead:"Every letter shape remembers a tool, even when it is drawn on a computer."},
      "Type designers today work with outlines on a screen. But most typefaces still follow shapes that were first made by a hand holding a tool. Once you know the tools, the groups from lesson 3 make sense.",
      {table:[["Tool","What it leaves in letters"],["Flat brush and chisel","Capitals with serifs, carved in stone"],["Broad pen","Thick and thin strokes, angled stress"],["Pointed pen and engraving","Strong contrast, upright stress"],["Metal type","Exact, repeatable letters"],["Pixels","Square steps, then the need for clear shapes on screens"]]}
    ]},
    {h:"The brush and the chisel", body:[
      "The Roman capitals we use come from inscriptions in stone. A famous example is the base of Trajan’s Column in Rome, from the year 113. Its capitals have serifs, gentle thick and thin strokes, and careful proportions.",
      "Where did the serifs come from? In 1968 Edward Catich, a priest and sign painter, argued that the letters were first painted on the stone with a flat brush, then carved. The brush made the serifs and the thick and thin. Other historians think the chisel itself explains them. The question isn’t fully settled.",
      "Romans wrote everyday text with other, quicker hands. Our small letters came much later. Around the year 800, scribes in Charlemagne’s empire developed a clear, round book hand, the **[[carolingian-minuscule|Carolingian minuscule]]**. Most of our lowercase letters still follow its shapes."
    ]},
    {h:"The broad pen", body:[
      "For centuries, European scribes wrote with a quill or reed cut to a flat, **[[broad-nib-pen|broad nib]]**. They held it at one angle. When the pen moves along the edge, the line is thin; when it moves across the edge, the line is thick.",
      {fig:'<svg viewBox="0 0 340 190"><g transform="translate(40 30) rotate(-30)"><rect class="d-gold" x="-14" y="-3" width="28" height="6" stroke-width="2"/></g><path class="d-soft" d="M40 30 L20 66" stroke-width="1.5" stroke-dasharray="3 3"/><text class="s" x="60" y="26">pen held</text><text class="s" x="60" y="40">at an angle</text><path class="d-inkf" fill-rule="evenodd" d="M210.2 102 A45.1 50.9 0 1 0 120 102 A45.1 50.9 0 1 0 210.2 102 Z M193.8 88.6 A31.7 41.3 -25 1 0 136.4 115.4 A31.7 41.3 -25 1 0 193.8 88.6 Z"/><path class="d-rose" d="M126 60 L210 160" stroke-width="2" stroke-dasharray="5 4"/><text x="170" y="182" text-anchor="middle" font-weight="bold">Thin where the pen moves along its edge</text><path class="d-ink" d="M254 96 L304 67" stroke-width="3"/><path class="d-ink" d="M262 108 L286 150" stroke-width="12"/><text class="s" x="282" y="56" text-anchor="middle">along the edge: thin</text><text class="s" x="300" y="166" text-anchor="middle">across: thick</text></svg>', alt:"A small flat pen tip drawn at an angle of about 30 degrees. Next to it a large o whose thin parts are at top left and bottom right, with a dashed line through them that leans backward. On the right, a thin line drawn in the same direction as the pen edge, labeled along the edge: thin, and a thick stroke drawn across that direction, labeled across: thick.", cap:"How a broad pen makes angled stress."},
      "This is why old-style letters have **angled stress**: the thinnest parts of the o are where the pen moved along its edge, at the top left and bottom right, so a line through them leans. The broad pen made two very different book hands:",
      {list:[
        "**Blackletter** in northern Europe from about the 1100s: narrow, dark and angular, which saved space on expensive parchment.",
        "**Humanist** writing in Italy in the 1400s: scholars copied the round Carolingian hand from old manuscripts, thinking it was ancient. It became the model for the first roman type."
      ]}
    ]},
    {h:"Metal type", body:[
      "Around 1450 in Mainz, Johannes Gutenberg combined several inventions into a printing system for the Latin alphabet: metal type cast in a hand mold, an oil-based ink and a press. His Bible, printed in the mid-1450s, uses blackletter.",
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-soft" x="14" y="20" width="56" height="90" rx="3" stroke-width="2"/><path class="d-inkf" d="M30 30 H54 V40 H46 V58 H38 V40 H30 Z"/><text x="42" y="132" text-anchor="middle" font-weight="bold">1 Punch</text><text class="s" x="42" y="148" text-anchor="middle">steel</text><path class="d-ink" d="M76 64 H94" stroke-width="2" marker-end="url(#m4a)"/><rect class="d-gold" x="100" y="40" width="56" height="56" rx="3" stroke-width="2"/><path class="d-panel" d="M116 52 H140 V62 H132 V80 H124 V62 H116 Z" stroke-width="1.5"/><text x="128" y="132" text-anchor="middle" font-weight="bold">2 Matrix</text><text class="s" x="128" y="148" text-anchor="middle">copper</text><path class="d-ink" d="M162 64 H180" stroke-width="2" marker-end="url(#m4a)"/><rect class="d-lup" x="186" y="30" width="56" height="76" rx="3" stroke-width="2"/><text class="s" x="214" y="72" text-anchor="middle">pour</text><text class="s" x="214" y="86" text-anchor="middle">metal</text><text x="214" y="132" text-anchor="middle" font-weight="bold">3 Mold</text><text class="s" x="214" y="148" text-anchor="middle">hot metal</text><path class="d-ink" d="M248 64 H266" stroke-width="2" marker-end="url(#m4a)"/><rect class="d-soft" x="276" y="40" width="44" height="70" stroke-width="2"/><path class="d-inkf" d="M286 40 H310 V30 H302 V18 H294 V30 H286 Z" transform="translate(0 0)"/><text x="298" y="132" text-anchor="middle" font-weight="bold">4 Type</text><text class="s" x="298" y="148" text-anchor="middle">one letter</text><text class="s" x="170" y="178" text-anchor="middle">One punch could make thousands of identical letters.</text><defs><marker id="m4a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs></svg>', alt:"Four steps with arrows. 1 Punch: a raised letter shape cut on the end of a steel bar. 2 Matrix: the letter shape pressed into a copper block. 3 Mold: metal is poured in by hand. 4 Type: a small metal block with the raised letter on top.", cap:"How metal type was made, from punch to finished letter."},
      "A **[[punchcutting|punchcutter]]** carved each letter, backward, on the end of a steel bar. That punch was struck into copper to make a **matrix**, which was fitted into a hand mold, and the type was cast in it again and again. A typeface was now a set of tools that could print thousands of identical letters.",
      "Movable type was older in East Asia. Around the 1040s, Bi Sheng in China made type from baked clay, and in 1377 Korean printers made *Jikji*, the oldest surviving book printed with metal [[movable-type|movable type]]. Unit 2 tells that story.",
      "In Venice, printers soon replaced blackletter with lighter letters based on humanist writing. Nicolas Jenson’s **[[roman-type|roman]]** type of 1470 is still admired. In 1501 Aldus Manutius and Francesco Griffo added the first italic type. In Paris in the 1530s and 1540s, Claude Garamont cut romans so good that many typefaces still carry his name."
    ]},
    {h:"Sharper tools, sharper letters", body:[
      "In the 1700s, tools and taste changed. Writing masters taught elegant handwriting with a flexible, **[[pointed-pen|pointed pen]]**: press harder and the two halves of the nib spread to make a thick stroke; press lightly for a hairline. Copperplate engraving could cut lines thinner than any punch.",
      {fig:'<svg viewBox="0 0 340 170"><path class="d-inkf" fill-rule="evenodd" d="M112.8 67 A40.4 45.6 0 1 0 32 67 A40.4 45.6 0 1 0 112.8 67 Z M98.1 55 A28.4 37 -25 1 0 46.7 79 A28.4 37 -25 1 0 98.1 55 Z"/><path class="d-inkf" fill-rule="evenodd" d="M301.1 67 A39.6 45.6 0 1 0 222 67 A39.6 45.6 0 1 0 301.1 67 Z M283.1 67 A21.5 41.3 0 1 0 240.1 67 A21.5 41.3 0 1 0 283.1 67 Z"/><path class="d-rose" d="M40 46 L112 118" stroke-width="1.5" stroke-dasharray="4 3"/><path class="d-rose" d="M261.6 40 V120" stroke-width="1.5" stroke-dasharray="4 3"/><text x="72" y="146" text-anchor="middle" font-weight="bold">Broad pen</text><text class="s" x="72" y="162" text-anchor="middle">thickness from the angle</text><text x="262" y="146" text-anchor="middle" font-weight="bold">Pointed pen</text><text class="s" x="262" y="162" text-anchor="middle">thickness from pressure</text></svg>', alt:"Left, an o made with a broad pen: thin parts at top left and bottom right, with a leaning dashed line through them. Right, an o in the pointed-pen style: hair-thin top and bottom, heavy sides, with a vertical dashed line through the thin parts.", cap:"Two pens, two ways of making thick and thin."},
      "Type followed. John Baskerville in England (1750s) made sharper, more upright letters, printed on smoother paper with blacker ink. Then Firmin Didot in Paris and Giambattista Bodoni in Parma pushed contrast to the limit: upright stress, hair-thin serifs and heavy stems. Those are the transitional and modern serifs from lesson 3."
    ]},
    {h:"The two-pencil pen", body:[
      {h:"Your turn 1"},
      "Feel how a broad pen makes stress. You need two pencils, tape or a rubber band, and paper.",
      {ol:[
        "Tape two sharp pencils side by side, with their points level. Together they act like a broad pen: two points, one edge.",
        "Hold them so the line between the two points leans at about 30 degrees, like the pen in the figure above. Keep this angle the whole time. Don’t turn your wrist.",
        "Draw a row of letters **o**, then a row of **n**, then the word **minimum**.",
        "Shade in the space between the two pencil lines, so each stroke becomes solid.",
        "Draw an o once more, this time turning the pencils as you go. Compare the two. Photograph the page."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {fig:'<svg viewBox="0 0 340 150"><path class="d-inkf" fill-rule="evenodd" d="M85.8 61 A32.9 37.1 0 1 0 20 61 A32.9 37.1 0 1 0 85.8 61 Z M73.8 51.2 A23.1 30.1 -25 1 0 32 70.8 A23.1 30.1 -25 1 0 73.8 51.2 Z"/><path class="d-inkf" fill-rule="evenodd" d="M169.8 61 A32.9 37.1 0 1 0 104 61 A32.9 37.1 0 1 0 169.8 61 Z M157.8 51.2 A23.1 30.1 -25 1 0 116 70.8 A23.1 30.1 -25 1 0 157.8 51.2 Z"/><rect class="d-inkf" x="196" y="44" width="9" height="52"/><rect class="d-inkf" x="232" y="54" width="9" height="42"/><rect class="d-inkf" x="268" y="54" width="9" height="42"/><path class="d-ink" d="M200 60 C204 42 236 40 236 58 M236 60 C240 42 272 40 272 58" stroke-width="3" fill="none"/><text x="96" y="124" text-anchor="middle" font-weight="bold">o, o: angled stress</text><text x="236" y="124" text-anchor="middle" font-weight="bold">m: thick downstrokes</text><text class="s" x="170" y="144" text-anchor="middle">With a fixed pen angle, every o gets the same stress.</text></svg>', alt:"Two letters o whose thin parts are at top left and bottom right, and a letter m drawn with thick downstrokes and thinner joins.", cap:"Model answer to Your turn 1."},
      "**What to notice in Your turn 1.** With a fixed angle, every o gets its thin parts in the same two places, top left and bottom right. That is **angled stress**, and you made it without trying. Downstrokes come out thick, and the joins in n and m come out thinner. When you turned the pencils, the stress disappeared or wandered. Old-style typefaces such as EB Garamond keep this pen logic in every letter."
    ]},
    {h:"Posters, machines and modern sans", body:[
      "In the 1800s, factories, trains and shops needed advertising. Printers wanted letters that shouted from walls, so they made new kinds of type:",
      {list:[
        "**Fat faces** (around 1810): modern serifs made extremely heavy.",
        "**Slab serifs** (1810s) and the first printing type in **sans serif**, from William Caslon IV’s London foundry in or before 1816.",
        "**Wood type** for huge poster letters, which was cheaper and lighter than metal at large sizes."
      ]},
      "In the 1900s, designers looked for type for a new age. Edward Johnston drew a clear humanist sans for the London Underground (1916). Paul Renner’s geometric Futura (1927) shared the ideas of the [[bauhaus|Bauhaus]] you met in Unit 2. Helvetica (1957) became the neutral voice of companies and signs around the world. Machines such as the Linotype (from 1886) cast whole lines of metal type quickly, which made newspapers faster and cheaper."
    ]},
    {h:"Light, pixels and screens", body:[
      "From the 1950s to the 1980s, **[[phototypesetting]]** replaced metal: letters were film negatives, and light exposed them onto paper. Type could be any size, and it no longer had to fit a metal block.",
      "The first computer screens could show only coarse grids of dots. Their **[[bitmap-font|bitmap fonts]]** (Unit 2) had a separate drawing for each size. In the 1980s and 1990s, **[[outline-font|outline fonts]]**, in formats such as PostScript, TrueType and OpenType, described letters as curves that scale smoothly to any size.",
      {fig:'<svg viewBox="0 0 340 170"><g transform="translate(24 14)"><rect class="d-inkf" x="12" y="0" width="12" height="12"/><rect class="d-inkf" x="24" y="0" width="12" height="12"/><rect class="d-inkf" x="36" y="0" width="12" height="12"/><rect class="d-inkf" x="0" y="12" width="12" height="12"/><rect class="d-inkf" x="48" y="12" width="12" height="12"/><rect class="d-inkf" x="0" y="24" width="12" height="12"/><rect class="d-inkf" x="0" y="36" width="12" height="12"/><rect class="d-inkf" x="0" y="48" width="12" height="12"/><rect class="d-inkf" x="0" y="60" width="12" height="12"/><rect class="d-inkf" x="48" y="60" width="12" height="12"/><rect class="d-inkf" x="12" y="72" width="12" height="12"/><rect class="d-inkf" x="24" y="72" width="12" height="12"/><rect class="d-inkf" x="36" y="72" width="12" height="12"/><path class="d-soft" d="M0 0 H60 V84 H0 Z M12 0 V84 M24 0 V84 M36 0 V84 M48 0 V84 M0 12 H60 M0 24 H60 M0 36 H60 M0 48 H60 M0 60 H60 M0 72 H60" stroke-width="0.8"/></g><path class="d-ink" d="M260 34 C246 14 196 14 196 56 C196 98 246 98 260 78" stroke-width="13" fill="none"/><text x="54" y="128" text-anchor="middle" font-weight="bold">Bitmap</text><text class="s" x="54" y="144" text-anchor="middle">a grid of squares</text><text x="230" y="128" text-anchor="middle" font-weight="bold">Outline</text><text class="s" x="230" y="144" text-anchor="middle">smooth curves, any size</text></svg>', alt:"Left, a letter c made of filled squares on a 5 by 7 grid, with steps along its curve. Right, a smooth letter c drawn as a curve.", cap:"The same letter as a bitmap and as an outline."},
      "Screens were still coarse, so some typefaces were designed for them. In 1996 Matthew Carter drew **Verdana** and **Georgia** for Microsoft, with large x-heights, open shapes and wide spacing, so they stayed clear in a few pixels. Today’s sharp phone screens show almost any typeface well, and [[variable-font|variable fonts]] (2016) put a whole family in one file."
    ]},
    {h:"Brush, reed and headline", body:[
      "The same story of tools happened in other writing systems:",
      {list:[
        "**East Asia:** Chinese characters were written with a soft, pointed brush. Woodblock printers under the Song and Ming dynasties cut them in a more regular style, with thin horizontals, thick verticals and small triangles at stroke ends. That is the source of **Mincho** (Song) type.",
        "**Arabic:** scribes used a **qalam**, a reed pen cut at an angle. In the 900s, the calligrapher Ibn Muqla set rules of proportion for letters, measured in dots made by the pen’s own nib. Printed Naskh keeps those pen shapes, and letters change form depending on their neighbors.",
        "**Devanagari:** written with a broad pen, with a line across the top that joins the letters of a word. Type designers keep this headline and the pen’s thick and thin."
      ]},
      "In every case, good type respects the tool and the tradition it came from, even when it is drawn on a computer."
    ]},
    {h:"Find the tool in the lab", body:[
      {h:"Your turn 2"},
      "Look for the marks of the tools in three typefaces in the Type Studio.",
      {lab:"design", tool:"type", task:"d1u5-l4-s1", textLabel:"Your brief", t:"Your turn 2: find the tool",
       prompt:"Compare EB Garamond, Bodoni Moda and Jost in the Type Studio. For each, decide which tool its letters remember most (broad pen, pointed pen or drawing tools like a compass and ruler), and name the feature that shows it.",
       text:"**Find the tool.**\n\n**Steps:**\nFirst, open **Anatomy** and choose **EB Garamond**. Select **Bowl**. The lab colors the round part of the first b; it may color only the thicker part of the curve. Now look at the dark letters o and b in **Hobby** yourself: where is the curve thinnest?\nThen choose **Bodoni Moda** and look at the dark o and b again, not only the colored part. Where are the thin parts now? How thin are they?\nNext, open the **Type tester**, set the size to 48 px and look at **Jost**. Are there thick and thin strokes at all? Is the o round like a circle?\nFinally, write one line for each typeface: **the tool it remembers** and **the feature that shows it**.\n\nTools to choose from: a **broad pen** held at an angle, a **pointed pen** with pressure, or **drawing tools** such as a compass and ruler.",
       rubric:["I compared the bowls of EB Garamond and Bodoni Moda in Anatomy","I looked at Jost large in the Type tester","I named a tool for each of the three typefaces","I named a visible feature for each tool"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Typeface","Tool it remembers","The feature that shows it"],["EB Garamond","Broad pen","Angled stress: the thin parts of o and b lean"],["Bodoni Moda","Pointed pen and engraving","Upright stress and hair-thin strokes"],["Jost","Compass and ruler","Even strokes and an o that is nearly a circle"]]},
      "Jost, like Futura before it, was drawn with geometry in mind rather than a pen. That is why it feels built rather than written. The tool behind a typeface tells you a lot about its voice."
    ]},
    {h:"Draw a pixel letter", body:[
      {h:"Your turn 3"},
      "See why early screen type looked the way it did. You need squared paper, or draw your own grid. You can also use **ibisPaint X**: zoom in on a small canvas and draw square by square with a hard-edged brush.",
      {ol:[
        "Draw a grid **5 squares wide and 7 squares tall**. Fill in squares to make the letters **a**, **e** and **s**. Each letter must fit the grid.",
        "Draw a bigger grid, **10 wide and 14 tall**, and make the same three letters again.",
        "Compare: which letters were hardest at 5 × 7? What happened to the curves and the openings (apertures)?",
        "Photograph your grids."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 150"><g transform="translate(20 14)"><path class="d-soft" d="M0 0 H50 V70 H0 Z M10 0 V70 M20 0 V70 M30 0 V70 M40 0 V70 M0 10 H50 M0 20 H50 M0 30 H50 M0 40 H50 M0 50 H50 M0 60 H50" stroke-width="0.8"/><path class="d-inkf" d="M10 20 H40 V30 H10 Z M40 30 H50 V60 H40 Z M10 40 H40 V50 H10 Z M0 50 H10 V60 H0 Z M10 60 H40 V70 H10 Z"/></g><g transform="translate(100 14)"><path class="d-soft" d="M0 0 H50 V70 H0 Z M10 0 V70 M20 0 V70 M30 0 V70 M40 0 V70 M0 10 H50 M0 20 H50 M0 30 H50 M0 40 H50 M0 50 H50 M0 60 H50" stroke-width="0.8"/><path class="d-inkf" d="M10 20 H40 V30 H10 Z M0 30 H10 V60 H0 Z M40 30 H50 V40 H40 Z M10 40 H50 V50 H10 Z M10 60 H40 V70 H10 Z M40 60 H50 V70 H40 Z" /></g><g transform="translate(180 14)"><path class="d-soft" d="M0 0 H50 V70 H0 Z M10 0 V70 M20 0 V70 M30 0 V70 M40 0 V70 M0 10 H50 M0 20 H50 M0 30 H50 M0 40 H50 M0 50 H50 M0 60 H50" stroke-width="0.8"/><path class="d-inkf" d="M10 20 H50 V30 H10 Z M0 30 H10 V40 H0 Z M10 40 H40 V50 H10 Z M40 50 H50 V60 H40 Z M0 60 H40 V70 H0 Z"/></g><text x="45" y="106" text-anchor="middle" font-weight="bold">a</text><text x="125" y="106" text-anchor="middle" font-weight="bold">e</text><text x="205" y="106" text-anchor="middle" font-weight="bold">s</text><text class="s" x="170" y="132" text-anchor="middle">5 × 7: the curves become steps,</text><text class="s" x="170" y="146" text-anchor="middle">and the openings almost close.</text></svg>', alt:"Three small grids 5 squares wide and 7 tall with the letters a, e and s made of filled squares. The curves are steps, and the gaps inside e and a are only one square wide.", cap:"Model answer to Your turn 3: a, e and s on a 5 × 7 grid."},
      "**What to notice in Your turn 3.** At 5 × 7, curves become steps, and **e** and **a** fight for space: their counters and apertures shrink to a single square. On the larger grid, curves look smoother and the letters breathe. That is why type for early screens needed open shapes and large x-heights, and why Verdana and Georgia look the way they do."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking serifs were added for decoration","They came from tools: brush, chisel and pen"],["Saying Gutenberg invented movable type","He made a new system in Europe; movable type was older in East Asia"],["Assuming “modern” serifs are recent","“Modern” here means the late 1700s"],["Using fake “old” type with no link to a tool","Learn the tool behind a style before you imitate it"],["Thinking screen type no longer matters","Small sizes and low-quality screens still need clear shapes"]]}
    ]},
    {h:"Key words", body:[
      {terms:["carolingian-minuscule","broad-nib-pen","punchcutting","roman-type"]}
    ]},
    {h:"More key words", body:[
      {terms:["pointed-pen","phototypesetting","outline-font","bitmap-font"]},
      "Read more: Google Fonts Knowledge has a short lesson on [the history of Latin type](https://fonts.google.com/knowledge/history_of_type)."
    ]}
   ],
   try:[
    {id:"d1u5-l4-x1", after:2, type:"mcq", q:"You write an o with a broad, flat pen held at one fixed angle. What happens?", options:[
      {t:"The strokes are the same thickness everywhere", why:"A broad pen makes thick and thin strokes depending on direction."},
      {t:"Thin parts appear where the pen moves along its edge", ok:true, why:"The thin parts fall at the top left and bottom right, so the stress leans."},
      {t:"The stress becomes perfectly vertical", why:"Vertical stress comes from later tools such as the pointed pen."},
      {t:"The letter gets small serifs at each end, but no thick and thin contrast", why:"Contrast is the main effect of a broad pen."}
    ]},
    {id:"d1u5-l4-x2", after:3, type:"order", q:"Put the steps of making metal type in order.", items:[
      {t:"Carve the letter, backward, on the end of a steel punch", why:"The punch is the first tool, cut by hand."},
      {t:"Strike the punch into copper to make a matrix", why:"The matrix is the mold for one letter."},
      {t:"Put the matrix in a hand mold and pour in hot metal", why:"Casting makes the letter."},
      {t:"Set the cast letters in lines and print", why:"Finished type is arranged and printed."}
    ]},
    {id:"d1u5-l4-x3", after:3, type:"mcq", q:"Which statement about printing history is accurate?", options:[
      {t:"Gutenberg invented the world’s first movable type, in Mainz around 1450", why:"Movable type existed earlier in China (clay, 1040s) and Korea (metal, by 1377)."},
      {t:"Movable type was used in East Asia before Gutenberg’s system in Europe", ok:true, why:"Bi Sheng’s clay type and Korea’s *Jikji* came first."},
      {t:"Gutenberg’s Bible used a modern serif", why:"It used blackletter; modern serifs came in the late 1700s."},
      {t:"Italic type came before roman type", why:"Jenson’s roman (1470) came before Griffo’s italic (1501)."}
    ]},
    {id:"d1u5-l4-x4", after:11, type:"match", q:"Match each tool to the feature it leaves in letters.", pairs:[
      ["Broad pen held at an angle","Angled stress","The pen makes thin strokes where it moves along its edge."],
      ["Pointed pen with pressure","Hairlines next to heavy strokes, upright stress","Pressure spreads the nib for thick strokes."],
      ["Flat brush on stone, then chisel","Serifs on Roman capitals","One theory says the brush made the serifs."],
      ["Compass and ruler","Even strokes and circle-shaped letters","Geometric sans serifs were drawn this way."]
    ]},
    {id:"d1u5-l4-x5", after:7, type:"order", q:"Put these in order, from earliest to latest.", items:[
      {t:"Trajan’s Column capitals in Rome", why:"113 CE."},
      {t:"Carolingian minuscule", why:"Around 800."},
      {t:"Gutenberg’s Bible", why:"Mid-1450s."},
      {t:"Bodoni’s and Didot’s modern serifs", why:"Late 1700s."},
      {t:"Futura", why:"1927."}
    ]},
    {id:"d1u5-l4-x6", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 120"><g transform="translate(40 14)"><path class="d-inkf" d="M10 0 H40 V10 H10 Z M0 10 H10 V60 H0 Z M10 60 H40 V70 H10 Z M40 50 H50 V60 H40 Z M40 10 H50 V20 H40 Z"/></g><path class="d-ink" d="M286 30 C272 10 222 10 222 50 C222 90 272 90 286 70" stroke-width="12" fill="none"/><text x="65" y="108" text-anchor="middle" font-weight="bold">A</text><text x="254" y="108" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: a letter c built from square blocks with stepped corners. B: a smooth letter c drawn as one curve.", cap:"Two versions of the letter c.", q:"Which version could you enlarge to poster size and still get smooth curves?", options:[
      {t:"A, because squares are simpler for a computer", why:"Squares only get bigger; the steps stay visible."},
      {t:"B, because an outline describes curves that scale to any size", ok:true, why:"Outline fonts are curves, so they stay smooth at any size."},
      {t:"Both, because every digital letter is the same inside", why:"Bitmaps and outlines are stored differently."},
      {t:"Neither, because letters can only be printed at the size they were drawn", why:"Outline fonts scale to any size."}
    ]},
    {id:"d1u5-l4-x7", after:8, type:"mcq", q:"Why did Verdana (1996) have a large x-height, open shapes and wide spacing?", options:[
      {t:"To stay clear on the coarse screens of the time", ok:true, why:"Matthew Carter designed it for low-resolution screens."},
      {t:"To copy the look of Roman inscriptions", why:"Those are capitals with serifs; Verdana is a screen sans."},
      {t:"To save paper in printed books", why:"Wide spacing uses more space, not less."},
      {t:"Outline fonts can’t have small x-heights", why:"Outline fonts can have any proportions."}
    ]},
    {id:"d1u5-l4-x8", after:9, type:"mcq", q:"Where do the small triangles at the ends of strokes in Japanese Mincho type come from?", options:[
      {t:"The brush, as cut by Chinese woodblock printers", ok:true, why:"Mincho (Song) style came from brush writing cut in wood."},
      {t:"The broad-nib pen used by European scribes for blackletter", why:"Mincho comes from the East Asian brush tradition."},
      {t:"Early computer screens", why:"The style is centuries older than screens."},
      {t:"Roman stone carving", why:"Mincho has its own East Asian history."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"The tool behind your typeface", how:["Choose a typeface you use often, such as the one on your phone.","Look at its o and its strokes. Does it remember a broad pen, a pointed pen, a brush or geometry? Write why."]},
     {t:"Practice the broad pen", how:["Use your two-pencil pen, or a flat marker, for ten minutes.","Write a short line from a song or poem you like, keeping the pen angle fixed."]},
     {t:"Reflect", how:["Which part of the history surprised you most?","Where have you seen pixel-style letters used on purpose today?"]}
   ], proof:"A page of broad-pen letters, a table of three typefaces and their tools, and a, e and s drawn on two grids."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. The part “Font Categories” connects each group to its time and technology."}],
   sources:[
     {t:"Google Fonts Knowledge: History of Latin type", url:"https://fonts.google.com/knowledge/history_of_type"},
     {t:"Bibliothèque nationale de France: Jikji, a treasure of the world of printing", url:"https://www.bnf.fr/en/jikji-treasure-world-printing"}
   ]
  },
  /* ===================== LESSON 5 · Choosing a typeface for a job ===================== */
  {id:"d1u5-l5", title:"Choosing a typeface for a job", minutes:70,
   hook:{q:"A pharmacy needs a typeface for its medicine labels. Which matters most?", options:["Clear, distinct letters at small sizes","A new, fashionable look","A typeface the owner likes"], answer:0,
     reveal:"**Clear, distinct letters at small sizes.** A label is read quickly, often by tired or older people, sometimes in poor light. A 1 that looks like an l could cause a wrong dose. Style still matters, but the job comes first. This lesson gives you a short list of questions that turn “I like this one” into a choice you can explain."},
   goals:[
     "Start a typeface choice from the job: what people read, where, and how",
     "Tell a text typeface from a display typeface, and use each for its job",
     "Check that a typeface has the characters, languages and styles a project needs",
     "Choose and justify a typeface for a real brief"
   ],
   learn:[
    {h:"Start with the job", body:[
      {lead:"Good typeface choices start with questions, not with scrolling through a menu."},
      "Before you open a font menu, answer six questions about the job:",
      {table:[["Question","Why it matters"],["What do people read: long text, or a few words?","Long text needs comfort; a few words can be bold and unusual"],["Where and how big: phone, paper, a sign far away?","Small sizes, distance and screens need clear shapes"],["Who reads it, and what voice should it have?","The type should sound right for the audience and message"],["Which languages and characters are needed?","Missing accents or symbols break the design"],["Which styles are needed: bold, italic, numbers?","A family that lacks a style forces bad workarounds"],["May I use it, and will it work technically?","Licenses and file sizes matter (lesson 9)"]]},
      "Then choose a few candidates and **test them with the real text**. Don’t judge a typeface by its name in a menu or by a sample word."
    ]},
    {h:"Text faces and display faces", body:[
      "The first question splits most choices in two. A **[[text-typeface|text typeface]]** is made for paragraphs: articles, books, instructions, long web pages. A **[[display-typeface|display typeface]]** is made for a few large words: headlines, posters, signs, logos.",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="8" y="8" width="156" height="156" rx="4" stroke-width="2"/><text transform="translate(18 38) scale(0.75 1.6)" font-weight="bold">WILD GARDENS</text><text transform="translate(18 62) scale(0.75 1.15)" font-weight="bold">PLANTING NATIVE FLOWERS</text><text transform="translate(18 80) scale(0.75 1.15)" font-weight="bold">BRINGS BEES AND BIRDS</text><text transform="translate(18 98) scale(0.75 1.15)" font-weight="bold">BACK TO A GARDEN. START</text><text transform="translate(18 116) scale(0.75 1.15)" font-weight="bold">WITH A SMALL CORNER AND</text><text transform="translate(18 134) scale(0.75 1.15)" font-weight="bold">THREE LOCAL PLANTS.</text><rect class="d-panel" x="176" y="8" width="156" height="156" rx="4" stroke-width="2"/><text transform="translate(186 38) scale(0.75 1.6)" font-weight="bold">WILD GARDENS</text><text x="186" y="62">Planting native flowers</text><text x="186" y="80">brings bees and birds</text><text x="186" y="98">back to a garden. Start</text><text x="186" y="116">with a small corner and</text><text x="186" y="134">three local plants.</text><text x="86" y="184" text-anchor="middle" font-weight="bold">Display for all</text><text x="254" y="184" text-anchor="middle" font-weight="bold">Display + text</text></svg>', alt:"Two small article cards. Left: the headline WILD GARDENS and a whole paragraph are set in tall, narrow bold capitals, which form a dense, hard-to-read block. Right: the same headline in tall capitals, with the paragraph in a normal regular typeface in upper and lower case, which reads easily.", cap:"A display typeface for a few words, a text typeface for reading."},
      "Good text typefaces are quiet: a fairly large x-height, open apertures, moderate stroke contrast and even spacing. They disappear into the reading. Display typefaces can be extreme: very heavy, very thin, condensed, decorated, all capitals. Those features grab attention at large sizes and tire the eye in long text.",
      {tip:"Some families work for both jobs. Inter and Open Sans, for example, are text typefaces whose bold weights also make clear headlines."}
    ]},
    {h:"Medium, size and distance", body:[
      "Where people read changes what works:",
      {list:[
        "**Phone and computer screens:** small sizes, glare, dark mode and quick scanning. Choose clear shapes with open apertures; avoid hair-thin strokes at small sizes.",
        "**Print:** paper and ink spread a little, especially on rough or cheap paper, so very fine lines and small counters can fill in.",
        "**Signs:** people read from a distance, while moving, sometimes at night. Wayfinding signs usually use sturdy, open sans serifs, with letters that are easy to tell apart.",
        "**Tiny labels and fine print:** a large x-height and distinct look-alike letters matter more than style."
      ]},
      "Size, line spacing and line length also matter a lot. Unit 6 covers them in detail. In this unit, focus on choosing the letters."
    ]},
    {h:"Voice and audience", body:[
      "The type should sound right for the people and the message. Lesson 8 looks at personality closely; here is the short version:",
      {table:[["Job","A voice that often fits"],["A bank’s statement","Calm and trustworthy: a plain sans or a quiet serif"],["A children’s reading book","Friendly and very clear: simple, open letters"],["A jazz festival poster","Lively and expressive: a display typeface for the title"],["A hospital sign","Neutral and clear: a sturdy sans serif"]]},
      "Your own taste is a starting point, not a reason. Ask: does this voice fit **these** readers? If you aren’t sure, show two versions to a few real people from the audience and ask which feels right."
    ]},
    {h:"Characters and languages", body:[
      "Every character a font can draw is a **[[glyph]]**. The full list of characters a font supports is its **[[character-set|character set]]**. A typeface can look perfect and still fail because it lacks one character you need. Then an empty box appears instead, which designers call **[[tofu]]**.",
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="8" y="8" width="324" height="96" rx="4" stroke-width="2"/><text transform="translate(20 42) scale(1.3)">Café Nguy</text><rect class="d-rose" x="114" y="25" width="11" height="17" stroke-width="1.5"/><text transform="translate(130 42) scale(1.3)">n · 20</text><rect class="d-rose" x="183" y="25" width="11" height="17" stroke-width="1.5"/><text transform="translate(20 82) scale(1.3)">Smart “quotes” and – dashes</text><text class="s" x="170" y="126" text-anchor="middle">Empty boxes mean the font has no glyph for that character.</text><text class="s" x="170" y="142" text-anchor="middle">Designers call them “tofu”.</text></svg>', alt:"A line of text reading Café Nguy, then an empty box, then n · 20, then another empty box. The boxes stand where a Vietnamese letter and a currency sign should be. A second line shows curly quotes and a dash correctly.", cap:"Missing glyphs appear as empty boxes, called tofu."},
      "Check, with real names and words from your audience:",
      {list:[
        "**Accents and special letters:** é, ñ, ø, ç; Turkish ı and İ; Polish ą and ł; Vietnamese, which stacks two marks on one letter, as in ệ.",
        "**Symbols:** currency signs such as €, ₹, ¥ and ₩; curly quotation marks; dashes; fractions.",
        "**Other writing systems:** a page with English and Arabic, or English and Japanese, needs typefaces for both. Families such as Noto were made for this.",
        "**Numbers:** for tables and prices, look for **[[tabular-figures|tabular figures]]**, numbers that all have the same width so columns line up."
      ]}
    ]},
    {h:"Family, license and technology", body:[
      "Three practical checks finish the choice:",
      {list:[
        "**The family:** Does it have a real bold and italic? Enough weights for headings? If a long report needs italics for book titles, a family without italics won’t work.",
        "**The license:** May you use it for this job: print, a website, an app, a logo? Lesson 9 explains how to check.",
        "**The technology:** On a website, every font file must download, which takes time on a slow connection. A **[[system-font|system font]]**, one already on the reader’s device, loads instantly but looks different on different devices."
      ]},
      "To compare candidates, designers use a **[[type-specimen|specimen]]**: a sheet or page that shows a typeface in many sizes, weights and sample texts. The Type tester in the lab works like a specimen you control.",
      {key:"Choose for the job, test with real text, then check the family and the license."}
    ]},
    {h:"The label test", body:[
      {h:"Your turn 1"},
      "Test four typefaces on a small, serious job: a medicine label.",
      {lab:"design", tool:"type", task:"d1u5-l5-s1", textLabel:"Your brief", t:"Your turn 1: the label test",
       prompt:"Paste the label text into Your own text, switch Units to Print (pt), set it at 10 pt, and compare four typefaces. Choose the one you would use for the label, and give two reasons from this lesson.",
       text:"**The label test.**\n\nA pharmacy prints this on small labels:\n\n“Take 1 tablet 2 times a day with food. Do not take more than 4 in 24 hours. Batch IL10-O8.”\n\n**Steps:**\nFirst, open the **Type tester**. Type or paste the label text into **Your own text**.\nThen, under **Settings**, choose **Units: Print (pt)**, because a label is printed. Set **Size** to 10 pt, a common size for small printed labels.\nNext, look at the text in **Inter**, **Atkinson Hyperlegible**, **EB Garamond** and **Pacifico**. Look closely at 1, l, I, 0 and O in the batch code.\nAfter that, choose the typeface you would use. Write two reasons, using words from lessons 2 and 5.\nFinally, write one reason why you would **not** use one of the others.",
       rubric:["I set the real label text at 10 pt","I compared all four typefaces","I checked the look-alike characters in the batch code","I chose one typeface with two reasons","I explained why one typeface was unsuitable"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"My choice: Atkinson Hyperlegible.\nReason 1: In the batch code IL10-O8, the I, l and 1 all look different, and so do O and 0. On a medicine label, a misread code or dose matters.\nReason 2: It has a large x-height and open apertures, so it stays clear at 10 pt.\nNot Pacifico: a script with joined letters is slow to read at a small size, and its numbers are not clear enough for doses.", label:"Model answer to Your turn 1"},
      "**Inter** is also a reasonable choice: it is clear, with a large x-height. But in many grotesques, capital I and small l are hard to tell apart, which matters in a code. **EB Garamond** has a small x-height, so at 10 pt it looks smaller and less sturdy. A different answer can be right if your two reasons come from the job."
    ]},
    {h:"Four briefs, four choices", body:[
      {h:"Your turn 2"},
      "Choose and justify on paper or in your notes. For each brief, choose a **group** of typeface (from lesson 3) and, if you like, one typeface from the Design Lab. Then give **two reasons** from the six questions at the start of this lesson.",
      {ol:[
        "**A trail sign** in a national park, read from 10 meters away, in English and Spanish.",
        "**A 300-page novel**, printed on paper.",
        "**A birthday party invitation** for a six-year-old, with only a few words.",
        "**A bus times app** on phones, with many numbers in columns."
      ]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Brief","A good choice","Two reasons"],["Trail sign","Humanist sans (Open Sans)","Clear open shapes at a distance; it includes Spanish accents such as ñ and á"],["Novel","Old-style serif (EB Garamond)","A calm text face for long reading; it has a real italic for titles and thoughts"],["Party invitation","Display or casual for the title, a clear sans for details","A playful voice for children; only a few words, so a fun face works"],["Bus times app","Grotesque or humanist sans (Inter)","Clear on small screens; tabular figures keep times in columns"]]},
      "Other answers can be right. Check that each of your reasons comes from the **job** (reading, place, audience, characters, styles, license), not only from taste."
    ]},
    {h:"Retype a flyer", body:[
      {h:"Your turn 3"},
      "Now choose typefaces for a whole design in the Poster Desk.",
      {lab:"design", tool:"poster", task:"d1u5-l5-s2", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: retype a flyer",
       prompt:"Choose typefaces for the community garden flyer: one for the title and one for the details (or one family for both). Change only the type: typeface, weight, size, capitals and alignment. Keep the colors, the picture and the words.",
       text:"**Retype a flyer.**\n\nThe garden flyer uses Inter, 400, for everything. Your job: choose type that fits a friendly, outdoor community event, and makes the facts easy to find.\n\n**Change only:** typeface, weight, size, CAPITALS, tracking and alignment. You may move blocks to make room.\n**Don’t change:** the words, the colors or the picture.\n\n**Answer in your notes:** Which typeface did you choose for the title, and which for the details? Give one reason for each, from this lesson’s six questions.",
       rubric:["The title uses a typeface or weight that suits a friendly outdoor event","The details use a calm text typeface that reads easily","I used no more than two typefaces","The date, time and place are easy to find","I wrote one reason for each typeface I chose"]},
      "If a bigger title wraps onto two lines, it may cover the date. Keep the title selected and tap **↧ Make room below**. If you tap the page and the wrong block is selected, choose the title in the **Layers** list instead.",
      "When you finish, try the **Squint test**. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Title: “Community Garden Open Day” in Zilla Slab 700, 30 pt, left aligned. Reason: a sturdy, friendly slab feels outdoors and hands-on.\nDate and place: Open Sans 700, 15 pt, left aligned, directly under the title.\nDetails and call to action: Open Sans 400, 12 pt, left aligned.\nPicture: unchanged, moved to the bottom right.", label:"Model answer to Your turn 3"},
      "Two typefaces from different groups, a slab and a humanist sans, give clear contrast. The slab gives the event a friendly, practical voice. The humanist sans keeps the details calm and easy to read. Left alignment helps too: every line starts at the same edge, so the eye finds each new line easily.",
      "If you kept Inter for everything and changed only weights and sizes, that can also work well. One family is always a safe choice."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing by name or by a single word in the menu","Test with the real text, at the real size"],["Using a display typeface for paragraphs","Use a text typeface for anything longer than a line or two"],["Forgetting accents, currency signs or other scripts","Type real names and words from your audience"],["Choosing first and checking the family later","Check bold, italic and numbers before you commit"],["Picking a typeface only because you like it","Give reasons from the job; test with real readers"]]}
    ]},
    {h:"Key words", body:[
      {terms:["text-typeface","display-typeface","glyph","character-set"]}
    ]},
    {h:"More key words", body:[
      {terms:["tabular-figures","system-font","type-specimen"]},
      "Read more: [Butterick’s Practical Typography](https://practicaltypography.com/system-fonts.html) explains which fonts are already on most computers and phones, and their limits."
    ]}
   ],
   try:[
    {id:"d1u5-l5-x1", after:0, type:"order", q:"Put a sensible typeface-choosing process in order.", items:[
      {t:"Answer the questions about the job", why:"Start from what people read, where, and who they are."},
      {t:"Choose a few candidate typefaces", why:"The answers narrow the field."},
      {t:"Test them with the real text at the real size", why:"Real words reveal problems that sample words hide."},
      {t:"Check the family, characters and license, then decide", why:"A beautiful typeface still fails if it lacks a style or a permission."}
    ]},
    {id:"d1u5-l5-x2", after:1, type:"sort", q:"Is each one a **text** job or a **display** job?", buckets:["Text","Display"], items:[
      {t:"A three-page instruction leaflet", b:0, why:"Long reading needs a text typeface."},
      {t:"A two-word shop sign", b:1, why:"A few large words can use a display typeface."},
      {t:"A news article on a phone", b:0, why:"Paragraphs need comfortable text type."},
      {t:"A film poster title", b:1, why:"A title at a large size is a display job."},
      {t:"The terms and conditions of a ticket", b:0, why:"Small, long text needs a clear text typeface."}
    ]},
    {id:"d1u5-l5-x3", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="8" y="8" width="156" height="110" rx="4" stroke-width="2"/><text transform="translate(18 34) scale(1.3)" font-weight="bold">Opening hours</text><text x="18" y="58">Mon–Fri 9–6</text><text x="18" y="76">Saturday 10–4</text><text x="18" y="94">Closed Sunday</text><rect class="d-panel" x="176" y="8" width="156" height="110" rx="4" stroke-width="2"/><text transform="translate(186 34) scale(1.3)" font-weight="bold">Opening hours</text><text transform="translate(186 58) scale(0.62 1.1)" font-weight="bold" letter-spacing="1">MON–FRI 9–6</text><text transform="translate(186 76) scale(0.62 1.1)" font-weight="bold" letter-spacing="1">SATURDAY 10–4</text><text transform="translate(186 94) scale(0.62 1.1)" font-weight="bold" letter-spacing="1">CLOSED SUNDAY</text><text x="86" y="140" text-anchor="middle" font-weight="bold">A</text><text x="254" y="140" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two signs with the same opening hours. In A, the hours are in a normal regular typeface. In B, they are in very narrow bold capitals.", cap:"Two versions of a small sign.", q:"Which sign makes the hours easier to read quickly, and why?", options:[
      {t:"A: plain upper and lower case reads faster than narrow bold capitals", ok:true, why:"Condensed bold capitals are a display style; for the details, normal text type is clearer."},
      {t:"B, because capitals are always easier to read, especially for opening hours", why:"Long runs of capitals are usually slower to read, and these are also very narrow."},
      {t:"B, because condensed letters fit more words", why:"Fitting more isn’t the problem here; reading quickly is."},
      {t:"Both are equally clear", why:"The narrow bold capitals are clearly harder to read."}
    ]},
    {id:"d1u5-l5-x4", after:2, type:"mcq", q:"A park needs trail signs read from 10 meters away while people walk, sometimes at dusk. Which typeface features matter most?", options:[
      {t:"Sturdy strokes, open shapes and letters that are easy to tell apart", ok:true, why:"Distance, movement and low light all need clear, sturdy letters."},
      {t:"Hair-thin serifs and high contrast for elegance", why:"Thin lines disappear at a distance and in low light."},
      {t:"A joined script that feels natural", why:"Scripts are hard to read quickly from far away."},
      {t:"A very light weight so the sign looks calm", why:"Very light strokes are hard to see at a distance."}
    ]},
    {id:"d1u5-l5-x5", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 110"><rect class="d-panel" x="8" y="8" width="324" height="64" rx="4" stroke-width="2"/><text transform="translate(24 48) scale(1.4)">Ph</text><rect class="d-rose" x="58" y="28" width="12" height="20" stroke-width="1.5"/><text transform="translate(82 48) scale(1.4)">b</text><rect class="d-rose" x="99" y="28" width="12" height="20" stroke-width="1.5"/><text transform="translate(140 48) scale(1.4)">B</text><rect class="d-rose" x="156" y="28" width="12" height="20" stroke-width="1.5"/><text transform="translate(171 48) scale(1.4)">nh m</text><rect class="d-rose" x="226" y="28" width="12" height="20" stroke-width="1.5"/><text class="s" x="170" y="96" text-anchor="middle">The menu as it appears in the chosen typeface</text></svg>', alt:"A menu line where several letters are replaced by empty boxes: Ph, box, b, box, then B, box, nh m, box.", cap:"Dish names with empty boxes.", q:"You design a menu for a Vietnamese restaurant with dish names such as “Phở bò” and “Bánh mì”. In your chosen typeface, some letters show as empty boxes. What is wrong?", options:[
      {t:"The font has no glyphs for those letters; choose one that has them", ok:true, why:"Empty boxes (tofu) mean missing glyphs."},
      {t:"The printer is out of ink", why:"Boxes on screen come from the font, not the printer."},
      {t:"You need to make the letters bold, so the missing accents show up clearly", why:"Bold doesn’t add missing characters."},
      {t:"Vietnamese can’t be set in type", why:"Many typefaces support Vietnamese; this one doesn’t."}
    ]},
    {id:"d1u5-l5-x6", after:4, type:"mcq", q:"In a price list, the prices are right-aligned, but the decimal points still wander a little from line to line. Which feature should the typeface have?", options:[
      {t:"Tabular figures, so every digit has the same width", ok:true, why:"Same-width digits keep columns of numbers straight."},
      {t:"A larger x-height, so the small digits stand out more clearly", why:"x-height affects small letters, not the width of digits."},
      {t:"A true italic", why:"Italic doesn’t make digits the same width."},
      {t:"Higher stroke contrast", why:"Contrast doesn’t change digit widths."}
    ]},
    {id:"d1u5-l5-x7", after:5, type:"mcq", q:"A report needs book titles in italics. You love a typeface that has no italic. What is the best decision?", options:[
      {t:"Choose a family that has a real italic", ok:true, why:"The family must have the styles the job needs."},
      {t:"Use the slant button to fake the italic", why:"A fake slant looks clumsy and isn’t a real italic."},
      {t:"Put the titles in a second, unrelated script typeface", why:"That adds a clashing typeface and is harder to read."},
      {t:"Leave the titles without any marking", why:"Readers need to see which words are titles."}
    ]},
    {id:"d1u5-l5-x8", after:5, type:"mcq", q:"Which is a fair point about using a **system font** on a website?", options:[
      {t:"It loads instantly, but it looks different on different devices", ok:true, why:"System fonts need no download, but each system has its own."},
      {t:"It looks exactly the same on every phone and computer", why:"Different systems come with different fonts."},
      {t:"It is always illegal to use on websites", why:"Using fonts already on a reader’s device is normal."},
      {t:"It must be downloaded before the page shows any text", why:"That describes web fonts, not system fonts."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Choose for a real job", how:["Pick something you will make soon: a sign, a form, a presentation, a menu.","Answer the six questions in writing, then choose a typeface and test it with the real text."]},
     {t:"The name test", how:["Type the names of five people or places you know, including any accents, in your favorite typeface.","Do all the letters appear? If not, find a typeface that has them."]},
     {t:"Reflect", how:["Which of the six questions do you usually forget?","When did a typeface you liked turn out wrong for the job?"]}
   ], proof:"A typeface choice for a medicine label with reasons, choices for four briefs, and a retyped garden flyer in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. Notice which groups the authors call good for text and which for display."}],
   sources:[
     {t:"Butterick’s Practical Typography: System fonts", url:"https://practicaltypography.com/system-fonts.html"},
     {t:"Google Fonts Knowledge: Choosing type", url:"https://fonts.google.com/knowledge/choosing_type"}
   ]
  },
  /* ===================== LESSON 6 · Pairing typefaces ===================== */
  {id:"d1u5-l6", title:"Pairing typefaces", minutes:70,
   hook:{q:"How many typefaces does a clear poster or web page usually need?", options:["One or two","Four or five, for variety","At least three"], answer:0,
     reveal:"**One or two.** Most good designs use one family, or two typefaces with clear jobs: one for headings, one for reading. More typefaces usually add noise, not interest. The hard part is choosing two that work together. This lesson shows what makes a pair work."},
   goals:[
     "Explain why designers pair typefaces, and when one family is enough",
     "Tell concord, contrast and conflict apart in a pair",
     "Build a pair that shares proportions or mood but clearly differs",
     "Test a pair in the Pairing bench and the Hierarchy builder"
   ],
   learn:[
    {h:"Why pair at all?", body:[
      {lead:"A pair gives each typeface one job, so readers always know what they are looking at."},
      "**[[type-pairing|Pairing]]** means choosing two typefaces to use together, usually one for **headings** and one for **body text**. The heading typeface attracts attention and sets the voice. The body typeface does the quiet work of being read.",
      "You don’t always need a pair. In lesson 1 you made a clear card with **one family**, using weight, size and capitals. One family is the safest choice and often the best. Add a second typeface when you want more contrast or a stronger voice in the headings than the family can give."
    ]},
    {h:"Concord, contrast, conflict", body:[
      "There are three ways two typefaces can relate:",
      {fig:'<svg viewBox="0 0 340 180"><rect class="d-inkf" x="18" y="20" width="10.5" height="50"/><rect class="d-inkf" x="45.5" y="20" width="10.5" height="50"/><rect class="d-inkf" x="28.5" y="39.8" width="17" height="8.5"/><path class="d-inkf" fill-rule="evenodd" d="M88.6 53 A15.3 18 0 1 0 58 53 A15.3 18 0 1 0 88.6 53 Z M84.2 53 A10.9 14.1 0 1 0 62.4 53 A10.9 14.1 0 1 0 84.2 53 Z"/><path class="d-soft" d="M20 86 H90 M20 98 H84 M20 110 H90" stroke-width="5"/><rect class="d-inkf" x="128" y="20" width="8.5" height="50"/><rect class="d-inkf" x="156.5" y="20" width="8.5" height="50"/><rect class="d-inkf" x="136.5" y="43.4" width="20" height="1.2"/><rect class="d-inkf" x="122.5" y="20" width="19.5" height="1.1"/><rect class="d-inkf" x="122.5" y="68.9" width="19.5" height="1.1"/><rect class="d-inkf" x="151" y="20" width="19.5" height="1.1"/><rect class="d-inkf" x="151" y="68.9" width="19.5" height="1.1"/><path class="d-inkf" fill-rule="evenodd" d="M201.3 53 A15.6 18 0 1 0 170 53 A15.6 18 0 1 0 201.3 53 Z M194.1 53 A8.5 16.3 0 1 0 177.1 53 A8.5 16.3 0 1 0 194.1 53 Z"/><path class="d-soft" d="M130 86 H200 M130 98 H194 M130 110 H200" stroke-width="5"/><rect class="d-inkf" x="240" y="20" width="6.5" height="50"/><rect class="d-inkf" x="265.7" y="20" width="6.5" height="50"/><rect class="d-inkf" x="246.5" y="41.2" width="19.2" height="5.5"/><path class="d-inkf" fill-rule="evenodd" d="M312 53 A17 18 0 1 0 278 53 A17 18 0 1 0 312 53 Z M307.9 53 A12.9 13.9 0 1 0 282.1 53 A12.9 13.9 0 1 0 307.9 53 Z"/><path class="d-soft" d="M240 86 H310 M240 98 H304 M240 110 H310" stroke-width="5"/><text x="56" y="138" text-anchor="middle" font-weight="bold">Concord</text><text class="s" x="56" y="154" text-anchor="middle">one family</text><text x="166" y="138" text-anchor="middle" font-weight="bold">Contrast</text><text class="s" x="166" y="154" text-anchor="middle">clearly different</text><text x="276" y="138" text-anchor="middle" font-weight="bold">Conflict</text><text class="s" x="276" y="154" text-anchor="middle">almost the same</text><text class="s" x="170" y="174" text-anchor="middle">Gray bars stand for body text in a plain sans.</text></svg>', alt:"Three small layouts, each with a heading Ho over three gray bars for body text. Concord: a bold sans heading from the same family as the body. Contrast: a high-contrast serif heading over a sans body. Conflict: a sans heading that is only slightly different from the sans body.", cap:"Three relationships between a heading and body text."},
      {list:[
        "**[[type-concord|Concord]]:** one family, or very similar typefaces. Calm and unified. Make the heading stand out with size and weight.",
        "**Contrast:** two typefaces that are **clearly** different, often from different groups, such as a serif heading and a sans serif body. Lively and clear, if each has its own job.",
        "**[[type-conflict|Conflict]]:** two typefaces that are similar but not the same, such as two plain sans serifs. Readers sense that something is “off” but can’t say what. It looks like a mistake."
      ]},
      {key:"Choose concord or clear contrast. Avoid the uneasy middle."}
    ]},
    {h:"What makes a pair work", body:[
      "Good pairs are **different in one or two clear ways and similar in others**. Look for:",
      {list:[
        "**Different groups:** serif with sans serif, slab with sans, display with text. The difference should be easy to see.",
        "**Similar proportions:** a similar x-height and width help the two look like they belong on one page.",
        "**A shared mood or era:** a geometric sans and a crisp transitional serif both feel orderly; a humanist sans and an old-style serif both feel warm and pen-made.",
        "**Clear roles:** one leads (headings), one serves (reading). Don’t let two loud typefaces compete."
      ]},
      "A **[[superfamily]]** makes pairing easy: one design project that includes both a serif and a sans serif, drawn to match. Noto Serif and Noto Sans are one example; many others exist.",
      {table:[["Heading","Body","Why it can work"],["Modern serif (Bodoni Moda)","Humanist sans (Open Sans)","Drama on top, calm reading below"],["Slab serif (Zilla Slab)","Grotesque sans (Inter)","Sturdy and friendly, plain and clear"],["Display (Bebas Neue)","Humanist sans (Open Sans)","A loud title, an easy body"],["Geometric sans (Jost)","Transitional serif (Baskervville)","Order and clarity in both"]]}
    ]},
    {h:"How many is too many?", body:[
      "Two typefaces cover almost every job. A third can be fine if it has a separate, clear job: for example, a **monospace** for code samples in a tutorial, or a **script** for one signature line.",
      "Signs of too many typefaces:",
      {list:[
        "You can’t say what job each one does.",
        "Two of them come from the same group.",
        "Headings at the same level use different typefaces.",
        "The design looks busy even though it has lots of space."
      ]},
      {warn:"Never pair two scripts or two display typefaces. Each wants to be the star."}
    ]},
    {h:"The pairing bench", body:[
      {h:"Your turn 1"},
      "Use the **Pairing bench** in the Type Studio. It shows a short article with your heading and body typefaces, and it gives a tip about each pair.",
      {lab:"design", tool:"type", task:"d1u5-l6-s1", textLabel:"Your brief", t:"Your turn 1: find a pair for an article",
       prompt:"In the Pairing bench, try at least five pairs, including one that shows a warning. Then choose the best pair for the article about the little library, and write why, using the words concord, contrast or conflict.",
       text:"**Find a pair for an article.**\n\nThe article on the bench is about a little library box on a neighborhood street. The tone should be warm and friendly, and the text easy to read.\n\n**Steps:**\nFirst, open **Pairing bench**. Tap **🎲 Try a good pair** three times and read the article each time.\nThen choose your own pairs in **Heading typeface** and **Body typeface**. Try **Inter** for headings with **Open Sans** for the body. What does the tip say?\nNext, try **Pacifico** as the **body** typeface. Read the tip.\nAfter that, choose the pair you think suits the article best.\nFinally, write two sentences: your pair, and why it works (concord or contrast, shared mood, clear roles).",
       rubric:["I tried at least five pairs","I saw the warning for two similar sans serifs","I saw what happens with a script as body text","I chose one pair for the article","I explained my choice with concord, contrast or conflict"]},
      "What many people find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What many people find in Your turn 1.**",
      {list:[
        "**Inter with Open Sans** gets a warning: two different sans serifs can look like a mistake. That is **conflict**.",
        "**Pacifico as body text** gets a warning too: a script is hard to read in paragraphs.",
        "For a warm, friendly article, many people choose **Zilla Slab with Inter** (sturdy and friendly), or **EB Garamond for both** (concord, bookish and warm). **Inter with EB Garamond** gives quiet contrast."
      ]},
      "The bench’s tips follow simple rules, so treat them as a second opinion. **Pacifico** heading with **Bebas Neue** body gets only the “hard to read in paragraphs” tip, but two loud faces also fight each other. And the bench counts Zilla Slab simply as a serif, so **Zilla Slab with Baskervville** gets the “two different serifs” warning, even though a slab and a transitional serif are clearly different groups (lesson 3). When the tip and your eyes disagree, use what this lesson teaches.",
      {ex:"My pair: Zilla Slab for headings, Inter for the body.\nWhy: this is contrast. A slab and a sans are clearly different, but both are sturdy and plain, so they share a mood. The slab heading feels friendly and local; the sans body stays out of the way.", label:"Model answer to Your turn 1"}
    ]},
    {h:"Pairs in the wild", body:[
      {h:"Your turn 2"},
      "Find and judge two real pairs. Look at menus, book covers, posters, packages or websites.",
      {ol:[
        "Find **two** designs that clearly use two different typefaces. Photograph them, or take a screenshot of a website.",
        "For each, write: Which typeface is for headings and which for text? Which groups are they from?",
        "Is the pair **concord**, **contrast** or **conflict**? Give one reason.",
        "If you found conflict, or too many typefaces, write one change that would fix it."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Design 1: a café menu. Headings: a modern serif, large, in capitals. Dish names and descriptions: a humanist sans.\nJudgment: contrast. The serif is elegant and dramatic, the sans is calm. Each has one job.\n\nDesign 2: a community notice. The title is in one plain sans, the date in another plain sans that is a little rounder, and the details in a third.\nJudgment: conflict. The three sans serifs are similar but not the same, so it looks accidental.\nFix: use one sans family for everything, and make the title bold and larger.", label:"Model answer to Your turn 2"},
      "Professional work usually shows **concord** or **clear contrast**. Conflict is most common in quick notices and documents where someone picked a typeface for each line. The fix is almost always to remove typefaces, not add them."
    ]},
    {h:"See your pair at every level", body:[
      "A pair has to work at more than one size: a big title, section headings, body text and small captions. The **Hierarchy builder** in the Type Studio shows your pair at five levels. Each level is the one below it multiplied by a **ratio**, so the sizes feel related. Unit 6 explains sizes and scales in detail; here, use it to test your pair.",
      {h:"Your turn 3"},
      {lab:"design", tool:"type", task:"d1u5-l6-s2", textLabel:"Your brief", t:"Your turn 3: test a pair at every level",
       prompt:"Open Hierarchy with the pair you chose in Your turn 1. Try a small ratio (1.2) and a large one (1.5). Decide which ratio suits a phone article and which a poster, and check that your pair works at every level.",
       text:"**Test a pair at every level.**\n\n**Steps:**\nFirst, open **Hierarchy**. It uses the pair from the **Pairing bench**, so set your pair there first if needed.\nThen set **Body size** to 18 px.\nNext, choose ratio **1.2**. Look at all five levels, from H1 to Caption.\nAfter that, choose ratio **1.5**. Look again.\nFinally, answer in your notes:\n1. Which ratio would you use for an article read on a phone? Which for a poster?\n2. Does your heading typeface still look good at the H3 size?\n3. Is the caption still easy to read?",
       rubric:["I used my chosen pair","I compared ratios 1.2 and 1.5","I chose a ratio for a phone article and one for a poster","I checked the heading typeface at the smallest heading level","I checked that the caption is still readable"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. Phone article: 1.2. The headings stay a sensible size on a narrow screen. Poster: 1.5. The big jumps make the title dramatic and the order obvious from far away.\n2. Zilla Slab still looks good at H3, because slabs are sturdy at smaller sizes. (A modern serif such as Bodoni Moda can look weak at small heading sizes, because its thin lines get very thin.)\n3. The caption is about 15 px at ratio 1.2 and 12 px at ratio 1.5. 12 px is small for a phone, so I would set captions no smaller than about 14 px.", label:"Model answer to Your turn 3"},
      "A pair that only works at one size isn’t finished. Check the smallest heading and the captions, where problems hide."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Using a different typeface for every element","One family, or two typefaces with clear jobs"],["Pairing two similar sans serifs or two similar serifs","Choose concord (one family) or clear contrast"],["Pairing two loud display or script typefaces","Pair one loud typeface with one quiet text typeface"],["Ignoring proportions","Look for similar x-heights so the two belong together"],["Testing a pair only at headline size","Check it at every level, especially small headings and captions"]]}
    ]},
    {h:"Key words", body:[
      {terms:["type-pairing","type-concord","type-conflict","superfamily"]},
      "Read more: Google Fonts Knowledge has a short lesson on [pairing typefaces](https://fonts.google.com/knowledge/choosing_type/pairing_typefaces)."
    ]}
   ],
   try:[
    {id:"d1u5-l6-x1", after:0, type:"mcq", q:"When is one family, with no second typeface, a good choice?", options:[
      {t:"Almost always: weight and size can make a clear hierarchy", ok:true, why:"One family is safe and unified; add a second only for a clear reason."},
      {t:"Never, because every design needs two typefaces", why:"Many excellent designs use one family."},
      {t:"Only when the family has at least nine weights, from Thin to Black", why:"Two or three weights are often enough."},
      {t:"Only for designs with no headings", why:"One family can style headings with weight and size."}
    ]},
    {id:"d1u5-l6-x2", after:1, type:"sort", q:"Is each heading and body pair **concord**, **contrast** or **conflict**?", buckets:["Concord","Contrast","Conflict"], items:[
      {t:"Open Sans Bold headings, Open Sans Regular body", b:0, why:"One family: concord."},
      {t:"Bodoni Moda headings, Open Sans body", b:1, why:"A modern serif and a humanist sans are clearly different."},
      {t:"Inter headings, a slightly rounder plain sans for the body", b:2, why:"Two similar sans serifs: conflict."},
      {t:"Zilla Slab headings, Inter body", b:1, why:"A slab and a sans are clearly different."},
      {t:"EB Garamond headings, Baskervville body", b:2, why:"Two similar text serifs look almost, but not quite, the same."}
    ]},
    {id:"d1u5-l6-x3", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="8" y="8" width="156" height="104" rx="4" stroke-width="2"/><rect class="d-inkf" x="22" y="20" width="5.8" height="34"/><rect class="d-inkf" x="41.4" y="20" width="5.8" height="34"/><rect class="d-inkf" x="27.8" y="35.9" width="13.6" height="0.9"/><rect class="d-inkf" x="18.3" y="20" width="13.3" height="0.7"/><rect class="d-inkf" x="18.3" y="53.3" width="13.3" height="0.7"/><rect class="d-inkf" x="37.6" y="20" width="13.3" height="0.7"/><rect class="d-inkf" x="37.6" y="53.3" width="13.3" height="0.7"/><path class="d-inkf" fill-rule="evenodd" d="M72.1 42 A11 12.7 0 1 0 50 42 A11 12.7 0 1 0 72.1 42 Z M67 42 A6 11.5 0 1 0 55 42 A6 11.5 0 1 0 67 42 Z"/><path class="d-soft" d="M20 70 H150 M20 82 H144 M20 94 H150" stroke-width="5"/><rect class="d-panel" x="176" y="8" width="156" height="104" rx="4" stroke-width="2"/><rect class="d-inkf" x="190" y="20" width="4.4" height="34"/><rect class="d-inkf" x="209.4" y="20" width="4.4" height="34"/><rect class="d-inkf" x="194.4" y="34.5" width="15" height="3.7"/><path class="d-inkf" fill-rule="evenodd" d="M240 42 A12 12.7 0 1 0 216 42 A12 12.7 0 1 0 240 42 Z M237.1 42 A9.1 9.8 0 1 0 218.9 42 A9.1 9.8 0 1 0 237.1 42 Z"/><path class="d-soft" d="M188 70 H318 M188 82 H312 M188 94 H318" stroke-width="5"/><text x="86" y="136" text-anchor="middle" font-weight="bold">A</text><text x="254" y="136" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two small layouts with a heading Ho over gray bars standing for body text in a plain sans. In A, the heading is a high-contrast serif. In B, the heading is a sans serif that is only slightly different from the body.", cap:"Two headings over the same sans body text.", q:"Which pairing is stronger, and why?", options:[
      {t:"A, because the serif heading clearly differs from the sans body", ok:true, why:"Clear contrast gives each typeface its own job."},
      {t:"B, because two sans serifs always match", why:"Two similar but different sans serifs make conflict."},
      {t:"B, because a geometric o is more modern and two sans serifs always match", why:"Being modern doesn’t fix the near-match."},
      {t:"They are equally strong", why:"A shows clear contrast; B shows conflict."}
    ]},
    {id:"d1u5-l6-x4", after:2, type:"mcq", q:"What does a **superfamily** give a designer?", options:[
      {t:"A serif and a sans serif drawn to match, so they pair easily", ok:true, why:"They share proportions and details by design."},
      {t:"Every typeface ever made by one company, sold together as one package", why:"A superfamily is one design project, not a company’s whole library."},
      {t:"A single weight in many languages only", why:"It is about matching styles, such as serif and sans."},
      {t:"A license to use any font for free", why:"A superfamily is about design, not licensing."}
    ]},
    {id:"d1u5-l6-x5", after:2, type:"mcq", q:"You pair a geometric sans heading with a transitional serif body. What makes them likely to work together?", options:[
      {t:"They clearly differ but share an orderly, crisp mood", ok:true, why:"Different groups, shared mood: a strong pair."},
      {t:"They are from the same group", why:"They are from different groups: sans and serif."},
      {t:"They both have hair-thin strokes and very strong thick–thin contrast", why:"A geometric sans has even strokes."},
      {t:"They both come from the 1500s", why:"Neither does: transitional serifs are from the 1700s, and geometric sans serifs from the 1920s."}
    ]},
    {id:"d1u5-l6-x6", after:3, type:"spot", q:"A school newsletter uses these typefaces. Tap the ones that are **probably one too many**.", ask:"one too many", parts:[
      {t:"A bold sans serif for headings", flag:false, why:"A clear job: headings."},
      " · ",
      {t:"A text serif for articles", flag:false, why:"A clear job: body text."},
      " · ",
      {t:"A second, slightly different sans serif for subheadings", flag:true, why:"It conflicts with the heading sans; use the same family in a lighter weight."},
      " · ",
      {t:"A script for every photo caption", flag:true, why:"Scripts are hard to read in captions; use the body or heading family."},
      " · ",
      {t:"A monospace for one page of computer code", flag:false, why:"A separate, clear job, so a third typeface can be fine."}
    ]},
    {id:"d1u5-l6-x8", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="8" y="8" width="156" height="146" rx="4" stroke-width="2"/><text transform="translate(18 40) scale(0.72 1.6)" font-weight="bold">BOOK SWAP</text><text transform="translate(18 64) skewX(-12)">Bring one, take one</text><text x="18" y="86" font-family="monospace">Sat, March 14</text><text class="s" x="18" y="106" font-weight="bold" letter-spacing="1">COMMUNITY HALL</text><text transform="translate(18 128) skewX(-12)" font-weight="bold">All welcome!</text><rect class="d-panel" x="176" y="8" width="156" height="146" rx="4" stroke-width="2"/><text transform="translate(186 40) scale(0.72 1.6)" font-weight="bold">BOOK SWAP</text><text x="186" y="64">Bring one, take one</text><text x="186" y="86" font-weight="bold">Sat, March 14</text><text x="186" y="106" font-weight="bold">Community Hall</text><text x="186" y="128">All welcome!</text><text x="86" y="176" text-anchor="middle" font-weight="bold">A</text><text x="254" y="176" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two small posters for a book swap with the same title in tall narrow capitals. In A, each following line uses a different style: italic, typewriter, spaced capitals, bold italic. In B, the following lines all use one plain sans serif, with the date and place in bold.", cap:"Two versions of a small poster.", q:"Which poster uses type more clearly, and why?", options:[
      {t:"B: one display title and one text family, each with a clear job", ok:true, why:"Two typefaces with clear roles read as one design."},
      {t:"A, because a different style on every line adds interest", why:"Changing style on every line looks busy and hides what matters."},
      {t:"A, because the typewriter date stands out from every other line on the poster", why:"The date stands out, but so does everything else, so nothing leads."},
      {t:"They are equally clear", why:"A uses many styles with no clear jobs; B is calmer and clearer."}
    ]},
    {id:"d1u5-l6-x7", after:9, type:"mcq", q:"Why does a pair need testing at small heading and caption sizes, not only at headline size?", options:[
      {t:"Some typefaces, like high-contrast serifs, look weak when small", ok:true, why:"Thin strokes and fine details can fail at small sizes."},
      {t:"Captions must always be in a third typeface", why:"Captions usually use the body or heading family."},
      {t:"Small sizes change the typeface’s group", why:"The group stays the same; only the effect changes."},
      {t:"It doesn’t; if a pair works large, it works everywhere", why:"Many pairs fail at smaller levels."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix a document you use", how:["Open a document, slide set or notice you made.","Count its typefaces. Reduce them to one family or a clear pair, and check the result at every heading level."]},
     {t:"Collect three good pairs", how:["Save screenshots or photos of three designs whose pairs you like.","Under each, write the groups and why the pair works."]},
     {t:"Reflect", how:["Do you now prefer concord or contrast for your own work?","Where have you seen conflict without noticing before?"]}
   ], proof:"A chosen pair for an article with reasons, two real pairs judged, and notes on a pair tested at two ratios."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. Use the groups described there to describe the pairs you collect."}],
   sources:[
     {t:"Google Fonts Knowledge: Pairing typefaces", url:"https://fonts.google.com/knowledge/choosing_type/pairing_typefaces"},
     {t:"Butterick’s Practical Typography: Mixing fonts", url:"https://practicaltypography.com/mixing-fonts.html"}
   ]
  },
  /* ===================== LESSON 7 · Legibility and readability ===================== */
  {id:"d1u5-l7", title:"Legibility and readability", minutes:85,
   hook:{q:"Many people say serif type is easier to read on paper and sans serif on screens. What do careful studies mostly find?", options:["Little or no difference in reading speed","Serifs make reading much faster on paper","Sans serifs make reading much faster everywhere"], answer:0,
     reveal:"**Little or no difference.** In a 2005 study, Aries Arditi and Jianna Cho built typefaces that were identical except for their serifs. Serifs made no measurable difference to reading speed, and only a tiny difference in how small a letter could be read. Size, spacing, contrast and familiarity matter much more. This lesson separates what the evidence shows from popular beliefs about “easy to read” type."},
   goals:[
     "Tell legibility (clear letters) from readability (comfortable reading of text)",
     "Name the typeface features that make letters legible",
     "Judge common claims about serifs, word shapes and capitals by the evidence",
     "Explain what research says about special fonts for dyslexia and about Comic Sans, and what helps more"
   ],
   learn:[
    {h:"Two different questions", body:[
      {lead:"“Easy to read” can mean two different things."},
      {list:[
        "**[[legibility|Legibility]]** asks: can people tell the letters and words apart quickly and correctly? It depends mainly on the **typeface**: its letter shapes.",
        "**[[readability|Readability]]** asks: can people read and understand a whole text comfortably, for a long time? It depends on the typeface **and** on how the text is set and written: size, spacing, line length, contrast and plain wording."
      ]},
      "The type designer Walter Tracy drew this distinction in his book *Letters of Credit* (1986), and designers still use it. A typeface can be very legible and still be set badly: tiny, cramped and gray on white. A beautifully set page can still use letters that are easy to confuse.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-lup" x="8" y="8" width="156" height="122" rx="6" stroke-width="2"/><text x="86" y="32" text-anchor="middle" font-weight="bold">Legibility</text><text transform="translate(86 78) scale(2.2)" text-anchor="middle">e c o</text><text class="s" x="86" y="112" text-anchor="middle">Can I tell letters apart?</text><rect class="d-gold" x="176" y="8" width="156" height="122" rx="6" stroke-width="2"/><text x="254" y="32" text-anchor="middle" font-weight="bold">Readability</text><path class="d-ink" d="M190 50 H318 M190 62 H312 M190 74 H318 M190 86 H300" stroke-width="4"/><text class="s" x="254" y="112" text-anchor="middle">Can I read it with ease?</text><text class="s" x="170" y="152" text-anchor="middle">Letters (the typeface) · Text (the setting)</text></svg>', alt:"Two panels. Left, Legibility: the letters e, c and o, with the question can I tell letters apart? Right, Readability: four lines standing for a paragraph, with the question can I read this comfortably?", cap:"Legibility is about letters; readability is about whole texts."}
    ]},
    {h:"What makes letters legible", body:[
      "Researchers test legibility by showing letters or words very small, very briefly, far away or blurred, and counting errors. Typefaces that do well usually have:",
      {list:[
        "**Distinct shapes** for look-alike characters: I, l and 1; O and 0; rn and m (lesson 2).",
        "**A large x-height**, so small letters stay big enough.",
        "**Open apertures**, so c, e and a don’t close up.",
        "**Sturdy, moderate strokes**: not hair-thin, not so heavy that counters fill in.",
        "**Enough space** between letters, so they don’t touch or merge."
      ]},
      "**Atkinson Hyperlegible** (2019) was designed for the Braille Institute of America with these goals, for readers with low vision. It makes letters that are often confused, such as I and l, clearly different. It is in the Design Lab.",
      {tip:"Legibility claims can be overstated. In the United States, the Clearview typeface was approved for highway signs in 2004 after tests suggested it was more legible. In 2016 the Federal Highway Administration ended that approval, saying the research no longer justified a new letter style. (Congress ordered the approval back in 2018, for agencies that already used it.) The letters are only one part of what people see."}
    ]},
    {h:"What makes text readable", body:[
      "Readability adds the setting and the writing. These usually matter more than the choice between two good typefaces:",
      {table:[["Factor","What helps (Unit 6 covers the details)"],["Size","Large enough for the medium and the readers"],["Line spacing","Enough space between lines that they don’t crowd"],["Line length","Lines that aren’t too long or too short"],["Contrast","Dark text on a light background, or the reverse, with enough difference"],["Familiarity","Letter shapes people are used to reading"],["The words","Short sentences, plain words, clear headings"]]},
      "**Familiarity** surprises many people. Readers read fastest what they read most. A typeface with unusual letter shapes can slow people down at first, even if each letter is clear."
    ]},
    {h:"Belief 1: serifs or sans serifs", body:[
      "You may have heard that serifs “guide the eye along the line”, so serif type is better for print, and that sans serifs are better for screens. The evidence is weaker than the advice.",
      {list:[
        "**Arditi and Cho (2005)** made special typefaces that differed only in their serifs. Reading speed was the same with and without serifs. Small serifs made letters very slightly easier to recognize at the smallest sizes, but the authors said the effect was unlikely to matter at normal print sizes.",
        "On early, coarse screens, fine serifs could break up into pixels, so sans serifs were often clearer. Today’s sharp screens show serifs well."
      ]},
      {key:"Choose serif or sans serif for the job, the voice and the size, not because one group “reads faster”. Then set it well."}
    ]},
    {h:"Belief 2: we read word shapes", body:[
      "An old idea says we read words by their outline: the up-and-down shape that ascenders and descenders make, sometimes called a **bouma**. If that were true, all capitals would be much harder to read, because capital words are plain rectangles.",
      "In 2004, Kevin Larson of Microsoft reviewed the research for typographers. He concluded that the **[[word-shape-model|word-shape model]]** doesn’t fit the evidence: readers recognize the **letters** of a word, all at once, and use them to recognize the word.",
      "So why do we read lowercase faster than all capitals? Early studies found lowercase about 5–10% faster. Larson explains this as **practice**: most of what we read is lowercase. When people read a lot of capitals, their speed improves.",
      "In practice: capitals are fine for a short label, a heading or a sign with a few words. Long passages in capitals still read more slowly for most readers, because we are less used to them, and they can feel like shouting."
    ]},
    {h:"Belief 3: special fonts for dyslexia", body:[
      "**Dyslexia** is a common difference in learning to read and spell. Most researchers see it as mainly a difficulty with the sounds of language and linking them to letters, not a problem with seeing letters. Even so, some typefaces have been sold or shared as “made for dyslexia”, often with heavy bottoms on letters or unusual shapes. Two well-known ones are OpenDyslexic and Dyslexie. What does the research find about these **[[specialized-dyslexia-font|specialized dyslexia fonts]]**?",
      {list:[
        "**Rello and Baeza-Yates (2013)** tracked the eyes of 48 readers with dyslexia reading texts in 12 typefaces. Sans serif, monospace and roman (upright) typefaces did better than italics, and OpenDyslexic did not help.",
        "**Wery and Diliberto (2017)** tested OpenDyslexic with 12 students with dyslexia, aged about 9 to 12, against Arial and Times New Roman. No student read faster or more accurately in OpenDyslexic, and none said they preferred it.",
        "**Kuster and colleagues (2018)** tested Dyslexie with more than 300 Dutch children, with and without dyslexia. It neither helped nor hurt reading, and Arial was the children’s most popular choice.",
        "**A 2026 meta-analysis** by Azzarello and colleagues combined 15 studies with 688 participants. Specialized dyslexia fonts showed no meaningful advantage over standard fonts such as Arial or Times New Roman."
      ]},
      "One study (Marinus and colleagues, 2016) found that Dyslexie’s small advantage disappeared when the **spacing** was matched. Spacing, not the special letter shapes, may explain the small effects some people notice."
    ]},
    {h:"And Comic Sans?", body:[
      "Comic Sans is often said to help readers with dyslexia. The British Dyslexia Association’s style guide, for example, lists it next to Arial, with Verdana among the alternatives. Vincent Connare designed it at Microsoft in 1994, based on comic-book lettering, for cartoon speech bubbles in a program for beginners.",
      "No good study shows that Comic Sans **specifically** helps readers with dyslexia. It shares some useful features with other plain sans serifs: simple shapes, a large x-height and distinct letters such as b and d. Some readers like it, and liking a typeface can make reading feel easier. That is a fine reason to **offer** it as a choice, not a reason to promise it helps.",
      "What the evidence and accessibility rules support:",
      {list:[
        "Use a clear, plain typeface: no italics for long text, no decorative letters.",
        "Give text room: a comfortable size, enough space between letters, words and lines. **[[wcag|WCAG]] 2.2** has a [[wcag-text-spacing|text-spacing rule]] (success criterion 1.4.12, level AA). Web pages must keep working when readers make the space bigger. Line spacing goes up to 1.5 times the font size, and the space after paragraphs to 2 times. Letter spacing goes up to 0.12 times the font size, and word spacing to 0.16 times.",
        "Let people choose: a reading mode, larger text, their own font. Individual readers differ more than any typeface can fix.",
        "Write plainly. Clear words help more readers than any font."
      ]},
      {warn:"Don’t call a design “dyslexia-friendly” because of the typeface alone. Test with real readers, and give them control."}
    ]},
    {h:"A legibility stress test", body:[
      {h:"Your turn 1"},
      "Test legibility in the Type tester, the way researchers do: small, tricky characters.",
      {lab:"design", tool:"type", task:"d1u5-l7-s1", textLabel:"Your brief", t:"Your turn 1: a legibility stress test",
       prompt:"Type the test characters into Your own text, set them at 12 px, and compare five typefaces. Rank them from most to least legible, and say which characters caused trouble.",
       text:"**A legibility stress test.**\n\nType this into **Your own text**:\n\nIl1| O0 rn m cl d 5S 2Z 8B e c a\n\n**Steps:**\nFirst, set **Size** to 12 px.\nThen look at the characters in **Atkinson Hyperlegible**, **Inter**, **Open Sans**, **Jost** and **Comic Relief**.\nNext, hold your phone at arm’s length, or step back from your computer, and look again.\nAfter that, rank the five typefaces from most legible to least legible.\nFinally, for the lowest one, write which characters were hard to tell apart, and which feature from lesson 2 explains it.",
       rubric:["I tested the tricky characters at 12 px","I compared all five typefaces","I looked again from further away","I ranked the five typefaces","I explained the trouble with a feature from lesson 2"]},
      "A model ranking is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Atkinson Hyperlegible: I, l and 1 all differ; 0 has a slash; rn and m stay apart.\n2. Open Sans: open apertures; but I and l are both plain bars.\n3. Inter: very clear at a distance, but I and l look alike.\n4. Comic Relief: distinct I and l, large x-height; uneven strokes make it a little blotchy when small.\n5. Jost: smaller x-height; round, geometric c, e and o look alike when small, and I and l look alike.\nTrouble in Jost: “cl” can look like “d”. The small x-height and very round shapes make the letters run together.", label:"Model answer to Your turn 1"},
      "Your order may differ in the middle, and that is fine: Open Sans, Inter and Comic Relief are close. Most people put **Atkinson Hyperlegible** first. It was designed for exactly this test. Notice that “most legible” is not the same as “best for every job”: you might still choose Jost for a short headline, where its look matters and the tricky characters don’t appear."
    ]},
    {h:"Myth check", body:[
      {h:"Your turn 2"},
      "Judge claims by the evidence. For each claim below, write **supported**, **partly supported** or **not supported**, with one reason from this lesson.",
      {ol:[
        "“Serif fonts are faster to read on paper because the serifs guide the eye.”",
        "“Use OpenDyslexic for all your handouts, and students with dyslexia will read better.”",
        "“Long paragraphs in all capitals are slower for most readers.”",
        "“Letters like I, l and 1 should look different in a typeface for codes and passwords.”",
        "“Comic Sans is proven to help people with dyslexia read.”",
        "“Bigger spacing between lines and letters can help many readers, and web pages should allow it.”"
      ]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:[
        "**Not supported.** When typefaces differed only in serifs, reading speed was the same (Arditi and Cho, 2005).",
        "**Not supported.** Studies of OpenDyslexic found no improvement, and a 2026 meta-analysis found no meaningful advantage for specialized fonts.",
        "**Supported.** Lowercase is read faster, mostly because readers practice it more.",
        "**Supported.** Distinct shapes for look-alike characters are a core part of legibility.",
        "**Not supported.** It appears in some style guides, and some readers like it, but no good study shows it specifically helps.",
        "**Supported.** Spacing is part of readability, and WCAG 2.2 requires pages to keep working when readers increase it."
      ]},
      "Notice the pattern: claims about **one magic typeface** are rarely supported. Claims about **clear letters, good setting and reader choice** usually are."
    ]},
    {h:"The distance test", body:[
      {h:"Your turn 3"},
      "Test legibility at a distance, as a sign designer would. You need your phone or computer, a ruler or tape measure, and a room at least 4 meters (about 13 feet) long. A friend helps but isn’t required.",
      {ol:[
        "In the Type tester, type the word **Platform 11** in **Your own text**. Set the size to 48 px.",
        "Put the screen at eye level at one end of the room. Start at the other end and walk slowly toward it.",
        "Stop when you can read the words correctly. Measure the distance.",
        "Repeat with **Bodoni Moda**, **Bebas Neue**, **Atkinson Hyperlegible** and **Pacifico**. Keep the size the same.",
        "Write the four distances. Which typeface could be read from furthest away, and why?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Atkinson Hyperlegible: 4.0 m (read from the far end of the room).\nBebas Neue: 3.4 m.\nBodoni Moda: 2.6 m.\nPacifico: 2.1 m.\nWhy: Atkinson has a large x-height and distinct 1 and l. Bebas Neue is bold and tall, but its narrow capitals run together at a distance. Bodoni’s hair-thin lines disappear first. Pacifico’s joined script letters blur into one shape.", label:"Model answer to Your turn 3"},
      "Your numbers will differ with your screen and your eyes. The **order** is what matters. Sturdy, open letters with distinct shapes travel furthest. This is why wayfinding signs in stations and airports use plain, sturdy sans serifs."
    ]},
    {h:"Design for real readers", body:[
      "Put it together:",
      {ol:[
        "**Choose legible letters** for the job: distinct shapes, a good x-height, open apertures, sturdy strokes.",
        "**Set the text to be readable**: size, spacing, line length and contrast (Unit 6).",
        "**Write plainly**: short sentences and clear headings.",
        "**Let readers adjust**: don’t block zooming, larger text or their own settings.",
        "**Test with real readers**, including people with low vision or dyslexia, when you can."
      ]},
      "No single typeface makes text readable for everyone. Good choices, good setting and reader control do."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Treating legibility and readability as one thing","Check the letters, then check the setting"],["Choosing serif or sans because one “reads faster”","Choose for the job and voice; the evidence shows little difference"],["Promising a font will help readers with dyslexia","Offer choices, give space, write plainly, and test"],["Setting long text in capitals or italics","Keep capitals and italics for short pieces"],["Blocking readers from changing size or spacing","Let them adjust; WCAG 2.2 requires it on the web"]]}
    ]},
    {h:"Key words", body:[
      {terms:["legibility","readability","word-shape-model","specialized-dyslexia-font"]},
      "Read more: Kevin Larson’s article [The Science of Word Recognition](https://learn.microsoft.com/typography/develop/word-recognition) explains the word-shape research in plain language."
    ]}
   ],
   try:[
    {id:"d1u5-l7-x1", after:0, type:"sort", q:"Is each problem mainly about **legibility** (the letters) or **readability** (the text and its setting)?", buckets:["Legibility","Readability"], items:[
      {t:"The 1 and the l in a code look the same", b:0, why:"Telling characters apart is legibility."},
      {t:"Lines run across a whole wide screen, so you lose your place", b:1, why:"Line length is part of the setting."},
      {t:"Light gray text on a white background", b:1, why:"Low contrast makes the whole text hard to read."},
      {t:"The c and e close up and look like o", b:0, why:"Closed apertures are a letter-shape problem."},
      {t:"Long sentences full of jargon", b:1, why:"The writing is part of readability."}
    ]},
    {id:"d1u5-l7-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-inkf" x="40" y="20" width="9" height="60"/><rect class="d-inkf" x="62" y="20" width="9" height="60"/><rect class="d-inkf" x="84" y="20" width="9" height="60"/><rect class="d-inkf" x="232" y="20" width="9" height="60"/><rect class="d-inkf" x="226" y="20" width="21" height="7"/><rect class="d-inkf" x="226" y="73" width="21" height="7"/><rect class="d-inkf" x="258" y="20" width="9" height="60"/><rect class="d-inkf" x="267" y="71" width="10" height="9"/><path class="d-inkf" d="M282 20 L291 20 L291 80 L282 80 L282 32 L274 38 L274 30 Z"/><text x="66" y="106" text-anchor="middle" font-weight="bold">A</text><text x="258" y="106" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: three identical vertical bars. B: the same three characters made different: one with bars at top and bottom, one with a tail at the bottom, one with a flag at the top.", cap:"Capital I, small l and the number 1 in two typefaces.", q:"Which typeface is more **legible** for a Wi-Fi password, and why?", options:[
      {t:"B, because each character has its own shape", ok:true, why:"Distinct shapes stop people confusing I, l and 1."},
      {t:"A, because simple bars are cleaner and easier to print small", why:"Clean, but identical shapes cause errors."},
      {t:"A, because it uses less ink", why:"Ink isn’t the issue; telling characters apart is."},
      {t:"They are equally legible", why:"In A, the three characters can’t be told apart."}
    ]},
    {id:"d1u5-l7-x3", after:3, type:"mcq", q:"What did Arditi and Cho (2005) find when typefaces differed **only** in their serifs?", options:[
      {t:"Serifs made no measurable difference to reading speed", ok:true, why:"Their effect was at most tiny, at the smallest sizes."},
      {t:"Serifs made reading about 30% faster", why:"They found no such effect."},
      {t:"Sans serifs were impossible to read on paper at any normal size", why:"Both versions were read at the same speed."},
      {t:"Serifs helped only on screens", why:"Their tests were about letter size and reading speed, not screens versus paper."}
    ]},
    {id:"d1u5-l7-x4", after:4, type:"mcq", q:"According to Larson’s review, why do most people read lowercase text a little faster than all capitals?", options:[
      {t:"Practice: most of what people read is lowercase", ok:true, why:"With lots of practice, reading speed for capitals improves."},
      {t:"We recognize whole words by their outline shape, not by their letters", why:"Larson concluded that the word-shape model doesn’t fit the evidence."},
      {t:"Capital letters have no counters", why:"Many capitals have counters, such as O, A and B."},
      {t:"Capitals are always smaller", why:"At the same point size, capitals are usually taller than lowercase."}
    ]},
    {id:"d1u5-l7-x9", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 160"><rect class="d-sage" x="8" y="20" width="110" height="60" rx="6" stroke-width="2"/><text transform="translate(63 60) scale(1.8)" text-anchor="middle" font-weight="bold">EXIT</text><rect class="d-panel" x="138" y="8" width="194" height="112" rx="4" stroke-width="2"/><text class="s" x="148" y="30">PLEASE READ THESE RULES</text><text class="s" x="148" y="46">CAREFULLY BEFORE YOU USE</text><text class="s" x="148" y="62">THE KITCHEN. CLEAN ALL</text><text class="s" x="148" y="78">DISHES AFTER USE AND PUT</text><text class="s" x="148" y="94">THEM AWAY. LABEL FOOD</text><text class="s" x="148" y="110">WITH NAME AND DATE.</text><text x="63" y="140" text-anchor="middle" font-weight="bold">A</text><text x="235" y="140" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: a small green sign with the single word EXIT in capitals. B: a notice of six lines of rules, all in capitals.", cap:"Two uses of capitals.", q:"Which use of all capitals is fine, and why?", options:[
      {t:"A: one short word reads fine in capitals; long passages don’t", ok:true, why:"Capitals suit short labels; long text in capitals is slower for most readers."},
      {t:"B, because capitals make every rule feel important", why:"When everything is loud, nothing stands out, and it reads more slowly."},
      {t:"Both, because readers recognize word shapes in capitals just as well", why:"The word-shape model doesn’t fit the evidence; the slower speed comes from less practice."},
      {t:"Neither, because capitals are never readable", why:"Short labels and headings in capitals are easy to read."}
    ]},
    {id:"d1u5-l7-x5", after:5, type:"mcq", q:"A school wants to switch all its handouts to OpenDyslexic to help students with dyslexia. What does the research suggest?", options:[
      {t:"Studies found no benefit; spacing, clear type and choice help more", ok:true, why:"Wery and Diliberto, Rello and Baeza-Yates, and a 2026 meta-analysis found no meaningful advantage."},
      {t:"It will roughly double reading speed for most students with dyslexia", why:"No study found such an effect."},
      {t:"It works for everyone except adults", why:"The studies tested children and found no benefit."},
      {t:"It is harmful and must never be offered", why:"It didn’t help, but a student who prefers it can still choose it."}
    ]},
    {id:"d1u5-l7-x6", after:6, type:"mcq", q:"Which statement about Comic Sans and dyslexia is accurate?", options:[
      {t:"Some readers like it, but no good study shows it specifically helps", ok:true, why:"Preference is real; a proven special benefit is not."},
      {t:"It was designed in 1994 to treat dyslexia", why:"It was designed for cartoon speech bubbles."},
      {t:"Research proves it is the best font for dyslexia, which is why guides list it", why:"No good study shows that."},
      {t:"It is banned in accessibility guidelines", why:"WCAG doesn’t ban typefaces; it sets requirements such as text spacing."}
    ]},
    {id:"d1u5-l7-x7", after:6, type:"match", q:"Match each WCAG 2.2 text-spacing value (1.4.12) to what it controls.", pairs:[
      ["1.5 times the font size","Line height","Space between lines."],
      ["0.12 times the font size","Letter spacing","Space between letters."],
      ["0.16 times the font size","Word spacing","Space between words."],
      ["2 times the font size","Space after paragraphs","Space between paragraphs."]
    ]},
    {id:"d1u5-l7-x8", after:14, type:"order", q:"Put these steps for readable type in a sensible order.", items:[
      {t:"Choose a legible typeface for the job", why:"Clear letters come first."},
      {t:"Set it with good size, spacing and line length", why:"The setting makes the text readable."},
      {t:"Let readers adjust size and spacing", why:"Readers differ; give them control."},
      {t:"Test with real readers and improve", why:"Testing shows what still doesn’t work."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Check one document for readers", how:["Choose a handout, notice or page you share with others.","Check the letters (distinct shapes, a good x-height) and the setting (size, spacing, contrast). Fix one thing."]},
     {t:"Find your reading settings", how:["On your phone, find the text size or reading settings (often under Display or Accessibility; the names vary by phone).","Try larger text and bold text. Which settings make reading easier for you?"]},
     {t:"Reflect", how:["Which belief about “easy to read” type did you hold before this lesson?","How would you answer someone who asks for a “dyslexia font”?"]}
   ], proof:"A legibility ranking of five typefaces, six judged claims, and distances for four typefaces in the distance test."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. Notice which claims in the type part are about legibility and which about history; check any claim about “easier to read” against this lesson."}],
   sources:[
     {t:"Arditi & Cho (2005), Serifs and font legibility (Vision Research; author manuscript)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4612630"},
     {t:"Larson, The Science of Word Recognition (Microsoft Typography)", url:"https://learn.microsoft.com/typography/develop/word-recognition"},
     {t:"Wery & Diliberto (2017), The effect of a specialized dyslexia font, OpenDyslexic, on reading rate and accuracy (Annals of Dyslexia)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5629233"},
     {t:"Kuster et al. (2018), Dyslexie font does not benefit reading in children with or without dyslexia (Annals of Dyslexia)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5934461"},
     {t:"Azzarello et al. (2026), Does font improve reading in dyslexic children? A meta-analysis (Annals of Dyslexia)", url:"https://strathprints.strath.ac.uk/97732/1/Azzarello-etal-AD-2026-Does-font-improve-reading-in-dyslexic-children-meta-analysis.pdf"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.12 Text Spacing", url:"https://www.w3.org/WAI/WCAG22/Understanding/text-spacing"}
   ]
  },
  /* ===================== LESSON 8 · Type with personality, and its risks ===================== */
  {id:"d1u5-l8", title:"Type with personality, and its risks", minutes:85,
   hook:{q:"A sympathy card says “We are so sorry for your loss.” One version uses bubbly cartoon letters; the other a calm, plain serif. What happens?", options:["Most people feel the cartoon version is wrong for the message","Nobody notices the typeface","The cartoon version feels more caring"], answer:0,
     reveal:"**Most people feel the mismatch at once.** Readers judge the voice of letters before they read the words, and when voice and message clash, the message suffers. Personality is one of type’s strongest tools. This lesson shows how to use it on purpose, and how to avoid its risks: clichés, novelty that hurts reading, and stereotypes."},
   goals:[
     "Describe a typeface’s personality with clear words, and say where it comes from",
     "Match the voice of type to the message and audience",
     "Recognize clichés, novelty typefaces and hard-to-read gimmicks",
     "Avoid stereotyped “ethnic” lettering, and choose respectful alternatives"
   ],
   learn:[
    {h:"Type has a voice", body:[
      {lead:"Before anyone reads a word, the letters have already said something."},
      "Ask people to describe typefaces, and they agree surprisingly often: this one is “elegant”, that one “friendly”, another “cheap” or “serious”. Researchers call this a typeface’s **[[typeface-personality|personality]]**, or persona.",
      {list:[
        "In a 2017 study, Timothy Jordan and colleagues asked 28 Arabic readers to rate 11 Arabic typefaces on 20 traits. Each typeface got its own pattern of ratings. Personality in type isn’t limited to the Latin alphabet.",
        "In a 2013 study by Richard Hazlett, Kevin Larson, Dawn Shaikh and Barbara Chaparro, people judged words a little faster when the typeface fit the word’s meaning, for example a soft word in a soft typeface. The effect was real but small."
      ]},
      "So personality is real and shared, but it is not magic. It nudges how people feel about a message; it doesn’t replace clear words and clear design. When the voice **fits** the message, designers call it **[[type-congruence|congruence]]**."
    ]},
    {h:"Where personality comes from", body:[
      "You can explain most of a typeface’s voice with the features you already know:",
      {fig:'<svg viewBox="0 0 340 210"><rect class="d-panel" x="8" y="8" width="156" height="80" rx="6" stroke-width="2"/><text transform="translate(86 62) scale(1.15 2.6)" text-anchor="middle" font-weight="bold" letter-spacing="-0.5">SALE</text><rect class="d-panel" x="176" y="8" width="156" height="80" rx="6" stroke-width="2"/><text transform="translate(254 56) scale(1.3)" text-anchor="middle" letter-spacing="4">sale</text><rect class="d-panel" x="8" y="104" width="156" height="80" rx="6" stroke-width="2"/><text transform="translate(86 152) skewX(-12) scale(1.8)" text-anchor="middle">Sale</text><rect class="d-panel" x="176" y="104" width="156" height="80" rx="6" stroke-width="2"/><text transform="translate(254 152) scale(1.5)" text-anchor="middle" font-family="monospace">sale</text><text class="s" x="86" y="80" text-anchor="middle">heavy, narrow: urgent</text><text class="s" x="254" y="80" text-anchor="middle">light, spaced: quiet</text><text class="s" x="86" y="176" text-anchor="middle">slanted: personal, quick</text><text class="s" x="254" y="176" text-anchor="middle">typewriter: technical</text><text class="s" x="170" y="204" text-anchor="middle">One word, four voices</text></svg>', alt:"The word sale set four ways. Heavy narrow capitals, labeled urgent. Light lowercase with wide spacing, labeled quiet. Slanted italic, labeled personal and quick. Typewriter-style monospace, labeled technical.", cap:"The same word changes voice with weight, width, spacing, slope and style."},
      {table:[["Feature","Often feels"],["Round, soft shapes","Friendly, gentle, young"],["Sharp, angular shapes","Energetic, aggressive, technical"],["Heavy weight","Strong, loud, urgent"],["Light weight, wide spacing","Quiet, delicate, expensive"],["High stroke contrast","Elegant, fashionable, formal"],["Hand-made, uneven letters","Personal, casual, craft"]]},
      "**Associations** matter too. People connect typefaces with where they have seen them: modern serifs with fashion magazines, slab serifs with old posters and the American West, monospace with typewriters and code, blackletter with old documents and some music styles. These links differ between cultures and generations, so test them with your audience."
    ]},
    {h:"Fit the voice to the message", body:[
      "To choose a voice, write **three adjectives** for how the message should feel, from the brief or the client. Then look for a typeface whose features match. For a children’s science museum: curious, bright, clear. For a law firm: calm, trustworthy, precise.",
      "A mismatch can be deliberate, for humor or surprise, as in a serious typeface on a silly product. That works only when the audience gets the joke. Most of the time, a mismatch just looks like a mistake.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="8" y="8" width="156" height="100" rx="4" stroke-width="2"/><text x="20" y="34" font-weight="bold">Dosage</text><text transform="translate(20 62) skewX(-12) scale(1.5)" font-weight="bold">2 pills daily!!</text><path class="d-rose" d="M126 78 C132 70 146 70 150 80 C146 90 132 90 126 82 Z" stroke-width="1.5"/><text class="s" x="20" y="96">loud and playful</text><rect class="d-panel" x="176" y="8" width="156" height="100" rx="4" stroke-width="2"/><text x="188" y="34" font-weight="bold">Dosage</text><text transform="translate(188 62) scale(1.5)">2 tablets daily</text><text class="s" x="188" y="96">plain and calm</text><text x="86" y="132" text-anchor="middle" font-weight="bold">Mismatch</text><text x="254" y="132" text-anchor="middle" font-weight="bold">Fits</text><text class="s" x="170" y="158" text-anchor="middle">A medicine label needs calm and clarity.</text></svg>', alt:"Two medicine labels. Left: the dose is in bold slanted letters with exclamation marks and a small heart, labeled loud and playful: a mismatch. Right: the dose is in plain calm letters, labeled plain and calm: it fits.", cap:"Voice and message: a mismatch and a fit."}
    ]},
    {h:"The Comic Sans story", body:[
      "Comic Sans shows how a typeface’s reputation can come from how people use it. Vincent Connare designed it at Microsoft in 1994 for the speech bubbles of cartoon characters in a program for beginners. It shipped with Windows and became one of the most used typefaces in the world.",
      "People used it everywhere: on school notices, birthday cards, shop signs, and also on serious things. In July 2012, scientists at CERN announced the discovery of the Higgs boson with slides set in Comic Sans. The choice got almost as much attention online as the physics.",
      "Comic Sans isn’t a “bad” typeface. It is informal and friendly, and many children and adults find it easy and pleasant to read. It is **wrong for some jobs**, where its casual voice clashes with a serious message. In the Design Lab, **Comic Relief** is a free typeface with the same look, so you can test its voice yourself.",
      {key:"There are no bad typefaces, only typefaces in the wrong job."}
    ]},
    {h:"Novelty, clichés and gimmicks", body:[
      "A **[[novelty-typeface|novelty typeface]]** imitates an object or material: letters made of flames, ice, chalk, wood, neon tubes or dripping paint. They can be fun for one or two big words, such as a party title. They quickly become hard to read, and they can make a design look cheap or dated.",
      "A **cliché** is a typeface so strongly tied to one kind of design that it feels lazy: the same brush script on every “handmade” label, the same tall, thin capitals on every film poster of a genre. Clichés aren’t forbidden, but they make your design look like many others.",
      "Some designers have tried to make text **hard** to read on purpose, hoping people would remember it better. In 2018 researchers at RMIT University in Melbourne released **Sans Forgetica**, a broken, back-slanted typeface, with that claim. Later studies tested it carefully and found no reliable memory benefit; one 2022 paper concluded that it “is not an effective tool for promoting retention.”",
      {tip:"Use personality in one place, usually the title. Keep the text that must be read in a calm, legible typeface."}
    ]},
    {h:"Stereotypes in type", body:[
      "Some typefaces imitate another culture’s writing to suggest a place or a people. A **[[mimicry-typeface|mimicry typeface]]** dresses Latin letters up as something else:",
      {list:[
        "**“Chop suey” or “wonton” lettering** imitates brush strokes to suggest Chinese culture. An American type foundry patented an early version in 1883, at a time of strong prejudice against Chinese immigrants in the United States. Many Asian American writers and designers describe it as a stereotype. The historian Paul Shaw notes that it has no real connection to Chinese calligraphy.",
        "**Faux Cyrillic** swaps Latin letters for Russian letters that look similar, such as Я for R and И for N. To people who read Russian, those letters are different sounds, so the words become nonsense.",
        "Similar clichés exist for “Mexican”, “African”, “Arabic” or “tribal” looks. They reduce many living cultures to one costume."
      ]},
      "Respectful alternatives:",
      {list:[
        "Start from the **client’s own words** about their business, not from a stereotype of their culture. A dumpling restaurant may want to feel modern, warm or family-run.",
        "When you need another script, use **real typefaces made for it**, ideally designed or checked by people who read it. Bilingual signs and menus are one good solution.",
        "**Ask** people from the community how a design feels to them."
      ]}
    ]},
    {h:"One message, five voices", body:[
      {h:"Your turn 1"},
      "Hear the voices for yourself in the Type tester.",
      {lab:"design", tool:"type", task:"d1u5-l8-s1", textLabel:"Your brief", t:"Your turn 1: one message, five voices",
       prompt:"Type one short message into Your own text and look at it in five typefaces. Describe each voice with two adjectives. Then choose a typeface for three different businesses using the same words.",
       text:"**One message, five voices.**\n\nType this into **Your own text**:\n\nGrand opening this Saturday\n\n**Steps:**\nFirst, set the size to about 40 px.\nThen look at the message in **Pacifico**, **Bebas Neue**, **Bodoni Moda**, **Comic Relief** and **Red Hat Mono**.\nNext, for each typeface write **two adjectives** that describe its voice (for example: elegant and calm, loud and sporty).\nFinally, choose one of the five for each business, and write one reason:\n1. a bakery for families,\n2. a jewelry shop,\n3. a computer repair shop.",
       rubric:["I set the message in all five typefaces","I wrote two adjectives for each voice","I chose a typeface for each of the three businesses","Each choice has a reason based on the typeface’s features"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Typeface","Two adjectives"],["Pacifico","Cheerful, relaxed"],["Bebas Neue","Loud, sporty"],["Bodoni Moda","Elegant, luxurious"],["Comic Relief","Casual, childlike"],["Red Hat Mono","Technical, precise"]]},
      {ex:"Bakery for families: Pacifico. Its round, joined letters feel warm and cheerful, like handwriting on a cake box.\nJewelry shop: Bodoni Moda. Its high contrast and fine lines feel elegant and costly.\nComputer repair shop: Red Hat Mono. Its even, typewriter-like letters suggest code and precision.", label:"Model answer to Your turn 1"},
      "Other choices can work if your reason comes from the features. For example, Bebas Neue could suit the computer shop if it wants to feel bold and fast. Notice that the words never changed. Only the voice did."
    ]},
    {h:"Draw the word", body:[
      {h:"Your turn 2"},
      "Make letters that **show** what a word means. This is called **expressive lettering**. Use paper and pens, or **ibisPaint X** on a phone or tablet.",
      {ol:[
        "Choose four words: **calm**, **storm**, **fragile** and **heavy**. You may swap one for a word you like.",
        "Write each word so that the letters themselves show its meaning. Use weight, width, spacing, slope, rough or smooth edges, or position. No pictures: only letters.",
        "Show your four words to someone without telling them which is which. Can they guess?",
        "Photograph the page or save the drawing."
      ]},
      "If you use ibisPaint X, draw each word on its own layer, so you can move and resize it. If your version of the app looks different, any brush works.",
      "Ideas from other people are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 200"><text x="20" y="40" letter-spacing="6">c a l m</text><path class="d-soft" d="M20 48 H120" stroke-width="1"/><text transform="translate(186 44) skewX(-12) rotate(-8) scale(1.6)" font-weight="bold">STORM</text><path class="d-ink" d="M266 20 L256 34 L264 34 L254 50" stroke-width="2" fill="none"/><text x="20" y="124" class="s" letter-spacing="3">f r a g i</text><text x="92" y="130" class="s" letter-spacing="3" transform="rotate(12 92 130)">l e</text><text transform="translate(186 132) scale(1.5 2.2)" font-weight="bold">heavy</text><path class="d-inkf" d="M184 140 H300 V146 H184 Z"/><text class="s" x="170" y="186" text-anchor="middle">Ideas for calm, storm, fragile and heavy</text></svg>', alt:"Four words drawn to show their meaning. Calm: light, widely spaced lowercase letters on a level line. Storm: heavy, slanted capitals tilted at an angle with a small lightning mark. Fragile: thin small letters with the last two falling out of line. Heavy: very bold, wide letters pressing down on a thick base line.", cap:"Ideas for Your turn 2."},
      "Common ideas: **calm** in thin, level, widely spaced letters; **storm** in heavy, slanted, jagged letters; **fragile** in thin letters that crack or fall apart; **heavy** in very bold letters that sag or press on a line. If people guessed most of your words, your letters carry meaning. That is the same power a typeface has, in a smaller, quieter way."
    ]},
    {h:"An opening post without stereotypes", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u5-l8-s2", start:"social-square", textLabel:"Your brief", t:"Your turn 3: an opening post without stereotypes",
       prompt:"Turn the square post into an opening announcement for a dumpling restaurant. Choose type that fits the owner’s own words (warm, modern, family-run) and avoid stereotyped “Asian-style” lettering. Keep the facts easy to read.",
       text:"**An opening post without stereotypes.**\n\nLin Wei and her parents are opening a dumpling restaurant. She says: “We want it to feel **warm, modern and family-run**. Please, no fake chopstick letters.”\n\n**Replace the text with:**\n**Name:** “Lin’s Dumplings”\n**Line 2:** “Handmade every morning by our family”\n**Opening:** “Opens Friday, May 8 · 11 a.m.”\n**Where:** “24 Orchard Street”\n\nThe post starts with three text blocks, so add the address with **＋ Text**.\n\n**Your task:** choose typefaces from the lab that fit **her three words**. Use one or two typefaces. You may change the colors and keep or change the picture.\n\n**Note:** if the restaurant wanted its Chinese name too, you would need a typeface made for Chinese. The lab’s Japanese typeface draws some characters differently from Chinese, so leave the Chinese name out here.",
       rubric:["The type fits the words warm, modern and family-run","I used no lettering that imitates brush strokes or chopsticks","I used no more than two typefaces","The opening day, time and place are easy to read","The personality is mainly in the name; the details are calm"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Name: “Lin’s Dumplings” in Zilla Slab 700, large, dark teal. Sturdy and friendly, like a family kitchen, with no imitation brush strokes.\nLine 2: Open Sans 400, medium size.\nOpening day and place: Open Sans 700, then 400, grouped at the bottom left.\nColors: warm off-white background, teal and a soft orange from the picture.", label:"Model answer to Your turn 3"},
      "The model gets its warmth from rounded, sturdy letters and warm colors, and its modern feel from a clean sans serif and plenty of space. Nothing in it imitates another culture’s writing. Other good answers include **Jost** for a modern, bright feel, or **EB Garamond** for a warm, traditional family feel. What matters is that the choice comes from the **owner’s words**."
    ]},
    {h:"Risks to check", body:[
      "Before you settle on a typeface with strong personality, check:",
      {list:[
        "**Fit:** does the voice match your three adjectives and the audience?",
        "**Legibility:** can people still read it at the size and distance it will be used?",
        "**Respect:** does it imitate or mock another culture’s writing?",
        "**Originality:** is it a cliché that makes your design look like everyone else’s?",
        "**Time:** will a trendy look feel dated in a year? For a long-lasting identity, choose a calmer voice.",
        "**Place:** is the personality in one place, such as the title, with calm text for the rest?"
      ]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing a typeface only because it looks fun","Match its voice to three adjectives from the brief"],["Setting long text in a script or novelty typeface","Keep personality for the title; use a calm text face for reading"],["Using “chop suey” or faux Cyrillic letters to suggest a culture","Start from the client’s own words; use real scripts properly"],["Believing hard-to-read type helps memory","Studies of Sans Forgetica found no reliable benefit"],["Calling a typeface “bad”","Ask whether it suits this job"]]}
    ]},
    {h:"Key words", body:[
      {terms:["typeface-personality","type-congruence","novelty-typeface","mimicry-typeface"]}
    ]}
   ],
   try:[
    {id:"d1u5-l8-x1", after:0, type:"mcq", q:"What did the 2013 study by Hazlett, Larson, Shaikh and Chaparro find about typefaces that fit a word’s meaning?", options:[
      {t:"People judged the words a little faster; the effect was small", ok:true, why:"Congruent typefaces helped slightly."},
      {t:"People read whole articles twice as fast", why:"The effect was small, and the main test used single words."},
      {t:"The typeface made no difference at all", why:"They found a small, real effect."},
      {t:"Only children noticed the typeface", why:"The study tested adults."}
    ]},
    {id:"d1u5-l8-x2", after:1, type:"match", q:"Match each feature to the voice it most often suggests.", pairs:[
      ["Very high stroke contrast","Elegant, fashionable","Like fashion magazine titles."],
      ["Heavy, condensed capitals","Loud, urgent","Like sale signs and sports headlines."],
      ["Round, soft shapes","Friendly, gentle","Curves feel softer than corners."],
      ["Even, typewriter-like letters","Technical, precise","Associated with code and documents."]
    ]},
    {id:"d1u5-l8-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="8" y="8" width="156" height="104" rx="4" stroke-width="2"/><text x="20" y="34" font-weight="bold">City Water Office</text><text transform="translate(20 66) skewX(-12) scale(1.08)">Your bill is overdue!</text><text class="s" x="20" y="96">in bouncy party letters</text><rect class="d-panel" x="176" y="8" width="156" height="104" rx="4" stroke-width="2"/><text x="188" y="34" font-weight="bold">City Water Office</text><text transform="translate(188 66) scale(1.08)">Your bill is overdue</text><text class="s" x="188" y="96">in a plain sans serif</text><text x="86" y="136" text-anchor="middle" font-weight="bold">A</text><text x="254" y="136" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two notices from a city water office. A says Your bill is overdue! in bouncy party letters. B says Your bill is overdue in a plain sans serif.", cap:"Two versions of a payment notice.", q:"Which notice fits its message better, and why?", options:[
      {t:"B, because a calm, plain voice suits a serious official notice", ok:true, why:"Congruence: the voice matches the message."},
      {t:"A, because party letters soften bad news and make the office feel friendly", why:"A playful voice on a serious notice looks like a joke or a mistake."},
      {t:"A, because people notice bouncy letters more", why:"Being noticed isn’t enough if the voice undermines trust."},
      {t:"They are the same; only the words matter", why:"Readers judge the voice of letters too."}
    ]},
    {id:"d1u5-l8-x4", after:3, type:"mcq", q:"What does the Comic Sans story show about typefaces?", options:[
      {t:"A typeface can suit some jobs well and clash badly with others", ok:true, why:"It is friendly and informal, which is wrong for some serious messages."},
      {t:"Comic Sans is a badly drawn typeface that no one should use for anything", why:"It was made carefully for a specific, informal job."},
      {t:"Scientists must always use serif typefaces", why:"The issue was the casual voice, not serif versus sans."},
      {t:"Typeface choice never affects how people react", why:"The CERN slides drew wide attention because of the typeface."}
    ]},
    {id:"d1u5-l8-x5", after:4, type:"mcq", q:"A study guide is set in Sans Forgetica, a broken, hard-to-read typeface, because “difficulty helps memory”. What does the later research suggest?", options:[
      {t:"Careful studies found no reliable memory benefit", ok:true, why:"One 2022 paper concluded it is “not an effective tool for promoting retention.”"},
      {t:"It doubles what students remember", why:"No reliable benefit was found."},
      {t:"It helps memory only when the whole book, not just one page, uses it", why:"Studies didn’t support a benefit in longer texts either."},
      {t:"It is the best choice for students with dyslexia", why:"A hard-to-read typeface is the opposite of what those readers need."}
    ]},
    {id:"d1u5-l8-x6", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="8" y="8" width="324" height="70" rx="4" stroke-width="2"/><text transform="translate(170 54) scale(2)" text-anchor="middle" font-weight="bold">ЯUSSIAN TEA</text><text class="s" x="170" y="104" text-anchor="middle">A café sign for a Russian tea room</text></svg>', alt:"A café sign that reads RUSSIAN TEA, with the R replaced by the Cyrillic letter Я.", cap:"A café sign.", q:"What is the problem with this sign?", options:[
      {t:"Я is a different letter, so Russian readers see nonsense", ok:true, why:"Faux Cyrillic swaps letters that look alike but sound different."},
      {t:"There is no problem; Я is just a decorative R", why:"Я is a real letter with its own sound (“ya”)."},
      {t:"Use more Cyrillic letters for a stronger effect", why:"More look-alike swaps would make it harder to read for everyone."},
      {t:"Cyrillic letters are not allowed on signs", why:"Real Cyrillic is fine; the problem is using it as a fake costume."}
    ]},
    {id:"d1u5-l8-x7", after:5, type:"mcq", q:"A client opens a taco restaurant and asks for “a Mexican font”. What is the best first step?", options:[
      {t:"Ask for three words about how the business should feel", ok:true, why:"Start from the client’s voice, not from a stereotype."},
      {t:"Download a typeface with cactus-shaped letters and a sombrero on the T", why:"That is a novelty cliché that reduces a culture to a costume."},
      {t:"Use the same lettering as every other taco restaurant", why:"A cliché makes the design look like many others."},
      {t:"Refuse to design for restaurants", why:"There is a respectful way to do the job."}
    ]},
    {id:"d1u5-l8-x8", after:13, type:"sort", q:"Is each choice a **good use** of personality or a **risk**?", buckets:["Good use","Risk"], items:[
      {t:"A playful script for the title of a child’s party invitation, calm text for the details", b:0, why:"Personality in one place, readable details."},
      {t:"A dripping-paint typeface for a whole page of safety instructions", b:1, why:"Novelty type ruins readability for important text."},
      {t:"An elegant modern serif for a jewelry shop’s name", b:0, why:"The voice fits the business."},
      {t:"Fake chopstick letters for a family restaurant’s name", b:1, why:"A stereotype, and not what most owners want."},
      {t:"A trendy display face for a logo that must last 20 years", b:1, why:"Trendy looks can date quickly."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Three adjectives", how:["Choose something you will make soon, such as an invitation, a sign or a slide.","Write three adjectives for how it should feel. Choose a typeface whose features match, and keep the details in a calm typeface."]},
     {t:"Spot a mismatch", how:["Find one sign, package or post where the voice of the type doesn’t fit the message.","Photograph it, and write how you would fix it."]},
     {t:"Reflect", how:["Which typeface voice surprised you most in the lab?","Have you ever used a stereotyped or cliché typeface? What would you choose now?"]}
   ], proof:"Five voices described in adjectives, four expressive words, and a dumpling restaurant post in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. For each group in the type part, write two adjectives for its usual voice."}],
   sources:[
     {t:"Jordan et al. (2017), What’s in a typeface? Evidence of the existence of print personalities in Arabic (Frontiers in Psychology)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5651518"},
     {t:"Hazlett, Larson, Shaikh & Chaparro (2013), Two studies on how a typeface congruent with content can enhance onscreen communication (Information Design Journal)", url:"https://microsoft.com/en-us/research/uploads/prod/2021/06/Hazlett-Larson-Shaikh-Chaparo-2013-two-studies-on-how-a-typeface-congruent-with-content-can-enhance-onscreen-communication.pdf"},
     {t:"Huff, Maxwell & Mitchell (2022), Distinctive Sans Forgetica font does not benefit memory accuracy in the DRM paradigm (Cognitive Research: Principles and Implications)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9733772"},
     {t:"CNN Style: The story behind “chop suey” fonts", url:"https://amp.cnn.com/cnn/style/article/chop-suey-fonts-hyphenated"},
     {t:"NPR (2019): Beloved by some, despised by others, the font Comic Sans turns 25", url:"https://www.npr.org/2019/10/30/774850953/beloved-by-some-despised-by-others-the-font-comic-sans-turns-25"}
   ]
  },
  /* ===================== LESSON 9 · Free and open fonts, and licenses ===================== */
  {id:"d1u5-l9", title:"Font licenses and the Open Font License", minutes:75,
   hook:{q:"You download a typeface from a “free fonts” website and use it in a logo for a paying client. Is that fine?", options:["It depends on the license: many “free” fonts are free only for personal use","Yes: free means free for anything","No: fonts may never be used in logos"], answer:0,
     reveal:"**It depends on the license.** Fonts are software, and every font file comes with a license that says what you may do with it. Many fonts on “free fonts” sites are free only for personal projects, and some are copies uploaded without the designer’s permission. The good news: thousands of excellent fonts are free under open licenses, for any use. This lesson shows how to tell the difference, and lesson 10 shows how to find and check good open fonts."},
   goals:[
     "Explain why a font file comes with a license, and what a license can cover",
     "Tell “free for personal use” apart from open (libre) fonts",
     "Explain the main rules of the SIL Open Font License",
     "Use open fonts for real work, and say why you may"
   ],
   learn:[
    {h:"Fonts are software", body:[
      {lead:"When you “buy a font”, you usually buy permission to use it in certain ways."},
      "A font file is software: it contains the letter outlines and instructions for drawing them. Like other software, it comes with a **[[font-license|font license]]**, sometimes called an end-user license agreement (EULA). The license says who may use the font, on how many devices, and for what.",
      "The law around type differs between countries. In the United States, the **design** of a typeface is generally not protected by [[copyright]], but font **files** have often been treated as protected software, although how far that protection goes is still debated. In some other countries, such as Germany, typeface designs themselves can be protected.",
      {key:"Don’t try to work out the law yourself. Check the font’s license: it tells you what you may do."}
    ]},
    {h:"What a license can cover", body:[
      "Font licenses usually separate different kinds of use:",
      {table:[["Kind of use","Example"],["Desktop","Installing the font to make documents, prints, images and often logos"],["Web","Loading the font on a website as a web font"],["App","Building the font into a phone or computer app"],["E-book and PDF","Embedding the font in a file you share"],["Broadcast and video","Using the font on TV or in videos"]]},
      "Commercial licenses often also limit the **number of computers or users**, the **number of website visitors**, or whether you may **change** the letters. A license for a desktop doesn’t automatically cover a website or an app. If you design for a client, the client usually needs a license too.",
      "Fonts that came with your computer are licensed for use on that computer. You can usually use them in documents and print, but you may not copy the font files to other people."
    ]},
    {h:"“Free” can mean different things", body:[
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-rose" x="8" y="8" width="104" height="150" rx="6" stroke-width="2"/><text x="60" y="32" text-anchor="middle" font-weight="bold">Personal</text><text x="60" y="48" text-anchor="middle" font-weight="bold">use only</text><text class="s" x="60" y="76" text-anchor="middle">✓ your own</text><text class="s" x="60" y="90" text-anchor="middle">birthday card</text><text class="s" x="60" y="114" text-anchor="middle">✗ client work</text><text class="s" x="60" y="128" text-anchor="middle">✗ selling</text><rect class="d-gold" x="118" y="8" width="104" height="150" rx="6" stroke-width="2"/><text x="170" y="32" text-anchor="middle" font-weight="bold">Demo or</text><text x="170" y="48" text-anchor="middle" font-weight="bold">trial</text><text class="s" x="170" y="76" text-anchor="middle">✓ testing</text><text class="s" x="170" y="100" text-anchor="middle">✗ missing</text><text class="s" x="170" y="114" text-anchor="middle">letters, or</text><text class="s" x="170" y="128" text-anchor="middle">time limits</text><rect class="d-sage" x="228" y="8" width="104" height="150" rx="6" stroke-width="2"/><text x="280" y="32" text-anchor="middle" font-weight="bold">Open</text><text x="280" y="48" text-anchor="middle" font-weight="bold">(libre)</text><text class="s" x="280" y="76" text-anchor="middle">✓ personal</text><text class="s" x="280" y="90" text-anchor="middle">✓ commercial</text><text class="s" x="280" y="104" text-anchor="middle">✓ change and</text><text class="s" x="280" y="118" text-anchor="middle">share</text><text class="s" x="280" y="142" text-anchor="middle">with conditions</text><text class="s" x="170" y="188" text-anchor="middle">Three meanings of “free font”</text></svg>', alt:"Three boxes. Personal use only: allowed for your own birthday card, not for client work or selling. Demo or trial: allowed for testing, but letters may be missing or there may be time limits. Open (libre): allowed for personal and commercial use, and you may change and share it, with conditions.", cap:"“Free” on a font website can mean three very different things."},
      {list:[
        "**[[personal-use-license|Free for personal use]]:** you may use it for your own, non-commercial projects. Client work, products for sale, business signs and many social media posts for a business are **not** personal use. A commercial license usually costs money.",
        "**Demo or trial:** a sample to test, often with letters or numbers missing, or a time limit.",
        "**[[libre-font|Open (libre) fonts]]:** published under an open license that gives everyone permission in advance to use them, including commercially, and to change and share them, under stated conditions. Most use the SIL Open Font License."
      ]},
      {warn:"Some “free fonts” websites upload commercial fonts without the designer’s permission. Download fonts from the designer, the type foundry (the company that makes them), or a trusted library."}
    ]},
    {h:"Read the labels", body:[
      {h:"Your turn 1"},
      "Practice telling the kinds of “free” apart. Here are five notes like the ones you see on font download pages. The fonts are invented, but the notes are typical.",
      {ol:[
        "“**Breeze Sans.** Free for personal use. For commercial use, buy a license.”",
        "“**Harbor Serif Demo.** Includes A–Z only. The full version has numbers and accents.”",
        "“**Meadow.** Released under the SIL Open Font License 1.1.”",
        "“**Neon Night.** 100% free! Uploaded by a fan.” There is no designer’s name and no license file.",
        "“**Copper Slab.** Desktop license for 1 computer. Web and app licenses are sold separately.”"
      ]},
      "For each font, decide: may you use it for **(a)** your own birthday card, **(b)** a printed poster for a paying client, **(c)** a café’s website? Write yes, no or “check first”, and one short reason.",
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Font","Card · Client poster · Café website","Why"],["Breeze Sans","Yes · No · No","Personal use only. Client and business work need a commercial license."],["Harbor Serif Demo","Check first · No · No","A demo is for testing, and it has no numbers for a date or a price."],["Meadow","Yes · Yes · Yes","An open font: the OFL allows any use, including commercial work."],["Neon Night","Avoid · Avoid · Avoid","No designer and no license: it may be uploaded without permission."],["Copper Slab","Yes · Usually yes · No","A desktop license usually covers prints made on that computer. A website needs a web license."]]},
      "**What to notice.** Only the open font was a clear yes everywhere. The word “free” on a download page tells you the price, not the permission."
    ]},
    {h:"The SIL Open Font License", body:[
      "The **[[sil-ofl|SIL Open Font License]] (OFL)**, version 1.1, was published in 2007 by SIL, a non-profit organization that works with minority languages. It was written for fonts, and it is the most common license for open fonts. All 15 typefaces in the Design Lab use it.",
      {table:[["You may","You must"],["Use the font for any purpose, including commercial work, logos, print, websites and apps","Keep the copyright notice and the license with the font files when you share them"],["Embed it in documents and PDFs; the documents stay yours","Not sell the font files on their own (you may sell them bundled with other software)"],["Change it and share your version","Keep your changed version under the OFL"],["Share the font files with others","Not use a **[[reserved-font-name|Reserved Font Name]]** for a changed version"]]},
      "**Documents are not affected.** A poster, a book or a website that uses an OFL font doesn’t have to be open itself. The license covers the font files, not your work.",
      "A **Reserved Font Name** protects the original from confusion. If a designer reserves a name, a changed version must use a different name. For example, the Design Lab’s Japanese font, Noto Sans JP, is based on Adobe’s Source Han Sans, whose license reserves the name “Source”. That is why the changed version is called Noto, with no “Source” in its name."
    ]},
    {h:"Other open licenses", body:[
      "You will meet a few others:",
      {list:[
        "**Apache License 2.0:** a general open-source software license used for some fonts. It allows commercial use and changes, with conditions such as keeping the notice. You may have met similar [[permissive-license|permissive licenses]] for code.",
        "**Ubuntu Font License:** used by the Ubuntu font family; similar in spirit to the OFL.",
        "**Creative Commons:** made for creative works such as photos and texts ([[creative-commons|Creative Commons]]). Some fonts use it, but most open fonts use the OFL, which was written for fonts."
      ]},
      "**Google Fonts** is a large free library: most of its fonts use the OFL, and some use the Apache license or the Ubuntu Font License. **Fontsource** packages the same kinds of open fonts so websites can host them themselves; the Design Lab’s fonts came from there. Small foundries also share libre fonts, and the **Noto** family covers most of the world’s writing systems."
    ]},
    {h:"Read a real license", body:[
      {h:"Your turn 2"},
      "The OFL is short: about one page. Read it yourself, then answer five questions. Open the [official text of the OFL 1.1](https://openfontlicense.org/open-font-license-official-text/) on your phone or computer. Legal English is hard, even for native speakers. If a sentence is too hard, use the “You may / You must” table earlier in this lesson: it has all five answers.",
      {ol:[
        "May you sell a poster you designed with an OFL font?",
        "May you sell the font file itself, on its own?",
        "You change the letter g in an OFL font whose name, “Sunrise”, is reserved. May you call your version “Sunrise Plus”?",
        "You share an OFL font file with a friend. What must you include?",
        "A website uses an OFL font. Must the website’s own content be open?"
      ]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:[
        "**Yes.** The OFL allows any use, including commercial work. Your poster is your own work.",
        "**No.** The font may not be sold by itself. It may be sold bundled with other software.",
        "**No.** A changed version may not use a Reserved Font Name in its primary name. Choose a new name, such as “Daybreak”.",
        "**The copyright notice and the license.** Each copy must keep them, in the font file or as a text file.",
        "**No.** Using or embedding an OFL font doesn’t change the license of the document or website."
      ]},
      "If you got these right, you understand the main rules of the most common open font license."
    ]},
    {h:"An open-font market sign", body:[
      {h:"Your turn 3"},
      "All 15 typefaces in the Design Lab use the OFL, so you may use them for real commercial work. Make a sign for a small business with them.",
      {lab:"design", tool:"poster", task:"d1u5-l9-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: an open-font market sign",
       prompt:"Make an A4 sign for a honey stall at a farmers’ market, using one or two typefaces from the lab. In your notes, write which typefaces you used, their license, and why you may use them for a paying client.",
       text:"**An open-font market sign.**\n\nAma Owusu sells honey from her own bees at the Saturday farmers’ market. She will pay you to design a sign for her stall, to print at A4.\n\n**Text:**\n“Ama’s Honey”\n“Raw honey from bees in Hillside Valley”\n“Small jar $6 · Large jar $10”\n“Taste before you buy!”\n\n**Your task:** choose one or two typefaces that suit a small, natural, friendly business, and set the sign so the name and prices can be read from 3 meters away. You may add shapes and symbols.\n\n**In your notes, write:**\nWhich typefaces you used.\nTheir license. Scroll to the very bottom of the lab, below the rubric and Saved versions, and find the line “15 free fonts under the SIL Open Font License”.\nOne sentence on why the OFL lets you use them for a paying client.",
       rubric:["I used no more than two typefaces","The typefaces suit a small, natural, friendly business","The name and prices are large enough to read from 3 meters","I wrote down the typefaces and their license","I explained why the OFL allows commercial use"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Name: “Ama’s Honey” in Pacifico, very large, dark brown on a warm yellow background.\nLine 2: Open Sans 400, medium.\nPrices: Open Sans 700, large, in one line.\n“Taste before you buy!”: Open Sans 400, at the bottom, next to a heart symbol.\nNotes: Pacifico and Open Sans, both under the SIL Open Font License 1.1. The OFL allows any use, including commercial work such as a client’s sign. I would keep the license files with the project in case the printer asks.", label:"Model answer to Your turn 3"},
      "A script for two words of personality and a humanist sans for the facts is a classic pair (lesson 6). The license check took one minute, and it protects you and your client."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking “free download” means free for any use","Read the license: personal-use fonts can’t be used for client work"],["Assuming a desktop license covers a website or app","Check each kind of use separately"],["Selling or sharing font files without the license","Keep the notice and license with OFL files; never sell them alone"],["Thinking an OFL font makes your poster “open”","Your work stays yours; the OFL covers the font files"]]}
    ]},
    {h:"Key words", body:[
      {terms:["font-license","personal-use-license","libre-font","sil-ofl","reserved-font-name"]},
      "Read more: the [OFL FAQ](https://openfontlicense.org/ofl-faq/) from SIL answers common questions in plain language."
    ]}
   ],
   try:[
    {id:"d1u5-l9-x1", after:0, type:"mcq", q:"Why does a font file come with a license?", options:[
      {t:"A font is software, and the license sets how you may use it", ok:true, why:"When you get a font, you get permission to use it in certain ways."},
      {t:"Licenses are only needed for fonts with serifs", why:"Every font file has a license, whatever its group."},
      {t:"A license makes the letters look sharper", why:"A license is about permission, not appearance."},
      {t:"Only fonts used in print need licenses; screen fonts are always free to use", why:"Fonts on websites, in apps and in documents are all licensed."}
    ]},
    {id:"d1u5-l9-x2", after:1, type:"mcq", q:"A designer bought a desktop license for a typeface and used it in a client’s brochure. Now the client wants the same typeface on its website. What is the safest assumption?", options:[
      {t:"The website probably needs a web license; check the license first", ok:true, why:"Desktop, web and app use are usually licensed separately."},
      {t:"A desktop license covers all uses forever", why:"Many desktop licenses don’t cover web fonts."},
      {t:"Websites never need font licenses", why:"Web fonts are licensed like other font uses."},
      {t:"The client may copy the font files from the designer’s computer", why:"Font files can’t usually be copied to others under a desktop license."}
    ]},
    {id:"d1u5-l9-x3", after:2, type:"sort", q:"The font says **“Free for personal use”**. Is each use allowed or not without buying a license?", buckets:["Allowed","Needs a license"], items:[
      {t:"A birthday card for your own mother", b:0, why:"Personal, non-commercial use."},
      {t:"A logo for a client who pays you", b:1, why:"Client work is commercial."},
      {t:"T-shirts you will sell online", b:1, why:"Products for sale are commercial."},
      {t:"A practice poster for this course that you keep", b:0, why:"Personal learning use."},
      {t:"A menu for a café", b:1, why:"A business use is commercial."}
    ]},
    {id:"d1u5-l9-x9", after:4, type:"mcq", q:"A download page says: “**Free!** Uploaded by a fan.” It names no designer and has no license file. What should you do?", options:[
      {t:"Avoid it, and look for the font on the designer’s page or choose an open font", ok:true, why:"With no designer and no license, you can’t know that the upload is allowed."},
      {t:"Use it, because the page says the font is free", why:"“Free” here tells you the price, not your permission."},
      {t:"Use it only for client work, where nobody will notice", why:"Client work needs a clear license even more."},
      {t:"Use it, but change its name in your documents", why:"Renaming doesn’t give you a license."}
    ]},
    {id:"d1u5-l9-x4", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="8" y="8" width="324" height="104" rx="6" stroke-width="2"/><text x="20" y="34" font-weight="bold">Open Sans · SIL Open Font License 1.1</text><text x="20" y="60">You want to: print and sell posters</text><text x="20" y="82">set in it, and sell the font file</text><text x="20" y="104">on its own.</text><text class="s" x="170" y="136" text-anchor="middle">Which part does the OFL allow?</text></svg>', alt:"A card: Open Sans, SIL Open Font License 1.1. You want to print and sell posters set in it, and sell the font file on its own.", cap:"Two plans for an OFL font.", q:"Which part of the plan does the OFL allow?", options:[
      {t:"Selling the posters; not selling the font file on its own", ok:true, why:"Any use of the font is allowed, but the files may not be sold by themselves."},
      {t:"Selling the font file on its own, but not selling the posters made with it", why:"It is the other way round."},
      {t:"Both", why:"The OFL forbids selling the font files on their own."},
      {t:"Neither", why:"Commercial use of the font in your work is allowed."}
    ]},
    {id:"d1u5-l9-x5", after:5, type:"mcq", q:"You improve an OFL font whose name, “Harbor”, is a Reserved Font Name, and you want to share it. What must you do?", options:[
      {t:"Give it a new name and keep it under the OFL", ok:true, why:"Changed versions may not use the reserved name, and they stay under the OFL."},
      {t:"Call it “Harbor 2” and choose any license", why:"The reserved name can’t be used, and the license must stay the OFL."},
      {t:"Ask every user to pay you for the changes", why:"You may not sell the font on its own, and it must stay under the OFL."},
      {t:"Keep the name; reserved names only apply to printing", why:"Reserved names apply to the primary font name of changed versions."}
    ]},
    {id:"d1u5-l9-x6", after:5, type:"mcq", q:"A bookshop’s website uses an OFL font. Does the OFL make the bookshop’s website content open or free to copy?", options:[
      {t:"No; the OFL covers only the font files", ok:true, why:"Embedding an OFL font doesn’t change the license of the work."},
      {t:"Yes; everything that uses an OFL font becomes open", why:"The OFL says documents that use the font are not affected."},
      {t:"Only the headings become open", why:"No part of the content is affected."},
      {t:"Only if the site also shows the font’s name", why:"Showing the name doesn’t change anything."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Read one real download page", how:["Find a font you like on a font website.","Find the words that describe its license. Which kind of “free” is it: personal use, demo, or open?"]},
     {t:"Explain it to a friend", how:["Explain to a friend or colleague, in two or three sentences, why “free” fonts are not always free for client work.","Tell them what the OFL allows."]},
     {t:"Reflect", how:["Did any “free” font surprise you?","What will you tell a friend who asks if a font is free to use?"]}
   ], proof:"Decisions for five download notes, answers about the OFL, and a market sign set in open fonts in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional background. This lesson’s main reading is the short OFL text and its FAQ, linked above."}],
   sources:[
     {t:"SIL: Open Font License 1.1, official text", url:"https://openfontlicense.org/open-font-license-official-text/"},
     {t:"SIL: OFL FAQ", url:"https://openfontlicense.org/ofl-faq/"},
     {t:"U.S. Copyright Office, Circular 33: Works Not Protected by Copyright", url:"https://www.copyright.gov/circs/circ33.pdf"},
     {t:"Monotype: Update on the application of copyright law to typeface design and font software", url:"https://www.monotype.com/resources/update-application-copyright-law-typeface-design-and-font-software"},
     {t:"Google Fonts on GitHub: license folders", url:"https://github.com/google/fonts"}
   ]
  },
  /* ===================== LESSON 11 (shown as lesson 10) · Finding and checking open fonts ===================== */
  {id:"d1u5-l11", title:"Finding and checking open fonts", minutes:65,
   hook:{q:"Two websites offer the same typeface as a free download. One is the type designer’s own page. The other is a “free fonts” site full of ads, with no license file. Which should you use?", options:["The designer’s own page","Either one: the letters are the same","The ads site, because it has more fonts"], answer:0,
     reveal:"**The designer’s own page.** The letters may look the same, but only the real source gives you the real license. Copies on unknown sites may be uploaded without permission, may be old versions, and may be missing letters. In this lesson you learn where good open fonts come from, how to test a free font for a job, and how to keep its license with your work."},
   goals:[
     "Find open fonts from sources you can trust",
     "Test a free font for a job: characters, styles and quality",
     "Check a font’s license step by step",
     "Keep fonts and their licenses together with your project files"
   ],
   learn:[
    {h:"Where good open fonts come from", body:[
      {lead:"Thousands of excellent fonts are open. Get them from a source you can trust."},
      {list:[
        "**Google Fonts:** a large free library. Each font page shows its license, and the download includes the license file. Most of its fonts use the OFL.",
        "**Fontsource:** packages open fonts so websites can host them themselves. The Design Lab’s 15 fonts came from there.",
        "**The designer or the foundry:** many type designers and small foundries share some of their fonts under the OFL on their own websites.",
        "**Noto:** a large family, started by Google, that aims to cover all the world’s writing systems, from Arabic to Thai to Cherokee.",
        "**Your own computer:** system fonts are licensed for use on that device. You can use them in your own documents, but you may not share the files (lesson 9)."
      ]},
      "Sites that collect “free fonts” from everywhere are riskier: some list personal-use fonts or copies uploaded without permission. If a site names no designer and has no license, go to the designer’s own page.",
      {key:"Trusted source first: the designer, the foundry, or a library that shows the license."}
    ]},
    {h:"Is a free font good enough?", body:[
      "A font can be free and legal and still be wrong for the job. Before you choose one, test it like any other typeface (lesson 5):",
      {list:[
        "**Characters:** type real words from the job, with names, accents and symbols, such as “Café Ñandú · €12 · 50%”. If a letter is missing, the app shows an empty box, or it borrows that letter from a different font, so it looks wrong next to the others.",
        "**Styles:** does the family have the weights and the italic you need? A font with one weight can’t make a clear hierarchy on its own.",
        "**Numbers:** check dates, prices and phone numbers. Are 1, l and I different? Do numbers line up in a price list?",
        "**Quality:** look at whole lines at the real size. Uneven gaps between letters, wobbly curves or a few letters that look darker than the rest are warning signs."
      ]},
      "Large libraries such as Google Fonts check fonts before they publish them, so quality there is usually good. A font from a single unknown website may be fine, or rough: test it."
    ]},
    {h:"A font note for a client", body:[
      {h:"Your turn 1"},
      "Test open typefaces with a client’s real text in the Type Studio.",
      {lab:"design", tool:"type", task:"d1u5-l11-s1", textLabel:"Your brief", t:"Your turn 1: a font note for a client",
       prompt:"In the Type tester, test at least four typefaces with a bakery’s real menu text. Check the accents and symbols, the weights and the look at the real size. Then write a short font note for the client.",
       text:"**A font note for a client.**\n\nMariana runs a small bakery, Panadería Sol, and wants a menu board in Spanish and English. She asks you: “Which fonts can we use, and are we allowed to?”\n\n**Real text:**\n“Panadería Sol · Pan dulce · Empanadas de piña · Café con leche €2,50 · Niños: 50% off”\n\n**Steps:**\nFirst, open the **Type tester**. Type or paste the real text into **Your own text**. Set **Size** to about 28 px.\nThen try at least four typefaces. Look closely at **í**, **ñ**, **é**, **€** and **%**. Do they match the other letters?\nNext, choose two candidates: one for the bakery’s name and one for the menu items. For each, move the **Weight** slider. Which weights does it have?\nFinally, write a font note for Mariana: the two typefaces, the weights each one has, what you checked in the characters, and their license. To find the license, scroll to the very bottom of the lab.",
       rubric:["I tested the client’s real text, with its accents and symbols","I compared at least four typefaces","I checked which weights my two candidates have","My note names the license and says whether the bakery may use the fonts","I gave a reason from the job for each choice"]},
      "A model note is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Font note for Panadería Sol\nName: Zilla Slab 700. It is sturdy and friendly, and it has two weights, 400 and 700.\nMenu items: Open Sans, with weights from 300 to 800. It is calm and easy to read on a board.\nCharacters: in my test, í, ñ, é, € and % matched the other letters in both typefaces.\nLicense: both use the SIL Open Font License 1.1. The bakery may use them for free on its menu board, signs and website. I will keep the license files with the project.", label:"Model answer to Your turn 1"},
      "If a character had been missing, the tester would show it in a different typeface or as an empty box. Then the font fails this job, however nice it looks. Pacifico or Bebas Neue for the menu items would also fail, for a different reason: they are display faces, not text faces (lesson 5)."
    ]},
    {h:"How to check a license", body:[
      {ol:[
        "**Find the license.** Look for a file called OFL.txt, LICENSE or similar in the download, or a “License” section on the font’s page.",
        "**Find the kind of use.** Desktop, web, app, logo, video? Is your project personal or commercial?",
        "**Check the source.** Is it the designer, the foundry or a trusted library?",
        "**Save the license with your project files**, so you, your client or a printer can check it later.",
        "**Ask if unsure.** Foundries answer license questions. If you can’t be sure, choose an open font instead."
      ]},
      {tip:"An OFL font doesn’t require a credit line on your poster or website. Some designers still add a credit in a website’s footer or a book’s colophon as a thank-you."}
    ]},
    {h:"License detective", body:[
      {h:"Your turn 2"},
      "Check three real fonts. Choose them from your own computer’s or phone’s apps, from a font library such as Google Fonts, or from a “free fonts” website you find by searching.",
      {ol:[
        "For each font, write: **its name**, **where it came from**, and **its license** (or “I couldn’t find one”).",
        "For each, decide: may you use it for **(a)** your own birthday card, **(b)** a logo for a client, **(c)** a business website?",
        "Mark any font where you aren’t sure, and write what you would do."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Font and source","License","Card · Logo · Website"],["A sans from Google Fonts","SIL OFL 1.1","Yes · Yes · Yes"],["A script from a “free fonts” site","“Free for personal use”","Yes · No (buy a license) · No"],["A serif that came with a laptop","System font license","Yes · Usually yes, check · Not as a web font file"]]},
      "**What to notice.** The same word, “free”, led to three different answers. The font from the “free fonts” site was the riskiest: if you can’t find the designer and a clear license, don’t use it for client work. An open font from a trusted library is the safest choice for any job."
    ]},
    {h:"Keep fonts and licenses together", body:[
      "A license only helps if you can find it later. A few habits keep you and your clients safe:",
      {list:[
        "**One folder per project**, with a fonts folder inside. Put each font file there with its license file. For OFL fonts, it is usually called OFL.txt.",
        "**A short note** in the folder: the font name, where you got it, the date, and the license.",
        "**Handing over to a client:** you may give open font files to a client, together with the license file. Commercial fonts are different: usually the client must buy their own license, so don’t send them your files.",
        "**Websites:** if you host web fonts on your own site, keep the license file with them in the same way."
      ]},
      {tip:"Make a starter kit: a folder of three or four open fonts you trust, each with its license. Most projects can start from it."}
    ]},
    {h:"A project font folder", body:[
      {h:"Your turn 3"},
      "Set up a real font folder. You need a computer, or a phone with a files app. If you can’t download files now, write the steps on paper and come back later.",
      {ol:[
        "Make a folder called **Fonts: starter kit**.",
        "From Google Fonts or a designer’s own page, download one open font you liked in this unit. Open Sans, Zilla Slab and EB Garamond are all on Google Fonts.",
        "Find the license file in the download. Read its name and its first lines: which license is it?",
        "Make a short text note in the folder: the font name, where it came from, today’s date and the license.",
        "Write one sentence: what would you send to a client who wants to use this font too?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Folder: Fonts: starter kit\n· ZillaSlab-Regular.ttf\n· ZillaSlab-Bold.ttf\n· OFL.txt\n· font-notes.txt\n\nfont-notes.txt: Zilla Slab · from Google Fonts · downloaded March 3 · SIL Open Font License 1.1.\n\nFor the client: “You may use Zilla Slab for free, for any use. I’ll send you the font files with the license file, OFL.txt. Please keep them together.”", label:"Model answer to Your turn 3"},
      "**What to notice.** The license file travels with the font. Months later, you, your client or a printer can see at once that the font is safe to use."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Downloading fonts from unknown re-upload sites","Get fonts from the designer, the foundry or a trusted library"],["Testing a free font only with its sample sentence","Test with the real text, including accents, symbols and numbers"],["Choosing a free font with one weight for a long document","Check that it has the weights and the italic you need"],["Losing the license file","Keep the license with the font files in the project folder"],["Sending a client your commercial font files","Send open fonts with their license; for commercial fonts, the client buys a license"]]}
    ]},
    {h:"Key words", body:[
      {terms:["libre-font","character-set","type-specimen","system-font"]},
      "Read more: the [OFL FAQ](https://openfontlicense.org/ofl-faq/) from SIL answers common questions, such as how to share open fonts with others."
    ]}
   ],
   try:[
    {id:"d1u5-l11-x1", after:0, type:"mcq", q:"You need an open font for a client’s poster. Which download is the safest?", options:[
      {t:"The designer’s page or a library page that shows the license", ok:true, why:"A trusted source gives you the real files and the real license."},
      {t:"Any site where the download costs nothing", why:"A free download says nothing about your permission."},
      {t:"A file a friend sent you in a chat, with no license", why:"Without a license, you can’t know what is allowed."},
      {t:"The site with the most fonts", why:"Size doesn’t make a site trustworthy."}
    ]},
    {id:"d1u5-l11-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="8" y="8" width="324" height="40" rx="4" stroke-width="1.5"/><text x="20" y="34">Café Ñandú · €12</text><text class="s" x="322" y="34" text-anchor="end">font A</text><rect class="d-panel" x="8" y="58" width="324" height="40" rx="4" stroke-width="1.5"/><text x="20" y="84">Caf</text><rect class="d-rose" x="45" y="70" width="9" height="16" fill="none" stroke-width="1.5"/><rect class="d-rose" x="64" y="70" width="9" height="16" fill="none" stroke-width="1.5"/><text x="76" y="84">and</text><rect class="d-rose" x="103" y="70" width="9" height="16" fill="none" stroke-width="1.5"/><text x="118" y="84">·</text><rect class="d-rose" x="128" y="70" width="9" height="16" fill="none" stroke-width="1.5"/><text x="140" y="84">12</text><text class="s" x="322" y="84" text-anchor="end">font B</text><text class="s" x="170" y="120" text-anchor="middle">The same menu line in two free fonts.</text></svg>', alt:"Two rows show the menu line Café Ñandú, 12 euros. In font A every letter appears. In font B, the é, the Ñ, the ú and the euro sign are empty boxes.", cap:"A character test with real text.", q:"What does the test show about **font B**?", options:[
      {t:"It is missing characters the job needs, so it fails this job", ok:true, why:"Empty boxes mean the font has no letter for that character."},
      {t:"Its license doesn’t allow Spanish words", why:"Licenses don’t limit languages; the letters simply aren’t in the font."},
      {t:"It is set too small to show the accents", why:"Size doesn’t remove letters; the boxes mean missing characters."},
      {t:"It is fine, because the boxes will disappear when you print", why:"Missing letters print as boxes or in another font."}
    ]},
    {id:"d1u5-l11-x3", after:1, type:"sort", q:"You test a free font for a job. Is each one a **good sign** or a **warning sign**?", buckets:["Good sign","Warning sign"], items:[
      {t:"Accents such as ñ and é match the other letters", b:0, why:"The characters you need are there and fit the design."},
      {t:"An empty box appears where € should be", b:1, why:"A missing character."},
      {t:"The family has regular, bold and italic", b:0, why:"You have the styles for a clear hierarchy."},
      {t:"Some pairs of letters have much bigger gaps than others", b:1, why:"Uneven spacing is a sign of poor quality."},
      {t:"A few letters look darker than the rest of the line", b:1, why:"Uneven color is another quality warning."}
    ]},
    {id:"d1u5-l9-x7", after:4, type:"order", q:"Put the steps for checking a font in a sensible order.", items:[
      {t:"Find the license file or license section", why:"You need to read it first."},
      {t:"Identify your kind of use: personal or commercial, desktop, web or app", why:"The use decides which permissions matter."},
      {t:"Check that the font came from the designer, foundry or a trusted library", why:"A license from an unofficial re-upload may not be real."},
      {t:"Save the license with your project files", why:"You can show it later to a client or printer."}
    ]},
    {id:"d1u5-l9-x8", after:4, type:"spot", q:"A student wrote these notes about font licenses. Tap the ones that are **wrong**.", ask:"wrong", parts:[
      {t:"Fonts on Google Fonts mostly use the OFL.", flag:false, why:"True: most use the OFL; some use Apache or the Ubuntu Font License."},
      " ",
      {t:"An OFL font requires a credit line on every poster.", flag:true, why:"The OFL doesn’t require a credit on your work; some people add one as thanks."},
      " ",
      {t:"Fonts that came with my laptop may be copied to my friends.", flag:true, why:"System fonts are licensed for use on that computer, not for sharing."},
      " ",
      {t:"A “free fonts” website may host fonts without permission.", flag:false, why:"True: some sites re-upload commercial fonts."},
      " ",
      {t:"Free for personal use means free for my clients too.", flag:true, why:"Client work is commercial use."}
    ]},
    {id:"d1u5-l11-x4", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="8" y="8" width="156" height="120" rx="6" stroke-width="2"/><text x="20" y="32" font-weight="bold">Project A</text><text class="s" x="20" y="56">Meadow-Regular.ttf</text><text class="s" x="20" y="74">Meadow-Bold.ttf</text><rect class="d-panel" x="176" y="8" width="156" height="120" rx="6" stroke-width="2"/><text x="188" y="32" font-weight="bold">Project B</text><text class="s" x="188" y="56">Meadow-Regular.ttf</text><text class="s" x="188" y="74">Meadow-Bold.ttf</text><text class="s" x="188" y="92">OFL.txt</text><text class="s" x="188" y="110">font-notes.txt</text><text x="86" y="152" text-anchor="middle" font-weight="bold">A</text><text x="254" y="152" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two project folders. Folder A holds two font files. Folder B holds the same two font files, plus OFL.txt and font-notes.txt.", cap:"Two fonts folders for the same project.", q:"Which folder will cause fewer problems later, and why?", options:[
      {t:"B, because the license and a note travel with the font files", ok:true, why:"Anyone can see later where the font came from and what is allowed."},
      {t:"A, because fewer files are easier to send", why:"Without the license, nobody can check the permission later."},
      {t:"A, because open fonts never need their license file", why:"The OFL asks you to keep the license with the files when you share them."},
      {t:"They are equally good, because licenses are online anyway", why:"Pages change and disappear; a saved license stays."}
    ]},
    {id:"d1u5-l11-x5", after:7, type:"match", q:"Match each situation to the best action.", pairs:[
      ["A client wants the OFL font you used","Send the font files with OFL.txt","The OFL lets you share the files with the license."],
      ["A client wants the commercial font you bought","The client buys their own license","Commercial licenses usually don’t let you pass files on."],
      ["You host an open font on your own website","Keep the license file with the web font files","The same habit works on the web."],
      ["You can’t find any license for a font","Choose a different, open font","No license means no clear permission."]
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Audit your fonts", how:["Look at the fonts you have downloaded or used in past projects.","For each one you used in work for others, find its license. Replace any you can’t confirm with an open font."]},
     {t:"Build a starter kit", how:["Choose three open fonts you like: one serif, one sans serif and one display face.","Save them with their license files in one folder for future projects."]},
     {t:"Reflect", how:["Which source will you use first next time you need a font?","What will you check before you use a free font for someone else?"]}
   ], proof:"A font note for a client, a table of three fonts and their licenses, and a starter-kit font folder with license files."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional background. This lesson’s main reading is the OFL FAQ, linked in Key words."}],
   sources:[
     {t:"SIL: OFL FAQ", url:"https://openfontlicense.org/ofl-faq/"},
     {t:"Google Fonts on GitHub: license folders", url:"https://github.com/google/fonts"}
   ]
  },
  /* ===================== LESSON 10 · Practice: one headline, five typefaces ===================== */
  {id:"d1u5-l10", title:"Practice: one headline, five typefaces", minutes:75,
   hook:{q:"You set the same event headline in five different typefaces. Will people expect the same kind of event each time?", options:["No: each typeface changes what people expect","Yes: only the words matter","Only if the colors change too"], answer:0,
     reveal:"**No.** The same words in a script, a slab, a modern serif, a display face and a monospace suggest five different events: a wedding, a county fair, a fashion show, a sports match, a tech meetup. Designers use this on purpose. Before choosing, they **audition** several typefaces and test them with people. In this lesson you do the same, and in lesson 12 you redo your starting poster."},
   goals:[
     "Use the whole unit as a checklist for choosing type",
     "Audition five typefaces for one headline, and describe each voice",
     "Test typeface choices with real people",
     "Match one set of typefaces to different events"
   ],
   learn:[
    {h:"The unit as a toolbox", body:[
      {lead:"You now have a question for every part of a type choice."},
      {table:[["Lesson","Ask yourself"],["Type, typefaces, fonts","Which family, and which weights and styles?"],["Anatomy","How big is the x-height? Are counters open?"],["Groups","Which group fits: serif, slab, sans, script, display, mono?"],["History","Which tool and time does this typeface remember?"],["Choosing","What is the job, the place, the reader?"],["Pairing","One family, or a clear contrast with clear roles?"],["Legibility","Can people tell every letter apart at the real size?"],["Personality","Does the voice fit three adjectives from the brief?"],["Licenses","May I use this font for this job?"]]},
      "You don’t need every question every time. Use the table when a design feels wrong and you can’t say why."
    ]},
    {h:"Audition before you choose", body:[
      "Designers rarely pick the first typeface they think of. They **audition**: they set the real headline in several typefaces from different groups, side by side, at the real size. Then they compare and test. The first idea is often the most obvious one, not the best.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="8" y="8" width="324" height="40" rx="4" stroke-width="1.5"/><text transform="translate(18 36) skewX(-12) scale(1.6)">Lanterns on the River</text><rect class="d-panel" x="8" y="54" width="324" height="40" rx="4" stroke-width="1.5"/><text transform="translate(18 82) scale(1.5)" font-weight="bold">Lanterns on the River</text><rect class="d-panel" x="8" y="100" width="324" height="40" rx="4" stroke-width="1.5"/><text transform="translate(18 128) scale(0.85 1.9)" font-weight="bold">LANTERNS ON THE RIVER</text><rect class="d-panel" x="8" y="146" width="324" height="40" rx="4" stroke-width="1.5"/><text transform="translate(18 174) scale(1.25)" font-family="monospace">Lanterns on the River</text><rect class="d-panel" x="8" y="192" width="324" height="40" rx="4" stroke-width="1.5"/><text transform="translate(18 220) scale(1.4)" letter-spacing="2">lanterns on the river</text><text class="s" x="326" y="44" text-anchor="end">script-like</text><text class="s" x="326" y="90" text-anchor="end">bold sans</text><text class="s" x="326" y="136" text-anchor="end">display</text><text class="s" x="326" y="182" text-anchor="end">monospace</text><text class="s" x="326" y="228" text-anchor="end">light, spaced</text><text class="s" x="170" y="246" text-anchor="middle">One headline, five voices</text></svg>', alt:"The headline Lanterns on the River set five times: slanted like handwriting, in a bold sans serif, in tall narrow display capitals, in a typewriter-like monospace, and in light, widely spaced lowercase. Each has a small label.", cap:"An audition: the same headline in five styles."}
    ]},
    {h:"Five typefaces, one headline", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"poster", task:"d1u5-l10-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 1: five typefaces, one headline",
       prompt:"Make an audition page: set the same festival headline five times, each in a typeface from a different group. In your notes, write each one’s group and two adjectives. Then mark the one you would choose with a star, and write why.",
       text:"**Five typefaces, one headline.**\n\nA town holds a lantern festival by the river in autumn. Families float paper lanterns, there is music and street food, and the evening is calm and magical.\n\n**Headline:** “Lanterns on the River”\n\n**Steps:**\nFirst, tap **＋ Heading** and type the headline. Drag it to the top of the page.\nThen add the next one the same way. A new heading lands almost on top of the last one, so drag each one down before you add the next. Make all five about the **same size**, and leave a gap between them.\nNext, set each one in a typeface from a **different group**: for example Pacifico (script), Zilla Slab (slab), Bodoni Moda (modern serif), Bebas Neue (display) and Jost (geometric sans).\nAfter that, write in your notes, for each one: the **group** and **two adjectives** for its voice. You don’t need to put these on the page.\nFinally, mark your choice with a star symbol (**＋ Symbol**). If the lab says “Blocks overlap”, make that headline narrower so the star fits beside it, or put the star just above it. Select the star and check its contrast under **Color**; choose a darker color if it fails. Write one sentence in your notes about why you chose it.",
       rubric:["The same headline appears five times at about the same size, with no overlaps","Each uses a typeface from a different group","My notes give each one’s group and two adjectives","I marked one choice with a star that is easy to see","My reason comes from the festival’s mood and from legibility"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Typeface (group)","Two adjectives"],["Pacifico (script)","Cheerful, handmade"],["Zilla Slab (slab serif)","Sturdy, friendly"],["Bodoni Moda (modern serif)","Elegant, formal"],["Bebas Neue (display)","Loud, sporty"],["Jost (geometric sans)","Clean, modern"]]},
      {ex:"My choice: Bodoni Moda, in a regular weight, large.\nWhy: the festival is calm and magical. Bodoni’s fine lines feel elegant and a little old, like the glow of paper lanterns. At poster size its thin strokes stay visible. For the details, I would pair it with a calm sans such as Open Sans (lesson 6).", label:"Model answer to Your turn 1"},
      "Many people choose Bodoni Moda or Pacifico for this festival. **Bebas Neue** usually feels too loud and sporty, and **Zilla Slab** too practical, though both are good typefaces for other jobs. If you chose differently, check that your reason comes from the **mood of the event** and that the headline is still easy to read."
    ]},
    {h:"Test with people", body:[
      {h:"Your turn 2"},
      "Your adjectives are a guess. Check them with real people. You met the **[[five-second-test|five-second test]]** in Unit 1; here is a version for type.",
      {ol:[
        "Take a screenshot of your audition page, or write the headline five ways on paper.",
        "Show it to **three people** for about five seconds each. Don’t explain the event.",
        "Ask: **“What kind of event do you think each one is?”** Write their answers.",
        "Then tell them it is a calm, magical lantern festival, and ask: **“Which one fits best?”**",
        "Compare their answers with your adjectives and your choice. Did anything surprise you?"
      ]},
      "A model of what testers often say is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Typeface","What testers often say"],["Pacifico","A party, a café opening, a children’s event"],["Zilla Slab","A fair, a farmers’ market, a workshop"],["Bodoni Moda","A fashion show, a concert, a gala"],["Bebas Neue","A sports match, a sale, an action film"],["Jost","A tech or design event, a modern shop"]]},
      "Testers usually agree more than you expect, which shows that typeface personality is shared. When they disagree with you, take it seriously: **your audience’s first impression is the one that counts.** If two of three testers chose a different typeface than you did, look again at that one."
    ]},
    {h:"One audition, three events", body:[
      {h:"Your turn 3"},
      "An audition page is useful again later. Look at the five headlines you set in Your turn 1, and imagine the same five typefaces for three new events:",
      {ol:[
        "**A neighborhood picnic** in the park on a Sunday afternoon.",
        "**An open day at a law office**, for people who need free legal advice.",
        "**A night run** through the city: 10 km, with music along the way."
      ]},
      "For each event, choose one of your five typefaces for the headline, and write the two adjectives that it shows. Then name one typeface that would be clearly wrong, and why. Do this on paper or in your notes.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {table:[["Event","A good choice","Clearly wrong"],["Neighborhood picnic","Pacifico: cheerful, handmade","Bodoni Moda: too formal and cool"],["Law office open day","Jost: clean, calm (Bodoni Moda can also work for a formal firm)","Pacifico: too playful for legal help"],["Night run","Bebas Neue: loud, energetic","Bodoni Moda: elegant but delicate, not sporty"]]},
      "**What to notice.** The same five typefaces served three very different events. A typeface isn’t good or bad on its own: it fits a job, or it doesn’t. That is why designers keep audition pages and type notebooks."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing the first typeface that comes to mind","Audition several from different groups"],["Judging only by your own taste","Test with three real people from the audience"],["Comparing typefaces at different sizes","Audition at the same, real size"],["Calling a typeface just “nice”","Name two adjectives for its voice"]]}
    ]},
    {h:"Key words", body:[
      {terms:["typeface-personality","type-congruence","type-specimen"]}
    ]}
   ],
   try:[
    {id:"d1u5-l10-x1", after:0, type:"match", q:"Match each problem to the lesson question that would catch it.", pairs:[
      ["The 1 and l in a code look the same","Can people tell every letter apart?","A legibility question."],
      ["A sympathy card in party letters","Does the voice fit the brief?","A personality question."],
      ["Three similar sans serifs on one page","One family, or a clear contrast?","A pairing question."],
      ["A logo set in a “personal use only” font","May I use this font for this job?","A license question."]
    ]},
    {id:"d1u5-l10-x2", after:1, type:"mcq", q:"Why do designers audition several typefaces at the same size?", options:[
      {t:"So they compare only the typefaces, not differences in size", ok:true, why:"Same size, same words: the typeface is the only thing that changes."},
      {t:"Because all typefaces look identical when they are set at the same size", why:"They look different; that is the point of comparing."},
      {t:"Because clients only pay for five typefaces", why:"Auditions are about choosing well, not about payment."},
      {t:"So the page has five headlines", why:"The audition page is a tool for choosing, not the final design."}
    ]},
    {id:"d1u5-l10-x3", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 140"><rect class="d-panel" x="8" y="8" width="156" height="88" rx="4" stroke-width="2"/><text transform="translate(86 50) scale(0.95 2.1)" text-anchor="middle" font-weight="bold">KIDS’ BOOK FAIR</text><rect class="d-panel" x="176" y="8" width="156" height="88" rx="4" stroke-width="2"/><text transform="translate(254 46) scale(1.35)" text-anchor="middle" font-weight="bold">Kids’ Book Fair</text><path class="d-gold" d="M206 64 C218 56 230 72 242 64 C254 56 266 72 278 64 C290 56 300 70 304 66" stroke-width="3" fill="none"/><text x="86" y="120" text-anchor="middle" font-weight="bold">A</text><text x="254" y="120" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two headlines for a children’s book fair. A: tall, narrow, heavy capitals. B: rounded bold upper and lower case with a playful wavy line underneath.", cap:"Two headlines for a children’s book fair.", q:"Which headline fits a children’s book fair better?", options:[
      {t:"B: rounded upper and lower case feels friendly and easy to read", ok:true, why:"Round, friendly letters fit the audience; capitals in narrow display type feel loud and sporty."},
      {t:"A, because capitals are easier for children to read than lowercase letters", why:"Children mostly learn to read in lowercase, and the narrow capitals feel like a sports poster."},
      {t:"A, because tall letters can be seen from further away", why:"Both are large; the voice of A doesn’t fit children."},
      {t:"Neither, because children’s events must use script", why:"Scripts are harder for young readers."}
    ]},
    {id:"d1u5-l10-x4", after:5, type:"mcq", q:"In a test, two of your three testers think your chosen headline typeface looks like “a sports match”, but your event is a calm poetry evening. What should you do?", options:[
      {t:"Take their first impression seriously and audition calmer typefaces", ok:true, why:"The audience’s first impression is what the poster will create."},
      {t:"Keep it: testers are not designers, so their first impressions don’t count", why:"Their impressions are exactly what you are designing for."},
      {t:"Add the word “calm” to the headline", why:"Words that fight the type send mixed messages."},
      {t:"Test with different people until someone agrees", why:"That hides a real problem."}
    ]},
    {id:"d1u5-l10-x8", after:8, type:"match", q:"Match each event to the typeface voice that suits it best.", pairs:[
      ["A neighborhood picnic","Script: cheerful, handmade","A relaxed, friendly event."],
      ["A law office open day","Geometric sans: clean, calm","Serious and trustworthy, without being cold."],
      ["A 10 km night run","Display: loud, energetic","Tall, heavy capitals feel fast and sporty."],
      ["A fashion show","Modern serif: elegant, formal","Hair-thin lines feel refined."]
    ]},
    {id:"d1u5-l10-x9", after:8, type:"mcq", q:"In an audition, Bebas Neue is clearly wrong for a picnic but just right for a night run. What does this show?", options:[
      {t:"A typeface isn’t good or bad on its own: it fits a job or it doesn’t", ok:true, why:"Fit depends on the message and the audience."},
      {t:"Bebas Neue is a badly designed typeface", why:"It works well for the right job."},
      {t:"The audition was unfair, because the events were different", why:"Comparing jobs is the point of this exercise."},
      {t:"Every event should use a display typeface", why:"Display faces fit some events, not all."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Audition for a real job", how:["Choose a headline you need soon: an event, a sign, a slide title, a social post.","Set it in five typefaces from different groups and show them to two people before you choose."]},
     {t:"Make a type notebook", how:["Start a page (paper or digital) for typefaces you like.","For each, note its group, two adjectives, a good use, and its license."]},
     {t:"Reflect", how:["Which typeface surprised you most in your audition?","Did your testers agree with you? What did you learn from them?"]}
   ], proof:"An audition page with five typefaces, notes from testing with three people, and choices for three new events."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional review. Read the type part again and see how much more you notice now."}],
   sources:[
     {t:"Google Fonts Knowledge: Choosing type", url:"https://fonts.google.com/knowledge/choosing_type"},
     {t:"Butterick’s Practical Typography (free online book)", url:"https://practicaltypography.com/"}
   ]
  },
  /* ===================== LESSON 12 · Practice: the storytelling poster again ===================== */
  {id:"d1u5-l12", title:"Practice: the storytelling poster again", minutes:70,
   hook:{q:"You are about to redo the type-only poster from lesson 1. What should you do first?", options:["Write three adjectives for the mood","Choose the background color","Open the typeface you used last time"], answer:0,
     reveal:"**Write three adjectives.** The mood decides which typefaces to audition, how to pair them and where the personality goes. Colors and layout come after that. In this lesson you plan, make the poster again, and compare it with your first one."},
   goals:[
     "Plan a type-only design from three adjectives",
     "Redo the starting type-only poster, using the whole unit",
     "Compare the two versions and explain what changed"
   ],
   learn:[
    {h:"Plan before you start", body:[
      {h:"Your turn 1"},
      "Plan the poster on paper or in your notes before you open the lab. The brief is the same as in lesson 1: an A4 poster, using only text, for “Stories After Dark”, an evening of folk tales at the Eastside Library.",
      {ol:[
        "Write **three adjectives** for the mood of the evening.",
        "**Audition** at least three typefaces for the title. Use the Type tester, or look back at your audition page from lesson 11.",
        "Choose **one family** or **a clear pair**, and write each typeface’s job.",
        "Plan **three levels**: the title; the day, time and place; and the small extra line. Write a size for each.",
        "Write one check you will do at the end, such as “read the extra line at its real size”."
      ]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Adjectives: mysterious, warm, old.\nAudition: EB Garamond (warm, bookish), Bodoni Moda (elegant, but a little cold), Pacifico (friendly, but too cheerful for “after dark”).\nChoice: EB Garamond for the title and line 2, Open Sans for the facts. A clear pair: an old-style serif and a humanist sans.\nLevels: title 64 pt; day, time and place 16 pt bold; extra line 12 pt.\nCheck: look at the whole page small to see that the title reads first, then read the 12 pt line at full size.", label:"A model plan"},
      "Your plan can be different. What matters is that each choice comes from your adjectives or from the job."
    ]},
    {h:"Your final poster", body:[
      "Now make the poster from your plan. Use everything you have learned. The lab already shows your first version in the **Before and after** panel below the page. Try not to study it until you finish.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u5-l1-s0-after", start:"poster-blank", textLabel:"Your brief", t:"Final task: a type-only poster",
       prompt:"Make the storytelling poster again, using only text. Choose typefaces for the job and the mood, pair them clearly, keep every fact legible, and use only open fonts from the lab. Then save, and compare it with your starting poster.",
       text:"**Final task: a type-only poster.**\n\nThe Eastside Library holds an evening of folk tales from around the world, told aloud by local storytellers. Make an A4 poster for the library entrance and nearby cafés.\n\n**Title:** “Stories After Dark”\n**Line 2:** “Folk tales from around the world, told aloud”\n**When:** “Friday, November 6 · 7–9 p.m.”\n**Where:** “Eastside Library, upstairs reading room”\n**Extra:** “Ages 10 and up · Free entry · Hot chocolate”\n\n**The rule:** use **only text**. Add it with **＋ Heading** and **＋ Text**. You may change the typeface, weight, size, color, capitals and the page background, but add no pictures, shapes or symbols.\n\n**This time:** write three adjectives for the mood first. Audition at least three typefaces for the title. Use one family or a clear pair. Check the small text for legibility.",
       rubric:["Every fact from the brief is on my poster, in text only","I wrote three adjectives for the mood before I chose any typeface","I tried at least three typefaces for the title, and the one I kept fits my adjectives","I used one family or a clear pair, each with its own job","The smallest line is still easy to read at its real size","The day, time and place are easy to find together, and I saved my poster"]},
      "The **Before and after** panel shows your starting poster and your new one together. When you finish, save, then drag the slider to compare them."
    ]},
    {h:"A model final poster", body:[
      {ex:"Adjectives: mysterious, warm, old.\nBackground: very dark blue.\nTitle: “Stories After Dark” in EB Garamond 500, 64 pt, warm cream, on two lines, left aligned.\nLine 2: EB Garamond regular, 18 pt, light gray-blue.\nWhen and where: Open Sans 700, 16 pt, cream, grouped at the bottom left.\nExtra: Open Sans 400, 12 pt, in one line at the very bottom.\nTwo typefaces: an old-style serif for the storytelling voice, a humanist sans for the facts.", label:"A model final poster"},
      "**What makes it work.** The old-style serif remembers the pen and old books, which suits folk tales. The sans serif keeps the facts plain and clear. Light text on a dark background suggests evening; Unit 4 showed how to check its contrast."
    ]},
    {h:"Compare your two posters", body:[
      {h:"Your turn 3"},
      "Look at the two versions together and answer these questions in your notes:",
      {list:[
        "**Voice:** Which three adjectives did you choose? Does the new title typeface show them better than the first?",
        "**Pairing:** How many typefaces did you use each time? Is each one’s job clear now?",
        "**Legibility:** Can every fact be read easily, including the small extra line?",
        "**Personality in one place:** Is the strongest voice in the title, with calm text for the facts?",
        "**Licenses:** Could you hand this poster to a paying client? (Yes: all lab fonts are open.)",
        "**Biggest change:** What is the single biggest difference between your two posters, and why did you make it?"
      ]},
      "If your first poster was already strong, that’s fine. You can now **explain** why it works, which helps you repeat it. What many people notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What many people notice in Your turn 3.**",
      {list:[
        "**Fewer typefaces:** many first posters used three or more. The new one uses one family or a clear pair.",
        "**A clear first read:** the title is now much larger or heavier than everything else.",
        "**Calmer facts:** the day, time and place are plain, grouped and easy to find.",
        "**Reasons:** you can say why each typeface is there."
      ]},
      "If your two posters look alike, that is fine too. Check whether you can now explain each choice."
    ]},
    {h:"Looking ahead", body:[
      "This unit was about **choosing letters**. Unit 6, Typography II, is about **setting** them: size and scale, line spacing, line length, letter spacing, alignment, detailed hierarchy, numbers and punctuation, type on screens, many writing systems, and accessible type. Your choices from this unit are the starting point for all of it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting in the lab without a plan","Write three adjectives and audition first"],["Putting personality everywhere","Keep it in the title; keep the facts calm"],["Never checking the smallest line","Read it at its real size before you finish"],["Skipping the license check because a font is “free”","Check every font, every time"]]}
    ]},
    {h:"Key words", body:[
      {terms:["type-pairing","legibility","font-license"]}
    ]}
   ],
   try:[
    {id:"d1u5-l10-x5", after:0, type:"order", q:"Put the steps of a good type choice in order.", items:[
      {t:"Write three adjectives for the mood", why:"Start with what the type must say."},
      {t:"Audition several typefaces from different groups", why:"Compare options at the real size."},
      {t:"Test with a few real people", why:"Check that others feel the same voice."},
      {t:"Choose, pair and check legibility and the license", why:"Finish with the practical checks."}
    ]},
    {id:"d1u5-l12-x1", after:1, type:"mcq", q:"In the model plan, why does the title use EB Garamond and not Pacifico?", options:[
      {t:"Its bookish voice fits the three adjectives; Pacifico felt too cheerful", ok:true, why:"The choice comes from the adjectives “mysterious, warm, old”."},
      {t:"Pacifico isn’t an open font, so it can’t be used on a poster", why:"All the lab’s fonts, Pacifico too, use the OFL."},
      {t:"Script typefaces may never be used for titles on posters", why:"Scripts often suit titles; this one just didn’t fit the mood."},
      {t:"EB Garamond is always the best choice for any kind of poster", why:"No typeface is always best; it depends on the job."}
    ]},
    {id:"d1u5-l12-x2", after:2, type:"mcq", q:"On the Poster Desk, your title at 64 pt wraps onto two lines and now covers line 2. What is a quick fix?", options:[
      {t:"Keep the title selected and tap ↧ Make room below", ok:true, why:"It moves the blocks under the title down to make space."},
      {t:"Delete line 2", why:"Every fact from the brief must stay on the poster."},
      {t:"Make line 2 the same size as the title", why:"That removes the hierarchy and still overlaps."},
      {t:"Ignore it; overlaps don’t matter on a type-only poster", why:"Overlapping text is hard to read."}
    ]},
    {id:"d1u5-l10-x6", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="8" y="8" width="156" height="130" rx="4" stroke-width="2"/><text transform="translate(18 34) skewX(-12)" font-weight="bold">Stories After Dark</text><text transform="translate(18 56) skewX(-12)">Folk tales, told aloud</text><text transform="translate(18 80) skewX(-12)">Friday, Nov 6 · 7–9 p.m.</text><text transform="translate(18 102) skewX(-12)">Eastside Library</text><text transform="translate(18 124) skewX(-12)" class="s">Ages 10 and up · Free</text><rect class="d-panel" x="176" y="8" width="156" height="130" rx="4" stroke-width="2"/><text transform="translate(186 34) skewX(-12) scale(1.45)" font-weight="bold">Stories After</text><text transform="translate(186 56) skewX(-12) scale(1.45)" font-weight="bold">Dark</text><text transform="translate(186 76) skewX(-12)">Folk tales, told aloud</text><text x="186" y="96" font-weight="bold">Fri, Nov 6 · 7–9 p.m.</text><text x="186" y="113">Eastside Library</text><text class="s" x="186" y="129">Ages 10 and up · Free</text><text x="86" y="160" text-anchor="middle" font-weight="bold">A</text><text x="254" y="160" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two small type-only posters. In A, every line is italic and about the same size. In B, the title is large bold italic on two lines, the tagline italic, and the facts in a plain upright style, with the date in bold.", cap:"Two type-only posters for the storytelling evening.", q:"Which poster follows “personality in one place” better?", options:[
      {t:"B: personality is in the title, and the facts are plain", ok:true, why:"Personality in the title, calm text for the facts."},
      {t:"A: using italic everywhere makes the voice consistent from top to bottom", why:"Italic everywhere makes the facts slower to read and nothing stands out."},
      {t:"A: smaller titles look more modest", why:"The title needs to read first."},
      {t:"They are equally clear", why:"In A, every line looks the same, so there is no clear order."}
    ]},
    {id:"d1u5-l12-x3", after:5, type:"mcq", q:"Which comparison note shows the most learning?", options:[
      {t:"“The new one looks much nicer, and I like it better than the first.”", why:"True, perhaps, but it doesn’t say what changed or why."},
      {t:"“I used one clear pair: a serif for the title, a sans for the facts.”", ok:true, why:"It names the change and the job of each typeface."},
      {t:"“I spent about twice as long on the second one as on the first.”", why:"Time isn’t the same as a better choice."},
      {t:"“I changed the background color from white to a very dark blue.”", why:"This unit is about type; the note says nothing about it."}
    ]},
    {id:"d1u5-l10-x7", after:6, type:"sort", q:"Which unit covers each topic: **this unit** (choosing letters) or **Unit 6** (setting text)?", buckets:["This unit","Unit 6"], items:[
      {t:"Telling typeface from font", b:0, why:"Lesson 1 of this unit."},
      {t:"Line spacing and line length", b:1, why:"Setting text is Unit 6."},
      {t:"Typeface groups and their history", b:0, why:"Lessons 3 and 4 of this unit."},
      {t:"Designing for right-to-left scripts", b:1, why:"Unit 6 covers many writing systems in detail."},
      {t:"Font licenses", b:0, why:"Lessons 9 and 10 of this unit."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Redo something real", how:["Choose a notice, flyer or slide you made before this unit.","Redo only its type: three adjectives, a short audition, then one family or a clear pair."]},
     {t:"Show your two posters", how:["Show both posters to a friend without saying which one is newer.","Ask which one they would stop to read, and why."]},
     {t:"Reflect", how:["Compare your two posters. What changed most in how you choose type?","Which lesson in this unit will you use most?"]}
   ], proof:"A written plan, a final type-only poster, and a comparison with your first poster."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional review. Read the type part again and see how much more you notice now."}],
   sources:[
     {t:"Google Fonts Knowledge: Choosing type", url:"https://fonts.google.com/knowledge/choosing_type"},
     {t:"Butterick’s Practical Typography (free online book)", url:"https://practicaltypography.com/"}
   ]
  },
  ],
  cpBank:[
   {id:"d1u5-cp01", lesson:"d1u5-l1", level:2, q:"Jun installs “Lora-Bold.ttf” and “Lora-Italic.ttf”. Speaking exactly, what are these two files?", options:[
     {t:"Two fonts of one typeface", ok:true, why:"Each file is a font; Lora is the typeface design they share."},
     {t:"Two different typefaces", why:"They share one design, Lora."},
     {t:"Two type families", why:"They are two members of one family."},
     {t:"Two weights of different typefaces", why:"Bold is a weight, italic a slope, both of the same typeface."}
   ]},
   {id:"d1u5-cp02", lesson:"d1u5-l2", level:2, q:"Two typefaces are both set at 12 points, but one looks much smaller. What is the most likely reason?", options:[
     {t:"Its capitals are wider", why:"Width doesn’t explain looking smaller in height."},
     {t:"It has a smaller x-height", ok:true, why:"Most text is small letters, so a small x-height makes text look small."},
     {t:"It uses more ink", why:"Ink isn’t the reason."},
     {t:"The point size is measured differently for serifs", why:"Point size works the same way for all typefaces."}
   ]},
   {id:"d1u5-cp03", lesson:"d1u5-l3", level:2, q:"A typeface has upright stress, very thick stems and hair-thin serifs. Which group is it?", options:[
     {t:"Old-style serif", why:"Old-style has angled stress and gentle contrast."},
     {t:"Slab serif", why:"Slab serifs are heavy, not hair-thin."},
     {t:"Modern serif (Didone)", ok:true, why:"Upright stress and extreme contrast define Didones."},
     {t:"Humanist sans serif", why:"Sans serifs have no serifs."}
   ]},
   {id:"d1u5-cp04", lesson:"d1u5-l4", level:1, q:"Which tool explains the angled stress of old-style typefaces?", options:[
     {t:"A broad-nib pen held at a fixed angle", ok:true, why:"Its thin strokes fall where it moves along its edge."},
     {t:"A pointed pen pressed hard on the downstrokes", why:"Pressure gives upright stress and strong contrast."},
     {t:"A compass", why:"A compass gives even, geometric strokes."},
     {t:"A pixel grid", why:"Pixels came centuries later."}
   ]},
   {id:"d1u5-cp05", lesson:"d1u5-l5", level:3, q:"Aroha designs a bilingual English and Māori sign. In her chosen typeface, ā and ū show as empty boxes. What should she do?", options:[
     {t:"Use the letters without the marks; readers will understand the words anyway", why:"The marks (macrons) change meaning in Māori; leaving them out is wrong."},
     {t:"Make the letters bigger", why:"Size doesn’t add missing glyphs."},
     {t:"Switch the sign to all capitals", why:"Capital letters with macrons may be missing too."},
     {t:"Choose a typeface that has the letters with macrons", ok:true, why:"Missing glyphs mean the font doesn’t support the language."}
   ]},
   {id:"d1u5-cp06", lesson:"d1u5-l6", level:2, q:"A newsletter uses Inter for headings and a different, very similar plain sans for body text. What is the problem, and the fix?", options:[
     {t:"Conflict; use one family or choose a clearly different body typeface", ok:true, why:"Near-matches look accidental."},
     {t:"Concord; add a third typeface to give the page more contrast", why:"Two similar sans serifs are conflict, and a third adds noise."},
     {t:"Too much contrast; make the two typefaces even more alike", why:"They are already too alike."},
     {t:"No problem; all sans serifs pair well", why:"Similar but different sans serifs clash."}
   ]},
   {id:"d1u5-cp07", lesson:"d1u5-l7", level:3, q:"A teacher asks whether switching all handouts to OpenDyslexic will help students with dyslexia. What is the best evidence-based answer?", options:[
     {t:"Yes, studies show it doubles reading speed", why:"No study found that."},
     {t:"Studies found no benefit; spacing, clear type and choice help more", ok:true, why:"Several studies and a 2026 meta-analysis found no meaningful advantage."},
     {t:"Only italic fonts help readers with dyslexia", why:"One eye-tracking study found italics did worse."},
     {t:"Fonts make no difference to anyone, so nothing can help", why:"Spacing, size, clear letters and reader control can help."}
   ]},
   {id:"d1u5-cp08", lesson:"d1u5-l8", level:2, q:"A client wants “a Mexican font” for a new taco truck. What is the best first step?", options:[
     {t:"Find a typeface with sombrero-shaped letters", why:"That reduces a culture to a costume."},
     {t:"Use the same lettering as other taco trucks", why:"That is a cliché."},
     {t:"Ask for three words about how the business should feel", ok:true, why:"Start from the client’s own voice."},
     {t:"Use any script typeface", why:"A random script isn’t a reasoned choice."}
   ]},
   {id:"d1u5-cp09", lesson:"d1u5-l9", level:2, q:"Which use does the SIL Open Font License 1.1 **not** allow?", options:[
     {t:"Using the font in a client’s logo", why:"Commercial use of the font is allowed."},
     {t:"Embedding the font in a PDF you sell", why:"Embedding in documents is allowed, and the document stays yours."},
     {t:"Selling the font file on its own", ok:true, why:"OFL fonts may not be sold by themselves."},
     {t:"Changing the font and sharing it under a new name", why:"Allowed, if it stays under the OFL and avoids reserved names."}
   ]},
   {id:"d1u5-cp10", lesson:"d1u5-l10", level:2, q:"Why do designers audition several typefaces at the same size before choosing a headline typeface?", options:[
     {t:"So only the typeface changes, and its voice can be compared fairly", ok:true, why:"Same words, same size: the comparison is fair."},
     {t:"Because clients usually want all five headlines on the final printed poster", why:"The audition is a step, not the final design."},
     {t:"Because larger sizes are always better", why:"Size is kept the same on purpose."},
     {t:"To use up the font licenses", why:"Licenses aren’t used up by testing."}
   ]},
   {id:"d1u5-cp11", lesson:"d1u5-l7", level:2, q:"Which problem is about **readability** rather than legibility?", options:[
     {t:"Capital I and small l look the same", why:"Telling letters apart is legibility."},
     {t:"Light gray text on a white page, in very long lines", ok:true, why:"Contrast and line length belong to the setting, so this is readability."},
     {t:"The c and e close up at small sizes", why:"Closed apertures are a letter-shape (legibility) problem."},
     {t:"The number 0 looks like capital O", why:"Look-alike characters are a legibility problem."}
   ]},
   {id:"d1u5-cp12", lesson:"d1u5-l3", level:2, q:"A typeface has no serifs, open apertures and a slight thick and thin, like pen writing. Which group fits best?", options:[
     {t:"Geometric sans serif", why:"Geometric sans serifs have even strokes and circle-based shapes."},
     {t:"Grotesque sans serif", why:"Grotesques have plain, even strokes and fairly closed apertures."},
     {t:"Humanist sans serif", ok:true, why:"Pen-like contrast and open apertures are the marks of a humanist sans."},
     {t:"Slab serif", why:"Slab serifs have heavy block serifs."}
   ]},
   {id:"d1u5-cp13", lesson:"d1u5-l11", level:2, q:"A client’s menu needs “Crème brûlée · €7”. You found a free font on a site that names no designer and shows no license. What should you do?", options:[
     {t:"Pick an open font from a trusted library, and test it with the menu", ok:true, why:"A trusted source gives a real license, and the real text shows any missing characters."},
     {t:"Use it, because a free download means you have permission to use it", why:"A free download says nothing about your permission."},
     {t:"Use it, but only after checking that the accents and the € appear", why:"The characters may be fine, but you still have no license for client work."},
     {t:"Rename the font file so the client can’t tell where it came from", why:"Renaming doesn’t give you a license."}
   ]},
   {id:"d1u5-cp14", lesson:"d1u5-l12", level:2, q:"You redo a type-only poster for an evening of ghost stories. What should you decide before you audition any typefaces?", options:[
     {t:"Three adjectives for the mood of the evening", ok:true, why:"The mood tells you which voices to audition."},
     {t:"The background color of the poster", why:"Color comes after the type’s voice is clear."},
     {t:"How many typefaces you can fit on one page", why:"More typefaces make a poster less clear."},
     {t:"Which typeface you used on your first version", why:"Start fresh, then compare at the end."}
   ]}
  ],
  codex:[
   {id:"type-and-fonts", title:"Typefaces, fonts, families and styles", aka:["typeface vs font","type family","font weight","italic and oblique","font styles"], tags:["typography","type basics"],
    summary:"What the words typeface, font, family, weight and style mean, and how to use a family’s styles.",
    levels:{
     starter:[
      "A **typeface** is a design of letters: their shapes and style, such as Open Sans or EB Garamond. A **font**, speaking exactly, is one form of that design. In metal type, a font was one complete set of cast letters in one size and style. On a computer, a font is usually one file, such as OpenSans-Bold.ttf. In everyday talk, people use “font” for both.",
      "Most typefaces come as a **family**: related designs on the same skeleton that differ in **weight** (thickness), **slope** (italic or oblique) and sometimes **width** (condensed or extended). One family with two or three weights can make a clear order of reading, with no second typeface.",
      {key:"Typeface: the design. Font: the file or set. Family: the related designs."}
     ],
     builder:[
      "Weights are named and numbered: 100 Thin, 300 Light, 400 Regular, 500 Medium, 600 Semibold, 700 Bold, 900 Black. Software uses the numbers. Not every family has every weight; display families may have only one. **Variable fonts** put a whole range in one file, so any weight in between is possible.",
      "A **true italic** has its own letter shapes, based on quick handwriting: in many serif typefaces the a has one round part and the f drops below the line. An **oblique** is the upright design slanted, common in sans serifs. Italic type started in Venice in 1501 with Aldus Manutius and Francesco Griffo, and only later became the partner of roman type.",
      "Use italic for a few words of emphasis, titles of works and foreign words; bold for things that must be seen at a glance. Avoid whole paragraphs of either. When a family has no bold or italic, many apps draw a fake one, which looks smudged or clumsy, so choose a family with the styles you need."
     ],
     pro:[
      "The difference between typeface and font matters most for files and licenses: licenses cover font files, often counted per style or per user. A family of eight styles may mean eight files. With variable fonts, one file may contain hundreds of possible instances.",
      "Large families organize styles systematically. Adrian Frutiger’s Univers (1957) numbered its styles in a grid of weights and widths. Many families today add optical sizes (designs adjusted for small text or for large display), small capitals and several kinds of numbers.",
      "Hierarchy with one family uses size, weight, case and spacing. Capitals in small sizes usually need extra tracking (space between letters); lowercase text rarely does. Keep to two or three weights in one design, so each step of the hierarchy is clearly different."
     ]
    },
    related:["letter-anatomy","typeface-pairing-guide","font-licenses-ofl"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”"}],
    sources:[{t:"Butterick’s Practical Typography: Bold or italic", url:"https://practicaltypography.com/bold-or-italic.html"},{t:"Google Fonts Knowledge: Introducing type", url:"https://fonts.google.com/knowledge/introducing_type"}],
    checked:"2026-12"},
   {id:"letter-anatomy", title:"Anatomy of a letter", aka:["type anatomy","x-height","baseline","ascender and descender","counter","stroke contrast","stress"], tags:["typography","type basics"],
    summary:"The names of the lines and parts of letters, and how they explain why typefaces look and work differently.",
    levels:{
     starter:[
      "Letters line up on invisible lines. The **baseline** is the line they stand on. The **x-height** is the height of small letters like x and o. The **cap height** is the height of capitals. **Ascenders** rise above the x-height (b, d, h); **descenders** drop below the baseline (g, p, y).",
      "Inside letters: a **stem** is the main upright stroke; a **bowl** is a curve around a space; the **counter** is the space itself. The **aperture** is the opening of a partly closed letter such as c or e. **Serifs** are the small strokes at the ends of main strokes.",
      {key:"The x-height decides how big text looks, more than the size number does."}
     ],
     builder:[
      "The **point size** measures an invisible box, the body, once the size of the metal block. Letters don’t fill it, and each typeface uses it differently. So two typefaces at 16 points can look very different in size: the one with the larger x-height looks bigger. In the Design Lab, Inter’s x-height is about three quarters of its cap height, while EB Garamond’s is about 60%.",
      "**Stroke contrast** is the difference between thick and thin parts. **Stress** is the direction of the thickening in round letters: angled in old-style typefaces (from a broad pen), vertical in modern serifs (from the pointed pen and engraving). Round letters overshoot the lines slightly so they don’t look smaller than flat ones.",
      "For small sizes, screens and signs, look for a large x-height, open apertures, moderate contrast and distinct shapes for look-alike characters: I, l and 1; O and 0; rn and m."
     ],
     pro:[
      "Designers measure fonts in units of the em (often 1,000 or 2,048 units per em). The x-height, cap height, ascender and descender are values inside that em, and line spacing is calculated from them. Comparing x-height to cap height gives a quick sense of how large and open a typeface will look.",
      "Apertures and counters interact with weight: heavier weights shrink counters, so very bold small text fills in. High-contrast designs lose their hairlines at small sizes or low resolution. That is why some families offer optical sizes: text versions with sturdier thin strokes and larger counters.",
      "Anatomy terms vary a little between books (for example bowl and counter are sometimes mixed up), and other writing systems have their own terms, such as the headline of Devanagari. Use the terms to describe what you see precisely, not as a test of vocabulary."
     ]
    },
    related:["type-and-fonts","typeface-groups","legibility-readability"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”"}],
    sources:[{t:"Google Fonts Knowledge glossary: x-height", url:"https://fonts.google.com/knowledge/glossary/x_height"},{t:"Butterick’s Practical Typography: Point size", url:"https://practicaltypography.com/point-size.html"}],
    checked:"2026-12"},
   {id:"typeface-groups", title:"Groups of typefaces (classification)", aka:["type classification","Vox-ATypI","serif and sans serif groups","old-style","Didone","slab serif","grotesque","geometric sans","humanist sans"], tags:["typography","classification"],
    summary:"The main groups of Latin typefaces, how to recognize them, and the limits of classification.",
    levels:{
     starter:[
      "Designers sort typefaces into groups by what they can see. The broad groups are **serif**, **slab serif**, **sans serif**, **script**, **display** and **monospace**. Serifs have small finishing strokes; slabs have heavy block serifs; sans serifs have none; scripts look like handwriting; display typefaces are for large sizes only; monospace gives every character the same width.",
      "Groups help you talk about type, choose faster and pair well. They are tools, not laws: many typefaces mix features.",
      {key:"Describe what you see first: serifs, contrast, stress, shapes. Then name the group."}
     ],
     builder:[
      "**Serifs** split by age and tool: **old-style** (from the late 1400s; angled stress, gentle contrast), **transitional** (1700s; more upright, sharper), and **modern** or **Didone** (late 1700s; upright stress, hair-thin lines). **Slab serifs** appeared on English posters in the 1810s.",
      "**Sans serifs** split into **grotesque** or neo-grotesque (plain, even, closed apertures: Helvetica, Inter), **geometric** (circles and straight lines: Futura, Jost) and **humanist** (pen-like, open: Johnston’s London Underground lettering, Frutiger, Open Sans). **Blackletter** is the dark, angular broad-pen style Gutenberg printed with.",
      "Other writing systems have their own groups: Japanese **Mincho** and **Gothic** (in China, Song and Hei); Arabic **Naskh**, **Kufic**, **Thuluth** and **Nastaliq**; Devanagari styles that differ in contrast and shape."
     ],
     pro:[
      "Formal systems have a long history. Francis Thibaudeau proposed one in France in 1921. Maximilien Vox proposed nine groups in 1954 (names such as Humane, Garalde, Réale, Didone, Mécane, Linéale), and ATypI adopted a version in 1962. In March 2021 ATypI’s board withdrew its support, because the system covers only Latin type and doesn’t represent much contemporary work, and decided to form a working group to study newer approaches.",
      "Many designers now use looser, descriptive groups, or several tags at once (for example “humanist sans, low contrast, open apertures”). Font libraries let you filter by such features. For non-Latin scripts, classification should come from each script’s own tradition, ideally with designers who read it.",
      "When a typeface falls between groups, say so. Precise description is more useful than a forced label."
     ]
    },
    related:["letter-anatomy","type-history-tools","choosing-typefaces"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”"}],
    sources:[{t:"ATypI: ATypI de-adopted the Vox-ATypI typeface classification system (2021)", url:"https://atypi.org/2021/04/27/atypi-de-adopted-the-vox-atypi-typeface-classification-system/"},{t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"}],
    checked:"2026-12"},
   {id:"type-history-tools", title:"How tools shaped type", aka:["history of type","broad pen","pointed pen","metal type","punchcutting","phototypesetting","digital fonts"], tags:["typography","history"],
    summary:"How the brush, the pen, metal type, light and pixels gave letters their shapes, across several writing systems.",
    levels:{
     starter:[
      "Most typefaces remember a tool. Roman capitals came from stone inscriptions, such as Trajan’s Column in Rome (113). A **broad pen** held at an angle makes thick and thin strokes on its own and gives round letters **angled stress**, as in old-style serifs. A flexible **pointed pen** makes thick strokes by pressure, which led to the upright stress and strong contrast of modern serifs.",
      "Metal type made letters repeatable; screens first made them square pixels; outline fonts made them smooth at any size.",
      {key:"Know the tool, and you understand the shape."}
     ],
     builder:[
      "Our lowercase comes from the **Carolingian minuscule** (around 800). In the 1400s, Italian scholars revived it, and printers in Venice turned it into **roman** type (Nicolas Jenson, 1470). Aldus Manutius and Francesco Griffo added italic in 1501; Claude Garamont cut famous romans in Paris in the 1530s and 1540s.",
      "Around 1450 in Mainz, Gutenberg combined a hand mold for casting metal type with oil-based ink and a press. Each letter began as a steel **punch**, struck into copper to make a matrix, from which type was cast. Movable type was older in East Asia: Bi Sheng’s clay type (1040s) and the Korean metal-type book *Jikji* (1377).",
      "The 1700s brought Baskerville’s sharper letters and then Didot’s and Bodoni’s high contrast. The 1800s added fat faces, slab serifs, the first sans serif (Caslon IV, about 1816) and wood type for posters. The 1900s brought Johnston (1916), Futura (1927) and Helvetica (1957)."
     ],
     pro:[
      "Gerrit Noordzij described two ways a pen makes contrast: **translation** (a broad nib keeps its angle) and **expansion** (a pointed nib spreads under pressure). The model helps explain the difference between old-style and modern stress.",
      "From the 1950s to the 1980s, **phototypesetting** replaced metal. Early screens used **bitmap fonts**; in the 1980s and 1990s, **outline** formats (PostScript, TrueType, OpenType) described letters as curves. Matthew Carter’s Verdana and Georgia (1996) were designed for coarse screens. Variable fonts were announced in 2016.",
      "Other scripts followed their own tools: the East Asian brush, regularized by woodblock cutters, gave Mincho (Song) type its triangular stroke ends; the Arabic reed pen (qalam) and Ibn Muqla’s proportions in the 900s shaped Naskh; Devanagari type keeps the pen’s headline. Where the origin of a feature is debated, such as Edward Catich’s 1968 theory that a flat brush made Roman serifs, say so."
     ]
    },
    related:["typeface-groups","letter-anatomy"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”"}],
    sources:[{t:"Google Fonts Knowledge: History of Latin type", url:"https://fonts.google.com/knowledge/history_of_type"},{t:"Bibliothèque nationale de France: Jikji, a treasure of the world of printing", url:"https://www.bnf.fr/en/jikji-treasure-world-printing"}],
    checked:"2026-12"},
   {id:"choosing-typefaces", title:"Choosing a typeface for a job", aka:["how to choose a font","text and display typefaces","character set","glyph coverage","system fonts"], tags:["typography","choosing"],
    summary:"Six questions that turn a typeface choice from taste into a reasoned decision.",
    levels:{
     starter:[
      "Start with the job, not the font menu. Ask: What do people read, long text or a few words? Where and how big? Who reads it, and what voice should it have? Which languages and characters are needed? Which styles? May I use it?",
      "A **text typeface** is made for paragraphs; a **display typeface** for a few large words. Choose a few candidates and test them with the **real text at the real size**.",
      {key:"Job first, test second, choose third."}
     ],
     builder:[
      "Medium changes needs: small screens and fine print need clear shapes, a large x-height and open apertures; print on rough paper can fill in thin lines; signs need sturdy letters readable at a distance and in low light.",
      "Every character a font can draw is a **glyph**; the full list is its **character set**. Check accents and special letters (é, ñ, Turkish ı, Polish ł, Vietnamese stacked marks such as ệ), currency signs, curly quotes and dashes, and any other scripts. Missing glyphs appear as empty boxes, called “tofu”. For tables, look for **tabular figures**, digits of equal width.",
      "Check the family has the bold, italic and numbers you need, and that the license covers your use. On the web, a **system font** loads instantly but looks different on different devices; a web font downloads but looks the same everywhere."
     ],
     pro:[
      "Professionals often compare candidates in a **specimen**: the typeface in several sizes, weights and sample texts, including tricky words and numbers. Test the hardest content you have: long names, codes, mixed languages, the smallest size.",
      "Performance matters on the web: each style is a file to download. Limit styles, use modern formats such as WOFF2, and subset only when you are sure no needed characters are lost.",
      "Taste is a starting point. When choices are close, show two versions to a few people from the audience and ask which feels right for the message."
     ]
    },
    related:["typeface-groups","typeface-pairing-guide","legibility-readability","font-licenses-ofl"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”"}],
    sources:[{t:"Google Fonts Knowledge: Choosing type", url:"https://fonts.google.com/knowledge/choosing_type"},{t:"Butterick’s Practical Typography: System fonts", url:"https://practicaltypography.com/system-fonts.html"}],
    checked:"2026-12"},
   {id:"typeface-pairing-guide", title:"Pairing typefaces", aka:["font pairing","type pairing","concord contrast conflict","superfamily"], tags:["typography","pairing"],
    summary:"How to choose one family or two typefaces that work together, with clear jobs.",
    levels:{
     starter:[
      "Most designs need **one family** or **two typefaces**: one for headings, one for body text. Two typefaces can relate in three ways: **concord** (one family, calm and unified), **contrast** (clearly different, each with its own job) and **conflict** (similar but not the same, which looks like a mistake).",
      {key:"Choose concord or clear contrast. Avoid the uneasy middle."}
     ],
     builder:[
      "Good pairs differ in one or two clear ways and agree in others: different groups (serif with sans, slab with sans, display with text), similar proportions (x-height and width), and a shared mood or era. One leads, one serves.",
      "A **superfamily** includes a serif and a sans serif drawn to match, such as Noto Serif and Noto Sans, so pairing is easy. A third typeface is fine only with a separate job, such as monospace for code. Never pair two scripts or two loud display faces.",
      "Test a pair at every level of the hierarchy, especially small headings and captions, where high-contrast or display faces often fail."
     ],
     pro:[
      "Pairing advice differs. Matthew Butterick suggests using one font where you can, notes that most documents tolerate a second and few a third, and points out that any two clearly different fonts can be mixed: the serif-plus-sans rule isn’t required. Fonts by the same designer often pair well because they share drawing habits.",
      "Give each typeface a consistent role, and switch typefaces at paragraph or element boundaries, not inside sentences. Size steps between levels often follow a ratio (a type scale); Unit 6 covers this.",
      "When a pair feels wrong, check the x-heights first: matching them, or choosing a body face with a similar x-height, often fixes it."
     ]
    },
    related:["type-and-fonts","choosing-typefaces"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”"}],
    sources:[{t:"Google Fonts Knowledge: Pairing typefaces", url:"https://fonts.google.com/knowledge/choosing_type/pairing_typefaces"},{t:"Butterick’s Practical Typography: Mixing fonts", url:"https://practicaltypography.com/mixing-fonts.html"}],
    checked:"2026-12"},
   {id:"legibility-readability", title:"Legibility, readability and the evidence", aka:["legibility vs readability","serif vs sans serif research","word shape","dyslexia fonts","OpenDyslexic","Comic Sans and dyslexia","Atkinson Hyperlegible"], tags:["typography","accessibility","evidence"],
    summary:"What makes letters and texts easy to read, and what research says about serifs, word shapes, capitals and dyslexia fonts.",
    levels:{
     starter:[
      "**Legibility** asks whether people can tell letters apart quickly and correctly; it depends mainly on the typeface. **Readability** asks whether people can read a whole text comfortably; it also depends on size, spacing, line length, contrast and plain writing. Walter Tracy drew this distinction in 1986.",
      "Legible letters have distinct shapes for look-alikes (I, l, 1; O, 0), a large x-height, open apertures, sturdy strokes and enough spacing.",
      {key:"Choose legible letters, set them readably, and let readers adjust."}
     ],
     builder:[
      "**Serifs:** Arditi and Cho (2005) built typefaces that differed only in serifs and found no difference in reading speed; serifs had at most a tiny effect at the smallest sizes. **Word shapes:** Kevin Larson’s 2004 review concluded that readers recognize letters, not word outlines. Lowercase is read about 5–10% faster than capitals mainly because of practice.",
      "**Dyslexia fonts:** Rello and Baeza-Yates (2013) found OpenDyslexic didn’t help 48 readers with dyslexia; sans serif, monospace and roman styles beat italics. Wery and Diliberto (2017) found no benefit from OpenDyslexic for 12 students. Kuster and colleagues (2018) found Dyslexie neither helped nor hurt over 300 children. A 2026 meta-analysis of 15 studies (688 participants) found no meaningful advantage for specialized fonts.",
      "**Comic Sans** (1994) appears in some dyslexia style guides and some readers like it, but no good study shows it specifically helps. Offering it as a choice is fine; promising a benefit isn’t."
     ],
     pro:[
      "Spacing often explains small font effects: Marinus and colleagues (2016) found Dyslexie’s small advantage disappeared when spacing was matched. WCAG 2.2 success criterion 1.4.12 (level AA) requires web content to keep working when users set line height to 1.5, paragraph spacing to 2, letter spacing to 0.12 and word spacing to 0.16 times the font size.",
      "Legibility-first typefaces exist: Atkinson Hyperlegible (2019) was designed for the Braille Institute for readers with low vision, with clearly distinct confusable characters. Claims still need care: the U.S. Clearview highway typeface was approved in 2004, the approval was ended in 2016 (the agency said the research didn’t justify a new letter style), and Congress ordered it reinstated in 2018.",
      "Familiarity is a strong factor: readers read fastest what they read most. Individual differences are large, so reader control (zoom, text size, reading modes, own fonts) and plain writing often help more than any typeface."
     ]
    },
    related:["letter-anatomy","choosing-typefaces","typeface-personality-guide"],
    sources:[{t:"Arditi & Cho (2005), Serifs and font legibility", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4612630"},{t:"Larson, The Science of Word Recognition", url:"https://learn.microsoft.com/typography/develop/word-recognition"},{t:"Wery & Diliberto (2017), OpenDyslexic study", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5629233"}],
    checked:"2026-12"},
   {id:"typeface-personality-guide", title:"Typeface personality and its risks", aka:["font personality","type voice","congruence","novelty fonts","chop suey font","faux Cyrillic","Comic Sans"], tags:["typography","meaning","ethics"],
    summary:"How typefaces carry a voice, how to fit it to a message, and how to avoid clichés and stereotypes.",
    levels:{
     starter:[
      "People agree surprisingly often about how typefaces feel: elegant, friendly, loud, technical. This is a typeface’s **personality**. When it fits the message, that is **congruence**; when it clashes, the message suffers, like a sympathy card in party letters.",
      "Write three adjectives for how a design should feel, then choose type whose features match. Keep strong personality in one place, usually the title.",
      {key:"There are no bad typefaces, only typefaces in the wrong job."}
     ],
     builder:[
      "Personality comes from features: round shapes feel friendly, sharp ones energetic; heavy weights loud, light ones quiet; high contrast elegant; hand-made letters personal. It also comes from associations, which differ between cultures and generations, so test with the audience.",
      "Research supports a real but modest effect. Jordan and colleagues (2017) found that Arabic readers gave 11 Arabic typefaces distinct personality profiles. Hazlett, Larson, Shaikh and Chaparro (2013) found that people judged words slightly faster when the typeface fit their meaning.",
      "**Novelty typefaces** (flames, ice, dripping paint) are hard to read beyond a word or two. **Clichés** make designs look like many others. Hard-to-read type doesn’t reliably help memory: later studies of Sans Forgetica (RMIT, 2018) found no reliable benefit."
     ],
     pro:[
      "**Mimicry typefaces** dress Latin letters as another script to suggest a culture. “Chop suey” or “wonton” lettering, first sold by an American foundry in 1883, is widely criticized as a stereotype of Chinese culture. Faux Cyrillic swaps letters such as Я for R, which Russian readers read as other sounds.",
      "Respectful practice: start from the client’s own words about their business; use real typefaces for other scripts, ideally designed or checked by readers of that script; consider bilingual typography; ask people from the community.",
      "Comic Sans shows how reputation follows use: designed by Vincent Connare at Microsoft in 1994 for cartoon speech bubbles, it was later used everywhere, including CERN’s 2012 Higgs boson announcement slides, which drew wide criticism."
     ]
    },
    related:["choosing-typefaces","legibility-readability"],
    sources:[{t:"Jordan et al. (2017), Print personalities in Arabic", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5651518"},{t:"Huff, Maxwell & Mitchell (2022), Sans Forgetica and memory", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9733772"},{t:"CNN Style: The story behind “chop suey” fonts", url:"https://amp.cnn.com/cnn/style/article/chop-suey-fonts-hyphenated"}],
    checked:"2026-12"},
   {id:"font-licenses-ofl", title:"Font licenses and the Open Font License", aka:["font license","EULA","free for personal use","SIL OFL","open fonts","libre fonts","Reserved Font Name","Google Fonts license"], tags:["typography","licenses","law"],
    summary:"What a font license covers, what “free” can mean, and the main rules of the SIL Open Font License.",
    levels:{
     starter:[
      "A font file is software, and it comes with a **license** that says what you may do: on which devices, for what kinds of work. “Free” can mean **free for personal use** (not for clients or products), a **demo**, or an **open (libre)** license that allows commercial use too.",
      "The **SIL Open Font License (OFL) 1.1** (2007) is the most common open font license. You may use OFL fonts for anything, including logos, print, websites and apps. You may not sell the font files on their own.",
      {key:"Before using a font for anyone else, find and read its license."}
     ],
     builder:[
      "Commercial licenses often separate **desktop**, **web**, **app**, **e-book** and **broadcast** use, and limit computers, users or website visitors. A desktop license doesn’t automatically cover a website. Fonts that came with a computer are licensed for that computer and may not be copied to others.",
      "Under the OFL you may use, embed, change and share the fonts. You must keep the copyright notice and license with the files; a changed version must stay under the OFL and must not use a **Reserved Font Name**. Documents and websites that use OFL fonts are not affected by the license, and no credit line is required.",
      "Most Google Fonts use the OFL; some use Apache 2.0 or the Ubuntu Font License. Download fonts from the designer, the foundry or a trusted library: some “free fonts” sites re-upload commercial fonts without permission."
     ],
     pro:[
      "The law differs between countries. In the United States, typeface designs are generally not protected by copyright (the Copyright Office’s Circular 33 says it can’t register a claim to typeface), but font software has often been treated as a protected computer program, though how far that protection goes is still debated. In Germany, typeface designs can be protected if original enough. Licenses work on top of these laws.",
      "Practical checklist: find the license file (OFL.txt, LICENSE); identify each use; confirm the source; save the license with the project; ask the foundry if unsure. For client work, the client usually needs its own license for commercial fonts.",
      "Creative Commons licenses were made for creative works, not software, which is one reason most open fonts use the OFL. Old metal typefaces may be out of copyright, but each digital revival is new software with its own license."
     ]
    },
    related:["choosing-typefaces","type-and-fonts"],
    sources:[{t:"SIL: Open Font License 1.1, official text", url:"https://openfontlicense.org/open-font-license-official-text/"},{t:"SIL: OFL FAQ", url:"https://openfontlicense.org/ofl-faq/"},{t:"U.S. Copyright Office, Circular 33: Works Not Protected by Copyright", url:"https://www.copyright.gov/circs/circ33.pdf"}],
    checked:"2026-12"},
   {id:"type-audition", title:"Auditioning typefaces", aka:["comparing typefaces","type testing","five typefaces one headline"], tags:["typography","practice"],
    summary:"A simple routine for comparing several typefaces for one headline and testing them with people.",
    levels:{
     starter:[
      "Before choosing, **audition**: set the real headline in several typefaces from different groups, side by side, at the same, real size. Under each, write its group and two adjectives for its voice.",
      "Then show them to a few people for about five seconds and ask what kind of event or product each suggests. Choose the one that fits the brief and that people read easily.",
      {key:"Audition, test, then choose."}
     ],
     builder:[
      "Start with three adjectives from the brief. Pick five candidates that differ clearly: for example a script, a slab, a modern serif, a display face and a geometric sans. Keep the words, size and color the same, so only the typeface changes.",
      "Testers usually agree more than you expect, because typeface personality is shared. When they disagree with you, take their first impression seriously: it is the impression the design will make.",
      "After choosing the headline typeface, pair it with a calm text typeface for the details and check legibility at the smallest size and the license."
     ],
     pro:[
      "Professionals audition in context: on a mock-up of the real poster, screen or package, at the real viewing distance, and with the longest and hardest words. They also check the chosen typeface against the brand’s other materials and future uses, such as small app icons.",
      "Record the reasons for the final choice in a short note. It helps when a client asks “why this one?” and when the design is updated later."
     ]
    },
    related:["typeface-personality-guide","typeface-pairing-guide","choosing-typefaces"],
    sources:[{t:"Google Fonts Knowledge: Choosing type", url:"https://fonts.google.com/knowledge/choosing_type"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"typography", term:"Typography", def:"The craft of choosing type and arranging it so that words are easy to read and say the right thing.", codex:"type-and-fonts"},
   {id:"typeface", term:"Typeface", def:"A design of letters, numbers and symbols: their shapes and style, such as Open Sans. One typeface can come as many fonts.", codex:"type-and-fonts"},
   {id:"type-family", term:"Type family", def:"A group of related typeface designs on the same skeleton, differing in weight, slope or width, such as Open Sans Regular, Bold and Italic.", codex:"type-and-fonts"},
   {id:"font-weight", term:"Weight (of type)", def:"How thick the strokes of a typeface are, from Thin (100) through Regular (400) and Bold (700) to Black (900).", codex:"type-and-fonts"},
   {id:"italic-type", term:"Italic", def:"Slanted letters with their own shapes based on quick handwriting, used with upright type for emphasis and titles. First cut in Venice in 1501.", codex:"type-and-fonts"},
   {id:"oblique-type", term:"Oblique", def:"Upright letters simply slanted, keeping the same shapes. Common in sans serif families instead of a true italic.", codex:"type-and-fonts"},
   {id:"type-width", term:"Width (of type)", def:"How narrow or wide the letters of a family are, from condensed (narrow) to extended (wide).", codex:"type-and-fonts"},
   {id:"type-baseline", term:"Baseline", def:"The invisible line that letters stand on. Descenders such as the tail of p drop below it.", codex:"letter-anatomy"},
   {id:"x-height", term:"x-height", def:"The height of small letters with no parts going up or down, such as x, o and a. A larger x-height makes text look bigger.", codex:"letter-anatomy"},
   {id:"cap-height", term:"Cap height", def:"The height of the capital letters, such as H, measured from the baseline.", codex:"letter-anatomy"},
   {id:"ascender", term:"Ascender", def:"The part of a small letter that rises above the x-height, as in b, d, h and k.", codex:"letter-anatomy"},
   {id:"descender", term:"Descender", def:"The part of a letter that drops below the baseline, as in g, p and y.", codex:"letter-anatomy"},
   {id:"point-size", term:"Point size", def:"The size setting of type, measured on an invisible box around the letters, not on the letters themselves. One point is 1/72 of an inch.", codex:"letter-anatomy"},
   {id:"stem-letter", term:"Stem", def:"The main upright stroke of a letter, as in H, l and the straight part of b.", codex:"letter-anatomy"},
   {id:"bowl-letter", term:"Bowl", def:"A curved stroke that goes around a space inside a letter, as in b, d, o and p.", codex:"letter-anatomy"},
   {id:"letter-counter", term:"Counter (in a letter)", def:"The space inside a letter, fully closed as in o, or partly open as in c and n.", codex:"letter-anatomy"},
   {id:"stroke-contrast", term:"Stroke contrast", def:"The difference between the thick and thin parts of a typeface’s strokes, from almost none to hair-thin lines next to heavy ones.", codex:"letter-anatomy"},
   {id:"type-stress", term:"Stress (in type)", def:"The direction of the thickening in round letters: angled, as from a broad pen, or vertical, as in modern serifs.", codex:"letter-anatomy"},
   {id:"aperture", term:"Aperture", def:"The opening of a partly closed letter such as c, e or a. Open apertures keep letters clear at small sizes.", codex:"letter-anatomy"},
   {id:"type-classification", term:"Type classification", def:"A way of sorting typefaces into groups by visible features and history, such as serif, slab, sans serif, script, display and monospace.", codex:"typeface-groups"},
   {id:"old-style-serif", term:"Old-style serif", def:"A serif typeface in the tradition of the late 1400s to 1600s, with angled stress and gentle contrast, such as Garamond.", codex:"typeface-groups"},
   {id:"transitional-serif", term:"Transitional serif", def:"A serif typeface in the style of the 1700s, with nearly upright stress and sharper contrast, such as Baskerville.", codex:"typeface-groups"},
   {id:"didone", term:"Modern serif (Didone)", def:"A serif typeface with upright stress and very high contrast, from the late 1700s. The name comes from Didot and Bodoni.", codex:"typeface-groups"},
   {id:"slab-serif", term:"Slab serif", def:"A typeface with heavy, block-shaped serifs and little contrast, first used on English posters in the 1810s.", codex:"typeface-groups"},
   {id:"blackletter", term:"Blackletter", def:"Dark, angular letters made with a broad pen in medieval Europe. Gutenberg printed his Bible in blackletter.", codex:"typeface-groups"},
   {id:"grotesque-sans", term:"Grotesque sans serif", def:"A sans serif with plain, even strokes and fairly closed apertures, such as Helvetica (a neo-grotesque).", codex:"typeface-groups"},
   {id:"geometric-sans", term:"Geometric sans serif", def:"A sans serif built from circles, triangles and straight lines, such as Futura.", codex:"typeface-groups"},
   {id:"humanist-sans", term:"Humanist sans serif", def:"A sans serif whose shapes remember the pen, with open apertures and slight contrast, such as Frutiger.", codex:"typeface-groups"},
   {id:"script-typeface", term:"Script typeface", def:"A typeface that looks like handwriting or brush lettering, often with joined letters. Best for a few words.", codex:"typeface-groups"},
   {id:"display-typeface", term:"Display typeface", def:"A typeface made for large sizes, such as headlines, posters and logos, not for paragraphs.", codex:"typeface-groups"},
   {id:"monospace-type", term:"Monospace", def:"A typeface in which every character has the same width, like a typewriter. Used for code and columns of numbers.", codex:"typeface-groups"},
   {id:"carolingian-minuscule", term:"Carolingian minuscule", def:"A clear, round book hand from around the year 800. Most of our lowercase letters still follow its shapes.", codex:"type-history-tools"},
   {id:"broad-nib-pen", term:"Broad-nib pen", def:"A pen with a flat, wide tip. Held at one angle, it makes thick and thin strokes and angled stress.", codex:"type-history-tools"},
   {id:"punchcutting", term:"Punchcutting", def:"Carving each letter, backward, on the end of a steel bar (a punch), the first step in making metal type.", codex:"type-history-tools"},
   {id:"roman-type", term:"Roman type", def:"Upright type based on Italian humanist writing, first used by printers in Venice around 1470. Most text type today is roman.", codex:"type-history-tools"},
   {id:"pointed-pen", term:"Pointed pen", def:"A flexible pen whose nib spreads under pressure, making thick strokes; light pressure makes hairlines. It shaped modern serifs.", codex:"type-history-tools"},
   {id:"phototypesetting", term:"Phototypesetting", def:"Setting type with light and film instead of metal, common from the 1950s to the 1980s.", codex:"type-history-tools"},
   {id:"outline-font", term:"Outline font", def:"A digital font that describes letters as curves, so they stay smooth at any size. Formats include TrueType and OpenType.", codex:"type-history-tools"},
   {id:"text-typeface", term:"Text typeface", def:"A typeface designed for comfortable reading of paragraphs, with moderate features. Also called a body typeface.", codex:"choosing-typefaces"},
   {id:"glyph", term:"Glyph", def:"One drawn shape in a font, such as a letter, a number, an accented letter or a symbol.", codex:"choosing-typefaces"},
   {id:"character-set", term:"Character set", def:"The full list of characters a font can show. Missing characters appear as empty boxes.", codex:"choosing-typefaces"},
   {id:"type-specimen", term:"Type specimen", def:"A sheet or page showing a typeface in many sizes, weights and sample texts, used to judge and compare it.", codex:"choosing-typefaces"},
   {id:"type-pairing", term:"Type pairing", def:"Choosing two typefaces to use together, usually one for headings and one for body text.", codex:"typeface-pairing-guide"},
   {id:"type-concord", term:"Concord (in type)", def:"Using one family, or very similar typefaces, for a calm and unified design.", codex:"typeface-pairing-guide"},
   {id:"type-conflict", term:"Conflict (in type)", def:"Using two typefaces that are similar but not the same. It looks like a mistake.", codex:"typeface-pairing-guide"},
   {id:"superfamily", term:"Superfamily", def:"A large type family that includes matching serif and sans serif designs, such as Noto Serif and Noto Sans.", codex:"typeface-pairing-guide"},
   {id:"legibility", term:"Legibility", def:"How easily people can tell letters and words apart. It depends mainly on the letter shapes of the typeface.", codex:"legibility-readability"},
   {id:"readability", term:"Readability", def:"How comfortably people can read and understand a whole text. It depends on the typeface, the setting and the writing.", codex:"legibility-readability"},
   {id:"word-shape-model", term:"Word-shape model", def:"The idea that we read words by their outline shape. Research reviews found that readers recognize the letters instead.", codex:"legibility-readability"},
   {id:"typeface-personality", term:"Typeface personality", def:"The feelings and qualities people link to a typeface, such as elegant, friendly or technical. Also called its voice or persona.", codex:"typeface-personality-guide"},
   {id:"type-congruence", term:"Congruence (in type)", def:"When the personality of a typeface fits the meaning and tone of the message.", codex:"typeface-personality-guide"},
   {id:"novelty-typeface", term:"Novelty typeface", def:"A display typeface that imitates an object or material, such as flames, ice or dripping paint. Hard to read beyond a few words.", codex:"typeface-personality-guide"},
   {id:"mimicry-typeface", term:"Mimicry typeface", def:"Latin letters styled to imitate another writing system, often to suggest a culture, such as “chop suey” lettering. Often a stereotype.", codex:"typeface-personality-guide"},
   {id:"font-license", term:"Font license", def:"The legal terms that come with a font file and say who may use it, on how many devices, and for what kinds of work.", codex:"font-licenses-ofl"},
   {id:"personal-use-license", term:"Free for personal use", def:"A font license that allows only non-commercial projects. Client work and products for sale need a commercial license.", codex:"font-licenses-ofl"},
   {id:"libre-font", term:"Open (libre) font", def:"A font under an open license that lets anyone use it, including commercially, and change and share it under stated conditions.", codex:"font-licenses-ofl"},
   {id:"sil-ofl", term:"SIL Open Font License (OFL)", def:"The most common open font license (version 1.1, 2007). It allows any use, changes and sharing, but not selling the font files on their own.", codex:"font-licenses-ofl"},
   {id:"reserved-font-name", term:"Reserved Font Name", def:"In the OFL, a font name that changed versions may not use, so they can’t be confused with the original.", codex:"font-licenses-ofl"},
   {id:"tabular-figures", term:"Tabular figures", def:"Numbers that all have the same width, so the digits line up in columns of tables, prices and timetables. Many fonts can switch between these and proportional figures, whose widths fit each digit.", codex:"choosing-typefaces"},
   {id:"system-font", term:"System font", def:"A font that is already installed on a phone or computer, so a website or app can use it without downloading anything. It loads instantly, but different devices have different system fonts.", codex:"choosing-typefaces"},
   {id:"specialized-dyslexia-font", term:"Specialized dyslexia font", def:"A typeface sold or shared as made for readers with dyslexia, such as OpenDyslexic or Dyslexie. Studies such as Wery and Diliberto (2017), and a 2026 meta-analysis of 15 studies, found no reliable reading benefit over standard typefaces such as Arial.", codex:"legibility-readability"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u5-q01", lesson:"d1u5-l1", level:1, q:"What is typography?", options:[
     {t:"The craft of choosing and arranging type so words read well", ok:true, why:"Typography covers both choosing and arranging type."},
     {t:"The study of maps", why:"That is cartography."},
     {t:"Typing quickly on a keyboard", why:"Typing speed isn’t typography."},
     {t:"Drawing pictures using only letters", why:"That can be a kind of lettering art, but typography is wider."}
   ]},
   {id:"d1u5-q02", lesson:"d1u5-l1", level:2, q:"A designer emails “Inter-SemiBold.woff2” to a developer. What did she send?", options:[
     {t:"The whole Inter type family, with all of its weights and styles", why:"She sent one member of the family."},
     {t:"A font: one file for one style of the Inter typeface", ok:true, why:"A file for one style is a font."},
     {t:"A license", why:"A font file isn’t the license, though it comes with one."},
     {t:"A type classification", why:"A classification is a way of grouping typefaces."}
   ]},
   {id:"d1u5-q03", lesson:"d1u5-l1", level:1, q:"Which weight number is usually called Regular?", options:[
     {t:"100", why:"100 is Thin."},
     {t:"700", why:"700 is Bold."},
     {t:"400", ok:true, why:"400 is the normal reading weight."},
     {t:"900", why:"900 is Black or Heavy."}
   ]},
   {id:"d1u5-q04", lesson:"d1u5-l1", level:2, q:"What is the difference between a true italic and an oblique?", options:[
     {t:"An italic has new, handwriting-based shapes; an oblique is just slanted", ok:true, why:"Shape change is the mark of a true italic."},
     {t:"An italic is bolder; an oblique is lighter", why:"Both concern slope, not weight."},
     {t:"An italic is used only for sans serif typefaces, and an oblique only for serifs", why:"It is often the other way round."},
     {t:"There is no difference", why:"Designers clearly distinguish them."}
   ]},
   {id:"d1u5-q05", lesson:"d1u5-l1", level:3, q:"Marta’s club poster uses six typefaces, one per line. She wants it clearer without losing information. What should she try first?", options:[
     {t:"Add a seventh typeface for the title", why:"More typefaces add noise."},
     {t:"Make every line bold", why:"If everything is bold, nothing stands out."},
     {t:"Make every line the same size and weight, so the poster looks calm and even", why:"That removes hierarchy."},
     {t:"Use one family and show importance with weight, size and capitals", ok:true, why:"One family can make a clear order."}
   ]},
   {id:"d1u5-q06", lesson:"d1u5-l1", level:2, q:"Why do small capitals in a line like “BICYCLE REPAIR” often get extra tracking?", options:[
     {t:"Capitals look crowded without extra space between them", ok:true, why:"Spacing helps capitals read clearly."},
     {t:"Tracking makes capitals bolder", why:"Tracking changes spacing, not weight."},
     {t:"Lowercase text always needs more tracking than capitals", why:"Lowercase rarely needs extra tracking."},
     {t:"Tracking is required by law on business cards", why:"It is a design choice."}
   ]},
   {id:"d1u5-q07", lesson:"d1u5-l1", level:2, q:"Which job suits a condensed width best?", options:[
     {t:"A long novel’s body text", why:"Condensed letters are tiring in long text."},
     {t:"A long headline that must fit a narrow phone screen", ok:true, why:"Narrow letters fit long words into narrow spaces."},
     {t:"A medicine dose label in small print that older readers must check carefully", why:"Condensed small text is harder to read."},
     {t:"A child’s first reading book", why:"Young readers need open, normal-width letters."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u5-q08", lesson:"d1u5-l2", level:1, q:"Which letter has a descender?", options:[
     {t:"g", ok:true, why:"Its tail drops below the baseline."},
     {t:"h", why:"h has an ascender."},
     {t:"x", why:"x stays between baseline and x-height."},
     {t:"T", why:"Capitals stand on the baseline and reach the cap height."}
   ]},
   {id:"d1u5-q09", lesson:"d1u5-l2", level:2, q:"Why can a typeface with a large x-height stay clear at small sizes?", options:[
     {t:"Its capitals are smaller", why:"The capitals aren’t the point; the small letters are."},
     {t:"Its small letters are bigger at the same point size", ok:true, why:"Most text is lowercase, so bigger small letters read better."},
     {t:"It always has serifs, which guide the eye along each line of text", why:"x-height and serifs are separate features."},
     {t:"It uses thinner strokes", why:"Thin strokes usually make small text weaker."}
   ]},
   {id:"d1u5-q10", lesson:"d1u5-l2", level:1, q:"What is the counter of a letter?", options:[
     {t:"The curved stroke that goes all the way around a space inside a letter", why:"That is the bowl."},
     {t:"The main upright stroke", why:"That is the stem."},
     {t:"The space inside a letter, closed or partly open", ok:true, why:"The counter is the space, as in o or c."},
     {t:"The small stroke at the end of a main stroke", why:"That is a serif."}
   ]},
   {id:"d1u5-q11", lesson:"d1u5-l2", level:2, fig:'<svg viewBox="0 0 340 120"><path class="d-ink" d="M84 34 C76 18 30 18 28 54 C26 88 72 92 84 74" stroke-width="10" fill="none"/><path class="d-ink" d="M262 42 C254 18 210 18 208 54 C206 88 254 90 262 66" stroke-width="10" fill="none"/><text x="56" y="112" text-anchor="middle" font-weight="bold">A</text><text x="236" y="112" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two letters c. In A the gap between the two ends is wide. In B the ends curl in so the gap is narrow.", cap:"Two letters c.", q:"Which letter c has the more **open aperture**?", options:[
     {t:"A", ok:true, why:"Its ends leave a wide opening."},
     {t:"B", why:"B’s ends curl in, closing the aperture."},
     {t:"They are the same", why:"The openings clearly differ."},
     {t:"Neither has an aperture", why:"The opening of a c is its aperture."}
   ]},
   {id:"d1u5-q12", lesson:"d1u5-l2", level:3, q:"Kofi sets the Wi-Fi password “Il1lO0” on a café sign. Customers keep typing it wrong. What is the best fix?", options:[
     {t:"Make the letters thinner", why:"Thinner letters don’t solve look-alike shapes."},
     {t:"Use a script typeface", why:"Script shapes are even harder to tell apart."},
     {t:"Use a typeface with distinct I, l, 1, O and 0, or change the password", ok:true, why:"Distinct shapes, or fewer look-alikes, prevent errors."},
     {t:"Put the whole password in capitals, so every character is the same height", why:"Capital I and number 1 can still look alike, and l becomes L, a different character."}
   ]},
   {id:"d1u5-q13", lesson:"d1u5-l2", level:1, q:"What is stroke contrast?", options:[
     {t:"The color difference between the text and the background behind it", why:"That is color contrast."},
     {t:"The difference between thick and thin parts of strokes", ok:true, why:"High contrast means hairlines next to heavy strokes."},
     {t:"The difference between capitals and small letters", why:"That is case."},
     {t:"How far letters are from each other", why:"That is spacing."}
   ]},
   {id:"d1u5-q14", lesson:"d1u5-l2", level:2, q:"A line through the thinnest parts of an o leans from top left to bottom right. What does that show?", options:[
     {t:"Vertical stress, the pattern typical of modern serifs like Bodoni", why:"Vertical stress gives a straight up-and-down line."},
     {t:"Angled stress, typical of old-style typefaces", ok:true, why:"The leaning thin parts come from a broad pen."},
     {t:"No contrast", why:"There must be thick and thin parts for stress to show."},
     {t:"A sans serif", why:"Stress can appear in many groups; this pattern is typical of old-style serifs."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u5-q15", lesson:"d1u5-l3", level:1, q:"What makes a typeface monospace?", options:[
     {t:"Every character has the same width", ok:true, why:"Like a typewriter."},
     {t:"It has only one weight, so all its letters look equally dark", why:"Monospace is about width, not weight."},
     {t:"It has no serifs", why:"Monospace typefaces can have serifs or not."},
     {t:"It is used only in black", why:"Color has nothing to do with it."}
   ]},
   {id:"d1u5-q16", lesson:"d1u5-l3", level:2, q:"You see a sans serif whose o is a near-perfect circle and whose A is a sharp triangle. Which group is it?", options:[
     {t:"Grotesque", why:"Grotesques have plainer, less geometric shapes."},
     {t:"Humanist", why:"Humanist shapes remember the pen."},
     {t:"Slab serif", why:"It has no serifs."},
     {t:"Geometric", ok:true, why:"Circles and triangles define geometric sans serifs."}
   ]},
   {id:"d1u5-q17", lesson:"d1u5-l3", level:1, q:"Where does the name “Didone” come from?", options:[
     {t:"From two printing families, Didot and Bodoni", ok:true, why:"Vox combined their names."},
     {t:"From a Greek word for “thin”", why:"It combines two names."},
     {t:"From the city of Dijon", why:"It isn’t a place name."},
     {t:"From a computer company that named its first digital typeface Didone", why:"The name is from the 1950s classification, about 1700s printers."}
   ]},
   {id:"d1u5-q18", lesson:"d1u5-l3", level:2, q:"Which pair of Japanese type styles works most like serif and sans serif?", options:[
     {t:"Naskh and Kufic", why:"Those are Arabic styles."},
     {t:"Mincho and Gothic", ok:true, why:"Mincho has brush-shaped stroke ends like a serif; Gothic has even strokes like a sans."},
     {t:"Roman and italic", why:"Those are Latin styles."},
     {t:"Thuluth and Nastaliq", why:"Those are Arabic calligraphic styles."}
   ]},
   {id:"d1u5-q19", lesson:"d1u5-l3", level:3, q:"Lena’s manager wants a long annual report in a script typeface “to look friendly”. What is the best advice?", options:[
     {t:"Agree: scripts read well in long text", why:"Scripts tire the eye in paragraphs."},
     {t:"Use the script for the body text and a plain sans serif for the title", why:"That puts the hardest type where most reading happens."},
     {t:"Use a clear text typeface, and the script at most for the title", ok:true, why:"Keep scripts for a few words."},
     {t:"Use blackletter instead", why:"Blackletter is even harder for long modern text."}
   ]},
   {id:"d1u5-q20", lesson:"d1u5-l3", level:2, q:"Why did ATypI withdraw its support for the Vox-ATypI classification in 2021?", options:[
     {t:"It was too new to trust", why:"It dated from the 1950s and 1960s."},
     {t:"Typeface groups are illegal in some countries", why:"That isn’t true."},
     {t:"It had too many sans serif groups", why:"The problem was its narrow scope."},
     {t:"It covered only Latin type", ok:true, why:"That was the reason the board gave."}
   ]},
   {id:"d1u5-q21", lesson:"d1u5-l3", level:2, fig:'<svg viewBox="0 0 340 110"><rect class="d-inkf" x="140" y="20" width="7.8" height="60"/><rect class="d-inkf" x="176.6" y="20" width="7.8" height="60"/><rect class="d-inkf" x="147.8" y="45.5" width="28.8" height="6.6"/><rect class="d-inkf" x="134" y="20" width="19.8" height="6"/><rect class="d-inkf" x="134" y="74" width="19.8" height="6"/><rect class="d-inkf" x="170.6" y="20" width="19.8" height="6"/><rect class="d-inkf" x="170.6" y="74" width="19.8" height="6"/><text class="s" x="170" y="104" text-anchor="middle">A capital H from one typeface</text></svg>', alt:"A capital H with thick block-shaped serifs as heavy as its strokes, and even stroke thickness.", cap:"One letter H.", q:"This letter is from a slab serif. Which description fits a slab serif?", options:[
     {t:"Heavy, block-shaped serifs and little stroke contrast", ok:true, why:"That is the slab look."},
     {t:"Hair-thin serifs and upright stress", why:"That is a Didone."},
     {t:"No serifs and open apertures", why:"That is a humanist sans."},
     {t:"Joined letters that flow like handwriting with a brush or pen", why:"That is a script."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u5-q22", lesson:"d1u5-l4", level:1, q:"Most of our lowercase letters follow the shapes of which book hand?", options:[
     {t:"Blackletter", why:"Blackletter was later and darker; roman lowercase came from the earlier round hand."},
     {t:"Carolingian minuscule, from around 800", ok:true, why:"Humanists revived it in the 1400s."},
     {t:"The capital letters carved on Roman stone inscriptions", why:"Those are capitals."},
     {t:"Typewriter type", why:"Typewriters came much later."}
   ]},
   {id:"d1u5-q23", lesson:"d1u5-l4", level:2, q:"What did a punchcutter make?", options:[
     {t:"The paper for books", why:"Papermakers made paper."},
     {t:"A steel punch with a letter carved backward on its end", ok:true, why:"Punchcutting was the first step of metal type."},
     {t:"Large wooden letters for printing posters, cut by machine", why:"That was wood type, cut differently."},
     {t:"Film negatives of letters", why:"That was phototypesetting."}
   ]},
   {id:"d1u5-q24", lesson:"d1u5-l4", level:2, q:"How did the pointed pen change letter shapes?", options:[
     {t:"Pressure spread the nib, giving upright stress and high contrast", ok:true, why:"That shaped modern serifs."},
     {t:"It made all strokes the same thickness", why:"It made strong thick and thin."},
     {t:"It added slab serifs", why:"Slabs came from poster printing."},
     {t:"It created the first sans serif typeface, later used on English posters", why:"The first sans serif came from a type foundry around 1816."}
   ]},
   {id:"d1u5-q25", lesson:"d1u5-l4", level:1, q:"In which country was *Jikji*, the oldest surviving book printed with metal movable type, made in 1377?", options:[
     {t:"Germany", why:"Gutenberg’s work came later, around 1450."},
     {t:"Italy", why:"Italian printing began in the 1460s."},
     {t:"Korea", ok:true, why:"It was printed at a temple in Cheongju."},
     {t:"England", why:"English printing began in the 1470s."}
   ]},
   {id:"d1u5-q26", lesson:"d1u5-l4", level:2, q:"Why were Verdana and Georgia (1996) given large x-heights and open shapes?", options:[
     {t:"To look like Roman capitals", why:"They are screen typefaces with lowercase."},
     {t:"To save ink on printers", why:"They were designed for screens."},
     {t:"To stay clear on coarse screens with few pixels per letter", ok:true, why:"Matthew Carter designed them for screens."},
     {t:"Because all outline fonts of the 1990s had to be wide and loosely spaced", why:"Outline fonts can have any proportions."}
   ]},
   {id:"d1u5-q27", lesson:"d1u5-l4", level:3, q:"Sami says, “Gutenberg invented printing with movable type.” What is the most accurate correction?", options:[
     {t:"Gutenberg made a new system; movable type was older in China and Korea", ok:true, why:"Bi Sheng’s clay type and Korean metal type came first."},
     {t:"Gutenberg only invented paper; printing with type came much later, in the 1600s", why:"Paper came from China much earlier."},
     {t:"Printing began in the 1800s with posters", why:"Printing is centuries older."},
     {t:"There is nothing to correct", why:"The claim leaves out East Asian movable type."}
   ]},
   {id:"d1u5-q28", lesson:"d1u5-l4", level:2, fig:'<svg viewBox="0 0 340 120"><g transform="translate(40 14)"><path class="d-inkf" d="M16 0 H48 V8 H16 Z M8 8 H16 V16 H8 Z M0 16 H8 V56 H0 Z M8 56 H16 V64 H8 Z M16 64 H48 V72 H16 Z"/></g><path class="d-ink" d="M300 26 C288 8 236 8 234 50 C232 92 288 94 300 76" stroke-width="10" fill="none"/><text class="s" x="66" y="108" text-anchor="middle">bitmap, enlarged</text><text class="s" x="268" y="108" text-anchor="middle">outline, enlarged</text></svg>', alt:"Left, an enlarged bitmap letter c with visible square steps along its curve. Right, an enlarged outline letter c with a smooth curve.", cap:"The same letter enlarged in two kinds of font.", q:"What is the main advantage of an outline font over a bitmap font?", options:[
     {t:"It uses no file space", why:"Outline fonts are files too."},
     {t:"It describes curves, so letters stay smooth at any size", ok:true, why:"Bitmaps show steps when enlarged."},
     {t:"It can show only one size", why:"That is a limit of bitmap fonts."},
     {t:"It works only on paper, so it can’t be used on screens at all", why:"Outline fonts work on screens and paper."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u5-q29", lesson:"d1u5-l5", level:1, q:"What is a glyph?", options:[
     {t:"A type of paper", why:"It is part of a font."},
     {t:"A font license", why:"It is a shape in a font."},
     {t:"A group of related typefaces that share one skeleton and one name", why:"That is a classification group."},
     {t:"One drawn shape in a font, such as a letter, number or symbol", ok:true, why:"Each character a font can draw is a glyph."}
   ]},
   {id:"d1u5-q30", lesson:"d1u5-l5", level:2, q:"What should you do before choosing a typeface for a menu in several languages?", options:[
     {t:"Type the real dish names, with their accents, in each candidate", ok:true, why:"Real text reveals missing glyphs."},
     {t:"Pick the typeface with the shortest name", why:"Names say nothing about coverage."},
     {t:"Choose any typeface now and fix any missing letters later in the printing", why:"Missing glyphs can force a late change of typeface."},
     {t:"Remove all accents to be safe", why:"Accents are part of correct spelling."}
   ]},
   {id:"d1u5-q31", lesson:"d1u5-l5", level:2, q:"Which job is a **display** job?", options:[
     {t:"A 20-page user manual", why:"Long reading needs a text typeface."},
     {t:"A three-word sign above a shop", ok:true, why:"A few large words suit a display typeface."},
     {t:"An online news article", why:"Paragraphs need text type."},
     {t:"A list of ingredients on a package", why:"Small text needs a clear text typeface."}
   ]},
   {id:"d1u5-q32", lesson:"d1u5-l5", level:3, q:"Priya chooses a beautiful typeface for a long report, then finds it has no italic, and the report needs italics for book titles. What is the best decision?", options:[
     {t:"Use the app’s slant button", why:"Fake slants look clumsy."},
     {t:"Underline the titles in red", why:"That is unusual and distracting."},
     {t:"Choose a family that has a real italic", ok:true, why:"The family must have the styles the job needs."},
     {t:"Set the titles in a script typeface so that they stand out clearly", why:"A third, clashing typeface hurts readability."}
   ]},
   {id:"d1u5-q33", lesson:"d1u5-l5", level:2, q:"Why are tabular figures useful in a train timetable?", options:[
     {t:"They are larger than other numbers", why:"Their size is the same; their widths are equal."},
     {t:"All digits have the same width, so times line up in columns", ok:true, why:"Columns stay straight."},
     {t:"They are always bold", why:"They come in any weight."},
     {t:"They exist only in monospace typefaces, so the whole timetable must be mono", why:"Many proportional typefaces include tabular figures."}
   ]},
   {id:"d1u5-q34", lesson:"d1u5-l5", level:2, q:"What is a fair point about system fonts on a website?", options:[
     {t:"They must be downloaded first", why:"They are already on the device."},
     {t:"They look exactly the same on every phone, tablet and computer in the world", why:"Each system has its own fonts."},
     {t:"They load instantly, but different devices show different fonts", ok:true, why:"That is the trade-off."},
     {t:"They are never allowed on websites", why:"They are commonly used."}
   ]},
   {id:"d1u5-q35", lesson:"d1u5-l5", level:3, q:"A city wants a typeface for bus stop signs read from several meters away, often at night. Which features should Tomás look for?", options:[
     {t:"Hair-thin lines for elegance", why:"Thin lines vanish at a distance."},
     {t:"A joined script, which feels warm and welcoming to people waiting at night", why:"Scripts are slow to read at a distance."},
     {t:"A very light weight", why:"Light strokes are hard to see."},
     {t:"Sturdy strokes, open shapes and distinct characters", ok:true, why:"Distance and darkness need sturdy, clear letters."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u5-q36", lesson:"d1u5-l6", level:1, q:"In type pairing, what does conflict mean?", options:[
     {t:"Two typefaces that are similar but not the same", ok:true, why:"Near-matches look like mistakes."},
     {t:"Two typefaces from very different groups", why:"That is contrast."},
     {t:"One family used for everything, with headings in a heavier weight", why:"That is concord."},
     {t:"Two typefaces by the same designer", why:"Those often pair well."}
   ]},
   {id:"d1u5-q37", lesson:"d1u5-l6", level:2, q:"Which pair is most likely to work for a magazine article?", options:[
     {t:"Two different scripts", why:"Two scripts compete."},
     {t:"Two plain grotesque sans serifs from different families, for a neutral look", why:"That is conflict."},
     {t:"Two display typefaces", why:"Two loud faces compete."},
     {t:"A modern serif for headings and a humanist sans for body text", ok:true, why:"Clear contrast with clear roles."}
   ]},
   {id:"d1u5-q38", lesson:"d1u5-l6", level:2, q:"What does a superfamily make easier?", options:[
     {t:"Pairing, because it has a serif and a sans drawn to match", ok:true, why:"Shared proportions and details."},
     {t:"Licensing, because superfamilies are always free for commercial use", why:"Licensing varies."},
     {t:"Printing, because it uses less ink", why:"Ink use isn’t the point."},
     {t:"Writing, because it checks spelling", why:"Fonts don’t check spelling."}
   ]},
   {id:"d1u5-q39", lesson:"d1u5-l6", level:3, q:"Hana’s tutorial uses one sans for text, a serif for headings and a monospace for code samples. Is three typefaces too many here?", options:[
     {t:"Yes, three is always too many", why:"A third can work if its job is separate and clear."},
     {t:"Yes, code should be in the heading serif", why:"Code needs monospace to align."},
     {t:"No, because the monospace has a separate, clear job", ok:true, why:"Each typeface has one role."},
     {t:"No, and she should add a script for captions too", why:"A fourth typeface without a clear job adds noise."}
   ]},
   {id:"d1u5-q40", lesson:"d1u5-l6", level:2, q:"Why check a pair at small heading and caption sizes?", options:[
     {t:"Small sizes change the group of a typeface", why:"The group stays the same."},
     {t:"Fine details and thin strokes can fail at small sizes", ok:true, why:"Problems often hide at the smallest levels."},
     {t:"Captions must always be set in a third typeface, so they need extra testing", why:"Captions usually use an existing family."},
     {t:"It isn’t necessary", why:"Many pairs fail at small levels."}
   ]},
   {id:"d1u5-q41", lesson:"d1u5-l6", level:2, q:"What helps two different typefaces look like they belong on one page?", options:[
     {t:"Similar x-heights and a shared mood", ok:true, why:"Shared proportions and feeling unite a pair."},
     {t:"Exactly the same letter shapes", why:"Then they would be one typeface."},
     {t:"Opposite moods, such as playful and legal", why:"Clashing moods confuse the voice."},
     {t:"Using both in every sentence", why:"Switching inside sentences looks messy."}
   ]},
   {id:"d1u5-q42", lesson:"d1u5-l6", level:1, q:"How many typefaces cover almost every design job?", options:[
     {t:"Five", why:"Five adds noise."},
     {t:"Four", why:"Four is almost never needed."},
     {t:"Three: one each for headings, body text and captions", why:"A third needs a separate job."},
     {t:"One family or two typefaces", ok:true, why:"Most designs need no more."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u5-q43", lesson:"d1u5-l7", level:1, q:"Which question is about **legibility**?", options:[
     {t:"Can people tell the letters apart quickly and correctly?", ok:true, why:"Legibility is about letter shapes."},
     {t:"Are the sentences short and plain?", why:"That is about the writing, part of readability."},
     {t:"Are the lines a comfortable length for following from one to the next?", why:"That is about the setting, part of readability."},
     {t:"Is the page beautiful?", why:"Beauty is separate from legibility."}
   ]},
   {id:"d1u5-q44", lesson:"d1u5-l7", level:2, q:"What did Arditi and Cho (2005) find about serifs?", options:[
     {t:"Serifs made reading much faster, by about a third, in printed text", why:"They found no speed difference."},
     {t:"Serifs made no measurable difference to reading speed", ok:true, why:"Effects were tiny at most."},
     {t:"Sans serifs were impossible to read in print", why:"Both read at the same speed."},
     {t:"Serifs helped only readers over 80", why:"That wasn’t a finding."}
   ]},
   {id:"d1u5-q45", lesson:"d1u5-l7", level:2, q:"According to Kevin Larson’s review, how do readers recognize words?", options:[
     {t:"By the outline shape of the whole word", why:"That is the word-shape model, which didn’t fit the evidence."},
     {t:"By the first letter only", why:"Readers use all the letters."},
     {t:"By recognizing the letters, all at once", ok:true, why:"Parallel letter recognition."},
     {t:"By the length of the word only", why:"Length alone can’t tell words apart."}
   ]},
   {id:"d1u5-q46", lesson:"d1u5-l7", level:3, q:"A parent asks Fatima, a librarian, for “the font that cures dyslexia”. What is the most accurate answer?", options:[
     {t:"OpenDyslexic, which research proves works for most children with dyslexia", why:"Studies found no benefit."},
     {t:"Comic Sans, which research proves works", why:"No good study shows it specifically helps."},
     {t:"Any italic font", why:"Italics did worse in one eye-tracking study."},
     {t:"No font helps much; spacing, clear letters and choice help more", ok:true, why:"That matches the research."}
   ]},
   {id:"d1u5-q47", lesson:"d1u5-l7", level:2, q:"Why do most people read lowercase a little faster than long passages in capitals?", options:[
     {t:"They practice lowercase much more", ok:true, why:"Larson explains it as a practice effect."},
     {t:"Capitals have no counters", why:"Many capitals have counters."},
     {t:"Lowercase letters are always larger", why:"At the same size they are smaller."},
     {t:"Capitals are a display style only", why:"Capitals are part of every text typeface."}
   ]},
   {id:"d1u5-q48", lesson:"d1u5-l7", level:2, q:"WCAG 2.2 success criterion 1.4.12 requires web pages to keep working when users increase which settings?", options:[
     {t:"Only the font size, which readers may double without losing content", why:"Text resizing is a different criterion."},
     {t:"Line height, paragraph spacing, letter spacing and word spacing", ok:true, why:"Those four spacing values."},
     {t:"Only the colors", why:"Colors are covered by other criteria."},
     {t:"The typeface", why:"1.4.12 is about spacing."}
   ]},
   {id:"d1u5-q49", lesson:"d1u5-l7", level:2, q:"Who was Atkinson Hyperlegible designed for?", options:[
     {t:"Fashion magazines", why:"It was designed for legibility, not fashion."},
     {t:"Computer programmers only", why:"It isn’t a monospace."},
     {t:"Readers with low vision", ok:true, why:"Its look-alike characters are made clearly different."},
     {t:"Children learning to write", why:"That wasn’t its purpose."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u5-q50", lesson:"d1u5-l8", level:1, q:"What does congruence mean in typography?", options:[
     {t:"The typeface’s personality fits the message", ok:true, why:"Voice and message match."},
     {t:"All letters are the same width", why:"That is monospace."},
     {t:"Two typefaces from one family, used for headings and body text", why:"That is concord."},
     {t:"The text is aligned to a grid", why:"That is layout."}
   ]},
   {id:"d1u5-q51", lesson:"d1u5-l8", level:2, q:"What did Jordan and colleagues’ 2017 study with Arabic readers show?", options:[
     {t:"Arabic typefaces have no personalities", why:"Each typeface got its own pattern of ratings."},
     {t:"Typeface personalities are not limited to the Latin alphabet", ok:true, why:"Readers gave Arabic typefaces distinct profiles."},
     {t:"Only Latin typefaces can be elegant", why:"The study found the opposite."},
     {t:"Readers could not tell the 11 Arabic typefaces apart in any way", why:"They rated them differently."}
   ]},
   {id:"d1u5-q52", lesson:"d1u5-l8", level:2, q:"Which feature most often makes a typeface feel elegant and fashionable?", options:[
     {t:"Very heavy, condensed capitals", why:"Those feel loud and urgent."},
     {t:"Even, typewriter-like strokes", why:"Those feel technical."},
     {t:"High stroke contrast with hair-thin lines", ok:true, why:"Like fashion magazine titles."},
     {t:"Uneven, hand-drawn letters with rough edges, like quick brush strokes", why:"Those feel casual."}
   ]},
   {id:"d1u5-q53", lesson:"d1u5-l8", level:3, q:"Dmitri designs a poster for a Russian film night and wants to write “RUSSIAN CINEMA” as “ЯUSSIAN CINEMA”. What should you tell him?", options:[
     {t:"Good idea: it adds Russian flavor", why:"To Russian readers it reads as nonsense."},
     {t:"Use more Cyrillic swaps, such as И for N, for an even stronger Russian look", why:"That makes it harder for everyone to read."},
     {t:"Я is the letter “ya”; use real Cyrillic for Russian words", ok:true, why:"Faux Cyrillic turns a script into a costume."},
     {t:"Cyrillic letters may never appear on posters", why:"Real Cyrillic used correctly is fine."}
   ]},
   {id:"d1u5-q54", lesson:"d1u5-l8", level:2, q:"What do later studies say about Sans Forgetica, a hard-to-read typeface designed to help memory?", options:[
     {t:"It reliably improves memory", why:"Careful studies found no reliable benefit."},
     {t:"Careful studies found no reliable memory benefit", ok:true, why:"One 2022 paper concluded it was not effective."},
     {t:"It is the best typeface for exams", why:"No study supports that."},
     {t:"It improves reading speed, because the broken letters keep readers alert", why:"Hard-to-read type slows reading."}
   ]},
   {id:"d1u5-q55", lesson:"d1u5-l8", level:2, q:"Where should strong typeface personality usually go in a design?", options:[
     {t:"In one place, usually the title, with calm text for the rest", ok:true, why:"Personality in one place keeps facts readable."},
     {t:"In every line, so the whole design speaks with one strong voice", why:"Then nothing stands out and reading slows."},
     {t:"Only in the fine print", why:"Personality in small text hurts reading."},
     {t:"Nowhere; type should have no voice", why:"Voice is one of type’s strengths."}
   ]},
   {id:"d1u5-q56", lesson:"d1u5-l8", level:2, q:"What is the main problem with “chop suey” lettering on an Asian restaurant’s sign?", options:[
     {t:"It is too small to read", why:"Size isn’t the problem."},
     {t:"It costs too much", why:"Cost isn’t the issue."},
     {t:"It has too many weights", why:"Weights aren’t the issue."},
     {t:"Many people see it as a stereotype", ok:true, why:"It turns a culture into a costume."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u5-q57", lesson:"d1u5-l9", level:1, q:"What does a font license tell you?", options:[
     {t:"Who may use the font, on how many devices, and for what", ok:true, why:"Licenses set the permissions."},
     {t:"How to pronounce the font’s name and who designed each of its letters", why:"That isn’t a license’s job."},
     {t:"Which group the typeface is in", why:"That is classification."},
     {t:"The best size for the font", why:"That is a design choice."}
   ]},
   {id:"d1u5-q58", lesson:"d1u5-l9", level:2, fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="8" y="8" width="324" height="96" rx="6" stroke-width="2"/><text x="22" y="36" font-weight="bold">Sunny Script</text><text x="22" y="60">FREE for personal use</text><text class="s" x="22" y="82">Commercial license: $25</text><rect class="d-sage" x="226" y="44" width="92" height="32" rx="6" stroke-width="2"/><text x="272" y="65" text-anchor="middle" font-weight="bold">Download</text><text class="s" x="170" y="124" text-anchor="middle">A font download page</text></svg>', alt:"A download page for a font called Sunny Script. It says FREE for personal use, and Commercial license: $25, with a Download button.", cap:"A font download page.", q:"A font is labeled “free for personal use”, as on this page. Which use needs a commercial license?", options:[
     {t:"A birthday card for your friend", why:"That is personal use."},
     {t:"A practice exercise you keep", why:"That is personal use."},
     {t:"A logo for a paying client", ok:true, why:"Client work is commercial."},
     {t:"A note on your own fridge", why:"That is personal use."}
   ]},
   {id:"d1u5-q59", lesson:"d1u5-l9", level:2, q:"Which is a rule of the SIL Open Font License 1.1?", options:[
     {t:"You must credit the font on every poster", why:"No credit line is required."},
     {t:"You may not sell the font files on their own", ok:true, why:"They may be sold only bundled with other software."},
     {t:"Documents that use the font become open", why:"Documents are not affected."},
     {t:"You may use it only for non-commercial work, such as school projects", why:"Commercial use is allowed."}
   ]},
   {id:"d1u5-q60", lesson:"d1u5-l9", level:2, q:"What is a Reserved Font Name?", options:[
     {t:"A name that changed versions of the font may not use", ok:true, why:"It prevents confusion with the original."},
     {t:"The name of the person who bought the font", why:"It is about the font’s own name."},
     {t:"A secret name that only the designer and the foundry know about", why:"It is listed in the license."},
     {t:"A name that must appear on every design", why:"No credit is required."}
   ]},
   {id:"d1u5-q61", lesson:"d1u5-l9", level:3, q:"Oluwaseun’s client wants the brochure typeface, bought with a desktop license, on its website too. What should he do?", options:[
     {t:"Upload the desktop font files to the website, since the client owns them", why:"Desktop licenses often don’t cover web use."},
     {t:"Check the license; buy a web license or choose an open font", ok:true, why:"Web use is usually licensed separately."},
     {t:"Send the font files to the client’s whole team", why:"That copies the font beyond the license."},
     {t:"Nothing: one purchase covers all uses forever", why:"Uses are usually licensed separately."}
   ]},
   {id:"d1u5-q62", lesson:"d1u5-l9", level:2, q:"Which license do most fonts in Google Fonts use?", options:[
     {t:"Creative Commons BY-NC", why:"Most use the OFL; some use Apache or the Ubuntu Font License."},
     {t:"Free for personal use only", why:"Google Fonts are open fonts."},
     {t:"A paid commercial EULA", why:"They are free and open."},
     {t:"The SIL Open Font License", ok:true, why:"The repository’s README says most use OFL 1.1."}
   ]},
   {id:"d1u5-q63", lesson:"d1u5-l11", level:2, q:"Why is downloading fonts from unknown “free fonts” sites risky?", options:[
     {t:"Some sites upload commercial fonts without the designer’s permission", ok:true, why:"The “license” may not be real."},
     {t:"Free fonts always contain viruses that damage the computers they’re installed on", why:"Not always, though files from unknown sites are a risk."},
     {t:"Free fonts can’t be installed", why:"They can be installed."},
     {t:"Free fonts have no letters", why:"They have letters."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u5-q64", lesson:"d1u5-l10", level:1, q:"What is a type audition?", options:[
     {t:"Reading a poem aloud", why:"It is a visual comparison."},
     {t:"Setting the real headline in several typefaces to compare them", ok:true, why:"An audition compares voices fairly."},
     {t:"Testing how loud a printer is", why:"It isn’t about printers."},
     {t:"Buying five fonts at once, so you have a choice for every future project", why:"It is about comparing, not buying."}
   ]},
   {id:"d1u5-q65", lesson:"d1u5-l10", level:2, q:"In an audition, why keep the size, words and color the same?", options:[
     {t:"So only the typeface changes, and its voice can be judged fairly", ok:true, why:"Fair comparison."},
     {t:"Because a typeface looks the same at every size, so size doesn’t matter", why:"They can be any size."},
     {t:"To save time printing", why:"Fairness is the reason."},
     {t:"Because clients dislike color", why:"Color isn’t the issue."}
   ]},
   {id:"d1u5-q66", lesson:"d1u5-l10", level:3, q:"Ana tests five headline typefaces for a poetry evening. Two of three testers think her favorite looks like a sports event. What should she do?", options:[
     {t:"Keep it; testers aren’t designers", why:"Their first impression is what the poster creates."},
     {t:"Add the word “calm” to the headline, so readers know the mood at once", why:"Words fighting the type send mixed messages."},
     {t:"Look again at the typeface testers chose, and audition calmer ones", ok:true, why:"The audience’s impression counts."},
     {t:"Find new testers until one agrees", why:"That hides a real problem."}
   ]},
   {id:"d1u5-q67", lesson:"d1u5-l10", level:2, q:"Which is the best first step when choosing type for a new poster?", options:[
     {t:"Write three adjectives for how the poster should feel", ok:true, why:"The voice you need guides the audition."},
     {t:"Pick the newest typeface on your computer", why:"Newness isn’t a reason."},
     {t:"Choose the colors first and leave the type until everything else is done", why:"Type carries much of the voice."},
     {t:"Use every typeface once", why:"Too many typefaces add noise."}
   ]},
   {id:"d1u5-q68", lesson:"d1u5-l12", level:2, q:"A type-only poster uses one typeface in italic for every line, all at a similar size. What is the main problem?", options:[
     {t:"Italic can’t be printed", why:"It prints fine."},
     {t:"Nothing stands out, and italic everywhere is slower to read", ok:true, why:"Personality and emphasis need contrast and restraint."},
     {t:"It uses too many typefaces", why:"It uses only one."},
     {t:"Posters may not use italic, because it can’t be read from far away", why:"Italic is allowed; overuse is the problem."}
   ]},
   {id:"d1u5-q69", lesson:"d1u5-l12", level:2, q:"Which topic is covered in Unit 6 rather than in this unit?", options:[
     {t:"The difference between typeface and font", why:"That is lesson 1 of this unit."},
     {t:"Line spacing and line length", ok:true, why:"Setting text is Unit 6."},
     {t:"Font licenses", why:"That is lessons 9 and 10 of this unit."},
     {t:"Typeface groups", why:"That is lesson 3 of this unit."}
   ]},
   {id:"d1u5-q70", lesson:"d1u5-l12", level:2, q:"Your final poster uses EB Garamond for the title and Open Sans for the facts. Can you hand it to a paying client?", options:[
     {t:"No, open fonts are for personal use only", why:"Open fonts allow commercial use."},
     {t:"Only if you credit both fonts and their designers on the poster itself", why:"The OFL doesn’t require a credit."},
     {t:"Only after buying a commercial license", why:"The OFL already allows it."},
     {t:"Yes, both use the SIL Open Font License, which allows commercial use", ok:true, why:"All Design Lab fonts are OFL."}
   ]},
   /* ---- Lesson 11 (shown as lesson 10) ---- */
   {id:"d1u5-q71", lesson:"d1u5-l11", level:1, q:"Which source is the most trustworthy for an open font?", options:[
     {t:"A forum post with a download link", why:"You can’t tell where the file came from."},
     {t:"The designer’s or foundry’s own page", ok:true, why:"The real source gives the real license."},
     {t:"A file shared in a group chat", why:"It comes with no license and no source."},
     {t:"A site that names no designer but promises “100% free”", why:"No designer and no license is a warning sign."}
   ]},
   {id:"d1u5-q72", lesson:"d1u5-l11", level:2, q:"You test a free font with a client’s real text, and an empty box appears where “ñ” should be. What does that mean?", options:[
     {t:"The license forbids Spanish words", why:"Licenses don’t limit languages."},
     {t:"The text is set too small", why:"Size doesn’t remove letters."},
     {t:"The font has no ñ, so it fails this job", ok:true, why:"A missing character can’t be fixed by settings."},
     {t:"The screen needs to be cleaned", why:"The box comes from the font, not the screen."}
   ]},
   {id:"d1u5-q73", lesson:"d1u5-l11", level:2, q:"Why test a free font with the job’s real text, not only its sample sentence?", options:[
     {t:"Real names, accents, numbers and symbols can show missing or poor characters", ok:true, why:"Sample sentences often avoid the hard characters."},
     {t:"Sample sentences are protected by the license", why:"That isn’t the reason."},
     {t:"Real text makes the font load faster", why:"Speed isn’t the point of the test."},
     {t:"The sample sentence is always in a different typeface", why:"It is the same typeface; it just hides problems."}
   ]},
   {id:"d1u5-q74", lesson:"d1u5-l11", level:1, q:"What should a project’s fonts folder contain?", options:[
     {t:"Only the font files, so the folder stays small", why:"Without the license, nobody can check the permission later."},
     {t:"Screenshots of the font’s website", why:"Screenshots are not the license."},
     {t:"The font files, their license file and a short note on where they came from", ok:true, why:"Everything needed to use and check the font later."},
     {t:"Every font on your computer, just in case", why:"Keep only the fonts the project uses."}
   ]},
   {id:"d1u5-q75", lesson:"d1u5-l11", level:3, q:"A client asks for the commercial font files you bought for their brochure. What should you do?", options:[
     {t:"Send the files; you paid for them", why:"Most commercial licenses don’t let you pass the files on."},
     {t:"Rename the files and send them", why:"Renaming doesn’t change the license."},
     {t:"Explain that the client usually needs their own license, or suggest an open font", ok:true, why:"Each user of a commercial font usually needs a license."},
     {t:"Send a screenshot of the letters instead", why:"A picture of letters can’t be used as a font."}
   ]},
   /* ---- Lesson 10 (shown as lesson 11) ---- */
   {id:"d1u5-q76", lesson:"d1u5-l10", level:2, q:"In an audition, a typeface feels wrong for a picnic but perfect for a fashion show. What does this show?", options:[
     {t:"The typeface is badly designed", why:"It works well for the right job."},
     {t:"A typeface fits a job or it doesn’t; it isn’t good or bad on its own", ok:true, why:"Fit depends on the message and the audience."},
     {t:"Audition results can’t be trusted", why:"The audition did its job: it showed the fit."},
     {t:"Fashion shows and picnics should use the same typeface", why:"Different events need different voices."}
   ]},
   {id:"d1u5-q77", lesson:"d1u5-l10", level:2, q:"You show your audition page to testers. What should you ask first?", options:[
     {t:"“Which one do you like best?”", why:"Ask about the event first, before taste."},
     {t:"“What kind of event do you think each one is?”", ok:true, why:"Ask before you tell them the event, so their first impression is honest."},
     {t:"“Isn’t the third one perfect for a calm festival?”", why:"That question leads them to your answer."},
     {t:"“Which typeface groups are these?”", why:"Testers don’t need to know the groups."}
   ]},
   /* ---- Lesson 12 ---- */
   {id:"d1u5-q78", lesson:"d1u5-l12", level:1, q:"A plan sets the title at 64 pt, the day, time and place at 16 pt bold, and the extra line at 12 pt. What does this create?", options:[
     {t:"Three clear levels of hierarchy", ok:true, why:"Big, middle and small: an order of reading."},
     {t:"A pairing of three typefaces", why:"Sizes are not typefaces."},
     {t:"A text that is too small everywhere", why:"Only the extra line is small."},
     {t:"Concord between the title and the facts", why:"Concord is about typefaces, not sizes."}
   ]},
   {id:"d1u5-q79", lesson:"d1u5-l12", level:2, q:"Which note about your two posters shows the most learning?", options:[
     {t:"“The second one is prettier.”", why:"It doesn’t say what changed or why."},
     {t:"“I used more colors this time.”", why:"It doesn’t talk about the type choices."},
     {t:"“I spent twice as long on the second one.”", why:"Time isn’t the same as a better choice."},
     {t:"“I used one family this time, and made the title much heavier so it reads first.”", ok:true, why:"It names the change and the reason for it."}
   ]},
   {id:"d1u5-q80", lesson:"d1u5-l12", level:2, q:"Before you finish your final poster, how should you check the extra line “Ages 10 and up · Free entry · Hot chocolate”?", options:[
     {t:"Read it at its real size: is it still easy to read?", ok:true, why:"Small text is where legibility problems hide."},
     {t:"Make it as large as the title", why:"Then the hierarchy is lost."},
     {t:"Remove it, because small lines don’t matter", why:"Every fact from the brief must stay."},
     {t:"Set it in a script to add personality", why:"Scripts are hard to read at small sizes."}
   ]}
  ]
});

/* Visual Design · Unit 7 · Layout and grids */
ICA.addUnit({
  id:"d1u7", track:"d1", n:7, title:"Layout and grids", icon:"📐",
  blurb:"Units 3 to 6 gave you the parts: space, alignment, color and type. This unit is about the whole page. You choose a page format and margins, use white space on purpose, build column, modular and baseline grids, and learn when to break them. You look at what eye-tracking research really shows about how people read a page. You put pictures and words together, keep many pages consistent, and make a layout work on a phone and on a wide screen. You start and finish the unit by laying out the same poster, and you make a magazine spread and its phone version.",
  goals:[
    "Choose a page format and set margins that fit the job",
    "Use white space to show structure, with a small set of spacing steps",
    "Build column, modular and baseline grids, and calculate them",
    "Break a grid on purpose, once, for a clear reason",
    "Explain what eye-tracking studies show about reading paths, and what they don’t",
    "Combine pictures and text so that the words stay readable",
    "Keep many pages or screens consistent with a template and shared styles",
    "Turn one layout into a phone version and a wide-screen version"
  ],
  read:[
    {book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Its parts on single-column, multi-column, modular and baseline grids go with lessons 1, 3 and 4."}
  ],
  sources:[
    {t:"Graphic Design and Print Production Fundamentals, 3.4 Organizational Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/"},
    {t:"Nielsen Norman Group: F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Pernice, 2017)", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"},
    {t:"Nielsen Norman Group: The Layer-Cake Pattern of Scanning Content on the Web (Pernice, 2019)", url:"https://www.nngroup.com/articles/layer-cake-pattern-scanning/"},
    {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.10 Reflow", url:"https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"},
    {t:"Wikipedia: Canons of page construction (background on classic book margins)", url:"https://en.wikipedia.org/wiki/Canons_of_page_construction"}
  ],
  checkpoint:["d1u7-q02","d1u7-q09","d1u7-q15","d1u7-q21","d1u7-q27","d1u7-q33","d1u7-q40","d1u7-q46","d1u7-q52","d1u7-q58","d1u7-q70","d1u7-q63"],
  lessons:[
  /* ===================== LESSON 1 · The page: format and margins ===================== */
  {id:"d1u7-l1", title:"The page: format and margins", minutes:70,
   hook:{q:"Open a carefully made printed book. On most pages, which margin is the widest?", options:["The bottom margin","The top margin","The margin next to the spine","They are all the same"], answer:0,
     reveal:"**The bottom margin**, in many classic books. The margin next to the spine is usually the narrowest, because the two inside margins meet and look like one wide strip. Before you place a single word, you decide the shape of the page and the empty frame around it. This lesson is about those two decisions: the format and the margins."},
   goals:[
     "Lay out a starting poster in the Design Lab, to compare with at the end of the unit",
     "Choose a page format for a job: paper sizes, screen sizes and social formats",
     "Explain what margins do, and set them for print and for screens",
     "Describe classic book margins and the inside margin of a spread"
   ],
   learn:[
    {h:"From parts to pages", body:[
      {lead:"Units 3 to 6 gave you the parts of a design: space, alignment, color and type. This unit puts the parts on a page."},
      "**Layout** is the arrangement of everything on a page or screen: where each block goes, how big it is, and how much space is around it. A good layout makes the order of reading clear and makes the page look planned. You met the idea of a [[design-grid|grid]] in Unit 2, with the [[international-typographic-style|Swiss designers]] of the 1950s. This unit shows you how to use grids in your own work.",
      {table:[["Lesson","Question"],["1 The page","What shape is the page, and how wide is the frame?"],["2 White space","How do I use empty space on purpose?"],["3 Columns","How many columns, and how wide?"],["4 Modules and baselines","How do I line things up across and down?"],["5 Breaking the grid","When should something step out of line?"],["6 Reading paths","Where do people look, really?"],["7 Images and text","How do pictures and words work together?"],["8 Many pages","How do I keep a set of pages consistent?"],["9 Screens","How does a layout change from phone to computer?"],["10 to 12","Practice: a magazine spread, its phone version, and the starting poster again"]]}
    ]},
    {h:"Your starting poster", body:[
      "Before you learn anything new, lay out one poster. In lesson 12 you will do the same task again, and the Design Lab will show the two versions side by side. Don’t study first. Do what feels right to you today.",
      {lab:"design", tool:"poster", task:"d1u7-l1-s0", start:"poster-messy", textLabel:"Your brief", t:"Starting task: lay out the night market poster",
       prompt:"The lab opens a poster where every line is centered and the same size. Give it a layout: decide where each part goes, how big it is, and how much space is around it. Keep every word. Work quickly, then save.",
       text:"**Starting task: lay out the night market poster.**\n\nThe Riverside Night Market needs an A4 poster for store windows and notice boards. The lab opens a version where every line is the same size and centered in the middle of the page.\n\n**Words on the poster (keep them all):** Night Market by the River · Friday, August 21 · 6 p.m. to 11 p.m. · Riverside Park, East Gate · Street food from 30 stalls · Live music and a lantern walk · Free entry · Everyone welcome\n\n**Your job:** move, resize and restyle the blocks so the poster is clear from across a street and pleasant up close. You may change sizes, weights, line breaks, colors and positions, and you may add shapes or symbols. Make sure **Grid** is on above the page.\n\nWork quickly and don’t polish. Then save a version.",
       rubric:["Every word from the brief is on my poster","Nothing touches the edges of the page","The first thing I notice is the name of the market","The date, time and place are easy to find","I saved a version"]},
      "Save even if you are not happy with it. You will compare it with your final version at the end of the unit."
    ]},
    {h:"Format: the shape comes first", body:[
      "The **[[page-format|format]]** is the size and shape of the page or screen. It comes first because every other decision depends on it: a long, thin banner and a square post need different layouts for the same words.",
      "Most of the world uses the **[[a-series-paper|A sizes]]** of the international standard ISO 216. A4 is 210 × 297 mm. Fold or cut an A4 sheet in half and you get A5, which has exactly the same shape. Fold A5 in half and you get A6. Going the other way, two A4 sheets side by side make A3. This works because the long side is about 1.414 times the short side (the square root of 2).",
      {fig:'<svg viewBox="0 0 340 256"><rect class="d-panel" x="16" y="10" width="141" height="200" stroke-width="2"/><path class="d-ink" d="M16 110 H157 M86.5 110 V210" stroke-width="2" stroke-dasharray="5 4"/><text x="86.5" y="58" text-anchor="middle" font-weight="bold">A5</text><text class="s" x="86.5" y="76" text-anchor="middle">half of A4</text><text x="51" y="160" text-anchor="middle" font-weight="bold">A6</text><text x="122" y="160" text-anchor="middle" font-weight="bold">A6</text><rect class="d-soft" x="180" y="10" width="154" height="200" stroke-width="2"/><text x="257" y="100" text-anchor="middle" font-weight="bold">US Letter</text><text class="s" x="257" y="120" text-anchor="middle">8.5 × 11 inches</text><text x="86.5" y="230" text-anchor="middle" font-weight="bold">A4</text><text class="s" x="86.5" y="247" text-anchor="middle">210 × 297 mm</text><text class="s" x="257" y="230" text-anchor="middle">216 × 279 mm:</text><text class="s" x="257" y="247" text-anchor="middle">wider and shorter</text></svg>', alt:"On the left, an A4 page divided by dashed lines: its top half is labeled A5, and the bottom half is divided again into two A6 pages. Each half has the same shape as the whole. On the right, a US Letter page, a little wider and shorter than A4.", cap:"Halving an A sheet keeps its shape. US Letter has a different shape."},
      "The United States and Canada mainly use **US Letter**, 8.5 × 11 inches (216 × 279 mm), and some other countries in the Americas use it too. It is a little wider and shorter than A4. If you halve a Letter sheet, the halves have a different shape from the whole sheet. When a design will be printed in more than one country, check both sizes. Unit 11 covers paper and printing in more detail."
    ]},
    {h:"Screens, posts and orientation", body:[
      "Screens and social media use pixels instead of millimeters. The Design Lab’s **Format** menu, under **Page and grid**, offers these:",
      {table:[["Format","Size","Typical use"],["A4 page, US Letter, A5 flyer","In points: 72 points make an inch","Print: posters, flyers, documents"],["Business card","3.5 × 2 inches","Print, very small"],["Square post","1080 × 1080 px","Social media feeds"],["Story","1080 × 1920 px","Full-screen phone posts"],["Phone screen","390 × 844 px","Apps and websites on phones"],["Desktop screen","1440 × 900 px","Websites on computers"]]}
    ]},
    {h:"Orientation and aspect ratio", body:[
      "A format also has an **[[page-orientation|orientation]]**. A page that is taller than it is wide is **portrait**. A page that is wider than it is tall is **landscape**. Portrait suits reading down a column; landscape suits wide pictures, slides and timelines. The shape of a format is its [[aspect-ratio|aspect ratio]], such as 1 : 1 for a square post or 9 : 16 for a story.",
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="10" y="20" width="60" height="85" stroke-width="2"/><text class="s" x="40" y="125" text-anchor="middle">A4</text><text class="s" x="40" y="141" text-anchor="middle">1 : 1.41</text><rect class="d-panel" x="88" y="35" width="70" height="70" stroke-width="2"/><text class="s" x="123" y="125" text-anchor="middle">Square</text><text class="s" x="123" y="141" text-anchor="middle">1 : 1</text><rect class="d-panel" x="176" y="10" width="54" height="95" stroke-width="2"/><text class="s" x="203" y="125" text-anchor="middle">Story</text><text class="s" x="203" y="141" text-anchor="middle">9 : 16</text><rect class="d-panel" x="248" y="50" width="86" height="54" stroke-width="2"/><text class="s" x="291" y="125" text-anchor="middle">Desktop</text><text class="s" x="291" y="141" text-anchor="middle">16 : 10</text><text class="s" x="170" y="178" text-anchor="middle">The same words need a different layout in each shape.</text></svg>', alt:"Four outlines drawn side by side: a portrait A4 page, a square post, a tall story format and a wide desktop screen, each labeled with its aspect ratio.", cap:"Four common formats, drawn at the same height scale."},
      "Choose the format from the job: where people will see it, how they hold it, and how it will be made. A notice board needs paper; a phone feed needs a square or a story. Then design inside that shape. Don’t design first and squeeze the result into a format later."
    ]},
    {h:"Fold a sheet", body:[
      {h:"Your turn 1"},
      "See the A-size idea with your own hands. You need one sheet of printer paper and a ruler.",
      {ol:[
        "Measure the short side and the long side of the sheet. Divide the long side by the short side and write the result.",
        "Fold the sheet in half across its long side, so you get two halves. Measure one half and divide again.",
        "Fold once more and measure again.",
        "Compare your three numbers. Did the shape stay the same?"
      ]},
      "If you only have US Letter paper, do the same. Your results will be different, and that is the point. Typical results are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Typical results for Your turn 1.**",
      {table:[["Sheet","A4 paper","US Letter paper"],["Whole sheet","297 ÷ 210 ≈ 1.41","11 ÷ 8.5 ≈ 1.29"],["Half","210 ÷ 148 ≈ 1.42","8.5 ÷ 5.5 ≈ 1.55"],["Quarter","148 ÷ 105 ≈ 1.41","5.5 ÷ 4.25 ≈ 1.29"]]},
      "A4 keeps about 1.41 every time: A4, A5 and A6 are the same shape at different sizes. That is why a design made for A4 can be printed on A5 or A3 without changing its layout. Letter changes shape when you halve it, so a half-Letter flyer needs its own layout. Small differences from these numbers come from measuring by hand."
    ]},
    {h:"Margins: the frame", body:[
      "The **[[margin|margins]]** are the empty space between the edges of the page and the content. They are the outside part of the grid: in the Design Lab, the pink rectangle you see when **Grid** is on shows where the margins end.",
      "Margins do several jobs at once:",
      {list:[
        "**They frame the content.** A clear border tells the eye where the design starts and stops. Text that runs close to the edge looks crowded, even when the rest of the page is calm.",
        "**They protect the content.** Printers and cutting machines are not exact, and most home and office printers can’t print to the edge of the paper. Thumbs hold the edges of booklets, and phone screens have rounded corners and system bars.",
        "**They give the eye a rest.** Wide margins make a page feel calm and expensive; narrow ones make it feel busy and full. Both can be right for the job."
      ]},
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="20" y="10" width="120" height="170" stroke-width="2"/><rect class="d-inkf" x="24" y="14" width="80" height="10"/><rect class="d-softf" x="24" y="30" width="112" height="4"/><rect class="d-softf" x="24" y="38" width="112" height="4"/><rect class="d-softf" x="24" y="46" width="112" height="4"/><rect class="d-softf" x="24" y="54" width="112" height="4"/><rect class="d-softf" x="24" y="62" width="112" height="4"/><rect class="d-softf" x="24" y="70" width="90" height="4"/><rect class="d-gold" x="24" y="150" width="112" height="26" stroke-width="1.5"/><rect class="d-panel" x="200" y="10" width="120" height="170" stroke-width="2"/><rect class="d-inkf" x="216" y="28" width="70" height="10"/><rect class="d-softf" x="216" y="46" width="88" height="4"/><rect class="d-softf" x="216" y="54" width="88" height="4"/><rect class="d-softf" x="216" y="62" width="88" height="4"/><rect class="d-softf" x="216" y="70" width="88" height="4"/><rect class="d-softf" x="216" y="78" width="88" height="4"/><rect class="d-softf" x="216" y="86" width="60" height="4"/><rect class="d-gold" x="216" y="132" width="88" height="24" stroke-width="1.5"/><text x="80" y="196" text-anchor="middle" font-weight="bold">Too tight</text><text x="260" y="196" text-anchor="middle" font-weight="bold">Clear margins</text></svg>', alt:"Two flyers with the same content. On the left, the heading, the text lines and a box run almost to the edges of the page. On the right, the same content has a clear empty border on all sides, and it looks calmer.", cap:"The same content with tight margins and with clear margins."},
      "Starting points, to adjust by eye: for an A4 or Letter flyer, about 12–20 mm (35–55 pt) on each side; for an A5 flyer, about 10 mm (about 28 pt). On a phone screen, apps and websites often keep 16–24 px on each side. For text near the edge of a print job, also check the safe area that Unit 11 explains."
    ]},
    {h:"Margins in books and spreads", body:[
      "When pages are bound, two pages face each other. The pair of facing pages is called a **[[page-spread|spread]]**, and designers usually plan the spread, not the single page.",
      "In a spread, the two margins next to the spine, the **[[inside-margin|inside margins]]**, meet in the middle. Many classic books make each inside margin narrow, so the two together look about as wide as one outside margin. The bottom margin is often the widest. One reason given is that a text block placed exactly in the middle of a page looks to many people as if it is a little too low.",
      {fig:'<svg viewBox="0 0 340 204"><rect class="d-panel" x="20" y="18" width="150" height="160" stroke-width="2"/><rect class="d-panel" x="170" y="18" width="150" height="160" stroke-width="2"/><rect class="d-softf" x="70" y="32" width="84" height="104"/><rect class="d-softf" x="186" y="32" width="84" height="104"/><path class="d-rose" d="M154 80 H186" stroke-width="2"/><text class="s" x="170" y="13" text-anchor="middle">inside</text><path class="d-rose" d="M170 18 V76" stroke-width="1" stroke-dasharray="2 3"/><path class="d-rose" d="M20 80 H70" stroke-width="2"/><text class="s" x="45" y="70" text-anchor="middle">outside</text><path class="d-rose" d="M112 136 V178" stroke-width="2"/><text class="s" x="112" y="196" text-anchor="middle">bottom: widest</text><path class="d-rose" d="M228 18 V32" stroke-width="2"/><text class="s" x="252" y="29" text-anchor="start">top</text></svg>', alt:"A two-page spread. Each page has a text block placed toward the spine and toward the top. The two inside margins together are about as wide as one outside margin, the top margin is small and the bottom margin is the widest.", cap:"Classic book margins on a spread: narrow inside, wider outside, widest at the bottom."},
      "The typographer Jan Tschichold, writing in the mid-20th century, described a proportion of 2 : 3 : 4 : 6 for the inside, top, outside and bottom margins of a book. He and others reconstructed it by measuring old books. Treat it as a tradition to learn from, not as proof of how every medieval scribe worked: historians still argue about how exact those old methods were.",
      {tip:"In bookbinding, “gutter” can also mean the inside margins where the pages meet. In a layout grid, a [[gutter|gutter]] is the gap between two columns. The context tells you which one people mean."}
    ]},
    {h:"Measure real margins", body:[
      {h:"Your turn 2"},
      "Find three things: a printed book, a printed flyer, and a screenshot of an app on your phone.",
      {ol:[
        "On the book page, measure the four margins in millimeters: top, bottom, inside (near the spine) and outside.",
        "On the flyer, measure the margins on all four sides.",
        "On the screenshot, open it full screen and compare the space on the left and right of the main text with the width of the screen. Is it about the width of a fingertip, or more?",
        "For each one, write which margin is the widest and which is the narrowest."
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What you might find in Your turn 2.**",
      {list:[
        "**Book:** the inside margin is usually the narrowest, and the bottom is often the widest. Cheap paperbacks often have narrow margins everywhere, to save paper. Then the text runs close to the spine and is hard to read near the fold.",
        "**Flyer:** many flyers use the same margin on all four sides, often about 10–15 mm. If something is very close to the edge, it is usually a picture that runs off the edge on purpose, or a mistake.",
        "**App screenshot:** text usually starts about 16–24 px from each side, roughly a fingertip. Pictures often run edge to edge while the text keeps its margins."
      ]},
      "If your book had equal margins, that is fine: modern books vary. The point is to notice that margins are decisions, not leftover space."
    ]},
    {h:"From square to story", body:[
      "Now change a format in the Design Lab. When you change **Format**, the lab stretches the positions of the blocks to the new page. It doesn’t move them to sensible places. You have to lay out the page again, which is what designers do too.",
      {h:"Your turn 3"},
      {lab:"design", tool:"layout", task:"d1u7-l1-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 3: from square to story",
       prompt:"The lab opens a square post for a repair café. Change it to the Story format, then lay it out again inside clear margins, with the key words outside the shaded safe zones. Save.",
       text:"**From square to story.**\n\nThe Repair Café post works as a square. Now the organizers want a full-screen story version for phones.\n\n1. Tap the page background (not a block), then find **Page and grid** below the page. Set **Format** to **Story (1080 × 1920 px)**.\n2. Look at what happened: the blocks moved apart, and the picture got very tall.\n3. Turn on **Safe zones** above the page. The shaded bands at the top and bottom are where phone apps often put names, buttons and captions.\n4. Lay out the post again. Keep every word. Keep all text inside the margins and out of the shaded bands. You may resize the picture and the text.\n5. Make sure **Grid** is on, and line up the left edges of the text blocks with the margin.\n6. Save a version.",
       rubric:["The format is Story (1080 × 1920 px)","All the words from the square post are still there","No text is inside the shaded safe zones","Every text block is inside the margins","The left edges of the text blocks line up","I saved a version"]},
      "On a phone, use **Fit** to see the whole story, and zoom in with **+** to place blocks exactly. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Format: Story, 1080 × 1920 px. Margin: 72 px (kept from the square post).\nPicture: the full width of the page, from the top edge down to about y = 860. Pictures may go into the top safe zone, because no words are there.\nTitle “Repair Café”: about 130 px, starting at x = 72, at about y = 920.\nTagline: about 52 px, just under the title.\nDate line, in orange: about 40 px, at about y = 1300.\nNothing below about y = 1500, where the bottom safe zone starts.", label:"Model answer to Your turn 3"},
      "The story is almost twice as tall as the square, so the layout can breathe. The picture gets a larger area, and the text has room for bigger sizes. The bottom part stays empty because apps cover it. A designer who only stretched the square would have a tall, empty gap in the middle and words under the app’s buttons."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Designing first and choosing the format at the end","Choose the format from the job, then design in it"],["Text running close to the page edge","Clear margins on every side"],["Changing the format and keeping the old positions","Lay the page out again in the new shape"],["Assuming A4 and Letter are the same","Check both when a design travels between countries"],["Equal margins in a bound book","Narrower inside margins, a wider bottom margin"],["Key words where phone apps put their buttons","Check the safe zones of social formats"]]}
    ]},
    {h:"Key words", body:[
      {terms:["page-format","a-series-paper","page-orientation","margin","page-spread","inside-margin"]},
      "Read more: [Canons of page construction](https://en.wikipedia.org/wiki/Canons_of_page_construction) on Wikipedia, for the history of classic book margins and the debate about it."
    ]}
   ],
   try:[
    {id:"d1u7-l1-x1", after:2, type:"mcq", q:"Why can a layout made for A4 be printed on A5 without changing its arrangement?", options:[
      {t:"A4 and A5 have the same shape: A5 is A4 cut in half", ok:true, why:"Every A size keeps the same ratio of about 1 : 1.41, so the layout only scales."},
      {t:"A5 is the same width as A4, only shorter", why:"A5 is about 148 × 210 mm, so it is both narrower and shorter than A4."},
      {t:"Printers adjust any layout to any paper automatically", why:"Printers can scale, but a different shape leaves empty bands or cuts things off."},
      {t:"Because both sizes are measured in inches", why:"A sizes are measured in millimeters."}
    ]},
    {id:"d1u7-l1-x2", after:2, type:"order", q:"Put these paper sizes in order, from largest to smallest.", items:[
      {t:"A3", why:"A3 is twice the area of A4."},
      {t:"A4", why:"A4 is 210 × 297 mm."},
      {t:"A5", why:"A5 is half of A4."},
      {t:"A6", why:"A6 is half of A5, a common postcard size."}
    ]},
    {id:"d1u7-l1-x3", after:4, type:"match", q:"Match each job to the format that fits it best.", pairs:[
      ["A full-screen post viewed on a phone","Story (1080 × 1920 px)","Stories fill a phone held upright."],
      ["A notice for a community notice board","A4 or US Letter, portrait","A notice board needs paper, and people read it standing in front of it."],
      ["A post in a social media feed","Square (1080 × 1080 px)","Square posts suit feeds."],
      ["A website on a laptop","Desktop screen (1440 × 900 px)","A laptop has a wide, landscape screen."]
    ]},
    {id:"d1u7-l1-x4", after:6, type:"number", q:"An A4 sheet is 210 × 297 mm. A5 is half of it. How long is the long side of an A5 sheet?", answer:210, tol:1, unit:"mm", why:"Halving the 297 mm side gives 148.5 mm, so A5 is about 148 × 210 mm. Its long side is A4’s short side: 210 mm.", wrongs:[{v:148.5, tol:1, why:"148.5 mm is the short side of A5. The long side is A4’s width, 210 mm."},{v:297, tol:1, why:"297 mm is the long side of A4, before halving."}]},
    {id:"d1u7-l1-x5", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="40" y="10" width="100" height="140" stroke-width="2"/><rect class="d-inkf" x="42" y="14" width="96" height="14"/><rect class="d-softf" x="42" y="34" width="96" height="4"/><rect class="d-softf" x="42" y="42" width="96" height="4"/><rect class="d-softf" x="42" y="50" width="80" height="4"/><rect class="d-gold" x="42" y="118" width="96" height="28" stroke-width="1.5"/><rect class="d-panel" x="200" y="10" width="100" height="140" stroke-width="2"/><rect class="d-inkf" x="212" y="26" width="64" height="14"/><rect class="d-softf" x="212" y="48" width="76" height="4"/><rect class="d-softf" x="212" y="56" width="76" height="4"/><rect class="d-softf" x="212" y="64" width="60" height="4"/><rect class="d-gold" x="212" y="108" width="76" height="26" stroke-width="1.5"/><text x="90" y="166" text-anchor="middle" font-weight="bold">A</text><text x="250" y="166" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two flyers with the same content. In A, the heading, text and box almost touch the edges. In B, there is a clear empty border around everything.", q:"Which flyer has better margins for print?", options:[
      {t:"A", why:"Its content nearly touches the edges: it looks crowded, and a home printer or the cutting may clip it."},
      {t:"B", ok:true, why:"Clear margins frame the content and protect it from printing and cutting."}
    ]},
    {id:"d1u7-l1-x6", after:7, type:"mcq", q:"Which is NOT one of the jobs of margins?", options:[
      {t:"Making the text easier to fit by letting it run to the edge", ok:true, why:"That is the opposite of a margin. Margins keep content away from the edge."},
      {t:"Framing the content so the eye knows where it starts and stops", why:"This is one of their main jobs."},
      {t:"Keeping content away from cutting errors, thumbs and rounded screen corners", why:"Protection is a real job of margins."},
      {t:"Setting a calm or a busy feeling", why:"Wide margins feel calm; narrow ones feel full."}
    ]},
    {id:"d1u7-l1-x7", after:8, type:"mcq", q:"In many classic books, why is each inside margin narrower than the outside margin?", options:[
      {t:"The two inside margins meet and look like one wide strip", ok:true, why:"Together they look about as wide as one outside margin."},
      {t:"To save ink on the inside of each page, where printing costs the most", why:"Margins are empty; they use no ink."},
      {t:"Because readers never look at the part of the page near the spine", why:"Readers read text near the spine all the time."},
      {t:"Because an old printing law in Europe required narrow inside margins", why:"It is a design tradition, not a law."}
    ]},
    {id:"d1u7-l1-x9", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="6" y="10" width="76" height="104" stroke-width="2"/><rect class="d-panel" x="82" y="10" width="76" height="104" stroke-width="2"/><rect class="d-softf" x="12" y="16" width="58" height="94"/><rect class="d-softf" x="94" y="16" width="58" height="94"/><rect class="d-panel" x="182" y="10" width="76" height="104" stroke-width="2"/><rect class="d-panel" x="258" y="10" width="76" height="104" stroke-width="2"/><rect class="d-softf" x="206" y="20" width="46" height="66"/><rect class="d-softf" x="264" y="20" width="46" height="66"/><text x="82" y="138" text-anchor="middle" font-weight="bold">A</text><text x="258" y="138" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two book spreads. In A, the text blocks are near the outside edges, with a wide gap at the spine and almost no bottom margin. In B, the text blocks are placed toward the spine and the top, with narrow inside margins, wider outside margins and the widest margin at the bottom.", q:"Which spread follows the classic book margins described in this lesson?", options:[
      {t:"A", why:"Its text is pushed to the outside edges, and the bottom margin is the smallest: the opposite of the tradition."},
      {t:"B", ok:true, why:"It has narrow inside margins, wider outside margins and the widest bottom margin."}
    ]},
    {id:"d1u7-l1-x8", after:12, type:"sort", q:"You changed a square post to the Story format. Which of these still need fixing?", buckets:["Needs fixing","Fine"], items:[
      {t:"The tagline is in the shaded band at the bottom", b:0, why:"Phone apps often cover that area with buttons and captions."},
      {t:"The picture runs into the top shaded band, with no words in it", b:1, why:"Pictures may go there; only key words must stay out."},
      {t:"A big empty gap in the middle, left over from stretching", b:0, why:"Lay the page out again instead of keeping stretched positions."},
      {t:"The text blocks start at the left margin", b:1, why:"That is good alignment."},
      {t:"The title touches the right edge of the page", b:0, why:"Keep every text block inside the margins."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Check a document you made", how:["Open a document, flyer or slide you made recently.","Check the format: was it chosen for the job? Check the margins: is anything close to the edge?","Fix one thing and compare the two versions."]},
     {t:"Collect formats", how:["Over a few days, notice three formats around you: a receipt, a ticket, a sign, a phone notification, a banner.","For each, write its rough size or shape and one reason why it fits its job."]},
     {t:"Reflect", how:["Which margins do you see most often in daily life: generous or tight?","Did anything in this lesson change how you will start your next design?"]}
   ], proof:"A saved starting poster, your folding numbers, three measured margins and a saved story post."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Read the part on the single-column grid: it explains how margins hold the text block in place on a spread."}],
   sources:[
     {t:"Wikipedia: Canons of page construction", url:"https://en.wikipedia.org/wiki/Canons_of_page_construction"},
     {t:"Wikipedia: ISO 216 (A series paper sizes)", url:"https://en.wikipedia.org/wiki/ISO_216"}
   ]
  },
  /* ===================== LESSON 2 · White space as structure ===================== */
  {id:"d1u7-l2", title:"White space as structure", minutes:65,
   hook:{q:"A booking screen has five groups of information. A designer makes it clearer without changing any words, colors or sizes. What did she most likely change?", options:["The gaps: small inside each group, larger between groups","She made every gap the same size","She removed all the gaps to fit more on the screen"], answer:0,
     reveal:"**The gaps.** In Unit 3 you saw that empty space makes a crowded design calmer and that near things look related. This lesson treats white space as a tool for the whole page. You meet two kinds of white space, leftover pockets to avoid, and a small set of spacing steps that keeps a layout consistent."},
   goals:[
     "Tell macro white space from micro white space",
     "Use smaller gaps inside groups and larger gaps between them",
     "Find and fix trapped white space",
     "Choose a spacing scale and apply it on paper and in the lab"
   ],
   learn:[
    {h:"Two scales of white space", body:[
      {lead:"In Unit 3 you met [[white-space|white space]]: the empty area of a design, whatever its color. Here you use it to build a whole page."},
      "Designers talk about white space at two scales:",
      {list:[
        "**[[macro-white-space|Macro white space]]** is the big space: margins, the gaps between columns and between sections, and the open area around a picture or a headline.",
        "**[[micro-white-space|Micro white space]]** is the small space: between letters and lines, between the items of a list, inside a button around its label."
      ]},
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="90" y="8" width="160" height="176" stroke-width="2"/><rect class="d-gold" x="90" y="8" width="160" height="14" stroke-width="0"/><rect class="d-gold" x="90" y="170" width="160" height="14" stroke-width="0"/><rect class="d-inkf" x="104" y="28" width="90" height="12"/><rect class="d-softf" x="104" y="50" width="132" height="4"/><rect class="d-softf" x="104" y="57" width="132" height="4"/><rect class="d-softf" x="104" y="64" width="100" height="4"/><rect class="d-softf" x="104" y="96" width="132" height="4"/><rect class="d-softf" x="104" y="103" width="132" height="4"/><rect class="d-softf" x="104" y="110" width="80" height="4"/><rect class="d-sage" x="104" y="138" width="70" height="22" rx="11" stroke-width="1.5"/><text class="s" x="139" y="153" text-anchor="middle">Book</text><path class="d-rose" d="M84 15 H50" stroke-width="1.5"/><text class="s" x="46" y="19" text-anchor="end">macro</text><path class="d-rose" d="M256 82 H290" stroke-width="1.5"/><text class="s" x="294" y="86">macro</text><path class="d-rose" d="M256 59 H290" stroke-width="1.5"/><text class="s" x="294" y="63">micro</text><path class="d-rose" d="M84 149 H50" stroke-width="1.5"/><text class="s" x="46" y="153" text-anchor="end">micro</text></svg>', alt:"A small page. Labels point to macro white space (the margin band at the top and the large gap between two paragraphs) and to micro white space (the space between lines and the space inside a button around the word Book).", cap:"Macro white space separates sections; micro white space makes the parts readable."},
      "Both matter. Macro white space sets the structure and the mood of the page. Micro white space decides whether the text and the controls are comfortable to read and use. Unit 6 covered most of the micro side: leading, tracking and paragraph spacing. This lesson is mostly about the macro side."
    ]},
    {h:"Space shows structure", body:[
      "The [[proximity-principle|proximity]] principle says that things close together are seen as a group. Use it as a rule for the whole page: **the space inside a group should be smaller than the space around it.** Designers sometimes write this as “internal ≤ external”.",
      {fig:'<svg viewBox="0 0 340 186"><rect class="d-panel" x="10" y="8" width="150" height="150" stroke-width="2"/><text class="s" x="22" y="30">Date</text><text x="22" y="48">Friday 12</text><text class="s" x="22" y="66">Time</text><text x="22" y="84">7:30 p.m.</text><text class="s" x="22" y="102">People</text><text x="22" y="120">2</text><rect class="d-panel" x="180" y="8" width="150" height="150" stroke-width="2"/><text class="s" x="192" y="30">Date</text><text x="192" y="46">Friday 12</text><text class="s" x="192" y="76">Time</text><text x="192" y="92">7:30 p.m.</text><text class="s" x="192" y="122">People</text><text x="192" y="138">2</text><text x="85" y="178" text-anchor="middle" font-weight="bold">Equal gaps</text><text x="255" y="178" text-anchor="middle" font-weight="bold">Grouped</text></svg>', alt:"Two versions of the same three label and value pairs: Date, Friday 12; Time, 7:30 p.m.; People, 2. On the left, all the gaps are equal, so it is unclear whether a label belongs to the value above it or below it. On the right, each label is close to its value, with a bigger gap between the pairs.", cap:"With equal gaps, a label could belong to either neighbor. Grouped, each label clearly belongs to its value."},
      "This works at every level. A label goes close to its value. A heading is closer to its own paragraph than to the paragraph above it. A section has more space around it than the gaps inside it. The page margins are usually the biggest space of all.",
      {key:"Small gaps inside a group, bigger gaps between groups, the biggest around the edges."}
    ]},
    {h:"Trapped white space", body:[
      "Not every empty area helps. **[[trapped-white-space|Trapped white space]]** is an empty pocket closed in by content on most sides, such as a hole in the middle of a page. It looks like a mistake, because it is not connected to the margins or to any group. It pulls the eye to nothing.",
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="10" y="8" width="150" height="160" stroke-width="2"/><rect class="d-inkf" x="22" y="20" width="126" height="18"/><rect class="d-softf" x="22" y="48" width="40" height="50"/><rect class="d-softf" x="108" y="48" width="40" height="50"/><rect class="d-softf" x="22" y="108" width="126" height="50"/><rect class="d-rose" x="68" y="48" width="34" height="50" stroke-width="1.5" stroke-dasharray="3 3"/><rect class="d-panel" x="180" y="8" width="150" height="160" stroke-width="2"/><rect class="d-inkf" x="192" y="20" width="126" height="18"/><rect class="d-softf" x="192" y="48" width="60" height="50"/><rect class="d-softf" x="258" y="48" width="60" height="50"/><rect class="d-softf" x="192" y="108" width="126" height="34"/><text x="85" y="184" text-anchor="middle" font-weight="bold">Trapped</text><text x="255" y="184" text-anchor="middle" font-weight="bold">Released</text></svg>', alt:"Two pages. On the left, two narrow blocks are far apart, and between them is an empty pocket, outlined with a dashed line, closed in by the heading above and a block below. On the right, the two blocks are wider and meet with a normal gap, and the spare space has moved to the bottom of the page, joining the margin.", cap:"Left: an empty pocket closed in by content. Right: the same space moved to the edge, where it frames the page."},
      "To fix trapped space, move it to the outside. Widen or move blocks so the gap closes, and let the spare space join a margin or the open area around a group. The amount of white space can stay the same. Only its place changes."
    ]},
    {h:"Find the trapped space", body:[
      {h:"Your turn 1"},
      "Look at the sketch below, then redraw it on paper so it has no trapped space and clear groups. You can move, widen and resize blocks, but keep all six of them.",
      {fig:'<svg viewBox="0 0 340 220"><rect class="d-panel" x="80" y="8" width="180" height="200" stroke-width="2"/><rect class="d-inkf" x="92" y="20" width="110" height="16"/><text class="s" x="210" y="33">title</text><rect class="d-soft" x="92" y="50" width="60" height="60" stroke-width="1.5"/><text class="s" x="122" y="84" text-anchor="middle">photo</text><rect class="d-softf" x="196" y="50" width="52" height="30"/><text class="s" x="222" y="96" text-anchor="middle">text 1</text><rect class="d-softf" x="92" y="140" width="52" height="30"/><text class="s" x="118" y="186" text-anchor="middle">text 2</text><rect class="d-softf" x="196" y="140" width="52" height="30"/><text class="s" x="222" y="186" text-anchor="middle">text 3</text><rect class="d-gold" x="160" y="196" width="40" height="8" stroke-width="1"/></svg>', alt:"A page sketch with a dark title bar, a square photo on the left, a text block on the right, and two text blocks below, at the left and right. A small gold block is in the middle of the bottom edge. Between the blocks there is a large empty area in the middle of the page, closed in on all sides.", cap:"A sketch with trapped space: the middle of the page is an empty hole."},
      {ol:[
        "Mark the trapped space on your copy with a pencil.",
        "Decide on groups. Which blocks belong together?",
        "Redraw the page so the gaps inside groups are small, the gaps between groups are bigger, and the spare space is at the edges.",
        "Look at both versions from arm’s length, or squint. Which one shows its groups more clearly?"
      ]},
      "One possible answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {fig:'<svg viewBox="0 0 340 220"><rect class="d-panel" x="80" y="8" width="180" height="200" stroke-width="2"/><rect class="d-inkf" x="92" y="20" width="110" height="16"/><rect class="d-soft" x="92" y="48" width="156" height="70" stroke-width="1.5"/><text class="s" x="170" y="88" text-anchor="middle">photo</text><rect class="d-softf" x="92" y="124" width="156" height="14"/><text class="s" x="170" y="135" text-anchor="middle">text 1</text><rect class="d-softf" x="92" y="152" width="74" height="30"/><rect class="d-softf" x="174" y="152" width="74" height="30"/><rect class="d-gold" x="92" y="192" width="40" height="8" stroke-width="1"/></svg>', alt:"The same six blocks rearranged. The photo now spans the full width under the title. Text 1 is right under the photo, like a caption. Texts 2 and 3 are side by side below, with a normal gap between them. The small gold block is at the bottom left, lined up with the left edge. The spare space is now in the right part of the bottom margin.", cap:"One answer: the photo and text 1 form a group, texts 2 and 3 form another, and no pocket is left in the middle."},
      "Your version can look different. Check it: is there any empty area closed in on most sides? Is each gap inside a group smaller than the gaps around the group? Does the small gold block line up with something? If you are not sure, squint: trapped space shows as a pale hole."
    ]},
    {h:"A spacing scale", body:[
      "A page with gaps of 7, 11, 13, 18 and 22 units looks a little uneven, even if no one can say why. Designers prevent this with a **[[spacing-scale|spacing scale]]**: a short list of gap sizes that they use everywhere, and nothing in between.",
      "Two common ways to build one:",
      {list:[
        "**From a base unit.** Many teams who design screens use steps of 4 or 8 pixels: 8, 16, 24, 32, 48. Each step is easy to remember and to check.",
        "**From the line height of the body text.** If body lines are 12 pt apart, use 6, 12, 24 and 36 pt. Then every gap is half a line, one line or a few lines, and the text and the gaps share one rhythm. Lesson 4 builds on this with the baseline grid."
      ]},
      {ex:"Booking screen, base unit 8 px:\n8 px   between a label and its value (inside a group)\n16 px  between the items of a list\n24 px  between groups (restaurant name, details, buttons)\n32 px  above and below a big picture\n20 px  side margins (this preset’s margin; screens often use 16–24)", label:"Worked example"},
      "A scale doesn’t replace your eyes. Big type sometimes needs a little more space around it, and a scale is a starting point. But with four or five steps, most decisions become easy, and the page looks consistent."
    ]},
    {h:"How much space is enough?", body:[
      "More white space is not always better. The right amount depends on the job:",
      {list:[
        "**Dense on purpose:** a train schedule, a newspaper front page, a market flyer packed with weekly offers. Readers expect a lot of information. These designs still need space between groups, or the reader gets lost.",
        "**Open on purpose:** a wedding invitation, a gallery poster, a product with one message. Space makes the one message stand out and feel calm.",
        "**Too much:** when spreading things out breaks the groups, or a short text is set so loosely that its lines no longer feel connected."
      ]},
      "White space also helps access. W3C’s guidance on cognitive accessibility includes a design pattern called “Use white spacing”. Enough space between blocks of content helps people who find dense pages hard to read or remember. It helps everyone else too.",
      {warn:"Empty space is not wasted space. When a client asks you to “fill the gaps”, explain what the space is doing: separating groups, framing the main message, giving the eye a rest."}
    ]},
    {h:"Space a booking screen", body:[
      "Now apply an 8-pixel scale in the Design Lab. You will use the **Baseline** button above the page: on this phone screen it draws a blue line every 8 px, so you can count gaps in lines.",
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l2-s1", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: space a booking screen",
       prompt:"The lab opens a booking screen with uneven gaps. Turn on Baseline, then respace it on an 8-pixel scale: small gaps inside groups, bigger gaps between groups. Keep every word. Check with the Squint test and save.",
       text:"**Space a booking screen.**\n\nThe screen for Lantern Noodle Bar has gaps of many sizes, and the restaurant’s name is almost touching the line under it.\n\n1. Turn on **Baseline** above the page. Each blue line is 8 px from the next. Make sure **Grid** and **Snap** are on.\n2. Decide on groups: the top bar; the picture; the name with its information line; the date, time and people; the Reserve button with Cancel under it.\n3. Move blocks so that:\n   - inside a group, the gap is about **1 line** (8 px);\n   - between groups, the gap is about **3 lines** (24 px);\n   - the Reserve button and Cancel stay together at the bottom.\n4. Zoom in with **+** and count the blue lines in each gap.\n5. Turn on **Squint test**. Can you see five groups? Small gray text, like the information line and the details, fades a lot in the blur, so look for the shapes of the gaps rather than the words. Turn it off and save.",
       rubric:["Every word is still on the screen","Inside each group, the gap is about 8 px","Between groups, the gap is about 24 px or more","Reserve and Cancel stay together as one group","With the Squint test on, I can see the groups","I saved a version"]},
      "Optional: the gray information line is #777777, which gives a contrast of about 4.48 : 1 on white, just under the 4.5 : 1 that small text needs. Tap it and check the contrast line under **Color**. A darker gray such as #666666 passes. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Top bar: kept at the top, 96 px tall.\nPicture: starts 24 px below the bar (3 lines).\nName “Lantern Noodle Bar”: 24 px below the picture.\nInformation line: 8 px below the name (1 line), so the two read as one group.\nDate, time and people: 24 px below the information line.\nReserve button: kept near the bottom, about 24 px above the bottom edge of the content, with Cancel 8 px below it.\nThe space between the details and the button stays open: it is macro white space that sets the button apart.", label:"Model answer to Your turn 2"},
      "The name and its information line were 5 px apart and looked cramped, but the gap to the picture above was larger. Now each group is tight inside and clearly separated from the next. The big open area above the button is not trapped: it runs the full width of the screen, and it separates the decision (Reserve) from the information."
    ]},
    {h:"Space a recipe card", body:[
      {h:"Your turn 3"},
      "Ruled notebook paper is a ready-made spacing scale: every line is one step. Use it to plan a recipe card.",
      {ex:"Lentil soup\nServes 4 · 40 minutes\nIngredients: 1 cup red lentils · 1 onion · 2 carrots · 2 cloves garlic · 1 teaspoon cumin · 5 cups water or stock\nMethod: 1. Chop the onion, carrots and garlic. 2. Cook them in a little oil for 5 minutes. 3. Add the lentils, cumin and water, and simmer for 25 minutes. 4. Blend half of the soup and stir it back in.", label:"Recipe text"},
      {ol:[
        "Choose your scale in lines: for example, 1 line inside a group, 2 lines between groups, and 3 lines above the title.",
        "Write or sketch the card on ruled paper, using only those gaps. Put each ingredient on its own line.",
        "Leave a margin on the left: about the width of two fingers.",
        "Check: can you see three groups (title, ingredients, method) from arm’s length?"
      ]},
      "One possible plan is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Margin: two finger-widths on the left; the right edge stays ragged.\nTitle “Lentil soup”, large, with 3 empty lines above it at the top of the card.\n“Serves 4 · 40 minutes” on the very next line: 0 empty lines, because it belongs to the title.\n2 empty lines.\n“Ingredients” heading, then the six ingredients, one per line, no empty lines between them.\n2 empty lines.\n“Method” heading, then the four steps, each starting on a new line, 1 empty line only if a step runs over two lines.", label:"One possible plan"},
      "Every gap is 0, 1, 2 or 3 lines, so the card has a calm rhythm. If you used 1 line between groups instead of 2, check that the groups are still clear: one line is a small step. The exact scale matters less than using the same few steps everywhere."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["The same gap everywhere","Small gaps inside groups, bigger gaps between them"],["A heading floating halfway between two paragraphs","Put it closer to the paragraph it introduces"],["Empty pockets in the middle of a page","Move spare space to the edges or around groups"],["Gaps of many slightly different sizes","Choose four or five steps and use only those"],["Filling every gap with clip art or extra text","Let white space frame the main message"],["Making a schedule airy until the rows fall apart","Dense content still needs space between groups, not everywhere"]]}
    ]},
    {h:"Key words", body:[
      {terms:["white-space","macro-white-space","micro-white-space","trapped-white-space","spacing-scale","proximity-principle"]},
      "Read more: [Cognitive Accessibility Design Pattern: Use White Spacing](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o3p10-whitespace/) from W3C."
    ]}
   ],
   try:[
    {id:"d1u7-l2-x1", after:0, type:"sort", q:"Is each one macro or micro white space?", buckets:["Macro","Micro"], items:[
      {t:"The margins around a poster", b:0, why:"Margins are big space that frames the page."},
      {t:"The gap between two sections of an article", b:0, why:"Space between sections sets the page structure."},
      {t:"The space between lines of a paragraph", b:1, why:"Leading is small-scale space."},
      {t:"The space inside a button around its label", b:1, why:"Padding inside a button is small-scale space."},
      {t:"The open area around a large headline", b:0, why:"Space that frames a main element is macro."},
      {t:"The space between letters in a word", b:1, why:"Tracking is the smallest scale of space."}
    ]},
    {id:"d1u7-l2-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="10" y="8" width="150" height="130" stroke-width="2"/><rect class="d-inkf" x="22" y="20" width="80" height="10"/><rect class="d-softf" x="22" y="38" width="120" height="4"/><rect class="d-softf" x="22" y="46" width="120" height="4"/><rect class="d-inkf" x="22" y="74" width="80" height="10"/><rect class="d-softf" x="22" y="92" width="120" height="4"/><rect class="d-softf" x="22" y="100" width="120" height="4"/><rect class="d-panel" x="180" y="8" width="150" height="130" stroke-width="2"/><rect class="d-inkf" x="192" y="20" width="80" height="10"/><rect class="d-softf" x="192" y="48" width="120" height="4"/><rect class="d-softf" x="192" y="56" width="120" height="4"/><rect class="d-inkf" x="192" y="74" width="80" height="10"/><rect class="d-softf" x="192" y="102" width="120" height="4"/><rect class="d-softf" x="192" y="110" width="120" height="4"/><text x="85" y="156" text-anchor="middle" font-weight="bold">A</text><text x="255" y="156" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two pages, each with two headings and two short paragraphs. In A, each heading is close to the paragraph under it, with a bigger gap above the second heading. In B, each heading is far from its paragraph, and the second heading is closer to the paragraph above it than to its own.", q:"In which page is it clearer which paragraph each heading belongs to?", options:[
      {t:"A", ok:true, why:"Each heading is closer to its own paragraph than to the one above."},
      {t:"B", why:"The second heading is closer to the paragraph above it, so it seems to belong there."}
    ]},
    {id:"d1u7-l2-x3", after:1, type:"mcq", q:"Which rule describes good spacing between groups on a page?", options:[
      {t:"The space inside a group is smaller than the space around it", ok:true, why:"That makes each group read as one unit."},
      {t:"Every gap on the page has exactly the same size, so the layout looks regular", why:"Equal gaps hide which things belong together."},
      {t:"The space inside a group is bigger than the space around it", why:"That would split the group and join it to its neighbors."},
      {t:"Gaps don’t matter if the colors are different", why:"Color helps, but spacing is the first signal of grouping."}
    ]},
    {id:"d1u7-l2-x4", after:2, type:"mcq", q:"What is trapped white space?", options:[
      {t:"An empty pocket closed in by content on most sides", ok:true, why:"It looks like a hole and pulls the eye to nothing."},
      {t:"Any white space that is smaller than the margins around the page", why:"Small gaps inside groups are normal and useful."},
      {t:"White space that has been filled with a background color instead of white", why:"White space can be any color; that doesn’t make it trapped."},
      {t:"The space between letters", why:"That is tracking, micro white space."}
    ]},
    {id:"d1u7-l2-x5", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="95" y="8" width="150" height="140" stroke-width="2"/><rect class="d-inkf" x="107" y="18" width="126" height="16"/><rect class="d-softf" x="107" y="44" width="36" height="90"/><rect class="d-softf" x="197" y="44" width="36" height="90"/><rect class="d-gold" x="151" y="44" width="38" height="20" stroke-width="1"/></svg>', alt:"A page with a title bar and two narrow text columns at the far left and far right. Between the columns there is a wide empty area, with only a small gold box at its top.", q:"What is the main problem with this page?", options:[
      {t:"Trapped white space in the middle", ok:true, why:"The empty middle is closed in and looks like a hole. Widen the columns or move the space to the edges."},
      {t:"The margins around the page are much too wide on every side", why:"The margins are small; the problem is in the middle."},
      {t:"The title is too dark for the page", why:"The title is fine; the empty middle is the problem."},
      {t:"There is no white space at all", why:"There is plenty, but in the wrong place."}
    ]},
    {id:"d1u7-l2-x6", after:5, type:"mcq", q:"A designer uses an 8-pixel spacing scale. Which set of gaps fits it?", options:[
      {t:"8, 16, 24 and 32 px", ok:true, why:"Each gap is a multiple of 8."},
      {t:"7, 12, 19 and 30 px", why:"None of these follow the scale."},
      {t:"8, 13, 21 and 34 px", why:"Only 8 is a step of the 8-pixel scale."},
      {t:"Any gap, as long as it looks fine on the designer’s own phone", why:"A scale is a short list of fixed steps."}
    ]},
    {id:"d1u7-l2-x7", after:5, type:"number", q:"Body text has a line height of 12 pt. You use a spacing scale of half a line, one line, two lines and three lines. What is the largest step, in points?", answer:36, tol:0, unit:"pt", why:"Three lines × 12 pt = 36 pt. The full scale is 6, 12, 24 and 36 pt.", wrongs:[{v:24, tol:0, why:"24 pt is two lines. The largest step is three lines: 36 pt."},{v:6, tol:0, why:"6 pt is the smallest step, half a line."}]},
    {id:"d1u7-l2-x8", after:6, type:"mcq", q:"A bus schedule has many rows and columns of times. Which advice fits it best?", options:[
      {t:"Keep it dense, with clear space between groups of rows", ok:true, why:"Dense content is expected here, but groups still need separating."},
      {t:"Spread it over several pages so that every page feels open and calm", why:"Readers need to compare times at a glance."},
      {t:"Remove all gaps so that it fits on a smaller sign", why:"Without gaps, readers lose their row."},
      {t:"Add pictures to fill the empty areas", why:"Decoration doesn’t help people find a time."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Respace a real document", how:["Choose a form, notice or slide you made.","Write down a spacing scale of four steps, then change the gaps to follow it. Keep headings close to their own text."]},
     {t:"Spot trapped space", how:["Look at three posters, menus or web pages this week.","Find one with an empty pocket in the middle, and sketch how you would release it."]},
     {t:"Reflect", how:["Which do you like better in daily life: dense or open designs? Does it depend on the job?","Where did grouping by space help you find something quickly?"]}
   ], proof:"A redrawn sketch without trapped space, a saved booking screen on an 8-pixel scale and a recipe card plan."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Its parts on proximity and white space go with this lesson."}],
   sources:[
     {t:"W3C: Cognitive Accessibility Design Pattern: Use White Spacing", url:"https://www.w3.org/WAI/WCAG2/supplemental/patterns/o3p10-whitespace/"}
   ]
  },
  /* ===================== LESSON 3 · Columns and gutters ===================== */
  {id:"d1u7-l3", title:"Columns and gutters", minutes:65,
   hook:{q:"Many websites and magazines use a grid of 12 columns, even though no page shows 12 columns of text. Why 12?", options:["12 can be split evenly into 1, 2, 3, 4 or 6 columns","12 columns make the text easier to read","It is a rule from Swiss design that can’t be changed"], answer:0,
     reveal:"**12 divides evenly in many ways.** The columns of a grid are not columns of text. They are building units. A block of text or a picture spans several of them. So a 12-column grid can hold two halves, three thirds, four quarters, or a wide part and a narrow part. This lesson is about choosing columns and gutters for real content."},
   goals:[
     "Choose a number of columns from the content and the measure",
     "Calculate column widths and the width of a block that spans several columns",
     "Set gutters wide enough to separate columns",
     "Make different layouts from one column grid"
   ],
   learn:[
    {h:"One column or many", body:[
      {lead:"In Unit 2 you met the parts of a [[design-grid|grid]] and calculated one column. This lesson is about choosing the columns for real content."},
      "A **[[manuscript-grid|manuscript grid]]** has a single column of text inside the margins. It suits continuous reading: a novel, a letter, a report, a long article on a phone. A **[[column-grid|column grid]]** divides the space inside the margins into several columns. It suits pages with many kinds of content: magazines, newspapers, brochures, websites.",
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="10" y="8" width="96" height="136" stroke-width="2"/><rect class="d-softf" x="22" y="22" width="72" height="108"/><rect class="d-panel" x="122" y="8" width="96" height="136" stroke-width="2"/><rect class="d-softf" x="132" y="22" width="35" height="108"/><rect class="d-softf" x="173" y="22" width="35" height="108"/><rect class="d-panel" x="234" y="8" width="96" height="136" stroke-width="2"/><rect class="d-softf" x="242" y="22" width="24" height="108"/><rect class="d-softf" x="270" y="22" width="24" height="108"/><rect class="d-softf" x="298" y="22" width="24" height="108"/><text class="s" x="58" y="164" text-anchor="middle">Manuscript</text><text class="s" x="170" y="164" text-anchor="middle">Two columns</text><text class="s" x="282" y="164" text-anchor="middle">Three columns</text></svg>', alt:"Three pages of the same size. The first has one wide column of text inside the margins. The second has two columns. The third has three narrow columns.", cap:"A manuscript grid and two column grids."},
      "Two words that are easy to mix up: **grid columns** are the invisible building units, and **text columns** are the blocks of text you see. A block may [[column-span|span]] several grid columns."
    ]},
    {h:"How many text columns?", body:[
      "Start from the [[measure|measure]] you learned in Unit 6: body text is comfortable at about 45–75 characters per line. In many typefaces the average character, with spaces, is about half the font size wide. So you can estimate how many text columns fit a page.",
      {ex:"A4 page, 595 pt wide. Margins 48 pt. Body text 10.5 pt.\nSpace inside the margins: 595 − 2 × 48 = 499 pt.\nAverage character: about 10.5 ÷ 2 ≈ 5.25 pt.\n\nOne column, 499 pt: 499 ÷ 5.25 ≈ 95 characters. Too long.\nTwo columns, about 242 pt each: ≈ 46 characters. Comfortable.\nThree columns, about 157 pt each: ≈ 30 characters. Too short for body text.", label:"Worked example"},
      "So for body text at this size, two text columns fit an A4 page. Three narrow columns would suit smaller text, such as 8 pt notes or a list of events. On a phone held upright there is room for only one column. Lesson 9 comes back to that.",
      {key:"Let the measure decide the text columns. Then choose a grid that can hold them."}
    ]},
    {h:"Grids you can combine", body:[
      "If a page will only ever have two equal columns, a 2-column grid is enough. Most pages need more variety: a wide picture, a narrow caption, a side box. So designers choose a grid with more, smaller columns and let blocks span them.",
      {fig:'<svg viewBox="0 0 340 206"><g class="d-rose"><rect x="10" y="8" width="96" height="150" stroke-width="1.5"/><rect x="122" y="8" width="96" height="150" stroke-width="1.5"/><rect x="234" y="8" width="96" height="150" stroke-width="1.5"/></g><rect class="d-softf" x="16" y="14" width="40" height="138"/><rect class="d-softf" x="60" y="14" width="40" height="138"/><rect class="d-softf" x="128" y="14" width="56" height="138"/><rect class="d-gold" x="188" y="14" width="24" height="60" stroke-width="1"/><rect class="d-soft" x="240" y="14" width="84" height="50" stroke-width="1.5"/><rect class="d-softf" x="240" y="70" width="26" height="82"/><rect class="d-softf" x="269" y="70" width="26" height="82"/><rect class="d-softf" x="298" y="70" width="26" height="82"/><text class="s" x="58" y="176" text-anchor="middle">3 + 3</text><text class="s" x="170" y="176" text-anchor="middle">4 + 2</text><text class="s" x="282" y="176" text-anchor="middle">6, then 2 + 2 + 2</text><text class="s" x="170" y="198" text-anchor="middle">Three layouts on the same 6-column grid</text></svg>', alt:"Three pages, each on the same six-column grid. The first has two text columns of three grid columns each. The second has a wide text column of four grid columns and a narrow side box of two. The third has a picture across all six grid columns at the top and three text columns of two grid columns each below.", cap:"A 6-column grid can hold halves, thirds, or a wide part and a narrow part."},
      {list:[
        "A **6-column grid** splits into 1, 2, 3 or 6 equal parts, and into 4 + 2 or 5 + 1. It is a good default for print.",
        "A **12-column grid** splits into 1, 2, 3, 4, 6 or 12 equal parts. Many websites use it on wide screens.",
        "An **odd grid**, such as 5 columns, makes uneven layouts easy: 3 + 2, or 4 + 1 for a side column of notes."
      ]},
      "Because every block starts and ends on column lines, the page keeps a strong [[design-alignment|alignment]], even when the layout is uneven. To find the width of a block that spans several columns, add the columns and the gutters between them. A block over 4 columns covers 4 columns and 3 gutters."
    ]},
    {h:"Calculate a span", body:[
      {ex:"US Letter page, 612 pt wide. Margins 54 pt. 6 columns. Gutters 12 pt.\nInside the margins: 612 − 2 × 54 = 504\nGutters: 5 × 12 = 60\nOne column: (504 − 60) ÷ 6 = 74 pt\nA block over 4 columns: 4 × 74 + 3 × 12 = 332 pt\nWhere column 5 starts: 54 + 4 × (74 + 12) = 398 pt", label:"Worked example"},
      "The last line is useful in the Design Lab: the **X** box of a block is its left edge. If you type the start of a column into **X** and the span into **Width**, the block is placed exactly on the grid.",
      {h:"Your turn 1"},
      "The Design Lab’s article page is an A4 page, 595 pt wide, with margins of 48, 6 columns and gutters of 14. In your notes, calculate:",
      {ol:[
        "The width of one column.",
        "The width of a block that spans 3 columns, and one that spans 4.",
        "Where each of the 6 columns starts (its X value).",
        "About how many characters of 10.5 pt text fit on a line 3 columns wide, and on a line 4 columns wide."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Inside the margins: 595 − 96 = 499. Gutters: 5 × 14 = 70. One column: (499 − 70) ÷ 6 = 71.5 pt.\n2. 3 columns: 3 × 71.5 + 2 × 14 = 242.5 pt. 4 columns: 4 × 71.5 + 3 × 14 = 328 pt.\n3. Each column starts 71.5 + 14 = 85.5 pt after the one before: 48, 133.5, 219, 304.5, 390, 475.5.\n4. 242.5 ÷ 5.25 ≈ 46 characters. 328 ÷ 5.25 ≈ 62 characters.", label:"Answers to Your turn 1"},
      "If you got 83.2 for one column, you forgot the gutters. If you got 69.2, you counted 6 gutters instead of 5. Both 46 and 62 characters are inside the comfortable range, so this grid can hold two text columns of 3, or one of 4 with a side column of 2."
    ]},
    {h:"Gutters", body:[
      "The [[gutter|gutter]] must be wide enough that the eye doesn’t jump from one column to the next when it reaches the end of a line. It must also be narrow enough that the columns still belong to one page.",
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-softf" x="10" y="10" width="46" height="4"/><rect class="d-softf" x="10" y="18" width="46" height="4"/><rect class="d-softf" x="10" y="26" width="46" height="4"/><rect class="d-softf" x="10" y="34" width="46" height="4"/><rect class="d-softf" x="10" y="42" width="46" height="4"/><rect class="d-softf" x="59" y="10" width="46" height="4"/><rect class="d-softf" x="59" y="18" width="46" height="4"/><rect class="d-softf" x="59" y="26" width="46" height="4"/><rect class="d-softf" x="59" y="34" width="46" height="4"/><rect class="d-softf" x="59" y="42" width="46" height="4"/><rect class="d-softf" x="122" y="10" width="40" height="4"/><rect class="d-softf" x="122" y="18" width="40" height="4"/><rect class="d-softf" x="122" y="26" width="40" height="4"/><rect class="d-softf" x="122" y="34" width="40" height="4"/><rect class="d-softf" x="122" y="42" width="40" height="4"/><rect class="d-softf" x="174" y="10" width="40" height="4"/><rect class="d-softf" x="174" y="18" width="40" height="4"/><rect class="d-softf" x="174" y="26" width="40" height="4"/><rect class="d-softf" x="174" y="34" width="40" height="4"/><rect class="d-softf" x="174" y="42" width="40" height="4"/><rect class="d-softf" x="232" y="10" width="30" height="4"/><rect class="d-softf" x="232" y="18" width="30" height="4"/><rect class="d-softf" x="232" y="26" width="30" height="4"/><rect class="d-softf" x="232" y="34" width="30" height="4"/><rect class="d-softf" x="232" y="42" width="30" height="4"/><rect class="d-softf" x="300" y="10" width="30" height="4"/><rect class="d-softf" x="300" y="18" width="30" height="4"/><rect class="d-softf" x="300" y="26" width="30" height="4"/><rect class="d-softf" x="300" y="34" width="30" height="4"/><rect class="d-softf" x="300" y="42" width="30" height="4"/><text x="57" y="80" text-anchor="middle" font-weight="bold">Too narrow</text><text class="s" x="57" y="98" text-anchor="middle">lines seem to</text><text class="s" x="57" y="113" text-anchor="middle">run on</text><text x="168" y="80" text-anchor="middle" font-weight="bold">About right</text><text class="s" x="168" y="98" text-anchor="middle">about one line</text><text class="s" x="168" y="113" text-anchor="middle">of leading</text><text x="281" y="80" text-anchor="middle" font-weight="bold">Too wide</text><text class="s" x="281" y="98" text-anchor="middle">columns drift</text><text class="s" x="281" y="113" text-anchor="middle">apart</text></svg>', alt:"Three pairs of text columns. In the first pair the gap is tiny, so the lines seem to run on from one column into the next. In the middle pair the gap is moderate. In the last pair the gap is very wide, and the two columns look unrelated.", cap:"Three gutters between the same two columns."},
      "A common starting point is a gutter about as wide as one line of body text is tall: with text set at 10/14, a gutter of about 14 pt. Big type and wide columns need wider gutters. Newspapers with very narrow gutters often add a thin line, a **column rule**, between the columns.",
      "The gutter between columns and the gap between rows (Lesson 4) are often the same, so the grid feels even. In the Design Lab, the **Gutter** slider sets both."
    ]},
    {h:"Two layouts, one grid", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l3-s1", start:"article-page", textLabel:"Your brief", t:"Your turn 2: two layouts, one grid",
       prompt:"The lab opens an article page on a 6-column grid. Check which columns each block spans and save it as version A. Then make version B: the picture across 4 columns with its caption beside it in the other 2. Save it and compare the two.",
       text:"**Two layouts, one grid.**\n\nThe article page is A4, with margins of 48, **6 columns** and gutters of 14. Use your answers from Your turn 1.\n\n**Version A**\n1. Make sure **Grid** is on. Tap the left body column and read its **X** and **Width**. How many grid columns does it span? Do the same for the right body column.\n2. Save a version and type **A** in its name box.\n\n**Version B**\n3. Tap the picture. Set **Width** to **328** (4 columns). Keep **X** at 48.\n4. Tap the caption under the picture. Set **X** to **390**, **Width** to **157** (columns 5 and 6) and **Y** to **196**, so its top lines up with the top of the picture. Type the Y value: if you drag, Snap pulls the caption to the nearest grid line, a little lower.\n5. Tap the headline and set its **Width** to **413.5** (5 columns).\n6. Move the body columns up if a gap opened, so they start a normal gap below the picture.\n7. Save a version named **B**. Under the saved versions, tap **Compare with…** and choose **A**.",
       rubric:["I found that each body column spans 3 grid columns","Version A and version B are saved with their names","In B, the picture spans 4 columns and the caption spans the other 2","Every block in B starts on a column line","The caption’s top lines up with the picture’s top"]},
      "Snap can pull a block’s right edge or center to a line instead of its left edge, so typing **X** and **Width** is the most exact way. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Version A: each body column has Width 242 and starts at X 48 or 305. That is 3 grid columns each (242.5 rounded).\nVersion B:\nHeadline: X 48, Width 413.5 (5 columns).\nPicture: X 48, Width 328 (columns 1–4), height unchanged.\nCaption: X 390, Width 157 (columns 5–6), top level with the picture’s top.\nBody: two columns of 3, as before, a normal gap under the picture.", label:"Model answer to Your turn 2"},
      "In version B the caption is easier to find, because it is next to the picture, and the narrow side column gives the page an uneven, lively shape. Version A is calmer. Both are on the same grid, so both look ordered. The space under the caption is not trapped: it is open to the right margin and frames the caption."
    ]},
    {h:"Thumbnails on a grid", body:[
      {h:"Your turn 3"},
      "Designers try many layouts quickly as small sketches before they open a computer. In Unit 1 these were [[thumbnail-sketch|thumbnail sketches]]. Now draw them on a grid.",
      {ol:[
        "On paper, draw three rectangles about the size of a playing card, in the proportions of a portrait page. Divide each into 6 columns with light pencil lines. Squared paper makes this easy.",
        "In each rectangle, sketch a different layout for the same content: a headline, a picture, two paragraphs, a caption and a short quote.",
        "Every block must start and end on a column line. Use boxes for pictures and lines for text.",
        "Under each sketch, write the spans, such as “picture 4, caption 2, body 3 + 3”. Star the one you like best."
      ]},
      "Three sample sketches are described at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {table:[["Sketch","Spans","Feeling"],["1 Classic","Headline 6; picture 6; body 3 + 3; caption and quote inside the body columns","Calm, orderly"],["2 Side column","Headline 4; picture 4 with caption 2 beside it; body 4; quote 2 in the side column","Lively, easy to scan"],["3 Picture first","Picture 6 across the top half; headline 5; body 2 + 2; quote 2 in the third column","Strong, magazine-like"]]},
      "If your three sketches all looked alike, try changing one big thing each time: where the picture goes, or how wide the main text is. The grid stays the same; the layouts change."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing the number of columns before looking at the text size","Let the measure decide the text columns"],["Thinking grid columns are text columns","Blocks span several grid columns"],["Forgetting the gutters in a span","4 columns span 3 gutters"],["Gutters so narrow that lines seem to run on","Start with about one line of leading"],["Blocks that start “almost” on a column","Type the exact X and Width"],["Three narrow columns of body text on A4","Two columns, or smaller text for short items"]]}
    ]},
    {h:"Key words", body:[
      {terms:["manuscript-grid","column-grid","column-span","design-grid","gutter","measure"]}
    ]}
   ],
   try:[
    {id:"d1u7-l3-x1", after:0, type:"mcq", q:"Which job suits a manuscript grid best?", options:[
      {t:"A novel", ok:true, why:"Continuous reading needs one comfortable column."},
      {t:"A magazine page with photos, captions, a quote and a side box", why:"Mixed content needs a column grid."},
      {t:"A newspaper front page with eight stories", why:"Many stories need many columns."},
      {t:"A website home page on a wide computer screen", why:"Wide screens usually need several columns."}
    ]},
    {id:"d1u7-l3-x2", after:1, type:"mcq", q:"Body text is 10 pt on an A4 page, with 499 pt inside the margins. Using the half-the-size rule, how many text columns give a comfortable measure?", options:[
      {t:"Two", ok:true, why:"Each column is about 245 pt, and 245 ÷ 5 pt per character gives about 49 characters."},
      {t:"One", why:"499 ÷ 5 gives about 100 characters, which is too long."},
      {t:"Three", why:"Each column is about 160 pt, and 160 ÷ 5 gives about 32 characters, which is short for body text."},
      {t:"Five", why:"Each column is only about 90 pt, which is far too short."}
    ]},
    {id:"d1u7-l3-x3", after:2, type:"mcq", q:"Why do many websites use a 12-column grid?", options:[
      {t:"12 splits evenly into halves, thirds, quarters and sixths", ok:true, why:"That allows many different layouts on one grid."},
      {t:"Each column holds one line of text that is exactly 12 words long", why:"Grid columns are building units, not text lines."},
      {t:"Browsers can only show 12 columns", why:"Browsers can show any number of columns."},
      {t:"12 columns make text easier to read", why:"Readability depends on the measure, not the number of grid columns."}
    ]},
    {id:"d1u7-l3-x4", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="100" y="8" width="140" height="120" stroke-width="2"/><g class="d-rose"><rect x="110" y="8" width="16" height="120" stroke-width="1"/><rect x="130" y="8" width="16" height="120" stroke-width="1"/><rect x="150" y="8" width="16" height="120" stroke-width="1"/><rect x="170" y="8" width="16" height="120" stroke-width="1"/><rect x="190" y="8" width="16" height="120" stroke-width="1"/><rect x="210" y="8" width="16" height="120" stroke-width="1"/></g><rect class="d-soft" x="110" y="18" width="76" height="40" stroke-width="1.5"/><rect class="d-softf" x="190" y="18" width="36" height="14"/></svg>', alt:"A page with a 6-column grid. A picture spans the first four columns. A small text block is next to it, spanning the last two columns.", q:"How many grid columns does the picture span?", options:[
      {t:"4", ok:true, why:"It runs from the left edge of column 1 to the right edge of column 4."},
      {t:"2", why:"The small text block spans 2; the picture is wider."},
      {t:"6", why:"6 is the whole grid."},
      {t:"3", why:"Count the columns under the picture again: there are four."}
    ]},
    {id:"d1u7-l3-x5", after:3, type:"number", q:"A page has columns 60 pt wide and gutters 12 pt wide. How wide is a block that spans 3 columns?", answer:204, tol:0.5, unit:"pt", why:"3 columns and the 2 gutters between them: 3 × 60 + 2 × 12 = 180 + 24 = 204 pt.", wrongs:[{v:180, tol:0.5, why:"You left out the gutters. A 3-column span includes 2 gutters."},{v:216, tol:0.5, why:"You counted 3 gutters. Between 3 columns there are only 2."}]},
    {id:"d1u7-l3-x6", after:5, type:"mcq", q:"Body text is set at 10/14. Which gutter is a sensible starting point?", options:[
      {t:"About 14 pt", ok:true, why:"That is about one line of leading, which is a common starting point."},
      {t:"About 2 pt", why:"That is so narrow that the lines seem to run into the next column."},
      {t:"About 70 pt", why:"That is so wide that the columns drift apart and stop looking like one page."},
      {t:"0 pt, with a thin rule line between the columns", why:"A rule helps with narrow gutters, but no gutter at all crowds the text."}
    ]},
    {id:"d1u7-l3-x7", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-softf" x="70" y="12" width="96" height="5"/><rect class="d-softf" x="70" y="22" width="96" height="5"/><rect class="d-softf" x="70" y="32" width="96" height="5"/><rect class="d-softf" x="70" y="42" width="96" height="5"/><rect class="d-softf" x="70" y="52" width="96" height="5"/><rect class="d-softf" x="170" y="12" width="96" height="5"/><rect class="d-softf" x="170" y="22" width="96" height="5"/><rect class="d-softf" x="170" y="32" width="96" height="5"/><rect class="d-softf" x="170" y="42" width="96" height="5"/><rect class="d-softf" x="170" y="52" width="96" height="5"/><text class="s" x="170" y="90" text-anchor="middle">two columns of body text</text></svg>', alt:"Two columns of text lines with a very small gap between them, so each line seems to continue straight into the line beside it.", q:"What is wrong with these two columns?", options:[
      {t:"The gutter is too narrow", ok:true, why:"The eye can jump into the next column at the end of a line."},
      {t:"The columns are too short", why:"Their height is not the problem here."},
      {t:"There are too many columns on the page", why:"Two columns is a normal number."},
      {t:"The text is not justified", why:"Justification doesn’t fix a missing gap."}
    ]},
    {id:"d1u7-l3-x8", after:8, type:"sort", q:"On a 6-column grid, which of these block widths fit the grid exactly?", buckets:["On the grid","Off the grid"], items:[
      {t:"A picture over 4 columns, including the 3 gutters", b:0, why:"A span always includes the gutters between its columns."},
      {t:"A caption 2 columns wide", b:0, why:"It spans 2 columns and 1 gutter."},
      {t:"A text block as wide as 2½ columns", b:1, why:"Half columns don’t line up with anything."},
      {t:"A headline over all 6 columns", b:0, why:"It spans the full width inside the margins."},
      {t:"A box that starts in the middle of a gutter", b:1, why:"Blocks start at the left edge of a column."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Two columns for a long handout", how:["Take a one-page handout or report with long lines.","Change it to two columns, or keep one column and widen the margins. Check the characters per line."]},
     {t:"Grid hunting", how:["Look at a newspaper or a magazine page. Count the text columns and guess the grid columns.","Find one block that spans more columns than the others."]},
     {t:"Reflect", how:["Did the difference between grid columns and text columns make sense to you?","Which of your three thumbnails would you build first, and why?"]}
   ], proof:"Your grid calculations, saved versions A and B of the article page, and three thumbnails on a 6-column grid."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Read the parts on the single-column and multi-column grids."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.4 Organizational Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/"}
   ]
  },
  /* ===================== LESSON 4 · Modular and baseline grids ===================== */
  {id:"d1u7-l4", title:"Modular and baseline grids", minutes:70,
   hook:{q:"In the early 1960s, a designer made a grid for a business magazine from 58 small units. What could that odd number do that a simple 6-column grid couldn’t?", options:["Split the same page into 2, 3, 4, 5 or 6 columns","Fit exactly 58 photos on every page","Make every article exactly 58 lines long"], answer:0,
     reveal:"**Split the page in many ways.** The Swiss designer Karl Gerstner built the grid for the German magazine *Capital* from 58 units with gutters of 2 units. The arithmetic works out so that the same page can hold 2, 3, 4, 5 or 6 equal columns. In this lesson you add rows to columns to make modules, and you line up text across columns with a baseline grid."},
   goals:[
     "Build a modular grid from columns and rows, and calculate a module",
     "Place pictures and text on modules",
     "Explain a baseline grid and set text to follow it",
     "Line up the lines of two text columns in the Design Lab"
   ],
   learn:[
    {h:"Rows and modules", body:[
      {lead:"A column grid organizes a page from left to right. Add rows, and it organizes the page from top to bottom too."},
      "When a grid has both columns and rows, the cells where they cross are called **[[grid-module|modules]]**. Josef Müller-Brockmann called them “fields” in *Grid Systems in Graphic Design* (1981). A **[[modular-grid|modular grid]]** lets you place every block on modules: a picture over 4 modules, a short text in 1, a heading across a whole row.",
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="80" y="8" width="180" height="180" stroke-width="2"/><g class="d-rose"><rect x="90" y="18" width="50" height="50" stroke-width="1"/><rect x="145" y="18" width="50" height="50" stroke-width="1"/><rect x="200" y="18" width="50" height="50" stroke-width="1"/><rect x="90" y="73" width="50" height="50" stroke-width="1"/><rect x="145" y="73" width="50" height="50" stroke-width="1"/><rect x="200" y="73" width="50" height="50" stroke-width="1"/><rect x="90" y="128" width="50" height="50" stroke-width="1"/><rect x="145" y="128" width="50" height="50" stroke-width="1"/><rect x="200" y="128" width="50" height="50" stroke-width="1"/></g><rect class="d-soft" x="90" y="18" width="105" height="105" stroke-width="2"/><text class="s" x="142" y="74" text-anchor="middle">picture</text><rect class="d-inkf" x="200" y="18" width="50" height="14"/><rect class="d-softf" x="200" y="73" width="50" height="4"/><rect class="d-softf" x="200" y="81" width="50" height="4"/><rect class="d-softf" x="200" y="89" width="40" height="4"/><rect class="d-gold" x="90" y="128" width="50" height="50" stroke-width="1.5"/><rect class="d-gold" x="145" y="128" width="50" height="50" stroke-width="1.5"/><rect class="d-gold" x="200" y="128" width="50" height="50" stroke-width="1.5"/><text class="s" x="170" y="206" text-anchor="middle">3 columns × 3 rows = 9 modules</text></svg>', alt:"A square page with a grid of 3 columns and 3 rows, making 9 modules. A picture covers 4 modules at the top left. A heading and text fill the module at the top right and the one below it. Three gold boxes fill the three modules of the bottom row.", cap:"A modular grid: every block covers whole modules."},
      "Modular grids suit pages made of many similar pieces. Examples are a catalog, an events program, a set of social posts, a schedule and a poster with several short facts. They also make it easy to keep pictures the same shape across many pages."
    ]},
    {h:"Calculate a module", body:[
      "A module is one column wide and one row tall. Rows are calculated like columns, from the height of the page. In the Design Lab, the gap between rows is the same as the gutter.",
      {ex:"Blank poster: A4, 595 × 842 pt. Margins 36. 6 columns, 8 rows. Gutter 12.\nColumn: (595 − 72 − 5 × 12) ÷ 6 = 463 ÷ 6 ≈ 77.2 pt\nRow: (842 − 72 − 7 × 12) ÷ 8 = 686 ÷ 8 = 85.75 pt\nA picture over 3 columns and 2 rows:\nwidth 3 × 77.2 + 2 × 12 ≈ 255.5 pt\nheight 2 × 85.75 + 1 × 12 = 183.5 pt", label:"Worked example"},
      {h:"Your turn 1"},
      "The lab’s square post is 1080 × 1080 px, with margins of 72, **6 columns and 6 rows**, and gutters of 24. In your notes, calculate:",
      {ol:[
        "The width of one column and the height of one row.",
        "The size of a picture that covers 6 columns and 3 rows.",
        "Where each row starts (its Y value).",
        "The size of a box that covers 2 columns and 1 row."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Column: (1080 − 144 − 5 × 24) ÷ 6 = 816 ÷ 6 = 136 px. The page is square and has the same number of rows, so each row is also 136 px.\n2. Width: 6 × 136 + 5 × 24 = 936 px. Height: 3 × 136 + 2 × 24 = 456 px.\n3. Each row starts 136 + 24 = 160 px after the one before: 72, 232, 392, 552, 712, 872.\n4. 2 × 136 + 24 = 296 px wide and 136 px tall.", label:"Answers to Your turn 1"},
      "Check: the last row ends at 872 + 136 = 1008, and 1080 − 1008 = 72, the bottom margin. When your numbers add up to the page, the grid is right."
    ]},
    {h:"Other grids, other places", body:[
      "Not every grid is made of equal parts. A **[[hierarchical-grid|hierarchical grid]]** is drawn for one kind of page and its content. A website may have a fixed header, a wide main area and a narrow side area. A newspaper may have a fixed band for its name and the date. The zones have different sizes, but every page of that kind uses them the same way.",
      "Grids are also much older than Swiss design, and they come from many writing cultures. Japanese manuscript paper, *genkō yōshi*, gives every character its own square, so a page of text is a grid by nature. Scribes in many traditions, in Europe, the Islamic world and beyond, ruled guide lines and text frames before writing. Gerstner and Müller-Brockmann made grids a method that designers could learn and share, as Unit 2 showed in {{swiss-style-grid|Swiss Style and the layout grid}}. They didn’t invent order on the page.",
      {tip:"You don’t need the most complex grid. Choose the simplest grid that can hold your content: a manuscript grid for a letter, 2 or 3 columns for a newsletter, a modular grid for many small pieces."}
    ]},
    {h:"Build a post on modules", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l4-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 2: a post on modules",
       prompt:"The lab opens the Repair Café square post. Rebuild it on its 6 × 6 modular grid: the picture over 6 columns and 3 rows, the title and tagline in rows 4 and 5, and three facts with symbols in the three 2-column modules of row 6. Save.",
       text:"**A post on modules.**\n\nThe post is 1080 × 1080 px with 6 columns, 6 rows, margins of 72 and gutters of 24. Use your answers from Your turn 1. Make sure **Grid** and **Snap** are on.\n\n1. **Picture:** X 72, Y 72, Width 936, Height 456 (6 columns, rows 1–3).\n2. **Title** “Repair Café”: X 72, Y 552 (row 4).\n3. **Tagline:** X 72, Y 712 (row 5). Make it narrower if it runs past the margin.\n4. **Facts in row 6.** Tap the orange date line. Change its words to “Sunday, June 7” and give it Width 296, X 72 and Y 920. Then use **⧉ Duplicate**: the copy is already selected, so change its words to “1 to 4 p.m.” and its X to 392 straight away. Duplicate that copy and change the new one to “Library hall” at X 712. (If you duplicate twice first, the copies pile up on top of each other and are hard to tap.)\n5. Add a **＋ Symbol** for each fact (Calendar, Clock and Map pin), about 40 px, at Y 872, lined up with the left edge of its fact.\n6. Turn the grid off and look. Then save.",
       rubric:["The picture covers exactly 6 columns and 3 rows","The title and the tagline start at the left margin, in rows 4 and 5","The three facts each fill one 2-column module in row 6","Each symbol lines up with the left edge of its fact","Nothing goes past the margins","I saved a version"]},
      "On a phone, typing X, Y and Width is faster than dragging. If the tagline wraps onto three lines, make its size a little smaller. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Picture: 72, 72, 936 × 456: the top half of the post.\nTitle: “Repair Café”, 110 px, dark green, in row 4.\nTagline: “Bring something broken. Leave with it fixed.”, 46 px, two lines, in row 5.\nRow 6: calendar symbol and “Sunday, June 7” at X 72; clock and “1 to 4 p.m.” at X 392; map pin and “Library hall” at X 712. Symbols 40 px, orange; facts 34 px, orange, weight 600.\nThe bottom margin stays empty.", label:"Model answer to Your turn 2"},
      "The three facts are easier to scan than one long line with dots between them, because each has its own module and symbol. The picture and the text now share edges, so the post looks built rather than placed. The grid gave you all the positions; you only chose which modules to fill."
    ]},
    {h:"The baseline grid", body:[
      "Columns and modules line up the edges of blocks. A **[[baseline-grid|baseline grid]]** lines up the lines of text themselves. It is a set of horizontal lines, evenly spaced, usually at the [[leading|leading]] of the body text. Every line of body text is placed on one of them.", "In the Design Lab, each line of text fills the band between two blue lines, so the letters are just above a line rather than exactly on it. That is fine: what matters is that the lines of two columns match each other.",
      {fig:'<svg viewBox="0 0 340 168"><g class="d-lup"><path d="M10 26 H160 M10 40 H160 M10 54 H160 M10 68 H160 M10 82 H160 M10 96 H160 M10 110 H160 M10 124 H160 M180 26 H330 M180 40 H330 M180 54 H330 M180 68 H330 M180 82 H330 M180 96 H330 M180 110 H330 M180 124 H330" stroke-width="0.8"/></g><rect class="d-softf" x="12" y="22" width="66" height="4"/><rect class="d-softf" x="12" y="36" width="66" height="4"/><rect class="d-softf" x="12" y="50" width="66" height="4"/><rect class="d-softf" x="12" y="78" width="66" height="4"/><rect class="d-softf" x="12" y="92" width="66" height="4"/><rect class="d-softf" x="88" y="28" width="66" height="4"/><rect class="d-softf" x="88" y="44" width="66" height="4"/><rect class="d-softf" x="88" y="60" width="66" height="4"/><rect class="d-softf" x="88" y="76" width="66" height="4"/><rect class="d-softf" x="88" y="92" width="66" height="4"/><rect class="d-softf" x="182" y="22" width="66" height="4"/><rect class="d-softf" x="182" y="36" width="66" height="4"/><rect class="d-softf" x="182" y="50" width="66" height="4"/><rect class="d-softf" x="182" y="78" width="66" height="4"/><rect class="d-softf" x="182" y="92" width="66" height="4"/><rect class="d-softf" x="258" y="22" width="66" height="4"/><rect class="d-softf" x="258" y="36" width="66" height="4"/><rect class="d-softf" x="258" y="50" width="66" height="4"/><rect class="d-softf" x="258" y="64" width="66" height="4"/><rect class="d-softf" x="258" y="78" width="66" height="4"/><text x="85" y="150" text-anchor="middle" font-weight="bold">Off the grid</text><text x="255" y="150" text-anchor="middle" font-weight="bold">On the grid</text></svg>', alt:"Two pairs of text columns drawn over evenly spaced blue lines. On the left, the second column has a different line spacing, so its lines fall between the lines of the first column. On the right, both columns are on the same blue lines, and the gap between paragraphs is exactly one line.", cap:"With a baseline grid, the lines of neighboring columns are at the same height."},
      "Why bother? When lines in neighboring columns are at the same height, the page looks calm and solid. When they don’t, the eye notices a small jitter, even if it can’t say why. In print, lines on both sides of a thin sheet line up, so less text shows through from the back.",
      "Rules for working with a baseline grid:",
      {list:[
        "Set the grid to the leading of the body: with text at 10/14, the lines are 14 pt apart.",
        "Make gaps between paragraphs a whole line, or use an indent instead.",
        "Give headings and captions a line height that fits the rhythm, such as two grid lines for a heading. If that isn’t practical, make sure the body text after them returns to the grid.",
        "In apps such as Scribus, InDesign or Affinity Publisher, you can turn on a baseline grid and tell text to snap to it. In the Design Lab you do it by hand."
      ]}
    ]},
    {h:"Baselines in the Design Lab", body:[
      "The Design Lab’s **Baseline** slider, under **Page and grid**, sets the distance between the blue lines, and the **Baseline** button above the page shows them. With **Baseline** and **Snap** on, the top of a block you drag snaps to a blue line.",
      "For the lines of text to follow the grid, the text’s own line spacing must match it. In the lab, one line of text takes **Size × Line height**.",
      {ex:"The article page has a baseline grid of 14 pt.\nBody text at Size 10.5 and Line height 1.45: 10.5 × 1.45 ≈ 15.2 pt. The lines drift off the grid.\nBody text at Size 10 and Line height 1.4: 10 × 1.4 = 14 pt. Every line falls on the grid.\nAn empty line between paragraphs is also 14 pt, so the next paragraph stays on the grid.", label:"Worked example"},
      "Give two columns the same size and line height, and start their tops on the same blue line. Then every line in both columns is at the same height."
    ]},
    {h:"Line up two columns", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"layout", task:"d1u7-l4-s2", start:"article-page", textLabel:"Your brief", t:"Your turn 3: line up two columns",
       prompt:"The lab opens the article page, whose body lines don’t fit its 14-point baseline grid. Change the body text so each line takes 14 pt, snap both columns to the same blue line, and check that the lines match across the columns. Save.",
       text:"**Line up two columns.**\n\nThe article page has a baseline grid of **14 pt**, but its body text is 10.5 pt with a line height of 1.45: about 15.2 pt per line.\n\n1. Turn on **Baseline** and **Snap** above the page. Zoom in with **+** on the body text.\n2. Tap the left body column. Set **Size** to **10** and **Line height** to **1.4**. That is 10 × 1.4 = 14 pt per line.\n3. Do the same for the right body column.\n4. Tap each column and type **454** into its **Y** box. 454 is on a blue line, so both tops now start on the same line. (Dragging also works, but Snap may catch the middle or the bottom of a block instead of its top.)\n5. Look along a line of the left column to the right column. Are the lines at the same height all the way down, after the gap between paragraphs too?\n6. Save a version.",
       rubric:["Both body columns are Size 10 with Line height 1.4","The tops of both columns are on the same blue line","The lines in the two columns are at the same height all the way down","The gaps between paragraphs keep the columns lined up","I saved a version"]},
      "If one column’s lines are half a line off, check that both **Y** boxes say 454. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Body columns: Size 10, Line height 1.4 (14 pt per line), both starting on the same blue line, about 2 lines below the caption.\nLeft column: 2 paragraphs with one empty line between them, so its second paragraph starts on a grid line.\nRight column: the same.\nAll lines across the two columns are at the same height.\nHeadline, standfirst and caption: left as they were.", label:"Model answer to Your turn 3"},
      "With the Baseline lines turned off, look at the page from arm’s length. The two columns look like one solid block of text with a clean gap down the middle. Body text at 10 pt is still comfortable on A4, and the columns now hold about 48 characters per line instead of 46, because the letters are a little smaller."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Rows calculated without the row gaps","Rows use the gutter between them, like columns"],["A baseline grid that doesn’t match the body leading","Set the grid to the body’s line spacing"],["Paragraph gaps of half a line","Use a whole line, or an indent"],["Neighboring columns starting on different lines","Snap their tops to the same baseline"],["Choosing a complex grid for a simple job","Use the simplest grid that holds the content"],["Thinking grids began in Switzerland","Grids and ruled pages are old and come from many writing cultures"]]}
    ]},
    {h:"Key words", body:[
      {terms:["modular-grid","grid-module","hierarchical-grid","baseline-grid","leading"]},
      "Read more: the parts “Modular Grid” and “Baseline Grid” in [section 3.4 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/)."
    ]}
   ],
   try:[
    {id:"d1u7-l4-x1", after:0, type:"mcq", q:"What is a module in a layout grid?", options:[
      {t:"One cell where a column and a row cross", ok:true, why:"Blocks cover one module or several."},
      {t:"The gap between two neighboring columns", why:"That is the gutter."},
      {t:"The empty border around the edges of the page", why:"That is the margin."},
      {t:"A single line of body text on the page", why:"Lines of text are placed on the baseline grid."}
    ]},
    {id:"d1u7-l4-x2", after:0, type:"mcq", q:"Which job suits a modular grid best?", options:[
      {t:"A program of twelve short events, each with a photo", ok:true, why:"Many similar pieces fit neatly into modules."},
      {t:"A novel with long chapters of continuous text", why:"Continuous reading suits a manuscript grid."},
      {t:"A short personal letter to a friend or a neighbor", why:"A letter needs one column."},
      {t:"A one-word poster with a single big picture in the middle", why:"One big element doesn’t need many modules."}
    ]},
    {id:"d1u7-l4-x9", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="90" y="8" width="160" height="150" stroke-width="2"/><g class="d-rose"><rect x="98" y="16" width="32" height="30" stroke-width="1"/><rect x="136" y="16" width="32" height="30" stroke-width="1"/><rect x="174" y="16" width="32" height="30" stroke-width="1"/><rect x="212" y="16" width="32" height="30" stroke-width="1"/><rect x="98" y="52" width="32" height="30" stroke-width="1"/><rect x="136" y="52" width="32" height="30" stroke-width="1"/><rect x="174" y="52" width="32" height="30" stroke-width="1"/><rect x="212" y="52" width="32" height="30" stroke-width="1"/><rect x="98" y="88" width="32" height="30" stroke-width="1"/><rect x="136" y="88" width="32" height="30" stroke-width="1"/><rect x="174" y="88" width="32" height="30" stroke-width="1"/><rect x="212" y="88" width="32" height="30" stroke-width="1"/><rect x="98" y="124" width="32" height="30" stroke-width="1"/><rect x="136" y="124" width="32" height="30" stroke-width="1"/><rect x="174" y="124" width="32" height="30" stroke-width="1"/><rect x="212" y="124" width="32" height="30" stroke-width="1"/></g><rect class="d-soft" x="98" y="16" width="70" height="102" stroke-width="2"/></svg>', alt:"A page with a grid of 4 columns and 4 rows. A picture covers the first two columns and the first three rows.", q:"How many modules does the picture cover?", options:[
      {t:"6", ok:true, why:"2 columns × 3 rows = 6 modules."},
      {t:"5", why:"Count the rows again: the picture covers 3 rows of 2 modules."},
      {t:"8", why:"8 would be 2 columns × 4 rows; the picture stops above the last row."},
      {t:"16", why:"16 is the whole grid."}
    ]},
    {id:"d1u7-l4-x3", after:1, type:"number", q:"A page is 600 px tall with margins of 40 and 4 rows. The gap between rows is 20 px. How tall is one row?", answer:115, tol:0.5, unit:"px", why:"600 − 2 × 40 = 520. Gaps: 3 × 20 = 60. 520 − 60 = 460. 460 ÷ 4 = 115 px.", wrongs:[{v:130, tol:0.5, why:"You forgot the gaps between rows: 520 ÷ 4 = 130."},{v:110, tol:0.5, why:"You counted 4 gaps. Between 4 rows there are 3."}]},
    {id:"d1u7-l4-x4", after:3, type:"mcq", q:"A website has a fixed header, a wide main area and a narrow area for links on the right, on every page. What kind of grid is this?", options:[
      {t:"A hierarchical grid", ok:true, why:"It has zones of different sizes, drawn for one kind of page and used the same way on every page."},
      {t:"A manuscript grid", why:"That has only one column."},
      {t:"A baseline grid", why:"That lines up lines of text, not zones."},
      {t:"A modular grid of equal cells", why:"The zones here are not equal."}
    ]},
    {id:"d1u7-l4-x5", after:3, type:"mcq", q:"Which statement about the history of grids is accurate?", options:[
      {t:"Ruled pages are much older than Swiss design and come from many cultures", ok:true, why:"Swiss designers turned grids into a shared method; they didn’t invent order on the page."},
      {t:"Grids were invented by designers in Zurich in the 1950s and spread from there", why:"Scribes ruled pages long before."},
      {t:"Only European books have ever used grids, because of the printing press", why:"Japanese manuscript paper and Islamic manuscripts are examples from elsewhere."},
      {t:"Müller-Brockmann invented the first column", why:"Columns of text are ancient."}
    ]},
    {id:"d1u7-l4-x6", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 130"><g class="d-lup"><path d="M70 20 H270 M70 34 H270 M70 48 H270 M70 62 H270 M70 76 H270 M70 90 H270" stroke-width="0.8"/></g><rect class="d-softf" x="72" y="16" width="90" height="4"/><rect class="d-softf" x="72" y="30" width="90" height="4"/><rect class="d-softf" x="72" y="44" width="90" height="4"/><rect class="d-softf" x="72" y="58" width="90" height="4"/><rect class="d-softf" x="72" y="72" width="90" height="4"/><rect class="d-softf" x="176" y="23" width="90" height="4"/><rect class="d-softf" x="176" y="37" width="90" height="4"/><rect class="d-softf" x="176" y="51" width="90" height="4"/><rect class="d-softf" x="176" y="65" width="90" height="4"/><rect class="d-softf" x="176" y="79" width="90" height="4"/></svg>', alt:"Two text columns over blue baseline lines. The left column’s lines are on the blue lines. The right column has the same line spacing but every line is halfway between two blue lines.", q:"The two columns have the same size and line height. Why don’t their lines match?", options:[
      {t:"The right column starts half a line lower", ok:true, why:"The spacing is the same, but the start is different. Snap both tops to the same line."},
      {t:"The right column has a bigger line height", why:"The spacing is the same; only the start differs."},
      {t:"The gutter is too narrow", why:"The gutter affects the space between columns, not line heights."},
      {t:"The baseline grid is set too wide for the text", why:"The left column fits the grid, so the grid is right."}
    ]},
    {id:"d1u7-l4-x7", after:7, type:"match", q:"In the Design Lab, one line of text takes Size × Line height. Match each setting to the space one line takes.", pairs:[
      ["Size 10, Line height 1.2","12 pt","10 × 1.2 = 12: fits a 12-point grid."],
      ["Size 10, Line height 1.4","14 pt","10 × 1.4 = 14: fits a 14-point grid."],
      ["Size 12, Line height 1.5","18 pt","12 × 1.5 = 18."],
      ["Size 9, Line height 1.6","14.4 pt","9 × 1.6 = 14.4: close to 14, but it drifts a little more on every line."]
    ]},
    {id:"d1u7-l4-x8", after:7, type:"mcq", q:"Body text follows a 14-point baseline grid. How big should the gap between two paragraphs be?", options:[
      {t:"14 pt: one empty line", ok:true, why:"A whole line keeps the next paragraph on the grid."},
      {t:"7 pt: half a line", why:"Half a line moves every following line off the grid."},
      {t:"10 pt, because it looks a little tighter", why:"Anything but whole lines breaks the rhythm."},
      {t:"No gap and no indent", why:"Readers then can’t see where a paragraph starts."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A modular page of your own", how:["Choose something made of many similar pieces: a list of classes, a weekly menu, a set of photos.","Sketch it on a modular grid of 2 × 3 or 3 × 3 modules, one piece per module."]},
     {t:"Check the lines", how:["Look at a magazine or a newspaper with two or more columns.","Lay a ruler across the page. Are the lines of neighboring columns at the same height?"]},
     {t:"Reflect", how:["Did you notice the difference when the two columns lined up?","Where would a modular grid help you most: posts, menus, schedules, photo pages?"]}
   ], proof:"Your module calculations, a saved post on modules and a saved article page with matched baselines."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Read the parts on the modular grid and the baseline grid."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.4 Organizational Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/"},
     {t:"Karl Gerstner’s layout grid for Capital (ms-studio notes)", url:"https://ms-studio.net/notes/karl-gerstners-layout-grid/"}
   ]
  },
  /* ===================== LESSON 5 · Breaking the grid ===================== */
  {id:"d1u7-l5", title:"Breaking the grid", minutes:60,
   hook:{q:"On a calm page where every block lines up, one photo is turned slightly and crosses the margin. Most readers see it first. Why?", options:["It is the only thing that doesn’t follow the order around it","Turned pictures are always bigger","People read pages from the outside in"], answer:0,
     reveal:"**It breaks the order.** A grid makes everything line up, so the one thing that doesn’t stands out strongly. That is the power of breaking the grid, and also its risk: a break that looks like a mistake pulls attention just as strongly. This lesson shows how to break a grid on purpose, once, for a reason."},
   goals:[
     "Name common ways of breaking a grid",
     "Tell a deliberate break from a near miss",
     "Use one break to point to the most important message",
     "Keep the text readable and in a sensible order when you break a grid"
   ],
   learn:[
    {h:"Why break a grid?", body:[
      {lead:"A grid gives a page order. Once a page has order, anything that steps out of it gets attention."},
      "A **[[grid-break|grid break]]** is a deliberate step outside the grid. One element crosses a margin or a gutter, turns at an angle, overlaps another block, or is much bigger than the grid would suggest. It works like contrast in Unit 3: it is the one difference that makes a [[focal-point|focal point]].",
      {fig:'<svg viewBox="0 0 340 168"><rect class="d-panel" x="6" y="8" width="72" height="100" stroke-width="2"/><rect class="d-soft" x="0" y="8" width="64" height="44" stroke-width="1.5"/><rect class="d-softf" x="14" y="62" width="56" height="4"/><rect class="d-softf" x="14" y="70" width="56" height="4"/><rect class="d-panel" x="92" y="8" width="72" height="100" stroke-width="2"/><rect class="d-softf" x="100" y="18" width="26" height="80"/><rect class="d-softf" x="132" y="18" width="26" height="80"/><rect class="d-gold" x="106" y="46" width="46" height="20" stroke-width="1.5"/><rect class="d-panel" x="178" y="8" width="72" height="100" stroke-width="2"/><rect class="d-softf" x="186" y="18" width="56" height="4"/><rect class="d-softf" x="186" y="26" width="56" height="4"/><rect class="d-soft" x="196" y="44" width="40" height="40" stroke-width="1.5" transform="rotate(-12 216 64)"/><rect class="d-panel" x="264" y="8" width="72" height="100" stroke-width="2"/><rect class="d-soft" x="272" y="18" width="56" height="50" stroke-width="1.5"/><rect class="d-inkf" x="268" y="58" width="50" height="12"/><text class="s" x="42" y="128" text-anchor="middle">Off the edge</text><text class="s" x="128" y="128" text-anchor="middle">Across a gutter</text><text class="s" x="214" y="128" text-anchor="middle">Turned</text><text class="s" x="300" y="128" text-anchor="middle">Overlapping</text><text class="s" x="170" y="158" text-anchor="middle">Four common breaks, one per page</text></svg>', alt:"Four small pages. In the first, a picture runs off the top left edge of the page. In the second, a gold box crosses the gutter between two text columns. In the third, a picture is turned at an angle. In the fourth, a dark headline overlaps the bottom of a picture.", cap:"Four common ways to break a grid."},
      {list:[
        "**Off the edge:** a picture that runs past the margin to the edge of the page. Unit 11 explains how to prepare this for print.",
        "**Across a gutter or margin:** a quote or a box that spans two columns or sticks out into the margin.",
        "**Turned:** a block rotated a little, like a sticker or a stamp.",
        "**Overlapping:** a headline that runs over the edge of a picture, or two pictures that overlap."
      ]}
    ]},
    {h:"A clear break, not a near miss", body:[
      "The difference between a break and a mistake is how clear it is. A block that is 3 mm off the column looks like a mistake. A block that crosses the margin by a third of its width, or turns by 15 degrees, looks intended.",
      {fig:'<svg viewBox="0 0 340 176"><g class="d-rose"><path d="M30 10 V140 M60 10 V140" stroke-width="1" stroke-dasharray="3 3"/><path d="M200 10 V140 M230 10 V140" stroke-width="1" stroke-dasharray="3 3"/></g><rect class="d-softf" x="30" y="20" width="110" height="5"/><rect class="d-softf" x="30" y="30" width="110" height="5"/><rect class="d-soft" x="34" y="48" width="106" height="44" stroke-width="1.5"/><rect class="d-softf" x="30" y="104" width="110" height="5"/><rect class="d-softf" x="200" y="20" width="110" height="5"/><rect class="d-softf" x="200" y="30" width="110" height="5"/><rect class="d-soft" x="172" y="48" width="138" height="44" stroke-width="1.5"/><rect class="d-softf" x="200" y="104" width="110" height="5"/><text x="85" y="162" text-anchor="middle" font-weight="bold">Near miss</text><text x="255" y="162" text-anchor="middle" font-weight="bold">Clear break</text></svg>', alt:"Two columns, each with a dashed guide line at the left edge. On the left, a picture starts a few units to the right of the guide line, so it looks slightly wrong. On the right, the picture sticks out far into the margin on purpose.", cap:"A small offset looks like a mistake. A big, clear one looks like a decision."},
      "Rules that make a break work:",
      {ol:[
        "**Have a grid first.** A break only shows when everything else is in line.",
        "**Make it clear.** Cross an edge by a lot, or turn by 15 degrees or more. Never “almost” line up.",
        "**Break once or twice.** One break is a focal point. Five breaks are a mess.",
        "**Break for the most important thing:** the offer, the date, the face, the quote.",
        "**Keep the words readable.** Don’t let a break cover text, cut a word at the edge, or put text on a busy picture without enough contrast."
      ]},
      {key:"Line everything up, then let one thing step out, clearly, for a reason."}
    ]},
    {h:"Breaking rules on purpose", body:[
      "Breaking the grid has a history. From the late 1960s, designers such as Wolfgang Weingart in Basel broke Swiss order from inside the school that had taught it. In the 1990s, magazine designers such as David Carson layered and turned type in ways that ignored the grid almost completely. Unit 2 told this story; see {{rule-breaking-design|Psychedelia, punk and postmodern design}}.",
      "Even the grid’s strongest supporters treated it as a tool. A line from Müller-Brockmann’s *Grid Systems in Graphic Design* is often quoted: the grid system is “an aid, not a guarantee”. A grid helps you make good decisions; it doesn’t make them for you.",
      "On screens, a break needs extra care. The screen may be narrower, the text may be larger, or a [[screen-reader|screen reader]] may read the page aloud. Then an overlapping or turned element can cover words or appear in a confusing order. Check that the page still makes sense when the break is removed."
    ]},
    {h:"Find a break", body:[
      {h:"Your turn 1"},
      "Find a real design that breaks its grid on purpose: a magazine page, a poster, a website, a book cover, a menu or an app screen.",
      {ol:[
        "Take a photo or a screenshot, or sketch it on paper.",
        "Mark the grid you can see: draw a few lines along the edges that most blocks share.",
        "Circle the break. What kind is it: off the edge, across a gutter or margin, turned, or overlapping?",
        "Write one sentence: what does the break point to, and does it help the message?"
      ]},
      "Examples of what learners often find are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "**Magazine pages:** a photo that runs off the outside edge, or a large quote that crosses the gutter between two columns.",
        "**Posters:** a turned “Sold out” or “New date” sticker, added over a calm layout. The break carries the newest information.",
        "**Websites:** a product photo that overlaps the edge of a colored band, so the page feels less boxy.",
        "**Book covers:** big title letters that run off the edge, so you see only part of them."
      ]},
      "If you couldn’t say what the break points to, it may be decoration rather than a decision. That is worth noticing too."
    ]},
    {h:"One deliberate break", body:[
      "Now add one break to a calm layout in the Design Lab. You will turn **Snap** off for the break only. With Snap on, the lab pulls blocks onto the grid, which is the opposite of what you want for this one block.",
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l5-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 2: one deliberate break",
       prompt:"The lab opens the Repair Café square post. Add one clear break: a turned badge that says “Free”, crossing the bottom edge of the picture. Keep every other block on the grid, and keep the badge readable. Save.",
       text:"**One deliberate break.**\n\nThe Repair Café is free, but the post doesn’t say so. Add a badge that breaks the grid and points to that message.\n\n1. Make sure **Grid** is on. Check that the title, the tagline and the date line start at the left margin.\n2. Tap **＋ Shape**, choose **Circle**, and make it 200 px wide and tall. (A Star works too, but its points are thin, so a word on it spills onto the picture.) Give it a fill that stands out from **both** the picture and the cream background, such as the dark green #1D3B3A. Avoid the orange: the picture is full of the same orange, so an orange badge melts into it.\n3. Turn **Snap** off. Drag the badge so it crosses the bottom edge of the picture, near the right side, away from the title, or type **X** 760 and **Y** 370. Keep its bottom above the title: if the lab draws a red outline around the title, move the badge up a little until the outline goes away.\n4. Set **Rotate** to −15° or 15°.\n5. Tap **＋ Text**, type **Free**, make it bold and about 56 px, in white or the cream #FBF7F0, and put it on the badge. Turn it the same way.\n6. Check the contrast line under **Color** for the word Free. If it doesn’t pass, change the text or the badge color.\n7. Turn **Snap** on again and save.",
       rubric:["The badge says Free and is the only block off the grid","The badge is turned by at least 15° and crosses the picture’s edge clearly","The badge doesn’t cover the title, the tagline or the date","The contrast line for the word Free passes","Every other block still starts on the grid"]},
      "If the word Free goes behind the badge, tap the badge and use **↓ Send backward**. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Badge: Circle, 200 × 200 px, fill dark green #1D3B3A (the title’s color), Rotate −15°, X 760, Y 370, so it is centered at about x 860, y 470. Most of it covers the orange and blue-green waves, and its bottom crosses onto the cream background. It ends above the title, so the lab draws no red outline.\nText: “Free”, Inter 700, 56 px, cream #FBF7F0, Width 180, centered, Rotate −15°, on the middle of the circle. Contrast: about 11.3 : 1.\nWhy not the orange? The picture is full of #E07A4D, so an orange badge disappears into the waves. The contrast line can’t warn you about that, because it compares the text with the badge, not the badge with the picture. Check it with your eyes, or with the Squint test.\nEverything else: unchanged and on the grid.", label:"Model answer to Your turn 2"},
      "The badge is the only angled shape on the post, so the eye goes there right after the title. Because it crosses the picture’s edge, it also ties the picture and the text area together. If you placed it over the title, the break would compete with the main message instead of adding to it."
    ]},
    {h:"Two breaks, one choice", body:[
      {h:"Your turn 3"},
      "Take your favorite thumbnail from Lesson 3, or draw a new small page on a 6-column grid with a headline, a picture, two text columns and a short quote.",
      {ol:[
        "Draw it twice.",
        "In the first copy, break the grid with the **picture**: let it run off one edge of the page.",
        "In the second copy, break the grid with the **quote**: make it bigger and let it cross the gutter between the two columns. Leave room in the columns around it.",
        "Under each, write what the break makes people look at first. Which one fits a story about a person? Which one fits a story where one sentence matters most?"
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {table:[["Version","Break","First thing people see","Good for"],["1","The picture runs off the top and outside edges","The picture","A story about a person or a place: the face or the view leads"],["2","A large quote crosses the gutter","The quote","An interview where one sentence sums up the story"]]},
      "Both are good breaks if everything else stays on the grid. A common slip in version 2 is to put the quote over the text, so that words are hidden. The text must make room for the quote: the columns become shorter, or the quote goes in a gap between paragraphs."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A block a few units off the grid","Line it up exactly, or move it clearly away"],["Many breaks on one page","One break, or two at most"],["A break that points to something unimportant","Break for the main message"],["A badge or quote that covers words","Let the text make room"],["Text on a busy picture","Add a plain shape behind the words and check the contrast"],["Breaking a grid before having one","Build the grid first"]]}
    ]},
    {h:"Key words", body:[
      {terms:["grid-break","focal-point","postmodern-design","design-grid"]}
    ]}
   ],
   try:[
    {id:"d1u7-l5-x1", after:0, type:"match", q:"Match each description to the kind of grid break.", pairs:[
      ["A photo runs past the margin to the edge of the page","Off the edge","It leaves the area inside the margins."],
      ["A large quote spans two columns and the gap between them","Across a gutter","It crosses the gap between columns."],
      ["A “Sold out” sticker is turned at an angle","Turned","It is rotated."],
      ["A headline runs over the bottom of a picture","Overlapping","Two blocks share the same space."]
    ]},
    {id:"d1u7-l5-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="100" y="8" width="140" height="130" stroke-width="2"/><g class="d-rose"><path d="M112 8 V138 M228 8 V138" stroke-width="1" stroke-dasharray="3 3"/></g><rect class="d-inkf" x="112" y="20" width="90" height="12"/><rect class="d-soft" x="116" y="42" width="112" height="44" stroke-width="1.5"/><rect class="d-softf" x="112" y="96" width="116" height="4"/><rect class="d-softf" x="112" y="104" width="116" height="4"/><rect class="d-softf" x="112" y="112" width="90" height="4"/></svg>', alt:"A page with dashed margin lines. The heading and the text start on the left margin line, but the picture starts slightly to the right of it.", q:"Is the picture a good grid break?", options:[
      {t:"No: it is a near miss", ok:true, why:"It is only slightly off. Line it up, or move it clearly away."},
      {t:"Yes: any block off the grid gets attention", why:"A small offset gets attention as an error, not as a decision."},
      {t:"Yes, because pictures never need to line up with the text around them", why:"Pictures line up with the grid like text does."},
      {t:"No, because pictures can never break a grid", why:"Pictures often break grids, but clearly."}
    ]},
    {id:"d1u7-l5-x3", after:1, type:"mcq", q:"A poster already has one turned badge. The designer wants to add three more turned elements. What is the risk?", options:[
      {t:"With several breaks, none stands out", ok:true, why:"A break works because it is the exception."},
      {t:"Turned elements can’t be printed well by most home and office printers", why:"Printers print turned elements without trouble."},
      {t:"There is no risk: more breaks mean more energy", why:"Energy without order is noise."},
      {t:"The grid will move to follow the new angle", why:"The grid doesn’t move; the page loses its order."}
    ]},
    {id:"d1u7-l5-x4", after:1, type:"sort", q:"Does each break follow the rules in this lesson?", buckets:["Good break","Problem"], items:[
      {t:"A photo of the speaker runs off the page edge; everything else lines up", b:0, why:"This is one clear break, and it points to the main thing."},
      {t:"A turned sticker covers half of the date", b:1, why:"A break must not hide words."},
      {t:"A text block is 2 mm to the right of the column", b:1, why:"A near miss looks like a mistake."},
      {t:"A big quote crosses the gutter, and the columns make room for it", b:0, why:"The break is clear, and the text stays readable."},
      {t:"Five boxes are turned at different angles on a menu", b:1, why:"There are too many breaks, so none stands out."}
    ]},
    {id:"d1u7-l5-x5", after:2, type:"mcq", q:"Which statement fits Müller-Brockmann’s view of the grid?", options:[
      {t:"A grid helps, but doesn’t decide for you", ok:true, why:"He called the grid system “an aid, not a guarantee”."},
      {t:"A grid must never be broken, whatever the content", why:"He treated it as a tool, not a law."},
      {t:"Grids only suit the Swiss concert posters of the 1950s and similar work", why:"Grids are used for books, magazines, screens and more."},
      {t:"A grid guarantees a good design if you follow it", why:"That is the opposite of “not a guarantee”."}
    ]},
    {id:"d1u7-l5-x6", after:2, type:"mcq", q:"On a web page, a turned photo overlaps the first lines of an article. Why is this riskier on a screen than on paper?", options:[
      {t:"At other widths, it may cover words", ok:true, why:"Screens change size; check that no text is hidden."},
      {t:"Screens can’t show turned photos at all", why:"Screens show rotated images fine."},
      {t:"Turned photos load much more slowly than photos that are straight", why:"Rotation doesn’t change loading time in a meaningful way."},
      {t:"Screen readers always read photos first", why:"They follow the page’s reading order, not the photo’s angle."}
    ]},
    {id:"d1u7-l5-x7", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="95" y="8" width="150" height="150" stroke-width="2"/><rect class="d-soft" x="95" y="8" width="150" height="70" stroke-width="1.5"/><rect class="d-inkf" x="107" y="88" width="100" height="14"/><rect class="d-softf" x="107" y="110" width="110" height="5"/><rect class="d-softf" x="107" y="120" width="80" height="5"/><rect class="d-gold" x="104" y="84" width="46" height="46" stroke-width="1.5" transform="rotate(-15 127 107)"/></svg>', alt:"A square post with a picture at the top, a dark title bar below it, and two lines of text. A turned gold badge is on top of the left part of the title, covering it.", q:"What is wrong with this badge?", options:[
      {t:"It covers the title", ok:true, why:"A break must not hide the main words. Move it to a free area, such as the picture’s edge."},
      {t:"It is turned", why:"Turning is a normal way to break a grid."},
      {t:"It is a different color from the title", why:"A different color helps a badge stand out."},
      {t:"It is too small to be a break", why:"Its size is fine; its position is the problem."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Add one break to something real", how:["Take a flyer, slide or post you made that feels too stiff.","Line everything up first. Then break the grid once, for the most important message."]},
     {t:"Collect breaks", how:["Photograph three grid breaks you see this week: posters, magazine covers, store windows, apps.","Sort them: clear decision or near miss?"]},
     {t:"Reflect", how:["Do you tend to break rules too much or too little?","Which kind of break do you like best, and for what kind of message?"]}
   ], proof:"A photo or sketch of a real grid break with notes, a saved post with one turned badge and two thumbnail versions with different breaks."},
   read:[{book:"gdppf", where:"Chapter 1 “Design History”, Section 1.8 “Post Modern”", note:"Optional. Weingart, Greiman and Carson broke Swiss grids on purpose."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 1.8 Post Modern (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/1-8-post-modern/"}
   ]
  },
  /* ===================== LESSON 6 · Reading paths ===================== */
  {id:"d1u7-l6", title:"Reading paths: what eye-tracking shows", minutes:70,
   hook:{q:"You may have read that “people read web pages in an F shape, so design your pages as an F”. What does the eye-tracking research behind the F-pattern actually say?", options:["The F shape appears mostly when a page has weak headings and people are skimming","Every reader follows an F shape on every page","The F shape is the best layout for any page"], answer:0,
     reveal:"**Mostly when headings are weak and people skim.** The researchers who named the F-pattern describe it as a sign of a page that gives readers little help, not as a layout to copy. In Unit 3 you met this warning. This lesson looks more closely at eye-tracking: what it measures, what it found, what it can’t tell you, and how to design a clear reading path."},
   goals:[
     "Explain what eye-tracking measures, and what heatmaps can and can’t show",
     "Describe the F-pattern, the layer-cake pattern and other findings, with their limits",
     "Tell research findings from rules of thumb such as the Z-pattern",
     "Design a reading path for left-to-right, right-to-left and vertical scripts"
   ],
   learn:[
    {h:"How eyes move through a page", body:[
      {lead:"Your eyes don’t glide smoothly over a page. They jump, stop, and jump again."},
      "When you look at a page, your eyes stop for a moment on one spot, then jump to the next. The stops are called **fixations**; you only see sharply around the spot where your eye stops. The order of the stops is your **[[reading-path|reading path]]**: the route a viewer’s attention takes through a design.",
      "**[[eye-tracking|Eye-tracking]]** measures this with a camera that follows the eyes while people look at a page or a screen. Researchers show the results in two common ways:",
      {list:[
        "A **gaze plot** shows one person’s path: numbered dots for the fixations, joined by lines.",
        "A **[[gaze-heatmap|heatmap]]** adds up the fixations of many people. Warm colors show where many people looked for a long time; empty areas got little or no attention."
      ]},
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="10" y="8" width="150" height="150" stroke-width="2"/><rect class="d-softf" x="20" y="20" width="110" height="10"/><rect class="d-softf" x="20" y="40" width="130" height="4"/><rect class="d-softf" x="20" y="48" width="130" height="4"/><rect class="d-softf" x="20" y="56" width="130" height="4"/><rect class="d-softf" x="20" y="72" width="130" height="4"/><rect class="d-softf" x="20" y="80" width="130" height="4"/><path class="d-ink" d="M28 25 L70 26 L112 24 L34 44 L64 47 L28 60 L30 78 L58 81 L32 100" stroke-width="1.2" fill="none"/><circle class="d-rose" cx="28" cy="25" r="5" stroke-width="1.5"/><circle class="d-rose" cx="70" cy="26" r="4" stroke-width="1.5"/><circle class="d-rose" cx="112" cy="24" r="4" stroke-width="1.5"/><circle class="d-rose" cx="34" cy="44" r="4" stroke-width="1.5"/><circle class="d-rose" cx="64" cy="47" r="3" stroke-width="1.5"/><circle class="d-rose" cx="28" cy="60" r="3" stroke-width="1.5"/><circle class="d-rose" cx="30" cy="78" r="3" stroke-width="1.5"/><circle class="d-rose" cx="58" cy="81" r="3" stroke-width="1.5"/><circle class="d-rose" cx="32" cy="100" r="3" stroke-width="1.5"/><rect class="d-panel" x="180" y="8" width="150" height="150" stroke-width="2"/><rect class="d-softf" x="190" y="20" width="110" height="10"/><rect class="d-softf" x="190" y="40" width="130" height="4"/><rect class="d-softf" x="190" y="48" width="130" height="4"/><rect class="d-softf" x="190" y="56" width="130" height="4"/><rect class="d-softf" x="190" y="72" width="130" height="4"/><rect class="d-softf" x="190" y="80" width="130" height="4"/><ellipse class="d-rose" cx="236" cy="26" rx="46" ry="12" stroke-width="0" opacity="0.6"/><ellipse class="d-gold" cx="222" cy="48" rx="30" ry="9" stroke-width="0" opacity="0.6"/><ellipse class="d-gold" cx="200" cy="80" rx="14" ry="24" stroke-width="0" opacity="0.5"/><text x="85" y="178" text-anchor="middle" font-weight="bold">Gaze plot</text><text class="s" x="85" y="192" text-anchor="middle">one person</text><text x="255" y="178" text-anchor="middle" font-weight="bold">Heatmap</text><text class="s" x="255" y="192" text-anchor="middle">many people, added up</text></svg>', alt:"Two copies of a page with a heading and two short paragraphs. On the left, a gaze plot: circles of different sizes joined by a line, moving across the heading, then partly across the first line, then down the left side. On the right, a heatmap: a warm patch over the heading, a smaller one over the start of the first paragraph, and a pale strip down the left edge.", cap:"The same imagined page shown as a gaze plot and as a heatmap. Drawn for this lesson, not real data."}
    ]},
    {h:"What eye-tracking can and can’t tell you", body:[
      "Eye-tracking is a useful tool, but its pictures are easy to over-read. Keep these limits in mind:",
      {table:[["It can show","It can’t show by itself"],["Where people looked on this page, for this task","Why they looked there"],["What most people never looked at","Whether they understood or remembered what they saw"],["The order of looking, for one person","That every person follows the same order"],["A strong pattern across many people","That the pattern holds for other pages, tasks or cultures"]]},
      {list:[
        "**Heatmaps average.** Ten people who each looked at a different spot and ten people who all looked at the same spot can make similar pictures.",
        "**The task matters.** People searching for a phone number look differently from people reading a story for fun.",
        "**Looking is not reading.** The eye can rest on a word without taking it in, and people notice some things at the edge of their vision without looking straight at them.",
        "**Most well-known studies are of websites in left-to-right languages.** Be careful when you apply them to posters, apps or other writing systems."
      ]}
    ]},
    {h:"What the web studies found", body:[
      "The Nielsen Norman Group (NN/g), a company that studies how people use websites, has run large eye-tracking studies since the mid-2000s. Unit 3 introduced the F-pattern in {{visual-hierarchy-guide|Visual hierarchy}}; here is the fuller picture. Four findings are useful for layout, each with its conditions. The first two are about scanning text:",
      {list:[
        "**The [[f-pattern|F-pattern]].** Two sweeps across the top, then a look down the left side. Kara Pernice’s 2017 report says it appears when three things come together. The page has little formatting (no clear subheadings, bold words or lists). The reader wants to be quick, and isn’t committed to reading every word. NN/g treats it as bad for users, because they miss what is off that path.",
        "**The [[layer-cake-pattern|layer-cake pattern]].** The eyes jump from heading to heading and stop on the text only now and then. In a 2019 article, Pernice called it “by far the most effective way to scan pages”. It works when the subheadings are easy to spot and say what the text below them is about."
      ]},
      {fig:'<svg viewBox="0 0 340 180"><rect class="d-panel" x="10" y="8" width="150" height="140" stroke-width="2"/><rect class="d-softf" x="20" y="18" width="130" height="4"/><rect class="d-softf" x="20" y="26" width="130" height="4"/><rect class="d-softf" x="20" y="34" width="130" height="4"/><rect class="d-softf" x="20" y="42" width="130" height="4"/><rect class="d-softf" x="20" y="50" width="130" height="4"/><rect class="d-softf" x="20" y="58" width="130" height="4"/><rect class="d-softf" x="20" y="66" width="130" height="4"/><rect class="d-softf" x="20" y="74" width="130" height="4"/><rect class="d-softf" x="20" y="82" width="130" height="4"/><rect class="d-softf" x="20" y="90" width="130" height="4"/><rect class="d-softf" x="20" y="98" width="130" height="4"/><rect class="d-softf" x="20" y="106" width="130" height="4"/><path class="d-rose" d="M20 20 H140 M20 44 H96 M22 20 V136" stroke-width="5" opacity="0.7"/><rect class="d-panel" x="180" y="8" width="150" height="140" stroke-width="2"/><rect class="d-inkf" x="190" y="16" width="80" height="8"/><rect class="d-softf" x="190" y="28" width="130" height="4"/><rect class="d-softf" x="190" y="36" width="120" height="4"/><rect class="d-inkf" x="190" y="52" width="70" height="8"/><rect class="d-softf" x="190" y="64" width="130" height="4"/><rect class="d-softf" x="190" y="72" width="110" height="4"/><rect class="d-inkf" x="190" y="88" width="90" height="8"/><rect class="d-softf" x="190" y="100" width="130" height="4"/><rect class="d-softf" x="190" y="108" width="100" height="4"/><path class="d-rose" d="M190 20 H270 M190 56 H260 M190 92 H280" stroke-width="5" opacity="0.7"/><text x="85" y="168" text-anchor="middle" font-weight="bold">F-pattern</text><text x="255" y="168" text-anchor="middle" font-weight="bold">Layer cake</text></svg>', alt:"Two pages. On the left, a wall of text with no headings, with a highlighted path across the top, a shorter path across lower down, and a line down the left edge: an F shape. On the right, a page with three clear subheadings, with highlights across each subheading: a layer-cake shape.", cap:"Drawn examples of the two patterns. A wall of text invites the F; clear subheadings invite the layer cake."},
      "Notice the lesson for designers: the pattern depends on the page. Give readers clear, informative subheadings and short groups, and many will scan in the more useful layer-cake pattern instead of the F."
    ]},
    {h:"Where attention goes on a page", body:[
      "The other two findings are about where on the page attention goes:",
      {list:[
        "**Attention leans left.** In a 2017 study with more than 120 participants on wide screens, about 80% of fixations fell on the left half of web pages. NN/g notes that on right-to-left sites, such as Arabic ones, the patterns tend to be mirrored.",
        "**The top of the page gets the most attention.** In a 2018 study, about 57% of viewing time was on the first screen, before scrolling, and 74% on the first two screens. People do scroll, but attention drops as they go."
      ]},
      "Both findings come from studies of websites on computer screens. They are useful hints for web pages, and weaker hints for posters or apps."
    ]},
    {h:"Rules of thumb, not findings", body:[
      "Two other shapes appear in many design guides. They are older rules of thumb, not results of modern eye-tracking.",
      {list:[
        "The **[[gutenberg-diagram|Gutenberg diagram]]**, often credited to the newspaper designer Edmund Arnold, divides a page into four parts. It says the eye starts at the top left and drifts toward the bottom right, paying less attention to the other two corners.",
        "The **[[z-pattern|Z-pattern]]** says the eye moves across the top, diagonally down, and across the bottom. Many guides recommend it for simple pages such as posters and landing pages."
      ]},
      "The design reference *Universal Principles of Design*, by William Lidwell and colleagues, notes that the Gutenberg diagram only predicts eye movement for evenly spread, similar content, such as a page of text, and that there is little evidence for the claim that following it improves reading. Once a page has a strong [[focal-point|focal point]], people look there first, wherever it is.",
      {key:"Use eye-tracking findings for the kind of page they studied. Treat F, Z and Gutenberg shapes as descriptions or rules of thumb, not as layouts to copy. Build the path with hierarchy."}
    ]},
    {h:"Paths in other scripts", body:[
      "Reading paths follow the writing. Arabic and Hebrew are read from right to left, so pages and screens in those languages usually start at the top right and put navigation on the right. Unit 6 showed how to mirror a layout and set [[bidirectional-text|text in two directions]].",
      "Japanese, Chinese and Korean are mostly set horizontally, left to right, on screens and in many documents. But many Japanese novels, newspapers and manga use [[vertical-writing|vertical writing]], with columns read from top to bottom and from right to left. Books in that style open from what a left-to-right reader would call the back. A designer has to know which way a page will be read before deciding where it starts.",
      {fig:'<svg viewBox="0 0 340 168"><rect class="d-panel" x="10" y="8" width="96" height="120" stroke-width="2"/><path class="d-rose" d="M22 24 H94 M22 50 H94 M22 76 H94" stroke-width="2"/><path class="d-ink" d="M92 30 L24 44" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-panel" x="122" y="8" width="96" height="120" stroke-width="2"/><path class="d-rose" d="M206 24 H134 M206 50 H134 M206 76 H134" stroke-width="2"/><path class="d-ink" d="M136 30 L204 44" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-panel" x="234" y="8" width="96" height="120" stroke-width="2"/><path class="d-rose" d="M316 20 V116 M296 20 V116 M276 20 V116" stroke-width="2"/><path class="d-ink" d="M314 116 L298 22" stroke-width="1" stroke-dasharray="3 3"/><text class="s" x="58" y="148" text-anchor="middle">Left to right</text><text class="s" x="170" y="148" text-anchor="middle">Right to left</text><text class="s" x="282" y="148" text-anchor="middle">Vertical, columns</text><text class="s" x="282" y="162" text-anchor="middle">right to left</text></svg>', alt:"Three pages showing lines of text as colored strokes. In the first, lines run left to right and the eye returns to the left. In the second, lines run right to left and the eye returns to the right. In the third, the lines are vertical columns read from the top, starting with the rightmost column.", cap:"Where a page starts depends on how its script is read."}
    ]},
    {h:"A pointing test", body:[
      {h:"Your turn 1"},
      "You don’t need a lab to learn about reading paths. A simple test with one person tells you a lot about your own design. It works like the [[five-second-test|five-second test]] from Unit 1.",
      {ol:[
        "Choose a poster, flyer or page: one you made, or one you found.",
        "Before the test, write down the order in which you **want** people to see things: 1, 2, 3.",
        "Show it to a friend or family member for five seconds. Then hide it.",
        "Show it again and ask: “Point to what you saw first, then second, then third.”",
        "Compare their order with yours. Where were they the same? Where did they differ, and why do you think so?"
      ]},
      "If you can’t ask anyone, do it yourself with a design you have never seen before. Look for five seconds, look away, and write down what you remember, in order. Typical results are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What a pointing test often shows.**",
      {list:[
        "People usually start at the biggest, boldest or most contrasting thing, often a face or a large word, wherever it is on the page.",
        "Small text at the bottom is often missed in five seconds, even if it holds the date or the price.",
        "Two things of similar weight split the first look: some people start at one, some at the other.",
        "If the reader’s order matched yours, your hierarchy is working. If not, strengthen your first item or calm the thing that stole the first look."
      ]},
      "One person is not research, but it is far better than no test. Two or three people often show the same problem."
    ]},
    {h:"Design the path", body:[
      "You can’t force a path, but you can make one easy to follow:",
      {ol:[
        "**Start with a clear [[entry-point|entry point]]:** one focal point, placed where readers of that script begin or where it stands out most.",
        "**Make the order visible** with size, weight and space: first, second, third.",
        "**Give scanners stepping stones:** subheadings that start with the key words, short groups, lists.",
        "**Put the action where the path ends:** the button, the date, the address. On a long web page, repeat key actions further down.",
        "**Don’t hide the essentials** in places that get little attention in the studies. Examples are a narrow right-hand column on a left-to-right website, or far below the first screen."
      ]},
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="100" y="8" width="140" height="170" stroke-width="2"/><rect class="d-inkf" x="112" y="20" width="110" height="20"/><rect class="d-softf" x="112" y="48" width="100" height="5"/><rect class="d-soft" x="112" y="62" width="116" height="56" stroke-width="1.5"/><rect class="d-softf" x="112" y="126" width="116" height="4"/><rect class="d-softf" x="112" y="134" width="90" height="4"/><rect class="d-sage" x="112" y="148" width="70" height="20" rx="10" stroke-width="1.5"/><circle class="d-gold" cx="96" cy="30" r="9" stroke-width="1.5"/><text x="96" y="35" text-anchor="middle" font-weight="bold">1</text><circle class="d-gold" cx="244" cy="90" r="9" stroke-width="1.5"/><text x="244" y="95" text-anchor="middle" font-weight="bold">2</text><circle class="d-gold" cx="96" cy="130" r="9" stroke-width="1.5"/><text x="96" y="135" text-anchor="middle" font-weight="bold">3</text><circle class="d-gold" cx="196" cy="158" r="9" stroke-width="1.5"/><text x="196" y="163" text-anchor="middle" font-weight="bold">4</text></svg>', alt:"A page with numbered circles beside its parts: 1 at a big headline at the top, 2 at a picture below it, 3 at two lines of details, and 4 at a button at the bottom.", cap:"A planned path: headline, picture, details, then the action."}
    ]},
    {h:"Clear the path on a screen", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l6-s1", start:"screen-cluttered", textLabel:"Your brief", t:"Your turn 2: clear the path",
       prompt:"The lab opens a booking screen where a loud badge, a big orange button and bright icons pull the eye away from booking. Plan the path you want, then change the screen so that the eye goes from the restaurant to the details to Reserve. Check with the Squint test and save.",
       text:"**Clear the path.**\n\nThe screen for Lantern Noodle Bar should help people book a table. The path you want is: **1** the restaurant’s name, **2** the date, time and people, **3** the **Reserve** button.\n\n1. Turn on **Squint test**. Write down the first three things you notice. Turn it off.\n2. Calm the things that steal attention. For example: make the badge smaller and move it to a corner of the picture, or delete it (the circle and its words are two blocks, so it takes two deletes); make the three icons gray and smaller; change the picture’s **Pattern colors** to something calmer, such as **Grays only**.\n3. Turn **ORDER DELIVERY INSTEAD** into a quiet choice. Tap the orange pill and delete it with **🗑 Delete**. Then tap the words, retype them as “Order delivery instead”, and make them small and plain.\n4. **Cancel** is beside Reserve, so a wider button would cover it. Move it first: tap **Cancel** and set **X** 20, **Width** 350 and **Y** 806, so it is centered under the button.\n5. Make **Reserve** the strongest thing at the bottom. Tap the gray pill and set **Width** 350 and **Height** 56; give it a strong color. Then tap the word **Reserve** and set **Width** 350 and **Y** 756, so it stays centered on the pill. Make it bold, about 18 px, white or dark, and check that it passes the contrast check. (Leave the pill’s Y as it is. If you do type a new X or Y for the pill, its word moves with it.)\n6. Turn on **Squint test** again. Small text, like the details, always fades in the blur, so judge the big shapes: is the picture calmer than before, and is Reserve now the strongest thing at the bottom? Check that the details are easy to read at 100%.\n7. Save a version.",
       rubric:["I wrote down what I noticed first before changing anything","The badge, the icons and the picture no longer compete with the name","Order delivery is now a quiet text choice","Reserve is the strongest thing at the bottom, and its text passes the contrast check","Cancel is still visible, under Reserve","With the Squint test on, the picture is calmer than before, and Reserve is the strongest thing at the bottom"]},
      "To change a pill’s color, tap the pill (the first tap selects the shape, not its words). To edit the words on it, tap again or use **✎ Edit text**. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Before (Squint test): 1 the red 20% OFF badge, 2 the orange ORDER DELIVERY INSTEAD button, 3 the colorful picture.\nAfter:\nBadge: deleted (the offer can go in the details line).\nIcons: gray #777777, 32 px.\nPicture: Pattern colors “Grays only”, so the name and the button carry the color.\n“Order delivery instead”: plain text, 15 px, dark green, centered under the details.\nCancel: moved first to X 20, Y 806, Width 350, centered, so it is under the button and stays visible.\nReserve: pill X 20, Y 740, 350 × 56 px, fill #1D3B3A (the top bar’s green); the word white, bold, 18 px, X 20, Y 756, Width 350: contrast about 12 : 1.\nSquint test after: the green top bar with the name and the gray picture at the top, then Reserve, the only strong color at the bottom. The details fade in the blur, as small text always does; at 100% they read clearly as the second group.", label:"Model answer to Your turn 2"},
      "The words are almost the same; only the weights changed. Notice that the fix didn’t move Reserve to the top left, where a heatmap might show most attention. On a booking screen, the action belongs at the end of the path, where the decision is made, and it must be the strongest thing there."
    ]},
    {h:"Mirror a page", body:[
      {h:"Your turn 3"},
      "Sketch a simple web page for a community center in a left-to-right language, then its mirrored version for Arabic, and number the reading path on both.",
      {ol:[
        "Draw a page with a logo and the center’s name at the top and a menu of four links. Add a photo, a heading, two lines of text and a “Join” button.",
        "Number the parts in the order you expect people to look at them.",
        "Draw the right-to-left version. Mirror the positions, but don’t mirror the photo or the letters inside the logo.",
        "Number the path again. Where does it start now? Where is the button?"
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {table:[["Part","Left-to-right page","Right-to-left page"],["Logo and name","Top left","Top right"],["Menu","Across the top, starting at the left","Across the top, starting at the right"],["Heading and text","Left-aligned","Right-aligned"],["Photo","Right of the text","Left of the text, not flipped"],["Join button","Under the text, at the left","Under the text, at the right"]]},
      "The path in both versions is name, heading, text, then button. Only the side changes. Photos keep their own direction because flipping them would change the real scene. Logos keep their letters. If the logo is made of Latin letters, they stay left to right inside the logo."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Copying an F or Z shape as the layout","Build the path with hierarchy and headings"],["Treating a heatmap as proof of what people understood","Heatmaps show looking, not understanding"],["Using web findings for every kind of design","Check what kind of page and task was studied"],["Hiding the price or date in small text at the bottom","Make the essentials part of the path"],["Putting key information in a narrow right column on a website","Keep essentials in the main column"],["Assuming every reader starts at the top left","Check the script’s reading direction"]]}
    ]},
    {h:"Key words: eye-tracking", body:[
      {terms:["reading-path","eye-tracking","gaze-heatmap","entry-point"]}
    ]},
    {h:"Key words: scanning patterns", body:[
      {terms:["f-pattern","layer-cake-pattern","gutenberg-diagram","z-pattern"]},
      "Read more: [F-Shaped Pattern of Reading on the Web](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) and [The Layer-Cake Pattern of Scanning Content on the Web](https://www.nngroup.com/articles/layer-cake-pattern-scanning/) from the Nielsen Norman Group."
    ]}
   ],
   try:[
    {id:"d1u7-l6-x1", after:0, type:"mcq", q:"What does a heatmap from an eye-tracking study show?", options:[
      {t:"Where many people’s eyes stopped, added together", ok:true, why:"Warm colors show areas with many or long fixations."},
      {t:"What each person understood and remembered from the page they looked at", why:"Eye-tracking shows looking, not understanding."},
      {t:"The exact path of one person", why:"That is a gaze plot."},
      {t:"Which colors people liked best", why:"Heatmap colors show attention, not preference."}
    ]},
    {id:"d1u7-l6-x2", after:1, type:"sort", q:"Can eye-tracking show this by itself?", buckets:["Yes","Not by itself"], items:[
      {t:"Which parts of a page most participants never looked at", b:0, why:"Empty areas on a heatmap show this."},
      {t:"Why people looked at the photo first", b:1, why:"You need interviews or other methods for reasons."},
      {t:"Whether readers understood the price", b:1, why:"Looking at a price doesn’t mean understanding it."},
      {t:"The order in which one person looked at the parts", b:0, why:"A gaze plot shows this."},
      {t:"That a pattern on news sites also holds for posters", b:1, why:"Results apply to the kind of page and task studied."}
    ]},
    {id:"d1u7-l6-x3", after:2, type:"mcq", q:"According to NN/g’s 2017 report, when does the F-pattern appear?", options:[
      {t:"On weakly formatted pages that people skim", ok:true, why:"The report found the F when the page has little formatting, the reader wants to be quick, and the reader isn’t committed to reading every word."},
      {t:"On every page, for every reader, in every language", why:"It depends on the page, the reader and the task; it is mirrored in right-to-left languages."},
      {t:"Only on paper, never on screens", why:"The studies were of web pages, on computers and phones."},
      {t:"Only when a page follows a 12-column grid", why:"The grid is not one of the conditions."}
    ]},
    {id:"d1u7-l6-x4", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="10" y="8" width="150" height="130" stroke-width="2"/><rect class="d-softf" x="20" y="18" width="130" height="4"/><rect class="d-softf" x="20" y="26" width="130" height="4"/><rect class="d-softf" x="20" y="34" width="130" height="4"/><rect class="d-softf" x="20" y="42" width="130" height="4"/><rect class="d-softf" x="20" y="50" width="130" height="4"/><rect class="d-softf" x="20" y="58" width="130" height="4"/><rect class="d-softf" x="20" y="66" width="130" height="4"/><rect class="d-softf" x="20" y="74" width="130" height="4"/><rect class="d-softf" x="20" y="82" width="130" height="4"/><rect class="d-softf" x="20" y="90" width="130" height="4"/><rect class="d-softf" x="20" y="98" width="130" height="4"/><rect class="d-softf" x="20" y="106" width="100" height="4"/><rect class="d-panel" x="180" y="8" width="150" height="130" stroke-width="2"/><rect class="d-inkf" x="190" y="16" width="90" height="8"/><rect class="d-softf" x="190" y="28" width="130" height="4"/><rect class="d-softf" x="190" y="36" width="110" height="4"/><rect class="d-inkf" x="190" y="54" width="70" height="8"/><rect class="d-softf" x="190" y="66" width="130" height="4"/><rect class="d-softf" x="190" y="74" width="120" height="4"/><rect class="d-inkf" x="190" y="92" width="80" height="8"/><rect class="d-softf" x="190" y="104" width="130" height="4"/><rect class="d-softf" x="190" y="112" width="90" height="4"/><text x="85" y="156" text-anchor="middle" font-weight="bold">A</text><text x="255" y="156" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two pages with the same amount of text. A is one long block with no headings. B is split into three short sections, each with a bold subheading.", q:"Which page is more likely to support the layer-cake pattern of scanning?", options:[
      {t:"A", why:"A wall of text with no headings invites the F-pattern."},
      {t:"B", ok:true, why:"Clear subheadings let the eye jump from heading to heading."}
    ]},
    {id:"d1u7-l6-x5", after:3, type:"mcq", q:"In NN/g’s 2018 study, about how much viewing time was on the first screen of a web page, before scrolling?", options:[
      {t:"About 57%", ok:true, why:"About 74% was on the first two screens."},
      {t:"About 10%", why:"Attention is much higher at the top."},
      {t:"100%: people almost never scroll", why:"People do scroll; attention drops as they go."},
      {t:"About 30%", why:"The share was much higher."}
    ]},
    {id:"d1u7-l6-x6", after:4, type:"mcq", q:"Which statement about the Z-pattern and the Gutenberg diagram is most accurate?", options:[
      {t:"They are rules of thumb, not research findings", ok:true, why:"Neither shape comes from modern eye-tracking. Universal Principles of Design says the Gutenberg diagram only fits evenly spread content, such as a page of text."},
      {t:"They were discovered by modern eye-tracking studies of web pages", why:"They are older rules of thumb, not eye-tracking results."},
      {t:"They prove that every poster should be laid out in a Z", why:"No evidence supports such a rule."},
      {t:"They only apply to pages in right-to-left languages such as Arabic and Hebrew", why:"They were described for left-to-right pages."}
    ]},
    {id:"d1u7-l6-x7", after:5, type:"mcq", q:"A manga volume is printed with vertical Japanese text. Where does a reader start on a spread?", options:[
      {t:"At the top right", ok:true, why:"Vertical columns are read from the top, starting with the rightmost column."},
      {t:"At the top left", why:"That is where left-to-right pages start."},
      {t:"At the bottom left", why:"No common script starts there."},
      {t:"In the center of the page", why:"Reading starts at a corner set by the script’s direction."}
    ]},
    {id:"d1u7-l6-x8", after:9, type:"order", q:"Put the steps of a pointing test in order.", items:[
      {t:"Write down the order you want people to see things", why:"Decide your intended path first."},
      {t:"Show the design for five seconds, then hide it", why:"A short look shows what stands out."},
      {t:"Ask the person to point to what they saw first, second and third", why:"Their order is the result."},
      {t:"Compare their order with yours and adjust the hierarchy", why:"Differences show what to change."}
    ]},
    {id:"d1u7-l6-x9", after:12, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="95" y="8" width="150" height="120" stroke-width="2"/><rect class="d-inkf" x="105" y="18" width="40" height="12"/><rect class="d-softf" x="160" y="21" width="76" height="6"/><rect class="d-soft" x="105" y="40" width="58" height="56" stroke-width="1.5"/><rect class="d-inkf" x="172" y="44" width="64" height="9"/><rect class="d-softf" x="172" y="60" width="64" height="4"/><rect class="d-softf" x="172" y="68" width="50" height="4"/><rect class="d-sage" x="172" y="80" width="40" height="14" rx="7" stroke-width="1.5"/></svg>', alt:"A web page with a logo block at the top left, a menu bar at the top right, a photo on the left and, on the right, a heading, two lines of text and a small rounded button.", q:"You make the right-to-left version of this page. Which change is correct?", options:[
      {t:"Mirror the positions, but don’t flip the photo", ok:true, why:"Mirror the positions; keep the photo’s own direction."},
      {t:"Flip the whole page like a mirror image, photo and logo letters too", why:"Flipping photos and logo letters changes real things."},
      {t:"Keep everything where it is, and only translate the words", why:"Right-to-left readers start at the right, so the layout should follow."},
      {t:"Turn all the text into vertical columns", why:"Arabic is written horizontally, right to left."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Test something real", how:["Run a pointing test on something you made: a flyer, a slide or a post.","Change one thing so that the first look goes where you want it."]},
     {t:"Check a claim", how:["Find a design article or post that says “people read in an F” or “use the Z-pattern”.","Write one sentence about what the research really says, and what kind of page it studied."]},
     {t:"Reflect", how:["Did anything in the research surprise you?","Where in daily life do you scan, and where do you read every word?"]}
   ], proof:"Notes from a pointing test, a saved booking screen with a clear path and two sketches of a page in both reading directions."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Its part on hierarchy shows how size and weight build a reading order."}],
   sources:[
     {t:"Nielsen Norman Group: F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Pernice, 2017)", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"},
     {t:"Nielsen Norman Group: The Layer-Cake Pattern of Scanning Content on the Web (Pernice, 2019)", url:"https://www.nngroup.com/articles/layer-cake-pattern-scanning/"},
     {t:"Nielsen Norman Group: Horizontal Attention Leans Left (Fessenden, 2017)", url:"https://www.nngroup.com/articles/horizontal-attention-leans-left/"},
     {t:"Nielsen Norman Group: Scrolling and Attention (Fessenden, 2018)", url:"https://www.nngroup.com/articles/scrolling-and-attention/"},
     {t:"Lidwell, The Pocket Universal Principles of Design: Gutenberg Diagram (O’Reilly preview)", url:"https://www.oreilly.com/library/view/the-pocket-universal/9781627883665/xhtml/ch064.html"}
   ]
  },
  /* ===================== LESSON 7 · Images and text together ===================== */
  {id:"d1u7-l7", title:"Images and text together", minutes:65,
   hook:{q:"In a 2010 eye-tracking study of websites, which pictures did people mostly ignore?", options:["Decorative stock photos that added no information","Photos of the products being sold","Photos of the real people who worked at the company"], answer:0,
     reveal:"**Decorative filler.** Jakob Nielsen of the Nielsen Norman Group reported that people looked closely at pictures that carried information, such as products and real staff. They skipped pictures that were only there to decorate. A picture earns its space by saying something. This lesson is about placing pictures and words so they work as a team."},
   goals:[
     "Place pictures on a grid and line up their edges with the text",
     "Write and place captions that stay close to their pictures",
     "Put text on a picture so that it stays readable",
     "Use the direction of a picture to lead the eye"
   ],
   learn:[
    {h:"What the picture is for", body:[
      {lead:"A picture is often the first thing people see on a page. Make sure it deserves that attention."},
      "In a page layout, a picture can do several jobs: show the real thing (a product, a place, a person), set a mood, explain something, or simply catch the eye. Unit 8 is about images themselves. This lesson is about how pictures and text share a page.",
      "Eye-tracking gives one clear hint. In 2010, Jakob Nielsen reported that people looked at pictures that carried information, such as product photos and photos of real staff. They ignored generic stock photos used to “jazz up” a page. A picture that only decorates takes space and attention away from the content.",
      {key:"Choose pictures that carry information. Then give the most important picture the most space."}
    ]},
    {h:"Pictures on the grid", body:[
      "Pictures follow the grid like text does. Their edges line up with column lines, and their size says how important they are: a picture over 4 columns says more than one over 1.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="6" y="8" width="76" height="100" stroke-width="2"/><rect class="d-soft" x="12" y="14" width="64" height="40" stroke-width="1.5"/><rect class="d-inkf" x="12" y="60" width="50" height="8"/><rect class="d-softf" x="12" y="74" width="64" height="4"/><rect class="d-softf" x="12" y="82" width="50" height="4"/><rect class="d-panel" x="90" y="8" width="76" height="100" stroke-width="2"/><rect class="d-soft" x="96" y="14" width="30" height="60" stroke-width="1.5"/><rect class="d-inkf" x="132" y="14" width="28" height="8"/><rect class="d-softf" x="132" y="28" width="28" height="4"/><rect class="d-softf" x="132" y="36" width="28" height="4"/><rect class="d-softf" x="132" y="44" width="22" height="4"/><rect class="d-panel" x="174" y="8" width="76" height="100" stroke-width="2"/><rect class="d-soft" x="174" y="8" width="76" height="100" stroke-width="1.5"/><rect class="d-inkf" x="182" y="78" width="60" height="22"/><rect class="d-panel" x="258" y="8" width="76" height="100" stroke-width="2"/><rect class="d-soft" x="258" y="8" width="76" height="58" stroke-width="1.5"/><rect class="d-inkf" x="264" y="72" width="50" height="8"/><rect class="d-softf" x="264" y="86" width="64" height="4"/><rect class="d-softf" x="264" y="94" width="50" height="4"/><text class="s" x="44" y="126" text-anchor="middle">Above</text><text class="s" x="128" y="126" text-anchor="middle">Beside</text><text class="s" x="212" y="126" text-anchor="middle">Text on</text><text class="s" x="212" y="140" text-anchor="middle">a panel</text><text class="s" x="296" y="126" text-anchor="middle">Edge to edge</text><text class="s" x="170" y="184" text-anchor="middle">Four ways to combine one picture with a headline and text</text></svg>', alt:"Four small pages. In the first, a picture is above a headline and text. In the second, a tall picture is beside a narrow text column. In the third, the picture fills the page and the headline is on a dark panel near the bottom. In the fourth, the picture runs to the top and side edges, with the headline and text below it.", cap:"One picture, four arrangements."},
      {list:[
        "**Crop to fit the grid.** A picture’s shape, its [[aspect-ratio|aspect ratio]], should match the space you give it. Crop it rather than stretching it. A stretched photo makes faces and buildings look wrong.",
        "**Line up edges.** The top of a picture can line up with the top of a text column, and its side with a column line.",
        "**One big picture beats many small ones** when one image tells the story. Many small pictures suit a catalog or a set of steps.",
        "**Keep text wrap simple.** When text flows around a picture ([[text-wrapping|text wrapping]]), keep the lines long enough to read: about 30 characters or more. Avoid wrapping text around odd shapes, where every line starts at a different place."
      ]}
    ]},
    {h:"Captions", body:[
      "A **[[caption|caption]]** is the text that explains a picture. Readers who look at a picture often read its caption next, so captions are worth writing well.",
      {list:[
        "**Keep it close.** By [[proximity-principle|proximity]], a caption belongs to the picture it touches. Put it right under the picture or beside it, with a small gap. A caption far away, or closer to a different picture, causes confusion.",
        "**Line it up.** Make the caption the same width as the picture, or put it in a narrow side column next to the picture, starting at the picture’s top.",
        "**Make it look different from the body** but quieter: smaller, or a different weight or color, still with enough contrast.",
        "**Say something useful:** who or what is shown, where, and why it matters. Add the photographer or the license if the picture needs credit."
      ]},
      {ex:"Weak: “Photo 1.”\nWeak: “A street.”\nBetter: “Volunteers water young plane trees on Station Road in May. Trees need about 50 liters a week in their first two summers.”", label:"Worked example"}
    ]},
    {h:"Four ways to combine", body:[
      {h:"Your turn 1"},
      "On paper, draw four small portrait pages, each about the size of a playing card. In each, combine the same content in a different way:",
      {list:["one photo of a market stall","the headline “Saturday market is back”","three lines of text","a short caption"]},
      {ol:[
        "Page 1: the photo above the headline and the text.",
        "Page 2: the photo beside the text, in a two-column layout.",
        "Page 3: the photo fills the page, with the headline on a plain panel.",
        "Page 4: your own idea, such as the photo running off one edge.",
        "In every version, put the caption where it clearly belongs to the photo. Star the version you like best, and write why."
      ]},
      "Notes on each arrangement are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Arrangement","Strong point","Watch out for"],["Photo above","Clear, simple order: picture, then words","The headline can feel far from the top"],["Photo beside","Picture and text side by side, each with its own column","Text columns must stay wide enough to read"],["Photo fills the page","Strong mood, like a poster or a cover","Text needs a calm area or a panel"],["Photo off one edge","Feels bigger than the page","Don’t cut off faces or key details"]]},
      "In each version, the caption should touch its photo: under it, or beside it at the top. If your caption ended up closer to the headline than to the photo, move it."
    ]},
    {h:"Text on pictures", body:[
      "Putting words on a photo is popular and risky. A photo has light and dark areas, so words that are readable on one part may disappear on another. The contrast rules from Unit 4 still apply: 4.5 : 1 for small text, 3 : 1 for large text.",
      "Ways to keep the words readable:",
      {list:[
        "**Use a calm area** of the photo: sky, a wall, a dark shadow. Test the busiest spot behind the letters, not the average.",
        "**Add a panel:** a solid shape behind the words, in a color from the page.",
        "**Add a [[scrim|scrim]]:** a see-through dark or light layer, or a fade, over part of the photo, so the words have an even background.",
        "**Make the text bigger and bolder**, so it needs less contrast and survives small changes in the background."
      ]},
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-soft" x="10" y="8" width="150" height="120" stroke-width="1.5"/><path class="d-inkf" d="M10 128 L40 80 L60 100 L90 60 L120 100 L160 70 V128 Z" opacity="0.5"/><text x="85" y="96" text-anchor="middle" font-weight="bold">Hard to read</text><rect class="d-soft" x="180" y="8" width="150" height="120" stroke-width="1.5"/><path class="d-inkf" d="M180 128 L210 80 L230 100 L260 60 L290 100 L330 70 V128 Z" opacity="0.5"/><rect class="d-panel" x="188" y="80" width="134" height="30" stroke-width="1.5"/><text x="255" y="100" text-anchor="middle" font-weight="bold">On a panel</text><text x="85" y="150" text-anchor="middle" font-weight="bold">Straight on the photo</text><text x="255" y="150" text-anchor="middle" font-weight="bold">With a panel</text></svg>', alt:"Two copies of the same picture of hills. On the left, the words Hard to read are placed over the edge of the hills, half on light and half on dark areas. On the right, the words are on a solid plain panel and are easy to read.", cap:"A solid panel gives the words one even background."},
      {warn:"In the Design Lab, the contrast line under **Color** checks text against the page color and any shape behind it. It can’t see pictures. For text on a picture, put a solid shape behind the words: then the number is right. If you make the shape see-through, the number is no longer exact, so also judge by eye and with the Squint test."}
    ]},
    {h:"Pictures have direction", body:[
      "Many pictures point somewhere: a person looks or walks in one direction, a road leads away, an arrow-like shape points. Viewers tend to follow. A face looking toward the headline leads the eye to the headline; a face looking off the page leads the eye away.",
      "There is some evidence for this **[[gaze-cue|gaze cue]]**. In a 2014 study of banner ads, Pitch Sajjacholapunt and Linden Ball tracked the eyes of 72 students. Sometimes a face in the ad looked toward the product and the text. Then people spent more time on that product and text, and recognized the brand better later, than when the face looked straight out. The ads and brands were invented for the study, and the authors note limits, so treat it as a useful hint, not a law.",
      {list:[
        "Place a person so they face into the page, toward the content.",
        "Put the headline where the picture’s lines lead.",
        "Be careful with flipping a photo to change its direction. Flipping reverses any writing, landmarks and faces, and it can make a photo dishonest. Unit 8 covers honest editing."
      ]}
    ]},
    {h:"Words on a photo", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l7-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 2: words on a photo",
       prompt:"The lab opens the Repair Café square post. Make the picture fill the whole post and put the words on it, on a solid panel, so that every line passes the contrast check. Start the panel at the left margin, and line the words up with each other inside it. Save.",
       text:"**Words on a photo.**\n\nThe Repair Café wants a bolder post: the picture fills the whole square, with the words on top.\n\n1. Tap the picture. Set **X** 0, **Y** 0, **Width** 1080 and **Height** 1080.\n2. The text is now on the picture. Tap **＋ Shape** and choose **Box**. Make it about 936 px wide and tall enough to hold the title, the tagline and the date, with some space around them. Place it in the lower half, starting at the left margin (X 72).\n3. Give the box a solid fill, such as the dark green #1D3B3A, and keep **Opacity** at 100%.\n4. Check the order. The lab puts a new shape behind your text by itself, and says so in a short message, so the words should already show on top of the box. **Layers** shows the order: picture at the bottom, then the box, then the words. If the box ever covers the words, tap the box and use **↓ Send backward** one step at a time, and stop as soon as the words show: one step too many puts the box behind the picture, where it seems to disappear. **↑ Bring forward** brings it back.\n5. Move the three text blocks onto the panel, all at the same X, such as X 120, so they line up with each other with some space inside the panel’s left edge. Make the title and the tagline light, such as white or the cream #FBF7F0. Check whether the orange date line still passes on the dark panel.\n6. Tap each text block and check the contrast line under **Color**. Every line must pass.\n7. Turn **Grid** off, so its pink tint doesn’t change the colors, and turn on **Squint test**: can you still see the words as one group? Save.",
       rubric:["The picture fills the whole post","The words are on a solid panel, in the order picture, panel, words","Every text block passes the contrast check","The panel starts at the left margin, and the words line up with each other inside it","With the Squint test on, the words read as one group","I saved a version"]},
      "If the panel hides the picture too much, make it smaller, but keep all the words on it. You can also use a photo of your own: tap **📷 Your photo**, make it fill the square, and choose **Fill the frame** under **Crop**, so it is cropped, not stretched. Then use **Zoom photo** and **Position X** and **Y** (or **✋ Drag photo in frame**) to keep the main subject away from the panel. **Reset crop** starts again. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Picture: 0, 0, 1080 × 1080, the waves pattern.\nPanel: Box, X 72, Y 560, 936 × 400, fill #1D3B3A, opacity 100%. Layers from bottom: picture, panel, then the three text blocks.\nTitle “Repair Café”: X 120, Y 600, 110 px, #FBF7F0. Contrast about 11 : 1.\nTagline: X 120, Y 740, 46 px, #FBF7F0.\nDate line: X 120, Y 880, 34 px, kept in the post’s orange #E07A4D. Contrast about 4.1 : 1.", label:"Model answer to Your turn 2"},
      "The panel gives the words one even background, so the contrast numbers are true and the text reads at a glance. The orange date line passes only because 34 px counts as large text, which needs 3 : 1. At a smaller size it would need 4.5 : 1 and fail; the picture’s yellow, #F2B84B, would then be a safer choice at about 6.8 : 1. If you chose a see-through panel, compare it with the Squint test: the words must still stand out clearly over the busiest part of the picture."
    ]},
    {h:"Write two captions", body:[
      {h:"Your turn 3"},
      "Write a caption for each of these two pictures, and decide where it goes.",
      {list:[
        "**Picture A:** a wide photo, across the full width of a newsletter page. On a footbridge over a small river, three volunteers in work gloves are fixing a wooden railing. One of them, Thandiwe Mokoena, is holding a drill. The photo was taken by Farid Rahimi on April 12.",
        "**Picture B:** a small, square photo in the right column of a page, beside an article about a seed library. It shows a wooden cabinet with dozens of labeled paper envelopes in small drawers."
      ]},
      {ol:[
        "For each picture, write one or two sentences: who or what, where, and why it matters to the story.",
        "Add a credit for Picture A.",
        "Decide where each caption goes: under the picture, or beside it. Write one reason."
      ]},
      "Model captions are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Picture A, under the photo, the full width of the photo or in a narrower column starting at its left edge:\n“Volunteer Thandiwe Mokoena replaces a railing on the Mill Stream footbridge. The bridge reopened after two weekends of repairs. Photo: Farid Rahimi.”\n\nPicture B, under the photo, the same width as the photo:\n“The seed library’s cabinet: each envelope holds seeds saved by a local gardener, free to borrow.”", label:"Model captions"},
      "Each caption says more than the picture shows: the name, the place, the result, what the envelopes are for. The credit goes at the end of the caption, in the same style. A caption beside Picture B would make the narrow column even narrower, so under it works better. The bridge’s name and the repair details in the model are made up; in real work, take them from the story or ask the photographer, and never guess."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Decorative stock photos that say nothing","Pictures that show the real thing"],["Stretching a photo to fit a space","Crop it to the right shape"],["A caption far from its picture","Under or beside it, with a small gap"],["Words on a busy part of a photo","Use a calm area, a panel or a scrim"],["Trusting the lab’s contrast number for text on a picture","Put a solid shape behind the words"],["A face looking off the page, away from the headline","Let the picture lead toward the content"],["Text wrapped tightly around an odd shape","Keep wrapped lines long and their starts even"]]}
    ]},
    {h:"Key words", body:[
      {terms:["caption","aspect-ratio","text-wrapping","scrim","gaze-cue","proximity-principle"]},
      "Read more: [Photos as Web Content](https://www.nngroup.com/articles/photos-as-web-content/) from the Nielsen Norman Group."
    ]}
   ],
   try:[
    {id:"d1u7-l7-x1", after:0, type:"mcq", q:"A bakery’s website shows a generic stock photo of people laughing at a table. What does the 2010 NN/g finding suggest?", options:[
      {t:"Many will skip it; show the real bread", ok:true, why:"People looked at information-carrying pictures and ignored decorative filler."},
      {t:"It is the best choice, because people always look at faces first", why:"Faces draw the eye, but generic filler was often ignored in the study."},
      {t:"Pictures of any kind make no difference to what people look at on websites", why:"Information-carrying pictures got close attention."},
      {t:"It doesn’t matter, as long as the photo is large", why:"Size can’t make a filler photo informative."}
    ]},
    {id:"d1u7-l7-x2", after:1, type:"mcq", q:"A photo is 3 : 2, but the space on the grid is square. What should the designer do?", options:[
      {t:"Crop the photo to a square", ok:true, why:"Cropping keeps the photo’s proportions true."},
      {t:"Stretch the photo until it is square", why:"Stretching distorts faces and buildings."},
      {t:"Leave the photo off the grid", why:"Pictures should follow the grid too."},
      {t:"Make the grid follow the photo on this page only", why:"The grid stays the same across pages."}
    ]},
    {id:"d1u7-l7-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="95" y="8" width="150" height="150" stroke-width="2"/><rect class="d-soft" x="107" y="18" width="60" height="46" stroke-width="1.5"/><rect class="d-soft" x="173" y="18" width="60" height="46" stroke-width="1.5"/><rect class="d-softf" x="107" y="70" width="60" height="4"/><rect class="d-softf" x="173" y="98" width="60" height="4"/><rect class="d-softf" x="107" y="110" width="126" height="4"/><rect class="d-softf" x="107" y="118" width="126" height="4"/><rect class="d-softf" x="107" y="126" width="100" height="4"/><text class="s" x="137" y="88" text-anchor="middle">cap 1</text><text class="s" x="203" y="88" text-anchor="middle">cap 2</text></svg>', alt:"A page with two photos side by side. Caption 1 is right under the left photo. Caption 2 is much lower, just above the body text, far from the right photo.", q:"Which caption is placed well?", options:[
      {t:"Caption 1", ok:true, why:"It touches its photo, so it clearly belongs to it."},
      {t:"Caption 2", why:"It is far from its photo and close to the body text."},
      {t:"Both", why:"Caption 2 is too far from its photo."},
      {t:"Neither", why:"Caption 1 is right under its photo."}
    ]},
    {id:"d1u7-l7-x4", after:2, type:"sort", q:"Is each caption useful or weak?", buckets:["Useful","Weak"], items:[
      {t:"“Photo 3.”", b:1, why:"It says nothing about the picture."},
      {t:"“Students from four countries cook together at the spring festival, Hall B.”", b:0, why:"It says who, what and where."},
      {t:"“A picture of some people.”", b:1, why:"The reader can already see that."},
      {t:"“The new ramp at the library entrance opened in March. Photo: Mateo Silva.”", b:0, why:"It says what and when, and it gives a credit."}
    ]},
    {id:"d1u7-l7-x9", after:5, type:"match", q:"Match each problem to the best fix.", pairs:[
      ["White words cross light and dark parts of a photo","Put a solid panel behind the words","One even background makes the words readable."],
      ["A square space, but the photo is 3 : 2","Crop the photo to a square","Cropping keeps the proportions true."],
      ["A caption is closer to the body text than to its photo","Move it right under the photo","Proximity shows which picture it belongs to."],
      ["Text wraps around a round photo, with lines of 12 characters","Wrap around a simple box, with longer lines","Short, uneven lines are hard to read."]
    ]},
    {id:"d1u7-l7-x5", after:5, type:"mcq", q:"White words are on a photo with a pale sky on one side and dark trees on the other. What is the most reliable fix?", options:[
      {t:"Put a solid dark panel behind the words", ok:true, why:"The panel gives the words one even background."},
      {t:"Make the words a little thinner and lighter", why:"Thinner text needs even more contrast."},
      {t:"Check the contrast against the dark trees only", why:"Test the busiest, lightest spot behind the letters."},
      {t:"Add a second color to every other word", why:"That doesn’t fix the background."}
    ]},
    {id:"d1u7-l7-x6", after:5, type:"mcq", q:"In the Design Lab, your text is on a picture with no shape behind it. The contrast line says it passes. What should you do?", options:[
      {t:"Don’t trust it: the check can’t see pictures", ok:true, why:"It compares the text with the page color and shapes only."},
      {t:"Trust it: the lab checks every pixel of the picture", why:"It doesn’t check pictures."},
      {t:"Make the picture smaller until the number changes", why:"The number doesn’t look at the picture at all."},
      {t:"Nothing: contrast rules don’t apply to text on photos", why:"They apply to all text."}
    ]},
    {id:"d1u7-l7-x7", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="10" y="8" width="150" height="120" stroke-width="2"/><circle class="d-soft" cx="130" cy="50" r="18" stroke-width="1.5"/><path class="d-ink" d="M113 46 L102 44" stroke-width="2"/><rect class="d-inkf" x="20" y="40" width="70" height="10"/><rect class="d-softf" x="20" y="58" width="70" height="4"/><rect class="d-panel" x="180" y="8" width="150" height="120" stroke-width="2"/><circle class="d-soft" cx="300" cy="50" r="18" stroke-width="1.5"/><path class="d-ink" d="M317 46 L328 44" stroke-width="2"/><rect class="d-inkf" x="190" y="40" width="70" height="10"/><rect class="d-softf" x="190" y="58" width="70" height="4"/><text x="85" y="148" text-anchor="middle" font-weight="bold">A</text><text x="255" y="148" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two pages, each with a headline on the left and a simple head on the right. In A, a short line shows the head looking left, toward the headline. In B, the head looks right, off the page.", q:"In which layout is the person’s gaze more likely to lead viewers to the headline?", options:[
      {t:"A", ok:true, why:"The face looks toward the headline, and viewers tend to follow a gaze."},
      {t:"B", why:"The face looks off the page, leading the eye away from the content."}
    ]},
    {id:"d1u7-l7-x8", after:6, type:"mcq", q:"What did the 2014 banner-ad study by Sajjacholapunt and Ball find?", options:[
      {t:"A face looking at the product drew eyes to it", ok:true, why:"People spent more time on the product and its text, and they recognized the brand better later."},
      {t:"A face looking straight at the viewer always sells more", why:"The study measured looking and memory, not sales. A face looking straight out did less for the product than a face looking at it."},
      {t:"Faces in banner ads make no difference at all to where people look", why:"Where the face looked changed where people looked, so the faces did make a difference."},
      {t:"It proved that every ad must show a face", why:"It was one study with invented brands and stated limits."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Improve a post or flyer", how:["Find a post, flyer or slide with text on a photo.","Check the busiest spot behind the words. Add a panel or move the words to a calm area if needed."]},
     {t:"Caption your photos", how:["Choose three photos you might share: from an event, a trip or a project.","Write a useful caption for each: who or what, where, and why it matters."]},
     {t:"Reflect", how:["Which pictures do you look at on websites, and which do you skip?","Did the gaze study change how you will place photos of people?"]}
   ], proof:"Four thumbnail arrangements, a saved post with words on a panel and two written captions."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Its parts on proximity and alignment apply to captions and pictures."}],
   sources:[
     {t:"Nielsen Norman Group: Photos as Web Content (Nielsen, 2010)", url:"https://www.nngroup.com/articles/photos-as-web-content/"},
     {t:"Sajjacholapunt and Ball (2014), The influence of banner advertisements on attention and memory: human faces with averted gaze can enhance advertising effectiveness (Frontiers in Psychology)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3941030/"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"}
   ]
  },
  /* ===================== LESSON 8 · Many pages, one design ===================== */
  {id:"d1u7-l8", title:"Many pages, one design", minutes:70,
   hook:{q:"In a printed book in English, are the odd-numbered pages on the left or on the right?", options:["On the right","On the left","It changes from book to book"], answer:0,
     reveal:"**On the right.** Page 1 is a right-hand page, so every odd page is on the right and every even page on the left. Books in Arabic, Hebrew or vertical Japanese open the other way, so there it is reversed. Details like this matter as soon as a design has more than one page. This lesson is about keeping many pages consistent: what repeats, where it goes, and how tools help."},
   goals:[
     "Decide what stays the same on every page and what changes",
     "Place running heads and page numbers on left and right pages",
     "Use master pages, text styles and templates to keep pages consistent",
     "Write a short spec and build a two-page newsletter from one template"
   ],
   learn:[
    {h:"One design, many pages", body:[
      {lead:"A reader learns how your first page works. On every page after it, they expect the same."},
      "Some designs have many pages: a booklet, a report, a menu, a slide deck or a website. The reader learns where things are on page 1: the page number, the section name, the style of the headings. If page 7 does it differently, they have to learn again, and the set no longer feels like one thing. Unit 3 called this [[design-repetition|repetition]] and [[design-unity|unity]].",
      {table:[["Stays the same on every page","Changes from page to page"],["Format and margins","The words and pictures"],["The grid","Which modules or columns each block uses"],["Running heads and page numbers, and their position","The number itself and the section name"],["Text styles: headings, body, captions","How many headings and pictures a page has"],["Colors and the way pictures are treated","The pictures themselves"]]},
      "Consistency doesn’t mean that every page looks the same. A magazine has many different layouts, but all of them use the same grid, the same styles and the same small repeated parts."
    ]},
    {h:"Left pages and right pages", body:[
      "In a bound document, the right-hand page is the **recto** and the left-hand page is the **verso** ([[recto-verso|recto and verso]]). In a book read from left to right, page 1 is a recto, so odd pages are on the right and even pages on the left.",
      {fig:'<svg viewBox="0 0 340 186"><rect class="d-panel" x="20" y="10" width="150" height="150" stroke-width="2"/><rect class="d-panel" x="170" y="10" width="150" height="150" stroke-width="2"/><rect class="d-softf" x="44" y="34" width="110" height="100"/><rect class="d-softf" x="186" y="34" width="110" height="100"/><text class="s" x="44" y="26">Running head</text><text class="s" x="296" y="26" text-anchor="end">Section name</text><text x="32" y="152" font-weight="bold">12</text><text x="308" y="152" text-anchor="end" font-weight="bold">13</text><text class="s" x="95" y="178" text-anchor="middle">verso (left, even)</text><text class="s" x="245" y="178" text-anchor="middle">recto (right, odd)</text></svg>', alt:"A two-page spread. The left page is page 12, with its number at the bottom outside corner, on the left, and a running head at the top left. The right page is page 13, with its number at the bottom outside corner, on the right, and the section name at the top right. The text blocks are mirrored, with narrow inside margins.", cap:"A spread: page numbers and running heads are at the outside corners, mirrored."},
      "Because the pages face each other, many parts are **mirrored**: inside and outside margins swap, and page numbers usually go at the outside corners, where a thumb flipping through the pages can see them. In books read from right to left, such as Arabic, Hebrew, and Japanese books set vertically, the binding is on the right, so everything swaps again."
    ]},
    {h:"Parts that repeat", body:[
      "Small repeated parts help readers find their way:",
      {list:[
        "A **[[running-head|running head]]** is a line at the top of every page with the name of the publication, the chapter or the section. A **running foot** does the same at the bottom.",
        "A **[[folio|folio]]** is the page number. Some designers combine it with the running head or the running foot.",
        "**Rules, colors and markers:** a thin line under the running head, a colored tab at the edge for each section, a small icon for each kind of article."
      ]},
      "Screens have their own repeated parts: the header with the logo and menu, and the footer with contact details. They work the same way. If they change position from page to page, people get lost.",
      {tip:"Running heads and folios are usually small and quiet, like captions. They help people find their place; they are not the message. Keep them out of the way of the main text and inside the safe area of the page."}
    ]},
    {h:"Master pages, styles and templates", body:[
      "Layout apps make consistency easier with three tools:",
      {list:[
        "**[[master-page|Master pages]].** A master page holds everything that repeats: the grid, the running head, the page number, the rules. Every page based on it shows those things, and a page-number marker fills in the right number by itself. Change the master, and every page changes. Scribus, a free layout app that needs a computer, calls them master pages; recent versions of Adobe InDesign call them parent pages. Presentation apps have the same idea as the [[slide-master|slide master]].",
        "**Text [[style|styles]].** A paragraph style is a named set of settings, such as “Heading”, “Body” or “Caption”. Apply it instead of setting each paragraph by hand. Change the style once, and every paragraph that uses it changes.",
        "**[[template|Templates]].** A template is a starting document with the format, grid, master pages and styles already set, so each new issue or report starts the same way."
      ]},
      "Word processors such as LibreOffice Writer have page styles and paragraph styles too, so a long report can be consistent without a layout app."
    ]},
    {h:"Audit a set of pages", body:[
      {h:"Your turn 1"},
      "Choose a real document with at least four pages or screens: a brochure, a report, a restaurant menu, a slide deck, or three pages of one website.",
      {ol:[
        "List what repeats on every page: running heads, page numbers, logo, colors, heading styles.",
        "For a printed document, check the page numbers: are they on the outside corners of left and right pages?",
        "Find three inconsistencies: something that moved, changed size or changed style without a reason.",
        "For each one, write what the rule should be."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What audits often find.**",
      {list:[
        "Page numbers that jump from the bottom center to a corner on some pages, often after someone copied pages from another file.",
        "Headings that are bold on some pages and colored on others, because they were formatted by hand instead of with a style.",
        "Pictures with different corners or borders: some rounded, some square.",
        "On slides: the title in a slightly different place on each slide, so the title “jumps” when you click through.",
        "On websites: a menu that changes order or wording between pages."
      ]},
      "Each one has the same fix. Decide the rule once and write it down. Then use a master, a style or a template, so the rule is applied the same way everywhere."
    ]},
    {h:"Write the rules down", body:[
      "Before building many pages, write a short **spec**, a list of the rules. It helps you, and anyone who works on the pages after you.",
      {ex:"The Elm Street News: spec\nFormat: A4, portrait. Margins 36 pt. Grid: 6 columns, gutter 12, baseline 12.\nRunning head: “The Elm Street News · Spring issue”, Inter 9 pt, gray #555555, at the top margin, with a 1-pt line under it across all 6 columns.\nFolio: Inter 9 pt bold, at the bottom margin, on the outside corner: right on odd pages, left on even pages.\nHeadline: Jost 700, 28 pt, line height 1.1, dark green #1D3B3A.\nBody: Open Sans 10 pt, line height 1.2 (12 pt per line), two columns of 3 grid columns.\nCaption: Open Sans 8.5 pt, gray #555555, under the picture, same width.\nPictures: on the grid, square corners, no borders.", label:"Worked example"},
      "Notice that the spec names exact values, not “small” or “a bit bold”. A spec like this is also the start of a design system, which Unit 2 described and Unit 12 comes back to."
    ]},
    {h:"Build a template", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l8-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: build a template",
       prompt:"Build page 1 of a two-page neighborhood newsletter from the spec: a running head with a line under it, a folio, a headline, body text and a picture. Save it as a version named Template.",
       text:"**Build a template.**\n\nUse the spec in the worked example before this task (The Elm Street News). The lab opens a blank A4 page with 6 columns, margins of 36 and gutters of 12.\n\n1. **Running head:** ＋ Text, “The Elm Street News · Spring issue”, Inter 9, gray #555555, at X 36, Y 36, across all 6 columns (Width 523).\n2. **Line:** ＋ Shape, choose **Line**, **↔ Across**, Length 523, Thickness 1, gray, just under the running head (Y about 52).\n3. **Headline:** ＋ Heading, “Street party on June 20”, Jost 700, 28 pt, line height 1.1, at X 36, Y 80.\n4. **Picture:** ＋ Image, X 36, 4 columns wide (Width 345), under the headline.\n5. **Caption:** ＋ Text, a few words about the picture, Open Sans 8.5, gray #555555, Width 345, just under the picture.\n6. **Body:** two ＋ Text blocks, Open Sans 10, line height 1.2, each 3 columns wide (Width 255.5), at X 36 and X 303.5, under the caption. Type or paste a few sentences about a street party.\n7. **Folio:** ＋ Text, “1”, Inter 9 bold, at the bottom right corner inside the margin (right edge at 559, Y about 790). Page 1 is a right-hand page.\n8. Save a version and type **Template** in its name box.",
       rubric:["The running head and the line under it span all 6 columns at the top","The folio “1” is in the bottom right corner, inside the margin","The headline, body, picture and caption follow the spec’s fonts and sizes","Every block starts on a column line","I saved a version named Template"]},
      "To place the folio exactly, set its **Width** to 40, its alignment to **Right**, and **X** to 519 (559 − 40). A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Top: “The Elm Street News · Spring issue”, Inter 9, #555555, X 36, Y 36, Width 523. A gray line, 523 × 1, at Y 52.\nHeadline: “Street party on June 20”, Jost 700, 28 pt, dark green, X 36, Y 80, Width 523.\nPicture: X 36, Y 124, 345 × 230 (4 columns).\nCaption: “Neighbors set up the long table on Elm Street.”, Open Sans 8.5, #555555, X 36, Y 360, Width 345.\nBody: two columns, X 36 and X 303.5, Width 255.5 each, Y 384, Open Sans 10/12.\nFolio: “1”, Inter 9 bold, Width 40, right-aligned, X 519, Y 790.\nSaved as: Template.", label:"Model answer to Your turn 2"},
      "The running head, the line and the folio are the parts that will repeat. The headline, the picture, the caption and the body show the styles that will repeat, even though their words will change on page 2."
    ]},
    {h:"Page 2 from the template", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"layout", task:"d1u7-l8-s2", compare:"d1u7-l8-s1", textLabel:"Your brief", t:"Your turn 3: page 2 from the template",
       prompt:"Start page 2 from your saved Template. Keep the running head, the line and the styles exactly the same. Move the folio to the left corner, because page 2 is a left-hand page, and lay out a new short article in a different arrangement on the same grid. Save.",
       text:"**Page 2 from the template.**\n\n1. When the task opens, use **Start from a saved version…** and choose **Template** from Your turn 2.\n2. Don’t move or restyle the running head or the line.\n3. Change the folio to **2** and move it to the bottom **left** corner: alignment **Left**, X 36. Page 2 is a left-hand page, so its number goes on the outside, on the left.\n4. Replace the headline with “Seed swap at the library” and write a few new sentences in the body.\n5. Change the arrangement, but keep the grid: for example, the picture on the right over 2 columns, and one body column over 4 columns beside it.\n6. Keep the headline, body and caption styles exactly as in the template. Save a version named **Page 2**.",
       rubric:["The running head and the line are in exactly the same place as on page 1","The folio says 2 and is in the bottom left corner","The headline and body use the same styles as page 1","The arrangement is different, but every block is on the 6-column grid","I saved a version named Page 2"]},
      "To compare the two pages, use the **Before and after** panel that opens by itself in this task: it shows your Template beside page 2. (**Compare with…** lists only the versions saved in this task, so Template isn’t there.) The repeated parts should not move at all when you drag the wipe. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Running head and line: unchanged.\nHeadline: “Seed swap at the library”, Jost 700, 28 pt, X 36, Y 80.\nBody: one column, X 36, Width 345 (4 columns), Open Sans 10/12.\nPicture: X 392.7, Width 166.3 (2 columns), top level with the body.\nCaption: Open Sans 8.5, gray, under the picture, Width 166.3.\nFolio: “2”, Inter 9 bold, left-aligned, X 36, Y 790.", label:"Model answer to Your turn 3"},
      "In the compare wipe, the running head, the line and the headline’s position stay still, while the content below changes. That is the feeling of a consistent publication: the frame is fixed, and the content moves inside it. In a layout app with master pages, the running head and folio would come from the master automatically, and the number would update by itself."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Formatting each heading by hand","Use paragraph styles"],["Page numbers in a different place on some pages","Put them on a master page"],["Odd page numbers on left-hand pages","In left-to-right books, odd pages are on the right"],["Every page with the same layout","Same grid and styles, different arrangements"],["Running heads as big as headlines","Keep them small and quiet"],["No written rules","Write a short spec with exact values"]]}
    ]},
    {h:"Key words: pages and their parts", body:[
      {terms:["recto-verso","running-head","folio","master-page"]}
    ]},
    {h:"Key words: tools for consistency", body:[
      {terms:["style","template","slide-master"]},
      "Optional, needs a computer: [Scribus](https://www.scribus.net/), a free and open-source layout app with master pages and paragraph styles."
    ]}
   ],
   try:[
    {id:"d1u7-l8-x1", after:0, type:"sort", q:"In a magazine, what should usually stay the same from page to page?", buckets:["Stays the same","Can change"], items:[
      {t:"The grid and the margins", b:0, why:"They are the frame of every page."},
      {t:"The style of the body text", b:0, why:"Readers expect the same body text throughout."},
      {t:"Which columns a picture spans", b:1, why:"Arrangements vary on the same grid."},
      {t:"The position of the page numbers", b:0, why:"Readers look for them in one place."},
      {t:"The number of pictures on a page", b:1, why:"Content changes from page to page."}
    ]},
    {id:"d1u7-l8-x2", after:1, type:"mcq", q:"In a book in English, page 37 is…", options:[
      {t:"a right-hand page (recto)", ok:true, why:"Odd pages are on the right, because page 1 is a recto."},
      {t:"a left-hand page (verso)", why:"Even pages are on the left."},
      {t:"either side, depending on the printer", why:"The rule is fixed by binding and reading direction."},
      {t:"always the first page of a chapter", why:"Page numbers don’t decide chapters."}
    ]},
    {id:"d1u7-l8-x3", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="20" y="10" width="150" height="120" stroke-width="2"/><rect class="d-panel" x="170" y="10" width="150" height="120" stroke-width="2"/><rect class="d-softf" x="40" y="24" width="114" height="86"/><rect class="d-softf" x="186" y="24" width="114" height="86"/><text x="158" y="124" text-anchor="end" font-weight="bold">8</text><text x="182" y="124" font-weight="bold">9</text></svg>', alt:"A spread with page 8 on the left and page 9 on the right. Both page numbers are at the bottom, next to the spine.", q:"Where would these page numbers usually be easier to find?", options:[
      {t:"At the outside corners", ok:true, why:"Outside corners are visible when you flip through the pages."},
      {t:"Where they are now, beside the spine", why:"Numbers near the spine are hard to see when flipping."},
      {t:"At the top center of both pages", why:"That works, but the outside corners are easiest to see when flipping."},
      {t:"In the middle of the text", why:"That would interrupt reading."}
    ]},
    {id:"d1u7-l8-x4", after:3, type:"match", q:"Match each term to its meaning.", pairs:[
      ["Running head","A repeated line at the top of the pages with a title or section name","It helps readers know where they are."],
      ["Folio","The page number","It is often at an outside corner."],
      ["Master page","A page whose repeated parts appear on every page based on it","Change it once, and all pages change."],
      ["Paragraph style","A named set of text settings applied to many paragraphs","Change it once, and all paragraphs that use it change."]
    ]},
    {id:"d1u7-l8-x5", after:3, type:"mcq", q:"A 40-page report has headings formatted by hand. The client wants all headings dark blue instead of black. What is the best way?", options:[
      {t:"Use a heading paragraph style, then change its color once", ok:true, why:"Styles change every heading at once and keep them consistent."},
      {t:"Change every heading by hand, page by page, and hope none are missed", why:"That is slow, and it is easy to miss one."},
      {t:"Make only the first page’s headings blue", why:"That breaks consistency."},
      {t:"Use a template only for future reports", why:"That doesn’t fix this report."}
    ]},
    {id:"d1u7-l8-x6", after:3, type:"mcq", q:"What is a master page (called a parent page in recent InDesign)?", options:[
      {t:"A page holding parts that repeat on others", ok:true, why:"The grid, the running head, the page number and the rules are set there once, and every page based on it shows them."},
      {t:"The cover of a book or magazine", why:"The cover is a normal page."},
      {t:"The most important page of a document", why:"It is about repeated parts, not importance."},
      {t:"A printed proof that the printer checks and signs before the real print run", why:"That is a proof."}
    ]},
    {id:"d1u7-l8-x7", after:6, type:"mcq", q:"Which line belongs in a design spec?", options:[
      {t:"“Caption: Open Sans 8.5 pt, gray, under the picture”", ok:true, why:"It gives exact values that anyone can apply the same way."},
      {t:"“Captions should be small and nice”", why:"It is too vague to apply the same way twice."},
      {t:"“Make it look professional”", why:"That is a goal, not a rule anyone can follow."},
      {t:"“Use whatever font feels right on the day you make each new page”", why:"That breaks consistency."}
    ]},
    {id:"d1u7-l8-x8", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="10" y="8" width="96" height="120" stroke-width="2"/><rect class="d-inkf" x="18" y="16" width="60" height="8"/><rect class="d-softf" x="18" y="32" width="80" height="60"/><rect class="d-panel" x="122" y="8" width="96" height="120" stroke-width="2"/><rect class="d-inkf" x="140" y="26" width="60" height="8"/><rect class="d-softf" x="130" y="42" width="80" height="60"/><rect class="d-panel" x="234" y="8" width="96" height="120" stroke-width="2"/><rect class="d-inkf" x="242" y="16" width="60" height="8"/><rect class="d-softf" x="242" y="32" width="80" height="60"/><text class="s" x="58" y="144" text-anchor="middle">slide 1</text><text class="s" x="170" y="144" text-anchor="middle">slide 2</text><text class="s" x="282" y="144" text-anchor="middle">slide 3</text></svg>', alt:"Three slides. On slides 1 and 3, the title bar starts at the top left. On slide 2, the title is lower and farther to the right.", q:"What will viewers notice when the presenter clicks from slide 1 to slide 2?", options:[
      {t:"The title jumps to a new place", ok:true, why:"The title moves, so it seems to jump. Use the slide master or a slide layout so titles stay in one place."},
      {t:"Nothing, because each slide is seen on its own", why:"In a deck, viewers see the change as the slides switch."},
      {t:"The colors change", why:"The colors are the same; the position changed."},
      {t:"The slide gets bigger", why:"The format is the same."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix a real document", how:["Take a report, menu or slide deck you made with several pages.","Set up text styles (or slide layouts) for the headings and body, and apply them. Put page numbers in one consistent place."]},
     {t:"Write a mini spec", how:["For something you make often, such as a weekly notice or a set of posts, write five lines of rules with exact values.","Use them the next time you make it."]},
     {t:"Reflect", how:["What was hardest to keep consistent in the past?","Which tool would help you most: styles, a template or a master page?"]}
   ], proof:"Audit notes on a real document, and two saved newsletter pages: Template and Page 2."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Its part on the single-column grid explains why designers plan the two-page spread."}],
   sources:[
     {t:"Scribus (free, open-source page layout)", url:"https://www.scribus.net/"},
     {t:"Adobe Community: Why have master pages in InDesign been renamed to parent pages?", url:"https://community.adobe.com/t5/indesign-discussions/why-have-master-pages-in-indesign-been-renamed-to-parent-pages/td-p/12482637/page/2"}
   ]
  },
  /* ===================== LESSON 9 · Layout for screens: responsive basics ===================== */
  {id:"d1u7-l9", title:"Layout for screens: responsive basics", minutes:65,
   hook:{q:"A website looks great on a laptop. On a phone, the same page shows three tiny columns, and people must zoom and scroll sideways to read. What is missing?", options:["A layout that changes with the width of the screen","A bigger font file","A darker background"], answer:0,
     reveal:"**A layout that responds to the screen.** A paper page has one size. A web page is seen on screens from narrow phones to wide monitors, so its layout must change: columns stack, pictures shrink, menus fold away. This is called responsive design. This lesson shows the layout side of it; Making with Code shows how to build it in CSS."},
   goals:[
     "Explain responsive design: fluid grids, flexible pictures and breakpoints",
     "Describe what usually changes between a phone layout and a wide-screen layout",
     "Plan the order of content when columns stack on a phone",
     "Explain the WCAG reflow rule and why it matters"
   ],
   learn:[
    {h:"Screens come in every width", body:[
      {lead:"Print designers know the size of the page. Screen designers don’t."},
      "A web page may be seen on a phone 360 px wide, a tablet, a laptop or a monitor 2500 px wide. People turn phones sideways, make windows narrow, and zoom in. One fixed layout can’t fit all of them.",
      "**[[responsive|Responsive design]]** means one page whose layout adapts to the screen. The web designer Ethan Marcotte gave it that name in an article in *A List Apart* in 2010. He described three ingredients:",
      {list:[
        "a **[[fluid-grid|fluid grid]]**, whose columns are set as proportions of the screen, so they stretch and shrink;",
        "**flexible images**, which shrink to fit their column instead of overflowing it;",
        "**media queries**, CSS rules that change the layout at certain widths, called [[breakpoint|breakpoints]]."
      ]},
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="8" y="20" width="62" height="130" rx="8" stroke-width="2"/><rect class="d-inkf" x="14" y="30" width="50" height="8"/><rect class="d-soft" x="14" y="44" width="50" height="30" stroke-width="1.5"/><rect class="d-softf" x="14" y="80" width="50" height="4"/><rect class="d-softf" x="14" y="88" width="50" height="4"/><rect class="d-softf" x="14" y="96" width="40" height="4"/><rect class="d-gold" x="14" y="108" width="50" height="16" stroke-width="1"/><rect class="d-panel" x="86" y="30" width="96" height="120" rx="6" stroke-width="2"/><rect class="d-inkf" x="94" y="38" width="80" height="8"/><rect class="d-soft" x="94" y="52" width="80" height="34" stroke-width="1.5"/><rect class="d-softf" x="94" y="92" width="38" height="4"/><rect class="d-softf" x="94" y="100" width="38" height="4"/><rect class="d-softf" x="136" y="92" width="38" height="4"/><rect class="d-softf" x="136" y="100" width="38" height="4"/><rect class="d-gold" x="94" y="112" width="80" height="14" stroke-width="1"/><rect class="d-panel" x="198" y="40" width="134" height="96" rx="4" stroke-width="2"/><rect class="d-inkf" x="206" y="48" width="118" height="8"/><rect class="d-soft" x="206" y="62" width="64" height="40" stroke-width="1.5"/><rect class="d-softf" x="276" y="62" width="48" height="4"/><rect class="d-softf" x="276" y="70" width="48" height="4"/><rect class="d-softf" x="276" y="78" width="40" height="4"/><rect class="d-gold" x="276" y="88" width="48" height="14" stroke-width="1"/><text class="s" x="39" y="170" text-anchor="middle">Phone</text><text class="s" x="39" y="185" text-anchor="middle">1 column</text><text class="s" x="134" y="170" text-anchor="middle">Tablet</text><text class="s" x="134" y="185" text-anchor="middle">2 columns of text</text><text class="s" x="265" y="170" text-anchor="middle">Desktop</text><text class="s" x="265" y="185" text-anchor="middle">picture beside text</text></svg>', alt:"The same page at three widths. On a phone, everything is in one column: header, picture, text, then a button. On a tablet, the picture is full width and the text splits into two columns. On a desktop, the picture is on the left and the text and button on the right.", cap:"One page, three widths. The content stays the same; the arrangement changes."},
      "Making with Code (Unit 3 of that track) shows how to write the CSS. Here you plan the layouts that the code will produce."
    ]},
    {h:"What changes at a breakpoint", body:[
      "When the screen gets narrower, a layout usually changes in a few common ways:",
      {list:[
        "**Columns stack.** Side-by-side columns become one column, one block under another. This is often called **[[reflow|reflow]]**.",
        "**Side areas move.** A side column moves below the main content, or folds into a button.",
        "**The menu folds.** A row of links becomes a single menu button.",
        "**Pictures resize or crop.** A wide banner may be cropped to a taller shape so the important part stays visible.",
        "**Margins and gutters shrink**, and headline sizes may shrink a little. Body text should stay at a comfortable size, about 16 px or more on phones, as Unit 6 explained."
      ]},
      "The grid can change too. Google’s Material Design guidelines have used 4 columns on phones, 8 on tablets and 12 on wide screens, and IBM’s Carbon design system uses 4, 8 and 16. Others, such as the Bootstrap toolkit, keep 12 columns at every width, and a block spans all 12 on a phone. Either way, a block that spans half the width on a desktop spans the full width on a phone.",
      {key:"Keep the content, change the arrangement. The phone version is a new layout of the same content, not a shrunken copy."}
    ]},
    {h:"Content first", body:[
      "When columns stack, they need an order. That order is a decision about priority, and it is best made before any layout:",
      {ol:[
        "List every piece of content on the page.",
        "Put them in order of importance for the person using a phone: what do they need first?",
        "Stack them in that order. On a wide screen, arrange the same pieces side by side."
      ]},
      "This is the idea behind **[[mobile-first|mobile-first]]** design: plan the small screen first, where space forces you to choose, then add arrangements for wider screens.",
      {ex:"Desktop: left column, a list of links | main column, an article | right column, “Upcoming events” and a newsletter sign-up.\nPhone order:\n1 Header with the menu folded into a button\n2 The article’s headline and first paragraphs\n3 The rest of the article\n4 Upcoming events\n5 Newsletter sign-up\n6 The list of links, at the bottom or inside the menu", label:"Worked example"},
      "Don’t hide important content on phones. Many people use only their phone. If something matters, it belongs in the phone layout too, even if it moves further down."
    ]},
    {h:"Reflow and access", body:[
      "Responsive layout is also an accessibility rule. WCAG 2.2 Success Criterion 1.4.10 **Reflow** (level AA) asks that content can be used at a width of **320 CSS pixels** without scrolling in two directions. Parts that need a two-dimensional layout, such as maps, data tables and video, are exceptions.",
      "Why 320? It is the width of a small phone, and it is also what a 1280-pixel window becomes when someone zooms to 400%. People with low vision often zoom far in. If the layout doesn’t reflow, they must scroll sideways on every line.",
      {list:[
        "Let text wrap and blocks stack; don’t fix widths in pixels that are wider than the screen.",
        "Test by zooming your browser to 400% on a computer, or by making the window very narrow.",
        "Let people enlarge text: Unit 6 covered text sizes in relative units."
      ]},
      "Buttons and touch areas also need care on phones; Unit 12 covers them."
    ]},
    {h:"Watch a site respond", body:[
      {h:"Your turn 1"},
      "Watch a real website change its layout. Choose a news site, a store or a public service website.",
      {ol:[
        "**On a computer:** open the site in a wide browser window. Slowly drag the window’s edge to make it narrow. Watch for the moments when the layout jumps: those are breakpoints.",
        "**On a phone:** open the same site, held upright, then turned sideways. If you have no computer, compare your phone with a tablet or a friend’s larger phone.",
        "Sketch two versions as boxes: the widest and the narrowest.",
        "Write what changed: columns, menu, pictures, the order of content, text sizes. Was anything missing on the narrow version?"
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often see in Your turn 1.**",
      {list:[
        "A row of menu links becomes a single menu button, often with three lines (☰).",
        "Three columns become two, then one. Side columns move below the main content.",
        "Pictures shrink to the width of the screen; some are cropped to a different shape.",
        "Headlines get a little smaller; body text stays about the same size.",
        "Some sites hide parts on phones, such as a side list of links. If something you needed was missing, that is a design problem worth noticing."
      ]},
      "If the site didn’t change at all and you had to scroll sideways on the phone, it is not responsive. That is now rare on large sites but still common on small ones."
    ]},
    {h:"Screens in the Design Lab", body:[
      "The Design Lab can show the same page as a **Phone screen** (390 × 844 px) or a **Desktop screen** (1440 × 900 px). Turn on **Device frame** above the page to see it inside a phone or a browser window.",
      "When you change **Format**, the lab stretches positions and widths to the new page. Text sizes change only as much as the smaller of the two stretches. From phone to desktop the height barely changes, so text sizes stay close to what they were, but every block gets almost four times wider: lines of text become very long and buttons become huge. That is not a responsive layout; it is a starting point for laying the page out again.",
      {ex:"Desktop screen: 1440 px wide. Margins 72. 12 columns. Gutters 24.\nOne column: (1440 − 144 − 11 × 24) ÷ 12 = 1032 ÷ 12 = 86 px.\nHalf the page, 6 columns: 6 × 86 + 5 × 24 = 636 px.\nColumns start every 110 px: 72, 182, 292, 402, 512, 622, 732, …\nBody text at 18 px in a 636-px column: about 636 ÷ 9 ≈ 70 characters. Comfortable.\nThe same text across all 12 columns, 1296 px: about 144 characters. Far too long.", label:"Worked example"}
    ]},
    {h:"From phone to desktop", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l9-s1", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: from phone to desktop",
       prompt:"The lab opens the phone booking screen. Change it to the Desktop screen format, see what stretching does, then lay it out again on a 12-column grid: the picture on the left half, the information and a normal-sized Reserve button on the right. Save.",
       text:"**From phone to desktop.**\n\nLantern Noodle Bar’s booking page needs a desktop version.\n\n1. Under **Page and grid**, set **Format** to **Desktop screen (1440 × 900 px)**. Turn on **Device frame**.\n2. Look: the picture, the text lines and the Reserve button are now almost four times wider.\n3. Set the grid: **Columns** 12, **Margin** 72, **Gutter** 24.\n4. **Top bar:** keep it across the full width.\n5. **Picture:** X 72, Width 636 (columns 1–6), and a height that suits it, such as 420.\n6. **Name, information and details:** X 732, Width 636 (columns 7–12), in the same order as on the phone, with the same spacing steps.\n7. **Reserve and Cancel:** below the details on the right, with the pill about 3 columns wide (306 px). Make the word’s text block the same width and position as the pill.\n8. Check that no text line is longer than about 75 characters. On a phone, the whole desktop page is drawn very small, so use **＋** in the zoom control to read the text and count. If a line is too long, make its block narrower, such as 5 columns (Width 526). Save.",
       rubric:["The format is Desktop screen with 12 columns","The picture spans columns 1–6 and the information spans columns 7–12","Text lines are no longer than about 75 characters","Reserve is a normal-sized button, not a full-width bar","The order of the content is the same as on the phone","I saved a version"]},
      "The pill and its word move together when you drag the pill. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Format: Desktop screen, 1440 × 900. Grid: 12 columns, margin 72, gutter 24.\nTop bar: 0, 0, 1440 × 96; “Book a table” at X 72.\nPicture: X 72, Y 144, 636 × 420, rounded corners 12.\nRight side, X 732, Width 636: “Lantern Noodle Bar” 28 px at Y 144; information line 16 px, 8 px below, Width 526 (5 columns), so its lines stay under about 75 characters; details (date, time, people) 18 px, 24 px below that.\nReserve: pill X 732, Y 440, 306 × 56, with the word centered on it. Cancel: text just under it, lined up with the pill.\nEverything above the bottom edge of the browser frame.", label:"Model answer to Your turn 2"},
      "On the phone, everything is in one column, in order. On the desktop, the same order reads from left to right and top to bottom: the picture first, then the details, then the button. The full-width Reserve bar made sense on a phone, where a thumb taps it. On a wide screen, a button about 300 px wide is easier to read as a button."
    ]},
    {h:"Plan the phone order", body:[
      {h:"Your turn 3"},
      "A community sports club’s home page looks like this on a computer:",
      {list:[
        "**Top:** the club logo at the left, and six menu links across the top: Home, Teams, Schedule, Join, News, Contact.",
        "**Left column (3 of 12):** “This week”: three training times.",
        "**Center (6 of 12):** a big photo of a junior team, the headline “Free taster sessions in March”, two paragraphs, and a “Book a taster” button.",
        "**Right column (3 of 12):** the latest news (three short items) and the club’s address with a small map."
      ]},
      {ol:[
        "Write the order in which these parts should stack on a phone, from top to bottom.",
        "Say what happens to the six menu links.",
        "Say whether anything should be shortened, and what must not be hidden.",
        "Sketch the phone version as boxes, one under another."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1 Header: logo, and the six links folded into a menu button.\n2 Headline “Free taster sessions in March”.\n3 Photo, cropped a little taller so the children’s faces stay large.\n4 The two paragraphs.\n5 “Book a taster” button, full width.\n6 “This week”: the three training times.\n7 Latest news, three short items.\n8 Address and map. The map can be a link that opens a map app.", label:"Model answer to Your turn 3"},
      "The main offer comes first, because that is why most visitors arrive. Training times move below it but stay on the page: members check them every week. Nothing is hidden, but the news could show one item with a “More news” link. Some designers put the headline above the photo on phones, so the message is visible without scrolling; both orders can work if the button appears soon."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Shrinking the desktop page to fit a phone","Make a new one-column layout of the same content"],["Stretching a phone layout across a wide screen","Use columns and limit the width of text"],["Hiding important content on phones","Move it down, but keep it"],["Fixed widths wider than the screen","Let blocks reflow; test at 320 px or 400% zoom"],["Full-width buttons on desktops","Size buttons for the screen"],["Deciding the order after the layout","Rank the content first"]]}
    ]},
    {h:"Key words", body:[
      {terms:["responsive","fluid-grid","breakpoint","reflow","mobile-first","viewport"]},
      "Read more: [Understanding Success Criterion 1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) from W3C."
    ]}
   ],
   try:[
    {id:"d1u7-l9-x1", after:0, type:"match", q:"Match each ingredient of responsive design to what it does.", pairs:[
      ["Fluid grid","Columns set as proportions, so they stretch and shrink","The grid follows the screen."],
      ["Flexible images","Pictures shrink to fit their column","They don’t overflow small screens."],
      ["Breakpoint","A width where the layout changes","For example, it is the width where three columns become one."]
    ]},
    {id:"d1u7-l9-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="10" y="10" width="190" height="120" rx="4" stroke-width="2"/><rect class="d-softf" x="20" y="22" width="50" height="96"/><rect class="d-soft" x="76" y="22" width="60" height="96" stroke-width="1.5"/><rect class="d-gold" x="142" y="22" width="50" height="96" stroke-width="1"/><text class="s" x="45" y="74" text-anchor="middle">A</text><text class="s" x="106" y="74" text-anchor="middle">B</text><text class="s" x="167" y="74" text-anchor="middle">C</text><rect class="d-panel" x="250" y="10" width="64" height="140" rx="8" stroke-width="2"/><text x="282" y="84" text-anchor="middle" font-weight="bold">?</text></svg>', alt:"A desktop page with three columns side by side, labeled A, B and C from left to right. Beside it, an empty phone outline with a question mark.", q:"On the phone, what usually happens to columns A, B and C?", options:[
      {t:"They stack in one column, in order of importance", ok:true, why:"Reflow puts blocks under each other; the order is a priority decision."},
      {t:"They stay side by side, only much narrower", why:"Three columns on a phone are too narrow to read."},
      {t:"Only column B is shown; A and C are deleted", why:"Don’t hide important content on phones."},
      {t:"The phone shows the desktop page and readers zoom in", why:"That is a page that is not responsive."}
    ]},
    {id:"d1u7-l9-x3", after:1, type:"sort", q:"Which changes are typical when a layout goes from desktop to phone?", buckets:["Typical","Not a good idea"], items:[
      {t:"A row of menu links becomes one menu button", b:0, why:"It saves space on a narrow screen."},
      {t:"Body text is made 11 px so that more fits", b:1, why:"Body text should stay about 16 px or more on phones."},
      {t:"A side column moves below the main content", b:0, why:"On a phone, columns stack."},
      {t:"A wide banner photo is cropped to a taller shape", b:0, why:"It is cropped so that the important part stays large on a narrow screen."},
      {t:"The opening hours are removed to save space", b:1, why:"Important content belongs on phones too."}
    ]},
    {id:"d1u7-l9-x4", after:2, type:"mcq", q:"What does mobile-first design mean?", options:[
      {t:"Planning the phone layout first", ok:true, why:"The small screen forces you to set priorities."},
      {t:"Designing only for phones and ignoring computers", why:"Wider layouts are added after the phone layout."},
      {t:"Making the phone version load before the desktop version", why:"It is about planning order, not loading."},
      {t:"Using only a phone, never a computer, to make every design from start to finish", why:"It is about the layout, not the device you design on."}
    ]},
    {id:"d1u7-l9-x5", after:3, type:"mcq", q:"What does WCAG 2.2 Success Criterion 1.4.10 Reflow ask for?", options:[
      {t:"Content usable at 320 CSS px wide", ok:true, why:"Content must work at 320 CSS px wide without scrolling in two directions. Maps, data tables and video are exceptions."},
      {t:"Every page has exactly one column", why:"Wide screens may use many columns; only narrow widths must reflow."},
      {t:"Text that is at least 20 px tall on every screen", why:"Reflow is about layout width, not text size."},
      {t:"Pages that load in under three seconds on a phone with a slow connection", why:"That is about speed, not reflow."}
    ]},
    {id:"d1u7-l9-x6", after:3, type:"number", q:"WCAG’s 320 CSS px matches a window of a certain width zoomed to 400%. How wide is that window?", answer:1280, tol:0, unit:"px", why:"320 × 4 = 1280 px. At 400% zoom, a 1280-px window shows as much as a 320-px one.", wrongs:[{v:80, tol:0, why:"You divided by 4. Zooming in makes the window show less, so multiply: 320 × 4 = 1280."},{v:720, tol:0, why:"400% means 4 times: 320 × 4 = 1280."}]},
    {id:"d1u7-l9-x7", after:6, type:"number", q:"A desktop layout is 1440 px wide with margins of 72, 12 columns and gutters of 24. How wide is a block that spans 4 columns?", answer:416, tol:0.5, unit:"px", why:"One column: (1440 − 144 − 264) ÷ 12 = 86 px. 4 columns and 3 gutters: 4 × 86 + 3 × 24 = 344 + 72 = 416 px.", wrongs:[{v:344, tol:0.5, why:"You left out the 3 gutters inside the span."},{v:440, tol:0.5, why:"You counted 4 gutters. A 4-column span has 3."}]},
    {id:"d1u7-l9-x8", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="10" width="320" height="90" rx="4" stroke-width="2"/><rect class="d-inkf" x="22" y="22" width="120" height="10"/><rect class="d-softf" x="22" y="40" width="296" height="4"/><rect class="d-softf" x="22" y="48" width="296" height="4"/><rect class="d-softf" x="22" y="56" width="296" height="4"/><rect class="d-sage" x="22" y="70" width="296" height="20" rx="10" stroke-width="1.5"/></svg>', alt:"A wide desktop screen. The text lines run across the whole width, and a rounded button also stretches across the whole width.", q:"A phone layout was stretched to a desktop screen. What are the two main problems?", options:[
      {t:"Very long lines and a huge button", ok:true, why:"Limit text to about 75 characters and size the button for the screen."},
      {t:"The text is too dark and the button too round", why:"Color and corners are not the problem here."},
      {t:"There is far too much empty white space on the left and right sides of the screen", why:"There is almost none; everything is stretched."},
      {t:"The headline is too short for a wide screen", why:"A short headline is fine."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Test a site at 400%", how:["On a computer, open a website you use and zoom to 400% (or make the window very narrow).","Can you read it without scrolling sideways? Note one thing that breaks."]},
     {t:"Rank your own content", how:["Choose a page you manage or might make: a club page, a store profile, an event page.","List its content and rank it for a phone user. What comes first?"]},
     {t:"Reflect", how:["Which sites work best for you on a phone? What do they do?","Did anything ever go missing for you on a phone version of a site?"]}
   ], proof:"Two sketches of a site at different widths, a saved desktop booking page and a phone order for the sports club page."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Its part on multi-column grids shows how columns combine, which is what responsive layouts do at each breakpoint."}],
   sources:[
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.10 Reflow", url:"https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"},
     {t:"Ethan Marcotte, Responsive Web Design (A List Apart, 2010)", url:"https://alistapart.com/article/responsive-web-design/"}
   ]
  },
  /* ===================== LESSON 10 · Practice: plan and build a magazine spread ===================== */
  {id:"d1u7-l10", title:"Practice: plan and build a magazine spread", minutes:80,
   hook:{q:"A designer has the words and pictures for a two-page magazine feature. What should she do first?", options:["List the content, plan the spread as small sketches on a grid, then build","Open the layout app and start placing the biggest photo","Choose the colors and the fonts, then see what fits"], answer:0,
     reveal:"**Plan, then build.** Small sketches on a grid let you try several arrangements quickly, before any detail work. In this lesson you plan a two-page magazine spread on paper and build its main parts in the Design Lab. In lesson 11 you add the pull quote and the fact box and test the page with a reader. In lesson 12 you make its phone version."},
   goals:[
     "Plan a two-page spread with thumbnails on a grid",
     "Build the main parts of the spread on a column and baseline grid",
     "Place a picture, a caption and the running parts",
     "Check your page at Squint and at 100%, and plan its one break"
   ],
   learn:[
    {h:"The brief", body:[
      {lead:"This lesson brings the whole unit together in one real job."},
      "*Common Ground* is a small community magazine, printed on A4. Its next issue has a two-page feature about street trees. You will plan the whole [[page-spread|spread]] on paper, then build its main parts in the Design Lab. In lesson 11 you add the pull quote and the fact box, and test the page with a reader.",
      {table:[["Part","Content"],["Kicker","City life"],["Headline","Why our street trees matter more than we think"],["Standfirst","Shade, cleaner air and calmer streets: a short guide to the trees we walk past every day."],["Body","Four short paragraphs (in the brief of Your turn 2)"],["Main picture","A row of trees along a street"],["Caption","A row of plane trees on Station Road, planted in the 1950s."],["Pull quote","“A few minutes a week can keep a tree healthy for decades.”"],["Fact box","Adopt a tree: water it in dry weeks · report damage · join the autumn planting day"],["Running parts","Common Ground · Autumn issue; page numbers 14 and 15"]]},
      "The left-hand page (page 14) will be one large picture. The right-hand page (page 15) holds the headline and the article."
    ]},
    {h:"Plan before you build", body:[
      "Use what you learned in each lesson as a checklist while you plan:",
      {table:[["Lesson","Question for your plan"],["1 Page","Format A4; what margins? Is the spread mirrored?"],["2 White space","Where are the groups? Where is the open space?"],["3 Columns","How many text columns for 10-point body text?"],["4 Grids","Which modules does the picture use? What is the baseline?"],["5 Breaking","Is there one deliberate break? For what?"],["6 Reading path","What do readers see first, second, third?"],["7 Images","Where does the caption go? Is any text on the picture readable?"],["8 Many pages","Running head and page numbers on the outside corners?"]]}
    ]},
    {h:"One plan, worked out", body:[
      "Here is one plan that answers those questions. Yours can be different.",
      {ex:"Grid: 6 columns, margins 48, gutters 14, baseline 14 (body 10/14).\nLeft page 14: picture across the whole page, off all edges except the spine side; folio “14” small at the bottom outside corner, on a calm part of the picture.\nRight page 15: kicker and headline at the top, over 5 columns; standfirst under it over 4 columns; body in two columns of 3; pull quote breaking across the gutter between the columns; caption for the left picture at the bottom of column 1; fact box at the end of column 2; folio “15” at the bottom outside corner.", label:"Worked example: one plan"},
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="20" y="8" width="150" height="150" stroke-width="2"/><rect class="d-panel" x="170" y="8" width="150" height="150" stroke-width="2"/><rect class="d-soft" x="20" y="8" width="144" height="150" stroke-width="1.5"/><text class="s" x="92" y="86" text-anchor="middle">picture, page 14</text><rect class="d-rose" x="184" y="20" width="30" height="4" stroke-width="0"/><rect class="d-inkf" x="184" y="28" width="118" height="12"/><rect class="d-inkf" x="184" y="43" width="80" height="12"/><rect class="d-softf" x="184" y="62" width="96" height="5"/><rect class="d-softf" x="184" y="76" width="58" height="62"/><rect class="d-softf" x="248" y="76" width="58" height="62"/><rect class="d-gold" x="206" y="96" width="78" height="18" stroke-width="1.5"/><text x="314" y="152" text-anchor="end" font-weight="bold">15</text><text x="26" y="152" font-weight="bold">14</text><text class="s" x="170" y="178" text-anchor="middle">Plan A: picture left, article right, quote across the gutter</text></svg>', alt:"A spread. The left page is filled by a picture, with the page number 14 at the bottom left. The right page has a small kicker, a two-line headline, a standfirst, two text columns and a gold pull quote crossing the gap between the columns, with the page number 15 at the bottom right.", cap:"The worked plan as a thumbnail."}
    ]},
    {h:"Thumbnails of the spread", body:[
      {h:"Your turn 1"},
      "Plan the spread on paper.",
      {ol:[
        "Draw three small spreads: two portrait rectangles side by side, each about the size of a playing card. Divide each page into 6 columns.",
        "In each spread, try a different arrangement. For example: one picture over the whole left page; one picture across both pages at the top; the picture on the right page and the headline on the left.",
        "Mark the reading path with numbers: 1, 2, 3.",
        "Star the one you will build, and write a five-line spec for it: grid, headline, body, picture, running parts."
      ]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Spread","Arrangement","Reading path"],["A","Picture over the whole left page; text on the right","1 picture, 2 headline, 3 standfirst, 4 body"],["B","Picture across the top of both pages; headline below it, spanning the spine","1 picture, 2 headline, 3 body in four columns"],["C","Headline very large on the left page; picture and body on the right","1 headline, 2 picture, 3 body"]]},
      "All three can work. Spread A is the easiest to build and to print, and it gives the picture the most space, which suits a story about how trees look and feel. Spread B is dramatic, but a headline that crosses the spine can lose letters in the fold. If you chose B, keep words away from the middle. Spread C suits a story where the idea matters more than the picture."
    ]},
    {h:"Build in a sensible order", body:[
      "Build in a sensible order. It saves time and keeps the grid in charge:",
      {ol:[
        "Set the grid: columns, margins, gutters, baseline.",
        "Place the big blocks: picture, headline, standfirst, body columns.",
        "Put the body on the baseline grid: Size 10, Line height 1.4 for a 14-point grid.",
        "Add the small parts: the caption, the running head and the folios.",
        "Check: Squint test, 100% zoom for the small text, and the contrast lines.",
        "Next lesson: add the one break (the pull quote) and the fact box."
      ]},
      "**On a phone,** the whole spread is only about 300 px wide on the screen, so 10-point text is tiny. Turn your phone sideways, and use **＋** in the zoom control (**Zoom − 100% + Fit**) to work on one page at a time; **Fit** shows the whole spread again. Type X, Y and Width into the number boxes instead of dragging. A tablet or a computer is easier, if you have one."
    ]},
    {h:"Build the main parts", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"layout", task:"d1u7-l10-s1", start:"spread-blank", textLabel:"Your brief", t:"Your turn 2: build the main parts",
       prompt:"The lab opens a blank two-page spread. Build the main parts of the street trees feature from your plan: the picture on page 14, and the kicker, headline, standfirst, body, caption and running parts on page 15, on a 6-column, 14-point grid. Keep words away from the fold. Save a version named Spread.",
       text:"**Build the main parts of the spread (pages 14 and 15).**\n\nThe lab opens two blank A4 pages side by side. The dashed line in the middle is the fold: page 14 is on the left (X 0 to 595), and page 15 is on the right (X 595 to 1190).\n\n**On a phone:** turn it sideways, and use **＋** in the zoom control to zoom in on one page at a time. Type the numbers into the boxes instead of dragging.\n\n**Content for this lesson** (copy and paste):\nKicker: City life\nHeadline: Why our street trees matter more than we think\nStandfirst: Shade, cleaner air and calmer streets: a short guide to the trees we walk past every day.\nBody, paragraph 1: On a hot afternoon, the sidewalk under a large tree can feel several degrees cooler than the open road a few steps away. Leaves shade the ground, and water evaporating from them cools the air around them.\nParagraph 2: Trees also catch dust on their leaves, slow down rainwater so drains overflow less often, and give birds and insects somewhere to live.\nParagraph 3: Street trees need care to do all this. Young trees need water in their first summers, and roots need space under the sidewalk.\nParagraph 4: Many cities now ask residents to help: adopting a tree, watering it in dry weeks and reporting damage. A few minutes a week can keep a tree healthy for decades.\nCaption: Left: a row of plane trees on Station Road, planted in the 1950s.\nRunning head: Common Ground · Autumn issue\nFolios: 14 and 15\nThe pull quote and the fact box come in lesson 11.\n\n**Do this:**\n1. Under **Page and grid**, set **Margin** 48, **Gutter** 14 and **Baseline** 14. Keep **Columns** at 6: on a spread, it counts the columns on each page. Make sure **Grid** is on.\n2. **Page 14:** add a **＋ Image** for the picture as your plan says, for example the whole page: X 0, Y 0, Width 595, Height 842. The lab fills it with a pattern, not with trees. It is a placeholder, so any pattern is fine. To use your own photo, tap **📷 Your photo**.\n3. **Page 15:** add the kicker, the headline (at least 4 columns wide) and the standfirst at the top. The columns of page 15 start at X 643, 728.5, 814, 899.5, 985 and 1070.5, each 71.5 wide.\n4. **Body:** two columns of 3 (Width 242.5, at X 643 and X 899.5), **Size 10, Line height 1.4**, both starting on the same blue line (turn on **Baseline**). Put paragraphs 1 and 2 in the left column and paragraphs 3 and 4 in the right one, with an empty line between paragraphs.\n5. **Caption** for page 14’s picture: under the left column of page 15, near the fold.\n6. **Running head** at the top margin of page 15. **Folios** at the outside corners: “14” at the bottom left of page 14, “15” at the bottom right of page 15. Give “14” a color that stands out from that corner of your picture: light on a dark corner, dark on a pale one. The contrast line can’t check this, because it ignores pictures.\n7. Check that no words are near the fold. Save a version named **Spread**.",
       rubric:["The picture is on page 14, and no words are near the fold","The kicker, headline and standfirst are at the top of page 15, and the headline is the first thing I see there","The body is two columns of 3, Size 10 and Line height 1.4, starting on the same baseline","The caption starts with “Left:” and is under the left column, near the fold","Both folios are at the outside corners and easy to see, and the running head is small and inside the margins","I saved a version named Spread"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Grid: 6 columns on each page, margin 48, gutter 14, baseline 14.\nPage 14: picture X 0, Y 0, 595 × 842, the whole page. Folio “14”, Inter 9 bold, X 48, Y 790: white on the model’s dark green hills. On a pale corner, use dark gray.\nPage 15:\nRunning head: “Common Ground · Autumn issue”, Inter 8, gray, X 643, Y 48 (the top margin).\nKicker: “CITY LIFE”, 9 pt, tracked capitals, rust #A24A28, X 643, Y 76.\nHeadline: Baskervville 700, 30 pt, line height 1.15, X 643, Y 94, Width 413.5 (5 columns), two lines.\nStandfirst: Open Sans 13/18, #444444, X 643, Y 174, Width 328 (4 columns), two lines.\nBody: X 643 and X 899.5, Width 242.5 each, Open Sans 10/14, tops on the same baseline at Y 230. The left column is 9 lines long, the right one 8.\nCaption: Open Sans 8.5, gray, X 643, Y 370, Width 242.5, one line below the left column.\nFolio: “15”, Inter 9 bold, Width 40, right-aligned, X 1102, Y 790.", label:"Model answer to Your turn 2"},
      "The headline leads, and the body reads as two calm columns that start on the same line. The caption says “Left:” because its picture is on the facing page, and it is placed near the fold, pointing toward it. If your plan put the picture across both pages, check that no face or important detail falls in the fold, and that every word stays on one page.",
      "The lower part of page 15 is still empty. That is where the pull quote and the fact box go in lesson 11, so don’t fill it yet."
    ]},
    {h:"Check it and plan the break", body:[
      {h:"Your turn 3"},
      "Before you add more, check what you have, and plan the one break on paper.",
      {ol:[
        "Turn on **Squint test**. Write down what you see first, second and third on page 15. Turn it off.",
        "Zoom to **100%** and read the running head, the caption and the folios. Are they readable? Can you see “14” on the picture?",
        "Turn on **Baseline**. Do the lines of the two body columns match?",
        "On your paper thumbnail, mark where the pull quote will go: which columns it crosses, and between which paragraphs. Then mark the fact box.",
        "Fix anything that failed, and save **Spread** again."
      ]},
      "A sample check and plan are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Squint: 1 the headline, 2 the picture on page 14, 3 the two body columns. The headline leads page 15.\n100%: the 8-point running head and the caption are small but clear. The white “14” was hard to see on a pale part of my picture, so I changed it to dark gray.\nBaseline: both columns start at Y 230, and their lines match.\nPlan for the break: the pull quote crosses the gutter over columns 2 to 5, between paragraphs 1 and 2 on the left and paragraphs 3 and 4 on the right. Each body column becomes two blocks, with the quote between them. The fact box goes under the right column.", label:"Sample check and plan"},
      "Notice what the plan says about the quote: the body makes room for it. A quote placed on top of the text would hide words. And if anything other than the headline stands out first, now or in a reader’s pointing test later, calm it: a loud picture, a bright fact box or a heavy rule can all steal the first look."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Building before planning","Thumbnails on a grid first"],["Words in the middle of a spread, across the fold","Keep words away from the spine"],["Placing small parts first","Big blocks first, small parts last"],["A pull quote planned on top of the body text","The body makes room for it"],["Running head as loud as the headline","Small and quiet"],["A white folio on a pale part of the picture","A color that stands out from that corner"],["Checking only at Fit zoom","Read the small text at 100%"]]}
    ]},
    {h:"Key words: the grid and the spread", body:[
      {terms:["page-spread","design-grid","baseline-grid"]}
    ]},
    {h:"Key words: parts of the page", body:[
      {terms:["caption","running-head","folio"]}
    ]}
   ],
   try:[
    {id:"d1u7-l10-x1", after:1, type:"order", q:"Put these steps for making a spread in a sensible order.", items:[
      {t:"List the content and decide what matters most", why:"Priority comes before layout."},
      {t:"Sketch thumbnails of the spread on a grid", why:"Thumbnails let you try several arrangements quickly."},
      {t:"Set the grid in the layout app", why:"The grid comes before the blocks."},
      {t:"Place the big blocks, then the body, then the small parts", why:"Make the big decisions first."},
      {t:"Check with the Squint test, 100% zoom and one reader", why:"Test before calling it done."}
    ]},
    {id:"d1u7-l10-x2", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="20" y="8" width="150" height="120" stroke-width="2"/><rect class="d-panel" x="170" y="8" width="150" height="120" stroke-width="2"/><rect class="d-soft" x="20" y="8" width="300" height="60" stroke-width="1.5"/><rect class="d-inkf" x="110" y="78" width="120" height="14"/><rect class="d-softf" x="34" y="100" width="120" height="4"/><rect class="d-softf" x="186" y="100" width="120" height="4"/></svg>', alt:"A spread with a picture across the top of both pages. Below it, a dark headline is in the middle of the spread, crossing the spine between the two pages.", q:"What is the main risk in this spread?", options:[
      {t:"The headline crosses the fold", ok:true, why:"Keep words away from the middle of a spread."},
      {t:"The picture is too large for a magazine", why:"A picture across both pages is a common choice."},
      {t:"There are not enough columns on the two pages for this much content", why:"The number of columns is not the problem here."},
      {t:"The text is set flush left", why:"Flush left is a normal choice for body text."}
    ]},
    {id:"d1u7-l10-x3", after:7, type:"mcq", q:"The caption on page 15 belongs to the large picture on page 14. How can the caption make that clear?", options:[
      {t:"Start it with “Left:”, near the spine", ok:true, why:"The word and the position both point to the facing page."},
      {t:"Make it the same size as the headline", why:"Size doesn’t say which picture it belongs to."},
      {t:"Put it in the middle of the body text on page 15", why:"That separates it from the picture even more."},
      {t:"Leave it out, because the picture is obvious enough without words", why:"A caption adds information the picture can’t."}
    ]},
    {id:"d1u7-l10-x4", after:7, type:"mcq", q:"Body text is 10 pt and the baseline grid is 14 pt. Which line height keeps the body on the grid in the Design Lab?", options:[
      {t:"1.4", ok:true, why:"10 × 1.4 = 14 pt per line."},
      {t:"1.2", why:"10 × 1.2 = 12 pt: it drifts off a 14-point grid."},
      {t:"1.5", why:"10 × 1.5 = 15 pt, so the lines drift off a 14-point grid."},
      {t:"1.0", why:"That gives 10 pt per line, which is too tight and off the grid."}
    ]},
    {id:"d1u7-l10-x5", after:9, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="95" y="8" width="150" height="150" stroke-width="2"/><rect class="d-inkf" x="107" y="18" width="110" height="14"/><rect class="d-softf" x="107" y="44" width="60" height="4"/><rect class="d-softf" x="107" y="52" width="60" height="4"/><rect class="d-softf" x="107" y="60" width="60" height="4"/><rect class="d-softf" x="107" y="68" width="60" height="4"/><rect class="d-softf" x="107" y="76" width="60" height="4"/><rect class="d-softf" x="107" y="84" width="60" height="4"/><rect class="d-softf" x="173" y="44" width="60" height="4"/><rect class="d-softf" x="173" y="52" width="60" height="4"/><rect class="d-softf" x="173" y="60" width="60" height="4"/><rect class="d-softf" x="173" y="68" width="60" height="4"/><rect class="d-softf" x="173" y="76" width="60" height="4"/><rect class="d-softf" x="173" y="84" width="60" height="4"/><rect class="d-gold" x="130" y="58" width="80" height="22" stroke-width="1.5"/></svg>', alt:"A page with a headline and two text columns. A gold pull-quote box is on top of both columns, covering several lines of text.", q:"What is wrong with this pull quote?", options:[
      {t:"It covers lines of the body text", ok:true, why:"The columns must make room for the quote."},
      {t:"It crosses the gutter", why:"Crossing the gutter is a fine break when the text makes room."},
      {t:"It is a different color from the body", why:"A different color helps a quote stand out."},
      {t:"It is too small to be a pull quote", why:"Its size is fine; its position hides words."}
    ]},
    {id:"d1u7-l10-x7", after:9, type:"sort", q:"Sort these checks by the tool you would use.", buckets:["Squint test","100% zoom"], items:[
      {t:"Is the headline the first thing that stands out?", b:0, why:"Blurring shows the overall order."},
      {t:"Is the 8-point running head readable?", b:1, why:"Small text can only be judged at its real size."},
      {t:"Do the groups show as clear shapes?", b:0, why:"Blur hides words and shows shapes."},
      {t:"Is the body text comfortable to read?", b:1, why:"Read it at the size people will read it."}
    ]},
    {id:"d1u7-l10-x6", after:9, type:"mcq", q:"In a pointing test, the reader saw the bright green fact box first and the headline second. What should you change?", options:[
      {t:"Calm the fact box so the headline leads", ok:true, why:"The headline should be the clear first stop."},
      {t:"Nothing: any order is fine", why:"The plan had the headline first."},
      {t:"Move the headline into the fact box", why:"That mixes two different jobs."},
      {t:"Ask a different reader until one sees the headline first", why:"That hides the problem instead of fixing it."}
    ]}
   ],
   apply:{intro:"Use this practice in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Plan a real spread", how:["Choose something with two facing pages: a booklet, a zine, a school or club newsletter, a photo album page.","Sketch three thumbnails on a grid and choose one."]},
     {t:"Look at a real magazine", how:["Find a feature opening in a magazine, in print or as a digital edition.","Find its grid, its one break, its running head and folio, and where the caption points."]},
     {t:"Reflect", how:["Which lesson of this unit helped you most while planning and building the page?","What was hardest to place exactly, and why?"]}
   ], proof:"Three thumbnail spreads with a chosen plan and spec, a saved version named Spread, and your check notes and plan for the break."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Review the grid types before you plan your spread."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.4 Organizational Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/"}
   ]
  },
  /* ===================== LESSON 12 (shown as lesson 11) · Practice: finish and test the spread ===================== */
  {id:"d1u7-l12", title:"Practice: finish and test the spread", minutes:75,
   hook:{q:"Your spread is built, but page 15 has no pull quote yet. The two body columns run down from the top of the text area. Where should the quote go?", options:["Between paragraphs, with the body columns making room for it","On top of the body text, where everyone will see it","At the very bottom of the page, under everything else"], answer:0,
     reveal:"**The body makes room.** A pull quote on top of the text hides words, and one at the bottom of the page is easy to miss. In this lesson you add the spread’s one break, the pull quote, and the fact box. Then you check the page like an editor, test it with a reader, and save a Final version for the phone version in the next lesson."},
   goals:[
     "Add a pull quote as the page’s one break, with the text making room for it",
     "Place a fact box that supports the article without stealing the first look",
     "Critique your page with a checklist and a pointing test",
     "Fix the biggest problems and compare the two versions"
   ],
   learn:[
    {h:"Where the break goes", body:[
      {lead:"A spread like this has one break: the pull quote."},
      "The quote crosses the gutter between the two body columns, so it is the only block that ignores the column lines. That is what makes it the second stop after the headline. It is also the most common place where beginners hide words.",
      "The body must make room for the quote. In the Design Lab, text can’t flow around another block, so you split each body column into two text blocks: the paragraphs above the quote, and the paragraphs below it.",
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="10" y="8" width="140" height="150" stroke-width="2"/><rect class="d-inkf" x="20" y="18" width="100" height="12"/><rect class="d-softf" x="20" y="42" width="56" height="4"/><rect class="d-softf" x="20" y="50" width="56" height="4"/><rect class="d-softf" x="20" y="58" width="56" height="4"/><rect class="d-softf" x="20" y="66" width="56" height="4"/><rect class="d-softf" x="20" y="74" width="56" height="4"/><rect class="d-softf" x="20" y="82" width="56" height="4"/><rect class="d-softf" x="20" y="90" width="56" height="4"/><rect class="d-softf" x="20" y="98" width="56" height="4"/><rect class="d-softf" x="20" y="106" width="56" height="4"/><rect class="d-softf" x="20" y="114" width="56" height="4"/><rect class="d-softf" x="20" y="122" width="56" height="4"/><rect class="d-softf" x="84" y="42" width="56" height="4"/><rect class="d-softf" x="84" y="50" width="56" height="4"/><rect class="d-softf" x="84" y="58" width="56" height="4"/><rect class="d-softf" x="84" y="66" width="56" height="4"/><rect class="d-softf" x="84" y="74" width="56" height="4"/><rect class="d-softf" x="84" y="82" width="56" height="4"/><rect class="d-softf" x="84" y="90" width="56" height="4"/><rect class="d-softf" x="84" y="98" width="56" height="4"/><rect class="d-softf" x="84" y="106" width="56" height="4"/><rect class="d-softf" x="84" y="114" width="56" height="4"/><rect class="d-softf" x="84" y="122" width="56" height="4"/><rect class="d-gold" x="40" y="70" width="80" height="22" stroke-width="1.5"/><rect class="d-panel" x="190" y="8" width="140" height="150" stroke-width="2"/><rect class="d-inkf" x="200" y="18" width="100" height="12"/><rect class="d-softf" x="200" y="42" width="56" height="4"/><rect class="d-softf" x="200" y="50" width="56" height="4"/><rect class="d-softf" x="200" y="58" width="56" height="4"/><rect class="d-softf" x="200" y="66" width="56" height="4"/><rect class="d-softf" x="264" y="42" width="56" height="4"/><rect class="d-softf" x="264" y="50" width="56" height="4"/><rect class="d-softf" x="264" y="58" width="56" height="4"/><rect class="d-rose" x="220" y="76" width="80" height="2" stroke-width="0"/><rect class="d-rose" x="228" y="83" width="64" height="5" stroke-width="0"/><rect class="d-rose" x="236" y="92" width="48" height="5" stroke-width="0"/><rect class="d-rose" x="220" y="102" width="80" height="2" stroke-width="0"/><rect class="d-softf" x="200" y="110" width="56" height="4"/><rect class="d-softf" x="200" y="118" width="56" height="4"/><rect class="d-softf" x="200" y="126" width="56" height="4"/><rect class="d-softf" x="264" y="110" width="56" height="4"/><rect class="d-softf" x="264" y="118" width="56" height="4"/><rect class="d-softf" x="264" y="126" width="56" height="4"/><rect class="d-softf" x="264" y="134" width="56" height="4"/><text class="s" x="80" y="178" text-anchor="middle">A: the quote covers words</text><text class="s" x="260" y="178" text-anchor="middle">B: the text makes room</text></svg>', alt:"Two pages, each with a headline and two text columns. In A, a gold quote box covers several lines of both columns. In B, each column stops above the quote, a two-line quote with a thin line above and below crosses the gap between the columns, and the columns continue under it.", cap:"In B, each column is two blocks, and the quote is between them."}
    ]},
    {h:"Numbers for the break", body:[
      "Measure from the longer of the two blocks above the quote. One baseline below it is a calm start. If the quote starts much lower, you trap an empty pocket of space above it, as in lesson 2.",
      {ex:"Grid: baseline 14, starting at the top margin (Y 48), so the blue lines are at 216, 230, 244 … 300, 314 … 384, 398.\nAbove the quote: paragraph 1 at Y 230 is 5 lines and ends at about Y 300; paragraph 3 is 3 lines and ends at about Y 272. The longer block ends at 300.\nRule above the quote: Y 314, one line below 300.\nPull quote: Y 324, two lines of 20 pt, ending at about Y 374.\nRule below the quote: Y 384.\nBelow the quote: paragraphs 2 and 4 at Y 398, the next blue line.", label:"Worked example"},
      "The blocks above and below the quote start on blue lines, so the lines of the two columns still match. Only the quote and its two thin rules are off the text grid: that is the break."
    ]},
    {h:"Add the break and the fact box", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"layout", task:"d1u7-l12-s1", start:"spread-blank", compare:"d1u7-l10-s1", textLabel:"Your brief", t:"Your turn 1: the break and the fact box",
       prompt:"Start from your saved Spread. Add the pull quote as the page’s one break, with the body columns making room for it, and add the fact box under the right column. Keep the body on the 14-point baseline grid. Save a version named Full spread.",
       text:"**The break and the fact box.**\n\n1. When the task opens, use **Start from a saved version…** and choose **Spread** from the previous lesson. If you have no Spread yet, do Your turn 2 of the previous lesson first. On a phone, turn it sideways and zoom in on page 15, as before.\n2. **Split the left column.** Tap it and cut paragraph 2 (and the empty line before it) out of its text, so only paragraph 1 is left. Tap **⧉ Duplicate**. In the copy, which is already selected, replace the text with paragraph 2, and set **X** 643 and **Y** 398.\n3. **Split the right column** the same way: paragraph 3 stays at the top; paragraph 4 goes in a copy at **X** 899.5, **Y** 398.\n4. **Pull quote:** ＋ Text, “A few minutes a week can keep a tree healthy for decades.” Baskervville 400, 20 pt, line height 1.25, centered, rust #A24A28, **X** 728.5, **Width** 328 (columns 2 to 5), **Y** 324.\n5. **Rules:** ＋ Shape → **Line**, **↔ Across**, Length 328, Thickness 1, rust, at **X** 728.5, **Y** 314. Duplicate it and set the copy’s **X** to 728.5 (⧉ Duplicate moves the copy 10 to the right) and its **Y** to 384.\n6. **Caption:** move it under the left column’s lower block: **Y** 482.\n7. **Fact box:** ＋ Shape → **Box**, light green #E3EFE6, **X** 899.5, **Y** 482, **Width** 242.5. Then ＋ Text: “Adopt a tree:” and the three actions, one per line (water it in dry weeks, report damage, join the autumn planting day), Open Sans 9.5, at **X** 911.5, **Y** 494, **Width** 218.5. Make the box tall enough to leave the same space under the text as above it (Height about 78).\n8. Turn on **Baseline**: do the lines of the lower blocks match? Is any word covered? Save a version named **Full spread**.",
       rubric:["The pull quote crosses the gutter and is the only break on the page","The body makes room for the quote, and no words are covered","All four body blocks are Size 10 and Line height 1.4, and their tops are on blue lines","The caption is under the left column, and the fact box is under the right column, with even space inside it","The headline is still the first thing I see, and the quote is clearly second","I saved a version named Full spread"]},
      "The **Before and after** panel shows your Spread from the previous lesson beside this version. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Left column: paragraph 1 at X 643, Y 230 (5 lines); paragraph 2 at X 643, Y 398 (3 lines).\nRight column: paragraph 3 at X 899.5, Y 230 (3 lines); paragraph 4 at X 899.5, Y 398 (4 lines).\nRules: rust lines, 328 × 1, at X 728.5, Y 314 and Y 384.\nPull quote: Baskervville 400, 20 pt, line height 1.25, centered, rust #A24A28, X 728.5, Y 324, Width 328, two lines. Contrast on white: about 5.9 : 1.\nCaption: Open Sans 8.5, gray, X 643, Y 482, Width 242.5.\nFact box: Box #E3EFE6, X 899.5, Y 482, 242.5 × 78; its text Open Sans 9.5, X 911.5, Y 494, Width 218.5, 12 pt in from the box’s edges.", label:"Model answer to Your turn 1"},
      "The quote is the only block that crosses the gutter, so it is a clear second stop after the headline. The thin rules frame it without a heavy box. The fact box uses a pale fill, so it supports the article without pulling the eye first.",
      "With this short article, the content ends a little past the middle of page 15. Leave that open space at the bottom. It reads as calm, because it is at the edge of the page instead of being trapped between parts."
    ]},
    {h:"Critique your page", body:[
      "Before you call a page finished, check it like an editor. Use the [[squint-test|Squint test]] for the overall shape, 100% zoom for the small text, and one other person for the reading path.",
      {table:[["Check","How"],["Hierarchy","Squint: do you see headline, quote, then body?"],["Grid","Turn the grid on: does every block except the quote start on a column line?"],["Baseline","Turn Baseline on: do the body lines match across the columns?"],["Space","Any trapped pockets? Are groups clear?"],["Readability","At 100% zoom, is the body comfortable? Do the contrast lines pass?"],["Path","Pointing test with one person: what did they see first?"]]}
    ]},
    {h:"Test with a reader", body:[
      {h:"Your turn 2"},
      {ol:[
        "Go through the table in the part before this task and note any problem you find.",
        "Run a pointing test with one person: show the spread for five seconds, then ask what they saw first, second and third.",
        "Compare their order with your plan: headline, then pull quote, then body.",
        "Choose the two most important problems."
      ]},
      "If you can’t ask anyone, put the spread away for a few hours. Then look at it for five seconds as if it were new, look away, and write down what you remember, in order. Common problems are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Problems learners often find, and their fixes.**",
      {list:[
        "**The pull quote competes with the headline.** Make the quote smaller or lighter, or the headline bigger. There must be a clear first.",
        "**One body column starts half a line lower.** Type the same Y value for both.",
        "**The caption is far from the edge it belongs to.** Keep it in the left column, near the spine, so it points toward page 14.",
        "**The fact box looks crowded.** Give it the same inside spacing on all sides, from your spacing scale.",
        "**The reader saw the fact box first.** A strong color on the box can steal the first look. Calm it.",
        "**A gap above the quote.** If the quote starts far below the text above it, move it up to one line below the longer block."
      ]}
    ]},
    {h:"Fix and compare", body:[
      {h:"Your turn 3"},
      {ol:[
        "Open Your turn 1 in the lab again and fix the two problems you chose.",
        "Save a new version named **Final**.",
        "Under the saved versions, tap **Compare with…** and choose **Full spread**. Drag the wipe: did your changes do what you wanted?",
        "Write two sentences: what you changed, and why."
      ]},
      "A sample answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Problems: 1. My reader saw the fact box second, before the quote. 2. The running head was hard to read at 100%.\nFixes: I changed the fact box from a bright green to the pale #E3EFE6, and made the running head 8.5 pt instead of 8.\nTwo sentences: “I calmed the fact box because it pulled the eye away from the pull quote. I made the running head a little bigger so it is readable at its real size.”", label:"Sample answer to Your turn 3"},
      "If your reader’s order matched your plan and the checks passed, your page is ready. Keep the version named **Final**: the next lesson starts the phone version from it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A pull quote placed over the body text","Split the columns; the body makes room"],["Many breaks on one page","One break, for the quote"],["A quote that starts far below the text above it","One line below the longer block"],["A fact box in a loud color","A pale fill that supports the article"],["Fixing everything at once","Fix the two biggest problems, then test again"],["Telling your reader where to look","Just show the page, then ask"]]}
    ]},
    {h:"Key words", body:[
      {terms:["pull-quote","grid-break","reading-path","squint-test"]}
    ]}
   ],
   try:[
    {id:"d1u7-l12-x1", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="10" y="8" width="140" height="150" stroke-width="2"/><rect class="d-inkf" x="20" y="18" width="100" height="12"/><rect class="d-softf" x="20" y="42" width="56" height="4"/><rect class="d-softf" x="20" y="50" width="56" height="4"/><rect class="d-softf" x="20" y="58" width="56" height="4"/><rect class="d-softf" x="20" y="66" width="56" height="4"/><rect class="d-softf" x="84" y="42" width="56" height="4"/><rect class="d-softf" x="84" y="50" width="56" height="4"/><rect class="d-softf" x="84" y="58" width="56" height="4"/><rect class="d-rose" x="40" y="76" width="80" height="2" stroke-width="0"/><rect class="d-rose" x="48" y="83" width="64" height="5" stroke-width="0"/><rect class="d-rose" x="56" y="92" width="48" height="5" stroke-width="0"/><rect class="d-rose" x="40" y="102" width="80" height="2" stroke-width="0"/><rect class="d-softf" x="20" y="110" width="56" height="4"/><rect class="d-softf" x="20" y="118" width="56" height="4"/><rect class="d-softf" x="20" y="126" width="56" height="4"/><rect class="d-softf" x="84" y="110" width="56" height="4"/><rect class="d-softf" x="84" y="118" width="56" height="4"/><rect class="d-softf" x="84" y="126" width="56" height="4"/><rect class="d-softf" x="84" y="134" width="56" height="4"/><rect class="d-panel" x="190" y="8" width="140" height="150" stroke-width="2"/><rect class="d-inkf" x="200" y="18" width="100" height="12"/><rect class="d-softf" x="200" y="42" width="56" height="4"/><rect class="d-softf" x="200" y="50" width="56" height="4"/><rect class="d-softf" x="200" y="58" width="56" height="4"/><rect class="d-softf" x="200" y="66" width="56" height="4"/><rect class="d-softf" x="200" y="74" width="56" height="4"/><rect class="d-softf" x="200" y="82" width="56" height="4"/><rect class="d-softf" x="200" y="90" width="56" height="4"/><rect class="d-softf" x="200" y="98" width="56" height="4"/><rect class="d-softf" x="200" y="106" width="56" height="4"/><rect class="d-softf" x="200" y="114" width="56" height="4"/><rect class="d-softf" x="200" y="122" width="56" height="4"/><rect class="d-softf" x="264" y="42" width="56" height="4"/><rect class="d-softf" x="264" y="50" width="56" height="4"/><rect class="d-softf" x="264" y="58" width="56" height="4"/><rect class="d-softf" x="264" y="66" width="56" height="4"/><rect class="d-softf" x="264" y="74" width="56" height="4"/><rect class="d-softf" x="264" y="82" width="56" height="4"/><rect class="d-softf" x="264" y="90" width="56" height="4"/><rect class="d-softf" x="264" y="98" width="56" height="4"/><rect class="d-softf" x="264" y="106" width="56" height="4"/><rect class="d-softf" x="264" y="114" width="56" height="4"/><rect class="d-softf" x="264" y="122" width="56" height="4"/><rect class="d-gold" x="220" y="70" width="80" height="22" stroke-width="1.5"/><text x="80" y="172" text-anchor="middle" font-weight="bold">A</text><text x="260" y="172" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two pages with a headline and two text columns. In A, the columns stop above a two-line quote that crosses the gap between them, and continue below it. In B, a gold quote box covers several lines of both columns.", q:"Which pull quote is placed well?", options:[
      {t:"A", ok:true, why:"The columns stop above the quote and continue below it, so no words are hidden."},
      {t:"B", why:"The quote box covers lines of the body text."}
    ]},
    {id:"d1u7-l12-x2", after:1, type:"number", q:"On a 14-point baseline grid, the longer of the two blocks above the quote ends at Y 300. You start the rule above the quote one line below it. What Y do you type?", answer:314, tol:0, unit:"", why:"300 + 14 = 314: one line below the longer block.", wrongs:[{v:286, tol:0, why:"286 is above the end of the block, so the rule would cross its last line."},{v:328, tol:0, why:"328 is two lines below. That leaves a small trapped gap above the quote."}]},
    {id:"d1u7-l12-x3", after:1, type:"mcq", q:"Why can the pull quote ignore the column lines when every other block starts on one?", options:[
      {t:"It is the page’s one deliberate break, so it stands out as the second stop", ok:true, why:"A break works because it is the exception."},
      {t:"Quotes must always be centered on the whole page", why:"There is no such rule; this quote is centered over columns 2 to 5."},
      {t:"The Design Lab can’t put a quote on a column line", why:"It can; the choice is a design decision."},
      {t:"Readers always read quotes before headlines", why:"The headline should still lead."}
    ]},
    {id:"d1u7-l12-x4", after:3, type:"sort", q:"On page 15, which blocks start on a column line, and which one is the break?", buckets:["Starts on a column line","The one break"], items:[
      {t:"The headline", b:0, why:"It starts at the left margin, X 643."},
      {t:"The lower body blocks", b:0, why:"They start at X 643 and X 899.5."},
      {t:"The pull quote", b:1, why:"It crosses the gutter between the columns."},
      {t:"The fact box", b:0, why:"It starts on the right column’s line, X 899.5."},
      {t:"The caption", b:0, why:"It starts at X 643, in the left column."}
    ]},
    {id:"d1u7-l12-x5", after:5, type:"order", q:"Put the steps of a pointing test for your spread in order.", items:[
      {t:"Write down the order you want: headline, quote, body", why:"Your plan comes first, so you can compare."},
      {t:"Show the spread for five seconds", why:"A short look shows what stands out."},
      {t:"Hide it", why:"Then they report from memory."},
      {t:"Ask them to point to what they saw first, second and third", why:"Pointing is quick and clear."},
      {t:"Compare their order with yours", why:"The differences show what to fix."}
    ]},
    {id:"d1u7-l12-x6", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="100" y="8" width="140" height="150" stroke-width="2"/><rect class="d-inkf" x="110" y="18" width="70" height="7"/><rect class="d-softf" x="110" y="36" width="56" height="4"/><rect class="d-softf" x="110" y="44" width="56" height="4"/><rect class="d-softf" x="110" y="52" width="56" height="4"/><rect class="d-softf" x="110" y="60" width="56" height="4"/><rect class="d-softf" x="110" y="68" width="56" height="4"/><rect class="d-softf" x="110" y="76" width="56" height="4"/><rect class="d-softf" x="174" y="36" width="56" height="4"/><rect class="d-softf" x="174" y="44" width="56" height="4"/><rect class="d-softf" x="174" y="52" width="56" height="4"/><rect class="d-softf" x="174" y="60" width="56" height="4"/><rect class="d-softf" x="174" y="68" width="56" height="4"/><rect class="d-softf" x="174" y="76" width="56" height="4"/><rect class="d-rose" x="134" y="88" width="72" height="2" stroke-width="0"/><rect class="d-rose" x="142" y="94" width="56" height="4" stroke-width="0"/><rect class="d-rose" x="134" y="102" width="72" height="2" stroke-width="0"/><rect class="d-softf" x="110" y="110" width="56" height="4"/><rect class="d-softf" x="110" y="118" width="56" height="4"/><rect class="d-softf" x="110" y="126" width="56" height="4"/><rect class="d-inkf" x="174" y="110" width="56" height="40"/><rect class="d-softf" x="110" y="140" width="40" height="3"/></svg>', alt:"A page with a small headline at the top, two text columns, a thin quote between them, and a large, dark, solid fact box at the bottom right.", q:"What will most readers see first on this page?", options:[
      {t:"The fact box", ok:true, why:"It is the largest dark shape, and the headline is small. Calm the box or make the headline bigger."},
      {t:"The headline", why:"It is at the top, but it is small and light next to the dark box."},
      {t:"The pull quote", why:"It is thin and pale here."},
      {t:"The caption", why:"It is the smallest text on the page."}
    ]},
    {id:"d1u7-l12-x7", after:8, type:"mcq", q:"Your critique found six small problems. What is the most useful next step?", options:[
      {t:"Fix the two most important ones, then test again", ok:true, why:"Big problems first; a new test shows whether the fixes worked."},
      {t:"Fix all six quickly and skip the second test", why:"Without a test, you don’t know if the fixes helped."},
      {t:"Start again from a blank spread", why:"The page is mostly working; fix it instead."},
      {t:"Leave them, because readers never notice small problems", why:"Small problems add up, and some are easy to fix."}
    ]}
   ],
   apply:{intro:"Use this practice in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Test a real page", how:["Run a pointing test on a page you made: a flyer, a newsletter or a slide.","Fix the two biggest problems, then test again."]},
     {t:"Find pull quotes", how:["Find two pull quotes in magazines or on news websites.","For each, note how the text makes room for it, and whether it is the second thing you notice."]},
     {t:"Reflect", how:["What did your reader see first, and was it what you planned?","What would you check first next time?"]}
   ], proof:"Saved versions Full spread and Final, notes from a pointing test, and two sentences about what you changed and why."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Review how a grid organizes a page before you break it once."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.4 Organizational Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/"}
   ]
  },
  /* ===================== LESSON 11 · Practice: the phone version, and the poster again ===================== */
  {id:"d1u7-l11", title:"Practice: the phone version, and the poster again", minutes:70,
   hook:{q:"The street trees feature will also appear on the magazine’s website. What should happen to the two columns, the page numbers and the pull quote on a phone?", options:["One column; no page numbers; the quote placed between paragraphs","Keep the A4 page and let readers zoom in","Two narrower columns, with page numbers at the bottom"], answer:0,
     reveal:"**One column, no page numbers, the quote between paragraphs.** A phone version keeps the content and changes the arrangement. In this lesson you make the first screen of the phone version, then lay out the night market poster again and compare it with your first try from lesson 1."},
   goals:[
     "Turn a print page into a phone layout of the same content",
     "Lay out the starting poster again with everything from this unit",
     "Compare your starting and final posters, and explain what changed",
     "Test two versions with a reader, fairly"
   ],
   learn:[
    {h:"From page to phone", body:[
      {lead:"In lesson 9 you saw that a phone version is a new layout, not a shrunken page. Now do it with your own page."},
      "A printed page shows everything at once. A phone shows one screen at a time, and people scroll. So the phone version needs an order, from top to bottom, and its first screen must make people want to keep reading.",
      {table:[["Print spread","Phone version"],["Running head “Common Ground · Autumn issue”","A small header bar with the magazine’s name"],["Kicker, headline, standfirst","The same order, at the top; headline about 28–32 px"],["Picture on page 14","Under the headline, the full width of the screen"],["Caption beginning “Left:”","Under the picture, without “Left:”"],["Body in two columns","One column, 17 px, line height about 1.5"],["Pull quote across the gutter","Between two paragraphs, further down"],["Fact box at the end","At the end of the article"],["Folios 14 and 15","None: screens don’t have page numbers"]]},
      "The phone grid is different too. On a 390-px screen, use 4 columns with margins of about 20 px. Most blocks span all 4 columns."
    ]},
    {h:"The first screen", body:[
      "When you change the format, the Design Lab shrinks the text along with the page: the 10-point body text of your spread becomes about 3 px, far too small. Expect to reset every size.",
      {ex:"Phone screen, 390 × 844 px. Grid: 4 columns, margin 20, gutter 16, baseline 8.\nHeader bar: Box, 0, 0, 390 × 56, dark green; “Common Ground” in white, 16 px, bold.\nKicker “CITY LIFE”: 12 px, tracked capitals, rust, at Y 80.\nHeadline: Baskervville 700, 30 px, line height 1.15, Width 350, at Y 100: about three lines.\nPicture: X 0, Width 390, Height 230, under the headline.\nCaption: 13 px, gray, under the picture, with margins of 20.\nStandfirst: 18 px, line height 1.4, dark gray.\nBody: Open Sans 17 px, line height 1.5, Width 350. Only its first lines fit on the first screen; the rest would scroll.", label:"Worked example"},
      {fig:'<svg viewBox="0 0 340 220"><rect class="d-panel" x="120" y="6" width="100" height="208" rx="12" stroke-width="2"/><rect class="d-inkf" x="120" y="18" width="100" height="14"/><rect class="d-rose" x="128" y="40" width="24" height="3" stroke-width="0"/><rect class="d-inkf" x="128" y="48" width="84" height="8"/><rect class="d-inkf" x="128" y="59" width="84" height="8"/><rect class="d-inkf" x="128" y="70" width="50" height="8"/><rect class="d-soft" x="120" y="86" width="100" height="56" stroke-width="1.5"/><rect class="d-softf" x="128" y="146" width="70" height="3"/><rect class="d-softf" x="128" y="156" width="84" height="5"/><rect class="d-softf" x="128" y="164" width="70" height="5"/><rect class="d-softf" x="128" y="176" width="84" height="4"/><rect class="d-softf" x="128" y="184" width="84" height="4"/><rect class="d-softf" x="128" y="192" width="84" height="4"/><text class="s" x="112" y="29" text-anchor="end">header bar</text><text class="s" x="112" y="64" text-anchor="end">headline</text><text class="s" x="112" y="118" text-anchor="end">picture</text><text class="s" x="228" y="150">caption</text><text class="s" x="228" y="164">standfirst</text><text class="s" x="228" y="188">body begins</text></svg>', alt:"A phone screen with, from the top: a dark header bar, a short colored kicker line, a three-line headline, a picture across the full width, a short caption line, two lines of standfirst and the first lines of the body text.", cap:"The first screen of the phone version, from top to bottom."},
      "On the first screen, the reader should see the kicker, the headline, the picture and the start of the text. If the headline is so big that the picture is pushed below the first screen, make the headline a little smaller."
    ]},
    {h:"Make the phone version", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"layout", task:"d1u7-l11-s1", start:"article-page", textLabel:"Your brief", t:"Your turn 1: the phone version",
       prompt:"Start from your Final version of the spread and make the first screen of the phone version: one column on a 4-column grid, readable sizes, and the content in a clear order. Save.",
       text:"**The phone version: first screen.**\n\n1. When the task opens, use **Start from a saved version…** and choose **Final** (or **Full spread**) from lesson 11.\n2. Under **Page and grid**, set **Format** to **Phone screen (390 × 844 px)**. Turn on **Device frame**. Everything shrinks.\n3. Set **Columns** 4, **Margin** 20, **Gutter** 16.\n4. Delete both folios. Turn the running head into a small header bar at the top: tap **＋ Shape** → **Box**, set X 0, Y 0, Width 390, Height 56 and a dark fill (the lab puts it behind the text), then move the running head onto it and make it white, bold, about 16 px.\n5. Stack the content in this order: kicker, headline, picture, caption, standfirst, body.\n6. Reset the sizes: headline about 30 px, standfirst about 18 px, body **17 px** with line height about 1.5, caption about 13 px.\n7. Give every text block a Width of 350 (all 4 columns) so it starts at the left margin.\n8. The pull quote and the fact box come later in the article, below the first screen. Delete them from this screen, or move them below the page for now.\n9. Save a version named **Phone**.",
       rubric:["The format is Phone screen with 4 columns and margins of about 20","Body text is about 17 px, and nothing is smaller than about 12 px","The order from the top is kicker, headline, picture, caption, standfirst, body","The headline, the picture and the start of the text are all on the first screen","There are no page numbers","I saved a version named Phone"]},
      "If your Final version is missing, keep the article page that the task opens with, or do lesson 11 first. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Header bar: dark green #1D3B3A, 56 px tall; “Common Ground” white, 16 px, Inter 700, X 20. Contrast about 12 : 1.\nKicker: “CITY LIFE”, 12 px, tracked, rust #A24A28, X 20, Y 80.\nHeadline: 30 px, three lines, X 20, Y 100, Width 350.\nPicture: X 0, Y 216, 390 × 230.\nCaption: “A row of plane trees on Station Road, planted in the 1950s.” 13 px, #555555, X 20, Y 456.\nStandfirst: 18/25, #444444, X 20, Y 500, three lines.\nBody: 17/25.5, X 20, Y 592: the first eight or nine lines fit above the bottom edge.", label:"Model answer to Your turn 1"},
      "This first screen gives a reader everything they need to decide to read on: what the story is about, a picture, and the start of the text at a comfortable size. In a real website, the rest of the article continues as one column below. The pull quote goes between two paragraphs, and the fact box goes at the end, as the table at the start of this lesson shows. Lesson 9 explained why the order is planned first."
    ]},
    {h:"The poster again", body:[
      "Now return to the task from the very start of this unit. The Design Lab will show your starting poster beside this one.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u7-l1-s0-after", start:"poster-messy", textLabel:"Your brief", t:"Final task: lay out the night market poster",
       prompt:"Lay out the night market poster again, using what you learned in this unit: margins, groups and spacing, the grid, one break if it helps, a clear reading path. Keep every word. Save, then compare it with your starting version.",
       text:"**Final task: lay out the night market poster.**\n\nThis is the same task as in lesson 1. The lab opens the flat, centered version.\n\n**Words on the poster (keep them all):** Night Market by the River · Friday, August 21 · 6 p.m. to 11 p.m. · Riverside Park, East Gate · Street food from 30 stalls · Live music and a lantern walk · Free entry · Everyone welcome\n\n**Your job:** make the poster clear from across a street and pleasant up close. Make sure **Grid** is on.\n\n**Ideas from this unit:** decide the margins first; make groups with small gaps inside and bigger gaps between; put every block on the 6-column grid, typing X and Width if needed; use rows to place the groups; break the grid once, only if it points to something important; plan the path: name, then when and where, then details; check with the Squint test and at 100% zoom.\n\nThen save a version and compare it with your starting version.",
       rubric:["Every word from the brief is on my poster","Nothing touches the edges; the margins are clear","The words form three or four clear groups, with bigger gaps between groups than inside them","Every block starts on a column line, except at most one deliberate break","The path is clear: the name first, then when and where, then the details","I saved a version and compared it with my starting poster"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Background: deep blue #1B2A41. Grid: 6 columns, 8 rows, margins 36.\nTop right, the one break: a large Moon symbol, 160 px, yellow #F2B84B, overlapping the top margin and the right edge of column 6.\nName: “Night Market by the River”, Jost 700, 60 pt, line height 1.05, cream #FBF7F0, X 36, starting in row 2, 5 columns wide, on two lines. Contrast about 13.5 : 1.\nWhen and where, starting in row 4: “Friday, August 21” in yellow, Jost 700, 26 pt; “6 p.m. to 11 p.m.” and “Riverside Park, East Gate” in cream, Inter 18 pt, each 6 pt below the line above.\nDetails, starting in row 6: “Street food from 30 stalls” and “Live music and a lantern walk”, Inter 15 pt, cream, 4 columns wide.\nBottom row: “Free entry · Everyone welcome”, Inter 600, 16 pt, yellow, at the bottom margin.\nAll text flush left at X 36.", label:"Model answer to Your turn 2"},
      "Compare your two versions with the wipe. In the starting version, everything had the same size and the same gaps, centered in the middle of the page. In the final version, the name leads, the date is easy to find, the groups are clear and [[flush-left|flush left]], and the open space is on purpose. Your poster can look completely different from the model; check it against the rubric, not against the model."
    ]},
    {h:"Compare and test", body:[
      {h:"Your turn 3"},
      {ol:[
        "Open the compare wipe for the poster and look at both versions at **Fit** and at 100%.",
        "Write three things that changed, and name the lesson each idea came from, such as “Lesson 2: gaps between groups”.",
        "Show both versions to one person, side by side, without saying which is newer. Ask: “Which one tells you faster when and where the market is?” Then: “Why?”",
        "Write one thing you would still improve."
      ]},
      "If you can’t ask anyone, put both versions away for a few hours, then look at them side by side as if they were new, and answer the two questions yourself. A sample reflection is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. Lesson 1: I added real margins. My first poster had text almost touching the sides.\n2. Lesson 2: I made three groups with bigger gaps between them. Before, every line had the same gap.\n3. Lesson 6: the date is now second in the path, in yellow, right under the name. Before, it was the second of seven equal lines.\nReader test: my neighbor chose the new version in about two seconds. She said: “The date jumps out.”\nStill to improve: the details lines feel a little small from a distance.", label:"Sample reflection"},
      "Naming the lesson behind each change helps you remember why it works, so you can use it again without the lesson. If your reader chose the old version, ask why. Sometimes the answer is a real point, such as “it looks friendlier”, that you can bring into your next version."
    ]},
    {h:"What you can do now", body:[
      "In this unit you learned to design a whole page. You chose formats and margins, used white space, and built column, modular and baseline grids. You also broke a grid on purpose, planned reading paths, combined pictures with text, kept pages consistent and made layouts for different screens.",
      {key:"Choose the format, set the grid, group with space, lead the eye, and test with a real reader."},
      "Unit 8 is about images: what they do and how to crop and edit them honestly. It also shows where to find images legally and how to describe them for people who can’t see them."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Shrinking the print page onto a phone","A one-column layout with reset sizes"],["Keeping page numbers on screens","Remove them; use headings and a header bar"],["A headline so big that the picture falls off the first screen","Balance the first screen"],["Comparing versions only at Fit zoom","Also look at 100%"],["Telling the reader which version is new","Show both without saying"],["Judging your work against the model","Judge it against the rubric and the job"]]}
    ]}
   ],
   try:[
    {id:"d1u7-l11-x1", after:0, type:"sort", q:"Where does each part of the print page go in the phone version?", buckets:["Keep, rearranged","Drop or replace"], items:[
      {t:"The headline", b:0, why:"It stays at the top."},
      {t:"The folios 14 and 15", b:1, why:"Screens don’t have page numbers."},
      {t:"The pull quote", b:0, why:"It goes between two paragraphs."},
      {t:"The word “Left:” in the caption", b:1, why:"On a phone, the caption goes under its own picture."},
      {t:"The fact box", b:0, why:"It goes at the end of the article."}
    ]},
    {id:"d1u7-l11-x2", after:1, type:"mcq", q:"After you switch your spread to the Phone screen format, the body text is about 3 px. What should you do?", options:[
      {t:"Reset the body to about 17 px", ok:true, why:"Phones need comfortable body sizes and one column."},
      {t:"Keep it as it is, because readers can always zoom in with two fingers", why:"Readers shouldn’t have to zoom to read."},
      {t:"Make it 10 px so that more text fits", why:"That is still far too small on a phone."},
      {t:"Change the format back to A4", why:"The job is a phone version."}
    ]},
    {id:"d1u7-l11-x3", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 212"><rect class="d-panel" x="60" y="8" width="90" height="180" rx="10" stroke-width="2"/><rect class="d-inkf" x="68" y="20" width="74" height="70"/><rect class="d-softf" x="68" y="98" width="74" height="4"/><rect class="d-softf" x="68" y="106" width="74" height="4"/><rect class="d-panel" x="190" y="8" width="90" height="180" rx="10" stroke-width="2"/><rect class="d-inkf" x="198" y="20" width="74" height="22"/><rect class="d-soft" x="190" y="50" width="90" height="56" stroke-width="1.5"/><rect class="d-softf" x="198" y="114" width="74" height="4"/><rect class="d-softf" x="198" y="122" width="74" height="4"/><rect class="d-softf" x="198" y="130" width="74" height="4"/><text x="105" y="200" text-anchor="middle" font-weight="bold">A</text><text x="235" y="200" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two phone screens. In A, a huge headline fills the top half and two lines of text follow; no picture is visible. In B, a smaller headline, then a picture across the full width, then several lines of text.", q:"Which first screen works better for the feature?", options:[
      {t:"A", why:"The headline is so big that the picture and most of the text fall below the first screen."},
      {t:"B", ok:true, why:"The headline, the picture and the start of the text all fit on the first screen."}
    ]},
    {id:"d1u7-l11-x4", after:5, type:"mcq", q:"Your starting poster and your final poster are both saved. What is the fairest way to test them with a reader?", options:[
      {t:"Show both side by side without saying which is new", ok:true, why:"Knowing which is yours can change what people say."},
      {t:"Show only the new one and ask if they like it", why:"Without a comparison, the answer tells you little."},
      {t:"Tell them the new one took longer, then ask which is better", why:"That pushes them toward the new one."},
      {t:"Ask a designer friend to choose for you", why:"Test with someone like the real audience."}
    ]},
    {id:"d1u7-l11-x5", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="20" y="8" width="120" height="170" stroke-width="2"/><rect class="d-softf" x="40" y="70" width="80" height="5"/><rect class="d-softf" x="40" y="80" width="80" height="5"/><rect class="d-softf" x="40" y="90" width="80" height="5"/><rect class="d-softf" x="40" y="100" width="80" height="5"/><rect class="d-softf" x="40" y="110" width="80" height="5"/><rect class="d-softf" x="40" y="120" width="80" height="5"/><rect class="d-softf" x="40" y="130" width="80" height="5"/><rect class="d-panel" x="200" y="8" width="120" height="170" stroke-width="2"/><rect class="d-inkf" x="212" y="30" width="90" height="16"/><rect class="d-inkf" x="212" y="50" width="60" height="16"/><rect class="d-gold" x="212" y="84" width="60" height="8" stroke-width="0"/><rect class="d-softf" x="212" y="96" width="70" height="5"/><rect class="d-softf" x="212" y="104" width="70" height="5"/><rect class="d-softf" x="212" y="126" width="80" height="4"/><rect class="d-softf" x="212" y="134" width="80" height="4"/><rect class="d-gold" x="212" y="160" width="70" height="6" stroke-width="0"/><text x="80" y="188" text-anchor="middle" font-weight="bold">Start</text><text x="260" y="188" text-anchor="middle" font-weight="bold">Final</text></svg>', alt:"Two posters. The starting one has seven equal centered lines in the middle of the page. The final one has a large two-line name at the top left, then a yellow date line with two smaller lines under it, then two detail lines, and a yellow line at the bottom, all flush left in clear groups.", q:"Which change in the final poster comes mainly from the lesson on white space?", options:[
      {t:"Bigger gaps between groups", ok:true, why:"Lesson 2: space shows structure."},
      {t:"The name of the market is now much larger than the details below it", why:"That is hierarchy, from Unit 3 and Unit 6."},
      {t:"The date is yellow", why:"That is color and emphasis."},
      {t:"Every line starts at the left margin", why:"That is alignment on the grid."}
    ]},
    {id:"d1u7-l11-x6", after:7, type:"mcq", q:"Your reader prefers your starting poster because “it looks friendlier”. What is the most useful next step?", options:[
      {t:"Ask why, and try that idea", ok:true, why:"A reader’s reason can improve your next version."},
      {t:"Ignore it, because the final version follows all the rules from the unit", why:"Rules serve the audience, not the other way around."},
      {t:"Delete the final version", why:"One opinion doesn’t cancel your improvements."},
      {t:"Keep asking people until someone prefers the final one", why:"That looks for agreement, not for information."}
    ]}
   ],
   apply:{intro:"Use this practice in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Make a phone version of something real", how:["Take a flyer, poster or one-page document you made.","Plan its phone version: the order, the sizes, what to drop. Make it in the lab or on paper."]},
     {t:"Lay out something for a friend", how:["Offer to lay out a notice, a menu or an invitation for a friend, a club or a neighbor.","Use a grid, clear groups and one clear first thing."]},
     {t:"Reflect", how:["Which idea from this unit changed your work the most?","Which part of layout do you want to practice more?"]}
   ], proof:"A saved phone version of the feature, the final night market poster compared with the starting one, and a written comparison with notes from a reader test."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Review the multi-column grid: the phone version turns its columns into one."}],
   sources:[
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.10 Reflow", url:"https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"}
   ]
  }
  ],
  cpBank:[
   {id:"d1u7-cp01", lesson:"d1u7-l1", level:2, q:"Amara designed a flyer for A4. Her printer in another country uses US Letter. What should she do?", options:[
     {t:"Check the layout on Letter too", ok:true, why:"The shapes differ, so margins and edges can shift."},
     {t:"Nothing: A4 and Letter are the same size", why:"Letter is 216 × 279 mm; A4 is 210 × 297 mm."},
     {t:"Print it at A5, which has the same shape as Letter", why:"A5 has the A shape, not the Letter shape."},
     {t:"Remove the margins so the content fits both sizes", why:"Margins protect content; removing them makes things worse."}
   ]},
   {id:"d1u7-cp02", lesson:"d1u7-l2", level:2, q:"On a contact card, the label “Phone” is exactly halfway between the number above it and the number below it. What should change?", options:[
     {t:"Move the label closer to its own number", ok:true, why:"The space inside a group must be smaller than the space around it."},
     {t:"Make every gap on the card bigger by the same amount", why:"Equal gaps keep the label ambiguous."},
     {t:"Make the label bold", why:"Weight doesn’t show which number it belongs to."},
     {t:"Remove the label", why:"The label is useful; it just needs grouping."}
   ]},
   {id:"d1u7-cp03", lesson:"d1u7-l3", level:2, q:"A page has 6 columns of 80 pt and gutters of 16 pt. How wide is a picture that spans 3 columns?", options:[
     {t:"272 pt", ok:true, why:"3 × 80 + 2 × 16 = 240 + 32 = 272."},
     {t:"240 pt", why:"You left out the 2 gutters inside the span."},
     {t:"288 pt", why:"You counted 3 gutters; a 3-column span has 2."},
     {t:"256 pt", why:"Check the gutters: there are two of 16 pt."}
   ]},
   {id:"d1u7-cp04", lesson:"d1u7-l4", level:2, q:"Two text columns on a page don’t line up: the lines of the right column fall between the lines of the left one. Both use 10/14. What is the most likely cause?", options:[
     {t:"They start on different baselines", ok:true, why:"The leading is the same, but the start is different. Put both tops on the same grid line."},
     {t:"The gutter between the columns is too wide", why:"The gutter doesn’t affect line heights."},
     {t:"The right column uses a different typeface", why:"Both use 10/14; the start is the issue."},
     {t:"The page has too many rows", why:"Rows don’t change the line spacing of text."}
   ]},
   {id:"d1u7-cp05", lesson:"d1u7-l5", level:3, q:"A café poster lines up perfectly. The owner adds a turned “Now open Sundays” sticker, plus turned prices, a turned logo and a turned photo. What is the problem?", options:[
     {t:"Too many breaks: none stands out", ok:true, why:"A break works because it is the exception: one, or two at most."},
     {t:"Stickers should never be turned", why:"A turned sticker is a classic, clear break."},
     {t:"Prices must always be in the largest type", why:"The problem is the number of breaks, not the price size."},
     {t:"Turned elements can’t be printed", why:"Printers print turned elements without trouble."}
   ]},
   {id:"d1u7-cp06", lesson:"d1u7-l6", level:3, q:"A colleague says: “Eye-tracking proves people read in an F, so let’s lay out our poster as an F.” What is the best reply?", options:[
     {t:"Explain that the F is a web warning sign", ok:true, why:"The F-pattern is a warning sign from web studies, not a layout."},
     {t:"Yes, every reader follows an F on every page", why:"The pattern depends on the page, the reader and the task."},
     {t:"No, eye-tracking has never been used to study reading", why:"It has been used for decades."},
     {t:"Use a Z instead, because the Z is proven by research", why:"The Z is a rule of thumb, not a research finding."}
   ]},
   {id:"d1u7-cp07", lesson:"d1u7-l7", level:2, q:"Kenji puts white text on a photo with a bright sky on one side. The Design Lab’s contrast line says it passes. What should he do?", options:[
     {t:"Put a solid shape behind the text, then check again", ok:true, why:"The lab checks text against the page color and shapes only."},
     {t:"Trust the number: it checks the photo too", why:"It doesn’t look at pictures."},
     {t:"Make the text thinner so it looks lighter", why:"Thinner text needs more contrast, not less."},
     {t:"Move the text to the brightest part of the sky", why:"White on bright sky is the worst place."}
   ]},
   {id:"d1u7-cp08", lesson:"d1u7-l8", level:2, q:"In a 24-page booklet in English, where should the page number of page 10 usually go?", options:[
     {t:"At the bottom left, on the outside corner", ok:true, why:"Even pages are left-hand pages; numbers usually go at the outside corners."},
     {t:"At the bottom right, on the outside corner", why:"That is where odd, right-hand pages put their numbers."},
     {t:"Next to the spine", why:"Numbers near the spine are hard to see when flipping."},
     {t:"Anywhere, as long as it is small", why:"Consistent positions help readers find their place."}
   ]},
   {id:"d1u7-cp09", lesson:"d1u7-l9", level:3, q:"A desktop page has three columns: links on the left, an article in the middle, and opening hours with a map on the right. What is the best phone version?", options:[
     {t:"One column, stacked by priority", ok:true, why:"Stack by priority and keep everything important."},
     {t:"The same three columns, just narrower", why:"Three columns are unreadable on a phone."},
     {t:"Only the article; the hours and map are removed to save space", why:"Don’t hide important content on phones."},
     {t:"The desktop page, so readers can zoom in", why:"That fails reflow and makes people scroll sideways."}
   ]},
   {id:"d1u7-cp10", lesson:"d1u7-l10", level:2, q:"In a two-page spread, the headline runs across both pages, through the fold in the middle. What is the risk?", options:[
     {t:"Letters near the middle can vanish into the fold", ok:true, why:"Keep words away from the spine."},
     {t:"Headlines can’t be longer than one page", why:"Spanning a spread is possible if the fold is avoided."},
     {t:"The headline will print in the wrong color", why:"The fold doesn’t change color."},
     {t:"Readers will think it is two different headlines", why:"The physical fold is the main problem."}
   ]},
   {id:"d1u7-cp11", lesson:"d1u7-l11", level:2, q:"You switch your A4 article page to the Phone screen format in the Design Lab. What is the first thing to fix?", options:[
     {t:"The text sizes, which have become too small to read", ok:true, why:"Reset the body to about 17 px, in one column."},
     {t:"The colors, because phones show colors differently", why:"Colors stay the same; the sizes are the urgent problem."},
     {t:"The page numbers, which must move to the top", why:"Screens don’t need page numbers at all."},
     {t:"Nothing: the lab makes the page responsive", why:"The lab only stretches and shrinks; you lay out again."}
   ]},
   {id:"d1u7-cp12", lesson:"d1u7-l6", level:3, q:"A heatmap of a news page shows a warm patch on each subheading and little on the text between them. What does this most likely show?", options:[
     {t:"A layer-cake scan, from heading to heading", ok:true, why:"The eyes jump from heading to heading; NN/g found this effective when subheadings are clear."},
     {t:"That nobody understood the text between the headings", why:"Heatmaps show looking, not understanding."},
     {t:"An F-pattern caused by a wall of text without any headings", why:"This page has clear subheadings."},
     {t:"A Z-pattern, proven by the study", why:"The Z is a rule of thumb, not this finding."}
   ]}
  ],
  codex:[
   {id:"page-format-margins", title:"Page formats and margins", aka:["format","paper size","A4","US Letter","margins","spread","orientation"], tags:["layout","print","screens"],
    summary:"Choosing the size and shape of a page or screen, and the empty frame around its content.",
    levels:{
     starter:[
      "The **format** is the size and shape of what you design: an A4 page, a US Letter page, a square social post, a phone screen. Choose it from the job: where people see it, how they hold it, and how it is made.",
      "**Margins** are the empty space between the edge and the content. They frame the content, protect it from cutting errors, thumbs and rounded screen corners, and give the eye a rest. Text close to the edge looks crowded.",
      {key:"Choose the format first, then design inside it with clear margins."}
     ],
     builder:[
      "Most countries use the ISO 216 **A sizes**. A4 is 210 × 297 mm; halving it gives A5 with the same shape, because the sides are in the ratio 1 : √2 (about 1.41). The United States and Canada mainly use **US Letter**, 8.5 × 11 inches, which is wider and shorter and changes shape when halved.",
      "Screens and social formats are measured in pixels: a square post is often 1080 × 1080 px, a story 1080 × 1920 px. Portrait formats are taller than wide; landscape formats are wider than tall.",
      "Good starting margins are about 12–20 mm on A4 or Letter, about 10 mm on A5, and about 16–24 px on a phone. Adjust them by eye. When you change the format of an existing design, lay it out again rather than stretching it."
     ],
     pro:[
      "Bound documents are planned as **spreads**, two facing pages. Inside margins are usually narrower than outside ones, because the two inside margins meet and read as one strip; bottom margins are often the widest. Jan Tschichold described a 2 : 3 : 4 : 6 proportion (inside, top, outside, bottom) for books, reconstructed from measuring old books; historians still debate how exactly earlier scribes and printers worked.",
      "In bookbinding, “gutter” can mean the inside margins; in a layout grid it means the gap between columns.",
      "Print jobs that run to the edge need bleed and a safe area, covered in Unit 11. Social formats have areas where apps place buttons and names; keep key words out of them."
     ]
    },
    related:["white-space-in-layout","columns-and-gutters","swiss-style-grid"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"The single-column grid and margins on a spread."}],
    sources:[{t:"Wikipedia: ISO 216", url:"https://en.wikipedia.org/wiki/ISO_216"},{t:"Wikipedia: Canons of page construction", url:"https://en.wikipedia.org/wiki/Canons_of_page_construction"}],
    checked:"2026-12"},
   {id:"white-space-in-layout", title:"White space in layout", aka:["macro white space","micro white space","trapped white space","spacing scale","negative space"], tags:["layout","spacing"],
    summary:"Using empty space to show structure: two scales of white space, leftover pockets to avoid, and a short set of spacing steps.",
    levels:{
     starter:[
      "White space is the empty area of a design, whatever its color. **Macro white space** is the big space: margins and the gaps between sections. **Micro white space** is the small space: between lines, letters and list items, and inside buttons.",
      "Space shows which things belong together. Keep the space inside a group smaller than the space around it.",
      {key:"Small gaps inside groups, bigger gaps between groups, the biggest around the edges."}
     ],
     builder:[
      "**Trapped white space** is an empty pocket closed in by content, such as a hole in the middle of a page. It looks accidental. Move the spare space to the edges or around a group instead.",
      "A **spacing scale** is a short list of gap sizes used everywhere. Screen designers often use steps of 4 or 8 px (8, 16, 24, 32, 48); print designers often use fractions and multiples of the body line height (6, 12, 24, 36 pt with 12-pt lines). With four or five steps, spacing stays consistent.",
      "How much space depends on the job: a schedule is dense on purpose but still needs space between groups; an invitation can be open and calm."
     ],
     pro:[
      "Spacing decisions are easiest when they follow the type: a spacing scale based on the leading lines up with a baseline grid. Large type may need extra space around it optically.",
      "W3C’s cognitive accessibility guidance includes the design pattern “Use white spacing”: enough space between blocks of content helps people who find dense pages hard to read or remember.",
      "When clients ask to “fill the empty space”, explain what it does: it separates groups, frames the main message and sets the mood."
     ]
    },
    related:["space-figure-ground","alignment-and-proximity","modular-baseline-grids"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"W3C: Cognitive Accessibility Design Pattern: Use White Spacing", url:"https://www.w3.org/WAI/WCAG2/supplemental/patterns/o3p10-whitespace/"}],
    checked:"2026-12"},
   {id:"columns-and-gutters", title:"Columns and gutters", aka:["column grid","manuscript grid","multi-column grid","12-column grid","span"], tags:["layout","grid"],
    summary:"Choosing the number of columns from the content and the measure, calculating spans, and setting gutters.",
    levels:{
     starter:[
      "A **manuscript grid** has one column of text; it suits a novel, a letter or a phone article. A **column grid** divides the page into several columns; it suits magazines, brochures and websites.",
      "Grid columns are building units, not text columns. A block **spans** several grid columns: a picture over 4, a caption over 2.",
      {key:"Let the measure decide the text columns, then choose a grid that can hold them."}
     ],
     builder:[
      "Estimate the measure: in many typefaces the average character is about half the font size wide. On A4 with 499 pt inside the margins and 10.5-pt body text, one column holds about 95 characters (too long), two about 46 (comfortable), three about 30 (too short).",
      "Column width = (page width − 2 × margin − (columns − 1) × gutter) ÷ columns. A span of n columns = n × column + (n − 1) × gutter.",
      "Grids with more, smaller columns are flexible: 6 columns split into halves, thirds and 4 + 2; 12 columns into halves, thirds, quarters and sixths."
     ],
     pro:[
      "Gutters must stop the eye from jumping into the next column. A common starting point is about one line of body leading (14 pt for 10/14 text). Very narrow gutters, as in newspapers, often get a thin column rule.",
      "Odd grids such as 5 columns make asymmetric layouts easy (3 + 2, 4 + 1). Whatever grid you choose, type exact positions and widths when snapping is unreliable; “almost” on the grid looks like a mistake."
     ]
    },
    related:["swiss-style-grid","modular-baseline-grids","measure-line-length"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Single-column and multi-column grids."}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.4 Organizational Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/"}],
    checked:"2026-12"},
   {id:"modular-baseline-grids", title:"Modular and baseline grids", aka:["modular grid","module","field","baseline grid","hierarchical grid","Gerstner","Capital grid"], tags:["layout","grid","typography"],
    summary:"Adding rows to make modules, lining up text lines with a baseline grid, and other kinds of grid.",
    levels:{
     starter:[
      "Add rows to a column grid and the cells where columns and rows cross are **modules**. A **modular grid** lets you place pictures and text on whole modules. It suits catalogs, programs, social posts and schedules.",
      "A **baseline grid** is a set of evenly spaced horizontal lines, usually at the body text’s leading. Every line of body text is on one, so lines in neighboring columns line up.",
      {key:"Columns and rows line up the blocks; the baseline grid lines up the lines of text."}
     ],
     builder:[
      "Rows are calculated like columns: row height = (page height − 2 × margin − (rows − 1) × gap) ÷ rows. On a 1080-px square with margins of 72, 6 rows and 24-px gaps, each row is 136 px.",
      "For a baseline grid, set the grid to the body leading (14 pt for 10/14 text), make paragraph gaps whole lines, and start neighboring columns on the same line. Headings may take two lines, or the body must return to the grid after them.",
      "A **hierarchical grid** has zones of different sizes drawn for one kind of page, such as a website with a header, main area and side area."
     ],
     pro:[
      "Josef Müller-Brockmann called modules “fields” in *Grid Systems in Graphic Design* (1981). Karl Gerstner’s grid for the magazine *Capital* (1962–63) used 58 units with 2-unit gutters, so one page could hold 2, 3, 4, 5 or 6 equal columns.",
      "Grids are older and more widespread than Swiss modernism: Japanese manuscript paper (*genkō yōshi*) gives every character a square, and scribes in many traditions ruled lines and text frames.",
      "Layout apps such as Scribus, InDesign and Affinity Publisher can snap text to a baseline grid. In print, aligned baselines on both sides of a thin sheet also reduce show-through."
     ]
    },
    related:["columns-and-gutters","leading-line-spacing","swiss-style-grid"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Modular grid and baseline grid."}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.4 Organizational Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/"},{t:"Karl Gerstner’s layout grid (ms-studio notes)", url:"https://ms-studio.net/notes/karl-gerstners-layout-grid/"}],
    checked:"2026-12"},
   {id:"breaking-the-grid", title:"Breaking the grid", aka:["grid break","off the grid","bleeding image","overlap","rotated element"], tags:["layout","grid","emphasis"],
    summary:"Stepping outside the grid on purpose, once, to create a focal point, without hiding words.",
    levels:{
     starter:[
      "A **grid break** is one element that steps out of the grid on purpose: a photo off the edge of the page, a quote across a gutter, a turned sticker, a headline over a picture. Because everything else lines up, the break gets attention.",
      {key:"Line everything up, then let one thing step out, clearly, for a reason."}
     ],
     builder:[
      "Follow a few rules. Have a grid first. Make the break clear (cross an edge by a lot, or turn 15 degrees or more), because a near miss looks like an error. Break once or twice per page, for the most important message, and never cover or cut words.",
      "In the Design Lab, turn Snap off only while placing the break, and check the contrast line for any text on the breaking element."
     ],
     pro:[
      "Breaking grids has a history: Wolfgang Weingart broke Swiss order from inside the Basel school from the late 1960s, and 1990s magazine designers such as David Carson layered and turned type almost freely. Müller-Brockmann himself called the grid system “an aid, not a guarantee”.",
      "On screens, overlaps and rotations must survive narrow widths, larger text and screen readers. Check that no text is covered at any width and that the reading order still makes sense without the break."
     ]
    },
    related:["rule-breaking-design","contrast-and-emphasis","columns-and-gutters"],
    read:[{book:"gdppf", where:"Chapter 1 “Design History”, Section 1.8 “Post Modern”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 1.8 Post Modern (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/1-8-post-modern/"}],
    checked:"2026-12"},
   {id:"reading-paths-evidence", title:"Reading paths and eye-tracking", aka:["F-pattern","layer-cake pattern","Z-pattern","Gutenberg diagram","heatmap","eye-tracking","above the fold"], tags:["layout","research","hierarchy"],
    summary:"What eye-tracking measures, what the main web studies found and under which conditions, and which popular shapes are only rules of thumb.",
    levels:{
     starter:[
      "Eyes move in jumps and stops (fixations). The order of the stops is the **reading path**. **Eye-tracking** records it; a **heatmap** adds up many people’s fixations, and a gaze plot shows one person’s path.",
      "Heatmaps show where people looked on one page, for one task. They don’t show why, or whether people understood.",
      {key:"Build the reading path with hierarchy. Don’t copy a pattern shape as a layout."}
     ],
     builder:[
      "The Nielsen Norman Group reported four useful findings. The **F-pattern** appears when a page has little formatting, the reader wants to be quick, and the reader isn’t committed to reading everything (Pernice, 2017). The **layer-cake pattern**, jumping from heading to heading, is “by far the most effective way to scan pages” when subheadings are clear and informative (Pernice, 2019). In a 2017 study, about 80% of fixations fell on the left half of web pages, and the pattern tends to be mirrored on right-to-left sites. In 2018, about 57% of viewing time was on the first screen and 74% on the first two.",
      "The **Gutenberg diagram** (often credited to Edmund Arnold) and the **Z-pattern** are rules of thumb. *Universal Principles of Design* notes that the Gutenberg diagram predicts eye movement only for evenly spread content and that there is little evidence for claimed benefits. A strong focal point changes where people look first."
     ],
     pro:[
      "Eye-tracking has limits. Heatmaps average different paths, the task changes the pattern, and looking is not reading. Eye-trackers can’t show what people notice at the edge of their vision, and most famous studies used left-to-right websites. Apply findings only to the kind of page and task that was studied.",
      "Reading direction follows the script: Arabic and Hebrew pages start at the top right; vertical Japanese text is read in columns from the right.",
      "Simple checks help too: a five-second test or a pointing test with two or three people shows what stands out first."
     ]
    },
    related:["visual-hierarchy-guide","multilingual-typography","images-and-text"],
    sources:[{t:"Nielsen Norman Group: F-Shaped Pattern of Reading on the Web (Pernice, 2017)", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"},{t:"Nielsen Norman Group: The Layer-Cake Pattern of Scanning Content on the Web (Pernice, 2019)", url:"https://www.nngroup.com/articles/layer-cake-pattern-scanning/"},{t:"Nielsen Norman Group: Horizontal Attention Leans Left (Fessenden, 2017)", url:"https://www.nngroup.com/articles/horizontal-attention-leans-left/"}],
    checked:"2026-12"},
   {id:"images-and-text", title:"Images and text together", aka:["captions","text on images","scrim","gaze cue","text wrap","picture placement"], tags:["layout","images","accessibility"],
    summary:"Placing pictures on the grid, writing and placing captions, keeping text on pictures readable, and using a picture’s direction.",
    levels:{
     starter:[
      "Choose pictures that carry information: in a 2010 eye-tracking report, Jakob Nielsen found that people looked at product photos and photos of real staff and ignored decorative stock photos.",
      "Place pictures on the grid, cropped to the shape of their space, and keep each **caption** right next to its picture.",
      {key:"A picture earns its space by saying something; a caption says what the picture can’t."}
     ],
     builder:[
      "Text on a picture needs the same contrast as anywhere else: 4.5 : 1 for small text, 3 : 1 for large text. Use a calm area, a solid panel, or a **scrim** (a see-through dark or light layer or fade). Test the busiest spot behind the letters.",
      "A caption says who or what is shown, where, and why it matters, with a credit if needed. Make it the same width as the picture, or put it in a side column beside the picture.",
      "Keep text wrap simple: wrapped lines should still hold about 30 characters or more."
     ],
     pro:[
      "Pictures have direction. In a 2014 study of banner ads with 72 participants, Sajjacholapunt and Ball found that a face looking toward the product and text drew more attention to them and improved brand recognition; the ads used invented brands. Treat **gaze cues** as a hint.",
      "Flipping a photo to change its direction reverses writing and real scenes; avoid it where it would mislead.",
      "In the Design Lab, the contrast check compares text with the page and with shapes, not with pictures. Put a solid shape behind text on a picture for a true number."
     ]
    },
    related:["reading-paths-evidence","wcag-color-contrast","contrast-and-emphasis"],
    sources:[{t:"Nielsen Norman Group: Photos as Web Content (Nielsen, 2010)", url:"https://www.nngroup.com/articles/photos-as-web-content/"},{t:"Sajjacholapunt and Ball (2014), Frontiers in Psychology", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3941030/"}],
    checked:"2026-12"},
   {id:"multi-page-consistency", title:"Consistency across many pages", aka:["master pages","parent pages","running head","folio","recto","verso","paragraph styles","templates","spec"], tags:["layout","print","workflow"],
    summary:"What repeats on every page, where it goes on left and right pages, and the tools that keep a set of pages consistent.",
    levels:{
     starter:[
      "In a booklet, report, deck or website, keep the frame the same on every page: format, margins, grid, text styles, colors, running heads and page numbers. Change only the content and its arrangement on the grid.",
      "A **running head** names the publication or section at the top of each page; a **folio** is the page number.",
      {key:"Keep the frame fixed, and let the content change."}
     ],
     builder:[
      "In left-to-right books, page 1 is a right-hand page (**recto**), so odd pages are on the right and even pages (**verso**) on the left. Margins and page numbers are mirrored, with numbers usually at the outside corners. Right-to-left and vertical Japanese books bind on the right, so this reverses.",
      "Three tools help. **Master pages** hold the repeated parts and automatic page numbers. Scribus calls them master pages, recent InDesign versions call them parent pages, and slide apps have slide masters. **Paragraph styles** apply named text settings everywhere. **Templates** start each new document with all of this already set."
     ],
     pro:[
      "Write a short spec with exact values: format, margins, grid, running head, folio, headline, body, caption, picture rules. A spec is the seed of a design system.",
      "Audit sets of pages for drift: page numbers that move, hand-formatted headings, pictures with different corners, slide titles that jump. Each fix is a rule applied through a master, a style or a template."
     ]
    },
    related:["page-format-margins","repetition-rhythm-unity","styles-headings"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Planning the two-page spread."}],
    sources:[{t:"Scribus (free, open-source page layout)", url:"https://www.scribus.net/"}],
    checked:"2026-12"},
   {id:"responsive-layout-basics", title:"Responsive layout basics", aka:["responsive design","fluid grid","breakpoints","reflow","mobile first","content priority"], tags:["layout","screens","accessibility"],
    summary:"How a screen layout adapts from phone to wide screen, how to order content when columns stack, and the WCAG reflow rule.",
    levels:{
     starter:[
      "**Responsive design** means one page whose layout adapts to the screen: columns stack on phones, pictures shrink, menus fold into a button. The content stays; the arrangement changes.",
      "Plan the order first: rank the content for a phone user, then stack it in that order.",
      {key:"A phone version is a new layout of the same content, not a shrunken page."}
     ],
     builder:[
      "Ethan Marcotte named responsive web design in *A List Apart* in 2010, with three ingredients: a **fluid grid** (columns as proportions), flexible images, and media queries that change the layout at **breakpoints**.",
      "At narrower widths, columns usually stack (reflow), side areas move below, menus fold into a button, pictures are cropped and margins shrink. Some design systems switch grids, such as Material Design’s 4 columns on phones and 12 on wide screens; others, such as Bootstrap, keep 12 columns and let blocks span all of them on a phone. Body text stays about 16 px or more.",
      "Mobile-first design means planning the small screen first, then adding arrangements for wider screens."
     ],
     pro:[
      "WCAG 2.2 Success Criterion 1.4.10 Reflow (AA): content must work at 320 CSS px wide without two-dimensional scrolling, except parts that need it, such as maps, data tables and video. 320 px equals a 1280-px window at 400% zoom, so the rule protects people who zoom.",
      "Don’t hide essential content on phones; many people use only a phone. Limit text width on wide screens to keep a comfortable measure.",
      "Making with Code covers the CSS: media queries, flexible units and grid layout."
     ]
    },
    related:["responsive-design","columns-and-gutters","accessible-typography"],
    sources:[{t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.10 Reflow", url:"https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"},{t:"Ethan Marcotte, Responsive Web Design (A List Apart, 2010)", url:"https://alistapart.com/article/responsive-web-design/"}],
    checked:"2026-12"},
   {id:"spread-and-phone-practice", title:"Practice: a spread and its phone version", aka:["magazine spread","feature layout","layout workflow","before and after"], tags:["layout","practice"],
    summary:"A working order for laying out a magazine feature and turning it into a phone version, with checks.",
    levels:{
     starter:[
      "Work in this order: list the content and its priority; sketch thumbnails on a grid; set the grid; place the big blocks; set the body on the baseline grid; add captions, quotes and running parts; check.",
      {key:"Plan small, build on the grid, test with a reader."}
     ],
     builder:[
      "Check the page before you finish. Use the Squint test for the order, the grid and baseline lines for alignment, and 100% zoom for small text. Check the contrast of every text block, and run a pointing test with one person for the reading path.",
      "Keep words away from the fold of a spread, give the pull quote room in the columns, and point captions to their pictures, for example with “Left:” when the picture is on the facing page."
     ],
     pro:[
      "For the phone version, start from the print layout but reset everything: one column on a 4-column grid, body about 17 px, no page numbers, a header bar instead of the running head, the pull quote between paragraphs. Make sure the first screen shows the headline, the picture and the start of the text.",
      "Compare versions fairly: show them at real size, side by side, without telling the reader which is new."
     ]
    },
    related:["columns-and-gutters","modular-baseline-grids","responsive-layout-basics"],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.4 Organizational Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-organizational-principles/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"page-format", term:"Format (page size)", def:"The size and shape of a page or screen you design for, such as A4, US Letter, a square post or a phone screen.", codex:"page-format-margins"},
   {id:"a-series-paper", term:"A sizes (ISO 216)", def:"The international paper sizes, such as A3, A4 and A5. Each is half of the one before and has the same shape, because the sides are in the ratio 1 : 1.41.", codex:"page-format-margins"},
   {id:"page-orientation", term:"Orientation", def:"Whether a page is taller than it is wide (portrait) or wider than it is tall (landscape).", codex:"page-format-margins"},
   {id:"page-spread", term:"Spread", def:"Two pages that face each other in a bound document, such as a magazine or book. Designers usually plan the spread, not the single page.", codex:"page-format-margins"},
   {id:"inside-margin", term:"Inside margin", def:"The margin next to the spine of a bound page. The two inside margins of a spread meet in the middle, so each is often narrower than the outside margin.", codex:"page-format-margins"},
   {id:"macro-white-space", term:"Macro white space", def:"The large empty areas of a layout: margins, gaps between sections and columns, and the open area around a main element.", codex:"white-space-in-layout"},
   {id:"micro-white-space", term:"Micro white space", def:"The small spaces in a design: between letters, lines and list items, and inside a button around its label.", codex:"white-space-in-layout"},
   {id:"trapped-white-space", term:"Trapped white space", def:"An empty pocket closed in by content on most sides, such as a hole in the middle of a page. It looks like a mistake.", codex:"white-space-in-layout"},
   {id:"spacing-scale", term:"Spacing scale", def:"A short list of gap sizes, such as 8, 16, 24 and 32 px, used for every gap in a design so that the spacing stays consistent.", codex:"white-space-in-layout"},
   {id:"manuscript-grid", term:"Manuscript grid", def:"A grid with a single column of text inside the margins, used for continuous reading such as books, letters and reports.", codex:"columns-and-gutters"},
   {id:"column-grid", term:"Column grid", def:"A grid that divides the space inside the margins into several columns, so text and pictures can span one or more of them.", codex:"columns-and-gutters"},
   {id:"column-span", term:"Span (grid)", def:"The number of grid columns a block covers, including the gutters between them. A block over 4 columns spans 4 columns and 3 gutters.", codex:"columns-and-gutters"},
   {id:"modular-grid", term:"Modular grid", def:"A grid with both columns and rows, so the page is divided into equal cells (modules) that blocks can fill.", codex:"modular-baseline-grids"},
   {id:"grid-module", term:"Module (grid)", def:"One cell of a modular grid, where a column and a row cross. Müller-Brockmann called modules “fields”.", codex:"modular-baseline-grids"},
   {id:"baseline-grid", term:"Baseline grid", def:"Evenly spaced horizontal lines, usually at the body text’s leading, with every line of text placed on one, so lines in neighboring columns line up.", codex:"modular-baseline-grids"},
   {id:"hierarchical-grid", term:"Hierarchical grid", def:"A grid with zones of different sizes, drawn for one kind of page, such as a website with a header, a main area and a side area.", codex:"modular-baseline-grids"},
   {id:"grid-break", term:"Grid break", def:"A deliberate step outside the grid, such as a picture off the page edge or a turned badge, used once to create a focal point.", codex:"breaking-the-grid"},
   {id:"reading-path", term:"Reading path", def:"The order in which a viewer’s attention moves through a design. Designers guide it with hierarchy, but they can’t force it.", codex:"reading-paths-evidence"},
   {id:"eye-tracking", term:"Eye-tracking", def:"A research method that uses a camera to record where people’s eyes stop on a page or screen, and in what order.", codex:"reading-paths-evidence"},
   {id:"gaze-heatmap", term:"Heatmap (eye-tracking)", def:"A picture that adds up where many people looked: warm colors show many or long fixations. It shows looking, not understanding.", codex:"reading-paths-evidence"},
   {id:"f-pattern", term:"F-pattern", def:"A scanning pattern named by the Nielsen Norman Group: two sweeps across the top, then down the left side. It appears mostly on poorly formatted pages that people skim.", codex:"reading-paths-evidence"},
   {id:"layer-cake-pattern", term:"Layer-cake pattern", def:"A scanning pattern in which the eyes jump from heading to heading and only sometimes read the text between. It works when headings are clear.", codex:"reading-paths-evidence"},
   {id:"gutenberg-diagram", term:"Gutenberg diagram", def:"A rule of thumb, often credited to the newspaper designer Edmund Arnold, that the eye moves from the top left to the bottom right of an evenly filled page. It has little research support.", codex:"reading-paths-evidence"},
   {id:"z-pattern", term:"Z-pattern", def:"A rule of thumb that the eye moves across the top, diagonally down and across the bottom of a simple page. It is not an eye-tracking finding.", codex:"reading-paths-evidence"},
   {id:"scrim", term:"Scrim", def:"A see-through dark or light layer, or a fade, placed over part of a picture so that text on it has an even background and enough contrast.", codex:"images-and-text"},
   {id:"gaze-cue", term:"Gaze cue", def:"The direction in which a person in a picture looks. Viewers tend to follow it, so a face looking toward the text can lead the eye there.", codex:"images-and-text"},
   {id:"recto-verso", term:"Recto and verso", def:"The right-hand page (recto) and the left-hand page (verso) of a spread. In left-to-right books, odd page numbers are on the recto.", codex:"multi-page-consistency"},
   {id:"running-head", term:"Running head", def:"A line repeated at the top of the pages of a publication, with its name or the name of the chapter or section.", codex:"multi-page-consistency"},
   {id:"folio", term:"Folio (page number)", def:"The page number printed on a page, usually at an outside corner, sometimes combined with the running head or foot.", codex:"multi-page-consistency"},
   {id:"master-page", term:"Master page", def:"In a layout app, a page that holds the parts repeated on every page based on it, such as the grid, running head and page number. Some apps call it a parent page.", codex:"multi-page-consistency"},
   {id:"fluid-grid", term:"Fluid grid", def:"A layout grid whose columns are set as proportions of the screen width, so they stretch and shrink with the screen.", codex:"responsive-layout-basics"},
   {id:"reflow", term:"Reflow", def:"When a layout rearranges its content to fit a narrower screen, usually by stacking columns. WCAG 1.4.10 asks for content that reflows at 320 CSS px.", codex:"responsive-layout-basics"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u7-q01", lesson:"d1u7-l1", level:1, q:"What is a page format?", options:[
     {t:"The size and shape of the page or screen", ok:true, why:"Examples are A4, a square post and a phone screen."},
     {t:"The typeface used for the body text on every page", why:"That is a type choice, not the format."},
     {t:"The file type, such as PDF or PNG", why:"In layout, format means size and shape."},
     {t:"The number of columns in the grid", why:"Columns are part of the grid, set inside the format."}
   ]},
   {id:"d1u7-q02", lesson:"d1u7-l1", level:2, q:"Lucía’s poster is A3. She wants an A4 version for a notice board. Why is this easy?", options:[
     {t:"A4 is half of A3 and has the same shape", ok:true, why:"The layout only scales down."},
     {t:"A4 and A3 are both landscape formats", why:"Both can be portrait or landscape; the shape ratio is what matters."},
     {t:"Printers can print any layout on any paper", why:"Different shapes leave gaps or cut things off."},
     {t:"A3 is a US paper size and A4 is international", why:"Both are ISO A sizes."}
   ]},
   {id:"d1u7-q03", lesson:"d1u7-l1", level:1, q:"Which format is landscape?", options:[
     {t:"A desktop screen, 1440 × 900 px", ok:true, why:"It is wider than it is tall."},
     {t:"A story, 1080 × 1920 px", why:"It is taller than it is wide, so it is portrait."},
     {t:"An A4 page held upright", why:"Held upright, A4 is taller than wide: portrait."},
     {t:"A phone screen held upright, 390 × 844 px", why:"844 is more than 390, so it is portrait."}
   ]},
   {id:"d1u7-q04", lesson:"d1u7-l1", level:3, q:"Tomás prints a booklet on his office printer. The page numbers at the very bottom edge come out cut off. What is the best fix?", options:[
     {t:"Move them inside a clear bottom margin", ok:true, why:"Most office printers can’t print to the edge, and margins protect content."},
     {t:"Make the page numbers bigger and bolder so they print", why:"Bigger numbers at the edge are still cut off."},
     {t:"Change the paper to Letter", why:"The problem is the margin, not the paper size."},
     {t:"Remove the page numbers", why:"Readers need page numbers in a booklet."}
   ]},
   {id:"d1u7-q05", lesson:"d1u7-l1", level:2, q:"Why do many classic books make the bottom margin the widest?", options:[
     {t:"A block placed exactly in the middle can look too low", ok:true, why:"Raising the text block slightly often looks more balanced."},
     {t:"Readers hold books only at the bottom", why:"That is not the reason given in typography."},
     {t:"Printing presses could not print near the bottom", why:"Presses printed the whole sheet."},
     {t:"It saves paper, because wide bottom margins need fewer pages", why:"A wider margin uses more paper, not less."}
   ]},
   {id:"d1u7-q06", lesson:"d1u7-l1", level:2, fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="120" y="8" width="100" height="180" rx="6" stroke-width="2"/><rect class="d-gold" x="120" y="8" width="100" height="24" stroke-width="0" opacity="0.6"/><rect class="d-gold" x="120" y="152" width="100" height="36" stroke-width="0" opacity="0.6"/><rect class="d-inkf" x="132" y="160" width="76" height="10"/><rect class="d-softf" x="132" y="60" width="76" height="40"/></svg>', alt:"A story format with shaded bands at the top and bottom where apps place buttons. A dark headline bar is inside the bottom shaded band.", q:"What is wrong with this story post?", options:[
     {t:"The headline is in the bottom safe zone", ok:true, why:"Apps often cover that area with buttons and captions."},
     {t:"The picture is not in the top shaded band", why:"Pictures may go there, but they don’t have to."},
     {t:"The format is too tall for a phone", why:"Story format fills a phone held upright."},
     {t:"There is too much space around the picture", why:"The space is fine; the headline’s position is the problem."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u7-q07", lesson:"d1u7-l2", level:1, q:"Which is an example of micro white space?", options:[
     {t:"The space inside a button around its label", ok:true, why:"It is space on a small scale."},
     {t:"The wide margin around all four sides of a poster", why:"Margins are big space that frames the page: macro."},
     {t:"The gap between two sections of a report", why:"Space between sections sets the structure: macro."},
     {t:"The empty area around a large headline", why:"Space that frames a main element is macro."}
   ]},
   {id:"d1u7-q08", lesson:"d1u7-l2", level:2, q:"On a menu, the dish names are 6 px from their prices, and each dish is 6 px from the next. What happens?", options:[
     {t:"Prices and dishes are hard to pair up", ok:true, why:"Equal gaps hide the groups."},
     {t:"The menu looks perfectly grouped and tidy", why:"Groups need bigger gaps around them than inside them."},
     {t:"The menu has trapped white space", why:"Trapped space is an empty pocket, not equal gaps."},
     {t:"The prices stand out more", why:"Spacing alone doesn’t make prices stand out."}
   ]},
   {id:"d1u7-q09", lesson:"d1u7-l2", level:2, q:"Which set of gaps comes from a spacing scale based on 12-pt lines?", options:[
     {t:"6, 12, 24 and 36 pt", ok:true, why:"Half a line, one, two and three lines."},
     {t:"5, 11, 17 and 29 pt", why:"These gaps are not related to 12-pt lines."},
     {t:"12, 13, 14 and 15 pt", why:"These steps are too close together to tell apart, and only 12 is a whole line."},
     {t:"Whatever looks right for each gap", why:"A scale is a fixed list of steps."}
   ]},
   {id:"d1u7-q10", lesson:"d1u7-l2", level:3, q:"A client asks Priya to “fill the empty space” on an open, calm invitation. What is the best response?", options:[
     {t:"Explain what the space is doing", ok:true, why:"White space is doing a job here."},
     {t:"Fill it with clip art to please the client", why:"Decoration would weaken the message."},
     {t:"Make every element bigger until the space is gone", why:"That removes the calm the invitation needs."},
     {t:"Refuse to change anything and say nothing", why:"Explaining the reason helps the client decide."}
   ]},
   {id:"d1u7-q11", lesson:"d1u7-l2", level:2, fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="95" y="8" width="150" height="150" stroke-width="2"/><rect class="d-inkf" x="107" y="18" width="126" height="16"/><rect class="d-softf" x="107" y="44" width="126" height="30"/><rect class="d-softf" x="107" y="124" width="40" height="24"/><rect class="d-softf" x="193" y="124" width="40" height="24"/></svg>', alt:"A page with a title, a wide text block under it, and two small blocks at the bottom corners. Between the text block and the small blocks there is a large empty area, and between the two small blocks another empty area.", q:"Where is the trapped white space?", options:[
     {t:"Between the two bottom blocks", ok:true, why:"That pocket is closed in by blocks on three sides and joins nothing."},
     {t:"In the page margins", why:"Margins are open edges, not trapped pockets."},
     {t:"Between the title bar at the top and the wide text block", why:"That is a normal small gap."},
     {t:"There is none", why:"The gap between the bottom blocks is closed in."}
   ]},
   {id:"d1u7-q12", lesson:"d1u7-l2", level:1, q:"Which W3C guidance supports using enough space between blocks of content?", options:[
     {t:"The pattern “Use white spacing”", ok:true, why:"It helps people who find dense pages hard to read or remember."},
     {t:"A rule that pages be half empty", why:"No such rule exists."},
     {t:"The HTML specification", why:"HTML defines markup, not spacing advice."},
     {t:"The ISO 216 paper standard", why:"That standard defines paper sizes."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u7-q13", lesson:"d1u7-l3", level:1, q:"What is the difference between grid columns and text columns?", options:[
     {t:"Grid columns are units; text blocks span them", ok:true, why:"A text column may cover 2, 3 or more grid columns."},
     {t:"There is no difference", why:"A 12-column grid rarely shows 12 text columns."},
     {t:"Grid columns are always wider than text columns", why:"Text columns usually span several grid columns."},
     {t:"Text columns are only used in print", why:"Screens use text columns too."}
   ]},
   {id:"d1u7-q14", lesson:"d1u7-l3", level:2, q:"On a page, 6 grid columns are each 70 pt wide with 14-pt gutters. Where does column 3 start if the margin is 48 pt?", options:[
     {t:"216 pt", ok:true, why:"48 + 2 × (70 + 14) = 48 + 168 = 216."},
     {t:"188 pt", why:"You left out the gutters: 48 + 2 × 70."},
     {t:"230 pt", why:"You counted 3 gutters before column 3; there are 2."},
     {t:"140 pt", why:"You forgot the margin."}
   ]},
   {id:"d1u7-q15", lesson:"d1u7-l3", level:3, q:"Oluwaseun sets an A4 newsletter in three columns of 10-pt body text, about 30 characters per line. Readers say it feels choppy. What should he try?", options:[
     {t:"Two columns, about 45–50 characters each", ok:true, why:"That brings the measure into the comfortable range."},
     {t:"Four columns, to make the lines even shorter", why:"Shorter lines would be choppier."},
     {t:"One column across the whole page", why:"That gives about 100 characters per line, which is too long."},
     {t:"Justify the three columns", why:"Justifying short lines adds gaps; it doesn’t fix the measure."}
   ]},
   {id:"d1u7-q16", lesson:"d1u7-l3", level:2, q:"Which layout can a 6-column grid NOT hold with equal parts?", options:[
     {t:"Four equal text columns", ok:true, why:"6 doesn’t divide into 4 equal parts; a 12-column grid would."},
     {t:"Two equal text columns", why:"Each spans 3 of the 6 grid columns."},
     {t:"Three equal text columns", why:"Each spans 2 of the 6 grid columns."},
     {t:"One wide and one narrow column", why:"It can, with 4 + 2 or 5 + 1 columns."}
   ]},
   {id:"d1u7-q17", lesson:"d1u7-l3", level:2, q:"A newspaper uses very narrow gutters to fit more text. What do newspapers often add?", options:[
     {t:"A thin column rule", ok:true, why:"The line separates columns when the gap is small."},
     {t:"Wider margins around the whole page", why:"Margins don’t separate neighboring columns."},
     {t:"Bigger body text", why:"That doesn’t separate the columns."},
     {t:"Centered text", why:"Centering makes column edges harder to see."}
   ]},
   {id:"d1u7-q18", lesson:"d1u7-l3", level:2, fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="95" y="8" width="150" height="140" stroke-width="2"/><g class="d-rose"><rect x="105" y="8" width="22" height="140" stroke-width="1"/><rect x="131" y="8" width="22" height="140" stroke-width="1"/><rect x="157" y="8" width="22" height="140" stroke-width="1"/><rect x="183" y="8" width="22" height="140" stroke-width="1"/><rect x="209" y="8" width="22" height="140" stroke-width="1"/></g><rect class="d-soft" x="105" y="20" width="74" height="50" stroke-width="1.5"/><rect class="d-softf" x="183" y="20" width="48" height="6"/><rect class="d-softf" x="105" y="80" width="126" height="4"/><rect class="d-softf" x="105" y="88" width="126" height="4"/></svg>', alt:"A page on a 5-column grid. A picture spans the first three columns, a caption spans the last two beside it, and text below spans all five.", q:"Which spans does this layout use?", options:[
     {t:"Picture 3, caption 2, text 5", ok:true, why:"Count the columns under each block."},
     {t:"Picture 2, caption 3, text 5", why:"The picture is the wider block."},
     {t:"Picture 3, caption 2, text 4", why:"The text runs across all five columns."},
     {t:"Picture 4, caption 1, text 5", why:"The caption covers two columns."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u7-q19", lesson:"d1u7-l4", level:1, q:"What did Müller-Brockmann call the cells of a modular grid?", options:[
     {t:"Fields", ok:true, why:"He used this word in Grid Systems in Graphic Design (1981)."},
     {t:"Gutters", why:"Gutters are the gaps between columns."},
     {t:"Folios", why:"Folios are page numbers."},
     {t:"Spreads", why:"A spread is two facing pages."}
   ]},
   {id:"d1u7-q20", lesson:"d1u7-l4", level:2, q:"Why could Karl Gerstner’s 58-unit grid for Capital hold 2, 3, 4, 5 or 6 columns?", options:[
     {t:"With 2-unit gutters, 58 divides evenly", ok:true, why:"For example, it gives 2 columns of 28 or 6 columns of 8, with 2-unit gutters."},
     {t:"Because 58 is a multiple of 6", why:"It isn’t; the gutters make the arithmetic work."},
     {t:"Because every page had 58 lines", why:"The units were across the page width."},
     {t:"The magazine had 58 pages per issue", why:"The number refers to grid units."}
   ]},
   {id:"d1u7-q21", lesson:"d1u7-l4", level:2, q:"Body text is set at 9 pt with 12-pt leading. What baseline grid fits it?", options:[
     {t:"12 pt", ok:true, why:"The baseline grid usually equals the body leading."},
     {t:"9 pt", why:"That is the type size, not the leading."},
     {t:"18 pt", why:"That would leave a gap between every line."},
     {t:"21 pt", why:"21 pt is not related to the leading."}
   ]},
   {id:"d1u7-q22", lesson:"d1u7-l4", level:3, q:"Hana designs a weekly program of 12 classes, each with a photo, a name and a time. Which grid suits it best?", options:[
     {t:"A modular grid, one class per module", ok:true, why:"Many similar pieces fit evenly into modules."},
     {t:"A manuscript grid with one long column", why:"That hides the structure of 12 equal items."},
     {t:"No grid, so each class can look different", why:"Readers compare classes more easily when they line up."},
     {t:"A baseline grid only", why:"A baseline grid aligns lines, not blocks."}
   ]},
   {id:"d1u7-q23", lesson:"d1u7-l4", level:1, q:"Which statement about grids around the world is accurate?", options:[
     {t:"Japanese manuscript paper is a grid", ok:true, why:"Genkō yōshi is a grid by nature."},
     {t:"Grids are a 1950s Swiss invention", why:"Ruled pages are much older and widespread."},
     {t:"Only Latin scripts can be set on a grid", why:"Many scripts use grids and ruled lines."},
     {t:"Islamic manuscripts never used ruled lines or text frames", why:"Scribes in many traditions ruled lines and frames."}
   ]},
   {id:"d1u7-q24", lesson:"d1u7-l4", level:2, fig:'<svg viewBox="0 0 340 130"><g class="d-lup"><path d="M70 20 H270 M70 34 H270 M70 48 H270 M70 62 H270 M70 76 H270 M70 90 H270 M70 104 H270" stroke-width="0.8"/></g><rect class="d-softf" x="72" y="16" width="90" height="4"/><rect class="d-softf" x="72" y="30" width="90" height="4"/><rect class="d-softf" x="72" y="44" width="70" height="4"/><rect class="d-softf" x="72" y="65" width="90" height="4"/><rect class="d-softf" x="72" y="79" width="90" height="4"/><rect class="d-softf" x="176" y="16" width="90" height="4"/><rect class="d-softf" x="176" y="30" width="90" height="4"/><rect class="d-softf" x="176" y="44" width="90" height="4"/><rect class="d-softf" x="176" y="58" width="90" height="4"/><rect class="d-softf" x="176" y="72" width="90" height="4"/></svg>', alt:"Two text columns on a baseline grid. Both start on the same line. In the left column, after the first paragraph, there is a gap of about one and a half lines, so the second paragraph falls between the grid lines.", q:"What knocked the left column off the grid?", options:[
     {t:"The gap between paragraphs is not a whole line", ok:true, why:"Use one whole empty line, or an indent."},
     {t:"The left column starts lower than the right one", why:"Both start on the same line."},
     {t:"The gutter is too narrow", why:"The gutter doesn’t move lines up or down."},
     {t:"The right column has more lines", why:"Length doesn’t affect alignment."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u7-q25", lesson:"d1u7-l5", level:1, q:"What makes a grid break work?", options:[
     {t:"Everything else lines up", ok:true, why:"A break is the exception to an order."},
     {t:"Every element is placed at a different angle", why:"Then nothing stands out."},
     {t:"The page has no grid at all", why:"Without a grid, there is nothing to break."},
     {t:"The break is very small", why:"Small offsets look like mistakes."}
   ]},
   {id:"d1u7-q26", lesson:"d1u7-l5", level:2, q:"Which break would best point to the main message of a concert poster?", options:[
     {t:"A turned “Sold out” sticker over the date", why:"It covers the date, which readers need."},
     {t:"A photo of the singer off the top edge", ok:true, why:"One clear break, for the main thing, covering no words."},
     {t:"The venue address set 3 mm off the column", why:"A near miss looks like an error."},
     {t:"Five small icons, each turned at a different angle", why:"There are too many breaks, so none stands out."}
   ]},
   {id:"d1u7-q27", lesson:"d1u7-l5", level:3, q:"Dmitri’s web page has a turned photo that overlaps the article’s first lines on narrow phones. What should he do?", options:[
     {t:"Make sure no text is covered at any width", ok:true, why:"Breaks on screens must survive narrow widths and larger text."},
     {t:"Nothing: overlaps are always fine on screens", why:"Covered text can’t be read."},
     {t:"Turn the article text too", why:"That makes the text harder to read."},
     {t:"Remove the article’s first lines", why:"Content shouldn’t be cut to fit a decoration."}
   ]},
   {id:"d1u7-q28", lesson:"d1u7-l5", level:1, q:"Which designer broke Swiss grid order from inside the Basel school from the late 1960s?", options:[
     {t:"Wolfgang Weingart", ok:true, why:"He taught at Basel and experimented against strict Swiss rules."},
     {t:"Jan Tschichold", why:"Tschichold is known for asymmetric typography and book design."},
     {t:"Karl Gerstner", why:"Gerstner built flexible grids rather than breaking them."},
     {t:"Edmund Arnold", why:"Arnold was a newspaper designer, credited with the Gutenberg diagram."}
   ]},
   {id:"d1u7-q29", lesson:"d1u7-l5", level:2, q:"In the Design Lab, why turn Snap off while placing a grid break?", options:[
     {t:"Snap pulls blocks onto lines", ok:true, why:"With Snap on, the lab pulls the block back onto a line, which is the opposite of a break. Turn Snap on again for everything else."},
     {t:"Snap deletes turned blocks", why:"Snap doesn’t delete blocks."},
     {t:"Snap makes blocks transparent", why:"Snap only affects positions."},
     {t:"Snap changes the page format", why:"Format is set under Page and grid."}
   ]},
   {id:"d1u7-q30", lesson:"d1u7-l5", level:2, fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="95" y="8" width="150" height="140" stroke-width="2"/><rect class="d-inkf" x="107" y="18" width="100" height="14"/><rect class="d-softf" x="107" y="44" width="58" height="80"/><rect class="d-softf" x="175" y="44" width="58" height="80"/><rect class="d-gold" x="140" y="70" width="60" height="24" stroke-width="1.5"/></svg>', alt:"A page with a headline and two text columns. A gold quote box crosses the gutter between the columns, but the text columns run behind it without a gap.", q:"How should this quote break be fixed?", options:[
     {t:"Let the columns make room for it", ok:true, why:"A break must not cover words."},
     {t:"Make the quote box transparent", why:"Overlapping text would still be hard to read."},
     {t:"Move it inside one column", why:"Crossing the gutter is a fine break if the text makes room."},
     {t:"Delete the second column", why:"That loses content."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u7-q31", lesson:"d1u7-l6", level:1, q:"What is a fixation in eye-tracking?", options:[
     {t:"A short stop of the eye", ok:true, why:"The eye sees sharply only around where it stops."},
     {t:"A smooth movement across a line", why:"Eyes move in jumps, not smoothly."},
     {t:"The time spent on a whole page", why:"That is total viewing time."},
     {t:"A part of the page nobody looked at", why:"That is an empty area on a heatmap."}
   ]},
   {id:"d1u7-q32", lesson:"d1u7-l6", level:2, q:"A heatmap shows a warm spot on a price. What can you NOT conclude from it alone?", options:[
     {t:"That people understood the price", ok:true, why:"Looking is not the same as understanding."},
     {t:"That many people looked at the price", why:"That is what a warm spot shows."},
     {t:"That the price got more attention than empty areas", why:"The heatmap shows that."},
     {t:"That the study recorded fixations", why:"Heatmaps are built from fixations."}
   ]},
   {id:"d1u7-q33", lesson:"d1u7-l6", level:3, q:"A city website is one long wall of text. Eye-tracking shows an F-pattern. What change does NN/g’s research suggest?", options:[
     {t:"Add clear subheadings that start with key words", ok:true, why:"Clear headings support the more effective layer-cake scanning."},
     {t:"Lay out the page as a big letter F", why:"The F is a symptom, not a layout."},
     {t:"Move all key information to a right-hand column", why:"Attention leans left on left-to-right sites."},
     {t:"Make the text smaller so more fits on the first screen", why:"Smaller text doesn’t fix scanning and hurts reading."}
   ]},
   {id:"d1u7-q34", lesson:"d1u7-l6", level:2, q:"In NN/g’s 2017 study of web pages on wide screens, about what share of fixations fell on the left half?", options:[
     {t:"About 80%", ok:true, why:"That was on left-to-right sites. On right-to-left sites, the patterns tend to be mirrored."},
     {t:"About 50%", why:"Attention was clearly uneven."},
     {t:"About 20%", why:"That was roughly the right half’s share."},
     {t:"100%", why:"Some attention went to the right half."}
   ]},
   {id:"d1u7-q35", lesson:"d1u7-l6", level:2, q:"What does Universal Principles of Design say about the Gutenberg diagram?", options:[
     {t:"It fits only evenly spread content", ok:true, why:"It also says there is little evidence for the claimed benefits."},
     {t:"It is proven for every kind of layout", why:"The book limits it to evenly spread, similar content, such as a page of text."},
     {t:"It was discovered in modern eye-tracking studies of websites", why:"It is an older rule of thumb."},
     {t:"It applies only to vertical Japanese text", why:"It describes left-to-right pages."}
   ]},
   {id:"d1u7-q36", lesson:"d1u7-l6", level:2, q:"Zainab designs a poster in Arabic. Where will most readers start?", options:[
     {t:"At the top right", ok:true, why:"Arabic is read from right to left."},
     {t:"At the top left", why:"That is where left-to-right reading starts."},
     {t:"At the bottom right", why:"Reading starts at the top."},
     {t:"At the center, always", why:"A strong focal point can draw the eye anywhere, but reading starts at the top right."}
   ]},
   {id:"d1u7-q37", lesson:"d1u7-l6", level:3, q:"On a booking screen, Reserve is at the bottom. A colleague wants to move it to the top left “because heatmaps show most attention there”. What is the best reply?", options:[
     {t:"Keep it at the end of the path", ok:true, why:"The action belongs where the decision is made, after the information."},
     {t:"Agree: actions should always be top left", why:"Heatmap findings depend on the page and the task."},
     {t:"Remove Reserve and let users call instead", why:"That removes the main action."},
     {t:"Put Reserve in both places, the same size as the name", why:"Two equal focal points compete."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u7-q38", lesson:"d1u7-l7", level:1, q:"What is a scrim?", options:[
     {t:"A see-through layer behind text", ok:true, why:"It gives text an even background."},
     {t:"A caption under a picture", why:"That is a caption."},
     {t:"A border around a picture", why:"A scrim lies over the picture, not around it."},
     {t:"A picture running off the page", why:"That is a grid break."}
   ]},
   {id:"d1u7-q39", lesson:"d1u7-l7", level:2, q:"Which caption is most useful?", options:[
     {t:"“Mei Chen shows how to graft an apple tree, Hillside Orchard.”", ok:true, why:"It says who, what and where."},
     {t:"“Photo.”", why:"It says nothing about the picture."},
     {t:"“A woman standing in a field with some trees, a ladder and a basket.”", why:"It only describes what the reader can already see."},
     {t:"“Nice day!”", why:"It gives no information about the picture."}
   ]},
   {id:"d1u7-q40", lesson:"d1u7-l7", level:3, q:"Ravi’s photo shows a cyclist riding toward the right edge of the page. The headline is on the left. What can he do?", options:[
     {t:"Let the cyclist ride toward the headline", ok:true, why:"Movement and gaze lead the eye; point them at the content."},
     {t:"Flip the photo without checking it", why:"Flipping reverses writing and real scenes, which can mislead."},
     {t:"Make the photo smaller and leave it", why:"The direction still leads away from the text."},
     {t:"Add a big arrow that points off the edge of the page", why:"That leads the eye away even more."}
   ]},
   {id:"d1u7-q41", lesson:"d1u7-l7", level:2, q:"A photo is placed in a space with a different shape, and faces look too wide. What happened?", options:[
     {t:"It was stretched", ok:true, why:"Crop to the new shape to keep proportions true."},
     {t:"It was cropped too much", why:"Cropping doesn’t distort faces."},
     {t:"The colors were changed", why:"Color doesn’t change shapes."},
     {t:"The caption is too long", why:"Captions don’t affect the photo."}
   ]},
   {id:"d1u7-q42", lesson:"d1u7-l7", level:2, q:"How many participants and what kind of ads did Sajjacholapunt and Ball (2014) use?", options:[
     {t:"72 students; invented brands", ok:true, why:"That is why the result is a hint, not a law."},
     {t:"10,000 shoppers, real TV ads", why:"The study was small and used banner ads."},
     {t:"5 designers, printed posters", why:"It tested 72 students with banner ads."},
     {t:"No participants: it was a computer model", why:"Real participants were eye-tracked."}
   ]},
   {id:"d1u7-q43", lesson:"d1u7-l7", level:2, fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="95" y="8" width="150" height="150" stroke-width="2"/><rect class="d-soft" x="107" y="18" width="126" height="70" stroke-width="1.5"/><rect class="d-softf" x="107" y="98" width="126" height="4"/><rect class="d-softf" x="107" y="106" width="126" height="4"/><rect class="d-softf" x="107" y="114" width="100" height="4"/><rect class="d-softf" x="107" y="140" width="80" height="4"/><text class="s" x="200" y="146">cap</text></svg>', alt:"A page with a picture at the top, body text under it, and a caption at the very bottom of the page, separated from the picture by the body text.", q:"What should change about the caption?", options:[
     {t:"Move it right under the picture", ok:true, why:"A caption must touch its picture."},
     {t:"Make it as large as the body text", why:"Size doesn’t fix the distance."},
     {t:"Delete it, because the picture is obvious", why:"Captions add information the picture can’t."},
     {t:"Center it at the bottom", why:"It would still be far from the picture."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u7-q44", lesson:"d1u7-l8", level:1, q:"What is a folio?", options:[
     {t:"A page number", ok:true, why:"It is usually at an outside corner."},
     {t:"A two-page spread", why:"Two facing pages are a spread; a folio is a page number."},
     {t:"A large picture on a cover", why:"Folio is not the layout term for this."},
     {t:"A paragraph style", why:"Styles set text; a folio is a page number."}
   ]},
   {id:"d1u7-q45", lesson:"d1u7-l8", level:2, q:"In a book bound on the right, such as an Arabic book, where are the odd pages?", options:[
     {t:"On the left", ok:true, why:"The book opens the other way, so recto and verso swap sides."},
     {t:"On the right, as in English books", why:"Right-to-left books open from the other side."},
     {t:"On the top", why:"Pages are left and right, not top and bottom."},
     {t:"It depends on the printer", why:"It depends on the binding side and reading direction."}
   ]},
   {id:"d1u7-q46", lesson:"d1u7-l8", level:3, q:"Fatima’s 30-slide deck has titles in slightly different places on every slide. What is the best fix?", options:[
     {t:"Put the title position in the slide master", ok:true, why:"The master keeps every title in the same place."},
     {t:"Drag each title by eye until it looks close", why:"By eye, they will still jump."},
     {t:"Remove the titles", why:"Titles help the audience follow."},
     {t:"Make every title a different color", why:"That adds more inconsistency."}
   ]},
   {id:"d1u7-q47", lesson:"d1u7-l8", level:2, q:"Which belongs on a master page?", options:[
     {t:"The running head and page number", ok:true, why:"They repeat on every page based on the master."},
     {t:"The headline of one article", why:"That changes from page to page."},
     {t:"A photo used once", why:"One-off content goes on its own page."},
     {t:"The body text of chapter 3", why:"Body text is content, not a repeated part."}
   ]},
   {id:"d1u7-q48", lesson:"d1u7-l8", level:2, q:"Why use paragraph styles in a long report?", options:[
     {t:"One change updates them all", ok:true, why:"This keeps the report consistent and saves time."},
     {t:"Styles make the file print in color", why:"Styles set text formatting; color depends on the printer."},
     {t:"Styles are needed to save the file", why:"Files save without styles."},
     {t:"Styles make headings longer", why:"Styles don’t change the words."}
   ]},
   {id:"d1u7-q49", lesson:"d1u7-l8", level:2, fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="20" y="10" width="150" height="120" stroke-width="2"/><rect class="d-panel" x="170" y="10" width="150" height="120" stroke-width="2"/><rect class="d-softf" x="36" y="16" width="70" height="4"/><rect class="d-softf" x="250" y="16" width="54" height="4"/><rect class="d-softf" x="36" y="30" width="118" height="80"/><rect class="d-softf" x="186" y="44" width="118" height="70"/><text x="30" y="126" font-weight="bold">22</text><text x="310" y="126" text-anchor="end" font-weight="bold">23</text></svg>', alt:"A spread. The left page’s text block starts near the top, just under its running head. The right page’s text block starts much lower than the left one.", q:"What is inconsistent in this spread?", options:[
     {t:"The text blocks start at different heights", ok:true, why:"On a shared grid, facing pages start their text on the same line."},
     {t:"The page numbers are at the outside corners", why:"That is correct."},
     {t:"Page 23 is on the right", why:"Odd pages are on the right in left-to-right books."},
     {t:"The running heads are small", why:"Running heads should be small."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u7-q50", lesson:"d1u7-l9", level:1, q:"Who gave responsive web design its name, and when?", options:[
     {t:"Ethan Marcotte, in 2010", ok:true, why:"He named it in an article in A List Apart."},
     {t:"Josef Müller-Brockmann, in 1981", why:"He wrote about print grids."},
     {t:"Jakob Nielsen, in 2006", why:"Nielsen is known for usability and eye-tracking work."},
     {t:"Tim Berners-Lee, in 1991", why:"He created the web; the term came much later."}
   ]},
   {id:"d1u7-q51", lesson:"d1u7-l9", level:2, q:"What is a breakpoint?", options:[
     {t:"A width where the layout changes", ok:true, why:"For example, it is the width where three columns become one."},
     {t:"Where a line of text wraps", why:"That is a line break."},
     {t:"A grid break on a poster", why:"That is a different idea."},
     {t:"The bottom of the first screen", why:"That is sometimes called the fold."}
   ]},
   {id:"d1u7-q52", lesson:"d1u7-l9", level:3, q:"Sione tests his club’s site at 400% zoom in a 1280-px window. He has to scroll sideways to read each line. Which WCAG rule does it fail?", options:[
     {t:"1.4.10 Reflow", ok:true, why:"Content must work at 320 CSS px without two-dimensional scrolling."},
     {t:"1.4.3 Contrast (Minimum)", why:"Contrast is about colors, not scrolling."},
     {t:"1.4.12 Text Spacing", why:"That is about spacing settings, not layout width."},
     {t:"None: zooming is the reader’s problem", why:"Reflow protects people who zoom."}
   ]},
   {id:"d1u7-q53", lesson:"d1u7-l9", level:2, q:"Ana makes the phone version of a page by shrinking the whole desktop page to fit. What goes wrong?", options:[
     {t:"The text becomes far too small", ok:true, why:"Make a new one-column layout instead."},
     {t:"Nothing: readers can zoom in", why:"Readers would have to zoom and scroll sideways."},
     {t:"The colors change", why:"Shrinking doesn’t change colors."},
     {t:"The page loads faster", why:"Shrinking doesn’t change loading."}
   ]},
   {id:"d1u7-q54", lesson:"d1u7-l9", level:2, q:"On a desktop screen, body text runs across 1300 px at 18 px. What is the problem, and the fix?", options:[
     {t:"Lines are too long; limit them", ok:true, why:"That gives about 140 characters per line. Aim for about 45–75."},
     {t:"The text is too large; make it 12 px", why:"Smaller text makes lines even longer in characters."},
     {t:"Nothing: wide screens need wide text", why:"Wide lines are hard to follow."},
     {t:"Justify the text", why:"Justifying doesn’t shorten lines."}
   ]},
   {id:"d1u7-q55", lesson:"d1u7-l9", level:2, fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="130" y="8" width="80" height="170" rx="10" stroke-width="2"/><rect class="d-inkf" x="138" y="18" width="64" height="10"/><rect class="d-softf" x="138" y="36" width="30" height="120"/><rect class="d-softf" x="172" y="36" width="30" height="120"/></svg>', alt:"A phone screen with a header and two narrow text columns side by side.", q:"What should change in this phone layout?", options:[
     {t:"Stack the two columns into one", ok:true, why:"Two columns on a phone make lines far too short."},
     {t:"Make the text smaller to fit more", why:"Smaller text is harder to read on phones."},
     {t:"Add a third column", why:"That makes it worse."},
     {t:"Turn the phone sideways permanently", why:"Readers shouldn’t have to rotate to read."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u7-q56", lesson:"d1u7-l10", level:1, q:"Why sketch thumbnails before building a spread?", options:[
     {t:"To try several arrangements quickly", ok:true, why:"Sketches are fast and cheap to change."},
     {t:"Because the layout app needs a scanned sketch", why:"No app requires it."},
     {t:"To choose the colors first", why:"Thumbnails are about arrangement."},
     {t:"To save printing costs later", why:"They help decisions, not printing."}
   ]},
   {id:"d1u7-q57", lesson:"d1u7-l10", level:2, q:"In which order should you build a feature page?", options:[
     {t:"Grid, big blocks, body, small parts, checks", ok:true, why:"Make the big decisions first and the details last."},
     {t:"Folio, caption, body, headline, grid", why:"Small parts first wastes time when big blocks move."},
     {t:"Checks, grid, body, headline", why:"You can’t check what isn’t built."},
     {t:"Colors, fonts, then decide the grid at the end", why:"The grid should guide placement from the start."}
   ]},
   {id:"d1u7-q58", lesson:"d1u7-l10", level:3, q:"Thandiwe’s page 15 has a pull quote and a bright green fact box. In a pointing test, readers see the fact box first. The plan was headline first. What should she change?", options:[
     {t:"Calm the fact box’s color", ok:true, why:"Then the headline can lead."},
     {t:"Delete the headline", why:"The headline should lead, not disappear."},
     {t:"Add a second bright box to balance the first", why:"That adds competition."},
     {t:"Nothing: readers will find the headline eventually", why:"The plan is not working; fix it."}
   ]},
   {id:"d1u7-q59", lesson:"d1u7-l10", level:2, q:"The left page of a spread is a full picture. Its caption is on the right page. How should the caption begin?", options:[
     {t:"“Left:”", ok:true, why:"It points the reader to the facing page."},
     {t:"“Below:”", why:"The picture isn’t below."},
     {t:"“Figure 99:”", why:"A number alone doesn’t say where."},
     {t:"With the photographer’s name", why:"The credit usually goes at the end."}
   ]},
   {id:"d1u7-q60", lesson:"d1u7-l10", level:2, q:"Which check needs 100% zoom rather than the Squint test?", options:[
     {t:"Is the 8-point caption readable?", ok:true, why:"Small text must be judged at real size."},
     {t:"Is the headline the first thing that stands out?", why:"The Squint test shows the order."},
     {t:"Do the groups form clear shapes?", why:"The Squint test shows shapes."},
     {t:"Is there one clear focal point?", why:"The Squint test shows focal points."}
   ]},
   {id:"d1u7-q61", lesson:"d1u7-l10", level:2, fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="20" y="8" width="150" height="130" stroke-width="2"/><rect class="d-panel" x="170" y="8" width="150" height="130" stroke-width="2"/><rect class="d-soft" x="20" y="8" width="144" height="130" stroke-width="1.5"/><rect class="d-inkf" x="184" y="22" width="120" height="14"/><rect class="d-softf" x="184" y="50" width="56" height="70"/><rect class="d-softf" x="248" y="50" width="56" height="70"/><text x="30" y="132" font-weight="bold">14</text><text x="310" y="132" text-anchor="end" font-weight="bold">15</text></svg>', alt:"A spread: a picture fills the left page, with page number 14 at the bottom left; the right page has a headline and two text columns, with page number 15 at the bottom right.", q:"Which plan from the lesson does this spread follow?", options:[
     {t:"Picture left, text right", ok:true, why:"The easiest spread to build and print."},
     {t:"Picture across both pages", why:"The picture stops at the spine."},
     {t:"Headline on the left page", why:"The headline is on the right page."},
     {t:"A single-page poster", why:"It is a two-page spread."}
   ]},
   /* ---- Lesson 12 (shown as lesson 11) ---- */
   {id:"d1u7-q68", lesson:"d1u7-l12", level:1, q:"In the Design Lab, how do you make the body text make room for a pull quote?", options:[
     {t:"Split each column into two text blocks, with the quote between them", ok:true, why:"Text in the lab can’t flow around another block."},
     {t:"Make the quote see-through", why:"The words under it would still be hard to read."},
     {t:"Make the body text smaller", why:"That changes the body, not the overlap."},
     {t:"Put the quote on top; readers can guess the hidden words", why:"Never hide words."}
   ]},
   {id:"d1u7-q69", lesson:"d1u7-l12", level:2, q:"The blocks above a pull quote end at Y 328 and Y 300, on a 14-point baseline grid. Where should the rule above the quote go?", options:[
     {t:"Y 342", ok:true, why:"One line below the longer block: 328 + 14."},
     {t:"Y 314", why:"That is inside the longer block, which ends at 328."},
     {t:"Y 300", why:"The longer block ends at 328, not 300."},
     {t:"Y 384", why:"That leaves a trapped gap of several lines."}
   ]},
   {id:"d1u7-q70", lesson:"d1u7-l12", level:3, q:"Ana’s page 15 has a pull quote across the gutter, a turned photo and a headline that runs into the margin. What is the problem?", options:[
     {t:"Three breaks compete, so none stands out", ok:true, why:"Keep one break, for the quote."},
     {t:"Pull quotes can’t cross a gutter", why:"Crossing the gutter is a good break."},
     {t:"Photos must never be turned", why:"A turned photo can be a good break on its own."},
     {t:"The page needs a fourth break to balance the others", why:"More breaks make it worse."}
   ]},
   {id:"d1u7-q71", lesson:"d1u7-l12", level:2, q:"How should the text be placed inside a fact box?", options:[
     {t:"With the same space on all sides", ok:true, why:"Even inside spacing looks calm and planned."},
     {t:"Touching the top edge, to save space", why:"Text that touches the edge looks crowded."},
     {t:"With a large gap at the bottom only", why:"Uneven spacing looks like a mistake."},
     {t:"Centered on the whole page", why:"It belongs inside its box, in its column."}
   ]},
   {id:"d1u7-q72", lesson:"d1u7-l12", level:2, q:"In a pointing test, your reader saw the pull quote first and the headline second. What should you change?", options:[
     {t:"Make the quote smaller or lighter, or the headline bigger", ok:true, why:"The headline should be the clear first stop."},
     {t:"Nothing: a quote is allowed to come first", why:"Your plan had the headline first."},
     {t:"Remove the headline", why:"The headline tells readers what the story is."},
     {t:"Ask the reader to look again more carefully", why:"The first look is what you are testing."}
   ]},
   {id:"d1u7-q73", lesson:"d1u7-l12", level:1, q:"Why compare your Final version with Full spread using the wipe?", options:[
     {t:"To see whether your changes did what you wanted", ok:true, why:"The wipe shows exactly what moved and changed."},
     {t:"Because the lab won’t save Final without it", why:"Saving works without comparing."},
     {t:"To make the page print in better colors", why:"Comparing doesn’t change the page."},
     {t:"To choose the older version automatically", why:"You choose; the wipe only shows the difference."}
   ]},
   /* ---- Lesson 11 ---- */
   {id:"d1u7-q62", lesson:"d1u7-l11", level:1, q:"What happens to page numbers in the phone version of a magazine article?", options:[
     {t:"They are removed", ok:true, why:"Screens don’t use page numbers."},
     {t:"They move to the top", why:"A screen doesn’t need page numbers at the top or anywhere else."},
     {t:"They get bigger", why:"Bigger page numbers would still be no use on a screen that scrolls."},
     {t:"They are shown on every paragraph", why:"Screens use headings, not page numbers."}
   ]},
   {id:"d1u7-q63", lesson:"d1u7-l11", level:2, q:"Where does a pull quote usually go in the phone version of an article?", options:[
     {t:"Between two paragraphs", ok:true, why:"In one column, it becomes a pause in the text."},
     {t:"Across two narrow columns", why:"Phones use one column."},
     {t:"Over the picture", why:"That makes both harder to see."},
     {t:"It is always deleted", why:"It can stay, just in a new place."}
   ]},
   {id:"d1u7-q64", lesson:"d1u7-l11", level:3, q:"Mateo’s phone version has a headline so large that the picture starts below the first screen. What should he do?", options:[
     {t:"Make the headline smaller", ok:true, why:"The first screen should show the headline, the picture and the start of the text."},
     {t:"Remove the picture", why:"The picture helps people decide to read."},
     {t:"Make the body text smaller", why:"Body text should stay comfortable."},
     {t:"Nothing: people always scroll", why:"Attention drops below the first screen."}
   ]},
   {id:"d1u7-q65", lesson:"d1u7-l11", level:2, q:"When you write about your before and after posters, why name the lesson behind each change?", options:[
     {t:"You remember why it works", ok:true, why:"Then you can use the idea again on your own, without the lesson."},
     {t:"The lab needs lesson names to save", why:"The lab saves without them."},
     {t:"It makes the poster print better", why:"Notes don’t affect printing."},
     {t:"Readers of the poster need to know", why:"The notes are for you."}
   ]},
   {id:"d1u7-q66", lesson:"d1u7-l11", level:2, q:"Which grid suits the phone version of the article?", options:[
     {t:"4 columns, margins about 20 px", ok:true, why:"Most blocks span all 4 columns."},
     {t:"12 columns, margins about 72 px", why:"That suits a wide desktop screen."},
     {t:"6 columns of A4", why:"The phone needs its own grid."},
     {t:"No grid at all", why:"A simple grid still keeps edges in line."}
   ]},
   {id:"d1u7-q67", lesson:"d1u7-l11", level:2, fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="130" y="8" width="80" height="180" rx="10" stroke-width="2"/><rect class="d-inkf" x="130" y="20" width="80" height="12"/><rect class="d-inkf" x="138" y="40" width="64" height="8"/><rect class="d-inkf" x="138" y="51" width="40" height="8"/><rect class="d-soft" x="130" y="66" width="80" height="44" stroke-width="1.5"/><rect class="d-softf" x="138" y="116" width="50" height="3"/><rect class="d-softf" x="138" y="126" width="64" height="4"/><rect class="d-softf" x="138" y="134" width="64" height="4"/><rect class="d-softf" x="138" y="142" width="64" height="4"/><rect class="d-softf" x="138" y="150" width="50" height="4"/></svg>', alt:"A phone screen with a header bar, a two-line headline, a full-width picture, a short caption and the first lines of body text.", q:"What does this first screen do well?", options:[
     {t:"It shows the headline, picture and first lines", ok:true, why:"That is everything a reader needs to decide to read on."},
     {t:"It keeps the two columns from the printed page", why:"It uses one column, which is right for a phone."},
     {t:"It shows page numbers at the bottom", why:"There are no page numbers, which is right."},
     {t:"It puts the pull quote first", why:"There is no pull quote on the first screen."}
   ]}
  ]
});

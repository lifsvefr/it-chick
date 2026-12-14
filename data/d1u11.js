/* Visual Design · Unit 11 · Print and production */
ICA.addUnit({
  id:"d1u11", track:"d1", n:11, title:"Print and production", icon:"🖨️",
  blurb:"A design on a screen is made of light. A design on paper is made of ink, and it can’t be changed once it is printed. This unit follows a poster and a flyer from your screen to a print shop and back. You learn how print jobs are made, how folds and booklets work, how to choose paper sizes and weights, why print colors and blacks behave differently from screen colors, and how to set up bleed, trim and a safe area. Then you check a file before it goes out, make a PDF a printer can use, read a proof, and make greener choices without falling for empty claims. You start and finish the unit with the same poster, and you end with a print-ready plan.",
  goals:[
    "Choose a printing method, a size and a quantity that suit a poster or flyer",
    "Plan folded brochures and small booklets, and explain why their pages print out of order",
    "Choose paper by size (A sizes and US sizes), weight (gsm or pounds) and finish",
    "Prepare colors for print: CMYK, spot colors, rich black and the total ink limit",
    "Set up bleed, trim and a safe area, and check a design against them",
    "Check a file before printing: image resolution, fonts, colors, thin lines and edges",
    "Make a PDF for print, and know when a print shop’s template or Scribus is the right tool",
    "Read and approve a proof, and give a printer the information they need",
    "Make honest, lower-impact print choices: printing less, certified or recycled paper, and accurate claims"
  ],
  read:[{book:"gdppf", where:"Chapter 5 “Pre-press”", note:"Optional. A printer’s view of preparing files: color, trapping, transparency, imposition and preflight. Lessons 2, 6 and 7 point to its sections."}],
  sources:[
    {t:"Graphic Design and Print Production Fundamentals (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/"},
    {t:"Graphic Design and Print Production Fundamentals, 5.6 Imposition", url:"https://opentextbc.ca/graphicdesign/chapter/5-6-imposition/"},
    {t:"Graphic Design and Print Production Fundamentals, 6.6 Page Description Languages", url:"https://opentextbc.ca/graphicdesign/chapter/6-6-page-description-languages-pdl/"},
    {t:"Wikipedia: Scribus (free, open-source desktop publishing)", url:"https://en.wikipedia.org/wiki/Scribus"},
    {t:"US Federal Trade Commission: Environmental Claims, Summary of the Green Guides", url:"https://ftc.gov/business-guidance/resources/environmental-claims-summary-green-guides"}
  ],
  checkpoint:["d1u11-q03","d1u11-q10","d1u11-q17","d1u11-q24","d1u11-q31","d1u11-q36","d1u11-q42","d1u11-q48","d1u11-q55","d1u11-q61","d1u11-q66"],
  lessons:[
  /* ===================== LESSON 1 · Posters and flyers ===================== */
  {id:"d1u11-l1", title:"Posters and flyers: designing for print", minutes:75,
   hook:{q:"Lina designs a café poster on her phone. It looks great on the screen. She orders 100 copies from a print shop. What is most likely to surprise her when she picks them up?", options:["The colors look a little duller and darker than on her screen","The poster comes back much larger than the size she chose","The print shop has changed her headline to a different typeface"], answer:0,
     reveal:"**The colors look duller and darker.** A screen makes color with light; paper makes it with ink, which can’t glow. Unit 4 explained why. Size and typeface surprises happen too, but much less often, and a good file prevents them. This unit is about everything between your screen and a finished stack of paper."},
   goals:[
    "Make a starting print poster in the Design Lab, to compare with at the end of the unit",
    "Explain what changes when a design moves from a screen to paper",
    "Choose between a home printer, a copy shop’s digital press and an offset press for a job",
    "Check that a poster can be read from where people will stand"
   ],
   learn:[
    {h:"From screen to paper", body:[
      {lead:"Most designs in this track so far were judged on a screen. This unit is about designs that end up on paper."},
      "A printed poster or flyer is different from a post on a phone in four ways. It is made of ink, not light, so colors behave differently (see {{color-models-rgb-cmyk}}). It has a fixed size. People see it from a fixed distance, often while walking. And once it is printed, you can’t fix a mistake: you print again and pay again.",
      "So print design adds a second job to the design itself. You prepare a file that a printer can turn into exactly what you planned. Designers call this work **production**.",
      {table:[["Lessons","Question"],["1","How are posters and flyers printed and read?"],["2","How do folds and booklets work?"],["3","Which paper size and weight?"],["4","How do print colors and blacks work?"],["5","What are bleed, trim and the safe area?"],["6","How do I check a file before printing?"],["7","How do I make a PDF for print?"],["8","How do proofs and printers work?"],["9","How can I print with less impact?"],["10","A print plan for the poster"],["11","The print-ready poster"]]},
      "You don’t need a printer at home. A phone is enough for most tasks. A few steps need a computer, and the lesson says so."
    ]},
    {h:"Your starting poster", body:[
      "Before you learn anything new, prepare one poster for print. In lesson 11 you will do the same task again, and the Design Lab will show both versions side by side. Don’t study first. Do what seems right to you today.",
      {h:"Your turn 1"},
      {lab:"design", tool:"poster", task:"d1u11-l1-s0", start:"poster-messy", textLabel:"Your brief", t:"Starting task: a poster for print",
       prompt:"Get this night market poster ready to be printed at a copy shop. Change anything you think it needs. Add a short note to the printer as a text block at the bottom of the page. Then save.",
       text:"**Starting task: a poster for print.**\n\nThe committee of a riverside night market wants **150 posters** for store windows, notice boards and lampposts. A local copy shop will print them. The page opens as an A4 poster where every line is the same size and centered.\n\n**Your job:**\n1. Make the poster ready to print, as well as you can today. Change sizes, colors, positions and the background if you want.\n2. Add a small text block at the bottom of the page: your **note to the printer**. What would you tell them about the job? (A new text block may start in a different typeface from the poster’s; change it if you like.)\n\nWork quickly. You will improve this poster in lesson 11, and the lab will show both versions.",
       rubric:["Someone could read the name of the event from a few steps away","The date, time and place are easy to find","I thought about what happens near the edges of the paper","My note tells the printer at least two facts about the job","I saved my poster in the lab"]},
      "There is no model answer for a starting task. Keep it as it is. You will compare it with your final version in lesson 11. By then you will also know where a note to the printer really belongs."
    ]},
    {h:"How print jobs are made", body:[
      "Most posters and flyers are printed in one of three ways. Each suits a different number of copies, or **[[print-run|print run]]**.",
      {table:[["Method","Good for"],["Home or office printer","A few copies, plain paper, small sizes"],["Copy shop digital press (toner or inkjet)","Ten to a few hundred copies, many papers, fast"],["Offset press","Many hundreds or thousands of copies, the most even quality and the widest range of papers and inks"]]},
      "**[[digital-printing|Digital printing]]** puts toner or ink straight onto the paper from your file. There is almost no setup, so each copy costs about the same whether you print 10 or 200.",
      "**[[offset-printing|Offset printing]]** is the modern form of [[lithography|lithography]] from Unit 2. The press needs printing plates and a setup run before it can print. That makes a short run expensive. After setup, each extra copy is cheap.",
      {fig:'<svg viewBox="0 0 340 210"><path class="d-ink" d="M40 18 V172 H326" stroke-width="2"/><text class="s" x="46" y="16">Cost per copy</text><text class="s" x="326" y="194" text-anchor="end">More copies →</text><path class="d-ink" d="M44 96 H322" stroke-width="3"/><text x="230" y="88">Digital</text><path class="d-soft" d="M46 26 L80 70 L110 96 L150 120 L200 138 L260 150 L322 156" stroke-width="3" stroke-dasharray="7 4"/><text x="214" y="132">Offset</text><path class="d-soft" d="M110 104 V172" stroke-width="1.5" stroke-dasharray="3 3"/><text class="s" x="116" y="168">where the costs cross</text></svg>', alt:"A graph of cost per copy against the number of copies. The digital line is flat. The offset line starts high and falls as the number of copies grows, crossing the digital line. A dashed mark shows where the costs cross.", cap:"A sketch of the usual pattern, not real prices. Where the lines cross depends on the job, the size and the shop."},
      "Where the two costs cross depends on the size, the paper, the colors and the shop. For many small jobs it is somewhere between a few hundred and a few thousand copies. When you are not sure, ask for a price for both.",
      {tip:"Most copy shops print digitally. Most posters for a local event, a club or a small store are digital jobs."}
    ]},
    {h:"Read from a distance", body:[
      "A flyer is read in the hand, about 30 to 40 cm (12 to 16 inches) from the eyes. A poster on a wall is read from a few steps away, often by someone walking past. This **[[viewing-distance|viewing distance]]** decides how big the words must be.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="14" y="30" width="40" height="56" stroke-width="2"/><rect class="d-inkf" x="20" y="38" width="28" height="7"/><rect class="d-softf" x="20" y="50" width="22" height="3"/><rect class="d-softf" x="20" y="57" width="26" height="3"/><text class="s" x="34" y="104" text-anchor="middle">Flyer</text><text class="s" x="34" y="120" text-anchor="middle">30–40 cm</text><path class="d-soft" d="M70 58 H110" stroke-width="2" stroke-dasharray="4 3"/><circle class="d-gold" cx="124" cy="58" r="10" stroke-width="2"/><rect class="d-panel" x="196" y="14" width="80" height="112" stroke-width="2"/><rect class="d-inkf" x="206" y="26" width="60" height="16"/><rect class="d-softf" x="206" y="50" width="44" height="6"/><rect class="d-softf" x="206" y="62" width="52" height="6"/><text class="s" x="236" y="144" text-anchor="middle">Poster</text><text class="s" x="236" y="160" text-anchor="middle">2–5 m</text><path class="d-soft" d="M140 70 H190" stroke-width="2" stroke-dasharray="4 3"/><circle class="d-gold" cx="310" cy="70" r="10" stroke-width="2"/><path class="d-soft" d="M282 70 H298" stroke-width="2" stroke-dasharray="4 3"/></svg>', alt:"On the left, a small flyer close to a viewer’s eye, labeled 30 to 40 centimeters. On the right, a larger poster with a viewer farther away, labeled 2 to 5 meters.", cap:"A flyer is read close up; a poster is read from steps away."},
      "There is no single safe size, because posters, distances and eyesight differ. The reliable way is a **[[test-print|test print]]**. Print part of the poster at its real size, put it on a wall and step back to where people will stand. If you can’t print, show the design at its real size on a screen and step back.",
      "Two checks from earlier units help too. The [[squint-test|squint test]] (Unit 3) shows what stands out first. The [[five-second-test|five-second test]] (Unit 1) shows what people remember after a short look, which is how long many people look at a poster.",
      {key:"Design a poster for the distance and the time people have: a few steps, a few seconds."}
    ]},
    {h:"A poster walk", body:[
      {h:"Your turn 2"},
      "Find three posters or notices in a public place: a store window, a notice board, a bus stop or a hallway at work.",
      {ol:["Stand where most people pass. Take a photo of each poster from there.","For each one, write what you could read from that spot: the event? the date? the place?","Walk closer. What could you only read up close?","Choose the poster that worked best from a distance. Write one reason why."]},
      "What learners often find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What learners often find in Your turn 2.** From a few steps away, most people can read only one or two things: a large headline, a picture and maybe a date. Everything else needs a closer look.",
      "The posters that work best from a distance usually have one very large element, strong contrast between text and background, and few words. Posters that fail often use the same size for everything, light gray text, or text over a busy photo.",
      {ex:"Poster 1 (concert): from 3 m, I read “Jazz Night” and “Friday”. The place and time were too small.\nPoster 2 (lost cat): the photo and “LOST” were readable; the phone number was not.\nPoster 3 (yoga class): pale text on a photo; I read nothing from 3 m.\nBest: the lost cat poster. It has one big photo, one big word and high contrast.", label:"Example notes"}
    ]},
    {h:"What a poster and a flyer must say", body:[
      "Posters and flyers usually answer the same questions: **what** it is, **when**, **where**, **who** it is for or from, and **what to do next** (buy, call, come, scan). On a poster, the first one or two answers must be readable from a distance. The rest can be smaller, for people who come closer.",
      "A flyer is held in the hand, so it can carry more detail. It can have a back side too. A common plan is the same headline and picture as the poster on the front, and the details, a map or a schedule on the back.",
      {list:[
        "**A web address or QR code** helps people act later. Print the web address as text too, because not everyone can or will scan a code.",
        "**Test the QR code** from the real distance with two different phones before you print. A code that is too small or too low in contrast won’t scan.",
        "**Leave out what can go online:** long schedules, all the prices, small print."
      ]},
      "This is the [[visual-hierarchy|visual hierarchy]] of Unit 3, planned for a distance."
    ]},
    {h:"One event, two sizes", body:[
      {h:"Your turn 3"},
      "On paper, sketch two small thumbnails for the same event: an A3 (or 11 × 17 inch) poster and an A6 (or 4 × 6 inch) flyer. Choose a real or invented event, such as a book swap, a repair café or a football match.",
      {ol:["Write the facts first: what, when, where, who, and what to do next.","Poster: mark what must be readable from 3 meters. Make it big.","Flyer: put the same headline and picture on the front. Plan the back for details.","Photograph your sketches."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 220"><rect class="d-panel" x="20" y="10" width="140" height="198" stroke-width="2"/><rect class="d-inkf" x="32" y="24" width="116" height="26"/><rect class="d-sage" x="32" y="60" width="116" height="74" stroke-width="1.5"/><rect class="d-inkf" x="32" y="144" width="80" height="12"/><rect class="d-softf" x="32" y="164" width="96" height="6"/><rect class="d-softf" x="32" y="176" width="70" height="6"/><rect class="d-gold" x="122" y="168" width="26" height="26" stroke-width="1.5"/><text class="s" x="90" y="218" text-anchor="middle">A3 poster</text><rect class="d-panel" x="190" y="30" width="62" height="88" stroke-width="2"/><rect class="d-inkf" x="196" y="38" width="50" height="11"/><rect class="d-sage" x="196" y="54" width="50" height="34" stroke-width="1.5"/><rect class="d-inkf" x="196" y="94" width="34" height="6"/><text class="s" x="221" y="134" text-anchor="middle">A6 front</text><rect class="d-panel" x="264" y="30" width="62" height="88" stroke-width="2"/><rect class="d-softf" x="270" y="40" width="44" height="4"/><rect class="d-softf" x="270" y="50" width="50" height="4"/><rect class="d-softf" x="270" y="60" width="38" height="4"/><rect class="d-lup" x="270" y="72" width="50" height="26" stroke-width="1.5"/><rect class="d-gold" x="270" y="102" width="12" height="12" stroke-width="1.5"/><text class="s" x="295" y="134" text-anchor="middle">A6 back</text></svg>', alt:"Three thumbnail sketches. An A3 poster with a large headline bar, a big picture, a date line, two small lines of details and a small QR square. An A6 flyer front with the same headline and picture, smaller. An A6 back with lines of details, a map box and a small QR square.", cap:"A model: the poster leads with the headline and picture; the flyer repeats them and moves details to the back."},
      {ex:"Event: Book swap, Saturday, June 13, 10 a.m.–1 p.m., Hillside Library hall. Bring a book, take a book.\nPoster from 3 m: “BOOK SWAP” and “Sat, June 13” in large letters, one picture of a stack of books.\nPoster up close: the time, the place, one line of rules and a web address with a QR code.\nFlyer front: headline, picture, date.\nFlyer back: time, address, a small map, the rules, the web address.", label:"Model answer to Your turn 3"},
      "Notice that the poster says less than the flyer, not more. Distance takes words away."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Judging a poster on a phone screen only","Make a test print at real size and step back"],["Putting every detail on the poster","Make what and when big and the rest small; put everything else online"],["Ordering 1,000 copies “to be safe”","Count where they will go, then add a few"],["Only a QR code, with no web address","Print both, and test the code first"],["Choosing offset for 50 copies","Ask a copy shop for a digital price"]]}
    ]},
    {h:"Key words", body:[
      {terms:["print-run","digital-printing","offset-printing","viewing-distance","test-print"]},
      "Read more: Graphic Design and Print Production Fundamentals, Chapter 6 “Imaging”, explains how digital presses work."
    ]}
   ],
   try:[
    {id:"d1u11-l1-x1", after:0, type:"mcq", q:"Which difference between a screen design and a printed design is the biggest reason to check a print file very carefully?", options:[
      {t:"A printed mistake can’t be fixed without printing again", ok:true, why:"On a screen you can change the file at any time. On paper, every copy carries the mistake."},
      {t:"Printed designs must always use serif typefaces for their body text", why:"Any typeface can be printed. Unit 5 explained how to choose one for the job."},
      {t:"Paper can’t show photos", why:"Photos print well when the file is prepared for print."},
      {t:"Printers don’t accept files made on phones", why:"Many print shops accept a good PDF from any device."}
    ]},
    {id:"d1u11-l1-x2", after:2, type:"match", q:"Match each job to the printing method that usually suits it best.", pairs:[
      ["5 copies of a club notice on plain paper","A home or office printer","A few plain copies don’t need a print shop."],
      ["120 flyers on thick paper by tomorrow","A copy shop’s digital press","No plates or setup, so short runs are quick and affordable."],
      ["20,000 brochures for a museum","An offset press","Setup is paid once, then each copy is cheap and even."]
    ]},
    {id:"d1u11-l1-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><path class="d-ink" d="M40 12 V122 H326" stroke-width="2"/><path class="d-ink" d="M44 70 H322" stroke-width="3"/><text x="300" y="62" text-anchor="end">A</text><path class="d-soft" d="M46 18 L90 60 L130 84 L190 102 L260 112 L322 116" stroke-width="3" stroke-dasharray="7 4"/><text x="300" y="106" text-anchor="end">B</text><text class="s" x="326" y="142" text-anchor="end">More copies →</text><text class="s" x="46" y="14">Cost per copy</text></svg>', alt:"A graph of cost per copy against number of copies. Line A is flat. Line B starts high and falls, ending below line A.", q:"Which line shows offset printing?", options:[
      {t:"A", why:"A flat cost per copy is the pattern of digital printing: almost no setup."},
      {t:"B", ok:true, why:"Offset has a large setup cost (plates and a setup run), so the cost per copy falls as the run grows."}
    ]},
    {id:"d1u11-l1-x4", after:2, type:"mcq", q:"Why is offset printing expensive for a very short run?", options:[
      {t:"The plates and setup cost the same however few copies you print", ok:true, why:"That fixed cost is shared by only a few copies, so each copy is expensive."},
      {t:"Offset ink is made of gold", why:"Offset inks are ordinary printing inks."},
      {t:"Offset presses can only print one color", why:"Most offset presses print four or more colors."},
      {t:"Offset presses print more slowly than a home or office printer does", why:"Once running, offset presses are very fast."}
    ]},
    {id:"d1u11-l1-x5", after:3, type:"mcq", q:"What is the most reliable way to check that a poster’s headline can be read from where people will stand?", options:[
      {t:"Print part of it at real size, put it on a wall and step back", ok:true, why:"A test print shows the real size at the real distance."},
      {t:"Zoom out on a phone until the whole poster fills the screen, then look at it", why:"A phone shows it much smaller than the real poster, at a different distance."},
      {t:"Use a size of 72 points, which always works", why:"The right size depends on the poster, the distance and the reader."},
      {t:"Ask the printer to choose the headline size", why:"Printers print your file; they don’t design its hierarchy."}
    ]},
    {id:"d1u11-l1-x6", after:6, type:"sort", q:"For a poster seen from three meters, sort each part: must it be readable from three meters, or can it be small?", buckets:["Readable from 3 m","Can be small"], items:[
      {t:"The name of the event", b:0, why:"People need to know what it is before they come closer."},
      {t:"The date", b:0, why:"With the name, the date is what makes people stop."},
      {t:"The web address for details", b:1, why:"People who are interested come closer to read it."},
      {t:"The list of sponsors", b:1, why:"Credit matters, but it is not why people stop."},
      {t:"The rules for stall holders", b:1, why:"Details like this can go on a flyer or online."}
    ]},
    {id:"d1u11-l1-x7", after:6, type:"mcq", q:"A flyer has a QR code for buying tickets. What else should it include?", options:[
      {t:"The web address printed as text", ok:true, why:"Not everyone can or will scan a code, and a printed address still works if the code fails."},
      {t:"A second, larger QR code", why:"Two codes don’t help people who can’t scan."},
      {t:"Nothing else; QR codes always work", why:"Codes can fail when they are small, low in contrast or printed badly. Test them."},
      {t:"A note asking people to email for the link", why:"A printed address is simpler for the reader."}
    ]},
    {id:"d1u11-l1-x8", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 180"><rect class="d-panel" x="30" y="10" width="110" height="156" stroke-width="2"/><rect class="d-softf" x="40" y="22" width="90" height="8"/><rect class="d-softf" x="40" y="36" width="90" height="8"/><rect class="d-softf" x="40" y="50" width="90" height="8"/><rect class="d-softf" x="40" y="64" width="90" height="8"/><rect class="d-softf" x="40" y="78" width="90" height="8"/><rect class="d-softf" x="40" y="92" width="90" height="8"/><rect class="d-softf" x="40" y="106" width="90" height="8"/><rect class="d-softf" x="40" y="120" width="90" height="8"/><text x="85" y="160" text-anchor="middle">A</text><rect class="d-panel" x="200" y="10" width="110" height="156" stroke-width="2"/><rect class="d-inkf" x="210" y="22" width="90" height="26"/><rect class="d-sage" x="210" y="56" width="90" height="50" stroke-width="1.5"/><rect class="d-inkf" x="210" y="114" width="60" height="10"/><rect class="d-softf" x="210" y="132" width="70" height="5"/><rect class="d-softf" x="210" y="142" width="50" height="5"/><text x="255" y="160" text-anchor="middle">B</text></svg>', alt:"Two poster sketches. A has eight lines of text, all the same size. B has a large dark headline, a picture, a medium date line and two small lines of details.", q:"Which poster will work better on a lamppost, seen from a few steps away?", options:[
      {t:"A", why:"With eight lines of the same size, it looks like gray stripes from a distance, and nothing leads."},
      {t:"B", ok:true, why:"One large headline and a picture can be read from a distance; the details reward people who come closer."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Distance check", how:["Next time you pass a notice board, stop where most people walk.","Notice which poster you can read from there, and why."]},
     {t:"Price check", how:["Look up the price list of one copy shop near you, or ask in person.","Find the price of 50 A4 color copies and of 50 A3 copies."]},
     {t:"Reflect", how:["Which posters in your area work from a distance?","What would you remove from your starting poster now?"]}
   ], proof:"A saved starting poster, notes on three posters seen from a distance, and two thumbnail sketches for one event."},
   read:[{book:"gdppf", where:"Chapter 6 “Imaging”, Section 6.1 “Introduction”", note:"Optional. How digital printing works in a print shop."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, Chapter 6 Imaging", url:"https://opentextbc.ca/graphicdesign/chapter/6-1-introduction/"}]
  },
  /* ===================== LESSON 2 · Booklets, folds and imposition ===================== */
  {id:"d1u11-l2", title:"Booklets, folds and imposition", minutes:80,
   hook:{q:"A small booklet has 8 pages. It is made from two sheets of paper, folded and stapled in the middle. Which page is printed on the same side of the sheet as page 1?", options:["Page 8","Page 2","Page 5"], answer:0,
     reveal:"**Page 8.** Fold a sheet into a booklet and the front cover is next to the back cover. So a printer doesn’t print the pages in reading order: page 8 and page 1 share one side of the outer sheet. Arranging pages for printing like this is called imposition, and this lesson shows how to work it out with paper in your hands."},
   goals:[
    "Name the common folds and plan what goes on each panel",
    "Explain why a stapled booklet needs a multiple of four pages",
    "Work out which pages print together (printer spreads) with a paper dummy",
    "Keep words away from folds and allow for creep"
   ],
   learn:[
    {h:"Paper that folds", body:[
      {lead:"Fold a sheet once and it has four faces. Fold it twice and it has six. Each face is called a panel."},
      "Brochures, menus, programs and small booklets are made by folding. The reader opens them in a certain order. So the designer must know which panel the reader sees first, which they see next, and which panels are on the same side of the paper.",
      "This matters because you design flat, on a screen, but people read the folded result. A panel that is upside down or in the wrong place is a common and costly mistake. The fix is simple: fold a piece of paper before you design anything."
    ]},
    {h:"Four common folds", body:[
      {fig:'<svg viewBox="0 0 340 240"><rect class="d-panel" x="14" y="14" width="140" height="80" stroke-width="2"/><path class="d-ink" d="M84 14 V94" stroke-width="1.5" stroke-dasharray="5 3"/><text x="84" y="112" text-anchor="middle">Half fold</text><text class="s" x="84" y="126" text-anchor="middle">4 panels</text><rect class="d-panel" x="186" y="14" width="140" height="80" stroke-width="2"/><path class="d-ink" d="M231 14 V94 M279 14 V94" stroke-width="1.5" stroke-dasharray="5 3"/><path class="d-soft" d="M300 40 Q312 30 318 44" stroke-width="2"/><text x="256" y="112" text-anchor="middle">Letter fold</text><text class="s" x="256" y="126" text-anchor="middle">rolls inward</text><rect class="d-panel" x="14" y="140" width="140" height="80" stroke-width="2"/><path class="d-ink" d="M61 140 V220 M107 140 V220" stroke-width="1.5" stroke-dasharray="5 3"/><path class="d-soft" d="M24 170 L40 160 L56 170" stroke-width="2"/><text x="84" y="236" text-anchor="middle">Z-fold</text><rect class="d-panel" x="186" y="140" width="140" height="80" stroke-width="2"/><path class="d-ink" d="M221 140 V220 M291 140 V220" stroke-width="1.5" stroke-dasharray="5 3"/><text x="256" y="236" text-anchor="middle">Gatefold</text></svg>', alt:"Four flat sheets with dashed fold lines. Half fold: one fold in the middle. Letter fold: two folds making three panels that roll inward. Z-fold: two folds making three panels that zigzag. Gatefold: two folds near the edges, so two narrow panels close over a wide middle like gates.", cap:"Dashed lines are folds. The same sheet can be folded in different ways."},
      {table:[["Fold","How it works","Typical use"],["Half fold (bifold)","One fold in the middle: 4 panels","Cards, programs, simple menus"],["Letter fold (tri-fold)","Two folds; the panels roll inward","Brochures, flyers"],["Z-fold","Two folds that zigzag like the letter Z","Maps, brochures that open in one move"],["Gatefold","Two side panels close over a wide middle","Special invitations, menus"]]}
    ]},
    {h:"Panel widths", body:[
      "A **[[half-fold|half fold]]** is the simplest. In a **[[letter-fold|letter fold]]**, one end panel folds inside the others. That inside panel is made a little narrower, often about 2 to 3 mm (about 1/16 to 1/8 inch), so it doesn’t buckle against the fold. In a **[[z-fold|Z-fold]]**, all panels are the same width.",
      {warn:"Panel widths differ between printers and papers. Ask your printer for their template for the fold you want, and design on it."}
    ]},
    {h:"Make a folding dummy", body:[
      "A **dummy** is a quick paper model of the finished piece. Designers make one for every folded job.",
      {h:"Your turn 1"},
      {ol:["Take a sheet of A4 or US Letter paper. Fold it in three as a letter fold: fold the right third in, then fold the left third over it.","Hold it closed, like a reader would. Write “1” on the panel you see first, the front cover.","Lift the front cover and write “2” on the panel you see. Open it fully and number the three inside panels 3, 4 and 5, from left to right. Close it, turn it over and write “6” on the back.","Unfold the sheet. Draw it flat, as two rows of three panels: the outside and the inside. Write the panel numbers in your drawing."]},
      "The usual panel order is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {fig:'<svg viewBox="0 0 340 200"><text class="s" x="170" y="14" text-anchor="middle">Outside</text><rect class="d-panel" x="20" y="20" width="96" height="66" stroke-width="2"/><rect class="d-panel" x="120" y="20" width="100" height="66" stroke-width="2"/><rect class="d-gold" x="224" y="20" width="100" height="66" stroke-width="2"/><text x="68" y="52" text-anchor="middle">2</text><text class="s" x="68" y="70" text-anchor="middle">inside flap</text><text x="170" y="52" text-anchor="middle">6</text><text class="s" x="170" y="70" text-anchor="middle">back</text><text x="274" y="52" text-anchor="middle">1</text><text class="s" x="274" y="70" text-anchor="middle">front cover</text><text class="s" x="170" y="112" text-anchor="middle">Inside</text><rect class="d-panel" x="20" y="118" width="100" height="66" stroke-width="2"/><rect class="d-panel" x="124" y="118" width="100" height="66" stroke-width="2"/><rect class="d-panel" x="228" y="118" width="96" height="66" stroke-width="2"/><text x="70" y="156" text-anchor="middle">3</text><text x="174" y="156" text-anchor="middle">4</text><text x="276" y="156" text-anchor="middle">5</text></svg>', alt:"A flat letter-fold sheet in two rows. Outside row: an inside flap marked 2 on the left, the back marked 6 in the middle, and the front cover marked 1 on the right, highlighted. Inside row: panels 3, 4 and 5 from left to right. The flap panels are drawn a little narrower.", cap:"A common reading order for a letter fold. The flap (2) folds inside, so it is a little narrower; on the inside the narrow panel is 5, the back of the flap."},
      "**What learners often find in Your turn 1.** The front cover is on the outside, on the right. The back cover is on the outside, in the middle, not at the end. The panel people see when they lift the cover is the flap (2). Then the whole inside opens: 3, 4 and 5.",
      "Many first designs put the back-cover text on the far left panel, where it ends up inside. That is why a dummy is always worth making."
    ]},
    {h:"Booklets: pages come in fours", body:[
      "Fold a sheet in half and you get four pages: the front, the inside left, the inside right and the back. Put several folded sheets inside each other, staple through the fold and you have a booklet. This binding is called **[[saddle-stitch|saddle stitching]]**, because the open sheets are placed over a saddle-shaped support while they are stapled.",
      "So a stapled booklet always has a multiple of four pages: 4, 8, 12, 16 and so on. If your content fills 10 pages, the booklet will have 12. Plan the two extra pages: notes, a map, credits, or a blank page.",
      "Thicker publications use **[[perfect-binding|perfect binding]]**: the pages are glued into a cover with a flat spine, like most paperbacks. It needs enough pages to make a spine that glue can hold, so very short booklets are usually stapled. Ask the printer for their minimum and maximum page counts for each binding."
    ]},
    {h:"Imposition: why pages print out of order", body:[
      "On screen you design **reader spreads**: pages 2 and 3 side by side, as a reader sees them. But the printer prints whole sheets. The pages that share one side of a sheet are called **[[printer-spreads|printer spreads]]**. Arranging pages on sheets so they come out in the right order after folding is **[[imposition|imposition]]**.",
      {fig:'<svg viewBox="0 0 340 210"><text class="s" x="84" y="14" text-anchor="middle">Outer sheet</text><rect class="d-panel" x="14" y="20" width="70" height="60" stroke-width="2"/><rect class="d-gold" x="84" y="20" width="70" height="60" stroke-width="2"/><text x="49" y="55" text-anchor="middle">8</text><text x="119" y="55" text-anchor="middle">1</text><rect class="d-panel" x="14" y="96" width="70" height="60" stroke-width="2"/><rect class="d-panel" x="84" y="96" width="70" height="60" stroke-width="2"/><text x="49" y="131" text-anchor="middle">2</text><text x="119" y="131" text-anchor="middle">7</text><text class="s" x="84" y="172" text-anchor="middle">outside, then inside</text><text class="s" x="256" y="14" text-anchor="middle">Inner sheet</text><rect class="d-panel" x="186" y="20" width="70" height="60" stroke-width="2"/><rect class="d-panel" x="256" y="20" width="70" height="60" stroke-width="2"/><text x="221" y="55" text-anchor="middle">6</text><text x="291" y="55" text-anchor="middle">3</text><rect class="d-panel" x="186" y="96" width="70" height="60" stroke-width="2"/><rect class="d-panel" x="256" y="96" width="70" height="60" stroke-width="2"/><text x="221" y="131" text-anchor="middle">4</text><text x="291" y="131" text-anchor="middle">5</text><text class="s" x="256" y="172" text-anchor="middle">outside, then inside</text><text x="170" y="200" text-anchor="middle">Each pair adds up to 9</text></svg>', alt:"Two sheets for an 8-page booklet, each shown on both sides. Outer sheet: 8 and 1 on the outside, 2 and 7 on the inside. Inner sheet: 6 and 3 on the outside, 4 and 5 on the inside. A note says each pair adds up to 9.", cap:"The printer spreads of an 8-page saddle-stitched booklet."},
      {ex:"In a saddle-stitched booklet of N pages, the two pages on one side of a sheet add up to N + 1.\n8 pages: 8 + 1, 2 + 7, 6 + 3, 4 + 5 (each = 9).\n12 pages: 12 + 1, 2 + 11, 10 + 3 … (each = 13).", label:"A quick rule"},
      "You rarely do imposition yourself. Print shops use software for it, and big presses print 8, 16 or 32 pages on one large sheet, called a **[[press-signature|signature]]**. Your job is to send pages in reading order, at the right size, and to know why the proof may show them in a different order.",
      "In thick stapled booklets, the inner sheets stick out a little at the open edge, because the paper wraps around the outer sheets. After trimming, the inner pages are slightly narrower. This is **[[page-creep|creep]]**. Printers adjust for it, and you help by keeping words well away from the outer edges."
    ]},
    {h:"An 8-page dummy", body:[
      {h:"Your turn 2"},
      {ol:["Take two sheets of paper. Fold each in half, then put one inside the other, like a booklet.","Number the pages 1 to 8 in reading order, on the bottom corners.","Take the sheets apart and lay them flat, both sides.","Write down the pairs of numbers you see side by side on each side of each sheet. Check that every pair adds up to 9."]},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Outer sheet, outside: 8 | 1. Outer sheet, inside: 2 | 7.\nInner sheet, outside: 6 | 3. Inner sheet, inside: 4 | 5.\nEvery pair adds up to 9.", label:"Answer to Your turn 2"},
      "If one of your pairs doesn’t add up to 9, check that you put the sheets inside each other before numbering. Numbering flat sheets in reading order is the mistake imposition exists to avoid.",
      "Notice also that only 4 | 5 is both a printer spread and a reader spread. It is the center spread, the one place where a picture can cross the fold without being split across two sheets."
    ]},
    {h:"The outside of a folded program", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u11-l2-s3", start:"spread-blank", textLabel:"Your brief", t:"Your turn 3: the outside of a folded program",
       prompt:"Design the outside of a 4-page concert program, folded from one A3 sheet. Put the back cover on the left page and the front cover on the right page. Keep words away from the fold. Then save.",
       text:"**The outside of a folded program.**\n\nA community choir is printing a 4-page program: one A3 sheet folded once to A4. The lab opens two A4 pages side by side, with the fold marked in the middle. This is the **outside** of the sheet, as the printer prints it.\n\n**Right page = page 1, the front cover:** “Voices of the Valley”, “Spring Concert”, “Saturday, April 11, 7 p.m.”, “St Mark’s Hall”.\n\n**Left page = page 4, the back cover:** “Thank you to our volunteers”, a short list of four invented names, and “Free program · Please recycle”.\n\nAdd one symbol, such as **Music note**, on the front, and give it one of the colors you already use (a new symbol starts in orange). Make sure **Grid** is on, and keep all words away from the dashed fold line.\n\n**On a phone:** the two pages are drawn small, so 10–12 pt text is hard to judge. Tap **+** beside Zoom to look closely at the small text and the space beside the fold, then tap **Fit** to see both pages again. Turning the phone sideways also helps.",
       rubric:["The front cover is on the right page and the back cover is on the left","The title is the first thing I notice on the front","No words cross or touch the fold","Both pages use the same typefaces and colors","I saved my design in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Right page (page 1): title “Voices of the Valley” in Zilla Slab 700, 44 pt, near the top; “Spring Concert” 22 pt under it; a Music note symbol, Size 120, in the middle; date and place, 16 pt, near the bottom. All inside the margins.\nLeft page (page 4): “Thank you to our volunteers” 18 pt; four names, 12 pt; “Free program · Please recycle”, 10 pt, at the bottom.\nNothing within about 1 cm (30 pt) of the fold.", label:"Model answer to Your turn 3"},
      "The pages read “backwards” only on the flat sheet. Fold it in your mind, or print it and fold it: the front cover is on top and the thank-you is on the back."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Designing a folded brochure without a paper dummy","Fold paper first, number the panels"],["Making every panel of a letter fold the same width","Use the printer’s template; the inside flap is narrower"],["A 10-page stapled booklet","Plan 12 pages: stapled booklets come in fours"],["Sending pages already imposed in printer spreads","Send single pages in reading order unless the printer asks otherwise"],["Text close to the fold or the outer edge","Leave room for the fold and for creep"]]}
    ]},
    {h:"Key words", body:[
      {terms:["half-fold","letter-fold","z-fold","saddle-stitch","perfect-binding"]}
    ]},
    {h:"More key words", body:[
      {terms:["printer-spreads","imposition","press-signature","page-creep"]},
      "Unit 7 introduced the [[page-spread|spread]] and [[recto-verso|recto and verso]] pages. Read more: Graphic Design and Print Production Fundamentals, Section 5.6 “Imposition”."
    ]}
   ],
   try:[
    {id:"d1u11-l2-x1", after:1, type:"match", q:"Match each fold to its description.", pairs:[
      ["Half fold","One fold in the middle, making four panels","It is the simplest fold, used for cards and simple programs."],
      ["Letter fold","Two folds, with the panels rolling inward","One end panel tucks inside, so it is a little narrower."],
      ["Z-fold","Two folds that zigzag","It opens in one move, like a map."],
      ["Gatefold","Two side panels close over a wide middle","The two sides open like gates."]
    ]},
    {id:"d1u11-l2-x2", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 110"><rect class="d-panel" x="36" y="14" width="80" height="66" stroke-width="2"/><rect class="d-panel" x="120" y="14" width="100" height="66" stroke-width="2"/><rect class="d-panel" x="224" y="14" width="100" height="66" stroke-width="2"/><text x="76" y="48" text-anchor="middle">A</text><text class="s" x="76" y="68" text-anchor="middle">narrower</text><text x="170" y="54" text-anchor="middle">B</text><text x="274" y="54" text-anchor="middle">C</text><text class="s" x="170" y="102" text-anchor="middle">The outside of a letter-fold sheet, laid flat</text></svg>', alt:"The outside of a letter-fold sheet laid flat, with three panels labeled A (narrower than the others and marked “narrower”, on the left), B (middle) and C (right).", q:"This is the outside of a letter-fold brochure. The narrow panel A folds inside. Which panel is the **back** cover?", options:[
      {t:"A", why:"A is the flap that folds inside; readers see it when they lift the front cover."},
      {t:"B", ok:true, why:"The middle outside panel ends up on the back when the brochure is closed."},
      {t:"C", why:"C is the front cover."}
    ]},
    {id:"d1u11-l2-x3", after:5, type:"number", q:"Your content fills 13 pages. How many pages will the saddle-stitched (stapled) booklet have?", answer:16, tol:0, unit:"pages", why:"Stapled booklets come in multiples of four. The next multiple of four after 13 is 16, so plan three extra pages.", wrongs:[{v:14, tol:0, why:"Pages come in fours, not twos: each folded sheet adds four pages."}, {v:13, tol:0, why:"A folded sheet always gives four pages, so 13 can’t be made."}]},
    {id:"d1u11-l2-x4", after:6, type:"number", q:"In an 8-page saddle-stitched booklet, which page is printed on the same side of the sheet as page 3?", answer:6, tol:0, unit:"", why:"The pages on one side of a sheet add up to the page count plus one: 3 + 6 = 9.", wrongs:[{v:2, tol:0, why:"2 and 3 face each other when you read, but they are on different sheets."}, {v:4, tol:0, why:"4 is on the other side of the same sheet, behind page 3."}]},
    {id:"d1u11-l2-x5", after:6, type:"mcq", q:"What is a printer spread?", options:[
      {t:"Two pages that are printed side by side on one side of a sheet", ok:true, why:"They are next to each other on the sheet, which is often not the order a reader sees."},
      {t:"Two pages that face each other when a reader opens the booklet", why:"That is a reader spread."},
      {t:"The price list a print shop sends with its quote", why:"That is not a spread."},
      {t:"The extra space a printer leaves between two copies on a big sheet", why:"That is not what a spread means."}
    ]},
    {id:"d1u11-l2-x6", after:6, type:"mcq", q:"A stapled booklet has 48 pages on thick paper. After trimming, the inner pages are a little narrower than the outer ones. What is this called, and what helps?", options:[
      {t:"Creep; keep words well away from the outer edges", ok:true, why:"The inner sheets stick out before trimming and lose more paper. Margins protect the text."},
      {t:"Bleed; add more pictures to the inner pages", why:"Bleed is something else (lesson 5), and pictures don’t prevent creep."},
      {t:"Imposition; send the pages in printer spreads yourself", why:"Imposition is the page order. Creep is a size effect that printers adjust for."},
      {t:"Misregistration; ask for a slower press run", why:"Misregistration is about inks not lining up (lesson 4)."}
    ]},
    {id:"d1u11-l2-x7", after:10, type:"order", q:"Put the steps for a folded brochure in a sensible order.", items:[
      {t:"Choose the fold and the finished size with the printer", why:"Everything else depends on the fold and size."},
      {t:"Get the printer’s template for that fold", why:"It has the exact panel widths."},
      {t:"Make a paper dummy and number the panels", why:"The dummy shows the reading order."},
      {t:"Design each panel on the template", why:"Now you know where each part goes."},
      {t:"Print the design at home, fold it and check it", why:"It is a last check before you send the file."}
    ]},
    {id:"d1u11-l2-x8", after:10, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="20" y="14" width="150" height="110" stroke-width="2"/><rect class="d-panel" x="170" y="14" width="150" height="110" stroke-width="2"/><path class="d-ink" d="M170 14 V124" stroke-width="1.5" stroke-dasharray="5 3"/><rect class="d-inkf" x="110" y="36" width="120" height="14"/><rect class="d-softf" x="190" y="66" width="110" height="6"/><rect class="d-softf" x="190" y="78" width="96" height="6"/><rect class="d-softf" x="36" y="66" width="110" height="6"/><rect class="d-softf" x="36" y="78" width="90" height="6"/><text class="s" x="170" y="144" text-anchor="middle">The dashed line is the fold</text></svg>', alt:"A two-page spread with a dashed fold line in the middle. A heavy headline bar runs across the fold from the left page to the right page. Lines of text are inside each page.", q:"What is the main problem with this spread for a stapled booklet?", options:[
      {t:"The headline runs across the fold, into the binding", ok:true, why:"Words across a fold are hard to read, and unless this is the center spread, the two halves print on different sheets."},
      {t:"The text lines are not justified", why:"Ragged lines are fine (Unit 6). The fold is the problem."},
      {t:"There should be no text on a left page", why:"Left pages carry text in every book and magazine."},
      {t:"The dashed fold line will be printed on every copy and spoil the spread", why:"The fold line is a guide; it isn’t printed."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Unfold a brochure", how:["Find a folded brochure or menu at home, at a store or at a clinic.","Unfold it flat and work out its fold and its panel order. Where is the back cover?"]},
     {t:"Count the pages", how:["Find a stapled booklet or magazine.","Count its pages, including the covers. Is it a multiple of four? Find the center spread."]},
     {t:"Reflect", how:["Which fold would suit a menu for a small café?","What surprised you most about printer spreads?"]}
   ], proof:"A numbered letter-fold dummy, an 8-page dummy with its four printer spreads, and a saved program cover in the lab."},
   read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.6 “Imposition”", note:"Optional. How print shops impose pages for different presses and bindings, including creep."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, 5.6 Imposition", url:"https://opentextbc.ca/graphicdesign/chapter/5-6-imposition/"}]
  },
  /* ===================== LESSON 3 · Paper: sizes, weights and finishes ===================== */
  {id:"d1u11-l3", title:"Paper: sizes, weights and finishes", minutes:70,
   hook:{q:"A US print shop offers “80 lb text” and “80 lb cover” paper. Which is true?", options:["The cover paper is much thicker, although both say 80 lb","They are the same paper with different names","The text paper is thicker, because text needs more support"], answer:0,
     reveal:"**The cover paper is much thicker.** In the US system, the number is the weight of 500 sheets at a standard size, and the standard size is different for each kind of paper. So “80 lb” means different things. Most of the world uses grams per square meter instead, which compares any two papers directly: 80 lb text is about 118 g/m², and 80 lb cover is about 216 g/m². This lesson is about choosing paper by size, weight and finish."},
   goals:[
    "Name the common A, C and US paper sizes and choose one for a job",
    "Compare paper weights in grams per square meter (gsm) and convert US pound weights",
    "Choose between coated and uncoated paper, and allow for show-through",
    "Fold with the grain, and know when paper needs scoring"
   ],
   learn:[
    {h:"Paper is part of the design", body:[
      {lead:"People don’t only see a printed piece. They hold it, feel it and fold it."},
      "Thin, shiny paper and thick, soft paper send different messages before anyone reads a word. A concert program on heavy uncoated paper feels calm and crafted. A sale flyer on thin glossy paper feels quick and loud. Neither is wrong; each suits a job.",
      "Three facts describe most paper: its **size**, its **weight** and its **finish**. Printers also care about its thickness, how much shows through it and the direction of its fibers. This lesson covers each one, and what to ask for."
    ]},
    {h:"Sizes: A, C and US", body:[
      "Unit 7 introduced the [[a-series-paper|A sizes]] of ISO 216: each size is half of the one before, with the same shape. Here is the whole family. A0 has an area of one square meter.",
      {table:[["Size","Millimeters","Typical use"],["A1","594 × 841","Large posters"],["A2","420 × 594","Posters"],["A3","297 × 420","Small posters, notices"],["A4","210 × 297","Letters, flyers, documents"],["A5","148 × 210","Flyers, booklets"],["A6","105 × 148","Postcards, small flyers"]]},
      "Envelopes use the **[[c-series-envelopes|C sizes]]**, which are a little larger than the matching A size. A C4 envelope holds an A4 sheet flat, and a C5 holds an A5 sheet, or an A4 sheet folded once."
    ]},
    {h:"US sizes", body:[
      "The United States, Canada and some other countries in the Americas use **[[us-paper-sizes|US sizes]]** in inches:",
      {table:[["Size","Inches","Millimeters"],["Letter","8.5 × 11","216 × 279"],["Legal","8.5 × 14","216 × 356"],["Tabloid","11 × 17","279 × 432"]]},
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-lup" x="20" y="40" width="73" height="103" stroke-width="2"/><rect class="d-gold" x="20" y="46" width="75" height="97" stroke-width="2" stroke-dasharray="5 3"/><text class="s" x="57" y="162" text-anchor="middle">A4 (solid) and</text><text class="s" x="57" y="176" text-anchor="middle">Letter (dashed)</text><rect class="d-panel" x="120" y="20" width="75" height="123" stroke-width="2"/><text class="s" x="157" y="162" text-anchor="middle">Legal</text><rect class="d-lup" x="222" y="0" width="103" height="146" stroke-width="2"/><rect class="d-gold" x="222" y="4" width="97" height="152" stroke-width="2" stroke-dasharray="5 3"/><text class="s" x="273" y="176" text-anchor="middle">A3 (solid) and</text><text class="s" x="273" y="190" text-anchor="middle">Tabloid (dashed)</text></svg>', alt:"Paper outlines drawn to the same scale. A4 and US Letter overlap: Letter is a little wider and shorter. Legal is as wide as Letter but much taller. A3 and Tabloid overlap: Tabloid is a little narrower and taller.", cap:"Close, but not the same: A4 and Letter, A3 and Tabloid. Drawn to scale."},
      "A4 and Letter look alike, but Letter is 6 mm wider and 18 mm shorter. A design made for one doesn’t fit the other exactly, so ask the printer which size they will use."
    ]},
    {h:"Paper detective", body:[
      {h:"Your turn 1"},
      "Look at paper you already have: printer paper, a flyer, a postcard, a magazine, an envelope.",
      {ol:["Find the size and weight on a pack of printer paper. Look for “g/m²” or “gsm”, or for “lb”.","Measure one flyer or brochure with a ruler. Which A or US size is it, or is it something else?","Feel a magazine page and a page of printer paper. Which is smooth and shiny, and which absorbs a pen mark faster?","Hold each paper up to a window or a lamp. Through which can you see printing on the back?"]},
      "What learners often find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.** Printer paper is usually 75 or 80 g/m² outside North America, and 20 lb (about 75 g/m²) in the US. Many flyers are A5, A6 or US half-letter (5.5 × 8.5 inches). Postcards feel much stiffer, often 300 g/m² or more.",
      "Magazine pages are usually coated: smooth, often shiny, and a pen smudges on them. Printer paper is uncoated. Thin papers show more of the back side when you hold them to the light. The next parts explain each of these."
    ]},
    {h:"Weight: gsm and pounds", body:[
      "**[[paper-grammage|Grammage]]**, written **g/m²** or **gsm**, is the weight of one square meter of the paper. It works the same for every paper, so you can compare any two directly. Higher numbers mean heavier and usually thicker paper.",
      "In the US, paper is often sold by **[[basis-weight|basis weight]]**: the weight in pounds of 500 sheets at a basic size. The problem is that the basic size differs by paper type. Bond (office paper) uses 17 × 22 inches; text paper uses 25 × 38; cover paper uses 20 × 26. So 80 lb text and 80 lb cover are very different papers.",
      {table:[["Typical use","gsm","US weight (about)"],["Office and copier paper","75–80","20–21 lb bond"],["Good letter paper","90–100","24–27 lb bond"],["Flyers and posters","130–170","90–115 lb text"],["Postcards and covers","250–350","92–130 lb cover"]]},
      {ex:"To convert a US weight to gsm, multiply by the factor for its type (from Graphic Design and Print Production Fundamentals, Section 6.5):\nBond × 3.76 · Text × 1.48 · Cover × 2.70\n80 lb text × 1.48 ≈ 118 gsm\n80 lb cover × 2.70 ≈ 216 gsm\n20 lb bond × 3.76 ≈ 75 gsm", label:"Worked example"},
      {tip:"When you order from a printer in another country, ask for the weight in gsm. It avoids the “80 lb” confusion."}
    ]},
    {h:"Work it out", body:[
      {h:"Your turn 2"},
      "Use a calculator and the factors above.",
      {ol:["Convert 100 lb text to gsm.","Convert 24 lb bond to gsm.","A shop offers 65 lb cover and 110 lb text. Which is heavier per square meter?","How many A5 flyers can be cut from one A3 sheet?","Which envelope size holds an A4 letter folded once?"]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. 100 × 1.48 ≈ 148 gsm.\n2. 24 × 3.76 ≈ 90 gsm.\n3. 65 lb cover × 2.70 ≈ 176 gsm; 110 lb text × 1.48 ≈ 163 gsm. The 65 lb cover is heavier, although its number is smaller.\n4. One A3 sheet makes two A4 sheets, and those make four A5 sheets. So the answer is 4 (before trimming for bleed; see lesson 5).\n5. A C5 envelope: A4 folded once is A5.", label:"Answers to Your turn 2"},
      "Question 3 is the US trap again: compare papers in gsm, not by the number in pounds."
    ]},
    {h:"Thickness, finish and grain", body:[
      "**Thickness**, or **[[paper-caliper|caliper]]**, is measured in micrometers or in thousandths of an inch (points). It usually rises with weight, but not always: some papers are pressed thinner and denser. For a stiff card, ask the printer for samples.",
      "**Finish.** **[[coated-paper|Coated paper]]** has a smooth surface layer, so ink stays on top. Photos look sharp and colors look brighter. Coatings come as gloss (shiny), silk or satin (soft sheen) and matte (no shine). **[[uncoated-paper|Uncoated paper]]** absorbs ink, so colors look softer and darker, but it feels natural and people can write on it. Forms, coupons and notepads should be uncoated.",
      "**Show-through.** A paper’s **[[paper-opacity|opacity]]** is how well it hides what is printed on the back. For a flyer printed on both sides, choose a heavier or more opaque paper, or the back will show as a gray ghost.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="20" y="20" width="130" height="100" stroke-width="2"/><path class="d-soft" d="M30 36 H140 M30 50 H140 M30 64 H140 M30 78 H140 M30 92 H140 M30 106 H140" stroke-width="1.5"/><path class="d-ink" d="M85 14 V126" stroke-width="2.5" stroke-dasharray="6 3"/><text x="85" y="146" text-anchor="middle">Across the grain</text><text class="s" x="85" y="162" text-anchor="middle">may crack: score first</text><rect class="d-panel" x="190" y="20" width="130" height="100" stroke-width="2"/><path class="d-soft" d="M200 36 H310 M200 50 H310 M200 64 H310 M200 78 H310 M200 92 H310 M200 106 H310" stroke-width="1.5"/><path class="d-ink" d="M184 70 H326" stroke-width="2.5" stroke-dasharray="6 3"/><text x="255" y="146" text-anchor="middle">With the grain</text><text class="s" x="255" y="162" text-anchor="middle">folds cleanly</text></svg>', alt:"Two sheets with thin lines showing the direction of the paper fibers, running left to right. On the left, a dashed fold line crosses the fibers: labeled across the grain, may crack, score first. On the right, the fold line runs along the fibers: labeled with the grain, folds cleanly.", cap:"Fibers in paper mostly run one way. Folds along them are cleaner."},
      "**Grain.** During papermaking, most fibers line up in one direction: the **[[paper-grain|grain]]**. A fold along the grain is smooth. A fold across it can crack, especially on thick or coated paper, so printers press a crease line first. This is **[[paper-scoring|scoring]]**. For a folded brochure on paper over about 170 gsm, ask whether the printer will score it."
    ]},
    {h:"One poster, two paper sizes", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u11-l3-s3", start:"article-page", textLabel:"Your brief", t:"Your turn 3: one design, A4 and US Letter",
       prompt:"Switch this A4 article page to US Letter and see what changes. Fix anything that no longer looks right, and add a note on the page about what you changed. Then save.",
       text:"**One design, A4 and US Letter.**\n\nA neighborhood newsletter is printed in two cities: one uses A4, the other uses US Letter. The page opens as an A4 article.\n\n1. Tap **☆ Save** and name the version “A4” (type the name in the box for that version under **Saved versions**, or in the name field if one appears when you save).\n2. Under **Page and grid**, change **Format** to **US Letter**. The lab scales every block to the new shape.\n3. Look carefully. What became wider, shorter or smaller? With **Grid** on, do the blocks still line up with the margin line? Is the text still the size you want?\n4. Fix what you don’t like: sizes, positions, the picture. Make sure **Grid** is on.\n5. Add a small text block at the bottom: two sentences about what changed and what you fixed. Save again.",
       rubric:["My page is now US Letter","I checked the picture, the columns and the text size after the switch","I fixed at least one thing the switch changed","My note says what changed and what I fixed","I saved both versions"]},
      "What learners often find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"After the switch, every block became about 3% wider and 6% shorter. Text shrank a little, about 6%, because the lab keeps it inside the shorter page.\nThe picture is now a slightly different shape.\nThe blocks were no longer on the grid, because the margin line moved, and every block was now a few points inside it. Both columns still started at the same height.\nI set the body text back to its old size, gave the picture its old height, and moved the blocks back onto the margin line. The bottom margin is now a little smaller.", label:"Example note"},
      "The lesson for real jobs: a file made for A4 should be checked, and usually adjusted, before it is printed on Letter, and the other way round. “Fit to page” in a print dialog shrinks the whole design and changes every margin. Make a version for each size instead."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Comparing “80 lb” papers of different types","Ask for gsm"],["Thin paper for a two-sided flyer","Heavier or more opaque paper"],["Glossy paper for a form people must fill in","Uncoated paper takes pen and pencil"],["Folding thick card across the grain without scoring","Ask the printer to score it"],["Printing an A4 design on Letter with “fit to page”","Make a Letter version and check it"]]}
    ]},
    {h:"Key words", body:[
      {terms:["c-series-envelopes","us-paper-sizes","paper-grammage","basis-weight","paper-caliper"]}
    ]},
    {h:"More key words", body:[
      {terms:["coated-paper","uncoated-paper","paper-opacity","paper-grain","paper-scoring"]},
      "Read more: Graphic Design and Print Production Fundamentals, Section 6.5 “Paper Basics”, has the full table of basis sizes and conversion factors."
    ]}
   ],
   try:[
    {id:"d1u11-l3-x1", after:1, type:"number", q:"How many A5 sheets can be cut from one A3 sheet, with no waste?", answer:4, tol:0, unit:"sheets", why:"Each A size is half of the one before: one A3 sheet makes two A4 sheets, and four A5 sheets.", wrongs:[{v:2, tol:0, why:"That is the number of A4 sheets. Halve once more for A5."}, {v:8, tol:0, why:"That would be A6. A5 is two halvings from A3."}]},
    {id:"d1u11-l3-x2", after:2, type:"match", q:"Match each US paper size to its measurements.", pairs:[
      ["Letter","8.5 × 11 inches","It is the standard office size in the US and Canada."],
      ["Legal","8.5 × 14 inches","As wide as Letter, but 3 inches taller."],
      ["Tabloid","11 × 17 inches","It is two Letter sheets side by side, close to A3."]
    ]},
    {id:"d1u11-l3-x3", after:1, type:"mcq", q:"Which envelope holds an A4 letter folded once in half?", options:[
      {t:"C5", ok:true, why:"An A4 sheet folded once is A5, and C5 is the envelope for A5."},
      {t:"C4", why:"C4 holds A4 flat, without folding. It works, but it is bigger than needed."},
      {t:"C6", why:"C6 holds A6, or A4 folded twice."},
      {t:"A5", why:"A sizes are for sheets; envelopes use C sizes so the sheet fits inside."}
    ]},
    {id:"d1u11-l3-x4", after:5, type:"number", q:"Convert 100 lb **cover** to gsm. Use the factor 2.70.", answer:270, tol:2, unit:"gsm", why:"100 × 2.70 = 270 gsm: a stiff card.", wrongs:[{v:148, tol:2, why:"You used the factor for text paper (1.48). This paper is cover."}, {v:376, tol:2, why:"You used the factor for bond paper (3.76)."}]},
    {id:"d1u11-l3-x5", after:5, type:"mcq", q:"Why can “80 lb text” and “80 lb cover” be such different papers?", options:[
      {t:"Each type is weighed at a different basic sheet size", ok:true, why:"Text uses 25 × 38 inches, cover 20 × 26; the same pound number means different grammage."},
      {t:"Cover paper is always coated and text paper is never coated", why:"Both can be coated or uncoated. The difference is the basic size used for weighing."},
      {t:"One is weighed in pounds and the other in kilograms", why:"Both are pounds per 500 sheets."},
      {t:"Text paper has ink on it already", why:"“Text” is a paper grade, not printed paper."}
    ]},
    {id:"d1u11-l3-x6", after:8, type:"sort", q:"Coated or uncoated? Sort each job by the paper that usually suits it better.", buckets:["Coated","Uncoated"], items:[
      {t:"A photo-heavy travel brochure", b:0, why:"Coating keeps ink on the surface, so photos look sharp and bright."},
      {t:"A form people fill in with a pen", b:1, why:"Pens and pencils write well on uncoated paper and don’t smudge."},
      {t:"A glossy product catalog", b:0, why:"Gloss coating gives the shine and color snap that catalogs want."},
      {t:"A notepad with a printed header", b:1, why:"People write on notepads, so they must take ink easily."},
      {t:"A coupon to be stamped by a cashier", b:1, why:"Stamp ink dries faster on uncoated paper."}
    ]},
    {id:"d1u11-l3-x7", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 140"><rect class="d-panel" x="20" y="14" width="130" height="96" stroke-width="2"/><path class="d-soft" d="M84 24 V100 M64 24 V100 M44 24 V100 M104 24 V100 M124 24 V100" stroke-width="1.5"/><path class="d-ink" d="M14 62 H156" stroke-width="2.5" stroke-dasharray="6 3"/><text x="85" y="132" text-anchor="middle">A</text><rect class="d-panel" x="190" y="14" width="130" height="96" stroke-width="2"/><path class="d-soft" d="M254 24 V100 M234 24 V100 M214 24 V100 M274 24 V100 M294 24 V100" stroke-width="1.5"/><path class="d-ink" d="M255 8 V116" stroke-width="2.5" stroke-dasharray="6 3"/><text x="255" y="132" text-anchor="middle">B</text></svg>', alt:"Two sheets with thin vertical lines showing fibers running up and down. In A, a dashed fold line runs across the sheet from left to right. In B, the dashed fold line runs up and down.", q:"The thin lines show the grain of a thick card. Which fold will be cleaner without scoring?", options:[
      {t:"A", why:"A’s fold crosses the fibers, so thick card may crack along it."},
      {t:"B", ok:true, why:"B’s fold runs along the grain, so the fibers bend instead of breaking."}
    ]},
    {id:"d1u11-l3-x8", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="100" y="10" width="140" height="130" stroke-width="2"/><rect class="d-inkf" x="114" y="24" width="96" height="14"/><rect class="d-softf" x="114" y="48" width="110" height="6"/><rect class="d-softf" x="114" y="60" width="90" height="6"/><rect class="d-soft" x="132" y="82" width="94" height="10" stroke-width="1" stroke-dasharray="2 2"/><rect class="d-soft" x="148" y="100" width="78" height="10" stroke-width="1" stroke-dasharray="2 2"/><rect class="d-soft" x="140" y="118" width="86" height="10" stroke-width="1" stroke-dasharray="2 2"/></svg>', alt:"A flyer with a dark headline and two lines of text. Below them, faint dotted shapes of text from the back side show through the paper.", cap:"Faint shapes from the back side show through.", q:"Kofi’s two-sided flyer is printed on 80 gsm paper. The back shows through as a gray shadow. What is the best change for the next print run?", options:[
      {t:"Use heavier or more opaque paper, such as 130–170 gsm", ok:true, why:"Heavier, more opaque paper hides the back side."},
      {t:"Print the back side in a lighter color so the shadow will be harder to see", why:"The back is still there; lighter ink only hides the problem partly and makes the back harder to read."},
      {t:"Choose glossy paper of the same weight", why:"Coating helps a little, but weight and opacity matter more."},
      {t:"Make the text bigger", why:"Bigger text shows through even more."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Paper samples", how:["Ask a copy shop or stationery store which papers they stock for flyers. Many will show you samples.","Write down three weights in gsm and whether each is coated."]},
     {t:"Your printer’s paper", how:["Check the paper in your home, work or library printer: size and weight.","Note the heaviest paper that printer can take; it is in the printer’s manual or settings."]},
     {t:"Reflect", how:["Which paper would suit your starting poster from lesson 1?","Which size will you use, and does anyone receiving it use the other system?"]}
   ], proof:"Notes on the size, weight and finish of four papers you own, five worked answers, and a saved Letter version of the article page."},
   read:[{book:"gdppf", where:"Chapter 6 “Imaging”, Section 6.5 “Paper Basics”", note:"Optional. Basis weight, grammage, grain, caliper, brightness and coated papers."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, 6.5 Paper Basics", url:"https://opentextbc.ca/graphicdesign/chapter/6-5-paper-basics/"}, {t:"Wikipedia: Paper size (ISO 216 and North American sizes)", url:"https://en.wikipedia.org/wiki/Paper_size"}]
  },
  /* ===================== LESSON 4 · CMYK, spot colors and rich black ===================== */
  {id:"d1u11-l4", title:"CMYK, spot colors and rich black", minutes:70,
   hook:{q:"A poster has a large black background. It is printed with only black ink, at 100%. What does the background usually look like on paper?", options:["A slightly washed-out, very dark gray","A deep black, darker than any screen","Shiny black, like paint"], answer:0,
     reveal:"**A very dark gray.** One layer of black ink lets a little paper show through, so big areas look flat and grayish. Printers make deeper blacks by adding other inks under the black: a rich black. But that trick causes problems in small text. This lesson is about how printers build colors and blacks, and how to ask for the right one."},
   goals:[
    "Explain how CMYK prints tints and colors with halftone dots",
    "Decide when a spot color, such as a Pantone ink, makes sense",
    "Choose plain 100% black or rich black for each part of a design",
    "Add up total ink and stay under a printer’s limit"
   ],
   learn:[
    {h:"Ink, not light", body:[
      {lead:"Unit 4 explained the two ways of making color: light on screens and ink on paper."},
      "Screens mix red, green and blue light. Printers lay down inks that absorb light: [[subtractive-color|subtractive color]]. Most color printing uses four process inks, [[cmyk|CMYK]]: cyan, magenta, yellow and black (K). Some screen colors are outside the [[color-gamut|gamut]] of these inks, so they print duller. You met all of this in {{color-models-rgb-cmyk}}.",
      "This lesson goes one step further, into the print shop. How does a press print a light blue with only full-strength blue ink? When is one special ink better than four? And why is black the hardest color to get right?"
    ]},
    {h:"Dots make tints", body:[
      "A press can’t print “half” an ink. Each spot of paper gets ink or it doesn’t. To print a lighter color, the press prints the ink as tiny dots with paper between them. Your eye blends dots and paper into a lighter tint. This pattern is a **[[halftone-screen|halftone screen]]**.",
      {fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="10" y="10" width="70" height="70" stroke-width="1"/><circle class="d-inkf" cx="24" cy="24" r="3"/><circle class="d-inkf" cx="45" cy="24" r="3"/><circle class="d-inkf" cx="66" cy="24" r="3"/><circle class="d-inkf" cx="24" cy="45" r="3"/><circle class="d-inkf" cx="45" cy="45" r="3"/><circle class="d-inkf" cx="66" cy="45" r="3"/><circle class="d-inkf" cx="24" cy="66" r="3"/><circle class="d-inkf" cx="45" cy="66" r="3"/><circle class="d-inkf" cx="66" cy="66" r="3"/><text x="45" y="102" text-anchor="middle">10%</text><rect class="d-panel" x="96" y="10" width="70" height="70" stroke-width="1"/><circle class="d-inkf" cx="110" cy="24" r="7"/><circle class="d-inkf" cx="131" cy="24" r="7"/><circle class="d-inkf" cx="152" cy="24" r="7"/><circle class="d-inkf" cx="110" cy="45" r="7"/><circle class="d-inkf" cx="131" cy="45" r="7"/><circle class="d-inkf" cx="152" cy="45" r="7"/><circle class="d-inkf" cx="110" cy="66" r="7"/><circle class="d-inkf" cx="131" cy="66" r="7"/><circle class="d-inkf" cx="152" cy="66" r="7"/><text x="131" y="102" text-anchor="middle">40%</text><rect class="d-panel" x="182" y="10" width="70" height="70" stroke-width="1"/><circle class="d-inkf" cx="196" cy="24" r="10"/><circle class="d-inkf" cx="217" cy="24" r="10"/><circle class="d-inkf" cx="238" cy="24" r="10"/><circle class="d-inkf" cx="196" cy="45" r="10"/><circle class="d-inkf" cx="217" cy="45" r="10"/><circle class="d-inkf" cx="238" cy="45" r="10"/><circle class="d-inkf" cx="196" cy="66" r="10"/><circle class="d-inkf" cx="217" cy="66" r="10"/><circle class="d-inkf" cx="238" cy="66" r="10"/><text x="217" y="102" text-anchor="middle">70%</text><rect class="d-inkf" x="268" y="10" width="70" height="70"/><text x="303" y="102" text-anchor="middle">100%</text><text class="s" x="170" y="124" text-anchor="middle">Bigger dots, less paper showing, a darker tint</text></svg>', alt:"Four squares, magnified. At 10% there are tiny ink dots on white paper. At 40% the dots are bigger. At 70% the dots almost touch. At 100% the square is solid ink.", cap:"A halftone, magnified. The percentage is how much of the paper the ink covers."},
      "That is why CMYK colors are written as percentages. “C 40” means cyan dots that cover about 40% of the paper. The four inks are printed with their dot patterns turned at different angles, so they make tiny rosettes instead of clashing patterns. From reading distance, you see one smooth color.",
      "Digital presses use similar patterns, or very fine scattered dots. Either way, everything except a solid 100% of one ink is made of dots."
    ]},
    {h:"Look closer", body:[
      {h:"Your turn 1"},
      "You need a printed color magazine, a cereal box or a flyer, and your phone’s camera (or a magnifying glass).",
      {ol:["Zoom the camera as far as it goes on a color photo in the print. Take a photo. Can you see colored dots?","Find a small black text. Zoom in again. Is it made of dots, or solid?","On a package, look for a large area of one bright color, such as a logo. Zoom in. Dots, or solid?","Write one sentence for each."]},
      "What learners often find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.** Color photos break into small dots of cyan, magenta, yellow and black, often in rosette patterns. Small black text is usually solid: one ink, no dots. On many packages, the main brand color is also solid, with sharp, smooth edges. That is usually a **spot color**, printed with its own special ink. The next part explains it.",
      "If your phone can’t zoom far enough, try a cheap magnifying glass, or look at a newspaper, where the dots are larger."
    ]},
    {h:"Spot colors and Pantone", body:[
      "A [[spot-color|spot color]] is an ink mixed to one exact color before printing, like paint mixed in a store. It prints as a solid layer, not as CMYK dots. It is used when:",
      {list:[
        "**a color must match exactly every time**, such as a brand color on signs, packages and cards;",
        "**the color is outside CMYK’s gamut**, such as a very bright orange, a fluorescent or a metallic ink;",
        "**a job uses only one or two inks**, such as black plus one color, which can cost less than four on an offset press."
      ]},
      "The best-known spot color system is the **[[pantone-system|Pantone Matching System]]**. Pantone is a trademark of the company Pantone. Its printed guides show numbered colors, with the recipe for mixing each ink. Guides show colors on coated and on uncoated paper, often marked C and U, because the same ink looks different on the two papers.",
      {warn:"Choose spot colors from a printed guide, not from a screen. A screen can’t show the real ink, and guides fade with age."},
      "Digital presses in copy shops usually print with CMYK toner only. They imitate a spot color with CMYK, so the match is close but not exact. If an exact color matters, ask the printer how they will print it."
    ]},
    {h:"Black: plain or rich", body:[
      "Black ink is the most used ink, and it causes the most questions. There are two common kinds of black in a print file.",
      {table:[["","Plain black","Rich black"],["Inks","Black only: C0 M0 Y0 K100","Black plus some C, M and Y"],["Looks","Dark gray in large areas","Deeper black in large areas"],["Use for","Text, thin lines, barcodes","Large backgrounds, big headlines"]]},
      "**[[flat-black|Plain black]]** (100K) is one ink, so it is always sharp. Use it for body text, small type, thin lines and barcodes. **[[rich-black|Rich black]]** adds other inks under the black. One printer’s recommended recipe is **C60 M40 Y40 K100**. Recipes differ between printers and papers, so ask yours.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-inkf" x="20" y="14" width="140" height="80"/><text class="s" x="90" y="112" text-anchor="middle">Large area: rich black</text><text class="s" x="90" y="126" text-anchor="middle">looks deep</text><rect class="d-panel" x="190" y="14" width="130" height="80" stroke-width="1"/><text x="206" y="48" font-weight="bold">Tiny text</text><text x="208" y="51" class="s">Tiny text</text><text x="206" y="80" font-weight="bold">Tiny text</text><text class="s" x="255" y="112" text-anchor="middle">Small text in rich black:</text><text class="s" x="255" y="126" text-anchor="middle">inks slip, edges blur</text><text class="s" x="170" y="160" text-anchor="middle">Small text: plain black. Big areas: rich black.</text></svg>', alt:"On the left, a large black rectangle labeled large area, rich black, looks deep. On the right, two lines of small text; the first is doubled with a slightly shifted gray copy, showing blurred edges. Labeled small text in rich black: inks slip, edges blur.", cap:"Rich black is for large areas. In small text, the four inks may not line up exactly."},
      "Why not use rich black everywhere? The four inks are printed one after another, and they never line up perfectly. A shift of a fraction of a millimeter is called **[[misregistration|misregistration]]**. In a big area you won’t notice. In small text it shows as blurry or colored edges.",
      {warn:"When an app converts a screen file to CMYK, pure screen black (#000000) often becomes a mix of all four inks. That is fine for photos, but not for small text. If you send a screen-color file, ask the printer how they handle black text."}
    ]},
    {h:"Total ink: how much is too much", body:[
      "Add up the four percentages of a color and you get its **[[total-ink-limit|total ink]]**. C60 M40 Y40 K100 adds up to 240%. The maximum would be 400%, but no press can print that well: the ink takes too long to dry, smudges onto the next sheet and can make paper curl.",
      "So each printer sets a **total ink limit** for each paper and press. The numbers below are typical, not rules:",
      {table:[["Printing","Typical total ink limit"],["Newspaper","About 220–260%"],["Uncoated paper","About 260–300%"],["Coated paper","About 300–330%"]]},
      {ex:"Your rich black: C70 M60 Y60 K100 = 70 + 60 + 60 + 100 = 290%.\nPrinter’s limit for this uncoated paper: 260%.\nToo much ink. Ask for their recommended black, or use less C, M and Y, such as C50 M40 Y40 K100 = 230%.", label:"Worked example"},
      "You don’t have to calculate this for photos. When a file is converted to CMYK with the printer’s [[color-profile|color profile]], the profile keeps colors under its limit. You only check colors you type in by hand, such as a rich black or a dark background.",
      {key:"Plain black for small things, rich black for big areas, and total ink under the printer’s limit."}
    ]},
    {h:"Black and ink decisions", body:[
      {h:"Your turn 2"},
      "A printer says: “Our limit for this uncoated paper is 280%. Our rich black is C50 M40 Y40 K100.” Answer on paper.",
      {ol:["Add up the printer’s rich black. Is it under the limit?","A designer types a dark brown: C40 M70 Y80 K60. Is it under the limit?","Which black for each part: (a) a full-page black background, (b) 9-point body text, (c) a 1-point line in a map, (d) a 90-point headline on white?","The designer also wants a bright fluorescent pink. Can CMYK print it?"]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. 50 + 40 + 40 + 100 = 230%. This is under 280%.\n2. 40 + 70 + 80 + 60 = 250%. This is under 280%.\n3. (a) Rich black. (b) Plain black (100K). (c) Plain black. (d) Either; plain black is safe, rich black looks deeper. Ask the printer.\n4. No. Fluorescent colors are outside CMYK’s gamut. It needs a spot fluorescent ink, which costs more.", label:"Answers to Your turn 2"},
      "For (d), many printers accept rich black in very large type, where a tiny shift of inks doesn’t show. Below about 20 points, most designers keep text in plain black."
    ]},
    {h:"A two-ink poster", body:[
      "Before four-color printing was cheap, many posters used just two inks: black and one color. Designers got a whole range of shades from those two inks by printing tints. It is still a good, affordable choice on an offset press, and it gives a strong, unified look.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u11-l4-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a two-ink poster",
       prompt:"Design an A4 poster that could be printed with only two inks: black and one spot color. Make lighter tints of the color as solid colors with their own codes. Then save.",
       text:"**A two-ink poster.**\n\nA neighborhood swimming pool reopens after repairs. The poster will be printed with **two inks only: black and one blue spot ink.**\n\n**Text:** “The pool is open again”, “From Monday, June 1”, “Lane swimming 7–9 a.m. · Families 10 a.m.–6 p.m.”, “Westbrook Pool, River Road”.\n\n**Rules for two inks:**\n1. Use one blue, **#1C64A8**, typed in the hex box under **Custom color**, and black (#111111). White is the paper.\n2. For a lighter blue, use a **tint**: the same blue mixed with white. Type it as its own code: the **50% tint is #8EB2D4** and the **25% tint is #C6D8E9**. Keep **Opacity** at 100%, so each color on the page is exactly the color you typed.\n3. Add one symbol, such as **Water drop** or **Sun**, in blue or black.\n\nMake sure **Grid** is on. Select each text and symbol and check its contrast under **Color**: text needs a **✓**, and symbols need at least 3 : 1. Black passes on white and on both tints. The full blue passes on white. On the 25% tint it passes only for symbols and large text (4.19 : 1), and on the 50% tint it fails.\n\nThe lab shows screen colors. For a real job, the printer would match your blue to a numbered ink from a printed guide.",
       rubric:["My poster uses only one blue, black and white","I used at least one tint of the blue, typed as its own code","The first thing I notice is that the pool is open again","Every text passes the contrast check","I saved my poster in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 240"><rect class="d-panel" x="80" y="8" width="180" height="224" stroke-width="2"/><rect class="d-lup" x="80" y="8" width="180" height="96" stroke-width="0"/><path class="d-lup" d="M81 98 H259" stroke-width="12"/><circle class="d-lup" cx="232" cy="34" r="14" stroke-width="3"/><rect class="d-inkf" x="94" y="58" width="150" height="20"/><rect class="d-inkf" x="94" y="122" width="100" height="12"/><rect class="d-softf" x="94" y="152" width="140" height="6"/><rect class="d-softf" x="94" y="164" width="120" height="6"/><rect class="d-softf" x="94" y="190" width="90" height="6"/></svg>', alt:"A model A4 poster. The top third is a light blue tint with a band of darker blue along its lower edge, a blue sun symbol at the top right and a heavy black headline. Below, on white, a medium black date line and smaller black lines of times and the address.", cap:"A model: a pale tint of the blue for the water, the full blue for the band and the sun, black for all text."},
      {ex:"Blue: #1C64A8. Black: #111111. Background: white (the paper).\nOpacity: 100% everywhere.\nTop third: a Box in #C6D8E9, the 25% tint, for the water. A thin Box of the full blue along its lower edge. Sun symbol, full blue, Size 64, top right (✓ 4.19 : 1 on the tint; symbols need 3 : 1).\nHeadline “The pool is open again”: Inter 800, 40 pt, black, on the tint (✓ 12.95 : 1).\nDate: Inter 700, 22 pt, black, on white (✓ 18.88 : 1). Times and address: Inter 400, 13 pt, black, on white (✓ 18.88 : 1).", label:"Model answer to Your turn 3"},
      "All the text is black, the safest ink for reading, and the blue carries the mood. A printer would print the pale water as a halftone of the same blue ink: dots of blue with paper between them. Typing the tint as its own code shows on screen roughly the color those dots give the eye. The full blue on the 50% tint would reach only 2.75 : 1, too weak even for a symbol."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Small text in rich black or four-color black","Plain black (100K) for small text and thin lines"],["Large black areas in plain 100K only","Rich black, with the printer’s recipe"],["A homemade black of C100 M100 Y100 K100","Stay under the printer’s total ink limit"],["Choosing a Pantone color from a screen","Choose it from a printed guide, on the right paper"],["Expecting a copy shop to print an exact spot color","Ask how they will print it, and ask for a proof"]]}
    ]},
    {h:"Key words", body:[
      {terms:["halftone-screen","pantone-system","flat-black","rich-black","misregistration","total-ink-limit"]},
      "Related terms from Unit 4: [[cmyk|CMYK]], [[spot-color|spot color]], [[color-gamut|gamut]], [[color-profile|color profile]]. Read more: Graphic Design and Print Production Fundamentals, Section 5.3 “Colour”."
    ]}
   ],
   try:[
    {id:"d1u11-l4-x1", after:1, type:"mcq", q:"How does a press print a light blue (a 20% tint) using only full-strength cyan ink?", options:[
      {t:"It prints small cyan dots with paper between them", ok:true, why:"The eye blends the dots and the paper into a lighter color."},
      {t:"It thins the ink with water before printing", why:"The ink isn’t thinned; the dots cover less of the paper."},
      {t:"It prints the cyan at one fifth of the normal speed", why:"Speed doesn’t change the tint."},
      {t:"It prints white ink on top of the cyan", why:"Standard presses don’t print white ink; the paper is the white."}
    ]},
    {id:"d1u11-l4-x2", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 140"><rect class="d-panel" x="30" y="10" width="110" height="100" stroke-width="1"/><circle class="d-lup" cx="48" cy="28" r="7" stroke-width="0"/><circle class="d-rose" cx="66" cy="32" r="7" stroke-width="0"/><circle class="d-gold" cx="84" cy="28" r="7" stroke-width="0"/><circle class="d-inkf" cx="102" cy="32" r="5"/><circle class="d-lup" cx="120" cy="28" r="7" stroke-width="0"/><circle class="d-rose" cx="48" cy="52" r="7" stroke-width="0"/><circle class="d-gold" cx="66" cy="56" r="7" stroke-width="0"/><circle class="d-lup" cx="84" cy="52" r="7" stroke-width="0"/><circle class="d-rose" cx="102" cy="56" r="7" stroke-width="0"/><circle class="d-gold" cx="120" cy="52" r="7" stroke-width="0"/><circle class="d-gold" cx="48" cy="78" r="7" stroke-width="0"/><circle class="d-lup" cx="66" cy="82" r="7" stroke-width="0"/><circle class="d-inkf" cx="84" cy="78" r="5"/><circle class="d-gold" cx="102" cy="82" r="7" stroke-width="0"/><circle class="d-lup" cx="120" cy="78" r="7" stroke-width="0"/><text x="85" y="130" text-anchor="middle">A</text><rect class="d-rose" x="200" y="10" width="110" height="100" stroke-width="0"/><text x="255" y="130" text-anchor="middle">B</text></svg>', alt:"Two magnified areas of print. A is made of small dots of several colors on white paper. B is one smooth, solid color with no dots.", q:"Under a magnifier, which area was most likely printed with a spot color?", options:[
      {t:"A", why:"Dots of several inks are the pattern of CMYK process color."},
      {t:"B", ok:true, why:"A spot ink is mixed in advance and printed as a solid layer, so it shows no dots."}
    ]},
    {id:"d1u11-l4-x3", after:4, type:"mcq", q:"In which job does a spot color make the most sense?", options:[
      {t:"A bank’s signs, cards and letters, all in one exact red", ok:true, why:"A premixed ink matches exactly every time, on every job."},
      {t:"A full-color photo book of a family vacation", why:"Photos need CMYK’s full range of colors."},
      {t:"20 flyers for a meeting, printed by a copy shop by tomorrow morning", why:"Copy shops usually print CMYK only, and a short run can’t justify a special ink."},
      {t:"A screen-only social media post", why:"Spot inks are for printing; screens use RGB."}
    ]},
    {id:"d1u11-l4-x4", after:4, type:"mcq", q:"Ama chooses a Pantone green for a logo by looking at it on her laptop. What is the risk?", options:[
      {t:"The screen can’t show the real ink, so the print may look different", ok:true, why:"Screens and inks make color differently. Choose from a printed guide, on the right paper."},
      {t:"Pantone colors can only be used on screens, never in print", why:"Pantone inks are made for printing."},
      {t:"Laptops show every Pantone color more accurately than a printed guide", why:"A screen can only show an approximation of an ink."},
      {t:"There is no risk if the laptop is new", why:"Even a new screen makes color with light, not ink."}
    ]},
    {id:"d1u11-l4-x5", after:5, type:"sort", q:"Sort each part of a design: plain black (100K only) or rich black?", buckets:["Plain black (100K)","Rich black"], items:[
      {t:"9-point body text", b:0, why:"Small text must be one ink, so misregistration can’t blur it."},
      {t:"A barcode", b:0, why:"Barcodes need sharp edges to scan."},
      {t:"Thin lines in a map", b:0, why:"Thin lines in four inks may show colored edges."},
      {t:"A full-page black background", b:1, why:"Large areas in 100K look gray; rich black looks deep."},
      {t:"A large black band behind a photo", b:1, why:"It is a big area, where a small shift of inks doesn’t show."}
    ]},
    {id:"d1u11-l4-x6", after:6, type:"number", q:"What is the total ink of C60 M40 Y40 K100?", answer:240, tol:0, unit:"%", why:"60 + 40 + 40 + 100 = 240%.", wrongs:[{v:140, tol:0, why:"You left out the black: add all four inks."}, {v:100, tol:0, why:"Add all four percentages, not only the black."}]},
    {id:"d1u11-l4-x7", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 90"><rect class="d-panel" x="20" y="10" width="300" height="70" stroke-width="1"/><text x="42" y="52" class="s">Open 9–5 daily</text><text x="40" y="50" font-weight="bold">Open 9–5 daily</text><text x="170" y="52" class="s">Tel. 555 0137</text><text x="168" y="50" font-weight="bold">Tel. 555 0137</text></svg>', alt:"Two short lines of small text, each with a slightly shifted lighter copy behind it, so the edges look doubled and blurry.", q:"A printed flyer’s small text has blurry, colored edges, like this. What is the most likely cause?", options:[
      {t:"Rich black text whose four inks didn’t line up", ok:true, why:"That is misregistration. Small text should be plain black, one ink."},
      {t:"The paper was too heavy", why:"Paper weight doesn’t create colored edges."},
      {t:"The typeface was a serif", why:"Any typeface blurs if its inks don’t line up."},
      {t:"The file was saved as a PDF instead of a picture file", why:"PDF is the normal format for print; the color of the text is the problem."}
    ]},
    {id:"d1u11-l4-x8", after:6, type:"mcq", q:"A printer’s total ink limit is 300%. Which color is over the limit?", options:[
      {t:"C80 M70 Y70 K100", ok:true, why:"80 + 70 + 70 + 100 = 320%, which is 20% over the limit."},
      {t:"C60 M40 Y40 K100", why:"That adds up to 240%."},
      {t:"C0 M0 Y0 K100", why:"That is plain black: 100%."},
      {t:"C50 M90 Y90 K20", why:"That adds up to 250%."}
    ]},
    {id:"d1u11-l4-x9", after:4, type:"mcq", q:"A copy shop prints a flyer with a Pantone orange on its CMYK digital press. What usually happens?", options:[
      {t:"It imitates the orange with CMYK: close, but maybe not exact", ok:true, why:"Most digital presses have only CMYK toner, so a spot color is simulated."},
      {t:"The press mixes the exact Pantone ink automatically before printing", why:"Most copy-shop presses can’t load special inks."},
      {t:"The orange prints in black", why:"The press uses its closest CMYK mix."},
      {t:"The press refuses to print the file", why:"Most presses convert spot colors without asking."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find a spot color", how:["Look at three packages in your kitchen with your phone’s zoom.","Which color on each is printed solid, without dots?"]},
     {t:"Ask about black", how:["If you plan a print job, ask the printer: “What rich black do you recommend, and what is your total ink limit for this paper?”","Write down the answer in your design notes."]},
     {t:"Reflect", how:["Where did black text on a print surprise you before?","Would your starting poster from lesson 1 work with only two inks?"]}
   ], proof:"Notes on three magnified prints, four worked ink answers, and a saved two-ink poster."},
   read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.3 “Colour”", note:"Optional. How print files handle color, including spot colors."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, 5.3 Colour", url:"https://opentextbc.ca/graphicdesign/chapter/5-3-colour/"}, {t:"University of Melbourne print room: Managing colours (rich black and ink coverage)", url:"https://ms-kb.msd.unimelb.edu.au/print-room/file-preperation/managing-colours"}, {t:"Pantone: Formula Guide, coated and uncoated", url:"https://www.pantone.com/eu/en/products/graphics/formula-guide-coated-uncoated"}]
  },
  /* ===================== LESSON 5 · Bleed, trim and safe area ===================== */
  {id:"d1u11-l5", title:"Bleed, trim and safe area", minutes:60,
   hook:{q:"A flyer has a dark blue background that should reach every edge. After cutting, some copies show a thin white line along one side. Why?", options:["The cut moved slightly, and the blue stopped exactly at the edge","The printer ran out of blue ink at the edge","The paper shrank after printing"], answer:0,
     reveal:"**The cut moved slightly.** Flyers are printed on bigger sheets and cut to size, and no cut is perfectly exact. If the blue stops exactly at the planned edge, a small shift shows paper. The fix is bleed: print the blue a few millimeters past the edge, so the cut always falls inside the color. This lesson explains bleed, trim and the safe area."},
   goals:[
    "Explain trim, bleed and the safe area, and why each exists",
    "Work out a document size with bleed, in millimeters or inches",
    "Decide which parts of a design need bleed",
    "Set up a design in the Design Lab with its bleed and safe area"
   ],
   learn:[
    {h:"Paper is cut after printing", body:[
      {lead:"Most printed pieces are printed on larger sheets, then cut to their finished size."},
      "The finished size is the **[[trim-size|trim size]]**, and the line where the paper will be cut is the **[[trim-line|trim line]]**. A copy shop may print two A5 flyers on one A4 sheet, or four on A3, then cut a whole stack at once with a guillotine.",
      "Cutting a stack is accurate, but not perfect. The blade and the paper can move a little, often around a millimeter. So the cut does not fall exactly on the line in every copy. Good print files are designed to look right even when the cut moves. Two areas make that possible: the **bleed** outside the trim, and the **safe area** inside it."
    ]},
    {h:"Bleed: print past the edge", body:[
      "**[[print-bleed|Bleed]]** is the part of a design that is printed past the trim line and then cut off. Backgrounds, photos and color bands that should touch the edge are extended into it. When the cut moves, it still falls inside the color.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-rose" x="70" y="10" width="200" height="230" stroke-width="1.5"/><rect class="d-lup" x="84" y="24" width="172" height="202" stroke-width="0"/><rect class="d-ink" x="84" y="24" width="172" height="202" stroke-width="2" stroke-dasharray="7 4"/><rect class="d-sage" x="100" y="40" width="140" height="170" stroke-width="2" stroke-dasharray="4 3"/><text x="170" y="112" text-anchor="middle">Safe area</text><text class="s" x="170" y="128" text-anchor="middle">all words in here</text><text class="s" x="64" y="20" text-anchor="end">Bleed</text><text class="s" x="64" y="34" text-anchor="end">3 mm</text><text class="s" x="64" y="70" text-anchor="end">Trim</text><text class="s" x="64" y="84" text-anchor="end">(the cut)</text><path class="d-ink" d="M66 66 H82" stroke-width="1.5"/><text class="s" x="276" y="160">Safe</text><text class="s" x="276" y="174">margin</text><path class="d-ink" d="M274 156 H244" stroke-width="1.5"/></svg>', alt:"A page drawn three times, one inside another. The outer band, labeled bleed, 3 millimeters, is where the background color runs past the edge. A dashed line inside it is the trim, the cut. Inside that, a green dashed box is the safe area, where all words go.", cap:"From outside in: bleed, trim line, safe area."},
      "How much bleed? The most common amounts are **3 mm** in countries that use A sizes and **0.125 inch (1/8 inch, about 3.2 mm)** in the US. Some printers ask for more, such as 5 mm for large posters. Always check the printer’s instructions.",
      "With bleed, the document is bigger than the trim size by the bleed on every side:",
      {ex:"A4 flyer with 3 mm bleed:\nwidth 210 + 3 + 3 = 216 mm · height 297 + 3 + 3 = 303 mm\nUS Letter flyer with 0.125 in bleed:\nwidth 8.5 + 0.25 = 8.75 in · height 11 + 0.25 = 11.25 in", label:"Worked example"},
      "In a layout app, you usually set the trim size as the page size and type the bleed in a separate box. The app then draws the bleed outside the page, and the PDF includes it."
    ]},
    {h:"The safe area and crop marks", body:[
      "The cut can move inward as well as outward. So anything that must not be cut off, such as words, logos, phone numbers and faces, stays a few millimeters inside the trim line. That zone is the **[[print-safe-area|safe area]]**. Printers often ask for 3 to 5 mm (about 1/8 to 3/16 inch). Business cards and small pieces need it most.",
      "The safe area is a minimum, not a design margin. A poster with words 4 mm from the edge is safe to cut, but it looks cramped. Unit 7’s margins still apply. Use the safe area as the line nothing important may cross, and the margins as the place your layout starts.",
      "**[[crop-marks|Crop marks]]** are short lines printed outside the bleed, at each corner, to show the cutter where the trim lines are. You don’t draw them on your page. A layout app adds them when it exports a print PDF, if the printer wants them.",
      {warn:"Thin borders close to the trim are risky. If the cut moves 1 mm, the border looks thicker on one side than the other. Leave borders out, or make them wide and well inside the safe area."}
    ]},
    {h:"Sizes with bleed", body:[
      {h:"Your turn 1"},
      "Work out the full document size, with bleed, for each job. Write your answers on paper.",
      {ol:["An A5 flyer (148 × 210 mm) with 3 mm bleed.","An A6 postcard (105 × 148 mm) with 3 mm bleed.","A US business card (3.5 × 2 inches) with 0.125 inch bleed.","A poster on Tabloid paper (11 × 17 inches) with 0.125 inch bleed."]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. 154 × 216 mm.\n2. 111 × 154 mm.\n3. 3.75 × 2.25 inches.\n4. 11.25 × 17.25 inches.", label:"Answers to Your turn 1"},
      "The most common slip is adding the bleed once instead of twice. The bleed goes on **both** sides, so the width and the height each grow by two bleeds."
    ]},
    {h:"What needs bleed, and what doesn’t", body:[
      "Only things that touch the edge of the finished piece need bleed. A design with a white border all around needs no bleed at all, because a small shift in the cut doesn’t show on white paper.",
      {table:[["Part of the design","Needs bleed?"],["Background color or pattern that fills the page","Yes"],["Photo that runs off the edge","Yes"],["Color band along the top or bottom","Yes"],["Text, logos, phone numbers","No: keep them inside the safe area"],["Photo with white paper around it","No"]]},
      "Home and office printers can’t usually print to the edge of the paper. They leave a white margin of a few millimeters on every side. For a job printed on an office printer, design with a white border instead of bleed. For an edge-to-edge look, use a print shop and add bleed."
    ]},
    {h:"Spot the problems", body:[
      {h:"Your turn 2"},
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-rose" x="70" y="10" width="200" height="230" stroke-width="1.5"/><rect class="d-panel" x="84" y="24" width="172" height="202" stroke-width="0"/><rect class="d-lup" x="84" y="24" width="172" height="90" stroke-width="0"/><rect class="d-gold" x="70" y="160" width="200" height="40" stroke-width="0"/><rect class="d-ink" x="84" y="24" width="172" height="202" stroke-width="2" stroke-dasharray="7 4"/><rect class="d-sage" x="100" y="40" width="140" height="170" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-inkf" x="108" y="56" width="120" height="16"/><rect class="d-inkf" x="108" y="128" width="90" height="10"/><rect class="d-softf" x="108" y="174" width="110" height="8"/><rect class="d-inkf" x="88" y="214" width="100" height="8"/><text x="22" y="72">1</text><path class="d-ink" d="M32 68 H80" stroke-width="1.5"/><text x="22" y="182">2</text><path class="d-ink" d="M32 178 H66" stroke-width="1.5"/><text x="22" y="222">3</text><path class="d-ink" d="M32 218 H84" stroke-width="1.5"/></svg>', alt:"A flyer drawn with its bleed, a dashed trim line and a green safe area. A blue photo at the top fills the page only up to the trim line, not into the bleed (arrow 1). A yellow band near the bottom runs into the bleed on both sides (arrow 2). A dark line of text is at the bottom, outside the safe area, almost touching the trim line (arrow 3).", cap:"A flyer set up for print, with three marked parts."},
      "Look at the flyer above. For each numbered part, decide: is it set up correctly for print? If not, what would you change? Write one sentence for each.",
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Problem: the blue photo stops at the trim line. If the cut moves outward, a white line will show. Extend the photo 3 mm into the bleed.\n2. Correct: the yellow band runs into the bleed on both sides.\n3. Problem: the text is outside the safe area, almost at the trim. It may be cut or look cramped. Move it up, inside the green line.", label:"Answers to Your turn 2"},
      "Most real problems are like 1 and 3: color that stops exactly at the edge, and words too close to it."
    ]},
    {h:"Set up a flyer with bleed", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u11-l5-s3", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: a flyer with bleed and a safe area",
       prompt:"Redesign this A5 flyer with a color background that reaches every edge. Turn on Bleed and trim and Safe area, and keep all words inside the safe area. Then save.",
       text:"**A flyer with bleed and a safe area.**\n\nThe flyer opens as a plain A5 event flyer. It will be printed at a copy shop and cut to size.\n\n1. In the row of view buttons above the page, turn on **Bleed and trim** and **Safe area** (a button that already looks pressed is on; tapping it again turns it off). The red striped band outside the page is the bleed. The dashed line is the trim. The green dashed line is the safe area. The lab draws the bleed about 3 mm (1/8 inch) wide and the safe line about 5 mm inside the trim.\n2. Give the flyer a color that reaches every edge: change the page **Background**, or add a **＋ Shape** that covers part of the page right up to its edges. In the lab, the Background fills the bleed for you. A shape must touch the very edge of the page; in a real layout app you would drag it 3 mm past the edge.\n3. Move every text block inside the green line. Make sure **Grid** is on.\n4. Check that every text has a **✓** contrast badge. Save.",
       rubric:["A color reaches every edge where I want it, with no white gaps","Every word is inside the green safe line","There is no thin border close to the trim","Every text passes the contrast check","I saved my flyer in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: #1F3A5F (deep blue), filling the page and the bleed.\nA band of #F2B84B (warm yellow) across the bottom, from the left edge to the right edge, 70 pt high.\nHeadline: Inter 800, 34 pt, white (✓ 11.48 : 1). Date and place: Inter 600, 16 pt, white. Details: Inter 400, 11 pt, white.\nOn the yellow band: the call to action in #1F3A5F (✓ 6.42 : 1).\nAll words at least 24 pt from the trim, inside the green line.", label:"Model answer to Your turn 3"},
      "Look at the model with **Bleed and trim** on and off. With it on, you see what the printer prints. With it off, you see what the reader gets after cutting.",
      {tip:"The lab exports the PNG at twice the trim size, without the bleed. A real print file needs the bleed included, so lesson 7 shows how to make a PDF with bleed."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Background stops exactly at the trim line","Extend it 3 mm (1/8 in) into the bleed"],["Adding the bleed to one side only","Add it to every side: the width and height grow by two bleeds"],["Text a few millimeters from the edge","Keep it inside the safe area, and inside your margins"],["A thin border close to the trim","Leave it out, or make it wide and well inside"],["Drawing your own crop marks on the page","Let the layout app add them in the PDF"]]}
    ]},
    {h:"Key words", body:[
      {terms:["trim-size","trim-line","print-bleed","print-safe-area","crop-marks"]},
      "Unit 7 covered the [[page-format|format]] and margins. Read more: Graphic Design and Print Production Fundamentals, Section 5.6 “Imposition”, shows how bleeds and marks are added around each page on the press sheet."
    ]}
   ],
   try:[
    {id:"d1u11-l5-x1", after:1, type:"mcq", q:"What is bleed?", options:[
      {t:"Color or pictures printed past the trim, then cut off", ok:true, why:"It makes sure the cut always falls inside the color."},
      {t:"Ink that spreads into the paper and blurs the text", why:"That is ink spread, not bleed in this sense."},
      {t:"The white margin around a page where nothing is printed", why:"That is a margin. Bleed is outside the trim line, not inside it."},
      {t:"A mistake where colors print on the wrong page", why:"Bleed is planned on purpose."}
    ]},
    {id:"d1u11-l5-x2", after:1, type:"number", q:"An A4 poster (210 × 297 mm) needs 3 mm bleed. How wide is the document with bleed, in millimeters?", answer:216, tol:0, unit:"mm", why:"210 + 3 + 3 = 216 mm: the bleed goes on both sides.", wrongs:[{v:213, tol:0, why:"You added the bleed on one side only. Add it on both sides."}, {v:204, tol:0, why:"Bleed makes the document bigger, not smaller."}]},
    {id:"d1u11-l5-x3", after:1, type:"number", q:"A US Letter flyer (8.5 × 11 inches) needs 0.125 inch bleed. How tall is the document with bleed, in inches?", answer:11.25, tol:0.01, unit:"inches", why:"11 + 0.125 + 0.125 = 11.25 inches.", wrongs:[{v:11.125, tol:0.01, why:"Add the bleed at the top and at the bottom."}, {v:8.75, tol:0.01, why:"That is the width with bleed. The question asks for the height."}]},
    {id:"d1u11-l5-x4", after:2, type:"spot", q:"A designer describes her flyer file. Tap the parts that are problems for print.", ask:"are problems for print", parts:[
      {t:"Background stops at the trim line", flag:true, why:"It should run 3 mm into the bleed, or a white line may show after cutting."},
      " · ",
      {t:"Photo runs 3 mm past the trim", flag:false, why:"That is correct bleed."},
      " · ",
      {t:"Phone number 2 mm from the edge", flag:true, why:"That is outside the safe area; it may be cut or look cramped."},
      " · ",
      {t:"Headline 15 mm from the top", flag:false, why:"It is well inside the safe area."},
      " · ",
      {t:"Crop marks drawn by hand on the page", flag:true, why:"The layout app adds crop marks outside the bleed when it exports the PDF."},
      " · ",
      {t:"Document size A5 plus 3 mm on each side", flag:false, why:"That is the right size for an A5 flyer with 3 mm bleed."}
    ]},
    {id:"d1u11-l5-x5", after:2, type:"order", q:"Put these lines in order, from the outside of the printed sheet to the inside of the page.", items:[
      {t:"The outer edge of the bleed", why:"The design stops here; everything beyond is plain paper (and crop marks)."},
      {t:"The trim line", why:"The paper is cut here."},
      {t:"The safe area line", why:"Words and important parts stay inside this line."},
      {t:"The margins where the layout starts", why:"Unit 7’s margins are inside the safe area and give the page room."}
    ]},
    {id:"d1u11-l5-x6", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="20" y="10" width="130" height="130" stroke-width="2"/><rect class="d-sage" x="32" y="22" width="106" height="106" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-inkf" x="44" y="40" width="80" height="12"/><rect class="d-softf" x="44" y="62" width="70" height="6"/><text x="85" y="162" text-anchor="middle">A</text><rect class="d-panel" x="190" y="10" width="130" height="130" stroke-width="2"/><rect class="d-sage" x="202" y="22" width="106" height="106" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-inkf" x="194" y="14" width="80" height="12"/><rect class="d-softf" x="200" y="130" width="90" height="6"/><text x="255" y="162" text-anchor="middle">B</text></svg>', alt:"Two square cards with a green dashed safe area. In A, the heading and a line of text are inside the safe area. In B, the heading touches the top-left corner outside the safe area, and a text line is at the bottom edge outside it.", q:"The green dashed box is the safe area. Which card is set up safely?", options:[
      {t:"A", ok:true, why:"All text is inside the safe area, so a small shift in the cut can’t touch it."},
      {t:"B", why:"The heading and the bottom line are outside the safe area; they may be cut."}
    ]},
    {id:"d1u11-l5-x7", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="20" y="10" width="120" height="120" stroke-width="2"/><rect class="d-sage" x="34" y="24" width="92" height="60" stroke-width="1.5"/><rect class="d-inkf" x="34" y="94" width="70" height="8"/><rect class="d-softf" x="34" y="108" width="80" height="5"/><text x="80" y="152" text-anchor="middle">A</text><rect class="d-panel" x="200" y="10" width="120" height="120" stroke-width="2"/><rect class="d-sage" x="200" y="10" width="120" height="76" stroke-width="0"/><rect class="d-inkf" x="214" y="94" width="70" height="8"/><rect class="d-softf" x="214" y="108" width="80" height="5"/><text x="260" y="152" text-anchor="middle">B</text></svg>', alt:"Two square flyer designs. In A, a photo is placed inside the page with white paper all around it. In B, the photo fills the top of the page right up to the top, left and right edges.", q:"Which design needs bleed?", options:[
      {t:"A", why:"The photo has white paper around it, so a small shift in the cut doesn’t show."},
      {t:"B", ok:true, why:"The photo touches three edges, so it must run 3 mm past them into the bleed."}
    ]},
    {id:"d1u11-l5-x8", after:5, type:"mcq", q:"Tomás will print 30 flyers on his office printer, which can’t print to the edge of the paper. What is the best design choice?", options:[
      {t:"A design with a white border, and no color to the edges", ok:true, why:"The printer’s own margin becomes part of the design, and no bleed or cutting is needed."},
      {t:"A full-color background with 3 mm bleed, printed and cut by hand at home", why:"This is possible, but cutting 30 copies by hand is slow and uneven; a white border is simpler."},
      {t:"A full-color background without bleed, hoping the printer manages it", why:"The printer will leave white edges anyway."},
      {t:"Text right up to the edges to use all the paper", why:"The printer can’t print there, so text would be cut off."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find the bleed", how:["Look at a printed postcard, menu or flyer with color to the edge.","Look closely at the edges. Can you see any sign of a slightly uneven cut?"]},
     {t:"Read a printer’s rules", how:["Find the file instructions on a print shop’s website (search for its name with “bleed”).","Write down their bleed and safe area."]},
     {t:"Reflect", how:["Does your starting poster from lesson 1 need bleed?","Where would you move its words after this lesson?"]}
   ], proof:"Four sizes with bleed, answers for three marked problems, and a saved flyer with bleed and a safe area."},
   read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.6 “Imposition”", note:"Optional. Look for how bleeds and marks are added around pages on the press sheet."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, 5.6 Imposition", url:"https://opentextbc.ca/graphicdesign/chapter/5-6-imposition/"}]
  },
  /* ===================== LESSON 6 · Resolution and preflight ===================== */
  {id:"d1u11-l6", title:"Resolution and preflight", minutes:65,
   hook:{q:"A photo of 3000 pixels across prints sharply 25 cm wide. The designer stretches it to 50 cm wide on a poster. What happens to its resolution?", options:["It halves: about 150 pixels per inch instead of 300","It stays the same, because the file didn’t change","It doubles, because the picture is bigger"], answer:0,
     reveal:"**It halves.** The same 3000 pixels are now spread over twice the width, so each inch gets half as many. That is called effective resolution, and it is one of the checks in **preflight**: the list of checks a file gets before it goes to print. This lesson builds that list."},
   goals:[
    "Work out the effective resolution of an image placed at a size",
    "Run a preflight check on a print file: size, images, fonts, colors, lines and words",
    "Find and fix the most common file problems before a printer finds them",
    "Preflight a small design in the Design Lab"
   ],
   learn:[
    {h:"One last check before print", body:[
      {lead:"Pilots go through a checklist before every flight, even after thousands of flights. Print files get one too."},
      "**[[preflight|Preflight]]** means checking a print file for problems before it is printed. Printers run preflight software on every file they receive. It checks fonts, colors, images, thin lines and more, and it rejects or warns about files that will print badly. Graphic Design and Print Production Fundamentals, Section 5.7, lists these checks.",
      "Designers preflight their own files first. It is faster to fix a problem yourself than to wait for the printer’s email, and some problems, such as a wrong date, no software can find. This lesson gives you a preflight checklist you can use on any job, from a business card to a poster."
    ]},
    {h:"Effective resolution", body:[
      "Unit 8 explained [[ppi|pixels per inch (ppi)]] and the common target of about 300 ppi for print read up close ({{image-resolution-size}}). In a layout, there is one more step. When you make a picture bigger or smaller on the page, its pixels spread out or squeeze together. The resolution at its printed size is its **[[effective-resolution|effective resolution]]**.",
      {ex:"Effective ppi = pixels across ÷ printed width in inches (inches = cm ÷ 2.54)\nA photo 3000 pixels wide, printed 25 cm (9.84 in) wide: 3000 ÷ 9.84 ≈ 305 ppi. Sharp.\nThe same photo printed 50 cm (19.7 in) wide: 3000 ÷ 19.7 ≈ 152 ppi. Fine for a poster seen from a distance, soft up close.", label:"Worked example"},
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-sage" x="20" y="40" width="80" height="60" stroke-width="2"/><text x="60" y="122" text-anchor="middle">25 cm</text><text class="s" x="60" y="138" text-anchor="middle">≈ 305 ppi</text><rect class="d-sage" x="140" y="10" width="160" height="120" stroke-width="2"/><text x="220" y="152" text-anchor="middle">50 cm</text><text class="s" x="220" y="168" text-anchor="middle">≈ 152 ppi</text><text class="s" x="170" y="186" text-anchor="middle">Same 3000 pixels, spread over twice the width</text></svg>', alt:"The same photo shown twice. Small, 25 centimeters wide, about 305 ppi. Twice as wide, 50 centimeters, about 152 ppi.", cap:"Making a picture bigger on the page lowers its effective resolution."},
      "Cropping in a layout lowers it too. If you show only the middle half of a photo at the same size, you use half the pixels. Layout apps such as Scribus show the effective resolution of each image, and their preflight warns when it is low.",
      "Two kinds of artwork are different. **Text** in a layout app stays as sharp outlines, at any size, as long as it stays live text and isn’t turned into a picture. **Logos and icons** should be [[vector-image|vector]] files (SVG, PDF or EPS) whenever possible, because they stay sharp at any size. Unit 8 lesson 5 explained why ({{raster-vs-vector}})."
    ]},
    {h:"Will these images print well?", body:[
      {h:"Your turn 1"},
      "Work out the effective resolution of each image with a calculator. Then decide: good for close reading (about 300 ppi), good for a poster seen from a distance (about 150 ppi or more), or too low?",
      {ol:["A photo 2400 pixels wide, printed 10 cm wide on a flyer.","The same photo, printed 30 cm wide on a poster.","A logo 600 pixels wide, printed 8 cm wide on a letterhead.","A photo 4000 pixels wide, printed across an A2 poster (420 mm wide)."]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. 10 cm = 3.94 in. 2400 ÷ 3.94 ≈ 609 ppi. More than enough; you could print it larger.\n2. 30 cm = 11.8 in. 2400 ÷ 11.8 ≈ 203 ppi. Good for a poster; slightly soft if people stand very close.\n3. 8 cm = 3.15 in. 600 ÷ 3.15 ≈ 190 ppi. Too low for crisp edges on a letterhead read up close. Ask for a vector version.\n4. 420 mm = 16.5 in. 4000 ÷ 16.5 ≈ 242 ppi. Good for a poster.", label:"Answers to Your turn 1"},
      "Notice that the same image can be fine at one size and too low at another. Always check at the size it will be printed."
    ]},
    {h:"The preflight checklist", body:[
      "Go through these checks in order. Each one catches a problem that printers see every week.",
      {table:[["Check","What to look for"],["Size","Trim size and page count are right; bleed on every side (lesson 5)"],["Images","Effective resolution high enough; no missing or low-quality placeholders"],["Fonts","All fonts included in the PDF; none missing or replaced"],["Color","Small text and thin lines in plain black; total ink under the limit (lesson 4)"],["Lines and small text","Lines not too thin; text not too small; white text on dark not too thin"],["Edges","Words inside the safe area; nothing important near folds"]]}
    ]},
    {h:"Images, fonts and lines", body:[
      "**Images.** Layout apps such as Scribus usually don’t store pictures inside the layout file. They keep a **[[linked-image|link]]** to each image file and show a light preview. If a file is moved or renamed, the link breaks, and a low-resolution preview may print instead. Preflight shows missing links.",
      "**Fonts.** A PDF for print should include, or embed, every font it uses. If a font is a **[[missing-font|missing font]]** on the computer that makes the PDF, the app replaces it with another one, and the layout changes. Check that your font license allows embedding. Open fonts under the SIL Open Font License do (see [[font-license|font license]] in Unit 5).",
      "**Lines and small text.** A **[[hairline-rule|hairline]]** is a line so thin it may print broken or not at all. Many printers ask for lines of at least 0.25 pt. Small text needs a limit too, and this unit uses one: **at least 8 pt** for any words people need to read on paper. Many printers’ design guides for business cards and flyers suggest about 8 pt as the smallest comfortable size. Below that, text is hard to read, and thin or light letters may print broken. White text on a dark or rich black background needs extra care: make it a little bigger and bolder, because ink spreads into the thin white strokes."
    ]},
    {h:"The checks no software can do", body:[
      "Preflight software checks the file. It can’t check the facts. The most expensive mistakes in print are words: a wrong date, a misspelled name, an old phone number, a price with a missing zero.",
      {list:[
        "**Read every word on a printout**, not only on the screen. People notice more on paper.",
        "**Check names, numbers, dates, times, prices and addresses** one by one, against the original source.",
        "**Ask someone else to read it.** You see what you meant to write.",
        "**Test every web address and QR code** with a phone.",
        "**Check the day and date match**: “Saturday, June 13” must really be a Saturday that year."
      ]},
      {key:"Preflight is two checks: the file (size, images, fonts, colors, lines) and the facts (every word and number)."}
    ]},
    {h:"Preflight a job on paper", body:[
      {h:"Your turn 2"},
      "A designer sends you these notes about an A5 flyer before it goes to a copy shop. Mark each line **OK** or **Problem**, and for each problem write the fix.",
      {ol:["Document 148 × 210 mm, no bleed; the photo fills the page to every edge.","Photo: 1200 × 1700 pixels, printed across the whole flyer.","Logo pasted in as a small screenshot from the club’s website.","Fonts: Open Sans and EB Garamond, both embedded.","Body text 9 pt, plain black. A 0.1 pt line under the headline.","Event date: “Sunday, June 31”."]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Problem: the photo touches the edges, so it needs bleed. Make the document 154 × 216 mm and extend the photo.\n2. Problem: 1200 pixels across 148 mm (5.83 in) ≈ 206 ppi. Soft for a flyer read up close. Find a larger original, or print the photo smaller.\n3. Problem: a screenshot of a logo is low resolution. Ask the club for a vector logo (SVG or PDF).\n4. OK.\n5. The text is OK. The 0.1 pt line is a hairline; make it at least 0.25 pt.\n6. Problem: June has only 30 days. Check the date with the organizers.", label:"Answers to Your turn 2"},
      "Item 6 is the one software would never catch, and the one that would cost the most."
    ]},
    {h:"Preflight a business card", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u11-l6-s3", start:"card-messy", textLabel:"Your brief", t:"Your turn 3: preflight a business card",
       prompt:"Preflight this business card and fix every problem you find: edges, typefaces, small text and contrast. Then save, and list your fixes in a note.",
       text:"**Preflight a business card.**\n\nRosa repairs bicycles. Her business card will be printed by a copy shop: 250 copies, 3.5 × 2 inches. The card opens with several problems.\n\n1. Turn on **Bleed and trim** and **Safe area** (a pressed button is already on). Which words are outside the green safe line? Move them inside.\n2. Count the typefaces. Choose one or two, and use them for everything.\n3. Select each text block. Is any text smaller than 8 pt, the limit from this lesson? Raise it to 8 pt or more.\n4. Check that every text has a **✓** contrast badge.\n5. Check the facts against this list: Rosa Delgado · Bicycle repair and restoration · Spoke & Chain, 18 Harbor Street · rosa@example.com · +1 555 0142.\n6. Save. Then write your fixes on paper or in your notes.",
       rubric:["All words are inside the safe area","My card uses one or two typefaces","No text is smaller than 8 pt","Every text passes the contrast check","The name, business, address, email and phone are all on the card and correct","I saved my card in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-rose" x="22" y="10" width="296" height="176" stroke-width="1"/><rect class="d-panel" x="30" y="18" width="280" height="160" stroke-width="0"/><rect class="d-ink" x="30" y="18" width="280" height="160" stroke-width="1.5" stroke-dasharray="6 4"/><rect class="d-sage" x="46" y="34" width="248" height="128" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-inkf" x="58" y="48" width="120" height="16"/><rect class="d-softf" x="58" y="72" width="150" height="8"/><rect class="d-softf" x="58" y="118" width="160" height="7"/><rect class="d-softf" x="58" y="132" width="110" height="7"/><rect class="d-softf" x="58" y="146" width="90" height="7"/></svg>', alt:"A model business card with its bleed, dashed trim and green safe area. The name is a bold bar near the top left, with the business line under it. Three short lines of address, email and phone are at the bottom left. Everything is inside the safe area and left-aligned.", cap:"A model: one alignment, one typeface family, everything inside the safe area."},
      {ex:"Name: Inter 700, 15 pt. Business line: Inter 400, 9 pt.\nAddress, email and phone: Inter 400, 8 pt, one line each, at the bottom.\nAll text left-aligned at 14 pt from the left edge, inside the safe area.\nColors: #222222 on white (✓ 15.91 : 1).\nFixes: moved the name, the business line, the email and the phone inside the safe area; replaced Bodoni Moda, Pacifico, Zilla Slab and Jost with Inter; raised the email from 7 to 8 pt.", label:"Model answer to Your turn 3"},
      "The starting card also mixed centered, right and left alignment. Lining everything up on one edge is not strictly a print check, but Unit 3 would ask for it, and it makes the card look planned."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Stretching a small photo to fill a poster","Check the effective resolution at the printed size"],["A logo copied from a website","Ask for a vector file"],["Moving image files after placing them","Keep images in one folder with the layout; check links"],["Hairlines of 0.1 pt or a “hairline” setting","Lines of at least 0.25 pt"],["Proofreading only on screen","Print it, read every word, and ask someone else"]]}
    ]},
    {h:"Key words", body:[
      {terms:["preflight","effective-resolution","linked-image","missing-font","hairline-rule"]},
      "Read more: Graphic Design and Print Production Fundamentals, Section 5.7 “Preflight”, lists what printers’ preflight software checks."
    ]}
   ],
   try:[
    {id:"d1u11-l6-x1", after:1, type:"number", q:"A photo is 3600 pixels wide. It is printed 12 inches wide. What is its effective resolution?", answer:300, tol:0, unit:"ppi", why:"3600 ÷ 12 = 300 ppi.", wrongs:[{v:43200, tol:0, why:"You multiplied. Divide the pixels by the printed width."}, {v:150, tol:0, why:"That would be at 24 inches wide."}]},
    {id:"d1u11-l6-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-sage" x="20" y="50" width="70" height="52" stroke-width="2"/><text x="55" y="124" text-anchor="middle">100%</text><text class="s" x="55" y="140" text-anchor="middle">300 ppi</text><rect class="d-sage" x="150" y="10" width="140" height="104" stroke-width="2"/><text x="220" y="136" text-anchor="middle">200%</text><text class="s" x="220" y="152" text-anchor="middle">? ppi</text></svg>', alt:"A photo at 100% size, labeled 300 ppi, and the same photo at 200%, twice as wide and tall, labeled question mark ppi.", q:"In a layout, Nadia scales a 300 ppi photo up to 200% of its size. What is its effective resolution now?", options:[
      {t:"150 ppi", ok:true, why:"Twice the width spreads the same pixels twice as far: 300 ÷ 2 = 150."},
      {t:"600 ppi", why:"Making it bigger lowers the resolution, it doesn’t raise it."},
      {t:"300 ppi", why:"The file is unchanged, but its pixels now cover twice the width."},
      {t:"75 ppi", why:"Scaling the width by 2 halves the ppi; it doesn’t quarter it."}
    ]},
    {id:"d1u11-l6-x3", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="20" y="10" width="140" height="110" stroke-width="2"/><rect class="d-gold" x="50" y="40" width="80" height="50" stroke-width="2"/><text x="90" y="70" text-anchor="middle">LOGO</text><text x="90" y="142" text-anchor="middle">A</text><rect class="d-panel" x="180" y="10" width="140" height="110" stroke-width="2"/><rect class="d-gold" x="210" y="40" width="80" height="50" stroke-width="2"/><path class="d-ink" d="M220 52 h8 v8 h8 v8 h8 v8 h8 v8 h8 v-8 h8" stroke-width="2"/><text x="250" y="142" text-anchor="middle">B</text></svg>', alt:"Two logo files shown large. A has smooth edges and the word LOGO. B has a jagged, stair-stepped edge.", q:"Two files of the same logo are enlarged for a poster. Which one is most likely a vector file?", options:[
      {t:"A", ok:true, why:"Smooth edges at any size are the sign of a vector file."},
      {t:"B", why:"Stair-stepped edges show pixels: a raster file enlarged too far."}
    ]},
    {id:"d1u11-l6-x4", after:5, type:"match", q:"Match each problem to the preflight check that would catch it.", pairs:[
      ["A heading prints in a different typeface","Fonts","A missing font was replaced when the PDF was made."],
      ["A photo prints blurry","Images","Its effective resolution was too low, or its link was broken."],
      ["Small text has colored edges","Color","It was in rich black instead of plain black."],
      ["A thin line disappears","Lines and small text","It was a hairline, thinner than the printer can print."]
    ]},
    {id:"d1u11-l6-x5", after:5, type:"mcq", q:"Jun moves the photos of a brochure into a new folder after placing them in Scribus. What will preflight most likely show?", options:[
      {t:"Missing image links", ok:true, why:"The layout links to each image file; moving them breaks the links."},
      {t:"Missing fonts", why:"Moving photos doesn’t affect fonts."},
      {t:"Too much total ink", why:"Ink is about colors, not where files are saved."},
      {t:"A page size that is wrong for the job", why:"The page size doesn’t change when images move."}
    ]},
    {id:"d1u11-l6-x6", after:5, type:"mcq", q:"Which line weight is safest for a thin rule on a printed menu?", options:[
      {t:"0.5 pt", ok:true, why:"It is above the common minimum of 0.25 pt, so it prints as a solid line."},
      {t:"0.1 pt", why:"That is a hairline; it may print broken or not at all."},
      {t:"0.05 pt", why:"That is far too thin to print."},
      {t:"Whatever the app calls “hairline”", why:"A “hairline” setting can print almost invisibly on a high-resolution press."}
    ]},
    {id:"d1u11-l6-x7", after:6, type:"spot", q:"Tap the details on this flyer proof that need checking before printing. (In the year of this event, June 13 is a Saturday.)", ask:"need checking", parts:[
      {t:"Sunday, June 13", flag:true, why:"June 13 is a Saturday that year, so the day or the date is wrong."},
      " · ",
      {t:"10 a.m.–1 p.m.", flag:false, why:"It is a clear time range."},
      " · ",
      {t:"Hillside Libary", flag:true, why:"“Library” is misspelled."},
      " · ",
      {t:"Free entry", flag:false, why:"It is clear and short."},
      " · ",
      {t:"Tickets $5.0", flag:true, why:"It is a price with a missing zero, and it contradicts “Free entry”."},
      " · ",
      {t:"hillsidelibrary.example", flag:false, why:"It is a web address to test with a phone, but nothing looks wrong."}
    ]},
    {id:"d1u11-l6-x8", after:6, type:"mcq", q:"Which mistake can preflight software NOT find?", options:[
      {t:"The wrong date for the event", ok:true, why:"Software checks the file, not the facts. People must check every word and number."},
      {t:"A font that is missing from the PDF", why:"Preflight checks fonts."},
      {t:"An image with a low effective resolution", why:"Preflight checks image resolution."},
      {t:"A page that is the wrong size for the job", why:"Preflight checks page size against the job settings."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Make it your checklist", how:["Copy the preflight table into your notes or phone, in your own words.","Add one check you think you would forget."]},
     {t:"Proofread on paper", how:["Print or write out the text of any notice you are about to share.","Check every name, number and date against its source. Ask someone else to read it too."]},
     {t:"Reflect", how:["Which check would have caught a mistake you have seen in print?","Which part of preflight do you find hardest?"]}
   ], proof:"Four effective resolutions worked out, a preflight report on a flyer, and a saved, corrected business card."},
   read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.7 “Preflight”", note:"Optional. What printers’ preflight software checks, and the common problems it finds."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, 5.7 Preflight", url:"https://opentextbc.ca/graphicdesign/chapter/5-7-preflight/"}, {t:"Scribus manual (FLOSS Manuals): Quality control and the Preflight Verifier", url:"https://archive.flossmanuals.net/scribus-2/quality-control.html"}]
  },
  /* ===================== LESSON 7 · PDF for print ===================== */
  {id:"d1u11-l7", title:"PDF for print", minutes:80,
   hook:{q:"A print shop asks for “a print-ready PDF/X-4 with 3 mm bleed”. You designed the poster as a PNG picture. What is the most honest answer?", options:["Ask whether they accept a PNG for this job, or rebuild it in a layout app that exports PDF/X","Rename the file from poster.png to poster.pdf","Send the PNG and hope it works"], answer:0,
     reveal:"**Ask, or rebuild.** Renaming a file doesn’t change what is inside it. A PDF/X is a PDF made to a print standard, with the bleed, the fonts and the color information inside. Many copy shops accept pictures for simple jobs; others need a proper PDF. This lesson shows the three routes to a file a printer can use, and when each one is right."},
   goals:[
    "Explain what a print-ready PDF contains",
    "Tell PDF/X-1a and PDF/X-4 apart, and follow a printer’s file guide",
    "Choose a route to a print file: a print shop’s template, a phone, or Scribus on a computer",
    "Make a simple PDF on your phone, and check its page size"
   ],
   learn:[
    {h:"Why printers ask for PDF", body:[
      {lead:"A [[pdf|PDF]] looks the same on every device. That is exactly what a printer needs."},
      "A PDF keeps the layout fixed: the page size, every letter, every picture and every color. The printer doesn’t need your fonts, your app or your images in separate files. PDFs for reading on screens, including accessible ones, are explained in {{pdf-export}}. A PDF for print has different needs.",
      "A **[[print-ready-pdf|print-ready PDF]]** usually has:",
      {list:[
        "the **trim size** as the page size, with the **bleed** included around it, and crop marks if the printer wants them;",
        "**every font embedded**, so nothing can be replaced;",
        "**images at full resolution**, not shrunk for email;",
        "**color information** the printer asked for: CMYK, spot colors, or screen colors with a profile."
      ]},
{fig:'<svg viewBox="0 0 340 230"><rect class="d-panel" x="40" y="8" width="260" height="214" stroke-width="1.5"/><path class="d-ink" d="M58 22 V40 M44 36 H62 M282 22 V40 M278 36 H296 M58 190 V208 M44 194 H62 M282 190 V208 M278 194 H296" stroke-width="1.5"/><rect class="d-rose" x="64" y="30" width="212" height="170" stroke-width="1.5"/><rect class="d-lup" x="72" y="38" width="196" height="154" stroke-width="2"/><text x="170" y="112" text-anchor="middle">Trim size</text><text class="s" x="170" y="128" text-anchor="middle">the finished page</text><text class="s" x="170" y="190" text-anchor="middle">Bleed (red band)</text><text class="s" x="170" y="218" text-anchor="middle">Crop marks outside</text></svg>', alt:"A print PDF page drawn as boxes. The largest box is the whole PDF page, with short crop marks at its four corners. Inside it, a red band is the bleed. Inside that, a blue box is the trim size, the finished page.", cap:"A print PDF page: the trim size in the middle, the bleed around it, and crop marks outside the bleed."},
      "Office apps and phones make PDFs that look fine but often miss some of these. That is why many printers ask for a stricter kind of PDF."
    ]},
    {h:"PDF/X: a stricter PDF", body:[
      "**[[pdf-x|PDF/X]]** is a family of international standards (ISO 15930) for PDFs sent to print. A PDF/X file must follow rules that remove common surprises. For example, all fonts must be embedded, and forms, video and comments on the printed area aren’t allowed. Every PDF/X also states its **[[output-intent|output intent]]**: the printing conditions, such as the paper and press, the colors were prepared for.",
      "Two versions are the most common:",
      {table:[["","PDF/X-1a","PDF/X-4"],["Colors","CMYK and spot colors only","CMYK, spot, and screen (RGB) colors with color profiles"],["Transparency","Must be flattened","Can stay live"],["Layers","No","Yes"],["Based on","PDF 1.3 or 1.4","PDF 1.6"]]}
    ]},
    {h:"PDF/X-1a or PDF/X-4?", body:[
      "**[[pdf-x-1a|PDF/X-1a]]** is the older, simpler standard. Everything is converted to CMYK and spot colors before the file leaves your computer. Shadows and see-through objects are turned into solid pieces, a step called **[[transparency-flattening|transparency flattening]]**. Some printers still ask for it.",
      "**[[pdf-x-4|PDF/X-4]]** keeps more information: screen colors with their profiles, live transparency and layers. The printer’s system converts colors at the last moment, for its own press and paper. Many modern print shops prefer it.",
      {key:"Don’t choose a PDF/X version yourself. Use the one the printer asks for."}
    ]},
    {h:"Read a printer’s file guide", body:[
      {h:"Your turn 1"},
      "Here is an example of the file guide a print shop might publish. Read it and answer the questions on paper.",
      {ex:"FILE GUIDE: FLYERS AND POSTERS\nFormat: PDF/X-4 (PDF/X-1a also accepted)\nBleed: 3 mm on all sides. Crop marks: yes, offset 3 mm\nSafe area: keep text 4 mm inside the trim\nImages: 300 ppi at final size (posters: 150 ppi minimum)\nFonts: embedded\nBlack text: 100% K only\nOne PDF per job, pages in reading order", label:"Example file guide", mono:true},
      {ol:["Your A5 flyer is 148 × 210 mm. What page size will the PDF have, with bleed?","Your file contains a soft shadow behind the headline. Which of the two PDF/X versions keeps it live?","Your 8-page booklet is ready. Do you send printer spreads or single pages?","Your headline is in rich black at 60 pt, and your body text is in rich black at 10 pt. What must change?"]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. 154 × 216 mm: 148 + 6 by 210 + 6. (Crop marks go outside this, in the margin the app adds.)\n2. PDF/X-4. PDF/X-1a would flatten the shadow.\n3. Single pages in reading order, because the guide says “pages in reading order”. The printer does the imposition.\n4. Both. The guide says “Black text: 100% K only”, so the 60 pt headline and the 10 pt body text must both be plain black (100% K). Lesson 4 said some printers accept rich black in very large type, but this printer’s guide doesn’t, and the guide wins.", label:"Answers to Your turn 1"},
      "Every print shop’s guide is a little different. Read it before you start designing, not after: the bleed and safe area change your layout."
    ]},
    {h:"Three routes to a print file", body:[
      "There are three honest ways to get a file a printer can use. They suit different jobs.",
      {table:[["Route","Good for","Limits"],["The print shop’s template or online editor","Cards, flyers and posters from one shop","Tied to that shop and its sizes"],["A phone: picture to PDF","Simple jobs with a white border, at a copy shop","No bleed, no crop marks, screen colors only"],["A layout app on a computer, such as Scribus","Anything: bleed, PDF/X, booklets","Needs a computer and some learning"]]},
      "**The shop’s template.** Many print shops offer a template for each product, with the bleed and safe area already drawn, and some have an editor on their website. Download the template that matches your product, place your design on it and follow its notes. It is often the easiest way to get everything right.",
      "**The Design Lab** is for learning design, not for print production. It shows bleed, trim and safe lines, measures print formats in points and exports a PNG at twice its page size: 1190 × 1684 pixels for A4, about 144 ppi (Unit 8 did this calculation). That is fine for a screen, and enough for a quick copy-shop print of a simple design, but small text will look a little soft. For a real job, rebuild the design in the shop’s template or in a layout app."
    ]},
    {h:"The phone route", body:[
      "For a simple job, such as a flyer with a white border printed at a copy shop, a phone is enough. Make the design at the right shape, export it as a high-quality image, then make a PDF from it.",
      {list:[
        "**Android:** open the image, choose **Share** or the menu, then **Print**. Choose **Save as PDF** as the printer, choose the paper size (such as A5 or Letter), and save.",
        "**iPhone:** open the image, tap **Share**, then **Print**. Choose the paper size if offered; many iPhones offer only A4 and Letter. For an A5 flyer, choose A4, which has the same shape, and ask the shop to print it scaled to A5. Then share the print preview as a PDF and save it to Files. Steps change between versions; if yours looks different, search your phone’s help for “save as PDF”."
      ]},
      "Then open the PDF and check: Is the page the right size? Is anything cut off at the edges? Is the image sharp when you zoom in?",
      {warn:"A PDF made this way has no bleed and uses screen colors. Tell the shop so: “RGB PDF, no bleed, white border, please print at 100%.” Most digital presses handle screen colors well; a few shops will ask for something else."}
    ]},
    {h:"The Scribus route (needs a computer)", body:[
      "**Scribus** is a free, open-source layout app for Windows, macOS and Linux. It can export PDF/X files with bleed and crop marks, and it has a **Preflight Verifier** that checks for missing fonts, low-resolution images, text that overflows its frame and objects off the page. It needs a computer.",
      {ex:"1. File > New: choose the trim size (such as A4) and type the bleed (such as 3 mm) in the bleeds settings.\n2. Place images and text in frames. Use images at full size.\n3. Turn on color management in the document settings if the printer wants PDF/X.\n4. Run the Preflight Verifier and fix every warning.\n5. File > Export > Save as PDF. Under Compatibility, choose the PDF/X version the printer asks for (current versions offer PDF/X-1a, PDF/X-3 and PDF/X-4). On the Pre-Press tab, turn on crop marks and use the document bleed. Fill in the info text that PDF/X needs.\n6. Open the PDF and check it page by page.", label:"The Scribus route, in short"},
      "Menu names move between versions. If yours looks different, the Scribus help and the free Scribus manual on FLOSS Manuals explain each step. Other layout apps follow the same steps under similar names.",
      {tip:"For picture-heavy designs, Krita (free, also needs a computer) can work in CMYK and export print images. On a phone, ibisPaint X can make a canvas at print size and 300 or 350 dpi. Export a PNG, then use the phone route or the shop’s template."}
    ]},
    {h:"Choose a route", body:[
      {h:"Your turn 2"},
      "For each job, choose the best route: the shop’s template, the phone route, or a layout app such as Scribus. Write one reason for each.",
      {ol:["50 A5 flyers with a white border for a yard sale, printed at a copy shop tomorrow.","250 business cards with a photo that runs to every edge, from an online print shop that offers templates.","A 16-page stapled program for a theater group, printed offset.","An A2 poster with a full-color background, at a print shop that asks for PDF/X-1a."]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Phone route. A white border needs no bleed, and a copy shop can print an RGB PDF.\n2. The shop’s template. It has the card size, bleed and safe area built in.\n3. A layout app such as Scribus. Sixteen pages need consistent master pages (Unit 7), embedded fonts and a PDF/X.\n4. A layout app such as Scribus. The background needs bleed, and PDF/X-1a means CMYK and flattened transparency.", label:"Answers to Your turn 2"},
      "Other answers can be good too. If the shop in job 4 offers a poster template that exports PDF/X-1a, that works as well."
    ]},
    {h:"A flyer for the phone route", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u11-l7-s3", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: a flyer for the phone route",
       prompt:"Redesign the A5 flyer with a white border, so it needs no bleed. Export it as a PNG, make a PDF from it on your phone, and check the PDF. Then save.",
       text:"**A flyer for the phone route.**\n\nThis flyer will be printed at a copy shop from a simple PDF made on a phone. So it must work **without bleed**.\n\n1. Redesign the flyer with a **white border** all around: no color, picture or shape may touch the edges of the page. Turn on **Bleed and trim** to see the trim and the green dashed safe line (a pressed button is already on). Keep everything inside the green safe line, and inside your margins.\n2. Keep body text at **9 pt or more**, a little above this unit’s 8 pt limit: the PNG is about 144 ppi, so very small text will look soft.\n3. Check that every text has a **✓** contrast badge. Save.\n4. Tap **⤓ PNG** to export the page. Then make a PDF from the PNG on your phone (Print, then Save as PDF), as in “The phone route”. Choose **A5** as the paper size if your phone offers it (most Android phones do). If it doesn’t (many iPhones offer only A4 and Letter), choose **A4**. A4 has the same shape as A5, so the shop can print it scaled down to exactly A5.\n5. Open the PDF. Is the page A5, or A4 if you had to choose it? Is anything cut off? Write what you found in a small text block on the flyer, or in your notes.",
       rubric:["Nothing touches the edges of the page","All words are inside the safe area","Body text is 9 pt or larger","I exported a PNG and made a PDF from it","I checked the PDF’s page size (A5, or A4 as the fallback) and its edges","I saved my flyer in the lab"]},
      "What learners often find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Design: white background; a colored rectangle 24 pt inside each edge holds the headline; details below in Inter 400, 10 pt.\nPNG: 840 × 1190 pixels (twice the lab’s 420 × 595 pt page).\nPDF: A5, 148 × 210 mm (on a phone without A5: A4, 210 × 297 mm, the same shape). The phone added a thin white margin, so the design shrank slightly to fit. Nothing was cut off, because the design has a white border.", label:"What learners often find"},
      "Many phones shrink the picture a little to fit their printable area. With a white-border design, that doesn’t matter. With a full-bleed design, it would leave uneven white edges. That is why bleed jobs need the template or the layout-app route.",
      "When you send the PDF, add the note from the phone route: “RGB PDF, no bleed, white border, please print at 100%.” If your PDF is A4, write instead: “A4 PDF of an A5 flyer, RGB, no bleed: please print it scaled to A5 (71%).”"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Renaming a PNG to .pdf","Make a real PDF: print to PDF, or export from a layout app"],["Choosing PDF/X-1a or X-4 at random","Use the version the printer’s file guide asks for"],["A full-bleed design through the phone route","Use the shop’s template or a layout app"],["Sending a PDF made for email, with small images","Export at full quality for print"],["Not opening the PDF before sending it","Check size, edges, fonts and every page"]]}
    ]},
    {h:"Key words", body:[
      {terms:["print-ready-pdf","pdf-x","output-intent","pdf-x-1a","pdf-x-4","transparency-flattening"]},
      "Related: [[pdf-a|PDF/A]] is a different standard, for keeping documents for a long time, not for print. Read more: Graphic Design and Print Production Fundamentals, Section 6.6 “Page Description Languages”, compares the PDF/X versions."
    ]}
   ],
   try:[
    {id:"d1u11-l7-x1", after:0, type:"mcq", q:"Which of these belongs in a print-ready PDF?", options:[
      {t:"The fonts, embedded in the file", ok:true, why:"Embedded fonts can’t be replaced by the printer’s computer."},
      {t:"Images shrunk to make the file small enough for email", why:"Print needs images at full resolution."},
      {t:"Comments and notes to the printer on the pages", why:"Notes go in your message; PDF/X doesn’t allow comments on the printed area."},
      {t:"A link to download the fonts separately", why:"Fonts should be inside the PDF."}
    ]},
    {id:"d1u11-l7-x2", after:1, type:"sort", q:"Which PDF/X version allows each of these?", buckets:["Only PDF/X-4","Both PDF/X-1a and PDF/X-4"], items:[
      {t:"Screen (RGB) colors with a profile", b:0, why:"PDF/X-1a allows only CMYK and spot colors."},
      {t:"Live transparency, such as a soft shadow", b:0, why:"PDF/X-1a needs transparency flattened."},
      {t:"Layers", b:0, why:"Layers came with PDF/X-4."},
      {t:"Spot colors", b:1, why:"Both allow spot colors."},
      {t:"Embedded fonts", b:1, why:"Both require every font to be embedded."}
    ]},
    {id:"d1u11-l7-x3", after:1, type:"mcq", q:"A printer’s guide says “PDF/X-1a”. Your design has a photo in screen colors and a see-through shape. What will the export do?", options:[
      {t:"Convert the photo to CMYK and flatten the see-through shape", ok:true, why:"PDF/X-1a allows only CMYK and spot colors, with transparency flattened."},
      {t:"Keep the photo in screen colors and leave the shape see-through, as it is", why:"That is what PDF/X-4 allows; PDF/X-1a does not."},
      {t:"Refuse to export anything with a photo in it", why:"Photos are fine; they are converted to CMYK."},
      {t:"Remove the photo from the page", why:"The photo stays; only its colors are converted."}
    ]},
    {id:"d1u11-l7-x4", after:1, type:"mcq", q:"What is the output intent in a PDF/X file?", options:[
      {t:"The printing conditions the colors were prepared for", ok:true, why:"It tells the printer which paper and press the colors were made for, usually with a color profile."},
      {t:"The number of copies to print", why:"Quantity goes in your order, not in the file."},
      {t:"The reason the designer made the poster, written for the printer", why:"That is part of a brief, not a PDF setting."},
      {t:"The page where printing starts", why:"Page order is not the output intent."}
    ]},
    {id:"d1u11-l7-x5", after:5, type:"match", q:"Match each job to the most suitable route.", pairs:[
      ["Business cards from an online shop that offers templates","The shop’s template","It has the size, bleed and safe area built in."],
      ["A white-border flyer at a copy shop tomorrow","The phone route","No bleed is needed, and copy shops print simple PDFs."],
      ["A 24-page stapled booklet for offset printing","A layout app such as Scribus","Many pages, bleed and PDF/X need a real layout app."]
    ]},
    {id:"d1u11-l7-x6", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-lup" x="30" y="14" width="110" height="140" stroke-width="2"/><text class="s" x="85" y="88" text-anchor="middle">The design</text><rect class="d-panel" x="200" y="14" width="110" height="140" stroke-width="2"/><rect class="d-lup" x="210" y="22" width="92" height="124" stroke-width="2"/><text class="s" x="256" y="88" text-anchor="middle">After printing</text></svg>', alt:"On the left, a design with color filling the whole page. On the right, the printed page: the color is slightly smaller than the paper, with uneven white edges.", q:"Why is the phone route a poor choice for a full-bleed poster?", options:[
      {t:"It makes no bleed, and the phone may shrink the design to fit", ok:true, why:"Without bleed, a small shift in the cut shows white edges, and shrinking changes the margins."},
      {t:"Phones can’t make PDFs at all", why:"Most phones can print to PDF."},
      {t:"Posters can only be printed from PNG files", why:"Printers usually prefer PDF."},
      {t:"Copy shops don’t accept files made on phones under any circumstances", why:"Many do accept them for simple jobs."}
    ]},
    {id:"d1u11-l7-x7", after:7, type:"order", q:"Put the Scribus steps for a print PDF in order.", items:[
      {t:"Create the document at trim size, with bleed", why:"Size and bleed come first; everything else is placed on them."},
      {t:"Place the images and text in frames", why:"Build the layout on the right page."},
      {t:"Run the Preflight Verifier and fix the warnings", why:"Check the file before export."},
      {t:"Export as PDF with the PDF/X version the printer asks for", why:"Make the file the printer wants."},
      {t:"Open the PDF and check every page", why:"This is a final check of the file you will send."}
    ]},
    {id:"d1u11-l7-x8", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="20" y="14" width="300" height="70" rx="10" stroke-width="2"/><text x="44" y="44">poster.png</text><path class="d-ink" d="M150 40 H190" stroke-width="2"/><path class="d-inkf" d="M190 40 l-8 -5 v10 z"/><text x="206" y="44">poster.pdf</text><text class="s" x="170" y="70" text-anchor="middle">“renamed”</text><text class="s" x="170" y="108" text-anchor="middle">Only the name changed</text></svg>', alt:"A file called poster.png with an arrow to a file called poster.pdf, labeled renamed. A note says only the name changed.", q:"Kemal renamed his poster file like this. What will a print shop most likely find?", options:[
      {t:"The file is still a PNG picture with a wrong name", ok:true, why:"Renaming changes only the name. Use Print to PDF, or export from a layout app."},
      {t:"A correct PDF/X-4 with bleed", why:"Nothing inside the file changed."},
      {t:"A PDF with embedded fonts", why:"A PNG has no fonts; it is pixels."},
      {t:"A vector file that now prints sharp at any size, even on a billboard", why:"Renaming doesn’t turn pixels into vectors."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find a file guide", how:["Look up the file guide of one print shop near you, or of an online print service (search for its name with “file guide” or “artwork guide”).","Write down: the PDF version, the bleed, the safe area and the image resolution they ask for."]},
     {t:"Try Scribus (needs a computer)", how:["If you have a computer, install Scribus from its official website.","Make a new A5 document with 3 mm bleed, place one text frame and export a PDF. Open it and find the bleed."]},
     {t:"Reflect", how:["Which route would you use for your starting poster from lesson 1?","What would you need to learn for the Scribus route?"]}
   ], proof:"Answers about a printer’s file guide, a route for four jobs, and a saved white-border flyer with a checked PDF."},
   read:[{book:"gdppf", where:"Chapter 6 “Imaging”, Section 6.6 “Page Description Languages”", note:"Optional. Read the part on PDF/X-1a, PDF/X-3 and PDF/X-4."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, 6.6 Page Description Languages", url:"https://opentextbc.ca/graphicdesign/chapter/6-6-page-description-languages-pdl/"}, {t:"Wikipedia: PDF/X (overview of the ISO 15930 versions)", url:"https://en.wikipedia.org/wiki/PDF/X"}, {t:"Scribus manual (FLOSS Manuals): The final output", url:"https://archive.flossmanuals.net/scribus-2/the-final-output.html"}]
  },
  /* ===================== LESSON 8 · Proofs and working with a printer ===================== */
  {id:"d1u11-l8", title:"Proofs and working with a printer", minutes:70,
   hook:{q:"A printer sends you a proof of your flyer and asks you to approve it. You notice a typo only after 500 copies are printed. Who usually pays for the reprint?", options:["Usually you, because you approved the proof","Always the printer, because they printed it","Nobody: typos on flyers don’t matter"], answer:0,
     reveal:"**Usually you.** A proof is the last check before printing. When you approve it, most printers’ terms make you responsible for anything you missed in it, though they will usually fix errors they made themselves. That is why reading a proof carefully is one of the most valuable steps in a print job. This lesson is about proofs, and about giving a printer the information they need."},
   goals:[
    "Name the main kinds of proof and what each can show",
    "Read a proof carefully and mark corrections clearly",
    "Write a clear print specification and ask for a quote",
    "Run a round of corrections in the Design Lab and compare the versions"
   ],
   learn:[
    {h:"Before the press runs", body:[
      {lead:"A proof is a sample of the job that you check before the real printing starts."},
      "Printers send a proof because a print file and a printed sheet are not the same thing. The proof shows the job as the printer will make it: the size, the page order, the cut, the colors on their paper. You check it, then you **approve** it or send corrections.",
      "That approval is called **[[proof-approval|signing off]]**. Most printers’ terms say that once you sign off, mistakes you didn’t mark are your responsibility. Printers usually fix their own errors, such as a wrong paper or a bad cut. A typo or a wrong date that was already in your file and in the proof is usually yours."
    ]},
    {h:"Kinds of proof", body:[
      {table:[["Proof","What it is","Good for checking"],["Soft proof","A PDF or screen view of the final job","Words, layout, page order, bleed"],["Hard proof","A printout of the job, often on a different printer","Words, size, folds; colors only roughly"],["Contract proof","A print made to a color standard on a calibrated proofing printer","Color, when it matters a lot"],["Press check","You visit the press and approve the first sheets","Color on the real paper and press"]]},
      "A **[[soft-proof|soft proof]]** is the most common for small jobs. It is quick and free, but screens can’t show printed color exactly. A **[[hard-proof|hard proof]]** on paper is better for checking size, folds and how the piece feels. Fold it, cut it and hold it at reading distance.",
      "When color must match closely, such as a product photo or a brand color, ask for a **[[contract-proof|contract proof]]**. It is printed to a recognized color standard, so the printer and you agree it shows the target. A **[[press-check|press check]]**, where you go to the press, is common for large or important offset jobs.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="14" y="30" width="70" height="56" rx="4" stroke-width="2"/><rect class="d-lup" x="22" y="38" width="54" height="40" stroke-width="1"/><text class="s" x="49" y="106" text-anchor="middle">Soft proof</text><rect class="d-panel" x="98" y="24" width="56" height="74" stroke-width="2"/><rect class="d-softf" x="106" y="34" width="40" height="8"/><text class="s" x="126" y="116" text-anchor="middle">Hard proof</text><rect class="d-panel" x="170" y="24" width="56" height="74" stroke-width="2"/><rect class="d-gold" x="176" y="84" width="44" height="8" stroke-width="1"/><text class="s" x="198" y="116" text-anchor="middle">Contract</text><text class="s" x="198" y="130" text-anchor="middle">proof</text><rect class="d-panel" x="246" y="40" width="80" height="50" stroke-width="2"/><circle class="d-ink" cx="266" cy="65" r="12" stroke-width="2"/><circle class="d-ink" cx="306" cy="65" r="12" stroke-width="2"/><text class="s" x="286" y="116" text-anchor="middle">Press check</text><path class="d-ink" d="M20 150 H320" stroke-width="1.5"/><path class="d-inkf" d="M320 150 l-8 -5 v10 z"/><text class="s" x="170" y="166" text-anchor="middle">closer to the real color, more time and cost</text></svg>', alt:"Four kinds of proof in a row: a screen showing a soft proof, a printed hard proof, a contract proof with a color strip at the bottom, and a press with two rollers for a press check. An arrow underneath points right, labeled closer to the real color, more time and cost.", cap:"From quick and free to close to the real thing."},
      "Many shops print an imposed proof for booklets. Graphic Design and Print Production Fundamentals warns that an imposed file can show problems a single-page PDF didn’t, such as missing fonts or transparency errors. Check the proof the printer sends, not only your own PDF."
    ]},
    {h:"How to read a proof", body:[
      "Read a proof slowly, in several passes, each looking for one kind of problem. Your preflight checklist from lesson 6 is a good start.",
      {ol:["**Words:** read every word, name, number, date and price. Read slowly, out loud if you can.","**Size and edges:** measure it. Is it the right size? Is anything important near a cut or a fold?","**Order and folds:** fold it. Are pages and panels in the right order and the right way up?","**Pictures:** are they the right pictures, sharp, and not stretched or cut badly?","**Color:** is it close to what you expected, on this paper? Ask before printing if not."]},
      "Mark corrections so they can’t be misunderstood. Number each one, and say **where** it is and **what** should change.",
      {ex:"1. Page 1, date line: change “Sunday, June 13” to “Saturday, June 13”.\n2. Page 2, second paragraph, last line: delete the repeated word “the”.\n3. Back cover, phone number: change “555 0173” to “555 0137”.", label:"Clear corrections"},
      "Avoid vague notes like “the date is wrong” or “make it pop”. The printer is not your designer, and a vague note costs another round."
    ]},
    {h:"Mark up a proof", body:[
      {h:"Your turn 1"},
      "Here is the text of a soft proof for a market flyer. The correct facts are: Saturday, August 8, 8 a.m. to 1 p.m., Old Station Square, about 40 stalls, free entry, website stationsquaremarket.example. Find the mistakes and write numbered corrections, as in the example above.",
      {ex:"FRONT\nStation Square Farmers Market\nSaturday 8 Agust · 8 a.m. to 1 p.m.\nOld Station Square\nOver 400 stalls of fresh food and crafts\nBACK\nEntry: free\nBring your own bag\nstationsquaremarket.example\nSee you on Sunday!", label:"Soft proof text", mono:true},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Front, date line: change “Agust” to “August”.\n2. Front, last line: change “Over 400 stalls” to “About 40 stalls”.\n3. Back, last line: change “See you on Sunday!” to “See you on Saturday!”", label:"Answer to Your turn 1"},
      "Did you check the website address letter by letter? It is correct here, but addresses are a common place for errors. Mistakes in numbers, like 40 and 400, are easy to read past, because the eye reads what it expects."
    ]},
    {h:"Talking to a printer", body:[
      "Printers need the same facts for every job. Put them in one clear message, called a **[[print-spec|print specification]]** (spec). With it, the printer can give you an exact price, called a quote, and you can compare quotes from different shops fairly.",
      {table:[["Item","Example"],["Product and quantity","A3 posters, 150 copies"],["Trim size and pages","297 × 420 mm, one sided"],["Colors","4/0: full color on one side, nothing on the back"],["Paper","170 gsm silk (coated)"],["Bleed","3 mm, in the PDF"],["Finishing","None (or: folded, scored, stapled)"],["Proof","PDF proof"],["Deadline and delivery","Ready by Thursday, August 6, collection from the shop"]]},
      "Printers write colors as two numbers: the front, then the back. **4/4** means full color (CMYK) on both sides; **4/0** means full color on the front only; **1/1** means one ink, usually black, on both sides.",
      {tip:"Ask two or three shops for a quote on the same spec. Ask what is included: proofs, delivery, tax, and the cost of a second proof if you need corrections."}
    ]},
    {h:"Write a spec", body:[
      {h:"Your turn 2"},
      "Write a print spec and a short quote request for the night market poster from lesson 1. Use the table above. Decide each item yourself: the size, the paper, the colors, bleed or no bleed, and the kind of proof.",
      "Add one or two sentences of polite request: what you need and by when. Don’t include any real personal details; invent a name and a contact if you want.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hello,\nCould you please quote for this job?\nProduct: posters for a night market, 150 copies\nSize: A3 (297 × 420 mm), one sided\nColors: 4/0 (full color, front only)\nPaper: 170 gsm silk\nBleed: yes, 3 mm, included in the PDF\nFinishing: trimmed only\nFile: PDF/X-4 (or your preferred format)\nProof: PDF proof, please\nNeeded by: Thursday, August 6, collection from the shop\nThank you,\nA. Organizer, Riverside Night Market committee", label:"Model spec and request"},
      "Your choices can differ. Thinner paper is fine for posters in store windows; heavier paper lasts longer on notice boards. What matters is that every item is there, so the printer has nothing to guess."
    ]},
    {h:"A round of corrections", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u11-l8-s3", start:"explainer-plain", textLabel:"Your brief", t:"Your turn 3: a round of corrections",
       prompt:"Save this community fridge page as “Proof 1”. Make the corrections from the volunteers, save again as “Proof 2”, and compare the two versions.",
       text:"**A round of corrections.**\n\nThe Elm Street community fridge page is about to be printed. The volunteers have read the proof and sent corrections.\n\n1. Tap **☆ Save** and name the version “Proof 1” (in the name field if one appears, or in its name box under **Saved versions**).\n2. Make these corrections:\n   1. Title: make “The Elm Street Community Fridge” a clear heading, much bigger and bolder than the text. If the bigger title now touches the paragraph under it, select the title and tap **↧ Make room below**. It moves every block below down a little, and that is a planned change.\n   2. Opening hours: the volunteers now clean the fridge at **9 a.m.**, not 8 a.m.\n   3. Last line: add “or call 555 0119” after “front desk”.\n   4. “What’s not allowed”: give this paragraph a bold heading of its own, so readers find it fast. A text block has one size and weight, so make the heading a separate block: select the paragraph, tap **⧉ Duplicate in place**, change the copy’s words to just “What’s not allowed” and make it bold (700) and a little bigger. Then delete those words from the paragraph, and move the paragraph down so it starts right under its heading. If it then touches the paragraph below, select it and tap **↧ Make room below**.\n3. Save again and name it “Proof 2”.\n4. Use **Compare with…** to compare “Proof 1” and “Proof 2” with the wipe slider. Check that every correction is done. Blocks that moved down to make room are expected. Look for changes you didn’t plan: a block moved sideways, a size or color changed, or words lost.",
       rubric:["I saved a version named “Proof 1” before changing anything","All four corrections are done","Nothing changed by accident (blocks moved down to make room are fine)","I saved “Proof 2” and compared the two versions","Every text passes the contrast check"]},
      "What learners often find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Proof 2: title in Inter 700, 26 pt. At that size it touched the first paragraph, so ↧ Make room below moved the blocks under it down.\n“What’s not allowed” is now its own heading block, Inter 700, 13 pt, with its paragraph moved down under it; the paragraph stays 11 pt.\nOpening hours now say 9 a.m.\nLast line: “Questions? Ask at the community center front desk or call 555 0119.”\nCompare: the wipe shows the bigger title, the new heading, the new time and phone number, and the paragraphs a little lower, as planned. Nothing moved sideways, and no other size or color changed.", label:"What learners often find"},
      "The comparison is the important step. When you change one thing, it is easy to move another by accident, such as pushing a paragraph off its grid line. Printers compare proofs the same way, and so should you."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Approving a proof after a quick look","Read it in passes: words, size, folds, pictures, color"],["Judging color on a soft proof only","Ask for a hard or contract proof when color matters"],["Vague corrections like “fix the date”","Number each one: where, and what it should say"],["Asking for “some posters, good paper”","Send a full spec: quantity, size, colors, paper, bleed, finishing, deadline"],["Comparing quotes for different specs","Ask every shop to quote the same spec"]]}
    ]},
    {h:"Key words", body:[
      {terms:["proof-approval","soft-proof","hard-proof","contract-proof","press-check","print-spec"]},
      "Read more: Graphic Design and Print Production Fundamentals, Section 5.6 “Imposition”, explains why an imposed proof can differ from your own PDF."
    ]}
   ],
   try:[
    {id:"d1u11-l8-x1", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="90" y="8" width="160" height="144" stroke-width="2"/><rect class="d-inkf" x="104" y="22" width="100" height="12"/><rect class="d-softf" x="104" y="42" width="130" height="6"/><rect class="d-softf" x="104" y="54" width="110" height="6"/><rect class="d-sage" x="104" y="96" width="132" height="44" stroke-width="1.5"/><text class="s" x="112" y="114">☑ OK to print</text><path class="d-ink" d="M112 130 Q130 120 146 130 T182 128" stroke-width="1.5"/></svg>', alt:"A proof sheet with a headline and two lines of text. At the bottom, a box with a checked “OK to print” and a signature.", q:"What does it usually mean when you sign off (approve) a proof?", options:[
      {t:"You accept the job as shown, including mistakes you didn’t mark", ok:true, why:"After approval, errors that were in the proof are usually the customer’s responsibility."},
      {t:"The printer promises to fix any typo you find later, at no extra cost to you", why:"Most printers’ terms say the opposite for errors you approved."},
      {t:"You only confirm that you have received the email", why:"Signing off is approval to print."},
      {t:"The printer may now change the design", why:"Approval means print it as shown."}
    ]},
    {id:"d1u11-l8-x2", after:1, type:"match", q:"Match each kind of proof to what it is best for.", pairs:[
      ["Soft proof (PDF)","Checking words, layout and page order quickly","Fast and free, but screens can’t show printed color exactly."],
      ["Hard proof (printout)","Checking size, folds and feel","You can measure, fold and hold it."],
      ["Contract proof","Checking color against a standard","It is printed on a calibrated proofer to a color standard."],
      ["Press check","Approving color on the real press and paper","You see the first real sheets."]
    ]},
    {id:"d1u11-l8-x3", after:1, type:"mcq", q:"A bakery’s brochure has photos of its cakes, and the colors must look appetizing. Which proof is most useful for the colors?", options:[
      {t:"A contract proof", ok:true, why:"It is made to a color standard, so it shows the target color closely."},
      {t:"A soft proof on a phone", why:"Phone screens show color with light and vary a lot."},
      {t:"A printout from an office printer", why:"Office printers don’t match a press’s colors."},
      {t:"No proof; the photos looked fine on screen", why:"Color on paper often differs from the screen (lesson 4)."}
    ]},
    {id:"d1u11-l8-x4", after:2, type:"mcq", q:"Which correction note is the clearest for a printer?", options:[
      {t:"“Back page, phone number: change 555 0173 to 555 0137”", ok:true, why:"It says where the problem is and exactly what it should say."},
      {t:"“The number is wrong somewhere, please fix it”", why:"The printer can’t know which number, or what it should be."},
      {t:"“Make the back page look better and more modern”", why:"That is a design request, not a correction a printer can follow."},
      {t:"“See my earlier email”", why:"Corrections should be complete in one place."}
    ]},
    {id:"d1u11-l8-x5", after:2, type:"order", q:"Put these passes for reading a proof in a sensible order.", items:[
      {t:"Read every word, name, number and date", why:"Words are the most common and costly errors."},
      {t:"Measure the size and check the edges", why:"Next, you check the physical size and the safe areas."},
      {t:"Fold it and check the page or panel order", why:"Then you check how it works in the hand."},
      {t:"Check the pictures and the color", why:"Last, you compare the look with what you expected."},
      {t:"Send numbered corrections, or sign off", why:"Do this only after all the passes."}
    ]},
    {id:"d1u11-l8-x6", after:5, type:"mcq", q:"What does “4/0” mean in a print spec?", options:[
      {t:"Full color on the front, nothing on the back", ok:true, why:"The first number is the front, the second the back: four inks, then none."},
      {t:"Four copies of the job, with no proofs sent before printing", why:"The numbers are inks, not copies."},
      {t:"Four pages, without a cover", why:"Page counts are written separately."},
      {t:"Black on both sides of the sheet", why:"That would be 1/1."}
    ]},
    {id:"d1u11-l8-x7", after:5, type:"spot", q:"Tap the items that are missing or too vague in this quote request.", ask:"are missing or too vague", parts:[
      "“Hi, please quote for ",
      {t:"some flyers", flag:true, why:"It doesn’t say how many. The quantity changes the price and maybe the printing method."},
      ", ",
      {t:"A5 (148 × 210 mm)", flag:false, why:"It gives a clear trim size."},
      ", ",
      {t:"good paper", flag:true, why:"Give a weight in gsm and a finish, such as 150 gsm silk."},
      ", ",
      {t:"4/4", flag:false, why:"It clearly means full color on both sides."},
      ", ",
      {t:"3 mm bleed in the PDF", flag:false, why:"It is clear: the printer knows the file includes bleed."},
      ", ",
      {t:"needed soon", flag:true, why:"Give a date: “ready by Friday, September 11”."},
      ". Thanks!”"
    ]},
    {id:"d1u11-l8-x8", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="20" y="10" width="140" height="90" stroke-width="2"/><text x="90" y="40" text-anchor="middle">Shop A</text><text class="s" x="90" y="62" text-anchor="middle">500 flyers, 115 gsm</text><text class="s" x="90" y="80" text-anchor="middle">4/0 · $95</text><rect class="d-panel" x="180" y="10" width="140" height="90" stroke-width="2"/><text x="250" y="40" text-anchor="middle">Shop B</text><text class="s" x="250" y="62" text-anchor="middle">500 flyers, 170 gsm</text><text class="s" x="250" y="80" text-anchor="middle">4/4 · $140</text><text class="s" x="170" y="122" text-anchor="middle">Two quotes</text></svg>', alt:"Two quotes. Shop A: 500 flyers, 115 gsm, 4/0, 95 dollars. Shop B: 500 flyers, 170 gsm, 4/4, 140 dollars.", q:"Ines compares these two quotes. What should she do before choosing?", options:[
      {t:"Ask both shops to quote the same spec", ok:true, why:"The quotes are for different paper and one or two printed sides, so the prices can’t be compared fairly."},
      {t:"Choose Shop A because it is cheaper", why:"Shop A quoted thinner paper, printed on one side only. It is a different job."},
      {t:"Choose Shop B because it is more expensive and so must be better", why:"Price alone doesn’t show quality; the specs differ."},
      {t:"Ask for 1,000 copies to get a lower price per copy", why:"She should print only what she needs; lesson 9 comes back to this."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Proofread something real", how:["Before you send your next notice, invitation or message to a group, read it in passes: names, numbers and dates first.","Ask someone to read it as well."]},
     {t:"Ask for a quote", how:["If you have a real print job coming, send your spec to two shops.","Compare what is included, not only the price."]},
     {t:"Reflect", how:["Which kind of proof would your starting poster need?","What do you usually miss when you check your own work?"]}
   ], proof:"Numbered corrections for a flyer proof, a print spec with a quote request, and two compared versions in the lab."},
   read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.6 “Imposition”", note:"Optional. Read the last part, on proofing imposed files."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, 5.6 Imposition", url:"https://opentextbc.ca/graphicdesign/chapter/5-6-imposition/"}]
  },
  /* ===================== LESSON 9 · Sustainable print choices ===================== */
  {id:"d1u11-l9", title:"Sustainable print choices", minutes:60,
   hook:{q:"A club wants its event flyer to have a smaller environmental impact. Which change usually makes the biggest difference?", options:["Printing only as many copies as will really be used","Adding a small leaf symbol and the words “eco-friendly”","Choosing a green background color"], answer:0,
     reveal:"**Printing only what will be used.** Every copy that ends up unread in a box used paper, ink, energy and transport for nothing. Paper choice matters too, and this lesson covers it. But a leaf symbol changes nothing about the flyer, and the words “eco-friendly” without proof are the kind of claim regulators warn against. This lesson is about real choices and honest words."},
   goals:[
    "Reduce waste by planning quantity, size and print method",
    "Explain recycled paper and the FSC and PEFC certifications, including their limits",
    "Choose finishes with recycling in mind",
    "Write honest environmental claims and spot greenwashing"
   ],
   learn:[
    {h:"The greenest copy is the one you don’t waste", body:[
      {lead:"Print uses wood fiber, water, energy, ink and transport. Some of that is the cost of being useful."},
      "A poster that brings people to a market does its job. A box of 300 leftover flyers in a cupboard does nothing, and it has the same impact as 300 useful ones. So the first sustainable choice is not a kind of paper. It is the number of copies, and whether paper is the right medium at all.",
      "Ask three questions before any print job:",
      {ol:["**Does this need to be on paper?** A notice for people who walk past, yes. A schedule that changes every week may be better online, with one printed sign that points to it.","**How many will really be used?** Count the places and people, then add a few spares.","**Will it still be useful later?** Dates and prices make leftovers useless. A flyer that says “every Saturday” can be used for months."]}
    ]},
    {h:"Print less, waste less", body:[
      "**Quantity.** Offset printing makes extra copies cheap (lesson 1), which tempts people to order “a few hundred more, just in case”. Digital printing makes short runs affordable, so you can print 100 now and 100 more next month if you need them. Printing in small batches when they are needed is called **[[print-on-demand|print on demand]]**.",
      "**Size.** Sizes that fit the press sheet waste less paper. Two A5 flyers fit exactly on one A4 sheet, and four on A3. An odd size, such as 160 × 160 mm, may leave large offcuts. Ask the printer which sizes fit their sheets best.",
      {fig:'<svg viewBox="0 0 340 180"><rect class="d-panel" x="20" y="10" width="116" height="160" stroke-width="2"/><rect class="d-sage" x="28" y="18" width="100" height="70" stroke-width="1.5"/><rect class="d-sage" x="28" y="92" width="100" height="70" stroke-width="1.5"/><text class="s" x="78" y="58" text-anchor="middle">A5</text><text class="s" x="78" y="132" text-anchor="middle">A5</text><rect class="d-panel" x="200" y="10" width="116" height="160" stroke-width="2"/><rect class="d-rose" x="212" y="26" width="92" height="92" stroke-width="1.5"/><text class="s" x="258" y="76" text-anchor="middle">160 × 160</text><text class="s" x="258" y="146" text-anchor="middle">offcut</text></svg>', alt:"Two A4 sheets. On the left, two A5 flyers fill the sheet with almost no waste. On the right, one square 160 by 160 millimeter flyer leaves a large unused strip, labeled offcut.", cap:"A size that fits the sheet wastes less paper."},
      "**Design.** A design with a white background usually uses less ink than one with a full-color background, and it needs no bleed, so less is cut away. Don’t treat this as a rule: a strong design that gets read is worth its ink. But when the choice is close, the lighter design is the lighter footprint."
    ]},
    {h:"Count before you print", body:[
      {h:"Your turn 1"},
      "Plan the quantity for the night market posters from lesson 1. The committee first said “1,000, to be safe”.",
      {ol:["List where the posters will go: stores, notice boards, lampposts (if allowed), the market itself. Estimate a number for each place.","Add spares: about 10%.","Decide the print method for that number (lesson 1).","Write one sentence to the committee explaining your number."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Stores on the main street: 40. Cafés and the library: 15. Notice boards: 20. Bus shelters with community boards: 10. The market entrances: 6. Total: 91.\nSpares, about 10%: 9. Order: 100.\nMethod: a copy shop’s digital press.\nTo the committee: “We can place about 90 posters, so 100 is enough; we can print more in a day if we find new places.”", label:"Model plan"},
      "Your numbers will be different. The point is the method: count real places, add a small margin, and use a print method that lets you reorder quickly."
    ]},
    {h:"Paper: recycled and certified", body:[
      "**Recycled paper** is made partly or fully from used paper. **[[recycled-content|Recycled content]]** is the share of recycled fiber in it, often split into **post-consumer** (paper people used and recycled) and **pre-consumer** (offcuts from mills and printers). Recycled paper keeps fibers in use and reduces the demand for new wood. Fibers get shorter each time they are recycled, so the system always needs some new fiber too.",
      "**Certified paper** comes from forests and supply chains checked by an independent organization. The two largest systems are:",
      {list:[
        "**[[fsc-certification|FSC]]** (Forest Stewardship Council), founded in 1993. Its labels are **FSC 100%** (all fiber from FSC-certified forests), **FSC Mix** (certified fiber mixed with recycled or controlled material) and **FSC Recycled** (all recycled fiber).",
        "**[[pefc-certification|PEFC]]** (Programme for the Endorsement of Forest Certification), founded in 1999 and based in Geneva. It endorses national certification systems that meet its standards."
      ]},
      "Each company that handles the paper, from the forest to the printer, must be certified for the label to be valid. This is the **[[chain-of-custody|chain of custody]]**. So you can’t print an FSC or PEFC logo on your flyer just because you bought certified paper. The label must be applied under a valid chain-of-custody certificate, usually the printer’s, and it carries that company’s license code. Ask the printer.",
      {warn:"Certification lowers the risk that paper comes from badly managed forests, but it is not a guarantee. Environmental groups have criticized both systems for weak audits in some places. Treat a label as a good sign, not as proof of “zero impact”."}
    ]},
    {h:"Finishes and recycling", body:[
      "Some finishes make paper harder to recycle. Plastic lamination, glitter, and some foils and plastic coatings mix plastic or metal with the paper fibers. Many local recycling systems can’t separate them well.",
      "So use special finishes where they do a job, such as lamination on a menu that is wiped every day, and leave them off where they don’t, such as a one-day flyer. Plain coated and uncoated papers are both widely recyclable, but rules differ by place.",
      "You will also see **“eco” inks**, such as inks partly based on vegetable oils. Ask the printer what exactly the claim means, and don’t repeat it on your flyer unless you know it is true."
    ]},
    {h:"Honest words: avoiding greenwashing", body:[
      "**[[greenwashing|Greenwashing]]** means making something look better for the environment than it is, with vague words, irrelevant symbols or claims that can’t be backed up. It misleads people, and in more and more places it breaks the law.",
      {list:[
        "In the US, the Federal Trade Commission’s **Green Guides** say broad claims such as “green” or “eco-friendly” should be avoided, because they are hard or impossible to prove. Claims should be specific, such as “made from 30% recycled material”.",
        "In the European Union, Directive (EU) 2024/825 has applied since September 27, 2026. It targets generic claims such as “eco-friendly” that aren’t backed by recognized proof. It also bans sustainability labels that aren’t based on a certification scheme or set by public authorities.",
        "The same EU directive bans claims that a product has a neutral, reduced or positive effect on the climate because of carbon offsets. Elsewhere, regulators look closely at such claims, because offsets vary a lot in quality."
      ]},
      {table:[["Vague or risky","Specific and honest (if true)"],["“Eco-friendly flyer”","“Printed on 100% recycled paper”"],["A leaf symbol with no meaning","The FSC or PEFC label, printed by a certified printer with its license code"],["“Zero impact”","“Please pass this on or recycle it”"],["“Climate neutral printing”","Leave it out, or explain exactly what was measured and done"]]},
      {key:"Say exactly what is true, and nothing more."}
    ]},
    {h:"Spot the greenwashing", body:[
      {h:"Your turn 2"},
      "Judge each line from a printed brochure: **honest and specific**, **vague**, or **misleading**? Rewrite the vague and misleading ones. Assume the brochure is printed on 50% recycled paper, by a printer without FSC or PEFC certification.",
      {ol:["“This brochure is eco-friendly.”","“Printed on paper with 50% recycled content.”","An FSC logo the designer downloaded from the internet.","“100% sustainable.”","“Please recycle this brochure when you’re done.”"]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Vague. Rewrite: “Printed on paper with 50% recycled content.”\n2. Honest and specific.\n3. Misleading: the printer isn’t certified, so the logo can’t be used. Remove it.\n4. Misleading: nothing printed is 100% sustainable. Remove it, or give a specific fact.\n5. Honest. It asks for an action and claims nothing.", label:"Answers to Your turn 2"},
      "Notice that the honest version is shorter, and it is also easier to defend if someone asks."
    ]},
    {h:"A lighter flyer", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u11-l9-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a lighter flyer",
       prompt:"Make an A5 flyer for a repair café that fits two to an A4 sheet, needs no bleed, uses little ink and makes only honest claims. Then save.",
       text:"**A lighter flyer.**\n\nA repair café fixes broken things for free, so they don’t go to waste. Its flyer should match that idea.\n\n1. Under **Page and grid**, change **Format** to **A5 flyer**. Two A5 flyers fit on one A4 sheet with no waste.\n2. Use a **white background** with one or two colors, and no color touching the edges, so no bleed is needed.\n3. **Text:** “Repair Café”, “Bring something broken. We’ll fix it together.”, “Every first Saturday, 10 a.m.–1 p.m.” (no single date, so leftover flyers stay useful), “Oak Lane Community Hall”, “Free · Donations welcome”.\n4. Add one symbol, such as **Wrench** or **Light bulb**.\n5. At the bottom, add one honest line: “Please pass this flyer on when you’re done.” Don’t add an eco claim you can’t prove.\n\nMake sure **Grid** is on, and check that every text has a **✓** contrast badge.",
       rubric:["My flyer is A5 with a white background and nothing touching the edges","It has no single date, so leftovers stay useful","The first thing I notice is what the repair café does","It makes no vague eco claims","Every text passes the contrast check","I saved my flyer in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Format: A5 flyer, white background. Margin changed from the A5 default of 25 to 28 pt under Page and grid, for a little more white space (25 is fine too).\nTop: Wrench symbol, Size 56, #2F6F73. “Repair Café”: Zilla Slab 700, 40 pt, #1D3B3A (✓ 12.08 : 1).\n“Bring something broken. We’ll fix it together.”: Inter 600, 16 pt, #1D3B3A.\nA thin #2F6F73 line, then “Every first Saturday, 10 a.m.–1 p.m.” and “Oak Lane Community Hall”, Inter 400, 13 pt, #222222.\n“Free · Donations welcome”: Inter 700, 13 pt.\nBottom: “Please pass this flyer on when you’re done.” Inter 400, 10 pt, #444444 (✓ 9.74 : 1).", label:"Model answer to Your turn 3"},
      "This flyer uses little ink, has no bleed to cut away, fits the sheet exactly and stays useful for months. None of that needs a leaf symbol."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Ordering hundreds extra “to be safe”","Count real places and people, add about 10%, reprint if needed"],["Putting dates on materials meant to last","Use “every first Saturday” or a web address for dates"],["Printing a certification logo yourself","Ask a certified printer; the label needs their license code"],["“Eco-friendly” or “100% sustainable”","A specific true fact, or nothing"],["Laminating one-day flyers","Keep lamination for things that are wiped or used for a long time"]]}
    ]},
    {h:"Key words", body:[
      {terms:["print-on-demand","recycled-content","fsc-certification","pefc-certification","chain-of-custody","greenwashing"]},
      "Read more: the US Federal Trade Commission’s summary of the Green Guides explains honest environmental claims in plain words."
    ]}
   ],
   try:[
    {id:"d1u11-l9-x1", after:1, type:"mcq", q:"A theater group plans 2,000 programs for a show in a 600-seat hall that runs for three nights. What is the most sustainable change?", options:[
      {t:"Count the real audience and print close to that number", ok:true, why:"There are 1,800 seats at most, and not every seat sells. Printing near real demand avoids boxes of waste."},
      {t:"Keep the order at 2,000 copies, but switch to recycled paper", why:"Recycled paper helps, but hundreds of unused programs are still waste."},
      {t:"Add “eco-friendly” to the back cover", why:"A vague claim changes nothing and may mislead."},
      {t:"Print 3,000 because the price per copy falls", why:"A lower price per copy doesn’t make unused copies useful."}
    ]},
    {id:"d1u11-l9-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="20" y="10" width="116" height="150" stroke-width="2"/><rect class="d-sage" x="28" y="18" width="100" height="66" stroke-width="1.5"/><rect class="d-sage" x="28" y="88" width="100" height="66" stroke-width="1.5"/><text x="78" y="56" text-anchor="middle">A</text><rect class="d-panel" x="200" y="10" width="116" height="150" stroke-width="2"/><rect class="d-rose" x="212" y="22" width="92" height="92" stroke-width="1.5"/><text x="258" y="74" text-anchor="middle">B</text></svg>', alt:"Two sheets of the same size. Sheet A holds two flyers that fill it almost completely. Sheet B holds one square flyer that leaves a large empty strip.", q:"Which flyer size wastes less paper on this sheet?", options:[
      {t:"A", ok:true, why:"Two flyers fill the sheet, so almost nothing is cut away."},
      {t:"B", why:"The square size leaves a large offcut on every sheet."}
    ]},
    {id:"d1u11-l9-x3", after:4, type:"match", q:"Match each label to what it means.", pairs:[
      ["FSC 100%","All fiber comes from FSC-certified forests","The fiber is entirely from certified forests."],
      ["FSC Mix","Certified fiber mixed with recycled or controlled material","A mix of certified fiber with recycled or controlled material."],
      ["FSC Recycled","All fiber is recycled","It is made from 100% recycled fiber."],
      ["PEFC","An umbrella system that endorses national certification schemes","PEFC endorses national systems that meet its standards."]
    ]},
    {id:"d1u11-l9-x4", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-sage" x="6" y="30" width="60" height="40" rx="6" stroke-width="2"/><text class="s" x="36" y="54" text-anchor="middle">Forest ✓</text><rect class="d-sage" x="74" y="30" width="60" height="40" rx="6" stroke-width="2"/><text class="s" x="104" y="54" text-anchor="middle">Mill ✓</text><rect class="d-sage" x="142" y="30" width="60" height="40" rx="6" stroke-width="2"/><text class="s" x="172" y="54" text-anchor="middle">Seller ✓</text><rect class="d-rose" x="210" y="30" width="60" height="40" rx="6" stroke-width="2"/><text class="s" x="240" y="54" text-anchor="middle">Printer ✗</text><rect class="d-panel" x="278" y="30" width="56" height="40" rx="6" stroke-width="2"/><text class="s" x="306" y="54" text-anchor="middle">Flyer</text><text class="s" x="170" y="100" text-anchor="middle">✓ certified · ✗ not certified</text></svg>', alt:"A chain of five boxes from left to right: forest, certified; mill, certified; seller, certified; printer, not certified; flyer.", q:"Leila buys FSC-certified paper and asks a printer without FSC certification to print her flyers. May she print the FSC logo on them?", options:[
      {t:"No: the printer must be certified too", ok:true, why:"That is the chain of custody. The label needs the certified printer’s license code."},
      {t:"Yes: the paper is certified, so any printer can use the logo", why:"Certified paper alone isn’t enough; the chain of custody must be unbroken."},
      {t:"Yes, if she makes the logo small", why:"Size doesn’t matter; the right to use it does."},
      {t:"Yes, if she downloads the official logo file", why:"Using the logo needs a license, not just the file."}
    ]},
    {id:"d1u11-l9-x5", after:5, type:"sort", q:"Sort each finish: is it likely to make recycling harder, or not?", buckets:["Can make recycling harder","Usually fine to recycle"], items:[
      {t:"Plastic lamination", b:0, why:"A plastic film is bonded to the paper fibers."},
      {t:"Glitter", b:0, why:"Glitter is usually plastic or metal."},
      {t:"Plain uncoated paper", b:1, why:"It is widely recycled."},
      {t:"Plain coated (silk or gloss) paper", b:1, why:"Its mineral coating is widely accepted, though rules differ by place."},
      {t:"Some metallic foils", b:0, why:"Foil adds metal or plastic to the paper."}
    ]},
    {id:"d1u11-l9-x6", after:6, type:"mcq", q:"Which claim is the most honest and specific (if true)?", options:[
      {t:"“Printed on 60% post-consumer recycled paper”", ok:true, why:"It says exactly what is true and can be checked."},
      {t:"“An eco-friendly, planet-positive flyer”", why:"Broad claims like this are hard or impossible to prove."},
      {t:"“Zero environmental impact”", why:"Every printed item has some impact."},
      {t:"A green leaf symbol on its own, next to the club’s name", why:"A symbol with no meaning suggests a benefit without saying what it is."}
    ]},
    {id:"d1u11-l9-x7", after:6, type:"spot", q:"Tap the parts of this brochure footer that are greenwashing.", ask:"are greenwashing", parts:[
      {t:"100% sustainable", flag:true, why:"No printed item is 100% sustainable; the claim can’t be proven."},
      " · ",
      {t:"Printed on 50% recycled paper", flag:false, why:"It is specific, and true in this example."},
      " · ",
      {t:"Planet-friendly inks", flag:true, why:"It is vague: what is friendly about them, and compared with what?"},
      " · ",
      {t:"Please recycle", flag:false, why:"It is a request, not a claim."},
      " · ",
      {t:"Climate neutral (offset)", flag:true, why:"The EU bans product claims like this when they rest on offsets. This one also says nothing about what was measured or done."}
    ]},
    {id:"d1u11-l9-x8", after:6, type:"mcq", q:"From September 27, 2026, what does the EU Directive 2024/825 do about sustainability labels?", options:[
      {t:"It bans labels not based on a certification scheme or public authority", ok:true, why:"Self-made “eco” labels without a certification scheme behind them are no longer allowed."},
      {t:"It requires every printed item to carry an FSC label", why:"It doesn’t require any particular label."},
      {t:"It bans all paper flyers in the EU", why:"It is about claims and labels, not about paper."},
      {t:"It allows any sustainability label at all, as long as the label is printed in green", why:"The color of a label is irrelevant; its basis matters."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Claim check", how:["Look at three packages or flyers at home for environmental claims.","For each claim, ask: is it specific? Could someone check it?"]},
     {t:"Ask a printer", how:["Ask a local print shop whether they are FSC or PEFC certified, and which recycled papers they stock.","Note the answers for your next job."]},
     {t:"Reflect", how:["How many copies of your starting poster would really be used?","Which honest line could you add to it?"]}
   ], proof:"A counted quantity plan, rewritten claims for a brochure, and a saved A5 repair café flyer."},
   read:[{book:"gdppf", where:"Chapter 6 “Imaging”, Section 6.5 “Paper Basics”", note:"Optional background on paper, before you choose recycled or certified papers."}],
   sources:[{t:"US Federal Trade Commission: Environmental Claims, Summary of the Green Guides", url:"https://ftc.gov/business-guidance/resources/environmental-claims-summary-green-guides"}, {t:"European Commission: Directive (EU) 2024/825 on empowering consumers for the green transition", url:"https://transition-pathways.europa.eu/legislation/directive-eu-2024825-empowering-consumer-green-transition"}, {t:"FSC US: What do the FSC labels mean?", url:"https://us.fsc.org/what-is-fsc/what-do-the-fsc-labels-mean"}, {t:"Wikipedia: Programme for the Endorsement of Forest Certification", url:"https://en.wikipedia.org/wiki/Programme_for_the_Endorsement_of_Forest_Certification"}]
  },
  /* ===================== LESSON 10 · Practice: a print-ready poster plan ===================== */
  {id:"d1u11-l10", title:"Practice: a print plan for the poster", minutes:60,
   hook:{q:"You are about to make the night market poster from lesson 1 again. What should you settle first?", options:["The size, quantity, paper and print route, with the printer’s file guide","The typeface for the headline","The color of the moon symbol"], answer:0,
     reveal:"**The size, quantity, paper and route.** In print, these decide the page size, the bleed, the safe area and how colors and blacks must be set. Design choices come after them. In this lesson you write a print plan, test its colors and sizes, and check that its parts fit together. In lesson 11 you make the poster from it."},
   goals:[
    "Write a print plan: spec, file setup, route to PDF, proof and sustainable choices",
    "Test the plan’s colors and sizes in the Design Lab before building the poster",
    "Spot the choices in a print plan that don’t fit together"
   ],
   learn:[
    {h:"Everything from this unit", body:[
      {lead:"Print production is a chain of small decisions. Here they are in order."},
      {table:[["Lesson","Check"],["1 Posters and flyers","Readable from where people stand; right method for the quantity"],["2 Folds and booklets","Dummy made; pages in fours; nothing on a fold"],["3 Paper","Size and weight in gsm; coated or uncoated; grain"],["4 Color and black","Plain black for small text; rich black for big areas; ink under the limit"],["5 Bleed, trim, safe area","Bleed on every side; words inside the safe area"],["6 Preflight","Images, fonts, lines, small text, and every fact"],["7 PDF","The route and PDF version the printer asks for"],["8 Proofs and printers","A full spec; proof read in passes"],["9 Sustainability","Right quantity; honest claims"]]},
      "Not every check applies to every job. A one-sided poster has no folds, and lesson 2 doesn’t apply. The rest do."
    ]},
    {h:"Write the print plan", body:[
      {h:"Your turn 1"},
      "Write a print plan for the night market poster. The committee wants posters for store windows and notice boards, printed at a local copy shop. Decide each item yourself.",
      {ol:["**Spec:** quantity (count real places, lesson 9), size, colors (such as 4/0), paper (gsm and finish).","**File setup:** trim size, bleed, safe area, and which parts need bleed.","**Color and black:** which black for the background and for the small text.","**Route to PDF:** the shop’s template, the phone route or a layout app, and why.","**Proof:** which kind, and who will read it.","**Honest line:** one true sentence for the bottom of the poster, or none."]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Spec: 100 posters (about 90 places plus spares), A4, 4/0, 170 gsm silk, printed at a copy shop on a digital press.\nFile setup: trim 210 × 297 mm, 3 mm bleed (document 216 × 303 mm), safe area 5 mm. The dark background runs into the bleed; all words stay inside the safe area and the margins.\nColor and black: the background is a deep navy, not black, so no rich black is needed. Small text is white on navy, at least 12 pt and not thin. If any small text were black, it would be 100K.\nRoute: the copy shop’s A4 poster template, because the background needs bleed and the template has it. Backup: rebuild in Scribus on the library computer and export PDF/X-4.\nProof: a PDF proof, read in passes by me and one committee member; one hard copy taped to a store window to check from 3 m.\nHonest line: “Please take this poster down after August 21.” No eco claims.", label:"Model print plan"},
      "Your plan can choose differently, such as A3, white background and the phone route. What matters is that each choice fits the others: a dark background to the edges needs bleed, so it rules out the phone route."
    ]},
    {h:"Test the plan’s colors and sizes", body:[
      "Printers test colors before a long run. You can do the same quickly on screen: try your plan’s background, your headline and your smallest text before you build the whole poster. If something fails, it is cheap to change now.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u11-l10-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: test the plan’s colors and sizes",
       prompt:"Try the background color, the headline and the smallest text from your print plan on an A4 page. Check their contrast, write the ratios into your plan, and save.",
       text:"**Test the plan’s colors and sizes.**\n\nThis is a quick test, not the poster. You only need the page color and two lines of text.\n\n1. Set the page **Background** to the background color in your plan. (In the model plan it is a deep navy, #1F2A44.)\n2. Add a text block with the event name, “Night Market by the River”, in your planned headline typeface, size and color.\n3. Add a second text block with one line of details, such as “Street food from 30 stalls”, at the **smallest** size and in the color your plan allows.\n4. Select each text block and read its contrast under **Color**. Write both ratios into your plan.\n5. Tap **Squint test**. Can you still find the event name?\n6. If a color fails, change it here and in your plan. Then save.",
       rubric:["The page background is the color from my plan","I tried the headline and my smallest text at their planned sizes and colors","Both texts pass the contrast check","I wrote both ratios into my plan","I saved my test in the lab"]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Background: #1F2A44 (deep navy).\nHeadline: Bebas Neue 400, 64 pt, #F2B84B (✓ 7.97 : 1).\nSmallest text: Inter 400, 14 pt, #DCE3F0 (✓ 11.06 : 1).\nSquint test: the yellow headline is still the first thing I see.\nIn my plan: “Colors tested: headline 7.97 : 1, details 11.06 : 1. Smallest text 14 pt.”", label:"Example test"},
      "A light text color on a dark background often passes easily on screen. In print, ink spreads a little into thin white or light strokes, so the plan should also say “not thin”: a regular or bold weight, never light, for small light text on a dark background (lesson 6)."
    ]},
    {h:"Does the plan hang together?", body:[
      {h:"Your turn 3"},
      "A good plan is one where every choice fits the others. Three people from other groups wrote these short plans. Find the one choice in each that doesn’t fit, and write how to fix it.",
      {ol:["**Kofi’s bakery menu flyer:** A5, 4/0 on 150 gsm silk, 200 copies at a copy shop. A photo of bread fills the page to every edge. Route: export a PNG and make the PDF on his phone.","**Leila’s choir program:** saddle-stitched booklet, A5, 10 pages of content, so 10 pages printed. PDF/X-4 from Scribus.","**Tomás’s club poster:** A3, a large black background in plain 100K, the details in white at 7 pt in a light weight. Shop template with 3 mm bleed."]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. Kofi: the photo runs to every edge, so it needs bleed, and the phone route can’t make bleed. Use the shop’s template or a layout app, or give the flyer a white border.\n2. Leila: a saddle-stitched booklet has pages in fours. Ten pages of content need a 12-page booklet, with two pages for something useful, such as notes or thanks.\n3. Tomás: two problems. A large black area looks deeper in rich black, with the printer’s recipe. And 7 pt light white text on black is below this unit’s 8 pt limit and too thin: make it at least 8 pt, better 10 pt, in a regular or bold weight.", label:"Answers to Your turn 3"},
      "Each mistake comes from one lesson: bleed (lesson 5) and routes (lesson 7), pages in fours (lesson 2), and blacks and small text (lessons 4 and 6). That is why a plan is worth writing down: the problems show on paper, before anyone prints."
    ]},
    {h:"Key words", body:[
      {terms:["print-spec","print-bleed","print-safe-area","rich-black","print-ready-pdf"]}
    ]}
   ],
   try:[
    {id:"d1u11-l10-x1", after:0, type:"order", q:"Put the steps of a print job in order.", items:[
      {t:"Agree the spec and get the printer’s file guide", why:"Size, paper and bleed shape everything else."},
      {t:"Design inside the trim size, with bleed and a safe area", why:"You design within the job’s limits."},
      {t:"Preflight the file and check every fact", why:"Find problems before the printer does."},
      {t:"Make the PDF the printer asks for", why:"You make the right file, in the right version."},
      {t:"Read the proof in passes and sign off", why:"It is the last check before printing."}
    ]},
    {id:"d1u11-l10-x2", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 220"><rect class="d-rose" x="84" y="6" width="172" height="208" stroke-width="1"/><rect class="d-panel" x="92" y="14" width="156" height="192" stroke-width="0"/><rect class="d-lup" x="92" y="14" width="156" height="120" stroke-width="0"/><rect class="d-ink" x="92" y="14" width="156" height="192" stroke-width="1.5" stroke-dasharray="6 4"/><rect class="d-sage" x="102" y="24" width="136" height="172" stroke-width="1.5" stroke-dasharray="4 3" fill-opacity="0"/><rect class="d-inkf" x="110" y="146" width="110" height="14"/><rect class="d-softf" x="110" y="168" width="100" height="6"/><rect class="d-inkf" x="96" y="196" width="90" height="7"/></svg>', alt:"A poster with its bleed band, dashed trim line and green safe area. A blue picture fills the top part up to the trim line but not into the bleed. A headline and a line of text are inside the safe area. A dark line of text at the very bottom is outside the safe area, next to the trim.", q:"This poster is about to go to print. Which two problems must be fixed?", options:[
      {t:"Picture not in the bleed; bottom line outside the safe area", ok:true, why:"The picture needs to run into the bleed, and the words must move inside the green line."},
      {t:"The headline is too big for an A4 poster, and the picture is far too blue", why:"Those are design choices, not print problems."},
      {t:"The poster has bleed, and it should not", why:"Bleed is needed when color touches the edge."},
      {t:"The safe area is too far from the trim", why:"A few millimeters inside the trim is normal."}
    ]},
    {id:"d1u11-l10-x3", after:0, type:"match", q:"Match each problem to the fix this unit taught.", pairs:[
      ["A white line along one edge after cutting","Extend the color 3 mm into the bleed","Lesson 5: bleed."],
      ["Small text with colored, blurry edges","Set small text in plain black (100K)","Lesson 4 taught this fix for misregistration."],
      ["A blurry photo on a big poster","Check its effective resolution at print size","Lesson 6 taught this check, as part of preflight."],
      ["A booklet with 10 pages of content","Plan 12 pages","Lesson 2: pages come in fours."],
      ["Boxes of unused flyers","Count real places, add about 10%","Lesson 9: print what will be used."]
    ]},
    {id:"d1u11-l10-x4", after:1, type:"number", q:"An A3 poster is 297 × 420 mm. With 3 mm bleed, how tall is the document, in millimeters?", answer:426, tol:0, unit:"mm", why:"420 + 3 + 3 = 426 mm.", wrongs:[{v:423, tol:0, why:"Add the bleed at the top and at the bottom."}, {v:303, tol:0, why:"That is the width with bleed. The question asks for the height."}]},
    {id:"d1u11-l10-x5", after:2, type:"sort", q:"Where does each item belong: in the print file, or in your message to the printer?", buckets:["In the print file","In the message"], items:[
      {t:"3 mm bleed", b:0, why:"The bleed must be part of the PDF."},
      {t:"Embedded fonts", b:0, why:"Fonts are embedded in the PDF."},
      {t:"Quantity: 100 copies", b:1, why:"Quantity is part of the spec in your message."},
      {t:"Paper: 170 gsm silk", b:1, why:"Paper is part of the spec."},
      {t:"Deadline and delivery", b:1, why:"The printer needs it in the order, not on the poster."},
      {t:"Words inside the safe area", b:0, why:"That is a property of the design itself."}
    ]},
    {id:"d1u11-l10-x6", after:2, type:"mcq", q:"Your final poster has a dark background that fills the page. Which route to a print file fits it?", options:[
      {t:"The shop’s template or a layout app, so the PDF has bleed", ok:true, why:"Color to the edges needs bleed, which the phone route can’t make."},
      {t:"The phone route: export a PNG and print it to PDF", why:"That PDF has no bleed, and the phone may shrink the design."},
      {t:"Rename the PNG to .pdf", why:"Renaming doesn’t make a PDF."},
      {t:"Send the Design Lab link to the printer so they can open the design", why:"Printers need a print file, not a link to an editor."}
    ]},
    {id:"d1u11-l10-x7", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="30" y="10" width="110" height="150" stroke-width="2"/><rect class="d-softf" x="44" y="60" width="82" height="7"/><rect class="d-softf" x="44" y="72" width="82" height="7"/><rect class="d-softf" x="44" y="84" width="82" height="7"/><rect class="d-softf" x="44" y="96" width="82" height="7"/><rect class="d-softf" x="44" y="108" width="82" height="7"/><text x="85" y="182" text-anchor="middle">A</text><rect class="d-lup" x="200" y="10" width="110" height="150" stroke-width="2"/><rect class="d-inkf" x="212" y="30" width="84" height="24"/><rect class="d-inkf" x="212" y="62" width="64" height="10"/><rect class="d-panel" x="212" y="96" width="80" height="6" stroke-width="0"/><rect class="d-panel" x="212" y="108" width="70" height="6" stroke-width="0"/><text x="255" y="182" text-anchor="middle">B</text></svg>', alt:"Two poster thumbnails. A is white with five equal gray lines in the middle. B has a colored background to the edges, a large dark headline, a medium date line and two small light lines.", q:"Which poster will be read from farther away?", options:[
      {t:"A", why:"Five equal lines give nothing to read first from a distance."},
      {t:"B", ok:true, why:"One large headline and a clear date can be read from steps away."}
    ]},
    {id:"d1u11-l10-x8", after:2, type:"mcq", q:"Which line is best for the bottom of the night market poster?", options:[
      {t:"“Please take this poster down after August 21”", ok:true, why:"It is a useful, honest request that keeps old posters from becoming litter."},
      {t:"“This poster is 100% eco-friendly”", why:"It is a vague claim that can’t be proven."},
      {t:"“Printer: 100 copies, 170 gsm, 3 mm bleed”", why:"Notes to the printer go in your message, not on the poster."},
      {t:"A small leaf symbol with no words, in the corner of the poster", why:"It suggests an environmental benefit without saying what it is."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A real print job", how:["Choose one real thing to print: a notice for your building, a club flyer or a card for a friend’s business.","Write its print plan with the six items from Your turn 1, and get one quote."]},
     {t:"Keep your checklist", how:["Make one page of notes with the checks from the first table in this lesson.","Keep it with your design files for the next job."]},
     {t:"Reflect", how:["Which choice in your plan was the hardest to make?","Which lesson would you reread before a real print job?"]}
   ], proof:"A print plan for the night market poster, a saved color and size test, and your answers about three plans."},
   read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.8 “Summary”", note:"Optional. A short review of preparing files for print."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, Chapter 5 Pre-press", url:"https://opentextbc.ca/graphicdesign/chapter/5-8-summary/"}]
  },
  {id:"d1u11-l11", title:"Practice: the print-ready poster", minutes:65,
   hook:{q:"Your print plan is ready. When you make the poster again, where does the note to the printer go?", options:["In your message to the copy shop, with the plan","In small text at the bottom of the poster","In the bleed, where it will be cut off"], answer:0,
     reveal:"**In your message to the copy shop.** The poster is for the people who read it, and every copy carries whatever is on it. The spec and your notes go to the printer separately. In this lesson you make the poster again from your plan, preflight it, test it at real size, compare it with your starting version and write the message to the printer."},
   goals:[
    "Make the poster again, ready for print, in the Design Lab",
    "Preflight the final poster and test it at real size",
    "Compare it with your starting version and write a clear message to the printer"
   ],
   learn:[
    {h:"Make the poster again", body:[
      "Now return to the task from the start of this unit, with your plan from lesson 10 beside you. The lab will show your starting version with this one.",
      {h:"Your turn 1"},
      {lab:"design", tool:"poster", task:"d1u11-l1-s0-after", start:"poster-messy", textLabel:"Your brief", t:"Final task: a poster for print",
       prompt:"Make the night market poster again, ready for print, using your plan. Check it with Bleed and trim and Safe area. Then save, and compare it with your starting version.",
       text:"**Final task: a poster for print.**\n\nThis is the same task as in lesson 1. The committee of a riverside night market wants posters for store windows and notice boards, printed at a local copy shop. The page opens as the same flat A4 poster.\n\n**Text:** Night Market by the River · Friday, August 21 · 6 p.m. to 11 p.m. · Riverside Park, East Gate · Street food from 30 stalls · Live music and a lantern walk · Free entry · Everyone welcome\n\n**Use your print plan from lesson 10.**\n1. Turn on **Bleed and trim** and **Safe area** (a pressed button is already on). Make sure **Grid** is on.\n2. Make the event name and the date readable from a few steps away.\n3. If color reaches the edges, let it fill the page to every edge (the lab fills the bleed with the page Background).\n4. Keep every word inside the green safe line and inside your margins.\n5. Check that every text has a **✓** contrast badge.\n6. This time, the note to the printer goes in your plan and your message, not on the poster.\n\nThe lab shows your starting version and this one together.",
       rubric:["The event name and date can be read from a few steps away","Color that touches the edges fills them, with no white gaps","Every word is inside the safe area","Every text passes the contrast check","The poster carries no note to the printer and no vague eco claim","I saved my poster in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {fig:'<svg viewBox="0 0 340 260"><rect class="d-rose" x="74" y="4" width="192" height="252" stroke-width="1"/><rect class="d-inkf" x="80" y="10" width="180" height="240"/><rect class="d-ink" x="80" y="10" width="180" height="240" stroke-width="1.5" stroke-dasharray="6 4"/><rect class="d-sage" x="88" y="18" width="164" height="224" stroke-width="1.5" stroke-dasharray="4 3" fill-opacity="0"/><circle class="d-gold" cx="226" cy="48" r="14" stroke-width="2"/><rect class="d-gold" x="98" y="78" width="140" height="22" stroke-width="0"/><rect class="d-gold" x="98" y="104" width="120" height="22" stroke-width="0"/><rect class="d-panel" x="98" y="140" width="110" height="10" stroke-width="0"/><rect class="d-panel" x="98" y="156" width="90" height="10" stroke-width="0"/><rect class="d-softf" x="98" y="180" width="130" height="6"/><rect class="d-softf" x="98" y="192" width="120" height="6"/><rect class="d-softf" x="98" y="204" width="80" height="6"/><rect class="d-panel" x="98" y="222" width="70" height="8" stroke-width="0"/></svg>', alt:"A model A4 poster with its bleed band, dashed trim line and green safe area. The background is dark and runs into the bleed. A round moon symbol at the top right. A two-line headline in a warm yellow, then two light lines for the date and time, three smaller lines of details and a short line at the bottom. All text is inside the safe area and left-aligned.", cap:"A model: a dark background into the bleed, one strong headline, all words inside the safe area."},
      {ex:"Background: #1F2A44 (deep navy), filling the page and the bleed.\nMoon symbol: Size 72, #F2B84B, top right inside the safe area.\n“Night Market by the River”: Bebas Neue 400, 64 pt, #F2B84B (✓ 7.97 : 1), two lines, left-aligned at the margin.\n“Friday, August 21 · 6 p.m. to 11 p.m.”: Inter 700, 26 pt, white (✓ 14.26 : 1).\n“Riverside Park, East Gate”: Inter 600, 18 pt, white.\nDetails: Inter 400, 14 pt, #DCE3F0 (✓ 11.06 : 1).\n“Free entry · Everyone welcome”: Inter 700, 16 pt, #F2B84B.\nAll words at least 36 pt from the trim.", label:"Model answer to Your turn 1"},
      "The starting poster had seven lines of the same size in the middle of a white page. The final one leads with the name and date, uses its color to the edges with bleed, and keeps every word safe from the cut."
    ]},
    {h:"Preflight and a real-size test", body:[
      {h:"Your turn 2"},
      "Check your final poster as a printer would, then test it the way people will see it.",
      {ol:["**Preflight:** go through the checklist from lesson 6 for your poster: size, images, fonts, color, lines and small text, edges, and every fact (is August 21 really a Friday in your plan’s year? If not, note it for the committee).","**Test:** tap **⤓ PNG** and look at the image at real size on a screen, or print it on a home printer, from three steps away. What can you read?","**Fix** anything you found in the lab, and save again."]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Preflight: the poster is A4, and the background runs into the bleed. There are no photos. The lab fonts are open fonts, so embedding is allowed. There is no small text in black, and every word is inside the safe area. The date: I checked a calendar for the year of the market. If August 21 isn’t a Friday that year, the committee must fix the day or the date.\nTest: from three steps, I could read the name, the date and the time. The details needed a closer look, as planned.\nFixed: nothing in the file. One question for the committee about the date.", label:"Example preflight"},
      "Some findings are yours to fix in the file, such as a word too near the trim. Others belong to the client, such as a wrong date. A printer would send those back as questions, and so should you."
    ]},
    {h:"Compare, and write to the printer", body:[
      {h:"Your turn 3"},
      "Look back at where you started, then write the message that would go with the file.",
      {ol:["**Compare:** in the Design Lab, open the comparison with your starting poster and drag the wipe slider.","**Write** three sentences: what changed most, why it is better for print, and what you would do next for a real job.","**Write the message** to the copy shop: the spec from your plan, what file you will send, the proof you want, the date you need the posters by, and one question you would ask them. Remember the note you put on your starting poster? This is where it belongs."]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Compare: the start was a white page with seven equal lines and a note to the printer at the bottom. The final poster has one big headline, the date second, and a dark background to the edges.\nWhy it is better for print: the color runs into the bleed, so no white edges after cutting, and every word is safe from the cut.\nNext: rebuild it in the copy shop’s template with 3 mm bleed, ask for a PDF proof, and order 100.", label:"Example comparison"},
      {ex:"Hello, we would like 100 A4 posters, 4/0, on 170 gsm silk. I will send a PDF made from your A4 poster template, with 3 mm bleed. Please send a PDF proof first; two of us will check it. We need the posters by August 14. Can you print 100 on silk by then, and what would it cost?", label:"Example message to the printer"},
      "If your first poster already did some of this well, that is good news: it shows what you knew before. Note what you learned in this unit that you didn’t know then."
    ]},
    {h:"Where to go next", body:[
      "You can now plan a print job from the first idea to a stack of paper. You can choose the method, the size and the paper. You can set colors, blacks, bleed and the safe area. And you can preflight a file, make the PDF, read the proof and order an honest quantity.",
      {list:[
        "**For your next real job,** start with the printer’s file guide and template, then design.",
        "**For multi-page work,** such as booklets and programs, Scribus is the free tool to learn (needs a computer). Its manual on FLOSS Manuals is a good start.",
        "**For screens,** Unit 12 takes the same care to apps and websites, where the page has no fixed size at all."
      ]},
      {key:"Print rewards planning: decide the job first, design inside it, and check everything before the press runs."}
    ]},
    {h:"Key words", body:[
      {terms:["print-spec","print-bleed","print-safe-area","preflight","print-ready-pdf","proof-approval"]}
    ]}
   ],
   try:[
    {id:"d1u11-l11-x1", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 200"><rect class="d-rose" x="26" y="6" width="128" height="170" stroke-width="1"/><rect class="d-inkf" x="26" y="6" width="128" height="170"/><rect class="d-ink" x="32" y="12" width="116" height="158" stroke-width="1.5" stroke-dasharray="6 4"/><rect class="d-sage" x="40" y="20" width="100" height="142" stroke-width="1.5" stroke-dasharray="4 3" fill-opacity="0"/><rect class="d-gold" x="46" y="34" width="80" height="16" stroke-width="0"/><rect class="d-panel" x="46" y="58" width="60" height="8" stroke-width="0"/><rect class="d-panel" x="46" y="140" width="70" height="6" stroke-width="0"/><text x="90" y="194" text-anchor="middle">A</text><rect class="d-rose" x="186" y="6" width="128" height="170" stroke-width="1"/><rect class="d-inkf" x="192" y="12" width="116" height="158"/><rect class="d-ink" x="192" y="12" width="116" height="158" stroke-width="1.5" stroke-dasharray="6 4"/><rect class="d-sage" x="200" y="20" width="100" height="142" stroke-width="1.5" stroke-dasharray="4 3" fill-opacity="0"/><rect class="d-gold" x="206" y="34" width="80" height="16" stroke-width="0"/><rect class="d-panel" x="206" y="58" width="60" height="8" stroke-width="0"/><rect class="d-panel" x="206" y="140" width="70" height="6" stroke-width="0"/><text x="250" y="194" text-anchor="middle">B</text></svg>', alt:"Two dark posters shown with their bleed band, dashed trim line and green safe line. In A, the dark background covers the bleed band too. In B, the dark background stops at the trim line, and the pink bleed band shows around it. The text is the same in both, inside the safe line.", q:"Which final poster is ready for a copy shop that cuts after printing?", options:[
      {t:"A", ok:true, why:"The dark background runs into the bleed, so a small shift in the cut leaves no white edge."},
      {t:"B", why:"The background stops at the trim, so a cut a little outside it leaves a thin white edge."}
    ]},
    {id:"d1u11-l11-x2", after:1, type:"mcq", q:"The model poster uses a deep navy background, not black. Why does that make the job simpler?", options:[
      {t:"No rich black recipe is needed", ok:true, why:"Only large black areas raise the plain or rich black question."},
      {t:"Navy needs no bleed, because only black backgrounds that touch the edge need it", why:"Any color that touches the edge needs bleed."},
      {t:"Navy uses less ink than a white background", why:"A white background uses no ink at all; it is the paper."},
      {t:"Copy shops can’t print large black areas evenly on a digital press", why:"They can; it is a question of which black."}
    ]},
    {id:"d1u11-l11-x3", after:1, type:"number", q:"An A4 poster is 595 pt wide. Every word must stay at least 36 pt from the trim on both sides. How wide, in points, is the space left for words?", answer:523, tol:0, unit:"pt", why:"595 − 36 − 36 = 523 pt.", wrongs:[{v:559, tol:0, why:"Take 36 pt from both the left and the right side."}, {v:631, tol:0, why:"The safe area is inside the page, so subtract."}]},
    {id:"d1u11-l11-x4", after:3, type:"sort", q:"You preflight the final poster. Is each finding yours to fix in the file, or a question for the committee?", buckets:["Fix in the file","Ask the committee"], items:[
      {t:"A word 2 mm from the trim", b:0, why:"Move it inside the safe area."},
      {t:"A line of details at 7 pt", b:0, why:"Raise it to 8 pt or more."},
      {t:"A 0.1 pt line under the headline", b:0, why:"Make it at least 0.25 pt, or remove it."},
      {t:"August 21 isn’t a Friday in the market’s year", b:1, why:"Only the committee knows which is right, the day or the date."},
      {t:"The park’s name is spelled two different ways in their text", b:1, why:"Ask which spelling is correct."}
    ]},
    {id:"d1u11-l11-x5", after:3, type:"match", q:"Match each check to the way you did it in this lesson.", pairs:[
      ["Words safe from the cut","The green safe line in Bleed and trim","The lab draws the safe area for you."],
      ["Readable from a few steps away","A real-size print or PNG, seen from three steps","Real size at the real distance is the honest test."],
      ["Text color readable on its background","The contrast check under Color","The lab shows the ratio for each text."],
      ["The date is right","A calendar for the market’s year","Software can’t check facts."]
    ]},
    {id:"d1u11-l11-x6", after:5, type:"mcq", q:"Which message to the copy shop gives them what they need?", options:[
      {t:"“100 A4 posters, 4/0 on 170 gsm silk. PDF with 3 mm bleed attached. Please send a PDF proof. We need them by August 14.”", ok:true, why:"It gives the full spec: quantity, size, colors, paper, file, proof and deadline."},
      {t:"“Hello! Please print our night market poster nicely, on good paper, in your usual poster size, as soon as you can. Thank you so much for your help.”", why:"It gives no quantity, size or paper, and no real deadline."},
      {t:"“A4, 170 gsm silk, PDF attached, by August 14.”", why:"It is missing the quantity and the proof."},
      {t:"“100 posters, file attached. Thanks!”", why:"It is missing the size, the paper and the deadline."}
    ]},
    {id:"d1u11-l11-x7", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 220"><rect class="d-panel" x="100" y="8" width="140" height="196" stroke-width="2"/><rect class="d-softf" x="125" y="40" width="90" height="8"/><rect class="d-softf" x="125" y="56" width="90" height="8"/><rect class="d-softf" x="125" y="72" width="90" height="8"/><rect class="d-softf" x="125" y="88" width="90" height="8"/><rect class="d-softf" x="125" y="104" width="90" height="8"/><rect class="d-softf" x="125" y="120" width="90" height="8"/><rect class="d-rose" x="112" y="176" width="116" height="16" stroke-width="1.5"/><text class="s" x="170" y="188" text-anchor="middle">Note to the printer…</text></svg>', alt:"A starting poster: six equal gray lines in the middle of a white page and, at the bottom, a highlighted small line that begins “Note to the printer”.", q:"Your starting poster had a note to the printer at the bottom. Why is that a problem?", options:[
      {t:"Every printed copy would show it to the public", ok:true, why:"Anything in the artwork is printed. Notes go in the message."},
      {t:"Printers never read the bottom of a page, so they would miss the note completely", why:"They may read it, but it would still be printed on every copy."},
      {t:"Text at the bottom of a poster always falls in the bleed and is cut off", why:"Not always; it is still the wrong place for a note."},
      {t:"Copy shops charge extra for every line of text on a poster", why:"Prices don’t depend on the number of lines."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Send a real message", how:["Take the real print job from lesson 10, or another one.","Write the message to the printer with the full spec, and ask one shop for a quote."]},
     {t:"Test at real size", how:["Print one thing you designed on a home printer, or show it at real size on a screen.","Look at it from where people will stand. Note one thing you would change."]},
     {t:"Reflect", how:["Which lesson in this unit changed your poster the most?","Which part of print production would you like to learn more about?"]}
   ], proof:"Your final poster saved in the lab, a preflight list, your comparison notes and a message to the printer."},
   read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.8 “Summary”", note:"Optional. A short review of preparing files for print."}],
   sources:[{t:"Graphic Design and Print Production Fundamentals, Chapter 5 Pre-press", url:"https://opentextbc.ca/graphicdesign/chapter/5-8-summary/"}]
  },
  ],
  cpBank:[
   {id:"d1u11-cp01", lesson:"d1u11-l1", level:2, q:"A choir needs 40 flyers on good paper by the weekend. Which printing method usually fits best?", options:[
     {t:"A copy shop’s digital press", ok:true, why:"No plates or setup, so a short run is quick and affordable."},
     {t:"An offset press", why:"Plates and setup make 40 copies very expensive per copy."},
     {t:"A large-format inkjet printer for banners", why:"Banner printers suit very large single prints, not 40 flyers."},
     {t:"An office printer with thin copy paper, printed one by one at work", why:"It may work, but “good paper” and a deadline point to a copy shop."}
   ]},
   {id:"d1u11-cp02", lesson:"d1u11-l2", level:2, q:"In a 12-page saddle-stitched booklet, which page is printed on the same side of the sheet as page 1?", options:[
     {t:"Page 12", ok:true, why:"The pages on one side of a sheet add up to 13 (12 + 1)."},
     {t:"Page 2", why:"Page 2 is on the back of page 1, on the other side of the sheet."},
     {t:"Page 6", why:"6 + 1 is 7, not 13."},
     {t:"Page 11", why:"11 is printed beside page 2 (2 + 11 = 13)."}
   ]},
   {id:"d1u11-cp03", lesson:"d1u11-l3", level:2, q:"A US shop offers 100 lb text and 80 lb cover. Which paper is heavier per square meter? (Text × 1.48, Cover × 2.70)", options:[
     {t:"80 lb cover (about 216 gsm)", ok:true, why:"80 × 2.70 ≈ 216 gsm, against 100 × 1.48 ≈ 148 gsm for the text paper."},
     {t:"100 lb text (about 148 gsm)", why:"The bigger number is the lighter paper here, because the basic sizes differ."},
     {t:"They weigh exactly the same per square meter", why:"The pound numbers use different basic sizes."},
     {t:"It can’t be worked out without a sample", why:"The conversion factors give the grammage."}
   ]},
   {id:"d1u11-cp04", lesson:"d1u11-l4", level:2, q:"A poster has a full black background, a 9 pt line of small print and a large white headline. How should the blacks be set?", options:[
     {t:"Background in rich black; the 9 pt text in plain 100K", ok:true, why:"Rich black looks deep in big areas; small text must be one ink so it stays sharp."},
     {t:"Everything in rich black, including the 9 pt text", why:"Small text in four inks can show colored, blurry edges."},
     {t:"Everything in C100 M100 Y100 K100", why:"400% ink is far over any printer’s limit."},
     {t:"Everything in plain 100K, including the large background", why:"Large areas in 100K often look washed-out gray."}
   ]},
   {id:"d1u11-cp05", lesson:"d1u11-l5", level:2, q:"A postcard is 148 × 105 mm with 3 mm bleed. What size is the document with bleed?", options:[
     {t:"154 × 111 mm", ok:true, why:"Add 3 mm on each side: 148 + 6 and 105 + 6."},
     {t:"151 × 108 mm", why:"That adds the bleed on one side only."},
     {t:"148 × 105 mm", why:"That is the trim size, without bleed."},
     {t:"142 × 99 mm", why:"Bleed makes the document bigger, not smaller."}
   ]},
   {id:"d1u11-cp06", lesson:"d1u11-l5", level:3, q:"Sami’s business card has a phone number 1.5 mm from the bottom edge. What will the printer most likely say?", options:[
     {t:"Move it inside the safe area", ok:true, why:"The cut can move, so important text needs a safe margin."},
     {t:"Add bleed under the phone number", why:"Bleed is for color that touches the edge, not for text."},
     {t:"Make the phone number bigger", why:"Bigger text near the edge is even more likely to be cut."},
     {t:"Nothing; text may go anywhere on a business card", why:"Small cards need the safe area most."}
   ]},
   {id:"d1u11-cp07", lesson:"d1u11-l6", level:2, q:"A photo 1800 pixels wide is placed 6 inches wide in a flyer. What is its effective resolution, and is it enough for close reading?", options:[
     {t:"300 ppi; yes", ok:true, why:"1800 ÷ 6 = 300 ppi, the common target for print read up close."},
     {t:"150 ppi; no", why:"That would be at 12 inches wide."},
     {t:"10,800 ppi; far too much", why:"You multiplied. Divide pixels by inches."},
     {t:"72 ppi; no, because the file says 72", why:"The ppi number stored in a file means little; the printed size matters."}
   ]},
   {id:"d1u11-cp08", lesson:"d1u11-l7", level:2, q:"A printer asks for PDF/X-1a. What must be true of your PDF?", options:[
     {t:"CMYK and spot only, fonts embedded, no live transparency", ok:true, why:"Those are the main rules of PDF/X-1a."},
     {t:"Screen colors with their profiles, and live transparency kept", why:"That describes PDF/X-4."},
     {t:"Tagged for screen readers, for long-term archiving", why:"That describes PDF/UA and PDF/A, not PDF/X."},
     {t:"Fonts left out, so the printer can choose its own", why:"Every PDF/X must embed its fonts."}
   ]},
   {id:"d1u11-cp09", lesson:"d1u11-l8", level:3, q:"You approved a proof with “Saturday, June 31” on it, and 1,000 flyers were printed. What usually happens?", options:[
     {t:"You pay for the reprint: the error was in the approved proof", ok:true, why:"After sign-off, mistakes in the approved proof are usually the customer’s."},
     {t:"The printer pays, because printers must check every date and fact", why:"Printers check the file, not the facts in it."},
     {t:"Nobody pays, because June dates are often confused", why:"The flyers are still wrong."},
     {t:"The preflight software would have stopped the job", why:"Software can’t know that June has 30 days in a design."}
   ]},
   {id:"d1u11-cp10", lesson:"d1u11-l9", level:2, q:"Which sentence on a flyer is an honest environmental claim (if true)?", options:[
     {t:"“Printed on 100% recycled paper”", ok:true, why:"It is specific, and people can check it."},
     {t:"“A green, planet-friendly flyer”", why:"Broad claims like this are hard or impossible to prove."},
     {t:"An FSC logo added by the designer, without a certified printer", why:"The label needs an unbroken chain of custody and the printer’s license code."},
     {t:"“Zero environmental impact”", why:"Every printed item has some impact."}
   ]},
   {id:"d1u11-cp11", lesson:"d1u11-l10", level:3, q:"Your final poster has a navy background to every edge and white text. Which plan is consistent?", options:[
     {t:"3 mm bleed, words in the safe area, the shop’s template", ok:true, why:"Color to the edges needs bleed, and the phone route can’t make it."},
     {t:"No bleed, and the phone route, because white text needs no bleed", why:"The background touches the edges, so it needs bleed."},
     {t:"Bleed only on the top edge", why:"Bleed goes on every edge the color touches."},
     {t:"Rich black text, so it shows on navy", why:"White text on navy is not black at all; small text is never rich black."}
   ]},
   {id:"d1u11-cp13", lesson:"d1u11-l11", level:3, q:"Your preflight finds a word 2 mm from the trim and a date that doesn’t match its weekday. What do you do?", options:[
     {t:"Move the word inside the safe area, and ask the committee about the date", ok:true, why:"The file problem is yours to fix; the fact belongs to the client."},
     {t:"Fix both yourself, choosing the weekday that seems right", why:"Only the client knows whether the day or the date is wrong."},
     {t:"Send it to print; the printer will fix both", why:"Printers check files, not facts, and may not move your words."},
     {t:"Add bleed under the word so it can’t be cut", why:"Bleed is for color at the edge, not for words."}
   ]}
  ],
  codex:[
   {id:"print-flyers-posters", title:"Posters and flyers for print", aka:["print run","digital printing","offset printing","viewing distance","test print"], tags:["print","design"], summary:"How posters and flyers are printed, which method suits which quantity, and how to design for the distance people read them from.", levels:{
     starter:["A printed poster or flyer is made of ink, has a fixed size, is read from a fixed distance and can’t be changed after printing. So print design adds a second job: preparing a file a printer can turn into exactly what you planned.", "A flyer is read in the hand; a poster is read from a few steps away, often in a few seconds. Make the name of the event and the date big, and keep the rest for people who come closer.", {key:"Design for the distance and the time people have, then check with a test print at real size."}],
     builder:["Three common methods: a home or office printer for a few plain copies; a copy shop’s **digital press** (toner or inkjet) for short runs, with almost no setup; and an **offset press** for long runs, where plates and a setup run cost a lot once and each extra copy is cheap.", "The quantity where offset becomes cheaper depends on the job and the shop. For many small jobs it is between a few hundred and a few thousand copies; ask for both prices.", "Print the web address as text beside any QR code, and test the code at the real distance with two phones."],
     pro:["Offset lithography transfers ink from a plate to a rubber blanket and then to paper; digital presses image each sheet from the file, which also allows variable data such as names or numbers on each copy.", "There is no universal letter size for a viewing distance; contrast, typeface, light and eyesight all matter. A test print at 100% on the wall where the poster will hang is the most reliable check.", "Combine the squint test and the five-second test from earlier units: a poster passes if people can say what, when and where after one short look."]},
     related:["folds-and-imposition","paper-sizes-weights","print-ready-poster"], read:[{book:"gdppf", where:"Chapter 6 “Imaging”, Section 6.1 “Introduction”"}], sources:[{t:"Graphic Design and Print Production Fundamentals, Chapter 6 Imaging", url:"https://opentextbc.ca/graphicdesign/chapter/6-1-introduction/"}], checked:"2026-12"},
   {id:"folds-and-imposition", title:"Folds, booklets and imposition", aka:["half fold","letter fold","tri-fold","Z-fold","gatefold","saddle stitch","perfect binding","printer spreads","signature","creep"], tags:["print","layout"], summary:"Common folds and their panel order, why stapled booklets come in multiples of four pages, and how printers arrange pages on sheets.", levels:{
     starter:["Folding a sheet makes panels. A half fold gives four; a letter fold (tri-fold) or a Z-fold gives six. Before designing a folded piece, fold a sheet of paper, number the panels in reading order and unfold it: that **dummy** shows where each panel goes.", "A stapled booklet is made of folded sheets inside each other, so its page count is always a multiple of four."],
     builder:["In a letter fold, one end panel folds inside, so it is made a little narrower, often 2 to 3 mm. Use the printer’s template for exact widths.", "**Imposition** is arranging pages on sheets so they come out in order after folding. In a saddle-stitched booklet of N pages, the two pages on one side of a sheet add up to N + 1: for 8 pages, 8 + 1, 2 + 7, 6 + 3, 4 + 5. These pairs are **printer spreads**; the pages a reader sees side by side are **reader spreads**.", "Send single pages in reading order unless the printer asks otherwise; their software imposes them."],
     pro:["Large presses print 8, 16 or 32 pages on one sheet, a **signature**, folded and trimmed after printing. **Perfect binding** glues signatures into a cover with a flat spine and needs enough pages to make a spine.", "In thick saddle-stitched booklets, inner sheets stick out before trimming and end up narrower: **creep**. Printers shift pages to allow for it; designers keep text away from the outer edges.", "Imposed files can show problems that single-page PDFs didn’t, such as missing fonts or transparency errors, so check the printer’s imposed proof."]},
     related:["print-flyers-posters","bleed-trim-safe","proofs-and-printers","multi-page-consistency"], read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.6 “Imposition”"}], sources:[{t:"Graphic Design and Print Production Fundamentals, 5.6 Imposition", url:"https://opentextbc.ca/graphicdesign/chapter/5-6-imposition/"}], checked:"2026-12"},
   {id:"paper-sizes-weights", title:"Paper: sizes, weights and finishes", aka:["A sizes","C envelopes","US Letter","Legal","Tabloid","gsm","basis weight","coated","uncoated","grain","scoring"], tags:["print","paper"], summary:"The A, C and US paper sizes; paper weight in gsm and US pounds; coated and uncoated finishes; opacity, grain and scoring.", levels:{
     starter:["Most of the world uses the ISO 216 A sizes: A3 (297 × 420 mm), A4 (210 × 297), A5 (148 × 210), A6 (105 × 148). Each is half the one before. The US and Canada mainly use Letter (8.5 × 11 in), Legal (8.5 × 14) and Tabloid (11 × 17). A4 and Letter look alike but don’t match.", "Paper weight is best compared in **grams per square meter (gsm)**: office paper is about 75–80 gsm, flyers 130–170, postcards 250–350."],
     builder:["US **basis weight** is the weight in pounds of 500 sheets at a basic size, and the basic size differs by grade: bond 17 × 22 in, text 25 × 38, cover 20 × 26. So 80 lb text (about 118 gsm) is much lighter than 80 lb cover (about 216 gsm). Factors to gsm: bond × 3.76, text × 1.48, cover × 2.70.", "**Coated** papers keep ink on the surface for sharp photos and bright color (gloss, silk or matte). **Uncoated** papers absorb ink, look softer and take a pen. **Opacity** decides how much the back side shows through.", "Envelopes use C sizes: C4 holds A4 flat; C5 holds A5 or A4 folded once."],
     pro:["**Caliper** (thickness) usually rises with weight but can’t be converted from it; some papers are pressed thinner and denser.", "Paper fibers mostly line up in one direction, the **grain**. Folds along the grain are clean; folds across it, especially on heavy or coated stock, can crack, so printers **score** (crease) them first.", "JIS B sizes in Japan differ from ISO B sizes: JIS B5 is 182 × 257 mm, ISO B5 is 176 × 250 mm."]},
     related:["page-format-margins","print-flyers-posters","sustainable-print"], read:[{book:"gdppf", where:"Chapter 6 “Imaging”, Section 6.5 “Paper Basics”"}], sources:[{t:"Graphic Design and Print Production Fundamentals, 6.5 Paper Basics", url:"https://opentextbc.ca/graphicdesign/chapter/6-5-paper-basics/"}, {t:"Wikipedia: Paper size", url:"https://en.wikipedia.org/wiki/Paper_size"}], checked:"2026-12"},
   {id:"print-color-black", title:"Print color: halftones, spot colors and black", aka:["halftone","process color","Pantone","rich black","100K","misregistration","total ink limit","total area coverage"], tags:["print","color"], summary:"How presses print tints with dots, when to use spot inks such as Pantone colors, and how to set plain black, rich black and total ink.", levels:{
     starter:["Presses print tints as tiny dots of ink with paper between them: a **halftone**. CMYK colors are percentages of dot coverage.", "Use **plain black** (100% K, one ink) for text and thin lines, and **rich black** (black plus some C, M and Y) for large dark areas, which look gray in 100K alone.", {key:"Plain black for small things, rich black for big areas, and total ink under the printer’s limit."}],
     builder:["A **spot color** is an ink mixed in advance and printed solid. Use it for exact brand colors, colors outside CMYK’s gamut (fluorescent, metallic) or one- and two-ink jobs. The Pantone Matching System (Pantone is a trademark of the company Pantone) publishes numbered guides on coated and uncoated paper; choose from a printed guide, not a screen. Copy-shop digital presses usually simulate spot colors with CMYK.", "Rich black recipes vary by printer; one university print room recommends C60 M40 Y40 K100 (240%)."],
     pro:["Inks are printed one after another and never line up perfectly; the shift is **misregistration**. It shows as colored or blurred edges in small rich-black text, so keep text under about 20 pt in 100K.", "**Total ink** (total area coverage) is the sum of the four percentages. Typical limits: newspaper about 220–260%, uncoated about 260–300%, coated about 300–330%, depending on press and profile. Profiles keep photos under the limit; check hand-typed colors.", "Converting a screen file to CMYK often turns #000000 into a four-ink black; ask how the printer treats black text in RGB files."]},
     related:["color-models-rgb-cmyk","pdf-for-print","print-resolution-preflight"], read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.3 “Colour”"}], sources:[{t:"University of Melbourne print room: Managing colours", url:"https://ms-kb.msd.unimelb.edu.au/print-room/file-preperation/managing-colours"}, {t:"Pantone: Formula Guide, coated and uncoated", url:"https://www.pantone.com/eu/en/products/graphics/formula-guide-coated-uncoated"}], checked:"2026-12"},
   {id:"bleed-trim-safe", title:"Bleed, trim and safe area", aka:["bleed","trim size","trim line","safe area","safe zone","crop marks","trim marks"], tags:["print","layout"], summary:"Why printed pieces need bleed outside the trim and a safe area inside it, how much to add, and what needs bleed.", levels:{
     starter:["Printed pieces are cut to size, and the cut can move slightly. So color that touches the edge is printed a little past it (**bleed**), and words stay a little inside it (**safe area**).", "Common bleed: **3 mm**, or **0.125 inch (1/8 in)** in the US. The document grows by two bleeds in each direction: an A4 flyer with 3 mm bleed is 216 × 303 mm."],
     builder:["Only parts that touch the edge need bleed: backgrounds, photos and bands. A design with a white border needs none, which suits office printers that can’t print to the edge.", "Keep text, logos and numbers 3–5 mm (about 1/8–3/16 in) or more inside the trim, and still use proper margins. Avoid thin borders near the trim: a small shift in the cut makes them uneven.", "**Crop marks** are added by the layout app outside the bleed when it exports a print PDF. Don’t draw them on the page."],
     pro:["In a PDF, the page has a trim box (the finished size) and a bleed box (trim plus bleed); PDF/X requires the bleed box to be larger than the trim box and smaller than the media box.", "Some printers ask for more bleed on large formats or for products with wrap-around edges; always follow their file guide.", "The Design Lab draws a 9 pt bleed (1/8 in) and a safe line about 5 mm inside the trim, and exports PNGs at twice the trim size, without bleed."]},
     related:["page-format-margins","pdf-for-print","print-resolution-preflight"], sources:[{t:"Wikipedia: PDF/X (trim and bleed boxes)", url:"https://en.wikipedia.org/wiki/PDF/X"}], checked:"2026-12"},
   {id:"print-resolution-preflight", title:"Resolution and preflight", aka:["effective resolution","effective ppi","preflight check","missing fonts","linked images","hairlines"], tags:["print","files"], summary:"How to work out the effective resolution of a placed image, and the checks a print file needs before it goes to the printer.", levels:{
     starter:["**Preflight** is the checklist a print file gets before printing: size and bleed, images, fonts, colors, lines and small text, edges, and every fact.", "Software can check the file; only people can check the words. Read names, dates, numbers and prices on paper, and ask someone else to read them too."],
     builder:["**Effective resolution** = pixels ÷ printed inches. Scaling a photo up to 200% halves it; cropping lowers it too. Aim for about 300 ppi for close reading and 150 ppi or more for posters seen from a distance.", "Layout apps link to image files; moving or renaming them breaks links. PDFs must embed every font, and the font license must allow it (the SIL Open Font License does). Lines should be at least about 0.25 pt; text below about 8 pt is hard to read, and thin letters may print broken."],
     pro:["Printers’ preflight software checks file format, color management, fonts, spot colors, page structure, thin lines, black overprint and trapping, and flags transparency and poor fonts, which cause RIP errors (Graphic Design and Print Production Fundamentals, 5.7).", "Scribus has a Preflight Verifier that reports missing glyphs, text overflow, objects off the page, missing images, low image resolution and transparency.", "White text reversed out of dark or rich-black areas needs extra size and weight, because ink spreads into thin white strokes."]},
     related:["image-resolution-size","raster-vs-vector","pdf-for-print","proofs-and-printers"], read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.7 “Preflight”"}], sources:[{t:"Graphic Design and Print Production Fundamentals, 5.7 Preflight", url:"https://opentextbc.ca/graphicdesign/chapter/5-7-preflight/"}, {t:"FLOSS Manuals: Scribus, Quality control", url:"https://archive.flossmanuals.net/scribus-2/quality-control.html"}], checked:"2026-12"},
   {id:"pdf-for-print", title:"PDF for print", aka:["print-ready PDF","PDF/X","PDF/X-1a","PDF/X-4","output intent","transparency flattening","Scribus"], tags:["print","files","pdf"], summary:"What a print-ready PDF contains, how PDF/X-1a and PDF/X-4 differ, and three routes to a print file: a shop’s template, a phone, or a layout app such as Scribus.", levels:{
     starter:["Printers ask for PDF because it keeps the layout, fonts and pictures fixed. A **print-ready PDF** has the trim size as its page, bleed around it, crop marks if wanted, every font embedded and images at full resolution.", "Renaming a picture file to “.pdf” doesn’t make a PDF. Use Print, then Save as PDF, or export from a layout app."],
     builder:["**PDF/X** (ISO 15930) is a family of PDF standards for print. **PDF/X-1a** allows only CMYK and spot colors, with transparency flattened and fonts embedded (based on PDF 1.3 or 1.4). **PDF/X-4** also allows color-managed RGB, live transparency and layers (based on PDF 1.6). Every PDF/X states its **output intent**, the printing conditions the colors were prepared for. Use the version the printer asks for.", "Three routes: the print shop’s template or online editor; the phone route (open the image, choose Print, then Save as PDF) for simple white-border jobs, with no bleed and screen colors; or a layout app such as Scribus (needs a computer) for bleed, PDF/X and multi-page work."],
     pro:["PDF/X forbids active content such as forms and video, and comments on the printed area. PDF/X-3 is between X-1a and X-4 (color-managed RGB allowed, transparency flattened); PDF/X-6 is based on PDF 2.0.", "In Scribus, set the bleed in the document settings, turn on color management for PDF/X, run the Preflight Verifier, then File > Export > Save as PDF, choose the PDF/X version under Compatibility, set crop marks and bleed on the Pre-Press tab, and fill in the info text PDF/X requires. Menu names change between versions.", "PDF/A (archiving) and PDF/UA (accessibility) are different standards with different goals."]},
     related:["pdf-export","bleed-trim-safe","print-resolution-preflight","proofs-and-printers"], read:[{book:"gdppf", where:"Chapter 6 “Imaging”, Section 6.6 “Page Description Languages”"}], sources:[{t:"Graphic Design and Print Production Fundamentals, 6.6 Page Description Languages", url:"https://opentextbc.ca/graphicdesign/chapter/6-6-page-description-languages-pdl/"}, {t:"Wikipedia: PDF/X", url:"https://en.wikipedia.org/wiki/PDF/X"}, {t:"FLOSS Manuals: Scribus, The final output", url:"https://archive.flossmanuals.net/scribus-2/the-final-output.html"}], checked:"2026-12"},
   {id:"proofs-and-printers", title:"Proofs and working with a printer", aka:["soft proof","hard proof","contract proof","press check","sign-off","print specification","quote","4/4","4/0"], tags:["print","process"], summary:"The kinds of proof, how to read one and mark corrections, what approval means, and how to write a print specification.", levels:{
     starter:["A **proof** is a sample of the job to check before printing. When you approve (sign off) a proof, mistakes you didn’t mark are usually your responsibility.", "Read a proof in passes: words and numbers, size and edges, folds and page order, pictures, color. Number each correction and say where it is and what it should say."],
     builder:["A **soft proof** (PDF) is quick for words and layout; a **hard proof** (printout) is better for size, folds and feel; a **contract proof** is printed to a color standard when color matters; a **press check** approves the first sheets on the real press.", "A **print specification** lists product and quantity, trim size and pages, colors (4/4 full color both sides, 4/0 front only, 1/1 one ink both sides), paper, bleed, finishing, proof, deadline and delivery. Ask several shops to quote the same spec."],
     pro:["Contract proofs are made on calibrated proofing printers with a control strip, so both sides can agree that the proof matches the printing standard.", "Booklets are often proofed imposed; check the printer’s imposed proof, because it can show problems your single-page PDF didn’t.", "Ask what a quote includes: proofs, extra proof rounds, delivery and tax."]},
     related:["print-resolution-preflight","pdf-for-print","print-ready-poster"], sources:[{t:"Graphic Design and Print Production Fundamentals, 5.6 Imposition", url:"https://opentextbc.ca/graphicdesign/chapter/5-6-imposition/"}], checked:"2026-12"},
   {id:"sustainable-print", title:"Sustainable print choices", aka:["print less","print on demand","recycled paper","FSC","PEFC","chain of custody","greenwashing","Green Guides"], tags:["print","ethics","sustainability"], summary:"Lower-impact print choices (quantity, size, design, paper and finishes) and how to make honest environmental claims.", levels:{
     starter:["The biggest choice is often the number of copies: unused copies have the same impact as useful ones. Count where they will go, add about 10%, and reprint if needed.", "Say only what is specific and true: “Printed on 100% recycled paper”, not “eco-friendly”.", {key:"Print what will be used, and say exactly what is true."}],
     builder:["Sizes that fit the press sheet (two A5 on A4) waste less paper. White-background designs use less ink and need no bleed. Undated wording (“every first Saturday”) keeps leftovers useful. **Print on demand** means printing in small batches when needed.", "**Recycled content** may be post-consumer or pre-consumer. **FSC** (founded 1993) labels: FSC 100%, FSC Mix, FSC Recycled. **PEFC** (founded 1999, Geneva) endorses national certification systems. The label needs an unbroken **chain of custody**, so it must be applied by a certified company, usually the printer, with that company’s license code."],
     pro:["Plastic lamination, glitter and some foils can make paper harder to recycle in many local systems; use them only where they do a job.", "The US FTC Green Guides say broad claims such as “green” or “eco-friendly” should be avoided and that claims must be qualified and substantiated. In the EU, Directive (EU) 2024/825 has applied since September 27, 2026: it targets generic environmental claims without recognized proof and bans sustainability labels not based on a certification scheme or set by public authorities. It also bans product claims of a neutral, reduced or positive climate effect based on carbon offsets.", "Both FSC and PEFC have been criticized by environmental groups for weak audits in some regions; certification lowers risk but is not proof of zero impact."]},
     related:["paper-sizes-weights","print-flyers-posters","design-ethics-accessibility"], sources:[{t:"US FTC: Environmental Claims, Summary of the Green Guides", url:"https://ftc.gov/business-guidance/resources/environmental-claims-summary-green-guides"}, {t:"European Commission: Directive (EU) 2024/825", url:"https://transition-pathways.europa.eu/legislation/directive-eu-2024825-empowering-consumer-green-transition"}, {t:"FSC US: What do the FSC labels mean?", url:"https://us.fsc.org/what-is-fsc/what-do-the-fsc-labels-mean"}], checked:"2026-12"},
   {id:"print-ready-poster", title:"A print-ready poster plan", aka:["print plan","print checklist","production checklist"], tags:["print","practice"], summary:"A one-page plan that takes a poster from idea to printed copies: spec, file setup, color and black, route to PDF, proof and honest choices.", levels:{
     starter:["Before designing a print job, write a short plan: quantity, size, colors, paper, bleed, the route to a PDF, the proof, and any honest line for the bottom of the page.", "Then design inside that plan, preflight the file, and read the proof in passes."],
     builder:["Each choice affects the others. A background to the edges needs bleed, which rules out the phone route. A two-sided flyer needs a more opaque paper. A long-lasting notice shouldn’t carry a single date.", "Keep the note to the printer in your message, not on the design."],
     pro:["For a real job, start from the printer’s file guide and template, then design. Keep a copy of your checklist with every job, and add the problems you meet, so it grows with your experience.", "Multi-page jobs (booklets, programs) add dummies, page counts in fours and imposed proofs; Scribus is the free layout app to learn for them."]},
     related:["print-flyers-posters","bleed-trim-safe","pdf-for-print","proofs-and-printers","sustainable-print"], sources:[{t:"Graphic Design and Print Production Fundamentals, Chapter 5 Pre-press", url:"https://opentextbc.ca/graphicdesign/chapter/5-8-summary/"}], checked:"2026-12"}
  ],
  terms:[
   {id:"print-run", term:"Print run", def:"The number of copies printed in one job, such as a run of 200 flyers.", codex:"print-flyers-posters"},
   {id:"digital-printing", term:"Digital printing", def:"Printing straight from a file with toner or inkjet, with almost no setup. Each copy costs about the same, so it suits short runs.", codex:"print-flyers-posters"},
   {id:"offset-printing", term:"Offset printing", def:"The modern form of lithography: ink goes from a printing plate to a rubber blanket, then to paper. Setup is costly, but each extra copy is cheap, so it suits long runs.", codex:"print-flyers-posters"},
   {id:"viewing-distance", term:"Viewing distance", def:"How far people are from a design when they read it: about 30–40 cm for a flyer in the hand, a few meters for a poster on a wall.", codex:"print-flyers-posters"},
   {id:"test-print", term:"Test print", def:"A print of all or part of a design at its real size, used to check sizes, colors and readability before the real job.", codex:"print-flyers-posters"},
   {id:"half-fold", term:"Half fold", def:"One fold in the middle of a sheet, making four panels. Also called a bifold.", codex:"folds-and-imposition"},
   {id:"letter-fold", term:"Letter fold (tri-fold)", def:"Two folds that roll the panels inward, making six panels. The panel that folds inside is made a little narrower.", codex:"folds-and-imposition"},
   {id:"z-fold", term:"Z-fold", def:"Two folds in opposite directions, like the letter Z, making six panels of the same width.", codex:"folds-and-imposition"},
   {id:"saddle-stitch", term:"Saddle stitching", def:"Binding folded sheets by stapling through the fold. Saddle-stitched booklets have a multiple of four pages.", codex:"folds-and-imposition"},
   {id:"perfect-binding", term:"Perfect binding", def:"Binding pages by gluing them into a cover with a flat spine, as in most paperbacks. It needs enough pages to make a spine.", codex:"folds-and-imposition"},
   {id:"printer-spreads", term:"Printer spreads", def:"The pages printed side by side on one side of a sheet, which are often not the pages a reader sees together. In an 8-page booklet, 8 and 1 are a printer spread.", codex:"folds-and-imposition"},
   {id:"imposition", term:"Imposition", def:"Arranging pages on printing sheets so they come out in the right order after folding and cutting.", codex:"folds-and-imposition"},
   {id:"press-signature", term:"Signature (printing)", def:"A large printed sheet holding many pages (often 8, 16 or 32), folded and trimmed to make one section of a book or magazine.", codex:"folds-and-imposition"},
   {id:"page-creep", term:"Creep", def:"In thick stapled booklets, the inner pages stick out at the open edge and end up slightly narrower after trimming.", codex:"folds-and-imposition"},
   {id:"c-series-envelopes", term:"C sizes (envelopes)", def:"Envelope sizes a little larger than the matching A size: C4 holds an A4 sheet flat, C5 holds A5 or A4 folded once.", codex:"paper-sizes-weights"},
   {id:"us-paper-sizes", term:"US paper sizes", def:"The sizes used mainly in the US and Canada: Letter (8.5 × 11 in), Legal (8.5 × 14 in) and Tabloid (11 × 17 in).", codex:"paper-sizes-weights"},
   {id:"paper-grammage", term:"Grammage (gsm)", def:"The weight of one square meter of paper in grams, written g/m² or gsm. It compares any two papers directly.", codex:"paper-sizes-weights"},
   {id:"basis-weight", term:"Basis weight", def:"The US way of stating paper weight: the weight in pounds of 500 sheets at a basic size, which differs by paper grade, so 80 lb text and 80 lb cover differ.", codex:"paper-sizes-weights"},
   {id:"paper-caliper", term:"Caliper (paper)", def:"The thickness of a sheet of paper, measured in micrometers or in thousandths of an inch (points).", codex:"paper-sizes-weights"},
   {id:"coated-paper", term:"Coated paper", def:"Paper with a smooth surface layer that keeps ink on top, for sharp photos and bright color. Finishes include gloss, silk and matte.", codex:"paper-sizes-weights"},
   {id:"uncoated-paper", term:"Uncoated paper", def:"Paper without a surface coating. It absorbs ink, so colors look softer, and it is easy to write on.", codex:"paper-sizes-weights"},
   {id:"paper-opacity", term:"Opacity (paper)", def:"How well a paper hides what is printed on its back side. Low opacity causes show-through.", codex:"paper-sizes-weights"},
   {id:"paper-grain", term:"Grain (paper)", def:"The direction most fibers in a sheet of paper run. Paper folds more cleanly along the grain than across it.", codex:"paper-sizes-weights"},
   {id:"paper-scoring", term:"Scoring", def:"Pressing a crease line into thick paper before folding, so the fold is clean and doesn’t crack.", codex:"paper-sizes-weights"},
   {id:"halftone-screen", term:"Halftone", def:"A pattern of tiny ink dots, with paper between them, that a press uses to print lighter tints and photos.", codex:"print-color-black"},
   {id:"pantone-system", term:"Pantone Matching System", def:"A widely used system of numbered spot colors, with printed guides and ink recipes. Pantone is a trademark of the company Pantone.", codex:"print-color-black"},
   {id:"flat-black", term:"Plain black (100K)", def:"Black printed with the black ink only, C0 M0 Y0 K100. Best for text, thin lines and barcodes.", codex:"print-color-black"},
   {id:"rich-black", term:"Rich black", def:"Black printed with black ink plus some cyan, magenta and yellow, for a deeper black in large areas. Recipes vary by printer.", codex:"print-color-black"},
   {id:"misregistration", term:"Misregistration", def:"When the inks of a print don’t line up exactly, which shows as colored or blurry edges, especially in small text.", codex:"print-color-black"},
   {id:"total-ink-limit", term:"Total ink limit", def:"The highest total of C, M, Y and K percentages a printer allows for a paper and press, such as 300%. More ink dries slowly and smudges.", codex:"print-color-black"},
   {id:"trim-size", term:"Trim size", def:"The finished size of a printed piece after cutting, such as A5 or 8.5 × 11 inches.", codex:"bleed-trim-safe"},
   {id:"trim-line", term:"Trim line", def:"The line where the printed sheet will be cut to its finished size.", codex:"bleed-trim-safe"},
   {id:"print-bleed", term:"Bleed", def:"The part of a design printed past the trim line and cut off, so color reaches the edge even when the cut moves. Usually 3 mm or 1/8 inch.", codex:"bleed-trim-safe"},
   {id:"print-safe-area", term:"Safe area", def:"The area a few millimeters inside the trim line where words and important parts stay, so the cut can’t touch them.", codex:"bleed-trim-safe"},
   {id:"crop-marks", term:"Crop marks", def:"Short lines printed outside the bleed at each corner to show where to cut. The layout app adds them to a print PDF.", codex:"bleed-trim-safe"},
   {id:"preflight", term:"Preflight", def:"Checking a print file for problems before printing: size, bleed, images, fonts, colors, lines, edges and facts.", codex:"print-resolution-preflight"},
   {id:"effective-resolution", term:"Effective resolution", def:"The resolution of an image at the size it is printed: pixels ÷ printed inches. Enlarging an image lowers it.", codex:"print-resolution-preflight"},
   {id:"linked-image", term:"Linked image", def:"An image that a layout file points to instead of storing. If the image file is moved or renamed, the link breaks.", codex:"print-resolution-preflight"},
   {id:"missing-font", term:"Missing font", def:"A font a file uses that isn’t available when the file is opened or exported, so the app replaces it with another.", codex:"print-resolution-preflight"},
   {id:"hairline-rule", term:"Hairline", def:"A line so thin it may print broken or not at all. Many printers ask for lines of at least 0.25 pt.", codex:"print-resolution-preflight"},
   {id:"print-ready-pdf", term:"Print-ready PDF", def:"A PDF a printer can print without changes: the right trim size, bleed, embedded fonts, full-resolution images and the colors the printer asked for.", codex:"pdf-for-print"},
   {id:"pdf-x", term:"PDF/X", def:"A family of international standards (ISO 15930) for PDFs sent to print, with rules such as embedded fonts and a stated output intent.", codex:"pdf-for-print"},
   {id:"output-intent", term:"Output intent", def:"Information in a PDF/X file about the printing conditions, such as paper and press, that its colors were prepared for.", codex:"pdf-for-print"},
   {id:"pdf-x-1a", term:"PDF/X-1a", def:"An older, strict PDF/X version: only CMYK and spot colors, fonts embedded and transparency flattened.", codex:"pdf-for-print"},
   {id:"pdf-x-4", term:"PDF/X-4", def:"A newer PDF/X version that also allows color-managed screen (RGB) colors, live transparency and layers.", codex:"pdf-for-print"},
   {id:"transparency-flattening", term:"Transparency flattening", def:"Turning see-through objects, such as soft shadows, into solid pieces before printing. PDF/X-1a requires it.", codex:"pdf-for-print"},
   {id:"proof-approval", term:"Sign-off (proof approval)", def:"Approving a proof for printing. After sign-off, mistakes that were in the approved proof are usually the customer’s responsibility.", codex:"proofs-and-printers"},
   {id:"soft-proof", term:"Soft proof", def:"A proof shown on screen, usually as a PDF. Good for words and layout, not for exact color.", codex:"proofs-and-printers"},
   {id:"hard-proof", term:"Hard proof", def:"A proof printed on paper, good for checking size, folds and how the piece feels.", codex:"proofs-and-printers"},
   {id:"contract-proof", term:"Contract proof", def:"A proof printed to a color standard on a calibrated proofing printer, used when color must match closely.", codex:"proofs-and-printers"},
   {id:"press-check", term:"Press check", def:"Visiting the printing press to approve the first printed sheets before the full run.", codex:"proofs-and-printers"},
   {id:"print-spec", term:"Print specification (spec)", def:"The facts a printer needs for a job: product, quantity, size, pages, colors, paper, bleed, finishing, proof and deadline.", codex:"proofs-and-printers"},
   {id:"print-on-demand", term:"Print on demand", def:"Printing small batches when they are needed instead of a large stock in advance, which avoids unused copies.", codex:"sustainable-print"},
   {id:"recycled-content", term:"Recycled content", def:"The share of recycled fiber in a paper, often split into post-consumer (used by people) and pre-consumer (waste from mills and printers).", codex:"sustainable-print"},
   {id:"fsc-certification", term:"FSC certification", def:"Certification by the Forest Stewardship Council (founded 1993) that wood fiber comes from checked forests or recycled sources. Its labels are FSC 100%, FSC Mix and FSC Recycled.", codex:"sustainable-print"},
   {id:"pefc-certification", term:"PEFC certification", def:"Certification under the Programme for the Endorsement of Forest Certification (founded 1999), which endorses national forest certification systems.", codex:"sustainable-print"},
   {id:"chain-of-custody", term:"Chain of custody", def:"The certified path of a material from the forest to the final product. Every company in it, including the printer, must be certified for a label to be used.", codex:"sustainable-print"},
   {id:"greenwashing", term:"Greenwashing", def:"Making a product look better for the environment than it is, with vague words, empty symbols or claims that can’t be proven.", codex:"sustainable-print"}
  ],
  bank:[
   {id:"d1u11-q01", lesson:"d1u11-l1", level:1, q:"What is a print run?", options:[
     {t:"The number of copies printed in one job", ok:true, why:"A run of 200 flyers means 200 copies printed together."},
     {t:"The time a press needs to warm up in the morning", why:"That is not what a print run means."},
     {t:"A test print made at home before ordering", why:"That is a test print."},
     {t:"The path the paper takes through the rollers of a press", why:"That is the paper path, not the run."}
   ]},
   {id:"d1u11-q02", lesson:"d1u11-l1", level:2, q:"A museum needs 8,000 identical brochures with even, high-quality color. Which method usually fits best?", options:[
     {t:"Offset printing", ok:true, why:"Setup is paid once, then each of the 8,000 copies is cheap and even."},
     {t:"A copy shop’s digital press", why:"This is possible, but for 8,000 copies offset is usually cheaper per copy."},
     {t:"An office printer, a few hundred copies at a time over several weeks", why:"This is far too slow, and the quality would vary."},
     {t:"A large-format inkjet printer", why:"Those are for big single prints such as banners."}
   ]},
   {id:"d1u11-q03", lesson:"d1u11-l1", level:3, q:"Priya’s poster for a yoga class will hang at a bus stop. People see it from about three meters, while waiting or walking past. What should be biggest?", options:[
     {t:"The name of the class and the day", ok:true, why:"From three meters, people need to know what it is and when, so they decide to come closer."},
     {t:"The full schedule for the whole term", why:"A schedule is detail for people who come closer, or for a flyer or website."},
     {t:"The teacher’s qualifications and the studio’s history", why:"Useful, but not what makes people stop."},
     {t:"Every line the same size, so nothing is left out", why:"With everything the same size, nothing can be read from a distance."}
   ]},
   {id:"d1u11-q04", lesson:"d1u11-l1", level:2, q:"Before printing 300 posters with a QR code, what should you do?", options:[
     {t:"Test-scan it from the real distance, with two phones", ok:true, why:"A code that is too small or low in contrast may not scan; testing finds this before printing."},
     {t:"Make it as small as possible so it doesn’t spoil the design", why:"Small codes are harder to scan from a distance."},
     {t:"Print it in a light color to match the poster", why:"Low contrast makes codes harder to scan."},
     {t:"Leave out the web address, since the code replaces it", why:"Print the address as text too."}
   ]},
   {id:"d1u11-q05", lesson:"d1u11-l1", level:1, q:"About how far from the eyes is a flyer usually read?", options:[
     {t:"About 30 to 40 cm (12 to 16 inches)", ok:true, why:"A flyer is held in the hand."},
     {t:"About 3 meters", why:"That is a typical distance for a poster on a wall."},
     {t:"About 10 cm", why:"That is too close to read comfortably."},
     {t:"It depends only on the weight of the paper", why:"Distance depends on how people use the piece, not on the paper."}
   ]},
   {id:"d1u11-q06", lesson:"d1u11-l1", level:3, q:"A clinic wants one flyer with its opening hours, a map, five services and a phone number. How should the two sides be planned?", options:[
     {t:"Front: name, key message and phone; back: hours, map and services", ok:true, why:"The front catches attention; the back holds details for people who turn it over."},
     {t:"Front: everything, in small type; back: empty", why:"A crowded front has no entry point, and the back is wasted."},
     {t:"Front: the map only; back: everything else", why:"A map alone doesn’t say what the flyer is about."},
     {t:"Both sides exactly the same, in case people only ever look at one side", why:"That wastes half the space for details."}
   ]},
   {id:"d1u11-q07", lesson:"d1u11-l1", level:2, q:"Why do the bright colors of a screen design often look duller in print?", options:[
     {t:"Ink can’t reach some colors a screen makes with light", ok:true, why:"Those colors are outside the gamut of printing inks (Unit 4)."},
     {t:"Print shops lower the color on purpose to save ink on every job", why:"The difference comes from ink and paper, not from saving."},
     {t:"Paper fades colors within an hour of printing", why:"Fresh prints don’t fade that quickly."},
     {t:"Printers always print in black and white first", why:"Color jobs are printed in color."}
   ]},
   {id:"d1u11-q08", lesson:"d1u11-l2", level:1, q:"How many panels does a letter fold (tri-fold) have, counting both sides?", options:[
     {t:"6", ok:true, why:"Three panels on each side of the sheet."},
     {t:"3", why:"Three on one side, but the other side has three more."},
     {t:"4", why:"That is a half fold."},
     {t:"8", why:"That would need three folds."}
   ]},
   {id:"d1u11-q09", lesson:"d1u11-l2", level:2, q:"In a 16-page saddle-stitched booklet, which page is printed next to page 5?", options:[
     {t:"Page 12", ok:true, why:"Pages on one side of a sheet add up to 17: 5 + 12."},
     {t:"Page 6", why:"Pages 5 and 6 are back to back on the same sheet, not side by side."},
     {t:"Page 11", why:"5 + 11 is 16, not 17."},
     {t:"Page 4", why:"4 and 5 face each other when reading, but they are on different sheets here."}
   ]},
   {id:"d1u11-q10", lesson:"d1u11-l2", level:3, q:"Dmitri’s club newsletter has 14 pages of content and will be stapled in the middle. What should he plan?", options:[
     {t:"16 pages, with two extra pages", ok:true, why:"Stapled booklets come in fours; the next multiple of four is 16."},
     {t:"14 pages, with one sheet folded differently", why:"Every folded sheet in a stapled booklet gives four pages."},
     {t:"Perfect binding, so any page count works", why:"Perfect binding needs a thicker spine, and printers still print in multiples."},
     {t:"12 pages, by cutting content", why:"Possible, but the question is how many pages the booklet will have with this content."}
   ]},
   {id:"d1u11-q11", lesson:"d1u11-l2", level:2, q:"In an 8-page stapled booklet, where can a picture safely cross the fold from one page to the next?", options:[
     {t:"The center spread, pages 4 and 5", ok:true, why:"It is the only spread printed side by side on one sheet."},
     {t:"Pages 2 and 3", why:"They are on different sheets, so the picture would be split and may not line up."},
     {t:"Pages 6 and 7", why:"They are on different sheets."},
     {t:"Any spread, because the printer joins them", why:"Pages on different sheets can shift against each other."}
   ]},
   {id:"d1u11-q12", lesson:"d1u11-l2", level:1, q:"What is perfect binding?", options:[
     {t:"Gluing pages into a cover with a flat spine", ok:true, why:"Most paperback books are bound like this."},
     {t:"Stapling folded sheets through the fold", why:"That is saddle stitching."},
     {t:"Binding that has no mistakes at all in the page order", why:"“Perfect” is the name of the method, not a quality."},
     {t:"Punching holes and adding a plastic coil", why:"That is coil or spiral binding."}
   ]},
   {id:"d1u11-q13", lesson:"d1u11-l2", level:2, q:"A 60-page stapled catalog will be printed on thick paper. What should the designer do about creep?", options:[
     {t:"Keep words well away from the outer edges", ok:true, why:"Inner pages end up slightly narrower after trimming; margins protect the content."},
     {t:"Make every page a different size", why:"The printer adjusts positions; pages stay one size."},
     {t:"Use thinner text", why:"Creep is about page position, not type weight."},
     {t:"Nothing: creep only happens in perfect-bound books", why:"Creep is a problem of thick saddle-stitched booklets."}
   ]},
   {id:"d1u11-q14", lesson:"d1u11-l2", level:2, q:"A walking-trail map should open in one move and lie flat, with all panels the same width. Which fold fits?", options:[
     {t:"Z-fold", ok:true, why:"Its panels zigzag, are the same width and open in one pull."},
     {t:"Letter fold", why:"Its panels roll inward, and one is narrower."},
     {t:"Half fold", why:"It gives only two wide panels per side."},
     {t:"Gatefold", why:"Its two side panels are narrower and open like doors."}
   ]},
   {id:"d1u11-q15", lesson:"d1u11-l3", level:1, q:"What size is an A4 sheet?", options:[
     {t:"210 × 297 mm", ok:true, why:"It is the ISO 216 size used for most documents outside North America."},
     {t:"216 × 279 mm", why:"That is US Letter."},
     {t:"148 × 210 mm", why:"That is A5, half of A4."},
     {t:"297 × 420 mm", why:"That is A3, twice the size of A4."}
   ]},
   {id:"d1u11-q16", lesson:"d1u11-l3", level:2, q:"About how heavy is 24 lb bond paper, in gsm? (Bond × 3.76)", options:[
     {t:"About 90 gsm", ok:true, why:"24 × 3.76 ≈ 90 gsm: a good letter paper."},
     {t:"About 24 gsm", why:"Pounds and gsm are different units; convert with the factor."},
     {t:"About 36 gsm", why:"That uses the text factor (1.48). Bond uses 3.76."},
     {t:"About 65 gsm", why:"That uses the cover factor (2.70). Bond uses 3.76."}
   ]},
   {id:"d1u11-q17", lesson:"d1u11-l3", level:3, q:"Hana orders flyers from a printer in another country. Her local shop called the paper “100 lb gloss”. What should she ask for?", options:[
     {t:"The weight in gsm, and whether it is text or cover", ok:true, why:"Pound numbers depend on the paper grade; gsm compares any paper directly."},
     {t:"The same “100 lb”, because pounds are international", why:"Most of the world uses gsm, and pound weights differ by grade."},
     {t:"Any glossy paper, because weight doesn’t matter for flyers", why:"Weight changes feel, stiffness and show-through."},
     {t:"The thinnest paper, to save money on postage", why:"Paper that is too thin may show through and feel cheap."}
   ]},
   {id:"d1u11-q18", lesson:"d1u11-l3", level:2, q:"Which A size is closest to US Tabloid (11 × 17 inches)?", options:[
     {t:"A3", ok:true, why:"A3 is 297 × 420 mm; Tabloid is 279 × 432 mm."},
     {t:"A4", why:"A4 is close to Letter, which is half of Tabloid."},
     {t:"A2", why:"A2 is 420 × 594 mm, much bigger."},
     {t:"A5", why:"A5 is 148 × 210 mm, much smaller."}
   ]},
   {id:"d1u11-q19", lesson:"d1u11-l3", level:2, q:"A 300 gsm invitation must be folded across the grain. What should you ask the printer to do?", options:[
     {t:"Score it before folding", ok:true, why:"A pressed crease stops thick card cracking across the grain."},
     {t:"Fold it twice to soften it", why:"Extra folds make cracking worse."},
     {t:"Print the fold line in black", why:"A printed line doesn’t help the paper fold."},
     {t:"Use a thinner paper of 80 gsm for the whole invitation", why:"That changes the feel completely; scoring solves the fold."}
   ]},
   {id:"d1u11-q20", lesson:"d1u11-l3", level:1, q:"What does a paper’s opacity describe?", options:[
     {t:"How well it hides printing on the back", ok:true, why:"Low opacity means show-through."},
     {t:"How shiny or smooth its surface is, from matte to gloss", why:"That is its finish, such as gloss or matte."},
     {t:"How heavy one square meter is", why:"That is grammage (gsm)."},
     {t:"Which way its fibers run", why:"That is its grain."}
   ]},
   {id:"d1u11-q21", lesson:"d1u11-l3", level:3, q:"An A4 poster is printed on US Letter with “Fit to page”. What usually happens?", options:[
     {t:"The whole design shrinks, and the margins become uneven", ok:true, why:"Letter is shorter than A4, so the design is scaled down to fit its height."},
     {t:"It prints exactly the same, because the two sizes are equal", why:"Letter is 6 mm wider and 18 mm shorter than A4."},
     {t:"The bottom 18 mm are printed on a second sheet", why:"“Fit to page” scales the design instead."},
     {t:"The printer refuses the job", why:"Most printers print it scaled."}
   ]},
   {id:"d1u11-q22", lesson:"d1u11-l4", level:1, q:"In a CMYK color, what does “C 30” mean?", options:[
     {t:"Cyan dots cover about 30% of the paper", ok:true, why:"Tints are printed as dots; the percentage is the coverage."},
     {t:"The cyan ink is mixed with 70% water", why:"Ink isn’t thinned; dots cover less paper."},
     {t:"The color has 30 shades", why:"It is a percentage of coverage."},
     {t:"Cyan is printed 30 times on the same sheet", why:"Each ink is printed once."}
   ]},
   {id:"d1u11-q23", lesson:"d1u11-l4", level:2, q:"Why might a long offset job use black plus one spot color instead of four-color CMYK?", options:[
     {t:"Two inks can cost less, and the spot color matches exactly", ok:true, why:"Fewer inks mean fewer plates, and a mixed ink is always the same color."},
     {t:"Spot colors always print faster, on every kind of press, than CMYK", why:"Speed isn’t the main reason."},
     {t:"CMYK can’t print black", why:"It can: K is the black ink."},
     {t:"Spot colors don’t need any paper", why:"Every ink needs paper."}
   ]},
   {id:"d1u11-q24", lesson:"d1u11-l4", level:3, q:"Kwame sets a dark background to C70 M60 Y50 K100. The printer’s limit for this uncoated paper is 260%. What should he do?", options:[
     {t:"Reduce it, for example to the printer’s own rich black", ok:true, why:"70 + 60 + 50 + 100 = 280%, which is 20% over the limit."},
     {t:"Keep it: 280% is close enough", why:"Over the limit, ink dries slowly and can smudge."},
     {t:"Add more yellow to balance the color, so the dark looks warmer", why:"That raises the total even more."},
     {t:"Change only the black to 120%", why:"No ink can go above 100%."}
   ]},
   {id:"d1u11-q25", lesson:"d1u11-l4", level:2, q:"Why do Pantone guides show each color on both coated and uncoated paper?", options:[
     {t:"The same ink looks different on the two papers", ok:true, why:"Uncoated paper absorbs ink, so colors look softer and darker."},
     {t:"Coated paper can only take Pantone inks", why:"Both papers take many inks."},
     {t:"Uncoated paper is used only for black", why:"Color prints on uncoated paper too."},
     {t:"So the guide has twice as many pages for the same price", why:"The reason is how inks look on each paper."}
   ]},
   {id:"d1u11-q26", lesson:"d1u11-l4", level:2, q:"A festival wants a bright fluorescent green on its posters. How can it be printed?", options:[
     {t:"With a fluorescent spot ink", ok:true, why:"Fluorescent colors are outside CMYK’s gamut."},
     {t:"With a careful CMYK mix of cyan and yellow at 100%", why:"CMYK can make a strong green, but not a fluorescent one."},
     {t:"By choosing a brighter screen color in the file", why:"The press can only print what its inks can make."},
     {t:"By printing on glossy paper only", why:"Paper finish can’t make a fluorescent color."}
   ]},
   {id:"d1u11-q27", lesson:"d1u11-l4", level:3, q:"A designer sets 8 pt body text in rich black, to match a rich black headline. What is the risk?", options:[
     {t:"The inks may not line up, so the small text looks blurry", ok:true, why:"Misregistration shows in small text; set it in plain black."},
     {t:"The text will print in color instead of black", why:"It prints dark, but with blurred or colored edges."},
     {t:"The headline will change color", why:"The headline is not affected."},
     {t:"There is no risk; rich black is better for all text, at any size", why:"Rich black is for large areas, not small text."}
   ]},
   {id:"d1u11-q28", lesson:"d1u11-l4", level:1, q:"Why can a large area of plain black (100K) look grayish?", options:[
     {t:"One layer of black lets a little paper show through", ok:true, why:"Rich black adds other inks under it for depth."},
     {t:"Black ink is made a little gray on purpose for large areas", why:"The ink is the same; one layer is just not deep enough."},
     {t:"Presses can’t print large areas", why:"They can; it is about how deep one ink looks."},
     {t:"The screen showed it wrong", why:"The effect is on paper."}
   ]},
   {id:"d1u11-q29", lesson:"d1u11-l5", level:1, q:"What is the trim line?", options:[
     {t:"The line where the sheet will be cut", ok:true, why:"It marks the finished size."},
     {t:"The edge of the bleed", why:"The bleed is outside the trim line."},
     {t:"The inner edge of the safe area", why:"The safe area is inside the trim line."},
     {t:"A decorative border printed around the page", why:"It is a cutting line, not a design element."}
   ]},
   {id:"d1u11-q30", lesson:"d1u11-l5", level:2, q:"A US Letter flyer (8.5 × 11 in) needs 1/8 inch bleed. How wide is the document?", options:[
     {t:"8.75 inches", ok:true, why:"8.5 + 0.125 + 0.125 = 8.75."},
     {t:"8.625 inches", why:"That adds the bleed on one side only."},
     {t:"8.5 inches", why:"That is the trim width, without bleed."},
     {t:"9 inches", why:"That adds a quarter inch on each side."}
   ]},
   {id:"d1u11-q31", lesson:"d1u11-l5", level:3, q:"In Ravi’s poster file, a photo fills the top half and stops exactly at the trim line on three sides. What should he change?", options:[
     {t:"Extend the photo 3 mm past the trim into the bleed", ok:true, why:"Then a small shift in the cut still falls inside the photo."},
     {t:"Move the whole photo inside the safe area, away from all edges", why:"Then it wouldn’t reach the edges, which is the design he wants."},
     {t:"Draw a thin white frame around it", why:"A thin frame near the trim shows any shift in the cut."},
     {t:"Nothing; printers always cut exactly", why:"Cuts can move slightly."}
   ]},
   {id:"d1u11-q32", lesson:"d1u11-l5", level:2, q:"Which part of a design needs bleed?", options:[
     {t:"A color band that runs to both side edges", ok:true, why:"Anything that touches the trim needs bleed."},
     {t:"A logo in the middle of the page", why:"It doesn’t touch the edge."},
     {t:"The headline", why:"Text stays inside the safe area."},
     {t:"A photo with a wide margin of white paper around it", why:"White around it means no bleed is needed."}
   ]},
   {id:"d1u11-q33", lesson:"d1u11-l5", level:1, q:"Where do crop marks come from in a print PDF?", options:[
     {t:"The layout app adds them when it exports", ok:true, why:"You don’t draw them on the page."},
     {t:"The designer draws them on the page", why:"Hand-drawn marks inside the page would be printed in the design."},
     {t:"The printer adds them to the paper by hand", why:"They are added digitally to the file."},
     {t:"They are part of every page size", why:"They are only added when needed."}
   ]},
   {id:"d1u11-q34", lesson:"d1u11-l5", level:2, q:"Why is a thin border 2 mm inside the trim a risk?", options:[
     {t:"If the cut moves a little, the border looks uneven", ok:true, why:"A 1 mm shift makes one side clearly thicker than the other."},
     {t:"Borders can’t be printed", why:"They can; the problem is the cut."},
     {t:"It uses too much ink", why:"A thin border uses little ink."},
     {t:"It makes the bleed area too large for the printer to cut", why:"Bleed is outside the trim and doesn’t change."}
   ]},
   {id:"d1u11-q35", lesson:"d1u11-l6", level:2, q:"A photo 2000 pixels wide is printed 5 inches wide. What is its effective resolution?", options:[
     {t:"400 ppi", ok:true, why:"2000 ÷ 5 = 400 ppi."},
     {t:"10,000 ppi", why:"Divide the pixels by the inches."},
     {t:"200 ppi", why:"That would be at 10 inches."},
     {t:"72 ppi", why:"The number stored in the file doesn’t decide this."}
   ]},
   {id:"d1u11-q36", lesson:"d1u11-l6", level:3, q:"A sports club sends a 120-pixel logo copied from its website for an A2 poster. What should you do?", options:[
     {t:"Ask for a vector version (SVG, PDF or EPS)", ok:true, why:"A vector logo stays sharp at any size; 120 pixels is far too small."},
     {t:"Upscale it with an app until it reaches 300 ppi", why:"Upscaling guesses details and edges stay soft."},
     {t:"Change its ppi number to 300 in an editor", why:"That doesn’t add pixels."},
     {t:"Use it as it is; logos are small", why:"Even a small logo on A2 needs far more pixels."}
   ]},
   {id:"d1u11-q37", lesson:"d1u11-l6", level:1, q:"What is preflight?", options:[
     {t:"Checking a print file for problems before printing", ok:true, why:"It covers size, images, fonts, colors, lines, edges and facts."},
     {t:"Printing the first copy of a job and throwing it away", why:"That is not preflight."},
     {t:"Choosing paper samples", why:"Paper choice is part of the spec."},
     {t:"Sending the file to the printer by plane", why:"The word comes from pilots’ checklists."}
   ]},
   {id:"d1u11-q38", lesson:"d1u11-l6", level:2, q:"A PDF is made on a computer that doesn’t have the font used for the headline. What happens?", options:[
     {t:"The app replaces the font, and the layout can change", ok:true, why:"That is a missing font, and preflight warns about it."},
     {t:"The headline is printed in the original font anyway, from the printer’s copy", why:"The font must be available to be embedded."},
     {t:"The headline disappears without a warning, always", why:"It is usually replaced, often with a warning."},
     {t:"The PDF becomes a PDF/X automatically", why:"Fonts don’t change the PDF version."}
   ]},
   {id:"d1u11-q39", lesson:"d1u11-l6", level:2, q:"A poster has 7 pt thin white text on a rich black background. What is the safest change?", options:[
     {t:"Make the white text bigger and bolder", ok:true, why:"Ink spreads into thin white strokes; bigger, bolder text stays readable."},
     {t:"Make the white text smaller so less ink surrounds it", why:"Smaller makes the problem worse."},
     {t:"Set the background in plain 100K", why:"That helps registration slightly but not thin strokes."},
     {t:"Add a thin black outline to the white letters", why:"An outline fills the letters even more."}
   ]},
   {id:"d1u11-q40", lesson:"d1u11-l6", level:3, q:"Esi checked her flyer on screen three times and found no errors. What is the best last step before sending it?", options:[
     {t:"Print it, read it on paper, and ask someone else to read it", ok:true, why:"People notice more on paper, and a second reader sees what you meant to write."},
     {t:"Run a spell checker one more time", why:"Spell checkers miss wrong dates, names and numbers."},
     {t:"Send it; three checks are enough", why:"Checking in the same way again finds the same things."},
     {t:"Make all the text bigger, so any errors are easier to see on screen", why:"Errors are found by careful reading, not size."}
   ]},
   {id:"d1u11-q41", lesson:"d1u11-l7", level:1, q:"What is PDF/X?", options:[
     {t:"A family of PDF standards for files sent to print", ok:true, why:"It is ISO 15930, with rules such as embedded fonts and an output intent."},
     {t:"A PDF that can only be opened on the computer that made it", why:"PDF/X files open anywhere."},
     {t:"An extra-large PDF for posters", why:"The X isn’t about size."},
     {t:"A PDF with its fonts removed to save space", why:"PDF/X requires embedded fonts."}
   ]},
   {id:"d1u11-q42", lesson:"d1u11-l7", level:2, q:"A printer asks for PDF/X-4. Your design has a soft shadow behind the headline. What happens to it?", options:[
     {t:"It can stay as live transparency", ok:true, why:"PDF/X-4 allows live transparency; the printer’s system handles it."},
     {t:"It must be removed from the design", why:"PDF/X-4 accepts it."},
     {t:"It will be flattened automatically, as in PDF/X-1a", why:"Flattening is required by PDF/X-1a, not X-4."},
     {t:"It turns the whole file into RGB", why:"Transparency doesn’t change the color mode."}
   ]},
   {id:"d1u11-q43", lesson:"d1u11-l7", level:2, q:"Which of these is NOT allowed in a PDF/X file?", options:[
     {t:"Comments and form fields", ok:true, why:"PDF/X forbids active content such as forms and video, and comments on the printed area."},
     {t:"Embedded fonts", why:"Embedded fonts are required."},
     {t:"Spot colors", why:"Spot colors are allowed."},
     {t:"A bleed around the trim of each page", why:"Bleed is allowed and expected."}
   ]},
   {id:"d1u11-q44", lesson:"d1u11-l7", level:3, q:"Mei made a white-border flyer on her phone and saved it as a PDF. What should she tell the copy shop?", options:[
     {t:"“RGB PDF, no bleed, white border, please print at 100%”", ok:true, why:"It tells the shop exactly what the file is and how to print it."},
     {t:"“PDF/X-1a with 3 mm bleed”", why:"That isn’t true of a phone PDF."},
     {t:"Nothing; all PDFs are the same", why:"Print PDFs differ in bleed and color."},
     {t:"“Please fit it to the page so it fills the paper to the edges”", why:"That changes the size and margins, and an office-size press may not print to the edge."}
   ]},
   {id:"d1u11-q45", lesson:"d1u11-l7", level:2, q:"Which is true of Scribus?", options:[
     {t:"It is free, needs a computer, and exports PDF/X with bleed", ok:true, why:"It is a free layout app for Windows, macOS and Linux."},
     {t:"It is a phone app for editing and filtering your vacation photos", why:"Scribus is a desktop layout app."},
     {t:"It can only export PNG pictures", why:"It exports PDF, including PDF/X."},
     {t:"It is a print shop that sells paper", why:"It is software."}
   ]},
   {id:"d1u11-q46", lesson:"d1u11-l7", level:1, q:"How is PDF/A different from PDF/X?", options:[
     {t:"PDF/A is for archiving; PDF/X is for printing", ok:true, why:"They are different ISO standards with different goals."},
     {t:"PDF/A is the newer version of PDF/X", why:"They are separate standards."},
     {t:"PDF/A is for A paper sizes; PDF/X is for US paper sizes", why:"The letters aren’t about paper size."},
     {t:"There is no difference", why:"Their rules and goals differ."}
   ]},
   {id:"d1u11-q47", lesson:"d1u11-l8", level:1, q:"What is a proof?", options:[
     {t:"A sample of the job to check before printing", ok:true, why:"You approve it or send corrections."},
     {t:"The bill for a print job", why:"That is an invoice."},
     {t:"Evidence that the printer is certified to print the job", why:"That is a certificate."},
     {t:"The first box of finished copies", why:"Proofs come before the full run."}
   ]},
   {id:"d1u11-q48", lesson:"d1u11-l8", level:2, q:"You want to check that the panels of a letter-fold brochure are in the right order. Which proof helps most?", options:[
     {t:"A hard proof, folded by hand", ok:true, why:"Folding a printout shows the real panel order."},
     {t:"A soft proof, viewed on a phone or laptop", why:"A flat screen view doesn’t show how panels fold."},
     {t:"A contract proof", why:"It is made for color; a simple printout is enough for folds."},
     {t:"A quote", why:"A quote is a price."}
   ]},
   {id:"d1u11-q49", lesson:"d1u11-l8", level:3, q:"Lucía’s quote request says: “200 flyers, A5, nice paper, 4/4, soon.” What must she add or fix?", options:[
     {t:"The paper weight and finish, bleed, and a real date", ok:true, why:"“Nice paper” and “soon” are vague; bleed changes the file."},
     {t:"Nothing; this is a complete spec", why:"The printer would have to guess the paper and deadline."},
     {t:"Only the color of the envelope", why:"Flyers don’t need envelopes."},
     {t:"A list of every font she used, with their version numbers", why:"Fonts are embedded in the PDF; the spec is about the order."}
   ]},
   {id:"d1u11-q50", lesson:"d1u11-l8", level:2, q:"What does “1/1” mean in a print spec?", options:[
     {t:"One ink, usually black, on both sides", ok:true, why:"The numbers are front, then back: one ink on each side."},
     {t:"One copy of one page", why:"The numbers are inks, not copies."},
     {t:"Full color on the front only", why:"That is 4/0: four inks on the front, none on the back."},
     {t:"One proof, sent by email before printing", why:"Proofs are listed separately."}
   ]},
   {id:"d1u11-q51", lesson:"d1u11-l8", level:2, q:"Two shops quote the same spec. One is cheaper. What should you check before choosing?", options:[
     {t:"What each quote includes: proofs, delivery, tax", ok:true, why:"A lower price may leave out costs the other includes."},
     {t:"Which shop has the nicer logo and the friendlier website", why:"That says little about the job."},
     {t:"Nothing; always choose the cheaper one", why:"Hidden costs can change the total."},
     {t:"Whether you can order ten times more", why:"Order what you need."}
   ]},
   {id:"d1u11-q52", lesson:"d1u11-l8", level:3, q:"After making five corrections, Ana sends the file back without checking it again. What is the risk?", options:[
     {t:"A correction may have moved or changed something else", ok:true, why:"Compare the old and new versions before sending."},
     {t:"There is no risk, because corrections can only fix things", why:"Changes can cause new problems, such as text pushed off the grid."},
     {t:"The printer will refuse a second file", why:"Printers expect corrected files."},
     {t:"The file will lose its bleed", why:"Not usually; the bigger risk is an accidental change."}
   ]},
   {id:"d1u11-q53", lesson:"d1u11-l9", level:1, q:"What is greenwashing?", options:[
     {t:"Making something seem greener than it really is", ok:true, why:"It uses vague words, empty symbols or claims that can’t be proven."},
     {t:"Washing the printing plates with a green cleaner after each job", why:"That is not what the word means."},
     {t:"Printing with green ink", why:"Ink color is not greenwashing."},
     {t:"Recycling paper twice", why:"That is recycling."}
   ]},
   {id:"d1u11-q54", lesson:"d1u11-l9", level:2, q:"What does the FSC Recycled label mean?", options:[
     {t:"It is made from 100% recycled fiber", ok:true, why:"FSC Recycled is for all-recycled material."},
     {t:"The product must be recycled after use", why:"The label is about what the paper is made of."},
     {t:"All the fiber comes from certified forests", why:"That is FSC 100%."},
     {t:"Any paper with some recycled fiber in it", why:"Mixed material is FSC Mix."}
   ]},
   {id:"d1u11-q55", lesson:"d1u11-l9", level:3, q:"A sports club isn’t sure whether 150 or 400 flyers will be used. Which plan is most sustainable?", options:[
     {t:"Print 150 digitally now; reprint if they run out", ok:true, why:"Print on demand avoids boxes of unused flyers."},
     {t:"Print all 400 on an offset press, because each copy is cheaper", why:"Unused copies are waste, whatever they cost."},
     {t:"Print 400 on recycled paper", why:"Recycled paper helps, but unused copies still waste it."},
     {t:"Print none and hope people hear about it", why:"The flyer has a job to do."}
   ]},
   {id:"d1u11-q56", lesson:"d1u11-l9", level:2, q:"Why might a repair café flyer say “every first Saturday” instead of one date?", options:[
     {t:"Leftover flyers stay useful for months", ok:true, why:"Undated wording keeps copies from becoming waste."},
     {t:"Dates are not allowed on flyers in many places", why:"Dates are fine when the event is one-off."},
     {t:"It uses less ink", why:"The amount of ink is about the same."},
     {t:"It looks more modern", why:"The reason is waste, not style."}
   ]},
   {id:"d1u11-q57", lesson:"d1u11-l9", level:2, q:"What do the US FTC Green Guides say about claims like “eco-friendly”?", options:[
     {t:"Avoid broad claims; make specific, provable ones", ok:true, why:"Broad claims are hard or impossible to substantiate."},
     {t:"Use them on every product", why:"The guides warn against them."},
     {t:"They are fine on any product if the words are printed in green", why:"Color doesn’t make a claim true."},
     {t:"They apply only to food", why:"They apply to environmental marketing claims in general."}
   ]},
   {id:"d1u11-q58", lesson:"d1u11-l9", level:3, q:"A one-day festival flyer is planned with plastic lamination and glitter. What is the better choice?", options:[
     {t:"Leave both off; they do no job and can hinder recycling", ok:true, why:"Use special finishes only where they are needed, such as wipe-clean menus."},
     {t:"Keep them both, and add the words “eco-friendly” to the back", why:"A vague claim doesn’t change the finish."},
     {t:"Laminate both sides to make it last longer", why:"A one-day flyer doesn’t need to last."},
     {t:"Add more glitter so people keep it", why:"Glitter is usually plastic or metal."}
   ]},
   {id:"d1u11-q59", lesson:"d1u11-l10", level:2, q:"What should a print plan settle before the design starts?", options:[
     {t:"Size, quantity, paper and the route to a file", ok:true, why:"They decide the page size, bleed and how colors must be set."},
     {t:"The headline typeface", why:"Important, but it comes after the job is defined."},
     {t:"The color of one symbol", why:"That is a detail for later."},
     {t:"The words of the thank-you email to the printer", why:"It is useful, but it is not a planning decision."}
   ]},
   {id:"d1u11-q60", lesson:"d1u11-l10", level:3, q:"Your poster has a white border and nothing touches the edges. Which route can work for a copy shop?", options:[
     {t:"The phone route: PNG to PDF, sent as “RGB PDF, no bleed”", ok:true, why:"No bleed is needed, so a simple PDF can be enough."},
     {t:"Only a PDF/X-1a made in a layout app, with crop marks and bleed", why:"This is possible, but not necessary for this simple job."},
     {t:"Only a press check", why:"A press check is a kind of proof, not a route to a file."},
     {t:"Renaming the PNG to .pdf", why:"Renaming doesn’t make a PDF."}
   ]},
   {id:"d1u11-q61", lesson:"d1u11-l10", level:3, q:"Which print plan is NOT consistent?", options:[
     {t:"A dark background to every edge, via the phone route", ok:true, why:"Color to the edges needs bleed, which the phone route can’t make."},
     {t:"A white-border flyer, phone route, copy shop", why:"Consistent: no bleed is needed."},
     {t:"A full-bleed poster in the shop’s template, PDF proof", why:"Consistent: the template includes bleed."},
     {t:"A 16-page program in Scribus, PDF/X-4, saddle stitched", why:"Consistent: 16 is a multiple of four."}
   ]},
   {id:"d1u11-q62", lesson:"d1u11-l10", level:2, q:"Where does the note to the printer about quantity and paper belong?", options:[
     {t:"In your message or order, not on the design", ok:true, why:"The printed piece is for readers; the spec is for the printer."},
     {t:"In small text at the very bottom of the poster itself", why:"It would be printed on every copy."},
     {t:"In the bleed area", why:"The bleed is cut off, but notes don’t belong in the artwork."},
     {t:"In the file name only", why:"File names are easy to miss; send a clear spec."}
   ]},
   {id:"d1u11-q63", lesson:"d1u11-l11", level:2, q:"How can you test whether your final poster works at a distance, without a print shop?", options:[
     {t:"Show it at real size, or print it at home, and step back", ok:true, why:"Real size at the real distance is the honest test."},
     {t:"Look at it as a small thumbnail on your phone, held at arm’s length", why:"A thumbnail is much smaller than the real poster."},
     {t:"Count the words", why:"Word count alone doesn’t show readability."},
     {t:"Ask an AI to rate it", why:"A test with your own eyes at the real distance is more reliable."}
   ]},
   {id:"d1u11-q64", lesson:"d1u11-l10", level:1, q:"In a print job, what comes right after preflight?", options:[
     {t:"Making the PDF the printer asks for", ok:true, why:"Check the file, then export the final PDF."},
     {t:"Agreeing the spec and the price with the printer", why:"That comes first."},
     {t:"Choosing the paper size", why:"That is part of the spec, at the start."},
     {t:"Printing the full run", why:"The proof and sign-off come first."}
   ]},
   {id:"d1u11-q65", lesson:"d1u11-l11", level:2, q:"Your final poster has a dark background. In the Design Lab, what fills the bleed?", options:[
     {t:"The page Background color", ok:true, why:"The lab fills the bleed with the page Background, so a dark page runs to every edge."},
     {t:"White, always", why:"Only a white Background leaves the bleed white."},
     {t:"Nothing; the lab has no bleed", why:"Bleed and trim shows the bleed band around the page."},
     {t:"Every shape on the page, stretched to the edge", why:"Shapes stay where you put them."}
   ]},
   {id:"d1u11-q66", lesson:"d1u11-l11", level:3, q:"While preflighting, you find that August 21 is a Thursday in the market’s year, but the poster says Friday. What should you do?", options:[
     {t:"Ask the committee which is right, the day or the date", ok:true, why:"Facts belong to the client. Ask before anything is printed."},
     {t:"Change it to Thursday yourself", why:"Maybe the date is wrong, not the day. Only the committee knows."},
     {t:"Leave it; readers will work it out", why:"A wrong date on 100 posters is the most expensive kind of mistake."},
     {t:"Remove the day and keep only the date", why:"That hides the problem; the committee still needs to know."}
   ]},
   {id:"d1u11-q67", lesson:"d1u11-l11", level:2, q:"What is the best way to compare your starting poster with your final one in the Design Lab?", options:[
     {t:"Open the comparison and drag the wipe slider", ok:true, why:"The wipe shows both versions in the same place, so every change is easy to see."},
     {t:"Delete the starting version first", why:"Then there is nothing to compare."},
     {t:"Look at the final version only, and remember the first", why:"Memory misses small changes."},
     {t:"Export both as PNGs and print them on the same sheet", why:"It can work, but the wipe in the lab is quicker and more exact."}
   ]},
   {id:"d1u11-q68", lesson:"d1u11-l11", level:2, q:"Which part of the message to the printer is missing here? “100 A4 posters on 170 gsm silk. PDF with 3 mm bleed attached. We need them by August 14.”", options:[
     {t:"The proof you want", ok:true, why:"Ask for a proof, such as a PDF proof, before the run is printed."},
     {t:"The quantity", why:"It says 100."},
     {t:"The paper", why:"It says 170 gsm silk."},
     {t:"The deadline", why:"It says August 14."}
   ]},
   {id:"d1u11-q69", lesson:"d1u11-l11", level:1, q:"In this unit’s final poster, why does every word stay inside the green safe line?", options:[
     {t:"The cut can move a little, and words near the edge may be cut", ok:true, why:"The safe area keeps words away from where the blade may cut."},
     {t:"The green line is the edge of the paper", why:"That is the dashed trim line."},
     {t:"Printers can’t print near the edge at all", why:"With bleed, color can go right to the edge."},
     {t:"It makes the poster use less ink", why:"The safe area is about the cut, not ink."}
   ]},
   {id:"d1u11-q70", lesson:"d1u11-l10", level:2, q:"Why test the plan’s background and text colors in the lab before building the poster?", options:[
     {t:"A failing color is cheap to change before the whole poster depends on it", ok:true, why:"Testing first saves rework, as printers test before a long run."},
     {t:"The lab can’t check contrast on a finished poster", why:"It can; testing early just saves work."},
     {t:"Copy shops require a color test file", why:"They don’t; the test is for you."},
     {t:"Colors look the same on screen and paper, so one test is enough", why:"Screen and paper differ; the test checks contrast, not the final print color."}
   ]}
  ]
});

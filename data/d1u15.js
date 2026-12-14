/* Visual Design · Unit 15 · Capstone: your design portfolio */
ICA.addUnit({
  id:"d1u15", track:"d1", n:15, title:"Capstone: your design portfolio", icon:"🗂️",
  blurb:"The last unit of the track. You build one rubric from everything you have learned, then use it on three projects of your own: a poster, a small identity, and a screen or social set. Each project goes from a brief to a plan, versions in the Design Lab, a self-review, a revision and a finished file. You write case studies, build a portfolio with free tools without sharing private details, redo the plain flyer from Unit 1 to see how far you have come, and plan how to keep your skills growing.",
  goals:[
    "Score any design with an eight-part rubric, using evidence you can point to",
    "Choose three portfolio projects that show different skills, with honest briefs",
    "Take a poster from brief to finished file, with saved versions, a self-review and a revision",
    "Make a small identity: a mark, a palette, type and one application",
    "Design a consistent set of social posts or phone screens",
    "Write a short, honest case study for each project",
    "Build a portfolio as a PDF or a free web page, and keep private details private",
    "Compare your Unit 1 flyer with the same task today, fairly",
    "Plan regular practice: practice briefs, a critique group, copy studies and design communities"
  ],
  read:[
    {book:"gdppf", where:"Chapter 2 “Design Process”", note:"Free. The process from the brief to concepts and review. Read it again as a summary of the track before the projects."}
  ],
  sources:[
    {t:"W3C: Web Content Accessibility Guidelines (WCAG) 2.2", url:"https://www.w3.org/TR/WCAG22/"},
    {t:"Butterick’s Practical Typography: Summary of key rules", url:"https://practicaltypography.com/summary-of-key-rules.html"},
    {t:"Behance Help Center: Is Behance free?", url:"https://help.behance.net/hc/en-us/articles/204483894"},
    {t:"National Gallery of Art: Copyist Program", url:"https://www.nga.gov/employment-opportunities/copyist"}
  ],
  checkpoint:["d1u15-q02","d1u15-q08","d1u15-q14","d1u15-q20","d1u15-q26","d1u15-q32","d1u15-q38","d1u15-q44","d1u15-q50","d1u15-q56","d1u15-q62","d1u15-q68"],
  lessons:[
  {
    id:"d1u15-l1", title:"A rubric for the whole track", minutes:80,
    goals:[
      "Make a quick starting poster, to compare with at the end of the unit",
      "Name the eight parts of the design rubric and what each one checks",
      "Tell the three levels apart by things you can see or measure",
      "Score a design with evidence, one or two parts at a time"
    ],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. A review of the principles behind parts 2 and 5 of the rubric."}],
    hook:{q:"Three friends look at the same poster. One says “Nice!”, one says “Too busy” and one says “I like the colors.” What do they need, so that their opinions can be compared?", options:["More time to look","The same list of things to check, with clear levels","A design degree","A vote on the best poster"], answer:1, reveal:"**The same list of things to check, with clear levels.** “Nice” and “too busy” are feelings. A [[analytic-rubric|rubric]] turns them into questions everyone can answer the same way: can you read the date from two meters? Does all the text pass the contrast check? This lesson builds one rubric for the whole track. You will use it on every project in this unit."},
    learn:[
      {h:"The last unit", body:[
        {lead:"This is the capstone of the Visual Design track. You won’t learn many new ideas here. You will use the ones you have, on projects of your own."},
        "By the end of the unit you will have three finished projects, a short case study for each one, and a portfolio you can share. The unit has twelve lessons:",
        {ol:[
          "A rubric for the whole track (this lesson)",
          "Choosing your projects",
          "Project 1, a poster: plan and build, then review and finish (two lessons)",
          "Project 2, a small identity: the mark, then the palette, type and one application (two lessons)",
          "Project 3, a screen or social set: plan and build, then finish the set (two lessons)",
          "Writing case studies",
          "Building your portfolio with free tools",
          "Before and after: the Unit 1 flyer, again",
          "Keeping your skills growing"
        ]},
        "The projects take time. Each one spreads over two lessons, and you can pause between them. Everything works in the Design Lab on a phone or a computer. Some optional steps use free apps that need a computer."
      ]},
      {h:"Your starting poster", body:[
        "Before you review anything, make one poster quickly, the way you would make it today. In lesson 12 (the last lesson) you will make the same poster again, and the Design Lab will show the two side by side.",
        {lab:"design", tool:"poster", task:"d1u15-l1-s0", start:"poster-blank", textLabel:"Your brief", t:"Starting task: a 20-minute poster",
          prompt:"Make a poster for Outdoor Film Night in about 20 minutes, without sketches or research. Then save it.",
          text:"**Starting task: a 20-minute poster.**\n\nThe Linden Park Friends show a free film outdoors every summer. Last year, few families came. Kwame Asante, who runs the group, says: “People walk past our posters. We need them to stop, see that it’s free and for families, and remember the date.”\n\nThe poster is A4, printed in color, for the park gates, the library and cafés.\n\n**Words to use:**\nOutdoor Film Night\nThe Moonlit Kite: an animated film for all ages, with captions\nFriday, July 24 · Gates open 7:30 p.m. · Film at dusk, about 8:45 p.m.\nLinden Park, the big lawn by the fountain\nFree. Bring a blanket or a chair.\nIf it rains: Linden Library hall\nlindenfilm.example\n\n**Your task:** make the poster in about 20 minutes. Make sure **Grid** is on. Use **＋ Text**, **＋ Shape**, **＋ Image** and **＋ Symbol** (there is a moon and a star). Then tap **☆ Save**, and tap **☆ Mark best** on your poster under **Saved versions**, so the last lesson can find it.",
          rubric:["The event name is the first thing people see","The day, date and time are easy to find","“Free” and “for all ages” are easy to see","Every text block shows ✓ for contrast in the lab","Blocks line up with the grid, and nothing touches the edge","I saved my poster in the lab"]},
        "Keep this version, even if you don’t like it. Tap **☆ Mark best** on it under **Saved versions**, so later tasks can find it."
      ]},
      {h:"From checklists to one rubric", body:[
        "Every Design Lab task in this track came with a short checklist: yes or no for each point. A full rubric does more. It names the parts of good design, and for each part it describes what you see at different levels.",
        "The Articulation track built the same kind of tool for speaking. The words are the same here:",
        {list:[
          "Each part of the rubric is a [[rubric-criterion|criterion]] (plural: criteria), such as “type” or “color and contrast”.",
          "The short text for each level is a [[rubric-descriptor|descriptor]].",
          "An [[analytic-rubric|analytic rubric]] gives a level to each part separately. So you can see which part is strong and which part needs work."
        ]},
        "A rubric doesn’t replace your eye or a test with real people. It makes sure you look at everything, in the same way, every time. That matters most when you review your own work, because you know what you meant, and that makes it hard to see what you made."
      ]},
      {h:"Eight parts, three levels", body:[
        "The rubric has eight parts. Together they cover the whole track.",
        {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="4" y="4" width="332" height="292" rx="8" stroke-width="1.5"/><text x="16" y="28" font-weight="bold">Part</text><text x="236" y="28" text-anchor="middle" font-weight="bold">3</text><text x="276" y="28" text-anchor="middle" font-weight="bold">2</text><text x="316" y="28" text-anchor="middle" font-weight="bold">1</text><path class="d-ink" d="M12 38H328" stroke-width="1"/><text x="16" y="62">1 Purpose and audience</text><text x="16" y="92">2 Hierarchy, composition</text><text x="16" y="122">3 Type</text><text x="16" y="152">4 Color and contrast</text><text x="16" y="182">5 Layout and alignment</text><text x="16" y="212">6 Images and graphics</text><text x="16" y="242">7 Accessibility</text><text x="16" y="272">8 Craft and consistency</text><g class="d-soft" stroke-width="1.5"><circle cx="236" cy="58" r="8"/><circle cx="276" cy="58" r="8"/><circle cx="316" cy="58" r="8"/><circle cx="236" cy="88" r="8"/><circle cx="276" cy="88" r="8"/><circle cx="316" cy="88" r="8"/><circle cx="236" cy="118" r="8"/><circle cx="276" cy="118" r="8"/><circle cx="316" cy="118" r="8"/><circle cx="236" cy="148" r="8"/><circle cx="276" cy="148" r="8"/><circle cx="316" cy="148" r="8"/><circle cx="236" cy="178" r="8"/><circle cx="276" cy="178" r="8"/><circle cx="316" cy="178" r="8"/><circle cx="236" cy="208" r="8"/><circle cx="276" cy="208" r="8"/><circle cx="316" cy="208" r="8"/><circle cx="236" cy="238" r="8"/><circle cx="276" cy="238" r="8"/><circle cx="316" cy="238" r="8"/><circle cx="236" cy="268" r="8"/><circle cx="276" cy="268" r="8"/><circle cx="316" cy="268" r="8"/></g></svg>', alt:"A score sheet with eight rows: purpose and audience, hierarchy and composition, type, color and contrast, layout and alignment, images and graphics, accessibility, and craft and consistency. Each row has three circles, for levels 3, 2 and 1.", cap:"The score sheet: one level for each part, with evidence beside it in your notes."},
        "Each part has three levels:",
        {list:[
          "**3, Strong:** every sign of this part is there, across the whole design.",
          "**2, Developing:** some signs are there, but one is missing or weak in places.",
          "**1, Not yet:** the signs are mostly missing, and a viewer would notice."
        ]},
        {tip:"Three levels are enough to judge your own work. With five or more, it gets hard to say why a design is a 3 and not a 4."}
      ]},
      {h:"Part 1: purpose and audience", body:[
        "Does the design do its job for the people it is for? This part draws on Unit 1 ({{purpose-audience-message|purpose, audience and message}}) and Unit 14 (briefs and testing).",
        {table:[["Level","What you can check"],["3 Strong","In a [[five-second-test|five-second test]], someone from the audience can say what it is and what to do. Every fact in the brief is there and correct. The words, pictures and colors fit the audience in the brief."],["2 Developing","The tester knows what it is, but not what to do, or needs much longer than five seconds. One fact is hard to find, or the tone fits only part of the audience."],["1 Not yet","After five seconds the tester can’t say what it is, or a key fact (date, place, price, action) is missing or wrong."]]},
        {key:"Quick test: show it for five seconds, then ask “What is it? What should you do?”"},
        "If nobody is around, send a phone photo to a friend with the two questions, and ask them to answer after one look. Checking it yourself after a break is weaker evidence, so say so in your notes."
      ]},
      {h:"Part 2: hierarchy and composition", body:[
        "Does the eye know where to go first, second and third? This part draws on Unit 3 ({{visual-hierarchy-guide|hierarchy}}, {{contrast-and-emphasis|contrast and emphasis}}, {{visual-balance-guide|balance}}).",
        {table:[["Level","What you can check"],["3 Strong","One clear [[focal-point|focal point]]. In the [[squint-test|squint test]] you see about three levels: the main message, the key facts and the details. The order matches what the brief says matters most. Empty space is in a few large areas, not scattered."],["2 Developing","There is a focal point, but a second thing competes with it. Or the details are as strong as the key facts in places."],["1 Not yet","Nothing leads: several things shout at once, or everything is the same size."]]},
        {key:"Quick test: tap **Squint test** in the lab. Name what you see first, second and third."}
      ]},
      {h:"Your turn 1: score a poster", body:[
        {h:"Your turn 1"},
        "Here is a poster for an invented plant fair. Give it a level for **purpose and audience** and for **hierarchy and composition**. For each level, write one piece of evidence in your notes: something you can point to.",
        {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="70" y="6" width="200" height="284" stroke-width="2"/><rect class="d-sage" x="82" y="18" width="176" height="120" stroke-width="0"/><circle class="d-gold" cx="128" cy="70" r="26" stroke-width="0"/><circle class="d-rose" cx="196" cy="88" r="34" stroke-width="0"/><circle class="d-lup" cx="236" cy="50" r="18" stroke-width="0"/><text x="170" y="160" text-anchor="middle">Spring Plant Fair</text><text class="s" x="170" y="178" text-anchor="middle">Seedlings, herbs, fruit trees</text><text x="170" y="204" text-anchor="middle" font-weight="bold">EVERYTHING HALF PRICE</text><text x="170" y="222" text-anchor="middle" font-weight="bold">AFTER 2 P.M.!</text><text class="s" x="170" y="246" text-anchor="middle">Sunday, April 26</text><text class="s" x="170" y="262" text-anchor="middle">Old Market Square</text><text class="s" x="170" y="278" text-anchor="middle">10 a.m. to 4 p.m.</text></svg>', alt:"A portrait poster. The top half is a large colorful picture of round shapes. Under it, Spring Plant Fair is in normal-size text, with a small line about seedlings, herbs and fruit trees. Then, in large bold capitals, EVERYTHING HALF PRICE AFTER 2 P.M.! Under that, in small text: Sunday, April 26, Old Market Square, 10 a.m. to 4 p.m.", cap:"An invented poster to score. The brief says: get local families to come to the fair."},
        "The answers are at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        "**Answers to Your turn 1.**",
        {list:[
          "**Purpose and audience: 2, Developing.** From the picture and the name under it, most people would get that it is a plant sale, and every fact is there, so it isn’t a 1. But in five seconds they would remember “half price”, not “Spring Plant Fair”, and the date, time and place are the smallest text on the page. A family would know what it is, but not when or where to go.",
          "**Hierarchy and composition: 1, Not yet.** The picture and the bold sale line both shout, and they compete. The name of the event, which the brief needs first, is the third or fourth thing you see. The date, place and time are the weakest text on the page."
        ]},
        "If you gave hierarchy a 2, check the descriptor: “a second thing competes” is level 2, but here the main message doesn’t lead at all. The evidence decides the level, not your general feeling."
      ]},
      {h:"Part 3: type", body:[
        "Can people read it easily, and does the type fit the job? This part draws on Units 5 and 6 ({{choosing-typefaces|choosing typefaces}}, {{typeface-pairing-guide|pairing}}, {{type-size-scale|size and scale}}, {{measure-line-length|line length}}).",
        {table:[["Level","What you can check"],["3 Strong","One or two typefaces, chosen for the job. Body text is a reading size for its distance: about 10–12 pt in print held in the hand, 16 px or more on screens. [[leading|Line height]] is about 1.3–1.5, and lines in paragraphs hold about 45–75 characters. A few clearly different sizes, from a [[type-scale|type scale]]. No stretched letters and no long blocks in capitals."],["2 Developing","Readable, but there are three or more typefaces, or sizes that are almost the same. Or one block is too small, too long or too tight."],["1 Not yet","Some text is hard to read from its viewing distance, or the typefaces fight each other or the message."]]},
        {key:"Quick test: count the typefaces and the sizes. Check body size and line length."}
      ]},
      {h:"Part 4: color and contrast", body:[
        "Do the colors help the message, and can everyone read the text? This part draws on Unit 4 ({{wcag-color-contrast|contrast and WCAG}}, {{building-a-palette|building a palette}}).",
        {table:[["Level","What you can check"],["3 Strong","A small palette: about two to four colors plus neutrals, with one color leading. All text passes WCAG level AA: 4.5 : 1 for normal text and 3 : 1 for [[large-scale-text|large text]]. Key graphics reach 3 : 1. The [[accent-color|accent color]] marks what matters most."],["2 Developing","All text passes, but there are too many colors, or the accent is used everywhere so it marks nothing."],["1 Not yet","Some text fails the contrast check, or the colors work against the message."]]},
        "The Poster Desk checks contrast for you. Select a text block and look under **Color** for **✓ Contrast with what’s behind it**, with the ratio. Near the limit the lab shows the exact number, for example “4.48 (just under 4.5)”. That still fails."
      ]},
      {h:"Part 5: layout and alignment", body:[
        "Is there a clear structure under the design? This part draws on Units 3 and 7 ({{alignment-and-proximity|alignment and proximity}}, {{columns-and-gutters|columns and gutters}}).",
        {table:[["Level","What you can check"],["3 Strong","Blocks follow a grid, with equal margins. Each block shares an edge or a center line with at least one other block. Related items are close; groups are separated by clearly bigger gaps. Nothing touches the edge, or another block, by accident."],["2 Developing","Mostly aligned, but one or two blocks are off the grid, or the gaps between groups are uneven."],["1 Not yet","Blocks are placed at random. Margins differ, or things touch and overlap."]]},
        {key:"Quick test: make sure **Grid** is on. Follow each left edge down the page with your finger. How many different edges are there?"}
      ]},
      {h:"Part 6: images and graphics", body:[
        "Does every picture, symbol and shape do a job? This part draws on Units 8 and 9 ({{image-jobs-in-design|what images do}}, {{image-resolution-size|resolution}}, {{finding-free-images|images you may use}}, {{consistent-icon-sets|consistent icons}}).",
        {table:[["Level","What you can check"],["3 Strong","Each image shows, explains or sets the mood the brief asks for. Images are sharp at the final size and cropped on purpose. You have permission or a license, with credit where it is needed. Symbols in a set share one style."],["2 Developing","Images help, but one is only decoration, a little soft, or cropped badly. Or symbols mix styles."],["1 Not yet","An image is stretched, blurry, misleading or used without permission."]]},
        {tip:"A design with no images can still be a 3. Score whether it needs one. A typographic poster that works with words alone is strong here."}
      ]},
      {h:"Part 7: accessibility", body:[
        "Can people with different eyes, bodies and devices use it? This part draws on many units: Unit 1 ({{design-ethics-accessibility|accessible from day one}}), Unit 4 (color vision), Unit 8 ({{writing-alt-text|alt text}}), Unit 12 ({{accessibility-in-practice|WCAG on screens}}) and Unit 13 ({{motion-accessibility|motion}}).",
        {table:[["Level","What you can check"],["3 Strong","Nothing depends on color alone. Text is large enough for its reading distance, in plain words. On screens: alt text for images that carry meaning, tap targets of at least 24 × 24 CSS px (44 is better), and a sensible reading order. Any motion is short or can be paused, and nothing flashes more than three times a second."],["2 Developing","Most checks pass, but one is missing, such as alt text or a small tap target."],["1 Not yet","Some people can’t use it: key information only in color, text too small or too faint, or flashing."]]},
        {key:"Quick test: the gray test from Unit 1. Take a screenshot, apply a black-and-white filter in your phone’s photo editor, and check that you can still tell everything apart."}
      ]},
      {h:"Part 8: craft and consistency", body:[
        "Is it finished with care? This part draws on Units 10, 11 and 14 ({{brand-guidelines-guide|brand guides}}, {{print-resolution-preflight|preflight}}, {{version-control-design|version control}}).",
        {table:[["Level","What you can check"],["3 Strong","No typos, and every fact matches the brief. Repeated things look the same: the same gap between groups, one heading style. The file is exported at the right size and format, and versions are saved with clear names. In a set, colors, type and spacing match."],["2 Developing","One or two small slips: an uneven gap, an extra text style, a typo in a detail."],["1 Not yet","Several slips, a typo in the main message, or the wrong size or format."]]},
        "Craft is the part people notice last and remember longest. A misspelled title can undo good work everywhere else."
      ]},
      {h:"Your turn 2: make vague feedback checkable", body:[
        {h:"Your turn 2"},
        "People often give design feedback in words like these. You can’t check any of them. In your notes, rewrite each one as something a person could check on the design, and name the rubric part it belongs to.",
        {ol:["“It pops.”","“It feels messy.”","“The font is weird.”","“Too much going on.”","“It looks professional.”"]},
        "Model rewrites are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        "**Answers to Your turn 2** (model rewrites; yours will be different):",
        {ol:[
          "“The title is three times the size of anything else, and it is the only orange thing on the page.” (Hierarchy and composition; color)",
          "“The text blocks start at four different left edges, and the gaps between them are all different.” (Layout and alignment)",
          "“The body text is in a script face at 9 pt, and I can’t read the time from one meter away.” (Type)",
          "“In the squint test I see six things of the same weight, and no focal point.” (Hierarchy and composition)",
          "“One typeface, every text block passes contrast, every gap between groups is the same, and there are no typos.” (Type; color and contrast; craft)"
        ]},
        "Check your rewrites: each one names something you could point to on the page, or measure in the lab."
      ]},
      {h:"Using the rubric on your own", body:[
        {list:[
          "**Evidence first, then the level.** Write what you see (“three typefaces; date at 9 pt”). Then choose the level that matches the evidence.",
          "**One or two parts at a time.** Nobody can check eight things at once. Look again for each pair of parts.",
          "**Read the profile, not the total.** Two posters can both score 18 out of 24. One may fail contrast; the other may have weak images. They need different fixes. Any 1 matters more than the total.",
          "**Take a break first.** Review the next day if you can. Unit 14 called this getting [[fresh-eyes-check|fresh eyes]] ({{running-a-critique|running a critique}}): time away helps you see what you made, not what you meant.",
          "**Check your judgment against someone else’s.** Ask one person to score two parts with you. If your levels often differ, look at the evidence together. The Articulation track calls this [[self-assessment-calibration|calibration]]."
        ]},
        {key:"A piece is ready for your portfolio when no part is at 1 and most parts are at 3."}
      ]},
      {h:"Your turn 3: fix the weakest part", body:[
        "Now use the rubric on your starting poster, and fix only the part that scored lowest.",
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l1-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: fix the weakest part",
          prompt:"Open your Outdoor Film Night poster, score it with the eight-part rubric, fix only the weakest part, and compare the two versions.",
          text:"**Fix the weakest part.**\n\n1. When the task opens, choose your film night poster under **Start from a saved version…**, then tap **Replace this page**. If you have none on this device, add the seven lines of the brief to the blank page first, all at one size.\n2. Tap **☆ Save** and name the version **Start**.\n3. Score the poster with the eight parts in your notes, with one piece of evidence for each.\n4. Find the lowest part. If two are equal, choose the one that matters more for the brief (families must see “free” and the date).\n5. Change only what that part needs. For example, for color and contrast, fix every text block that doesn’t show ✓.\n6. Tap **☆ Save** and name the version **Rubric fix**.\n7. Under **Rubric fix**, choose **Start** in **Compare with…**, and drag the line.",
          rubric:["I saved two versions named Start and Rubric fix","My notes give a level and evidence for all eight parts","I changed only the weakest part","That part would now score at least one level higher","Every text block shows ✓ for contrast","I compared the two versions with Compare with…"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Scores for Start: purpose 2 (“free” is small, at the bottom) · hierarchy 2 (the moon picture competes with the title) · type 2 (three typefaces) · color 1 (the date is light yellow, #E9C84A, on white: 1.64 : 1) · layout 2 (two blocks off the grid) · images 3 · accessibility 1 (the date fails contrast) · craft 3.\nWeakest part: color and contrast (and accessibility, for the same reason).\nChange: the date band is now dark blue, #2F4A7A, with white text (8.82 : 1). The yellow is only in the moon.\nRubric fix: color 3, accessibility 3. Nothing else changed.",
          label:"Model answer to Your turn 3"},
        "One change fixed two parts, because the faint date was both a color problem and an accessibility problem. That happens often. Notice also what the model didn’t do: it didn’t start again. Small, scored changes are how the projects in this unit will improve."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Choosing a level from a general feeling","Write the evidence first, then choose the level"],["Checking all eight parts in one look","Look again for each one or two parts"],["Adding up the score and stopping","Read the profile: fix any 1 first"],["Scoring a text-only design low on images","Score whether it needs an image"],["Reviewing right after you finish","Take a break, or ask someone else to score two parts"]]}
      ]},
      {h:"Key words", body:[
        {terms:["analytic-rubric","rubric-criterion","rubric-descriptor","five-second-test","squint-test","self-assessment-calibration"]}
      ]}
    ],
    try:[
      {id:"d1u15-l1-x1", after:3, type:"mcq", q:"Why does this unit use an analytic rubric, with a level for each part, instead of one overall score?", options:[
        {t:"It shows which part is strong and which part needs work", ok:true, why:"A separate level for each part tells you what to fix next."},
        {t:"It is faster to fill in than one overall score", why:"It takes longer. The extra detail is the point."},
        {t:"It makes every design score higher", why:"A rubric doesn’t change the design; it only describes it."},
        {t:"It means you never need a test with real people", why:"A rubric doesn’t replace testing with the audience."}]},
      {id:"d1u15-l1-x2", after:5, type:"sort", q:"Sort each note into level 3 (Strong) or level 1 (Not yet) for hierarchy and composition.", buckets:["3 Strong","1 Not yet"], items:[
        {t:"“In the squint test I see the title, then the date band, then small text.”", b:0, why:"It shows about three levels, in a clear order."},
        {t:"“The photo, the price and the title are all equally loud.”", b:1, why:"Nothing leads."},
        {t:"“Every line is the same size and centered.”", b:1, why:"There is no focal point at all."},
        {t:"“The title leads, and the empty space is in one big area at the top.”", b:0, why:"It has a clear focal point, and the empty space is grouped."},
        {t:"“Small decorations are spread over every gap.”", b:1, why:"Scattered elements give the eye nowhere to rest and nothing to follow."}]},
      {id:"d1u15-l1-x3", after:13, type:"match", q:"Match each thing you notice with the rubric part it belongs to.", pairs:[
        ["The date text shows 3.1 : 1 at 11 pt","Color and contrast","Normal text needs 4.5 : 1."],
        ["Four different typefaces","Type","One or two is usually enough."],
        ["“Wensday” in the date line","Craft and consistency","A typo is a craft slip."],
        ["Two blocks start a few points left of the others","Layout and alignment","They miss the shared edge."],
        ["A pixelated photo","Images and graphics","Images should be sharp at the final size."],
        ["A tester can’t say what the event is","Purpose and audience","The design doesn’t do its job in five seconds."]]},
      {id:"d1u15-l1-x4", after:9, type:"mcq", q:"A poster’s small text is #777777 on white, and the lab shows “4.48 (just under 4.5)”. What level should color and contrast get, if everything else in that part is strong?", options:[
        {t:"1, Not yet: some text fails the check", ok:true, why:"4.48 is under 4.5, so normal text fails AA. The descriptor for level 1 is “some text fails the contrast check”."},
        {t:"3, Strong: 4.48 rounds to 4.5", why:"Pass or fail uses the exact value. 4.48 fails."},
        {t:"2, Developing: it is close", why:"Level 2 in this rubric needs all text to pass."},
        {t:"No level: the rule only applies to screens", why:"Contrast matters on paper too; the track uses WCAG’s numbers as a guide for print."}]},
      {id:"d1u15-l1-x5", after:11, type:"mcq", q:"Hyun-woo’s poster uses only type: a big title, a date band and small details. No images. How should he score images and graphics?", options:[
        {t:"Score whether it needs one; with words alone it can be a 3", ok:true, why:"The part scores whether pictures do a job, not how many there are."},
        {t:"1, because there are no images", why:"A typographic design can do its job without pictures."},
        {t:"Leave the part out, because it only applies to designs with pictures", why:"He should still check whether an image would help."},
        {t:"2, because that is the middle level", why:"A level needs evidence, not a guess."}]},
      {id:"d1u15-l1-x6", after:16, type:"mcq", q:"Two posters both score 18 out of 24. Poster A has one part at 1. Poster B has no part at 1. Which is closer to ready for a portfolio, and why?", options:[
        {t:"Poster B, because no part is at 1", ok:true, why:"A 1 means a real problem someone will notice. Poster A must fix that first."},
        {t:"Poster A, because it probably has more 3s", why:"More 3s don’t make up for a part that fails."},
        {t:"They are equal, because the totals are equal", why:"The rubric is read as a profile, not a total."},
        {t:"Neither can be judged without a third poster", why:"Each poster can be judged against the descriptors."}]},
      {id:"d1u15-l1-x7", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="140" stroke-width="1.5"/><text x="83" y="52" text-anchor="middle">Book Swap</text><text x="83" y="78" text-anchor="middle">Sat, May 9</text><text x="83" y="104" text-anchor="middle">Town Hall</text><text x="83" y="130" text-anchor="middle">Free, all welcome</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="140" stroke-width="1.5"/><text transform="translate(194 60) scale(1.7)" font-weight="bold">Book</text><text transform="translate(194 88) scale(1.7)" font-weight="bold">Swap</text><rect class="d-gold" x="182" y="98" width="150" height="26" stroke-width="0"/><text x="194" y="116" font-weight="bold">Sat, May 9</text><text class="s" x="194" y="142">Town Hall</text><text class="s" x="194" y="157">Free, all welcome</text></svg>', alt:"Two small posters. A: four lines of the same size, centered: Book Swap, Sat May 9, Town Hall, Free all welcome. B: Book Swap very large and bold at the top left, the date in a colored band, and the place and Free, all welcome in small text below, all aligned left.", q:"Which poster would score higher on hierarchy and composition?", options:[
        {t:"A", why:"Every line is the same size, so nothing leads. That is level 1."},
        {t:"B", ok:true, why:"The title leads, the date band is second, and the details come last: about three levels."}]},
      {id:"d1u15-l1-x8", after:12, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="100" stroke-width="1.5"/><text x="20" y="50">Open now</text><circle class="d-sage" cx="134" cy="45" r="9" stroke-width="0"/><text x="20" y="80">Closed</text><circle class="d-rose" cx="134" cy="75" r="9" stroke-width="0"/><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="100" stroke-width="1.5"/><circle class="d-sage" cx="200" cy="45" r="9" stroke-width="0"/><circle class="d-rose" cx="200" cy="75" r="9" stroke-width="0"/><text class="s" x="257" y="112" text-anchor="middle">color only</text></svg>', alt:"Two status panels. A: a green dot labeled Open now and a red dot labeled Closed. B: only a green dot and a red dot, with no words.", q:"Which panel would score higher on accessibility?", options:[
        {t:"A", ok:true, why:"The words carry the meaning, so people who can’t tell red from green still understand it."},
        {t:"B", why:"The meaning depends on color alone, which fails the first check of part 7."}]}
    ],
    apply:{intro:"Use the rubric outside the lab this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Score something real", how:["Choose one poster, menu or notice you pass every day.","Score it on all eight parts, with one piece of evidence for each.","Which part would you fix first, and how?"]},
      {t:"Score an old piece of your own", how:["Open a design you made in an earlier unit.","Score it today. Was your score at the time too kind, too hard or about right?"]},
      {t:"Reflect", how:["Which part of the rubric is easiest for you to judge, and which is hardest?","Who could check two parts with you, to calibrate your eye?"]}
    ], proof:"A saved starting poster, a scored plant fair poster, five checkable rewrites of vague feedback, and two saved versions named Start and Rubric fix."}
  },
  {
    id:"d1u15-l2", title:"Choosing your projects", minutes:60,
    goals:[
      "Say what a small design portfolio needs to show",
      "Choose real or invented briefs, and label invented ones honestly",
      "Size each project so it can be finished",
      "Test possible projects with six questions, and make a one-page plan"
    ],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.2 “Design Research and Concept Generation”", note:"Optional. How a project starts: the brief, the research and the first ideas."}],
    hook:{q:"A beginner wants a design portfolio. Which is the better plan?", options:["Ten quick pieces in many styles","Three finished projects that each show a different skill, with the process behind them","One very large project that takes six months"], answer:1, reveal:"**Three finished projects with their process.** People who look at a portfolio want to see what you can do and how you think. A few finished projects, each with its brief, sketches, versions and result, show both. Ten quick pieces show only the surface. One huge project shows one skill, and it may never be finished. This lesson helps you choose your three."},
    learn:[
      {h:"What a portfolio needs to show", body:[
        "A [[design-portfolio|design portfolio]] is a small collection of your best work, with enough explanation that a stranger understands it. It can be a PDF, a web page or a folder of prints.",
        "For this capstone, the portfolio shows three [[capstone-project|capstone projects]]. Each one uses a different part of the track:",
        {fig:'<svg viewBox="0 0 340 250"><rect class="d-gold" x="6" y="8" width="104" height="150" rx="8" stroke-width="1.5"/><rect class="d-panel" x="22" y="22" width="72" height="96" stroke-width="1.5"/><path class="d-ink" d="M30 40H86M30 52H70" stroke-width="5"/><rect class="d-rose" x="30" y="66" width="56" height="14" stroke-width="0"/><path class="d-ink" d="M30 96H80M30 106H64" stroke-width="2"/><text x="58" y="142" text-anchor="middle" font-weight="bold">1 Poster</text><rect class="d-sage" x="118" y="8" width="104" height="150" rx="8" stroke-width="1.5"/><circle class="d-panel" cx="170" cy="54" r="26" stroke-width="2"/><path class="d-ink" d="M158 62 L170 38 L182 62 Z" stroke-width="2"/><rect class="d-panel" x="136" y="90" width="68" height="34" stroke-width="1.5"/><text x="170" y="142" text-anchor="middle" font-weight="bold">2 Identity</text><rect class="d-lup" x="230" y="8" width="104" height="150" rx="8" stroke-width="1.5"/><rect class="d-panel" x="246" y="20" width="34" height="58" rx="5" stroke-width="1.5"/><rect class="d-panel" x="286" y="20" width="34" height="58" rx="5" stroke-width="1.5"/><rect class="d-panel" x="246" y="84" width="74" height="40" stroke-width="1.5"/><text x="282" y="142" text-anchor="middle" font-weight="bold">3 Screens</text><text class="s" x="58" y="184" text-anchor="middle">hierarchy</text><text class="s" x="58" y="200" text-anchor="middle">type, layout</text><text class="s" x="58" y="216" text-anchor="middle">print</text><text class="s" x="170" y="184" text-anchor="middle">simple shapes</text><text class="s" x="170" y="200" text-anchor="middle">color, type</text><text class="s" x="170" y="216" text-anchor="middle">a system</text><text class="s" x="282" y="184" text-anchor="middle">sets and formats</text><text class="s" x="282" y="200" text-anchor="middle">screens, social</text><text class="s" x="282" y="216" text-anchor="middle">accessibility</text><text class="s" x="170" y="244" text-anchor="middle">Three projects, three kinds of skill</text></svg>', alt:"Three cards. Card 1, Poster: a page with a big title and a colored band; skills listed below are hierarchy, type and layout, and print. Card 2, Identity: a round mark and a business card; skills are simple shapes, color and type, and a system. Card 3, Screens: two phone screens and a wide image; skills are sets and formats, screens and social, and accessibility.", cap:"The three capstone projects, and the parts of the track each one shows."},
        "Three is enough. People who look at portfolios, such as clients, teachers and employers, usually look quickly. They remember your best piece and your weakest piece. So choosing what to leave out matters as much as choosing what to put in. That choice is called [[portfolio-curation|curation]]."
      ]},
      {h:"Real briefs and invented briefs", body:[
        "A project can start from a real need or an invented one.",
        {list:[
          "**A real need:** a poster for your running club, a logo for a friend’s home bakery, posts for a library event. Real projects teach you the most, because real people give feedback and real limits apply.",
          "**An invented brief:** a client and a need you make up, or one of the briefs in this unit. This is a [[concept-project|concept project]]. It is a normal and respected way to build a first portfolio."
        ]},
        {warn:"Always label a concept project as a concept, for example “Concept project: identity for an invented bookstore.” Never present an invented client as a real one, and never use a real company’s name and logo as if they hired you. That would mislead people, and it can break trademark law (Unit 10)."},
        "Also avoid [[spec-work|spec work]]: designing for free for a real business in the hope of being paid later. Unit 14 explained why. A concept project for an invented business, or real work you agree on in writing, is better."
      ]},
      {h:"Worked example: Amara’s inventory", body:[
        "Amara writes down every design need she can think of from the last few months. Then she marks each one: **P** for poster or print, **I** for identity, **S** for screen or social.",
        {ex:"Choir concert in December: poster (P), real, the choir asked me\nMy cousin’s plant stall at the market: name and sign (I), real\nThe choir’s posts for the concert: three posts (S), real\nA menu for my own birthday dinner (P), real but private\nThe city’s recycling app: redesign the sorting screen (S), concept\nAn identity for an invented tea shop (I), concept",
          label:"Amara’s project inventory"},
        "She has two choices for each kind. The birthday menu has guests’ names on it, so she leaves it out. She chooses the choir poster, her cousin’s plant stall, and the choir’s posts. Two projects share one client, which is fine: the posts can reuse the poster’s style, and that shows she can work in a system."
      ]},
      {h:"Your turn 1: your project inventory", body:[
        {h:"Your turn 1"},
        "In your notes, list at least six possible design projects from your life, or from the briefs in this unit. For each one, write:",
        {ol:["What it is, in a few words","P, I or S (poster or print, identity, screen or social)","Real or concept","Who it is for"]},
        "Aim for at least one of each kind: P, I and S. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Swimming club schedule poster for the pool bulletin board (P), real, parents and children\nRepair Café sign-up flyer (P), concept, neighbors\nMy brother’s cleaning business: a simple mark and card (I), real, homeowners\nInvented bookstore identity (I), concept, readers\nThe swimming club’s three posts for the new term (S), real, parents\nA library app screen for event sign-ups (S), concept, library users",
          label:"Model inventory"},
        "Check yours: does every item name an audience? An item without an audience isn’t a design project yet. It is only a thing to make."
      ]},
      {h:"Size each project", body:[
        "Beginners often choose projects that are too big. “A full brand” or “a whole app” can take months. In this unit, each project has a clear, small size:",
        {table:[["Project","Size for this unit"],["1 Poster or flyer","One poster or flyer, plus one small adaptation if you have time"],["2 Small identity","A mark, a palette, one or two typefaces and one application, such as a card or a sign"],["3 Screen or social set","Three social posts in different formats, or two phone screens that work together"]]},
        "Each project spreads over two lessons, and you can take breaks between the steps. It is better to finish a small project well than to leave a big one half done.",
        {tip:"If a project grows, write the extra ideas on a “later” list. Unit 14 called this growth [[scope-creep|scope creep]]. A finished small project can always grow later."}
      ]},
      {h:"A six-question project test", body:[
        "Before you commit, test each candidate:",
        {ol:[
          "**Audience:** is there a real or clearly imagined audience you can describe?",
          "**Facts:** do you have, or can you write, all the words and facts it needs?",
          "**Tools:** can you make it in the Design Lab, or in a free app you can use?",
          "**Range:** does it show a different skill from your other two projects?",
          "**Care:** do you care about it enough to revise it twice?",
          "**Privacy:** can you show it publicly, without a client’s private information or anyone’s personal details?"
        ]},
        "A project needs “yes” to all six. If the privacy answer is “no”, you can often fix it: change names and numbers to invented ones, or ask the client in writing. Lesson 10 covers privacy in detail."
      ]},
      {h:"Your turn 2: test and choose", body:[
        {h:"Your turn 2"},
        "Take your inventory from Your turn 1. For the two best candidates of each kind, answer the six questions with yes or no. Then choose one project for each kind, and write one sentence for each saying why you chose it.",
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {table:[["Candidate","Result"],["Swimming club schedule poster","6 yes. Chosen: real audience, and I have all the times."],["Repair Café flyer","5 yes. The range is weak, because it is very like the poster."],["My brother’s cleaning mark and card","6 yes, if he agrees in writing to let me show it. Chosen."],["Invented bookstore","6 yes. Kept as a backup."],["Swimming club posts","6 yes. Chosen: they reuse the poster’s style."],["Library app screen","4 yes: I don’t have real event data yet."]]},
        "The privacy question changed one decision: the cleaning project needs the brother’s written OK before it goes in a public portfolio. A short message, such as “Is it OK if I show the logo and card in my portfolio?”, and his reply are enough."
      ]},
      {h:"If you have no real need: the unit’s briefs", body:[
        "Each project lesson gives a full brief you can use instead. All the clients and businesses are invented.",
        {list:[
          "**Project 1:** a poster for Board Game Night at Maple Library. The librarian, Kofi Mensah, wants new visitors.",
          "**Project 2:** an identity for Late Page Books, a small secondhand bookstore with a reading café, run by Priya Raman.",
          "**Project 3:** either three social posts for Late Page Books’ new evening book club, or two phone screens for Maple Library’s events app."
        ]},
        "You may mix: your own poster, and the unit’s briefs for the other two. Whatever you choose, keep one notebook page or note for each project. You will need these notes for your case studies in lesson 9."
      ]},
      {h:"Your turn 3: a one-page project plan", body:[
        "A plan you can see helps you finish. Make one page that shows all three projects at a glance. This is also a small layout exercise.",
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l2-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a one-page project plan",
          prompt:"Make a one-page plan for your three capstone projects: a title, then three columns with the same parts in the same order.",
          text:"**A one-page project plan.**\n\n1. Make sure **Grid** is on. The page has six columns: give each project two of them.\n2. At the top, add a title such as **My capstone projects**.\n3. Under it, add three columns. In each column, use the same parts in the same order:\n- the kind of project (Poster, Identity, Screens or social)\n- the project name\n- real or concept\n- who it is for\n- what you will make (the size from this lesson)\n4. Make the project names the strongest text in each column. Use one typeface, at three sizes or fewer.\n5. Add one **＋ Symbol** per column if it helps, in one style and one color.\n6. Save, then **⤓ Export PNG** and keep the image where you keep your notes.",
          rubric:["The three columns use the same parts in the same order","Each column lines up with the grid","The project names are the strongest text in each column","One typeface, three sizes or fewer","Every text block shows ✓ for contrast","I saved the plan and exported a PNG"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Title: My capstone projects (Inter Bold, 28 pt), across all six columns.\nColumns: two grid columns each. Small capitals label (9 pt): POSTER · IDENTITY · SOCIAL SET. Project name (16 pt bold): Swimming Club Schedule · Bright Home Cleaning · New Term Posts. Then three lines at 11 pt: Real · Parents and children · One A3 poster.\nSymbols: a calendar, a house and a speech bubble, all dark blue, 32 pt, at the top of each column.\nChecks: every block shows ✓; the three columns start on the same line.",
          label:"Model answer to Your turn 3"},
        "Notice that the plan follows its own rubric: one typeface, a clear hierarchy, and repeated structure. Keep the PNG. It will remind you what you promised yourself when a project starts to grow."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Choosing three posters","One project of each kind, to show range"],["Starting a whole brand or a whole app","Use the sizes in this lesson"],["Using a real company’s name for a concept","Invent a business, and label it as a concept"],["Putting private or client details in a public project","Use invented details, or get written permission"],["Choosing projects you don’t care about","Pick ones you will happily revise twice"]]}
      ]},
      {h:"Key words", body:[
        {terms:["design-portfolio","capstone-project","concept-project","portfolio-curation","spec-work","scope-creep"]}
      ]}
    ],
    try:[
      {id:"d1u15-l2-x1", after:0, type:"mcq", q:"Why does this capstone ask for three projects of different kinds?", options:[
        {t:"To show range: print, identity and screens use different skills", ok:true, why:"Different kinds of work show different parts of the track."},
        {t:"Because portfolios must have exactly three pieces by law or industry rule", why:"There is no such rule. Three is a manageable size for this unit."},
        {t:"Because one kind of design is enough for most jobs", why:"Then three of the same kind would do; the point is range."},
        {t:"So that each project can be done quickly and roughly", why:"Each one is finished with care, over two lessons."}]},
      {id:"d1u15-l2-x2", after:1, type:"mcq", q:"Zainab designed an identity for an invented café as practice. How should it appear in her portfolio?", options:[
        {t:"Labeled as a concept project for an invented café", ok:true, why:"Concept work is normal and respected, as long as it is labeled honestly."},
        {t:"As if a real café hired her, to look more experienced", why:"That misleads people who read the portfolio."},
        {t:"With a real café chain’s name, so people recognize it", why:"Using a real brand as if it were a client is misleading and may break trademark law."},
        {t:"It should be left out, because only paid work counts", why:"Concept projects are a normal way to build a first portfolio."}]},
      {id:"d1u15-l2-x3", after:5, type:"sort", q:"Sort each idea: is it the right size for this unit, or too big?", buckets:["Right size","Too big"], items:[
        {t:"One A4 poster for a library event", b:0, why:"One finished poster fits project 1."},
        {t:"A complete brand with 40 applications", b:1, why:"That is months of work. Project 2 asks for one application."},
        {t:"A mark, a palette, type and a business card", b:0, why:"It is exactly the size of project 2."},
        {t:"Every screen of a banking app", b:1, why:"Project 3 asks for two screens that work together."},
        {t:"Three social posts in different formats", b:0, why:"It is the size of project 3."}]},
      {id:"d1u15-l2-x4", after:6, type:"match", q:"Match each problem with the question from the six-question test that catches it.", pairs:[
        ["“I don’t know who it’s for.”","Audience","Without an audience, there is no design project yet."],
        ["“I don’t know the opening times yet.”","Facts","You need all the words and facts."],
        ["“It’s my third poster.”","Range","It doesn’t show a new skill."],
        ["“It shows my client’s staff phone list.”","Privacy","Private details can’t go in a public portfolio."],
        ["“I’d need software I can’t get.”","Tools","Choose what you can make with the lab or a free app."]]},
      {id:"d1u15-l2-x5", after:2, type:"mcq", q:"A local store owner says: “Design me a logo for free, and if I like it, I’ll pay you next time.” What is this called?", options:[
        {t:"Spec work", ok:true, why:"It is work done for free in the hope of being paid later. Unit 14 explained the risks."},
        {t:"A concept project", why:"A concept project is for an invented or self-chosen brief, not unpaid work for a real business."},
        {t:"A design agreement", why:"A design agreement sets out scope and payment in writing before work starts."},
        {t:"Curation", why:"Curation means choosing what to show in a portfolio."}]},
      {id:"d1u15-l2-x6", after:9, type:"mcq", q:"Tomás wants to show his sister’s bakery logo. It is real work. What does the six-question test say he should do first?", options:[
        {t:"Ask her in writing if he may show it", ok:true, why:"This is the privacy question: real client work needs the client’s agreement before it is public."},
        {t:"Nothing: family projects are always private", why:"Many family projects can be shown, with permission."},
        {t:"Change the logo so it looks like a concept", why:"That would be dishonest. Ask, or leave it out."},
        {t:"Show it right away, because a designer always owns the right to show the work", why:"Many agreements limit what a designer may show. Asking first is the safe, respectful step."}]},
      {id:"d1u15-l2-x7", after:12, type:"mcq", fig:'<svg viewBox="0 0 340 160"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="130" stroke-width="1.5"/><text x="83" y="44" text-anchor="middle" font-weight="bold">My projects</text><path class="d-ink" d="M18 60H60M18 72H50M18 84H56" stroke-width="2"/><path class="d-ink" d="M66 60H108M66 72H98M66 84H104" stroke-width="2"/><path class="d-ink" d="M114 60H148M114 72H140M114 84H146" stroke-width="2"/><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="130" stroke-width="1.5"/><text x="257" y="44" text-anchor="middle" font-weight="bold">My projects</text><path class="d-ink" d="M192 64H234M192 76H224" stroke-width="2"/><path class="d-ink" d="M250 90H296M250 102H280M250 114H290" stroke-width="2"/><path class="d-ink" d="M206 130H250M206 142H236" stroke-width="2"/></svg>', alt:"Two plan pages. A: a title, then three columns of lines that start at the same height and line up. B: a title, then three groups of lines placed at different heights and positions.", q:"Which project plan page is laid out more clearly?", options:[
        {t:"A", ok:true, why:"It has three columns with the same structure, starting on one line, so they are easy to compare."},
        {t:"B", why:"The groups float at different places, so the eye can’t compare them."}]},
      {id:"d1u15-l2-x8", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-gold" x="8" y="26" width="46" height="64" stroke-width="1.5"/><rect class="d-gold" x="60" y="26" width="46" height="64" stroke-width="1.5"/><rect class="d-gold" x="112" y="26" width="46" height="64" stroke-width="1.5"/><text class="s" x="83" y="112" text-anchor="middle">three posters</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-gold" x="182" y="26" width="46" height="64" stroke-width="1.5"/><circle class="d-sage" cx="257" cy="58" r="24" stroke-width="1.5"/><rect class="d-lup" x="290" y="26" width="42" height="64" rx="6" stroke-width="1.5"/><text class="s" x="257" y="112" text-anchor="middle">poster, mark, screen</text></svg>', alt:"Two sets of three thumbnails. A: three posters. B: a poster, a round mark and a phone screen.", q:"Which set of projects fits this capstone better?", options:[
        {t:"A", why:"Three posters show only one kind of skill."},
        {t:"B", ok:true, why:"One project of each kind shows range."}]}
    ],
    apply:{intro:"Start your projects this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Collect the facts", how:["For each chosen project, write down every word and fact it needs: names, dates, prices, addresses.","For real projects, check the facts with the person who asked."]},
      {t:"Ask for permission", how:["For any real project, ask the client in writing whether you may show it in a portfolio.","Keep the reply with your notes."]},
      {t:"Reflect", how:["Which of your three projects excites you most, and which worries you most?","What is one thing on your “later” list?"]}
    ], proof:"A project inventory with at least six candidates, a six-question test for your best candidates, three chosen projects, and an exported one-page plan."}
  },
  {
    id:"d1u15-l3", title:"Project 1: plan and build a poster", minutes:80,
    goals:[
      "Turn a brief into a plan: purpose, audience, message and the order of the facts",
      "Find a direction from a quick look at similar posters",
      "Sketch thumbnails and choose two directions",
      "Build both directions in the Design Lab, big to small, and save them as named versions"
    ],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.5 “Develop Concepts”", note:"Optional. From thumbnails to roughs to a chosen concept."}],
    hook:{q:"You have a brief and a blank page. What should you make first?", options:["The background color","A list of the facts in order of importance","The final title in its final typeface"], answer:1, reveal:"**A list of the facts in order of importance.** That list becomes your hierarchy. Colors and typefaces are easy to change later. A wrong order isn’t: if the poster leads with the wrong thing, no color will save it. This lesson starts every project the same way: plan, then sketch, then build from big to small."},
    learn:[
      {h:"Project 1 at a glance", body:[
        {lead:"Your first project is a poster or flyer, the oldest job in graphic design and still one of the most useful."},
        "This project runs over two lessons. In this one you plan, sketch and build two directions. In the next one you review them with the rubric, revise, and finish. You can pause between any two steps.",
        {list:[
          "**Using your own project?** Write a brief with the same parts as the one below (Unit 1, {{design-brief-guide|the brief}}), and follow the same steps.",
          "**Using the unit’s brief?** It is below. The library and the people are invented."
        ]},
        "Either way, keep one page of notes for this project. Save photos of your sketches there too. You will need them for your case study."
      ]},
      {h:"The brief: Board Game Night", body:[
        {ex:"Client: Kofi Mensah, librarian, Maple Library (invented).\nThe problem: “Our Friday game nights are full of the same twelve regulars. We want new people: teenagers, adults who don’t usually come to the library, and people who think board games are only for children or for experts.”\nFormat: A4 portrait, printed in color on the library’s own printer, which can’t print to the edge. For the library door, the community center and two cafés. People will also share a phone photo of it.\nWords:\nBoard Game Night\nEvery other Friday · 6 to 9 p.m.\nNext one: Friday, March 13\nMaple Library, 2nd floor, Room B (step-free: use the elevator by the side entrance)\nFree · Ages 12 and up (under 12 with an adult)\nMore than 200 games. No experience needed: volunteers teach the rules.\nBring a snack to share if you like.\nmaplelibrary.example/games\nLimits: no library logo; any colors; all the words must be there.",
          label:"Project 1 brief"},
        "A printer that can’t print to the edge means a white border all around. Unit 11 called the space a printer needs the [[print-safe-area|safe area]]. Plan for a margin of at least 5 mm, or about 15 pt. In the lab, the A4 grid’s 36 pt margin already covers it."
      ]},
      {h:"Your turn 1: plan before you draw", body:[
        {h:"Your turn 1"},
        "In your project notes, write:",
        {ol:[
          "**Purpose:** what should change after people see the poster?",
          "**Audience:** who, where, and for how long will they look?",
          "**Main message:** one short line a passer-by should remember.",
          "**Fact order:** put the words of the brief into four or five groups, numbered from most to least important.",
          "**Limits:** what must you keep, and what can’t you do?"
        ]},
        "A model plan is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Purpose: new people come to the next game night.\nAudience: teenagers and adults who walk past a door or a café board, often for two or three seconds; some think games are for children or experts.\nMain message: “Board Game Night: free, and no experience needed.”\nFact order:\n1. Board Game Night\n2. Free · No experience needed (volunteers teach the rules)\n3. Next one: Friday, March 13 · 6 to 9 p.m. · Every other Friday\n4. Maple Library, 2nd floor, Room B · step-free\n5. 200 games · Ages 12 and up · Bring a snack · the web address\nLimits: A4, white border, all words, no logo.",
          label:"Model plan for Your turn 1"},
        "Notice two choices in the model. “No experience needed” moved up to group 2, because the brief’s real problem is people who think games are for experts. And “Every other Friday” went next to the date, so the date and the pattern are read together. Your order may differ. Check that you can explain each choice with the brief."
      ]},
      {h:"A quick look around", body:[
        "Before you sketch, look at what is already out there. Unit 14 called this a [[comparative-audit|comparative audit]]. For a poster, a short look is enough:",
        {ol:[
          "Look at three or four posters on a real bulletin board, or photos of event posters online.",
          "For each one, note what you see first, and whether you would stop.",
          "Write one thing you want to do differently, and one thing you want to avoid."
        ]},
        {ex:"Most posters on the library board are centered, with a clip-art picture and small text. They all look alike, so none stands out.\nThe one I noticed had one huge word and a bright band of color.\nDo: one strong word or picture, lots of space.\nAvoid: centered lines all the same size, clip art of dice.",
          label:"Example audit notes"},
        "From the audit, choose two **directions**: two different ideas for how the poster gets attention. For example, **A, type-led:** a huge title and a bold color band. **B, picture-led:** a big, simple drawing of game pieces made from shapes."
      ]},
      {h:"Thumbnails: many small ideas", body:[
        "Unit 1 taught [[thumbnail-sketch|thumbnail sketches]]: tiny, fast drawings that show only big shapes. Unit 14 showed why many ideas beat one ({{divergent-convergent-ideas|many ideas before one}}). For this project, draw six thumbnails, three for each direction, in about eight minutes.",
        {fig:'<svg viewBox="0 0 340 250"><text class="s" x="8" y="14">Direction A: type-led</text><rect class="d-panel" x="8" y="22" width="68" height="96" stroke-width="1.5"/><path class="d-ink" d="M16 42H68M16 56H56" stroke-width="7"/><rect class="d-gold" x="8" y="70" width="68" height="16" stroke-width="0"/><path class="d-ink" d="M16 100H54M16 108H46" stroke-width="2"/><rect class="d-panel" x="92" y="22" width="68" height="96" stroke-width="1.5"/><path class="d-ink" d="M126 34V106" stroke-width="7"/><path class="d-ink" d="M140 40H154M140 52H152M140 64H154" stroke-width="2"/><rect class="d-panel" x="176" y="22" width="68" height="96" stroke-width="1.5"/><rect class="d-gold" x="176" y="22" width="68" height="44" stroke-width="0"/><path class="d-ink" d="M184 84H236M184 96H220" stroke-width="5"/><path class="d-ink" d="M184 110H226" stroke-width="2"/><text class="s" x="8" y="144">Direction B: picture-led</text><rect class="d-panel" x="8" y="152" width="68" height="96" stroke-width="1.5"/><rect class="d-sage" x="20" y="162" width="30" height="30" rx="5" stroke-width="1.5"/><circle class="d-lup" cx="58" cy="196" r="12" stroke-width="1.5"/><path class="d-ink" d="M16 222H62M16 234H48" stroke-width="3"/><rect class="d-panel" x="92" y="152" width="68" height="96" stroke-width="1.5"/><path class="d-rose" d="M126 160 L150 200 L102 200 Z" stroke-width="1.5"/><path class="d-ink" d="M100 220H152M100 232H136" stroke-width="3"/><rect class="d-panel" x="176" y="152" width="68" height="96" stroke-width="1.5"/><circle class="d-gold" cx="196" cy="172" r="10" stroke-width="1.5"/><circle class="d-sage" cx="224" cy="172" r="10" stroke-width="1.5"/><circle class="d-lup" cx="196" cy="198" r="10" stroke-width="1.5"/><circle class="d-rose" cx="224" cy="198" r="10" stroke-width="1.5"/><path class="d-ink" d="M184 224H236M184 236H212" stroke-width="3"/><text x="266" y="70" font-weight="bold">★</text><text class="s" x="282" y="70">chosen</text><text x="266" y="200" font-weight="bold">★</text><text class="s" x="282" y="200">chosen</text></svg>', alt:"Two rows of three small poster thumbnails. Row A, type-led: a huge title over a color band; a title running down the side; a color block at the top with the title below. Row B, picture-led: a die and a round piece; a big triangle shape; four colored round pieces in a square. The first thumbnail of row A and the third of row B are marked chosen.", cap:"Six thumbnails: three per direction. Star the strongest one in each row."},
        {tip:"Thumbnails are not drawings. Use boxes and lines for text, and simple shapes for pictures. If a thumbnail takes more than two minutes, it is too detailed."}
      ]},
      {h:"Your turn 2: six thumbnails", body:[
        {h:"Your turn 2"},
        {ol:[
          "On paper, draw six rectangles in the shape of an A4 page, about 4 × 6 cm each.",
          "In eight minutes, fill three with ideas for direction A and three for direction B. Show the title, the color areas and any picture as simple shapes.",
          "Hold the page at arm’s length. Star the strongest thumbnail in each direction: the one where the title or picture leads most clearly.",
          "Photograph the page and keep it in your project notes."
        ]},
        "A description of model thumbnails is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"A1: “BOARD GAME NIGHT” on three lines filling the top half, then a yellow band with “Free · No experience needed”, then the date block. ★\nA2: the title running down the left edge, facts on the right.\nA3: a dark top half with the title in white, facts on white below.\nB1: one big die and a round game piece, title below.\nB2: a big triangle, like a game piece, with the title inside.\nB3: four round pieces in different colors, set like a square board, title below. ★",
          label:"Model thumbnails for Your turn 2"},
        "Your thumbnails will look different. Check that your two starred ones are really different ideas, not the same layout in two colors. If they are too similar, draw two more for the weaker direction."
      ]},
      {h:"Build big to small", body:[
        "When you build, work from the biggest decisions to the smallest. Small details are quick to change; big ones are not.",
        {fig:'<svg viewBox="0 0 340 236"><g stroke-width="1.5"><rect class="d-lup" x="8" y="8" width="324" height="36" rx="6"/><rect class="d-lup" x="8" y="52" width="324" height="36" rx="6"/><rect class="d-gold" x="8" y="96" width="324" height="36" rx="6"/><rect class="d-gold" x="8" y="140" width="324" height="36" rx="6"/><rect class="d-sage" x="8" y="184" width="324" height="44" rx="6"/></g><text x="20" y="31"><tspan font-weight="bold">1 Page and grid:</tspan> size, margins, columns</text><text x="20" y="75"><tspan font-weight="bold">2 Main message:</tspan> the biggest thing</text><text x="20" y="119"><tspan font-weight="bold">3 Groups:</tspan> key facts, then details</text><text x="20" y="163"><tspan font-weight="bold">4 Color and pictures</tspan></text><text x="20" y="203"><tspan font-weight="bold">5 Checks:</tspan> contrast, squint test,</text><text x="20" y="220">spelling, then save a version</text></svg>', alt:"Five stacked steps: 1 Page and grid: size, margins, columns. 2 Main message: the biggest thing. 3 Groups: key facts, then details. 4 Color and pictures. 5 Checks: contrast, squint test, spelling, then save a version.", cap:"The build order. Each step is easier when the one before it is settled."},
        "Two habits from Unit 14 ({{version-control-design|version control for designers}}) make this safe:",
        {list:[
          "**Save a named version at each milestone,** such as **A rough** and **B rough**. Names that say what changed are easier to find than “final2”.",
          "**Never build over your only copy.** If a direction fails, you can go back to the last good version."
        ]}
      ]},
      {h:"Your turn 3: build two directions", body:[
        "Now build both starred thumbnails as rough versions in the lab. Rough means: the right sizes and places, but not every detail perfect.",
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l3-s3", start:"poster-blank", textLabel:"Your brief", t:"Project 1: build two directions",
          prompt:"Build your two starred thumbnails as rough posters, big to small. Save them as two named versions and compare them.",
          text:"**Project 1: two directions.**\n\nUse the Board Game Night brief, or your own brief, and your plan from Your turn 1.\n\n1. Make sure **Grid** is on. Keep everything inside the margins: the printer can’t print to the edge.\n2. **Direction A.** Add the main message first and make it the biggest thing. Then add the facts as groups, in the order of your plan. Add color and any shapes last. If your main message is several lines, add each line as its own text block and line them up.\n3. Check: **Squint test**, and ✓ contrast on every text block. Tap **☆ Save** and name the version **A rough**.\n4. **Direction B.** Your A rough is safe in **Saved versions**, so you can delete or move blocks freely to build your second thumbnail. A **Box** with rounded **Corners** and a few small **Circle** shapes make a die; **＋ Symbol** has a star and a flag.\n5. Check again, then save as **B rough**.\n6. Under **B rough**, choose **A rough** in **Compare with…**. Tap **☆ Mark best** on the stronger one.",
          rubric:["I saved two versions named A rough and B rough","The two directions are really different ideas","In each one, the main message is the biggest thing","The facts are in the groups and order of my plan","Every text block shows ✓ for contrast","I marked the stronger direction as ★ best"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"A rough: “Board / Game / Night” on three lines, Inter at weight 800, 64 pt, dark navy, top left. A yellow band across the page with “Free · No experience needed” at 22 pt bold. The date group at 18 pt: “Next one: Friday, March 13”, then “6 to 9 p.m. · every other Friday”. Place and details at 11 pt, left-aligned, at the bottom.\nB rough: three big shapes in the top half: a rounded square with dots (a die), a circle and a triangle, in coral, teal and yellow. The title under them at 48 pt. The facts below in the same groups as A.\nSquint test: A shows the title, then the band. B shows the shapes first, the title second.\nChosen: A, because the title leads and “no experience needed” is second. B looked friendly, but the shapes beat the words.",
          label:"Model answer to Your turn 3"},
        "A choice between two directions is easier with a reason from the brief. Here the reason was the fact order: the brief needs the event name and “no experience needed” first. Keep the losing direction saved. Sometimes a detail from it, such as B’s friendly shapes, improves the winner in the next lesson."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Starting with colors and pictures","Plan the fact order, then build big to small"],["Two directions that differ only in color","Two different ideas for getting attention"],["Thumbnails with real text and details","Boxes, lines and simple shapes"],["Text close to the page edge on a printer without full bleed","Keep inside the margins, at least 5 mm"],["Saving over one version again and again","Name a version at each milestone"]]}
      ]},
      {h:"Key words", body:[
        {terms:["comparative-audit","thumbnail-sketch","print-safe-area","changelog","capstone-project"]}
      ]}
    ],
    try:[
      {id:"d1u15-l3-x1", after:8, type:"order", q:"Put these steps for starting a poster in a good order.", items:[
        {t:"Read the brief and write purpose, audience and message", why:"Everything else depends on knowing the job."},
        {t:"Put the facts in order of importance", why:"The order becomes the hierarchy."},
        {t:"Look at a few similar posters", why:"A quick audit shows what to do differently."},
        {t:"Draw thumbnails for two directions", why:"You try many small ideas before you build anything."},
        {t:"Build the two strongest in the lab", why:"Building comes last, from a chosen idea."}]},
      {id:"d1u15-l3-x2", after:3, type:"mcq", q:"In the model plan, why did “No experience needed” move up to the second group?", options:[
        {t:"Because the brief’s real problem is people who think games are for experts", ok:true, why:"The fact order follows the problem in the brief."},
        {t:"Because it is the shortest line on the poster", why:"Length doesn’t decide importance."},
        {t:"Because the client wrote it first", why:"In the brief, it comes near the end. The designer moved it."},
        {t:"Because the second group should always hold the most important fact, on every poster", why:"There is no such rule; it depends on the brief."}]},
      {id:"d1u15-l3-x3", after:1, type:"mcq", q:"The library’s printer can’t print to the edge of the paper. What does that mean for the design?", options:[
        {t:"Keep everything inside a white border, at least 5 mm from the edge", ok:true, why:"The printer leaves an unprinted border, so nothing important can go there."},
        {t:"Use a full-color background to hide the border", why:"The color would stop short of the edge and leave an uneven white frame."},
        {t:"Make the text smaller so it fits", why:"Size isn’t the problem; position is."},
        {t:"Add 3 mm of bleed on every side, then send it to the same printer anyway", why:"Bleed is for printing and then trimming; this printer can’t print there at all."}]},
      {id:"d1u15-l3-x4", after:6, type:"mcq", q:"Which pair of directions shows two really different ideas?", options:[
        {t:"A huge title with a color band; and a big drawing of game pieces", ok:true, why:"One gets attention with type, the other with a picture."},
        {t:"The same layout in blue, and in green", why:"Only the color changed; the idea is the same."},
        {t:"The same layout with the title at 60 pt, and at 64 pt", why:"A 4 pt change is a detail, not a direction."},
        {t:"The same layout set twice, in two typefaces from the same type family", why:"It is still one idea."}]},
      {id:"d1u15-l3-x5", after:8, type:"sort", q:"Sort these into “do early” and “do late” when you build a poster.", buckets:["Early","Late"], items:[
        {t:"Set the page size and margins", b:0, why:"Everything else goes on the page and grid."},
        {t:"Make the main message the biggest thing", b:0, why:"The focal point comes before the details."},
        {t:"Adjust the space between two detail lines", b:1, why:"It is a small detail, easy to change at the end."},
        {t:"Fine-tune the accent color", b:1, why:"Color comes after structure."},
        {t:"Group the key facts", b:0, why:"Groups are part of the hierarchy."},
        {t:"Check spelling and contrast", b:1, why:"Checks come at the end of each round."}]},
      {id:"d1u15-l3-x6", after:8, type:"mcq", q:"Which version names will help you most later?", options:[
        {t:"A rough, B rough, A after review", ok:true, why:"Each name says which direction and what stage."},
        {t:"final, final2, final-final", why:"These names say nothing about what changed."},
        {t:"poster, poster, poster", why:"Identical names can’t be told apart."},
        {t:"No names: the lab keeps the time", why:"Times don’t say what each version was for."}]},
      {id:"d1u15-l3-x7", after:10, type:"mcq", fig:'<svg viewBox="0 0 340 180"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="150" stroke-width="1.5"/><rect class="d-sage" x="22" y="34" width="50" height="50" rx="8" stroke-width="1.5"/><circle class="d-rose" cx="112" cy="62" r="30" stroke-width="1.5"/><path class="d-gold" d="M60 140 L90 96 L120 140 Z" stroke-width="1.5"/><text class="s" x="83" y="162" text-anchor="middle">Board Game Night</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="150" stroke-width="1.5"/><text transform="translate(194 56) scale(1.6)" font-weight="bold">Board</text><text transform="translate(194 82) scale(1.6)" font-weight="bold">Game Night</text><rect class="d-gold" x="182" y="96" width="150" height="24" stroke-width="0"/><text x="194" y="113" font-weight="bold">Free · no experience</text><circle class="d-sage" cx="306" cy="150" r="12" stroke-width="1.5"/><text class="s" x="194" y="150">Fri, March 13</text></svg>', alt:"Two posters. A: three large colorful shapes fill the page, and Board Game Night is small text at the bottom. B: Board Game Night is very large at the top, a yellow band says Free, no experience, the date is below, and one small round shape is at the bottom right.", q:"The brief says the event name and “no experience needed” matter most. Which rough follows the plan better?", options:[
        {t:"A", why:"The shapes lead, and the name is the smallest thing on the page."},
        {t:"B", ok:true, why:"The name leads, and the band with “no experience” is second."}]},
      {id:"d1u15-l3-x8", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="68" height="96" stroke-width="1.5"/><path class="d-ink" d="M16 44H68M16 58H56" stroke-width="7"/><rect class="d-gold" x="8" y="72" width="68" height="14" stroke-width="0"/><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="100" stroke-width="1.5"/><text class="s" x="190" y="42">Board Game Night at</text><text class="s" x="190" y="58">Maple Library, 2nd floor,</text><text class="s" x="190" y="74">Room B, every second</text><text class="s" x="190" y="90">Friday, 6 to 9 p.m.,</text><text class="s" x="190" y="106">free for ages 12 and up…</text></svg>', alt:"Two thumbnails. A: a small A4-shaped box with two thick lines for a title and a colored band. B: a wide box filled with the full text of the poster in small writing.", q:"Which is a useful thumbnail sketch?", options:[
        {t:"A", ok:true, why:"It shows only the big shapes: title, band, space. It is fast to draw and easy to compare."},
        {t:"B", why:"It is full text, in the wrong page shape. It takes a long time to draw and shows no layout idea."}]}
    ],
    apply:{intro:"Use the planning steps on something real this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Rank the facts", how:["Find any notice, menu or invitation.","Write its facts in order of importance for its audience. Does the design follow that order?"]},
      {t:"Six in eight", how:["Pick any small design need: a sign, a label, a cover.","Draw six thumbnails in eight minutes, in two directions, and star one in each."]},
      {t:"Reflect", how:["Which part of planning did you want to skip?","Did the comparison between A and B change your mind about anything?"]}
    ], proof:"A written plan, a photo of six thumbnails with two stars, and two saved versions named A rough and B rough, with one marked ★ best."}
  },
  {
    id:"d1u15-l10", title:"Project 1: review, revise and finish the poster", minutes:75,
    goals:[
      "Review a poster in three looks with the rubric, with evidence for each part",
      "Run a five-second test and a print test",
      "Turn scores into a revision plan of three changes or fewer",
      "Revise, finish and export the poster, keeping the versions in order"
    ],
    read:[{book:"gdppf", where:"Chapter 5 “Pre-press”, Section 5.7 “Preflight”", note:"Optional. The checks a printer runs before printing, which match part 8 of the rubric."}],
    hook:{q:"You finished a poster last night and you love it. When is the best time to review it with the rubric?", options:["Right away, while you remember every decision","The next day, or after a break, and with one other person if you can","Never: if you love it, it is done"], answer:1, reveal:"**After a break, and with another person if you can.** Right after you make something, you see what you meant to make. A day later, you see more of what is really on the page. Another person sees it as the audience will. This lesson shows a review in three short looks, then a careful revision."},
    learn:[
      {h:"Rest, then review", body:[
        {lead:"In the last lesson you built two directions and chose one. Now you find out how good it really is."},
        "If you can, wait until the next day. Unit 14 called this getting [[fresh-eyes-check|fresh eyes]]. If you can’t wait, take a short break, then look at the poster on a different screen or on paper. A change of size or place helps you see it as a stranger would.",
        "You will review in three short **looks**, two or three rubric parts at a time, plus two tests:",
        {list:[
          "A **[[five-second-test|five-second test]]** with one person from the audience, or as close as you can get.",
          "A **[[test-print|test print]]** at the real size, or the real size on a screen, seen from the real distance."
        ]}
      ]},
      {h:"Three looks with the rubric", body:[
        {table:[["Look","Rubric parts","How to check"],["1","Purpose and audience; hierarchy and composition","Five-second test. Then **Squint test**: name first, second, third."],["2","Type; color and contrast; layout and alignment","Count typefaces and sizes. Tap each text block for ✓. **Grid** on: follow the edges."],["3","Images and graphics; accessibility; craft and consistency","Print or view at full size from 2 m. Gray test. Read every word aloud, slowly."]]},
        {tip:"Do the looks in order. Purpose and hierarchy first: if the message doesn’t get through, small details don’t matter yet."}
      ]},
      {h:"Evidence notes", body:[
        "Write evidence for each part before you choose the level. Short notes are enough:",
        {ex:"Look 1 · Purpose 2: tester said “a game night… free?” but not the day. · Hierarchy 3: squint shows title, band, date.\nLook 2 · Type 2: Inter only, four sizes, but the details are 9 pt. · Color 3: all ✓, lowest 8.5 : 1. · Layout 2: the web address is 8 pt left of the other lines.\nLook 3 · Images 3: no pictures; doesn’t need one. · Access 2: details at 9 pt are hard to read from 1 m; the key facts are large, and every other check passes. · Craft 2: “Febuary” in an old line (should be March anyway); gap above the place is smaller than the others.",
          label:"Example evidence notes"},
        {tip:"Read aloud for spelling. Your eyes skip what they expect to see; your mouth doesn’t."}
      ]},
      {h:"Your turn 1: score your poster", body:[
        {h:"Your turn 1"},
        {ol:[
          "Look at your ★ best rough after a break. To open it, use the lab link in Your turn 3 below (“Project 1: revise and finish”): under **Start from a saved version…**, choose your ★ rough and tap **Replace this page**. Don’t change anything yet.",
          "Do the five-second test with one person: show the poster for five seconds, then ask “What is it? When is it? What should you do?” Write their exact words.",
          "Do the three looks. For each of the eight parts, write the evidence, then the level.",
          "Circle every 1 and every 2."
        ]},
        "If nobody is around, do the five-second test with a friend on a video call, or send a phone photo and ask them to answer after one look. A model score sheet is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {table:[["Part","Model evidence and level"],["Purpose and audience","Tester: “Game night at the library, it’s free.” Didn’t say the date. 2"],["Hierarchy","Squint: title, yellow band, then the rest. 3"],["Type","Inter only; sizes 64, 22, 18, 11. The 11 pt details are small for a door poster. 2"],["Color and contrast","All ✓; navy text on the yellow band 8.5 : 1. 3"],["Layout","Web address 8 pt left of the grid edge. 2"],["Images","None needed. 3"],["Accessibility","Details at 11 pt, hard to read from 1 m. The key facts are large, and the other checks pass. 2"],["Craft","Gap above the place smaller than the others. 2"]]},
        "This poster has no 1s and three 3s. The five 2s give the revision plan; two of them, type and accessibility, have the same cause. Notice that the five-second test found a problem the designer didn’t: the date is not getting through."
      ]},
      {h:"From scores to a revision plan", body:[
        "A score sheet tells you what is weak. A revision plan says what you will change, and why. Keep it short:",
        {ol:[
          "**Fix every 1 first.** A part at level 1 is a real problem for someone.",
          "**Then choose the 2s that matter most for this brief.** For Board Game Night, a date that doesn’t get through matters more than a slightly uneven gap.",
          "**Three changes or fewer per round.** More changes at once make it hard to tell which one helped.",
          "**Link each change to evidence.** “Date: the tester missed it, so make it bigger and put it in the band.”"
        ]},
        "Then make the changes **one at a time**. After each one, check the part it was for, and make sure nothing else got worse. A bigger date can push the place line too close to the bottom margin, for example.",
        {fig:'<svg viewBox="0 0 340 210"><defs><marker id="u15ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><g stroke-width="1.5"><rect class="d-lup" x="100" y="8" width="140" height="40" rx="8"/><rect class="d-gold" x="196" y="84" width="140" height="40" rx="8"/><rect class="d-sage" x="100" y="160" width="140" height="40" rx="8"/><rect class="d-rose" x="4" y="84" width="140" height="40" rx="8"/></g><text x="170" y="33" text-anchor="middle">1 Score, with evidence</text><text x="266" y="102" text-anchor="middle">2 Choose up to</text><text x="266" y="118" text-anchor="middle">three changes</text><text x="170" y="178" text-anchor="middle">3 One change,</text><text x="170" y="194" text-anchor="middle">then check it</text><text x="74" y="102" text-anchor="middle">4 Score the</text><text x="74" y="118" text-anchor="middle">whole thing again</text><g class="d-ink" stroke-width="2" fill="none" marker-end="url(#u15ar)"><path d="M240 36 C280 44 290 60 284 80"/><path d="M284 128 C284 150 264 168 244 174"/><path d="M96 176 C70 168 60 150 62 128"/><path d="M62 80 C64 56 80 40 96 34"/></g></svg>', alt:"A loop of four steps with arrows: 1 Score, with evidence. 2 Choose up to three changes. 3 One change, then check it. 4 Score the whole thing again, which leads back to step 1.", cap:"One revision round. Stop when no part is at 1 and the important parts are at 3."},
        {key:"Each round: score, choose up to three changes, make them one at a time, score again."}
      ]},
      {h:"Your turn 2: write a revision plan", body:[
        {h:"Your turn 2"},
        "From your score sheet, write a revision plan with three changes or fewer. For each change, write the rubric part, the evidence and what you will do. Put them in the order you will make them.",
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"1. Purpose (2): the tester missed the date, so move “Next one: Friday, March 13” into the yellow band under “Free · No experience needed”, at 22 pt bold.\n2. Type and accessibility (2): details at 11 pt are hard to read from 1 m, so make all detail lines 14 pt; cut “Bring a snack to share if you like” to “Snacks welcome”.\n3. Layout and craft (2): the web address is off the grid and a gap is uneven, so align it to the left edge; use one gap (24 pt) between all groups.",
          label:"Model revision plan"},
        "The third change fixes two parts at once, because both are about spacing. Notice also that change 2 shortened a line. Editing the words is a design tool too. If you change the client’s words, check the change with the client."
      ]},
      {h:"Your turn 3: revise and finish", body:[
        "Now make the changes in the lab, check them, and finish the file.",
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l10-s3", start:"poster-blank", textLabel:"Your brief", t:"Project 1: revise and finish",
          prompt:"Open your ★ best rough, save it as Before review, make your planned changes one at a time, save the final poster, compare it with Before review, and export a PNG.",
          text:"**Project 1: revise and finish.**\n\n1. When the task opens, choose your ★ best rough under **Start from a saved version…**, then tap **Replace this page**.\n2. Tap **☆ Save** and name it **Before review**. Then tap **⤓ Export PNG**: you will use this “before” picture in your case study.\n3. Make change 1 from your plan. Check the part it was for. Save as **Change 1**.\n4. Do the same for changes 2 and 3.\n5. Final checks: **Squint test**; every text block shows ✓; **Grid** on and every block on an edge; read every word aloud.\n6. Save as **Final** and tap **☆ Mark best**.\n7. Under **Final**, choose **Before review** in **Compare with…**, and drag the line.\n8. Tap **⤓ Export PNG**. If you can, print one copy at 100% and look at it from two meters away.",
          rubric:["I saved Before review, one version per change, and Final","Each change matches my revision plan","Every part that was at 2 in my plan is now at 3, or I can say why not","Every text block shows ✓ for contrast","No new problem appeared (I checked the whole poster again)","I exported a PNG of the final poster"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Final: title unchanged. The yellow band now holds two lines: “Free · No experience needed” and “Next one: Friday, March 13 · 6–9 p.m.” Place and details at 14 pt, one gap of 24 pt between groups, all on the left edge. “Snacks welcome” replaces the longer line.\nSecond five-second test: “Board games at the library, free, Friday the 13th.”\nNew scores: purpose 3, type 3, layout 3, accessibility 3, craft 3. No part below 3.\nPrint test: from 2 m, the title and band read easily; the details need a step closer, which is fine for details.",
          label:"Model answer to Your turn 3"},
        "The second five-second test is the real proof: the date now gets through. Keep **Before review** and **Final** for your case study. The comparison between them is the clearest picture of your process."
      ]},
      {h:"Optional: the same poster in another app", body:[
        "Building the poster again in a second app is good practice, and you can take bigger projects further. Choose one:",
        {list:[
          "**ibisPaint X** (free on phones and tablets; on Windows and Mac the free mode is limited to one hour a day). Start a new canvas at A4 size and 300 dpi. Put each group of text on its own layer, so you can move it. Turn on the rulers or a grid if your version has them. Export as PNG. For long sessions on a computer, Krita is free with no time limit.",
          "**Inkscape** (free; needs a computer). Set the page to A4 in the document settings. Add guides for your margins and columns. Use the Text tool for each group, and the Align and Distribute panel to line them up. Save a copy as PDF for printing."
        ]},
        "Menus change between versions. If your version looks different, search the app’s own help for “new canvas”, “guides” or “export PDF”.",
        {tip:"A small adaptation is a good extra if you have time: the same poster as a square post. Open your **Final** version, set **Format** to **Square post (1080 × 1080 px)** under **Page and grid**, and save it as a new version named **Square**. Move blocks to fit; don’t just shrink everything."}
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Reviewing right after making","Take a break, or change the size or screen"],["Choosing levels without evidence","Write what you see first"],["Fixing ten things at once","Three changes or fewer per round"],["Not checking the rest after a change","Look at the whole poster again"],["Skipping the second five-second test","Test again: it shows whether the fix worked"]]}
      ]},
      {h:"Key words", body:[
        {terms:["fresh-eyes-check","five-second-test","test-print","self-critique","feedback-log"]}
      ]}
    ],
    try:[
      {id:"d1u15-l10-x1", after:0, type:"mcq", q:"Why does a change of size or screen help you review your own poster?", options:[
        {t:"It helps you see what is on the page, not what you meant", ok:true, why:"A new view breaks the habit of seeing your plan instead of the page."},
        {t:"It makes the colors more accurate on every kind of screen", why:"Colors can change between screens; that isn’t why the change helps."},
        {t:"The lab shows different contrast numbers on each screen", why:"Contrast ratios come from the colors, not from the screen."},
        {t:"Printers need the file in two sizes", why:"This is about seeing your work freshly, not about printing."}]},
      {id:"d1u15-l10-x2", after:1, type:"match", q:"Match each check with the look where it belongs.", pairs:[
        ["Five-second test","Look 1: purpose and hierarchy","It tests whether the message gets through."],
        ["Tap each text block for ✓","Look 2: type, color, layout","Contrast is part 4."],
        ["Read every word aloud","Look 3: images, accessibility, craft","Spelling is craft."],
        ["Follow the left edges with Grid on","Look 2: type, color, layout (alignment)","Alignment is part 5."]]},
      {id:"d1u15-l10-x3", after:5, type:"order", q:"Put the steps of one revision round in order.", items:[
        {t:"Score the poster with evidence", why:"First find out what is weak."},
        {t:"Choose up to three changes, starting with any 1s", why:"You make a short plan, with the most important change first."},
        {t:"Make one change and check its part", why:"One at a time, so you know what helped."},
        {t:"Make the next change and check again", why:"Repeat for each change."},
        {t:"Score the whole poster again", why:"Check that nothing else got worse."}]},
      {id:"d1u15-l10-x4", after:5, type:"mcq", q:"Ana’s score sheet has one 1 (the place fails contrast) and five 2s. Which change should she make first?", options:[
        {t:"Fix the contrast of the place line", ok:true, why:"A 1 is a real problem for some readers, so it comes first."},
        {t:"The 2 she finds easiest to fix", why:"Easy first isn’t the rule; any 1 comes first."},
        {t:"All six problems at once, to save time", why:"Too many changes at once hide what helped and what hurt."},
        {t:"A new typeface, to give the poster a fresh look before fixing anything", why:"That adds a change no score asked for."}]},
      {id:"d1u15-l10-x5", after:7, type:"mcq", q:"Which line from a revision plan is most useful?", options:[
        {t:"Accessibility (2): details at 9 pt are hard to read from 1 m, so make them 12 pt", ok:true, why:"It names the part, the evidence and the change."},
        {t:"Make it look better", why:"It names no part, no evidence and no clear change."},
        {t:"Change the font", why:"Which font, why, and for which part?"},
        {t:"Accessibility needs work, so I will look at it again later and decide what to do", why:"It gives no evidence and no change."}]},
      {id:"d1u15-l10-x6", after:9, type:"mcq", q:"After his changes, Kenji runs a second five-second test. Why?", options:[
        {t:"To check that the changes made the message get through", ok:true, why:"Only a test with a person shows whether the fix worked for the audience."},
        {t:"Because the rubric says every test must be done twice", why:"The rubric doesn’t say that; the reason is the fix."},
        {t:"To get a compliment before he finishes", why:"A test checks the design; it isn’t for praise."},
        {t:"Because the lab won’t export a PNG until he has done two tests", why:"Export doesn’t depend on tests."}]},
      {id:"d1u15-l10-x7", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="140" stroke-width="1.5"/><text x="20" y="50" font-weight="bold">Game Night</text><rect class="d-gold" x="8" y="62" width="150" height="24" stroke-width="0"/><text class="s" x="20" y="78">Free · no experience</text><text class="s" x="20" y="108">Fri, March 13</text><text class="s" x="28" y="128">Maple Library</text><text class="s" x="14" y="148">mapleli…example</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="140" stroke-width="1.5"/><text x="194" y="50" font-weight="bold">Game Night</text><rect class="d-gold" x="182" y="62" width="150" height="40" stroke-width="0"/><text class="s" x="194" y="78">Free · no experience</text><text class="s" x="194" y="94" font-weight="bold">Fri, March 13</text><text class="s" x="194" y="124">Maple Library</text><text class="s" x="194" y="148">maplelibrary.example</text></svg>', alt:"Two versions of a poster. A: the date, the place and the web address start at three different left edges. B: the date is inside the yellow band in bold, and every line starts at the same left edge.", q:"Which version would score higher on layout and alignment?", options:[
        {t:"A", why:"Three lines start at three different edges."},
        {t:"B", ok:true, why:"Every line shares one left edge, and the date joins the band."}]},
      {id:"d1u15-l10-x8", after:10, type:"mcq", fig:'<svg viewBox="0 0 340 140"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="110" stroke-width="1.5"/><rect class="d-lup" x="14" y="30" width="138" height="20" stroke-width="0"/><text class="s" x="20" y="44">Layer: title</text><rect class="d-gold" x="14" y="56" width="138" height="20" stroke-width="0"/><text class="s" x="20" y="70">Layer: date band</text><rect class="d-sage" x="14" y="82" width="138" height="20" stroke-width="0"/><text class="s" x="20" y="96">Layer: details</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="110" stroke-width="1.5"/><rect class="d-rose" x="188" y="30" width="138" height="20" stroke-width="0"/><text class="s" x="194" y="44">Layer 1: everything</text></svg>', alt:"Two layer lists in a drawing app. A has three layers: title, date band, details. B has one layer called Layer 1: everything.", q:"In ibisPaint X, which layer setup makes the poster easier to revise?", options:[
        {t:"A", ok:true, why:"Each group on its own layer can be moved or changed without touching the rest."},
        {t:"B", why:"With everything on one layer, moving the date means redrawing around it."}]}
    ],
    apply:{intro:"Use the review method on something real this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Run a five-second test", how:["Show any design (yours or someone else’s) to one person for five seconds.","Ask: What is it? When? What should you do? Write their exact words."]},
      {t:"Print and step back", how:["Print your final poster, or show it full size on a big screen.","Look from two meters. Which line do you have to step closer to read?"]},
      {t:"Reflect", how:["Which test surprised you most: the rubric, the five-second test or the print?","Which change made the biggest difference, and why?"]}
    ], proof:"A score sheet with evidence, a revision plan of up to three changes, saved versions Before review, Change 1 (and more) and Final, and an exported PNG of the finished poster."}
  },
  {
    id:"d1u15-l4", title:"Project 2: plan and build a mark", minutes:80,
    goals:[
      "Turn an identity brief into attributes, a concept and a list of uses",
      "Sketch marks of several kinds and test them small and in one color",
      "Check a mark for look-alikes before you build it",
      "Build three marks on the icon grid and choose one with reasons"
    ],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. Point, line, shape and form: the parts every mark is made of."}],
    hook:{q:"A new bookstore asks for “a logo with an owl, because owls mean books.” What is the biggest risk?", options:["Owls are hard to draw","Many bookstores and libraries already use owls, so the mark won’t stand out","Owls are only popular in some countries"], answer:1, reveal:"**It won’t stand out.** When a picture is the first idea everyone has, many others have used it already. A mark has to be different enough to be remembered, and different enough not to be confused with someone else’s (Unit 10). This lesson starts the identity with words, not pictures, so the mark grows from what is special about this business."},
    learn:[
      {h:"Project 2 at a glance", body:[
        {lead:"Your second project is a small identity: a mark, a palette, type, and one place where they all appear together."},
        "Unit 10 showed that an [[brand-identity|identity]] is more than a logo: it is a small system that makes everything from one business look related ({{identity-systems|identity systems}}). This project builds the smallest useful system. In this lesson you plan and build the mark. In the next one you add color and type, apply them, review and revise.",
        "If you use your own client, such as a friend’s small business, write a brief with the same parts as the one below, and ask early whether you may show the result."
      ]},
      {h:"The brief: Late Page Books", body:[
        {ex:"Client: Priya Raman, owner of Late Page Books (invented).\nThe business: a small secondhand bookstore with a reading café. Open until 9 p.m. on Thursday, Friday and Saturday. Cheap paperbacks, a children’s corner, tea, and quiet tables.\nCustomers: students, night-shift workers on their way home, retired people, and families on weekends.\nPriya says: “I want it to feel warm and calm, and a little playful. Not fancy. People should feel they can sit and read without buying.”\nWhere the identity goes: the sign above the door, a one-color stamp on paper bags, a small round profile picture online, a business card, and posts later.\nAvoid: owls, and anything that looks like a big chain.",
          label:"Project 2 brief"},
        "The list of uses matters. A one-color stamp and a tiny round profile picture are hard tests for a mark: it must work in one color, and when it is only a few millimeters across."
      ]},
      {h:"Words before pictures", body:[
        "Unit 10 started every identity with words ({{logo-design-process|from brief to sketches}}):",
        {list:[
          "**[[brand-attributes|Brand attributes]]:** three to five words for how the business should feel. For Late Page: warm, calm, playful, open.",
          "**A concept:** one sentence that the mark will show. It links the attributes to something you can draw.",
          "**Uses:** where the mark must work, from the biggest to the smallest."
        ]},
        {ex:"Concept 1: “A light left on for readers.” (a late store; a lamp, a moon, a lit window)\nConcept 2: “The next page is waiting.” (a turning page, a corner, a bookmark)\nConcept 3: “Sit and stay.” (a chair, a cup, an open book)",
          label:"Three possible concepts for Late Page"},
        {tip:"A good concept is specific to this client. “Books” fits every bookstore. “A light left on for readers” fits a store that is open late."}
      ]},
      {h:"Your turn 1: attributes, concept and uses", body:[
        {h:"Your turn 1"},
        "In your project notes, write:",
        {ol:["Three to five brand attributes, from the brief","Three possible concepts, one sentence each","The one concept you choose, and why","The uses, from the biggest to the smallest, and which one is the hardest test"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Attributes: warm, calm, playful, open, unfussy.\nConcepts: a light left on for readers · the next page is waiting · sit and stay.\nChosen: “A light left on for readers”, because being open late is what makes Late Page different, and it is in the name.\nUses: door sign (about 60 cm wide) · paper bag stamp (one color, 4 cm) · card (2–3 cm) · round profile picture (as small as 1 cm on a phone). Hardest: the round profile picture, small and cropped to a circle.",
          label:"Model answer to Your turn 1"},
        "Your concept may be different. Check that you could explain it to Priya in one sentence, and that it comes from the brief, not only from your taste."
      ]},
      {h:"Sketch many marks, of several kinds", body:[
        "Unit 10 described the kinds of mark ({{logo-types|logo types}}). Try at least three kinds for your concept:",
        {list:[
          "a [[wordmark|wordmark]]: the name in special lettering",
          "a [[lettermark|lettermark]]: initials, such as LP",
          "a [[pictorial-mark|pictorial mark]]: a simple picture, such as a moon inside an open book",
          "a [[combination-mark|combination mark]]: a picture and the name together"
        ]},
        {fig:'<svg viewBox="0 0 340 160"><g stroke-width="2"><rect class="d-panel" x="6" y="6" width="100" height="110" rx="8"/><rect class="d-panel" x="120" y="6" width="100" height="110" rx="8"/><rect class="d-panel" x="234" y="6" width="100" height="110" rx="8"/></g><path class="d-ink" d="M24 78 Q40 66 56 76 Q72 66 88 78 V94 Q72 84 56 94 Q40 84 24 94 Z" stroke-width="2.5"/><path class="d-ink" d="M56 76 V94" stroke-width="2"/><path class="d-gold" d="M66 30 A18 18 0 1 0 72 62 A14 14 0 1 1 66 30 Z" stroke-width="2"/><path class="d-ink" d="M146 30 V90 H176" stroke-width="10" fill="none"/><path class="d-ink" d="M186 30 V90 M186 30 H198 A14 14 0 0 1 198 58 H186" stroke-width="10" fill="none"/><rect class="d-lup" x="252" y="22" width="64" height="74" rx="4" stroke-width="2"/><path class="d-panel" d="M296 22 H316 V42 Z" stroke-width="2"/><rect class="d-gold" x="268" y="44" width="16" height="22" stroke-width="2"/><rect class="d-gold" x="290" y="44" width="16" height="22" stroke-width="2"/><text class="s" x="56" y="138" text-anchor="middle">A moon in a book</text><text class="s" x="170" y="138" text-anchor="middle">Lettermark LP</text><text class="s" x="284" y="138" text-anchor="middle">A lit window</text><text class="s" x="56" y="154" text-anchor="middle">pictorial</text><text class="s" x="170" y="154" text-anchor="middle">bold, simple</text><text class="s" x="284" y="154" text-anchor="middle">a folded corner</text></svg>', alt:"Three rough marks for Late Page Books. First: a crescent moon above an open book. Second: the letters L and P drawn with thick strokes. Third: a page with a folded corner and two lit window panes on it.", cap:"Three rough marks for “a light left on for readers”, each a different kind."},
        "Sketch on paper first: twelve marks in fifteen minutes. Then test them:",
        {list:[
          "**The small test ([[logo-reduction|reduction]]).** Photograph the page, then look at the photo very small on your phone, about 1 cm across. Which marks are still clear?",
          "**The one-color test.** Is the mark still clear in one flat color, with no shading? A paper bag stamp has only one ink.",
          "**The circle test.** Does it fit in a circle without losing an important part? Profile pictures are often cropped to a circle."
        ]}
      ]},
      {h:"Your turn 2: twelve marks, three tests", body:[
        {h:"Your turn 2"},
        {ol:[
          "On paper, draw twelve small squares. In fifteen minutes, sketch twelve marks for your concept: at least three kinds.",
          "Photograph the page. Look at the photo at about 1 cm per mark. Cross out any mark you can’t read at that size.",
          "For the rest, ask: one color? fits a circle? Put a dot by each one that passes both.",
          "Star your best three. Keep the photo in your project notes."
        ]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"Twelve sketches: four moon-and-book marks, three lettermarks, two lamps, two folded corners with a window, one cup.\nSmall test: the cup and one detailed lamp became blobs. Crossed out.\nOne color and circle: the moon in a book passes; the LP lettermark passes; the lit window passes. The long wordmark is too wide for a circle.\nStarred: moon in a book; LP lettermark; lit window with a folded corner.",
          label:"Model answer to Your turn 2"},
        "Many first sketches fail the small test because of thin lines and small details. That is normal. The marks that survive are usually made of a few bold, simple shapes, as Unit 10 showed ({{logo-scalability|simplicity and scale}})."
      ]},
      {h:"Check for look-alikes", body:[
        "Before you build, search for marks like yours. Unit 10 explained why ({{trademarks-originality|trademarks and look-alikes}}): a mark that looks like another business’s mark can confuse customers, and in some cases it can break trademark law.",
        {ol:[
          "Search images for your concept in words, such as “bookstore logo moon book”.",
          "If you find a mark that looks close to yours, change something big: the shape, the idea or the arrangement, not just the color.",
          "For a real client who will use the mark in business, also search a trademark database, or suggest that the client asks an expert. A design course can’t give legal advice."
        ]},
        {warn:"Don’t use a symbol from the Design Lab’s **＋ Symbol** list as the mark itself. Every user of the lab has the same symbols, so a mark made from one isn’t distinctive. Use symbols only as a guide, and build your own shapes."}
      ]},
      {h:"Your turn 3: build three marks", body:[
        "Now build your three starred marks on the icon grid, from simple shapes.",
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l4-s3", start:"icon-grid", textLabel:"Your brief", t:"Project 2: build three marks",
          prompt:"Build your three starred marks from shapes on the icon grid, in one color. Test each one small, save them as Mark A, Mark B and Mark C, and mark the best one.",
          text:"**Project 2: three marks on the icon grid.**\n\nThe page is a square of 24 × 24 units with a safe area and keylines. Blocks snap to whole units.\n\n1. Build **Mark A** from **＋ Shape** blocks: **Box**, **Circle**, **Triangle**, **Diamond**, **Drop**, **Arc** and **Line**. Use **Rotate** if you need an angle. Use one dark color for everything.\n2. Keep the mark inside the safe area, and size it to the keylines.\n3. Test it small. The lab can’t show the mark as small as 1 cm, so use distance instead: next to **Zoom**, tap **−** until it stops (50%), then put your phone or computer down and step back. On a phone the mark is then about 3 cm wide, and from about 1 meter away it looks as small as a 1 cm mark in your hand. (A rule for any screen: step back about 35 cm for every centimeter the mark measures.) Is it still clear? Tap **Fit** to go back.\n4. Tap **☆ Save** and name it **Mark A**.\n5. Build Mark B and Mark C the same way. Use **⧉ Duplicate** to reuse a shape. Save each one.\n6. Compare them with **Compare with…**. Tap **☆ Mark best** on the strongest.",
          rubric:["I saved three marks named Mark A, Mark B and Mark C","Each mark is built from shapes, not from one lab symbol","Each mark is one color, with no shading","Each mark stays clear in the small test (Zoom at 50%, seen from about 1 meter)","Each mark fits in a circle without losing an important part","I marked the best one, and I can say why in one sentence"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="70" y="6" width="200" height="188" stroke-width="1.5"/><rect class="d-soft" x="90" y="26" width="160" height="148" stroke-width="1" stroke-dasharray="4 3" fill="none"/><circle class="d-inkf" cx="170" cy="66" r="30"/><circle class="d-panel" cx="186" cy="54" r="30" stroke-width="0"/><rect class="d-inkf" x="100" y="118" width="64" height="34" rx="4" transform="rotate(15 132 135)"/><rect class="d-inkf" x="176" y="118" width="64" height="34" rx="4" transform="rotate(-15 208 135)"/><text class="s" x="300" y="70" text-anchor="middle">2 Circles</text><text class="s" x="300" y="140" text-anchor="middle">2 Boxes</text><text class="s" x="300" y="156" text-anchor="middle">15° and −15°</text></svg>', alt:"Mark A built on the icon grid. At the top, a dark crescent moon made from two circles: a dark one, and a second one in the page color moved up and to the right. Below it, an open book made from two dark boxes with rounded corners, the left one tilted down toward the middle and the right one tilted the other way, with a small gap at the spine.", cap:"Mark A, built from four shapes. The second circle and the gap between the pages are in the page color."},
        {ex:"Mark A, moon in a book. The book: two **Box** shapes, each 8 units wide and 4 tall, with small rounded **Corners**. Rotate the left one 15° and the right one 345° (that is, −15°), so both dip toward the middle, and leave 1 unit between them for the spine. The moon: a **Circle** 7 units across above the book, and a second Circle of the same size, moved 2 units right and 1 unit up, in the background color. If you change the background later, give that second Circle the new background color too. Clear in the small test.\nMark B, LP: thick rectangles for L and P, the P’s bowl from an Arc. Clear, but it looks like many other initials.\nMark C, lit window: a rectangle with a folded corner (a Triangle) and two small squares. At 1 cm the windows almost disappear.\nChosen: A. It shows the concept, it is the most distinctive, and it works small and in a circle.",
          label:"Model answer to Your turn 3"},
        "If two marks are close, ask one person which one says “a bookstore that is open late”. Their answer, and the small test, are better reasons than “I like it more”. Keep all three saved: you will show them in your case study as the ideas you didn’t choose."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Starting with a picture","Start with attributes and a concept"],["Using the first idea everyone has","Sketch twelve, and check for look-alikes"],["Fine lines and small details","A few bold shapes that survive at 1 cm"],["Shading and gradients in the mark","One flat color first; add color later"],["Using a lab symbol as the mark","Build your own shapes"]]}
      ]},
      {h:"Key words", body:[
        {terms:["brand-attributes","logo-concept","pictorial-mark","lettermark","logo-reduction","one-color-logo","look-alike-logo"]}
      ]}
    ],
    try:[
      {id:"d1u15-l4-x1", after:2, type:"mcq", q:"Which concept is most specific to Late Page Books?", options:[
        {t:"A light left on for readers", ok:true, why:"It comes from what is special: the store is open late."},
        {t:"Books", why:"That fits every bookstore."},
        {t:"Knowledge is power", why:"It is a general saying, not about this store."},
        {t:"A modern, professional and trustworthy store", why:"These words fit almost any business."}]},
      {id:"d1u15-l4-x2", after:1, type:"mcq", q:"Why are a one-color paper bag stamp and a round profile picture “hard tests” for the mark?", options:[
        {t:"They remove color or detail, so only a strong shape survives", ok:true, why:"A stamp has only one ink, and a profile picture is tiny and round, so thin details and color differences are lost."},
        {t:"They cost the most to make", why:"Cost isn’t the reason; the limits on color and size are."},
        {t:"They are the uses the client cares about least", why:"Priya listed them; they matter."},
        {t:"Stamps and profile pictures must always be printed in black ink only", why:"Profile pictures can be in color; the hard part is the small size."}]},
      {id:"d1u15-l4-x3", after:6, type:"match", q:"Match each sketch with its kind of mark.", pairs:[
        ["“Late Page Books” in custom letters","Wordmark","The name itself is the mark."],
        ["The letters LP","Lettermark","It uses only initials."],
        ["A moon above an open book","Pictorial mark","It is a simple picture."],
        ["The moon and book beside the name","Combination mark","It puts a picture and the name together."]]},
      {id:"d1u15-l4-x4", after:6, type:"sort", q:"Sort each feature: does it help a mark pass the small test, or hurt it?", buckets:["Helps","Hurts"], items:[
        {t:"A few bold shapes", b:0, why:"Bold shapes stay clear when they shrink."},
        {t:"Thin lines", b:1, why:"Thin lines disappear at 1 cm."},
        {t:"Clear space inside the shapes", b:0, why:"Open counters don’t fill in when small."},
        {t:"Small text inside the picture", b:1, why:"Tiny text becomes unreadable."},
        {t:"Shading from light to dark", b:1, why:"Gradients turn to mud small, and a one-color stamp can’t print them."}]},
      {id:"d1u15-l4-x5", after:8, type:"mcq", q:"Wei finds a bookstore logo online that is very close to his moon-and-book sketch. What should he do?", options:[
        {t:"Change something big: the shape, the idea or the arrangement", ok:true, why:"A small change, such as color, leaves the marks easy to confuse."},
        {t:"Change the color, so the two marks look different", why:"Color is the easiest thing to change and doesn’t make a mark distinctive."},
        {t:"Keep it, because he drew it himself", why:"Even an independent drawing can be confused with an existing mark."},
        {t:"Add “TM” next to it", why:"A symbol doesn’t fix a look-alike."}]},
      {id:"d1u15-l4-x6", after:8, type:"mcq", q:"Why shouldn’t the final mark be one of the Design Lab’s ready-made symbols?", options:[
        {t:"Every lab user has the same symbols, so it isn’t distinctive", ok:true, why:"A mark must be different enough to be remembered."},
        {t:"The symbols are too large to fit the icon grid", why:"They can be any size."},
        {t:"The symbols only come in one color", why:"Color isn’t the problem."},
        {t:"The lab leaves symbols out when you export a PNG of the whole design", why:"Symbols export like other blocks."}]},
      {id:"d1u15-l4-x7", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="120" stroke-width="1.5"/><circle class="d-gold" cx="83" cy="84" r="40" stroke-width="2"/><path class="d-ink" d="M58 92 Q70 84 83 92 Q96 84 108 92 V104 Q96 96 83 104 Q70 96 58 104 Z" stroke-width="3"/><circle class="d-inkf" cx="92" cy="66" r="9"/><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="120" stroke-width="1.5"/><circle class="d-gold" cx="257" cy="84" r="40" stroke-width="2"/><path class="d-ink" d="M230 70 H284 M230 76 H280 M230 82 H284 M230 88 H276 M230 94 H284 M230 100 H270" stroke-width="0.8"/><text class="s" x="257" y="116" text-anchor="middle">LATE PAGE</text></svg>', alt:"Two marks shown inside circles. A: a bold open book and a solid moon. B: many thin lines like a page of text, with tiny words LATE PAGE under them.", q:"Which mark will work better as a small round profile picture?", options:[
        {t:"A", ok:true, why:"Bold, simple shapes stay clear when small and cropped to a circle."},
        {t:"B", why:"Thin lines and tiny text disappear at 1 cm."}]},
      {id:"d1u15-l4-x8", after:10, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="100" stroke-width="1.5"/><path class="d-ink" d="M50 90 Q66 78 83 88 Q100 78 116 90 V104 Q100 94 83 104 Q66 94 50 104 Z" stroke-width="3"/><path class="d-inkf" d="M90 36 A18 18 0 1 0 98 68 A14 14 0 1 1 90 36 Z"/><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="100" stroke-width="1.5"/><path class="d-rose" d="M224 90 Q240 78 257 88 Q274 78 290 90 V104 Q274 94 257 104 Q240 94 224 104 Z" stroke-width="3"/><path class="d-gold" d="M264 36 A18 18 0 1 0 272 68 A14 14 0 1 1 264 36 Z" stroke-width="2"/><circle class="d-lup" cx="300" cy="44" r="6" stroke-width="1"/><circle class="d-sage" cx="214" cy="50" r="6" stroke-width="1"/></svg>', alt:"Two versions of a moon-and-book mark. A: all in one dark color. B: the book in pink, the moon in yellow, with two extra colored dots.", q:"Which version should you build first, for the one-color stamp test?", options:[
        {t:"A", ok:true, why:"One flat color shows whether the shape works on its own. Color comes later."},
        {t:"B", why:"It depends on color, and the stamp has only one ink."}]}
    ],
    apply:{intro:"Look at marks around you this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"The small test in the street", how:["Photograph three store signs or logos.","Look at each photo at about 1 cm on your phone. Which survive? Why?"]},
      {t:"Find the concept", how:["Pick a local business mark you like.","Write one sentence for the concept you think it shows. Is it specific to that business?"]},
      {t:"Reflect", how:["Which sketch did you like most before the tests, and did it survive them?","What did the look-alike search teach you?"]}
    ], proof:"Attributes, three concepts and a chosen one, a photo of twelve sketches with three starred, and three saved marks named Mark A, Mark B and Mark C, one marked ★ best."}
  },
  {
    id:"d1u15-l11", title:"Project 2: palette, type and one application", minutes:80,
    goals:[
      "Build a small brand palette with clear roles, and check its contrast and color vision",
      "Choose one or two brand typefaces with a reason",
      "Apply the mark, colors and type to one real item",
      "Review the identity with the rubric, revise it, and write a mini guide"
    ],
    read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"Optional. How we see color, as background to choosing a palette."}],
    hook:{q:"Priya’s bookstore mark looks great in one dark color. Now she wants “lots of warm colors” everywhere. What is the risk?", options:["Warm colors cost more to print","With many colors and no roles, every item looks different, and text may fail contrast","Warm colors don’t work at night"], answer:1, reveal:"**Without roles, there is no system.** A palette works when each color has a job: one for text, one for backgrounds, one accent for what matters most. Then every item looks related, and you can check contrast once for each text pair. This lesson adds color and type to your mark, puts them to work on one item, and checks the result with the rubric."},
    learn:[
      {h:"From a mark to a system", body:[
        {lead:"A mark alone is a picture. A mark with set colors, set type and rules for using them is an identity."},
        "In this lesson you add three things to your mark from the last lesson: a palette, one or two typefaces, and one application, which means one real item that uses them all. Unit 10 called these items [[brand-touchpoint|touchpoints]] ({{brand-color-type|color and type for a brand}}). At the end you write a short guide, so Project 3 can use the same system."
      ]},
      {h:"A palette with roles", body:[
        "Start from the brief’s attributes and concept. For Late Page Books, “a light left on for readers” suggests night colors and lamp colors. Then give each color a role ([[color-roles|color roles]], Unit 4):",
        {table:[["Role","Late Page example","Use"],["Dark (text, mark)","Night blue #1F2A44","Body text, the mark, headings"],["Light (background)","Paper cream #FBF5E9","Page and card backgrounds"],["Accent","Lamp amber #E8A33D","The moon, one band, never small text"],["Second accent (optional)","Brick #A8442A","Small labels and links"]]},
        "Now check every text pair you plan to use. With the night blue and cream above, the ratio is 13.13 : 1, which is excellent. Lamp amber on cream is only 1.99 : 1, so amber can never be text on cream. It can still be a shape, such as the moon, or a band behind night-blue text (6.61 : 1). Brick on cream reaches 5.49 : 1, enough for small text.",
        {key:"Check contrast for each text pair once, then write the allowed pairs into your guide."},
        "Finally, check the palette in the color-vision simulator. Can the accent still be told apart from the dark and light colors? If two colors become the same in a simulation, don’t let the difference between them carry meaning ({{designing-for-cvd|designing for color vision deficiency}})."
      ]},
      {h:"Your turn 1: build the palette", body:[
        {h:"Your turn 1"},
        {lab:"design", tool:"color", task:"d1u15-l11-s1", textLabel:"Your brief", t:"Project 2: a brand palette",
          prompt:"Build a palette of three to four colors with clear roles for your identity. Check every text pair for contrast, check the color-vision simulator, and save the palette.",
          text:"**Project 2: a brand palette.**\n\nUse your attributes and concept from the last lesson. For Late Page Books: warm, calm, playful, open; “a light left on for readers”.\n\n1. Choose a harmony and drag the big dot on the wheel to find a starting color.\n2. A harmony always gives five swatches, and you want three or four. **Remove** only works on your own palette, so first tap **＋ Add my own colors**, type one color you want (such as your dark text color, for example #1F2A44), tap **Add**, then **Done**. The label above the swatches now says **Your own palette**.\n3. Now tap each swatch you don’t need and tap **Remove** in its **Change color N** box, until three or four colors are left. To make a color exact, tap it and type a code in the same box. Don’t tap **↺ Use the wheel again**: it goes back to the five harmony colors.\n4. Give each color a role: dark (text and mark), light (background), accent, and an optional second accent.\n5. In the **Contrast checker**, test each text pair you plan to use: dark on light, dark on accent, and any small text color. Note each ratio.\n6. Look at the palette in the **Color-vision simulator**, one type at a time. Can you still tell the accent apart?\n7. Tap **♥ Save this palette**. In your notes, write each color’s HEX code, its role, and which pairs may be used for text.",
          rubric:["My palette has three or four colors, each with a role","My main text pair is at least 4.5 : 1","I wrote which pairs may be used for text and which may not","I checked the palette in the color-vision simulator","The colors fit at least two of my brand attributes","I saved the palette and noted the HEX codes"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Dark: night blue #1F2A44 (mark, headings, body text)\nLight: paper cream #FBF5E9 (backgrounds)\nAccent: lamp amber #E8A33D (the moon, a band behind dark text; never text on cream)\nSecond accent: brick #A8442A (small labels)\nText pairs allowed: night blue on cream 13.13 : 1 · night blue on amber 6.61 : 1 · brick on cream 5.49 : 1 · cream on night blue 13.13 : 1\nNot allowed: amber text on cream (1.99 : 1)\nSimulator: in deuteranopia, amber and brick get closer, so brick is used only for labels that also have words.",
          label:"Model answer to Your turn 1"},
        "Saving the palette matters for the next steps. In the Poster Desk, it appears under **My palette (from the Color Studio)** when you choose a color."
      ]},
      {h:"Type for the brand", body:[
        "A small identity needs one or two typefaces ([[brand-typeface|brand typeface]], Unit 10). Choose them for the attributes and for the hardest use:",
        {list:[
          "**The name** may use a face with more personality, because it is short and large.",
          "**Small text,** such as an address on a card, needs a face that is clear at small sizes. Unit 5 called this [[legibility|legibility]].",
          "**Two faces should be clearly different,** for example a serif for the name and a sans for small text ({{typeface-pairing-guide|pairing typefaces}})."
        ]},
        {ex:"Name and headings: EB Garamond, weight 600. It is a bookish old-style serif, warm and calm. Its real italic can set “Books” in the name.\nSmall text: Atkinson Hyperlegible, 400. It was made by the Braille Institute so that similar letters are easy to tell apart, and it is plain and friendly.\nWhy not Pacifico? It is playful, but it is hard to read at small sizes, and it can feel like a café chain.",
          label:"A type choice for Late Page"},
        {tip:"In the Design Lab, most text faces have a real italic, but Pacifico, Bebas Neue, Comic Relief and the Noto faces do not. If your plan uses italic, check that your face has one."}
      ]},
      {h:"Your turn 2: choose the brand type", body:[
        {h:"Your turn 2"},
        {lab:"design", tool:"type", task:"d1u15-l11-s2", textLabel:"Your brief", t:"Project 2: brand typefaces",
          prompt:"Choose a typeface for the name and headings, and one for small text, for your identity. Test them with your own words, and write why they fit.",
          text:"**Project 2: brand typefaces.**\n\nUse your brand attributes. For Late Page Books: warm, calm, playful, open.\n\n1. Open the **Pairing bench**. Choose a **Heading typeface** and a **Body typeface**. Read the lab’s comment on your pair.\n2. In the **Type tester**, type your business name in the heading face. Then type a line of small text in the body face, such as “Open late: Thursday to Saturday, until 9 p.m.”\n3. Make the small text the size of text on a business card: in **Units**, choose **Print (pt)** and try 8 to 9 pt. Is it still easy to read?\n4. Open the **Hierarchy** tab, choose a scale ratio and note three sizes: name, heading, small text.\n5. In your notes, write the two faces, their weights, the three sizes and one sentence on why they fit.",
          rubric:["I chose a face for the name and a face for small text","The faces look clearly different","The small-text face is clear at 8 to 9 pt","The name face fits at least two brand attributes","I noted three sizes from a scale","I wrote why my choice fits"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"Name: EB Garamond 600 (with “Books” in italic). Small text: Atkinson Hyperlegible 400.\nPairing bench comment: a serif with a sans, clearly different.\nCard test: Atkinson at 8.5 pt is clear; EB Garamond at 8.5 pt looks thin, so it stays for large text only.\nScale (ratio 1.5): name 20 pt · heading 13.5 pt · small text 9 pt.\nWhy: Garamond feels like an old book, warm and calm; Atkinson keeps small details easy to read for older customers and tired night-shift workers.",
          label:"Model answer to Your turn 2"},
        "Your choice may be quite different. A sturdy slab with a geometric sans, for example, can feel playful and open too. What matters is the reason, and the test at the real small size."
      ]},
      {h:"One application: the business card", body:[
        "Now put everything together on one item. A business card is a hard, useful test: it is small, it has a lot of information, and it shows the mark next to text ({{brand-mockups|applying the identity}}).",
        {list:[
          "**The lockup:** the mark with the name, always arranged the same way ([[logo-lockup|lockup]]).",
          "**Clear space:** an empty area around the mark that nothing enters ([[clear-space|clear space]]). A simple rule is the height of one letter of the name.",
          "**Hierarchy:** name and mark first, then the person and role, then contact details.",
          "**Only allowed pairs:** text in the colors you checked."
        ]},
        {fig:'<svg viewBox="0 0 340 210"><rect class="d-panel" x="20" y="10" width="300" height="172" rx="6" stroke-width="2"/><circle class="d-gold" cx="62" cy="52" r="16" stroke-width="0"/><path class="d-ink" d="M44 68 Q53 62 62 67 Q71 62 80 68 V76 Q71 70 62 76 Q53 70 44 76 Z" stroke-width="2.5"/><rect class="d-soft" x="34" y="26" width="56" height="58" stroke-width="1" stroke-dasharray="3 3" fill="none"/><text x="100" y="58" font-weight="bold">Late Page Books</text><text class="s" x="100" y="76">open late, read freely</text><text x="40" y="118" font-weight="bold">Priya Raman</text><text class="s" x="40" y="134">Owner</text><text class="s" x="40" y="156">7 Wharf Lane · Thu to Sat until 9 p.m.</text><text class="s" x="40" y="172">hello@latepage.example</text><text class="s" x="170" y="202" text-anchor="middle">The dashed box shows the clear space around the mark.</text></svg>', alt:"A business card. At the top left, the moon-and-book mark inside a dashed box that shows its clear space, with Late Page Books and the line open late, read freely to its right. Below: Priya Raman in bold, Owner, then the address and opening hours, and an email address, all aligned on one left edge.", cap:"A model card: one lockup, clear space, three levels, one left edge."}
      ]},
      {h:"Your turn 3: the card, reviewed and revised", body:[
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l11-s3", start:"card-business", textLabel:"Your brief", t:"Project 2: one application, reviewed",
          prompt:"Turn the plain business card into your identity’s card: the mark, your palette and your type. Score it with the rubric, revise it, save Card 1 and Card final, compare them and export a PNG.",
          text:"**Project 2: the business card.**\n\nFor Late Page Books: Priya Raman · Owner · Late Page Books · 7 Wharf Lane · Open late: Thu to Sat until 9 p.m. · hello@latepage.example\n\n1. Replace the card’s words with your client’s. Set the background to your light color. Make sure **Grid** is on.\n2. Add your mark. Under **Start from a saved version…**, choose your ★ mark (in the group “Project 2: build three marks”) and tap **Add to this page**. Don’t tap **Replace this page**: that would swap the card for the icon page (if it happens, tap **↶ Undo**). The mark arrives in the middle of the card as one group. Drag it to the top left and set **Group size** so it is about 40 pt tall. If part of your mark is a cut-out in the icon page’s background color, such as the second Circle of a crescent, select it and give it the card’s light color. If your mark isn’t saved on this device, rebuild it from the same shapes: a mark is only a few shapes.\n3. Make the lockup: mark and name side by side. Keep clear space around the mark.\n4. Use your two typefaces and only your allowed color pairs. Save as **Card 1**.\n5. Score Card 1 on all eight rubric parts, with evidence. Plan up to three changes.\n6. Make the changes one at a time. Save as **Card final**, compare it with **Card 1**, tap **☆ Mark best** and **⤓ Export PNG**.",
          rubric:["The card uses my mark, my palette and my two typefaces","The mark has clear space around it","Name and mark come first, contact details last","Every text block shows ✓ for contrast","I scored Card 1 with the rubric and made up to three changes","I saved Card 1 and Card final, compared them and exported a PNG"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Card 1 scores: purpose 3 · hierarchy 2 (the email was bold and competed with the name) · type 2 (two clear faces, but the details at 7 pt were too small for a card in the hand) · color 3 · layout 2 (the address started 6 pt right of the name) · images 3 (the mark) · accessibility 2 (the 7 pt details again; every other check passed) · craft 3.\nChanges: email to regular weight; address moved to the name’s left edge; details up to 8.5 pt, with the store line shortened.\nCard final: no part below 3. The 8.5 pt details in Atkinson Hyperlegible read clearly in a print test at real size. Night-blue text on cream, 13.13 : 1. The amber moon is the only warm color, so it is the first thing you see.",
          label:"Model answer to Your turn 3"},
        "Small cards punish small slips: a few points out of line are easy to see when everything is close together. If you have a printer, print the PNG at real size (3.5 × 2 inches in the US; sizes differ by country, such as 85 × 55 mm in much of Europe) and look at it in your hand."
      ]},
      {h:"Write a mini guide", body:[
        "Project 3 uses the same identity, so write it down now. Unit 10 showed full [[brand-guidelines|brand guidelines]]; a small identity needs only a few lines:",
        {ex:"Mark: moon in a book, night blue; on dark backgrounds, cream. Smallest size 10 mm. Clear space: the height of the “L” in the name.\nColors: night blue #1F2A44 · cream #FBF5E9 · lamp amber #E8A33D (shapes and bands only) · brick #A8442A (small labels)\nText pairs: night blue on cream or amber; cream on night blue; brick on cream.\nType: EB Garamond 600 for the name and headings; Atkinson Hyperlegible 400 for text. Scale ratio 1.5.\nDon’t: amber text on cream; stretch or recolor the mark; add other typefaces.",
          label:"Late Page Books: mini guide"},
        {h:"Optional: a scalable mark on a computer"},
        "If you have a computer, rebuild your mark in **Inkscape** (free; needs a computer). Draw it with the shape tools and the path tools from Unit 9, set the fill to your dark color, and save it as SVG. An SVG mark stays sharp at any size, from a stamp to a door sign. If you like to draw by hand, sketch the mark in **ibisPaint X** first, on a phone or tablet, then trace it as vector shapes in Inkscape."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Many colors with no roles","Three or four colors, each with a job"],["Using the accent for small text","Check each text pair; use the accent for shapes and bands"],["Two typefaces that look almost the same","Clearly different faces, such as a serif and a sans"],["Mark crowded by text","Keep clear space around it"],["No written rules","A short guide, so the next item matches"]]}
      ]},
      {h:"Key words", body:[
        {terms:["brand-palette","color-roles","brand-typeface","brand-touchpoint","logo-lockup","clear-space","brand-guidelines"]}
      ]}
    ],
    try:[
      {id:"d1u15-l11-x1", after:1, type:"mcq", q:"Lamp amber on cream is 1.99 : 1. How can Late Page still use amber?", options:[
        {t:"As shapes and bands, with dark text on top", ok:true, why:"Shapes don’t need 4.5 : 1, and night blue on amber reaches 6.61 : 1."},
        {t:"For small text, if it is bold", why:"Bold doesn’t fix 1.99 : 1; that fails even the 3 : 1 for large text."},
        {t:"For all headings, because large text has no contrast rule", why:"Large text still needs 3 : 1."},
        {t:"It can’t be used anywhere in the identity, because it fails the contrast check", why:"It fails only as text on cream; it works as a shape or band."}]},
      {id:"d1u15-l11-x2", after:1, type:"match", q:"Match each Late Page color with its role.", pairs:[
        ["Night blue #1F2A44","Text and the mark","It is dark enough for every text size."],
        ["Paper cream #FBF5E9","Backgrounds","It is the light base color."],
        ["Lamp amber #E8A33D","Accent shapes and bands","It is too light for text on cream."],
        ["Brick #A8442A","Small labels","It measures 5.49 : 1 on cream, so small labels can use it."]]},
      {id:"d1u15-l11-x3", after:5, type:"mcq", q:"Why test the small-text typeface at 8 to 9 pt in print units?", options:[
        {t:"It is the size of contact details on a business card", ok:true, why:"Test at the size of the hardest real use."},
        {t:"Because 8 pt is the standard size for all body text", why:"Body text is usually larger; 8–9 pt is for small card details."},
        {t:"Because the lab can’t show larger print sizes", why:"Print runs from 6 to 54 pt in the lab."},
        {t:"To make the name look bigger and stronger when the two are side by side", why:"The test is about legibility, not contrast with the name."}]},
      {id:"d1u15-l11-x4", after:5, type:"mcq", q:"Hannah wants italic for one line on her card. In the Design Lab, which choice gives her real italic letters?", options:[
        {t:"Inter, with the Italic box checked", ok:true, why:"Inter has a real italic file in the lab."},
        {t:"Bebas Neue, with the Italic box checked", why:"Bebas Neue has no italic, and it is capitals only."},
        {t:"Pacifico, because script looks slanted", why:"A script face is not an italic."},
        {t:"Any typeface, turned a few degrees", why:"Turning a block tilts the whole line; it is not italic."}]},
      {id:"d1u15-l11-x5", after:7, type:"sort", q:"Sort each feature of a business card: does it follow the identity, or break it?", buckets:["Follows","Breaks"], items:[
        {t:"The mark and name in the agreed lockup", b:0, why:"The lockup is part of the system."},
        {t:"Clear space around the mark", b:0, why:"Clear space keeps the mark readable."},
        {t:"A third typeface for the email", b:1, why:"The guide allows two faces."},
        {t:"Amber text on cream for the address", b:1, why:"That pair fails contrast and the guide."},
        {t:"Night-blue text on cream", b:0, why:"It is an allowed pair, at 13.13 : 1."},
        {t:"The mark stretched wider to fill space", b:1, why:"Marks are never stretched."}]},
      {id:"d1u15-l11-x6", after:10, type:"mcq", q:"Why write a mini guide at the end of Project 2?", options:[
        {t:"So later items use the same mark, colors and type", ok:true, why:"A guide turns choices into rules that keep a set consistent."},
        {t:"Because a client won’t pay without a guide of at least 40 pages", why:"Small identities need only a few lines."},
        {t:"To replace the rubric", why:"The guide sets rules; the rubric judges results."},
        {t:"Because the lab requires a written guide before it will export any file", why:"Export doesn’t depend on a guide."}]},
      {id:"d1u15-l11-x7", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="90" rx="4" stroke-width="1.5"/><circle class="d-gold" cx="32" cy="46" r="10" stroke-width="0"/><text class="s" x="40" y="52" font-weight="bold">Late Page Books</text><text class="s" x="16" y="78">Priya Raman</text><text class="s" x="16" y="98">7 Wharf Lane</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="90" rx="4" stroke-width="1.5"/><circle class="d-gold" cx="204" cy="46" r="10" stroke-width="0"/><text class="s" x="224" y="52" font-weight="bold">Late Page Books</text><text class="s" x="194" y="78">Priya Raman</text><text class="s" x="194" y="98">7 Wharf Lane</text></svg>', alt:"Two business cards. A: the name text starts right on top of the round mark, overlapping it. B: there is a clear gap between the round mark and the name, and the other lines share one left edge.", q:"Which card respects the mark’s clear space?", options:[
        {t:"A", why:"The name touches the mark, so neither reads clearly."},
        {t:"B", ok:true, why:"There is empty space between the mark and the name."}]},
      {id:"d1u15-l11-x8", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="8" y="16" font-weight="bold">A</text><g stroke-width="1"><rect class="d-lup" x="8" y="26" width="30" height="30"/><rect class="d-gold" x="42" y="26" width="30" height="30"/><rect class="d-rose" x="76" y="26" width="30" height="30"/><rect class="d-sage" x="110" y="26" width="30" height="30"/><rect class="d-soft" x="8" y="62" width="30" height="30"/><rect class="d-lup" x="42" y="62" width="30" height="30"/><rect class="d-rose" x="76" y="62" width="30" height="30"/><rect class="d-gold" x="110" y="62" width="30" height="30"/></g><text class="s" x="74" y="112" text-anchor="middle">8 colors, no roles</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-inkf" x="182" y="26" width="34" height="66"/><rect class="d-panel" x="222" y="26" width="34" height="66" stroke-width="1"/><rect class="d-gold" x="262" y="26" width="34" height="66" stroke-width="1"/><text class="s" x="199" y="106" text-anchor="middle">text</text><text class="s" x="239" y="106" text-anchor="middle">base</text><text class="s" x="279" y="106" text-anchor="middle">accent</text></svg>', alt:"Two palettes. A: eight colored squares with no labels, captioned 8 colors, no roles. B: three tall swatches labeled text, base and accent.", q:"Which palette is easier to use consistently across many items?", options:[
        {t:"A", why:"Eight colors without roles lead to different choices on every item."},
        {t:"B", ok:true, why:"Each color has one job, so every item can follow the same rules."}]}
    ],
    apply:{intro:"Look at identities around you this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Find the roles", how:["Pick one local business: look at its sign, a bag, its website or a receipt.","Name the role of each color. Does it use the same colors and type everywhere?"]},
      {t:"Card in hand", how:["If you can, print your card at real size.","Hold it at reading distance. Which line would you make bigger or smaller?"]},
      {t:"Reflect", how:["Which choice was hardest: colors, type or the card layout?","Which rule in your mini guide will be hardest to keep?"]}
    ], proof:"A saved palette with roles and allowed pairs, a type choice with three sizes, saved Card 1 and Card final versions with an exported PNG, and a mini guide."}
  },
  {
    id:"d1u15-l5", title:"Project 3: plan and build a screen or social set", minutes:80,
    goals:[
      "Choose a route: three social posts or two phone screens",
      "Plan what each piece says, and what stays the same across the set",
      "Sketch the set at the right proportions",
      "Build the first piece in the Design Lab as the template for the rest"
    ],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Grids and repetition: the structure that keeps a set together."}],
    hook:{q:"A café posts three announcements in one week. Each one uses different colors, fonts and layouts. What do followers lose?", options:["Nothing: variety keeps people interested","The feeling that the posts come from one place, so they may scroll past without noticing whose they are","The ability to read the text"], answer:1, reveal:"**Recognition.** When posts share colors, type and layout, people know who is talking before they read a word. Variety still matters, but it belongs in the content: the picture, the words, the format. This project is about that balance: what stays the same in a set, and what changes."},
    learn:[
      {h:"Project 3 at a glance", body:[
        {lead:"Your third project is a set: several pieces that work together. This is how most design for screens is made."},
        "Choose one route:",
        {list:[
          "**Route A, a social set:** three posts in three formats, a square, a portrait 4:5 post and a story, for Late Page Books’ new book club. It uses your identity from Project 2 (Unit 13, {{social-formats-safe-zones|social formats and safe zones}}).",
          "**Route B, two phone screens:** an event screen and a confirmation screen for Maple Library’s events app, about the Board Game Night from Project 1 (Unit 12, {{app-screen-practice|redesign one app screen}})."
        ]},
        "You can also use your own content, if it is a set of three posts or two connected screens. In this lesson you plan the set and build the first piece. In the next one you build the rest, review and revise."
      ]},
      {h:"Brief A: Night Readers posts", body:[
        {ex:"Client: Priya Raman, Late Page Books (invented).\nNews: a new free book club, Night Readers, for people who like to read in the evening.\nThree posts:\n1. Square (1080 × 1080): the announcement. “Night Readers: a free book club at Late Page.” First meeting Thursday, October 1, 7:30 p.m.\n2. Portrait 4:5 (1080 × 1350): how it works. Once a month · Tea included · You don’t need to finish the book · Sign up at the counter or latepage.example/night\n3. Story (1080 × 1920): a reminder on the day. “Tonight, 7:30 p.m. Night Readers starts.” 7 Wharf Lane.\nUse: the Late Page mark, palette and type (your mini guide).",
          label:"Project 3, route A brief"},
        "If you didn’t do the Late Page identity, use the mini guide from the last lesson’s model: night blue, cream, lamp amber, EB Garamond and Atkinson Hyperlegible."
      ]},
      {h:"Brief B: library app screens", body:[
        {ex:"Client: Kofi Mensah, Maple Library (invented).\nThe app shows library events. People should be able to sign up for Board Game Night in a few taps, on a phone, often while doing something else.\nScreen 1, the event: Board Game Night · Friday, March 13 · 6 to 9 p.m. · 2nd floor, Room B · Step-free: elevator by the side entrance · “More than 200 games. No experience needed.” · 14 places left · a Sign up button · Add to calendar\nScreen 2, after Sign up: “You’re signed up” · the date, time and place again · Add to calendar · Back to events\nFormat: phone screen, 390 × 844 px.",
          label:"Project 3, route B brief"},
        {fig:'<svg viewBox="0 0 340 250"><defs><marker id="u15ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="20" y="8" width="110" height="234" rx="14" stroke-width="2"/><rect class="d-lup" x="30" y="24" width="90" height="16" stroke-width="0"/><path class="d-ink" d="M32 56H110M32 66H90" stroke-width="5"/><path class="d-ink" d="M32 86H106M32 96H100M32 106H88M32 116H102" stroke-width="2"/><text class="s" x="32" y="140">14 places left</text><rect class="d-gold" x="30" y="190" width="90" height="26" rx="13" stroke-width="1.5"/><text class="s" x="75" y="207" text-anchor="middle" font-weight="bold">Sign up</text><text class="s" x="75" y="232" text-anchor="middle">Add to calendar</text><rect class="d-panel" x="210" y="8" width="110" height="234" rx="14" stroke-width="2"/><circle class="d-sage" cx="265" cy="62" r="20" stroke-width="1.5"/><path class="d-ink" d="M255 62l7 7 13-14" stroke-width="3" fill="none"/><text x="265" y="106" text-anchor="middle" font-weight="bold">You’re</text><text x="265" y="122" text-anchor="middle" font-weight="bold">signed up</text><path class="d-ink" d="M226 140H304M226 150H290" stroke-width="2"/><rect class="d-gold" x="214" y="190" width="102" height="26" rx="13" stroke-width="1.5"/><text class="s" x="265" y="207" text-anchor="middle">Add to calendar</text><text class="s" x="265" y="232" text-anchor="middle">Back to events</text><path class="d-ink" d="M126 203 C160 190 180 190 206 200" stroke-width="2" fill="none" marker-end="url(#u15ar2)"/><text class="s" x="168" y="182" text-anchor="middle">tap</text></svg>', alt:"Two phone screens side by side, with an arrow labeled tap from the first to the second. Screen 1: a top bar, a large title, four lines of details, 14 places left, and a big Sign up button near the bottom with Add to calendar under it. Screen 2: a check mark in a circle, You’re signed up in bold, two lines of details, an Add to calendar button and Back to events under it.", cap:"Route B: two screens that work together. Each has one primary button in thumb reach."}
      ]},
      {h:"What stays the same, what changes", body:[
        "A set feels like one family when some things never change. Make a short list of **set rules** before you build. They work like a small [[design-system|design system]] (Unit 12, {{design-systems-components|design systems and components}}):",
        {table:[["Stays the same","Changes"],["Margins and grid","The words"],["Where the mark or title bar goes","The picture or shape"],["Typefaces and the type scale","The format (square, 4:5, story; or screen 1 and 2)"],["Colors and their roles","Which color leads in each piece"],["Button style and position (screens)","The button’s words"]]},
        {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="8" y="60" width="100" height="100" stroke-width="2"/><rect class="d-panel" x="120" y="45" width="100" height="125" stroke-width="2"/><rect class="d-panel" x="232" y="8" width="100" height="178" stroke-width="2"/><g class="d-gold" stroke-width="0"><circle cx="24" cy="76" r="7"/><circle cx="136" cy="61" r="7"/><circle cx="248" cy="40" r="7"/></g><g class="d-ink" stroke-width="5"><path d="M18 110H90M18 122H74"/><path d="M130 100H202M130 112H186"/><path d="M242 96H314M242 108H298"/></g><g class="d-ink" stroke-width="2"><path d="M18 144H80"/><path d="M130 140H200M130 150H190M130 160H180"/><path d="M242 140H300"/></g><g class="d-rose" stroke-width="1" stroke-dasharray="3 3" fill="none"><rect x="14" y="66" width="88" height="88"/><rect x="126" y="51" width="88" height="113"/><rect x="238" y="30" width="88" height="134"/></g><text class="s" x="58" y="182" text-anchor="middle">Square</text><text class="s" x="170" y="190" text-anchor="middle">Portrait 4:5</text><text class="s" x="282" y="204" text-anchor="middle">Story</text><text class="s" x="170" y="226" text-anchor="middle">Same margins, mark place and type;</text><text class="s" x="170" y="242" text-anchor="middle">different formats and words</text></svg>', alt:"Three post frames: a square, a taller 4:5 portrait and a tall story. In each, a small mark is at the top left, a bold title starts at the same place relative to the left margin, and text follows; a dashed line shows the same margin inside each frame. The story’s dashed area stops short of the top and bottom, where apps put their buttons.", cap:"One template, three formats. In the story, keep words out of the top and bottom bands."},
        {tip:"Write your set rules in one line each, in your notes. You will check the finished set against them in the next lesson."}
      ]},
      {h:"Your turn 1: plan the set", body:[
        {h:"Your turn 1"},
        "For your route, write in your notes:",
        {ol:[
          "**Content map:** for each piece, its job and its words, most important first.",
          "**Set rules:** five things that stay the same.",
          "**Variation:** what changes from piece to piece.",
          "**Hard parts:** for posts, the story’s safe zones; for screens, button size, thumb reach and the state after a tap."
        ]},
        "A model for each route is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Route A. Map: 1 Square, announce: “Night Readers” · “a free book club at Late Page” · Thu, Oct 1, 7:30 p.m. 2 Portrait, explain: “How it works” · four short lines · sign-up link. 3 Story, remind: “Tonight” · 7:30 p.m. · 7 Wharf Lane.\nRules: 72 px margin · mark top left, 96 px wide · EB Garamond titles, Atkinson text · night-blue background, cream text · amber only for one shape per post.\nVariation: format; one big word (“Night”, “How”, “Tonight”); the amber shape (moon, lamp, window).\nHard part: in the story, nothing important in the top and bottom bands.",
          label:"Model for route A"},
        {ex:"Route B. Map: 1 Event: title · date and time · place and step-free note · short description · places left · Sign up (primary) · Add to calendar (secondary). 2 Done: check mark · “You’re signed up” · date, time, place · Add to calendar (primary) · Back to events (text button).\nRules: 20 px side margins · same top bar · Inter, scale 1.25 · one primary button style, 52 px tall, full width, near the bottom · night-blue text on white.\nHard part: the primary action must change on screen 2, and the check mark needs words, not color alone.",
          label:"Model for route B"}
      ]},
      {h:"Sketch the set at the right shape", body:[
        "Thumbnails for a set must have the real proportions, or the layout won’t fit when you build it. Draw the frames first:",
        {list:[
          "**Square:** a square, such as 4 × 4 cm.",
          "**Portrait 4:5:** 4 cm wide, 5 cm tall.",
          "**Story 9:16:** 3 cm wide, about 5.3 cm tall. Shade a band at the top and the bottom for the app’s buttons and names ([[social-safe-zone|safe zones]]).",
          "**Phone screen:** 2 cm wide, about 4.3 cm tall (390 × 844). Mark the bottom third, where thumbs reach most easily ([[thumb-zone|thumb zone]])."
        ]},
        "Put the same things in the same places in every frame. Then look at the frames side by side: do they look like one family?"
      ]},
      {h:"Your turn 2: sketch the set", body:[
        {h:"Your turn 2"},
        {ol:[
          "Draw the frames for your route at the right proportions: three for route A, two for route B.",
          "Sketch each piece with boxes and lines: the mark or top bar, the main words, the details, the shape or button.",
          "Check your set rules: draw a light line for the margin in each frame, and check that the mark and title start on it.",
          "Photograph the page for your project notes."
        ]},
        "What to check is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        "Hold your sketches at arm’s length and check:",
        {list:[
          "**Family:** with the words covered, can you tell the pieces belong together?",
          "**Proportions:** is each frame the right shape? A story drawn as a square won’t fit later.",
          "**Safe zones and thumbs:** for route A, are words clear of the story’s top and bottom bands? For route B, is each primary button in the bottom third?",
          "**One job each:** can you say each piece’s job in five words?"
        ]},
        "If the family test fails, the usual cause is moving the mark or title to a new place in each piece. Fix it in the sketch now. It is much faster than in the lab."
      ]},
      {h:"Your turn 3: build the first piece", body:[
        "The first piece becomes the template for the rest, so build it carefully. Do **one** of the two tasks below: the square post if you chose route A, or the event screen if you chose route B.",
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l5-s3", start:"social-square", textLabel:"Your brief", t:"Project 3, route A: the square post",
          prompt:"Build the square announcement post for Night Readers with your identity and set rules, check safe zones and contrast, and save it as Square 1.",
          text:"**Route A: the square post.**\n\nThe lab opens a square post for a repair café. Turn it into the Night Readers announcement.\n\n1. Make sure **Grid** is on. Set the margin your set rules say.\n2. Replace the words: “Night Readers” · “a free book club at Late Page” · “Thursday, October 1 · 7:30 p.m.”\n3. Use your mini guide: background, text colors, typefaces. Choose colors from **My palette (from the Color Studio)**.\n4. Replace the picture with one amber shape, such as a moon made from two **Circle** shapes, or set the picture’s **Pattern colors** to **My palette**.\n5. Add your mark at the top left, at the size in your set rules. Under **Start from a saved version…**, choose your ★ mark and tap **Add to this page** (not **Replace this page**). Drag the group into place, set **Group size**, and recolor its shapes for a dark background, as your mini guide says. Or rebuild it from shapes.\n6. Tap **Safe zones**. Keep all words inside. Check ✓ for contrast on every text block.\n7. Save as **Square 1** and tap **☆ Mark best**.",
          rubric:["It uses my identity: mark, palette and type","The title is the focal point","All words are inside the safe zones","Every text block shows ✓ for contrast","It follows my set rules (margin, mark place, type)","I saved it as Square 1 and marked it ★ best"]},
        {lab:"design", tool:"poster", task:"d1u15-l5-s4", start:"app-screen", textLabel:"Your brief", t:"Project 3, route B: the event screen",
          prompt:"Turn the booking screen into the Board Game Night event screen, with one clear primary button in thumb reach, and save it as Event 1.",
          text:"**Route B: the event screen.**\n\nThe lab opens a booking screen for a noodle bar. Turn it into the Board Game Night event screen.\n\n1. Make sure **Grid** is on. Keep 20 px side margins.\n2. Change the top bar text to “Events”. Replace the photo with a simple picture or a colored area.\n3. Replace the words: “Board Game Night”, then the date and time, the place with the step-free note, the short description and “14 places left”.\n4. Make **Sign up** the primary button: full width, at least 48 px tall, a strong color, in the bottom third. Put **Add to calendar** under it as a quieter button.\n5. Check ✓ for contrast on every text block, including the button text.\n6. Tap **Squint test**: is Sign up the strongest thing after the title?\n7. Save as **Event 1** and tap **☆ Mark best**.",
          rubric:["The title, date and place are easy to find","Sign up is the one primary button, in the bottom third","Sign up is at least 48 px tall and the full width","Every text block shows ✓ for contrast","It follows my set rules (margins, type, button style)","I saved it as Event 1 and marked it ★ best"]},
        "A model for each route is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Square 1: night-blue background; the mark in cream at the top left, 96 px wide. “Night / Readers” on two lines in EB Garamond 600, 150 px, cream. An amber crescent at the top right. “a free book club at Late Page” in Atkinson, 44 px. The date line at the bottom, in an amber band with night-blue text (6.61 : 1). All inside the safe zones.",
          label:"Model for route A"},
        {ex:"Event 1: white background; top bar night blue with “Events” in white. A simple illustration of three game pieces. “Board Game Night”, Inter 700, 28 px. “Friday, March 13 · 6 to 9 p.m.” and “2nd floor, Room B · Step-free: elevator by the side entrance” at 16 px. Description at 16 px, line height 1.5. “14 places left” in bold. Sign up: full-width pill, 52 px tall, night blue with white text, 24 px above the bottom. Add to calendar as text, 16 px, under it.",
          label:"Model for route B"},
        "Both models do the same thing: they settle every set rule in the first piece, so the next pieces are mostly copying and changing words. In the next lesson you build the rest of the set from this one."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["A new layout for every piece","Set rules first; vary content, not structure"],["Sketching a story as a square","Draw every frame at its real proportions"],["Words in the story’s top and bottom bands","Turn on Safe zones and keep words inside"],["Two equal buttons on one screen","One primary button; the rest quieter"],["A small button high on the screen","At least 48 px tall, in the bottom third"]]}
      ]},
      {h:"Key words", body:[
        {terms:["social-safe-zone","format-adaptation","thumbnail-series","design-system","primary-button","thumb-zone"]}
      ]}
    ],
    try:[
      {id:"d1u15-l5-x1", after:4, type:"sort", q:"In a set of three posts, which things should stay the same, and which can change?", buckets:["Stay the same","Can change"], items:[
        {t:"The margin", b:0, why:"A shared margin is part of the template."},
        {t:"The typefaces", b:0, why:"Type is part of the identity."},
        {t:"The words", b:1, why:"Each post has its own message."},
        {t:"Where the mark goes", b:0, why:"The same place helps recognition."},
        {t:"The format", b:1, why:"A set can include square, 4:5 and story."},
        {t:"The picture or shape", b:1, why:"Variety belongs in the content."}]},
      {id:"d1u15-l5-x2", after:4, type:"mcq", q:"Why write set rules before building the first piece?", options:[
        {t:"So every piece shares one structure and looks related", ok:true, why:"Rules decided early keep the pieces consistent."},
        {t:"Because social media apps reject posts without rules", why:"Apps don’t check design rules."},
        {t:"So the first piece can be skipped", why:"The first piece is where the rules are tested."},
        {t:"Because rules make each post look completely different from the one before it", why:"The rules do the opposite: they make posts look related."}]},
      {id:"d1u15-l5-x3", after:7, type:"mcq", q:"Ravi sketches his story post as a square, then builds it in the story format. What will most likely happen?", options:[
        {t:"The layout won’t fit, and words may end up in the safe-zone bands", ok:true, why:"A 9:16 frame is much taller; the sketch’s proportions don’t match."},
        {t:"Nothing; the lab stretches it to fit", why:"The lab doesn’t stretch layouts to a new shape."},
        {t:"The story will look better, because squares are easier to sketch", why:"Easy to sketch isn’t the test; the real shape is."},
        {t:"The text will become larger automatically", why:"Changing format doesn’t resize text."}]},
      {id:"d1u15-l5-x4", after:2, type:"match", q:"Match each feature of the route B screens with the idea from Unit 12 behind it.", pairs:[
        ["Sign up is the only strong button","Primary button","It shows one main action per screen."],
        ["The button is in the bottom third","Thumb zone","It is the easiest area to reach with one hand."],
        ["The check mark has the words “You’re signed up”","Not color alone","The meaning is in words, not only in a green mark."],
        ["The second screen repeats the date and place","System status","Show people what happened."]]},
      {id:"d1u15-l5-x5", after:9, type:"mcq", q:"On the route B event screen, how tall should the Sign up button be, at least?", options:[
        {t:"About 48 px, and the full width", ok:true, why:"It is well above the 24 × 24 CSS px minimum, and easy to hit while busy."},
        {t:"24 px, the smallest size WCAG allows", why:"24 × 24 is a minimum for any target; the main action deserves more."},
        {t:"12 px, so it doesn’t distract from the title", why:"That is far too small to tap reliably."},
        {t:"It doesn’t matter if the text is bold", why:"Size and position matter for tapping."}]},
      {id:"d1u15-l5-x6", after:9, type:"mcq", q:"In route A, the amber band behind the date has night-blue text. The lab shows 6.61 : 1. Is that enough?", options:[
        {t:"Yes: it is above 4.5 : 1", ok:true, why:"6.61 passes AA for any text size."},
        {t:"No: text on a colored band needs 7 : 1", why:"7 : 1 is level AAA; AA needs 4.5 : 1."},
        {t:"Only if the text is bold", why:"It passes at any weight."},
        {t:"Only on screens, because printed posters follow a different contrast rule", why:"The ratio is the same; this set is for screens anyway."}]},
      {id:"d1u15-l5-x7", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><g stroke-width="1.5"><rect class="d-panel" x="8" y="26" width="46" height="46"/><rect class="d-panel" x="60" y="22" width="44" height="54"/><rect class="d-panel" x="110" y="8" width="44" height="78"/></g><g class="d-gold" stroke-width="0"><circle cx="16" cy="34" r="4"/><circle cx="68" cy="30" r="4"/><circle cx="118" cy="16" r="4"/></g><g class="d-ink" stroke-width="4"><path d="M14 50H44"/><path d="M66 50H96"/><path d="M116 50H146"/></g><text x="182" y="16" font-weight="bold">B</text><g stroke-width="1.5"><rect class="d-panel" x="182" y="26" width="46" height="46"/><rect class="d-panel" x="234" y="22" width="44" height="54"/><rect class="d-panel" x="284" y="8" width="44" height="78"/></g><circle class="d-gold" cx="220" cy="64" r="4" stroke-width="0"/><circle class="d-rose" cx="256" cy="30" r="4" stroke-width="0"/><circle class="d-sage" cx="320" cy="76" r="4" stroke-width="0"/><path class="d-ink" d="M190 40H214" stroke-width="4"/><path class="d-ink" d="M250 62H272" stroke-width="4"/><path class="d-ink" d="M290 30H310" stroke-width="4"/></svg>', alt:"Two sets of three frames: square, 4:5 and story. A: in every frame, a small yellow mark at the top left and a title line at the same height from the left margin. B: the mark is a different color and in a different corner in each frame, and the title moves around.", q:"Which set will look like one family?", options:[
        {t:"A", ok:true, why:"The mark and title keep their places and colors across formats."},
        {t:"B", why:"The mark changes color and corner, and the title moves, so nothing repeats."}]},
      {id:"d1u15-l5-x8", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 200"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="30" y="10" width="90" height="186" rx="10" stroke-width="1.5"/><rect class="d-soft" x="30" y="10" width="90" height="26" stroke-width="0"/><rect class="d-soft" x="30" y="160" width="90" height="36" stroke-width="0"/><text x="75" y="28" text-anchor="middle" font-weight="bold">Tonight</text><text class="s" x="75" y="182" text-anchor="middle">7 Wharf Lane</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="210" y="10" width="90" height="186" rx="10" stroke-width="1.5"/><rect class="d-soft" x="210" y="10" width="90" height="26" stroke-width="0"/><rect class="d-soft" x="210" y="160" width="90" height="36" stroke-width="0"/><text x="255" y="80" text-anchor="middle" font-weight="bold">Tonight</text><text class="s" x="255" y="140" text-anchor="middle">7 Wharf Lane</text></svg>', alt:"Two story frames with shaded bands at the top and bottom. A: Tonight is in the top band and 7 Wharf Lane in the bottom band. B: both lines are in the clear middle area.", q:"Which story keeps its words safe from the app’s buttons and names?", options:[
        {t:"A", why:"The words are in the top and bottom bands, where the app covers them."},
        {t:"B", ok:true, why:"Both lines are in the middle, outside the shaded bands."}]}
    ],
    apply:{intro:"Look at sets around you this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Find the set rules", how:["Open the profile of a local business or group on a social app, or two screens of an app you use.","Write three things that stay the same. Is there anything that breaks the family?"]},
      {t:"Thumb test", how:["On your phone, hold it in one hand and use your thumb.","Which buttons in your favorite app are easy to reach, and which need your other hand?"]},
      {t:"Reflect", how:["Which set rule was hardest to choose?","Which piece in your set will be hardest to build?"]}
    ], proof:"A content map, five set rules, a photo of sketches at the right proportions, and a first piece saved as Square 1 or Event 1, marked ★ best."}
  },
  {
    id:"d1u15-l12", title:"Project 3: finish, review and revise the set", minutes:75,
    goals:[
      "Build the rest of the set from the first piece, adapting it instead of shrinking it",
      "Review each piece with the rubric, and the whole set against its rules",
      "Test the set with one person: a shrink test or a think-aloud test",
      "Revise, export with clear file names, and write alt text"
    ],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Read the part on grids again with your set in front of you."}],
    hook:{q:"You have a finished square post and need the same post as a tall story. What is the best first step?", options:["Shrink everything to fit inside the story frame","Start from the square, change the format, then move and resize blocks so each one fits the new shape","Start again from a blank page"], answer:1, reveal:"**Adapt, don’t shrink.** Shrinking a square into a tall frame leaves empty bands and tiny text. Starting again loses the set rules. Unit 13 called this [[format-adaptation|format adaptation]]: keep the system, and rearrange for the new shape. This lesson builds the rest of your set that way, then reviews it as a set."},
    learn:[
      {h:"From one piece to a set", body:[
        {lead:"Your first piece already holds every set rule. The rest of the set starts from it."},
        "For **route A**, open your square post, change the **Format**, and rearrange. A taller frame usually means a bigger picture area or more space between groups, not smaller text. For the story, turn on **Safe zones** and keep words out of the top and bottom bands.",
        "For **route B**, open your event screen and change it into the confirmation screen. Keep the top bar, margins, type and button style. Change the content and the primary action: on screen 2, **Add to calendar** becomes the primary button, and **Back to events** becomes a quiet text button.",
        {tip:"Change only what the new piece needs. Every block you don’t touch is a rule kept for free."}
      ]},
      {h:"Your turn 1: build the rest of the set", body:[
        {h:"Your turn 1"},
        {lab:"design", tool:"poster", task:"d1u15-l12-s1", start:"social-square", textLabel:"Your brief", t:"Project 3, route A: the portrait post and the story",
          prompt:"Start from Square 1, adapt it into the portrait 4:5 post and the story for Night Readers, keeping your set rules, and save each one.",
          text:"**Route A: two more posts.**\n\n1. When the task opens, choose **Square 1** under **Start from a saved version…** and tap **Replace this page**. Tap **☆ Save** and name it **Square 1** here too.\n2. Under **Page and grid**, set **Format** to **Portrait post 4:5 (1080 × 1350)**. Check every shape first: Circles and other round shapes keep their shape, but **Box**, **Pill** and **Line** blocks stretch with the page. If your mark uses Boxes, set each one’s **Height** back to what it was in Square 1. Then rearrange: keep the mark’s place, the margin and the type. Change the words to the “How it works” post. Use the extra height for space between groups.\n3. Check ✓ contrast and **Safe zones**. Save as **Portrait 1**.\n4. Set **Format** to **Story (1080 × 1920 px)**. Check the shapes again, as in step 2. Tap **Safe zones**. Change the words to the reminder: “Tonight · 7:30 p.m. · Night Readers starts · 7 Wharf Lane”. Keep every word inside the safe zones.\n5. Check ✓ contrast. Save as **Story 1**.\n6. Compare **Portrait 1** and **Story 1** with **Compare with…**. Does the mark stay in the same place relative to the margin?",
          rubric:["I saved Portrait 1 and Story 1, both started from Square 1","Each post keeps my set rules: margin, mark place, type, colors","I rearranged for each format instead of shrinking, and round shapes and my mark kept their shape","In the story, all words are inside the safe zones","Every text block shows ✓ for contrast","Each post has one clear focal point"]},
        {lab:"design", tool:"poster", task:"d1u15-l12-s2", start:"app-screen", textLabel:"Your brief", t:"Project 3, route B: the confirmation screen",
          prompt:"Start from Event 1, change it into the “You’re signed up” screen, keeping your set rules, and save it.",
          text:"**Route B: the confirmation screen.**\n\n1. When the task opens, choose **Event 1** under **Start from a saved version…** and tap **Replace this page**. Tap **☆ Save** and name it **Event 1** here too.\n2. Keep the top bar, margins, type and button style.\n3. Replace the picture with a check mark: a **Circle** with the **Check mark** symbol on it. Under it, the words “You’re signed up” in your title style, so the meaning is in words, not only in the green or the mark.\n4. Repeat the key facts: Friday, March 13 · 6 to 9 p.m. · 2nd floor, Room B.\n5. Make **Add to calendar** the primary button, in the same place and style as Sign up. Under it, **Back to events** as a quiet text button.\n6. Check ✓ contrast and the **Squint test**. Save as **Done 1**.\n7. Compare **Done 1** with **Event 1** with **Compare with…**. Did anything move that shouldn’t?",
          rubric:["I saved Done 1, started from Event 1","The top bar, margins, type and button style match Event 1","“You’re signed up” is in words, not only shown by a color or mark","Add to calendar is the only primary button, where Sign up was","Every text block shows ✓ for contrast","The date, time and place are repeated"]},
        "Do the task for your route. Models are at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Portrait 1: same night-blue background, mark top left at 72 px from the edges. “How it works” in EB Garamond 120 px. Four lines in Atkinson 40 px, with 32 px between them. The sign-up link in an amber band. The lamp shape at the bottom right.\nStory 1: the mark at 72 px from the left, just below the top band. “Tonight” very large, 220 px, in the middle third. “7:30 p.m. · Night Readers starts” and “7 Wharf Lane” under it. The amber moon above the bottom band. Nothing in the bands.",
          label:"Model for route A"},
        {ex:"Done 1: same top bar and margins. A sage-green circle with a white check mark, 96 px. “You’re signed up” in Inter 700, 28 px, night blue. The date, time and place at 16 px. Add to calendar: full-width pill, 52 px, night blue, 24 px above the bottom, exactly where Sign up was. Back to events: 16 px text, centered under it.\nCompare with Event 1: only the content and the button words changed.",
          label:"Model for route B"}
      ]},
      {h:"Review a set", body:[
        "A set is reviewed twice: each piece with the rubric, then the whole set against its rules.",
        {fig:'<svg viewBox="0 0 340 236"><rect class="d-panel" x="4" y="4" width="332" height="228" rx="8" stroke-width="1.5"/><text x="16" y="28" font-weight="bold">Set check</text><text class="s" x="186" y="28" text-anchor="middle">Square</text><text class="s" x="246" y="28" text-anchor="middle">4:5</text><text class="s" x="306" y="28" text-anchor="middle">Story</text><path class="d-ink" d="M12 38H328" stroke-width="1"/><text x="16" y="62">Same margin</text><text x="16" y="92">Mark in the same place</text><text x="16" y="122">Same typefaces</text><text x="16" y="152">Colors in their roles</text><text x="16" y="182">One focal point each</text><text x="16" y="212">Words in safe zones</text><g class="d-sage" stroke-width="1.5"><circle cx="186" cy="58" r="8"/><circle cx="246" cy="58" r="8"/><circle cx="306" cy="58" r="8"/><circle cx="186" cy="88" r="8"/><circle cx="246" cy="88" r="8"/><circle cx="186" cy="118" r="8"/><circle cx="246" cy="118" r="8"/><circle cx="306" cy="118" r="8"/><circle cx="186" cy="148" r="8"/><circle cx="246" cy="148" r="8"/><circle cx="306" cy="148" r="8"/><circle cx="186" cy="178" r="8"/><circle cx="246" cy="178" r="8"/><circle cx="306" cy="178" r="8"/><circle cx="186" cy="208" r="8"/><circle cx="246" cy="208" r="8"/><circle cx="306" cy="208" r="8"/></g><g class="d-rose" stroke-width="1.5"><circle cx="306" cy="58" r="8"/><circle cx="306" cy="88" r="8"/></g></svg>', alt:"A set check table with six rules as rows and three posts as columns: square, 4:5 and story. Every circle is green except two in the story column, for same margin and mark in the same place, which are red.", cap:"A set check. Here the story moved its mark and margin: one fix brings the set back together."},
        "Then test the set with one person:",
        {list:[
          "**Route A, the [[shrink-test|shrink test]]:** show the three posts side by side at the size of a phone feed thumbnail. Ask: “Do these come from the same place? What is the event?”",
          "**Route B, a [[think-aloud-test|think-aloud test]]:** give the person a task, such as “Sign up for Board Game Night and add it to your calendar.” Show screen 1, then screen 2 when they say they would tap Sign up. Ask them to say what they think as they go. Don’t help."
        ]}
      ]},
      {h:"Your turn 2: review the set", body:[
        {h:"Your turn 2"},
        {ol:[
          "Score each piece on all eight rubric parts, with evidence. Short notes are fine.",
          "Fill in a set check: one row for each of your set rules, one column for each piece.",
          "Run the shrink test (route A) or the think-aloud test (route B) with one person. Write their words.",
          "Plan up to three changes for the whole set, most important first."
        ]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"Route A. Scores: all three posts at 3 for type and color. Story: layout 2 (the mark is 40 px lower and further right than in the others); hierarchy 2 (the moon is as strong as “Tonight”).\nSet check: the story breaks “same margin” and “mark in the same place”.\nShrink test: “All from the bookstore. A book club, tonight.”\nChanges: 1. Story mark back to 72 px from the left, just under the top band. 2. Make the moon smaller and lower, so “Tonight” leads.",
          label:"Model review, route A"},
        {ex:"Route B. Scores: Event 1 color and contrast 1 and accessibility 1 (Add to calendar text is gray #9A9A9A on white, 2.81 : 1, so it fails); Done 1 all 3. (The designer skipped the ✓ check on button text in lesson 7.)\nThink-aloud: “Sign up… OK, signed up. I’d add it to my calendar, yes, that big button.” The tester missed the step-free note on screen 1.\nChanges: 1. Add to calendar text to night blue, which fixes both 1s. 2. Step-free note: its own line with a small symbol, not inside the place line.",
          label:"Model review, route B"}
      ]},
      {h:"Revise, export and name your files", body:[
        "The set check and the test with a person often find different things. The set check finds broken rules; the person finds what they missed or misunderstood. You need both.",
        "Make your changes in the same lab task as Your turn 1, one at a time. Save each piece’s last version with **Final** in its name, such as **Story final**, and tap **☆ Mark best** on the strongest piece.",
        "Then export every piece with **⤓ Export PNG**. Rename each file so you can find it later and so the order is clear ({{file-naming|naming files}}):",
        {ex:"latepage-nightreaders-1-square.png\nlatepage-nightreaders-2-portrait.png\nlatepage-nightreaders-3-story.png\nmaplelibrary-app-1-event.png\nmaplelibrary-app-2-signed-up.png",
          label:"Clear file names", mono:true},
        "Use lowercase letters, hyphens, no spaces, and a number for the order. The same habit will help when you build your portfolio."
      ]},
      {h:"Your turn 3: alt text for the set", body:[
        {h:"Your turn 3"},
        "Posts and screens are read by screen readers too. Unit 8 taught how to write {{writing-alt-text|alt text}}, and Unit 12 taught that every button and meaningful image on a screen needs an [[accessible-name|accessible name]].",
        {list:[
          "**Route A:** write the alt text you would add when you post each of the three images. Include all the words that are in the image, in a sensible order, and a few words on the picture.",
          "**Route B:** for each screen, list the accessible name of each button, and alt text for the picture or check mark (or say why it doesn’t need any)."
        ]},
        "Models are at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Square: “Late Page Books. Night Readers: a free book club at Late Page. Thursday, October 1, 7:30 p.m. A crescent moon on a night-blue background.”\nPortrait: “Night Readers, how it works: once a month. Tea included. You don’t need to finish the book. Sign up at the counter or at latepage.example/night.”\nStory: “Tonight, 7:30 p.m. Night Readers starts. 7 Wharf Lane.”",
          label:"Model for route A"},
        {ex:"Event screen: picture of game pieces: decorative, so no alt text. Buttons: “Sign up for Board Game Night” · “Add Board Game Night to calendar”.\nDone screen: check mark: decorative, because the heading “You’re signed up” says the same. Buttons: “Add Board Game Night to calendar” · “Back to events”.",
          label:"Model for route B"},
        "Notice that the alt text repeats the words in the image. Words in a picture can’t be read by a screen reader, so the alt text has to carry them. In route B, the check mark needs no alt text because the heading says it in words already."
      ]},
      {h:"Optional: the set in another app", body:[
        {list:[
          "**Penpot** (free, in the browser; needs a computer). Make one board per screen at 390 × 844. Turn your button into a component, so both screens use the same one, and link Sign up to screen 2 in prototype mode. Then you can share a clickable prototype for a think-aloud test.",
          "**ibisPaint X** (free on phones and tablets). Draw an illustration for your posts, such as a hand-drawn lamp or game pieces, on a transparent layer, and export it as a PNG with transparency. Add it in the lab with **＋ Image** and **📷 Use your photo**."
        ]},
        "Menus change between versions. If yours looks different, search the app’s help for “components”, “prototype” or “transparent PNG”."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Shrinking the first piece into each new format","Change the format, then rearrange"],["Moving the mark in one piece","Check every piece against the set rules"],["Reviewing pieces only one by one","Also check the set and test it with a person"],["File names like “image(3).png”","Clear names in order, without spaces"],["Alt text that says “poster”","Include the words in the image and a short description"]]}
      ]},
      {h:"Key words", body:[
        {terms:["format-adaptation","shrink-test","think-aloud-test","accessible-name","functional-image"]}
      ]}
    ],
    try:[
      {id:"d1u15-l12-x1", after:0, type:"mcq", q:"On the route B confirmation screen, which button should be primary?", options:[
        {t:"Add to calendar", ok:true, why:"After signing up, adding it to the calendar is the most useful next step."},
        {t:"Sign up, again", why:"The person has already signed up."},
        {t:"Back to events, as a big colored button", why:"It is a way out, so it should be quiet."},
        {t:"All three, at the same size, so people can choose freely", why:"Equal buttons leave no clear next step."}]},
      {id:"d1u15-l12-x2", after:0, type:"mcq", q:"Why adapt the square post instead of starting the story from a blank page?", options:[
        {t:"The square already holds the set rules", ok:true, why:"Starting from it keeps margins, type, colors and the mark’s place."},
        {t:"The lab can’t make a story from a blank page", why:"It can; you would just lose the set rules."},
        {t:"Stories must always look exactly like square posts", why:"They share rules, but the layout changes for the shape."},
        {t:"Starting from a blank page makes the file size of the exported PNG much larger", why:"File size isn’t the reason."}]},
      {id:"d1u15-l12-x3", after:3, type:"match", q:"Match each check with what it finds.", pairs:[
        ["The rubric, piece by piece","Problems in one piece","Each piece is scored on eight parts."],
        ["The set check","Broken set rules","It compares the pieces with each other."],
        ["The shrink test","Whether the set is recognized in a feed","You see the posts small, side by side."],
        ["The think-aloud test","What a person misses or misunderstands on the screens","They say what they think as they go."]]},
      {id:"d1u15-l12-x4", after:3, type:"mcq", q:"During a think-aloud test, the tester stops on screen 1 and says “Hmm, where do I sign up?” What should you do?", options:[
        {t:"Stay quiet and write down what they say and do", ok:true, why:"If you help, you hide the problem the test just found."},
        {t:"Point to the Sign up button", why:"Then you learn nothing about whether the screen works alone."},
        {t:"Explain the design decisions behind the screen", why:"The test is about the screen, not your reasons."},
        {t:"End the test, because the tester is not good with apps", why:"The screen, not the person, is being tested."}]},
      {id:"d1u15-l12-x5", after:7, type:"spot", q:"Tap the file names that break the naming habit from this lesson.", ask:"Tap the bad file names", mono:true, parts:[
        {t:"latepage-nightreaders-1-square.png", flag:false, why:"It uses lowercase, hyphens and a number for order."},
        " ",
        {t:"Final FINAL story.png", flag:true, why:"It has spaces, capitals and “final” twice, so it is hard to sort and to find."},
        " ",
        {t:"maplelibrary-app-2-signed-up.png", flag:false, why:"It is clear and in order."},
        " ",
        {t:"image(3).png", flag:true, why:"It says nothing about what the file is."},
        " ",
        {t:"latepage-nightreaders-3-story.png", flag:false, why:"It is clear and in order."}]},
      {id:"d1u15-l12-x6", after:9, type:"mcq", q:"A post shows the words “Tonight, 7:30 p.m.” as part of the image. What should its alt text include?", options:[
        {t:"The same words, plus a few words on the picture", ok:true, why:"A screen reader can’t read words inside an image, so the alt text carries them."},
        {t:"Only “image”, because the post caption is enough", why:"“Image” tells a screen reader user nothing."},
        {t:"A full description of every color and shape", why:"Keep it short; the words and the main picture matter."},
        {t:"Nothing: alt text is only for photos of people", why:"Any image that carries meaning needs alt text."}]},
      {id:"d1u15-l12-x7", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 200"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="30" y="10" width="90" height="186" stroke-width="1.5"/><rect class="d-panel" x="40" y="70" width="70" height="70" stroke-width="1"/><text class="s" x="75" y="100" text-anchor="middle">Night</text><text class="s" x="75" y="114" text-anchor="middle">Readers</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="210" y="10" width="90" height="186" stroke-width="1.5"/><text x="222" y="74" font-weight="bold">Night</text><text x="222" y="92" font-weight="bold">Readers</text><circle class="d-gold" cx="276" cy="130" r="14" stroke-width="0"/><text class="s" x="222" y="160">Tonight 7:30</text></svg>', alt:"Two story frames. A: a small copy of the square post is in the middle, with empty bands above and below and tiny text. B: the title is large at the upper left, a moon is in the middle, and the time is below; the frame is filled.", q:"Which story was adapted, not shrunk?", options:[
        {t:"A", why:"The square was shrunk into the frame: empty bands and tiny text."},
        {t:"B", ok:true, why:"The blocks were rearranged for the tall shape, and the text stayed large."}]},
      {id:"d1u15-l12-x8", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="46" height="46" stroke-width="1.5"/><rect class="d-panel" x="60" y="24" width="40" height="50" stroke-width="1.5"/><rect class="d-panel" x="106" y="14" width="40" height="72" stroke-width="1.5"/><circle class="d-gold" cx="16" cy="32" r="4" stroke-width="0"/><circle class="d-gold" cx="68" cy="32" r="4" stroke-width="0"/><circle class="d-gold" cx="138" cy="78" r="4" stroke-width="0"/><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="46" height="46" stroke-width="1.5"/><rect class="d-panel" x="234" y="24" width="40" height="50" stroke-width="1.5"/><rect class="d-panel" x="280" y="14" width="40" height="72" stroke-width="1.5"/><circle class="d-gold" cx="190" cy="32" r="4" stroke-width="0"/><circle class="d-gold" cx="242" cy="32" r="4" stroke-width="0"/><circle class="d-gold" cx="288" cy="22" r="4" stroke-width="0"/></svg>', alt:"Two sets of three small post frames, each with a yellow mark. A: the mark is at the top left in the first two frames, but at the bottom right in the story. B: the mark is at the top left in all three.", q:"Which set passes the set check for “mark in the same place”?", options:[
        {t:"A", why:"The story moves the mark to the bottom right."},
        {t:"B", ok:true, why:"The mark is at the top left in every format."}]}
    ],
    apply:{intro:"Use set thinking on something real this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Adapt one design", how:["Take any design you have made: a poster or a post.","Adapt it to one new format. Rearrange; don’t shrink. What did you have to change?"]},
      {t:"Alt text in the wild", how:["Find three image posts from groups you follow.","Do they have alt text? Write better alt text for one of them in your notes."]},
      {t:"Reflect", how:["Which set rule was easiest to keep, and which did you break first?","What did the test with a person show that you didn’t see?"]}
    ], proof:"The full set saved in the lab (three posts or two screens), a set check and a review with a test, final PNGs with clear file names, and alt text for each piece."}
  },
  {
    id:"d1u15-l6", title:"Writing case studies", minutes:75,
    goals:[
      "Explain what a design case study is and who reads it",
      "Structure a case study: brief, role, process, result, learning",
      "Choose process images and write captions that explain decisions",
      "Write honest claims, and make a one-page case study board"
    ],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.7 “Summary”", note:"Optional. A short overview of the process that a case study tells."}],
    hook:{q:"Two portfolios show the same finished poster. One shows only the poster. The other adds the brief, three sketches, a before-and-after and two sentences on what a test showed. Which tells a reader more about the designer?", options:["The one with only the poster: the work speaks for itself","The one with the process: it shows how the designer thinks and decides","They tell the same, because the poster is the same"], answer:1, reveal:"**The one with the process.** A finished image shows taste and skill. The story around it shows how you work: how you read a brief, how many ideas you tried, what you tested, and what you changed because of it. Clients and teachers want to know that, because it predicts how you will handle their project. That story is a case study."},
    learn:[
      {h:"What a case study is", body:[
        {lead:"A case study is the short story of one project: the problem, what you did, and what came out of it."},
        "A [[design-case-study|design case study]] is written for people who don’t know you or the project: a client, a teacher, an employer, a design group. They read quickly. They want to know three things: what the job was, how you thought, and whether it worked.",
        "It isn’t a diary of every step, and it isn’t a sales page. A good case study for a small project is about 300 to 600 words, with four to eight images. You will write one for each of your three projects.",
        {key:"A case study shows your thinking. The images show the work; the words explain the decisions."}
      ]},
      {h:"The shape of a case study", body:[
        "Most case studies use the same six parts, in this order:",
        {fig:'<svg viewBox="0 0 340 292"><g stroke-width="1.5"><rect class="d-lup" x="8" y="8" width="324" height="38" rx="6"/><rect class="d-panel" x="8" y="54" width="324" height="38" rx="6"/><rect class="d-panel" x="8" y="100" width="324" height="38" rx="6"/><rect class="d-gold" x="8" y="146" width="324" height="54" rx="6"/><rect class="d-sage" x="8" y="208" width="324" height="38" rx="6"/><rect class="d-panel" x="8" y="254" width="324" height="34" rx="6"/></g><text x="20" y="32"><tspan font-weight="bold">1 Title and one line:</tspan> what and for whom</text><text x="20" y="78"><tspan font-weight="bold">2 The brief:</tspan> the problem, in short</text><text x="20" y="124"><tspan font-weight="bold">3 Role, tools, time</tspan></text><text x="20" y="170"><tspan font-weight="bold">4 Process:</tspan> 3 or 4 key moments,</text><text x="20" y="188">each with an image and a reason</text><text x="20" y="232"><tspan font-weight="bold">5 Result:</tspan> the final work, and the test</text><text x="20" y="276"><tspan font-weight="bold">6 What I learned</tspan> or would change</text></svg>', alt:"Six stacked boxes: 1 Title and one line: what and for whom. 2 The brief: the problem, in short. 3 Role, tools, time. 4 Process: 3 or 4 key moments, each with an image and a reason. 5 Result: the final work, and the test. 6 What I learned or would change.", cap:"The six parts of a case study. The process part is usually the longest."},
        "Part 1 lets a busy reader decide whether to read on. Part 4 is where you show how you think. Part 6 shows that you can judge your own work, which readers value a lot."
      ]},
      {h:"Show the process with pictures", body:[
        "The images of your process are called [[process-work|process work]]. You already have them, because every project in this unit saved them:",
        {list:[
          "a photo of your plan or brief notes",
          "a photo of your thumbnails, with the starred ones visible",
          "your two directions (**A rough** and **B rough**, or **Mark A**, **B** and **C**)",
          "a before-and-after: **Before review** next to **Final**, or a screenshot of the lab’s **Compare two versions**",
          "notes from a five-second test or a think-aloud test"
        ]},
        "Choose three or four. Give each one a caption that says **what changed and why**. Unit 14 called this the [[design-rationale|design rationale]]: the reasons behind a decision, linked to the brief.",
        {table:[["Weak caption","Strong caption"],["“Sketches.”","“Six thumbnails. I chose a type-led idea, because the brief needed the name and ‘no experience needed’ first.”"],["“Version 2.”","“After a five-second test, the tester missed the date, so I moved it into the yellow band.”"]]}
      ]},
      {h:"Honest claims", body:[
        "A case study is evidence about you. It only works if readers can trust it.",
        {list:[
          "**Label concept projects** as concepts: “Concept project for an invented bookstore.”",
          "**Claim only results you observed.** “In a five-second test, two of three people named the date” is honest. “Attendance went up 40%” is not, unless someone measured it. If you have no result yet, say what you tested.",
          "**Say what you did and what others did.** “The photos are by the client.” “I worked with a writer who wrote the text.”",
          "**Credit images and fonts** and their licenses (Unit 1, {{reuse-in-design|reuse and credit}}).",
          "**Say if you used AI tools,** and for what. Many clients and schools now ask."
        ]},
        {warn:"Never include a client’s private information in a case study: their customers’ names, prices they haven’t published, or plans they haven’t announced. Lesson 10 covers this in detail."}
      ]},
      {h:"A model case study, part 1", body:[
        "Here is a full model, for an invented project by an invented designer.",
        {ex:"Tidewater Swim Club: a schedule you can read from the pool deck\nVolunteer project for a community swim club (the club and people are invented).\n\nThe brief\nThe club’s schedule was a printed table on A4 paper, taped by the pool door. Parents kept asking the coach, Lucía Ortiz, which lane and time their child had. Lucía asked for “a schedule people can read from the deck, without walking up to it”.\n\nMy role, tools and time\nDesign, from brief to print. Design Lab, printed at a copy shop. About six hours over two weeks.\n\nProcess\nI watched the door for twenty minutes on a Saturday. Most parents looked from about three meters away, often holding a child or a bag. That set the main rule: the key information had to be readable at three meters.\n[Image: my audit notes and a photo of the old table, with names blurred.]\nI sketched eight thumbnails in two directions: one big table, and one card per age group. I chose the cards, because a parent needs only one group.",
          label:"Model case study (part 1 of 2)"}
      ]},
      {h:"A model case study, part 2", body:[
        {ex:"[Image: the eight thumbnails, two starred.]\nI built both in the Design Lab. In the first test, a parent named the time for her son’s group in about five seconds, but she couldn’t tell lane 2 from lane 3, which were light blue and light green. I added the lane number in large type on each card, so the lane never depends on color alone.\n[Image: Before review and Final, side by side.]\n\nResult\nAn A3 schedule with five color-coded cards, each with the age group, the time and the lane number at 48 pt. In a second test with three parents, all three found their child’s time and lane from three meters. Lucía says fewer parents asked her about times in the first two weeks. We didn’t count, so I can’t give a number.\n[Image: the final schedule on the wall, with no people in the photo.]\n\nWhat I learned\nWatching people for twenty minutes gave me the most important rule. Next time I would test the colors earlier: I chose them before I checked them in the color-vision simulator.",
          label:"Model case study (part 2 of 2)"},
        "Notice what makes it work. The title says what and for whom. The brief is three sentences. Each process step has a reason linked to the people. The result says exactly what was tested, and the comment from Lucía is reported as her view, with a clear “we didn’t count”. And the last part admits a mistake and what the designer will do about it."
      ]},
      {h:"Your turn 1: find the problems", body:[
        {h:"Your turn 1"},
        "Read this weak case study. In your notes, list at least five problems, and for each one say how to fix it.",
        {ex:"My Amazing Bakery Rebrand!!!\nI love design and I have always been creative. This project was so much fun. I made a new logo for a bakery. First I did lots of sketches, then I made it on my computer, then I chose the colors. The client loved it and sales went up 300%. Here is the final logo. I used a font I found online. I think it looks really professional and modern.\n[One image: the final logo.]",
          label:"A weak case study"},
        "Model answers are at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        "**Answers to Your turn 1** (yours may be worded differently):",
        {list:[
          "**The title says nothing useful.** Say what and for whom: “Hearth Bakery: a mark for a neighborhood bakery.”",
          "**No brief or problem.** Why did the bakery need a new identity? Who are its customers?",
          "**No role, tools or time,** and no word on whether the bakery is real or a concept.",
          "**The process has no reasons.** “Lots of sketches” and “chose the colors” say what, not why. Show three images and explain each decision.",
          "**An unsupported result.** “Sales went up 300%” needs a source, or it should go. And a design rarely causes sales changes alone.",
          "**No license or credit** for “a font I found online”. Name it and its license.",
          "**Judgments instead of evidence.** “Professional and modern” is the designer’s feeling. Use a test or a rubric part instead.",
          "**Too much about the designer.** Readers care about the project, so cut the first two sentences."
        ]}
      ]},
      {h:"Writing well", body:[
        {list:[
          "**Write in the first person:** “I sketched”, “I chose”, “we tested”. It is clear who did what.",
          "**Plain words and short paragraphs,** with the six parts as headings. Many readers skim, and many read in a second language.",
          "**Put the reason in the same sentence:** “I moved the date into the band, because the tester missed it.”",
          "**Be specific:** sizes, numbers you measured, what a tester said.",
          "**End with learning, not a compliment to yourself.**",
          "**Write alt text for every image** in your case study, as you did for your set."
        ]},
        {tip:"Read the case study aloud before you finish. Where you stumble, the sentence is too long."}
      ]},
      {h:"Your turn 2: write your first case study", body:[
        {h:"Your turn 2"},
        "Write the case study for Project 1, your poster, in your notes or a document.",
        {ol:[
          "Write one heading for each of the six parts.",
          "Under each heading, write two to five sentences. Use your project notes, your score sheet and your revision plan.",
          "Choose three or four images from your process, and write a caption for each with what changed and why.",
          "Check every claim: is it something you saw or measured? Is the concept label there, if needed?",
          "Read it aloud and cut anything that doesn’t help a stranger understand the project."
        ]},
        "A checklist is at the start of the next part. Write the case studies for Projects 2 and 3 the same way, when you are ready."
      ]},
      {h:"Check Your turn 2", body:[
        "Check your case study against this list. Each “no” is something to fix.",
        {ol:[
          "Does the title say what and for whom?",
          "Is it clear whether it is real, volunteer or a concept project?",
          "Does the brief part name the problem and the audience?",
          "Does each process image have a reason linked to the brief or a test?",
          "Is there a before-and-after?",
          "Does the result say what you tested, with no invented numbers?",
          "Are images, fonts and helpers credited?",
          "Does it end with something you learned or would change?",
          "Is it under about 600 words?"
        ]},
        {ex:"Process\nI built two directions. In a five-second test, my neighbor said “a game night… free?” but not the date. So I moved the date into the yellow band, under “No experience needed”.\n[Image: Before review and Final side by side. Caption: “The date moved into the band after a five-second test.”]",
          label:"Example: one strong process paragraph"}
      ]},
      {h:"Your turn 3: a case study board", body:[
        "Many portfolios show each case study as one or more wide pages with images and short captions. Make the first page for Project 1.",
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l6-s3", start:"poster-blank", textLabel:"Your brief", t:"A case study board for Project 1",
          prompt:"Make one wide page for your Project 1 case study: title and one line, three process images with captions, and the final poster.",
          text:"**A case study board.**\n\n1. Under **Page and grid**, set **Format** to **Slide or thumbnail 16:9 (1920 × 1080)**. Make sure **Grid** is on.\n2. At the top left, add the title and one line from your case study (for example “Board Game Night: a poster for new visitors · Concept project”).\n3. Add three **＋ Image** blocks of the same size in a row. In each, tap **📷 Use your photo** and choose: a photo of your thumbnails, your Before review PNG, and your Final PNG. (No Before review PNG? Open the lab link in Your turn 3 of lesson 4, choose **Before review** under **Start from a saved version…**, tap **Replace this page**, then **⤓ Export PNG**. A screenshot also works.) Use **Fit the whole photo** so nothing is cut off.\n4. Under each image, add a caption of one or two lines: what changed and why.\n5. Use your poster’s typefaces, or one clear sans. Keep captions at one size and one color.\n6. Check ✓ contrast, save, and tap **⤓ Export PNG**. This is a page for your portfolio.",
          rubric:["The title says what and for whom, with a concept label if needed","Three images of the same size, lined up on the grid","Each caption says what changed and why","Captions are one size and one color, and easy to read","Every text block shows ✓ for contrast","I saved the board and exported a PNG"]},
        "Your photos stay on your device. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Title (Inter 700, 64 px): Board Game Night: a poster for new visitors\nOne line (32 px): Concept project for an invented library · Design Lab · six hours\nThree images, each 560 px wide, 120 px from the top line, with 60 px gaps.\nCaptions (24 px):\n1. “Six thumbnails in two directions. I chose type-led, so the name leads.”\n2. “Before review: the tester missed the date.”\n3. “Final: the date moved into the yellow band; details up to 14 pt.”",
          label:"Model answer to Your turn 3"},
        "The board tells the story without the full text. Someone who reads only the board learns the key decision; someone who wants more can read the case study."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Showing only the final image","Show three or four process images too"],["Captions that only name the image","Say what changed and why"],["Results you can’t back up","Report only what you tested or saw"],["Writing about yourself in general","Write about the project and its people"],["Hiding the concept label","Say clearly that it is a concept"]]}
      ]},
      {h:"Key words", body:[
        {terms:["design-case-study","process-work","design-rationale","concept-project","presentation-board"]}
      ]}
    ],
    try:[
      {id:"d1u15-l6-x1", after:1, type:"order", q:"Put the parts of a case study in the usual order.", items:[
        {t:"Title and one line", why:"It tells a busy reader what and for whom."},
        {t:"The brief", why:"The problem comes before the work."},
        {t:"Role, tools and time", why:"It says who did what, with which tools."},
        {t:"Process", why:"It shows the key moments and decisions."},
        {t:"Result", why:"It shows the final work and what tests showed."},
        {t:"What I learned", why:"It ends with a judgment of your own work."}]},
      {id:"d1u15-l6-x2", after:2, type:"mcq", q:"Which caption explains a decision?", options:[
        {t:"“The tester missed the date, so I moved it into the band.”", ok:true, why:"It says what changed and why, with evidence."},
        {t:"“Version 2 of the poster, from the second day of the project.”", why:"It names the image, but gives no reason."},
        {t:"“I really like this one.”", why:"It gives a feeling, not a reason."},
        {t:"“Made in the Design Lab.”", why:"It names a tool, not a decision."}]},
      {id:"d1u15-l6-x3", after:3, type:"sort", q:"Sort each claim: honest to include, or a problem?", buckets:["Honest","Problem"], items:[
        {t:"“In a five-second test, two of three people named the date.”", b:0, why:"It is an observed result, with numbers you counted."},
        {t:"“Attendance went up 40%,” with no count", b:1, why:"It is an invented number."},
        {t:"“Concept project for an invented bookstore.”", b:0, why:"It is a clear concept label."},
        {t:"“The photos are by the client.”", b:0, why:"It credits who did what."},
        {t:"A real company’s logo shown as if they hired you", b:1, why:"It is misleading, and it may break trademark law."}]},
      {id:"d1u15-l6-x4", after:5, type:"mcq", q:"In the swim club model, Lucía says fewer parents asked about times. How does the case study report it?", options:[
        {t:"As her view, and says that nobody counted", ok:true, why:"It is a real comment, reported honestly without an invented number."},
        {t:"As a 50% drop in questions", why:"Nobody counted, so a number would be invented."},
        {t:"It leaves it out, because comments are never evidence", why:"A clearly labeled comment is useful; it is just weaker than a count."},
        {t:"As proof that the design is the best possible", why:"One comment can’t prove that."}]},
      {id:"d1u15-l6-x5", after:2, type:"match", q:"Match each process image with what it shows a reader.", pairs:[
        ["A photo of eight thumbnails","You explored many ideas","It shows range before choosing."],
        ["Before review and Final side by side","What your review changed","It shows the effect of revision."],
        ["Notes from a five-second test","What evidence you used","It shows decisions based on people."],
        ["A photo of your plan","How you read the brief","It shows the purpose, the audience and the order of the facts."]]},
      {id:"d1u15-l6-x6", after:8, type:"mcq", q:"Which last section is strongest?", options:[
        {t:"“Next time I’d test colors earlier; I checked them too late.”", ok:true, why:"It judges the work and names a specific change."},
        {t:"“I am very proud of this project and of everything I made.”", why:"It is a feeling, with nothing a reader can learn from."},
        {t:"“Everything went perfectly, from the first sketch to the final file.”", why:"Readers rarely believe it, and it shows no self-review."},
        {t:"“Design is my passion.”", why:"It is about the designer in general, not this project."}]},
      {id:"d1u15-l6-x7", after:12, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="120" stroke-width="1.5"/><text class="s" x="16" y="42" font-weight="bold">Game Night poster</text><rect class="d-gold" x="16" y="52" width="40" height="40" stroke-width="1"/><rect class="d-gold" x="62" y="52" width="40" height="40" stroke-width="1"/><rect class="d-gold" x="108" y="52" width="40" height="40" stroke-width="1"/><path class="d-ink" d="M16 104H54M16 112H50M62 104H100M62 112H94M108 104H146M108 112H140" stroke-width="2"/><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="120" stroke-width="1.5"/><rect class="d-gold" x="190" y="30" width="60" height="44" stroke-width="1"/><rect class="d-gold" x="262" y="56" width="30" height="62" stroke-width="1"/><rect class="d-gold" x="200" y="90" width="44" height="30" stroke-width="1"/><text class="s" x="300" y="40">ok</text></svg>', alt:"Two case study boards. A: a title, three images of the same size in a row, and two lines of caption under each. B: three images of different sizes placed at random, no title, and one tiny word, ok.", q:"Which case study board would help a reader more?", options:[
        {t:"A", ok:true, why:"A title, three images in a row and a caption under each tell the story."},
        {t:"B", why:"It has no title and no captions, and the images are placed at random."}]},
      {id:"d1u15-l6-x8", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="100" stroke-width="1.5"/><text class="s" x="16" y="46">Result: sales went</text><text class="s" x="16" y="62">up 300%!</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="100" stroke-width="1.5"/><text class="s" x="190" y="46">Result: 3 of 3 parents</text><text class="s" x="190" y="62">found their time from</text><text class="s" x="190" y="78">3 meters in a test.</text></svg>', alt:"Two result sections. A: Result: sales went up 300%! B: Result: 3 of 3 parents found their time from 3 meters in a test.", q:"Which result section can a reader trust?", options:[
        {t:"A", why:"It gives a big number with no source, and a design rarely changes sales on its own."},
        {t:"B", ok:true, why:"It reports exactly what was tested and seen."}]}
    ],
    apply:{intro:"Read and write case studies this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Read two case studies", how:["Find two design case studies online, on a portfolio site or a design studio’s website.","Which of the six parts do they have? Which claims could you check?"]},
      {t:"Write the other two", how:["Write the case studies for Projects 2 and 3, with the same six parts.","Ask one person to read one and tell you what the key decision was."]},
      {t:"Reflect", how:["Which part of a case study was hardest to write?","Which of your process images says the most?"]}
    ], proof:"A list of problems in a weak case study, a full case study for Project 1, and an exported case study board."}
  },
  {
    id:"d1u15-l7", title:"Building your portfolio with free tools", minutes:80,
    goals:[
      "Decide what goes in a portfolio, and in what order",
      "Choose a free format: a PDF, a free portfolio-site page or a simple website",
      "Keep clients’ confidential work and your own personal details private",
      "Make a cover page and assemble the portfolio"
    ],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.7 “Summary”", note:"Optional. Read it once more: your portfolio is a summary of your process."}],
    hook:{q:"A new designer puts this on her portfolio’s About page: her full name, home street, personal phone number, date of birth and a photo of her front door. What is the main problem?", options:["The page is too long","It shares personal details that strangers could misuse","The photo is not about design"], answer:1, reveal:"**Personal details that strangers could misuse.** A portfolio is public, and anyone can copy it. It needs a way to contact you, not your home address, birthday or personal number. Client work needs the same care: some of it is confidential. This lesson builds your portfolio with free tools, and keeps private things private."},
    learn:[
      {h:"What goes in, and in what order", body:[
        {lead:"Your portfolio is your three projects, told well, with a cover and a way to reach you."},
        {fig:'<svg viewBox="0 0 340 240"><g stroke-width="1.5"><rect class="d-lup" x="8" y="10" width="96" height="58" rx="4"/><rect class="d-gold" x="122" y="10" width="96" height="58" rx="4"/><rect class="d-panel" x="236" y="10" width="96" height="58" rx="4"/><rect class="d-sage" x="8" y="96" width="96" height="58" rx="4"/><rect class="d-panel" x="122" y="96" width="96" height="58" rx="4"/><rect class="d-rose" x="236" y="96" width="96" height="58" rx="4"/><rect class="d-panel" x="122" y="178" width="96" height="58" rx="4"/></g><text x="56" y="44" text-anchor="middle">Cover</text><text x="170" y="36" text-anchor="middle">Project 1</text><text class="s" x="170" y="54" text-anchor="middle">strongest</text><text x="284" y="36" text-anchor="middle">Case study</text><text class="s" x="284" y="54" text-anchor="middle">pages</text><text x="56" y="122" text-anchor="middle">Project 2</text><text class="s" x="56" y="140" text-anchor="middle">+ case study</text><text x="170" y="122" text-anchor="middle">Project 3</text><text class="s" x="170" y="140" text-anchor="middle">+ case study</text><text x="284" y="122" text-anchor="middle">Before and</text><text x="284" y="140" text-anchor="middle">after</text><text x="170" y="204" text-anchor="middle">About and</text><text x="170" y="222" text-anchor="middle">contact</text></svg>', alt:"Seven page boxes in reading order: Cover; Project 1, the strongest; its case study pages; Project 2 with its case study; Project 3 with its case study; a before-and-after page; and About and contact.", cap:"A small portfolio, in order. Put your strongest project first."},
        {list:[
          "**Cover:** your name, or the name you use for design work, one line on what you design, and small images of the three projects.",
          "**Projects:** strongest first. Many readers look at the first project only, so start with your best. Each project gets its final image, then its case study pages.",
          "**Before and after (optional):** your Unit 1 flyer next to the same task today. Lesson 11 makes this page.",
          "**About and contact:** two or three sentences, and a safe way to reach you."
        ]},
        "Keep the same layout for every project: final image first, the same caption style, the same page size. This repeated structure is the same idea as your set rules in Project 3."
      ]},
      {h:"Three free ways to share it", body:[
        {table:[["Format","Good for","Needs"],["A [[portfolio-pdf|portfolio PDF]]","Sending by email, printing, applying for a course","A slides or layout app that exports PDF"],["A page on a portfolio site","Being found, and getting comments from other designers","A free account; read what the free plan includes"],["A simple [[portfolio-site|website]]","A web address you control","A free website builder, or HTML and CSS"]]},
        {tip:"Start with a PDF. It works everywhere, and the same pages can go on a site later."}
      ]},
      {h:"How to make each one", body:[
        {list:[
          "**PDF.** Put each exported page in a slides app as one slide per image: Google Slides (free, in the browser and on phones) or LibreOffice Impress (free; needs a computer). Then use the app’s download or export option and choose PDF. Penpot can also export boards as PDF.",
          "**A portfolio site.** Behance, run by Adobe, says participation is free with no limit on the number of projects. A paid Pro plan adds extra features, but you don’t need it to show your work. Other portfolio sites exist; many have a free plan with limits on projects or features. Read the plan before you build.",
          "**A website.** A free website builder, such as Google Sites, needs no code. If you took the Making with Code track, you can publish a simple HTML page with {{github-pages|GitHub Pages}} for free."
        ]}
      ]},
      {h:"Privacy: other people’s work", body:[
        "Not all work can be shown. Real clients may have private plans, customers and prices.",
        {list:[
          "**Ask before you show.** Get the client’s OK in writing, as you did in lesson 2. Some contracts include a [[non-disclosure-agreement|non-disclosure agreement]] (NDA), a promise not to share certain information. If you signed one, follow it.",
          "**Wait until it is public.** Don’t show a poster before the event is announced, or a mark before the client launches it.",
          "**Hide private details.** Replace real customer names, phone numbers and prices with invented ones, or cover them. Hiding private details in this way is called [[redaction|redaction]]. Say in the caption that details were changed.",
          "**Don’t show internal documents:** emails, quotes, staff lists or meeting notes, even as “process”."
        ]},
        {warn:"If a client says no, respect it. You can still describe your role in words, or make a concept project that shows the same skills."}
      ]},
      {h:"Privacy: your own details", body:[
        "A portfolio is public and permanent: people can copy and save it. Share what someone needs to contact you, and nothing more ([[personal-data|personal data]]).",
        {table:[["Share","Don’t share"],["Your name, or a professional name","Home address, or a street in a photo"],["A city or region, if you want local work","Personal phone number"],["A separate email for design work, or a site’s contact form","Date of birth, ID numbers"],["Your design skills and tools","Children’s names, faces or schools"],["A professional photo, if you want one","Your daily routine or real-time location"]]},
        {list:[
          "**Check photos for location data.** Phone photos can store where they were taken ([[metadata-privacy|location metadata]]). Turn it off before you shoot, or remove it before you share ({{location-privacy|photo location data}}). Exported PNGs from the Design Lab don’t carry a location.",
          "**Look at every photo for clues:** house numbers, street signs, car plates, mail, screens, reflections.",
          "**Ask people before you show them** in photos (Unit 8, [[model-release|model release]]). With children, ask a parent, or keep faces out."
        ]}
      ]},
      {h:"Your turn 1: a privacy check", body:[
        {h:"Your turn 1"},
        "Here is part of a draft portfolio. In your notes, list everything that should be removed or changed, and say how.",
        {ex:"About me\nHi, I’m Sara Lindqvist, born March 14, 1994. I design posters and logos from my apartment at 22 Birch Road, Apt. 3. Call or message me on my personal number: 555-0199.\n\nProject: Greenway Dental (real client)\nThe new appointment card, with the real list of this week’s patients behind it, to show how it fits on the desk. The client said I could show the card after launch, which is next month.\n\nProject: Kids’ art club poster\nA photo of the poster on the school gate, with three children in front of it and the school’s name sign.",
          label:"A draft portfolio to check"},
        "Model answers are at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        "**Answers to Your turn 1:**",
        {list:[
          "**Date of birth:** remove. Nobody needs it to hire a designer.",
          "**Home address:** remove. If local work matters, give the city only.",
          "**Personal number:** replace with a separate design email or a contact form.",
          "**The patient list:** remove at once. It is the clinic’s private health information. Show the card on a plain background.",
          "**Timing:** the client agreed to “after launch”, which is next month. Wait until then.",
          "**The children and the school sign:** use a photo of the poster alone, or crop and blur the faces and the sign. For any photo with children’s faces, a parent must agree."
        ]},
        "Notice that most problems weren’t in the design work. They were in the details around it. Check every page with this list before you share."
      ]},
      {h:"Plan the order and the look", body:[
        {list:[
          "**One page size for everything,** such as 16:9 (1920 × 1080), which fits screens and slides. Your case study board from lesson 9 already uses it.",
          "**One cover image per project:** the final piece, large, on a plain background.",
          "**A one-line description** under each cover image: what, for whom, real or concept.",
          "**The same caption style** on every page: one typeface, one size, one color.",
          "**Your portfolio follows your rubric.** It is a design too: hierarchy, type, contrast, alignment and craft all count."
        ]},
        {ex:"1 Cover\n2 Late Page Books identity (strongest): final card and mark, then the case study board\n3 Night Readers social set: the three posts, then the case study board\n4 Board Game Night poster: final poster, then the case study board\n5 Before and after: Unit 1 flyer and today\n6 About and contact",
          label:"Example plan"}
      ]},
      {h:"Your turn 2: plan your portfolio", body:[
        {h:"Your turn 2"},
        "In your notes, write:",
        {ol:[
          "Your format: PDF, a portfolio-site page or a website. Why?",
          "The order of the pages, with your strongest project first.",
          "A one-line description for each project.",
          "Your About text: two or three sentences, with no private details.",
          "How people will contact you."
        ]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"Format: PDF first, because I want to email it to a community college course. A Behance page later.\nOrder: Late Page identity · Night Readers posts · Board Game Night poster · before and after · about.\nLines: “Late Page Books: identity for an invented bookstore open late (concept)” · “Night Readers: three posts for a book club launch (concept)” · “Board Game Night: a poster for new library visitors (concept)”.\nAbout: “I design posters, small identities and social posts for local groups. I care about clear, readable design that works for everyone. I am finishing a visual design course.”\nContact: a separate email address for design work.",
          label:"Model answer to Your turn 2"},
        "The About text talks about the work, not the person’s private life. That is enough for anyone who wants to hire or teach you."
      ]},
      {h:"Your turn 3: the cover page", body:[
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l7-s3", start:"poster-blank", textLabel:"Your brief", t:"Your portfolio cover",
          prompt:"Make the cover page of your portfolio in 16:9: your name, one line, three project images and a safe contact line. Then export it.",
          text:"**Your portfolio cover.**\n\n1. Under **Page and grid**, set **Format** to **Slide or thumbnail 16:9 (1920 × 1080)**. Make sure **Grid** is on.\n2. Add your name, or the name you use for design work, as the largest text.\n3. Under it, one line on what you design, such as “Posters, small identities and social posts”.\n4. Add three **＋ Image** blocks of the same size. In each, tap **📷 Use your photo** and choose the final PNG of one project. Use **Fit the whole photo**.\n5. Under each image, a short label: the project name, and “concept” if it is one.\n6. Add one contact line that is safe to share: a design email or “Contact: the form on my portfolio page”. No home address, no personal phone number.\n7. Use one or two typefaces. Check ✓ contrast. Save, tap **☆ Mark best** and **⤓ Export PNG**.",
          rubric:["My name is the largest text, with one line on what I design","Three project images of the same size, lined up on the grid","Each image has a label, with “concept” where needed","The contact line shares no private details","One or two typefaces, and every text block shows ✓","I saved the cover and exported a PNG"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Background: cream #FBF5E9. Name: “Hana Sato”, EB Garamond 600, 120 px, night blue, top left on the margin. Line: “Posters, small identities and social posts” in Atkinson, 40 px.\nImages: three 520 × 390 px blocks in a row, 60 px apart, starting on the left margin.\nLabels (28 px): “Late Page Books · concept” · “Night Readers posts · concept” · “Board Game Night · concept”.\nContact (28 px, bottom left): “design.hanasato@example.com”.",
          label:"Model answer to Your turn 3"},
        "The model uses the identity from Project 2 for the portfolio too. You don’t have to, but one calm style for the whole portfolio lets the projects stand out."
      ]},
      {h:"Assemble, check and share", body:[
        {ol:[
          "**Collect the pages** as PNGs with clear names in order: 01-cover.png, 02-latepage.png, and so on.",
          "**Make the PDF:** one image per slide, in order, then export as PDF. If your app lets you add alt text to images, add a short description to each.",
          "**Check the size:** open the PDF on a phone. Is every caption readable? Is the file small enough to email? Many email services limit attachments to about 20–25 MB. Gmail allows 25 MB, Outlook.com 25 MB for the whole email, and the Outlook desktop app 20 MB by default. Check yours.",
          "**Check privacy again:** every page, every photo, with the lists in this lesson.",
          "**Ask one person to look** before you share widely. Ask: “Which project do you remember? Was anything unclear?”",
          "**Share it where it helps:** with a course, a local group, or a client. You decide how public it is."
        ]},
        "For a more accessible PDF, the Digital Foundations track explains tagged PDFs and how to export them ({{pdf-export|exporting a good PDF}})."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Ten pieces, some weak","Three strong projects, best first"],["Home address or personal phone on the About page","A design email or a contact form"],["Showing client work before launch or without OK","Ask in writing, and wait until it is public"],["Photos with house numbers, faces or location data","Check every photo; crop, blur or remove"],["A different layout for every project","One page size and one caption style"]]}
      ]},
      {h:"Key words", body:[
        {terms:["design-portfolio","portfolio-pdf","portfolio-site","non-disclosure-agreement","redaction","personal-data","metadata-privacy"]}
      ]}
    ],
    try:[
      {id:"d1u15-l7-x1", after:0, type:"mcq", q:"Why should your strongest project come first?", options:[
        {t:"Many readers look at the first project only", ok:true, why:"Lead with your best, so a quick reader sees it."},
        {t:"Portfolios must be in order of the date you finished each project", why:"There is no such rule."},
        {t:"The last project is always skipped by printers", why:"Printing doesn’t skip pages."},
        {t:"So the weaker projects look better next to it", why:"The aim is to show your best quickly, not to hide others."}]},
      {id:"d1u15-l7-x2", after:1, type:"match", q:"Match each need with the free format that fits it best.", pairs:[
        ["Attach it to an email for a course application","A portfolio PDF","A PDF opens the same everywhere."],
        ["Get seen and get comments from other designers","A page on a portfolio site","These sites have communities."],
        ["A web address you control","A simple website","You choose the address and the layout."]]},
      {id:"d1u15-l7-x3", after:4, type:"sort", q:"Sort each detail: fine to share on a public portfolio, or keep private?", buckets:["Fine to share","Keep private"], items:[
        {t:"A separate email for design work", b:0, why:"It is a safe way to be contacted."},
        {t:"Your home street and number", b:1, why:"Strangers don’t need it."},
        {t:"Your city, if you want local work", b:0, why:"It is general enough, and useful for local clients."},
        {t:"Your date of birth", b:1, why:"It is not needed, and it is useful to identity thieves."},
        {t:"Your personal phone number", b:1, why:"Use a contact form or design email instead."},
        {t:"The design tools you use", b:0, why:"It is useful information about your skills."}]},
      {id:"d1u15-l7-x4", after:3, type:"mcq", q:"Daniel designed a menu for a restaurant that opens next month. The owner agreed he can show it “after opening”. What should he do now?", options:[
        {t:"Wait until the restaurant opens, then add it", ok:true, why:"The client agreed to “after opening”. Showing it now breaks that."},
        {t:"Post it now, because the owner already said yes", why:"The yes had a condition: after opening."},
        {t:"Post it now with the restaurant’s name blurred", why:"The agreement is about timing, not blurring."},
        {t:"Never show it, because client work is always private", why:"With permission, client work can be shown."}]},
      {id:"d1u15-l7-x5", after:4, type:"mcq", q:"What is the risk of a phone photo of your poster taken outside your home?", options:[
        {t:"It may store the location and show your house number", ok:true, why:"Check location data and look for clues in the picture."},
        {t:"Photos taken outside are always too dark to use", why:"Light isn’t the privacy issue."},
        {t:"Phone photos can’t go in a PDF", why:"They can; a PDF can hold any image."},
        {t:"The poster will be printed at a much lower resolution than the original file", why:"That isn’t a privacy risk."}]},
      {id:"d1u15-l7-x6", after:3, type:"mcq", q:"A client says Laila may not show their staff training booklet. What can she still do?", options:[
        {t:"Describe her role in words, or make a similar concept project", ok:true, why:"She respects the client and still shows what she can do."},
        {t:"Show it with a different company name on it", why:"The client still said no; changing the name doesn’t change that."},
        {t:"Show it only to a few people", why:"No means no, for any audience."},
        {t:"Show only the cover", why:"The cover is part of the booklet."}]},
      {id:"d1u15-l7-x7", after:12, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="100" stroke-width="1.5"/><text x="16" y="44" font-weight="bold">Hana Sato</text><text class="s" x="16" y="60">Posters and identities</text><rect class="d-gold" x="16" y="70" width="40" height="30" stroke-width="1"/><rect class="d-gold" x="62" y="70" width="40" height="30" stroke-width="1"/><rect class="d-gold" x="108" y="70" width="40" height="30" stroke-width="1"/><text class="s" x="16" y="116">design email</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="100" stroke-width="1.5"/><text x="190" y="44" font-weight="bold">Hana Sato</text><text class="s" x="190" y="60">22 Birch Rd, Apt. 3</text><rect class="d-gold" x="190" y="70" width="40" height="30" stroke-width="1"/><text class="s" x="190" y="116">born 3/14/94 · 555-0199</text></svg>', alt:"Two portfolio covers. A: a name, a line about the work, three project images and a design email. B: a name, a home address, one image, and a date of birth and personal phone number.", q:"Which cover keeps the designer’s private details private?", options:[
        {t:"A", ok:true, why:"It shares the work and a design email, nothing more."},
        {t:"B", why:"It shows a home address, a date of birth and a personal number."}]},
      {id:"d1u15-l7-x8", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="72" height="44" stroke-width="1.5"/><rect class="d-panel" x="86" y="24" width="72" height="44" stroke-width="1.5"/><rect class="d-panel" x="8" y="74" width="72" height="44" stroke-width="1.5"/><rect class="d-gold" x="14" y="30" width="30" height="32" stroke-width="0"/><rect class="d-gold" x="92" y="30" width="30" height="32" stroke-width="0"/><rect class="d-gold" x="14" y="80" width="30" height="32" stroke-width="0"/><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="72" height="44" stroke-width="1.5"/><rect class="d-panel" x="268" y="20" width="44" height="60" stroke-width="1.5"/><rect class="d-panel" x="190" y="80" width="56" height="44" stroke-width="1.5"/><rect class="d-gold" x="222" y="30" width="26" height="20" stroke-width="0"/><rect class="d-gold" x="276" y="52" width="30" height="22" stroke-width="0"/><rect class="d-rose" x="194" y="84" width="48" height="16" stroke-width="0"/></svg>', alt:"Two sets of three portfolio pages. A: three wide pages of the same size, each with its main image in the same place on the left. B: three pages of different sizes and shapes, with images in different places and colors.", q:"Which set of pages follows the advice for a portfolio?", options:[
        {t:"A", ok:true, why:"It uses one page size and the same layout for every project."},
        {t:"B", why:"Different sizes and layouts make the portfolio feel like scraps."}]}
    ],
    apply:{intro:"Finish and share your portfolio when you are ready. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Make the PDF", how:["Collect your cover, project pages and case study boards as PNGs, named in order.","Make a PDF with a free slides app, and open it on a phone to check it."]},
      {t:"Run the privacy check", how:["Go through every page with the two privacy lists from this lesson.","Fix anything you find before you share."]},
      {t:"Reflect", how:["Which format did you choose, and why?","Who is the first person you will show it to?"]}
    ], proof:"A privacy check of a draft portfolio, a portfolio plan with order and descriptions, an exported cover page, and a finished PDF or page."}
  },
  {
    id:"d1u15-l8", title:"Before and after: the Unit 1 flyer, again", minutes:70,
    goals:[
      "Look back over the before-and-after tasks of the whole track",
      "Redo the Unit 1 flyer task under the same conditions, for a fair comparison",
      "Compare the two flyers with the full rubric and a blind comparison",
      "Write a short before-and-after page for your portfolio"
    ],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Many of the changes you will see between your two flyers are explained here."}],
    hook:{q:"Rafael wants to show how much he has improved. He redoes his first flyer, but this time he spends three hours on it, with his notes open. Is the comparison fair?", options:["Yes: it is the same flyer","No: he changed the time and the help he had, so the comparison mixes skill with effort","It doesn’t matter, as long as the new one looks better"], answer:1, reveal:"**No.** A fair comparison changes only one thing: you. The same brief, the same time limit and the same rubric. Then any difference comes from what you learned, not from extra time or help. This lesson repeats the very first task of the track under the same conditions, so you can see the change clearly."},
    learn:[
      {h:"Your track, task by task: Units 1 to 7", body:[
        {lead:"Every unit of this track started and ended with the same task. Together, they are a record of how your eye and your hands have changed."},
        {table:[["Unit","The task you did twice"],["1 What design is","Redesign a plain event flyer"],["2 History","A poster for a talk"],["3 Elements and principles","A night market poster"],["4 Color","Recolor the Repair Café post"],["5 Typography I","A type-only poster"],["6 Typography II","Set a one-page article"],["7 Layout and grids","Lay out the night market poster"]]},
        "To see any pair again, open the unit’s last lesson and its final Design Lab task, and tap **Show my earlier version**. The lab shows the starting and final versions with a slider, if both were saved on this device."
      ]},
      {h:"Units 8 to 14", body:[
        {table:[["Unit","The task you did twice"],["8 Images","One story in three photos"],["9 Icons and information graphics","A one-page explainer"],["10 Identity","A logo and a business card"],["11 Print","A poster for print"],["12 Screens","A booking screen"],["13 Motion and social","An animated announcement"],["14 Process and critique","An open studios poster"]]},
        "Each pair shows one skill. This lesson adds one more pair that shows all of them together: the first task of the whole track, done again today.",
        {tip:"If you skipped some units, that’s fine. Use the pairs you have."}
      ]},
      {h:"A fair comparison", body:[
        "In Unit 1, lesson 1, you redesigned a plain flyer for a community garden open day, in about 20 minutes, before you had learned anything. To compare fairly, keep everything the same except you:",
        {list:[
          "**The same brief:** the same flyer, the same facts, the same instructions.",
          "**The same time:** about 20 minutes. Set a timer.",
          "**The same checklist:** Unit 1’s five rubric points.",
          "**No peeking:** don’t look at your Unit 1 flyer before you start. Seeing it first would change what you make. The lab keeps it hidden under **Before and after** until you tap **Show my earlier version**, so tap that only after you save. Don’t use **Start from a saved version…** in this task either: it lists your Unit 1 flyer.",
          "**The same device, if you can:** the lab saves on the device you used. If your Unit 1 flyer isn’t on this device, the lab says so. Do the task anyway. Then compare in one of two ways: take a screenshot of your Unit 1 flyer on the other device, or compare with the plain flyer itself (step 1 of the brief saves it for you)."
        ]},
        "After the task, you will judge both flyers with the full eight-part rubric. That is where the difference really shows."
      ]},
      {h:"Your turn 1: Unit 1, again", body:[
        {h:"Your turn 1"},
        "Open the task and do step 1 of the brief. Then set a timer for 20 minutes and start. Work the way you work now: quick plan, thumbnails in your head or on paper, big to small, checks.",
        {lab:"design", tool:"poster", task:"d1u15-l8-s1", start:"flyer-plain", compare:"d1u1-l1-s0", textLabel:"Your brief", t:"Whole-track task: redesign a plain event flyer",
          prompt:"Redesign the plain event flyer so that people notice it and understand it quickly. Keep every fact on it. Change how the facts look and where they go. Spend about 20 minutes, then save.",
          text:"**Whole-track task: a plain event flyer.**\n\nThe flyer in the lab has all the right facts: the name of the event, the date and time, the place, a few details and what people should do. But it is plain, and nobody would stop to read it.\n\n**Your task:** make it better. Keep every fact. You may change sizes, positions, colors, fonts and spacing, and you may add shapes.\n\n1. Before you change anything, tap **☆ Save** and name the version **Plain**.\n2. Set a timer and work for about 20 minutes. There is no wrong answer. Don’t use **Start from a saved version…**, and don’t tap **Show my earlier version** yet.\n3. Tap **☆ Save** and name it **Unit 15**.\n4. Compare. If your Unit 1 flyer is on this device, tap **Show my earlier version** under **Before and after** and drag the slider. If the lab says it isn’t on this device, compare with a screenshot of your Unit 1 flyer from the other device, or choose **Plain** in **Compare with…** under **Unit 15**.",
          rubric:["Every fact from the plain flyer is still on my version","Someone could tell what the event is in about three seconds","The date, time and place are easy to find","It is clear what people should do next","I saved my design in the lab"]},
        "Stop when the timer rings, even if you would like to change more. Save, and check only the points that are really true. Then compare."
      ]},
      {h:"Check Your turn 1", body:[
        "If the lab found your Unit 1 flyer, **Show my earlier version** opens the comparison with a slider. If the lab says your Unit 1 flyer isn’t on this device, it is on another device or was never saved. Then use one of the two other ways:",
        {list:[
          "open the lab on the other device, take a screenshot of the Unit 1 flyer, and compare the two images side by side; or",
          "compare with the plain flyer itself: under **Unit 15**, choose **Plain** in **Compare with…**. That is what you started from in Unit 1, and you will still see how far your eye has come."
        ]},
        "Don’t redo the task to get a better result. The point of the timer is that this version shows what you do naturally now."
      ]},
      {h:"A model: Dmitri’s two flyers", body:[
        {fig:'<svg viewBox="0 0 340 290"><rect class="d-panel" x="8" y="8" width="150" height="230" stroke-width="2"/><text class="s" x="83" y="36" text-anchor="middle" font-weight="bold">COMMUNITY GARDEN</text><text class="s" x="83" y="52" text-anchor="middle" font-weight="bold">OPEN DAY!!!</text><text class="s" x="83" y="78" text-anchor="middle">Saturday, May 16,</text><text class="s" x="83" y="94" text-anchor="middle">10 a.m. to 3 p.m.</text><text class="s" x="83" y="114" text-anchor="middle">Riverside Community</text><text class="s" x="83" y="130" text-anchor="middle">Garden, 42 Mill Lane</text><circle class="d-rose" cx="30" cy="160" r="8" stroke-width="0"/><circle class="d-gold" cx="136" cy="160" r="8" stroke-width="0"/><circle class="d-lup" cx="83" cy="176" r="8" stroke-width="0"/><text class="s" x="83" y="204" text-anchor="middle">Free seedlings, tea…</text><text class="s" x="83" y="222" text-anchor="middle">Sign up at the tent</text><rect class="d-panel" x="182" y="8" width="150" height="230" stroke-width="2"/><rect class="d-sage" x="182" y="8" width="150" height="62" stroke-width="0"/><text transform="translate(194 104) scale(1.45)" font-weight="bold">Garden</text><text transform="translate(194 126) scale(1.45)" font-weight="bold">Open Day</text><rect class="d-gold" x="182" y="138" width="150" height="40" stroke-width="0"/><text x="194" y="155" font-weight="bold">Sat, May 16</text><text class="s" x="194" y="171">10 a.m. to 3 p.m.</text><text class="s" x="194" y="196">Riverside Community</text><text class="s" x="194" y="210">Garden, 42 Mill Lane</text><text class="s" x="194" y="230" font-weight="bold">Sign up at the tent</text><text x="83" y="260" text-anchor="middle" font-weight="bold">Unit 1</text><text x="257" y="260" text-anchor="middle" font-weight="bold">Unit 15</text><text class="s" x="170" y="282" text-anchor="middle">Same facts, 20 minutes each</text></svg>', alt:"Two flyers side by side. Unit 1: everything centered, the title in capitals with three exclamation marks, three colored dots as decoration, and the details small at the bottom. Unit 15: a green band with the garden picture at the top, Garden Open Day large on the left, the date and time in a yellow band, the place below, and Sign up at the tent in bold at the bottom, all on one left edge.", cap:"An invented learner’s two flyers. The facts are the same; the decisions are not."},
        "Dmitri’s Unit 1 flyer did what many beginners do: centered everything, made the title shout with capitals and exclamation marks, and added decoration that does no job. He also set the details in pale pink, #F4A6B8, which is only 1.91 : 1 on white (the drawing shows the layout, not his colors). His Unit 15 flyer has one focal point, a grouped date band, one left edge, and the action at the end in bold. He also cut “Community” from the big title and kept it in the place line, so the title could be bigger. That is a decision about hierarchy, not decoration."
      ]},
      {h:"Your turn 2: compare with the full rubric", body:[
        {h:"Your turn 2"},
        {ol:[
          "Score **both** flyers on all eight parts of the rubric, with evidence. Score the Unit 1 flyer first, so the new one doesn’t color your view.",
          "Write the two profiles side by side. Which parts moved the most?",
          "**Blind comparison:** show both flyers to one person without saying which is newer. Ask: “Which one would make you stop and read? Why?” The Articulation track used the same idea for recordings ([[blind-comparison|blind comparison]])."
        ]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {table:[["Part","Unit 1 to Unit 15 (Dmitri)"],["Purpose and audience","2 to 3: in Unit 1 the tester knew it was an open day but missed the date; now they name it"],["Hierarchy","1 to 3: four things shouted at once; now one focal point"],["Type","2 to 3: three typefaces; now one"],["Color and contrast","1 to 3: the pink details failed contrast (1.91 : 1); now every text block shows ✓"],["Layout","2 to 3: every line centered, with uneven gaps between groups; now one left edge, and the groups are clearly apart"],["Images","2 to 3: the dots were only decoration; now a garden pattern in the green band"],["Accessibility","1 to 3: the pink details were too faint to read; now all text passes and nothing depends on color alone"],["Craft","2 to 2: Unit 1 had an extra text style (the details in two sizes); in Unit 15, one gap between groups is still 4 pt smaller than the others"]]}
      ]},
      {h:"Reading Dmitri’s profile", body:[
        "The descriptors decide each level. Failing text makes color and contrast a 1, because level 2 needs all text to pass, and text too faint to read makes accessibility a 1 as well. The dots are a 2 for images, not a 1: level 1 is for images that are stretched, blurry, misleading or used without permission.",
        "Blind comparison: his sister chose the Unit 15 flyer “because I can see straight away it’s on Saturday”. Notice that craft didn’t improve, and Dmitri says so. An honest comparison is more convincing than a perfect one."
      ]},
      {h:"What change looks like", body:[
        "Most learners see the biggest changes in the same few places:",
        {list:[
          "**Hierarchy:** one main message instead of several shouting ones.",
          "**Grouping:** the date, time and place together, not spread out.",
          "**Alignment:** one or two edges instead of everything centered.",
          "**Fewer, better choices:** fewer typefaces, fewer colors, less decoration.",
          "**Contrast:** text that everyone can read."
        ]},
        "If your difference is small, that tells you something useful too. Look at which parts didn’t move. They are the best place to start your practice in the next lesson. And remember that 20 minutes is short: your capstone projects, made with time and review, show more of what you can do."
      ]},
      {h:"Your turn 3: a before-and-after page", body:[
        {h:"Your turn 3"},
        "Make the before-and-after page for your portfolio, in your notes or as a page:",
        {ol:[
          "Two images: your Unit 1 flyer and today’s flyer, the same size, side by side. A screenshot of the lab’s **Compare two versions** also works.",
          "A title, such as “The same flyer, Unit 1 and Unit 15”.",
          "A caption of 60 to 100 words: the conditions (same brief, 20 minutes each), the two or three biggest changes with rubric evidence, and one thing that didn’t change.",
          "Check privacy: the flyers contain only the invented garden event, so they are safe to share."
        ]},
        "A model caption is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"The same flyer, Unit 1 and Unit 15\nBoth versions were made from the same plain flyer, in 20 minutes, with no notes. In Unit 1, I centered everything and used three typefaces and decorative dots. Now the event name leads, the date and time are grouped in one band, and every line shares one left edge. In a blind comparison, my tester chose the new flyer because the date was easy to find. One thing I still need to watch: the spacing between groups is not quite even.",
          label:"Model caption"},
        "The caption follows the case study rules from lesson 9: the conditions first, specific changes with evidence, and one honest weakness."
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Looking at the Unit 1 flyer first","Do the task first, then compare"],["Taking longer than 20 minutes","Same time, same brief, same checklist"],["Scoring the new flyer first","Score the old one first, then the new one"],["Hiding what didn’t improve","Say it: it shows you can judge your work"],["Comparing only by feeling","Use the rubric and a blind comparison"]]}
      ]},
      {h:"Key words", body:[
        {terms:["blind-comparison","self-assessment","analytic-rubric","design-portfolio"]}
      ]}
    ],
    try:[
      {id:"d1u15-l8-x1", after:2, type:"sort", q:"Which conditions keep the before-and-after fair?", buckets:["Keeps it fair","Makes it unfair"], items:[
        {t:"The same plain flyer and facts", b:0, why:"Only you should change."},
        {t:"About 20 minutes, with a timer", b:0, why:"It is the same time as in Unit 1."},
        {t:"Three hours, with your notes open", b:1, why:"Extra time and help mix skill with effort."},
        {t:"Looking at your Unit 1 flyer before you start", b:1, why:"It changes what you make."},
        {t:"Unit 1’s five rubric points", b:0, why:"It is the same checklist as the first time."}]},
      {id:"d1u15-l8-x2", after:2, type:"mcq", q:"Why should you not open your Unit 1 flyer before you redo the task?", options:[
        {t:"Seeing it first would change what you make", ok:true, why:"You might fix its problems on purpose instead of working naturally."},
        {t:"The lab deletes it if you open it twice", why:"Opening a saved version doesn’t delete it."},
        {t:"It is against copyright to look at your own work", why:"Your own work is yours to look at."},
        {t:"Old designs can’t be compared with new ones", why:"They can, which is the point of this lesson."}]},
      {id:"d1u15-l8-x3", after:4, type:"mcq", q:"Chen’s Unit 1 flyer was saved on an old tablet. The lab on his phone can’t find it. What should he do?", options:[
        {t:"Screenshot it on the tablet and compare the two images", ok:true, why:"Lab work stays on the device it was made on; a screenshot carries it over."},
        {t:"Redo the Unit 1 task now, to make a new “before”", why:"A new before would already use what he has learned."},
        {t:"Skip the comparison: it can’t be done", why:"He can compare with a screenshot, or with the plain flyer."},
        {t:"Ask the site to send the old flyer to his phone from its server", why:"The lab saves only on the device; nothing is stored on a server."}]},
      {id:"d1u15-l8-x4", after:7, type:"mcq", q:"Why does the model score the Unit 1 flyer before the new one?", options:[
        {t:"So the new one doesn’t bias the view of the old", ok:true, why:"Seeing the better version first can make the old one look worse than it is."},
        {t:"Because the rubric only works in date order", why:"The rubric works in any order; the reason is bias."},
        {t:"Because the old flyer is shorter and quicker to score", why:"Both have the same facts."},
        {t:"To finish with the more pleasant task", why:"The order is about fairness, not mood."}]},
      {id:"d1u15-l8-x5", after:6, type:"mcq", q:"In a blind comparison, what does the tester NOT know?", options:[
        {t:"Which flyer is newer", ok:true, why:"So their choice isn’t influenced by expecting the newer one to be better."},
        {t:"What the event is", why:"They can read the flyers."},
        {t:"That there are two flyers", why:"They see both."},
        {t:"What question you will ask", why:"You ask it openly: which one would make you stop?"}]},
      {id:"d1u15-l8-x6", after:9, type:"mcq", q:"Ama’s two flyers score almost the same. What is the most useful conclusion?", options:[
        {t:"The parts that didn’t move are where to focus her practice", ok:true, why:"A small difference shows exactly what to work on next."},
        {t:"She learned nothing in the track", why:"20 minutes is short; her projects may show much more."},
        {t:"The rubric must be wrong", why:"The rubric describes the flyers; it didn’t make them."},
        {t:"She should redo the same task again and again until the scores improve", why:"That turns a fair test into practice."}]},
      {id:"d1u15-l8-x7", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="140" stroke-width="1.5"/><text class="s" x="83" y="50" text-anchor="middle" font-weight="bold">GARDEN OPEN DAY!!!</text><text class="s" x="83" y="76" text-anchor="middle">Sat, May 16</text><text class="s" x="83" y="96" text-anchor="middle">42 Mill Lane</text><circle class="d-rose" cx="30" cy="124" r="7" stroke-width="0"/><circle class="d-gold" cx="136" cy="124" r="7" stroke-width="0"/><text class="s" x="83" y="150" text-anchor="middle">Sign up at the tent</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="140" stroke-width="1.5"/><text transform="translate(194 58) scale(1.4)" font-weight="bold">Garden</text><text transform="translate(194 80) scale(1.4)" font-weight="bold">Open Day</text><rect class="d-gold" x="182" y="92" width="150" height="26" stroke-width="0"/><text x="194" y="110" font-weight="bold">Sat, May 16</text><text class="s" x="194" y="134">42 Mill Lane</text><text class="s" x="194" y="152" font-weight="bold">Sign up at the tent</text></svg>', alt:"Two flyers. A: centered, the title in capitals with three exclamation marks, two decorative colored dots. B: Garden Open Day large on the left, the date in a yellow band, the place, and Sign up at the tent in bold, all on one left edge.", q:"Which flyer shows the habits of the whole track?", options:[
        {t:"A", why:"It has shouting capitals, decoration with no job, and everything centered."},
        {t:"B", ok:true, why:"It has one focal point, a grouped date band, one left edge and a clear action."}]},
      {id:"d1u15-l8-x8", after:10, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="100" stroke-width="1.5"/><text class="s" x="16" y="44">Same brief, 20 min each.</text><text class="s" x="16" y="62">Date now grouped; one</text><text class="s" x="16" y="80">left edge. Still uneven</text><text class="s" x="16" y="98">spacing.</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="100" stroke-width="1.5"/><text class="s" x="190" y="44">Look how much better</text><text class="s" x="190" y="62">I am now! Everything</text><text class="s" x="190" y="80">is perfect!</text></svg>', alt:"Two captions for a before-and-after page. A: Same brief, 20 min each. Date now grouped; one left edge. Still uneven spacing. B: Look how much better I am now! Everything is perfect!", q:"Which caption makes the before-and-after more convincing?", options:[
        {t:"A", ok:true, why:"It states the conditions, gives specific changes and admits one weakness."},
        {t:"B", why:"It gives no conditions and no evidence, and it makes a claim readers won’t believe."}]}
    ],
    apply:{intro:"Use before-and-after thinking this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Look at three pairs", how:["Open the final tasks of three units you remember well.","Tap **Show my earlier version** and drag the slider for each. Which skill changed most in each pair?"]},
      {t:"A second blind comparison", how:["Show your two flyers to a different person, without saying which is newer.","Did they choose the same one, for the same reason?"]},
      {t:"Reflect", how:["Which part of the rubric moved the most for you?","Which part didn’t move, and why do you think that is?"]}
    ], proof:"A new flyer saved in task d1u15-l8-s1 and compared with your Unit 1 flyer, two rubric profiles, a blind comparison, and a before-and-after page with a caption."}
  },
  {
    id:"d1u15-l9", title:"Keeping your skills growing", minutes:70,
    goals:[
      "Turn your weakest rubric parts into short practice briefs",
      "Start or join a critique group with a clear format",
      "Study good design by copying it, for learning only, and never publish the copy",
      "Follow design communities well, and redo your starting poster to close the unit"
    ],
    read:[{book:"gdppf", where:"Chapter 1 “Design History”, Section 1.9 “Summary”", note:"Optional. A reminder of how many traditions you can keep learning from."}],
    hook:{q:"After a design course, Mei wants to keep improving. Which plan will most likely help?", options:["Look at beautiful designs online every evening","Short, focused practice on her weakest parts, with feedback, a few times a week","Wait for a big real project, then work very hard on it"], answer:1, reveal:"**Short, focused practice with feedback.** Looking at good work helps, but only when you look with a question. One big project now and then is too rare to build habits. Research on practice, which the Articulation track looked at, points the same way for any skill: a specific goal, a little beyond what is easy, and feedback. This lesson turns that into a plan for design."},
    learn:[
      {h:"What keeps a design skill growing", body:[
        {lead:"Design is a skill like cooking or speaking: it stays sharp with use, and it grows with the right kind of practice."},
        "The Articulation track’s last lesson looked at the research on practice ({{keeping-speaking-skills|keeping your skills growing}}, Articulation Unit 14, lesson 9). It explained [[deliberate-practice|deliberate practice]] and [[purposeful-practice|purposeful practice]], and why the popular “10,000-hour rule” is too simple. If you want the research behind this lesson, read it at any time. You don’t need it to go on.",
        "The short version for designers: practice one specific thing at a time, a little harder than what is easy for you, with feedback, and with full attention. This lesson gives you four tools for that: practice briefs, a critique group, copy studies and design communities. You end by redoing your starting poster."
      ]},
      {h:"Practice briefs", body:[
        "A [[practice-brief|practice brief]] is a tiny brief you write for yourself: one rubric part to improve, a time limit, a way to check. It should take 15 to 30 minutes, so you can do it on a busy day.",
        {table:[["Weak part","Practice brief"],["Hierarchy","Take any long notice. In 15 minutes, make three versions, each with a different focal point. Squint-test each."],["Type","Set the same paragraph in three typefaces at the same size. Which is easiest to read at arm’s length? Why?"],["Layout","Lay out a menu on a four-column grid. Every block must start on a column edge."],["Color","Recolor one poster with only one hue plus black and white. All text must pass 4.5 : 1."]]},
        {fig:'<svg viewBox="0 0 340 210"><defs><marker id="u15ar3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><g stroke-width="1.5"><rect class="d-lup" x="100" y="8" width="140" height="40" rx="8"/><rect class="d-gold" x="196" y="84" width="140" height="40" rx="8"/><rect class="d-sage" x="100" y="160" width="140" height="40" rx="8"/><rect class="d-rose" x="4" y="84" width="140" height="40" rx="8"/></g><text x="170" y="33" text-anchor="middle">1 Pick one weak part</text><text x="266" y="102" text-anchor="middle">2 A 15–30 minute</text><text x="266" y="118" text-anchor="middle">practice brief</text><text x="170" y="178" text-anchor="middle">3 Check it: rubric,</text><text x="170" y="194" text-anchor="middle">test or a person</text><text x="74" y="102" text-anchor="middle">4 One line in</text><text x="74" y="118" text-anchor="middle">your practice log</text><g class="d-ink" stroke-width="2" fill="none" marker-end="url(#u15ar3)"><path d="M240 36 C280 44 290 60 284 80"/><path d="M284 128 C284 150 264 168 244 174"/><path d="M96 176 C70 168 60 150 62 128"/><path d="M62 80 C64 56 80 40 96 34"/></g></svg>', alt:"A loop of four steps with arrows: 1 Pick one weak part. 2 A 15 to 30 minute practice brief. 3 Check it: rubric, test or a person. 4 One line in your practice log, which leads back to step 1.", cap:"The practice loop. Short sessions, each with one goal and one check."},
        "Keep a [[practice-log|practice log]], as the Articulation track suggested: one line per session with the date, the part, what you noticed and what to try next."
      ]},
      {h:"Your turn 1: three practice briefs", body:[
        {h:"Your turn 1"},
        "Look at your two flyer profiles from the last lesson, and your project score sheets. Find the two or three parts that are weakest or moved least. For each one, write a practice brief with:",
        {ol:["The rubric part","The task, with a time limit of 15 to 30 minutes","How you will check it: a rubric descriptor, a lab check, a test or a person","When in your week you will do it"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"1. Craft (my gaps are uneven). Task: rebuild one old poster with only two gap sizes, 12 and 36 pt, in 20 minutes. Check: Grid on; measure every gap. Tuesday lunch.\n2. Images (I add decoration). Task: take a poster with a picture and make a version with no picture at all. Does it still work? Check: five-second test with a friend. Thursday evening.\n3. Type (too many sizes). Task: set a short event notice with exactly three sizes from a 1.5 scale. Check: count sizes; squint test. Saturday morning.",
          label:"Model answer to Your turn 1"},
        "Each model brief is small, timed and checkable. “Get better at layout” is a wish; “every block on a column edge, in 20 minutes” is a practice brief."
      ]},
      {h:"Critique groups", body:[
        "A [[critique-group|critique group]] is a few people who meet regularly to give each other feedback on their work. It is the most reliable source of the feedback that practice needs.",
        {list:[
          "**Size:** three to six people. Each person can show one piece every time.",
          "**Rhythm:** every week or two, for about an hour. Online works as well as in person.",
          "**A format:** use the same one each time, such as Liz Lerman’s [[critical-response-process|Critical Response Process]] or [[i-like-i-wish-what-if|I like, I wish, what if]] from Unit 14 ({{critique-formats|critique formats}}).",
          "**Ground rules:** the designer says the brief first; feedback is about the work and the brief, not the person; one person keeps time.",
          "**Where to find people:** classmates from a course, a library or community center group, an online community for a free tool you use, or two friends who also make things."
        ]},
        {tip:"You don’t need a big group. Two people who swap one design every two weeks, with a clear format, is already a critique group. Unit 14’s last lesson ({{running-a-critique|running a critique}}) shows how to run one."}
      ]},
      {h:"Study by copying", body:[
        "Copying good work to learn from it is one of the oldest ways to train. Benjamin Franklin describes in his *Autobiography* how he taught himself to write: he made short notes on essays from *The Spectator*, rewrote the essays from his notes a few days later, then compared his version with the original to find his faults. Museums support the same idea for painters. Before the National Gallery of Art in Washington, D.C., opened in 1941, its trustees decided to set up a program for copyists. Artists with a permit copy paintings in its rooms, and the Gallery says it has issued more than 8,000 permits.",
        "For a designer, a [[master-copy|copy study]] means rebuilding a design you admire as closely as you can, on paper or in the lab, to discover its decisions: the grid, the sizes, the spacing, the colors. You learn things that looking alone can’t teach, such as how much empty space there really is.",
        {warn:"A copy study is for learning only. Never publish it, sell it, post it or put it in your portfolio, even with credit. The design belongs to its maker. Keep it in your private notes. If you later make your own design inspired by what you learned, it must be clearly your own (Unit 1, {{reuse-in-design|reuse and credit}}; Unit 2, {{respectful-borrowing|borrowing with respect}})."},
        "Old posters in the [[public-domain|public domain]], from library and museum collections, are a good place to start. Check the collection’s rights statement for each item."
      ]},
      {h:"Your turn 2: a copy study", body:[
        {h:"Your turn 2"},
        {ol:[
          "Choose one poster, page or screen you admire. An old poster from a library or museum collection online is a good choice.",
          "On paper, or on a blank page in the Design Lab, rebuild its layout in 20 minutes: draw the grid first, then the blocks. Use boxes for pictures.",
          "Measure as you go: how big is the title compared with the page? How wide are the margins? How many sizes of text?",
          "Write three things you discovered that you didn’t see by looking.",
          "Then draw one thumbnail of **your own** design for any brief, using one of those discoveries. Keep the copy in your private notes."
        ]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"Copied: a 1930s travel poster from a library’s online collection (public domain, per its rights statement).\nDiscoveries:\n1. The picture fills about three-quarters of the page; the text is only a narrow band at the bottom.\n2. There are only two text sizes, and the place name is in capitals with wide letter spacing.\n3. The margins are tiny on the sides, but there is a wide empty strip above the text.\nMy own thumbnail: a poster for a city walking tour, with my own photo filling three-quarters of the page and a two-size text band at the bottom.",
          label:"Model answer to Your turn 2"},
        "Notice how the model separates the two parts. The copy stays private and teaches the proportion. The new thumbnail uses that proportion with different content, a different picture and a different message."
      ]},
      {h:"Following design communities", body:[
        "Communities keep you inspired and give you places to ask questions. Some kinds to look for:",
        {list:[
          "**Portfolio sites and galleries**, where designers share projects and comment on each other’s work.",
          "**Communities around free tools:** forums and groups for Inkscape, Krita, Penpot and other open-source apps. They are friendly to beginners and full of tutorials.",
          "**Type and accessibility communities:** type designers who share how they make letters for many writing systems, and accessibility groups such as the W3C’s Web Accessibility Initiative, which publishes free guidance.",
          "**Local places:** libraries, community colleges, maker spaces and local design meetups. Many run evening classes and events.",
          "**Many traditions:** follow designers who work in other countries, scripts and styles, as Unit 2 showed. Your eye grows when it sees more kinds of good."
        ]},
        "Follow well. Save examples with their source and the designer’s name. Give feedback as well as taking it. And notice when looking at others’ work starts to make you feel worse instead of curious; then close the app and make something small."
      ]},
      {h:"A four-week plan", body:[
        {table:[["Week","Practice","Feedback and community"],["1","Two practice briefs on your weakest part","Invite one or two people to a critique group"],["2","One copy study, then one thumbnail of your own","First critique: show your capstone poster"],["3","Two practice briefs on your second-weakest part","Post one finished project on a portfolio site, or share your PDF"],["4","Redo one capstone project piece with fresh eyes","Second critique; plan the next four weeks"]]},
        "Fifteen to thirty minutes, two or three times a week, is enough to keep growing. A plan you keep is better than a perfect plan you don’t."
      ]},
      {h:"Your turn 3: your final poster", body:[
        "Now repeat the task from lesson 1: the Outdoor Film Night poster, in about 20 minutes. Work the way you work now. After you save, the lab can show your first poster and this one side by side. It keeps the first one hidden until you tap **Show my earlier version**, so leave that until you have saved.",
        {h:"Your turn 3"},
        {lab:"design", tool:"poster", task:"d1u15-l1-s0-after", start:"poster-blank", textLabel:"Your brief", t:"Final task: a 20-minute poster",
          prompt:"Make a poster for Outdoor Film Night in about 20 minutes, the way you work now. Then save it and compare it with your starting poster.",
          text:"**Final task: a 20-minute poster.**\n\nThis is the same task as in lesson 1. The Linden Park Friends show a free film outdoors every summer. Last year, few families came. Kwame Asante, who runs the group, says: “People walk past our posters. We need them to stop, see that it’s free and for families, and remember the date.”\n\nThe poster is A4, printed in color, for the park gates, the library and cafés.\n\n**Words to use:**\nOutdoor Film Night\nThe Moonlit Kite: an animated film for all ages, with captions\nFriday, July 24 · Gates open 7:30 p.m. · Film at dusk, about 8:45 p.m.\nLinden Park, the big lawn by the fountain\nFree. Bring a blanket or a chair.\nIf it rains: Linden Library hall\nlindenfilm.example\n\n**Your task:** make the poster in about 20 minutes. Make sure **Grid** is on. Don’t tap **Show my earlier version** yet.\n\nThen tap **☆ Save**. Now, under **Before and after**, tap **Show my earlier version**: the lab shows your starting poster and this one with a slider.",
          rubric:["The event name is the first thing people see","The day, date and time are easy to find","“Free” and “for all ages” are easy to see","Every text block shows ✓ for contrast in the lab","Blocks line up with the grid, and nothing touches the edge","I saved my poster in the lab"]},
        "Set a timer and stop when it rings. Then save, tap **Show my earlier version** and drag the slider. A model comparison is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Start (lesson 1): the title at the top, centered; a big moon picture in the middle; the date in light yellow; “Free” at the bottom with the web address; three typefaces.\nFinal (lesson 12): a night-blue page. “Outdoor / Film Night” large at the top left, in cream. A cream band with “Free · all ages · with captions”. The date and times as one group in amber on night blue (6.61 : 1). The place and the rain plan in small text, left-aligned. A small moon shape at the top right. One typeface family.\nWhat changed: I planned the fact order in my head before touching the lab, and I checked contrast as I went instead of at the end.",
          label:"Model comparison"},
        "Compare yours with the eight-part rubric, as you did with the flyer. This pair shows something the flyer can’t: what the capstone itself changed, in the way you start, decide and check."
      ]},
      {h:"Where to go next", body:[
        {list:[
          "**Build for the web:** the Making with Code track teaches HTML and CSS, so you can turn a screen design into a real page.",
          "**Present your work:** the Articulation track helps you talk about your portfolio, and Unit 14 here showed how to present a design with reasons ({{presenting-design-work|presenting your design}}).",
          "**Charts and data:** the Data Literacy track shows how to make honest charts, which uses everything you learned about hierarchy and color.",
          "**Further study:** free open textbooks such as *Graphic Design and Print Production Fundamentals*, and courses at libraries and community colleges."
        ]},
        {key:"You finished the Visual Design track. Keep making small things, keep asking who they are for, and keep checking them with people."}
      ]},
      {h:"Common mistakes", body:[
        {table:[["Mistake","Better"],["Practice that is only looking","Practice briefs with a goal, a time limit and a check"],["Long sessions now and then","15 to 30 minutes, two or three times a week"],["Posting a copy study","Keep copies private; publish only your own work"],["Waiting for a big project","Small practice keeps the skill alive between projects"],["Comparing yourself with the best designers online","Compare with your own before and after"]]}
      ]},
      {h:"Key words", body:[
        {terms:["practice-brief","practice-log","critique-group","master-copy","deliberate-practice","purposeful-practice"]}
      ]}
    ],
    try:[
      {id:"d1u15-l9-x1", after:1, type:"sort", q:"Sort each plan: is it a practice brief, or only a wish?", buckets:["Practice brief","Only a wish"], items:[
        {t:"“Lay out a menu on a four-column grid in 20 minutes; every block on an edge.”", b:0, why:"It has one part, a time limit and a check."},
        {t:"“Get better at layout.”", b:1, why:"It has no task, no time limit and no check."},
        {t:"“Recolor a poster with one hue; all text 4.5 : 1 or more.”", b:0, why:"It is a specific task with a measurable check."},
        {t:"“Be more creative.”", b:1, why:"It gives nothing to do or check."},
        {t:"“Look at nice posters.”", b:1, why:"Looking without a question or a check isn’t practice."}]},
      {id:"d1u15-l9-x2", after:1, type:"mcq", q:"What makes practice “purposeful”, as the Articulation track described it?", options:[
        {t:"A clear goal, just past what is easy, with feedback", ok:true, why:"This lesson’s short version names these three features: a clear goal, a little beyond what is easy, and feedback."},
        {t:"Many hours, in any way, until you reach 10,000", why:"The number of hours matters less than the kind of practice."},
        {t:"Practice only with a paid teacher who plans every session for you", why:"Purposeful practice can be planned by yourself."},
        {t:"Repeating what you already do well", why:"That stays inside your comfort zone."}]},
      {id:"d1u15-l9-x3", after:4, type:"match", q:"Match each critique group rule with why it helps.", pairs:[
        ["The designer says the brief first","Feedback can be judged against the brief","Without the brief, people judge by taste."],
        ["The same format each time","People know what to expect, and feedback stays useful","A format keeps feedback specific."],
        ["Feedback is about the work, not the person","People feel safe to show unfinished work","Safety keeps the group going."],
        ["One person keeps time","Everyone gets a turn","Groups often run long on the first piece."]]},
      {id:"d1u15-l9-x4", after:5, type:"mcq", q:"Yusuf rebuilt a famous poster in the lab as a copy study. What may he do with it?", options:[
        {t:"Keep it in his private notes, for learning", ok:true, why:"A copy study is for learning only."},
        {t:"Post it online with credit to the designer", why:"Credit doesn’t make it his to publish."},
        {t:"Put it in his portfolio as his own work", why:"That presents someone else’s design as his."},
        {t:"Sell prints, if he changes the colors", why:"A recolored copy is still a copy."}]},
      {id:"d1u15-l9-x5", after:5, type:"mcq", q:"Franklin’s method of learning to write and a museum copyist program share one idea. Which?", options:[
        {t:"Rebuild good work, then compare to find what you missed", ok:true, why:"Copying reveals decisions that looking alone can’t."},
        {t:"Copies are as valuable as the originals", why:"Neither says that; the value is in learning."},
        {t:"Copying is the only way to learn", why:"It is one useful method among several."},
        {t:"Copies should be published, so that other people can see how skilled you are", why:"Copyists study; they don’t present copies as their own work."}]},
      {id:"d1u15-l9-x6", after:8, type:"mcq", q:"Which habit makes following design communities more useful?", options:[
        {t:"Save examples with their source and the designer’s name", ok:true, why:"You can find them again, credit them, and learn who made them."},
        {t:"Follow as many accounts as possible and scroll every evening", why:"Quantity without a question rarely teaches much."},
        {t:"Only follow designers from your own country", why:"Unit 2 showed how much you learn from other traditions."},
        {t:"Never give feedback, only take it", why:"Giving feedback sharpens your own eye and builds the community."}]},
      {id:"d1u15-l9-x7", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="140" stroke-width="1.5"/><text class="s" x="16" y="42" font-weight="bold">My portfolio</text><rect class="d-gold" x="16" y="52" width="60" height="80" stroke-width="1"/><text class="s" x="84" y="72">A copy of</text><text class="s" x="84" y="88">a famous</text><text class="s" x="84" y="104">poster, with</text><text class="s" x="84" y="120">credit</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-panel" x="182" y="24" width="150" height="140" stroke-width="1.5"/><text class="s" x="190" y="42" font-weight="bold">My private notes</text><rect class="d-gold" x="190" y="52" width="60" height="80" stroke-width="1"/><text class="s" x="258" y="72">Copy study:</text><text class="s" x="258" y="88">3 things I</text><text class="s" x="258" y="104">discovered</text></svg>', alt:"Two places for a copy study. A: a page titled My portfolio showing a copy of a famous poster, with credit. B: a page titled My private notes showing the copy study and three things discovered.", q:"Where does a copy study belong?", options:[
        {t:"A", why:"A portfolio shows your own work; a copy, even with credit, isn’t."},
        {t:"B", ok:true, why:"It belongs in private notes, as a learning record."}]},
      {id:"d1u15-l9-x8", after:9, type:"mcq", fig:'<svg viewBox="0 0 340 140"><text x="8" y="16" font-weight="bold">A</text><g stroke-width="1"><rect class="d-gold" x="8" y="30" width="18" height="18"/><rect class="d-gold" x="48" y="30" width="18" height="18"/><rect class="d-gold" x="88" y="30" width="18" height="18"/><rect class="d-gold" x="128" y="30" width="18" height="18"/><rect class="d-gold" x="28" y="70" width="18" height="18"/><rect class="d-gold" x="68" y="70" width="18" height="18"/><rect class="d-gold" x="108" y="70" width="18" height="18"/></g><text class="s" x="80" y="118" text-anchor="middle">20 min, 2–3 times a week</text><text x="182" y="16" font-weight="bold">B</text><rect class="d-rose" x="200" y="30" width="110" height="58" stroke-width="1"/><text class="s" x="255" y="118" text-anchor="middle">one 5-hour session a month</text></svg>', alt:"Two practice plans. A: seven small squares spread over the weeks, labeled 20 minutes, 2 to 3 times a week. B: one big block labeled one 5-hour session a month.", q:"Which plan is more likely to keep a design skill growing?", options:[
        {t:"A", ok:true, why:"Short, regular sessions are easier to keep up and give more fresh starts."},
        {t:"B", why:"Rare long sessions are hard to keep, and there are weeks without any practice."}]}
    ],
    apply:{intro:"Start your plan this week. You can do these at any time and come back to the lesson later.", tasks:[
      {t:"Do one practice brief", how:["Pick one of your practice briefs and do it, with a timer.","Write one line in your practice log."]},
      {t:"Invite one person", how:["Ask one or two people who make things to swap designs every two weeks.","Agree on a format, such as I like, I wish, what if."]},
      {t:"Reflect", how:["Which of the four tools will you use first?","What is one thing you made in this track that you are proud of, and why?"]}
    ], proof:"Three practice briefs, a copy study kept in private notes with three discoveries and one thumbnail of your own, a four-week plan, and a final 20-minute poster compared with your starting poster."}
  },
  ],
  cpBank:[
    {id:"d1u15-cp01", lesson:"d1u15-l1", level:2, q:"A reviewer writes: “The date line is 3.2 : 1 at 10 pt.” Which rubric part and level does this point to, if nothing else in that part is wrong?", options:[
      {t:"Color and contrast, level 1: some text fails the check", ok:true, why:"Normal text needs 4.5 : 1, so this text fails."},
      {t:"Type, level 2: the text is a little small", why:"The note is about contrast, not size."},
      {t:"Color and contrast, level 3: 3 : 1 is enough for any text", why:"3 : 1 is only for large text; 10 pt is normal text."},
      {t:"Craft, level 2: a small slip", why:"Failing contrast is more than a craft slip."}]},
    {id:"d1u15-cp02", lesson:"d1u15-l2", level:2, q:"Which set of three projects shows the most range for this capstone?", options:[
      {t:"A library poster, a café mark and card, and three posts", ok:true, why:"It covers print, identity and social: three kinds of skill."},
      {t:"Three posters for three different events", why:"Three of one kind show one skill."},
      {t:"Three logos for three invented stores", why:"Again, it shows only one kind."},
      {t:"One large brand identity with forty different applications", why:"It is too big to finish, and it is only one project."}]},
    {id:"d1u15-cp03", lesson:"d1u15-l3", level:2, q:"Kofi’s brief says the real problem is people who think board games are for experts. Where should “No experience needed” go in the fact order?", options:[
      {t:"Near the top, right after the event name", ok:true, why:"It answers the brief’s real problem."},
      {t:"At the very bottom, with the web address", why:"Then it would be the last thing anyone reads."},
      {t:"Nowhere: it isn’t a fact", why:"It is a key message for this audience."},
      {t:"On a separate poster", why:"It belongs on this one."}]},
    {id:"d1u15-cp04", lesson:"d1u15-l10", level:2, q:"Kemal’s tester missed the date. His plan has four changes, and the first is “try a new typeface”. What is wrong with the plan?", options:[
      {t:"It ignores the test’s finding, and has too many changes", ok:true, why:"Start with the evidence, and keep to three changes or fewer."},
      {t:"Nothing: new typefaces always help", why:"No evidence points to the typeface."},
      {t:"It should have ten changes instead of four, to be more thorough", why:"More changes hide which one helped."},
      {t:"He should ignore the tester", why:"The test found a real problem."}]},
    {id:"d1u15-cp05", lesson:"d1u15-l4", level:2, q:"A mark has fine lines and a small word inside a circle. What will its small test most likely show?", options:[
      {t:"The lines and the word disappear at about 1 cm", ok:true, why:"Fine details don’t survive small sizes."},
      {t:"It gets clearer when smaller", why:"Details get harder to see, not easier."},
      {t:"The colors change", why:"The small test is about shape and detail."},
      {t:"Nothing: circles always work small", why:"The details inside are the problem."}]},
    {id:"d1u15-cp06", lesson:"d1u15-l11", level:2, q:"A brand’s night blue on cream is 13.13 : 1 and amber on cream is 1.99 : 1. Which use follows the rules?", options:[
      {t:"Night-blue text on cream, with an amber moon shape", ok:true, why:"The text pair passes; the amber is a shape, not text."},
      {t:"Amber headlines on cream, as long as they are very large", why:"1.99 : 1 fails even for large text."},
      {t:"Amber body text, if it is bold", why:"Bold doesn’t fix the ratio."},
      {t:"Cream text on amber", why:"That is the same low ratio, 1.99 : 1."}]},
    {id:"d1u15-cp07", lesson:"d1u15-l5", level:2, q:"Which list is made of set rules, things that stay the same across a set?", options:[
      {t:"Margin, mark position, typefaces and color roles", ok:true, why:"These keep a set looking like one family."},
      {t:"The words, the picture and the format", why:"These change from piece to piece."},
      {t:"The date of posting and the number of likes", why:"These are not design rules."},
      {t:"A different typeface in every post", why:"That breaks the family."}]},
    {id:"d1u15-cp08", lesson:"d1u15-l12", level:2, q:"How should you make a story version of your finished square post?", options:[
      {t:"Change the format, then rearrange, keeping the set rules", ok:true, why:"Adapt, don’t shrink."},
      {t:"Shrink the square into the middle of the story", why:"That leaves empty bands and tiny text."},
      {t:"Start again from a blank page, with new colors for the new format", why:"That loses the set rules."},
      {t:"Stretch the square to the story’s height", why:"Stretching distorts everything."}]},
    {id:"d1u15-cp09", lesson:"d1u15-l6", level:2, q:"Which sentence belongs in the process part of a case study?", options:[
      {t:"“After a test, I moved the date into the band, because the tester missed it.”", ok:true, why:"It gives a decision, its reason and its evidence."},
      {t:"“I have always loved design.”", why:"It is about the designer, not the project."},
      {t:"“Sales went up a lot in the weeks after my new poster went up in the café window.”", why:"It is an unsupported result."},
      {t:"“Here is the final poster.”", why:"That is the result, without a decision."}]},
    {id:"d1u15-cp10", lesson:"d1u15-l7", level:2, q:"Which About line is safe for a public portfolio?", options:[
      {t:"“I design posters and identities. Contact: the form below.”", ok:true, why:"It is about the work, with a safe contact."},
      {t:"“I live at 22 Birch Road, and I’m usually home after 6 p.m. on weekdays.”", why:"Address and routine are private."},
      {t:"“Call my personal number any time.”", why:"Use a design email or form instead."},
      {t:"“Born March 14; here is my ID card.”", why:"Never share these publicly."}]},
    {id:"d1u15-cp11", lesson:"d1u15-l8", level:2, q:"For the whole-track before-and-after, why is the task timed at about 20 minutes?", options:[
      {t:"The Unit 1 task also took about 20 minutes", ok:true, why:"The same conditions keep it fair."},
      {t:"Because 20 minutes is the best time for any design", why:"Projects take hours; the time matches Unit 1."},
      {t:"Because the lab closes after 20 minutes", why:"The lab has no time limit."},
      {t:"To make the new flyer look worse", why:"The aim is fairness."}]},
    {id:"d1u15-cp12", lesson:"d1u15-l9", level:2, q:"Which weekly plan best keeps a design skill growing?", options:[
      {t:"Two 20-minute practice briefs and a critique every two weeks", ok:true, why:"It gives short, focused practice with regular feedback."},
      {t:"Scrolling through design accounts for an hour every night before bed", why:"Looking without a goal or a check isn’t practice."},
      {t:"Waiting for a big paid project", why:"Big paid projects are too rare to build habits."},
      {t:"Copying famous posters and posting them", why:"Copies are for private study only."}]}
  ],
  codex:[
    {id:"design-capstone-rubric", title:"A rubric for any design", aka:["design rubric","eight-part rubric","self-review","Strong, Developing, Not yet"], tags:["critique","portfolio"],
      summary:"Eight parts and three levels for judging any design yourself, with evidence.",
      levels:{
        starter:["A rubric is a list of the parts of good work, with a description of each level. Instead of “I like it” or “it’s messy”, it asks questions anyone can check: can someone say what this is after five seconds? Does all the text pass the contrast check?","The Visual Design track uses eight parts: purpose and audience; hierarchy and composition; type; color and contrast; layout and alignment; images and graphics; accessibility; and craft and consistency. Each part has three levels: **3 Strong**, **2 Developing** and **1 Not yet**.",{key:"Write the evidence first, then choose the level. Fix any 1 before anything else."}],
        builder:["Use the rubric in short looks, two or three parts at a time. Look 1: purpose and hierarchy, with a five-second test and the squint test. Look 2: type, color and layout, with the lab’s contrast check and the grid. Look 3: images, accessibility and craft, at full size from the real viewing distance, with a gray test and reading every word aloud.","Read the result as a profile, not a total. Two designs with the same total can need very different fixes. A design is ready for a portfolio when no part is at 1 and most parts are at 3.",{table:[["Part","A quick check"],["Purpose and audience","Five-second test: what is it, what should you do?"],["Hierarchy","Squint test: first, second, third"],["Type","Count typefaces and sizes; body size; line length"],["Color and contrast","Every text block shows ✓; 4.5 : 1 for normal text"],["Layout","Grid on; count the left edges; even gaps"],["Images","Each one does a job, is sharp and is licensed"],["Accessibility","Not color alone; tap targets; alt text"],["Craft","Typos, repeated styles, right format"]]}],
        pro:["The rubric is analytic: it gives each criterion its own level, so it points to the next fix. Descriptors are written as things you can see or measure, which makes self-review more reliable and lets two people compare their judgments. When your levels and another person’s often differ, look at the evidence together; this calibration improves your eye faster than scoring alone.","Some numbers in the rubric come from standards: WCAG 2.2 level AA asks for 4.5 : 1 contrast for normal text, 3 : 1 for large text and for key parts of graphics, and a minimum target size of 24 × 24 CSS pixels (with exceptions). Others are guidelines from typography, such as about 45–75 characters per line and line height of about 1.3–1.5 for body text. Treat guidelines as starting points, and test with people."]},
      related:["design-critique-method","critique-formats","wcag-color-contrast","visual-hierarchy-guide"], sources:[{t:"W3C: Web Content Accessibility Guidelines (WCAG) 2.2", url:"https://www.w3.org/TR/WCAG22/"},{t:"Butterick’s Practical Typography: Summary of key rules", url:"https://practicaltypography.com/summary-of-key-rules.html"}], checked:"2026-12"},
    {id:"choosing-portfolio-projects", title:"Choosing portfolio projects", aka:["concept project","curation","project test","portfolio range"], tags:["portfolio"],
      summary:"How to choose a few projects that show range, sized so you can finish them, with honest labels.",
      levels:{
        starter:["A first portfolio needs only a few projects, if each one is finished and shows a different skill. In this track: a poster, a small identity, and a screen or social set.","Projects can be real (a poster for your club) or invented (a **concept project**). Concept work is normal, as long as you label it as a concept.",{key:"Three finished projects that show range beat ten quick pieces."}],
        builder:["Start with an inventory: list every design need you can think of, mark its kind, and note whether it is real or a concept and who it is for. Then test the best candidates with six questions: Is there an audience? Do you have the facts? Can you make it with your tools? Does it show a different skill? Do you care enough to revise it twice? Can you show it publicly?","Size each project so you can finish it: one poster; a mark, palette, type and one application; three posts or two screens. Put extra ideas on a “later” list to avoid scope creep."],
        pro:["Curation is a design decision: readers remember your strongest and weakest pieces, so leave out work that weakens the set. Avoid presenting invented work as real client work, and avoid using real companies’ names and logos in concept projects, which can mislead and raise trademark issues. Avoid unpaid speculative work for real businesses. For real clients, get written permission to show the work, and respect any timing or confidentiality limits."]},
      related:["design-brief-guide","clients-and-briefs","trademarks-originality"], checked:"2026-12"},
    {id:"capstone-design-projects", title:"Capstone projects: poster, identity, screens", aka:["capstone","portfolio projects","revision round"], tags:["portfolio","process"],
      summary:"The steps every capstone project follows, from brief to finished file.",
      levels:{
        starter:["Each capstone project follows the same steps: read the brief, plan, sketch thumbnails, build two directions, review with the rubric, revise, and finish. Save a named version at each step, so you can compare and go back.",{key:"Plan, sketch, build big to small, review, revise, finish."}],
        builder:["**Poster:** list the facts in order of importance; draw six thumbnails in two directions; build both roughs; review after a break with a five-second test and a test print; plan up to three changes; make them one at a time; export.","**Identity:** start with brand attributes and a concept sentence; sketch twelve marks; test them small, in one color and in a circle; check for look-alikes; build three on a grid; then a palette with roles, one or two typefaces, and one application such as a business card; write a mini guide.","**Screen or social set:** write set rules (what stays the same); sketch at real proportions; build the first piece carefully as the template; adapt it to the other formats or screens; check the set against its rules; test with a person; write alt text."],
        pro:["A revision round is: score with evidence, choose up to three changes (any 1 first), make them one at a time, score again. Fewer changes per round make cause and effect clear. A set is reviewed twice: each piece with the rubric, and the whole set against its rules, because rules break between pieces even when each piece looks fine alone. Optional desktop routes, such as Inkscape for scalable marks and print PDFs or Penpot for clickable screen prototypes, extend the same process."]},
      related:["design-process-loop","version-control-design","identity-systems","social-formats-safe-zones","app-screen-practice"], checked:"2026-12"},
    {id:"design-case-studies", title:"Writing design case studies", aka:["case study","process work","design rationale","portfolio write-up"], tags:["portfolio","writing"],
      summary:"The short, honest story of one project: brief, role, key decisions with images, result and learning.",
      levels:{
        starter:["A case study tells a stranger what the job was, how you thought, and whether it worked. It has six parts: a title and one line, the brief, your role and tools, the process, the result, and what you learned. About 300 to 600 words and four to eight images is enough.",{key:"The images show the work; the words explain the decisions."}],
        builder:["Choose three or four process images: your plan, your thumbnails, your two directions, and a before-and-after. Give each a caption that says what changed and why, linked to the brief or a test.","Write in the first person, in plain words, with the six parts as headings. End with something you learned or would change."],
        pro:["Trust is everything. Label concept projects. Claim only results you observed (“three of three testers found the time from three meters”), and report other people’s comments as their views. Credit collaborators, images and fonts, say if you used AI tools, and never include a client’s private information. A short, honest weakness in the last section makes the rest more believable."]},
      related:["presenting-design-work","reuse-in-design","design-critique-method"], checked:"2026-12"},
    {id:"building-a-design-portfolio", title:"Building a portfolio with free tools", aka:["portfolio PDF","portfolio site","Behance","Google Slides","GitHub Pages"], tags:["portfolio","tools"],
      summary:"What goes in a small portfolio, in what order, and three free ways to share it.",
      levels:{
        starter:["A small portfolio has a cover, your projects with the strongest first, an optional before-and-after, and a short About page with a safe way to contact you.","Three free ways to share it: a PDF, a page on a portfolio site, or a simple website.",{key:"Start with a PDF. It works everywhere, and the pages can go online later."}],
        builder:["**PDF:** export each page as an image, put one image per slide in a free slides app such as Google Slides or LibreOffice Impress, and export as PDF. Penpot can also export boards as PDF. Check it on a phone, and check the file size.","**Portfolio site:** Behance, run by Adobe, says participation is free with no limit on projects. Other sites often have free plans with limits; read them before you build.","**Website:** a free builder such as Google Sites, or a simple HTML page published with GitHub Pages."],
        pro:["Treat the portfolio as a design: one page size, the same layout for every project, one caption style, strong contrast. For accessibility, add alt text to images where your tool allows it and export a tagged PDF where possible. Ask one person to look before you share widely, and decide how public each version should be: a PDF sent to one course is different from a public page."]},
      related:["portfolio-privacy","pdf-export","github-pages","hosting-options"], sources:[{t:"Behance Help Center: Is Behance free?", url:"https://help.behance.net/hc/en-us/articles/204483894"}], checked:"2026-12"},
    {id:"portfolio-privacy", title:"Privacy in a design portfolio", aka:["NDA","confidential client work","redaction","personal details","photo location"], tags:["portfolio","privacy"],
      summary:"How to keep clients’ confidential work and your own personal details out of a public portfolio.",
      levels:{
        starter:["A portfolio is public, and anyone can copy it. Share what people need to contact you, and nothing more: no home address, personal phone number, date of birth or ID numbers. Use a separate design email or a contact form.","Real client work needs the client’s permission before you show it.",{key:"Ask before you show; share a contact, not your private life."}],
        builder:["**Other people’s work:** get written permission; follow any non-disclosure agreement; wait until the work is public; replace or cover private details (redaction) and say that you changed them; never show internal emails, quotes or customer data.","**Your details:** check photos for house numbers, street signs, car plates, mail and screens; turn off or remove location data in phone photos; ask people before showing them in photos, and ask a parent for children."],
        pro:["If a client says no, describe your role in words or make a concept project that shows the same skills. Remember that some clients’ information is sensitive by law, such as health or financial records, so a single visible list can be a serious breach. Keep a record of each permission, and revisit old portfolio pages from time to time: something safe to share last year may not be now."]},
      related:["location-privacy","building-a-design-portfolio","clients-and-briefs"], checked:"2026-12"},
    {id:"design-track-before-after", title:"Before and after: comparing your work fairly", aka:["before and after","blind comparison","fair comparison"], tags:["portfolio","self-review"],
      summary:"How to repeat an early task fairly and compare the two versions honestly.",
      levels:{
        starter:["Redoing your first task at the end of a course shows how far you have come, if the comparison is fair: the same brief, the same time limit, the same checklist, and no peeking at your first version.",{key:"Change only one thing: you."}],
        builder:["After the task, score both versions with the full rubric, the old one first. Then ask someone to choose between the two without knowing which is newer: a blind comparison. Write a short caption with the conditions, the biggest changes with evidence, and one thing that didn’t change."],
        pro:["Short timed tasks show habits, not your best work; your projects show more. A small difference is useful information: the parts that didn’t move are where practice should go next. In the Design Lab, work is saved on the device where it was made, so compare across devices with screenshots."]},
      related:["design-capstone-rubric","self-review-speaking"], checked:"2026-12"},
    {id:"keeping-design-skills", title:"Keeping your design skills growing", aka:["practice brief","critique group","copy study","master copy","design communities"], tags:["practice","community"],
      summary:"Practice briefs, critique groups, copy studies and communities: four ways to keep improving.",
      levels:{
        starter:["Design skills grow with short, focused practice and feedback. Four tools help: **practice briefs** (tiny timed tasks on one weak part), a **critique group** (a few people who swap feedback regularly), **copy studies** (rebuilding work you admire, for learning only) and **design communities**.",{key:"15 to 30 minutes, two or three times a week, with one goal and one check."}],
        builder:["A practice brief names one rubric part, a task with a time limit and a way to check it. Log each session in one line.","A critique group works best with three to six people, a regular rhythm, the same format each time, the brief stated first, and feedback about the work, not the person.","A copy study means rebuilding a design closely to discover its grid, sizes and spacing. Keep it private: never publish, sell or show it as your own, even with credit. Old public-domain posters from library and museum collections are good subjects; check each item’s rights statement."],
        pro:["The research on practice is summarized in the Articulation track ({{keeping-speaking-skills|keeping your skills growing}}). Copying to learn has a long history: Benjamin Franklin describes rewriting essays from *The Spectator* from notes and comparing them with the originals, and the National Gallery of Art in Washington, D.C., planned its copyist program before it opened in 1941 and says it has issued more than 8,000 permits. Follow communities with a question in mind, save examples with their source, give feedback as well as take it, and seek out designers from many traditions and writing systems."]},
      related:["keeping-speaking-skills","critique-formats","running-a-critique","respectful-borrowing"], sources:[{t:"National Gallery of Art: Copyist Program", url:"https://www.nga.gov/employment-opportunities/copyist"},{t:"Project Gutenberg: Franklin’s Autobiography", url:"https://www.gutenberg.org/ebooks/36151"}], checked:"2026-12"}
  ],
  terms:[
    {id:"design-portfolio", term:"Design portfolio", def:"A small collection of your best design work, with enough explanation that a stranger understands it. It can be a PDF, a web page or a folder of prints.", codex:"building-a-design-portfolio"},
    {id:"capstone-project", term:"Capstone project", def:"A final project that pulls together the skills of a whole course. In this track there are three: a poster, a small identity, and a screen or social set.", codex:"capstone-design-projects"},
    {id:"concept-project", term:"Concept project", def:"Design work for an invented client or a self-chosen brief, shown as practice. It is normal in a first portfolio, as long as it is labeled as a concept.", codex:"choosing-portfolio-projects"},
    {id:"portfolio-curation", term:"Curation (portfolio)", def:"Choosing which work to show and in what order, and leaving the rest out. A few strong pieces usually beat many mixed ones.", codex:"choosing-portfolio-projects"},
    {id:"process-work", term:"Process work", def:"The images that show how a design was made: plans, thumbnails, rough versions, tests and before-and-afters.", codex:"design-case-studies"},
    {id:"design-case-study", term:"Design case study", def:"The short story of one project for people who don’t know it: the brief, your role, the key decisions with images, the result and what you learned.", codex:"design-case-studies"},
    {id:"portfolio-site", term:"Portfolio site", def:"A website, or a page on a portfolio-sharing service, that shows a designer’s work online.", codex:"building-a-design-portfolio"},
    {id:"portfolio-pdf", term:"Portfolio PDF", def:"A portfolio saved as one PDF file, with one page per image or case study. It opens the same on most devices and is easy to email or print.", codex:"building-a-design-portfolio"},
    {id:"non-disclosure-agreement", term:"Non-disclosure agreement (NDA)", def:"A written promise not to share certain information, such as a client’s plans. If you signed one, it may limit what you can show in a portfolio.", codex:"portfolio-privacy"},
    {id:"redaction", term:"Redaction", def:"Hiding or replacing private details, such as names, numbers or prices, before a document or design is shown to others.", codex:"portfolio-privacy"},
    {id:"master-copy", term:"Copy study (master copy)", def:"Rebuilding a design or artwork you admire as closely as you can, to learn its decisions. It is for private study only, never for publishing.", codex:"keeping-design-skills"},
    {id:"critique-group", term:"Critique group", def:"A few people who meet regularly, in person or online, to give each other feedback on their work using a clear format.", codex:"keeping-design-skills"},
    {id:"practice-brief", term:"Practice brief", def:"A tiny brief you set yourself: one skill to improve, a time limit of about 15 to 30 minutes, and a way to check the result.", codex:"keeping-design-skills"}
  ],
  bank:[
    {id:"d1u15-q01", lesson:"d1u15-l1", level:1, q:"How many levels does each part of the track’s design rubric have?", options:[
      {t:"Three: Strong, Developing, Not yet", ok:true, why:"Three levels are enough to judge your own work clearly."},
      {t:"Two: pass or fail", why:"That is a checklist, not this rubric."},
      {t:"Five, from 0 to 4", why:"Some teaching rubrics use five; this one uses three."},
      {t:"Ten, one for each unit", why:"The rubric has eight parts with three levels each."}]},
    {id:"d1u15-q02", lesson:"d1u15-l1", level:2, q:"Kalinda’s poster: in a five-second test, her tester says “It’s a market… I don’t know when.” Every fact is on the poster. Which level fits purpose and audience?", options:[
      {t:"2: the tester gets what it is, but not when", ok:true, why:"That matches the level 2 descriptor."},
      {t:"3, Strong: every fact is on the poster", why:"Level 3 also needs the tester to get what it is and what to do."},
      {t:"1, Not yet: the tester missed something", why:"Level 1 is when the tester can’t say what it is at all."},
      {t:"No level yet, because one tester isn’t enough evidence to score", why:"One tester is enough for evidence; more testers make it stronger."}]},
    {id:"d1u15-q03", lesson:"d1u15-l1", level:1, q:"Which rubric part does “all text shows at least 4.5 : 1 against its background” belong to?", options:[
      {t:"Color and contrast", ok:true, why:"WCAG’s contrast ratio is part 4."},
      {t:"Type", why:"Type covers typefaces, sizes, line length and spacing."},
      {t:"Craft and consistency", why:"Craft covers typos, repeated styles and export."},
      {t:"Purpose and audience", why:"That part is about the message getting through."}]},
    {id:"d1u15-q04", lesson:"d1u15-l1", level:3, q:"Tunde scores his menu: one part at 1 (prices fail contrast), all others at 3. His friend’s menu has every part at 2. Who has less work to do before the menu is portfolio-ready, and why?", options:[
      {t:"Tunde: one fix makes every part a 3", ok:true, why:"Any 1 must be fixed first, but after one change Tunde’s profile is all 3s."},
      {t:"The friend, because no part is at 1", why:"No 1 is good, but every part of the friend’s menu still needs work to reach 3."},
      {t:"They are equal, because both have work to do", why:"The amount and kind of work differ a lot."},
      {t:"Neither: a menu can’t be scored with this rubric", why:"The rubric works for any design."}]},
    {id:"d1u15-q05", lesson:"d1u15-l1", level:2, q:"Which note is evidence for the layout and alignment part?", options:[
      {t:"“The text blocks start at four different left edges.”", ok:true, why:"It is something you can point to and count."},
      {t:"“It feels a bit off.”", why:"It is a feeling, not evidence."},
      {t:"“I like the colors.”", why:"It is taste, and it is about color, not layout."},
      {t:"“It looks professional enough to use.”", why:"It is a judgment without anything to point to."}]},
    {id:"d1u15-q06", lesson:"d1u15-l1", level:2, q:"Why does the lesson advise taking a break before reviewing your own design?", options:[
      {t:"Right after making it, you see what you meant, not what is there", ok:true, why:"Time away helps you see the page as a stranger would."},
      {t:"The lab needs time to save the design", why:"Saving takes a moment, not a day."},
      {t:"Rubrics only give correct results on designs that are older than one day", why:"The rubric works any time; the break helps you."},
      {t:"Contrast ratios change after a day", why:"Ratios come from the colors and never change."}]},
    {id:"d1u15-q07", lesson:"d1u15-l2", level:1, q:"What is a concept project?", options:[
      {t:"Work for an invented or self-chosen brief, labeled as a concept", ok:true, why:"It is normal and respected in a first portfolio."},
      {t:"A project for a famous brand, done without asking", why:"That would mislead people and may break trademark law."},
      {t:"An unfinished project that only has the first few rough sketches in it", why:"Concept projects are finished; the client is invented."},
      {t:"Unpaid work for a real business in the hope of being paid later", why:"That is spec work."}]},
    {id:"d1u15-q08", lesson:"d1u15-l2", level:2, q:"Nikolai has a real club poster, a real club logo and an invented bookstore logo. Which set of three projects best fits the capstone?", options:[
      {t:"The club poster, one of the logos, and a screen or social set", ok:true, why:"One project of each kind shows range."},
      {t:"The two logos and the poster", why:"That gives two identities and no screen or social set, so it shows less range."},
      {t:"Only the poster, done three times in different colors", why:"Three versions of one piece show one skill."},
      {t:"All three of them, plus seven quick sketches to make the portfolio look fuller", why:"Curation means fewer, stronger pieces."}]},
    {id:"d1u15-q09", lesson:"d1u15-l2", level:2, q:"Which project is sized right for project 2 in this unit?", options:[
      {t:"A mark, a palette, one or two typefaces and a business card", ok:true, why:"That is the small identity the unit asks for."},
      {t:"A full brand with signs, uniforms, vans, a website and an app", why:"That is months of work."},
      {t:"Only a color palette", why:"An identity needs a mark, type and an application too."},
      {t:"A mark drawn quickly, with no colors or type", why:"That is too little: the project includes color, type and one application."}]},
    {id:"d1u15-q10", lesson:"d1u15-l2", level:1, q:"Which question in the six-question project test checks that a project can be shown in public?", options:[
      {t:"Privacy", ok:true, why:"It asks whether the work contains private or client information."},
      {t:"Range", why:"Range asks whether it shows a different skill."},
      {t:"Audience", why:"Audience asks whether there is a clear audience."},
      {t:"Tools", why:"Tools asks whether you can make it."}]},
    {id:"d1u15-q11", lesson:"d1u15-l2", level:3, q:"Fatma wants to design “a new identity for a famous coffee chain” as a concept project, using the chain’s real name. What is the best advice?", options:[
      {t:"Invent a coffee business instead, and label the project as a concept", ok:true, why:"It shows the same skills without misleading anyone or using a real brand."},
      {t:"Go ahead with the real name, as long as she adds a small note at the very end", why:"Using a real brand as if it were a client can still mislead and raise trademark issues."},
      {t:"Go ahead, because famous brands like free ideas", why:"That is unrequested work using someone else’s brand."},
      {t:"Do it as spec work and send it to the chain", why:"Spec work has the risks Unit 14 explained."}]},
    {id:"d1u15-q12", lesson:"d1u15-l2", level:2, q:"Your project keeps growing: first a poster, now a poster, three posts and a banner. What does the lesson suggest?", options:[
      {t:"Finish the poster; put the extra pieces on a “later” list", ok:true, why:"A small finished project beats a big unfinished one."},
      {t:"Do everything at once, so the project looks bigger", why:"That is scope creep, and it risks finishing nothing."},
      {t:"Stop the project and choose a smaller one", why:"No need: keep the original size and park the extras."},
      {t:"Ask the Design Lab to make all the extra pieces automatically from the poster", why:"The lab doesn’t generate designs."}]},
    {id:"d1u15-q13", lesson:"d1u15-l3", level:1, q:"What should you write first when you start a poster from a brief?", options:[
      {t:"Purpose, audience, message, and the facts in order", ok:true, why:"The fact order becomes the hierarchy."},
      {t:"The color palette", why:"Color comes much later."},
      {t:"The file name for the export", why:"It is useful at the end, not at the start."},
      {t:"A list of typefaces you might like to try for the title", why:"Type comes after the plan."}]},
    {id:"d1u15-q14", lesson:"d1u15-l3", level:2, q:"Lerato draws two thumbnails: the same layout, once in red and once in blue. What is the problem?", options:[
      {t:"They are one idea in two colors, not two directions", ok:true, why:"Directions differ in how they get attention, not only in color."},
      {t:"Thumbnails must always be in black and white", why:"Color is allowed; the issue is that the idea is the same."},
      {t:"Two thumbnails are too many", why:"The lesson asks for six."},
      {t:"Red and blue never work together", why:"The colors aren’t the problem."}]},
    {id:"d1u15-q15", lesson:"d1u15-l3", level:1, q:"Which is the right order for building a poster in the lab?", options:[
      {t:"Page and grid, main message, groups, color and pictures, checks", ok:true, why:"From the biggest decisions to the smallest."},
      {t:"Color, pictures, then the words", why:"Structure comes before color and pictures."},
      {t:"Checks first, then everything else", why:"You can only check what you have built."},
      {t:"Small details first, then the groups, and the main message last of all", why:"The main message comes before details."}]},
    {id:"d1u15-q16", lesson:"d1u15-l3", level:2, q:"Why look at three or four similar posters before sketching?", options:[
      {t:"To see what blends in, and choose what to do differently", ok:true, why:"A quick audit helps your poster stand out."},
      {t:"To find the best one and copy its layout as closely as possible", why:"An audit looks for patterns, not a design to copy."},
      {t:"Because the client requires it", why:"It is for you, not the client."},
      {t:"To find a typeface to download", why:"That isn’t the purpose."}]},
    {id:"d1u15-q17", lesson:"d1u15-l3", level:2, q:"The library’s printer can’t print to the edge. Where should Mehmet keep the poster’s text?", options:[
      {t:"Inside the margins, at least about 5 mm from the edge", ok:true, why:"The printer leaves an unprinted border."},
      {t:"Right up to the edge, for a bold look", why:"It would be cut off or missing."},
      {t:"Only in the center third of the page", why:"There is no such rule; the margins are what matter."},
      {t:"In a 3 mm bleed area around the outside edge of the whole page", why:"Bleed is for trimmed prints; this printer can’t print there at all."}]},
    {id:"d1u15-q18", lesson:"d1u15-l3", level:3, q:"Direction A leads with a huge title; direction B leads with big game-piece shapes. The brief says the name and “no experience needed” matter most. How should the designer choose?", options:[
      {t:"The one where the name and that line lead in a squint test", ok:true, why:"The brief’s fact order is the test."},
      {t:"Choose the one that took longer to build", why:"Effort isn’t a reason."},
      {t:"Choose B, because pictures always beat words", why:"Pictures don’t win when the brief needs words first."},
      {t:"Ask the client to choose between them, without giving any reasons", why:"A choice with a reason from the brief is stronger."}]},
    {id:"d1u15-q19", lesson:"d1u15-l10", level:1, q:"What is a five-second test?", options:[
      {t:"Show it for five seconds, then ask what it is and what to do", ok:true, why:"It checks whether the main message gets through."},
      {t:"Design something in five seconds", why:"It is a test of the design, not of speed."},
      {t:"Check five rubric parts in one look", why:"The rubric is checked in short looks, two or three parts each."},
      {t:"Look at the poster from five meters away to check the size of the text", why:"That is a distance test."}]},
    {id:"d1u15-q20", lesson:"d1u15-l10", level:2, q:"Sofia’s score sheet shows one 1 and four 2s. How many changes should her first revision round include?", options:[
      {t:"Up to three, starting with the 1", ok:true, why:"Make a few changes per round, the most important first."},
      {t:"All five at once", why:"Too many changes hide which one helped."},
      {t:"None: a poster with one 1 should be started again", why:"Revision is usually faster than starting again."},
      {t:"Only the easiest 2", why:"Any 1 comes first."}]},
    {id:"d1u15-q21", lesson:"d1u15-l10", level:2, q:"Why make changes one at a time and check after each?", options:[
      {t:"To see which change helped, and what got worse", ok:true, why:"A bigger date, for example, can crowd the margin."},
      {t:"Because the lab can only undo one step", why:"The lab has undo and saved versions."},
      {t:"To make the project take longer", why:"It saves time by avoiding hidden problems."},
      {t:"Because each change needs to be saved in a new, separate file", why:"Versions are saved in the same task."}]},
    {id:"d1u15-q22", lesson:"d1u15-l10", level:1, q:"Why read every word of a poster aloud before finishing it?", options:[
      {t:"Your eyes skip what they expect; reading aloud catches typos", ok:true, why:"Craft includes spelling."},
      {t:"To check the contrast", why:"Contrast is checked with the lab’s ✓."},
      {t:"To time how long the poster takes to read", why:"That isn’t the purpose."},
      {t:"Because the lab requires a spoken check before it lets you export", why:"Export doesn’t depend on it."}]},
    {id:"d1u15-q23", lesson:"d1u15-l10", level:3, q:"After revision, Aiko’s second five-second tester names the event and the date. Her first tester named only the event. What does this show?", options:[
      {t:"The change helped the date get through", ok:true, why:"The same test, before and after, is evidence of the effect."},
      {t:"The second tester was smarter", why:"Possible, but the poster changed in exactly that place; test with more people to be sure."},
      {t:"Five-second tests are unreliable", why:"They are quick and simple, and here they showed a clear change."},
      {t:"Nothing, because the poster was already finished", why:"The revision changed the result."}]},
    {id:"d1u15-q24", lesson:"d1u15-l10", level:2, q:"Pablo builds his poster again in ibisPaint X. Why put each group of text on its own layer?", options:[
      {t:"So he can move or change one group without touching the others", ok:true, why:"Layers keep parts separate and easy to revise."},
      {t:"Because ibisPaint X can only hold one single line of text on each layer", why:"A layer can hold anything."},
      {t:"So the colors print better", why:"Layers don’t change printing."},
      {t:"To make the file smaller", why:"More layers usually make the file larger."}]},
    {id:"d1u15-q25", lesson:"d1u15-l4", level:1, q:"What are brand attributes?", options:[
      {t:"Three to five words for how a business should feel", ok:true, why:"They guide every choice of shape, color and type."},
      {t:"The colors of the logo", why:"Colors come later, from the attributes."},
      {t:"The business’s legal name and address", why:"These are facts, not feelings."},
      {t:"The typefaces the business uses", why:"Type is chosen to fit the attributes."}]},
    {id:"d1u15-q26", lesson:"d1u15-l4", level:2, q:"A bakery is open from 4 a.m. for night-shift workers. Which concept is most specific to it?", options:[
      {t:"Fresh bread before sunrise", ok:true, why:"It comes from what makes this bakery different."},
      {t:"Delicious food", why:"That fits every bakery and café."},
      {t:"Quality and tradition", why:"These are general words that fit almost any business."},
      {t:"A wheat stalk, like many bakeries use", why:"It is a common picture, not a concept from this brief."}]},
    {id:"d1u15-q27", lesson:"d1u15-l4", level:2, q:"Why test a mark at about 1 cm on a phone?", options:[
      {t:"Profile pictures and stamps can be that small", ok:true, why:"The mark must survive its smallest real use."},
      {t:"Because 1 cm is the standard logo size", why:"There is no standard; it depends on the uses."},
      {t:"To check the colors", why:"The small test checks shape and detail."},
      {t:"Because phones can’t show large images", why:"They can; the test is about small uses."}]},
    {id:"d1u15-q28", lesson:"d1u15-l4", level:1, q:"Which kind of mark uses only the initials of a name?", options:[
      {t:"A lettermark", ok:true, why:"An example is LP for Late Page."},
      {t:"A wordmark", why:"A wordmark uses the whole name."},
      {t:"A pictorial mark", why:"A pictorial mark is a picture."},
      {t:"A combination mark", why:"That combines a picture and the name."}]},
    {id:"d1u15-q29", lesson:"d1u15-l4", level:3, q:"Joon’s mark looks fine in color, but in one flat color the moon and the book merge into one blob. What should he do?", options:[
      {t:"Change the shapes so they stay apart in one color", ok:true, why:"A mark must work in one ink before color is added."},
      {t:"Keep it, and make sure it is always printed in full color", why:"The brief includes a one-color stamp."},
      {t:"Add a thin outline around the moon", why:"Thin lines disappear when the mark is small."},
      {t:"Add a shadow so the shapes separate", why:"A one-color stamp can’t print shading."}]},
    {id:"d1u15-q30", lesson:"d1u15-l4", level:2, q:"Why sketch twelve marks before building any?", options:[
      {t:"First ideas are often common; more sketches find rarer ones", ok:true, why:"Variety before choosing, as Unit 14 showed."},
      {t:"Because a client always pays per sketch", why:"That isn’t the reason."},
      {t:"So the Design Lab has more versions to save and compare later", why:"Sketches are on paper."},
      {t:"Because twelve is a rule for logos", why:"There is no such rule; it is a practice target."}]},
    {id:"d1u15-q31", lesson:"d1u15-l11", level:1, q:"What does it mean to give each brand color a role?", options:[
      {t:"Each color has one job, such as text, background or accent", ok:true, why:"Roles keep every item consistent and readable."},
      {t:"Each color is named after a person", why:"Roles are about use, not names."},
      {t:"Each color is used in equal amounts on every item the business makes", why:"Roles usually mean unequal use: one leads."},
      {t:"Each color has a price", why:"That isn’t what roles mean."}]},
    {id:"d1u15-q32", lesson:"d1u15-l11", level:2, q:"Mona’s accent orange on her cream background is 2.4 : 1. How can she use it?", options:[
      {t:"As shapes and bands under dark text, not as text", ok:true, why:"Shapes don’t need 4.5 : 1; the text pair on the band must pass."},
      {t:"For body text, if it is bold", why:"2.4 : 1 fails for any text."},
      {t:"For large headings, since large text needs only 2 : 1", why:"Large text needs 3 : 1."},
      {t:"Not at all, because a brand can’t have a light accent", why:"Light accents are common, as shapes."}]},
    {id:"d1u15-q33", lesson:"d1u15-l11", level:2, q:"Why should a brand’s two typefaces look clearly different?", options:[
      {t:"So they do different jobs without looking like a mistake", ok:true, why:"Two near-identical faces look like an error."},
      {t:"Because the lab won’t allow two similar faces", why:"It allows any pair."},
      {t:"So the business can save money on fonts", why:"Open fonts are free either way."},
      {t:"Because two similar typefaces can’t be printed together on one page", why:"They can; it just looks confused."}]},
    {id:"d1u15-q34", lesson:"d1u15-l11", level:1, q:"What is clear space around a logo?", options:[
      {t:"An empty area that nothing else may enter", ok:true, why:"It keeps the mark readable."},
      {t:"A transparent background in the file", why:"That is a file property, not clear space."},
      {t:"A white box always drawn around the logo", why:"Clear space is empty, not a visible box."},
      {t:"The space between letters in the name", why:"That is letter spacing."}]},
    {id:"d1u15-q35", lesson:"d1u15-l11", level:3, q:"Ines puts her mark on a card as a PNG exported from a white page. The card is cream. A white square shows behind the mark. What is the best fix?", options:[
      {t:"Export the mark again with the page background set to the card’s cream", ok:true, why:"Then the square matches the card and disappears."},
      {t:"Make the whole card white instead of cream, so that the square disappears", why:"That changes the identity to fix a file problem."},
      {t:"Draw a cream box over the square", why:"It would cover the mark too."},
      {t:"Leave it; nobody will notice", why:"A visible square is a craft slip."}]},
    {id:"d1u15-q36", lesson:"d1u15-l11", level:2, q:"What should a mini guide for a small identity include?", options:[
      {t:"Mark rules, colors with codes and text pairs, and typefaces", ok:true, why:"That is enough for the next item to match."},
      {t:"Only the logo file", why:"Without colors and type rules, the next item can drift."},
      {t:"A 40-page document with every possible case", why:"That is far more than a small identity needs."},
      {t:"A list of the designer’s favorite colors to use in future projects", why:"It is about this identity, not your taste."}]},
    {id:"d1u15-q37", lesson:"d1u15-l5", level:1, q:"What are set rules in a set of posts or screens?", options:[
      {t:"The things that stay the same in every piece", ok:true, why:"Examples are the margins, the place of the mark, the type, the colors and the button style."},
      {t:"The rules of the social media app", why:"Those are platform rules, not your design rules."},
      {t:"The order in which you post the pieces", why:"Order matters, but set rules are about the design."},
      {t:"The words that must change each time", why:"Words are what changes."}]},
    {id:"d1u15-q38", lesson:"d1u15-l5", level:2, q:"Bilal sketches a story post at 4 × 4 cm. Why is that a problem?", options:[
      {t:"A story is 9:16, so a square sketch won’t fit when he builds it", ok:true, why:"Thumbnails need the real proportions."},
      {t:"Sketches for social media posts must always be at least 10 cm wide", why:"Size isn’t the issue; shape is."},
      {t:"Stories can’t be sketched on paper", why:"They can, at the right shape."},
      {t:"Square sketches always look better", why:"The shape must match the format."}]},
    {id:"d1u15-q39", lesson:"d1u15-l5", level:2, q:"On a phone event screen, where should the main button usually go?", options:[
      {t:"In the bottom third, within easy thumb reach", ok:true, why:"The thumb zone makes the main action easy."},
      {t:"In the top corner, small", why:"It is hard to reach with one hand."},
      {t:"Anywhere, as long as it is red", why:"Color alone doesn’t make it reachable."},
      {t:"Hidden in a menu", why:"The main action should be visible."}]},
    {id:"d1u15-q40", lesson:"d1u15-l5", level:1, q:"What are the shaded bands in the lab’s story Safe zones?", options:[
      {t:"Areas where apps put names and buttons over the post", ok:true, why:"Keep words out of them."},
      {t:"Areas that will be printed later in a different, lighter color", why:"Stories aren’t printed."},
      {t:"Places for the brand logo", why:"The logo should also stay out of them."},
      {t:"Areas the lab cannot export", why:"They export; the app covers them later."}]},
    {id:"d1u15-q41", lesson:"d1u15-l5", level:3, q:"In route B, the designer gives screen 1 two equal buttons: Sign up and Add to calendar, same size and color. What is the problem?", options:[
      {t:"No clear main action: make Sign up primary", ok:true, why:"One primary button per screen."},
      {t:"Calendars should never be offered", why:"Add to calendar is useful; it just isn’t the main action here."},
      {t:"Two buttons are always too many", why:"Two is fine if one is clearly primary."},
      {t:"Both buttons should be moved to the top of the screen, side by side", why:"Position is about thumb reach, not about having two."}]},
    {id:"d1u15-q42", lesson:"d1u15-l5", level:2, q:"Why build the first piece of a set with extra care?", options:[
      {t:"It becomes the template that the other pieces start from", ok:true, why:"Mistakes in it spread to the whole set."},
      {t:"Because only the first piece of a set is ever reviewed with the rubric", why:"Every piece and the whole set are reviewed."},
      {t:"Because the first piece is the biggest", why:"Size varies; its role as a template is the reason."},
      {t:"Because apps show only the first post", why:"Apps show them all."}]},
    {id:"d1u15-q43", lesson:"d1u15-l12", level:1, q:"What does adapting a design to a new format mean?", options:[
      {t:"Keeping the system and rearranging the blocks for the new shape", ok:true, why:"It doesn’t mean shrinking, and it doesn’t mean starting again."},
      {t:"Shrinking the whole design to fit", why:"That leaves empty bands and tiny text."},
      {t:"Starting from a blank page", why:"That loses the set rules."},
      {t:"Changing every color so that the new format feels fresh and different", why:"Colors are part of the system and stay."}]},
    {id:"d1u15-q44", lesson:"d1u15-l12", level:2, q:"Nadia’s three posts each look good alone, but in the set check the story’s mark is in a different corner. What should she do?", options:[
      {t:"Move the story’s mark to the same place as in the others", ok:true, why:"The set rule is broken in one piece; fix that piece."},
      {t:"Move the mark in the other two posts so that they match the story", why:"That changes two pieces to fix one."},
      {t:"Leave it: each piece is good alone", why:"The set check exists because pieces drift."},
      {t:"Remove the mark from all three", why:"The mark is part of the identity."}]},
    {id:"d1u15-q45", lesson:"d1u15-l12", level:2, q:"During a think-aloud test, what should the designer mostly do?", options:[
      {t:"Watch, listen and take notes without helping", ok:true, why:"Helping hides the problems."},
      {t:"Explain each screen before the tester sees it", why:"Then the test checks the explanation, not the screens."},
      {t:"Ask the tester to rate the colors", why:"The test is about whether they can do the task."},
      {t:"Do the task for the tester to save time", why:"Then there is no test."}]},
    {id:"d1u15-q46", lesson:"d1u15-l12", level:1, q:"Which file name follows the naming habit from this lesson?", options:[
      {t:"latepage-nightreaders-2-portrait.png", ok:true, why:"It uses lowercase, hyphens and a number for order, and it says what the file is."},
      {t:"Night Readers portrait post FINAL version (2).png", why:"It has spaces and capitals, and no project name."},
      {t:"image.png", why:"It says nothing about what the file is."},
      {t:"new new new.png", why:"It is impossible to find or sort later."}]},
    {id:"d1u15-q47", lesson:"d1u15-l12", level:3, q:"A post’s image contains the words “Free tea, Saturday 3 p.m.” The poster’s author writes alt text: “A nice poster.” What is wrong, and how should it be fixed?", options:[
      {t:"It misses the words in the image; add them", ok:true, why:"Screen reader users can’t read words inside the image."},
      {t:"It is too short; alt text should be at least 50 words", why:"Length isn’t the rule; the important content is."},
      {t:"Nothing: “nice” describes the feeling", why:"It tells the reader nothing they need."},
      {t:"Alt text isn’t needed for posts with words", why:"Those posts need it most."}]},
    {id:"d1u15-q48", lesson:"d1u15-l12", level:2, q:"On a “You’re signed up” screen, why add those words next to the green check mark?", options:[
      {t:"So the meaning doesn’t depend on color or a symbol alone", ok:true, why:"Words reach everyone, including people who can’t see the green or the mark."},
      {t:"Because green check marks are not allowed in apps by most app stores", why:"They are allowed, with words."},
      {t:"To fill empty space on the screen", why:"The words carry meaning, not filler."},
      {t:"Because the lab can’t draw a check mark", why:"The lab has a Check mark symbol."}]},
    {id:"d1u15-q49", lesson:"d1u15-l6", level:1, q:"About how long is a good case study for a small project?", options:[
      {t:"About 300 to 600 words, with four to eight images", ok:true, why:"Long enough to explain decisions, short enough to read."},
      {t:"One sentence and one image", why:"That is too short to show your thinking."},
      {t:"At least 3,000 words", why:"Most readers won’t read that much."},
      {t:"As many words as possible, with no images", why:"Images show the work; words explain it."}]},
    {id:"d1u15-q50", lesson:"d1u15-l6", level:2, q:"Which result is honest to include in a case study?", options:[
      {t:"“In a test, three of four people found the date within five seconds.”", ok:true, why:"It is an observed, counted result."},
      {t:"“The event doubled its visitors this year, all thanks to my new poster.”", why:"There is no count, and a poster rarely causes a change alone."},
      {t:"“Everyone loved it.”", why:"That is not something you can show."},
      {t:"“It is the best poster the library has ever had.”", why:"It is a claim nobody can check."}]},
    {id:"d1u15-q51", lesson:"d1u15-l6", level:1, q:"What is process work in a portfolio?", options:[
      {t:"Images that show how a design was made", ok:true, why:"It includes plans, thumbnails, roughs, tests and before-and-afters."},
      {t:"Work you haven’t finished yet", why:"Process work goes with finished projects."},
      {t:"The final design printed several times", why:"That is the result."},
      {t:"A list of the software you used", why:"Tools belong in the role section."}]},
    {id:"d1u15-q52", lesson:"d1u15-l6", level:2, q:"Which caption explains a decision best?", options:[
      {t:"“I moved the lane number to 48 pt, because parents read from three meters.”", ok:true, why:"It says what changed and why, linked to the audience."},
      {t:"“Final version.”", why:"It names the image but gives no reason."},
      {t:"“This took me ages to make.”", why:"It describes effort, not a decision."},
      {t:"“I used Inter, which is a very nice, modern and popular typeface for posters.”", why:"It names a choice with no reason linked to the brief."}]},
    {id:"d1u15-q53", lesson:"d1u15-l6", level:3, q:"Olu helped with the photos, and Mira wrote the text for a project. How should the case study handle this?", options:[
      {t:"Say clearly who did the photos and the text, and what you did", ok:true, why:"Readers need to know which work is yours."},
      {t:"Leave them out, so the project looks like yours alone", why:"That misleads readers."},
      {t:"Mention them only if the project failed", why:"Credit is owed either way."},
      {t:"Put both of their names in very small type under the very last image", why:"Credit should be clear, not hidden."}]},
    {id:"d1u15-q54", lesson:"d1u15-l6", level:2, q:"Why end a case study with what you learned or would change?", options:[
      {t:"It shows you can judge your own work, which readers value", ok:true, why:"Self-review predicts how you will handle future work."},
      {t:"Because readers enjoy seeing a designer’s mistakes more than successes", why:"The point is judgment, not mistakes for their own sake."},
      {t:"It makes the case study longer", why:"Length isn’t the aim."},
      {t:"Because the rubric needs a last section", why:"The rubric judges designs, not case studies."}]},
    {id:"d1u15-q55", lesson:"d1u15-l7", level:1, q:"Which is safe to put on a public portfolio?", options:[
      {t:"A separate email address for design work", ok:true, why:"People can contact you without your private details."},
      {t:"Your home address", why:"Strangers don’t need it."},
      {t:"Your date of birth", why:"It is not needed, and it is useful to identity thieves."},
      {t:"Your ID number", why:"Never share it publicly."}]},
    {id:"d1u15-q56", lesson:"d1u15-l7", level:2, q:"Kwabena’s client agreed he may show their new menu “after the restaurant opens”. It opens next week. What should he do?", options:[
      {t:"Wait until it opens, then add the menu", ok:true, why:"Respect the timing the client set."},
      {t:"Add it today, since the client said yes", why:"The yes had a condition."},
      {t:"Add it today, but with the prices blurred", why:"The agreement is about timing."},
      {t:"Never add it", why:"With permission and the right timing, he can."}]},
    {id:"d1u15-q57", lesson:"d1u15-l7", level:1, q:"What is redaction?", options:[
      {t:"Hiding or replacing private details before you show work", ok:true, why:"For example, invented names instead of real customers."},
      {t:"Editing a design to make it shorter and simpler before printing it", why:"That is editing, not redaction."},
      {t:"Changing a design’s colors", why:"That is recoloring, not hiding private details."},
      {t:"Removing a design from a portfolio", why:"That is curation."}]},
    {id:"d1u15-q58", lesson:"d1u15-l7", level:2, q:"Why might a phone photo of your poster reveal where you live?", options:[
      {t:"Location data in the file, and clues like a house number", ok:true, why:"Check both the file and the picture."},
      {t:"Photos always show your name", why:"They don’t, but they can show other clues."},
      {t:"Printed posters often show the designer’s home address on the back", why:"They don’t; the risk is in the photo itself."},
      {t:"Phone cameras send photos to the poster’s audience", why:"They don’t; the risk is in the photo itself."}]},
    {id:"d1u15-q59", lesson:"d1u15-l7", level:2, q:"Which free format is best for attaching a portfolio to an application email?", options:[
      {t:"A PDF", ok:true, why:"It is one file that opens the same almost everywhere."},
      {t:"Fifteen separate PNG attachments", why:"They are hard to read in order."},
      {t:"A link to a lab task", why:"Lab work stays on your device; others can’t open it."},
      {t:"A screenshot of your phone’s gallery", why:"It is too small and in no order."}]},
    {id:"d1u15-q60", lesson:"d1u15-l7", level:3, q:"A photo for Leilani’s portfolio shows her poster on a school gate, with two children and the school’s sign. What should she do?", options:[
      {t:"Use a photo of the poster alone, or crop them out", ok:true, why:"Children’s faces and the school’s name are private; the poster is what matters."},
      {t:"Use it as it is, because the photo is nice", why:"It shares children’s faces and a location."},
      {t:"Blur only the poster", why:"The poster is the work; the people and sign are the problem."},
      {t:"Add a caption saying that the children themselves agreed to it", why:"Children can’t give that permission; a parent must, and it is simpler to leave them out."}]},
    {id:"d1u15-q61", lesson:"d1u15-l8", level:1, q:"What makes a before-and-after comparison fair?", options:[
      {t:"The same brief, the same time and the same checklist", ok:true, why:"Then only your skill has changed."},
      {t:"More time for the new version", why:"That mixes skill with effort."},
      {t:"Looking at the old version first", why:"That changes what you make."},
      {t:"A different, easier brief", why:"Then the two can’t be compared."}]},
    {id:"d1u15-q62", lesson:"d1u15-l8", level:2, q:"Why does the whole-track task use Unit 1’s exact brief and five rubric points?", options:[
      {t:"So any difference comes from you, not the task", ok:true, why:"The same conditions make the comparison fair."},
      {t:"Because the rubric from this unit is too hard", why:"The full rubric is used afterwards, to compare."},
      {t:"Because Unit 1’s brief is the best brief in the track", why:"It is used because it came first."},
      {t:"To save writing a new brief", why:"Fairness is the reason."}]},
    {id:"d1u15-q63", lesson:"d1u15-l8", level:2, q:"In a blind comparison, Jamal’s friend prefers his Unit 1 flyer. What is the most useful response?", options:[
      {t:"Ask why, and look at which rubric parts explain the choice", ok:true, why:"The reason shows what to work on."},
      {t:"Ignore it, because the friend isn’t a designer", why:"Audiences are mostly not designers."},
      {t:"Redo the new flyer again and again until the friend changes their mind", why:"That turns a fair test into practice."},
      {t:"Stop designing", why:"One preference isn’t a verdict on your skill."}]},
    {id:"d1u15-q64", lesson:"d1u15-l8", level:1, q:"Where does the Design Lab save your work?", options:[
      {t:"On the device where you made it", ok:true, why:"So comparing across devices needs a screenshot."},
      {t:"On the site’s server", why:"The lab doesn’t upload your work."},
      {t:"In your email", why:"Nothing is sent by email."},
      {t:"On every device you use", why:"Only on the one you used."}]},
    {id:"d1u15-q65", lesson:"d1u15-l8", level:2, q:"Which change between the two flyers would most likely show the biggest jump in hierarchy?", options:[
      {t:"From several shouting elements to one clear focal point", ok:true, why:"That is the heart of hierarchy."},
      {t:"From blue to green", why:"A color swap rarely changes hierarchy."},
      {t:"From 20 to 21 minutes", why:"Time isn’t a design change."},
      {t:"From one exclamation mark in the title to two or three of them", why:"More shouting doesn’t create hierarchy."}]},
    {id:"d1u15-q66", lesson:"d1u15-l8", level:3, q:"Precious’s two flyers score almost the same, but her capstone projects are strong. What is the most likely explanation?", options:[
      {t:"A timed task shows habits; projects show skill with time", ok:true, why:"Both are true; the parts that didn’t move show what habits to build."},
      {t:"The projects must have been made with a lot of help from someone else", why:"There is no reason to suspect that."},
      {t:"The rubric doesn’t work on flyers", why:"It works on any design."},
      {t:"She learned nothing in the track", why:"Her projects show otherwise."}]},
    {id:"d1u15-q67", lesson:"d1u15-l9", level:1, q:"What is a practice brief?", options:[
      {t:"A tiny self-set task with a goal, time limit and check", ok:true, why:"About 15 to 30 minutes."},
      {t:"A client’s brief that you practice on without telling them", why:"That isn’t a practice brief."},
      {t:"A summary of the whole track", why:"It is a small task, not a summary."},
      {t:"A brief with no time limit", why:"The time limit is part of it."}]},
    {id:"d1u15-q68", lesson:"d1u15-l9", level:2, q:"Esther wants to improve her type. Which practice brief is best?", options:[
      {t:"Three sizes from a scale in 20 minutes, then a squint test", ok:true, why:"It has one part, a time limit and a check."},
      {t:"Read about typography for a weekend", why:"Reading helps, but it isn’t practice with a check."},
      {t:"Download fifty new fonts", why:"More fonts don’t build skill."},
      {t:"Redesign her whole portfolio at once, over one long weekend", why:"It is too big, with no single goal."}]},
    {id:"d1u15-q69", lesson:"d1u15-l9", level:2, q:"Which rule helps a critique group most?", options:[
      {t:"Brief first, and the same format every time", ok:true, why:"Feedback is then about the brief, and stays specific."},
      {t:"Anyone may say anything about the person who made it", why:"Feedback is about the work, not the person."},
      {t:"Only the best designer speaks", why:"Everyone gives and gets feedback."},
      {t:"No time limits, so everyone can talk as long as they like", why:"One person keeps time so all get a turn."}]},
    {id:"d1u15-q70", lesson:"d1u15-l9", level:1, q:"What may you do with a copy study of someone else’s poster?", options:[
      {t:"Keep it privately, to learn from", ok:true, why:"It is for study only."},
      {t:"Publish it with credit", why:"Credit doesn’t give you the right to publish a copy."},
      {t:"Use it in your portfolio", why:"It isn’t your work."},
      {t:"Sell it, as long as you change at least one color", why:"A recolored copy is still a copy."}]},
    {id:"d1u15-q71", lesson:"d1u15-l9", level:2, q:"According to its own page, how long has the National Gallery of Art in Washington, D.C., let artists copy works in its rooms?", options:[
      {t:"Since it opened in 1941", ok:true, why:"Its trustees decided this before the opening, and it has issued more than 8,000 permits."},
      {t:"Since 2001", why:"The program started much earlier."},
      {t:"Only for one year, as an experiment", why:"It is a long-running program."},
      {t:"It has never allowed copying", why:"It has a copyist program."}]},
    {id:"d1u15-q72", lesson:"d1u15-l9", level:3, q:"Ivan follows hundreds of design accounts and scrolls every evening, but feels he isn’t improving and often feels worse. What would help most?", options:[
      {t:"Follow fewer, with a question, and add short practice briefs", ok:true, why:"Looking with a purpose, plus practice and feedback, builds skill."},
      {t:"Follow even more accounts, for more inspiration", why:"More scrolling without a question rarely teaches more."},
      {t:"Stop doing design", why:"The problem is the habit, not the skill."},
      {t:"Only follow designers from his own country, to make it simpler", why:"Many traditions widen the eye; the issue is how he looks."}]}
  ]
});
